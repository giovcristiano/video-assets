"""Airline film (NomicsTube film 9, key `air`), first set of drawings (27 Nov 2026). Same solid-panel look as the gas
station film. Every figure sits on something from an airline: the boarding pass, the departures board, the fuelling
meter under a wing, the aircraft from the side with its lease meter, the seat map, seat rows from the side.
Rules: no source credits under figures; no text across the lines of a drawing (labels in clear space, tied on with a
bracket or a leader); solid shapes with soft shadows; no logos or liveries (names in plain type only)."""
import math
import random
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, swap_line, tail
from nt_kit import tnum, fig_value, cur_phase, split_scene, bracket, leader

INKD = '#0B0908'
PAPER_K = '#E9E2D4'
BODY = '#CFC9BD'        # an aircraft's skin on the dark stage
BODY2 = '#A9A397'
SEAT = '#5A5146'
GREY = '#7A7166'


def soft_shadow(c, x, y, w, h, r, a, blur_=26, dy=18):
    sp = P('#000000', 0.5 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur_))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 4, y + dy, w - 8, h), r, r, sp)


def glow_text(c, s, x, base, size, a, align='l', fname=F7, color=None, glow=0.35):
    """lit characters on a display: digits in fixed slots, a soft glow in the accent"""
    w = tnum(None, s, 0, 0, size, CREAM, 1.0, fname)
    xr = x + w if align == 'l' else (x + w / 2 if align == 'c' else x)
    if a <= 0:
        return w
    g = P(A(), glow * a)
    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 18))
    c.saveLayer(None, g); tnum(c, s, xr, base, size, A(), 1.0, fname, False); c.restore()
    tnum(c, s, xr, base, size, color or AT(), a, fname, False)
    return w


def plain_text(c, s, x, base, size, a, align='l', fname=F6, color=None):
    w = tnum(None, s, 0, 0, size, CREAM, 1.0, fname)
    xr = x + w if align == 'l' else (x + w / 2 if align == 'c' else x)
    if a > 0:
        tnum(c, s, xr, base, size, color or CREAM, a, fname, False)
    return w


# ---------- the boarding pass ----------
def _pass(c, x, y, L, Hh, a, perf=250):
    """a paper boarding pass: the card, its perforation and the two notches. returns the card's path"""
    soft_shadow(c, x, y, L, Hh, 24, a)
    path = skia.Path(); path.addRoundRect(skia.Rect.MakeXYWH(x, y, L, Hh), 24, 24)
    c.drawPath(path, P(PAPER_K, a))
    return path


def _perf(c, x, y, Hh, a, perf=250):
    d = P(INK, 0.28 * a, stroke=3)
    d.setPathEffect(skia.DashPathEffect.Make([10, 10], 0))
    c.drawLine(x + perf, y + 26, x + perf, y + Hh - 26, d)
    for yy in (y, y + Hh):
        c.drawCircle(x + perf, yy, 17, P('#15120F', a))


