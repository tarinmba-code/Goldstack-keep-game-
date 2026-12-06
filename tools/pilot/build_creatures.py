# Build Goldstack's creature heroes in Blender: scripted creature rigs (quad, serpent, fish, spider, blob), primitive meshes bound
# rigidly to bones, a per-creature palette texture and 7 hand-keyed clips (Idle, Run, Attack_A, Attack_B, Cast, Hit, Death).
# usage: python3 -I build_creatures.py OUTDIR [id ...]
import sys, math, os, json, bpy, bmesh, mathutils
sys.path.insert(0, '/home/claude/bltools')
from kk import setup_render, render
from PIL import Image
V = mathutils.Vector; Q = mathutils.Quaternion
OUT = sys.argv[1] if __name__ == '__main__' else '/tmp/bc_unused'; os.makedirs(OUT, exist_ok=True)
GLD, DARK, IVORY, WATER = 0xF5C542, 0x1E1A22, 0xF2EAD8, 0x6FC8F0

SPECS = {
    'nue': dict(plan='quad', L=1.8, H=0.85, W=0.5, col=0xD8842A, col2=0x1E1410, belly=0xF2D8A8, stripes=True, headKind='monkey', headCol=0x8C5A2A,
                muzzle=0xE07A5A, mane=0x6B4A2A, tail='snake', tailCol=0x3F7A3A, fangs=True, eye=0xFFC531, clouds=0x8E8E9A),
    'kirin': dict(plan='quad', L=1.8, H=1.0, W=0.4, col=0xE8C050, col2=0x2F8F8A, belly=0xFFF0C0, headKind='deer', headCol=0xF5D060, muzzle=0xFFF0C0,
                  mane=0x6FD8C8, maneTip=0xF4FFFC, horn=GLD, tail='fluffy', tailCol=0x6FD8C8, tailTip=0xF4FFFC, legFire=0x4E9CFF, hoof=GLD, eye=0x2AC8FF, scales=0x3EB0A0),
    'raiju': dict(plan='quad', L=1.6, H=0.85, W=0.4, col=0xF4F4FA, col2=0x3E6EC8, belly=0xFFFFFF, stripes=True, headKind='beast', headCol=0xF4F4FA, muzzle=0xFFFFFF,
                  mane=0x6E9CFF, maneTip=0xFFF27A, tail='lightning', tailCol=0x3E6EC8, eye=0x6FE3FF, fangs=True, legFire=0xFFF27A),
    'baku': dict(plan='quad', L=1.8, H=0.9, W=0.55, col=0x3E3A8C, col2=0x8C8AD8, belly=0x8C8AD8, stripes=True, headKind='elephant', headCol=0x4E4AA0, muzzle=0x6E6AC8,
                 mane=0x6E6AC8, tail='fluffy', tailCol=0x6E6AC8, tailTip=0xDCDAF8, eye=0xF5C542, horn=IVORY),
    'ryujin': dict(plan='serpent', heads=1, seg=9, r=0.25, neck=1.1, col=0x2F9F88, col2=0x6FD8C0, belly=0xF5E2A0, horn=GLD, whisk=GLD, mane=0xF5C542,
                   spines=GLD, eye=0xFFE27A, orb=0xDCF4FF, waves=True),
    'orochi': dict(plan='serpent', heads=5, seg=7, r=0.2, neck=0.95, col=0x2F6A2A, col2=0x6AB048, belly=0xE0D8A0, horn=GLD, eye=0xFF3A2A, spines=0x1E3A1A, mane=0x8CA04A),
    'kuzuryu': dict(plan='serpent', heads=5, seg=7, r=0.18, neck=0.95, col=0x1E5AA8, col2=0x5A9CE0, belly=0xDCEEFA, horn=0xDCE6FF, eye=0xFFF27A, whisk=0x9FE6FF,
                    mane=0xDCE6FF, spines=0xDCE6FF, waves=True),
    'namazu': dict(plan='fish', kind='catfish', col=0x4E5A6E, col2=0xE8DCC0, belly=0xE8DCC0, moss=0x6E8A3A, mane=0x6E8A3A, eye=0xE8B030, fin=0x3A4450),
    'shachi': dict(plan='fish', kind='tiger', col=0xF5B820, col2=0x2A1E14, belly=0xFFF0C8, fin=0x3EA8A0, eye=0x6FE36F, muzzle=0xFFF4C8, scales=0xE8A010),
    'tsuchi': dict(plan='spider', col=0x3A2A55, col2=0x8E72C0, eye=0xFF2A2A, mark=0xD8342C),
    'umibozu': dict(plan='blob', col=0x14203A, col2=0x4E8CC8, eye=0x9FE6FF),
}
IDS = (sys.argv[2:] or list(SPECS)) if __name__ == '__main__' else []
SW = ['col', 'col2', 'belly', 'head', 'muzzle', 'mane', 'maneTip', 'eye', 'horn', 'tail', 'tailTip', 'fin', 'stripes', 'dark', 'ivory', 'water']


def rgb(c): return ((c >> 16) & 255, (c >> 8) & 255, c & 255)


def make_tex(sp, path):
    cols = {'col': sp['col'], 'col2': sp['col2'], 'belly': sp.get('belly', sp['col2']), 'head': sp.get('headCol', sp['col']), 'muzzle': sp.get('muzzle', sp.get('belly', sp['col2'])),
            'mane': sp.get('mane', sp['col2']), 'maneTip': sp.get('maneTip', sp.get('mane', sp['col2'])), 'eye': sp.get('eye', 0xFFE27A), 'horn': sp.get('horn', IVORY),
            'tail': sp.get('tailCol', sp['col']), 'tailTip': sp.get('tailTip', sp.get('tailCol', sp['col'])), 'fin': sp.get('fin', sp['col2']), 'dark': DARK,
            'ivory': IVORY, 'water': WATER}
    W, H = 256, 64; im = Image.new('RGB', (W, H)); px = im.load(); sw = W // 16
    for i, n in enumerate(SW):
        for y in range(H):
            fv = y / H
            for x in range(sw):
                fu = x / sw
                if n == 'stripes':
                    s = math.sin((fu * 3.0 + 0.12 * math.sin(fv * 8)) * math.tau); c = rgb(sp['col2'] if s > 0.45 else sp['col'])
                elif n in ('eye', 'water'): c = tuple(min(255, int(v * (1.25 - 0.3 * fv))) for v in rgb(cols[n]))
                else: c = rgb(cols[n])
                if n not in ('eye', 'water'): c = tuple(min(255, int(v * (1.12 - 0.42 * fv))) for v in c)
                px[i * sw + x, y] = c
    im.save(path)


MAT = None
def obj_from(bm):
    me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o); me.materials.append(MAT); return o


def paint(o, sw, lo=0.1, hi=0.9, span=None):
    me = o.data; uv = me.uv_layers.new(name='UVMap').data if not me.uv_layers else me.uv_layers[0].data
    zs = [v.co.z for v in me.vertices]; z0, z1 = min(zs), max(zs); sp = (z1 - z0) or 1; i = SW.index(sw)
    if span is not None: ss = [v.co[span] for v in me.vertices]; s0, s1 = min(ss), max(ss)
    for p in me.polygons:
        for li in p.loop_indices:
            v = me.vertices[me.loops[li].vertex_index]; t = (v.co.z - z0) / sp
            fu = 0.5 if span is None else 0.05 + 0.9 * (v.co[span] - s0) / ((s1 - s0) or 1)
            uv[li].uv = ((i + fu) / 16, 1 - (lo + (hi - lo) * (1 - t)))
    return o


def tube(pts, radii, sw, segs=7, cap=True, lo=0.1, hi=0.9, flat=1.0):
    pts = [V(p) for p in pts]; bm = bmesh.new(); rings = []
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized(); a = d.orthogonal().normalized(); b = d.cross(a); r = radii[i]
        if r <= 1e-4: rings.append([bm.verts.new(p)]); continue
        rings.append([bm.verts.new(p + (a * math.cos(math.tau * k / segs) * flat + b * math.sin(math.tau * k / segs)) * r) for k in range(segs)])
    for r0, r1 in zip(rings, rings[1:]):
        if len(r1) == 1:
            for k in range(segs): bm.faces.new((r0[k], r0[(k + 1) % segs], r1[0]))
        elif len(r0) == 1:
            for k in range(segs): bm.faces.new((r0[0], r1[(k + 1) % segs], r1[k]))
        else:
            for k in range(segs): bm.faces.new((r0[k], r0[(k + 1) % segs], r1[(k + 1) % segs], r1[k]))
    if cap and len(rings[0]) > 1: bm.faces.new(rings[0][::-1])
    if cap and len(rings[-1]) > 1: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return paint(obj_from(bm), sw, lo, hi)


