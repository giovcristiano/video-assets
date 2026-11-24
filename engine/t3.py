"""Part three (from 173 s to the end): the rules, the machine, getting in, the changing deal, the top of the ladder."""
import sys, math, json
import skia
sys.path.insert(0, '/home/claude/eco/engine')
from t2 import *
import t2 as T2

import os
M3 = json.load(open(os.environ.get('ECO_MARKS', f'{ROOT}/vo3/marks3.json')))      # the 20-minute cut sets ECO_MARKS to vo4/marks4.json
DUR3 = M3['END']['cue']


def C(k, d=0.0):
    return M3[k]['cue'] + d


def S_(k, i, d=0.0):
    return M3[k]['sent'][i] + d


def E_(k, d=0.0):
    return M3[k]['cue'] + M3[k]['len'] + d


# ---------- generic builders ----------
def P3(name, t0, t1, z0=1.02, z1=1.08, f0=(0.5, 0.5), f1=None, place=None, shade=0.55, cf=None):
    return ph('n_' + name, t0, t1, z0, z1, f0, f1, place, cf, shade)


def date_scene(s, t_in, sub=None, t_sub=None, size=330):
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_in, 0.45))
        num_draw(c, s, W / 2, 610 + 12 * (1 - a), size, a, 1.0, unit_gold=False)
        if sub:
            la = eo(pr(t, t_sub, 0.6))
            small_line(c, sub, 730 + 10 * (1 - la), la)
    return fn


def numscene(t_in, phases, lines, size=300):
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_in, 0.3))
        cur = phases[0]
        for p in phases:
            if t >= p[0]:
                cur = p
        t0, t1, v0, v1, fmt = cur
        u = eo(pr(t, t0, t1 - t0))
        num_draw(c, fmt(lerp(v0, v1, u)), W / 2, 600, size, a, settle(t, t1))
        for i, (tl, txt) in enumerate(lines):
            la = eo(pr(t, tl, 0.55))
            if i + 1 < len(lines):
                la *= 1 - eo(pr(t, lines[i + 1][0] - 0.1, 0.4))
            if la > 0:
                small_line(c, txt, 722 + 10 * (1 - eo(pr(t, tl, 0.55))), la)
    return fn


def quote_scene(lines, key_line, key, who, role, t_q, t_mark, t_attr, size=86, pre=None, t_pre=None):
    def fn(c, t):
        stage(c, t)
        n = len(lines)
        y0 = 500 - (n - 1) * 57
        a = eo(pr(t, t_q, 0.6))
        dy = 14 * (1 - a)
        ys = [y0 + i * 114 + dy for i in range(n)]
        for s, y in zip(lines, ys):
            text(c, s, W / 2, y, F6, size, CREAM, 'c', a)
        ln = lines[key_line]
        x0 = W / 2 - tw(ln, F6, size) / 2 + tw(ln[:ln.index(key)], F6, size)
        wk = tw(key, F6, size)
        u = eio(pr(t, t_mark, 0.8))
        if u > 0:
            mx, my, mh = x0 - 12, ys[key_line] - size * 0.80, size * 1.02
            marker(c, mx, my, wk + 24, mh, u)
            c.save()
            c.clipRect(skia.Rect.MakeXYWH(mx, my, (wk + 24) * u, mh))
            text(c, ln, W / 2, ys[key_line], F6, size, INK, 'c', 1.0)
            c.restore()
        b = eo(pr(t, t_attr, 0.6))
        ya = ys[-1] + 140
        text(c, who, W / 2, ya, F5, 38, CREAM, 'c', 0.92 * b)
        text(c, role, W / 2, ya + 48, F4, 29, CREAM, 'c', 0.6 * b)
    return fn


def card_scene(title, rows, mark, t0, t_mark, total=None, cw=1240):
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.45))
        n = len(rows) + (1 if total else 0)
        ch = 190 + n * 96 + (30 if total else 0)
        x, y = W / 2 - cw / 2, H / 2 - ch / 2 + 24 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        sp = P('#000000', 0.55)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 34))
        rrect(c, x + 6, y + 26, cw - 12, ch, 26, sp)
        rrect(c, x, y, cw, ch, 26, P(PAPER))
        text(c, title, x + 72, y + 92, F5, 28, '#7A7166', 'l')
        ry = y + 196
        u = eio(pr(t, t_mark, 0.8))
        marker(c, x + 56, ry + mark * 96 - 50, cw - 112, 70, u)
        for i, (k, v) in enumerate(rows):
            yy = ry + i * 96
            hot = i == mark
            text(c, k, x + 72, yy, F6 if hot else F5, 46, INK, 'l')
            text(c, v, x + cw - 72, yy, F7 if hot else F5, 46, INK, 'r')
        if total:
            yy = ry + len(rows) * 96 + 26
            c.drawLine(x + 72, yy - 76, x + cw - 72, yy - 76, P('#1B1713', 0.25, stroke=2))
            text(c, total[0], x + 72, yy, F5, 46, INK, 'l')
            text(c, total[1], x + cw - 72, yy, F5, 46, INK, 'r')
        c.restore()
    return fn


