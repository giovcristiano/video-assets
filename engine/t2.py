"""Full film (3 min), Tycoon-style. Minute one comes from t1; this adds 'follow one dollar' to the end."""
import sys, math
import skia
sys.path.insert(0, '/home/claude/eco/engine')
from t1 import *
import t1 as T1

DUR = 180.0
K = {k: v['cue'] for k, v in json.load(open(f'{ROOT}/vo3/marks.json')).items() if isinstance(v, dict)}


def ph(name, t0, t1, z0=1.02, z1=1.08, f0=(0.5, 0.5), f1=None, place=None, cf=None, shade=0.55):
    def fn(c, t):
        photo_scene(c, t, t0, t1, name, z0, z1, f0, f1, place, None, cf, shade)
    return fn


# ---------- numbers ----------
def sc_forget(c, t):
    stage(c, t)
    a = eo(pr(t, 70.4, 0.35))
    u = eio(pr(t, 72.95, 0.95))
    v = int(round(4_000_000 ** (1 - u)))
    num_draw(c, f'${v:,}', W / 2, 600, 250, a * (1 - 0.4 * math.sin(math.pi * u)), settle(t, 73.9))
    la = eo(pr(t, 74.3, 0.6))
    small_line(c, 'one dollar of sales, handed over the counter', 720 + 10 * (1 - la), la)


def count_scene(t_a, t_c0, t_c1, fmt, size, line, t_line, line2=None, t_line2=None):
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_a, 0.3))
        u = eo(pr(t, t_c0, t_c1 - t_c0))
        num_draw(c, fmt(u), W / 2, 600, size, a, settle(t, t_c1))
        la = eo(pr(t, t_line, 0.6))
        if line2:
            lb = eo(pr(t, t_line2, 0.5))
            small_line(c, line, 720 + 10 * (1 - la), la * (1 - lb))
            small_line(c, line2, 720 + 10 * (1 - lb), lb)
        else:
            small_line(c, line, 720 + 10 * (1 - la), la)
    return fn


sc_million = count_scene(97.9, 98.0, 99.7, lambda u: f'${int(round(1_000_000 * u / 10_000) * 10_000):,}', 250,
                         'left from $4 million of sales, before paying McDonald’s', 100.0)
sc_450 = count_scene(119.95, 120.05, 121.9, lambda u: f'${int(round(450_000 * u / 5_000) * 5_000):,}', 280,
                     'a year, on $4 million of sales', 123.2)
sc_20 = count_scene(140.5, 140.6, 141.4, lambda u: f'{int(round(20 * u))}', 340,
                    'years: the usual length of a McDonald’s franchise', 141.6)
sc_four = count_scene(163.55, 163.6, 164.5, lambda u: f'${4.05 * u:.2f}M', 300,
                      'a year, across nine restaurants', 164.6, 'and this time it is the owner’s, before loans, remodels and tax', 165.6)


def sc_loan(c, t):
    stage(c, t)
    a = eo(pr(t, 132.3, 0.35))
    num_draw(c, '$1M+', W / 2, 600 + 14 * (1 - a), 320, a, settle(t, 132.65))
    la = eo(pr(t, 133.4, 0.6))
    small_line(c, 'often borrowed to open one restaurant, plus interest', 720 + 10 * (1 - la), la)


# ---------- the carton again: one dollar as twenty fries ----------
FOOD = [0, 10, 1, 11, 2, 12]
RUN = [3, 13, 4, 14, 5, 15, 6, 16, 7]
RENT = [17, 8, 9]
LEAVE = {}
for n, i in enumerate(FOOD):
    LEAVE[i] = 77.85 + 0.09 * n
for n, i in enumerate(RUN):
    LEAVE[i] = 84.6 + 0.06 * n
for n, i in enumerate(RENT):
    LEAVE[i] = 106.7 + 0.16 * n
C0 = 76.75