def sph(c, r, sw, seg=12, ring=8, lo=0.1, hi=0.9, span=None, rot=None):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=ring, radius=1.0)
    M = mathutils.Matrix.Diagonal((*r, 1)) if isinstance(r, (tuple, list)) else mathutils.Matrix.Scale(r, 4)
    if rot: M = rot.to_matrix().to_4x4() @ M
    bmesh.ops.transform(bm, matrix=mathutils.Matrix.Translation(V(c)) @ M, verts=bm.verts); return paint(obj_from(bm), sw, lo, hi, span)


def cone(a, b, r, sw, segs=5): return tube([a, b], [r, 0.0], sw, segs)


class Rig:
    def __init__(self):
        a = bpy.data.armatures.new('rig'); self.o = bpy.data.objects.new('rig', a); bpy.context.scene.collection.objects.link(self.o)
        bpy.context.view_layer.objects.active = self.o; self.bones = []; self.parts = []
    def bone(self, n, parent, head): self.bones.append((n, parent, V(head)))
    def add(self, bone, o): self.parts.append((o, bone)); return o
    def finish(self):
        bpy.context.view_layer.objects.active = self.o; bpy.ops.object.mode_set(mode='EDIT'); eb = self.o.data.edit_bones
        for n, p, h in self.bones:
            b = eb.new(n); b.head = h; b.tail = h + V((0, 0, 0.12)); b.roll = 0
            if p: b.parent = eb[p]
        bpy.ops.object.mode_set(mode='OBJECT')
        for pb in self.o.pose.bones: pb.rotation_mode = 'QUATERNION'
        objs = []
        for o, bone in self.parts:
            vg = o.vertex_groups.new(name=bone); vg.add([v.index for v in o.data.vertices], 1.0, 'REPLACE'); objs.append(o)
        for x in bpy.data.objects: x.select_set(x in objs)
        bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); m = objs[0]; m.name = 'creature'
        for p in m.data.polygons: p.use_smooth = False
        md = m.modifiers.new('Armature', 'ARMATURE'); md.object = self.o; m.parent = self.o
        self.mesh = m; return m


def pose(rig, f, frame):
    """f(name) -> (euler in armature-space axes (x=pitch: +front down, y=bank, z=yaw), location in armature space) or None"""
    for pb in rig.o.pose.bones:
        r = f(pb.name)
        R0 = pb.bone.matrix_local.to_3x3()
        if r is None: pb.rotation_quaternion = Q(); pb.location = V()
        else:
            e, loc = r[0], r[1]; qa = mathutils.Euler(e, 'XYZ').to_quaternion()
            pb.rotation_quaternion = (R0.inverted() @ qa.to_matrix() @ R0).to_quaternion(); pb.location = R0.inverted() @ V(loc)
        pb.keyframe_insert('rotation_quaternion', frame=frame); pb.keyframe_insert('location', frame=frame)
        if pb.name in ('root', 'body') or (r is not None and len(r) > 2):
            pb.scale = V(r[2]) if (r is not None and len(r) > 2) else V((1, 1, 1)); pb.keyframe_insert('scale', frame=frame)


def clip(rig, name, dur, fn, loop=True):
    act = bpy.data.actions.new(name); act.use_fake_user = True; rig.o.animation_data_create(); rig.o.animation_data.action = act
    n = max(2, int(round(dur * 24 / 2)))
    for i in range(n + 1):
        t = i / n; ph = t * math.tau
        pose(rig, lambda b: fn(b, t, ph), 1 + i * 2)
    return act


S = math.sin; C = math.cos
def ease(t): return t * t * (3 - 2 * t)
def pulse(t, a, b): return 0.0 if t < a or t > b else S((t - a) / (b - a) * math.pi)


