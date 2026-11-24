"""Drawings made for the Chick-fil-A film (built on house.py). Each returns a scene function fn(c, t)."""
import math
import skia
import house as Hs
from house import *

RED = '#E51636'


def A():
    return Hs.ACC


def AT():
    return Hs.ACC_T


def label(c, s, x, y, size=30, a=1.0, col_=None, align='c', fnt=F5):
    if a > 0:
        text(c, s, x, y, fnt, size, col_ or CREAM, align, a)


# ---------- 1 in 500 ----------
def dots_scene(t0, steps, caps, foot=None):
    """500 dots. steps: list of (t, kind) with kind 'one' (one dot in the accent, the rest dim) or 'some' (17 dots bright)
    or 'all'. caps: caption tuples for cap()."""
    cols, rows = 25, 20
    gx, gy = 46, 36
    x0 = W / 2 - (cols - 1) * gx / 2
    y0 = 150
    ONE = 7 * cols + 16
    SOME = set((i * 29 + 3) % 500 for i in range(17))

    def fn(c, t):
        stage(c, t)
        a_in = eo(pr(t, t0, 0.6))
        one = some = 0.0
        for (ts, kind) in steps:
            u = eo(pr(t, ts, 0.7))
            if kind == 'one':
                one, some = u, some * (1 - u)
            elif kind == 'some':
                some, one = u, one * (1 - u)
            elif kind == 'all':
                one *= (1 - u); some *= (1 - u)
        for j in range(rows):
            for i in range(cols):
                k = j * cols + i
                ap = eo(pr(t, t0 + 0.0016 * k, 0.35)) * a_in
                x, y = x0 + i * gx, y0 + j * gy
                if k == ONE and one > 0:
                    c.drawCircle(x, y, 7 + 9 * one, P(mix(CREAM, A(), one), ap))
                    c.drawCircle(x, y, 7 + 9 * one + 9, P(A(), 0.5 * one * ap, stroke=3))
                elif k in SOME and some > 0:
                    c.drawCircle(x, y, 7 + 3 * some, P(CREAM, ap * (0.55 + 0.45 * some)))
                else:
                    c.drawCircle(x, y, 7, P(CREAM, ap * (0.55 - 0.33 * max(one, some))))
        for cp in caps:
            cap(c, t, *cp, y=930)
        if foot:
            note(c, t, foot[1], foot[0], 1000)
    fn.__name__ = 'dots'
    return fn


# ---------- the plot of land, lighting up part by part ----------
def lot_parts(t0, t_land, t_bld, t_kit, caps, t_draw=None, foot=None):
    def fn(c, t):
        stage(c, t)
        lot(c, eo(pr(t, t0, 0.5)), gold=eo(pr(t, t_land, 0.7)) if t_land else 0.0, bgold=eo(pr(t, t_bld, 0.7)) if t_bld else 0.0,
            draw=eo(pr(t, t_draw or t0, 1.0)), kit=eo(pr(t, t_kit, 0.6)) if t_kit else 0.0, oy=700)
        for cp in caps:
            cap(c, t, *cp)
        if foot:
            note(c, t, foot[1], foot[0], 1000)
    fn.__name__ = 'lot'
    return fn


