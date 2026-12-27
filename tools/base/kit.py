# Goldstack base kit: chunky bevelled shapes, curved Japanese roofs and procedural wood / stone / tile / plaster materials,
# baked (colour x contact shading x edge light) into one texture per building with Cycles. Coordinates are three.js style:
# x right, y up, z towards the camera; exported GLB matches.
import bpy, math, numpy as np
from math import sin, cos, pi, radians
def lin(h):
    c = [((h >> s) & 255) / 255 for s in (16, 8, 0)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]
def R(rx=0, ry=0, rz=0):
    a, b, c = map(radians, (rx, ry, rz))
    X = np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]); Y = np.array([[cos(b), 0, sin(b)], [0, 1, 0], [-sin(b), 0, cos(b)]]); Z = np.array([[cos(c), -sin(c), 0], [sin(c), cos(c), 0], [0, 0, 1]])
    return Y @ X @ Z
MATS = {}
class Part:
    """a named node; moving parts get their own pivot"""
    def __init__(s, name, pivot=(0, 0, 0)): s.name, s.pivot = name, np.array(pivot, float); s.v, s.f, s.uv, s.m, s.sm = [], [], [], [], []; s.X = [(np.eye(3), np.zeros(3), 1.)]
    def push(s, at=(0, 0, 0), rot=(0, 0, 0), k=1.):
        M, t, q = s.X[-1]; s.X.append((M @ R(*rot), t + M @ (np.array(at, float) * q), q * k)); return s
    def pop(s): s.X.pop()
    def add(s, V, F, UV, mat, smooth=False):
        M, t, q = s.X[-1]; o = len(s.v); V = (np.asarray(V, float) * q) @ M.T + t; s.v += V.tolist()
        for f, uv in zip(F, UV): s.f.append([i + o for i in f]); s.uv.append(uv); s.m.append(mat); s.sm.append(smooth)
    def poly(s, V, F, mat, smooth=False, at=(0, 0, 0), rot=(0, 0, 0)):
        """faces with box-projected material coordinates (metres)"""
        V = np.asarray(V, float); UV = []
        for f in F:
            p = V[list(f)]; n = np.cross(p[1] - p[0], p[2] - p[0]); 
            if len(f) > 3: n = n + np.cross(p[2] - p[0], p[3] - p[0])
            a = int(np.argmax(np.abs(n)))
            UV.append([((q[2], q[1]) if a == 0 else (q[0], q[2]) if a == 1 else (q[0], q[1])) for q in p])
        s.add(V @ R(*rot).T + np.array(at, float), F, UV, mat, smooth)
    def box(s, w, h, d, at, mat, rot=(0, 0, 0), b=.03, top=(1, 1), turn=False):
        """chamfered box centred on at; top = scale of the upper face; turn = run the material's grain vertically"""
        b = min(b, w * .3, h * .3, d * .3); hx, hy, hz = w / 2, h / 2, d / 2; V = []; idx = {}
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    for ax in range(3):
                        p = [sx * (hx - (b if ax != 0 else 0)), sy * (hy - (b if ax != 1 else 0)), sz * (hz - (b if ax != 2 else 0))]
                        t = (p[1] + hy) / h; p[0] *= 1 + (top[0] - 1) * t; p[2] *= 1 + (top[1] - 1) * t
                        idx[(sx, sy, sz, ax)] = len(V); V.append(p)
        F = []
        for ax in range(3):
            o = [a for a in range(3) if a != ax]
            for sg in (-1, 1):
                q = []
                for (i, j) in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                    c = [0, 0, 0]; c[ax] = sg; c[o[0]] = i; c[o[1]] = j; q.append(idx[(*c, ax)])
                F.append(q)
            for i in (-1, 1):
                for j in (-1, 1):
                    c0 = [0, 0, 0]; c0[ax] = -1; c0[o[0]] = i; c0[o[1]] = j; c1 = list(c0); c1[ax] = 1
                    F.append([idx[(*c0, o[0])], idx[(*c1, o[0])], idx[(*c1, o[1])], idx[(*c0, o[1])]])
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1): F.append([idx[(sx, sy, sz, a)] for a in range(3)])
        Va = np.array(V); G = []
        for f in F:   # outward winding
            p = Va[f]; n = np.cross(p[1] - p[0], p[2] - p[0]); G.append(f if n @ p.mean(0) > 0 else f[::-1])
        if turn:
            UV = []
            for f in G:
                p = Va[f]; n = np.cross(p[1] - p[0], p[2] - p[0]); a = int(np.argmax(np.abs(n))); UV.append([((q[1], q[2]) if a == 0 else (q[2], q[0]) if a == 1 else (q[1], q[0])) for q in p])
            s.add(Va @ R(*rot).T + np.array(at, float), G, UV, mat)
        else: s.poly(Va, G, mat, False, at, rot)
    def post(s, w, h, at, mat='wood', rot=(0, 0, 0), b=.03, top=(1, 1)): s.box(w, h, w, at, mat, rot, b, top, turn=True)
    def cyl(s, r0, r1, h, at, mat, n=12, rot=(0, 0, 0), cap=None, b=0, smooth=True, sq=None):
        """r0 bottom, r1 top; cap = material of the end faces"""
        rings = [(r0, -h / 2), (r1, h / 2)] if not b else [(r0 - b, -h / 2), (r0, -h / 2 + b), (r1, h / 2 - b), (r1 - b, h / 2)]
        V, F, UV = [], [], []; off = pi / n
        for r, y in rings: V += [(r * cos(2 * pi * i / n + off), y, r * sin(2 * pi * i / n + off)) for i in range(n)]
        ru = max(r0, r1)
        for k in range(len(rings) - 1):
            for i in range(n):
                j = (i + 1) % n; F.append([k * n + i, (k + 1) * n + i, (k + 1) * n + j, k * n + j]); u0, u1 = 2 * pi * ru * i / n, 2 * pi * ru * (i + 1) / n; y0, y1 = rings[k][1], rings[k + 1][1]; UV.append([(u0, y0), (u0, y1), (u1, y1), (u1, y0)] if mat not in ('wood', 'wood_d', 'wood_l', 'lacquer', 'black') else [(y0, u0), (y1, u0), (y1, u1), (y0, u1)])   # wood grain runs along the log
        V = np.array(V); Rt = R(*rot); at = np.array(at, float); s.add(V @ Rt.T + at, F, UV, mat, smooth)
        e = (len(rings) - 1) * n; tf = []
        if r1 > .003: tf.append(list(range(e + n - 1, e - 1, -1)))
        if r0 > .003: tf.append(list(range(n)))
        if tf: s.poly(V, tf, cap or mat, False, at, rot)
    def ball(s, r, at, mat, n=10, m=6, sc=(1, 1, 1), rot=(0, 0, 0), smooth=True):
        V, F, UV = [(0, -r, 0)], [], []
        for j in range(1, m):
            a = pi * j / m - pi / 2; V += [(r * cos(a) * cos(2 * pi * i / n), r * sin(a), r * cos(a) * sin(2 * pi * i / n)) for i in range(n)]
        V.append((0, r, 0)); L = len(V) - 1
        for i in range(n):
            j = (i + 1) % n; F.append([0, 1 + i, 1 + j]); 
            for k in range(m - 2): F.append([1 + k * n + i, 1 + (k + 1) * n + i, 1 + (k + 1) * n + j, 1 + k * n + j])
            F.append([1 + (m - 2) * n + i, L, 1 + (m - 2) * n + j])
        V = np.array(V) * np.array(sc); s.poly(V, F, mat, smooth, at, rot)
    def rock(s, r, at, mat='rock', seed=0, sc=(1, 1, 1), n=1):
        """faceted boulder"""
        import bmesh, random; g = random.Random(seed); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=n + 1, radius=r)
        V = [np.array(v.co) for v in bm.verts]; F = [[v.index for v in f.verts] for f in bm.faces]; bm.free()
        cut = [(np.array([g.uniform(-1, 1), g.uniform(-.3, 1), g.uniform(-1, 1)]), g.uniform(.62, .85)) for _ in range(9)]
        out = []
        for v in V:
            for c, k in cut:
                c = c / np.linalg.norm(c); d = v @ c
                if d > r * k: v = v - c * (d - r * k)
            out.append(v)
        s.poly(np.array(out) * np.array(sc), F, mat, False, at, (0, g.uniform(0, 360), 0))
    def tube(s, P, r, mat, n=6, r2=None, smooth=True):
        P = np.array(P, float); V, F, UV = [], [], []; L = 0
        for i, p in enumerate(P):
            t = P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]; t = t / np.linalg.norm(t); a = np.cross(t, (0, 1, 0) if abs(t[1]) < .95 else (1, 0, 0)); a /= np.linalg.norm(a); c = np.cross(t, a)
            q = r if r2 is None else r + (r2 - r) * i / (len(P) - 1); L += 0 if not i else np.linalg.norm(p - P[i - 1])
            for j in range(n): V.append(p + a * q * cos(2 * pi * j / n) + c * q * sin(2 * pi * j / n))
            if i:
                for j in range(n):
                    k = (j + 1) % n; F.append([(i - 1) * n + j, i * n + j, i * n + k, (i - 1) * n + k]); UV.append([(L, j * .05), (L, j * .05), (L, k * .05), (L, k * .05)])
        s.add(V, F, UV, mat, smooth); s.poly(np.array(V), [list(range(n)), list(range(len(V) - 1, len(V) - n - 1, -1))], mat)
    def slab(s, pts, d, at, mat, rot=(0, 0, 0)):
        """extrude a 2-D outline (x,y, counter-clockwise) by d along z"""
        n = len(pts); V = [(x, y, d / 2) for x, y in pts] + [(x, y, -d / 2) for x, y in pts]
        s.poly(V, [list(range(n)), list(range(2 * n - 1, n - 1, -1))] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)], mat, False, at, rot)
    def mon(s, r, at, mat, rot=(0, 0, 0), core='gold'):
        """five-petal blossom crest"""
        M = R(*rot); at = np.array(at, float)
        for i in range(5):
            a = pi / 2 + i * 2 * pi / 5; s.cyl(r * .42, r * .42, .02, at + M @ np.array([cos(a) * r * .56, sin(a) * r * .56, 0]), mat, 8, tuple(np.array(rot) + (90, 0, 0)))
        s.cyl(r * .22, r * .22, .035, at, core, 8, tuple(np.array(rot) + (90, 0, 0)))
    # ---- roofs
    def hip(s, w, d, h, y, ov=.35, ridge=None, mat='tile', up=.22, curve=1.45, at=(0, 0), nu=8, nv=4, trim='tile_d', cap='tile_d', eave='wood_d', hipr=.06):
        """curved hipped roof with lifted corners. w,d = walls; ridge = ridge length"""
        W, D = w / 2 + ov, d / 2 + ov; rl = max(0, w - d) / 2 if ridge is None else ridge / 2; ax, az = at
        H = lambda t: h * max(t, 0) ** curve
        def P(side, u, t):   # u -1..1 along the eave, t 0 eave .. 1 ridge
            hw = W + (rl - W) * t; hd = D * (1 - t); yy = y + H(t) + up * abs(u) ** 3 * (1 - t) ** 2
            return {0: (u * hw, yy, hd), 1: (-u * hw, yy, -hd), 2: (hw, yy, -u * hd), 3: (-hw, yy, u * hd)}[side]
        for side in range(4):
            V, F, UV = [], [], []; wid = W if side < 2 else D; sl = 0; vv = []
            for j in range(nv + 1):
                t = j / nv
                if j: sl += math.hypot(H(t) - H((j - 1) / nv), (D if side < 2 else W - rl) / nv)
                vv.append(sl)
                for i in range(nu + 1): V.append(P(side, i / nu * 2 - 1, t))
            for j in range(nv):
                for i in range(nu):
                    a = j * (nu + 1) + i; q = [a, a + 1, a + nu + 2, a + nu + 1]; F.append(q); hw = lambda t: (W + (rl - W) * t) if side < 2 else D * (1 - t)
                    UV.append([((i / nu * 2 - 1) * hw(j / nv), vv[j]), (((i + 1) / nu * 2 - 1) * hw(j / nv), vv[j]), (((i + 1) / nu * 2 - 1) * hw((j + 1) / nv), vv[j + 1]), ((i / nu * 2 - 1) * hw((j + 1) / nv), vv[j + 1])])
            V = np.array(V) + (ax, 0, az); s.add(V, F, UV, mat, True)
            e = V[:nu + 1]; lo = e - (0, .1, 0); inn = (e - (ax, 0, az)) * (.82, 1, .82) + (ax, -.1, az)
            s.poly(np.vstack([lo, e]), [[i, i + 1, i + nu + 2, i + nu + 1] for i in range(nu)], trim); s.poly(np.vstack([inn, lo]), [[i, i + 1, i + nu + 2, i + nu + 1] for i in range(nu)], eave)
        for side, u in ((0, 1), (0, -1), (1, 1), (1, -1)): s.tube([np.array(P(side, u, t)) + (ax, .02, az) for t in np.linspace(-.03, 1, 6)], hipr, cap, 5)
        s.box(2 * rl + .22, .14, .16, (ax, y + h + .03, az), cap, b=.03); return y + h
    def gable(s, w, d, h, y, ov=.3, mat='tile', at=(0, 0), side_ov=.22, trim='wood_d', cap='tile_d', wall='plaster', nu=1, thick=.1, sag=.0, ry=0):
        """two slopes, ridge along x, with barge boards and gable walls"""
        s.push((at[0], 0, at[1]), (0, ry, 0)); D = d / 2 + ov; W = w / 2 + side_ov; k = h / (d / 2); yo = y - ov * k; L = math.hypot(D, y + h - yo); nv = 4
        for sg in (1, -1):
            V, F, UV = [], [], []
            for j in range(nv + 1):
                t = j / nv; yy = yo + (y + h - yo) * t - sag * sin(pi * t); 
                for x in (-W, W): V.append((x * sg, yy + thick, sg * D * (1 - t)))
            for j in range(nv): F.append([2 * j, 2 * j + 1, 2 * j + 3, 2 * j + 2]); UV.append([(-W, L * j / nv), (W, L * j / nv), (W, L * (j + 1) / nv), (-W, L * (j + 1) / nv)])
            V = np.array(V); s.add(V, F, UV, mat, False); lo = V - (0, thick, 0); n = len(V)
            s.poly(np.vstack([V, lo]), [[0, n, n + 1, 1]] + [[2 * j + 1, n + 2 * j + 1, n + 2 * j + 3, 2 * j + 3] for j in range(nv)] + [[2 * j + 2, n + 2 * j + 2, n + 2 * j, 2 * j] for j in range(nv)], cap)
            s.poly(lo, [[2 * j + 2, 2 * j + 3, 2 * j + 1, 2 * j] for j in range(nv)], trim)
            for x in (-W + .06, W - .06): 
                a = math.degrees(math.atan2(y + h - yo, D)); s.box(.1, .13, L, (x, (yo + y + h) / 2 - .02, sg * D / 2), trim, rot=(sg * a, 0, 0), b=.02)
        s.box(2 * W + .06, .15, .2, (0, y + h + thick, 0), cap, b=.04)
        for x in (-1, 1): s.poly([(x * w / 2, y, -d / 2), (x * w / 2, y, d / 2), (x * w / 2, y + h, 0)], [[0, 2, 1] if x > 0 else [0, 1, 2]], wall); s.ball(.09, (x * (W + .02), y + h + thick, 0), 'gold', 8, 5)
        s.pop(); return y + h
    def stonebase(s, w, d, h, y=0, top=.86, mat='stone', at=(0, 0)):
        s.box(w, h, d, (at[0], y + h / 2, at[1]), mat, b=.05, top=(top, top))
    def window(s, x, y, z, w, h, ry=0, bars=3, glow=False, frame='wood_d'):
        s.push((x, y, z), (0, ry, 0)); s.box(w + .1, h + .1, .05, (0, 0, .01), frame, b=.015); s.box(w, h, .05, (0, 0, .025), 'glow_warm' if glow else 'ink', b=0.001)
        for i in range(1, bars + 1): s.box(.035, h, .04, ((i / (bars + 1) - .5) * w, 0, .05), frame, b=.005)
        s.pop()
    def lamp(s, x, y, z, r=.1, col='glow_warm'):
        s.cyl(r * .75, r * .75, r * 1.9, (x, y, z), col, 8, b=r * .3); s.cyl(r * .6, r * .6, .04, (x, y + r, z), 'ink', 8); s.cyl(r * .6, r * .6, .04, (x, y - r, z), 'ink', 8)
    def rope(s, x0, x1, y, z, sag=.12, r=.045):
        s.tube([(x0 + (x1 - x0) * t, y - sag * sin(pi * t), z) for t in np.linspace(0, 1, 7)], r, 'rope', 6)
        for t in (.25, .5, .75):
            x = x0 + (x1 - x0) * t; yy = y - sag * sin(pi * t); s.slab([(-.05, 0), (-.05, -.1), (0, -.1), (0, -.2), (.06, -.2), (.06, -.08), (.03, 0)][::-1][::-1], .015, (x, yy - .03, z + .03), 'paper')