# ------------------------------------------------------------------ QUAD
def build_quad(sp, R):
    L, H, W = sp['L'], sp['H'], sp['W']; hc = V((0, -L * 0.56, H + 0.72))
    R.bone('root', None, (0, 0, 0)); R.bone('hips', 'root', (0, L * 0.28, H + 0.1)); R.bone('chest', 'hips', (0, -0.05, H + 0.14))
    R.bone('neck', 'chest', (0, -L * 0.4, H + 0.3)); R.bone('head', 'neck', (0, -L * 0.5, H + 0.6))
    legs = []
    for side, sx in (('l', 1), ('r', -1)):
        for fb, y, par in (('F', -L * 0.3, 'chest'), ('R', L * 0.3, 'hips')):
            u, d = f'{fb}u.{side}', f'{fb}d.{side}'; R.bone(u, par, (sx * W * 0.62, y, H + 0.05)); R.bone(d, u, (sx * W * 0.62, y + (0.04 if fb == 'F' else -0.06), H * 0.48)); legs.append((u, d, sx, y, fb))
    tl = 1.2; R.bone('t1', 'hips', (0, L * 0.48, H + 0.22)); R.bone('t2', 't1', (0, L * 0.48 + tl * 0.33, H + 0.42)); R.bone('t3', 't2', (0, L * 0.48 + tl * 0.62, H + 0.66))
    st = 'stripes' if sp.get('stripes') else 'col'
    R.add('hips', sph((0, L * 0.18, H + 0.16), (W * 0.95, L * 0.33, H * 0.33), st, 14, 9, span=1))
    R.add('hips', sph((0, L * 0.15, H + 0.04), (W * 0.8, L * 0.27, H * 0.22), 'belly'))
    R.add('chest', sph((0, -L * 0.16, H + 0.2), (W * 1.02, L * 0.32, H * 0.37), st, 14, 9, span=1))
    R.add('chest', sph((0, -L * 0.2, H + 0.06), (W * 0.82, L * 0.26, H * 0.25), 'belly'))
    if sp.get('scales'):
        for i in range(6): R.add('chest' if i < 3 else 'hips', sph((0, -L * 0.3 + i * L * 0.12, H + 0.2 + H * 0.36), (0.07, 0.12, 0.05), 'col2', 6, 4))
    R.add('neck', tube([(0, -L * 0.36, H + 0.22), (0, -L * 0.47, H + 0.45), (0, -L * 0.52, H + 0.62)], [0.24, 0.21, 0.19], 'col'))
    # mane round the neck
    for i in range(9):
        a = math.radians(-120 + i * 30); p0 = V((S(a) * 0.18, -L * 0.45 + C(a) * 0.05 + 0.08, H + 0.5 + C(a) * 0.08)); d = V((S(a) * 0.7, 0.55, 0.5)).normalized()
        R.add('neck', tube([p0, p0 + d * 0.2, p0 + d * 0.38], [0.11, 0.08, 0.0], 'mane' if i % 2 else 'maneTip', 5))
    # head
    hk = sp['headKind']; R.add('head', sph(hc, (0.3, 0.3, 0.28), 'head', 12, 9))
    front = hc + V((0, -0.26, -0.05))
    for sx in (1, -1): R.add('head', sph(hc + V((sx * 0.13, -0.25, 0.06)), (0.06, 0.03, 0.07), 'eye', 6, 4))
    if hk in ('monkey',):
        R.add('head', sph(front + V((0, 0.02, -0.05)), (0.2, 0.12, 0.15), 'muzzle'))
        for sx in (1, -1): R.add('head', sph(hc + V((sx * 0.3, 0.02, 0.02)), (0.07, 0.05, 0.09), 'mane', 6, 4)); R.add('head', sph(hc + V((sx * 0.28, -0.05, -0.12)), (0.09, 0.08, 0.09), 'mane', 6, 4))
    if hk in ('deer', 'beast', 'tiger'):
        L2 = 0.3 if hk == 'deer' else 0.22
        R.add('head', tube([hc + V((0, -0.15, -0.06)), front + V((0, -L2 * 0.6, -0.06)), front + V((0, -L2, -0.08))], [0.17, 0.13, 0.1], 'muzzle'))
        R.add('head', sph(front + V((0, -L2 - 0.02, -0.06)), 0.05, 'dark', 6, 4))
        for sx in (1, -1):
            if hk == 'deer': R.add('head', cone(hc + V((sx * 0.2, 0.05, 0.12)), hc + V((sx * 0.38, 0.12, 0.2)), 0.06, 'head'))
            else: R.add('head', cone(hc + V((sx * 0.17, 0.05, 0.2)), hc + V((sx * 0.24, 0.1, 0.48)), 0.09, 'col2' if hk == 'beast' else 'head'))
    if hk == 'deer':
        for sx in (1, -1):
            b0 = hc + V((sx * 0.1, 0.05, 0.24))
            R.add('head', tube([b0, b0 + V((sx * 0.08, 0.1, 0.25)), b0 + V((sx * 0.14, 0.25, 0.45))], [0.045, 0.035, 0.0], 'horn'))
            R.add('head', cone(b0 + V((sx * 0.08, 0.1, 0.24)), b0 + V((sx * 0.25, 0.0, 0.38)), 0.03, 'horn')); R.add('head', cone(b0 + V((sx * 0.12, 0.2, 0.38)), b0 + V((sx * 0.25, 0.3, 0.52)), 0.025, 'horn'))
            R.add('head', tube([front + V((sx * 0.08, -0.25, -0.05)), front + V((sx * 0.3, -0.3, -0.12)), front + V((sx * 0.45, -0.2, -0.25))], [0.02, 0.015, 0.0], 'horn', 4))
    if hk == 'elephant':
        R.add('head', tube([front + V((0, 0, -0.05)), front + V((0, -0.12, -0.25)), front + V((0, -0.1, -0.5)), front + V((0, -0.2, -0.62))], [0.11, 0.09, 0.07, 0.05], 'head'))
        for sx in (1, -1):
            R.add('head', sph(hc + V((sx * 0.36, 0.05, 0.0)), (0.05, 0.24, 0.28), 'muzzle', 8, 6))
            R.add('head', tube([front + V((sx * 0.12, 0, -0.12)), front + V((sx * 0.18, -0.15, -0.25)), front + V((sx * 0.14, -0.3, -0.18))], [0.045, 0.035, 0.0], 'ivory', 5))
    if hk == 'tiger':
        for sx in (1, -1): R.add('head', sph(hc + V((sx * 0.22, 0.05, 0.24)), (0.08, 0.04, 0.08), 'col2', 6, 4))
    if sp.get('fangs'):
        for sx in (1, -1): R.add('head', cone(front + V((sx * 0.07, -0.1 if hk != 'monkey' else 0, -0.12)), front + V((sx * 0.07, -0.12 if hk != 'monkey' else -0.02, -0.26)), 0.03, 'ivory', 4))
    # legs
    for u, d, sx, y, fb in legs:
        x = sx * W * 0.62; R.add(u, tube([(x * 0.85, y, H + 0.22), (x, y + (0.04 if fb == 'F' else -0.06), H * 0.48)], [0.2, 0.15], 'col'))
        y2 = y + (0.04 if fb == 'F' else -0.06); R.add(d, tube([(x, y2, H * 0.5), (x, y2, 0.08)], [0.14, 0.11], 'col')); R.add(d, sph((x, y2, H * 0.48), 0.15, 'col', 8, 6))
        R.add(d, sph((x, y2 - 0.05, 0.08), (0.15, 0.19, 0.1), 'horn' if sp.get('hoof') else 'col2', 8, 5))
        if sp.get('legFire'):
            for k in range(3): R.add(d, cone((x + (k - 1) * 0.06, y2 + 0.05, H * 0.3), (x + (k - 1) * 0.1, y2 + 0.22, H * 0.45), 0.05, 'maneTip' if sp['legFire'] == 0xFFF27A else 'eye', 4))
    # tail
    tk = sp.get('tail'); t0 = V((0, L * 0.48, H + 0.22)); t1p = V((0, L * 0.48 + tl * 0.33, H + 0.42)); t2p = V((0, L * 0.48 + tl * 0.62, H + 0.66)); t3p = V((0, L * 0.48 + tl * 0.9, H + 0.95))
    if tk == 'snake':
        R.add('t1', tube([t0, t1p], [0.09, 0.08], 'tail')); R.add('t2', tube([t1p, t2p], [0.08, 0.075], 'tail')); R.add('t3', tube([t2p, t3p], [0.075, 0.07], 'tail'))
        R.add('t3', sph(t3p + V((0, 0.02, 0.05)), (0.12, 0.17, 0.1), 'tail', 8, 6))
        for sx in (1, -1): R.add('t3', sph(t3p + V((sx * 0.07, -0.08, 0.1)), 0.035, 'eye', 5, 4))
    elif tk == 'lightning':
        R.add('t1', tube([t0, t0 + V((0.12, 0.2, 0.15)), t1p], [0.08, 0.08, 0.07], 'tail')); R.add('t2', tube([t1p, t1p + V((-0.15, 0.12, 0.15)), t2p], [0.07, 0.07, 0.06], 'tail'))
        R.add('t3', tube([t2p, t2p + V((0.15, 0.1, 0.15)), t3p], [0.06, 0.05, 0.0], 'maneTip'))
    else:
        R.add('t1', tube([t0, t1p], [0.08, 0.13], 'tail')); R.add('t2', tube([t1p, t2p], [0.13, 0.17], 'tail')); R.add('t3', tube([t2p, t3p + V((0, 0, 0.05))], [0.17, 0.0], 'tailTip'))
    if sp.get('clouds'):
        for i in range(6): a = (i / 5 - 0.5) * 2.4; R.add('hips', sph((S(a) * 0.5, L * 0.22 + C(a) * 0.12, H + 0.5), (0.2, 0.15, 0.13), 'col2' if False else 'dark' if False else 'mane', 8, 5))

    def bob(t, k=1): return S(t * math.tau * k)
    def idle(b, t, ph):
        if b == 'chest': return ((0.03 * S(ph), 0, 0), (0, 0, 0))
        if b == 'neck': return ((0.05 * S(ph + 1), 0, 0.12 * S(ph * 0.5 + 0.3)), (0, 0, 0))
        if b == 'head': return ((-0.08 * S(ph), 0, 0.15 * S(ph * 0.5)), (0, 0, 0))
        if b[0] == 't': i = int(b[1]); return ((-0.1 * i * 0.3 * S(ph + i), 0, 0.35 * S(ph + i * 0.7)), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0, 0.015 * S(ph * 2)))
    def run(b, t, ph):
        if b == 'root': return ((0, 0, 0), (0, 0, 0.09 * abs(S(ph))))
        if b == 'hips': return ((0.06 * S(ph * 2), 0, 0), (0, 0, 0))
        if b == 'chest': return ((-0.08 * S(ph * 2 + 1), 0, 0), (0, 0, 0))
        if b == 'neck': return ((0.12 * S(ph * 2 + 0.5), 0, 0), (0, 0, 0))
        if b == 'head': return ((-0.1 * S(ph * 2 + 0.5), 0, 0), (0, 0, 0))
        if b[0] == 't': i = int(b[1]); return ((0.3 * S(ph * 2 + i), 0, 0.2 * S(ph + i)), (0, 0, 0))
        if '.' in b:
            fb, part, side = b[0], b[1], b[-1]
            off = (0 if (fb == 'F') == (side == 'l') else math.pi)
            if part == 'u': return ((0.65 * S(ph + off), 0, 0), (0, 0, 0))
            return ((-0.6 * max(0, S(ph + off + 1.2)), 0, 0), (0, 0, 0))
    def atk_a(b, t, ph):   # pounce bite
        w = ease(min(1, t / 0.35)); s = pulse(t, 0.35, 0.75); back = 1 - ease(max(0, (t - 0.7) / 0.3)) if t > 0.7 else 1
        if b == 'root': return ((0, 0, 0), (0, -0.55 * s, 0.25 * s))
        if b == 'hips': return ((-0.25 * w * (1 - s) * back + 0.15 * s, 0, 0), (0, 0, 0))
        if b == 'neck': return ((-0.3 * w * back + 0.7 * s, 0, 0), (0, 0, 0))
        if b == 'head': return ((-0.25 * w * back + 0.5 * s, 0, 0), (0, 0, 0))
        if b.startswith('Fu'): return ((-0.9 * s - 0.3 * w * back, 0, 0), (0, 0, 0))
        if b.startswith('Ru'): return ((0.5 * s, 0, 0), (0, 0, 0))
    def atk_b(b, t, ph):   # head sweep + claw
        s = pulse(t, 0.15, 0.85); sw = S(t * math.pi * 2) * pulse(t, 0.1, 0.9)
        if b == 'neck': return ((0.2 * s, 0, 0.6 * sw), (0, 0, 0))
        if b == 'head': return ((0.3 * s, 0, 0.4 * sw), (0, 0, 0))
        if b == 'Fu.l': return ((-1.1 * pulse(t, 0.1, 0.6), 0, 0), (0, 0, 0))
        if b == 'Fd.l': return ((-0.9 * pulse(t, 0.1, 0.6), 0, 0), (0, 0, 0))
        if b == 'chest': return ((-0.1 * s, 0, 0.15 * sw), (0, 0, 0))
    def cast(b, t, ph):    # rear up and roar
        s = pulse(t, 0.0, 1.0); s = min(1, s * 1.4)
        if b == 'hips': return ((-0.75 * s, 0, 0), (0, 0, 0))
        if b == 'neck': return ((-0.2 * s, 0, 0), (0, 0, 0))
        if b == 'head': return ((-0.45 * s + 0.1 * S(ph * 4) * s, 0, 0), (0, 0, 0))
        if b.startswith('Ru'): return ((0.75 * s, 0, 0), (0, 0, 0))
        if b.startswith('Fu'): return ((-0.5 * s + 0.3 * S(ph * 3 + (0 if b[-1] == 'l' else 2)) * s, 0, 0), (0, 0, 0))
        if b.startswith('Fd'): return ((-0.6 * s, 0, 0), (0, 0, 0))
        if b[0] == 't': return ((-0.4 * s, 0, 0.3 * S(ph * 2)), (0, 0, 0))
    def hit(b, t, ph):
        s = pulse(t, 0, 1)
        if b == 'root': return ((0, 0, 0), (0, 0.15 * s, 0))
        if b == 'neck': return ((-0.35 * s, 0, 0), (0, 0, 0))
        if b == 'head': return ((-0.3 * s, 0, 0.2 * s), (0, 0, 0))
    def death(b, t, ph):
        s = ease(min(1, t / 0.7))
        if b == 'root': return ((0, -1.45 * s, 0), (0, 0, -0.1 * s))
        if b == 'neck': return ((0.4 * s, 0, 0), (0, 0, 0))
        if '.' in b and b[1] == 'u': return ((0.3 * s * (1 if b[0] == 'F' else -1), 0, 0), (0, 0, 0))
    return dict(Idle=(1.6, idle), Run=(0.55, run), Attack_A=(0.75, atk_a), Attack_B=(0.7, atk_b), Cast=(1.2, cast), Hit=(0.4, hit), Death=(1.0, death))