def fry2(c, t, i, f):
    by = CTOP + 70
    rise = eo(pr(t, C0 + 0.15 + 0.03 * i, 0.6))
    ln = f['ln'] * (0.35 + 0.65 * rise)
    dim = 0.62 if f['row'] == 0 else 1.0
    tl = LEAVE.get(i)
    if tl is not None and t >= tl:
        u = eio(pr(t, tl, 0.55))
        v = ei(pr(t, tl + 0.45, 1.1))
        fa = 1 - eo(pr(t, tl + 0.95, 0.6))
        if fa > 0:
            fry(c, f['bx'], by, f['ang'], ln, rise * fa, lerp(dim, 1.0, u), dy=-300 * u - 50 * v, dx=760 * v, rot=36 * v)
        return
    if tl is None and t > 117.3:
        dim = lerp(dim, 1.0, eo(pr(t, 117.3, 0.6)))
    fry(c, f['bx'], by, f['ang'], ln, rise, dim)


def sc_carton(c, t):
    stage(c, t)
    back, front = carton_paths()
    ua = eo(pr(t, C0, 0.7))
    c.save()
    c.translate(CX, 590); c.scale(1.2, 1.2); c.translate(-CX, -590)
    c.drawPath(trim(back, 0, ua), P(CREAM, 0.55, stroke=5))
    for row in (0, 1):
        for i, f in enumerate(FR):
            if f['row'] == row:
                fry2(c, t, i, f)
    c.drawPath(front, P('#17130F', ua))
    c.drawPath(front, P(CREAM, 0.05 * ua))
    c.drawPath(trim(front, 0, ua), P(CREAM, 0.9, stroke=5))
    c.restore()
    caption(c, t, 77.6, 80.6, 'Food and packaging: about ', '28¢', '')
    caption(c, t, 84.4, 86.9, 'Running the restaurant: about ', '46¢', '')
    caption(c, t, 106.3, 112.4, 'Rent and royalties to McDonald’s: about ', '14¢', '')
    caption(c, t, 117.6, 120.2, 'Left for the owner: about ', '11¢', '')


# ---------- cards and quotes ----------
def sc_item19(c, t):
    stage(c, t)
    a = eo(pr(t, 92.5, 0.45))
    cw, ch = 1300, 520
    x, y = W / 2 - cw / 2, H / 2 - ch / 2 + 24 * (1 - a)
    c.saveLayerAlpha(None, int(255 * a))
    sp = P('#000000', 0.55)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 34))
    rrect(c, x + 6, y + 26, cw - 12, ch, 26, sp)
    rrect(c, x, y, cw, ch, 26, P(PAPER))
    text(c, 'McDonald’s own example: a restaurant with $3.4M in sales', x + 72, y + 92, F5, 28, '#7A7166', 'l')
    rows = [('Cost of sales (food and packaging)', '28.4%'), ('Other operating expenses', '46.1%'),
            ('Operating income before occupancy costs', '25.4%')]
    ry = y + 200
    u = eio(pr(t, 95.3, 0.8))
    marker(c, x + 56, ry + 2 * 104 - 50, cw - 112, 70, u)
    for i, (k, v) in enumerate(rows):
        yy = ry + i * 104
        last = i == 2
        text(c, k, x + 72, yy, F6 if last else F5, 44, INK, 'l')
        text(c, v, x + cw - 72, yy, F7 if last else F5, 44, INK, 'r')
        if i == 1:
            c.drawLine(x + 72, yy + 40, x + cw - 72, yy + 40, P('#1B1713', 0.25, stroke=2))
    c.restore()