def name_scene(name, sub, t_name, t_sub, size=150):
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_name, 0.5))
        text(c, name, W / 2, 590 + 12 * (1 - a), F7, size, CREAM, 'c', a)
        b = eo(pr(t, t_sub, 0.6))
        small_line(c, sub, 700 + 10 * (1 - b), b)
    return fn


def cap2(c, t, t_in, t_out, pre, key, post=''):
    caption(c, t, t_in, t_out, pre, key, post)


# ---------- drawings ----------
def bld2(c, cx, base, s, a, wall=None, roof=None, fill=0.0, sign=True):
    if a <= 0:
        return
    wall = wall or CREAM
    roof = roof or GOLD
    c.save()
    c.translate(cx, base)
    c.scale(s, s)
    lw = max(4, 3.2 / s)
    cr = P(wall, 0.9 * a, stroke=lw)
    go = P(roof, a, stroke=lw * 1.1)
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), P('#17130F', a))
    if fill > 0:
        c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), P(GOLD, 0.30 * fill * a))
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), cr)
    r1 = mkpath([(-144, -62), (-118, -100), (118, -100), (144, -62)], True)
    c.drawPath(r1, P('#2A2110', a)); c.drawPath(r1, go)
    r2 = mkpath([(-84, -100), (-70, -122), (70, -122), (84, -100)], True)
    c.drawPath(r2, P('#2A2110', a)); c.drawPath(r2, go)
    for k in range(4):
        x = -112 + k * 44
        c.drawRect(skia.Rect.MakeLTRB(x, -46, x + 32, -14), P(wall, 0.55 * a, stroke=lw * 0.75))
    c.drawRect(skia.Rect.MakeLTRB(74, -48, 106, 0), P(wall, 0.8 * a, stroke=lw * 0.75))
    if sign:
        c.drawLine(-168, 0, -168, -150, cr)
        c.drawRoundRect(skia.Rect.MakeLTRB(-190, -196, -146, -150), 8, 8, P('#2A2110', a))
        c.drawRoundRect(skia.Rect.MakeLTRB(-190, -196, -146, -150), 8, 8, go)
    c.restore()


def GP(x, y):
    """plan (x, y in -1..1) to screen, for the plot of land"""
    return (960 + 560 * x - 230 * y, 742 - 118 * y)


def lot(c, a, gold=0.0, dash=0.0, bgold=0.0, bdim=1.0, draw=1.0):
    """the plot of land with the restaurant standing on it"""
    pts = [GP(-1, -1), GP(1, -1), GP(1, 1), GP(-1, 1)]
    path = mkpath(pts, True)
    if gold > 0:
        c.drawPath(path, P(GOLD, 0.16 * gold * a))
    col_ = mix(CREAM, GOLD, gold)
    c.drawPath(trim(path, 0, draw), P(col_, (0.75 + 0.25 * gold) * a, stroke=5))
    # parking bays along the front edge
    for i in range(7):
        x = -0.82 + i * 0.27
        p0, p1 = GP(x, -1), GP(x, -0.55)
        c.drawLine(p0[0], p0[1], p1[0], p1[1], P(col_, 0.35 * a * draw, stroke=3))
    cx, cy = GP(0.05, 0.25)
    bld2(c, cx, cy, 2.5, a * bdim, wall=mix(CREAM, GOLD, bgold), fill=bgold)


def sc_lot1(c, t):
    stage(c, t)
    t0 = C('y13', -0.2)
    lot(c, eo(pr(t, t0, 0.5)), gold=eo(pr(t, S_('y13', 1, 0.5), 0.8)), draw=eo(pr(t, t0, 1.0)))
    cap2(c, t, S_('y13', 1, 0.6), C('y14', 0.2), 'McDonald’s takes control of ', 'the ground')
    cap2(c, t, C('y14', 0.5), C('y15', 0.1), 'Franchise Realty Corporation ', 'leases', ' the land and the building')
    cap2(c, t, C('y15', 0.4), C('y16', 0.1), 'then ', 'rents', ' them on to the franchisee')
    cap2(c, t, C('y16', 0.3), C('y17', 0.3), 'Markup: ', '20%', ' at first, later 40%')


def sc_lot2(c, t):
    stage(c, t)
    t0 = C('z05', -0.3)
    lot(c, eo(pr(t, t0, 0.5)), gold=eo(pr(t, C('z05', 2.4), 0.8)), bgold=eo(pr(t, S_('z05', 1, 0.9), 0.8)))
    cap2(c, t, C('z05', 2.3), S_('z05', 1, 0.3), 'McDonald’s owns about ', '56%', ' of the land')
    cap2(c, t, S_('z05', 1, 0.6), E_('z05', 0.8), 'and about ', '80%', ' of the buildings')