def two_lots(t0, left, right, caps, lhead='McDonald’s', rhead='Chick-fil-A', rows_l=(), rows_r=(), foot=None, oy=560):
    """two deals side by side. left/right: dict(land=t or None, bld=t or None, kit=t or None, t=appear).
    rows_l / rows_r: (text, t_in, accent?) lines listed under each lot"""
    def one(c, t, d, ox):
        a = eo(pr(t, d.get('t', t0), 0.5))
        lot(c, a, gold=eo(pr(t, d['land'], 0.7)) if d.get('land') else 0.0, bgold=eo(pr(t, d['bld'], 0.7)) if d.get('bld') else 0.0,
            kit=eo(pr(t, d['kit'], 0.6)) if d.get('kit') else 0.0, draw=eo(pr(t, d.get('t', t0), 1.0)), ox=ox, oy=oy, s=0.62)

    def fn(c, t):
        stage(c, t)
        for d, ox, head, rows in ((left, 520, lhead, rows_l), (right, 1400, rhead, rows_r)):
            one(c, t, d, ox)
            ha = eo(pr(t, d.get('t', t0) + 0.1, 0.5))
            label(c, head, ox, oy - 376, 54, ha, None, 'c', F6)
            for i, r in enumerate(rows):
                ra = eo(pr(t, r[1], 0.45))
                label(c, r[0], ox, oy + 184 + i * 60 + 8 * (1 - ra), 40, ra * (1.0 if len(r) > 2 and r[2] else 0.88),
                      AT() if len(r) > 2 and r[2] else CREAM, 'c', F6 if len(r) > 2 and r[2] else F4)
        for cp in caps:
            cap(c, t, *cp)
        if foot:
            note(c, t, foot[1], foot[0], 1000)
    fn.__name__ = 'two_lots'
    return fn


def near_scene(t0, t_new, caps):
    """one restaurant, then a second one opening down the road"""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        c.drawLine(180, 742, 180 + 1560 * eo(pr(t, t0, 0.9)), 742, P(CREAM, 0.5 * a, stroke=4))
        for i in range(18):
            xx = 220 + i * 86
            c.drawLine(xx, 790, xx + 44, 790, P(CREAM, 0.22 * a * eo(pr(t, t0 + 0.03 * i, 0.4)), stroke=4))
        bld(c, 640, 740, 1.9, a, roof=CREAM)
        label(c, 'yours', 640, 850, 34, a * 0.8)
        u = pop(t, t_new, 0.5)
        if u > 0:
            bld(c, 1330, 740, 1.9 * (0.6 + 0.4 * min(u, 1.0)), min(u, 1.0), wall=A(), fill=1.0)
            label(c, 'head office’s new one', 1330, 850, 34, eo(pr(t, t_new + 0.2, 0.5)), AT())
        for cp in caps:
            cap(c, t, *cp)
    fn.__name__ = 'near'
    return fn


