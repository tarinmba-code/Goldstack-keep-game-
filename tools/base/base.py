# Goldstack Keep base set, modelled after the painted building art. usage: python base.py OUT/ [kind ...]
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
OUT = sys.argv[1]; A = {}
def asset(name, res=512):
    def d(f): A[name] = (f, res); return f
    return d
def banner(p, x, y, z, w, h, col, crest='white', ry=0, fork=False):
    p.push((x, y, z), (0, ry, 0)); p.box(w, h, .04, (0, -h / 2, 0), col, b=.012); p.box(w + .1, .05, .07, (0, .01, 0), 'wood_d', b=.015); p.box(w, .06, .05, (0, -h + .05, 0), 'gold', b=.01); p.mon(w * .3, (0, -h * .42, .03), crest, core='gold'); p.pop()
def steps(p, x, z, w, n=3, rise=.11, run=.18, mat='stone'):
    for i in range(n): p.box(w, rise * (n - i), run, (x, rise * (n - i) / 2, z + run * i), mat, b=.02)
def rail(p, w, d, y, h=.32, mat='wood', gap=None):
    for sx in (1, -1):
        for sz in (1, -1): p.post(.1, h + .1, (sx * w / 2, y + h / 2 + .03, sz * d / 2), mat)
    for yy in (y + h * .5, y + h):
        for sz in (1, -1): p.box(w, .06, .06, (0, yy, sz * d / 2), mat, b=.015)
        for sx in (1, -1): p.box(.06, .06, d, (sx * w / 2, yy, 0), mat, b=.015)

@asset('castle', 1024)
def castle():
    p = Part('body')
    p.box(5.8, 1.45, 4.9, (0, .725, 0), 'stone', b=.06, top=(.86, .84))
    for sx in (1, -1):
        for sz in (1, -1): p.box(.5, .5, .5, (sx * 2.85, .25, sz * 2.35), 'stone_d', b=.08, top=(.85, .85))
    W = [(4.3, 3.5, 1.42, 1.4), (3.2, 2.55, 3.3, 1.3), (2.25, 1.75, 5.05, 1.15)]
    for i, (w, d, y, h) in enumerate(W):
        p.box(w, h, d, (0, y + h / 2, 0), 'plaster', b=.03); p.box(w + .06, .16, d + .06, (0, y + .08, 0), 'wood_d', b=.02); p.box(w + .05, .08, d + .05, (0, y + h - .12, 0), 'wood_d', b=.02)
        for k in range(-1, 2) if i < 2 else (-.5, .5):
            p.window(k * w * .29, y + h * .42, d / 2, .4, .36, bars=2, glow=True)
            p.window(w / 2, y + h * .42, k * d * .28, .36, .34, ry=90, bars=2, glow=True); p.window(-w / 2, y + h * .42, k * d * .28, .36, .34, ry=-90, bars=2, glow=True)
        if i < 2:
            t = p.hip(w, d, .85, y + h - .04, ov=.36, ridge=w * .62, mat='tile_g', cap='tile_gd', trim='tile_gd', up=.26, nv=4)
            for sg, rz in ((1, 0),):   # chidori gable on the front slope
                p.gable(1.15 - i * .15, 1.2, .52, y + h + .1, ov=.12, mat='tile_g', cap='tile_gd', at=(0, d / 2 - .12), side_ov=.2, trim='wood_d', ry=90); p.mon(.13, (0, y + h + .3, d / 2 + .5), 'gold')
        else: t = p.hip(w, d, 1.05, y + h - .04, ov=.4, ridge=1.35, mat='tile_g', cap='tile_gd', trim='tile_gd', up=.3, nv=5)
    rail(p, 2.75, 2.2, 4.98, .28)
    for sx in (1, -1):   # golden shachihoko
        p.tube([(sx * .62, 7.1, 0), (sx * .8, 7.28, 0), (sx * .82, 7.5, 0), (sx * .7, 7.72, 0)], .13, 'gold', 7, .04); p.slab([(-.02, 0), (.2, .1), (.12, .22), (-.02, .16), (-.16, .22), (-.2, .1)], .05, (sx * .7, 7.68, 0), 'gold'); p.ball(.16, (sx * .62, 7.12, 0), 'gold', 8, 6)
    # gate
    p.box(1.5, 1.35, .5, (0, .68, 2.25), 'wood_d', b=.04); p.box(1.0, 1.12, .1, (0, .58, 2.5), 'wood', b=.02)
    for x in (-.5, 0, .5): p.box(.06, 1.12, .12, (x, .58, 2.52), 'iron_d', b=.01)
    for y in (.3, .85): p.box(1.0, .08, .13, (0, y, 2.52), 'iron', b=.01)
    for sx in (1, -1): p.post(.18, 1.5, (sx * .72, .75, 2.55), 'wood')
    p.gable(1.7, .9, .42, 1.42, ov=.2, mat='tile_g', cap='tile_gd', at=(0, 2.45)); steps(p, 0, 2.72, 1.5, 2)
    for sx in (1, -1): p.lamp(sx * .95, 1.12, 2.62, .12)
    P = [p]
    for i, sx in enumerate((1, -1)):
        f = Part(f'flag_{i}', (sx * 1.72, 2.7, 1.8)); banner(f, sx * 1.72, 2.7, 1.84, .5, 1.25, 'red'); P.append(f)
    return P, []