def sc_lot3(c, t):
    stage(c, t)
    t0 = C('d04', -0.3)
    lot(c, eo(pr(t, t0, 0.5)), gold=eo(pr(t, C('d05', 0.6), 0.9)), bgold=eo(pr(t, C('d05', 1.0), 0.9)), draw=eo(pr(t, t0, 1.0)))
    cap2(c, t, S_('d06', 0, 0.1), S_('d06', 1, 0.0), '', '20 years', ' at a time')
    cap2(c, t, S_('d06', 1, 0.2), S_('d06', 2, 0.0), 'on ', 'their', ' land')
    cap2(c, t, S_('d06', 2, 0.2), E_('d06', 0.7), 'by ', 'their', ' rules')


def sc_grid45(c, t):
    stage(c, t)
    t0 = C('z03', -0.3)
    for n in range(45):
        i, j = n // 9, n % 9
        u = eo(pr(t, t0 + 0.012 * n, 0.4))
        own = n < 2
        g = eo(pr(t, C('z03', 1.0), 0.6)) if own else 0.0
        other = 0.38 + 0.62 * eo(pr(t, C('z03b', 0.4) + 0.01 * n, 0.5)) if not own else 1.0
        bld2(c, 960 + (j - 4) * 190 + 14, 300 + i * 142, 0.5, u * other, wall=mix(CREAM, GOLD, g), fill=g, sign=False)
    cap2(c, t, C('z03', 0.9), C('z03b', 0.1), 'Run by McDonald’s itself: about ', '2,000')
    cap2(c, t, C('z03b', 0.4), E_('z03b', 0.7), 'Run by someone else: about ', '43,000')


def sc_keep(c, t):
    """the carton again: how much of each dollar McDonald's keeps, as fries left in the carton"""
    stage(c, t)
    t0 = C('z07', -0.3)
    back, front = carton_paths()
    ua = eo(pr(t, t0, 0.6))
    order = [14, 4, 15, 5, 13, 3, 16, 6, 12, 2, 17, 7, 11, 1, 18, 8, 10]      # centre first
    c.save()
    c.translate(CX, 590); c.scale(1.2, 1.2); c.translate(-CX, -590)
    c.drawPath(trim(back, 0, ua), P(CREAM, 0.55, stroke=5))
    for row in (0, 1):
        for i, f in enumerate(FR):
            if f['row'] != row:
                continue
            if i in order:
                k = order.index(i)
                on = eo(pr(t, C('z08', 2.2) + 0.08 * k, 0.4)) if k < 3 else eo(pr(t, C('z09', 1.6) + 0.07 * (k - 3), 0.4))
            else:
                on = 0.0
            a = ua * (0.16 + 0.84 * on)
            fry(c, f['bx'], CTOP + 70, f['ang'], f['ln'], a, 0.62 if row == 0 else 1.0)
    c.drawPath(front, P('#17130F', ua))
    c.drawPath(front, P(CREAM, 0.05 * ua))
    c.drawPath(trim(front, 0, ua), P(CREAM, 0.9, stroke=5))
    c.restore()
    cap2(c, t, C('z08', 2.0), C('z09', 0.2), 'Runs the restaurant itself: keeps about ', '15¢')
    cap2(c, t, C('z09', 1.5), E_('z09', 0.8), 'Collects rent and royalties: keeps about ', '84¢')


