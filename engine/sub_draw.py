"""Drawings made for the Subway film (built on house.py). Each returns a scene function fn(c, t).
The film's own things: a footlong split into who gets each inch (and the 5 dollar footlong as a cost stack, and the
11-inch footlong), an hour of work as 8 sandwiches, an agent's territory filling with shops, the chain as squares of
100 shops, the owners' purchasing co-op and the supplier rebates, the sugar in the bread, the remodel bill against a
year's profit, and printed headlines with the marker (typeset, not screenshots)."""
import math, random
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label

BREAD = '#D9A55B'       # bun line colour (a toasted crust, drawn in line)
DARK = '#17130F'
SERIF = 'newsreader-500'


def _order(n, seed=7):
    o = list(range(n))
    random.Random(seed).shuffle(o)
    return o


# ---------- the footlong ----------
def bun_path(x0, y0, L, H):
    """a sub roll seen from the side: flat-ish bottom, domed top, rounded ends"""
    p = skia.Path()
    r = H * 0.48
    p.moveTo(x0 + r, y0 + H)
    p.lineTo(x0 + L - r, y0 + H)
    p.cubicTo(x0 + L + r * 0.35, y0 + H, x0 + L + r * 0.25, y0 + H * 0.2, x0 + L - r * 0.6, y0 + H * 0.06)
    p.cubicTo(x0 + L * 0.7, y0 - H * 0.12, x0 + L * 0.3, y0 - H * 0.12, x0 + r * 0.6, y0 + H * 0.06)
    p.cubicTo(x0 - r * 0.25, y0 + H * 0.2, x0 - r * 0.35, y0 + H, x0 + r, y0 + H)
    p.close()
    return p


def draw_bun(c, x0, y0, L, H, a, fill=True):
    p = bun_path(x0, y0, L, H)
    if fill:
        c.drawPath(p, P('#2A211A', a))
    # the cut: a wavy filling line through the middle
    f = skia.Path()
    ym = y0 + H * 0.56
    f.moveTo(x0 + H * 0.25, ym)
    n = int(L / 26)
    for i in range(1, n + 1):
        x = x0 + H * 0.25 + (L - H * 0.5) * i / n
        f.lineTo(x, ym + (7 if i % 2 else -5))
    c.drawPath(f, P('#8FBF5A', 0.75 * a, stroke=5))
    c.drawLine(x0 + H * 0.3, y0 + H * 0.66, x0 + L - H * 0.3, y0 + H * 0.66, P('#C8553D', 0.55 * a, stroke=4))
    # score marks on the crust
    for k in range(5):
        cx = x0 + L * (0.16 + 0.17 * k)
        c.drawLine(cx - 34, y0 + H * 0.12, cx + 10, y0 + H * 0.02, P(BREAD, 0.55 * a, stroke=4))
    c.drawPath(p, P(BREAD, a, stroke=5))
    return p


