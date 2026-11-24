"""earnd scenes 12-16 (made 24-25 Nov 2026, Gio: "make another 5 of your choice, you genuinely choose everything"):
autumn cider farm (1 h), Christmas Eve (1 h), rooftop dumplings (2 h), pancakes at sunrise (3 h), the tea house in spring (4 h).
New periodic effects: Fall (leaves or petals), Bulbs (fairy lights found on the painting), Windows (city windows going dark and lit).
Imported by hourly.py, which adds the scenes to simple.SCENES, the one-hour settings to hourly.EXTRA and the long ones to scenes2.SESSIONS.
Everything loops exactly every P = 24 s."""
import math, random
import numpy as np
import simple as S
from scenes2 import P, TAU, Twinkle, Shimmer, FIRE, LAMP

LEAVES = [(214, 112, 44), (186, 62, 40), (230, 168, 70), (160, 84, 44), (204, 90, 36)]
PETALS = [(250, 200, 220), (240, 172, 202), (255, 228, 238), (236, 186, 214)]


class Fall:
    """Leaves or petals drifting down. Each one falls along its own short slanted path with a gentle sway and a slow tumble (it turns
    between a flat and an upright 2-pixel shape), fading in at the top and out at the bottom, then starts again: k paths per 24 s."""
    def __init__(s, rect, n=20, seed=11, cols=LEAVES, drift=14, fall=(55, 115), big=.35):
        r = random.Random(seed); x0, y0, x1, y1 = rect; s.f = []
        for _ in range(n):
            L = r.uniform(*fall); s.f.append((r.uniform(x0, x1 - drift), r.uniform(y0, max(y0 + 1, y1 - L)), L, r.choice([1, 1, 2]), r.random(), r.uniform(2, 5),
                                              r.choice([1, 2]), r.uniform(0, TAU), r.choice(cols), r.choice([3, 4, 5, 6]), drift * r.uniform(.5, 1.3), r.random() < big))

    def draw(s, d, t):
        for x, y, L, k, ph, amp, m, p, col, fk, dr, big in s.f:
            u = (k * t / P + ph) % 1.0; a = math.sin(math.pi * u)
            if a < .12: continue
            X = int(round(x + dr * u + amp * math.sin(TAU * m * t / P + p))); Y = int(round(y + L * u)); c = col + (int(240 * a),)
            flat = math.sin(TAU * fk * t / P + p) > 0
            pts = [(X, Y), (X + 1, Y)] if flat else [(X, Y), (X, Y + 1)]
            if big: pts.append((X + 1, Y + 1) if flat else (X + 1, Y))
            d.point(pts, fill=c)


class Bulbs:
    """Fairy lights on a tree or a string: the bulbs are found on the painting (small bright warm points inside rect, at least 6 px
    apart) and each one swells and softens on its own slow cycle."""
    def __init__(s, rect, key, n=16, seed=12, col=(255, 226, 150), lum=205):
        im = np.asarray(S.load(key).convert('RGB')).astype(int); x0, y0, x1, y1 = rect; L = im.mean(2); r = random.Random(seed); s.col = col; s.b = []
        cand = []
        for y in range(max(2, y0), min(im.shape[0] - 2, y1)):
            for x in range(max(2, x0), min(im.shape[1] - 2, x1)):
                R, G, B = im[y, x]
                if L[y, x] >= lum and R > 200 and G > 150 and L[y, x] >= L[y - 2:y + 3, x - 2:x + 3].max(): cand.append((L[y, x], x, y))
        cand.sort(reverse=True)
        for _, x, y in cand:
            if all(abs(x - a) > 5 or abs(y - b) > 5 for a, b, *_ in s.b): s.b.append((x, y, r.choice([1, 2, 3]), r.uniform(0, TAU)))
            if len(s.b) >= n: break

    def draw(s, d, t):
        for x, y, k, ph in s.b:
            b = (.5 + .5 * math.sin(TAU * k * t / P + ph)) ** 2
            if b < .06: continue
            d.point((x, y), fill=s.col + (int(210 * b),))
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)): d.point((x + dx, y + dy), fill=s.col + (int(120 * b),))
            for dx, dy in ((2, 0), (-2, 0), (0, 2), (0, -2), (1, 1), (-1, -1), (1, -1), (-1, 1)): d.point((x + dx, y + dy), fill=s.col + (int(45 * b),))


