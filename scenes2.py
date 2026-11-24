"""earnd scenes 7-11 (made 24 Nov 2026 while Gio was away): new periodic effects and the five scenes.
Imported by hourly.py, which adds them to simple.SCENES and hourly.EXTRA. Long videos (3, 5, 7 hours) are built by session.py from SESSIONS.
All effects here loop exactly every P = 24 s: every motion and every blink makes a whole number of cycles in P."""
import math, random
import numpy as np
import simple as S

P = 24.0; TAU = 2 * math.pi


class Fireflies:
    """Small yellow-green lights drifting slowly and pulsing on and off (off about half the time)."""
    def __init__(s, rect, n=12, seed=7):
        r = random.Random(seed); x0, y0, x1, y1 = rect; s.f = []
        for _ in range(n):
            s.f.append((r.uniform(x0 + 4, x1 - 4), r.uniform(y0 + 4, y1 - 4), r.uniform(3, 10), r.uniform(2, 6), r.choice([1, 2]), r.choice([1, 2, 3]), r.uniform(0, TAU), r.uniform(0, TAU), r.choice([2, 3, 4, 5]), r.uniform(0, TAU)))

    def draw(s, d, t):
        for cx, cy, ax, ay, mx, my, p1, p2, bk, bp in s.f:
            b = max(0.0, math.sin(TAU * bk * t / P + bp)) ** 2
            if b < .06: continue
            X = int(round(cx + ax * math.sin(TAU * mx * t / P + p1))); Y = int(round(cy + ay * math.sin(TAU * my * t / P + p2)))
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)): d.point((X + dx, Y + dy), fill=(190, 236, 110, int(105 * b)))
            d.point((X, Y), fill=(240, 255, 160, int(255 * b)))


class Twinkle:
    """Stars that brighten and fade. Positions are picked on sky pixels of the painting (blue, darkish), never on trees."""
    def __init__(s, rect, n=24, seed=8, key=None, col=(236, 240, 255)):
        r = random.Random(seed); x0, y0, x1, y1 = rect; s.col = col; s.st = []
        im = np.asarray(S.load(key).convert('RGB')).astype(int) if key else None; tries = 0
        while len(s.st) < n and tries < 20000:
            tries += 1; x, y = r.randrange(x0, x1), r.randrange(y0, y1)
            if im is not None:
                R, G, B = im[y, x]; lum = (R + G + B) / 3
                if not (B > R + 18 and B > 45 and lum < 110): continue
            s.st.append((x, y, r.choice([1, 2, 3]), r.uniform(0, TAU), r.random() < .3))

    def draw(s, d, t):
        for x, y, k, ph, big in s.st:
            b = (.5 + .5 * math.sin(TAU * k * t / P + ph)) ** 3
            if b < .08: continue
            d.point((x, y), fill=s.col + (int(235 * b),))
            if big and b > .55:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)): d.point((x + dx, y + dy), fill=s.col + (int(130 * (b - .55) / .45),))


class Drift:
    """Snow streaming past the window of a moving train: flakes cross the glass sideways with a short motion streak."""
    def __init__(s, rect, n=50, seed=9, direction=-1):
        r = random.Random(seed); x0, y0, x1, y1 = rect; w, h = x1 - x0, y1 - y0; s.rect = rect; s.dir = direction; s.f = []
        for _ in range(n):
            kx = r.choice([2, 3, 3, 4, 5]); ky = r.choice([1, 1, 2]); s.f.append((r.uniform(0, w), r.uniform(0, h), kx * w / P, ky * h / P, r.uniform(.55, 1.0), r.random() < .25))

    def draw(s, d, t):
        x0, y0, x1, y1 = s.rect; w, h = x1 - x0, y1 - y0
        for ox, oy, vx, vy, a, big in s.f:
            X = x0 + (ox + s.dir * vx * t) % w; Y = y0 + (oy + vy * t) % h; L = 1 + vx / 22
            X2 = X - s.dir * L; Y2 = Y - L * vy / vx
            if x0 <= min(X, X2) and max(X, X2) < x1 - 1 and Y2 >= y0:
                d.line([X2, Y2, X, Y], fill=(236, 242, 255, int(200 * a)), width=2 if big else 1)