def footlong_scene(t0, segs, units=12.0, unit_fmt=lambda u: f'{u:g}', unit_word='inches', bun_units=None, head=None,
                   gap=None, caps=(), foot=None, total=None, lab_y=318, y0=470):
    """a footlong split along its length. segs: [(size in units, label, value, t_in, style)] style 'acc' (Subway, accent),
    'dim' (costs), 'you' (what is left, cream), 'loss' (runs past the end of the bun: drawn past it, outlined in the accent).
    units: what the whole bun stands for (12 inches, or 5 dollars). bun_units: draw a shorter bun (the 11-inch footlong).
    gap: (t, u0, u1, text) a span of the ruler marked in the accent. total: (t, text, value) a line under the ruler."""
    L, H = 1440, 170
    X0 = W / 2 - L / 2
    sx = L / units
    bu = bun_units if bun_units is not None else units

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            label(c, head[0], W / 2, 196, 34, eo(pr(t, head[1], 0.45)) * 0.72, CREAM, 'c', F4)
        bl = bu * sx
        p = draw_bun(c, X0, y0, bl, H, a)
        # segments
        cum = 0.0
        last_lab = -1e9
        for j, (sz, lab, val, ti, style) in enumerate(segs):
            u = eo(pr(t, ti, 0.6))
            x0, x1 = X0 + cum * sx, X0 + (cum + sz) * sx
            if u > 0:
                if style == 'loss':
                    rr = skia.Rect.MakeLTRB(x0, y0 + 10, x1, y0 + H)
                    c.drawRoundRect(rr, 14, 14, P(A(), 0.22 * a * u))
                    c.drawRoundRect(rr, 14, 14, P(A(), a * u, stroke=4))
                else:
                    c.save()
                    c.clipPath(p, skia.ClipOp.kIntersect, True)
                    rr = skia.Rect.MakeLTRB(x0, y0 - 40, x0 + (x1 - x0) * u, y0 + H + 10)
                    if style == 'acc':
                        c.drawRect(rr, P(A(), 0.85 * a))
                    elif style == 'dim':
                        c.drawRect(rr, P(DARK, 0.72 * a))
                    elif style == 'you':
                        c.drawRect(rr, P(CREAM, 0.30 * a))
                    c.restore()
                if not (abs(cum + sz - bu) < 0.03 and style != 'loss'):   # no divider sticking out of the end of the bun
                    c.drawLine(x1, y0 - 26, x1, y0 + H + 22, P(CREAM, 0.85 * a * u, stroke=3))
                xm = (x0 + x1) / 2
                up = (j % 2 == 1) and (x1 - x0) < 230
                ly = lab_y - (70 if up else 0)
                colr = AT() if style in ('acc', 'loss') else CREAM
                fl = F6 if style != 'dim' else F5
                label(c, lab, xm, ly, 30, a * u * (0.7 if style == 'dim' else 0.95), colr, 'c', F4 if style == 'dim' else F5)
                label(c, val, xm, ly + 44, 40, a * u, colr, 'c', F7 if style != 'dim' else F6)
                if up:
                    c.drawLine(xm, ly + 56, xm, y0 - 30, P(CREAM, 0.25 * a * u, stroke=2))
            cum += sz
        # ruler
        ry = y0 + H + 60
        ra = a * 0.9
        c.drawLine(X0, ry, X0 + L, ry, P(CREAM, 0.6 * ra, stroke=3))
        step = 1 if units <= 12 else 2
        k = 0
        while k <= units + 1e-6:
            x = X0 + k * sx
            c.drawLine(x, ry, x, ry + 22, P(CREAM, 0.6 * ra, stroke=3))
            label(c, unit_fmt(k), x, ry + 60, 28, ra * 0.6, CREAM, 'c', F5)
            if units <= 12 and k < units:
                c.drawLine(x + sx / 2, ry, x + sx / 2, ry + 12, P(CREAM, 0.4 * ra, stroke=2))
            k += step
        label(c, unit_word, X0 + L + 26, ry + 8, 26, ra * 0.5, CREAM, 'l', F5)
        if gap:
            ug = eo(pr(t, gap[0], 0.6))
            if ug > 0:
                gx0, gx1 = X0 + gap[1] * sx, X0 + gap[2] * sx
                c.drawRoundRect(skia.Rect.MakeLTRB(gx0, y0 + 8, gx1, y0 + H), 16, 16, P(A(), a * ug, stroke=5))
                label(c, gap[3], (gx0 + gx1) / 2, y0 - 40, 36, a * ug, AT(), 'c', F7)
        if total:
            ut = eo(pr(t, total[0], 0.5))
            if ut > 0:
                label(c, total[1], W / 2 - 20, ry + 150, 40, ut * a * 0.85, CREAM, 'r', F5)
                label(c, total[2], W / 2 + 20, ry + 150, 46, ut * a, AT(), 'l', F7)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'footlong'
    return fn


