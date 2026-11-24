"""Drawings made for the Hampton Inn film (built on house.py). Each returns a scene function fn(c, t).
The film's own mechanics: a hotel front as a grid of rooms (lit = sold tonight), a key card split into who gets each cent,
Hilton's system as squares, the franchise and the loan as two bars of years, and one building with its three owners."""
import math, random
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label

WARM = '#F6D88C'      # a lit window
DARKW = '#2A2420'     # an unsold room


def _order(n, seed=7):
    o = list(range(n))
    random.Random(seed).shuffle(o)
    return o


def facade(c, a, cx, base, floors, cols, lit_of, ww=46, wh=40, gx=18, gy=30, sign=True, canopy=True, people=None, door_a=1.0):
    """a hotel front drawn in line: floors x cols windows; lit_of(i) -> 0..1 for window i (row-major from top)."""
    bw = cols * ww + (cols - 1) * gx + 120
    bh = floors * wh + (floors - 1) * gy + 150
    x0, y0 = cx - bw / 2, base - bh
    c.drawRoundRect(skia.Rect.MakeXYWH(x0, y0, bw, bh), 6, 6, P('#1F1A16', a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x0, y0, bw, bh), 6, 6, P(CREAM, 0.85 * a, stroke=4))
    c.drawLine(x0 - 24, y0, x0 + bw + 24, y0, P(CREAM, 0.85 * a, stroke=6))
    if sign:
        sw = min(360, bw * 0.4)
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - sw / 2, y0 + 22, sw, 40), 8, 8, P(CREAM, 0.18 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - sw / 2, y0 + 22, sw, 40), 8, 8, P(CREAM, 0.6 * a, stroke=2))
    wx0 = cx - (cols * ww + (cols - 1) * gx) / 2
    wy0 = y0 + 90
    for r in range(floors):
        for k in range(cols):
            i = r * cols + k
            x, y = wx0 + k * (ww + gx), wy0 + r * (wh + gy)
            u = lit_of(i)
            rect = skia.Rect.MakeXYWH(x, y, ww, wh)
            c.drawRoundRect(rect, 4, 4, P(DARKW, a))
            if u > 0:
                c.drawRoundRect(rect, 4, 4, P(WARM, 0.95 * a * u))
            c.drawRoundRect(rect, 4, 4, P(CREAM, 0.35 * a, stroke=2))
            if people:
                n = len(people)
                for j, tp in enumerate(people):
                    up = people_u(tp, i)
                    if up > 0:
                        px = x + ww / 2 + (j - (n - 1) / 2) * 12
                        c.drawCircle(px, y + wh / 2 + 4, 4.6 * up, P(INK, a * up))
                        c.drawCircle(px, y + wh / 2 - 6, 3.2 * up, P(INK, a * up))
    if canopy:
        cw = 260
        c.drawRect(skia.Rect.MakeXYWH(cx - cw / 2, base - 74, cw, 16), P(CREAM, 0.85 * a))
        for px in (cx - cw / 2 + 14, cx + cw / 2 - 14):
            c.drawLine(px, base - 58, px, base, P(CREAM, 0.85 * a, stroke=6))
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - 34, base - 54, 68, 54), 4, 4, P(WARM, 0.55 * a * door_a))
    c.drawLine(x0 - 140, base, x0 + bw + 140, base, P(CREAM, 0.5 * a, stroke=3))
    return x0, y0, bw, bh


_PT = {}


def people_u(tp, i):
    return _PT.get('t', 0) and eo(pr(_PT['t'], tp + 0.012 * i, 0.35))


