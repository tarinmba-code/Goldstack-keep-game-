# Build Goldstack heroes from their design specs (heroes.json, exported from goldstack-3d-chars.js) on the shared
# KayKit rig. Each hero = one skinned mesh GLB with NO animations (clips come from kay_clips.glb, same skeleton).
# usage: python3 -I build_heroes.py heroes.json OUTDIR [id ...]      (no ids = all)
import sys, math, json, os, bpy, bmesh, mathutils
sys.path.insert(0, '/home/claude/bltools')
from kk import load, setup_render, pose_at, render
from PIL import Image
V = mathutils.Vector
D = '/home/claude/dl/kaykit/adv/addons/kaykit_character_pack_adventures/Characters/gltf/'
SPECS = json.load(open(sys.argv[1])); OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
IDS = sys.argv[3:] or list(SPECS)
TEXF = {'Knight': 'knight', 'Mage': 'mage', 'Rogue': 'rogue', 'Rogue_Hooded': 'rogue', 'Barbarian': 'barbarian'}
GLD, STEEL, IRON, LACQ, IVORY, WOOD, PAPER, LEAF = 0xF5C542, 0xC8D2DC, 0x4A4A56, 0x1E1A22, 0xEEE2C4, 0x7A4E2E, 0xF4F1EA, 0x4E8A3A
SW = ['main', 'second', 'trim', 'hair', 'skin', 'steel', 'glow', 'dark', 'ivory', 'wood', 'paper', 'leaf', 'flame', 'tiger', 'lacquer', 'iron']
ROLE = {   # palette cell (col,row) -> colour role, per KayKit body
    'Knight': {(0, 0): 'skin', (1, 0): 'hair', (2, 0): 'eye', (3, 0): 'main', (7, 0): 'main2', (7, 1): 'second', (2, 1): 'trim', (1, 1): 'trim',
               (0, 1): 'accent', (6, 0): 'belt', (4, 0): 'dark'},
    'Mage': {(0, 0): 'skin', (7, 2): 'skin', (1, 0): 'hair', (1, 1): 'hair', (2, 0): 'eye', (0, 1): 'main', (7, 1): 'second', (3, 0): 'inner',
             (5, 0): 'trim', (4, 0): 'trim', (2, 2): 'glow', (0, 2): 'trim', (3, 2): 'dark'},
    'Rogue': {(0, 0): 'skin', (1, 0): 'hair', (2, 0): 'eye', (3, 0): 'steel', (0, 1): 'main', (1, 1): 'second', (6, 0): 'belt', (7, 1): 'dark',
              (5, 0): 'trim', (5, 2): 'belt', (3, 2): 'second'},
    'Barbarian': {(0, 0): 'skin', (0, 1): 'skin', (1, 1): 'skin', (6, 0): 'skin2', (3, 2): 'skin2', (1, 0): 'hair', (2, 0): 'eye', (2, 1): 'trim',
                  (7, 0): 'dark', (7, 1): 'dark', (3, 0): 'steel', (7, 2): 'trim'}}
ROLE['Rogue_Hooded'] = dict(ROLE['Rogue']); ROLE['Rogue_Hooded'][(1, 1)] = 'main'
BUILD = {'chibi': (1.0, 1.0), 'normal': (0.95, 1.0), 'hero': (0.9, 1.06), 'slim': (0.9, 0.96), 'broad': (0.88, 1.14), 'giant': (0.84, 1.16), 'round': (0.9, 1.1)}


def rgb(c): return ((c >> 16) & 255, (c >> 8) & 255, c & 255)
def shade(c, k): r, g, b = rgb(c); return (min(255, int(r * k)) << 16) | (min(255, int(g * k)) << 8) | min(255, int(b * k))
def nz(*cs):
    for c in cs:
        if c: return c
    return 0


def colours(sp):
    o = sp.get('outfit') or {}; hair = sp.get('hair') or {}; eyes = sp.get('eyes') or {}; back = sp.get('back') or {}
    skin = sp.get('skin') or 0xF0D2B4
    if sp.get('head') == 'stone': skin = sp.get('skin') or 0x6E6A5A
    bare = o.get('kind') == 'bare'
    main = o.get('col') or (skin if bare else 0x4A4A5A)
    second = nz(o.get('col2'), o.get('inner'), o.get('plate'), o.get('legs'), shade(main, 0.6))
    hs = hair.get('style')
    hc = hair.get('col') or (main if hs == 'hood' else skin)
    glow = nz(eyes.get('col') if eyes.get('glow') else 0, back.get('col'), o.get('trim'), 0xFFD25A)
    C = {'skin': skin, 'skin2': shade(skin, 0.86), 'hair': hc, 'hair2': nz(hair.get('col2'), hair.get('tip'), shade(hc, 1.25)),
         'eye': eyes.get('col') if eyes.get('glow') else 0x141B1D, 'main': main, 'main2': shade(main, 0.8), 'second': second,
         'inner': nz(o.get('inner'), shade(second, 1.15)), 'trim': nz(o.get('trim'), GLD), 'accent': nz(o.get('col2'), o.get('trim'), GLD),
         'belt': nz(o.get('belt'), shade(main, 0.45)), 'dark': nz(o.get('legs'), shade(main, 0.42)), 'steel': nz(o.get('plate'), 0x8A8E96),
         'glow': glow}
    C['sw'] = {'main': main, 'second': second, 'trim': C['trim'], 'hair': hc, 'skin': skin, 'steel': STEEL, 'glow': glow, 'dark': C['dark'],
               'ivory': IVORY, 'wood': WOOD, 'paper': PAPER, 'leaf': LEAF, 'lacquer': LACQ, 'iron': IRON}
    return C


def make_texture(base, C, path, size=256):
    im = Image.open(D + TEXF[base] + '_texture.png').convert('RGB').resize((512, 512), Image.NEAREST); W, H = im.size; cw, ch = W // 8, H // 4; px = im.load()
    for (c, r), role in ROLE[base].items():
        col = rgb(C[role]); x0, y0 = c * cw, r * ch; Ls = []
        for y in range(y0, y0 + ch, 4):
            for x in range(x0, x0 + cw, 4): p = px[x, y]; Ls.append(0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2])
        Lm = sum(Ls) / len(Ls) or 1
        for y in range(y0, y0 + ch):
            for x in range(x0, x0 + cw):
                p = px[x, y]; L = 0.62 + 0.38 * min(1.6, (0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]) / Lm)
                px[x, y] = tuple(max(0, min(255, int(v * L))) for v in col)
    sw = W // 16
    for i, name in enumerate(SW):
        x0, y0 = i * sw, 3 * ch
        for y in range(y0, y0 + ch):
            fv = (y - y0) / ch
            for x in range(x0, x0 + sw):
                fu = (x - x0) / sw
                if name == 'flame':
                    a = (1 - fv); c0, c1 = (255, 236, 120), (220, 50, 20); col = tuple(int(c1[k] + (c0[k] - c1[k]) * a) for k in range(3))
                elif name == 'tiger':
                    s = math.sin((fu * 2.0 + 0.15 * math.sin(fv * 9.0)) * math.pi * 2); col = (236, 168, 44) if s < 0.5 else (34, 26, 24)
                    col = tuple(int(v * (1.08 - 0.3 * fv)) for v in col)
                else:
                    k = 1.15 - 0.45 * fv; col = tuple(int(v * k) for v in rgb(C['sw'][name]))
                px[x, y] = tuple(max(0, min(255, v)) for v in col)
    im.resize((size, size), Image.NEAREST).save(path)