# ------------------------------------------------------------------ SERPENT
def dragon_head(R, bone, hc, sp, size):
    k = size; R.add(bone, sph(hc, (0.22 * k, 0.26 * k, 0.2 * k), 'col', 10, 7))
    R.add(bone, tube([hc + V((0, -0.12 * k, -0.04 * k)), hc + V((0, -0.42 * k, -0.08 * k))], [0.15 * k, 0.11 * k], 'col2'))
    R.add(bone, tube([hc + V((0, -0.12 * k, -0.12 * k)), hc + V((0, -0.38 * k, -0.17 * k))], [0.1 * k, 0.07 * k], 'belly'))
    for sx in (1, -1):
        R.add(bone, sph(hc + V((sx * 0.13 * k, -0.15 * k, 0.08 * k)), (0.05 * k, 0.04 * k, 0.04 * k), 'eye', 6, 4))
        R.add(bone, tube([hc + V((sx * 0.1 * k, 0.05 * k, 0.12 * k)), hc + V((sx * 0.18 * k, 0.28 * k, 0.3 * k)), hc + V((sx * 0.2 * k, 0.45 * k, 0.32 * k))], [0.05 * k, 0.035 * k, 0.0], 'horn', 5))
        if sp.get('whisk'): R.add(bone, tube([hc + V((sx * 0.08 * k, -0.4 * k, -0.06 * k)), hc + V((sx * 0.3 * k, -0.45 * k, -0.15 * k)), hc + V((sx * 0.5 * k, -0.3 * k, -0.3 * k))], [0.02 * k, 0.015 * k, 0.0], 'horn', 4))
        R.add(bone, cone(hc + V((sx * 0.06 * k, -0.38 * k, -0.13 * k)), hc + V((sx * 0.06 * k, -0.39 * k, -0.25 * k)), 0.025 * k, 'ivory', 4))
    for i in range(5):
        a = math.radians(-60 + i * 30); p0 = hc + V((S(a) * 0.15 * k, 0.15 * k, 0.05 * k)); R.add(bone, cone(p0, p0 + V((S(a) * 0.2 * k, 0.28 * k, 0.05 * k)), 0.07 * k, 'mane', 4))