# ---------------------------------------------------------------- materials
def material(name):
    if name in MATS: return MATS[name]
    kinds = {'wood': ('plank', 0xB9793F), 'wood_d': ('plank', 0x7A4A28), 'wood_l': ('plank', 0xD9A05E), 'lacquer': ('plank', 0xC2301F), 'black': ('plank', 0x3B3236), 'ink': ('flat', 0x2A2028), 'stone': ('stone', 0xA8A29A), 'stone_d': ('stone', 0x77747C),
             'stone_p': ('stone', 0x8D839C), 'stone_i': ('stone', 0x7F95B4), 'rock': ('noise', 0x9A98A0), 'rock_d': ('noise', 0x726E78), 'tile': ('tile', 0x3E5488), 'tile_d': ('flat', 0x2B3658), 'tile_g': ('tile', 0x1F8A78), 'tile_gd': ('flat', 0x125C54), 'tile_p': ('tile', 0x7A3FC0), 'tile_pd': ('flat', 0x4A2282),
             'tile_i': ('tile', 0x5F9BD6), 'tile_id': ('flat', 0x3A6BA8), 'tile_k': ('tile', 0x4A4048), 'tile_kd': ('flat', 0x2C2630), 'tile_r': ('tile', 0xA8291F), 'tile_rd': ('flat', 0x6E1714), 'thatch': ('thatch', 0xE3B24A), 'thatch_d': ('thatch', 0xB07F2E), 'plaster': ('noise', 0xF6F0E2), 'paper': ('flat', 0xFFFFFF),
             'gold': ('metal', 0xF6BE35), 'iron': ('metal', 0x5B6274), 'iron_d': ('metal', 0x3C4152), 'bronze': ('metal', 0xC98A2E), 'red': ('cloth', 0xD8342C), 'blue': ('cloth', 0x2F62C8), 'white': ('cloth', 0xF7F4EC), 'purple': ('cloth', 0x6B35B8), 'navy': ('cloth', 0x2A3F86), 'rope': ('rope', 0xE8D3A0), 'skin': ('noise', 0xF1E3C4), 'bone': ('noise', 0xF3E8CC),
             'grass': ('noise', 0x6FB545), 'snow': ('noise', 0xF2F8FF), 'hay': ('thatch', 0xF0C452), 'coal': ('noise', 0x34323C), 'bamboo': ('noise', 0x79B63E), 'water': ('noise', 0x4FB3E8), 'pad': ('noise', 0xC9C2B4), 'pad_in': ('noise', 0xE9E4D8), 'moss': ('noise', 0x7FA04E), 'ice': ('noise', 0x9FDBFF),
             'glow_warm': ('glow', 0xFFD98A), 'glow_fire': ('glow', 0xFF8A2A), 'glow_purple': ('glow', 0xC77BFF), 'glow_ice': ('glow', 0x9BE8FF), 'glow_volt': ('glow', 0xFFE24A), 'glow_ingot': ('glow', 0xFFCF5A)}
    kind, col = kinds[name]; m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links; N.clear()
    def nd(t, **k):
        n = N.new(t)
        for a, b in k.items():
            if a.startswith('_'): n.inputs[int(a[1:]) if a[1:].isdigit() else a[1:]].default_value = b
            else: setattr(n, a, b)
        return n
    def math_(op, a, b=None):
        n = nd('ShaderNodeMath', operation=op)
        for i, x in enumerate((a, b)):
            if x is None: continue
            if isinstance(x, (int, float)): n.inputs[i].default_value = x
            else: L.new(x, n.inputs[i])
        return n.outputs[0]
    def mul(col_, fac):   # colour x scalar
        n = nd('ShaderNodeVectorMath', operation='SCALE'); L.new(col_, n.inputs[0]); L.new(fac, n.inputs['Scale']); return n.outputs[0]
    def ramp(x, lo, hi, a, b):
        n = nd('ShaderNodeMapRange', _1=lo, _2=hi, _3=a, _4=b); n.interpolation_type = 'SMOOTHSTEP'; L.new(x, n.inputs[0]); return n.outputs[0]
    base = nd('ShaderNodeRGB'); base.outputs[0].default_value = (*lin(col), 1); c = base.outputs[0]
    uv = nd('ShaderNodeUVMap', uv_map='proc'); geo = nd('ShaderNodeNewGeometry'); tc = geo.outputs['Position']
    sep = nd('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0], sep.inputs[0]); u, v = sep.outputs[0], sep.outputs[1]
    def noise(vec, sc, det=2):
        n = nd('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = det
        if vec is not None: L.new(vec, n.inputs['Vector'])
        return n.outputs[0]
    def scaled(sx, sy):
        n = nd('ShaderNodeVectorMath', operation='MULTIPLY'); L.new(uv.outputs[0], n.inputs[0]); n.inputs[1].default_value = (sx, sy, 1); return n.outputs[0]
    def brick(w, h, mo, lo, hi, off=.5):
        n = nd('ShaderNodeTexBrick', _Scale=1, offset=off); n.inputs['Mortar Size'].default_value = mo; n.inputs['Mortar Smooth'].default_value = .4; n.inputs['Brick Width'].default_value = w; n.inputs['Row Height'].default_value = h; n.inputs['Bias'].default_value = 0
        n.inputs['Color1'].default_value = (lo,) * 3 + (1,); n.inputs['Color2'].default_value = (hi,) * 3 + (1,); n.inputs['Mortar'].default_value = (.35,) * 3 + (1,); L.new(uv.outputs[0], n.inputs['Vector']); return n.outputs[0]
    if kind == 'glow':
        ns = nd('ShaderNodeSeparateXYZ'); L.new(geo.outputs['True Normal'], ns.inputs[0]); f = math_('ADD', math_('MULTIPLY', ns.outputs[2], .3), math_('ADD', math_('MULTIPLY', ns.outputs[0], -.22), math_('MULTIPLY', ns.outputs[1], -.22)))   # facets: lit from the upper left, like the sun
        hot = nd('ShaderNodeMix', data_type='RGBA'); L.new(ramp(f, .12, .5, 0, .62), hot.inputs[0]); L.new(mul(c, ramp(f, -.45, .2, .5, 1.0)), hot.inputs[6]); hot.inputs[7].default_value = (1, 1, 1, 1)
        e = nd('ShaderNodeEmission'); L.new(hot.outputs[2], e.inputs[0]); o = nd('ShaderNodeOutputMaterial'); L.new(e.outputs[0], o.inputs[0]); MATS[name] = m; return m
    big = ramp(noise(tc, 1.3), .3, .7, .88, 1.12)
    if kind == 'plank':
        c = mul(c, brick(1.7, .2, .012, .82, 1.18)); c = mul(c, ramp(noise(scaled(2.2, 26), 1.6, 3), .32, .68, .78, 1.14))
    elif kind == 'stone':
        c = mul(c, brick(.52, .3, .022, .74, 1.2)); c = mul(c, ramp(noise(tc, 6, 3), .3, .7, .86, 1.1))
    elif kind == 'tile':
        fu = math_('ABSOLUTE', math_('SINE', math_('MULTIPLY', u, pi / .19))); fv = math_('FRACT', math_('DIVIDE', v, .24)); 
        c = mul(c, ramp(fu, 0, .75, .5, 1.12)); c = mul(c, ramp(fv, 0, .16, .62, 1)); c = mul(c, ramp(fv, .5, 1, 1.12, .86)); c = mul(c, brick(.19, .24, 0, .84, 1.16, 0))
    elif kind == 'thatch':
        c = mul(c, ramp(noise(scaled(24, 2), 1.5, 3), .3, .7, .7, 1.2)); fv = math_('FRACT', math_('DIVIDE', v, .34)); c = mul(c, ramp(fv, 0, .25, .68, 1))
    elif kind == 'rope': c = mul(c, ramp(math_('SINE', math_('ADD', math_('MULTIPLY', u, 60), math_('MULTIPLY', v, 40))), -.4, .4, .66, 1.05))
    elif kind == 'metal': c = mul(c, ramp(noise(tc, 5), .35, .65, .86, 1.14))
    elif kind == 'cloth': c = mul(c, ramp(noise(tc, 2.6), .3, .7, .86, 1.08))
    elif kind == 'noise': c = mul(c, ramp(noise(tc, 3.5, 3), .3, .7, .86, 1.1))
    if kind != 'cloth': c = mul(c, big)
    ao = nd('ShaderNodeAmbientOcclusion', samples=8); ao.inputs['Distance'].default_value = .55; L.new(ao.outputs[1], (aon := nd('ShaderNodeMath', operation='POWER')).inputs[0]); aon.inputs[1].default_value = 1.0
    shade = ramp(ao.outputs[1], .12, .92, .42, 1.0)
    sc = nd('ShaderNodeMix', data_type='RGBA'); sc.blend_type = 'MIX'; L.new(shade, sc.inputs[0]); sc.inputs[0].default_value = 1
    dark = nd('ShaderNodeMix', data_type='RGBA'); dark.blend_type = 'MULTIPLY'; dark.inputs[0].default_value = 1; L.new(c, dark.inputs[6]); dark.inputs[7].default_value = (*lin(0x8A7AA8), 1); L.new(mul(dark.outputs[2], shade), sc.inputs[6]); L.new(c, sc.inputs[7]); c = sc.outputs[2]
    ed = nd('ShaderNodeAmbientOcclusion', samples=8, inside=True); ed.inputs['Distance'].default_value = .05   # convex edges catch the light
    edge = ramp(ed.outputs[1], .3, .85, 1.32, 1.0); c = mul(c, edge)
    e = nd('ShaderNodeEmission'); L.new(c, e.inputs[0]); o = nd('ShaderNodeOutputMaterial'); L.new(e.outputs[0], o.inputs[0]); MATS[name] = m; return m

# ---------------------------------------------------------------- build, unwrap, bake, export
def export(kind, parts, empties, out, res=512, samples=6):
    B = lambda p: (p[0], -p[2], p[1])
    objs = []
    for p in parts:
        # glow faces live in their own mesh so the game can draw them unlit
        for glow in (False, True):
            ix = [i for i, m in enumerate(p.m) if m.startswith('glow') == glow]
            if not ix: continue
            me = bpy.data.meshes.new(p.name); vs = {}; V, F = [], []
            for i in ix:
                q = []
                for k in p.f[i]:
                    if k not in vs: vs[k] = len(V); V.append(B(np.array(p.v[k]) - p.pivot))
                    q.append(vs[k])
                F.append(q)
            me.from_pydata(V, [], F); ms = sorted({p.m[i] for i in ix}); [me.materials.append(material(m)) for m in ms]
            uvl = me.uv_layers.new(name='proc'); me.uv_layers.new(name='atlas')
            for poly, i in zip(me.polygons, ix):
                poly.material_index = ms.index(p.m[i]); poly.use_smooth = p.sm[i]
                for li, t in zip(poly.loop_indices, p.uv[i]): uvl.data[li].uv = t
            ob = bpy.data.objects.new(p.name + ('_glow' if glow else '_mesh'), me); bpy.context.collection.objects.link(ob); ob.location = B(p.pivot); ob['part'] = p.name; objs.append(ob)
    bpy.context.view_layer.update()
    for o in bpy.data.objects: o.select_set(False)
    for o in objs: o.select_set(True); o.data.uv_layers.active = o.data.uv_layers['atlas']
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False) if False else None
    bpy.ops.uv.smart_project(angle_limit=radians(50), island_margin=1.6 / res, area_weight=0, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    img = bpy.data.images.new(kind, res, res); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples; sc.cycles.use_denoising = False; sc.render.bake.margin = 3; sc.render.bake.use_clear = False; sc.view_settings.view_transform = 'Standard'
    for m in MATS.values():
        n = m.node_tree.nodes.get('BK') or m.node_tree.nodes.new('ShaderNodeTexImage'); n.name = 'BK'; n.image = img; m.node_tree.nodes.active = n
    # a ground sheet so contact shading darkens the foot of every wall
    gm = bpy.data.meshes.new('gnd'); gm.from_pydata([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [], [[0, 1, 2, 3]]); g = bpy.data.objects.new('gnd', gm); bpy.context.collection.objects.link(g)
    for o in objs:
        for q in bpy.data.objects: q.select_set(q is o)
        bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type='EMIT')
    bpy.data.objects.remove(g); img.filepath_raw = out + kind + '.png'; img.file_format = 'PNG'; img.save()
    fm = {}
    for gl in (False, True):
        m = bpy.data.materials.new('glow' if gl else 'atlas'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; m.node_tree.links.new(t.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 1; fm[gl] = m
    root = {}
    for p in parts: e = bpy.data.objects.new(p.name, None); bpy.context.collection.objects.link(e); e.location = B(p.pivot); root[p.name] = e
    for (n, par, at) in empties: e = bpy.data.objects.new(n, None); bpy.context.collection.objects.link(e); e.parent = root[par]; e.location = B(np.array(at, float) - next(p.pivot for p in parts if p.name == par))
    for o in objs:
        gl = o.name.endswith('_glow'); o.data.materials.clear(); o.data.materials.append(fm[gl]); o.parent = root[o['part']]; o.location = (0, 0, 0); del o['part']
        for q in o.data.polygons: q.material_index = 0
        o.data.uv_layers.remove(o.data.uv_layers['proc'])
    bpy.ops.export_scene.gltf(filepath=out + kind + '.glb', export_format='GLB', export_yup=True, export_animations=False, export_apply=True)
    print('BUILT', kind, 'tris', sum(len(q.vertices) - 2 for o in objs for q in o.data.polygons), 'parts', [p.name for p in parts])
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear()
