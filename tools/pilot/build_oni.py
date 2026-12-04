# Build the Aka-oni boss (stage 1) from the CC0 KayKit Barbarian. Run with Blender-as-python:
#   python3 -I build_oni.py
import sys, math, json, bpy, bmesh, mathutils
sys.path.insert(0, '/home/claude/bltools')
from kk import load, setup_render, pose_at, render
V = mathutils.Vector
D = '/home/claude/dl/kaykit/adv/addons/kaykit_character_pack_adventures/Characters/gltf/'
OUT = '/home/claude/pilot/'
CELL = {'iron': 0, 'lacquer': 1, 'gold': 2, 'horn': 3, 'hair': 4, 'deepred': 5, 'tiger': 6, 'eye': 7}
CLIPS = ['2H_Melee_Idle', 'Walking_A', 'Running_B', '2H_Melee_Attack_Chop', '2H_Melee_Attack_Spin', 'Cheer', 'Hit_A', 'Death_B']
HEAD_SCALE = 0.84


def uv_paint(obj, cell, lo=0.15, hi=0.85):
    me = obj.data
    if not me.uv_layers: me.uv_layers.new(name='UVMap')
    uv = me.uv_layers.active.data
    zs = [v.co.z for v in me.vertices]; z0, z1 = min(zs), max(zs); span = (z1 - z0) or 1
    u = (CELL[cell] + 0.5) / 8
    for p in me.polygons:
        for li in p.loop_indices:
            t = (me.vertices[me.loops[li].vertex_index].co.z - z0) / span
            uv[li].uv = (u, 0.25 * (1 - (lo + (hi - lo) * (1 - t))))


def new_obj(name, bm, mat):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat)
    return o


def tube(name, pts, radii, mat, cell, segs=6, cap=True, lo=0.15, hi=0.85):
    """A tapered tube along a polyline (pts in world rest space); radius 0 at the end gives a point."""
    bm = bmesh.new(); rings = []
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        a = d.orthogonal().normalized(); b = d.cross(a)
        r = radii[i]
        if r <= 1e-4: rings.append([bm.verts.new(p)]); continue
        rings.append([bm.verts.new(p + (a * math.cos(2 * math.pi * k / segs) + b * math.sin(2 * math.pi * k / segs)) * r) for k in range(segs)])
    for r0, r1 in zip(rings, rings[1:]):
        if len(r1) == 1:
            for k in range(segs): bm.faces.new((r0[k], r0[(k + 1) % segs], r1[0]))
        else:
            for k in range(segs): bm.faces.new((r0[k], r0[(k + 1) % segs], r1[(k + 1) % segs], r1[k]))
    if cap and len(rings[0]) > 1: bm.faces.new(rings[0][::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = new_obj(name, bm, mat); uv_paint(o, cell, lo, hi); return o


def attach_to_bone(o, arm, bone):
    mw = o.matrix_world.copy(); o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = bone
    bpy.context.view_layer.update(); o.matrix_world = mw


def bbox(o):
    vs = [o.matrix_world @ v.co for v in o.data.vertices]
    return V((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs))), V((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))


arm = load(D + 'Barbarian.glb')
arm.data.pose_position = 'REST'; bpy.context.view_layer.update()
for o in list(bpy.data.objects):
    if o.type == 'MESH' and o.name in ('Barbarian_Hat', 'Barbarian_Cape', 'Barbarian_Round_Shield', '1H_Axe', '1H_Axe_Offhand', 'Mug'):
        bpy.data.objects.remove(o)
mat = bpy.data.objects['Barbarian_Body'].data.materials[0]
img = bpy.data.images.load(OUT + 'oni_tex.png'); img.pack()
for n in mat.node_tree.nodes:
    if n.type == 'TEX_IMAGE': n.image = img; n.interpolation = 'Closest'

# 1. smaller head on the same neck: reads as a hulking giant instead of a chibi kid
head = bpy.data.objects['Barbarian_Head']
neck = arm.matrix_world @ arm.data.bones['head'].head_local
for v in head.data.vertices:
    w = head.matrix_world @ v.co; w = neck + (w - neck) * HEAD_SCALE; v.co = head.matrix_world.inverted() @ w
# broader shoulders and fists: push arm meshes outward a little and swell them
for side, sx in (('Barbarian_ArmLeft', 1), ('Barbarian_ArmRight', -1)):
    o = bpy.data.objects[side]
    lo, hi = bbox(o); pivot = V(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, (lo.z + hi.z) / 2))
    for v in o.data.vertices:
        w = o.matrix_world @ v.co; w = pivot + (w - pivot) * 1.16; v.co = o.matrix_world.inverted() @ w
bpy.context.view_layer.update()
hlo, hhi = bbox(head); hc = (hlo + hhi) / 2; hw = (hhi.x - hlo.x) / 2; hd = (hhi.y - hlo.y) / 2; top = hhi.z
print('HEAD', hlo, hhi)