class Shimmer:
    """Moonlight glinting on water: short bright dashes that come and go along a reflection, wider lower down."""
    def __init__(s, cx, y0, y1, spread=10, n=26, seed=10, col=(226, 232, 255)):
        r = random.Random(seed); s.col = col; s.p = []
        for _ in range(n):
            y = r.uniform(y0, y1); q = (y - y0) / max(1, y1 - y0); sp = spread * (.45 + q)
            s.p.append((cx + r.uniform(-sp, sp), int(y), r.choice([2, 3, 4, 5]), r.choice([1, 2, 3]), r.uniform(0, TAU)))

    def draw(s, d, t):
        for x, y, L, k, ph in s.p:
            b = max(0.0, math.sin(TAU * k * t / P + ph))
            if b < .15: continue
            X = int(x + math.sin(TAU * t / P + ph) * 1.5); d.line([X - L // 2, y, X + L // 2, y], fill=s.col + (int(190 * b),))


FIRE = (255, 150, 60); LAMP = (255, 190, 110)

SCENES = {
    'pie': dict(title='7-apple-pie-on-the-windowsill',
                fx=lambda: [Fireflies((26, 104, 292, 198), 14, 7), S.Puffs(410, 178, 72, 7, 9), S.Puffs(452, 182, 50, 5, 6, a=46)],
                glows=lambda: [S.Glow(478, 56, 62, 56, peak=58, speed=6), S.Glow(420, 236, 150, 45, peak=26, speed=4, seed=3)]),
    'harbour': dict(title='8-fish-and-chips-on-the-pier',
                    fx=lambda: [Shimmer(104, 146, 300, 9, 28, 10), S.Rain((0, 0, 266, 300), 42, 21, col=(170, 190, 232, 95)), S.Puffs(470, 202, 70, 7, 9), S.Puffs(512, 206, 48, 5, 6, a=46)],
                    glows=lambda: [S.Glow(477, 50, 56, 50, peak=60, speed=6), S.Glow(470, 228, 140, 40, peak=26, speed=4, seed=3)]),
    'train': dict(title='9-the-night-train-3-hours',
                  fx=lambda: [Drift((8, 12, 312, 246), 55, 9, -1), S.Puffs(578, 232, 70, 6, 8, a=56), S.Puffs(455, 206, 40, 4, 5, a=40)],
                  glows=lambda: [S.Glow(415, 146, 70, 56, peak=52, speed=5), S.Glow(470, 290, 150, 40, peak=24, speed=4, seed=3), S.Glow(612, 35, 18, 16, peak=40, speed=7, seed=5)]),
    'campfire': dict(title='10-campfire-under-the-stars-5-hours',
                     fx=lambda: [Twinkle((60, 0, 640, 115), 30, 8, key='campfire'), S.Embers((410, 90, 470, 200), 18, 5), S.Puffs(592, 228, 70, 6, 8, a=56)],
                     glows=lambda: [S.Glow(437, 215, 95, 75, col=FIRE, peak=72, speed=9), S.Glow(437, 252, 160, 50, col=FIRE, peak=30, speed=6, seed=2), S.Glow(532, 130, 45, 35, peak=26, speed=3, seed=4)]),
    'library': dict(title='11-the-library-at-night-7-hours',
                    fx=lambda: [S.Rain((36, 46, 250, 318), 48, 31, col=(160, 186, 232, 115)), S.Puffs(437, 222, 65, 6, 8, a=56), S.Puffs(462, 200, 40, 4, 5, a=40)],
                    glows=lambda: [S.Glow(540, 140, 60, 45, peak=48, speed=5), S.Glow(520, 240, 130, 40, peak=24, speed=4, seed=3), S.Glow(628, 160, 16, 14, peak=45, speed=8, seed=6), S.Glow(540, 28, 18, 16, peak=40, speed=7, seed=7)]),
}

RAIN_A = ('rain', dict(kind='window', level=.016))   # with hourly's far() treatment this is "rain A, soft and distant" (approved 24 Nov 2026)

# one-hour videos (hourly.py): same keys as the first five
EXTRA = {
    'pie': dict(reward='pie', intro=["Evening, friend. The pie's still hot.", 'Do your work while it cools.', "It's yours in 60 minutes."], amb=[], music=('guitar', 0), vid=6),
    'harbour': dict(reward='supper', intro=['Bit of drizzle, friend. Pull up a stool.', 'Finish your work. The fish and chips wait.', 'Ready in 60 minutes.'], end2='Go on. Fish and chips, all yours.',
                    amb=[('rain', dict(kind='window', level=.016, seed=22))], music=('night', 0), vid=7),
}

# long videos (session.py): N hours of 50 minutes work + 10 minutes break, one painting, the chef at every start and every break.
SESSIONS = {
    'train': dict(hours=3, work_label='STOP {k} OF {n}', break_label='TEA BREAK', last_label='ALL YOURS', amb=[], music=[('kalimba', 0), ('harp', 0), ('lofi', 0)],
                  start=[['All aboard, friend. Three hours tonight.', 'Work till each stop. Tea at every one.', 'First stop in 50 minutes.'],
                         ['Doors are closing. Back to work.', 'Next stop in 50 minutes.'],
                         ['Last stretch, friend. Finish strong.', 'We arrive in 50 minutes.']],
                  done=[['First stop, friend. You earnd a break.', 'Pour a tea. Back to it in ten.'],
                        ['Second stop. Two down, friend.', 'Stretch your legs. Ten minutes.'],
                        ["We've arrived, friend. You earnd it.", 'The cinnamon rolls are yours.', "Like and subscribe. I'll save you a seat."]]),
    'campfire': dict(hours=5, work_label='HOUR {k} OF {n}', break_label='BREAK', last_label='ALL YOURS', amb=[('fire', dict(level=.012, roar=.45, crackle=.6, pops=.1, seed=41))],
                     music=[('guitar', 100), ('kalimba', 100), ('harp', 100), ('felt', 100), ('musicbox', 100)],
                     start=[['Five hours under the stars, friend.', 'Work by the fire. Rest every hour.', 'First break in 50 minutes.'],
                            ['Back to the fire, friend.', 'Next break in 50 minutes.'],
                            ['New log on. Back to work.', 'Next break in 50 minutes.'],
                            ['Stars are out. Keep going.', 'Next break in 50 minutes.'],
                            ['Last hour, friend. Finish strong.', "The s'mores are ready in 50 minutes."]],
                     done=[['One hour down. Good work, friend.', "Take ten. I'll add a log."],
                           ["Two down. The fire's still going.", 'Stretch your legs. Ten minutes.'],
                           ['Three hours, friend. Past halfway.', 'Have some water. Back in ten.'],
                           ['Four down. One more to go.', 'Rest your eyes. Ten minutes.'],
                           ["Time's up, friend. You earnd it.", "Five hours. The s'mores are yours.", "Like and subscribe. I'll save you a seat."]]),
    'library': dict(hours=7, work_label='HOUR {k} OF {n}', break_label='BREAK', last_label='ALL YOURS', amb=[('rain', dict(kind='window', level=.016, seed=51))],
                    music=[('felt', 200), ('night', 100), ('harp', 200), ('lofi', 100), ('musicbox', 200), ('trio', 100), ('felt', 300)],
                    start=[['Seven hours, friend. A long one.', "Work an hour, rest ten. Tea's on me.", 'First break in 50 minutes.'],
                           ['Back to the books, friend.', 'Next break in 50 minutes.'],
                           ['Quiet in here. Keep going.', 'Next break in 50 minutes.'],
                           ['Halfway, friend. Head down.', 'Next break in 50 minutes.'],
                           ['Fresh pot of tea. Back to work.', 'Next break in 50 minutes.'],
                           ['Almost there, friend.', 'Next break in 50 minutes.'],
                           ['Last hour, friend. Finish strong.', 'The rest is yours in 50 minutes.']],
                    done=[['One hour down. Good start, friend.', 'Have a cookie. Back in ten.'],
                          ["Two hours. The rain's still going.", 'Stretch your legs. Ten minutes.'],
                          ['Three down, friend. Nearly halfway.', 'Refill your tea. Back in ten.'],
                          ['Four hours. Past halfway now.', 'Rest your eyes. Ten minutes.'],
                          ['Five down. Only two to go.', 'Take a walk. Back in ten.'],
                          ['Six hours, friend. One more.', "Have a cookie. You've earnd it."],
                          ["Time's up, friend. You earnd it.", 'Seven hours. The tea and cookies are yours.', "Like and subscribe. I'll save you a seat."]]),
}

S.SCENES.update(SCENES)