# ---------------------------------------------------------------- geometry helpers (world rest space, Z up, front = -Y)
MAT = None
def obj_from(bm, name='p'):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(MAT); return o


def paint(o, sw, lo=0.12, hi=0.88, axis=2, span_u=False):
    """Map faces onto row-3 swatch `sw`, top-light to bottom-dark along `axis`. span_u: spread u across the swatch (stripes)."""
    me = o.data; uv = (me.uv_layers[0] if me.uv_layers else me.uv_layers.new(name='UVMap')).data
    cs = [v.co[axis] for v in me.vertices]; a0, a1 = min(cs), max(cs); sp = (a1 - a0) or 1
    i = SW.index(sw); ox = [v.co.x for v in me.vertices]; x0, x1 = min(ox), max(ox)
    for p in me.polygons:
        for li in p.loop_indices:
            vi = me.loops[li].vertex_index; t = (me.vertices[vi].co[axis] - a0) / sp
            fu = 0.5 if not span_u else 0.08 + 0.84 * (me.vertices[vi].co.x - x0) / ((x1 - x0) or 1)
            uv[li].uv = ((i + fu) / 16, 0.25 * (1 - (lo + (hi - lo) * (1 - t))))
    return o


def tube(pts, radii, sw, segs=6, cap=True, lo=0.12, hi=0.88, flat=1.0, side=None):
    pts = [V(p) for p in pts]; bm = bmesh.new(); rings = []
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        a = (side.cross(d) if side is not None else d.orthogonal()).normalized(); b = d.cross(a)
        r = radii[i]
        if r <= 1e-4: rings.append([bm.verts.new(p)]); continue
        rings.append([bm.verts.new(p + (a * math.cos(2 * math.pi * k / segs) * flat + b * math.sin(2 * math.pi * k / segs)) * r) for k in range(segs)])
    for r0, r1 in zip(rings, rings[1:]):
        if len(r1) == 1:
            for k in range(segs): bm.faces.new((r0[k], r0[(k + 1) % segs], r1[0]))
        elif len(r0) == 1:
            for k in range(segs): bm.faces.new((r0[0], r1[(k + 1) % segs], r1[k]))
        else:
            for k in range(segs): bm.faces.new((r0[k], r0[(k + 1) % segs], r1[(k + 1) % segs], r1[k]))
    if cap and len(rings[0]) > 1: bm.faces.new(rings[0][::-1])
    if cap and len(rings[-1]) > 1: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return paint(obj_from(bm), sw, lo, hi)


def sph(c, r, sw, seg=10, ring=7, zmin=None, lo=0.1, hi=0.9, rot=None):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=ring, radius=1.0)
    if zmin is not None: bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < zmin], context='VERTS')
    M = mathutils.Matrix.Diagonal((r[0], r[1], r[2], 1)) if isinstance(r, (tuple, list)) else mathutils.Matrix.Scale(r, 4)
    if rot: M = rot.to_matrix().to_4x4() @ M
    bmesh.ops.transform(bm, matrix=mathutils.Matrix.Translation(V(c)) @ M, verts=bm.verts)
    return paint(obj_from(bm), sw, lo, hi)


def strip(rows, thick, origin, U, Vd, sw, lo=0.12, hi=0.88, span_u=False):
    """Flat extruded shape: rows of (v, uLeft, uRight) along Vd, width along U, thickness along U x Vd."""
    U, Vd = V(U).normalized(), V(Vd).normalized(); N = U.cross(Vd).normalized() * thick / 2; o = V(origin); bm = bmesh.new(); F, B = [], []
    for v, ul, ur in rows:
        base = o + Vd * v
        F.append((bm.verts.new(base + U * ul + N), bm.verts.new(base + U * ur + N))); B.append((bm.verts.new(base + U * ul - N), bm.verts.new(base + U * ur - N)))
    for i in range(len(rows) - 1):
        bm.faces.new((F[i][0], F[i][1], F[i + 1][1], F[i + 1][0])); bm.faces.new((B[i][0], B[i + 1][0], B[i + 1][1], B[i][1]))
        bm.faces.new((F[i][0], F[i + 1][0], B[i + 1][0], B[i][0])); bm.faces.new((F[i][1], B[i][1], B[i + 1][1], F[i + 1][1]))
    bm.faces.new((F[0][0], B[0][0], B[0][1], F[0][1])); bm.faces.new((F[-1][0], F[-1][1], B[-1][1], B[-1][0]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return paint(obj_from(bm), sw, lo, hi, span_u=span_u)


def arc_skirt(hc, rx0, ry0, rx1, ry1, z0, z1, a0, a1, sw, n=10):
    """A flared band around the head between angles a0..a1 (0 = front, degrees), from (rx0,ry0) at z0 to (rx1,ry1) at z1."""
    bm = bmesh.new(); top, bot = [], []
    for i in range(n + 1):
        a = math.radians(a0 + (a1 - a0) * i / n); s, c = math.sin(a), -math.cos(a)
        top.append(bm.verts.new((hc.x + s * rx0, hc.y + c * ry0, z0))); bot.append(bm.verts.new((hc.x + s * rx1, hc.y + c * ry1, z1)))
    for i in range(n): bm.faces.new((top[i], top[i + 1], bot[i + 1], bot[i]))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.04) if hasattr(bmesh.ops, 'solidify') else None
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return paint(obj_from(bm), sw, 0.2, 0.9)


def bbox(o):
    vs = [o.matrix_world @ v.co for v in o.data.vertices]
    return V((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs))), V((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))


def scale_mesh(o, pivot, k):
    k = V(k) if isinstance(k, (tuple, list)) else V((k, k, k))
    for v in o.data.vertices:
        w = o.matrix_world @ v.co; d = w - pivot; w = pivot + V((d.x * k.x, d.y * k.y, d.z * k.z)); v.co = o.matrix_world.inverted() @ w