@asset('b_tower')
def tower():
    p = Part('body'); T = 3.0
    for sx in (1, -1):
        for sz in (1, -1):
            p.box(.42, .24, .42, (sx * 1.02, .12, sz * 1.02), 'stone_d', b=.05, top=(.85, .85))
            p.tube([(sx * 1.02, .2, sz * 1.02), (sx * .8, T - .1, sz * .8)], .13, 'wood', 6, smooth=False); p.box(.32, .12, .32, (sx * .99, .5, sz * .99), 'iron_d', b=.03)
    for y, r in ((.95, .94), (2.05, .86)):
        for sz in (1, -1): p.box(2 * r, .12, .11, (0, y, sz * r), 'wood_d', b=.02); p.box(.11, .12, 2 * r, (sz * r, y, 0), 'wood_d', b=.02)
    for sg in (1, -1):   # X braces
        for s2 in (1, -1): p.tube([(-s2 * .9, 1.0, sg * .93), (s2 * .84, 2.0, sg * .85)], .05, 'wood_l', 5, smooth=False); p.tube([(sg * .93, 1.0, -s2 * .9), (sg * .85, 2.0, s2 * .84)], .05, 'wood_l', 5, smooth=False)
    p.box(2.7, .16, 2.7, (0, T - .08, 0), 'wood', b=.03); p.box(2.8, .1, 2.8, (0, T - .2, 0), 'wood_d', b=.03)
    for sx in (1, -1):
        for sz in (1, -1): p.post(.15, .62, (sx * 1.28, T + .28, sz * 1.28), 'wood_d'); p.box(.2, .08, .2, (sx * 1.28, T + .62, sz * 1.28), 'gold', b=.03)
    for y in (.22, .46):
        for sz in (1, -1): p.box(2.5, .07, .07, (0, T + y, sz * 1.28), 'wood', b=.015); p.box(.07, .07, 2.5, (sz * 1.28, T + y, 0), 'wood', b=.015)
    # the roof shelters the back half, so the archers at the front rail stay in view
    for sx in (1, -1):
        for z in (-1.1, -.15): p.post(.13, 1.75, (sx * 1.0, T + .87, z), 'wood')
    p.box(2.1, .12, .12, (0, T + 1.7, -.15), 'wood_d', b=.02); p.box(2.1, .12, .12, (0, T + 1.7, -1.1), 'wood_d', b=.02)
    p.gable(2.1, 1.15, .72, T + 1.72, ov=.34, at=(0, -.62), side_ov=.3, sag=.05, wall='wood')
    p.cyl(.16, .2, .34, (.75, T + .17, -.7), 'wood_l', 10); 
    for i in range(5): p.tube([(.7 + .03 * i, T + .2, -.72 + .03 * (i % 2)), (.66 + .045 * i, T + .62, -.74)], .012, 'white', 3)
    p.tube([(1.42, T - .3, 1.42), (1.42, T + 1.5, 1.42)], .045, 'wood_d', 6); p.ball(.08, (1.42, T + 1.55, 1.42), 'gold', 8, 5)
    f = Part('flag_0', (1.42, T + 1.4, 1.42)); banner(f, 1.7, T + 1.4, 1.42, .46, 1.35, 'red'); return [p, f], []

@asset('b_cannon')
def cannon():
    p = Part('body')
    p.cyl(1.42, 1.06, 1.75, (0, .875, 0), 'stone', 8, smooth=False)
    for i in range(4):
        a = pi / 4 + i * pi / 2; c, s = cos(a), sin(a); p.box(.46, .34, .46, (c * 1.42, .17, s * 1.42), 'stone_d', b=.06, top=(.85, .85), rot=(0, -math.degrees(a), 0))
        p.tube([(c * 1.4, .25, s * 1.4), (c * 1.12, 1.8, s * 1.12)], .13, 'wood', 6, smooth=False); p.box(.32, .1, .32, (c * 1.36, .5, s * 1.36), 'iron_d', b=.02, rot=(0, -math.degrees(a), 0))
    p.cyl(1.5, 1.58, .16, (0, 1.82, 0), 'wood_d', 8, smooth=False); p.cyl(1.5, 1.5, .1, (0, 1.95, 0), 'wood', 8, smooth=False)
    for i in range(8):   # parapet
        a = i * pi / 4 + pi / 8; c, s = cos(a), sin(a); p.box(.12, .42, 1.08, (c * 1.42, 2.16, s * 1.42), 'wood', b=.03, rot=(0, -math.degrees(a), 0)); a += pi / 8
        p.box(.26, .56, .26, (cos(a) * 1.5, 2.2, sin(a) * 1.5), 'wood_l', b=.05, rot=(0, -math.degrees(a), 0)); p.box(.3, .1, .3, (cos(a) * 1.5, 2.08, sin(a) * 1.5), 'iron_d', b=.02, rot=(0, -math.degrees(a), 0))
    p.box(.8, 1.1, .16, (0, .55, 1.22), 'wood_d', b=.03, rot=(-11, 0, 0)); p.box(.6, .95, .2, (0, .48, 1.25), 'wood', b=.02, rot=(-11, 0, 0))
    for y in (.28, .7): p.box(.64, .08, .24, (0, y, 1.29 - y * .19), 'iron_d', b=.01, rot=(-11, 0, 0))
    for (x, y, z) in ((-.95, 2.1, -.55), (-.7, 2.1, -.78), (-1.0, 2.1, -.25), (-.85, 2.3, -.52)): p.ball(.15, (x, y, z), 'iron_d', 9, 6)
    p.cyl(.2, .2, .42, (.95, 2.2, -.6), 'wood', 10, b=.03); 
    for y in (2.08, 2.32): p.cyl(.215, .215, .04, (.95, y, -.6), 'iron', 10)
    g = Part('gun', (0, 2.0, 0))
    g.cyl(.62, .62, .08, (0, 2.04, 0), 'iron_d', 14); g.box(.62, .16, 1.15, (0, 2.16, -.05), 'wood_d', b=.03)
    for sx in (1, -1): g.slab([(-.55, 0), (.5, 0), (.42, .5), (.12, .62), (-.45, .3)], .12, (sx * .36, 2.1, 0), 'wood', rot=(0, -90, 0)); g.cyl(.13, .13, .1, (sx * .45, 2.56, .16), 'iron', 10, rot=(0, 0, 90))
    g.push((0, 2.62, .15), (-14, 0, 0))
    g.cyl(.36, .27, 1.7, (0, 0, .35), 'bronze', 14, rot=(90, 0, 0)); g.ball(.36, (0, 0, -.5), 'bronze', 12, 7); g.ball(.1, (0, 0, -.9), 'iron_d', 8, 5)
    for z, r in ((-.42, .39), (.1, .36), (.62, .33)): g.cyl(r, r, .13, (0, 0, z), 'iron_d', 14, rot=(90, 0, 0), b=.02)
    g.cyl(.36, .36, .2, (0, 0, 1.17), 'gold', 14, rot=(90, 0, 0), b=.04); g.cyl(.21, .21, .03, (0, 0, 1.275), 'ink', 12, rot=(90, 0, 0)); g.pop()
    return [p, g], [('muzzle', 'gun', (0, 2.95, 1.42))]