# ---------- the split of one average restaurant's sales ----------
def split_scene(T):
    """T: dict of times: bar, costs, left, n183, fee, n137, rest, halves, cfa_half, op_half, totals, t_ho, t_op, seven, end"""
    X0, BW = 210, 1500
    Y1, H1 = 250, 110
    Y2, H2 = 610, 140

    def fn(c, t):
        stage(c, t)
        up = 1 - eo(pr(t, T['totals'] - 0.2, 0.6))          # the upper bar steps back when the totals come
        a1 = eo(pr(t, T['bar'], 0.4))
        g = eo(pr(t, T['bar'], 1.1))
        dim = eo(pr(t, T['costs'], 0.9))
        # upper bar: all sales
        ua = a1 * (0.25 + 0.75 * up)
        c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y1, BW * 0.8 * g, H1), 8, 8, P(CREAM, ua * (0.92 - 0.72 * dim)))
        if g > 0.8:
            gg = (g - 0.8) / 0.2
            c.drawRoundRect(skia.Rect.MakeXYWH(X0 + BW * 0.8 + 6, Y1, (BW * 0.2 - 6) * gg, H1), 8, 8, P(CREAM, ua * 0.95))
        label(c, 'Sales of the average free-standing restaurant, 2025', X0, Y1 - 92, 34, a1 * 0.7 * up, None, 'l', F4)
        label(c, '$9.16M', X0, Y1 - 26, 60, a1 * up, None, 'l', F7)
        ca = eo(pr(t, T['costs'] + 0.3, 0.6)) * up
        label(c, 'food, wages, rent and everything else', X0 + BW * 0.4, Y1 + H1 / 2 + 13, 38, ca * 0.9, INK, 'c', F5)
        la = eo(pr(t, T['left'], 0.6)) * up
        label(c, '20¢ of every dollar left', X0 + BW, Y1 - 26, 38, la, None, 'r', F6)
        label(c, 'our assumption', X0 + BW, Y1 + H1 + 44, 30, eo(pr(t, T['assume'], 0.6)) * up * 0.6, None, 'r', F4)
        # connectors and the lower bar: the 20 cents, enlarged
        a2 = eo(pr(t, T['n183'] - 0.5, 0.6))
        if a2 > 0:
            for (xa, xb) in ((X0 + BW * 0.8 + 6, X0), (X0 + BW, X0 + BW)):
                c.drawLine(xa, Y1 + H1 + 8, lerp(xa, xb, a2), lerp(Y1 + H1 + 8, Y2 - 10, a2), P(CREAM, 0.28 * a2 * up, stroke=3))
            fee = eo(pr(t, T['fee'], 0.8))
            hv = eo(pr(t, T['halves'], 0.6))
            ch = eo(pr(t, T['cfa_half'], 0.5))
            # base: the whole 1.83M in cream
            c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y2, BW * a2, H2), 10, 10, P(CREAM, 0.95 * a2))
            if fee > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y2, BW * 0.75 * fee, H2), 10, 10, P(A(), 1.0))
            if hv > 0:      # the cut between the two halves, and head office's half in the accent
                xm = X0 + BW * 0.875
                if ch > 0:
                    c.drawRect(skia.Rect.MakeXYWH(X0 + BW * 0.75 - 4, Y2, BW * 0.125 * ch + 4, H2), P(A(), 1.0))
                c.drawRect(skia.Rect.MakeXYWH(xm - 4, Y2 - 14 * hv, 8, H2 + 28 * hv), P('#15120F', hv))
                c.drawRect(skia.Rect.MakeXYWH(X0 + BW * 0.75 - 3, Y2, 6, H2), P('#15120F', hv * (1 - 0.6 * ch)))
            tt = 1 - eo(pr(t, T['totals'] - 0.2, 0.5))
            label(c, 'Left after costs: $1.83M', X0, Y2 - 28, 50, a2 * tt * eo(pr(t, T['n183'], 0.5)), None, 'l', F6)
            fa = eo(pr(t, T['n137'], 0.5)) * tt
            label(c, '15% of sales, to Chick-fil-A: $1.37M', X0 + BW * 0.375, Y2 + H2 / 2 + 16, 46, fa, CREAM, 'c', F6)
            ra = eo(pr(t, T['rest'], 0.5)) * (1 - hv)
            label(c, '$458,000', X0 + BW * 0.875, Y2 + H2 + 58, 48, ra, None, 'c', F6)
            oa = eo(pr(t, T['op_half'], 0.5)) * tt
            label(c, '$229,000', X0 + BW * 0.8125 - 12, Y2 + H2 + 56, 40, ch * tt, AT(), 'c', F6)
            label(c, 'Chick-fil-A', X0 + BW * 0.8125 - 12, Y2 + H2 + 98, 30, ch * tt * 0.8, AT(), 'c', F4)
            label(c, '$229,000', X0 + BW * 0.9375 + 12, Y2 + H2 + 56, 40, oa, None, 'c', F6)
            label(c, 'operator', X0 + BW * 0.9375 + 12, Y2 + H2 + 98, 30, oa * 0.8, None, 'c', F4)
            # totals
            ho = eo(pr(t, T['t_ho'], 0.5))
            op = eo(pr(t, T['t_op'], 0.5))
            if ho > 0:
                label(c, 'Head office', X0, Y2 - 150 + 10 * (1 - ho), 34, ho * 0.8, AT(), 'l', F5)
                label(c, '$1.6M, plus the rent', X0, Y2 - 80 + 10 * (1 - ho), 76, ho, AT(), 'l', F7)
            if op > 0:
                label(c, 'The operator', X0 + BW, Y2 - 150 + 10 * (1 - op), 34, op * 0.8, None, 'r', F5)
                label(c, '$229,000', X0 + BW, Y2 - 80 + 10 * (1 - op), 76, op, None, 'r', F7)
        cap(c, t, T['seven'], T['end'], 'For every $1 the operator takes home, head office takes ', '$7', y=940)
        note(c, t, 'An example, not a disclosure: Chick-fil-A does not publish restaurant profits. The 20% is our assumption; the rest is arithmetic.',
             T['assume'] + 0.6, 1048)
    fn.__name__ = 'split'
    return fn