# ---------------------------------------------------------------- parts library
def build_parts(sp, H, B):
    """H: head info dict, B: body info. Returns list of (object, bone)."""
    P = []; hc, hw, hd, top, hlo, hh = H['c'], H['w'], H['d'], H['top'], H['lo'], H['h']
    front = hlo.y if False else hc.y - hd
    add = lambda o, bone='head': P.append((o, bone))
    hair = sp.get('hair') or {}; hs = hair.get('style'); hat = (sp.get('hat') or {}); hk = hat.get('kind'); head = sp.get('head')
    covered = hk in ('kabuto', 'hood', 'judge', 'kasa', 'veil', 'eboshi')
    # ---- hair
    def cap(sw='hair', k=1.06):
        add(sph((hc.x, hc.y + hd * 0.08, hc.z + hh * 0.06), (hw * k, hd * k, hh * 0.52 * k), sw, 12, 8, zmin=-0.05,
                rot=mathutils.Euler((math.radians(-14), 0, 0))))
    if hs == 'spiky' or (hs == 'wild' and covered):
        for i in range(8):
            a = math.radians(-120 + i * 34); r0 = V((hc.x + math.sin(a) * hw * 0.6, hc.y + math.cos(a) * hd * 0.5 + hd * 0.2, top - hh * 0.08))
            d = V((math.sin(a) * 0.5, math.cos(a) * 0.5 + 0.4, 0.75)).normalized(); add(tube([r0, r0 + d * 0.32], [0.11, 0.0], 'hair', 5))
    if hs == 'wild' and not covered:
        for i in range(11):
            a = math.radians(-100 + i * 20); d = V((math.sin(a), math.cos(a) * 0.9 + 0.25, 0.55)).normalized()
            r0 = V((hc.x + math.sin(a) * hw * 0.55, hc.y + math.cos(a) * hd * 0.55 + hd * 0.18, top - hh * (0.18 + 0.1 * abs(math.cos(a)))))
            L = 0.34 + 0.1 * (i % 2); add(tube([r0, r0 + d * L * 0.55, r0 + d * L + V((0, 0.06, -0.05))], [0.12, 0.075, 0.0], 'hair', 5))
    if hs == 'flame':
        for i in range(9):
            a = math.radians(-110 + i * 27.5); r0 = V((hc.x + math.sin(a) * hw * 0.55, hc.y + math.cos(a) * hd * 0.45 + hd * 0.1, top - hh * 0.15))
            L = 0.45 + 0.18 * ((i + 1) % 3 == 0); add(tube([r0, r0 + V((math.sin(a) * 0.1, 0.08, L * 0.5)), r0 + V((math.sin(a) * 0.05, 0.2, L))], [0.13, 0.08, 0.0], 'flame', 5, lo=0.0, hi=1.0))
    if hs in ('long', 'longflow', 'flow') and hk not in ('kabuto', 'hood'):
        L = 0.55 if hs == 'long' else 0.95; y0 = hc.y + hd * 0.78; z0 = hc.z + hh * 0.25
        y0 = hc.y + hd * 0.62; pts = [(hc.x, y0, z0 + 0.15), (hc.x, y0 + 0.1, z0 - L * 0.35), (hc.x, y0 + 0.16, z0 - L * 0.75), (hc.x, y0 + 0.14, z0 - L)]
        add(tube(pts, [0.15, 0.15, 0.12, 0.03], 'hair', 8, flat=hw * 0.85 / 0.15, side=V((0, 1, 0)), lo=0.05, hi=0.95), 'head' if hs == 'long' else 'chest')
        if hs != 'long':
            for sx in (1, -1): add(tube([(hc.x + sx * hw * 0.92, hc.y - hd * 0.2, hc.z), (hc.x + sx * hw * 0.95, hc.y - hd * 0.25, hlo.z - 0.15),
                                         (hc.x + sx * hw * 0.85, hc.y - hd * 0.3, hlo.z - 0.32)], [0.09, 0.08, 0.02], 'hair', 5))
    if hs == 'bun':
        add(sph((hc.x, hc.y + hd * 0.45, top + 0.02), (0.2, 0.2, 0.17), 'hair'))
        for sx in (1, -1): add(tube([(hc.x + sx * 0.05, hc.y + hd * 0.3, top), (hc.x + sx * 0.32, hc.y + hd * 0.55, top + 0.12)], [0.025, 0.02], 'trim', 4))
    # ---- special heads
    if head == 'bird':
        add(tube([(hc.x, hc.y - hd * 0.95, hc.z - hh * 0.05), (hc.x, hc.y - hd * 1.45, hc.z - hh * 0.12), (hc.x, hc.y - hd * 1.7, hc.z - hh * 0.25)], [0.16, 0.09, 0.0], 'trim', 6))
    if head == 'duck':
        add(strip([(0, -0.2, 0.2), (0.32, -0.24, 0.24), (0.42, -0.12, 0.12)], 0.08, (hc.x, hc.y - hd * 0.85, hc.z - hh * 0.12), (1, 0, 0), (0, -1, 0), 'trim'))
        add(tube([(hc.x, hc.y, top - 0.04), (hc.x, hc.y, top + 0.03)], [hw * 0.6, hw * 0.65], 'ivory', 10))
    if head == 'wolf':
        add(tube([(hc.x, hc.y - hd * 0.8, hc.z - hh * 0.1), (hc.x, hc.y - hd * 1.35, hc.z - hh * 0.18)], [0.2, 0.1], 'skin', 6))
    if head == 'bull':
        add(tube([(hc.x, hc.y - hd * 0.85, hc.z - hh * 0.2), (hc.x, hc.y - hd * 1.2, hc.z - hh * 0.25)], [0.24, 0.2], 'skin', 8))
        add(tube([(hc.x - 0.08, hc.y - hd * 1.24, hc.z - hh * 0.3), (hc.x, hc.y - hd * 1.28, hc.z - hh * 0.38), (hc.x + 0.08, hc.y - hd * 1.24, hc.z - hh * 0.3)], [0.025] * 3, 'trim', 4, cap=False))
    if head == 'snake':
        for i in range(4): add(tube([(hc.x, hc.y - hd * 0.3 + i * hd * 0.35, top - 0.04), (hc.x, hc.y - hd * 0.2 + i * hd * 0.35, top + 0.16)], [0.06, 0.0], 'trim', 4))
    if head == 'old':
        add(sph((hc.x, hc.y + hd * 0.25, top + 0.05), (hw * 0.8, hd * 0.85, hh * 0.45), 'skin', 12, 8))
    if head == 'stone':
        for i in range(6):
            a = i / 6 * math.tau; add(sph((hc.x + math.sin(a) * hw * 0.5, hc.y + math.cos(a) * hd * 0.5, top - 0.02), (0.16, 0.16, 0.08), 'leaf', 6, 4))
    mask = sp.get('mask') or ('okina' if head == 'mask' and not sp.get('mask') and sp.get('beard') else ('hannya' if head == 'mask' else None))
    if mask:
        add(sph((hc.x, hc.y - hd * 0.72, hc.z - hh * 0.08), (hw * 0.72, hd * 0.3, hh * 0.42), 'paper', 10, 7))
        for sx in (1, -1): add(sph((hc.x + sx * hw * 0.3, hc.y - hd * 1.0, hc.z + hh * 0.0), (0.07, 0.03, 0.045), 'lacquer', 6, 4, rot=mathutils.Euler((0, sx * 0.35, 0))))
        if mask == 'hannya':
            for sx in (1, -1): add(tube([(hc.x + sx * hw * 0.42, hc.y - hd * 0.82, hc.z + hh * 0.3), (hc.x + sx * hw * 0.6, hc.y - hd * 0.9, hc.z + hh * 0.62)], [0.06, 0.0], 'trim', 5))
            add(tube([(hc.x - 0.12, hc.y - hd * 1.03, hc.z - hh * 0.25), (hc.x + 0.12, hc.y - hd * 1.03, hc.z - hh * 0.25)], [0.035, 0.035], 'second', 4))
        if mask == 'fox':
            add(tube([(hc.x, hc.y - hd * 0.95, hc.z - hh * 0.12), (hc.x, hc.y - hd * 1.35, hc.z - hh * 0.2)], [0.13, 0.03], 'paper', 6))
            for sx in (1, -1): add(tube([(hc.x + sx * 0.08, hc.y - hd * 1.03, hc.z + hh * 0.1), (hc.x + sx * 0.24, hc.y - hd * 1.0, hc.z + hh * 0.2)], [0.025, 0.01], 'second', 4))
    # ---- ears, horns
    if sp.get('ears') == 'fox':
        for sx in (1, -1): add(tube([(hc.x + sx * hw * 0.5, hc.y + hd * 0.05, top - 0.08), (hc.x + sx * hw * 0.62, hc.y + hd * 0.1, top + 0.34)], [0.13, 0.0], 'hair', 4))
    hn = (sp.get('horns') or {}).get('style')
    if hn:
        for sx in (1, -1):
            b0 = V((hc.x + sx * hw * 0.42, hc.y - hd * 0.25, top - hh * 0.12))
            if hn == 'oni': pts, rr = [b0, b0 + V((sx * 0.1, -0.02, 0.16)), b0 + V((sx * 0.2, 0, 0.3)), b0 + V((sx * 0.22, 0.05, 0.42))], [0.1, 0.08, 0.045, 0]
            elif hn == 'curved': pts, rr = [b0, b0 + V((sx * 0.12, 0.05, 0.18)), b0 + V((sx * 0.2, 0.25, 0.3)), b0 + V((sx * 0.18, 0.45, 0.25))], [0.1, 0.08, 0.05, 0]
            elif hn == 'bull': b0 = V((hc.x + sx * hw * 0.8, hc.y, top - hh * 0.25)); pts, rr = [b0, b0 + V((sx * 0.25, -0.02, 0.02)), b0 + V((sx * 0.42, -0.06, 0.18)), b0 + V((sx * 0.45, -0.1, 0.38))], [0.11, 0.09, 0.06, 0]
            else:   # antler
                pts, rr = [b0, b0 + V((sx * 0.08, 0.04, 0.25)), b0 + V((sx * 0.18, 0.1, 0.48))], [0.05, 0.04, 0.0]
                add(tube([b0 + V((sx * 0.06, 0.03, 0.2)), b0 + V((sx * 0.22, -0.05, 0.32))], [0.03, 0.0], 'ivory', 4)); add(tube([b0 + V((sx * 0.12, 0.06, 0.34)), b0 + V((sx * 0.3, 0.06, 0.44))], [0.03, 0.0], 'ivory', 4))
            add(tube(pts, rr, 'ivory', 6, lo=0.05, hi=0.75))
    # ---- hats
    hz = top - hh * 0.1
    if hk == 'kabuto':
        zb = hc.z + hh * 0.2
        add(sph((hc.x, hc.y + hd * 0.06, zb), (hw * 1.1, hd * 1.1, hh * 0.5), 'second', 12, 8, zmin=0.0))
        add(arc_skirt(hc, hw * 1.1, hd * 1.1, hw * 1.45, hd * 1.4, zb + 0.01, zb - hh * 0.36, 70, 290, 'second'))
        add(tube([(hc.x + math.sin(math.radians(a)) * hw * 1.12, hc.y + hd * 0.06 - math.cos(math.radians(a)) * hd * 1.12, zb) for a in range(-180, 181, 20)], [0.035] * 19, 'trim', 4, cap=False))
        cr = hat.get('crest')
        if cr == 'horns':
            for sx in (1, -1): add(strip([(0, -0.03, 0.03), (0.3, -0.04, 0.04), (0.55, -0.02, 0.02)], 0.03, (hc.x + sx * 0.08, hc.y - hd * 1.05, zb + 0.02), (1, 0, 0), (sx * 0.45, -0.2, 1), 'trim'))
        else:
            add(tube([(hc.x - 0.3, hc.y - hd * 1.05, zb + hh * 0.3), (hc.x - 0.15, hc.y - hd * 1.1, zb + hh * 0.1), (hc.x, hc.y - hd * 1.12, zb + hh * 0.05),
                      (hc.x + 0.15, hc.y - hd * 1.1, zb + hh * 0.1), (hc.x + 0.3, hc.y - hd * 1.05, zb + hh * 0.3)], [0.0, 0.04, 0.05, 0.04, 0.0], 'trim', 5, flat=0.5))
    elif hk == 'crown':
        add(tube([(hc.x, hc.y, hz), (hc.x, hc.y, hz + 0.08)], [hw * 0.72, hw * 0.74], 'trim', 10, cap=False))
        for i in range(5):
            a = math.radians(-60 + i * 30); p0 = V((hc.x + math.sin(a) * hw * 0.72, hc.y - math.cos(a) * hw * 0.72, hz + 0.06)); add(tube([p0, p0 + V((0, 0, 0.2))], [0.05, 0.0], 'trim', 4))
    elif hk == 'leaves':
        for i in range(8):
            a = i / 8 * math.tau; p0 = V((hc.x + math.sin(a) * hw * 0.75, hc.y + math.cos(a) * hd * 0.75, hz)); d = V((math.sin(a) * 0.5, math.cos(a) * 0.5, 0.6))
            add(tube([p0, p0 + d * 0.15, p0 + d * 0.3], [0.03, 0.08, 0.0], 'leaf', 4, flat=0.3))
    elif hk == 'eboshi':
        add(tube([(hc.x, hc.y + hd * 0.1, hz - 0.08), (hc.x, hc.y + hd * 0.25, hz + 0.3), (hc.x, hc.y + hd * 0.5, hz + 0.55)], [hw * 0.62, hw * 0.55, hw * 0.3], 'lacquer', 8))
    elif hk == 'tokin':
        add(sph((hc.x, hc.y - hd * 0.55, top - hh * 0.05), (0.14, 0.14, 0.12), 'lacquer', 6, 4))
    elif hk == 'veil':
        add(sph((hc.x, hc.y + hd * 0.05, hc.z + hh * 0.18), (hw * 1.08, hd * 1.08, hh * 0.5), 'paper', 12, 8, zmin=0.0))
        add(arc_skirt(hc, hw * 1.08, hd * 1.08, hw * 1.35, hd * 1.35, hc.z + hh * 0.19, hlo.z - 0.25, 55, 305, 'paper'))
    elif hk in ('sun', 'halo'):
        add(tube([(hc.x + math.sin(a) * hw * 0.7, hc.y + hd * 0.4 + math.cos(a) * 0.0, top + 0.18 + math.cos(a) * 0) for a in [i / 16 * math.tau for i in range(17)]] if False else
                 [(hc.x + math.cos(i / 16 * math.tau) * hw * 0.75, hc.y + math.sin(i / 16 * math.tau) * hd * 0.75, top + 0.2) for i in range(17)], [0.04] * 17, 'trim', 5, cap=False))
        if hk == 'sun':
            for i in range(10):
                a = i / 10 * math.tau; p0 = V((hc.x + math.sin(a) * hw * 0.9, hc.y + hd * 1.05, hc.z + math.cos(a) * hh * 0.75)); add(tube([p0, p0 + V((math.sin(a), 0, math.cos(a))) * 0.25], [0.06, 0.0], 'trim', 4))
    elif hk == 'stars':
        for i in range(5):
            a = i / 5 * math.tau; p0 = V((hc.x + math.sin(a) * hw * 0.8, hc.y + math.cos(a) * hd * 0.8, top + 0.12)); add(sph(p0, 0.08, 'glow', 4, 3))
    elif hk == 'pagoda':
        for i, (r, z) in enumerate(((hw * 0.7, 0), (hw * 0.52, 0.16), (hw * 0.34, 0.3))):
            add(tube([(hc.x, hc.y, hz + z), (hc.x, hc.y, hz + z + 0.09)], [r, r * 0.35], 'trim', 8))
        add(tube([(hc.x, hc.y, hz + 0.38), (hc.x, hc.y, hz + 0.58)], [0.04, 0.0], 'trim', 4))
    elif hk == 'moon':
        add(tube([(hc.x - 0.22, hc.y - hd * 0.9, top + 0.08), (hc.x - 0.1, hc.y - hd * 0.95, top - 0.08), (hc.x + 0.08, hc.y - hd * 0.95, top - 0.08), (hc.x + 0.22, hc.y - hd * 0.9, top + 0.12)], [0.0, 0.05, 0.05, 0.0], 'glow', 5, flat=0.5))
    elif hk == 'kasa':
        R = hw * 1.45; add(tube([(hc.x, hc.y, top - hh * 0.25), (hc.x, hc.y, top - hh * 0.25 + R * 0.55)], [R, 0.0], 'wood', 12, lo=0.1, hi=0.7))
    elif hk == 'judge':
        add(tube([(hc.x, hc.y, hz - 0.1), (hc.x, hc.y, hz + 0.25)], [hw * 0.7, hw * 0.72], 'lacquer', 4))
        add(strip([(0, -hw * 0.9, hw * 0.9), (0.05, -hw * 0.9, hw * 0.9)], hd * 1.6, (hc.x, hc.y, hz + 0.27), (1, 0, 0), (0, 0, 1), 'lacquer'))
        add(strip([(0, -0.12, 0.12), (0.22, -0.12, 0.12)], 0.03, (hc.x, hc.y - hw * 0.72, hz - 0.02), (1, 0, 0), (0, 0, 1), 'trim'))
    elif hk == 'hood':
        add(sph((hc.x, hc.y + hd * 0.05, hc.z + hh * 0.15), (hw * 1.12, hd * 1.12, hh * 0.55), 'main', 12, 8, zmin=0.0))
        add(arc_skirt(hc, hw * 1.12, hd * 1.12, hw * 1.2, hd * 1.2, hc.z + hh * 0.16, hlo.z + hh * 0.05, 45, 315, 'main'))
    # ---- beard
    bd = (sp.get('beard') or {}).get('style'); bcol = 'hair' if (sp.get('hair') or {}).get('col') else 'paper'
    if bd in ('long', 'full'):
        w = hw * (0.55 if bd == 'long' else 0.8); L = 0.5 if bd == 'long' else 0.3
        add(strip([(0, -w, w), (L * 0.6, -w * 0.8, w * 0.8), (L, -w * 0.25, w * 0.25)], 0.16, (hc.x, hc.y - hd * 0.75, hc.z - hh * 0.22), (1, 0, 0), (0, -0.25, -1), bcol))
    if bd == 'mustache':
        for sx in (1, -1): add(tube([(hc.x, hc.y - hd * 0.98, hc.z - hh * 0.2), (hc.x + sx * 0.14, hc.y - hd * 0.96, hc.z - hh * 0.22), (hc.x + sx * 0.28, hc.y - hd * 0.85, hc.z - hh * 0.38)], [0.04, 0.035, 0.0], bcol, 5))
    # ---- back pieces (chest bone)
    bk = sp.get('back') or {}; kind = bk.get('kind'); by = B['back_y']; sz = B['sh_z']
    if kind == 'flames':
        for i in range(7):
            a = math.radians(-75 + i * 25); r0 = V((math.sin(a) * 0.35, by + 0.05, sz + math.cos(a) * 0.25)); d = V((math.sin(a), 0.25, math.cos(a))).normalized()
            add(tube([r0, r0 + d * 0.3, r0 + d * 0.6 + V((0, 0.05, 0.12))], [0.13, 0.1, 0.0], 'flame', 5, lo=0.0, hi=1.0), 'chest')
    elif kind in ('halo', 'mirror', 'sunflame', 'planets'):
        cz = H['c'].z + 0.05; R = 0.78
        pts = [(math.cos(i / 20 * math.tau) * R, by + 0.18, cz + math.sin(i / 20 * math.tau) * R) for i in range(21)]
        if kind == 'mirror': add(tube([(0, by + 0.2, cz), (0, by + 0.26, cz)], [R * 0.9, R * 0.9], 'steel', 16), 'chest')
        add(tube(pts, [0.05] * 21, 'glow' if kind != 'mirror' else 'trim', 5, cap=False), 'chest')
        if kind == 'sunflame':
            for i in range(12): a = i / 12 * math.tau; p0 = V((math.cos(a) * R, by + 0.18, cz + math.sin(a) * R)); add(tube([p0, p0 + V((math.cos(a), 0, math.sin(a))) * 0.3], [0.08, 0.0], 'flame', 4), 'chest')
        if kind == 'planets':
            for i in range(5): a = i / 5 * math.tau + 0.3; add(sph((math.cos(a) * R, by + 0.18, cz + math.sin(a) * R), 0.13, 'glow', 8, 5), 'chest')
    elif kind == 'wings':
        for sx in (1, -1):
            for j in range(4):
                ang = math.radians(15 + j * 18); d = V((sx * math.cos(ang), 0.35, math.sin(ang))).normalized(); L = (0.95 - j * 0.13) * (bk.get('span') or 1.2) / 1.2
                add(strip([(0, -0.07, 0.07), (L * 0.45, -0.2, 0.2), (L * 0.9, -0.12, 0.14), (L + 0.14, 0, 0.0001)], 0.04, (sx * 0.15, by + 0.05, sz + 0.05), V((0, 1, 0)).cross(d).normalized(), d, 'second' if j % 2 else 'main'), 'chest')
    elif kind == 'tails':
        n = 5 if sp.get('hero', {}).get('name', '').startswith('Kyubi') else 3
        for i in range(n):
            a = math.radians(-50 + i * (100 / max(1, n - 1))); r0 = V((0, by - 0.05, 0.62))
            pts = [r0, r0 + V((math.sin(a) * 0.25, 0.35, 0.05)), r0 + V((math.sin(a) * 0.5, 0.55, 0.4)), r0 + V((math.sin(a) * 0.6, 0.5, 0.8))]
            add(tube(pts, [0.07, 0.17, 0.15, 0.0], 'hair', 6, lo=0.0, hi=1.0), 'hips')
    elif kind == 'trees':
        for sx in (1, -1):
            b0 = V((sx * 0.3, by + 0.05, sz + 0.05)); add(tube([b0, b0 + V((0, 0, 0.25))], [0.04, 0.035], 'wood', 5), 'chest')
            for k, (r, z) in enumerate(((0.24, 0.2), (0.18, 0.36), (0.12, 0.5))): add(tube([b0 + V((0, 0, z)), b0 + V((0, 0, z + 0.2))], [r, 0.0], 'leaf', 6), 'chest')
    elif kind == 'talismans':
        for i in range(5):
            a = math.radians(-50 + i * 25); d = V((math.sin(a), 0.3, math.cos(a))).normalized()
            add(strip([(0.25, -0.05, 0.05), (0.6, -0.05, 0.05)], 0.01, (0, by + 0.1, sz), d.cross(V((0, 1, 0))).normalized(), d, 'paper'), 'chest')
    elif kind == 'spiderlegs':
        for sx in (1, -1):
            for j in range(3):
                b0 = V((sx * 0.12, by, sz - 0.1 - j * 0.12)); a = math.radians(-20 + j * 25)
                add(tube([b0, b0 + V((sx * 0.45, 0.25, 0.35 + math.sin(a) * 0.2)), b0 + V((sx * 0.85, 0.3, -0.1 + math.sin(a) * 0.3))], [0.05, 0.04, 0.0], 'dark', 5), 'chest')
    elif kind == 'shell':
        add(sph((0, by + 0.12, sz - 0.25), (0.5, 0.25, 0.55), 'leaf', 10, 7), 'chest')
    elif kind == 'serpents':
        for i in range(3):
            x = (i - 1) * 0.32; add(tube([(x, by, sz - 0.1), (x * 1.3, by + 0.25, sz + 0.25), (x * 1.5, by + 0.1, sz + 0.55), (x * 1.6, by - 0.05, sz + 0.7)], [0.08, 0.08, 0.07, 0.05], 'leaf', 6), 'chest')
    elif kind == 'quiver':
        add(tube([(-0.2, by + 0.08, sz - 0.4), (0.18, by + 0.12, sz + 0.2)], [0.1, 0.1], 'wood', 6), 'chest')
        for i in range(3): add(tube([(0.16 + i * 0.03, by + 0.12, sz + 0.18), (0.22 + i * 0.03, by + 0.14, sz + 0.34)], [0.04, 0.0], 'second', 4), 'chest')
    elif kind == 'drums':
        R = 0.85; cz = sz + 0.25
        add(tube([(math.cos(i / 20 * math.pi) * R, by + 0.15, cz + math.sin(i / 20 * math.pi) * R) for i in range(21)], [0.04] * 21, 'trim', 5, cap=False), 'chest')
        for i in range(7): a = i / 6 * math.pi; c = V((math.cos(a) * R, by + 0.15, cz + math.sin(a) * R)); add(tube([c + V((0, -0.06, 0)), c + V((0, 0.06, 0))], [0.14, 0.14], 'main', 8), 'chest')
    elif kind == 'clouds':
        for i, (x, z, r) in enumerate(((-0.5, 0.0, 0.2), (-0.3, 0.2, 0.24), (0.3, 0.2, 0.24), (0.5, 0.0, 0.2), (0, 0.32, 0.22))): add(sph((x, by + 0.2, sz + z), r, 'paper', 8, 5), 'chest')
    elif kind == 'bag':
        add(tube([(-0.7, by + 0.05, sz - 0.1), (-0.4, by + 0.15, sz + 0.35), (0, by + 0.2, sz + 0.5), (0.4, by + 0.15, sz + 0.35), (0.7, by + 0.05, sz - 0.1)], [0.15, 0.22, 0.24, 0.22, 0.15], 'paper', 8), 'chest')
    return P