def rooms_scene(t0, states, floors=5, cols=20, caps=(), num=None, foot=None, seed=7, people=None, sign=True, cap_y=1036, base=900):
    """100 rooms (floors x cols). states: [(t, n_lit)] lit windows ease from one count to the next over 1.4 s, in a fixed
    random order. num: (t_in, t_end, v0, v1, fmt, line) a figure above the building. people: [t, ...] at each, one more
    small figure appears in every window (rooms rented in shifts)."""
    N = floors * cols
    order = _order(N, seed)
    rank = {w: r for r, w in enumerate(order)}

    def lit_count(t):
        n = 0.0
        for i, (ts, k) in enumerate(states):
            if t < ts:
                break
            prev = states[i - 1][1] if i else 0
            n = prev + (k - prev) * eio(pr(t, ts, 1.4))
        return n

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.6))
        if a <= 0:
            return
        n = lit_count(t)
        _PT['t'] = t
        lit = lambda i: clamp(n - rank[i])
        top = base - (floors * 40 + (floors - 1) * 30 + 150)
        if num:
            t_in, t_end, v0, v1, fmt, line = num
            an = eo(pr(t, t_in, 0.45))
            if an > 0:
                v = v0 + (v1 - v0) * eo(pr(t, t_in + 0.05, max(0.05, t_end - t_in)))
                num_draw(c, fmt(v), W / 2, top - 92, 150, an, settle(t, t_end))
                if line:
                    label(c, line, W / 2, top - 34, 32, an * 0.7, CREAM, 'c', F4)
        facade(c, a, W / 2, base, floors, cols, lit, sign=sign, people=people)
        cy = cap_y - (32 if (foot and caps) else 0)
        for cp in caps:
            cap(c, t, *cp, y=cy)
        if foot:
            note(c, t, foot[1], foot[0], 1052 if caps else 1040)
    fn.__name__ = 'rooms'
    return fn


def key_scene(t0, title, parts, total=None, foot=None, caps=()):
    """a hotel key card split into who gets each cent of a room dollar. parts: (share, label, value, t_in, style) with
    style 'acc' (Hilton, in the accent), 'dim' (costs) or 'you' (left over, cream)."""
    X0, Y0, CW, CH = 170, 330, 640, 410
    LX, RX = 920, 1780

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if title:
            label(c, title[0], LX, 262, 34, eo(pr(t, title[1], 0.45)) * 0.7, CREAM, 'l', F4)
        card = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(X0, Y0, CW, CH), 34, 34)
        c.save()
        c.clipRRect(card, True)
        c.drawRect(skia.Rect.MakeXYWH(X0, Y0, CW, CH), P(CREAM, 0.93 * a))
        cum = 0.0
        xs = []
        for (sh, lab, val, ti, style) in parts:
            x0, x1 = X0 + cum * CW, X0 + (cum + sh) * CW
            u = eo(pr(t, ti, 0.7))
            if u > 0:
                yy = Y0 + CH * (1 - u)
                if style == 'acc':
                    c.drawRect(skia.Rect.MakeLTRB(x0, yy, x1, Y0 + CH), P(A(), a))
                elif style == 'dim':
                    c.drawRect(skia.Rect.MakeLTRB(x0, yy, x1, Y0 + CH), P('#17130F', 0.80 * a))
                c.drawLine(x1, Y0, x1, Y0 + CH, P(INK, 0.5 * a * u, stroke=3))
            xs.append((x0, x1, u))
            cum += sh
        c.drawRect(skia.Rect.MakeXYWH(X0, Y0 + 56, CW, 62), P(INK, 0.55 * a))
        c.restore()
        c.drawRRect(card, P(CREAM, a, stroke=5))
        c.drawCircle(X0 + CW - 70, Y0 + CH - 70, 22, P(CREAM, 0.0))
        row_y = 360
        for (sh, lab, val, ti, style), (x0, x1, u) in zip(parts, xs):
            if u > 0:
                colr = AT() if style == 'acc' else CREAM
                al = u * (0.62 if style == 'dim' else 1.0)
                xm = (x0 + x1) / 2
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
    fn.__name__ = 'key:' + (title[0][:20] if title else '')
    return fn


def squares_scene(t0, steps, caps=(), foot=None, head=None):
    """Hilton's 9,158 hotels as 199 squares of 46. steps: [(t, kind)] kind 'all' | 'managed' (19 squares outlined in the
    accent) | 'owned' (the one owned square in the accent, every other square dims)."""
    COLS, ROWS = 20, 10
    S, G = 58, 12
    X0 = W / 2 - (COLS * S + (COLS - 1) * G) / 2
    Y0 = 232
    order = _order(199, 3)
    managed = set(order[:19])
    owned = order[19]

    def st(t, kind):
        for ts, k in steps:
            if k == kind:
                return eo(pr(t, ts, 0.8))
        return 0.0

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            label(c, head[0], W / 2, 188, 34, eo(pr(t, head[1], 0.45)) * 0.72, CREAM, 'c', F4)
        um, uo = st(t, 'managed'), st(t, 'owned')
        for i in range(199):
            r, k = divmod(i, COLS)
            ua = eo(pr(t, t0 + 0.15 + 0.004 * i, 0.35)) * a
            if ua <= 0:
                continue
            rect = skia.Rect.MakeXYWH(X0 + k * (S + G), Y0 + r * (S + G), S, S)
            dim = 1 - 0.72 * uo if i != owned else 1.0
            c.drawRoundRect(rect, 8, 8, P(CREAM, 0.88 * ua * dim))
            if i in managed and um > 0:
                c.drawRoundRect(rect, 8, 8, P(A(), ua * um * dim, stroke=5))
            if i == owned and uo > 0:
                c.drawRoundRect(rect, 8, 8, P(A(), ua * uo))
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'squares'
    return fn


