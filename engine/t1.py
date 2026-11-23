"""First minute, Tycoon-style: one real thing per frame, real photos, real figures, one company-only drawing."""
import sys, math, random
import skia
sys.path.insert(0, '/home/claude/eco/engine')
from core import *
from s678 import photo, grade

END = 69.6
GOLD = '#FFBC0D'
CREAM = '#F4EFE6'
INK = '#1B1713'
PAPER = '#F3EEE4'
CREDITS = False
F3, F4, F5, F6, F7 = 'figtree-300', 'figtree-400', 'figtree-500', 'figtree-600', 'figtree-700'


# ---------- stage ----------
def stage(c, t):
    c.drawRect(skia.Rect.MakeWH(W, H), lin(0, 0, 0, H, [(0, '#15120F'), (1, '#0D0B09')]))
    c.drawRect(skia.Rect.MakeWH(W, H), rad(W / 2, 330, 1100, [(0, '#3A2F22', 0.55), (0.6, '#241D16', 0.18), (1, '#000000', 0.0)]))
    vignette(c, 0.55, inner=0.45)


def finish(c, t, g=0.07):
    grain(c, t, g)


# ---------- photo scene ----------
def photo_scene(c, t, t0, t1, name, z0=1.0, z1=1.06, f0=(0.5, 0.5), f1=None, place=None, credit=None, cf=None, shade=0.62):
    u = clamp((t - t0) / (t1 - t0 + 0.6))
    f1 = f1 or f0
    z = lerp(z0, z1, u)
    fx, fy = lerp(f0[0], f1[0], u), lerp(f0[1], f1[1], u)
    photo(c, name, 0, 0, W, H, z, fx, fy, cf or grade(1.06, 0.92, (1.02, 1.0, 0.97), -0.012))
    vignette(c, 0.5, inner=0.5)
    c.drawRect(skia.Rect.MakeXYWH(0, H - 330, W, 330), lin(0, H - 330, 0, H, [(0, '#000000', 0.0), (1, '#000000', shade)]))
    a = eo(pr(t, t0 + 0.35, 0.6))
    y = H - 70
    if place:
        text(c, place, 84, y - (26 if CREDITS else 4), F5, 30, CREAM, 'l', 0.95 * a)
    if credit and CREDITS:
        text(c, credit, 84, y, F4, 14, CREAM, 'l', 0.6 * a)


# ---------- number ----------
def num_draw(c, s, cx, base, size, a=1.0, sc=1.0, unit_gold=True):
    """Draw a figure string centred on cx; digits in fixed slots; trailing unit letter/percent in gold."""
    f = font(F7, size)
    dw = max(f.measureText(d) for d in '0123456789')
    ws = [dw if ch.isdigit() else f.measureText(ch) for ch in s]
    tot = sum(ws)
    c.save()
    c.translate(cx, base - size * 0.36)
    c.scale(sc, sc)
    c.translate(-cx, -(base - size * 0.36))
    x = cx - tot / 2
    for ch, w in zip(s, ws):
        gold = unit_gold and ch in 'MB%K\u00a2\u00d7'
        gw = f.measureText(ch)
        c.drawString(ch, x + (w - gw) / 2, base, f, P(GOLD if gold else CREAM, a))
        x += w
    c.restore()
    return tot


def small_line(c, s, y, a=1.0, size=40):
    text(c, s, W / 2, y, F4, size, CREAM, 'c', 0.68 * a)


def settle(t, t_land):
    """soft landing scale: a breath just after the count finishes"""
    u = pr(t, t_land, 0.5)
    return 1 + 0.018 * math.sin(math.pi * u) if 0 < u < 1 else 1.0


def sc_sales(c, t):
    stage(c, t)
    u = eo(pr(t, 3.78, 1.05))
    a = eo(pr(t, 3.8, 0.3))
    v = 4.06 * u
    num_draw(c, f'${v:.2f}M', W / 2, 600, 300, a, settle(t, 4.83))
    la = eo(pr(t, 5.1, 0.6))
    small_line(c, 'average sales of one franchised McDonald’s in the US, 2025', 720 + 10 * (1 - la), la)