def build_weapon(sp):
    """Parts in the hand-slot frame: grip at origin, +Z along the weapon."""
    w = sp.get('weapon') or {}; k = w.get('kind'); P = []; blade = 'glow' if w.get('glow') else 'steel'
    t = lambda *a, **kw: P.append(tube(*a, **kw))
    X, Y = (1, 0, 0), (0, 0, 1)
    if k in ('katana', 'dagger'):
        L = 1.1 if k == 'katana' else 0.55
        t([(0, 0, -0.28), (0, 0, 0.04)], [0.035, 0.035], 'lacquer', 6); t([(0, 0, 0.04), (0, 0, 0.08)], [0.08, 0.08], 'trim', 8)
        P.append(strip([(0.08, -0.05, 0.05), (L * 0.7, -0.05, 0.05), (L, -0.01, 0.03)], 0.02, (0, 0, 0), X, Y, blade))
    elif k == 'greatsword':
        t([(0, 0, -0.35), (0, 0, 0.05)], [0.045, 0.045], 'lacquer', 6); t([(-0.22, 0, 0.07), (0.22, 0, 0.07)], [0.045, 0.045], 'trim', 6)
        P.append(strip([(0.1, -0.1, 0.1), (1.25, -0.1, 0.1), (1.45, 0, 0.0001)], 0.04, (0, 0, 0), X, Y, blade))
    elif k == 'club':
        t([(0, 0, -0.42), (0, 0, 0.2)], [0.07, 0.07], 'lacquer', 8); t([(0, 0, 0.2), (0, 0, 0.3)], [0.12, 0.12], 'trim', 8)
        t([(0, 0, 0.3), (0, 0, 1.35)], [0.13, 0.23], 'iron', 8, lo=0.05, hi=0.9)
        for r in range(4):
            z = 0.45 + r * 0.24; rad = 0.13 + 0.1 * (z - 0.3) / 1.05
            for j in range(8): a = math.tau * (j + 0.5 * (r % 2)) / 8; n = V((math.cos(a), math.sin(a), 0)); p0 = V((0, 0, z)) + n * (rad - 0.01); t([p0, p0 + n * 0.09], [0.05, 0.0], 'trim', 4)
    elif k == 'mallet':
        t([(0, 0, -0.3), (0, 0, 0.75)], [0.05, 0.05], 'wood', 6); t([(-0.28, 0, 0.8), (0.28, 0, 0.8)], [0.2, 0.2], 'trim', 10); t([(-0.3, 0, 0.8), (-0.28, 0, 0.8)], [0.21, 0.21], 'main', 10)
    elif k in ('spear', 'naginata', 'trident', 'staff', 'bellstaff', 'lantern'):
        L = 1.7; t([(0, 0, -0.6), (0, 0, L)], [0.04, 0.04], 'wood' if k != 'staff' else 'lacquer', 6); t([(0, 0, L - 0.02), (0, 0, L + 0.06)], [0.07, 0.07], 'trim', 8)
        if k == 'spear': P.append(strip([(L + 0.04, -0.06, 0.06), (L + 0.2, -0.09, 0.09), (L + 0.5, 0, 0.0001)], 0.03, (0, 0, 0), X, Y, blade))
        if k == 'naginata': P.append(strip([(L + 0.04, -0.04, 0.06), (L + 0.3, -0.02, 0.1), (L + 0.6, 0.06, 0.12), (L + 0.72, 0.16, 0.17)], 0.025, (0, 0, 0), X, Y, blade))
        if k == 'trident':
            t([(-0.22, 0, L + 0.05), (0.22, 0, L + 0.05)], [0.035, 0.035], 'trim', 5)
            for x in (-0.2, 0, 0.2): t([(x, 0, L + 0.05), (x, 0, L + (0.42 if x == 0 else 0.32))], [0.035, 0.0], blade, 4)
        if k == 'staff': P.append(sph((0, 0, L + 0.2), 0.14, 'glow', 8, 6)); t([(0, 0, L + 0.04), (-0.1, 0, L + 0.25), (0, 0, L + 0.38), (0.1, 0, L + 0.25), (0, 0, L + 0.04)], [0.025] * 5, 'trim', 4, cap=False)
        if k == 'bellstaff':
            t([(0, 0, L + 0.05)] + [(math.sin(a) * 0.17, 0, L + 0.22 - math.cos(a) * 0.17) for a in [i / 10 * math.tau for i in range(1, 10)]] + [(0, 0, L + 0.05)], [0.025] * 11, 'trim', 4, cap=False)
            for s in (-1, 1): t([(s * 0.13, 0, L + 0.08), (s * 0.13, 0, L + 0.16)], [0.06, 0.06], 'trim', 6)
        if k == 'lantern': P.append(sph((0, 0.0, L + 0.25), (0.2, 0.2, 0.26), 'glow', 10, 7)); t([(0, 0, L + 0.47), (0, 0, L + 0.53)], [0.12, 0.12], 'lacquer', 8); t([(0, 0, L - 0.03), (0, 0, L + 0.03)], [0.12, 0.12], 'lacquer', 8)
    elif k == 'sickle':
        t([(0, 0, -0.25), (0, 0, 0.45)], [0.035, 0.035], 'wood', 6)
        P.append(strip([(0, 0.0, 0.08), (0.2, 0.02, 0.09), (0.38, 0.0, 0.06), (0.48, -0.06, 0.0001)], 0.02, (0, 0, 0.42), (0, 0, -1), (1, 0, 0.15), blade))
    elif k == 'fan':
        t([(0, 0, -0.05), (0, 0, 0.12)], [0.03, 0.03], 'lacquer', 5)
        for j in range(7):
            a = math.radians(-60 + j * 20); d = V((math.sin(a), 0, math.cos(a)))
            P.append(strip([(0.08, -0.06, 0.06), (0.5, -0.11, 0.11)], 0.015, (0, 0, 0.05), V((math.cos(a), 0, -math.sin(a))), d, 'trim' if j % 2 else 'paper'))
    elif k in ('orb', 'talisman'):
        if k == 'orb': P.append(sph((0, 0, 0.32), 0.17, 'glow', 10, 7))
        else: P.append(strip([(0.05, -0.07, 0.07), (0.5, -0.07, 0.07)], 0.01, (0, 0, 0), X, Y, 'paper'))
    elif k in ('bow', 'sunbow'):
        pts = [(0, -0.08 * math.cos(a * math.pi / 2) ** 2 + 0.08, a * 0.75) for a in [i / 8 * 2 - 1 for i in range(9)]]
        pts = [(0, 0.18 * (1 - (z / 0.75) ** 2), z) for (_, _, z) in pts]
        t(pts, [0.03] * 9, 'trim' if k == 'sunbow' else 'wood', 5, cap=False); t([(0, 0, -0.75), (0, 0, 0.75)], [0.008, 0.008], 'paper', 3)
    elif k == 'pipe':
        t([(0, 0, -0.1), (0, 0, 0.6)], [0.025, 0.025], 'lacquer', 5); t([(0, 0, 0.6), (0, -0.08, 0.66)], [0.04, 0.05], 'trim', 6)
    elif k == 'lute':
        t([(0, 0, -0.1), (0, 0, 0.5)], [0.035, 0.03], 'wood', 5); P.append(sph((0, 0, 0.05), (0.22, 0.06, 0.3), 'wood', 10, 7))
    elif k == 'bell':
        t([(0, 0, -0.2), (0, 0, 0.6)], [0.04, 0.04], 'wood', 6); t([(0, 0, 0.6), (0, 0, 1.0)], [0.12, 0.3], 'trim', 12)
    return P