def build_serpent(sp, R):
    n, r, nh, nk = sp['seg'], sp['r'], sp['heads'], sp['neck']; R.bone('root', None, (0, 0, 0)); pos = []
    for i in range(n):
        y = -0.15 + i * r * 1.35; x = 0.35 * S(i * 0.75) * min(1, i / 2); z = r * (1 - 0.06 * i); pos.append(V((x, y, z)))
        R.bone(f's{i}', 'root' if i == 0 else f's{i - 1}', pos[-1])
    for i, p in enumerate(pos):
        rr = r * (1.0 - 0.055 * i)
        R.add(f's{i}', sph(p, (rr * 1.15, rr * 1.3, rr), 'col', 10, 7)); R.add(f's{i}', sph(p + V((0, 0, -rr * 0.35)), (rr * 1.0, rr * 0.9, rr * 0.6), 'belly', 8, 5))
        R.add(f's{i}', cone(p + V((0, 0, rr * 0.8)), p + V((0, 0.05, rr * 1.5)), rr * 0.3, 'horn' if sp.get('spines') == GLD else 'col2', 4))
    R.add(f's{n - 1}', cone(pos[-1] + V((0, r * 0.4, 0)), pos[-1] + V((0, r * 2.2, r * 0.8)), r * 0.5, 'col'))
    heads = [(0.0, 1.0)] if nh == 1 else [(-1.0, 0.72), (-0.5, 0.95), (0.0, 1.12), (0.5, 0.95), (1.0, 0.72)][:nh]
    hsz = 1.0 if nh == 1 else 0.85
    for j, (hx, hh) in enumerate(heads):
        b1, b2, b3, bh = f'n{j}a', f'n{j}b', f'n{j}c', f'h{j}'
        p1 = V((hx * 0.25, -0.25, r * 1.3)); p2 = V((hx * 0.6, -0.4 + abs(hx) * 0.15, r + nk * 0.45 * hh)); p3 = V((hx * 0.85, -0.5 + abs(hx) * 0.2, r + nk * 0.85 * hh)); ph_ = V((hx, -0.6 + abs(hx) * 0.2, r + nk * 1.1 * hh))
        R.bone(b1, 's0', p1); R.bone(b2, b1, p2); R.bone(b3, b2, p3); R.bone(bh, b3, ph_)
        nr = r * (0.85 if nh == 1 else 0.75)
        R.add(b1, tube([p1, p2], [nr, nr * 0.92], 'col')); R.add(b2, tube([p2, p3], [nr * 0.92, nr * 0.85], 'col')); R.add(b3, tube([p3, ph_], [nr * 0.85, nr * 0.8], 'col'))
        for a, b_ in ((p1, b1), (p2, b2), (p3, b3)): R.add(b_, sph(a, nr * 1.05, 'col', 8, 6))
        for a, b_ in ((p2, b2), (p3, b3)): R.add(b_, cone(a + V((0, nr * 0.6, nr * 0.3)), a + V((0, nr * 1.5, nr * 0.5)), nr * 0.35, 'mane', 4))
        dragon_head(R, bh, ph_ + V((0, -0.08, 0.08)), sp, hsz)
    if sp.get('orb'): R.bone('orb', 'n0c', V((0.45, -0.75, r + nk * 0.75))); R.add('orb', sph((0.45, -0.75, r + nk * 0.75), 0.16, 'eye', 10, 7))
    if sp.get('waves'):
        for i in range(12):
            a = i / 12 * math.tau; p0 = V((S(a) * 0.95, 0.4 + C(a) * 1.05, 0.0)); R.add('root', tube([p0, p0 + V((S(a) * 0.12, C(a) * 0.12, 0.28)), p0 + V((S(a) * 0.25, C(a) * 0.25, 0.18))], [0.12, 0.08, 0.0], 'water', 5))
    NH = [f'n{j}' for j in range(len(heads))]
    def nb(b):
        if b[0] == 'n' and len(b) == 3: return int(b[1]), 'abc'.index(b[2])
        if b[0] == 'h': return int(b[1]), 3
        return None
    def idle(b, t, ph):
        if b[0] == 's' and b[1:].isdigit(): i = int(b[1:]); return ((0, 0, 0.08 * S(ph + i * 0.8)), (0, 0, 0))
        q = nb(b)
        if q: j, k = q; return ((0.06 * S(ph + j * 1.3 + k * 0.4), 0, 0.12 * S(ph * 0.5 + j * 1.7 + k * 0.3)), (0, 0, 0))
    def run(b, t, ph):
        if b[0] == 's' and b[1:].isdigit(): i = int(b[1:]); return ((0, 0, 0.32 * S(ph * 2 - i * 0.9)), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0, 0.04 * abs(S(ph * 2))))
        q = nb(b)
        if q: j, k = q; return ((0.15 * S(ph * 2 + j + k * 0.5) - 0.1, 0, 0.1 * S(ph * 2 + j)), (0, 0, 0))
    def atk_a(b, t, ph):   # coil back then strike
        q = nb(b)
        if q:
            j, k = q; d = j * 0.05; w = ease(min(1, max(0, t - d) / 0.4)); s = pulse(t, 0.4 + d, 0.8 + d)
            return ((-0.45 * w * (1 - s) + 0.85 * s if k else -0.2 * w + 0.4 * s, 0, 0), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, -0.35 * pulse(t, 0.4, 0.85), 0))
    def atk_b(b, t, ph):   # sweeping bite
        q = nb(b); sw = S(t * math.tau) * pulse(t, 0.05, 0.95)
        if q: j, k = q; return ((0.3 * pulse(t, 0.2, 0.8), 0, 0.55 * sw * (1 if k < 3 else 0.5)), (0, 0, 0))
        if b[0] == 's' and b[1:].isdigit(): i = int(b[1:]); return ((0, 0, -0.15 * sw), (0, 0, 0))
    def cast(b, t, ph):    # rise and roar
        q = nb(b); s = min(1, pulse(t, 0, 1) * 1.4)
        if q: j, k = q; return ((-0.4 * s + (0.12 * S(ph * 4 + j) * s if k == 3 else 0), 0, (j - (len(heads) - 1) / 2) * 0.15 * s), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0, 0.15 * s))
    def hit(b, t, ph):
        q = nb(b); s = pulse(t, 0, 1)
        if q: return ((-0.3 * s, 0, 0.15 * s), (0, 0, 0))
    def death(b, t, ph):
        q = nb(b); s = ease(min(1, t / 0.8))
        if q: j, k = q; return ((0.55 * s if k < 3 else 0.3 * s, 0, 0.2 * s * (j - 1)), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0, -0.1 * s))
    return dict(Idle=(1.8, idle), Run=(0.8, run), Attack_A=(0.85, atk_a), Attack_B=(0.75, atk_b), Cast=(1.2, cast), Hit=(0.4, hit), Death=(1.2, death))


# ------------------------------------------------------------------ FISH
def build_fish(sp, R):
    R.bone('root', None, (0, 0, 0)); R.bone('f0', 'root', (0, 0.0, 0.95)); R.bone('f1', 'f0', (0, 0.5, 1.05)); R.bone('f2', 'f1', (0, 0.85, 1.35)); R.bone('f3', 'f2', (0, 1.0, 1.72))
    R.bone('head', 'f0', (0, -0.45, 1.0))
    st = 'stripes' if sp['kind'] == 'tiger' else 'col'
    R.add('f0', sph((0, 0.0, 0.95), (0.6, 0.62, 0.55), 'col', 14, 9)); R.add('f0', sph((0, -0.05, 0.72), (0.5, 0.52, 0.32), 'belly'))
    R.add('f1', sph((0, 0.5, 1.07), (0.48, 0.45, 0.45), 'col', 12, 8)); R.add('f2', sph((0, 0.85, 1.38), (0.35, 0.32, 0.36), 'col', 10, 7))
    R.add('f3', tube([(0, 1.0, 1.72), (0, 1.15, 2.0)], [0.22, 0.08], 'col'))
    for sx in (1, -1): R.add('f3', tube([(0, 1.15, 2.0), (sx * 0.45, 1.25, 2.4), (sx * 0.2, 1.1, 2.15)], [0.08, 0.03, 0.0], 'fin', 5, flat=0.4))
    for b, p, k in (('f0', (0, 0.05, 1.45), 0.45), ('f1', (0, 0.5, 1.48), 0.35)): R.add(b, tube([V(p), V(p) + V((0, 0.2, 0.35 * k / 0.4)), V(p) + V((0, 0.45, 0.05))], [0.07, 0.04, 0.0], 'fin', 4, flat=0.3))
    if sp.get('scales'):
        for row in range(3):
            for k in range(8): a = k / 8 * math.tau; R.add('f0', sph((S(a) * 0.58, C(a) * 0.55, 0.95 + (row - 1) * 0.25), (0.09, 0.09, 0.05), 'col2' if False else 'tail', 5, 3, rot=mathutils.Euler((0, 0, -a))))
    for sx in (1, -1): R.add('f0', tube([(sx * 0.5, -0.1, 0.8), (sx * 0.85, 0.1, 0.65), (sx * 0.8, 0.3, 0.55)], [0.08, 0.05, 0.0], 'fin', 5, flat=0.4))
    hc = V((0, -0.55, 1.05))
    if sp['kind'] == 'catfish':
        R.add('head', sph(hc, (0.62, 0.45, 0.42), 'col', 14, 9)); R.add('head', sph(hc + V((0, -0.18, -0.25)), (0.52, 0.32, 0.18), 'belly'))
        R.add('head', tube([hc + V((-0.45, -0.38, -0.18)), hc + V((0, -0.46, -0.24)), hc + V((0.45, -0.38, -0.18))], [0.05, 0.06, 0.05], 'dark', 6))
        for sx in (1, -1):
            R.add('head', sph(hc + V((sx * 0.35, -0.28, 0.18)), 0.1, 'eye', 8, 6))
            R.add('head', tube([hc + V((sx * 0.4, -0.38, -0.08)), hc + V((sx * 0.85, -0.55, -0.15)), hc + V((sx * 1.2, -0.4, -0.45)), hc + V((sx * 1.3, -0.15, -0.7))], [0.05, 0.04, 0.03, 0.0], 'col2', 5))
        for i in range(7): a = (i - 3) * 0.4; R.add('f0', sph((S(a) * 0.4, 0.05 + C(a) * 0.1, 1.48), (0.18, 0.16, 0.08), 'mane', 7, 4))
        R.add('f0', tube([(S(i / 10 * math.tau) * 0.6, C(i / 10 * math.tau) * 0.6, 1.25) for i in range(11)], [0.04] * 11, 'ivory', 5, cap=False))
    else:
        R.add('head', sph(hc, (0.45, 0.4, 0.42), 'stripes', 12, 9))
        R.add('head', tube([hc + V((0, -0.25, -0.1)), hc + V((0, -0.48, -0.12))], [0.24, 0.18], 'muzzle'))
        R.add('head', sph(hc + V((0, -0.5, -0.05)), 0.06, 'dark', 6, 4))
        for sx in (1, -1):
            R.add('head', sph(hc + V((sx * 0.2, -0.33, 0.15)), (0.07, 0.04, 0.08), 'eye', 6, 4)); R.add('head', sph(hc + V((sx * 0.3, 0.0, 0.38)), (0.12, 0.06, 0.12), 'col', 6, 4))
            R.add('head', cone(hc + V((sx * 0.08, -0.48, -0.2)), hc + V((sx * 0.08, -0.5, -0.36)), 0.035, 'ivory', 4))
        for i in range(9): a = math.radians(-100 + i * 25); p0 = hc + V((S(a) * 0.35, 0.15 + C(a) * 0.1, 0.1)); R.add('head', cone(p0, p0 + V((S(a) * 0.25, 0.2, 0.05)), 0.09, 'muzzle', 4))
    for i in range(14):
        a = i / 14 * math.tau; p0 = V((S(a) * 0.75, 0.25 + C(a) * 0.75, 0.0)); R.add('root', tube([p0, p0 + V((S(a) * 0.15, C(a) * 0.15, 0.3)), p0 + V((S(a) * 0.32, C(a) * 0.32, 0.12))], [0.12, 0.08, 0.0], 'water', 5))
    def idle(b, t, ph):
        if b == 'root': return ((0, 0, 0), (0, 0, 0.05 * S(ph)))
        if b in ('f1', 'f2', 'f3'): i = int(b[1]); return ((0.05 * S(ph + i), 0, 0.18 * S(ph + i * 0.8)), (0, 0, 0))
        if b == 'head': return ((0.05 * S(ph + 1), 0, 0.08 * S(ph * 0.5)), (0, 0, 0))
    def run(b, t, ph):
        if b == 'root': return ((0.08, 0, 0.12 * S(ph)), (0, 0, 0.1 * abs(S(ph))))
        if b in ('f1', 'f2', 'f3'): i = int(b[1]); return ((0, 0, 0.4 * S(ph * 2 - i * 0.8)), (0, 0, 0))
        if b == 'f0': return ((0, 0, -0.1 * S(ph * 2)), (0, 0, 0))
    def atk_a(b, t, ph):
        w = ease(min(1, t / 0.35)); s = pulse(t, 0.35, 0.8)
        if b == 'root': return ((0, 0, 0), (0, -0.6 * s, 0.2 * s))
        if b == 'f0': return ((-0.25 * w * (1 - s) + 0.35 * s, 0, 0), (0, 0, 0))
        if b == 'head': return ((-0.2 * w + 0.45 * s, 0, 0), (0, 0, 0))
        if b in ('f2', 'f3'): return ((-0.3 * s, 0, 0), (0, 0, 0))
    def atk_b(b, t, ph):
        sw = S(t * math.tau) * pulse(t, 0.05, 0.95)
        if b == 'f0': return ((0.1 * pulse(t, 0.2, 0.8), 0, 0.45 * sw), (0, 0, 0))
        if b in ('f1', 'f2', 'f3'): return ((0, 0, -0.5 * sw), (0, 0, 0))
        if b == 'head': return ((0.2 * pulse(t, 0.3, 0.7), 0, 0.3 * sw), (0, 0, 0))
    def cast(b, t, ph):
        s = min(1, pulse(t, 0, 1) * 1.4)
        if b == 'root': return ((0, 0, 0), (0, 0, 0.45 * s))
        if b == 'f0': return ((-0.35 * s, 0, 0), (0, 0, 0))
        if b == 'head': return ((-0.3 * s + 0.08 * S(ph * 5) * s, 0, 0), (0, 0, 0))
        if b in ('f1', 'f2', 'f3'): return ((0.25 * s, 0, 0.2 * S(ph * 2) * s), (0, 0, 0))
    def hit(b, t, ph):
        s = pulse(t, 0, 1)
        if b == 'f0': return ((-0.25 * s, 0, 0.1 * s), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0.15 * s, 0))
    def death(b, t, ph):
        s = ease(min(1, t / 0.8))
        if b == 'root': return ((0.5 * s, 0.9 * s, 0), (0, 0, -0.5 * s))
        if b in ('f1', 'f2', 'f3'): return ((0.2 * s, 0, 0), (0, 0, 0))
    return dict(Idle=(1.6, idle), Run=(0.7, run), Attack_A=(0.8, atk_a), Attack_B=(0.75, atk_b), Cast=(1.2, cast), Hit=(0.4, hit), Death=(1.1, death))


