"""Drawings made for the 7-Eleven film (built on house.py; reuses the plot-of-land drawings from cfa_draw).
Each returns a scene function fn(c, t)."""
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label, lot_parts, two_lots, near_scene

DAYS7 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']


# ---------- the week that never closes: 7 days x 24 hours ----------
def hours_scene(t0, caps=(), num=None, dark=None, staff=None, foot=None, cap_y=1000):
    """168 cells, one per hour of the week, lighting up from t0.
    num: (t_in, t_count_end, v0, v1, fmt, small line) a figure above the grid;
    dark: (t, h0, h1) hours h0..h1-1 go dark on every day (ringed in the accent);
    staff: list of t: at each, one more small figure-dot appears in every lit cell (people on shift)."""
    CW, G = 56, 8
    GW = 24 * CW + 23 * G
    X0 = W / 2 - GW / 2 + 30
    Y0 = 392 if num else 300
    RH = 56

    def fn(c, t):
        stage(c, t)
        a_in = eo(pr(t, t0, 0.5))
        if num:
            t_in, t_end, v0, v1, fmt, line = num
            an = eo(pr(t, t_in, 0.45))
            if an > 0:
                v = v0 + (v1 - v0) * eo(pr(t, t_in + 0.05, max(0.05, t_end - t_in)))
                num_draw(c, fmt(v), W / 2, 250, 170, an, settle(t, t_end))
                if line:
                    label(c, line, W / 2, 318, 34, an * 0.7, CREAM, 'c', F4)
        ud = eo(pr(t, dark[0], 0.8)) if dark else 0.0
        for h in (0, 6, 12, 18):
            label(c, ('midnight', '6 am', 'noon', '6 pm')[h // 6], X0 + h * (CW + G), Y0 - 16, 24, a_in * 0.55, CREAM, 'l', F5)
        for d in range(7):
            y = Y0 + d * (RH + G)
            label(c, DAYS7[d], X0 - 22, y + RH / 2 + 9, 26, a_in * 0.6, CREAM, 'r', F5)
            for h in range(24):
                k = d * 24 + h
                a = eo(pr(t, t0 + 0.2 + 0.006 * k, 0.4)) * a_in
                if a <= 0:
                    continue
                x = X0 + h * (CW + G)
                r = skia.Rect.MakeXYWH(x, y, CW, RH)
                isd = bool(dark) and dark[1] <= h < dark[2]
                lit = a * (1 - ud) if isd else a
                c.drawRoundRect(r, 9, 9, P(CREAM, 0.92 * lit))
                if isd and ud > 0:
                    c.drawRoundRect(r, 9, 9, P(A(), a * ud, stroke=3))
                if staff:
                    n = len(staff)
                    for i, ts in enumerate(staff):
                        us = eo(pr(t, ts + 0.004 * k, 0.4)) * lit
                        if us > 0:
                            cx = x + CW / 2 + (i - (n - 1) / 2) * 20
                            c.drawCircle(cx, y + RH / 2, 7 * us, P(A() if i == n - 1 and n > 1 else INK, us))
        for cp in caps:
            cap(c, t, *cp, y=cap_y)
        if foot:
            note(c, t, foot[1], foot[0], 1046)
    fn.__name__ = 'hours'
    return fn


# ---------- the cup: what happens to the gross profit ----------
def cup_scene(t0, title, parts, total=None, foot=None, caps=()):
    """a drinks cup in line, filled to the brim; bands appear from the top as they are spoken.
    title: (text, t) small line above; parts: (share 0..1, label, value text, t_in, style) with style 'acc' (the company's,
    in the accent), 'dim' (gone to costs) or 'you' (stays cream); total: (label, value, t) under the list."""
    CX, TOP, BOT = 520, 300, 860
    WT, WB = 340, 236
    HH = BOT - TOP
    LX, RX = 840, 1620

    def edge(y):
        u = (y - TOP) / HH
        return (WT + (WB - WT) * u) / 2

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if title:
            label(c, title[0], LX, 250, 34, eo(pr(t, title[1], 0.45)) * 0.7, CREAM, 'l', F4)
        body = skia.Path()
        body.moveTo(CX - WT / 2, TOP); body.lineTo(CX + WT / 2, TOP); body.lineTo(CX + WB / 2, BOT); body.lineTo(CX - WB / 2, BOT); body.close()
        c.save()
        c.clipPath(body, True)
        c.drawRect(skia.Rect.MakeLTRB(CX - WT / 2, TOP, CX + WT / 2, BOT), P(CREAM, 0.93 * a))
        cum = 0.0
        ys = []
        for (sh, lab, val, ti, style) in parts:
            y0, y1 = TOP + cum * HH, TOP + (cum + sh) * HH
            u = eo(pr(t, ti, 0.7))
            if u > 0:
                if style == 'acc':
                    c.drawRect(skia.Rect.MakeLTRB(CX - WT / 2, y0, CX + WT / 2, y0 + (y1 - y0) * u), P(A(), a))
                elif style == 'dim':
                    c.drawRect(skia.Rect.MakeLTRB(CX - WT / 2, y0, CX + WT / 2, y0 + (y1 - y0) * u), P('#17130F', 0.80 * a))
                c.drawLine(CX - WT / 2, y1, CX + WT / 2, y1, P(INK, 0.55 * a * u, stroke=3))
            ys.append((y0, y1, u))
            cum += sh
        c.restore()
        lp = P(CREAM, a, stroke=5)
        c.drawPath(body, lp)
        lid = skia.Path()
        lid.moveTo(CX - WT / 2 - 14, TOP)
        lid.cubicTo(CX - WT / 2 + 10, TOP - 120, CX + WT / 2 - 10, TOP - 120, CX + WT / 2 + 14, TOP)
        lid.close()
        c.drawPath(lid, P(CREAM, 0.10 * a))
        c.drawPath(lid, lp)
        c.drawLine(CX + 34, TOP - 86, CX + 96, TOP - 232, P(CREAM, a, stroke=9))
        row_y = 330
        for (sh, lab, val, ti, style), (y0, y1, u) in zip(parts, ys):
            if u > 0:
                ym = (y0 + y1) / 2
                colr = AT() if style == 'acc' else CREAM
                al = u * (0.62 if style == 'dim' else 1.0)
                c.drawLine(CX + edge(ym) + 14, ym, LX - 26, row_y - 12, P(CREAM, 0.30 * u, stroke=2))
                label(c, lab, LX, row_y, 42, al, colr, 'l', F6 if style != 'dim' else F5)
                label(c, val, RX, row_y, 42, al, colr, 'r', F7 if style != 'dim' else F5)
            row_y += 92
        if total:
            ut = eo(pr(t, total[2], 0.5))
            if ut > 0:
                c.drawLine(LX, row_y - 50, RX, row_y - 50, P(CREAM, 0.3 * ut, stroke=2))
                label(c, total[0], LX, row_y + 6, 38, ut * 0.75, CREAM, 'l', F5)
                label(c, total[1], RX, row_y + 6, 38, ut * 0.75, CREAM, 'r', F5)
        for cp in caps:
            cap(c, t, *cp, y=1000)
        if foot:
            note(c, t, foot[1], foot[0], 1046)
    fn.__name__ = 'cup:' + (title[0][:20] if title else '')
    return fn


# ---------- the charge climbing with the store ----------
def steps_scene(t0, steps, caps=(), foot=None):
    """a staircase: each step is the rate charged on the next slice of gross profit. steps: (text, t_in, accent?)"""
    n = len(steps)
    SW, X0, BASE = 150, None, 800

    def fn(c, t):
        stage(c, t)
        x0 = W / 2 - n * SW / 2
        for i, (s, ti, acc) in enumerate(steps):
            u = eo(pr(t, ti, 0.5))
            if u <= 0:
                continue
            hgt = 150 + i * (430 / max(1, n - 1))
            x = x0 + i * SW
            r = skia.Rect.MakeXYWH(x + 8, BASE - hgt * u, SW - 16, hgt * u)
            c.drawRoundRect(r, 10, 10, P(A() if acc else CREAM, (1.0 if acc else 0.9) * u))
            label(c, s, x + SW / 2, BASE - hgt * u - 22, 44, u, AT() if acc else CREAM, 'c', F7)
        c.drawLine(x0 - 30, BASE + 3, x0 + n * SW + 30, BASE + 3, P(CREAM, 0.35 * eo(pr(t, t0, 0.5)), stroke=2))
        label(c, 'smaller store', x0, BASE + 52, 28, eo(pr(t, t0, 0.5)) * 0.6, CREAM, 'l', F5)
        label(c, 'bigger store', x0 + n * SW, BASE + 52, 28, eo(pr(t, t0 + 0.4, 0.5)) * 0.6, CREAM, 'r', F5)
        for cp in caps:
            cap(c, t, *cp, y=1000)
        if foot:
            note(c, t, foot[1], foot[0], 1046)
    fn.__name__ = 'steps'
    return fn