def sc_invest(c, t):
    stage(c, t)
    size = 190
    f = font(F7, size)
    dw = max(f.measureText(d) for d in '0123456789')

    def wid(s):
        return sum(dw if ch.isdigit() else f.measureText(ch) for ch in s)
    w1, wd, w2 = wid('$1.47M'), 150, wid('$2.81M')
    x0 = W / 2 - (w1 + wd + w2) / 2
    u1 = eo(pr(t, 16.75, 0.8))
    a1 = eo(pr(t, 16.78, 0.3))
    num_draw(c, f'${1.47 * u1:.2f}M', x0 + w1 / 2, 590, size, a1, settle(t, 17.55))
    a2 = eo(pr(t, 17.85, 0.3))
    u2 = eo(pr(t, 17.85, 0.8))
    if a2 > 0:
        c.drawLine(x0 + w1 + 45, 590 - size * 0.34, x0 + w1 + wd - 45, 590 - size * 0.34, P(CREAM, 0.55 * a2, stroke=8))
        num_draw(c, f'${lerp(1.47, 2.81, u2):.2f}M', x0 + w1 + wd + w2 / 2, 590, size, a2, settle(t, 18.65))
    la = eo(pr(t, 18.5, 0.6))
    small_line(c, 'to open one new McDonald’s restaurant in the United States', 700 + 10 * (1 - la), la)


def sc_cash(c, t):
    stage(c, t)
    u = eo(pr(t, 20.85, 0.95))
    a = eo(pr(t, 20.88, 0.3))
    v = int(round(500000 * u / 1000) * 1000)
    num_draw(c, f'${v:,}', W / 2, 600, 280, a, settle(t, 21.8))
    la = eo(pr(t, 22.25, 0.6))
    small_line(c, 'of it must be your own cash, not borrowed', 720 + 10 * (1 - la), la)


def sc_share(c, t):
    stage(c, t)
    u = eo(pr(t, 56.2, 0.9))
    a = eo(pr(t, 56.25, 0.3))
    num_draw(c, f'{int(round(61 * u))}%', W / 2, 610, 330, a, settle(t, 57.1))
    la = eo(pr(t, 57.3, 0.6))
    small_line(c, 'of McDonald’s revenue in 2025 was rent and royalties from franchisees', 730 + 10 * (1 - la), la)


# ---------- quote ----------
def marker(c, x, y, w, h, u):
    if u <= 0:
        return
    r = skia.Rect.MakeXYWH(x, y, w * u, h)
    c.drawRoundRect(r, 7, 7, P(GOLD, 0.96))


def sc_quote(c, t):
    stage(c, t)
    size = 104
    l1, l2 = '“We are in the', 'real estate business.”'
    a = eo(pr(t, 47.9, 0.6))
    dy = 14 * (1 - a)
    y1, y2 = 430 + dy, 560 + dy
    text(c, l1, W / 2, y1, F6, size, CREAM, 'c', a)
    w2 = tw(l2, F6, size)
    x2 = W / 2 - w2 / 2
    text(c, l2, W / 2, y2, F6, size, CREAM, 'c', a)
    # marker under "real estate", words turn to ink on the gold
    wre = tw('real estate', F6, size)
    u = eio(pr(t, 49.55, 0.7))
    if u > 0:
        mx, my, mh = x2 - 12, y2 - size * 0.80, size * 1.02
        marker(c, mx, my, wre + 24, mh, u)
        c.save()
        c.clipRect(skia.Rect.MakeXYWH(mx, my, (wre + 24) * u, mh))
        text(c, l2, W / 2, y2, F6, size, INK, 'c', 1.0)
        c.restore()
    b = eo(pr(t, 50.6, 0.6))
    text(c, 'Harry J. Sonneborn', W / 2, 720, F5, 38, CREAM, 'c', 0.92 * b)
    text(c, 'first president of McDonald’s', W / 2, 768, F4, 29, CREAM, 'c', 0.6 * b)


