# Rig a Tripo-generated creature mesh in Blender with Goldstack's creature skeletons and keyed clips.
# Bones are placed by reading the mesh (leg clusters, head, tail, necks, arms), the mesh is skinned by distance to bone
# segments (2 nearest bones, smooth falloff), and the 7 clips from build_creatures.py are keyed on the fitted rig.
# usage: python3 -I rig_tripo.py IN.glb OUT_DIR ID
import sys, math, os, json, bpy, mathutils
import numpy as np
sys.path.insert(0, '/home/claude/bltools')
import build_creatures as BC
from kk import setup_render, render
V = mathutils.Vector
IN, OUT, CID = sys.argv[1], sys.argv[2], sys.argv[3]; os.makedirs(OUT, exist_ok=True)
EXTRA = {   # v109: Kaiju (bosses / divine heroes) and normal enemies
    'gokaryu': 'biped', 'mizuchi': 'biped', 'genbu': 'quad', 'yamata': 'quad', 'otori': 'biped', 'hitotsume': 'biped', 'odokuro': 'biped',
    'mekaryu': 'biped', 'shishi': 'quad', 'oshiro': 'biped',
    'bandit': 'biped', 'oni': 'biped', 'espear': 'biped', 'earcher': 'biped', 'eshaman': 'biped', 'esapper': 'biped', 'eflier': 'biped',
    'etunnel': 'biped', 'etreasure': 'biped', 'eshield': 'biped', 'eronin': 'biped', 'egolem': 'biped', 'epriest': 'biped',
    'kspawn': 'biped', 'kcrab': 'spider', 'kwyrm': 'biped', 'kspit': 'biped'}
for _t in 'archer samurai onmyoji ninja yari teppo sohei miko tanuki sumo kabuki falcon kusari shugen kunoichi taiko naginata tate foxmage duelist tidecaller berserker bowmaster cannoneer'.split(): EXTRA['tr_' + _t] = 'biped'
EXTRA['tr_komainu'] = 'quad'   # v110 troops
for _t in 'takemika hachiman bishamon inari saruta minaka kunitoko yatono marishi mioya wata oyama kurao magatsu ryugu chochin kane karakasa ungai orizuru daruma biwa okina kotoryu tsukumo'.split(): EXTRA['dv_' + _t] = 'biped'   # v111 Divine heroes / bosses
SP = BC.SPECS.get(CID) or {'plan': EXTRA[CID], 'L': 1.8, 'H': 0.9, 'W': 0.5, 'col': 0x888888, 'col2': 0x444444, 'headKind': 'beast', 'heads': 1, 'seg': 7, 'r': 0.2, 'neck': 1.0}
PLAN = SP['plan']
TARGET_H = {'quad': 1.9, 'serpent': 1.7, 'fish': 2.3, 'spider': 1.5, 'blob': 2.4, 'biped': 2.2}[PLAN]
ROT = float(os.environ.get('ROTZ', '-90'))   # extra yaw (degrees) if the generated model does not face -Y

# ---------------------------------------------------------------- load and normalise
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=IN)
meshes = [o for o in bpy.data.objects if o.type == 'MESH']
for o in bpy.data.objects: o.select_set(o in meshes)
bpy.context.view_layer.objects.active = meshes[0]
if len(meshes) > 1: bpy.ops.object.join()
M = bpy.context.view_layer.objects.active
for o in list(bpy.data.objects):
    if o is not M and o.type != 'MESH': bpy.data.objects.remove(o)
M.parent = None
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
mw = M.matrix_world.copy(); M.matrix_world = mathutils.Matrix()
P = np.array([(mw @ v.co)[:] for v in M.data.vertices])
if ROT:
    c_, s_ = math.cos(math.radians(ROT)), math.sin(math.radians(ROT)); P = P @ np.array([[c_, s_, 0], [-s_, c_, 0], [0, 0, 1]])