def sc_inside(c, t):
    """what the franchisee's money buys: the things inside, not the building or the ground"""
    stage(c, t)
    t0 = C('a07', -0.3)
    a = eo(pr(t, t0, 0.5))
    out = 1 - 0.68 * eo(pr(t, C('a10', 0.1), 0.6))          # walls and roof fall back
    gnd = 1 - 0.68 * eo(pr(t, S_('a10', 1, 0.0), 0.6))      # then the ground
    cx, base, s = 960, 760, 3.3
    c.save()
    c.translate(cx, base); c.scale(s, s)
    lw = 1.5
    c.drawLine(-230, 0, 230, 0, P(CREAM, 0.6 * a * gnd, stroke=lw))
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), P('#17130F', a))
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), P(CREAM, 0.9 * a * out, stroke=lw))
    r1 = mkpath([(-144, -62), (-118, -100), (118, -100), (144, -62)], True)
    c.drawPath(r1, P('#201a12', a)); c.drawPath(r1, P(CREAM, 0.9 * a * out, stroke=lw))
    r2 = mkpath([(-84, -100), (-70, -122), (70, -122), (84, -100)], True)
    c.drawPath(r2, P('#201a12', a)); c.drawPath(r2, P(CREAM, 0.9 * a * out, stroke=lw))

    def glow(tk):
        return eo(pr(t, tk, 0.45))
    # kitchen: a fryer with two baskets
    g = glow(S_('a07', 1, -0.05)) * a
    if g > 0:
        go = P(GOLD, g, stroke=lw)
        c.drawRect(skia.Rect.MakeLTRB(-112, -34, -62, -4), go)
        c.drawLine(-112, -24, -62, -24, go)
        for x in (-100, -80):
            c.drawRect(skia.Rect.MakeLTRB(x, -44, x + 12, -30), go)
            c.drawLine(x + 12, -40, x + 20, -48, go)
    # seating: a table and two stools
    g = glow(S_('a07', 2, -0.05)) * a
    if g > 0:
        go = P(GOLD, g, stroke=lw)
        c.drawLine(-12, -26, 36, -26, go); c.drawLine(12, -26, 12, -4, go); c.drawLine(2, -4, 22, -4, go)
        for x in (-28, 52):
            c.drawLine(x - 8, -16, x + 8, -16, go); c.drawLine(x, -16, x, -4, go)
    # signs: the pole sign outside
    g = glow(S_('a07', 3, -0.05)) * a
    if g > 0:
        go = P(GOLD, g, stroke=lw)
        c.drawLine(-178, 0, -178, -128, go)
        c.drawRoundRect(skia.Rect.MakeLTRB(-204, -172, -152, -128), 7, 7, P('#2A2110', g))
        c.drawRoundRect(skia.Rect.MakeLTRB(-204, -172, -152, -128), 7, 7, go)
    c.restore()
    cap2(c, t, S_('a07', 1, 0.0), C('a08', 0.2), 'You pay for the ', 'kitchen, the seating, the signs')
    cap2(c, t, C('a08', 0.5), C('a10', 0.0), 'For $1.47M or more, ', 'these are yours')
    cap2(c, t, C('a10', 0.2), E_('a10', 0.7), 'The building and the land ', 'are not')


GRID9 = [(960 + (j - 1) * 520 + 15, 340 + i * 262) for i in range(3) for j in range(3)]


def sc_grow(c, t):
    stage(c, t)
    t0 = C('c02', -0.3)
    order = [4, 3, 5, 1, 7, 0, 2, 6, 8]
    ts = [t0 + 0.1, S_('c02', 0, 0.75), S_('c02', 1, 0.2), S_('c02', 1, 0.3), S_('c02', 1, 0.4),
          S_('c02', 2, 0.15), S_('c02', 2, 0.25), S_('c02', 2, 0.35), S_('c02', 2, 0.45)]
    for n, tt_ in zip(order, ts):
        u = eo(pr(t, tt_, 0.4))
        x, y = GRID9[n]
        bld2(c, x, y + 14 * (1 - u), 1.12, u)
    cap2(c, t, C('c02b', 0.3), S_('c02b', 1, -0.1), 'The fixed costs of one restaurant, ', 'spread across nine')
    k = 'c02b'
    a1, a2, a3 = (eo(pr(t, S_(k, i, 0.0), 0.4)) for i in (1, 2, 3))
    out = 1 - eo(pr(t, E_(k, 0.3), 0.3))
    if a1 > 0 and out > 0:
        parts = [('one office', a1), ('   ·   one set of books', a2), ('   ·   one owner', a3)]
        wtot = sum(tw(p, F5, 40) for p, _ in parts)
        x = W / 2 - wtot / 2
        for p, a in parts:
            x += text(c, p, x, 1036, F5, 40, CREAM, 'l', 0.9 * a * out)


def sc_onenine(c, t):
    stage(c, t)
    t0 = C('d07', -0.3)
    for n in range(9):
        x, y = GRID9[n]
        tt_ = t0 + 0.1 if n == 4 else C('d08', 0.35) + 0.05 * n
        u = eo(pr(t, tt_, 0.4))
        bld2(c, x, y + 14 * (1 - u), 1.12, u)
    cap2(c, t, C('d07', 0.5), C('d08', 0.1), 'One restaurant: ', 'a job')
    cap2(c, t, C('d08', 0.5), E_('d08', 0.6), 'Nine restaurants: ', 'a business')


# ---------- photographs ----------
def sc_arch3(c, t):
    u = (t - 173.0) / 7.6
    z = lerp(1.08, 1.2, min(u, 1.45))
    photo_scene(c, t, 173.0, 180.0, 'arch_hq', z, z, (lerp(0.44, 0.4, min(u, 1.45)),) * 1 + (lerp(0.38, 0.36, min(u, 1.45)),), None, shade=0.4)


def sc_final(c, t):
    t0 = C('d10', -0.35)
    photo_scene(c, t, t0, DUR3, 'n_pylon', 1.0, 1.1, (0.5, 0.62), (0.5, 0.66), shade=0.7)
    a = eo(pr(t, E_('d11', 2.2), 0.9))
    if a > 0:
        text(c, 'The economics of owning a McDonald’s', W / 2, 968 + 10 * (1 - a), F6, 54, CREAM, 'c', a)
        u = eio(pr(t, E_('d11', 2.9), 0.8))
        if u > 0:
            c.drawLine(W / 2 - 70 * u, 1006, W / 2 + 70 * u, 1006, P(GOLD, 1.0, stroke=6, cap='butt'))