def ticket_scene(t0, fare, keep=None, head=None, lines=(), caps=(), fare_word='AVERAGE FARE, 2025'):
    """the boarding pass as the fare. fare: (t_a, t_b, value, fmt) printed on it; keep: (t, share of the length, big text,
    small text) a sliver torn off its end, lit in the accent, with its label in clear space under the pass."""
    L, Hh = 1300, 440
    X0, Y0 = W / 2 - L / 2 - 20, 250

    def face(c, t, a):
        path = _pass(c, X0, Y0, L, Hh, a)
        c.save(); c.clipPath(path, skia.ClipOp.kIntersect, True)
        c.drawRect(skia.Rect.MakeXYWH(X0, Y0, L, 88), P(A(), a))
        c.restore()
        text(c, 'BOARDING PASS', X0 + 292, Y0 + 58, F7, 34, Hs.ON_ACC, 'l', a, 3)
        text(c, 'ECONOMY', X0 + L - 80, Y0 + 58, F6, 28, Hs.ON_ACC, 'r', 0.8 * a, 3)
        text(c, 'NT 387', X0 + 44, Y0 + 58, F7, 34, Hs.ON_ACC, 'l', a, 2)
        _perf(c, X0, Y0, Hh, a)
        # the stub: seat, gate and a barcode
        for i, (k, v) in enumerate((('SEAT', '14C'), ('GATE', 'B7'))):
            text(c, k, X0 + 44 + i * 100, Y0 + 150, F5, 22, GREY, 'l', a, 2)
            text(c, v, X0 + 44 + i * 100, Y0 + 196, F7, 40, INK, 'l', a)
        rng = random.Random(4)
        bx = X0 + 44
        while bx < X0 + 200:
            w_ = rng.choice((3, 3, 5, 8))
            c.drawRect(skia.Rect.MakeXYWH(bx, Y0 + 250, w_, 140), P(INK, 0.85 * a))
            bx += w_ + rng.choice((3, 4, 6))
        # the main part
        for i, (k, v) in enumerate((('PASSENGER', 'THE AVERAGE PASSENGER'), ('ROUTE', 'INSIDE AMERICA'))):
            text(c, k, X0 + 292, Y0 + 150 + i * 116, F5, 22, GREY, 'l', a, 2)
            text(c, v, X0 + 292, Y0 + 194 + i * 116, F6, 34, INK, 'l', a, 1)
        text(c, 'BOARDING', X0 + 292, Y0 + 382, F5, 22, GREY, 'l', a, 2)
        text(c, 'ZONE 4', X0 + 440, Y0 + 384, F6, 30, INK, 'l', a, 1)
        text(c, fare_word, X0 + L - 80, Y0 + 150, F5, 22, GREY, 'r', a, 2)
        ta, tb, v, fmt = fare
        if t >= ta - 0.05:
            u = eo(pr(t, ta, max(tb - ta, 0.01)))
            fa = eo(pr(t, ta - 0.05, 0.25))
            tnum(c, fmt(v * u), X0 + L - 76, Y0 + 372, 184 * settle(t, tb), INK, a * fa, F7, False)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        dy = 16 * (1 - a)
        c.save(); c.translate(0, dy)
        uk = eio(pr(t, keep[0], 0.7)) if keep else 0.0
        sl = L * keep[1] if keep else 0
        if uk <= 0:
            face(c, t, a)
        else:
            dx = 34 * uk
            c.save(); c.clipRect(skia.Rect.MakeLTRB(0, 0, X0 + L - sl, H)); face(c, t, a); c.restore()
            # the dimmed body tells the eye where the money went
            c.save(); c.clipRect(skia.Rect.MakeLTRB(X0 + L - sl + dx, 0, W, H)); c.translate(dx, 0)
            soft_shadow(c, X0 + L - sl, Y0, sl, Hh, 8, a * uk, 14, 12)
            pth = skia.Path(); pth.addRoundRect(skia.Rect.MakeXYWH(X0 + L - sl - 30, Y0, sl + 30, Hh), 24, 24)
            c.drawPath(pth, P(mix(PAPER_K, A(), uk), a))
            c.restore()
            xs = X0 + L - sl / 2 + dx
            la = eo(pr(t, keep[0] + 0.35, 0.5))
            if la > 0:
                c.drawLine(xs, Y0 + Hh + 14, xs, Y0 + Hh + 64, P(AT(), 0.8 * la, stroke=3))
                c.drawCircle(xs, Y0 + Hh + 14, 6, P(AT(), la))
                wbig = tw(keep[2], F7, 104)
                text(c, keep[2], xs + 26, Y0 + Hh + 168, F7, 104, AT(), 'r', la)
                text(c, keep[3], xs + 26 - wbig - 30, Y0 + Hh + 162, F5, 38, CREAM, 'r', 0.85 * la)
        c.restore()
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'ticket'
    return fn


def passcut_scene(t0, segs, head=None, lines=(), caps=(), total=None, L=1480, Hh=270, y0=500):
    """the boarding pass torn along its length into coupons: who takes each part of a dollar.
    segs: [(size, label, value text, t_in, style)] style 'acc' | 'dim'. Each coupon is tinted when it is named and gets
    a bracket above the pass with its value and label over it (two heights, so narrow neighbours do not collide)."""
    X0 = W / 2 - L / 2
    tot = total or sum(s_[0] for s_ in segs)
    BAND = 70

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        path = _pass(c, X0, y0, L, Hh, a)
        c.save(); c.clipPath(path, skia.ClipOp.kIntersect, True)
        cum = 0.0
        geo = []
        for j, (sz, lab, val, ti, style) in enumerate(segs):
            u = eo(pr(t, ti, 0.6))
            x0, x1 = X0 + cum / tot * L, X0 + (cum + sz) / tot * L
            geo.append((x0, x1, u))
            if u > 0 and style != 'none':
                r = skia.Rect.MakeLTRB(x0, y0 + BAND, x0 + (x1 - x0) * u, y0 + Hh)
                c.drawRect(r, P(A(), 0.95 * a) if style == 'acc' else P(INK, (0.50 + 0.14 * (j % 2)) * a))
            cum += sz
        c.drawRect(skia.Rect.MakeXYWH(X0, y0, L, BAND), P(INK, a))
        c.restore()
        text(c, 'BOARDING PASS', X0 + 44, y0 + 47, F7, 30, PAPER_K, 'l', 0.92 * a, 3)
        text(c, 'ONE DOLLAR OF AIRLINE MONEY', X0 + L - 44, y0 + 46, F6, 25, PAPER_K, 'r', 0.7 * a, 2)
        for (x0, x1, u) in geo[:-1]:            # the perforations between coupons
            if u <= 0:
                continue
            d = P(PAPER_K, 0.55 * a * u, stroke=3)
            d.setPathEffect(skia.DashPathEffect.Make([9, 9], 0))
            c.drawLine(x1, y0 + BAND + 8, x1, y0 + Hh - 22, d)
            c.drawCircle(x1, y0 + Hh, 15 * u, P('#120F0C', a))
        for j, ((sz, lab, val, ti, style), (x0, x1, u)) in enumerate(zip(segs, geo)):
            if u <= 0 or style == 'none':
                continue
            hi = (j % 2 == 1) and (x1 - x0) < 300
            by = y0 - 34
            ly = by - (150 if hi else 40)
            col_ = AT() if style == 'acc' else CREAM
            c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 8, by, max((x1 - x0 - 16) * u, 2), 5), 2, 2, P(col_, 0.8 * u))
            xm = (x0 + x1) / 2
            if hi:
                c.drawRect(skia.Rect.MakeXYWH(xm - 1.5, ly + 14, 3, by - ly - 14), P(col_, 0.5 * u))
            xt = min(xm, W - 70 - max(tw(lab, F5, 32), tw(val, F7, 50)) / 2)
            label(c, lab, xt, ly, 32, u * (0.95 if style != 'dim' else 0.8), col_, 'c', F5)
            label(c, val, xt, ly - 44, 50, u, col_, 'c', F7)
        swap_line(c, t, lines, y0 + Hh + 130)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'passcut'
    return fn