# ---------- an hour of work ----------
def hour_scene(t0, t_bar, ts_subs, line=None, caps=(), foot=None, n=8, title='one hour of work', acc_last=False):
    """one hour of work as a bar; n small footlongs drop into it, one at each time in ts_subs"""
    X0, X1, Y = 260, 1660, 520

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        ub = eio(pr(t, t_bar, 1.0))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y, (X1 - X0) * ub, 150), 22, 22, P(CREAM, 0.10 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0, Y, (X1 - X0) * ub, 150), 22, 22, P(CREAM, 0.6 * a, stroke=3))
        label(c, title, X0, Y - 30, 34, a * eo(pr(t, t_bar, 0.5)) * 0.75, CREAM, 'l', F5)
        w = (X1 - X0) / n
        for i, ts in enumerate(ts_subs[:n]):
            u = eo(pr(t, ts, 0.45))
            if u <= 0:
                continue
            bx = X0 + i * w + 18
            draw_bun(c, bx, Y + 50 - 26 * (1 - u), w - 36, 56, a * u)
            last = acc_last and i == n - 1
            if last:
                c.drawRoundRect(skia.Rect.MakeXYWH(bx - 12, Y + 20, w - 12, 112), 18, 18, P(A(), a * u, stroke=5))
            label(c, 'free' if last else f'{i + 1}', bx + (w - 36) / 2, Y + 210, 30, a * u * (1 if last else 0.7), AT() if last else CREAM, 'c', F6)
        if line:
            ul = eo(pr(t, line[0], 0.5))
            label(c, line[1], W / 2, Y + 330, 44, a * ul, CREAM, 'c', F6)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'hour'
    return fn


# ---------- the chain as squares ----------
def grid_scene(t0, total, steps, cols=25, size=40, gapx=10, head=None, caps=(), foot=None, legend=None, y0=None):
    """squares of N shops each. steps: [(t, kind, n)] kind 'lit' (first n squares bright), 'close' (n of the lit squares
    go dark, chosen at random), 'plan' (n more squares outlined in the accent), 'mark' (n squares filled in the accent)."""
    rows = math.ceil(total / cols)
    X0 = W / 2 - (cols * size + (cols - 1) * gapx) / 2
    if y0 is None:   # centre the squares, a little below the middle to leave room for the heading
        y0 = max(200, round(540 - (rows * size + (rows - 1) * gapx) / 2 + 10))
    order = _order(total, 11)

    def state(t):
        lit, closed, plan, mark = 0.0, 0.0, 0.0, 0.0
        for ts, kind, nn in steps:
            if t < ts:
                continue
            u = eio(pr(t, ts, 1.4))
            if kind == 'lit':
                lit = lit + (nn - lit) * u
            elif kind == 'close':
                closed = closed + (nn - closed) * u
            elif kind == 'plan':
                plan = plan + (nn - plan) * u
            elif kind == 'mark':
                mark = mark + (nn - mark) * u
        return lit, closed, plan, mark

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            label(c, head[0], W / 2, y0 - 46, 34, eo(pr(t, head[1], 0.45)) * 0.72, CREAM, 'c', F4)
        lit, closed, plan, mark = state(t)
        lit_i = int(math.floor(lit))
        # which lit squares close: a fixed random subset of the lit ones
        close_set = set()
        if closed > 0:
            cands = [i for i in order if i < max(lit_i, 1)]
            close_set = {i: r for r, i in enumerate(cands)}
        for i in range(total):
            r, k = divmod(i, cols)
            rect = skia.Rect.MakeXYWH(X0 + k * (size + gapx), y0 + r * (size + gapx), size, size)
            ul = clamp(lit - i)
            up = clamp(plan - (i - lit_i)) if i >= lit_i else 0.0
            if ul > 0:
                cl = clamp(closed - close_set.get(i, 1e9)) if close_set else 0.0
                c.drawRoundRect(rect, 6, 6, P(CREAM, 0.9 * a * ul * (1 - 0.85 * cl)))
                if cl > 0:
                    c.drawRoundRect(rect, 6, 6, P(CREAM, 0.35 * a * cl, stroke=2))
                um = clamp(mark - i)
                if um > 0:
                    c.drawRoundRect(rect, 6, 6, P(A(), a * um))
            elif up > 0:
                c.drawRoundRect(rect, 6, 6, P(A(), a * up, stroke=3))
        if legend:
            label(c, legend, W / 2, y0 + rows * (size + gapx) + 26, 28, a * 0.55, CREAM, 'c', F5)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'grid'
    return fn