# ---------- revenue card ----------
def sc_card(c, t):
    stage(c, t)
    a = eo(pr(t, 54.0, 0.45))
    cw, ch = 1120, 560
    x, y = W / 2 - cw / 2, H / 2 - ch / 2 + 24 * (1 - a)
    c.saveLayerAlpha(None, int(255 * a))
    sp = P('#000000', 0.55)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 34))
    rrect(c, x + 6, y + 26, cw - 12, ch, 26, sp)
    rrect(c, x, y, cw, ch, 26, P(PAPER))
    text(c, 'McDonald’s revenue, 2025', x + 72, y + 92, F5, 28, '#7A7166', 'l')
    rows = [('Franchised restaurants', '$16.5B'), ('Company-operated restaurants', '$9.7B'), ('Other', '$0.6B')]
    ry = y + 190
    u = eio(pr(t, 54.95, 0.75))
    marker(c, x + 56, ry - 50, (cw - 112), 70, u)
    for i, (k, v) in enumerate(rows):
        yy = ry + i * 88
        text(c, k, x + 72, yy, F6 if i == 0 else F5, 46, INK, 'l')
        text(c, v, x + cw - 72, yy, F7 if i == 0 else F5, 46, INK, 'r')
    c.drawLine(x + 72, ry + 2 * 88 + 44, x + cw - 72, ry + 2 * 88 + 44, P('#1B1713', 0.25, stroke=2))
    text(c, 'Total', x + 72, ry + 3 * 88 + 22, F5, 46, INK, 'l')
    text(c, '$26.9B', x + cw - 72, ry + 3 * 88 + 22, F5, 46, INK, 'r')
    c.restore()


# ---------- fries (the film's own drawing) ----------
random.seed(11)
CX, CTOP, CBOT = 960, 640, 905
FR = []
for row in (0, 1):
    n = 10
    for i in range(n):
        ux = (i + 0.5) / n
        bx = CX - 185 + 370 * ux + random.uniform(-6, 6)
        ang = lerp(-15, 15, ux) + random.uniform(-3.5, 3.5)
        ln = random.uniform(330, 470) - (40 if row else 0) - 55 * abs(ux - 0.5) * 2
        FR.append(dict(row=row, bx=bx + (18 if row else 0), ang=ang, ln=ln))
ROY = 6      # back-row fry that leaves as royalties
ADV = 13     # front-row fry that snaps for advertising
FR[ROY]['ln'] = 470
FR[ADV]['ln'] = 440


def fry(c, bx, by, ang, ln, a=1.0, dim=1.0, w=30, y0=0.0, y1=1.0, dx=0, dy=0, rot=0):
    """one fry as a clean line drawing; (y0..y1) = fraction of its length drawn, from the base"""
    c.save()
    c.translate(bx + dx, by + dy)
    c.rotate(ang + rot)
    top, bot = -ln * y1, -ln * y0
    r = skia.Rect.MakeLTRB(-w / 2, top, w / 2, bot)
    c.drawRoundRect(r, 7, 7, P('#2A2110', a))
    c.drawRoundRect(r, 7, 7, P(GOLD, 0.20 * a * dim))
    c.drawRoundRect(r, 7, 7, P(GOLD, a * dim, stroke=4))
    c.drawLine(-w / 2 + 9, top + 16, -w / 2 + 9, bot - 16, P(GOLD, 0.35 * a * dim, stroke=2.5))
    c.restore()


def carton_paths():
    back = skia.Path()
    back.moveTo(CX - 215, CTOP + 20)
    back.quadTo(CX, CTOP - 150, CX + 215, CTOP + 20)
    front = skia.Path()
    front.moveTo(CX - 215, CTOP + 20)
    front.quadTo(CX, CTOP + 120, CX + 215, CTOP + 20)
    front.lineTo(CX + 172, CBOT)
    front.quadTo(CX, CBOT + 26, CX - 172, CBOT)
    front.close()
    return back, front


def caption(c, t, t_in, t_out, pre, key, post):
    a = eo(pr(t, t_in, 0.45)) * (1 - eo(pr(t, t_out - 0.3, 0.3)))
    if a <= 0:
        return
    w = tw(pre, F4, 40) + tw(key, F6, 40) + tw(post, F4, 40)
    x = W / 2 - w / 2
    y = 1036 + 8 * (1 - eo(pr(t, t_in, 0.45)))
    x += text(c, pre, x, y, F4, 40, CREAM, 'l', 0.82 * a)
    x += text(c, key, x, y, F6, 40, GOLD, 'l', a)
    text(c, post, x, y, F4, 40, CREAM, 'l', 0.82 * a)