lo, hi = P.min(0), P.max(0); s = TARGET_H / (hi[2] - lo[2])
P = (P - np.array([(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]])) * s
if os.environ.get('STRIP_BASE'):   # drop a fused base disc: faces whose vertices all sit in the bottom 5% of the height
    import bmesh as _bm
    for v, p in zip(M.data.vertices, P): v.co = V(p)
    bm = _bm.new(); bm.from_mesh(M.data); cut = (P[:, 2].max() - P[:, 2].min()) * 0.05 + P[:, 2].min()
    _bm.ops.delete(bm, geom=[f for f in bm.faces if all(v.co.z < cut for v in f.verts)], context='FACES')
    _bm.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bm.to_mesh(M.data); bm.free()
    P = np.array([v.co[:] for v in M.data.vertices]); lo = P.min(0); P = P - np.array([0, 0, lo[2]]); P = P * (TARGET_H / (P[:, 2].max()))
for v, p in zip(M.data.vertices, P): v.co = V(p)
lo, hi = P.min(0), P.max(0); W, L, H = hi - lo
print('NORM bbox', np.round(lo, 2), np.round(hi, 2))
# keep base colour only (the game uses a toon material with the colour map)
for mat in M.data.materials:
    if not mat or not mat.use_nodes: continue
    bs = [n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED']
    if not bs: continue
    for inp in ('Metallic', 'Roughness', 'Normal'):
        for lk in list(bs[0].inputs[inp].links): mat.node_tree.links.remove(lk)
    bs[0].inputs['Metallic'].default_value = 0.0; bs[0].inputs['Roughness'].default_value = 0.85


def cen(mask): q = P[mask]; return q.mean(0) if len(q) else None
def pct(a, q): return np.percentile(a, q)


# ---------------------------------------------------------------- fit bones per plan
B = []   # (name, parent, head)
def bone(n, par, h): B.append((n, par, V(tuple(float(x) for x in h))))
x, y, z = P[:, 0], P[:, 1], P[:, 2]

if PLAN == 'quad':
    low = z < 0.3 * H
    legs = {}
    for side, sx in (('l', 1), ('r', -1)):
        for fb, sy in (('F', -1), ('R', 1)):
            m = low & (np.sign(x) == sx) & ((y < np.median(y[low])) if sy < 0 else (y >= np.median(y[low])))
            c = cen(m); legs[(fb, side)] = c if c is not None else np.array([sx * W * 0.25, sy * L * 0.25, 0])
    body = (z > 0.35 * H) & (z < 0.8 * H)
    yF = np.mean([legs[('F', s)][1] for s in 'lr']); yR = np.mean([legs[('R', s)][1] for s in 'lr'])
    zb = pct(z[body & (y > yF) & (y < yR)], 50) if (body & (y > yF) & (y < yR)).any() else 0.55 * H
    front = y < pct(y, 12); hc = cen(front & (z > pct(z[front], 40))) if (front & (z > pct(z[front], 40))).any() else np.array([0, lo[1] + 0.2, 0.8 * H])
    bone('root', None, (0, 0, 0)); bone('hips', 'root', (0, yR, zb)); bone('chest', 'hips', (0, (yF + yR) / 2, zb))
    bone('neck', 'chest', (0, yF - 0.05, (zb + hc[2]) / 2 + 0.05)); bone('head', 'neck', (0, hc[1] + 0.1, hc[2] - 0.05))
    for (fb, side), c in legs.items():
        sx = 1 if side == 'l' else -1; hipz = zb - 0.08
        bone(f'{fb}u.{side}', 'chest' if fb == 'F' else 'hips', (c[0] * 0.9, c[1], hipz)); bone(f'{fb}d.{side}', f'{fb}u.{side}', (c[0], c[1], hipz * 0.5))
    rear = y > yR + 0.15 * L
    if rear.sum() > 30:
        q = P[rear]; order = np.argsort(q[:, 1]); chunks = np.array_split(q[order], 3)
        cs = [c.mean(0) for c in chunks]
        bone('t1', 'hips', (0, yR + 0.1, zb + 0.05)); bone('t2', 't1', (cs[0][0], cs[0][1], cs[0][2])); bone('t3', 't2', (cs[1][0], cs[1][1], cs[1][2]))
    else:
        bone('t1', 'hips', (0, yR + 0.1, zb + 0.05)); bone('t2', 't1', (0, yR + 0.3, zb + 0.2)); bone('t3', 't2', (0, yR + 0.5, zb + 0.35))

elif PLAN == 'biped':
    bone('root', None, (0, 0, 0))
    low = z < 0.2 * H
    feet = {}
    for side, sx in (('l', 1), ('r', -1)):
        c = cen(low & (np.sign(x) == sx)); feet[side] = c if c is not None else np.array([sx * 0.2 * W, 0, 0])
    yc = float(np.mean([feet['l'][1], feet['r'][1]]))
    zh = 0.42 * H
    top = z > pct(z, 88); hc = cen(top)
    # head: for saurians the head is forward of the body; take the top verts in the front half if they exist
    fr = top & (y < yc - 0.1 * L)
    if fr.sum() > 20: hc = cen(fr)
    zc = 0.66 * H
    bone('hips', 'root', (0, yc, zh)); bone('chest', 'hips', (0, yc - 0.02, zc))
    bone('neck', 'chest', (0, (yc + hc[1]) / 2, (zc + hc[2]) / 2 + 0.05)); bone('head', 'neck', (0, hc[1] + 0.08, max(zc + 0.1, hc[2] - 0.15)))
    for side, sx in (('l', 1), ('r', -1)):
        f = feet[side]
        bone(f'thigh.{side}', 'hips', (f[0] * 0.85, f[1], zh - 0.04)); bone(f'shin.{side}', f'thigh.{side}', (f[0], f[1], zh * 0.5))
        band = (z > 0.3 * H) & (z < 0.85 * H) & (np.sign(x) == sx)
        q = P[band]
        if len(q) > 30:
            ax_ = np.abs(q[:, 0]); edge = q[ax_ > pct(ax_, 70)]
            hand = edge[edge[:, 2] < pct(edge[:, 2], 40)].mean(0) if len(edge) > 10 else edge.mean(0)
            shx = max(0.12 * W, pct(ax_, 45))
            sh = np.array([sx * shx, yc, min(zc + 0.12 * H, 0.78 * H)])
        else:
            sh = np.array([sx * 0.25 * W, yc, 0.7 * H]); hand = np.array([sx * 0.35 * W, yc - 0.1, 0.4 * H])
        bone(f'arm.{side}', 'chest', sh); bone(f'fore.{side}', f'arm.{side}', (sh + hand) / 2)
    rear = (y > yc + 0.22 * L) & (z < 0.6 * H)
    if rear.sum() > 30:
        q = P[rear]; order = np.argsort(q[:, 1]); cs = [c.mean(0) for c in np.array_split(q[order], 3)]
        bone('t1', 'hips', (0, yc + 0.12, zh)); bone('t2', 't1', cs[0]); bone('t3', 't2', cs[1])
    else:
        bone('t1', 'hips', (0, yc + 0.12, zh)); bone('t2', 't1', (0, yc + 0.2, zh - 0.05)); bone('t3', 't2', (0, yc + 0.28, zh - 0.1))

elif PLAN == 'serpent':
    nh = SP['heads']; up = z > 0.45 * H; low = z < 0.35 * H
    bone('root', None, (0, 0, 0))
    q = P[low]; order = np.argsort(q[:, 1]); n = SP['seg']; chunks = np.array_split(q[order], n)
    seg = [c.mean(0) for c in chunks]
    for i, c in enumerate(seg): bone(f's{i}', 'root' if i == 0 else f's{i - 1}', (c[0], c[1], max(0.1, c[2])))
    # neck clusters: 1-D k-means on x of the upper vertices
    ux = x[up]; ks = np.linspace(pct(ux, 10), pct(ux, 90), nh) if nh > 1 else np.array([np.median(ux)])
    for _ in range(25):
        lab = np.argmin(np.abs(ux[:, None] - ks[None, :]), 1); ks = np.array([ux[lab == j].mean() if (lab == j).any() else ks[j] for j in range(nh)])
    UP = P[up]
    for j in range(nh):
        cl = UP[lab == j]
        if len(cl) < 20: cl = UP
        top = cl[cl[:, 2] > pct(cl[:, 2], 85)].mean(0); base = np.array([cl[:, 0].mean() * 0.4, seg[0][1], 0.42 * H])
        pts = [base + (top - base) * f for f in (0.0, 0.35, 0.7)]
        bone(f'n{j}a', 's0', pts[0]); bone(f'n{j}b', f'n{j}a', pts[1]); bone(f'n{j}c', f'n{j}b', pts[2]); bone(f'h{j}', f'n{j}c', top - np.array([0, 0, 0.05]))
    if SP.get('orb'): bone('orb', 'n0c', (seg[0][0] + 0.3, seg[0][1] - 0.3, 0.6 * H))

elif PLAN == 'fish':
    bone('root', None, (0, 0, 0))
    front = y < pct(y, 25); hc = cen(front & (z > 0.25 * H))
    if hc is None: hc = np.array([0, lo[1] + 0.3, 0.5 * H])
    rest = (~front) & (z > 0.2 * H); q = P[rest]; order = np.argsort(q[:, 2]); chunks = np.array_split(q[order], 4); cs = [c.mean(0) for c in chunks]
    bone('f0', 'root', (0, cs[0][1], max(0.35 * H, cs[0][2])))
    for i in (1, 2, 3): bone(f'f{i}', f'f{i - 1}', cs[i])
    bone('head', 'f0', (0, hc[1] + 0.2, hc[2]))

elif PLAN == 'spider':
    bone('root', None, (0, 0, 0)); cz = pct(z, 60)
    core = (np.hypot(x, y) < 0.22 * max(W, L))
    c0 = cen(core) if core.any() else np.array([0, 0, 0.5 * H])
    bone('body', 'root', (0, c0[1], c0[2])); bone('abd', 'body', (0, c0[1] + 0.2 * L, c0[2] + 0.05)); bone('head', 'body', (0, c0[1] - 0.18 * L, c0[2]))
    r = np.hypot(x, y - c0[1]); outer = r > 0.3 * max(W, L) * 0.5
    ang = np.degrees(np.arctan2(-(y - c0[1]), np.abs(x)))   # +90 = front, -90 = back, per side
    edges = [55, 20, -10, -40, -95]
    for side, sx in (('l', 1), ('r', -1)):
        for i in range(4):
            m = outer & (np.sign(x) == sx) & (ang <= edges[i] + (35 if i == 0 else 0)) & (ang > edges[i + 1])
            q = P[m]
            if len(q) < 10: kn = np.array([sx * 0.6, c0[1], cz]); ft = np.array([sx * 1.0, c0[1], 0])
            else: kn = q[np.argmax(q[:, 2])]; ft = q[np.argmax(np.hypot(q[:, 0], q[:, 1] - c0[1]))]
            att = np.array([sx * 0.18 * W * 0.5, c0[1] - 0.12 * L + i * 0.08 * L, c0[2]])
            bone(f'L{i}u.{side}', 'body', att); bone(f'L{i}d.{side}', f'L{i}u.{side}', kn)

elif PLAN == 'blob':
    bone('root', None, (0, 0, 0)); bone('body', 'root', (0, 0, 0.25 * H)); bone('head', 'body', (0, 0, 0.68 * H))
    for side, sx in (('l', 1), ('r', -1)):
        m = (np.sign(x) == sx) & (np.abs(x) > 0.3 * W) & (z > 0.2 * H) & (z < 0.75 * H)
        q = P[m]
        if len(q) < 10: sh, hd = np.array([sx * 0.3 * W, 0, 0.6 * H]), np.array([sx * 0.45 * W, -0.1, 0.3 * H])
        else: sh = q[q[:, 2] > pct(q[:, 2], 80)].mean(0); hd = q[q[:, 2] < pct(q[:, 2], 20)].mean(0)
        bone(f'au.{side}', 'body', sh); bone(f'ad.{side}', f'au.{side}', (sh + hd) / 2)

# ---------------------------------------------------------------- armature
a = bpy.data.armatures.new('rig'); ARM = bpy.data.objects.new('rig', a); bpy.context.scene.collection.objects.link(ARM)
bpy.context.view_layer.objects.active = ARM; bpy.ops.object.mode_set(mode='EDIT')
names = [b[0] for b in B]; heads = {n: h for n, _, h in B}; children = {n: [c for c, p, _ in B if p == n] for n in names}
for n, p, h in B:
    eb = a.edit_bones.new(n); eb.head = h; eb.tail = h + V((0, 0, 0.12)); eb.roll = 0
    if p: eb.parent = a.edit_bones[p]
bpy.ops.object.mode_set(mode='OBJECT')
for pb in ARM.pose.bones: pb.rotation_mode = 'QUATERNION'

# ---------------------------------------------------------------- skin: distance to bone segments
segs = []
for n in names:
    h = np.array(heads[n]); ch = children[n]
    if n == 'root': continue
    if ch: t = np.mean([np.array(heads[c]) for c in ch], 0)
    else:
        par = [p for c, p, _ in B if c == n][0]; d = h - np.array(heads[par]) if par else np.array([0, 0, 0.1]); t = h + d * 0.6
    segs.append((n, h, t))
D = np.zeros((len(P), len(segs)))
for k, (n, h, t) in enumerate(segs):
    ab = t - h; L2 = max(1e-6, ab @ ab); u = np.clip(((P - h) @ ab) / L2, 0, 1); proj = h + u[:, None] * ab[None, :]
    D[:, k] = np.linalg.norm(P - proj, axis=1)
    if n.startswith(('arm.', 'thigh.')) or (PLAN == 'quad' and n[1:3] == 'u.'): D[:, k] *= 1.3   # torso prefers spine bones over the upper limbs
# water rings / bases stay on the root
fixed = np.zeros(len(P), bool)
if PLAN in ('fish', 'blob'): fixed = z < 0.12 * H
order = np.argsort(D, 1)[:, :2]; vgs = {n: M.vertex_groups.new(name=n) for n, _, _ in segs}; vroot = M.vertex_groups.new(name='root')
for i in range(len(P)):
    if fixed[i]: vroot.add([i], 1.0, 'REPLACE'); continue
    a0, a1 = order[i]; d0, d1 = D[i, a0], D[i, a1]
    w0 = 1.0 / (d0 + 1e-3) ** 3; w1 = 1.0 / (d1 + 1e-3) ** 3; s_ = w0 + w1
    if d1 > d0 * 2.2: w0, w1, s_ = 1, 0, 1
    vgs[segs[a0][0]].add([i], w0 / s_, 'REPLACE')
    if w1 > 0: vgs[segs[a1][0]].add([i], w1 / s_, 'REPLACE')
md = M.modifiers.new('Armature', 'ARMATURE'); md.object = ARM; M.parent = ARM

# ---------------------------------------------------------------- clips from the v107 plans
class Dummy:
    def __init__(self): self.bones = []; self.parts = []
    def bone(self, *a): self.bones.append(a)
    def add(self, b, o): self.parts.append(o); return o
BC.MAT = bpy.data.materials.new('scratch')
dm = Dummy(); clips = BC.PLANS[PLAN](SP, dm)
for o in dm.parts:
    me = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
class R_: pass
R = R_(); R.o = ARM
for nm, (dur, fn) in clips.items(): BC.clip(R, nm, dur, fn)

tris = sum(len(p.vertices) - 2 for p in M.data.polygons)
cam = setup_render(300, target=(0, 0.1, TARGET_H * 0.45), dist=TARGET_H * 3.4, elev=18, azim=35)
for nm, fr in (('Idle', 1), ('Attack_A', 13), ('Cast', 15)):
    ARM.animation_data.action = bpy.data.actions[nm]
    try: ARM.animation_data.action_slot = bpy.data.actions[nm].slots[0]
    except Exception: pass
    bpy.context.scene.frame_set(fr); render(os.path.join(OUT, f't_{CID}_{nm}.png'))
ARM.animation_data.action = None
for pb in ARM.pose.bones: pb.rotation_quaternion = mathutils.Quaternion(); pb.location = V(); pb.scale = V((1, 1, 1))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f't_{CID}.glb'), export_format='GLB', export_animations=True, export_animation_mode='ACTIONS',
                          export_optimize_animation_size=True, export_force_sampling=True, export_yup=True, export_skins=True, export_morph=False,
                          export_lights=False, export_cameras=False, export_image_format='AUTO')
print('RIGGED', json.dumps({'id': CID, 'plan': PLAN, 'tris': tris, 'bones': len(B), 'size': [round(float(W), 2), round(float(L), 2), round(float(H), 2)]}))