MARG = dict(z0=1.17, z1=1.24)      # the old slides have dark mounts: stay inside them
fB = lambda v: f'${v:.0f}B'
fB1 = lambda v: (f'${v:.1f}B' if v < 20 else f'${v:.0f}B')
fI = lambda v: f'{int(round(v)):,}'
fD = lambda v: f'${int(round(v / 1000) * 1000):,}'
fP1 = lambda v: f'{v:.1f}%'
fC = lambda v: f'{int(round(v))}¢'

SC = [
    (168.35, T2.sc_nightrest, 0),
    (173.0, sc_arch3, 0.5),
    # --- who wrote the rules
    (C('y03', -0.2), date_scene('1948', C('y03', -0.1)), 0.35),
    (C('y03', 2.3), P3('sanb2', C('y03', 2.3), C('y04', -0.1), 1.04, 1.12, (0.55, 0.45), (0.6, 0.42), 'San Bernardino, California'), 0.35),
    (C('y04', -0.15), numscene(C('y04', 0.9), [(C('y04', 1.0), S_('y04', 1, 1.2), 0, 15, fC)], [(S_('y04', 2, 0.0), 'for a hamburger at the brothers’ stand')], 340), 0.3),
    (C('y05', -0.2), date_scene('1955', C('y05', -0.1)), 0.3),
    (C('y05', 2.5), P3('mazusa1', C('y05', 2.5), C('y06', -0.1), place='Azusa, California', **MARG), 0.35),
    (C('y06', -0.15), P3('desp1', C('y06', -0.15), C('y07', -0.2), 1.03, 1.09, (0.42, 0.5), (0.4, 0.5), 'Des Plaines, Illinois'), 0),
    (C('y07', -0.2), numscene(S_('y07', 1, -0.1), [(S_('y07', 1, 0.0), S_('y07', 1, 0.9), 0, 1.9, fP1), (C('y09', 0.6), C('y09', 1.5), 1.9, 1.4, fP1)],
                              [(S_('y07', 1, 1.2), 'of each restaurant’s sales, for Kroc’s company'),
                               (C('y08', 0.5), 'half a percent of that goes back to the McDonald brothers'),
                               (C('y09', 1.6), 'left to run the entire company')], 320), 0.3),
    (C('y10', -0.2), P3('mcompton', C('y10', -0.2), C('y11', -0.2), place='Compton, California', **MARG), 0.35),
    (C('y11', -0.2), date_scene('1956', C('y11', 0.0)), 0.3),
    (S_('y11', 1, -0.25), name_scene('Harry J. Sonneborn', 'Kroc’s finance chief, later the first president of McDonald’s', S_('y11', 1, -0.1), S_('y11', 1, 1.1), 140), 0.3),
    (C('y13', -0.3), sc_lot1, 0.35),
    (C('y17', -0.25), numscene(C('y17', 1.6), [(C('y17', 1.7), C('y17', 2.8), 0, 2.7, lambda v: f'${v:.1f}M')], [(C('y17', 3.1), 'paid to the McDonald brothers, 1961')]), 0.3),
    (C('y18', -0.25), P3('downey2', C('y18', -0.25), C('z01', -0.4), 1.03, 1.11, (0.4, 0.45), (0.3, 0.42), 'Downey, California · the oldest McDonald’s still open'), 0.35),
    # --- the machine today
    (C('z01', -0.4), P3('tsq', C('z01', -0.4), C('z02', -0.2), 1.03, 1.1, (0.6, 0.45), (0.62, 0.45), 'Times Square, New York'), 0.4),
    (C('z02', -0.2), numscene(C('z02', 0.4), [(C('z02', 0.5), C('z02', 2.2), 0, 45356, fI)], [(C('z02', 2.5), 'McDonald’s restaurants worldwide, end of 2025')], 290), 0.3),
    (C('z03', -0.3), sc_grid45, 0.3),
    (C('z04', -0.2), numscene(C('z04', 1.5), [(C('z04', 1.6), C('z04', 3.0), 0, 139, fB1), (S_('z04', 1, 1.3), S_('z04', 1, 2.3), 139, 9.7, fB1)],
                              [(C('z04', 3.2), 'spent at McDonald’s restaurants worldwide in 2025'), (S_('z04', 1, 2.4), 'of it at restaurants McDonald’s runs itself')], 320), 0.3),
    (C('z05', -0.3), sc_lot2, 0.3),
    (C('z06', -0.2), numscene(C('z06', 0.5), [(C('z06', 0.6), C('z06', 1.6), 0, 8.2, fB1)], [(C('z06', 2.0), 'of land on McDonald’s books'), (S_('z06', 1, 0.3), 'at the price it paid, not today’s value')], 320), 0.3),
    (C('z07', -0.3), sc_keep, 0.3),
    (C('z10', -0.2), P3('libertyville', C('z10', -0.2), C('z12', -0.2), 1.03, 1.12, (0.45, 0.5), (0.42, 0.52), 'Libertyville, Illinois'), 0.35),
    (C('z12', -0.2), card_scene('What franchisees paid McDonald’s, 2025', [('Royalties', '$6.0B'), ('Rent', '$10.4B'), ('Initial fees', '$0.1B')], 1, C('z12', -0.2), C('z14', 0.5), ('Total', '$16.5B')), 0.3),
    (C('z15', -0.2), numscene(C('z15', 1.7), [(C('z15', 1.8), C('z15', 2.9), 0, 31, fB)], [(C('z15', 3.2), 'in rent franchisees already owe under existing leases'), (S_('z15', 1, 0.0), 'and that is the minimum')], 320), 0.3),
    (C('z16', -0.2), P3('msignla', C('z16', -0.2), C('r01', -0.2), place='Los Angeles, California', **MARG), 0.35),
    # --- one restaurant's lease
    (C('r01', -0.2), P3('ripon', C('r01', -0.2), C('r02', -0.2), 1.02, 1.06, (0.5, 0.55), None, 'Ripon, California'), 0.3),
    (C('r02', -0.2), numscene(C('r02', 3.6), [(C('r02', 3.7), C('r02', 5.2), 0, 570000, fD), (C('r03', 0.3), C('r03', 1.2), 570000, 47000, fD)],
                              [(C('r02', 5.4), 'a year to McDonald’s, from one restaurant'), (C('r03', 1.3), 'a month')], 280), 0.3),
    (C('r04', -0.2), P3('tehachapi', C('r04', -0.2), C('r05', -0.2), 1.02, 1.09, (0.5, 0.5), (0.55, 0.5), 'Tehachapi, California'), 0.35),
    (C('r05', -0.2), quote_scene(['“…rent and royalties to the Company', 'based upon a percent of sales', 'with minimum rent payments”'], 2, 'with minimum rent payments',
                                 'McDonald’s Corporation', 'annual report for 2025', C('r05', -0.1), S_('r05', 1, 1.2), S_('r05', 1, 1.9), 80), 0.3),
    (C('r06', -0.3), P3('manteca', C('r06', -0.3), C('w01', -0.3), 1.02, 1.1, (0.5, 0.5), (0.46, 0.5), 'Manteca, California'), 0.35),
    # --- why people still line up
    (C('w01', -0.3), P3('watertown1', C('w01', -0.3), C('w02', -0.2), 1.02, 1.08, (0.55, 0.45), (0.6, 0.42), 'Watertown, New York'), 0.4),
    (C('w02', -0.2), numscene(C('w03', 1.9), [(C('w03', 2.0), C('w03', 3.0), 0, 4.09, lambda v: f'${v:.2f}M')], [(C('w03', 3.2), 'average sales of a McDonald’s in the US, 2025')]), 0.3),
    (C('w04', -0.25), P3('wendys', C('w04', -0.25), C('w05', -0.2), 1.04, 1.08, (0.55, 0.6), None, 'Wendy’s · about $2.0M a restaurant'), 0.3),
    (C('w05', -0.2), P3('bk', C('w05', -0.2), C('w06', -0.2), 1.04, 1.08, (0.45, 0.5), None, 'Burger King · about $1.7M a restaurant'), 0),
    (C('w06', -0.2), numscene(S_('w06', 1, -0.1), [(S_('w06', 1, 0.0), S_('w06', 1, 0.6), 1, 2, lambda v: f'{v:.0f}×')], [(S_('w06', 1, 0.7), 'a McDonald’s sells about twice what a Wendy’s or a Burger King does')], 340), 0.3),
    (C('w06b', -0.2), numscene(C('w06b', 1.0), [(C('w06b', 1.1), C('w06b', 2.3), 0, 13706, fI)], [(C('w06b', 2.5), 'McDonald’s restaurants in the United States, 2025')], 300), 0.3),
    (C('w07', -0.2), P3('cfa', C('w07', -0.2), C('w08', -0.2), 1.03, 1.09, (0.5, 0.45), None, 'Chick-fil-A · about $7.7M a restaurant (estimate)'), 0.3),
    (C('w08', -0.2), P3('macclenny', C('w08', -0.2), C('a01', -0.3), 1.04, 1.16, (0.5, 0.5), (0.42, 0.52), 'Macclenny, Florida'), 0.35),
    # --- getting the keys
    (C('a01', -0.3), P3('pico', C('a01', -0.3), C('a03', -0.2), 1.02, 1.1, (0.5, 0.5), (0.55, 0.5), 'Santa Monica, California'), 0.4),
    (C('a03', -0.2), numscene(C('a03', 0.5), [(C('a03', 0.6), C('a03', 1.4), 0, 500000, fD)], [(C('a03', 1.5), 'in cash that isn’t borrowed')], 280), 0.3),
    (C('a04', -0.2), numscene(S_('a04', 1, 0.9), [(S_('a04', 1, 1.0), S_('a04', 1, 1.8), 0, 18, lambda v: f'12–{max(12, int(round(v)))}')], [(S_('a04', 1, 2.0), 'months of training in a restaurant, by McDonald’s own account')], 320), 0.3),
    (C('a05', -0.2), P3('hu1', C('a05', -0.2), C('a06', -0.2), 1.02, 1.08, (0.5, 0.5), (0.45, 0.5), 'Hamburger University, Chicago'), 0.35),
    (C('a06', -0.2), P3('newbuild', C('a06', -0.2), C('a07', -0.3), 1.06, 1.14, (0.5, 0.35), (0.5, 0.33), 'Colorado Springs, Colorado'), 0),
    (C('a07', -0.3), sc_inside, 0.35),
    (C('a11', -0.2), P3('salida', C('a11', -0.2), C('a12', -0.2), 1.02, 1.1, (0.5, 0.5), (0.5, 0.55), 'Salida, California'), 0.35),
    (C('a12', -0.2), P3('keystone', C('a12', -0.2), C('a13', -0.25), 1.02, 1.08, (0.55, 0.5), (0.6, 0.5), 'Keystone Heights, Florida'), 0),
    (C('a13', -0.25), numscene(S_('a13', 1, 0.25), [(S_('a13', 1, 0.3), S_('a13', 1, 0.9), 0, 20, fI)], [(S_('a13', 1, 1.1), 'years: the term of a McDonald’s franchise')], 340), 0.3),
    # --- the rules can change
    (C('b01', -0.3), P3('mspring', C('b01', -0.3), C('b02', -0.2), place='Spring Valley, Illinois', **MARG), 0.4),
    (C('b02', -0.2), date_scene('2018', C('b02', 0.0)), 0.3),
    (S_('b02', 1, -0.3), P3('watertown2', S_('b02', 1, -0.3), C('b04', -0.3), 1.02, 1.12, (0.6, 0.45), (0.66, 0.42), 'Watertown, New York'), 0.35),
    (C('b04', -0.3), numscene(C('b04', 1.2), [(C('b04', 1.3), C('b04', 2.2), 0, 160, lambda v: f'${v:.0f}K'), (C('b04', 2.9), C('b04', 3.8), 160, 750, lambda v: f'$160K – ${v:.0f}K')],
                              [(C('b04', 4.0), 'for one remodel, by McDonald’s own estimate in 2018')], 210), 0.3),
    (C('b05', -0.3), P3('rebuild', C('b05', -0.3), C('b06', -0.2), 1.02, 1.1, (0.5, 0.45), (0.56, 0.42)), 0.35),
    (C('b06', -0.2), numscene(C('b06', 1.0), [(C('b06', 1.1), C('b06', 1.9), 0, 400, fI)], [(C('b06', 2.1), 'owners formed the National Owners Association, autumn 2018')], 340), 0.3),
    (C('b07', -0.2), date_scene('January 2019', C('b07', 0.0), size=200), 0.3),
    (C('b08', -0.3), quote_scene(['“…stop everything that is not', 'currently in the works.”'], 0, 'stop everything', 'National Owners Association', 'email to its members, January 2019',
                                 C('b08', -0.2), C('b08', 0.3), C('b08', 1.4), 92), 0.3),
    (C('b09', -0.2), date_scene('2022', C('b09', 0.0)), 0.3),
    (C('b10', -0.25), quote_scene(['“…receiving a new franchise term', 'is earned, not given.”'], 1, 'earned, not given', 'Joe Erlinger', 'President, McDonald’s USA · message to franchisees, June 2022',
                                  C('b11', -0.15), C('b11', 1.6), C('b10', 0.1), 92), 0.3),
    (C('b12', -0.2), numscene(C('b12', 2.9), [(C('b12', 2.9), C('b12', 3.0), 4, 4, fI and (lambda v: f'{v:.0f}%')), (C('b12', 3.7), C('b12', 4.2), 4, 5, lambda v: f'{v:.0f}%')],
                              [(C('b12', 3.3), 'royalty on new McDonald’s restaurants, from 2024'), (C('b13', 0.2), 'the first increase in nearly 30 years')], 340), 0.3),
    (C('b14', -0.25), P3('burrridge', C('b14', -0.25), S_('b14', 1, -0.2), 1.03, 1.09, (0.45, 0.5), None, 'Burr Ridge, Illinois'), 0.35),
    (S_('b14', 1, -0.2), numscene(S_('b14', 1, 0.2), [(S_('b14', 1, 0.2), S_('b14', 1, 0.3), 1, 1, lambda v: '$1M+')], [(S_('b14', 1, 1.6), 'per restaurant, on average, for the 2026 upgrade')], 320), 0.3),
    (C('b15', -0.2), numscene(C('b15', 1.8), [(C('b15', 1.9), C('b15', 2.9), 0, 8.5, lambda v: f'${v:.1f}B')], [(C('b15', 3.1), 'promised to franchisees through 2036'), (C('b16', 0.1), 'part of it as rent relief')], 320), 0.3),
    (C('b17', -0.25), P3('rotterdam', C('b17', -0.25), C('c01', -0.3), 1.03, 1.12, (0.35, 0.4), (0.3, 0.38), 'Rotterdam, New York'), 0.35),
    # --- the top of the ladder
    (C('c01', -0.3), P3('jax', C('c01', -0.3), C('c02', -0.3), 1.05, 1.12, (0.5, 0.55), None, 'Jacksonville, Florida'), 0.4),
    (C('c02', -0.3), sc_grow, 0.3),
    (C('c03', -0.3), P3('paulista', C('c03', -0.3), C('c04', -0.25), 1.03, 1.1, (0.5, 0.35), (0.5, 0.32), 'S\u00e3o Paulo, Brazil'), 0.35),
    (C('c04', -0.25), name_scene('Arcos Dorados', 'Spanish for golden arches', C('c04', -0.1), S_('c04', 1, 0.0)), 0.3),
    (C('c05', -0.2), P3('haedo', C('c05', -0.2), C('c06', -0.2), 1.03, 1.08, (0.5, 0.5), None, 'Haedo, Argentina'), 0.3),
    (C('c06', -0.2), numscene(C('c06', 0.1), [(C('c06', 0.2), C('c06', 1.5), 0, 2520, fI)], [(C('c06', 1.8), 'restaurants in 21 countries and territories, end of 2025')], 320), 0.3),
    (C('c07', -0.25), P3('nyse', C('c07', -0.25), C('c08', -0.2), 1.03, 1.1, (0.5, 0.4), (0.5, 0.36), 'New York Stock Exchange'), 0.3),
    (C('c08', -0.2), numscene(C('c08', 2.3), [(C('c08', 2.4), C('c08', 3.6), 0, 273, lambda v: f'${v:.0f}M')], [(C('c08', 3.9), 'in royalties from Arcos Dorados to McDonald’s, 2025')], 320), 0.3),
    (C('c09', -0.3), P3('mequi', C('c09', -0.3), C('d01', -0.3), 1.0, 1.06, (0.4, 0.5), (0.36, 0.5), 'M\u00e9qui 1000, S\u00e3o Paulo'), 0.35),
    # --- the answer
    (C('d01', -0.3), P3('downey1', C('d01', -0.3), C('d03', -0.2), 1.03, 1.1, (0.45, 0.5), (0.4, 0.5), 'Downey, California'), 0.4),
    (C('d03', -0.2), numscene(C('d03', 0.0), [(C('d03', 0.05), C('d03', 0.9), 0, 4.06, lambda v: f'${v:.2f}M'), (S_('d03', 1, 0.3), S_('d03', 1, 1.0), 0, 11, fC)],
                              [(C('d03', 0.9), 'in sales'), (S_('d03', 1, 1.1), 'of each dollar, for the owner')], 320), 0.3),
    (S_('d03', 2, -0.2), P3('welcome', S_('d03', 2, -0.2), C('d04', -0.3), 1.03, 1.1, (0.45, 0.55), None), 0.3),
    (C('d04', -0.3), sc_lot3, 0.35),
    (C('d07', -0.3), sc_onenine, 0.3),
    (C('d09', -0.25), numscene(C('d09', 1.8), [(C('d09', 1.9), C('d09', 3.0), 0, 8.56, lambda v: f'${v:.2f}B')], [(C('d09', 3.3), 'McDonald’s net profit, 2025'), (S_('d09', 1, 0.2), 'while running about 5% of its restaurants itself')], 320), 0.3),
    (C('d10', -0.35), sc_final, 0.5),
]
SC.sort(key=lambda s: s[0])


def draw(c, t):
    idx = 0
    for i, (s, fn, xf) in enumerate(SC):
        if t >= s:
            idx = i
    s, fn, xf = SC[idx]
    if xf > 0 and t < s + xf and idx > 0:
        SC[idx - 1][1](c, t)
        c.saveLayerAlpha(None, int(255 * eio((t - s) / xf)))
        fn(c, t)
        c.restore()
    else:
        fn(c, t)
    if t > DUR3 - 1.7:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', eio(pr(t, DUR3 - 1.7, 1.5))))
    finish(c, t)


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'stills':
        ts = [float(x) for x in sys.argv[2].split(',')]
        stills(draw, ts, f'{ROOT}/frames/t3', 0.5, f'{ROOT}/frames/t3_sheet_{sys.argv[3]}.jpg', cols=int(sys.argv[4]) if len(sys.argv) > 4 else 4)
    elif cmd == 'render':
        a, b = float(sys.argv[2]), float(sys.argv[3])
        sys.exit(render(draw, sys.argv[4], a, b, 1.0))
    elif cmd == 'list':
        for s, fn, xf in SC:
            print(round(s, 2), getattr(fn, '__name__', '?'))