# ---------- the term of the agreement ----------
def term_scene(T):
    """T: t0, dec, renew, notice, reason, sameday, mcd, end"""
    X0, CW, N = 330, 70, 20
    YA, YB, BH = 330, 600, 104

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, T['t0'], 0.5))
        label(c, 'Chick-fil-A', X0 - 30, YA + 66, 40, a, AT(), 'r', F6)
        # year ticks
        for i in range(N + 1):
            x = X0 + i * CW
            c.drawLine(x, YA + BH + 14, x, YA + BH + 26, P(CREAM, 0.3 * a, stroke=2))
        label(c, 'years', X0 + N * CW + 16, YA + BH + 32, 24, a * 0.5, None, 'l', F4)
        for i in (1, 5, 10, 15, 20):
            label(c, str(i), X0 + (i - 0.5) * CW, YA + BH + 52, 24, a * 0.5, None, 'c', F4)
        # first agreement: signed part-way through the year, ends 31 December
        u = eo(pr(t, T['t0'] + 0.3, 1.2))
        xs = X0 + 0.35 * CW
        c.drawRoundRect(skia.Rect.MakeXYWH(xs, YA, (CW - 0.35 * CW - 5) * u, BH), 6, 6, P(A(), a))
        da = eo(pr(t, T['dec'], 0.5))
        if da > 0:
            c.drawLine(X0 + CW - 2, YA - 46, X0 + CW - 2, YA + BH + 8, P(CREAM, da, stroke=3))
            label(c, 'ends 31 December, the year you sign', X0 + CW + 14, YA - 22, 38, da * (1 - eo(pr(t, T['renew'] + 0.6, 0.5))), None, 'l', F5)
        # renewals, one year at a time
        for i in range(1, N):
            ra = eo(pr(t, T['renew'] + 0.07 * i, 0.4))
            if ra > 0:
                r = skia.Rect.MakeXYWH(X0 + i * CW + 3, YA, CW - 8, BH)
                c.drawRoundRect(r, 6, 6, P(A(), 0.16 * ra))
                p = P(A(), 0.9 * ra, stroke=3)
                p.setPathEffect(skia.DashPathEffect.Make([9, 7], 0))
                c.drawRoundRect(r, 6, 6, p)
        label(c, 'then renewed 1 year at a time', X0 + CW + 14, YA - 22, 38,
              eo(pr(t, T['renew'] + 0.8, 0.5)), None, 'l', F5)
        # McDonald's: one bar of 20 years
        ma = eo(pr(t, T['mcd'], 0.5))
        if ma > 0:
            label(c, 'McDonald’s', X0 - 30, YB + 66, 40, ma, None, 'r', F6)
            c.drawRoundRect(skia.Rect.MakeXYWH(X0, YB, (N * CW - 5) * eo(pr(t, T['mcd'], 1.2)), BH), 6, 6, P(CREAM, 0.92 * ma))
            label(c, 'one franchise: 20 years', X0 + 28, YB + 66, 40, eo(pr(t, T['mcd'] + 0.8, 0.5)), INK, 'l', F6)
        cap(c, t, T['notice'], T['reason'] - 0.1, 'either side can end it with ', '30 days’ notice', y=880)
        cap(c, t, T['reason'], T['sameday'] - 0.1, 'Chick-fil-A ', 'does not need a reason', y=880)
        cap(c, t, T['sameday'] + 0.4, T['mcd'] - 0.2, 'or the same day, for ', '$1,000', ' or a formula amount, whichever is greater', y=880)
        note(c, t, 'Chick-fil-A franchise disclosure document (2024), Item 17', T['dec'] + 0.5, 1048)
    fn.__name__ = 'term'
    return fn