# ---------- the departures board ----------
def _takeoff(c, x, y, s, a):
    """a small solid aircraft climbing, for the board's header"""
    c.save(); c.translate(x, y); c.rotate(-18); c.scale(s, s)
    p = skia.Path(); p.addRoundRect(skia.Rect.MakeXYWH(-34, -6, 68, 12), 6, 6)
    c.drawPath(p, P(AT(), a))
    c.drawPath(mkpath([(-2, -2), (14, -2), (-6, -30), (-14, -30)], True), P(AT(), a))
    c.drawPath(mkpath([(-2, 2), (14, 2), (-6, 26), (-14, 26)], True), P(AT(), 0.75 * a))
    c.drawPath(mkpath([(-34, -4), (-24, -4), (-36, -20), (-42, -20)], True), P(AT(), a))
    c.restore()


def _cell(c, t, cell, x, base, size, align, a, cy):
    if not cell:
        return
    tc, content = cell[0], cell[1]
    style = cell[2] if len(cell) > 2 else None
    u = eo(pr(t, tc, 0.32))
    if u <= 0:
        return
    sy = u
    if isinstance(content, str):
        s = content
    elif len(content[0]) == 5:
        s = fig_value(content, t)[0]
    else:
        s = content[0][1]
        for (ts, txt) in content:
            if t >= ts:
                s = txt
        for (ts, txt) in content[1:]:
            v = pr(t, ts - 0.16, 0.32)
            if 0 < v < 1:
                sy = abs(1 - 2 * v)
            if ts - 0.16 <= t < ts:
                s_prev = content[0][1]
                for (t2, tx2) in content:
                    if t2 < ts:
                        s_prev = tx2
                s = s_prev
    c.save(); c.translate(0, cy); c.scale(1, max(sy, 0.02)); c.translate(0, -cy)
    if style == 'acc':
        glow_text(c, s, x, base, size, a, align)
    elif style == 'dim':
        plain_text(c, s, x, base, size, 0.5 * a, align, F6)
    else:
        plain_text(c, s, x, base, size, 0.95 * a, align, F6)
    c.restore()