# ---------- an agent's territory ----------
def territory_scene(t0, t_split, t_shops, t_near, caps=(), foot=None):
    """left: a territory of streets that fills with shops; right: the 8 cent royalty, a third of it to the agent,
    the agent's share rising with every shop. t_shops: times the shops appear (in order)."""
    MX, MY, MW, MH = 150, 230, 760, 640
    rnd = random.Random(5)
    spots = []
    while len(spots) < len(t_shops):   # spread out: no two shops closer than 120 px
        p_ = (MX + 60 + rnd.random() * (MW - 120), MY + 60 + rnd.random() * (MH - 120))
        if all(math.hypot(p_[0] - q[0], p_[1] - q[1]) > 120 for q in spots):
            spots.append(p_)
    if len(spots) > 3:
        dx = 92 if spots[2][0] + 92 < MX + MW - 40 else -92
        spots[-1] = (spots[2][0] + dx, spots[2][1] + 6)      # the last one opens down the road from another

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        c.drawRoundRect(skia.Rect.MakeXYWH(MX, MY, MW, MH), 24, 24, P(CREAM, 0.05 * a))
        for i in range(1, 6):
            y = MY + MH * i / 6
            c.drawLine(MX + 20, y, MX + MW - 20, y + (i % 2) * 10, P(CREAM, 0.13 * a, stroke=6))
        for i in range(1, 7):
            x = MX + MW * i / 7
            c.drawLine(x, MY + 20, x - (i % 3) * 8, MY + MH - 20, P(CREAM, 0.13 * a, stroke=6))
        label(c, 'one agent’s territory', MX, MY - 26, 30, a * 0.65, CREAM, 'l', F5)
        n = 0
        for (sx, sy), ts in zip(spots, t_shops):
            u = eo(pr(t, ts, 0.4))
            if u <= 0:
                continue
            n += u
            near = len(t_shops) > 3 and (sx, sy) in (spots[2], spots[-1])
            hn = eo(pr(t, t_near, 0.5)) if near else 0.0
            col = A() if hn > 0.5 else CREAM
            c.drawRoundRect(skia.Rect.MakeXYWH(sx - 18 * u, sy - 14 * u, 36 * u, 28 * u), 5, 5, P(col, a))
            c.drawLine(sx - 22 * u, sy - 16 * u, sx + 22 * u, sy - 16 * u, P(col, a, stroke=4))
            if hn > 0:
                c.drawCircle(sx, sy, 44, P(A(), a * hn, stroke=3))
        # right: the royalty split
        RX, RY = 1060, 300
        us = eo(pr(t, t_split, 0.6))
        label(c, 'the royalty: 8¢ of every dollar', RX, RY, 36, a * 0.85, CREAM, 'l', F6)
        bw = 700
        c.drawRoundRect(skia.Rect.MakeXYWH(RX, RY + 40, bw, 70), 14, 14, P(CREAM, 0.88 * a))
        if us > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(RX, RY + 40, bw / 3 * us, 70), 14, 14, P(A(), a))
            label(c, 'about a third: the agent', RX, RY + 160, 32, a * us, AT(), 'l', F6)
            label(c, 'the rest: Subway', RX + bw, RY + 160, 32, a * us * 0.7, CREAM, 'r', F5)
        un = eo(pr(t, t_shops[0], 0.5)) if t_shops else 0
        if un > 0:
            label(c, 'shops paying the agent', RX, RY + 300, 32, a * un * 0.7, CREAM, 'l', F5)
            num_draw(c, f'{int(round(n))}', RX + 120, RY + 470, 170, a * un, 1.0)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'territory'
    return fn