# ------------------------------------------------------------------ SPIDER
def build_spider(sp, R):
    R.bone('root', None, (0, 0, 0)); R.bone('body', 'root', (0, 0, 0.75)); R.bone('abd', 'body', (0, 0.3, 0.85)); R.bone('head', 'body', (0, -0.38, 0.78))
    R.add('body', sph((0, -0.05, 0.78), (0.4, 0.42, 0.3), 'col', 12, 8))
    R.add('abd', sph((0, 0.75, 1.0), (0.62, 0.72, 0.55), 'col', 14, 9)); R.add('abd', sph((0, 0.75, 0.82), (0.5, 0.6, 0.38), 'col2', 10, 7))
    R.add('abd', cone((0, 0.6, 1.54), (0, 0.85, 1.44), 0.15, 'mane', 4)); R.add('abd', cone((0, 1.0, 1.44), (0, 0.78, 1.52), 0.15, 'mane', 4))
    for i in range(5): a = (i - 2) * 0.45; R.add('abd', cone((S(a) * 0.45, 0.75 + C(a) * 0.3, 1.35), (S(a) * 0.6, 0.85 + C(a) * 0.4, 1.6), 0.08, 'col2', 4))
    hc = V((0, -0.5, 0.82)); R.add('head', sph(hc, (0.28, 0.26, 0.24), 'col', 10, 7))
    for sx in (1, -1):
        for e, (x, z, rr) in enumerate(((0.1, 0.12, 0.06), (0.2, 0.05, 0.045), (0.05, 0.2, 0.04), (0.17, 0.18, 0.035))): R.add('head', sph(hc + V((sx * x, -0.22, z)), rr, 'eye', 6, 4))
        R.add('head', tube([hc + V((sx * 0.1, -0.2, -0.1)), hc + V((sx * 0.12, -0.38, -0.2)), hc + V((sx * 0.05, -0.42, -0.36))], [0.06, 0.045, 0.0], 'dark', 5))
    for side, sx in (('l', 1), ('r', -1)):
        for i in range(4):
            y0 = -0.28 + i * 0.17; ang = math.radians(-50 + i * 33); dx, dy = C(ang) * sx, S(ang)
            a = V((sx * 0.3, y0, 0.78)); kn = V((sx * 0.3 + dx * 0.55, y0 + dy * 0.55, 1.22)); ft = V((sx * 0.3 + dx * 1.15, y0 + dy * 1.15, 0.02))
            u, d = f'L{i}u.{side}', f'L{i}d.{side}'; R.bone(u, 'body', a); R.bone(d, u, kn)
            R.add(u, tube([a, kn], [0.08, 0.065], 'col')); R.add(u, sph(kn, 0.075, 'col2', 6, 4)); R.add(d, tube([kn, ft], [0.065, 0.02], 'col2' if i % 2 else 'col'))
    LEGS = {(i, s) for i in range(4) for s in 'lr'}
    def leg(b):
        if b[0] == 'L' and '.' in b: return int(b[1]), b[2], b[-1]
    def grp(i, s): return ((i % 2 == 0) == (s == 'l'))
    def idle(b, t, ph):
        if b == 'body': return ((0, 0, 0), (0, 0, 0.03 * S(ph * 2)))
        if b == 'abd': return ((0.05 * S(ph), 0, 0.04 * S(ph * 0.5)), (0, 0, 0))
        q = leg(b)
        if q and q[1] == 'u': i, _, s = q; return ((0, 0, 0.05 * S(ph + i)), (0, 0, 0))
    def run(b, t, ph):
        if b == 'body': return ((0, 0, 0), (0, 0, 0.05 * abs(S(ph * 2))))
        q = leg(b)
        if q:
            i, p, s = q; sx = 1 if s == 'l' else -1; off = 0 if grp(i, s) else math.pi
            if p == 'u': return ((0, -sx * 0.35 * max(0, S(ph + off)), 0.35 * C(ph + off) * sx), (0, 0, 0))
    def atk_a(b, t, ph):   # rear and stab with the front legs
        w = ease(min(1, t / 0.4)); s = pulse(t, 0.4, 0.8); up = w * (1 - s)
        if b == 'body': return ((-0.55 * up + 0.2 * s, 0, 0), (0, -0.3 * s, 0.25 * up))
        if b == 'head': return ((0.4 * s, 0, 0), (0, 0, 0))
        q = leg(b)
        if q and q[0] == 0: i, p, s_ = q; sx = 1 if s_ == 'l' else -1; return ((-0.9 * up + 0.6 * s if p == 'u' else -0.5 * up, 0, 0), (0, 0, 0))
    def atk_b(b, t, ph):
        sw = S(t * math.tau) * pulse(t, 0.05, 0.95)
        if b == 'body': return ((0, 0, 0.35 * sw), (0, 0, 0))
        if b == 'head': return ((0.3 * pulse(t, 0.3, 0.7), 0, 0.2 * sw), (0, 0, 0))
    def cast(b, t, ph):
        s = min(1, pulse(t, 0, 1) * 1.4)
        if b == 'abd': return ((0.7 * s, 0, 0), (0, 0, 0))
        if b == 'body': return ((-0.2 * s, 0, 0), (0, 0, 0.15 * s))
        q = leg(b)
        if q and q[0] < 2: i, p, s_ = q; return ((-0.5 * s if p == 'u' else -0.3 * s, 0, 0.2 * S(ph * 3 + i) * s), (0, 0, 0))
    def hit(b, t, ph):
        s = pulse(t, 0, 1)
        if b == 'body': return ((-0.25 * s, 0, 0), (0, 0.15 * s, 0))
    def death(b, t, ph):
        s = ease(min(1, t / 0.8))
        if b == 'body': return ((0, 0, 0), (0, 0, -0.45 * s))
        q = leg(b)
        if q: i, p, s_ = q; sx = 1 if s_ == 'l' else -1; return ((0, sx * (-0.6 if p == 'u' else -1.2) * s, 0), (0, 0, 0))
    return dict(Idle=(1.4, idle), Run=(0.55, run), Attack_A=(0.8, atk_a), Attack_B=(0.7, atk_b), Cast=(1.2, cast), Hit=(0.4, hit), Death=(1.0, death))