def sc_fries(c, t):
    stage(c, t)
    T0 = 30.8
    back, front = carton_paths()
    ua = eo(pr(t, T0, 0.7))
    c.save()
    c.translate(CX, 590); c.scale(1.2, 1.2); c.translate(-CX, -590)
    # back lip
    c.drawPath(trim(back, 0, ua), P(CREAM, 0.55, stroke=5))
    # fries
    for i, f in enumerate(FR):
        if f['row'] != 0:
            continue
        draw_fry(c, t, i, f, T0)
    for i, f in enumerate(FR):
        if f['row'] != 1:
            continue
        draw_fry(c, t, i, f, T0)
    # front of the carton hides the bases
    c.drawPath(front, P('#17130F', ua))
    c.drawPath(front, P(CREAM, 0.05 * ua))
    c.drawPath(trim(front, 0, ua), P(CREAM, 0.9, stroke=5))
    c.restore()
    caption(c, t, 31.25, 33.95, 'Royalties: up to ', '5%', ' of every sale')
    caption(c, t, 34.0, 36.5, 'Advertising: at least ', '4%', ' of every sale')
    caption(c, t, 36.55, 41.0, 'Every month, ', 'before any profit', '')


def draw_fry(c, t, i, f, T0):
    by = CTOP + 70
    rise = eo(pr(t, T0 + 0.15 + 0.03 * i, 0.6))
    ln = f['ln'] * (0.35 + 0.65 * rise)
    dim = 0.62 if f['row'] == 0 else 1.0
    a = rise
    if i == ROY:
        u = eio(pr(t, 31.3, 0.9))
        v = ei(pr(t, 32.1, 1.3))
        fa = 1 - eo(pr(t, 32.7, 0.7))
        if fa <= 0:
            return
        fry(c, f['bx'], by, f['ang'], ln, a * fa, lerp(dim, 1.0, u), dy=-330 * u - 60 * v, dx=760 * v, rot=38 * v)
        return
    if i == ADV:
        u = eio(pr(t, 34.0, 0.8))
        snap = pr(t, 34.85, 0.01)
        if snap <= 0:
            fry(c, f['bx'], by, f['ang'], ln, a, dim, dy=-300 * u)
            return
        v = ei(pr(t, 34.85, 1.3))
        fa = 1 - eo(pr(t, 35.5, 0.7))
        d = eio(pr(t, 34.95, 0.7))
        # the stub (a fifth) drops back into the carton
        fry(c, f['bx'], by, f['ang'], ln, a, dim, y0=0.0, y1=0.2, dy=-300 * (1 - d))
        if fa > 0:
            fry(c, f['bx'], by, f['ang'], ln, a * fa, dim, y0=0.215, y1=1.0, dy=-300 - 50 * v, dx=760 * v, rot=34 * v)
        return
    fry(c, f['bx'], by, f['ang'], ln, a, dim)


# ---------- title ----------
def sc_title(c, t):
    photo_scene(c, t, 65.4, END, 'signnight_hq', 1.03, 1.08, (0.5, 0.86), (0.5, 0.86), credit='Photo: your_mamacita, Unsplash',
                cf=grade(1.04, 0.95, (1.0, 1.0, 1.0), 0.0), shade=0.5)
    lines = [['The', 'economics', 'of'], ['owning', 'a', 'McDonald’s']]
    size = 100
    i = 0
    for ln, ws in enumerate(lines):
        full = ' '.join(ws)
        x = W / 2 - tw(full, F7, size) / 2
        for w in ws:
            a = eo(pr(t, 65.6 + 0.11 * i, 0.5))
            y = 782 + ln * 124 + 12 * (1 - a)
            text(c, w, x, y, F7, size, CREAM, 'l', a)
            x += tw(w + ' ', F7, size)
            i += 1
    u = eio(pr(t, 66.7, 0.8))
    if u > 0:
        c.drawLine(W / 2 - 80 * u, 972, W / 2 + 80 * u, 972, P(GOLD, 1.0, stroke=7, cap='butt'))


