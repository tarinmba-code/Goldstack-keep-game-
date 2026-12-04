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
