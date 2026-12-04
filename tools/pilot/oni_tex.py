# Recolour the KayKit Barbarian palette for Aka-oni and paint 8 custom swatches into row 3 (cell 6 is tiger stripes).
import sys
from PIL import Image
RED = (200, 52, 44)
REMAP = {(0, 0): RED, (1, 1): RED, (0, 1): RED, (6, 0): (178, 44, 38), (3, 2): (176, 42, 36),
         (1, 0): (242, 240, 236), (2, 0): (40, 22, 20), (2, 1): (224, 168, 58), (7, 2): (232, 178, 66),
         (7, 0): (40, 36, 44), (7, 1): (52, 48, 58), (3, 0): (70, 70, 80)}
# custom swatches (row 3): iron, lacquer, gold, horn ivory, hair white, deep red, TIGER, eye gold
CUSTOM = [(74, 74, 86), (30, 26, 32), (232, 172, 52), (238, 226, 196), (246, 244, 240), (150, 30, 28), None, (255, 208, 70)]


def run(src, dst, size=512):
    im = Image.open(src).convert('RGB').resize((1024, 1024), Image.NEAREST); W, H = im.size; cw, ch = W // 8, H // 4; px = im.load()
    for (c, r), rgb in REMAP.items():
        x0, y0 = c * cw, r * ch; Ls = []
        for y in range(y0, y0 + ch, 4):
            for x in range(x0, x0 + cw, 4): p = px[x, y]; Ls.append(0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2])
        Lm = sum(Ls) / len(Ls) or 1
        for y in range(y0, y0 + ch):
            for x in range(x0, x0 + cw):
                p = px[x, y]; L = (0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]) / Lm; L = 0.6 + 0.4 * min(1.6, L)
                px[x, y] = tuple(max(0, min(255, int(v * L))) for v in rgb)
    for i, rgb in enumerate(CUSTOM):
        x0, y0 = i * cw, 3 * ch
        for y in range(y0, y0 + ch):
            k = 1.12 - 0.42 * (y - y0) / ch
            for x in range(x0, x0 + cw):
                if rgb is None:   # tiger: wavy dark stripes across u (around the hips) on warm gold
                    import math
                    fu = (x - x0) / cw; fv = (y - y0) / ch
                    s = math.sin((fu * 5.0 + 0.18 * math.sin(fv * 9.0 + fu * 3)) * math.pi * 2)
                    base = (236, 168, 44) if s < 0.55 else (34, 26, 24)
                    px[x, y] = tuple(max(0, min(255, int(v * (1.08 - 0.3 * fv)))) for v in base)
                else:
                    px[x, y] = tuple(max(0, min(255, int(v * k))) for v in rgb)
    im.resize((size, size), Image.NEAREST).save(dst)


if __name__ == '__main__':
    run(sys.argv[1], sys.argv[2])
