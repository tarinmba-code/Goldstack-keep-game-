"""Stage-select thumbnails for boss portraits.

The stage-select screen shows each boss as a small round picture (object-fit: cover, at most 56 CSS px).
The source art is a wide animation strip (up to 3,700 px, ~400 KB). This writes, for every strip named in
the JSON list, the same centre square that object-fit: cover shows, at 168 px (3x for phone screens),
to assets/art/thumb/<same file name>.webp. The file name keeps the original's content hash, so the long
cache headers in vercel.json stay correct.

Usage: python3 -I tools/make_thumbs.py urls.json      (urls.json: ["assets/art/x-hash.webp", ...],
       e.g. from window.GK_STAGE_ART() in the browser console). Then update THUMBS in goldstack-keep-game.js.
"""
import json, os, re, sys
from PIL import Image

SIZE = 168
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for url in json.load(open(sys.argv[1])):
    src = os.path.join(root, url)
    out = os.path.join(root, re.sub(r'\.\w+$', '.webp', url.replace('assets/art/', 'assets/art/thumb/', 1)))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im = Image.open(src).convert('RGBA')
    w, h = im.size; s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((SIZE, SIZE), Image.LANCZOS)
    im.save(out, 'WEBP', quality=82, method=6)
    print(f'{url}: {os.path.getsize(src)//1000} KB -> {os.path.getsize(out)//1000} KB')