def years_scene(t0, rows, gap=None, caps=(), foot=None, span=25):
    """bars of years: rows = [(label, years, t_in)]; gap = (t, y0, y1) years y0..y1 marked in the accent on the last bar."""
    X0, X1 = 430, 1620
    Y0 = 400
    sx = (X1 - X0) / span

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        for y in range(0, span + 1, 5):
            label(c, f'{y}', X0 + y * sx, Y0 - 40, 28, a * 0.5, CREAM, 'c', F5)
            c.drawLine(X0 + y * sx, Y0 - 24, X0 + y * sx, Y0 + len(rows) * 150 - 40, P(CREAM, 0.10 * a, stroke=2))
        label(c, 'years', X1 + 40, Y0 - 40, 28, a * 0.5, CREAM, 'l', F5)
        for j, (lab, yrs, ti) in enumerate(rows):
            u = eo(pr(t, ti, 1.1))
            y = Y0 + j * 150
            label(c, lab, X0 - 30, y + 46, 42, a * eo(pr(t, ti, 0.4)), CREAM, 'r', F6)
            if u > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(X0, y, yrs * sx * u, 66), 12, 12, P(CREAM, 0.9 * a))
                if u > 0.98:
                    label(c, f'{yrs}', X0 + yrs * sx - 22, y + 46, 38, a, INK, 'r', F7)
        if gap:
            ug = eo(pr(t, gap[0], 0.7))
            if ug > 0:
                y = Y0 + (len(rows) - 1) * 150
                x0, x1 = X0 + gap[1] * sx, X0 + gap[2] * sx
                c.drawRoundRect(skia.Rect.MakeXYWH(x0, y - 10, (x1 - x0), 86), 12, 12, P(A(), ug * a, stroke=5))
                label(c, gap[3], (x0 + x1) / 2, y + 128, 32, ug * a, AT(), 'c', F6)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'years'
    return fn


def roles_scene(t0, roles, caps=(), foot=None):
    """one hotel, three parties. roles: [(t, part, title, line)] with part 'sign' | 'building' | 'door'."""
    BASE = 800
    CX = 760

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        x0, y0, bw, bh = facade(c, a, CX, BASE, 4, 12, lambda i: 0.7 if (i * 7) % 5 else 0.0, sign=True)
        tips = {'sign': (CX, y0 + 42), 'building': (x0 + bw - 40, y0 + bh * 0.55), 'door': (CX + 40, BASE - 30)}
        ys = [300, 520, 740]
        for j, (tr, part, title, line) in enumerate(roles):
            u = eo(pr(t, tr, 0.5))
            if u <= 0:
                continue
            tx, ty = tips[part]
            lx, ly = 1340, ys[j]
            hl = P(A(), u * a, stroke=4)
            if part == 'sign':
                c.drawRoundRect(skia.Rect.MakeXYWH(CX - 152, y0 + 14, 304, 56), 10, 10, hl)
            elif part == 'building':
                c.drawRoundRect(skia.Rect.MakeXYWH(x0 - 10, y0 - 10, bw + 20, bh + 20), 10, 10, hl)
                c.drawLine(x0 - 150, BASE + 6, x0 + bw + 150, BASE + 6, P(A(), u * a, stroke=8))
            else:
                for k in range(3):
                    px = CX - 40 + k * 40
                    c.drawCircle(px, BASE - 34, 11 * u, P(A(), a * u))
                    c.drawCircle(px, BASE - 58, 8 * u, P(A(), a * u))
            c.drawLine(tx + 20, ty, lx - 30, ly - 14, P(CREAM, 0.35 * u * a, stroke=2))
            label(c, title, lx, ly, 52, u * a, AT(), 'l', F7)
            label(c, line, lx, ly + 52, 32, u * a * 0.75, CREAM, 'l', F4)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'roles'
    return fn