def dep_scene(t0, rows, cols=None, head=None, lines=(), caps=(), title='Departures', sub=None, rh=None, sizes=(52, 52, 78),
              midx=0.50, mid_align='l', pw=1560, fade=(), name='board'):
    """the departures board. rows: [(left, mid, right)] each cell None or (t, content[, style]); content is a string, a
    list of counting phases [(t_a, t_b, v0, v1, fmt)] or a list of swaps [(t, text)] (the row flips to the new text);
    style 'acc' = lit in the accent, 'dim'. cols: the three small column heads. fade: [(row index, t)] rows that go dark."""
    n = len(rows)
    rh = rh or (190 if n <= 2 else (150 if n == 3 else (124 if n == 4 else 108)))
    X0 = W / 2 - pw / 2
    hh = 104 + (40 if cols else 0)
    ph = hh + n * (rh + 14) + 22
    Y0 = max(140, 530 - ph / 2)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        for rx in (X0 + 110, X0 + pw - 134):          # the rods it hangs from
            c.drawRect(skia.Rect.MakeXYWH(rx, 0, 24, Y0 + dy + 10), P(PAN2, a))
            c.drawRect(skia.Rect.MakeXYWH(rx, 0, 5, Y0 + dy + 10), P(EDGE, 0.10 * a))
        panel(c, X0, Y0 + dy, pw, ph, 26, a)
        _takeoff(c, X0 + 86, Y0 + 60 + dy, 1.0, a)
        text(c, title, X0 + 150, Y0 + 74 + dy, F6, 40, CREAM, 'l', 0.9 * a)
        if sub:
            sa = eo(pr(t, sub[0], 0.4))
            text(c, sub[1], X0 + pw - 60, Y0 + 72 + dy, F5, 30, CREAM, 'r', 0.6 * a * sa)
        c.drawRect(skia.Rect.MakeXYWH(X0 + 36, Y0 + 100 + dy, pw - 72, 3), P(EDGE, 0.14 * a))
        xl, xm, xr = X0 + 76, X0 + pw * midx, X0 + pw - 76
        if cols:
            for s_, x_, al_ in ((cols[0], xl, 'l'), (cols[1], xm, mid_align), (cols[2], xr, 'r')):
                if s_:
                    text(c, s_, x_, Y0 + 132 + dy, F5, 26, CREAM, al_, 0.55 * a, 1)
        y = Y0 + hh + dy
        for i, (lc, mc, rc) in enumerate(rows):
            fa = 1.0
            for (fi, tf) in fade:
                if fi == i:
                    fa = 1 - 0.72 * eo(pr(t, tf, 0.6))
            glass(c, X0 + 36, y, pw - 72, rh, 14, a)
            cy = y + rh / 2
            _cell(c, t, lc, xl, cy + sizes[0] * 0.36, sizes[0], 'l', a * fa, cy)
            _cell(c, t, mc, xm, cy + sizes[1] * 0.36, sizes[1], mid_align, a * fa, cy)
            _cell(c, t, rc, xr, cy + sizes[2] * 0.36, sizes[2], 'r', a * fa, cy)
            y += rh + 14
        swap_line(c, t, lines, min(Y0 + ph + 84, 972))
        tail(c, t, caps, None, 1036)
    fn.__name__ = name
    return fn