CLIPSET = {   # attack style -> idle / attack clips / special
    'melee1': dict(idle='Idle', atk=['1H_Melee_Attack_Slice_Diagonal', '1H_Melee_Attack_Slice_Horizontal', '1H_Melee_Attack_Chop'], ult='2H_Melee_Attack_Spin'),
    'stab1': dict(idle='Idle', atk=['1H_Melee_Attack_Stab', '1H_Melee_Attack_Slice_Diagonal', '1H_Melee_Attack_Slice_Horizontal'], ult='2H_Melee_Attack_Spin'),
    'melee2': dict(idle='2H_Melee_Idle', atk=['2H_Melee_Attack_Chop', '2H_Melee_Attack_Slice'], ult='2H_Melee_Attack_Spin'),
    'pole': dict(idle='2H_Melee_Idle', atk=['2H_Melee_Attack_Stab', '2H_Melee_Attack_Slice'], ult='2H_Melee_Attack_Spin'),
    'cast': dict(idle='Idle', atk=['Spellcast_Shoot'], ult='Spellcast_Raise'),
    'bow': dict(idle='Idle', atk=['1H_Ranged_Shoot'], ult='Spellcast_Raise'),
}


def style_of(sp):
    k = (sp.get('weapon') or {}).get('kind'); a = sp['hero']['attack']
    if a == 'arrow': return 'bow'
    if a in ('melee', 'blade'):
        if k in ('club', 'greatsword', 'mallet', 'bell'): return 'melee2'
        if k in ('spear', 'naginata', 'trident', 'staff', 'bellstaff'): return 'pole'
        if k in ('dagger', 'sickle'): return 'stab1'
        if k is None: return 'melee2'
        return 'melee1'
    return 'cast'