class Windows:
    """A city at night: a few lit windows (found on the painting) go dark for a while and come back, each on its own slow cycle."""
    def __init__(s, rect, key, n=14, seed=13, lum=120, dark=(18, 22, 38)):
        im = np.asarray(S.load(key).convert('RGB')).astype(int); x0, y0, x1, y1 = rect; L = im.mean(2); r = random.Random(seed); s.dark = dark; s.w = []
        cand = [(x, y) for y in range(y0, y1) for x in range(x0, x1) if L[y, x] >= lum]
        r.shuffle(cand)
        for x, y in cand:
            if all(abs(x - a) > 8 or abs(y - b) > 8 for a, b, *_ in s.w): s.w.append((x, y, r.choice([1, 1, 2]), r.uniform(0, TAU), r.uniform(.55, .8)))
            if len(s.w) >= n: break

    def draw(s, d, t):
        for x, y, k, ph, th in s.w:
            v = math.sin(TAU * k * t / P + ph)
            if v > th: d.rectangle([x - 1, y - 1, x + 1, y + 1], fill=s.dark + (225,))


WARM = (255, 214, 160)

SCENES = {
    'cider': dict(title='12-cinnamon-donuts-at-the-cider-farm',
                  fx=lambda: [Fall((0, 10, 352, 300), 26, 11), Fall((402, 60, 498, 190), 5, 12, drift=8, fall=(40, 70)), Twinkle((60, 0, 352, 80), 16, 14, key='cider'),
                              S.Puffs(566, 182, 72, 7, 9), S.Puffs(430, 206, 38, 4, 5, a=40)],
                  glows=lambda: [S.Glow(526, 74, 52, 50, peak=60, speed=6), S.Glow(470, 252, 150, 40, peak=24, speed=4, seed=3), S.Glow(219, 61, 36, 32, col=(255, 226, 170), peak=16, speed=2, seed=4)]),
    'xmas': dict(title='13-christmas-eve-by-the-tree',
                 fx=lambda: [S.Snow((2, 2, 134, 198), 22), S.Snow((160, 2, 320, 194), 28), S.Snow((104, 212, 320, 274), 12), Bulbs((478, 0, 640, 200), 'xmas', 18, 12),
                             S.Puffs(556, 200, 70, 7, 9), S.Puffs(540, 198, 44, 4, 5, a=40)],
                 glows=lambda: [S.Glow(460, 92, 70, 58, peak=48, speed=5), S.Glow(450, 262, 150, 40, peak=22, speed=4, seed=3), S.Glow(590, 110, 50, 80, col=(255, 200, 120), peak=18, speed=3, seed=6)]),
    'rooftop': dict(title='14-dumplings-on-the-rooftop-2-hours',
                    fx=lambda: [Windows((0, 80, 440, 300), 'rooftop', 16, 13), Shimmer(228, 166, 204, 10, 16, 15, col=(255, 214, 150)), Twinkle((0, 0, 440, 70), 10, 16, key='rooftop'),
                                S.Puffs(446, 204, 80, 8, 10), S.Puffs(482, 206, 60, 6, 8, a=46), S.Puffs(560, 248, 40, 4, 5, a=40)],
                    glows=lambda: [S.Glow(525, 58, 60, 55, peak=55, speed=5), S.Glow(440, 262, 160, 45, peak=24, speed=4, seed=3),
                                   S.Glow(273, 21, 10, 10, peak=40, speed=7, seed=5), S.Glow(341, 35, 10, 10, peak=40, speed=6, seed=6), S.Glow(405, 34, 10, 10, peak=40, speed=8, seed=7)]),
    'pancakes': dict(title='15-pancakes-at-sunrise-3-hours',
                     fx=lambda: [Shimmer(188, 124, 204, 14, 26, 17, col=(255, 222, 180)), S.Puffs(552, 198, 70, 7, 9), S.Puffs(416, 186, 52, 5, 6, a=40)],
                     glows=lambda: [S.Glow(566, 142, 40, 40, peak=52, speed=7), S.Glow(187, 74, 40, 30, col=(255, 210, 150), peak=20, speed=2, seed=4), S.Glow(440, 282, 160, 40, peak=20, speed=4, seed=3)]),
    'teahouse': dict(title='16-the-tea-house-in-spring-4-hours',
                     fx=lambda: [Fall((0, 0, 345, 225), 24, 18, cols=PETALS, drift=26, fall=(60, 120), big=.2), Shimmer(250, 168, 206, 6, 10, 19, col=(255, 210, 150)),
                                 Shimmer(188, 170, 206, 5, 8, 20, col=(255, 210, 150)), S.Puffs(512, 208, 70, 7, 9), S.Puffs(437, 218, 46, 5, 6, a=40)],
                     glows=lambda: [S.Glow(468, 50, 55, 50, peak=50, speed=5), S.Glow(470, 272, 150, 40, peak=22, speed=4, seed=3),
                                    S.Glow(42, 140, 10, 10, peak=30, speed=5, seed=5), S.Glow(130, 133, 7, 7, peak=30, speed=6, seed=6), S.Glow(250, 147, 7, 7, peak=30, speed=7, seed=7)]),
}