# ---------- an aircraft from the side ----------
def plane_side(c, x0, yc, L, a, fin=None, body=None, dim=0.0):
    """a single-aisle airliner seen from the side, nose to the right, as solid shapes. (x0, yc) = the tail end of the
    fuselage on its centre line; L = length. No livery: a plain body and a plain fin. returns the y of the ground."""
    r = 0.048 * L
    body = body or mix(BODY, PAN, dim)
    fin = fin or mix(A(), PAN2, dim)
    lw = mix(BODY2, PAN, dim)
    c.save(); c.translate(x0, yc)
    gy = r + 0.088 * L
    # the fin and the tailplane
    f = mkpath([(0.035 * L, -r * 0.85), (0.012 * L, -r - 0.150 * L), (0.072 * L, -r - 0.150 * L), (0.205 * L, -r * 0.95)], True)
    c.drawPath(f, P(fin, a)); c.drawPath(f, P(fin, a, stroke=0.006 * L))
    # gear
    for gx in (0.44 * L, 0.875 * L):
        c.drawRect(skia.Rect.MakeXYWH(gx - 0.004 * L, r * 0.6, 0.008 * L, gy - r * 0.6 - 0.012 * L), P(PAN2, a))
        c.drawCircle(gx, gy - 0.014 * L, 0.014 * L, P(INKD, a)); c.drawCircle(gx, gy - 0.014 * L, 0.014 * L, P(EDGE, 0.25 * a, stroke=2))
    # fuselage
    fu = skia.Path()
    fu.moveTo(0, -r * 0.55)
    fu.cubicTo(0.06 * L, -r * 0.95, 0.12 * L, -r, 0.18 * L, -r)
    fu.lineTo(0.87 * L, -r)
    fu.cubicTo(0.94 * L, -r, 0.985 * L, -r * 0.45, L, r * 0.22)
    fu.cubicTo(0.985 * L, r * 0.75, 0.94 * L, r, 0.90 * L, r)
    fu.lineTo(0.30 * L, r)
    fu.cubicTo(0.18 * L, r, 0.07 * L, r * 0.35, 0, -r * 0.18)
    fu.close()
    c.drawPath(fu, P(body, a))
    c.save(); c.clipPath(fu, skia.ClipOp.kIntersect, True)
    c.drawRect(skia.Rect.MakeLTRB(0, r * 0.45, L, r * 1.1), P(lw, a))
    c.restore()
    # windows and the cockpit glass
    n = 30
    for i in range(n):
        wx = 0.215 * L + (0.845 - 0.215) * L * i / (n - 1)
        c.drawRoundRect(skia.Rect.MakeXYWH(wx - 0.0045 * L, -r * 0.42, 0.009 * L, r * 0.34), 2, 2, P(INKD, 0.85 * a))
    c.drawPath(mkpath([(0.925 * L, -r * 0.62), (0.955 * L, -r * 0.62), (0.975 * L, -r * 0.22), (0.925 * L, -r * 0.22)], True), P(INKD, 0.9 * a))
    for dxp in (0.19, 0.895):
        c.drawRoundRect(skia.Rect.MakeXYWH(dxp * L, -r * 0.62, 0.017 * L, r * 1.0), 3, 3, P(lw, 0.9 * a, stroke=max(1.5, 0.002 * L)))
    st = mkpath([(0.018 * L, -r * 0.42), (0.150 * L, -r * 0.20), (0.150 * L, r * 0.02), (0.035 * L, -r * 0.16)], True)
    c.drawPath(st, P(lw, a))
    # the wing (seen edge-on, swept back) and the engine under it
    wg = mkpath([(0.585 * L, r * 0.50), (0.425 * L, r * 0.50), (0.335 * L, r * 1.42), (0.375 * L, r * 1.42)], True)
    c.drawPath(wg, P(lw, a)); c.drawPath(wg, P(INKD, 0.25 * a, stroke=2))
    c.drawRoundRect(skia.Rect.MakeXYWH(0.455 * L, r * 0.92, 0.105 * L, r * 0.98), r * 0.42, r * 0.42, P(mix(SEAT, PAN, dim), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(0.548 * L, r * 0.98, 0.012 * L, r * 0.86), 3, 3, P(INKD, 0.8 * a))
    c.restore()
    return yc + gy


def plane_scene(t0, fig=None, meter=None, head=None, lines=(), caps=(), tags=()):
    """the aircraft from the side. fig: (phases, lines) a counting figure over it. meter: [(label, t_a, t_b, v0, v1, fmt,
    accent?)] a lease meter standing under the plane: lit windows that count. tags: [(t, x, text)] words in clear space
    over the plane tied to it by a leader."""
    L = 1240
    X0 = W / 2 - L / 2
    YC = 470 if meter else 560

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        dx = -50 * (1 - a)
        gy = plane_side(c, X0 + dx, YC, L, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, gy, 1640, 6), 3, 3, P(EDGE, 0.25 * a))
        if fig:
            phases, fl = fig
            if t >= phases[0][0] - 0.15:
                s, sfull, tb = fig_value(phases, t)
                fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
                wv = tnum(None, sfull, 0, 0, 150, CREAM)
                tnum(c, s, W / 2 + wv / 2, 250 if not meter else 230, 150 * settle(t, tb), CREAM, fa)
                swap_line(c, t, fl, (250 if not meter else 230) + 66, 38)
        if meter:
            n = len(meter)
            mw, mh = 760, 150
            gap = 40
            x = W / 2 - (n * mw + (n - 1) * gap) / 2
            y = gy + 56
            for (lab, ta, tb, v0, v1, fmt, *acc) in meter:
                ma = eo(pr(t, ta - 0.45, 0.4))
                if ma > 0:
                    panel(c, x, y + 10 * (1 - ma), mw, mh, 22, a * ma)
                    glass(c, x + 22, y + 22 + 10 * (1 - ma), mw - 44, mh - 44, 12, a * ma)
                    label(c, lab, x + 50, y + mh / 2 + 12, 34, 0.72 * a * ma, CREAM, 'l', F5)
                    if t >= ta - 0.02:
                        u = eo(pr(t, ta, max(tb - ta, 0.01)))
                        s = fmt(lerp(v0, v1, u))
                        if acc and acc[0]:
                            glow_text(c, s, x + mw - 50, y + mh / 2 + 30, 84 * settle(t, tb), a * ma, 'r')
                        else:
                            tnum(c, s, x + mw - 50, y + mh / 2 + 30, 84 * settle(t, tb), CREAM, a * ma, F7, False)
                x += mw + gap
        for (tt, x_, txt) in tags:
            leader(c, x_, YC - 0.048 * L - 8, x_, YC - 300, txt, eo(pr(t, tt, 0.45)), 'c', 40)
        swap_line(c, t, lines, 972 if meter else gy + 96)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'plane'
    return fn