# ---------- the week ----------
DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']


def week_scene(t0, t_sun, caps, mode='closed', sub6=None, foot=None):
    """seven days; Sunday goes dark at t_sun (mode 'closed') or is ringed in the accent (mode 'gift')"""
    CW, G = 190, 22
    X0 = W / 2 - (7 * CW + 6 * G) / 2
    Y, CH = 400, 230

    def fn(c, t):
        stage(c, t)
        for i, d in enumerate(DAYS):
            a = eo(pr(t, t0 + 0.07 * i, 0.45))
            if a <= 0:
                continue
            x = X0 + i * (CW + G)
            r = skia.Rect.MakeXYWH(x, Y + 14 * (1 - a), CW, CH)
            if i < 6:
                c.drawRoundRect(r, 14, 14, P(CREAM, 0.94 * a))
                label(c, d, x + CW / 2, Y + 70, 40, a, INK, 'c', F6)
                if sub6:
                    label(c, sub6, x + CW / 2, Y + 150, 30, a * eo(pr(t, t0 + 0.6, 0.5)) * 0.75, INK, 'c', F5)
            else:
                u = eo(pr(t, t_sun, 0.7))
                if mode == 'closed':
                    c.drawRoundRect(r, 14, 14, P(CREAM, 0.94 * a * (1 - u)))
                    c.drawRoundRect(r, 14, 14, P(A(), a * u, stroke=5))
                    label(c, d, x + CW / 2, Y + 70, 40, a, mix(INK, CREAM, u), 'c', F6)
                    label(c, sub6 or '', x + CW / 2, Y + 150, 30, a * (1 - u) * 0.75, INK, 'c', F5)
                    label(c, 'closed', x + CW / 2, Y + 150, 34, a * u, AT(), 'c', F6)
                else:
                    c.drawRoundRect(r, 14, 14, P(A(), 0.22 * a))
                    c.drawRoundRect(r, 14, 14, P(A(), a, stroke=5))
                    label(c, d, x + CW / 2, Y + 70, 40, a, CREAM, 'c', F6)
                    label(c, 'off', x + CW / 2, Y + 150, 34, a * u, AT(), 'c', F6)
        for cp in caps:
            cap(c, t, *cp, y=800)
        if foot:
            note(c, t, foot[1], foot[0], 1000)
    fn.__name__ = 'week'
    return fn