@asset('et_arcane')
def arcane():
    p = Part('body'); K = dict(mat='tile_p', cap='tile_pd', trim='tile_pd', eave='gold')
    p.box(2.0, 1.1, 2.0, (0, .55, 0), 'stone_p', b=.05, top=(.78, .78))
    for sx in (1, -1):
        for sz in (1, -1): p.box(.34, .5, .34, (sx * .98, .25, sz * .98), 'stone_p', b=.05, top=(.8, .8))
    for ry in (0, 90, 180, 270): p.push(rot=(0, ry, 0)); p.box(.34, .9, .06, (0, .5, .93), 'glow_purple', b=.02, rot=(-12, 0, 0)); p.box(.44, 1.0, .05, (0, .5, .9), 'gold', b=.02, rot=(-12, 0, 0)); p.pop()
    y = 1.1
    for w, h, ov, rh in ((1.4, 1.2, .34, .6), (1.05, 1.1, .34, .8)):
        p.box(w, h, w, (0, y + h / 2, 0), 'black', b=.03); p.box(w + .14, .1, w + .14, (0, y + .05, 0), 'gold', b=.03)
        for sx in (1, -1):
            for sz in (1, -1): p.post(.13, h, (sx * w / 2, y + h / 2, sz * w / 2), 'lacquer')
        for ry in (0, 90, 180, 270): p.push(rot=(0, ry, 0)); p.window(0, y + h * .52, w / 2, w * .5, h * .5, bars=2, frame='gold'); p.box(w * .46, h * .44, .03, (0, y + h * .52, w / 2 + .055), 'glow_purple', b=.001); p.pop()
        p.hip(w, w, rh, y + h, ov=ov, ridge=.08, up=.24, nv=4, **K)
        for sx in (1, -1):
            for sz in (1, -1): p.ball(.08, (sx * (w / 2 + ov), y + h + .28, sz * (w / 2 + ov)), 'gold', 8, 5)
        y += h + rh * .5
    for a in range(4): c, s = cos(a * pi / 2 + pi / 4), sin(a * pi / 2 + pi / 4); p.tube([(c * .12, y + .3, s * .12), (c * .34, y + .45, s * .34), (c * .3, y + .72, s * .3)], .06, 'gold', 6, .02)
    yc = y + 1.15; c = Part('spin', (0, yc, 0)); c.cyl(.02, .34, .6, (0, yc - .3, 0), 'glow_purple', 6, smooth=False); c.cyl(.34, .02, .85, (0, yc + .42, 0), 'glow_purple', 6, smooth=False)
    o = Part('orbit', (0, yc, 0))
    for i in range(3): a = i * 2 * pi / 3; o.box(.26, .34, .05, (cos(a) * .72, yc, sin(a) * .72), 'purple', b=.02, rot=(0, 90 - math.degrees(a), 0)); o.box(.14, .2, .07, (cos(a) * .72, yc, sin(a) * .72), 'glow_purple', b=.01, rot=(0, 90 - math.degrees(a), 0))
    return [p, c, o], [('top', 'body', (0, yc, 0))]

@asset('et_frost')
def frost():
    p = Part('body')
    p.box(2.2, .5, 2.2, (0, .25, 0), 'stone_i', b=.06, top=(.88, .88)); p.box(1.65, 2.4, 1.65, (0, 1.6, 0), 'stone_i', b=.05, top=(.84, .84))
    for sx in (1, -1):
        for sz in (1, -1): p.box(.42, 1.3, .42, (sx * .92, .65, sz * .92), 'stone_i', b=.06, top=(.7, .7)); p.ball(.27, (sx * .9, 1.32, sz * .9), 'snow', 8, 5, sc=(1, .5, 1))
    for (x, z, r) in ((.9, .3, .32), (-1.0, .1, .36), (-.4, 1.05, .3), (.5, -1.05, .34), (1.05, 1.05, .3)): p.ball(r, (x, .08, z), 'snow', 9, 5, sc=(1.2, .6, 1))
    p.box(.62, .95, .1, (0, .85, .92), 'wood_d', b=.03); p.box(.44, .8, .1, (0, .8, .95), 'glow_ice', b=.02); steps(p, 0, 1.05, .8, 3)
    for ry in (0, 90, 180, 270): p.push(rot=(0, ry, 0)); p.box(.42, .75, .04, (.0 if ry else .0, 2.0, .77), 'blue', b=.01, rot=(-4, 0, 0)); [p.box(.3, .05, .05, (0, 2.02, .8), 'glow_ice', b=.01, rot=(-4, 0, a)) for a in (0, 60, 120)]; p.pop()
    p.hip(1.5, 1.5, .62, 2.8, ov=.4, ridge=.5, mat='tile_i', cap='snow', trim='snow', eave='tile_id', up=.26, hipr=.12)
    p.hip(1.5, 1.5, .5, 3.02, ov=.16, ridge=.5, mat='snow', cap='snow', trim='snow', eave='snow', up=.1, hipr=.1)
    import random; g = random.Random(4)
    for sd in range(4):
        p.push(rot=(0, sd * 90, 0))
        for i in range(6): L = g.uniform(.16, .38); p.cyl(.001, .05, L, (-.98 + i * .39, 2.72 - L / 2 + .1 * abs(i - 2.5) / 2.5, 1.12), 'ice', 5)
        p.pop()
    c = Part('spin', (0, 3.5, 0))
    for (x, z, h, r, t) in ((0, 0, 1.9, .34, 0), (.34, .12, 1.15, .22, 14), (-.32, .16, 1.25, .23, -13), (.05, -.34, 1.0, .22, 0), (.1, .36, .85, .19, 0)):
        c.push((x, 3.35, z), (t * .6 * (1 if z >= 0 else -1), 0, -t)); c.cyl(r * .8, r, h * .6, (0, h * .3, 0), 'glow_ice', 6, smooth=False); c.cyl(r, .01, h * .4, (0, h * .8, 0), 'ice', 6, smooth=False); c.pop()
    o = Part('orbit', (0, 4.4, 0))
    for i in range(4): a = i * pi / 2; o.push((cos(a) * .95, 4.2 + .2 * (i % 2), sin(a) * .95), (0, 45 * i, 20)); o.cyl(.08, .01, .2, (0, .1, 0), 'glow_ice', 5, smooth=False); o.cyl(.01, .08, .16, (0, -.08, 0), 'glow_ice', 5, smooth=False); o.pop()
    return [p, c, o], [('top', 'body', (0, 4.8, 0))]