def sc_quote10k(c, t):
    stage(c, t)
    size = 88
    lines = ['“…the Company generally owns', 'or secures a long-term lease on', 'the land and building…”']
    a = eo(pr(t, 143.5, 0.6))
    dy = 14 * (1 - a)
    ys = [380 + dy, 494 + dy, 608 + dy]
    for s, y in zip(lines, ys):
        text(c, s, W / 2, y, F6, size, CREAM, 'c', a)
    key = 'the land and building'
    x0 = W / 2 - tw(lines[2], F6, size) / 2
    wk = tw(key, F6, size)
    u = eio(pr(t, 144.75, 0.8))
    if u > 0:
        mx, my, mh = x0 - 12, ys[2] - size * 0.80, size * 1.02
        marker(c, mx, my, wk + 24, mh, u)
        c.save()
        c.clipRect(skia.Rect.MakeXYWH(mx, my, (wk + 24) * u, mh))
        text(c, lines[2], W / 2, ys[2], F6, size, INK, 'c', 1.0)
        c.restore()
    b = eo(pr(t, 145.6, 0.6))
    text(c, 'McDonald’s Corporation', W / 2, 752, F5, 38, CREAM, 'c', 0.92 * b)
    text(c, 'annual report for 2025', W / 2, 800, F4, 29, CREAM, 'c', 0.6 * b)


# ---------- nine restaurants (line drawing) ----------
def bld(c, cx, base, s, a):
    """one restaurant as a clean line drawing: low building, double mansard roof, drive-thru lane sign"""
    if a <= 0:
        return
    c.save()
    c.translate(cx, base)
    c.scale(s, s)
    cr = P(CREAM, 0.9 * a, stroke=4)
    go = P(GOLD, a, stroke=4.5)
    c.drawLine(-190, 0, 190, 0, P(CREAM, 0.45 * a, stroke=3))
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), P('#17130F', a))
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), cr)
    roof = mkpath([(-144, -62), (-118, -100), (118, -100), (144, -62)], True)
    c.drawPath(roof, P('#2A2110', a)); c.drawPath(roof, go)
    top = mkpath([(-84, -100), (-70, -122), (70, -122), (84, -100)], True)
    c.drawPath(top, P('#2A2110', a)); c.drawPath(top, go)
    for k in range(4):
        x = -112 + k * 44
        c.drawRect(skia.Rect.MakeLTRB(x, -46, x + 32, -14), P(CREAM, 0.55 * a, stroke=3))
    c.drawRect(skia.Rect.MakeLTRB(74, -48, 106, 0), P(CREAM, 0.8 * a, stroke=3))
    # pole sign, left blank
    c.drawLine(-168, 0, -168, -150, cr)
    c.drawRoundRect(skia.Rect.MakeLTRB(-190, -196, -146, -150), 8, 8, P('#2A2110', a))
    c.drawRoundRect(skia.Rect.MakeLTRB(-190, -196, -146, -150), 8, 8, go)
    c.restore()


def sc_nine(c, t):
    stage(c, t)
    for n in range(9):
        i, j = n // 3, n % 3
        t0 = 156.72 if n == 4 else 157.25 + 0.07 * (n if n < 4 else n - 1)
        u = eo(pr(t, t0, 0.4))
        bld(c, 975 + (j - 1) * 520, 340 + i * 262 + 14 * (1 - u), 1.12, u)
    caption(c, t, 160.0, 164.0, '9 restaurants × $450,000 = about ', '$4 million', ' a year')


# ---------- photographs ----------
def sc_bigmac(c, t):
    u = clamp((t - 80.15) / 4.4)
    c.drawRect(skia.Rect.MakeWH(W, H), P('#FFFFFF'))
    z = lerp(1.0, 1.07, u)
    hh = H * 1.02 * z
    ww = hh * 1509 / 1302
    photo(c, 'bigmac_hq', W / 2 - ww / 2, H / 2 - hh / 2 + 10, ww, hh, 1.0, 0.5, 0.5, grade(1.03, 0.95, (1.0, 1.0, 0.98), -0.03))
    c.drawRect(skia.Rect.MakeWH(W, H), P('#1a130a', 0.10))
    vignette(c, 0.5, inner=0.42)