# ---------- chains: sales against restaurants ----------
def chains_scene(T):
    """T: t0, sales (McDonald's, Starbucks, Chick-fil-A), n_mcd, n_sbux, n_cfa, pop"""
    rows = [('McDonald’s', 55.061, 13706), ('Starbucks', 30.250, 16860), ('Chick-fil-A', 23.918, 3287), ('Popeyes', 5.698, 3196)]
    XL, XA, XB, BW, BN = 420, 450, 1180, 470, 450
    Y0, RH = 270, 170

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, T['t0'], 0.5))
        label(c, 'Sales in the US, 2025', XA, Y0 - 60, 30, a * 0.7, None, 'l', F4)
        label(c, 'Restaurants in the US', XB, Y0 - 60, 30, eo(pr(t, T['n_mcd'] - 0.3, 0.5)) * 0.7, None, 'l', F4)
        tin = [T['t0'] + 0.2, T['t0'] + 0.5, T['t0'] + 0.8, T['pop']]
        tn = [T['n_mcd'], T['n_sbux'], T['n_cfa'], T['pop'] + 0.3]
        for i, (nm, s, n) in enumerate(rows):
            y = Y0 + i * RH
            ra = eo(pr(t, tin[i], 0.5))
            hot = nm == 'Chick-fil-A'
            label(c, nm, XL, y + 52, 46, ra, AT() if hot else CREAM, 'r', F6)
            u = eo(pr(t, tin[i], 1.0))
            c.drawRoundRect(skia.Rect.MakeXYWH(XA, y, BW * s / 55.061 * u, 76), 6, 6, P(A() if hot else CREAM, ra * (1.0 if hot else 0.9)))
            label(c, f'${s:.1f}B', XA + BW * s / 55.061 * u + 18, y + 52, 42, ra, None, 'l', F6)
            na = eo(pr(t, tn[i], 0.5))
            v = eo(pr(t, tn[i], 1.0))
            if na > 0:
                r = skia.Rect.MakeXYWH(XB, y, BN * n / 16860 * v, 76)
                c.drawRoundRect(r, 6, 6, P(A() if hot else CREAM, 0.18 * na))
                c.drawRoundRect(r, 6, 6, P(A() if hot else CREAM, na, stroke=4))
                label(c, f'{int(n * v):,}', XB + BN * n / 16860 * v + 18, y + 52, 42, na, None, 'l', F6)
        note(c, t, 'QSR 50, 2026 edition (2025 figures)', T['t0'] + 1.0, 1040)
    fn.__name__ = 'chains'
    return fn


# ---------- five restaurants, slowest to busiest ----------
RANGE = [(170, 0.72), (425, 1.02), (750, 1.2), (1125, 1.38), (1610, 1.8)]


def range_scene(T):
    """T: t0, top, low, third_hi, third_lo, half, end"""
    def fn(c, t):
        stage(c, t)
        base = 720
        c.drawLine(120, base + 2, 120 + 1680 * eo(pr(t, T['t0'], 0.8)), base + 2, P(CREAM, 0.35, stroke=3))
        hi = eo(pr(t, T['top'], 0.6)) * (1 - eo(pr(t, T['low'] - 0.2, 0.4)))
        lo = eo(pr(t, T['low'], 0.6)) * (1 - eo(pr(t, T['third_hi'] - 0.2, 0.4)))
        th = eo(pr(t, T['third_hi'], 0.6)) * (1 - eo(pr(t, T['half'] - 0.2, 0.4)))
        tl = eo(pr(t, T['third_lo'], 0.6)) * (1 - eo(pr(t, T['half'] - 0.2, 0.4)))
        hf = eo(pr(t, T['half'], 0.6))
        for i, (x, s) in enumerate(RANGE):
            a = eo(pr(t, T['t0'] + 0.12 * i, 0.5))
            w = 0.0
            if i == 4:
                w = max(hi, th, 0.0)
            if i == 0:
                w = max(w, lo, tl)
            if i == 1:
                w = max(w, tl * 0.0)
            if i >= 3:
                w = max(w, hf if i >= 3 else 0)
            bld(c, x, base, s, a, wall=mix(CREAM, A(), w), roof=mix(CREAM, A(), 0.35 + 0.65 * w), fill=w, sign=False)
        label(c, 'slowest', RANGE[0][0], base + 60, 28, eo(pr(t, T['t0'] + 0.6, 0.5)) * 0.6)
        label(c, 'busiest', RANGE[4][0], base + 60, 28, eo(pr(t, T['t0'] + 0.6, 0.5)) * 0.6)
        if hi > 0:
            label(c, '$20,048,032', RANGE[4][0] - 60, 400, 72, hi, AT(), 'c', F7)
        if lo > 0:
            label(c, '$1,658,209', RANGE[0][0] + 90, 520, 72, lo, AT(), 'c', F7)
        cap(c, t, T['top'], T['low'] - 0.2, 'the busiest free-standing Chick-fil-A, 2025: ', 'just over $20 million', y=930)
        cap(c, t, T['low'], T['third_hi'] - 0.2, 'the slowest: ', '$1.66 million', y=930)
        cap(c, t, T['third_hi'], T['third_lo'] - 0.1, 'a third sold more than ', '$10 million', y=930)
        cap(c, t, T['third_lo'], T['half'] - 0.2, 'a third sold less than ', '$8.2 million', y=930)
        cap(c, t, T['half'], T['end'], '', '49%', ' reached the average of $9.16 million', y=930)
        note(c, t, 'Franchise disclosure document, 2026, Item 19: 2,302 free-standing restaurants open all of 2025', T['top'] + 0.4, 1010)
    fn.__name__ = 'range'
    return fn