def base_of(sp):
    ok = (sp.get('outfit') or {}).get('kind')
    if ok == 'armor': return 'Knight'
    if ok == 'bare': return 'Barbarian'
    if ok == 'ninja': return 'Rogue_Hooded' if (sp.get('hair') or {}).get('style') == 'hood' else 'Rogue'
    if ok == 'hakama': return 'Rogue'
    return 'Mage'


def build(hid):
    global MAT
    sp = SPECS[hid]; base = base_of(sp); C = colours(sp)
    tex = os.path.join(OUT, f'h_{hid}_tex.png'); make_texture(base, C, tex)
    arm = load(D + base + '.glb'); arm.data.pose_position = 'REST'; bpy.context.view_layer.update()
    keep_cape = (sp.get('back') or {}).get('kind') == 'cape'
    ref = None
    for o in list(bpy.data.objects):
        if o.type != 'MESH': continue
        if o.parent_type == 'BONE' and o.parent_bone == 'handslot.r' and ref is None and o.name in ('1H_Sword', '2H_Staff', 'Knife', '2H_Axe'):
            ref = (o.parent, o.parent_type, o.parent_bone, o.matrix_parent_inverse.copy(), o.matrix_basis.copy()); bpy.data.objects.remove(o); continue
        if o.parent_type == 'BONE' and not (keep_cape and o.name.endswith('_Cape')): bpy.data.objects.remove(o)
    MAT = [o for o in bpy.data.objects if o.type == 'MESH'][0].data.materials[0]
    img = bpy.data.images.load(tex); img.pack()
    for n in MAT.node_tree.nodes:
        if n.type == 'TEX_IMAGE': n.image = img; n.interpolation = 'Closest'
    hk, ak = BUILD.get(sp.get('build'), (1.0, 1.0))
    head = [o for o in bpy.data.objects if o.type == 'MESH' and '_Head' in o.name][0]
    neck = arm.matrix_world @ arm.data.bones['head'].head_local
    scale_mesh(head, neck, hk)
    for o in bpy.data.objects:
        if o.type == 'MESH' and ('_Arm' in o.name):
            lo, hi = bbox(o); scale_mesh(o, (lo + hi) / 2, ak)
    if sp.get('build') == 'round':
        b = [o for o in bpy.data.objects if o.type == 'MESH' and o.name.endswith('_Body')][0]; lo, hi = bbox(b); scale_mesh(b, (lo + hi) / 2, (1.22, 1.22, 1.0))
    bpy.context.view_layer.update()
    hlo, hhi = bbox(head)
    H = {'c': (hlo + hhi) / 2, 'w': (hhi.x - hlo.x) / 2, 'd': (hhi.y - hlo.y) / 2, 'top': hhi.z, 'lo': hlo, 'h': hhi.z - hlo.z}
    body = [o for o in bpy.data.objects if o.type == 'MESH' and o.name.endswith('_Body')][0]
    vs = [body.matrix_world @ v.co for v in body.data.vertices]; blo, bhi = bbox(body)
    B = {'back_y': max(v.y for v in vs if v.z > bhi.z - 0.45), 'sh_z': bhi.z - 0.15}
    parts = build_parts(sp, H, B)
    # tiger loincloth for bare oni with a gold sash colour (Aka-oni, Ao-oni, Raijin)
    if (sp.get('outfit') or {}).get('kind') == 'bare':
        bm = bmesh.new(); SEG = 16; rings = []
        for zt, rx, ry, drop in ((0.70, 0.425, 0.375, 0.0), (0.58, 0.445, 0.395, 0.05), (0.47, 0.47, 0.42, 0.13)):
            rings.append([bm.verts.new((rx * math.sin(2 * math.pi * k / SEG), -0.03 + ry * math.cos(2 * math.pi * k / SEG), zt - drop * abs(math.cos(2 * math.pi * k / SEG)))) for k in range(SEG)])
        for r0, r1 in zip(rings, rings[1:]):
            for k in range(SEG): bm.faces.new((r0[k], r0[(k + 1) % SEG], r1[(k + 1) % SEG], r1[k]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); loin = obj_from(bm)
        tg = ((sp.get('outfit') or {}).get('col2') == 0xD9A441)
        uv = loin.data.uv_layers.new(name='UVMap').data; si = SW.index('tiger' if tg else 'second')
        for p in loin.data.polygons:
            ks = [loin.data.loops[li].vertex_index % SEG for li in p.loop_indices]
            for li in p.loop_indices:
                vi = loin.data.loops[li].vertex_index; k = vi % SEG; r = vi // SEG
                if k == 0 and SEG - 1 in ks: k = SEG
                uv[li].uv = ((si + 0.04 + 0.92 * k / SEG) / 16, 0.25 * (1 - (0.1 + 0.4 * r)))
        parts.append((loin, 'hips'))
        parts.append((tube([(0.46 * math.sin(2 * math.pi * k / 12), -0.03 + 0.41 * math.cos(2 * math.pi * k / 12), 0.71) for k in range(13)], [0.07] * 13, 'lacquer', 6, cap=False), 'hips'))
    for o, bone in parts:
        mw = o.matrix_world.copy(); o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = bone; bpy.context.view_layer.update(); o.matrix_world = mw
    for p in build_weapon(sp):
        p.parent, p.parent_type, p.parent_bone = ref[0], ref[1], ref[2]; p.matrix_parent_inverse = ref[3].copy(); p.matrix_basis = ref[4].copy()
    bpy.context.view_layer.update()
    for o in [o for o in bpy.data.objects if o.type == 'MESH']:
        if o.parent_type == 'BONE':
            bone = o.parent_bone; mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
            bpy.context.view_layer.objects.active = o
            for x in bpy.data.objects: x.select_set(x == o)
            bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
            vg = o.vertex_groups.new(name=bone); vg.add([v.index for v in o.data.vertices], 1.0, 'REPLACE')
    for x in bpy.data.objects: x.select_set(x.type == 'MESH')
    bpy.context.view_layer.objects.active = body; bpy.ops.object.join(); body.name = 'h_' + hid
    for p in body.data.polygons: p.use_smooth = False
    if not any(m.type == 'ARMATURE' for m in body.modifiers): md = body.modifiers.new('Armature', 'ARMATURE'); md.object = arm
    body.parent = arm
    tris = sum(len(p.vertices) - 2 for p in body.data.polygons)
    for a in list(bpy.data.actions):
        if a.name not in ('Idle', '2H_Melee_Idle', 'Spellcast_Shoot', '1H_Melee_Attack_Slice_Diagonal', '2H_Melee_Attack_Chop', '2H_Melee_Attack_Stab', '1H_Ranged_Shoot', '1H_Melee_Attack_Stab'): bpy.data.actions.remove(a)
    arm.data.pose_position = 'POSE'
    st = style_of(sp); cs = CLIPSET[st]
    setup_render(300, target=(0, 0, 1.15), dist=6.6, elev=16, azim=30)
    pose_at(arm, cs['atk'][0], 8); render(os.path.join(OUT, f'h_{hid}.png'))
    arm.animation_data.action = None
    for pb in arm.pose.bones: pb.matrix_basis = mathutils.Matrix()
    for a in list(bpy.data.actions): bpy.data.actions.remove(a)
    for o in list(bpy.data.objects):
        if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f'h_{hid}.glb'), export_format='GLB', export_animations=False, export_image_format='AUTO',
                              export_yup=True, export_apply=False, export_skins=True, export_morph=False, export_lights=False, export_cameras=False)
    return {'id': hid, 'base': base, 'tris': tris, 'style': st, **cs}


meta = {}
for hid in IDS:
    try:
        meta[hid] = build(hid); print('BUILT', hid, json.dumps(meta[hid]))
    except Exception as e:
        import traceback; traceback.print_exc(); print('FAILED', hid, e)
json.dump(meta, open(os.path.join(OUT, 'meta_' + ('all' if len(sys.argv) <= 3 else '_'.join(IDS[:2])) + '.json'), 'w'), indent=1)