parts = []
# 2. oni horns: two thick ivory horns sweeping up and out from the brow
for sx in (1, -1):
    base = V((hc.x + sx * hw * 0.42, hc.y - hd * 0.25, top - (hhi.z - hlo.z) * 0.12))
    pts = [base, base + V((sx * 0.10, -0.02, 0.16)), base + V((sx * 0.20, 0.0, 0.30)), base + V((sx * 0.22, 0.05, 0.42))]
    parts.append((tube('Horn', pts, [0.11, 0.085, 0.05, 0.0], mat, 'horn', 7, lo=0.05, hi=0.75), 'head'))
    # gold ring at the horn root
    parts.append((tube('HornRing', [base + V((0, 0, -0.02)), base + V((sx * 0.02, 0, 0.05))], [0.125, 0.12], mat, 'gold', 7), 'head'))
# 3. wild white mane: spikes fanning out over the crown and down the back of the head
for i in range(11):
    a = math.radians(-100 + i * 20)                     # around the back half of the skull
    dirv = V((math.sin(a), math.cos(a) * 0.9 + 0.25, 0.55)).normalized()
    root = V((hc.x + math.sin(a) * hw * 0.55, hc.y + math.cos(a) * hd * 0.55 + hd * 0.18, top - (hhi.z - hlo.z) * (0.18 + 0.1 * abs(math.cos(a)))))
    L = 0.36 + 0.10 * (i % 2)
    tip = root + dirv * L + V((0, 0.06, -0.05))
    mid = root + dirv * L * 0.55
    parts.append((tube('Mane', [root, mid, tip], [0.13, 0.08, 0.0], mat, 'hair', 5, lo=0.1, hi=0.7), 'head'))

# fangs: two ivory tusks jutting up over the beard
for sx in (1, -1):
    b0 = V((hc.x + sx * hw * 0.26, hlo.y + 0.03, hlo.z + (hhi.z - hlo.z) * 0.30))
    parts.append((tube('Fang', [b0, b0 + V((sx * 0.01, -0.04, 0.17))], [0.055, 0.0], mat, 'horn', 5, lo=0.1, hi=0.6), 'head'))
# 4. tiger-skin loincloth with a twisted rope belt (shimenawa)
body = bpy.data.objects['Barbarian_Body']
bm = bmesh.new(); SEG = 16; rings = []
for zt, rx, ry, drop in ((0.70, 0.425, 0.375, 0.0), (0.58, 0.445, 0.395, 0.05), (0.47, 0.47, 0.42, 0.13)):
    ring = []
    for k in range(SEG):
        a = 2 * math.pi * k / SEG
        z = zt - drop * abs(math.cos(a))                # front and back flaps hang lower than the sides
        ring.append(bm.verts.new((rx * math.sin(a), -0.03 + ry * math.cos(a), z)))
    rings.append(ring)