sc_booths = ph('booths_hq', 86.4, 92.5, 1.02, 1.10, (0.5, 0.55), (0.45, 0.55), 'Brickell, Miami')
sc_sign = ph('signday_hq', 102.95, 105.2, 1.05, 1.12, (0.72, 0.42), (0.74, 0.4))
sc_desplaines = ph('curi2_hq', 112.0, 115.0, 1.02, 1.08, (0.6, 0.45), (0.66, 0.42), 'Des Plaines, Illinois')
sc_stools = ph('stools_hq', 115.0, 117.05, 1.08, 1.03, (0.5, 0.55))
sc_bemiss = ph('bemiss_hq', 126.5, 131.85, 1.02, 1.10, (0.5, 0.55), (0.52, 0.6), 'Valdosta, Georgia')
sc_remodel = ph('remodel22_hq', 135.2, 140.2, 1.08, 1.02, (0.5, 0.6), (0.5, 0.55), 'Brickell, Miami · remodelled in 2022')
sc_annie = ph('annie_hq', 147.8, 152.9, 1.02, 1.09, (0.55, 0.45), (0.6, 0.55))
sc_flag = ph('flag_hq', 152.9, 156.6, 1.06, 1.02, (0.4, 0.55), (0.4, 0.55), 'Chicago, Illinois')
sc_nightrest = ph('h1_hq', 168.35, 173.0, 1.02, 1.09, (0.5, 0.5), (0.45, 0.5))


def sc_arch(c, t):
    photo_scene(c, t, 173.0, 180.0, 'arch_hq', 1.08, 1.2, (0.44, 0.38), (0.4, 0.36), shade=0.4)


SCENES2 = list(T1.SCENES) + [
    (70.3, sc_forget, 0.4),
    (76.75, sc_carton, 0.3),
    (80.15, sc_bigmac, 0.35),
    (83.95, sc_carton, 0.3),
    (86.4, sc_booths, 0.35),
    (92.5, sc_item19, 0.3),
    (97.65, sc_million, 0.3),
    (102.95, sc_sign, 0.35),
    (105.2, sc_carton, 0.3),
    (112.0, sc_desplaines, 0.35),
    (115.0, sc_stools, 0),
    (117.05, sc_carton, 0.3),
    (119.7, sc_450, 0.3),
    (126.5, sc_bemiss, 0.35),
    (131.85, sc_loan, 0.3),
    (135.2, sc_remodel, 0.35),
    (140.2, sc_20, 0.3),
    (143.5, sc_quote10k, 0.3),
    (147.8, sc_annie, 0.35),
    (152.9, sc_flag, 0),
    (156.6, sc_nine, 0.12),
    (163.45, sc_four, 0.3),
    (168.35, sc_nightrest, 0.4),
    (173.0, sc_arch, 0.5),
]


def draw(c, t):
    idx = 0
    for i, (s, fn, xf) in enumerate(SCENES2):
        if t >= s:
            idx = i
    s, fn, xf = SCENES2[idx]
    if xf > 0 and t < s + xf and idx > 0:
        SCENES2[idx - 1][1](c, t)
        c.saveLayerAlpha(None, int(255 * eio((t - s) / xf)))
        fn(c, t)
        c.restore()
    else:
        fn(c, t)
    if t > DUR - 1.6:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', eio(pr(t, DUR - 1.6, 1.4))))
    finish(c, t)


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'stills':
        ts = [float(x) for x in sys.argv[2].split(',')]
        stills(draw, ts, f'{ROOT}/frames/t2', 0.5, f'{ROOT}/frames/t2_sheet_{sys.argv[3]}.jpg', cols=int(sys.argv[4]) if len(sys.argv) > 4 else 3)
    elif cmd == 'render':
        a, b = float(sys.argv[2]), float(sys.argv[3])
        sys.exit(render(draw, sys.argv[4], a, b, 1.0))