# ------------------------------------------------------------------ BLOB (umibozu)
def build_blob(sp, R):
    R.bone('root', None, (0, 0, 0)); R.bone('body', 'root', (0, 0, 0.3)); R.bone('head', 'body', (0, 0, 1.55))
    for side, sx in (('l', 1), ('r', -1)): R.bone(f'au.{side}', 'body', (sx * 0.72, -0.05, 1.35)); R.bone(f'ad.{side}', f'au.{side}', (sx * 1.0, -0.25, 0.85))
    R.add('body', sph((0, 0, 0.95), (0.85, 0.75, 0.85), 'col', 16, 10)); R.add('body', sph((0, -0.15, 0.75), (0.65, 0.55, 0.55), 'col', 12, 8))
    R.add('head', sph((0, 0.0, 1.75), (0.62, 0.58, 0.55), 'col', 14, 9))
    for sx in (1, -1): R.add('head', sph((sx * 0.22, -0.5, 1.82), (0.13, 0.06, 0.1), 'eye', 8, 6))
    R.add('head', sph((0, -0.52, 1.55), (0.22, 0.05, 0.07), 'dark', 8, 5))
    for i in range(6): a = (i - 2.5) * 0.35; R.add('body', sph((S(a) * 0.82, -C(a) * 0.62 - 0.05, 1.2 - abs(i - 2.5) * 0.06), 0.09, 'col2', 6, 4))
    for side, sx in (('l', 1), ('r', -1)):
        R.add(f'au.{side}', tube([(sx * 0.72, -0.05, 1.35), (sx * 1.0, -0.25, 0.85)], [0.24, 0.2], 'col'))
        R.add(f'ad.{side}', tube([(sx * 1.0, -0.25, 0.85), (sx * 1.05, -0.5, 0.45)], [0.2, 0.17], 'col')); R.add(f'ad.{side}', sph((sx * 1.05, -0.55, 0.38), (0.22, 0.22, 0.18), 'col', 8, 6))
    for i in range(16):
        a = i / 16 * math.tau; p0 = V((S(a) * 1.05, C(a) * 1.0, 0.0)); R.add('root', tube([p0, p0 + V((S(a) * 0.15, C(a) * 0.15, 0.35)), p0 + V((S(a) * 0.35, C(a) * 0.35, 0.12))], [0.14, 0.1, 0.0], 'water', 5))
    R.add('root', sph((0, 0, 0.12), (1.0, 0.95, 0.12), 'water', 16, 6))
    def idle(b, t, ph):
        if b == 'body': return ((0, 0.04 * S(ph), 0.05 * S(ph * 0.5)), (0, 0, 0.04 * S(ph)), (1 + 0.03 * S(ph * 2), 1 + 0.03 * S(ph * 2), 1 - 0.03 * S(ph * 2)))
        if b == 'head': return ((0.05 * S(ph), 0, 0.1 * S(ph * 0.5)), (0, 0, 0))
        if b.startswith('au'): sx = 1 if b[-1] == 'l' else -1; return ((0.1 * S(ph + sx), 0, 0), (0, 0, 0))
    def run(b, t, ph):
        if b == 'body': return ((0.15, 0.1 * S(ph), 0), (0, 0, 0.06 * abs(S(ph))))
        if b.startswith('au'): sx = 1 if b[-1] == 'l' else -1; return ((0.3 * S(ph + (0 if sx > 0 else math.pi)), 0, 0), (0, 0, 0))
    def atk_a(b, t, ph):   # double slam
        w = ease(min(1, t / 0.45)); s = pulse(t, 0.45, 0.8)
        if b.startswith('au'): return ((-2.2 * w * (1 - s) + 0.4 * s, 0, 0), (0, 0, 0))
        if b.startswith('ad'): return ((-0.5 * w * (1 - s), 0, 0), (0, 0, 0))
        if b == 'body': return ((-0.15 * w * (1 - s) + 0.35 * s, 0, 0), (0, -0.2 * s, 0.1 * w * (1 - s)))
    def atk_b(b, t, ph):
        sw = S(t * math.tau) * pulse(t, 0.05, 0.95)
        if b == 'au.r': return ((-0.9 * pulse(t, 0.1, 0.9), 0, -0.9 * sw), (0, 0, 0))
        if b == 'body': return ((0, 0, 0.35 * sw), (0, 0, 0))
    def cast(b, t, ph):
        s = min(1, pulse(t, 0, 1) * 1.4)
        if b == 'body': return ((-0.1 * s, 0, 0), (0, 0, 0.25 * s), (1, 1, 1 + 0.12 * s))
        if b.startswith('au'): sx = 1 if b[-1] == 'l' else -1; return ((-0.6 * s, -sx * 0.9 * s, 0), (0, 0, 0))
        if b == 'head': return ((-0.3 * s, 0, 0), (0, 0, 0))
    def hit(b, t, ph):
        s = pulse(t, 0, 1)
        if b == 'body': return ((-0.2 * s, 0, 0), (0, 0.15 * s, 0))
    def death(b, t, ph):
        s = ease(min(1, t / 0.9))
        if b == 'body': return ((0.2 * s, 0, 0), (0, 0, -1.4 * s), (1 + 0.1 * s, 1 + 0.1 * s, 1 - 0.5 * s))
        if b.startswith('au'): return ((-0.8 * s, 0, 0), (0, 0, 0))
    return dict(Idle=(1.8, idle), Run=(0.9, run), Attack_A=(0.9, atk_a), Attack_B=(0.75, atk_b), Cast=(1.3, cast), Hit=(0.4, hit), Death=(1.2, death))