# ---------- fuelling: the meter on the truck, the hose, the wing ----------
def fuel_scene(t0, rows, head=None, lines=(), caps=(), flow=None):
    """the fuelling truck's meter with its hose up to the wing. rows: [(label, t_a, t_b, v0, v1, fmt, accent?)];
    flow: (t_a, t_b) fuel moves along the hose between these times."""
    n = len(rows)
    PW, RH = 900, 150
    PH_ = 70 + n * (RH + 18) + 26
    X0, Y0 = 150, 250

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        gy = Y0 + PH_ + 70
        c.drawRoundRect(skia.Rect.MakeXYWH(90, gy, 1740, 6), 3, 3, P(EDGE, 0.25 * a))
        # the wing over the truck, its engine, and the fuelling port under it
        wing = skia.Path()
        wing.moveTo(1130, 250); wing.cubicTo(1300, 214, 1640, 204, 1840, 214)
        wing.lineTo(1840, 262); wing.cubicTo(1640, 268, 1300, 286, 1130, 274); wing.close()
        c.drawPath(wing, P(BODY, a))
        c.save(); c.clipPath(wing, skia.ClipOp.kIntersect, True)
        c.drawRect(skia.Rect.MakeLTRB(1100, 256, 1860, 300), P(BODY2, a)); c.restore()
        c.drawRect(skia.Rect.MakeXYWH(1560, 262, 34, 36), P(BODY2, a))
        nac = skia.Path()
        nac.moveTo(1452, 304); nac.lineTo(1660, 296); nac.cubicTo(1720, 300, 1770, 330, 1790, 366)
        nac.cubicTo(1770, 402, 1720, 432, 1660, 438); nac.lineTo(1452, 430); nac.close()
        c.drawPath(nac, P(SEAT, a)); c.drawPath(nac, P(SEAT, a, stroke=10))
        c.drawRoundRect(skia.Rect.MakeXYWH(1444, 298, 26, 138), 10, 10, P(BODY, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(1444, 312, 12, 110), 6, 6, P(INKD, 0.85 * a))
        c.drawPath(mkpath([(1700, 322), (1820, 366), (1700, 410)], True), P(PAN2, a))
        px_, py_ = 1290, 280
        c.drawRoundRect(skia.Rect.MakeXYWH(px_ - 30, py_ - 6, 60, 22), 6, 6, P(PAN2, a))
        # the hose
        hp = skia.Path()
        hp.moveTo(X0 + PW - 6, Y0 + PH_ - 90 + dy)
        hp.cubicTo(X0 + PW + 260, Y0 + PH_ - 90, px_ + 150, 760, px_ + 40, 560)
        hp.cubicTo(px_ - 20, 450, px_, 380, px_, py_ + 16)
        c.drawPath(hp, P(INKD, a, stroke=30)); c.drawPath(hp, P(PAN2, a, stroke=20))
        if flow and flow[0] <= t <= flow[1] + 0.4:
            fa = eo(pr(t, flow[0], 0.4)) * (1 - eo(pr(t, flow[1], 0.4)))
            d = P(A(), 0.95 * fa * a, stroke=8)
            d.setPathEffect(skia.DashPathEffect.Make([26, 30], -(t * 170) % 56))
            c.drawPath(hp, d)
        c.drawRoundRect(skia.Rect.MakeXYWH(px_ - 20, py_ + 12, 40, 44), 8, 8, P(SEAT, a))
        # the meter cabinet on its wheels
        for wx in (X0 + 150, X0 + PW - 150):
            c.drawCircle(wx, gy - 34, 36, P(INKD, a)); c.drawCircle(wx, gy - 34, 36, P(EDGE, 0.22 * a, stroke=3)); c.drawCircle(wx, gy - 34, 12, P(PAN2, a))
        panel(c, X0, Y0 + dy, PW, PH_, 28, a)
        y = Y0 + 44 + dy
        for (lab, ta, tb, v0, v1, fmt, *acc) in rows:
            glass(c, X0 + 40, y, PW - 80, RH, 14, a)
            ra = eo(pr(t, ta - 0.4, 0.4))
            label(c, lab, X0 + 72, y + RH / 2 + 12, 34, 0.72 * a * ra, CREAM, 'l', F5)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                s = fmt(lerp(v0, v1, u))
                if acc and acc[0]:
                    glow_text(c, s, X0 + PW - 74, y + RH / 2 + 36, 100 * settle(t, tb), a, 'r')
                else:
                    tnum(c, s, X0 + PW - 74, y + RH / 2 + 36, 100 * settle(t, tb), CREAM, a, F7, False)
            y += RH + 18
        for i, (tl, txt) in enumerate(lines):
            la = eo(pr(t, tl, 0.5))
            if i + 1 < len(lines):
                la *= 1 - eo(pr(t, lines[i + 1][0] - 0.1, 0.35))
            if la > 0:
                text(c, txt, 1610, 640 + 10 * (1 - eo(pr(t, tl, 0.5))), F4, 40, CREAM, 'c', 0.8 * la)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'fuel'
    return fn


# ---------- the seat map ----------
def fuselage_plan(c, x0, x1, yc, hw, a, wings=True):
    """the cabin seen from above, nose to the left: a solid body with a soft shadow. returns its path"""
    if wings:
        xm = (x0 + x1) / 2 + 40
        for sg in (-1, 1):
            c.drawPath(mkpath([(xm - 170, yc + sg * (hw - 6)), (xm + 110, yc + sg * (hw - 6)), (xm + 136, yc + sg * (hw + 34)), (xm - 120, yc + sg * (hw + 34))], True), P(PAN2, a))
            c.drawPath(mkpath([(x1 - 150, yc + sg * (hw - 40)), (x1 - 60, yc + sg * (hw - 40)), (x1 - 40, yc + sg * (hw + 20)), (x1 - 100, yc + sg * (hw + 20))], True), P(PAN2, a))
    p = skia.Path()
    p.moveTo(x0, yc)
    p.cubicTo(x0 + 10, yc - hw * 0.72, x0 + 90, yc - hw, x0 + 190, yc - hw)
    p.lineTo(x1 - 150, yc - hw)
    p.cubicTo(x1 - 60, yc - hw, x1, yc - hw * 0.45, x1, yc)
    p.cubicTo(x1, yc + hw * 0.45, x1 - 60, yc + hw, x1 - 150, yc + hw)
    p.lineTo(x0 + 190, yc + hw)
    p.cubicTo(x0 + 90, yc + hw, x0 + 10, yc + hw * 0.72, x0, yc)
    p.close()
    sp = P('#000000', 0.5 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 26))
    c.save(); c.translate(0, 18); c.drawPath(p, sp); c.restore()
    c.drawPath(p, P(PAN, a)); c.drawPath(p, P(EDGE, 0.14 * a, stroke=2))
    # the cockpit glass
    c.drawPath(mkpath([(x0 + 56, yc - hw * 0.46), (x0 + 92, yc - hw * 0.62), (x0 + 92, yc + hw * 0.62), (x0 + 56, yc + hw * 0.46)], True), P(LCD, a))
    return p