# ---------- three generations ----------
def three_scene(names):
    """names: (name, line, t_in)"""
    xs = [400, 960, 1520]

    def fn(c, t):
        stage(c, t)
        for i, (nm, ln, ti) in enumerate(names):
            a = eo(pr(t, ti, 0.5))
            if a <= 0:
                continue
            if i > 0:
                u = eo(pr(t, ti - 0.15, 0.5))
                c.drawLine(xs[i - 1] + 250, 520, xs[i - 1] + 250 + (xs[i] - xs[i - 1] - 500) * u, 520, P(A(), a, stroke=5))
            label(c, nm, xs[i], 545 + 10 * (1 - a), 76, a, None, 'c', F7)
            label(c, ln, xs[i], 615 + 10 * (1 - a), 32, a * 0.7, None, 'c', F4)
    fn.__name__ = 'three'
    return fn


# ---------- cents of every dollar that reach the company ----------
def capture_scene(T):
    """T: t0, spent, booked, c43, mcd, end"""
    X0, BW = 330, 1380
    YA, YB, BH = 360, 640, 96

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, T['t0'], 0.5))
        label(c, 'Chick-fil-A, United States, 2025', X0, YA - 30, 32, a * 0.8, None, 'l', F5)
        u = eo(pr(t, T['spent'], 1.0))
        r = skia.Rect.MakeXYWH(X0, YA, BW * u, BH)
        c.drawRoundRect(r, 8, 8, P(CREAM, 0.16 * a))
        c.drawRoundRect(r, 8, 8, P(CREAM, 0.8 * a, stroke=3))
        label(c, 'customers spent $23.9B', X0 + BW - 20, YA + 60, 34, eo(pr(t, T['spent'] + 0.6, 0.5)) * 0.85, None, 'r', F5)
        b = eo(pr(t, T['booked'], 0.9))
        if b > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(X0, YA, BW * 0.432 * b, BH), 8, 8, P(A(), 1.0))
            label(c, 'the company booked $10.3B', X0 + 24, YA + 60, 34, eo(pr(t, T['booked'] + 0.5, 0.5)), CREAM, 'l', F6)
        k = eo(pr(t, T['c43'], 0.5))
        label(c, '43¢ of every dollar', X0 + BW * 0.432, YA + BH + 58, 46, k, AT(), 'c', F7)
        m = eo(pr(t, T['mcd'], 0.5))
        if m > 0:
            label(c, 'McDonald’s, worldwide, 2025', X0, YB - 30, 32, m * 0.8, None, 'l', F5)
            r2 = skia.Rect.MakeXYWH(X0, YB, BW, BH)
            c.drawRoundRect(r2, 8, 8, P(CREAM, 0.16 * m))
            c.drawRoundRect(r2, 8, 8, P(CREAM, 0.8 * m, stroke=3))
            c.drawRoundRect(skia.Rect.MakeXYWH(X0, YB, BW * 0.193 * eo(pr(t, T['mcd'], 0.9)), BH), 8, 8, P(CREAM, 0.95 * m))
            label(c, '19¢', X0 + BW * 0.193 / 2, YB + BH + 58, 46, eo(pr(t, T['mcd'] + 0.6, 0.5)), None, 'c', F7)
        note(c, t, 'Company revenue divided by sales in its restaurants: our arithmetic. Not the same kind of revenue in the two companies.',
             T['c43'] + 0.3, 1040)
    fn.__name__ = 'capture'
    return fn