BOLT = [(-.1, -.62), (.3, .14), (.06, .1), (.2, .66), (-.28, -.08), (-.03, -.05)]
@asset('et_thunder')
def thunder():
    p = Part('body')
    p.box(2.0, .2, 2.0, (0, .1, 0), 'black', b=.05); p.box(1.5, .75, 1.5, (0, .55, 0), 'black', b=.04, top=(.85, .85))
    for sx in (1, -1):
        for sz in (1, -1): p.post(.28, .95, (sx * .86, .5, sz * .86), 'black', b=.05); p.box(.34, .14, .34, (sx * .86, 1.02, sz * .86), 'gold', b=.05); p.box(.33, .1, .33, (sx * .86, .2, sz * .86), 'gold', b=.03)
    p.box(1.12, 2.55, 1.12, (0, 2.2, 0), 'black', b=.08, top=(.9, .9)); p.box(1.3, .14, 1.3, (0, .98, 0), 'gold', b=.04)
    for sx in (1, -1):
        for sz in (1, -1): p.post(.12, 2.55, (sx * .53, 2.2, sz * .53), 'gold')
    for ry in (0, 180): p.push(rot=(0, ry, 0)); p.slab([(x * 1.15, y * 1.15) for x, y in BOLT], .07, (0, 2.15, .57), 'glow_volt'); p.pop()
    for sg in (1, -1):   # thunder drums
        p.cyl(.46, .46, .42, (sg * .74, 2.15, 0), 'lacquer', 16, rot=(0, 0, 90), b=.04); p.cyl(.4, .4, .06, (sg * .95, 2.15, 0), 'skin', 16, rot=(0, 0, 90)); p.cyl(.49, .49, .06, (sg * .9, 2.15, 0), 'rope', 16, rot=(0, 0, 90)); p.slab([(x * .5, y * .5) for x, y in BOLT], .03, (sg * .985, 2.15, 0), 'gold', rot=(0, 90, 0))
    for sz in (1, -1): banner(p, .0, 2.72, sz * .62, .01, .01, 'red') if False else None
    p.rope(-.68, .68, 3.33, .66, .16, .06)
    p.hip(1.15, 1.15, .8, 3.43, ov=.4, ridge=.1, mat='tile_k', cap='gold', trim='gold', eave='black', up=.42, curve=1.7, hipr=.075)
    for sx in (1, -1):
        for sz in (1, -1): p.ball(.09, (sx * .96, 3.75, sz * .96), 'gold', 8, 6); p.slab([(x * .5, y * .5) for x, y in BOLT], .07, (sx * .66, 4.42, sz * .66), 'glow_volt', rot=(0, 22, 0)); p.cyl(.05, .07, .3, (sx * .66, 4.0, sz * .66), 'gold', 6)
    p.cyl(.24, .16, .3, (0, 4.3, 0), 'gold', 8); 
    c = Part('spin', (0, 5.15, 0)); c.slab([(x * 1.25, y * 1.05) for x, y in BOLT], .16, (0, 5.15, 0), 'glow_volt'); 
    o = Part('orbit', (0, 5.0, 0)); o.tube([(cos(t) * .62, 5.0, sin(t) * .62) for t in np.linspace(0, 2 * pi, 17)], .035, 'gold', 5)
    for i in range(3): a = i * 2 * pi / 3; o.ball(.1, (cos(a) * .62, 5.0, sin(a) * .62), 'glow_volt', 8, 5)
    return [p, c, o], [('top', 'body', (0, 5.2, 0))]

@asset('b_range')
def hall():   # archery hall: thatch roof, open counter, target
    p = Part('body'); p.box(2.8, .18, 2.4, (0, .09, 0), 'stone', b=.04)
    p.box(2.2, 1.25, 1.2, (0, .8, -.35), 'plaster', b=.02); p.box(2.24, .42, 1.24, (0, .39, -.35), 'wood', b=.03)
    for x in (-1.1, -.37, .37, 1.1):
        for z in (-.95, .25, .85) if abs(x) > 1 else (-.95, .25): p.post(.13, 1.35, (x, .85, z), 'wood_d')
    p.box(1.95, .55, .05, (0, 1.0, .27), 'ink', b=.01); p.box(2.1, .1, .45, (0, .72, .5), 'wood_l', b=.03)
    for i in range(4): p.box(.44, .34, .03, (-.72 + i * .48, 1.36, .34), 'navy', b=.01); p.cyl(.1, .1, .02, (-.72 + i * .48, 1.36, .365), 'white', 10, rot=(90, 0, 0)); p.cyl(.045, .045, .03, (-.72 + i * .48, 1.36, .37), 'navy', 8, rot=(90, 0, 0))
    for i in range(5): p.tube([(-.6 + i * .16, .78, .45), (-.6 + i * .16, 1.2, .3)], .015, 'wood_l', 4)
    p.gable(2.3, 1.9, .95, 1.45, ov=.28, mat='thatch', cap='thatch_d', trim='wood_d', at=(0, -.08), side_ov=.28, thick=.2, sag=.03)
    for x in (-.9, -.3, .3, .9): p.tube([(x, 2.62, .22), (x, 2.68, -.08), (x, 2.62, -.38)], .05, 'wood_d', 6)
    p.push((1.12, .6, 1.02), (-12, 12, 0))   # target
    for r, m, z in ((.42, 'white', 0), (.32, 'red', .02), (.21, 'white', .04), (.1, 'red', .06)): p.cyl(r, r, .06, (0, .22, z), m, 18, rot=(90, 0, 0))
    for sx in (1, -1): p.tube([(sx * .1, .5, -.05), (sx * .3, -.45, -.05)], .035, 'wood_d', 5)
    p.pop(); p.cyl(.18, .22, .45, (-1.15, .4, 1.0), 'wood', 10)
    for i in range(5): p.tube([(-1.2 + .03 * i, .4, 1.0), (-1.26 + .06 * i, .95, .98 + .02 * i)], .014, 'white' if i % 2 else 'red', 3)
    return [p], []