def seat(c, x, y, w, h, col_, a):
    """one seat from above, facing the nose (left): the cushion and its backrest"""
    if a <= 0:
        return
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 6, 6, P(col_, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + w - w * 0.26, y, w * 0.26, h), 4, 4, P(INKD, 0.30 * a))


SM_X0, SM_X1, SM_YC, SM_HW = 110, 1810, 590, 150
SM_XS, SM_P = 318, 44


def seat_slots():
    """175 seats: (row, k, x, y). k 0..2 above the aisle, 3..5 below"""
    out = []
    for r in range(30):
        ks = (3, 4, 5) if r == 0 else ((0, 1, 4, 5) if r == 29 else range(6))
        for k in ks:
            out.append((r, k))
    return out


def seat_xy(r, k):
    x = SM_XS + r * SM_P
    y = (SM_YC - 22 - 38 * (k + 1) + 4) if k < 3 else (SM_YC + 22 + 38 * (k - 3))
    return x, y


def seatmap_scene(t0, fill, figs=(), head=None, lines=(), caps=(), profit=None, extra=None, empty_note=None):
    """a 737 with 175 seats seen from above. fill: (t_a, t_b) 143 seats fill in a wave, 32 stay empty.
    figs: [(x, phases, text under it)] counting figures in the clear space over the plane.
    profit: (t, text) the last four filled seats turn to the accent, with a label tied to them.
    extra: (t, text) one more row of six slides in at the back, five of them filled."""
    slots = seat_slots()
    assert len(slots) == 175
    rng = random.Random(11)
    cand = [i for i in range(175) if slots[i][0] < 27]
    empty = set(rng.sample(cand, 32))
    filled = [i for i in range(175) if i not in empty]
    assert len(filled) == 143
    prof = set(filled[-4:])

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        fuselage_plan(c, SM_X0, SM_X1, SM_YC, SM_HW, a)
        up = eo(pr(t, profit[0], 0.6)) if profit else 0.0
        for i, (r, k) in enumerate(slots):
            x, y = seat_xy(r, k)
            if i in empty:
                seat(c, x, y, 34, 34, SEAT, 0.55 * a)
                continue
            u = eo(pr(t, fill[0] + (fill[1] - fill[0]) * (r + 0.5 * (k % 3)) / 31, 0.35))
            col_ = mix(SEAT, CREAM, u)
            if i in prof and up > 0:
                col_ = mix(col_, A(), up)
            seat(c, x, y, 34, 34, col_, a * (0.55 + 0.45 * u))
        if extra:
            ue = eo(pr(t, extra[0], 0.7))
            if ue > 0:
                for k in range(6):
                    x, y = seat_xy(30, k)
                    lit = eo(pr(t, extra[0] + 0.5 + 0.12 * k, 0.4)) if k != 2 else 0.0
                    seat(c, x + 60 * (1 - ue), y, 34, 34, mix(SEAT, A(), lit), a * ue * (0.6 + 0.4 * lit))
                la = eo(pr(t, extra[0] + 0.4, 0.5))
                xe = SM_XS + 30 * SM_P + 17
                leader(c, xe, SM_YC - SM_HW - 8, xe - 90, SM_YC - SM_HW - 96, extra[1], la, 'r', 40, AT())
        if profit and up > 0:
            xs_ = [seat_xy(*slots[i]) for i in prof]
            ax = sum(p_[0] for p_ in xs_) / 4 + 17
            leader(c, ax, SM_YC + SM_HW + 8, ax - 60, SM_YC + SM_HW + 110, profit[1], eo(pr(t, profit[0] + 0.3, 0.5)), 'r', 40, AT())
        for (x, phases, txt) in figs:
            if t >= phases[0][0] - 0.15:
                s, sfull, tb = fig_value(phases, t)
                fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
                wv = tnum(None, sfull, 0, 0, 128, CREAM)
                tnum(c, s, x + wv / 2, 250, 128 * settle(t, tb), CREAM, fa)
                for j, part in enumerate(txt.split('|')):
                    label(c, part, x, 304 + j * 42, 34, 0.8 * fa * eo(pr(t, phases[0][0] + 0.2, 0.5)), CREAM, 'c', F4)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'seatmap'
    return fn


