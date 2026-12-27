# v102 pilot character build (Blender as a Python module)

Rebuilds `assets/models/kay_ronin-*.glb` and `kay_bandit-*.glb` from the CC0 KayKit Adventurers pack.

1. `pip install bpy` (Blender 5.2) into a venv; clone https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0
2. `python3 tex.py <knight_texture.png> ronin_tex.png '<cell remap json>'` (see the commands used in the commit message of v102)
3. `python build.py ronin` and `python build.py bandit` (paths at the top of build.py)
4. `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 512`
5. Copy to `assets/models/` with an 8-character content hash in the name and update `KAY_DEFS` in goldstack-keep-game.js.

## v105 boss: Aka-oni (stage 1)

Built from the KayKit **Barbarian** (same 41-bone rig and clips as the ronin):

1. `python3 -I oni_tex.py <barbarian_texture.png> oni_tex.png` (recolour: red skin, white hair, gold trim; row-3 swatches incl. a tiger-stripe cell)
2. `python3 -I build_oni.py` (paths at the top): drops the bear hat, cape, shield and axes; smaller head and swollen arms for a giant's build;
   adds horns with gold rings, fangs, a white mane, a tiger-skin loincloth with rope belt and knot, and an octagonal studded kanabo in the
   two-hand slot; merges into one skinned mesh (about 4.9k triangles), keeps 8 clips and writes `akaoni_info.json` with the chop impact time
3. `npx @gltf-transform/cli optimize kay_akaoni.glb out.glb --compress meshopt --texture-compress webp --texture-size 512` (about 410 KB)
4. Copy to `assets/models/kay_akaoni-<hash>.glb` and update `KAY_DEFS.akaoni` (set `slamT` from akaoni_info.json).

## v106 heroes: all 59 humanoid heroes, generated from their design specs

1. `node export_specs.js ../../goldstack-3d-chars.js ../../goldstack-keep-game.js heroes.json` - pulls every humanoid hero's spec
   (build, skin, hair, horns, hat, outfit, weapon, back piece, beard, mask, colours, attack type) out of the 3D character registry.
2. `python3 -I build_heroes.py heroes.json out/ [id ...]` - per hero: picks a KayKit body by outfit (armor=Knight, robe/kimono=Mage,
   ninja=Rogue(_Hooded), hakama=Rogue, bare=Barbarian), recolours its palette by role (skin, hair, main, second, trim, metal...),
   reshapes head/arms by build, adds parts from the spec (hair, horns, kabuto/crown/eboshi/kasa/veil..., masks, beards, wings, tails,
   halos, flames, drums... and the weapon), merges to one skinned mesh and exports it WITHOUT animations, plus a preview render.
3. `python3 -I build_clips.py out/kay_clips.glb` - one shared clip file (18 clips) on the same 41-bone rig; every hero plays it.
4. `gltf-transform optimize <in> <out> --compress meshopt --texture-compress webp --texture-size 256` for each file (heroes ~160 KB, clips ~500 KB).
5. Copy to `assets/models/` with an 8-character content hash; `KAY_HERO` in goldstack-keep-game.js maps sprite key -> [file, clip style, size].
Creature heroes (nue, ryujin, tsuchigumo, orochi, namazu, umibozu, kirin, kuzuryu, raiju, baku, shachihoko) need a creature rig and are not built yet.

## v107 creature heroes: 11 heroes on Blender-scripted creature rigs

`python3 -I build_creatures.py out/ [id ...]` builds nue, kirin, raiju, baku (four-legged), ryujin, orochi, kuzuryu (serpent; the
eight- and nine-headed ones get five heads), namazu, shachi (arched fish over a wave ring), tsuchi (spider) and umibozu (sea monk).
Each gets its own armature (6-28 bones), primitive parts bound rigidly to bones, a 256x64 palette texture with 16 swatches and
7 keyed clips: Idle, Run, Attack_A, Attack_B, Cast, Hit, Death. No KayKit content: geometry and animation are fully scripted.
Then gltf-transform optimize (meshopt + WebP 256): 70-215 KB each. Game side: KAY_HERO entries with clip style `beast`
and a size factor per body type (long low bodies need more than height-based scaling).

## v108 creature heroes: detailed Tripo meshes, rigged in Blender

1. Generate each creature with Tripo text-to-3D (run through Higgsfield, model `tripo_3d`, detailed texture, 12k face limit, PBR on,
   7.5 credits each); prompts ask for the stance the rig expects (on all four legs, coiled body with raised necks, arched fish over water,
   spider with legs planted, sea monk rising from waves). Tripo models face +X; the fitter turns them to face -Y.
2. `python3 -I rig_tripo.py tripo.glb out/ <id>` reads the mesh to place the creature skeleton from build_creatures.py (leg clusters,
   front-most region = head, rear region = tail, 1-D k-means on the upper vertices for each neck, angular sectors for spider legs,
   side clusters for arms), skins every vertex to its two nearest bone segments (water rings stay on the root), keeps only the colour map,
   keys the same 7 clips (Idle, Run, Attack_A, Attack_B, Cast, Hit, Death) and exports.
3. gltf-transform optimize --compress meshopt --texture-compress webp --texture-size 1024 -> 200-410 KB each.

## v109: Kaiju, creature bosses and every normal enemy on Tripo meshes

- New `biped` plan in build_creatures.py (hips, chest, neck, head, two-bone legs and arms, three-bone tail) and in rig_tripo.py
  (feet found from the lowest vertices, arms or wings from side clusters, head from the top/front, tail from the rear).
  Clips: Idle, Run, Attack_A (overhead chop; strikes at 0.44 s), Attack_B (lunge), Cast (rear back and roar), Hit, Death.
  Upper-limb bones get a 1.3x distance penalty so torso vertices stay on the spine.
- Kaiju (10, detailed texture, 12k faces): gokaryu, mizuchi, otori, hitotsume, odokuro, mekaryu, oshiro (biped); genbu, yamata, shishi (quad).
- Enemies (17, standard texture, 4k faces, 512 px): all biped except kcrab (spider plan).
- Game: KAY_FOE (enemies), KAY_KBOSS (Kaiju plus the 11 creature bosses, driven by kayBoss), Kaiju also in KAY_HERO for the Kaiju God heroes.

## v110: all 26 troop types on Tripo meshes

25 Tripo jobs (standard texture, 4k faces) built from the troop sprite designs, rigged with the biped plan (komainu: quad), 512 px WebP,
about 145 KB each (`assets/models/tr_<cls>-<hash>.glb`). The Oni Warrior troop reuses the oni enemy model. Game: KAY_UNIT -> KAY_TROOP,
hooked at the top of drawTroop (covers field troops and tower archers).

## v111: the 25 Divine heroes (and their boss fights) on Tripo meshes

25 Tripo jobs (detailed texture, 12k faces) following each Divine hero's painted design, rigged with the biped plan
(`STRIP_BASE=1` removes a fused base disc, used for Watatsumi), 1024 px WebP, about 285 KB each (`assets/models/dv_<sprite>-<hash>.glb`).
Game: the Divine entries in KAY_HERO now point at the dv_ files with clip style `beast`; the same keys are in KAY_KBOSS so their
boss fights use the model with the boss driver. The 25 old KayKit-generated h_ files are removed; 34 lower-tier heroes keep theirs.

## v112 crowds
`node build_lo.mjs` (needs @gltf-transform/core, extensions, functions, meshoptimizer) writes the 30%-triangle versions of troops and enemies to `assets/models/lo/`; paste its map into `KAY_LO`.