@asset('b_onipit')
def oni():
    p = Part('body'); K = dict(mat='tile_r', cap='tile_rd', trim='tile_rd')
    p.box(2.9, .28, 2.5, (0, .14, 0), 'stone_d', b=.05); p.box(2.1, 1.3, 1.7, (0, .92, -.15), 'black', b=.03)
    for x in (-1.05, -.45, .45, 1.05): p.post(.16, 1.4, (x, .95, .72), 'lacquer')
    for y in (.42, 1.42): p.box(2.2, .12, .14, (0, y, .74), 'lacquer', b=.03)
    p.box(.8, 1.0, .08, (0, .8, .74), 'lacquer', b=.02)
    for y in (.5, .95): p.box(.82, .08, .12, (0, y, .76), 'iron_d', b=.01)
    steps(p, 0, 1.1, .9, 2, .12)
    p.hip(2.15, 1.75, .95, 1.56, ov=.42, ridge=1.1, up=.36, at=(0, -.12), **K)
    for sx in (1, -1): p.tube([(sx * .6, 2.55, -.12), (sx * .85, 2.75, -.12), (sx * .92, 3.05, -.12)], .12, 'bone', 7, .015)
    for sx in (1, -1): p.tube([(sx * 1.45, 1.75, 1.12), (sx * 1.62, 1.95, 1.25), (sx * 1.62, 2.2, 1.3)], .09, 'bone', 6, .012)
    # oni skull over the door
    p.push((0, 1.98, 1.02), (-30, 0, 0)); p.ball(.4, (0, 0, 0), 'bone', 12, 8, sc=(1, .92, .7)); p.box(.42, .24, .3, (0, -.33, .06), 'bone', b=.06)
    for sx in (1, -1):
        e = [(-.17, .1), (.15, -.06), (.06, -.13), (-.1, -.1)]; e = e if sx < 0 else [(-x, y) for x, y in e][::-1]
        p.slab(e, .1, (sx * .17, .03, .26), 'ink'); p.ball(.05, (sx * .15, -.03, .3), 'glow_fire', 7, 4); p.box(.3, .1, .14, (sx * .18, .17, .25), 'red', b=.03, rot=(0, 0, sx * 28))   # scowling brows
        p.tube([(sx * .3, .2, 0), (sx * .6, .34, .02), (sx * .7, .74, .06)], .12, 'bone', 7, .015); p.cyl(.06, .005, .3, (sx * .17, -.24, .26), 'white', 6)
    p.slab([(-.05, -.02), (.05, -.02), (0, .1)], .1, (0, -.12, .29), 'ink'); p.box(.34, .07, .06, (0, -.31, .22), 'ink', b=.01)
    p.pop()
    for sx in (1, -1):   # braziers and spikes
        p.cyl(.08, .13, .4, (sx * 1.0, .46, 1.05), 'iron_d', 8); p.cyl(.16, .26, .2, (sx * 1.0, .74, 1.05), 'iron_d', 8, b=.02); p.cyl(.18, .01, .42, (sx * 1.0, 1.02, 1.05), 'glow_fire', 7); p.cyl(.1, .01, .3, (sx * 1.04, 1.0, 1.12), 'glow_warm', 6)
        for z in (-1.05, -.35, .35, 1.1): p.post(.16, .55, (sx * 1.38, .5, z), 'lacquer'); p.cyl(.11, .005, .24, (sx * 1.38, .89, z), 'iron', 6)
        p.box(.08, .08, 2.2, (sx * 1.38, .55, 0), 'iron_d', b=.02)
    return [p], []

@asset('b_shrine')
def shrine():
    p = Part('body'); p.box(2.8, .24, 2.4, (0, .12, 0), 'stone', b=.05); p.box(2.0, .2, 1.6, (0, .34, -.3), 'wood', b=.03)
    p.box(1.55, 1.05, 1.15, (0, .95, -.35), 'plaster', b=.02); p.box(.66, .85, .05, (0, .85, .24), 'ink', b=.01); p.box(.56, .5, .04, (0, .98, .27), 'glow_warm', b=.01)
    for x in (-.8, -.4, .4, .8):
        for z in (.25, -.93): p.post(.13, 1.15, (x, 1.0, z), 'lacquer')
    p.box(1.78, .13, 1.14, (0, 1.48, -.35), 'lacquer', b=.03); rail(p, 1.95, 1.55, .42, .22, 'lacquer') if False else None
    for sx in (1, -1): p.box(.06, .07, 1.5, (sx * .97, .68, -.3), 'lacquer', b=.01); [p.post(.07, .3, (sx * .97, .56, z), 'lacquer') for z in (.42, 0, -.5, -1.0)]
    p.gable(1.6, 1.25, .95, 1.55, ov=.42, mat='tile', at=(0, -.35), side_ov=.35, sag=.13, trim='gold', wall='lacquer')
    for sx in (1, -1): [p.tube([(sx * .98, 2.52, -.35), (sx * .98 , 2.9, -.35 + s * .32)], .045, 'wood_d', 5) for s in (1, -1)]
    for x in (-.5, 0, .5): p.cyl(.09, .09, .36, (x, 2.72, -.35), 'gold', 8, rot=(90, 0, 0), b=.02)
    p.rope(-.62, .62, 1.42, .36, .14, .06); steps(p, 0, .62, .8, 2, .16)
    # torii in front
    for sx in (1, -1): p.cyl(.12, .1, 1.45, (sx * .82, .8, 1.05), 'lacquer', 10); p.cyl(.16, .15, .3, (sx * .82, .22, 1.05), 'ink', 10); p.box(.36, .5, .36, (sx * 1.2, .3, 1.0), 'stone', b=.05, top=(.6, .6)); p.box(.3, .24, .3, (sx * 1.2, .66, 1.0), 'glow_warm', b=.03); p.cyl(.3, .03, .2, (sx * 1.2, .87, 1.0), 'stone_d', 4, smooth=False)
    p.box(1.9, .12, .14, (0, 1.28, 1.05), 'lacquer', b=.03); p.box(2.3, .13, .22, (0, 1.6, 1.05), 'lacquer', b=.04); p.tube([(x, 1.7 + .1 * abs(x / 1.25) ** 2, 1.05) for x in np.linspace(-1.25, 1.25, 7)], .1, 'ink', 6); p.box(.2, .26, .1, (0, 1.44, 1.07), 'gold', b=.02)
    return [p], []