# ---------- who buys the food ----------
def coop_scene(t0, t_owners, t_coop, t_sup, t_reb=None, caps=(), foot=None, t_reb_num=None):
    """three boxes in a row: the owners, the co-op they own, the suppliers; then (t_reb) an arrow from the suppliers up to
    Subway: rebates"""
    BY, BW, BH = 560, 400, 170
    xs = [100, 760, 1420]
    names = [('Subway’s owners', 'the franchisees'), ('their co-op', 'owned by the owners, since 1996'), ('the suppliers', 'bread, meat, cups, ovens')]
    tins = [t_owners, t_coop, t_sup]

    def box(c, x, y, title, sub, u, acc=False):
        r = skia.Rect.MakeXYWH(x, y + 16 * (1 - u), BW, BH)
        c.drawRoundRect(r, 24, 24, P(CREAM, 0.06 * u))
        c.drawRoundRect(r, 24, 24, P(A() if acc else CREAM, (0.95 if acc else 0.7) * u, stroke=4))
        label(c, title, x + BW / 2, y + 78, 44, u, AT() if acc else CREAM, 'c', F7)
        label(c, sub, x + BW / 2, y + 126, 25, u * 0.65, CREAM, 'c', F4)

    def arrow(c, x0, y0, x1, y1, u, col, w=5):
        if u <= 0:
            return
        xe, ye = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u
        c.drawLine(x0, y0, xe, ye, P(col, u, stroke=w))
        ang = math.atan2(y1 - y0, x1 - x0)
        for s in (-1, 1):
            c.drawLine(xe, ye, xe - 22 * math.cos(ang + s * 0.5), ye - 22 * math.sin(ang + s * 0.5), P(col, u, stroke=w))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        for j, (x, (ti, (nm, sb))) in enumerate(zip(xs, zip(tins, names))):
            u = eo(pr(t, ti, 0.5)) * a
            if u > 0:
                box(c, x, BY, nm, sb, u)
        arrow(c, xs[0] + BW + 14, BY + BH / 2, xs[1] - 14, BY + BH / 2, eio(pr(t, t_coop + 0.3, 0.6)) * a, CREAM)
        arrow(c, xs[1] + BW + 14, BY + BH / 2, xs[2] - 14, BY + BH / 2, eio(pr(t, t_sup + 0.3, 0.6)) * a, CREAM)
        label(c, 'orders', (xs[0] + BW + xs[1]) / 2, BY + BH / 2 - 22, 28, eo(pr(t, t_coop + 0.6, 0.4)) * a * 0.6, CREAM, 'c', F5)
        label(c, 'buys for everyone', (xs[1] + BW + xs[2]) / 2, BY + BH / 2 - 22, 26, eo(pr(t, t_sup + 0.6, 0.4)) * a * 0.6, CREAM, 'c', F5)
        if t_reb is not None:
            ur = eo(pr(t, t_reb, 0.5)) * a
            if ur > 0:
                box(c, xs[2], BY - 340, 'Subway', 'the company', ur, acc=True)
                arrow(c, xs[2] + BW / 2, BY - 14, xs[2] + BW / 2, BY - 340 + BH + 14, eio(pr(t, t_reb + 0.4, 0.7)) * a, A(), 6)
                label(c, 'rebates', xs[2] + BW / 2 + 30, BY - 70, 34, eo(pr(t, t_reb + 0.9, 0.4)) * a, AT(), 'l', F7)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'coop'
    return fn