# ------------------------------------------------------------------ BIPED (kaiju saurians, ogres, wyverns, humanoid foes)
def build_biped(sp, R):
    H = 2.0
    R.bone('root', None, (0, 0, 0)); R.bone('hips', 'root', (0, 0, 0.8)); R.bone('chest', 'hips', (0, 0, 1.2)); R.bone('neck', 'chest', (0, -0.05, 1.5)); R.bone('head', 'neck', (0, -0.1, 1.65))
    for side, sx in (('l', 1), ('r', -1)):
        R.bone(f'thigh.{side}', 'hips', (sx * 0.25, 0, 0.75)); R.bone(f'shin.{side}', f'thigh.{side}', (sx * 0.27, 0, 0.38))
        R.bone(f'arm.{side}', 'chest', (sx * 0.45, 0, 1.4)); R.bone(f'fore.{side}', f'arm.{side}', (sx * 0.6, -0.05, 1.05))
    R.bone('t1', 'hips', (0, 0.35, 0.75)); R.bone('t2', 't1', (0, 0.7, 0.55)); R.bone('t3', 't2', (0, 1.0, 0.4))
    R.add('hips', sph((0, 0, 1.0), 0.4, 'col'))
    def sd(b): return 1 if b.endswith('.l') else -1
    def idle(b, t, ph):
        if b == 'chest': return ((0.03 * S(ph), 0, 0.04 * S(ph * 0.5)), (0, 0, 0))
        if b == 'head': return ((-0.05 * S(ph), 0, 0.12 * S(ph * 0.5 + 0.4)), (0, 0, 0))
        if b.startswith('arm'): return ((0.06 * S(ph + sd(b)), 0, 0), (0, 0, 0))
        if b[0] == 't' and b[1:].isdigit(): i = int(b[1]); return ((0, 0, 0.25 * S(ph + i * 0.7)), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0, 0.012 * S(ph * 2)))
    def run(b, t, ph):
        if b == 'root': return ((0, 0, 0), (0, 0, 0.06 * abs(S(ph))))
        if b == 'hips': return ((0, 0, 0.12 * S(ph)), (0, 0, 0))
        if b == 'chest': return ((0.12, 0, -0.18 * S(ph)), (0, 0, 0))
        if b.startswith('thigh'): return ((0.6 * S(ph + (0 if sd(b) > 0 else math.pi)), 0, 0), (0, 0, 0))
        if b.startswith('shin'): return ((-0.7 * max(0, S(ph + (0 if sd(b) > 0 else math.pi) + 1.3)), 0, 0), (0, 0, 0))
        if b.startswith('arm'): return ((-0.5 * S(ph + (0 if sd(b) > 0 else math.pi)), 0, 0), (0, 0, 0))
        if b.startswith('fore'): return ((-0.4, 0, 0), (0, 0, 0))
        if b[0] == 't' and b[1:].isdigit(): i = int(b[1]); return ((0, 0, 0.3 * S(ph + i)), (0, 0, 0))
    def atk_a(b, t, ph):   # overhead chop / claw with the right arm; hits at ~55% of the clip
        up = ease(min(1, t / 0.45)); hit = ease(min(1, max(0, t - 0.45) / 0.12)); back = ease(max(0, (t - 0.7) / 0.3))
        a = -2.5 * up * (1 - hit) + (-0.5) * hit
        a = a * (1 - back)
        if b == 'arm.r': return ((a * 0.85, 0, 0.12 * up * (1 - back)), (0, 0, 0))
        if b == 'fore.r': return ((-0.6 * up * (1 - hit) * (1 - back), 0, 0), (0, 0, 0))
        if b == 'arm.l': return ((-0.6 * up * (1 - back), 0, 0), (0, 0, 0))
        if b == 'chest': return ((-0.2 * up * (1 - hit) + 0.35 * hit * (1 - back), 0, 0.25 * up * (1 - hit)), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, -0.3 * hit * (1 - back), 0))
        if b == 'head': return ((0.2 * hit * (1 - back), 0, 0), (0, 0, 0))
    def atk_b(b, t, ph):   # lunge: both arms and the head drive forward
        w = ease(min(1, t / 0.3)); s = pulse(t, 0.3, 0.8)
        if b == 'chest': return ((-0.25 * w * (1 - s) + 0.45 * s, 0, 0), (0, 0, 0))
        if b == 'head': return ((0.35 * s, 0, 0), (0, 0, 0))
        if b.startswith('arm'): return ((-0.4 * w - 0.9 * s, 0, -sd(b) * 0.3 * s), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, -0.45 * s, 0))
        if b[0] == 't' and b[1:].isdigit(): return ((-0.3 * s, 0, 0), (0, 0, 0))
    def cast(b, t, ph):    # rear back and roar, arms (or wings) flung out
        s = min(1, pulse(t, 0, 1) * 1.4)
        if b == 'chest': return ((-0.35 * s, 0, 0), (0, 0, 0))
        if b == 'head': return ((-0.4 * s + 0.08 * S(ph * 5) * s, 0, 0), (0, 0, 0))
        if b.startswith('arm'): return ((-0.55 * s, -sd(b) * 0.4 * s, 0), (0, 0, 0))
        if b.startswith('fore'): return ((-0.5 * s, 0, 0), (0, 0, 0))
        if b == 'hips': return ((0.08 * s, 0, 0), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0.08 * s, 0.04 * s))
        if b[0] == 't' and b[1:].isdigit(): return ((-0.3 * s, 0, 0.3 * S(ph * 2) * s), (0, 0, 0))
    def hit(b, t, ph):
        s = pulse(t, 0, 1)
        if b == 'chest': return ((-0.3 * s, 0, 0.1 * s), (0, 0, 0))
        if b == 'root': return ((0, 0, 0), (0, 0.12 * s, 0))
        if b == 'head': return ((-0.25 * s, 0, 0), (0, 0, 0))
    def death(b, t, ph):
        s = ease(min(1, t / 0.8))
        if b == 'root': return ((-1.35 * s, 0, 0.2 * s), (0, 0.15 * s, 0.05 * s))
        if b.startswith('arm'): return ((-0.6 * s, -sd(b) * 0.25 * s, 0), (0, 0, 0))
        if b.startswith('thigh'): return ((-0.3 * s, 0, 0), (0, 0, 0))
    return dict(Idle=(1.6, idle), Run=(0.6, run), Attack_A=(0.8, atk_a), Attack_B=(0.7, atk_b), Cast=(1.2, cast), Hit=(0.4, hit), Death=(1.1, death))


PLANS = {'biped': build_biped, 'quad': build_quad, 'serpent': build_serpent, 'fish': build_fish, 'spider': build_spider, 'blob': build_blob}


def build(cid):
    global MAT
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sp = SPECS[cid]; tex = os.path.join(OUT, f'c_{cid}_tex.png'); make_tex(sp, tex)
    MAT = bpy.data.materials.new('c_' + cid); MAT.use_nodes = True; nt = MAT.node_tree; bs = nt.nodes['Principled BSDF']; bs.inputs['Roughness'].default_value = 0.8
    ti = nt.nodes.new('ShaderNodeTexImage'); img = bpy.data.images.load(tex); img.pack(); ti.image = img; ti.interpolation = 'Closest'; nt.links.new(ti.outputs['Color'], bs.inputs['Base Color'])
    R = Rig(); clips = PLANS[sp['plan']](sp, R); m = R.finish(); tris = sum(len(p.vertices) - 2 for p in m.data.polygons)
    for name, (dur, fn) in clips.items(): clip(R, name, dur, fn)
    # previews: idle + attack + cast frames
    shots = []
    cam = setup_render(300, target=(0, 0.1, 1.0), dist=7.2, elev=18, azim=35)
    for nm, fr in (('Idle', 1), ('Attack_A', 13), ('Cast', 15)):
        R.o.animation_data.action = bpy.data.actions[nm]
        try: R.o.animation_data.action_slot = bpy.data.actions[nm].slots[0]
        except Exception: pass
        bpy.context.scene.frame_set(fr); p = os.path.join(OUT, f'c_{cid}_{nm}.png'); render(p); shots.append(p)
    R.o.animation_data.action = None
    for pb in R.o.pose.bones: pb.rotation_quaternion = Q(); pb.location = V(); pb.scale = V((1, 1, 1))
    for o in list(bpy.data.objects):
        if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f'c_{cid}.glb'), export_format='GLB', export_animations=True, export_animation_mode='ACTIONS',
                              export_optimize_animation_size=True, export_force_sampling=True, export_yup=True, export_skins=True, export_morph=False,
                              export_lights=False, export_cameras=False, export_image_format='AUTO')
    return {'id': cid, 'plan': sp['plan'], 'tris': tris, 'bones': len(R.bones)}


meta = {}
for cid in (IDS if __name__ == '__main__' else []):
    try: meta[cid] = build(cid); print('BUILT', json.dumps(meta[cid]))
    except Exception as e:
        import traceback; traceback.print_exc(); print('FAILED', cid, e)
if __name__ == '__main__': json.dump(meta, open(os.path.join(OUT, 'cmeta.json'), 'w'), indent=1)
