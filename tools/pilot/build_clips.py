# One shared animation file for every hero: the KayKit rig with the clips the game uses and a tiny stub mesh.
import sys, bpy, bmesh
sys.path.insert(0, '/home/claude/bltools')
from kk import load
D = '/home/claude/dl/kaykit/adv/addons/kaykit_character_pack_adventures/Characters/gltf/'
KEEP = ['Idle', '2H_Melee_Idle', 'Running_A', 'Walking_A', '1H_Melee_Attack_Slice_Diagonal', '1H_Melee_Attack_Slice_Horizontal', '1H_Melee_Attack_Chop',
        '1H_Melee_Attack_Stab', '2H_Melee_Attack_Chop', '2H_Melee_Attack_Slice', '2H_Melee_Attack_Stab', '2H_Melee_Attack_Spin', 'Spellcast_Shoot',
        'Spellcast_Raise', '1H_Ranged_Shoot', 'Hit_A', 'Death_A', 'Cheer']
arm = load(D + 'Knight.glb')
body = bpy.data.objects['Knight_Body']
for o in list(bpy.data.objects):
    if o.type == 'MESH' and o is not body: bpy.data.objects.remove(o)
bm = bmesh.new(); bm.from_mesh(body.data); bmesh.ops.delete(bm, geom=bm.faces[1:], context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bm.to_mesh(body.data); bm.free()
for a in list(bpy.data.actions):
    if a.name not in KEEP: bpy.data.actions.remove(a)
print('CLIPS', sorted(a.name for a in bpy.data.actions))
bpy.ops.export_scene.gltf(filepath=sys.argv[1], export_format='GLB', export_animations=True, export_animation_mode='ACTIONS', export_optimize_animation_size=True,
                          export_force_sampling=True, export_yup=True, export_skins=True, export_morph=False, export_lights=False, export_cameras=False, export_materials='NONE')