# ---------- the sugar in the bread ----------
def sugar_scene(t0, t_flour, t_limit, t_sub, caps=(), foot=None):
    """100 squares of flour (by weight); beside them the sugar: the legal limit for bread (2) and Subway's (10)"""
    S, G = 44, 8
    X0, Y0 = 330, 250

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        uf = eo(pr(t, t_flour, 0.5))
        label(c, 'flour: 100 parts by weight', X0, Y0 - 30, 32, a * uf * 0.75, CREAM, 'l', F5)
        for i in range(100):
            r, k = divmod(i, 10)
            u = eo(pr(t, t_flour + 0.006 * i, 0.3)) * a
            if u > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(X0 + k * (S + G), Y0 + r * (S + G), S, S), 6, 6, P(CREAM, 0.82 * u))
        BX = 1150
        ul = eo(pr(t, t_limit, 0.5)) * a
        us = eo(pr(t, t_sub, 0.5)) * a
        if ul > 0:
            label(c, 'the limit for bread', BX, Y0 - 30, 32, ul * 0.75, CREAM, 'l', F5)
            for i in range(2):
                c.drawRoundRect(skia.Rect.MakeXYWH(BX + i * (S + G), Y0, S, S), 6, 6, P(CREAM, 0.9 * ul, stroke=3))
            label(c, '2 parts of sugar', BX + 2 * (S + G) + 20, Y0 + 34, 34, ul, CREAM, 'l', F6)
        if us > 0:
            y = Y0 + 200
            label(c, 'Subway’s bread', BX, y - 30, 32, us * 0.85, AT(), 'l', F6)
            for i in range(10):
                ui = eo(pr(t, t_sub + 0.08 * i, 0.3)) * a
                r, k = divmod(i, 5)
                c.drawRoundRect(skia.Rect.MakeXYWH(BX + k * (S + G), y + r * (S + G), S, S), 6, 6, P(A(), ui))
            label(c, '10 parts', BX + 5 * (S + G) + 20, y + 60, 44, us, AT(), 'l', F7)
            label(c, 'five times the limit', BX, y + 2 * (S + G) + 70, 36, eo(pr(t, t_sub + 1.2, 0.5)) * a, CREAM, 'l', F6)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'sugar'
    return fn


# ---------- a shop front and the remodel ----------
def shopfront(c, cx, base, a, paint_u=0.0):
    """a small sandwich shop in a strip of shops, in line; paint_u repaints it left to right (the remodel)"""
    w, h = 760, 330
    x0, y0 = cx - w / 2, base - h
    for sx in (x0 - 300, x0 + w + 20):      # the neighbours
        c.drawRoundRect(skia.Rect.MakeXYWH(sx, y0 + 20, 280, h - 20), 8, 8, P(CREAM, 0.25 * a, stroke=3))
    c.drawRoundRect(skia.Rect.MakeXYWH(x0, y0, w, h), 8, 8, P('#1F1A16', a))
    if paint_u > 0:
        c.save()
        c.clipRect(skia.Rect.MakeXYWH(x0, y0, w * paint_u, h))
        c.drawRoundRect(skia.Rect.MakeXYWH(x0, y0, w, h), 8, 8, P('#3A2D1F', a))
        for k in range(12):                     # warm wood slats
            c.drawLine(x0 + 30 + k * 62, y0 + 104, x0 + 30 + k * 62, y0 + h - 10, P('#8A6A45', 0.45 * a, stroke=3))
        c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 40, y0 + 22, w - 80, 58), 10, 10, P(A(), a))
        c.restore()
    c.drawRoundRect(skia.Rect.MakeXYWH(x0, y0, w, h), 8, 8, P(CREAM, 0.85 * a, stroke=4))
    c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 40, y0 + 22, w - 80, 58), 10, 10, P(CREAM, 0.6 * a, stroke=3))
    c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 40, y0 + 120, 420, h - 130), 6, 6, P(CREAM, 0.12 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 40, y0 + 120, 420, h - 130), 6, 6, P(CREAM, 0.6 * a, stroke=3))
    c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 520, y0 + 120, 190, h - 120), 6, 6, P(CREAM, 0.6 * a, stroke=3))
    c.drawLine(x0 - 340, base, x0 + w + 340, base, P(CREAM, 0.5 * a, stroke=3))


def remodel_scene(t0, t_paint, bars=None, caps=(), foot=None, price=None):
    """the shop is repainted (t_paint); bars = (t, [(label, value, amount)]) two bars compared under it"""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        base = 520 if bars else 700
        shopfront(c, W / 2, base, a, eio(pr(t, t_paint, 1.6)))
        if price:
            up = eo(pr(t, price[0], 0.5)) * a
            if up > 0:
                label(c, price[1], W / 2, base - 360, 40, up, AT(), 'c', F7)
        if bars:
            tb, rows = bars
            mx = max(r[2] for r in rows)
            for j, (lab, val, amt) in enumerate(rows):
                u = eio(pr(t, tb + 1.0 * j, 0.9)) * a
                if u <= 0:
                    continue
                y = 640 + j * 130
                label(c, lab, 560, y + 50, 36, u, CREAM, 'r', F6)
                bw = 900 * amt / mx * u
                c.drawRoundRect(skia.Rect.MakeXYWH(600, y, bw, 70), 12, 12, P(A() if j == 0 else CREAM, 0.92 * a))
                label(c, val, 600 + bw + 24, y + 50, 40, u, AT() if j == 0 else CREAM, 'l', F7)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'remodel'
    return fn