# ---------- photo scenes ----------
def sc_needles(c, t):
    photo_scene(c, t, 0, 3.6, 'needles_hq', 1.10, 1.02, (0.3, 0.55), (0.42, 0.5), 'Needles, California', 'Photo: G. Edward Johnson, CC BY 4.0')
    c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', 1 - eo(pr(t, 0, 0.7))))


def sc_drive(c, t):
    photo_scene(c, t, 9.25, 13.4, 'drive_hq', 1.03, 1.10, (0.45, 0.55), (0.4, 0.55), None, 'Photo: Chris Hunkeler, CC BY-SA 2.0')


def sc_barn(c, t):
    photo_scene(c, t, 13.4, 16.6, 'barn_hq', 1.06, 1.02, (0.6, 0.6), (0.6, 0.6), 'Barnesville, Georgia', 'Photo: Michael Rivera, CC BY-SA 4.0',
                cf=grade(1.0, 0.8, (1.0, 1.0, 0.99), -0.02))


def sc_friesphoto(c, t):
    photo_scene(c, t, 25.75, 30.8, 'fries_hq', 1.02, 1.12, (0.5, 0.42), (0.5, 0.36), None, 'Photo: Bill Benzon, CC BY-SA 2.0')


def sc_night(c, t):
    photo_scene(c, t, 40.2, 45.45, 'mccafe_hq', 1.02, 1.12, (0.5, 0.55), (0.52, 0.6), None, 'Photo: Chelaxy Designs, Unsplash')


def sc_hq(c, t):
    photo_scene(c, t, 45.45, 47.85, 'hu_hq', 1.04, 1.08, (0.5, 0.5), (0.5, 0.5), 'McDonald’s headquarters, Chicago', 'Photo: AlphaBeta135, CC BY 4.0')


def sc_inside(c, t):
    photo_scene(c, t, 59.85, 62.9, 'orl_hq', 1.02, 1.08, (0.5, 0.55), (0.5, 0.55), 'Orlando, Florida', 'Photo: Mx. Granger, CC0')


def sc_tuan(c, t):
    photo_scene(c, t, 62.9, 65.4, 'tuannight_hq', 1.08, 1.02, (0.5, 0.5), (0.5, 0.5), None, 'Photo: Tuan P., Unsplash')


# start, scene, crossfade-in seconds (0 = cut)
SCENES = [
    (0.0, sc_needles, 0),
    (3.6, sc_sales, 0.3),
    (9.25, sc_drive, 0.35),
    (13.4, sc_barn, 0),
    (16.6, sc_invest, 0.3),
    (20.4, sc_cash, 0.3),
    (25.75, sc_friesphoto, 0.35),
    (30.8, sc_fries, 0.3),
    (40.2, sc_night, 0.35),
    (45.45, sc_hq, 0),
    (47.85, sc_quote, 0.3),
    (54.0, sc_card, 0.3),
    (56.1, sc_share, 0.25),
    (59.85, sc_inside, 0.35),
    (62.9, sc_tuan, 0.3),
    (65.4, sc_title, 0.4),
]


def draw(c, t):
    idx = 0
    for i, (s, fn, xf) in enumerate(SCENES):
        if t >= s:
            idx = i
    s, fn, xf = SCENES[idx]
    if xf > 0 and t < s + xf and idx > 0:
        SCENES[idx - 1][1](c, t)
        c.saveLayerAlpha(None, int(255 * eio((t - s) / xf)))
        fn(c, t)
        c.restore()
    else:
        fn(c, t)
    if t > END - 0.5:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', eo(pr(t, END - 0.5, 0.5))))
    finish(c, t)


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'stills':
        ts = [float(x) for x in sys.argv[2].split(',')]
        stills(draw, ts, f'{ROOT}/frames/t1', 0.5, f'{ROOT}/frames/t1_sheet_{sys.argv[3]}.jpg', cols=int(sys.argv[4]) if len(sys.argv) > 4 else 3)
    elif cmd == 'render':
        a, b = float(sys.argv[2]), float(sys.argv[3])
        sys.exit(render(draw, sys.argv[4], a, b, 1.0))