for r0, r1 in zip(rings, rings[1:]):
    for k in range(SEG): bm.faces.new((r0[k], r0[(k + 1) % SEG], r1[(k + 1) % SEG], r1[k]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
loin = new_obj('Loin', bm, mat)
uv = loin.data.uv_layers.new(name='UVMap').data
for p in loin.data.polygons:
    for li in p.loop_indices:
        vi = loin.data.loops[li].vertex_index; k = vi % SEG; r = vi // SEG
        fu = 0.04 + 0.92 * (k / SEG)                    # around the hips -> across the stripe cell (seam at the back)
        if k == 0 and any(loin.data.loops[x].vertex_index % SEG == SEG - 1 for x in p.loop_indices): fu = 0.96
        fv = 0.1 + 0.8 * (r / 2)
        uv[li].uv = ((CELL['tiger'] + fu) / 8, 0.25 * (1 - fv))
parts.append((loin, 'hips'))
belt_pts = [V((0.46 * math.sin(2 * math.pi * k / 12), -0.03 + 0.41 * math.cos(2 * math.pi * k / 12), 0.71)) for k in range(13)]
parts.append((tube('Belt', belt_pts, [0.07] * 13, mat, 'lacquer', 6, cap=False), 'hips'))
# a hanging gold tassel knot at the front
parts.append((tube('Knot', [V((0, -0.47, 0.72)), V((0, -0.50, 0.55)), V((0, -0.50, 0.40))], [0.07, 0.06, 0.0], mat, 'gold', 6), 'hips'))

for o, bone in parts: attach_to_bone(o, arm, bone)

# 5. kanabo: octagonal studded iron club in the two-hand weapon slot
ax = bpy.data.objects['2H_Axe']
club = []
def ctube(name, z0, z1, r0, r1, cell, segs=8, lo=0.15, hi=0.85):
    return tube(name, [V((0, 0, z0)), V((0, 0, z1))], [r0, r1], bpy.data.materials[mat.name], cell, segs, lo=lo, hi=hi)
club.append(ctube('Grip', -0.42, 0.20, 0.075, 0.075, 'lacquer'))
club.append(ctube('Pommel', -0.50, -0.42, 0.10, 0.10, 'gold'))
club.append(ctube('Band', 0.20, 0.30, 0.13, 0.13, 'gold'))
shaft = ctube('Shaft', 0.30, 1.42, 0.14, 0.25, 'iron', lo=0.05, hi=0.9)
club.append(shaft)
club.append(tube('Cap', [V((0, 0, 1.42)), V((0, 0, 1.50))], [0.25, 0.0], mat, 'iron', 8))
for row in range(5):
    z = 0.46 + row * 0.22; r = 0.14 + (0.25 - 0.14) * (z - 0.30) / 1.12
    for k in range(8):
        a = 2 * math.pi * (k + 0.5 * (row % 2)) / 8
        n = V((math.cos(a), math.sin(a), 0)); p0 = V((0, 0, z)) + n * (r - 0.01)
        club.append(tube('Stud', [p0, p0 + n * 0.10], [0.055, 0.0], mat, 'gold' if row % 2 == 0 else 'horn', 4))
for p in club:
    p.parent = ax.parent; p.parent_type = ax.parent_type; p.parent_bone = ax.parent_bone
    p.matrix_parent_inverse = ax.matrix_parent_inverse.copy(); p.matrix_basis = ax.matrix_basis.copy()
bpy.data.objects.remove(ax)
bpy.context.view_layer.update()

# 6. merge everything into ONE skinned mesh (rigid parts get 100% weight to their bone) -> one draw call
for o in [o for o in bpy.data.objects if o.type == 'MESH']:
    if o.parent_type == 'BONE':
        bone = o.parent_bone; mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
        bpy.context.view_layer.objects.active = o
        for x in bpy.data.objects: x.select_set(x == o)
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        vg = o.vertex_groups.new(name=bone); vg.add([v.index for v in o.data.vertices], 1.0, 'REPLACE')
for x in bpy.data.objects: x.select_set(x.type == 'MESH')
body = bpy.data.objects['Barbarian_Body']; bpy.context.view_layer.objects.active = body
bpy.ops.object.join(); body.name = 'akaoni'
for p in body.data.polygons: p.use_smooth = False
if not any(m.type == 'ARMATURE' for m in body.modifiers):
    md = body.modifiers.new('Armature', 'ARMATURE'); md.object = arm
body.parent = arm
bm = bmesh.new(); bm.from_mesh(body.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(body.data); bm.free()
tris = sum(len(p.vertices) - 2 for p in body.data.polygons)

for a in list(bpy.data.actions):
    if a.name not in CLIPS: bpy.data.actions.remove(a)
arm.data.pose_position = 'POSE'

# impact timing: frame where the club head is lowest in the chop, so the game can land the slam on that beat
info = {'tris': tris, 'clips': {}}
sc = bpy.context.scene
hand = arm.pose.bones['handslot.r']
for a in bpy.data.actions:
    f0, f1 = a.frame_range; info['clips'][a.name] = round((f1 - f0) / sc.render.fps, 3)
for nm in ('2H_Melee_Attack_Chop', 'Cheer'):
    a = bpy.data.actions[nm]; f0, f1 = map(int, a.frame_range); best = None
    for f in range(f0, f1 + 1):
        pose_at(arm, nm, f); tipz = (arm.matrix_world @ hand.matrix @ V((0, 1.6, 0))).z
        key = tipz if nm != 'Cheer' else -tipz
        if best is None or key < best[0]: best = (key, f)
    info['impact_' + nm] = round((best[1] - f0) / sc.render.fps, 3)
print('INFO', json.dumps(info))
json.dump(info, open(OUT + 'akaoni_info.json', 'w'), indent=1)

# preview renders: hero 3/4, top-down game camera, chop impact, summon roar
cam = setup_render(520, target=(0, 0, 1.15), dist=6.4, elev=16, azim=30)
pose_at(arm, '2H_Melee_Idle', 10); render(OUT + 'oni_idle.png')
pose_at(arm, '2H_Melee_Attack_Chop', int(bpy.data.actions['2H_Melee_Attack_Chop'].frame_range[0] + info['impact_2H_Melee_Attack_Chop'] * sc.render.fps)); render(OUT + 'oni_chop.png')
pose_at(arm, 'Cheer', int(bpy.data.actions['Cheer'].frame_range[0] + info['impact_Cheer'] * sc.render.fps)); render(OUT + 'oni_cast.png')
pose_at(arm, '2H_Melee_Idle', 10)
a = math.radians(20); e = math.radians(58); t = V((0, 0, 1.0)); cam.location = t + V((math.sin(a) * math.cos(e) * 7.2, -math.cos(a) * math.cos(e) * 7.2, math.sin(e) * 7.2))
cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); render(OUT + 'oni_top.png')

arm.animation_data.action = None
for pb in arm.pose.bones: pb.matrix_basis = mathutils.Matrix()
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
bpy.ops.export_scene.gltf(filepath=OUT + 'kay_akaoni.glb', export_format='GLB', export_animations=True,
                          export_animation_mode='ACTIONS', export_optimize_animation_size=True, export_force_sampling=True,
                          export_image_format='AUTO', export_yup=True, export_apply=False, export_skins=True,
                          export_morph=False, export_lights=False, export_cameras=False)
print('EXPORTED', OUT + 'kay_akaoni.glb')