# ---------- sales per shop: three bars ----------
def bars_scene(t0, rows, head=None, caps=(), foot=None, vmax=None):
    """vertical bars. rows: [(label, value, text, t_in, style)] style 'cream' | 'ghost' (dashed outline in the accent)"""
    BASE, HMAX = 840, 470
    n = len(rows)
    bw = 260
    xs = [W / 2 + (i - (n - 1) / 2) * 420 for i in range(n)]
    vm = vmax or max(r[1] for r in rows)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            label(c, head[0], W / 2, 196, 34, eo(pr(t, head[1], 0.45)) * 0.72, CREAM, 'c', F4)
        c.drawLine(xs[0] - 260, BASE, xs[-1] + 260, BASE, P(CREAM, 0.4 * a, stroke=3))
        for x, (lab, v, txt, ti, style) in zip(xs, rows):
            u = eio(pr(t, ti, 0.9)) * a
            if u <= 0:
                continue
            h = HMAX * v / vm * u
            r = skia.Rect.MakeXYWH(x - bw / 2, BASE - h, bw, h)
            if style == 'ghost':
                p = P(A(), a, stroke=4)
                p.setPathEffect(skia.DashPathEffect.Make([18, 12], 0))
                c.drawRoundRect(r, 12, 12, p)
                col = AT()
            else:
                c.drawRoundRect(r, 12, 12, P(CREAM, 0.9 * a))
                col = CREAM
            label(c, txt, x, BASE - h - 26, 50, eo(pr(t, ti + 0.6, 0.4)) * a, col, 'c', F7)
            label(c, lab, x, BASE + 56, 32, a * 0.75, CREAM, 'c', F5)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'bars'
    return fn


# ---------- a printed headline (typeset; the words and the source are real) ----------
def headline_scene(outlet, date, lines, key_line, key, t_in, t_mark, size=78):
    """a paper card with a news headline set in a serif, the marker sweeping the key words. Not a screenshot: our type,
    the outlet's name in small plain type, no logo, no page design."""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_in, 0.5))
        if a <= 0:
            return
        n = len(lines)
        cw = max(tw(s, SERIF, size) for s in lines) + 200
        cw = max(cw, 1100)
        ch = 210 + n * size * 1.22
        x, y = W / 2 - cw / 2, H / 2 - ch / 2 + 20 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        sp = P('#000000', 0.55)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 34))
        rrect(c, x + 6, y + 26, cw - 12, ch, 26, sp)
        rrect(c, x, y, cw, ch, 26, P(PAPER))
        text(c, outlet, x + 100, y + 86, F6, 30, INK, 'l', 0.8)
        text(c, date, x + cw - 100, y + 86, F4, 28, INK, 'r', 0.55)
        c.drawLine(x + 100, y + 112, x + cw - 100, y + 112, P(INK, 0.18, stroke=2))
        ys = [y + 150 + size + i * size * 1.22 for i in range(n)]
        ln = lines[key_line]
        i0 = ln.index(key)
        kx = x + 100 + tw(ln[:i0], SERIF, size)
        u = eio(pr(t, t_mark, 0.8))
        if u > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(kx - 10, ys[key_line] - size * 0.80, (tw(key, SERIF, size) + 20) * u, size * 1.02), 7, 7, P(A(), 0.55))
        for s, yy in zip(lines, ys):
            text(c, s, x + 100, yy, SERIF, size, INK, 'l', 1.0)
        c.restore()
    fn.__name__ = 'headline:' + outlet
    return fn