@asset('b_mine')
def mine():
    p = Part('body')
    for i, (x, y, z, r, sc) in enumerate(((0, .75, -.75, 1.15, (1.1, 1.15, .75)), (-1.05, .5, -.3, .8, (1, 1.1, 1)), (1.1, .5, -.35, .82, (1, 1.15, 1)), (.35, 1.75, -.7, .55, (1.2, .8, 1)), (-1.35, .22, .45, .42, (1, .9, 1)), (1.4, .2, .4, .4, (1, .9, 1)), (-.5, 1.6, -.6, .5, (1, .9, 1)))): p.rock(r, (x, y, z), 'rock' if i % 2 else 'rock_d', i + 3, sc)
    p.box(1.05, 1.3, .7, (0, .65, .1), 'ink', b=.02)
    for sx in (1, -1): p.post(.24, 1.45, (sx * .62, .72, .5), 'wood'); p.box(.28, .14, .28, (sx * .62, .2, .5), 'iron_d', b=.02); p.box(.28, .14, .28, (sx * .62, 1.2, .5), 'iron_d', b=.02)
    p.box(1.75, .26, .3, (0, 1.52, .5), 'wood', b=.04)
    for (x, y, z, r, s) in ((.95, 1.2, .3, .17, 1), (-1.0, 1.15, .32, .19, 2), (.3, 2.2, -.3, .17, 3), (-.55, 2.05, -.2, .2, 4), (1.45, .55, .5, .15, 5), (-1.6, .6, .35, .15, 6), (0.75, 1.85, -.1, .15, 7)): p.rock(r, (x, y, z), 'glow_ingot', s, (1, 1.3, 1), n=0); p.rock(r * 1.12, (x + .05, y - .06, z - .05), 'gold', s + 9, n=0)
    for sx in (1, -1): p.box(.07, .06, 1.35, (sx * .26, .07, 1.0), 'iron', b=.01)
    for z in (.55, .9, 1.25, 1.55): p.box(.85, .06, .13, (0, .03, z), 'wood_d', b=.01)
    c = Part('cart', (0, 0, 1.0)); c.box(.78, .42, .62, (0, .48, 1.0), 'wood', b=.03, top=(1.18, 1.15)); c.box(.86, .07, .7, (0, .32, 1.0), 'iron_d', b=.01); c.box(1.0, .08, .8, (0, .7, 1.0), 'iron_d', b=.02)
    for sx in (1, -1):
        for z in (.82, 1.18): c.cyl(.14, .14, .08, (sx * .36, .15, z), 'iron', 10, rot=(0, 0, 90))
    for i in range(9): c.rock(.15, ((i % 3 - 1) * .25, .74 + .1 * (i == 4), .82 + (i // 3) * .18), 'gold' if i % 3 else 'glow_ingot', i, n=0)
    return [p, c], []

@asset('b_forge')
def forge():
    p = Part('body'); p.box(2.8, .18, 2.4, (0, .09, 0), 'stone', b=.04); p.box(1.7, 1.15, 1.5, (-.3, .75, -.25), 'wood', b=.03); p.box(1.74, .4, 1.54, (-.3, .38, -.25), 'stone', b=.04)
    for sx in (-1.12, .5):
        for z in (.48, -.98): p.post(.15, 1.25, (sx, .8, z), 'wood_d')
    p.gable(1.75, 1.55, .8, 1.35, ov=.3, at=(-.3, -.25), mat='tile', wall='wood', side_ov=.22, sag=.03)
    p.box(.95, 1.3, .95, (.85, .82, .35), 'stone', b=.06, top=(.85, .85)); p.box(.6, 1.7, .6, (.85, 2.1, .25), 'stone', b=.05, top=(.82, .82)); p.box(.7, .16, .7, (.85, 2.98, .25), 'stone_d', b=.04); p.box(.36, .04, .36, (.85, 3.07, .25), 'ink', b=.005)
    p.box(.62, .6, .08, (.85, .58, .84), 'ink', b=.02); p.box(.5, .42, .08, (.85, .5, .86), 'glow_fire', b=.02); p.cyl(.18, .01, .34, (.85, .52, .92), 'glow_warm', 6); p.slab([(-.4, 0), (.4, 0), (.3, .22), (0, .32), (-.3, .22)], .1, (.85, .86, .86), 'stone_d')
    p.cyl(.24, .22, .36, (-.2, .36, .98), 'wood', 10); p.box(.32, .1, .2, (-.2, .6, .98), 'iron_d', b=.02); p.box(.54, .14, .24, (-.2, .72, .98), 'iron', b=.03); p.cyl(.1, .01, .24, (-.56, .73, .98), 'iron', 6, rot=(0, 0, 90))
    for i in range(6): p.box(.34, .12, .16, (-1.12 + (i % 2) * .02, .24 + .13 * (i // 2), .72 + .2 * (i % 2)), 'ice' if i % 2 else 'blue', b=.03, top=(.8, .75))
    p.window(-.55, .98, .5, .45, .4, bars=2, glow=True); p.lamp(-1.12, 1.1, .62, .1); return [p], [('smoke', 'body', (.85, 3.2, .25))]

@asset('b_armory')
def armory():
    p = Part('body'); p.box(2.8, .18, 2.4, (0, .09, 0), 'stone', b=.04); p.box(2.1, 1.25, 1.4, (0, .8, -.3), 'plaster', b=.02); p.box(2.14, .45, 1.44, (0, .4, -.3), 'wood', b=.03)
    for x in (-1.05, -.45, .45, 1.05): p.post(.15, 1.3, (x, .82, .42), 'wood_d')
    p.box(.8, 1.0, .06, (0, .68, .42), 'ink', b=.01); p.box(2.2, .14, .16, (0, 1.42, .42), 'wood_d', b=.03)
    for sx in (1, -1): p.box(.34, .5, .04, (sx * .25, 1.1, .5), 'navy', b=.01); p.mon(.1, (sx * .25, 1.12, .53), 'white')
    p.gable(2.2, 1.6, .95, 1.42, ov=.34, at=(0, -.25), mat='tile_k', cap='tile_kd', side_ov=.26, sag=.03)
    p.push((1.36, 1.75, -.25), (0, 90, 0)); [p.box(.8, .07, .03, (0, 0, .02 * s), 'iron', b=.01, rot=(0, 0, s * 38)) for s in (1, -1)]; p.pop()
    for sx in (1, -1):   # racks
        p.box(.75, .08, .1, (sx * .98, .6, .95), 'wood', b=.02); p.box(.75, .08, .1, (sx * .98, .28, .95), 'wood', b=.02); [p.post(.09, .75, (sx * .98 + q * .36, .48, .95), 'wood_d') for q in (1, -1)]
        for i in range(4): x = sx * .98 - .25 + i * .17; p.tube([(x, .2, 1.0), (x, 1.12, .9)], .022, 'wood_l', 5); p.cyl(.05, .003, .2, (x, 1.2, .89), 'iron', 4)
    p.cyl(.36, .36, .08, (1.25, .52, .52), 'blue', 16, rot=(75, 25, 0), b=.02); p.cyl(.38, .38, .05, (1.25, .52, .5), 'iron', 16, rot=(75, 25, 0)); p.ball(.09, (1.27, .54, .58), 'gold', 8, 5); return [p], []

@asset('b_banner')
def bannerb():
    p = Part('body'); p.box(2.3, .3, 1.9, (0, .15, 0), 'stone', b=.06, top=(.92, .92)); p.box(1.5, .26, 1.2, (0, .42, -.05), 'stone_d', b=.05, top=(.92, .92)); P = [p]
    for i, (x, z, h, c) in enumerate(((-.78, .1, 3.0, 'red'), (0, -.45, 3.5, 'white'), (.78, .1, 3.0, 'blue'))):
        p.tube([(x - .28, .3, z), (x - .28, h + .3, z)], .055, 'wood_d', 7); p.cyl(.09, .01, .26, (x - .28, h + .42, z), 'gold', 7); p.box(.3, .22, .3, (x - .28, .42, z), 'stone_d', b=.05)
        f = Part(f'flag_{i}', (x - .28, h + .1, z)); banner(f, x + .02, h + .1, z, .54, 1.75, c, 'red' if c == 'white' else 'white'); P.append(f)
    p.box(.72, .2, .4, (0, .66, .55), 'wood', b=.04); [p.box(.1, .45, .36, (sx * .3, .82, .55), 'wood', b=.02) for sx in (1, -1)]
    p.cyl(.34, .34, .5, (0, 1.05, .55), 'lacquer', 16, rot=(90, 0, 0), b=.05); p.cyl(.3, .3, .04, (0, 1.05, .81), 'skin', 16, rot=(90, 0, 0)); p.mon(.13, (0, 1.05, .84), 'red'); return P, []

# ---- palisade pieces (0.42 wide): three tiers x three damage states
def fence(t, dmg):
    p = Part('body'); W = .42
    if t == 1:
        for i, x in enumerate((-.105, .105)):
            h = (1.42, 1.5)[i] * ((1, 1), (.98, .7), (.62, .34))[dmg][i]; tilt = ((0, 0), (4, -7), (9, -14))[dmg][i]
            p.push((x, 0, 0), (0, 0, tilt)); p.cyl(.115, .11, h - (.22 if not dmg or not i and dmg == 1 else 0), (0, (h - (.22 if not dmg or not i and dmg == 1 else 0)) / 2, 0), 'wood_l' if i else 'wood', 6, smooth=False, cap='wood_l')
            if not dmg or (dmg == 1 and not i): p.cyl(.11, .005, .22, (0, h - .11, 0), 'wood_l', 6, smooth=False)
            else: p.cyl(.07, .004, .16, (.03, h + .06, .02), 'wood_l', 4, smooth=False)
            p.pop()
        if dmg < 2: p.box(W + .01, .09, .3, (0, .95, 0), 'rope', b=.02)
        p.box(W + .01, .1, .1, (0, .42, .12), 'wood_d', b=.02)
    if t == 2:
        H = (1.62, 1.5, .92)[dmg]; p.push(rot=(0, 0, (0, 2, 7)[dmg])); p.box(W - .01, H, .24, (0, H / 2, 0), 'wood', b=.03, turn=True)
        for y in (.35, 1.2) if dmg < 2 else (.35,): p.box(W + .01, .15, .3, (0, y, 0), 'iron', b=.02); p.ball(.05, (0, y, .16), 'gold' if not dmg else 'iron_d', 6, 4)
        if dmg == 0: p.box(W + .01, .1, .32, (0, H + .02, 0), 'iron_d', b=.02); p.cyl(.09, .004, .32, (0, H + .22, 0), 'iron', 6, smooth=False)
        elif dmg == 1: p.cyl(.09, .004, .3, (.04, H + .12, 0), 'iron', 6, rot=(0, 0, -25), smooth=False); p.box(.1, .5, .26, (.1, 1.0, .02), 'ink', b=.01, rot=(0, 0, 14))
        else: p.cyl(.12, .004, .26, (-.07, H + .08, 0), 'wood_l', 4, smooth=False); p.cyl(.08, .004, .18, (.11, H + .04, .02), 'wood_l', 4, smooth=False)
        p.pop()
    if t == 3:
        p.box(W + .01, .75, .5, (0, .375, 0), 'stone', b=.02, top=(1, .84))
        if dmg == 0: p.box(W + .005, .72, .34, (0, 1.08, 0), 'plaster', b=.008); p.box(W + .008, .09, .38, (0, .8, 0), 'wood_d', b=.01)
        elif dmg == 1: p.box(W + .005, .72, .34, (0, 1.08, 0), 'plaster', b=.008); p.box(W + .008, .09, .38, (0, .8, 0), 'wood_d', b=.01); p.slab([(-.05, .3), (-.12, .05), (-.02, .02), (-.09, -.28), (.06, .08), (-.03, .1), (.04, .3)], .37, (.03, 1.1, 0), 'ink')
        else: p.box(W + .005, .34, .34, (0, .9, 0), 'plaster', b=.008, top=(.8, .9)); p.rock(.16, (.05, 1.08, .05), 'rock', 3, n=0); p.rock(.14, (-.1, .1, .36), 'rock', 5, n=0)
        if dmg < 2:
            V = [(-.215, 1.42, .36), (.215, 1.42, .36), (.215, 1.72, 0), (-.215, 1.72, 0), (.215, 1.42, -.36), (-.215, 1.42, -.36)]; q = math.hypot(.36, .3)
            k = Part('t'); p.push(rot=(0, 0, 0 if not dmg else 5)); p.add(V, [[0, 1, 2, 3], [4, 5, 3, 2]], [[(-.215, 0), (.215, 0), (.215, q), (-.215, q)]] * 2, 'tile'); p.poly(V, [[1, 0, 5, 4]], 'wood_d'); p.box(W + .01, .1, .14, (0, 1.75, 0), 'tile_d', b=.02); p.pop()
    return [p], []
for t, n in ((1, 'f_wood'), (2, 'f_iron'), (3, 'f_stone')):
    for d in range(3): A[f'{n}_{d}'] = ((lambda t=t, d=d: fence(t, d)), 128)

@asset('pad', 256)
def pad():
    p = Part('body')
    for sx in (1, -1): p.box(3.0, .2, .3, (0, .1, sx * 1.35), 'pad', b=.05); p.box(.3, .2, 2.4, (sx * 1.35, .1, 0), 'pad', b=.05)
    p.box(2.46, .12, 2.46, (0, .06, 0), 'pad_in', b=.02)
    for sx in (1, -1):
        for sz in (1, -1): p.box(.42, .34, .42, (sx * 1.33, .17, sz * 1.33), 'stone', b=.07, top=(.85, .85)); p.box(.28, .08, .28, (sx * 1.33, .37, sz * 1.33), 'gold', b=.03); p.ball(.09, (sx * 1.33, .45, sz * 1.33), 'gold', 8, 5)
    return [p], []

@asset('p_lantern', 256)
def lantern():
    p = Part('body'); p.cyl(.42, .36, .2, (0, .1, 0), 'stone_d', 6, smooth=False, b=.03); p.cyl(.2, .15, .75, (0, .55, 0), 'rock', 6, smooth=False); p.cyl(.24, .36, .14, (0, .98, 0), 'rock', 6, smooth=False); p.box(.42, .36, .42, (0, 1.22, 0), 'rock_d', b=.04)
    for r in (0, 90): p.box(.24, .22, .44, (0, 1.22, 0), 'glow_warm', b=.01, rot=(0, r, 0))
    p.cyl(.56, .12, .3, (0, 1.53, 0), 'rock_d', 6, smooth=False, cap='rock_d'); p.ball(.11, (0, 1.76, 0), 'rock', 8, 6, sc=(1, 1.25, 1))
    for (x, y, z, r) in ((.2, 1.56, .22, .13), (-.24, .2, .24, .12), (-.15, 1.66, -.1, .1)): p.ball(r, (x, y, z), 'moss', 7, 4, sc=(1, .5, 1))
    return [p], []
@asset('p_torii', 256)
def torii():
    p = Part('body')
    for sx in (1, -1): p.cyl(.2, .16, 2.75, (sx * 1.25, 1.5, 0), 'lacquer', 12); p.box(.55, .5, .55, (sx * 1.25, .25, 0), 'stone', b=.07, top=(.75, .75)); p.cyl(.22, .21, .3, (sx * 1.25, .62, 0), 'ink', 12)
    p.box(3.3, .22, .2, (0, 2.35, 0), 'lacquer', b=.04); p.box(3.6, .22, .32, (0, 2.95, 0), 'lacquer', b=.05); p.box(.3, .42, .16, (0, 2.65, .06), 'gold', b=.03)
    n = 8; X = np.linspace(-2.05, 2.05, n + 1); V = []; 
    for x in X: y = 3.05 + .2 * abs(x / 2.05) ** 2.4; V += [(x, y, .26), (x, y + .2, .3), (x, y + .2, -.3), (x, y, -.26)]
    F = [[4 * i + a, 4 * i + 4 + a, 4 * i + 4 + b, 4 * i + b] for i in range(n) for a, b in ((0, 1), (1, 2), (2, 3), (3, 0))] + [[3, 0, 1, 2][::-1], [4 * n + k for k in (0, 3, 2, 1)][::-1]]
    p.poly(V, F, 'ink'); p.rope(-1.1, 1.1, 2.24, .1, .22, .08); return [p], []
@asset('p_cart', 256)
def cart():
    p = Part('body'); p.box(1.7, .1, .95, (0, .55, 0), 'wood', b=.02)
    for sz in (1, -1): p.box(1.75, .34, .08, (0, .76, sz * .48), 'wood_l', b=.02); p.box(.95, .09, .09, (1.25, .5, sz * .36), 'wood', b=.02, rot=(0, 0, -10)); p.cyl(.44, .44, .1, (-.25, .44, sz * .6), 'wood_d', 14, rot=(90, 0, 0)); p.cyl(.35, .35, .12, (-.25, .44, sz * .6), 'wood_l', 14, rot=(90, 0, 0)); p.cyl(.1, .1, .18, (-.25, .44, sz * .6), 'iron', 8, rot=(90, 0, 0))
    p.box(.08, .34, .95, (-.86, .76, 0), 'wood_l', b=.02); p.box(.75, .4, .8, (-.4, .85, 0), 'hay', b=.06); p.box(.7, .36, .75, (.35, .82, 0), 'hay', b=.06, rot=(0, 6, 0)); p.box(.68, .36, .7, (-.12, 1.2, 0), 'hay', b=.06, rot=(0, -9, 0))
    for x in (-.55, -.25): p.box(.05, .43, .83, (x, .85, 0), 'rope', b=.01)
    return [p], []
@asset('p_sign', 256)
def sign():
    p = Part('body'); p.post(.2, 1.9, (0, .95, 0), 'wood_d'); a = [(-.55, -.17), (.45, -.17), (.72, 0), (.45, .17), (-.55, .17)]
    p.slab(a, .1, (.12, 1.55, .12), 'wood_l', rot=(0, 0, 6)); p.slab([(-x, y) for x, y in a][::-1], .1, (-.1, 1.08, .12), 'wood', rot=(0, 0, 4)); p.slab([(x * .45, y * .4) for x, y in a], .03, (.12, 1.55, .18), 'blue', rot=(0, 0, 6)); p.slab([(-x * .45, y * .4) for x, y in a][::-1], .03, (-.1, 1.08, .18), 'red', rot=(0, 0, 4)); p.box(.26, .1, .26, (0, 1.9, 0), 'wood', b=.03); p.rock(.24, (.12, .08, .1), 'rock', 2, n=0); return [p], []
@asset('p_fountain', 256)
def fountain():
    p = Part('body'); p.cyl(.6, .72, .62, (0, .31, 0), 'rock', 9, smooth=False, b=.06); p.cyl(.54, .54, .03, (0, .635, 0), 'water', 12); p.tube([(-.85, 0, -.2), (-.85, 1.55, -.2)], .1, 'bamboo', 8); p.tube([(-.85, 1.25, -.2), (-.05, 1.02, 0)], .075, 'bamboo', 8); p.tube([(-.02, 1.0, 0), (.04, .64, .02)], .035, 'ice', 5)
    for y in (.4, .85, 1.5): p.cyl(.115, .115, .04, (-.85, y, -.2), 'moss', 8)
    for (x, z, s) in ((.6, .5, 1), (-.4, .65, 2), (.7, -.3, 3)): p.rock(.22, (x, .1, z), 'rock_d', s, n=0)
    p.ball(.2, (.35, .6, .42), 'moss', 8, 5, sc=(1.2, .4, 1)); return [p], []

os.makedirs(OUT, exist_ok=True); want = sys.argv[2:] or list(A)
for k in want:
    f, res = A[k]; reset(); parts, em = f(); export(k, parts, em, OUT + '/', res)