# ---------- seat rows from the side: the pitch ----------
def _seat_side(c, x, fy, s, a, col_=None):
    """one economy seat from the side, facing right; (x, fy) = the back of its base on the floor"""
    col_ = col_ or SEAT
    c.save(); c.translate(x, fy); c.scale(s, s)
    c.drawRect(skia.Rect.MakeXYWH(34, -74, 22, 74), P(PAN2, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(10, -8, 110, 10), 4, 4, P(PAN2, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(-4, -120, 176, 46), 16, 16, P(col_, a))
    bk = mkpath([(0, -108), (40, -108), (4, -400), (-36, -400)], True)
    c.drawPath(bk, P(col_, a)); c.drawPath(bk, P(col_, a, stroke=14))
    c.drawRoundRect(skia.Rect.MakeXYWH(-46, -446, 58, 70), 16, 16, P(mix(col_, CREAM, 0.25), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(26, -176, 112, 14), 6, 6, P(mix(col_, CREAM, 0.18), a))
    c.restore()


def pitch_scene(t0, keys, words, head=None, lines=(), caps=(), newrow=None):
    """economy seats from the side on a fixed stretch of cabin floor (140 inches). keys: [(t, inches, seconds)] the
    pitch over time; words: [(t, text)] the small line under the figure. At 28 inches a fifth row fits where four stood.
    newrow: (t, text) a label tied to the fifth row."""
    FY = 770
    XA, PXI = 300, 10.0
    S = 0.84

    def pitch(t):
        v = keys[0][1]
        for (tk, target, dur) in keys[1:]:
            if t >= tk:
                v = lerp(v, target, eio(pr(t, tk, max(dur, 0.01))))
        return v

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        p = pitch(t)
        panel(c, 230, 326, 1460, FY - 326 + 26, 22, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(230, 326, 1460, 44), 22, 22, P(PAN2, a))        # the overhead bins
        for k in range(1, 6):
            c.drawRect(skia.Rect.MakeXYWH(230 + k * 1460 / 6 - 2, 330, 4, 36), P(PAN, a))
        c.drawRect(skia.Rect.MakeXYWH(230, FY, 1460, 26), P('#3D352B', a))
        c.save(); c.clipRect(skia.Rect.MakeLTRB(236, 300, 1684, FY + 2))
        for i in range(5):
            x = XA + i * p * PXI
            al = 1.0 if i < 4 else clamp((30.4 - p) / 1.6)
            if al > 0:
                _seat_side(c, x, FY, S, a * al, mix(SEAT, A(), 0.85) if (i == 4) else None)
        c.restore()
        # the dimension under the floor, from one seat to the same point on the next
        x0_, x1_ = XA, XA + p * PXI
        yb = FY + 62
        c.drawRoundRect(skia.Rect.MakeXYWH(x0_, yb, x1_ - x0_, 5), 2, 2, P(AT(), 0.9 * a))
        for xx in (x0_, x1_):
            c.drawRoundRect(skia.Rect.MakeXYWH(xx - 2.5, yb - 16, 5, 37), 2, 2, P(AT(), 0.9 * a))
        label(c, 'one row to the next', x1_ + 28, yb + 14, 32, 0.8 * a, CREAM, 'l', F5)
        # the figure over the cabin
        s = f'{p:.0f}'
        wv = tnum(None, '35', 0, 0, 150, CREAM)
        wu = tw(' inches', F6, 64)
        xr = W / 2 + (wv - wu) / 2
        tnum(c, s, xr, 236, 150, CREAM, a)
        text(c, ' inches', xr, 236, F6, 64, AT(), 'l', a)
        swap_line(c, t, words, 302, 38)
        if newrow:
            un = eo(pr(t, newrow[0], 0.5)) * clamp((30.4 - p) / 1.6)
            x5 = XA + 4 * p * PXI + 60
            leader(c, x5, FY + 34, x5 - 40, FY + 126, newrow[1], un, 'r', 38, AT())
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'pitch'
    return fn