# ---------- growth ----------
def growth_scene(T):
    """T: t0, avg, y24, y25"""
    bars = [('20-year average', 13.2, 'avg'), ('2024', 5.4, 'y24'), ('2025', 5.2, 'y25')]
    X0, BW = 620, 900

    def fn(c, t):
        stage(c, t)
        label(c, 'Growth in Chick-fil-A’s US sales, per year', W / 2, 250, 34, eo(pr(t, T['t0'], 0.5)) * 0.75, None, 'c', F4)
        for i, (nm, v, k) in enumerate(bars):
            a = eo(pr(t, T[k], 0.5))
            if a <= 0:
                continue
            y = 350 + i * 170
            u = eo(pr(t, T[k], 0.9))
            label(c, nm, X0 - 30, y + 62, 40, a, None, 'r', F6)
            c.drawRoundRect(skia.Rect.MakeXYWH(X0, y, BW * v / 13.2 * u, 96), 8, 8, P(A() if i else CREAM, 0.95 * a))
            label(c, f'{v * u:.1f}%', X0 + BW * v / 13.2 * u + 22, y + 66, 54, a, None, 'l', F7)
        note(c, t, 'Technomic and the franchise disclosure document, as reported by Restaurant Business', T['avg'] + 0.5, 1040)
    fn.__name__ = 'growth'
    return fn


# ---------- twenty years of the example ----------
def twenty_scene(T):
    """T: t0, sales, cfa, op, risk, end"""
    X0, BW, Y, BH = 210, 1500, 470, 120

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, T['t0'], 0.5))
        label(c, 'Our example, run for 20 years at 2025 figures', X0, Y - 150, 32, a * 0.75, None, 'l', F4)
        u = eo(pr(t, T['sales'], 1.2))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y, BW * u, BH), 10, 10, P(CREAM, 0.3 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y, BW * u, BH), 10, 10, P(CREAM, 0.8 * a, stroke=3))
        label(c, 'The restaurant sells $183 million', X0, Y - 34, 52, eo(pr(t, T['sales'] + 0.3, 0.5)), None, 'l', F7)
        cf = eo(pr(t, T['cfa'], 0.9))
        if cf > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y, BW * 0.175 * cf, BH), 10, 10, P(A(), 1.0))
            c.drawLine(X0 + BW * 0.0875, Y + BH + 8, X0 + BW * 0.0875, Y + BH + 60, P(A(), cf, stroke=3))
            label(c, 'Chick-fil-A: $32 million', X0, Y + BH + 112, 50, cf, AT(), 'l', F7)
            label(c, 'in fees and profit share; the rent comes on top', X0, Y + BH + 158, 30, eo(pr(t, T['cfa'] + 1.6, 0.5)) * 0.7, None, 'l', F4)
        op = eo(pr(t, T['op'], 0.7))
        if op > 0:
            xo = X0 + BW * 0.175 + 5
            c.drawRect(skia.Rect.MakeXYWH(xo, Y, BW * 0.025 * op, BH), P(CREAM, 1.0))
            c.drawLine(xo + BW * 0.0125, Y + BH + 8, X0 + 760, Y + BH + 66, P(CREAM, op, stroke=3))
            label(c, 'The operator: $4.6 million', X0 + 730, Y + BH + 112, 50, op, None, 'l', F7)
        cap(c, t, T['risk'], T['end'], 'with ', '$10,000', ' at risk', y=930)
        note(c, t, 'Arithmetic on our example ($9.16M of sales a year, 20% left after costs). Not a forecast.', T['sales'] + 0.6, 1040)
    fn.__name__ = 'twenty'
    return fn
