# v112 base set (Blender as a Python module)
1. `pip install bpy` in a venv, then `python base.py OUT/ [kind ...]` builds, unwraps, bakes and exports each model (about 45 s for all 28).
2. `node pack.mjs OUT/ ../../assets/models` compresses to `assets/models/base/<kind>-<hash>.glb` and writes OUT/map.json; paste it into `BASE3D` in goldstack-keep-game.js.
kit.py: shapes, curved roofs, materials, baking. base.py: the models. Moving parts are named nodes: gun, muzzle, spin, orbit, top, flag_N, cart, smoke.