# one-hour videos (hourly.py)
EXTRA = {
    'cider': dict(reward='donuts', intro=["Evening, friend. The cider's hot.", 'Finish your work, and the donuts are yours.', 'Ready in 60 minutes.'],
                  end2='Go on. Donuts and cider, all yours.', amb=[], music=('folk', 0), vid=8),
    'xmas': dict(reward='gingerbread', intro=["Christmas Eve, friend. Snow's falling.", 'Finish your work. The cookies will wait.', 'Ready in 60 minutes.'],
                 end2='Go on. The gingerbread is yours.', amb=[], music=('musicbox', 300), vid=9),
}

# long videos (session.py)
SESSIONS = {
    'rooftop': dict(hours=2, work_label='HOUR {k} OF {n}', break_label='BREAK', last_label='ALL YOURS', amb=[], music=[('lofi', 200), ('night', 200)],
                    start=[['Evening, friend. Two hours up here.', 'Work an hour, rest ten. Dumplings after.', 'First break in 50 minutes.'],
                           ["Back to it, friend. City's still awake.", 'Dumplings in 50 minutes.']],
                    done=[['One hour down. Good work, friend.', 'Pour some tea. Back in ten.'],
                          ["Time's up, friend. You earnd it.", 'Two hours. The dumplings are yours.', "Like and subscribe. I'll save you a seat."]]),
    'pancakes': dict(hours=3, work_label='HOUR {k} OF {n}', break_label='BREAK', last_label='ALL YOURS', amb=[], music=[('felt', 400), ('harp', 300), ('guitar', 200)],
                     start=[["Morning, friend. Sun's just up.", 'Three hours of work, then pancakes.', 'First break in 50 minutes.'],
                            ["Back to it, friend. Mist's lifting.", 'Next break in 50 minutes.'],
                            ['Last hour, friend. Finish strong.', 'Pancakes in 50 minutes.']],
                     done=[['One hour down. Good start, friend.', 'Have some coffee. Back in ten.'],
                           ['Two down, friend. One to go.', 'Stretch your legs. Ten minutes.'],
                           ["Time's up, friend. You earnd it.", 'Three hours. The pancakes are yours.', "Like and subscribe. I'll save you a seat."]]),
    'teahouse': dict(hours=4, work_label='HOUR {k} OF {n}', break_label='BREAK', last_label='ALL YOURS', amb=[], music=[('kalimba', 200), ('folk', 100), ('trio', 200), ('musicbox', 400)],
                     start=[['Evening, friend. The blossoms are out.', 'Four hours. Tea at every break.', 'First break in 50 minutes.'],
                            ['Back to work, friend.', 'Next break in 50 minutes.'],
                            ['Petals on the pond. Keep going.', 'Next break in 50 minutes.'],
                            ['Last hour, friend. Finish strong.', 'Matcha and sweets in 50 minutes.']],
                     done=[['One hour down. Good start, friend.', 'Pour some tea. Back in ten.'],
                           ['Two hours, friend. Halfway there.', 'Watch the petals. Ten minutes.'],
                           ['Three down. One more to go.', 'Rest your eyes. Back in ten.'],
                           ["Time's up, friend. You earnd it.", 'Four hours. Matcha and sweets, all yours.', "Like and subscribe. I'll save you a seat."]]),
}

S.SCENES.update(SCENES)
