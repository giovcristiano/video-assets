"""Drawings for the Costco film, third set (the extension, chapters j to q): three warehouses growing into their car
parks, a warehouse's steel frame going up beside its site board, the shopping cart filling with a year of trips, the
treasure-hunt pallet where things turn up and vanish (a boxed television, an armchair, tires, a ring box, gold bars, a
car, a casket), the racking slot that is not reordered, the shipping container on the quay and the tariff going out
and coming back, the fee timeline along the edge of the membership card, the year of membership booked month by month,
warehouse fronts by country, two fronts and the cents they keep, the chief executives' badges, the pay stubs, the
union contract, three rival fronts, the cartons of sales on pallets, the ticker board. Same rules as cst_draw.py:
solid panels with soft shadows, labels in clear space, no logos or wordmarks (names in plain text), no people."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *
from cst_draw import (SFX, cue, cue_count, cue_lines, cue_rows, soft, glow, vbr, cur_text, keyval, R, glass_rows, carton, pallet, sheet,
                      stamp, draw_card, mini_card, PAPER_T, PAPER_D, BOXC, BOXD, WOOD, STEEL, GREY, R_)
from cst_draw2 import RACK, mini_wh, fit_text

GOLD = '#D9AE48'
GOLD2 = '#A8822E'
TIRE = '#1A1714'
WATER = '#1C2A33'


def _sign_fig(c, t, x, y, w, h, a, lab, ta, tb, v0, v1, fmt, acc=True, size=76, lsize=28):
    """a small lit sign: a label at the top of its glass, the figure counting under it"""
    panel(c, x, y, w, h, 18, a, fill=PAN2)
    glass(c, x + 18, y + 18, w - 36, h - 36, 12, a)
    ra = eo(pr(t, ta - 0.35, 0.4))
    parts = lab.split('|') if lab else []
    for j, p_ in enumerate(parts):
        label(c, p_, x + w / 2, y + 18 + 40 + j * (lsize + 6), lsize, 0.72 * a * ra, CREAM, 'c', F5)
    if t >= ta - 0.02:
        u = eo(pr(t, ta, max(tb - ta, 0.01)))
        sz = fit(fmt(v1), size, w - 70, 40) * settle(t, tb)
        wv = tnum(None, fmt(v1), 0, 0, sz, CREAM)
        base = y + h - 18 - 26
        if acc:
            lit_text(c, fmt(lerp(v0, v1, u)), x + w / 2 + wv / 2, base, sz, a)
        else:
            tnum(c, fmt(lerp(v0, v1, u)), x + w / 2 + wv / 2, base, sz, CREAM, a)


def _board(c, t, x, y, w, rows, a, title=None, rh=118, gap=16, size=88, lsize=34):
    """a board on its panel holding lit rows; returns its height"""
    n = len(rows)
    top = 74 if title else 28
    h = top + n * (rh + gap) - gap + 28
    panel(c, x, y, w, h, 22, a, fill=PAN2)
    if title:
        text(c, title, x + 40, y + 52, F7, 28, CREAM, 'l', 0.85 * a, track=5)
        c.drawRect(R_(x + 40, y + 62, 96, 4), P(A(), a))
    glass_rows(c, t, x + 28, y + top, w - 56, rows, a, rh=rh, gap=gap, size=size, lsize=lsize)
    return h


# ---------- three warehouses growing into their car parks ----------
def _car_top(c, x, y, a, col_):
    """a car in its bay, seen from above"""
    c.drawRoundRect(R_(x, y, 30, 52), 9, 9, P(col_, a))
    c.drawRoundRect(R_(x + 4, y + 12, 22, 14), 4, 4, P('#0E0C0A', 0.7 * a))
    c.drawRoundRect(R_(x + 4, y + 34, 22, 9), 3, 3, P('#0E0C0A', 0.55 * a))


def carpark_scene(t0, lots, head=None, lines=(), caps=(), name='carparks'):
    """lots: [(t_in, sign label, (t_a, t_b, value, fmt), name lines, accent?)] up to three warehouses side by side,
    each with a lit sign over it and a car park in front whose bays fill in proportion to what it sells"""
    vmax = max(l[2][2] for l in lots)
    for i, l in enumerate(lots):
        if l[0] > t0 + 0.4:
            cue('lift', l[0], 63 + 3 * i)
        cue_count(l[2][0], l[2][1])
    cue_lines(lines)
    xs = {1: [960], 2: [640, 1280], 3: [380, 960, 1540]}[len(lots)]
    GY = 520
    COLS, ROWS = 8, 4
    rng = random.Random(11)
    order = list(range(COLS * ROWS))
    rng.shuffle(order)
    cols_ = [rng.choice(('#8E8577', '#5E6A72', '#B9AE9C', '#6E5A48', '#3E4A52', '#A39A8C')) for _ in range(COLS * ROWS)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        for cx, (tin, slab, (ta, tb, v, fmt), nm, acc) in zip(xs, lots):
            oa = a * (eo(pr(t, tin, 0.45)) if tin > t0 + 0.3 else 1.0)
            if oa <= 0:
                continue
            dy = 14 * (1 - oa / max(a, 1e-6))
            # the sign on its post
            c.drawRect(R_(cx - 7, 330 + dy, 14, 60), P(STEEL, oa))
            _sign_fig(c, t, cx - 200, 150 + dy, 400, 190, oa, slab, ta, tb, 0, v, fmt, acc, size=84)
            mini_wh(c, cx, GY + dy, 420, oa, 1.0 if acc else 0.0)
            # the car park
            px, py = cx - COLS * 46 / 2, GY + 64 + dy
            c.drawRoundRect(R_(px - 14, py - 10, COLS * 46 + 28, ROWS * 72 + 14), 8, 8, P('#1E1A16', oa))
            for r in range(ROWS):
                for k in range(COLS + 1):
                    c.drawRect(R_(px + k * 46 - 2, py + r * 72 + 4, 3, 56), P(CREAM, 0.16 * oa))
            n = round(COLS * ROWS * v / vmax)
            u = eo(pr(t, ta, max(tb - ta, 0.3) + 0.6))
            m = int(n * u + 0.999) if u > 0 else 0
            for j in range(m):
                q = order[j]
                r, k = divmod(q, COLS)
                _car_top(c, px + k * 46 + 8, py + r * 72 + 6, oa, mix(cols_[q], A(), 0.55) if acc else cols_[q])
            for j, s in enumerate(nm.split('|')):
                label(c, s, cx, py + ROWS * 72 + 52 + j * 40, (38 if j == 0 else 32), (0.9 if j == 0 else 0.7) * oa,
                      AT() if (acc and j == 0) else CREAM, 'c', F6 if j == 0 else F4)
        swap_line(c, t, lines, 1012, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the steel frame going up, and the site board ----------
def build_scene(t0, t_frame, rows, t_roof=None, t_cold=None, slab=None, board='THE SITE BOARD', head=None, lines=(), caps=(), name='build'):
    """a warehouse's steel frame rising on its slab: the columns go up one by one from t_frame, the roof beams at
    t_roof, the refrigeration plant on the roof at t_cold. Beside it the site board's lit rows. slab: (t, text) a
    bracket under the slab with the words below it."""
    GY = 800
    X0, X1 = 150, 1010
    NC = 8
    t_roof = t_roof if t_roof is not None else t_frame + 1.4
    if t_frame > t0 + 0.3:
        cue('roll', t_frame, t_frame + 1.2)
    if t_roof > t0 + 0.3:
        cue('lift', t_roof, 64)
    if t_cold:
        cue('lift', t_cold, 67)
    if slab:
        cue('soft', slab[0], 66)
    cue_rows(rows); cue_lines(lines)
    HT = 330

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        c.drawRoundRect(R_(90, GY, 1740, 7), 3, 3, P(EDGE, 0.25 * a))
        # the slab
        soft(c, X0 - 30, GY - 22, X1 - X0 + 60, 22, 4, a, 18, 10, 0.4)
        c.drawRect(R_(X0 - 30, GY - 22, X1 - X0 + 60, 22), P('#5E574C', a))
        c.drawRect(R_(X0 - 30, GY - 22, X1 - X0 + 60, 5), P('#FFFFFF', 0.10 * a))
        # the columns
        top = GY - 22 - HT
        xs = [X0 + i * (X1 - X0) / (NC - 1) for i in range(NC)]
        for i, x in enumerate(xs):
            u = eio(pr(t, t_frame + 0.14 * i, 0.5)) if t_frame > t0 + 0.3 else 1.0
            if u <= 0:
                continue
            hgt = HT * u
            c.drawRect(R_(x - 11, GY - 22 - hgt, 22, hgt), P('#6B6255', a))
            c.drawRect(R_(x - 11, GY - 22 - hgt, 6, hgt), P('#FFFFFF', 0.10 * a))
            c.drawRect(R_(x - 18, GY - 30, 36, 8), P('#4A4339', a))
        # the roof beams and the joists between them
        ur = eo(pr(t, t_roof, 0.7)) if t_roof > t0 + 0.3 else 1.0
        if ur > 0:
            ww = (X1 - X0 + 40) * ur
            c.drawRect(R_(X0 - 20, top - 26, ww, 26), P('#7A7062', a))
            c.drawRect(R_(X0 - 20, top - 26, ww, 6), P('#FFFFFF', 0.12 * a))
            for i in range(NC - 1):
                xa, xb = xs[i], xs[i + 1]
                if xb > X0 - 20 + ww:
                    break
                for k in range(4):
                    x_ = xa + (xb - xa) * (k + 0.5) / 4
                    c.drawRect(R_(x_ - 3, top, 6, 34), P('#5A5246', 0.9 * a))
                c.drawRect(R_(xa, top + 34, xb - xa, 7), P('#5A5246', 0.9 * a))
            # the bracing in the end bays
            for (xa, xb) in ((xs[0], xs[1]), (xs[-2], xs[-1])):
                if xb <= X0 - 20 + ww:
                    for (p0, p1) in (((xa, top + 41), (xb, GY - 22)), ((xb, top + 41), (xa, GY - 22))):
                        c.drawLine(p0[0], p0[1], p1[0], p1[1], P('#4F483D', 0.9 * a, stroke=7))
        # the refrigeration plant on the roof
        if t_cold:
            uc = eo(pr(t, t_cold, 0.5))
            for j, bx in enumerate((X0 + 160, X0 + 380, X0 + 600)):
                uu = eo(pr(t, t_cold + 0.15 * j, 0.45))
                if uu > 0:
                    by = top - 26 - 70 + 12 * (1 - uu)
                    soft(c, bx, by, 150, 70, 6, a * uu, 12, 8, 0.4)
                    c.drawRoundRect(R_(bx, by, 150, 70), 6, 6, P('#8A8174', a * uu))
                    for k in range(2):
                        c.drawCircle(bx + 42 + k * 66, by + 35, 24, P('#3D372F', a * uu))
                        c.drawCircle(bx + 42 + k * 66, by + 35, 8, P('#8A8174', a * uu))
        if slab:
            us = eo(pr(t, slab[0], 0.5))
            if us > 0:
                c.drawRoundRect(R_(X0 - 30, GY + 30, (X1 - X0 + 60) * us, 5), 2, 2, P(AT(), 0.85 * us))
                for j, s in enumerate(slab[1].split('|')):
                    label(c, s, (X0 + X1) / 2, GY + 84 + j * 42, 38 if j == 0 else 32, us * (1 if j == 0 else 0.75), AT() if j == 0 else CREAM, 'c', F6 if j == 0 else F4)
        # the site board on its two posts
        BX, BW = 1110, 700
        n = len(rows)
        bh = 74 + n * (118 + 16) - 16 + 28
        BY = GY - 120 - bh
        for px in (BX + 120, BX + BW - 120):
            c.drawRect(R_(px - 9, BY + bh - 6, 18, GY - BY - bh + 6), P(STEEL, a))
        _board(c, t, BX, BY, BW, rows, a, board)
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the shopping cart, from the side ----------
def draw_cart(c, x, gy, a, fill=0.0, line=None):
    """a shopping cart from the side, standing on gy, its basket from x to x + 620. fill 0..1: how high the cartons in
    the basket reach. line: a dashed level across the basket at that fraction. Returns the basket's box."""
    BW, BHt = 620, 330
    bx0, by0 = x, gy - 140 - BHt
    # the frame and the wheels
    c.drawRect(R_(bx0 + 40, gy - 140, 560, 16), P('#6E6458', a))
    c.drawPath(mkpath([(bx0 + 70, gy - 124), (bx0 + 90, gy - 36), (bx0 + 104, gy - 36), (bx0 + 86, gy - 124)], True), P('#6E6458', a))
    c.drawPath(mkpath([(bx0 + 540, gy - 124), (bx0 + 520, gy - 36), (bx0 + 534, gy - 36), (bx0 + 556, gy - 124)], True), P('#6E6458', a))
    c.drawRect(R_(bx0 + 96, gy - 60, 430, 10), P('#5A5246', a))
    for wx in (bx0 + 97, bx0 + 527):
        c.drawCircle(wx, gy - 26, 26, P('#15120F', a))
        c.drawCircle(wx, gy - 26, 9, P('#8A8174', a))
    # the handle
    c.drawPath(mkpath([(bx0 + BW - 10, by0 + 20), (bx0 + BW + 110, by0 - 40), (bx0 + BW + 124, by0 - 22), (bx0 + BW + 4, by0 + 40)], True), P('#6E6458', a))
    c.drawRoundRect(R_(bx0 + BW + 92, by0 - 64, 64, 34), 12, 12, P(A(), a))
    # the basket: a solid back panel, the cartons, then the front slats
    basket = mkpath([(bx0, by0), (bx0 + BW, by0), (bx0 + BW - 60, by0 + BHt), (bx0 + 60, by0 + BHt)], True)
    soft(c, bx0 + 40, by0, BW - 80, BHt, 10, a, 24, 14, 0.45)
    c.drawPath(basket, P('#2A2520', a))
    fh = BHt * clamp(fill)
    if fh > 0:
        c.save()
        c.clipPath(basket, skia.ClipOp.kIntersect, True)
        c.clipRect(R_(bx0, by0 + BHt - fh, BW, fh))
        rng = random.Random(5)
        rows_, cols_ = 5, 6
        bw_, bh_ = BW / cols_, BHt / rows_
        for r in range(rows_):
            for k in range(cols_):
                ccol = rng.choice((BOXC, BOXD, '#D8CDB8', BOXC, '#9C3B33'))
                carton(c, bx0 + k * bw_ + 3, by0 + BHt - (r + 1) * bh_ + 3, bw_ - 6, bh_ - 6, a, mix(BOXC, ccol, 0.6), tape=(r + k) % 2 == 0)
        c.restore()
    c.save()
    c.clipPath(basket, skia.ClipOp.kIntersect, True)
    for k in range(1, 9):
        xx = bx0 + k * BW / 9
        c.drawRect(R_(xx - 3, by0, 6, BHt), P('#8A8174', 0.55 * a))
    for k in range(1, 4):
        c.drawRect(R_(bx0, by0 + k * BHt / 4 - 3, BW, 6), P('#8A8174', 0.45 * a))
    c.restore()
    c.drawPath(basket, P('#9A9083', a, stroke=8))
    c.drawRect(R_(bx0 - 8, by0 - 8, BW + 16, 16), P('#A39A8C', a))
    if line is not None:
        ly = by0 + BHt * (1 - line)
        d = P(AT(), 0.9 * a, stroke=5, cap='butt')
        d.setPathEffect(skia.DashPathEffect.Make([18, 12], 0))
        c.drawLine(bx0 - 70, ly, bx0 + BW + 40, ly, d)
    return bx0, by0, BW, BHt


def cart_scene(t0, rows, fill, line=None, head=None, lines=(), caps=(), name='cart'):
    """the cart filling with cartons while the board counts. fill: [(t, fraction, seconds)] keys of the basket's fill;
    line: (t, fraction, [words]) a dashed level across the basket and its words to the left of it, in clear space"""
    cue_rows(rows)
    for (tk, v, d) in fill[1:]:
        cue('roll', tk, tk + d) if d >= 0.3 else cue('land', tk)
    if line:
        cue('lift', line[0], 69)
    cue_lines(lines)
    CX, GY = 200, 860

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        c.drawRoundRect(R_(90, GY, 1740, 7), 3, 3, P(EDGE, 0.25 * a))
        f = keyval(fill, t)
        la = eo(pr(t, line[0], 0.5)) if line else 0.0
        bx0, by0, BW, BHt = draw_cart(c, CX, GY, a, f, line[1] if (line and la > 0) else None)
        if line and la > 0:
            ly = by0 + BHt * (1 - line[1])
            for j, s in enumerate(line[2]):
                label(c, s, bx0 + BW / 2, by0 - 100 - 46 * (len(line[2]) - 1 - j), 40 if j == 0 else 32, la * (1 if j == 0 else 0.8), AT() if j == 0 else CREAM, 'c', F6 if j == 0 else F4)
            c.drawRect(R_(bx0 + BW / 2 - 1.5, by0 - 84, 3, ly - by0 + 84 - 10), P(AT(), 0.6 * la))
        n = len(rows)
        bh = 28 + n * (130 + 16) - 16 + 28
        _board(c, t, 1030, 520 - bh / 2, 780, rows, a, None, rh=130, size=96, lsize=34)
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the treasure-hunt pallet ----------
def _tv_box(c, cx, base, a):
    w, h = 460, 300
    x, y = cx - w / 2, base - h
    carton(c, x, y, w, h, a, '#C2A274', tape=False)
    c.drawRoundRect(R_(x + 40, y + 40, w - 80, h - 110), 8, 8, P('#15120F', a))
    c.drawRect(R_(x + 40, y + 40, w - 80, h - 110), lin(x + 40, y + 40, x + w - 40, y + h - 70, [(0, '#3A4A58', 0.9), (0.6, '#1E262E', 0.9), (1, '#2A2018', 0.9)], a))
    c.drawRect(R_(cx - 60, y + h - 70, 120, 10), P('#15120F', a))
    for hx in (x + 70, x + w - 130):
        c.drawRoundRect(R_(hx, y + h - 46, 60, 18), 9, 9, P('#7E6440', a))


def _chair(c, cx, base, a):
    body, dark = '#5E6A72', '#46525A'
    c.drawRoundRect(R_(cx - 190, base - 300, 380, 200), 40, 40, P(dark, a))
    c.drawRoundRect(R_(cx - 220, base - 170, 440, 100), 30, 30, P(body, a))
    c.drawRoundRect(R_(cx - 250, base - 230, 90, 170), 30, 30, P(body, a))
    c.drawRoundRect(R_(cx + 160, base - 230, 90, 170), 30, 30, P(body, a))
    c.drawRoundRect(R_(cx - 180, base - 290, 360, 40), 20, 20, P('#FFFFFF', 0.08 * a))
    for lx in (cx - 200, cx + 180):
        c.drawRect(R_(lx, base - 70, 20, 70), P('#3A2A1E', a))


def _tires(c, cx, base, a):
    for k, ox in enumerate((-150, 150)):
        x = cx + ox
        c.drawCircle(x, base - 140, 140, P(TIRE, a))
        for j in range(16):
            ang = j * math.pi / 8
            c.drawCircle(x + 128 * math.cos(ang), base - 140 + 128 * math.sin(ang), 9, P('#2E2924', a))
        c.drawCircle(x, base - 140, 86, P('#2A2520', a))
        c.drawCircle(x, base - 140, 70, P('#8A8174', a))
        c.drawCircle(x, base - 140, 26, P('#5A5246', a))
        for j in range(5):
            ang = j * 2 * math.pi / 5
            c.drawCircle(x + 46 * math.cos(ang), base - 140 + 46 * math.sin(ang), 7, P('#3D372F', a))


def _ringbox(c, cx, base, a):
    c.drawRoundRect(R_(cx - 150, base - 150, 300, 150), 18, 18, P('#2E2A3A', a))
    c.drawRoundRect(R_(cx - 130, base - 130, 260, 110), 12, 12, P('#3E3850', a))
    lid = mkpath([(cx - 150, base - 150), (cx + 150, base - 150), (cx + 130, base - 330), (cx - 130, base - 330)], True)
    c.drawPath(lid, P('#26222F', a))
    c.drawPath(mkpath([(cx - 120, base - 160), (cx + 120, base - 160), (cx + 104, base - 312), (cx - 104, base - 312)], True), P('#3E3850', a))
    c.drawCircle(cx, base - 96, 46, P(GOLD, a, stroke=16))
    c.drawPath(mkpath([(cx - 26, base - 150), (cx + 26, base - 150), (cx + 14, base - 176), (cx - 14, base - 176)], True), P('#E8F0F4', a))
    g = P('#FFFFFF', 0.45 * a)
    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 12))
    c.drawCircle(cx, base - 160, 22, g)


def _gold(c, cx, base, a, n=6):
    """one-ounce bars, stacked in a small pyramid"""
    bw, bh = 150, 58
    rows = [(3, 0), (2, 1), (1, 2)][:3]
    k = 0
    for cnt, r in rows:
        for i in range(cnt):
            if k >= n:
                break
            x = cx - cnt * (bw + 12) / 2 + i * (bw + 12) + 6
            y = base - (r + 1) * (bh + 6)
            soft(c, x, y, bw, bh, 6, a, 12, 8, 0.35)
            c.drawPath(mkpath([(x, y + bh), (x + bw, y + bh), (x + bw - 18, y), (x + 18, y)], True), P(GOLD2, a))
            c.drawPath(mkpath([(x + 18, y + 8), (x + bw - 18, y + 8), (x + bw - 26, y + bh - 10), (x + 26, y + bh - 10)], True), P(GOLD, a))
            c.drawRect(R_(x + 30, y + 14, bw - 60, 8), P('#FFF2C0', 0.45 * a))
            k += 1
    g = P(GOLD, 0.18 * a)
    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 40))
    c.drawRect(R_(cx - 240, base - 200, 480, 200), g)


def _car(c, cx, base, a):
    body = mix('#8A8174', A(), 0.25)
    c.drawPath(mkpath([(cx - 330, base - 60), (cx - 320, base - 130), (cx - 200, base - 150), (cx - 110, base - 236), (cx + 120, base - 236),
                       (cx + 220, base - 150), (cx + 320, base - 130), (cx + 340, base - 60)], True), P(body, a))
    c.drawPath(mkpath([(cx - 92, base - 220), (cx + 6, base - 220), (cx + 6, base - 156), (cx - 170, base - 156)], True), P('#1E262E', a))
    c.drawPath(mkpath([(cx + 22, base - 220), (cx + 112, base - 220), (cx + 190, base - 156), (cx + 22, base - 156)], True), P('#1E262E', a))
    c.drawRect(R_(cx - 330, base - 112, 670, 8), P('#FFFFFF', 0.10 * a))
    c.drawRoundRect(R_(cx + 300, base - 120, 34, 18), 6, 6, P('#FFE2A8', 0.8 * a))
    for wx in (cx - 200, cx + 200):
        c.drawCircle(wx, base - 56, 58, P(TIRE, a))
        c.drawCircle(wx, base - 56, 26, P('#8A8174', a))


def _casket(c, cx, base, a):
    w, h = 640, 200
    carton(c, cx - w / 2, base - h, w, h, a, '#B8905A', tape=False)
    c.drawRect(R_(cx - w / 2, base - h + 40, w, 14), P(BOXD, 0.6 * a))
    c.drawRoundRect(R_(cx + 60, base - h + 76, 220, 100), 6, 6, P(PAPER_T, a))
    for j in range(3):
        c.drawRoundRect(R_(cx + 80, base - h + 96 + j * 24, (170, 130, 150)[j], 10), 5, 5, P(INK, 0.3 * a))


def _kayak(c, cx, base, a):
    p = skia.Path()
    p.moveTo(cx - 360, base - 60)
    p.cubicTo(cx - 200, base - 120, cx + 200, base - 120, cx + 360, base - 60)
    p.cubicTo(cx + 200, base - 10, cx - 200, base - 10, cx - 360, base - 60)
    p.close()
    c.drawPath(p, P(mix('#C9A24A', A(), 0.4), a))
    c.drawOval(skia.Rect.MakeLTRB(cx - 70, base - 100, cx + 70, base - 66), P('#15120F', a))


ITEMS = {'tv': _tv_box, 'chair': _chair, 'tires': _tires, 'ring': _ringbox, 'gold': _gold, 'car': _car, 'casket': _casket, 'kayak': _kayak}


def treasure_scene(t0, items, rows=(), sign_head=None, head=None, lines=(), caps=(), name='treasure', pallet_=True, cx=560):
    """things turn up on the pallet and go again: items [(kind, t_in, t_out or None, label[, t_label])] each drawn as a solid
    object, its label under the pallet in clear space; a car or a casket stands on the floor instead of the pallet.
    rows: R(...) lit windows on the sign to the right."""
    for i, it in enumerate(items):
        if it[1] > t0 + 0.3:
            cue('lift', it[1], min(74, 62 + 2 * i))
    cue_rows(rows); cue_lines(lines)
    GY = 820
    CX = cx

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        c.drawRoundRect(R_(90, GY, 1740, 7), 3, 3, P(EDGE, 0.25 * a))
        # the racking behind, dim
        for ux in (140, 980):
            c.drawRect(R_(ux, 200, 16, GY - 200), P(sh(RACK, 0.6), a))
        for by in (420, 620):
            c.drawRect(R_(140, by, 856, 10), P(sh(RACK, 0.6), a))
        onp = any(it[0] not in ('car', 'casket') for it in items)
        if pallet_ and onp:
            pallet(c, CX - 300, GY - 38, 600, a)
        lab, la = None, 0.0
        for it in items:
            kind, ti, to, lb = it[:4]
            if len(it) > 4 and t < it[4]:
                lb = None
            u = eo(pr(t, ti, 0.45)) if ti > t0 + 0.2 else 1.0
            v = eo(pr(t, to, 0.4)) if to is not None else 0.0
            ua = u * (1 - v)
            if ua <= 0:
                continue
            base = GY if kind in ('car', 'casket') else GY - 38
            c.save()
            c.translate(0, -18 * (1 - u) - 18 * v)
            ITEMS[kind](c, CX, base, a * ua)
            c.restore()
            if lb and ua > la:
                lab, la = lb, ua
        if lab:
            label(c, lab, CX, GY + 72, 44, a * la, CREAM, 'c', F6)
        if rows:
            n = len(rows)
            bh = (74 if sign_head else 28) + n * (130 + 16) - 16 + 28
            _board(c, t, 1100, 470 - bh / 2, 720, rows, a, sign_head, rh=130, size=92, lsize=32)
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the racking slot that is not reordered ----------
def slot_scene(t0, slots, t_sign, drain=None, head=None, lines=(), caps=(), name='slot', status='NOT REORDERED'):
    """two bays of racking, two levels, a pallet of cartons in each slot with its shelf tag on the beam.
    slots: [product words] for the four slots; at t_sign (+ a stagger) each tag turns to the status in the accent.
    drain: (t_a, t_b) the cartons sell down and are not replaced, leaving empty pallets."""
    ts_ = list(t_sign) if isinstance(t_sign, (list, tuple)) else [t_sign + 0.3 * i for i in range(len(slots))]
    for i in range(len(slots)):
        if ts_[i] > t0 + 0.3:
            cue('lift', ts_[i], 64 + 2 * i)
    if drain:
        cue('roll', drain[0], drain[1])
    cue_lines(lines)
    BAYS = [(230, 900), (1020, 1690)]
    LEV = [520, 880]
    rng = random.Random(9)
    shades = [mix(BOXC, rng.choice((BOXD, '#D8CDB8', BOXC)), rng.uniform(0.1, 0.5)) for _ in range(80)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        for (x0, x1) in BAYS:
            for ux in (x0 - 18, x1 + 2):
                c.drawRect(R_(ux, 190, 16, 880 - 190 + 22), P(RACK, a))
                for k in range(12):
                    c.drawCircle(ux + 8, 210 + k * 56, 3, P(INKD, 0.7 * a))
        for si, prod in enumerate(slots):
            bi, li = si % 2, si // 2
            x0, x1 = BAYS[bi]
            by = LEV[li]
            pallet(c, x0 + 30, by - 38, x1 - x0 - 60, a)
            cw, ch = (x1 - x0 - 80) / 4, 92
            for r in range(2):
                for k in range(4):
                    j = r * 4 + k
                    g = 0.0
                    if drain:
                        g = eo(pr(t, drain[0] + (drain[1] - drain[0]) * (si * 8 + (7 - j)) / 32, 0.35))
                    if g < 1:
                        carton(c, x0 + 40 + k * cw + 2, by - 38 - (r + 1) * ch + 2 - 12 * g, cw - 4, ch - 4, a * (1 - g), shades[si * 8 + j], tape=(j % 2 == 0))
            # the beam and its tag
            c.drawRect(R_(x0 - 18, by, x1 - x0 + 36, 22), P('#B0603A', a))
            c.drawRect(R_(x0 - 18, by, x1 - x0 + 36, 5), P('#FFFFFF', 0.14 * a))
            u = eo(pr(t, ts_[si], 0.35)) if ts_[si] > t0 + 0.2 else 1.0
            tx, ty, tw_, th = (x0 + x1) / 2 - 170, by + 30, 340, 86
            soft(c, tx, ty, tw_, th, 6, a, 12, 8, 0.4)
            c.drawRoundRect(R_(tx, ty, tw_, th), 6, 6, P(PAPER_T, a))
            text(c, prod, tx + tw_ / 2, ty + 34, F6, fit_text(prod, 26, tw_ - 30, F6, 1), INK, 'c', 0.85 * a, track=1)
            if u > 0:
                c.save()
                c.clipRRect(skia.RRect.MakeRectXY(R_(tx, ty, tw_, th), 6, 6), True)
                c.drawRect(R_(tx, ty + 46, tw_ * u, th - 46), P(A(), a))
                c.restore()
                text(c, status, tx + tw_ / 2, ty + 76, F7, 26, Hs.ON_ACC, 'c', a * u, track=3)
        swap_line(c, t, lines, 1034, 36)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the container on the quay ----------
def _container(c, x, y, w, h, a, col_='#9C3B33'):
    soft(c, x, y, w, h, 4, a, 24, 14, 0.5)
    c.drawRect(R_(x, y, w, h), P(col_, a))
    n = int(w / 26)
    for k in range(n):
        c.drawRect(R_(x + 8 + k * (w - 16) / n, y + 14, (w - 16) / n * 0.45, h - 28), P(sh(col_, 0.8), a))
    c.drawRect(R_(x, y, w, 14), P(sh(col_, 0.7), a))
    c.drawRect(R_(x, y + h - 14, w, 14), P(sh(col_, 0.7), a))
    c.drawRect(R_(x, y, w, 5), P('#FFFFFF', 0.12 * a))
    for k in range(4):
        c.drawRect(R_(x + w - 120 + k * 28, y + 20, 7, h - 40), P(sh(col_, 0.55), a))


def port_scene(t0, rows, out=None, back=None, head=None, lines=(), caps=(), name='port', board='TARIFFS'):
    """the quay: containers off the ship on the left, the customs house on the right with its board of lit rows.
    out: (t_a, t_b) slips of money travel from the containers to the customs house (the tariff paid);
    back: (t_a, t_b) they travel back again (the refund)."""
    cue_rows(rows)
    if out:
        cue('roll', out[0], out[1])
    if back:
        cue('roll', back[0], back[1])
    cue_lines(lines)
    QY = 780
    HX0, HX1 = 1180, 1760

    def flow(c, t, ta, tb, a, rev):
        for k in range(12):
            s = ta + (tb - ta) * k / 12
            u = pr(t, s, 1.4)
            if u <= 0 or u >= 1:
                continue
            uu = eio(u)
            if rev:
                uu = 1 - uu
            x = lerp(760, HX0 + 120, uu)
            y = 440 - 150 * math.sin(math.pi * uu)
            al = a * min(1, 4 * min(u, 1 - u))
            c.drawRoundRect(R_(x - 34, y - 18, 68, 36), 6, 6, P(PAPER_T, al))
            c.drawRect(R_(x - 34, y - 6, 68, 12), P(A(), al))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        # the water and the quay
        c.drawRect(R_(0, QY + 40, W, 66), P(WATER, 0.8 * a))
        for k in range(10):
            c.drawRoundRect(R_(60 + k * 190, QY + 62 + (k % 2) * 20, 90, 5), 2, 2, P(CREAM, 0.08 * a))
        panel(c, 60, QY, 1800, 40, 6, a, fill='#4A4339', shadow=False)
        for k in range(9):
            c.drawRoundRect(R_(120 + k * 200, QY - 14, 34, 16), 6, 6, P('#2A2520', a))
        # containers, two high
        _container(c, 170, QY - 190, 580, 190, a, '#9C3B33')
        _container(c, 170, QY - 380, 580, 190, a, '#4A5A66')
        _container(c, 250, QY - 570, 420, 190, a, '#8A6A3A')
        label(c, 'the goods Costco imports', 460, QY + 158, 34, 0.8 * a, CREAM, 'c', F5)
        # the customs house
        soft(c, HX0, QY - 260, HX1 - HX0, 260, 6, a, 24, 14)
        c.drawRect(R_(HX0, QY - 260, HX1 - HX0, 260), P(PAN2, a))
        c.drawPath(mkpath([(HX0 - 24, QY - 256), ((HX0 + HX1) / 2, QY - 320), (HX1 + 24, QY - 256)], True), P('#5A5044', a))
        for k in range(5):
            c.drawRect(R_(HX0 + 50 + k * 104, QY - 210, 60, 140), P('#3D352B', a))
            c.drawRect(R_(HX0 + 50 + k * 104, QY - 210, 60, 140), P('#FFD9A0', 0.10 * a))
        label(c, 'the government', (HX0 + HX1) / 2, QY + 158, 34, 0.8 * a, CREAM, 'c', F5)
        if out:
            flow(c, t, out[0], out[1], a, False)
        if back:
            flow(c, t, back[0], back[1], a, True)
        # the board over the customs house
        n = len(rows)
        bh = 74 + n * (112 + 14) - 14 + 28
        _board(c, t, 1040, QY - 340 - bh, 780, rows, a, board, rh=112, gap=14, size=84, lsize=32)
        swap_line(c, t, lines, 1022, 36)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the fee timeline along the edge of the card ----------
def feeline_scene(t0, events, ex=None, fig_lab='the household card, a year', head=None, lines=(), caps=(), name='feeline', y1=1983, y2=2024, over=()):
    """the membership card, and along its lower edge a run of years: each event (year, fee text, t) lands a tick, the
    year under the line and the fee over it; the card's lit window shows the latest fee. ex: a second run for the
    executive card, [(year, fee text, t)], drawn under the first. over: [(t, figure text, label)] the card's window shows
    that figure and label instead, from t."""
    for o_ in over:
        cue('land', o_[0])
    for i, e in enumerate(events):
        if e[2] > t0 + 0.3:
            cue('lift', e[2], min(74, 62 + 2 * i))
    for i, e in enumerate(ex or []):
        if e[2] > t0 + 0.3:
            cue('lift', e[2], min(74, 64 + 2 * i))
    cue_lines(lines)
    XA, XB = 330, 1740

    def xy(yr):
        return XA + (yr - y1) / (y2 - y1) * (XB - XA)

    def run(c, t, evs, y, a, title, acc):
        tin = evs[0][2]
        ra = a * (eo(pr(t, tin - 0.5, 0.45)) if tin - 0.5 > t0 else 1.0)
        if ra <= 0:
            return
        label(c, title, 90, y + 12, 30, 0.75 * ra, CREAM, 'l', F5)
        c.drawRoundRect(R_(XA - 20, y - 4, XB - XA + 40, 8), 4, 4, P('#3D352B', ra))
        last = None
        for (yr, fee, te) in evs:
            u = eo(pr(t, te, 0.4)) if te > t0 + 0.2 else 1.0
            if u <= 0:
                continue
            x = xy(yr)
            if last is not None:
                c.drawRoundRect(R_(last, y - 4, (x - last) * u, 8), 4, 4, P(A() if acc else CREAM, (0.9 if acc else 0.5) * ra))
            c.drawCircle(x, y, 13 * (0.6 + 0.4 * u), P(AT() if acc else CREAM, ra * u))
            label(c, '%d' % yr, x, y + 52, 30, 0.7 * ra * u, CREAM, 'c', F5)
            label(c, fee, x, y - 30, 46 * settle(t, te + 0.4), ra * u, AT() if acc else CREAM, 'c', F7)
            last = x

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        CXc, CY, CW_, CH_ = 460, 130, 1000, 330
        draw_card(c, CXc, CY + 14 * (1 - a), CW_, CH_, a, 'MEMBERSHIP')
        k = CW_ / 700
        glass(c, CXc + 44 * k, CY + 112 * k, CW_ - 88 * k, 112 * k, 14, a)
        cur, flab = None, fig_lab
        for (yr, fee, te) in events:
            if t >= te:
                cur = (fee, te)
        for (to_, fo_, lo_) in over:
            if t >= to_:
                cur, flab = (fo_, to_), lo_
        for j, p_ in enumerate(flab.split('|')):
            label(c, p_, CXc + 80 * k, CY + 112 * k + 56 * k + 12 + (j - (len(flab.split('|')) - 1) / 2) * 42, 34, 0.72 * a, CREAM, 'l', F5)
        if cur:
            sz = 104 * settle(t, cur[1] + 0.3)
            lit_text(c, cur[0], CXc + CW_ - 80 * k, CY + 112 * k + 56 * k + sz * 0.36, sz, a * eo(pr(t, cur[1], 0.3)))
        run(c, t, events, 620, a, 'basic card', True)
        if ex:
            run(c, t, ex, 830, a, 'executive', False)
        swap_line(c, t, lines, 1012, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a year of membership, booked month by month ----------
def months_scene(t0, t_months, rows, head=None, lines=(), caps=(), name='months', cal_title='ONE YEAR OF A MEMBERSHIP'):
    """a year's calendar on paper: its twelve months turn over one by one from t_months = (t_a, t_b), the fee being
    booked a twelfth at a time; beside it the board's lit rows"""
    ta, tb = t_months
    cue('roll', ta, tb); cue_rows(rows); cue_lines(lines)
    MN = 'JFMAMJJASOND'

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        CX, CY, CW_, CH_ = 130, 230, 760, 600
        y = CY + 14 * (1 - a)
        sheet(c, CX, y, CW_, CH_, a, r=12)
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R_(CX, y, CW_, CH_), 12, 12), True)
        c.drawRect(R_(CX, y, CW_, 90), P(A(), a))
        c.restore()
        for hx in (CX + 150, CX + CW_ - 150):
            c.drawRoundRect(R_(hx - 10, y - 24, 20, 56), 10, 10, P('#8A8072', a))
        text(c, cal_title, CX + CW_ / 2, y + 60, F7, fit_text(cal_title, 32, CW_ - 80), Hs.ON_ACC, 'c', 0.95 * a, track=4)
        for m in range(12):
            r, k = divmod(m, 4)
            dx, dy = CX + 40 + k * 172, y + 124 + r * 152
            c.drawRoundRect(R_(dx, dy, 160, 136), 8, 8, P(PAPER_D, a))
            u = eo(pr(t, ta + (tb - ta) * m / 12, 0.3))
            if u > 0:
                c.drawRoundRect(R_(dx, dy, 160, 136), 8, 8, P(INK, 0.84 * u * a))
                c.drawRoundRect(R_(dx + 30, dy + 92, 100 * u, 10), 5, 5, P(A(), u * a))
            text(c, MN[m], dx + 80, dy + 70, F7, 48, mix(INK, CREAM, u), 'c', 0.8 * a)
        n = len(rows)
        bh = 28 + n * (130 + 16) - 16 + 28
        _board(c, t, 1010, 530 - bh / 2, 800, rows, a, None, rh=130, size=96, lsize=34)
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- warehouse fronts, by country ----------
def countries_scene(t0, items, rows, head=None, lines=(), caps=(), name='countries'):
    """warehouse fronts in two rows, one per country: each appears dim, then lights with its count over its roof and
    its country under its plot when named. items: [(country, count, t_light)] rows: R(...) for the sign on top"""
    for i, it in enumerate(items):
        cue('lift', it[2], min(74, 60 + i))
    cue_rows(rows); cue_lines(lines)
    n = len(items)
    r1 = (n + 1) // 2
    pos = []
    for i in range(n):
        row, k = (0, i) if i < r1 else (1, i - r1)
        cnt = r1 if row == 0 else n - r1
        pos.append((960 + (k - (cnt - 1) / 2) * 250, 575 if row == 0 else 845))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        panel(c, 560, 130, 800, 150, 22, a, fill=PAN2)
        glass_rows(c, t, 588, 146, 744, rows, a, rh=118, gap=14, size=84, lsize=34)
        for (cx, gy), (cn, v, tl) in zip(pos, items):
            u = eo(pr(t, tl, 0.45))
            mini_wh(c, cx, gy, 180, a * (0.35 + 0.65 * u), u)
            if u > 0:
                s = '%d' % v
                wv = tnum(None, s, 0, 0, 54, CREAM)
                lit_text(c, s, cx + wv / 2, gy - 112, 54 * settle(t, tl + 0.4), a * u)
                label(c, cn, cx, gy + 76, fit_text(cn, 30, 236, F6, 0), a * u, CREAM, 'c', F6)
        swap_line(c, t, lines, 1020, 36)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def cents_scene(t0, fronts, head=None, lines=(), caps=(), name='cents'):
    """two warehouse fronts, each with a lit sign: what it keeps of every dollar it takes in.
    fronts: [(t_in, sign label, (t_a, t_b, value, fmt), name lines, accent?)]"""
    for i, f in enumerate(fronts):
        if f[0] > t0 + 0.3:
            cue('lift', f[0], 64 + 3 * i)
        cue_count(f[2][0], f[2][1])
    cue_lines(lines)
    xs = [560, 1360]
    GY = 760

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        for cx, (tin, slab, (ta, tb, v, fmt), nm, acc) in zip(xs, fronts):
            oa = a * (eo(pr(t, tin, 0.45)) if tin > t0 + 0.3 else 1.0)
            if oa <= 0:
                continue
            c.drawRect(R_(cx - 8, 420, 16, 80), P(STEEL, oa))
            _sign_fig(c, t, cx - 270, 170, 540, 260, oa, slab, ta, tb, 0, v, fmt, acc, size=130, lsize=32)
            mini_wh(c, cx, GY, 560, oa, 1.0 if acc else 0.0)
            for j, s in enumerate(nm.split('|')):
                label(c, s, cx, GY + 98 + j * 42, 40 if j == 0 else 32, oa * (0.92 if j == 0 else 0.7), AT() if (acc and j == 0) else CREAM, 'c', F6 if j == 0 else F4)
        swap_line(c, t, lines, 1012, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the chief executives' badges ----------
def ceo_badges_scene(t0, items, head=None, lines=(), caps=(), name='ceo_badges', role='CHIEF EXECUTIVE'):
    """three staff badges on their lanyards, one for each chief executive: the name and the years on the badge.
    items: [(name, years, t)] or [(name, years, t, photo or None)]: with photos (1 Dec 2026, Rachel: "put the PHOTOS") the
    badge is taller and carries the photo like a real staff badge; a badge with no free photo shows the initials instead."""
    for i, it in enumerate(items):
        cue('lift', it[2], 64 + 3 * i)
    cue_lines(lines)
    if any(len(it) > 3 for it in items):
        return _ceo_badges_photo(t0, items, head, lines, caps, name, role)
    xs = [400, 960, 1520]
    BW, BH = 420, 470
    BY = 300

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        for cx, (nm, yrs, ti) in zip(xs, items):
            u = eo(pr(t, ti, 0.5)) if ti > t0 + 0.2 else 1.0
            if u <= 0:
                continue
            oa = a * u
            dy = -30 * (1 - u)
            c.drawPath(mkpath([(cx - 110, 120), (cx - 18, BY - 30 + dy), (cx + 18, BY - 30 + dy), (cx + 110, 120), (cx + 86, 120), (cx, BY - 60 + dy), (cx - 86, 120)], True), P(A(), 0.9 * oa))
            c.drawRoundRect(R_(cx - 30, BY - 46 + dy, 60, 70), 10, 10, P('#B9AE9C', oa))
            panel(c, cx - BW / 2, BY + dy, BW, BH, 28, oa, fill=PAN2)
            c.drawRoundRect(R_(cx - 50, BY + 20 + dy, 100, 18), 9, 9, P('#15120F', oa))
            c.save()
            c.clipRect(R_(cx - BW / 2, BY + 58 + dy, BW, 74))
            c.drawRect(R_(cx - BW / 2, BY + 58 + dy, BW, 74), P(A(), oa))
            c.restore()
            text(c, role, cx, BY + 108 + dy, F7, fit_text(role, 30, BW - 60, F7, 6), Hs.ON_ACC, 'c', 0.95 * oa, track=6)
            glass(c, cx - BW / 2 + 36, BY + 170 + dy, BW - 72, 200, 16, oa)
            parts = nm.split(' ')
            for j, p_ in enumerate(parts[:2] if len(parts) <= 2 else [' '.join(parts[:-1]), parts[-1]]):
                text(c, p_, cx, BY + 236 + j * 58 + dy, F7, 48, CREAM, 'c', oa)
            label(c, yrs, cx, BY + 420 + dy, 34, 0.9 * oa, AT(), 'c', F6)
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def _ceo_badges_photo(t0, items, head, lines, caps, name, role):
    xs = [400, 960, 1520]
    BW, BH = 420, 610
    BY = 240
    PW, PH = 230, 262

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        for cx, it in zip(xs, items):
            nm, yrs, ti = it[:3]
            ph = it[3] if len(it) > 3 else None
            u = eo(pr(t, ti, 0.5)) if ti > t0 + 0.2 else 1.0
            if u <= 0:
                continue
            oa = a * u
            dy = -30 * (1 - u)
            c.drawPath(mkpath([(cx - 110, 120), (cx - 18, BY - 30 + dy), (cx + 18, BY - 30 + dy), (cx + 110, 120), (cx + 86, 120), (cx, BY - 60 + dy), (cx - 86, 120)], True), P(A(), 0.9 * oa))
            c.drawRoundRect(R_(cx - 30, BY - 46 + dy, 60, 70), 10, 10, P('#B9AE9C', oa))
            panel(c, cx - BW / 2, BY + dy, BW, BH, 28, oa, fill=PAN2)
            c.drawRoundRect(R_(cx - 50, BY + 20 + dy, 100, 18), 9, 9, P('#15120F', oa))
            c.save()
            c.clipRect(R_(cx - BW / 2, BY + 58 + dy, BW, 74))
            c.drawRect(R_(cx - BW / 2, BY + 58 + dy, BW, 74), P(A(), oa))
            c.restore()
            text(c, role, cx, BY + 108 + dy, F7, fit_text(role, 30, BW - 60, F7, 6), Hs.ON_ACC, 'c', 0.95 * oa, track=6)
            px, py = cx - PW / 2, BY + 158 + dy
            c.drawRoundRect(R_(px - 6, py - 6, PW + 12, PH + 12), 18, 18, P('#0E0C0A', oa))
            if ph:
                c.save()
                c.clipRRect(skia.RRect.MakeRectXY(R_(px, py, PW, PH), 14, 14), skia.ClipOp.kIntersect, True)
                Hs.photo(c, ph, px, py, PW, PH, 1.0, 0.5, 0.42, a=oa)
                c.restore()
            else:
                c.drawRoundRect(R_(px, py, PW, PH), 14, 14, P('#2A241E', oa))
                ini = ''.join(w[0] for w in nm.split(' ')[:2])
                text(c, ini, cx, py + PH / 2 + 34, F7, 96, CREAM, 'c', 0.55 * oa)
            glass(c, cx - BW / 2 + 36, BY + 446 + dy, BW - 72, 86, 16, oa)
            text(c, nm, cx, BY + 503 + dy, F7, fit_text(nm, 44, BW - 100, F7, 2), CREAM, 'c', oa)
            label(c, yrs, cx, BY + 580 + dy, 34, 0.9 * oa, AT(), 'c', F6)
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the pay stubs ----------
def _stub(c, x, y, w, h, a, title, who, t=0, ta=0, tb=0, v0=0, v1=0, fmt=None):
    sheet(c, x, y, w, h, a)
    for k in range(int(h / 34)):
        c.drawCircle(x + 24, y + 24 + k * 34, 6, P('#14110E', 0.85 * a))
    text(c, title, x + 64, y + 58, F7, 28, INK, 'l', 0.8 * a, track=5)
    c.drawRect(R_(x + 64, y + 74, w - 110, 3), P(INK, 0.22 * a))
    text(c, who, x + 64, y + 118, F5, 30, GREY, 'l', a)
    if fmt and t >= ta - 0.02:
        u = eo(pr(t, ta, max(tb - ta, 0.01)))
        sz = 92 * settle(t, tb)
        tnum(c, fmt(lerp(v0, v1, u)), x + w - 48, y + h - 42, sz, INK, a * eo(pr(t, ta - 0.3, 0.3)), acc_units=False)
    else:
        for j in range(2):
            c.drawRoundRect(R_(x + 64, y + h - 92 + j * 32, (w - 140) * (0.6, 0.4)[j], 14), 7, 7, P(INK, 0.16 * a))


def stubs_scene(t0, rows_, head=None, lines=(), caps=(), name='stubs'):
    """pairs of pay stubs, one pair a row: the chief executive's on the left, the median worker's on the right, and
    between them a lit window with how many times the one is the other.
    rows_: [dict(t, title (the row's words), ceo (t_a, t_b, v, fmt) or None, ratio (t_a, t_b, v, fmt), med (t_a, t_b, v, fmt))]"""
    for r in rows_:
        if r['t'] > t0 + 0.3:
            cue('paper', r['t'])
        for k in ('ceo', 'ratio', 'med'):
            if r.get(k) and r[k][0] > t0 + 0.3:
                cue_count(r[k][0], r[k][1])
    cue_lines(lines)
    YS = [180, 580]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        for y, r in zip(YS, rows_):
            u = eo(pr(t, r['t'], 0.5)) if r['t'] > t0 + 0.2 else 1.0
            if u <= 0:
                continue
            oa = a * u
            yy = y + 16 * (1 - u)
            label(c, r['title'], 160, yy - 14, 32, 0.8 * oa, AT(), 'l', F6)
            ce = r.get('ceo')
            if ce:
                _stub(c, 160, yy, 600, 300, oa, 'PAY', 'the chief executive', t=t, ta=ce[0], tb=ce[1], v1=ce[2], fmt=ce[3])
            else:
                _stub(c, 160, yy, 600, 300, oa, 'PAY', 'the chief executive')
            md = r['med']
            _stub(c, 1160, yy, 600, 300, oa, 'PAY', 'the median worker', t=t, ta=md[0], tb=md[1], v1=md[2], fmt=md[3])
            # the ratio window
            rt = r['ratio']
            panel(c, 800, yy + 40, 320, 220, 20, oa, fill=PAN2)
            glass(c, 818, yy + 58, 284, 184, 14, oa)
            ra = eo(pr(t, rt[0] - 0.3, 0.4))
            label(c, 'times', 960, yy + 224, 30, 0.72 * oa * ra, CREAM, 'c', F5)
            if t >= rt[0] - 0.02:
                uu = eo(pr(t, rt[0], max(rt[1] - rt[0], 0.01)))
                s = rt[3](rt[2] * uu)
                wv = tnum(None, rt[3](rt[2]), 0, 0, 110, CREAM)
                lit_text(c, s, 960 + wv / 2, yy + 176, 110 * settle(t, rt[1]), oa)
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the union contract ----------
def contract_scene(t0, vote, t_exp, t_deal, who='the Teamsters and Costco', head=None, lines=(), caps=(), name='contract',
                   exp_text='expires 31 January, just before midnight', deal='TENTATIVE DEAL', vote_lab=('members voted to', 'authorise a strike')):
    """the union contract on paper: its expiry line is marked at t_exp and a stamp lands at t_deal. Beside it the
    tally board, whose lit window counts the strike vote. vote: (t_a, t_b, value, fmt)"""
    cue('paper', t0 + 0.2); cue_count(vote[0], vote[1]); cue('marker', t_exp); cue('land', t_deal); cue_lines(lines)
    X, Y, CW_, CH_ = 190, 170, 820, 760

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        y = Y + 16 * (1 - a)
        sheet(c, X, y, CW_, CH_, a, r=10)
        c.drawRect(R_(X, y, 16, CH_), P(A(), a))
        text(c, 'CONTRACT', X + 70, y + 86, F7, 40, INK, 'l', 0.88 * a, track=6)
        text(c, who, X + 70, y + 136, F5, 32, GREY, 'l', a)
        c.drawRect(R_(X + 70, y + 160, CW_ - 140, 3), P(INK, 0.25 * a))
        rng = random.Random(4)
        for j in range(8):
            c.drawRoundRect(R_(X + 70, y + 196 + j * 40, (CW_ - 140) * rng.uniform(0.55, 0.95), 13), 6, 6, P(INK, 0.18 * a))
        # the expiry line
        ey = y + 560
        u = eio(pr(t, t_exp, 0.7))
        ew = tw(exp_text, F6, 36)
        if u > 0:
            c.drawRoundRect(R_(X + 60, ey - 40, (ew + 24) * u, 54), 8, 8, P(A(), 0.95 * a))
        text(c, exp_text, X + 72, ey, F6, 36, mix(INK, Hs.ON_ACC, u), 'l', 0.9 * a)
        stamp(c, X + CW_ / 2 + 40, y + CH_ - 92, deal, pr(t, t_deal, 0.3), -7, 46)
        # the tally board
        BX, BY_, BW = 1110, 300, 640
        ba = a * eo(pr(t, vote[0] - 0.8, 0.45))
        if ba > 0:
            panel(c, BX, BY_, BW, 420, 24, ba, fill=PAN2)
            text(c, 'THE VOTE', BX + 40, BY_ + 58, F7, 28, CREAM, 'l', 0.85 * ba, track=5)
            c.drawRect(R_(BX + 40, BY_ + 70, 96, 4), P(A(), ba))
            glass(c, BX + 30, BY_ + 96, BW - 60, 210, 16, ba)
            if t >= vote[0] - 0.02:
                sv = vote[3](vote[2] * eo(pr(t, vote[0], vote[1] - vote[0])))
                wv = tnum(None, vote[3](vote[2]), 0, 0, 160, CREAM)
                lit_text(c, sv, BX + BW / 2 + wv / 2, BY_ + 96 + 160, 160 * settle(t, vote[1]), ba)
            for j, s in enumerate(vote_lab):
                label(c, s, BX + BW / 2, BY_ + 350 + j * 42, 34, 0.8 * ba, CREAM, 'c', F5)
        swap_line(c, t, lines, 1012, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- three rival fronts ----------
def rivals_scene(t0, items, head=None, lines=(), caps=(), name='rivals'):
    """warehouse fronts side by side, each with its lit sign: what one club sells in a year.
    items: [(t_in, sign label, (t_a, t_b, value, fmt), name lines, accent?)]"""
    for i, it in enumerate(items):
        if it[0] > t0 + 0.3:
            cue('lift', it[0], 64 + 3 * i)
        if t0 + 0.3 < it[2][0] < t0 + 30:
            cue_count(it[2][0], it[2][1])
    cue_lines(lines)
    xs = {2: [640, 1280], 3: [380, 960, 1540]}[len(items)]
    GY = 720

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        for cx, (tin, slab, (ta, tb, v, fmt), nm, acc) in zip(xs, items):
            oa = a * (eo(pr(t, tin, 0.45)) if tin > t0 + 0.3 else 1.0)
            if oa <= 0:
                continue
            dy = 14 * (1 - oa / max(a, 1e-6))
            c.drawRect(R_(cx - 7, 380 + dy, 14, 120), P(STEEL, oa))
            _sign_fig(c, t, cx - 230, 170 + dy, 460, 220, oa, slab, ta, tb, 0, v, fmt, acc, size=100, lsize=30)
            mini_wh(c, cx, GY + dy, 440, oa, 1.0 if acc else 0.0)
            for j, s in enumerate(nm.split('|')):
                label(c, s, cx, GY + 100 + j * 44 + dy, 42 if j == 0 else 32, oa * (0.95 if j == 0 else 0.72), AT() if (acc and j == 0) else CREAM, 'c', F6 if j == 0 else F4)
        swap_line(c, t, lines, 1012, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- sales as cartons on pallets ----------
def share_pallets_scene(t0, phases, head=None, lines=(), caps=(), name='sharepallets'):
    """a hundred cartons on ten pallets, in two rows; each phase lights some of them.
    phases: [(t, count, style 'cream' | 'acc', big words, small words)] the latest phase wins; its words sit above."""
    for ph in phases:
        cue('roll', ph[0], ph[0] + 1.0)
    cue_lines(lines)
    PW, PG = 300, 40
    xs = [960 + (k - 2) * (PW + PG) - PW / 2 for k in range(5)]
    GYS = [610, 900]
    CW, CHh = (PW - 20) / 5, 96

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        cur, prev = None, None
        for ph in phases:
            if t >= ph[0] - 0.4:
                prev, cur = cur, ph
        for p in range(10):
            row, k = divmod(p, 5)
            x, gy = xs[k], GYS[row]
            pallet(c, x, gy - 38, PW, a)
            for j in range(10):
                r, q = divmod(j, 5)
                idx = p * 10 + j
                col_, al = BOXC, 0.55
                if cur:
                    u = eo(pr(t, cur[0] + 0.9 * idx / 100, 0.25))
                    on = idx < cur[1]
                    tgt = (A() if cur[2] == 'acc' else '#E8DCC4') if on else sh(BOXC, 0.55)
                    base_c = BOXC
                    if prev and t >= cur[0] - 0.4:
                        pon = idx < prev[1]
                        base_c = (A() if prev[2] == 'acc' else '#E8DCC4') if pon else sh(BOXC, 0.55)
                    col_ = mix(base_c, tgt, u)
                    al = 1.0
                carton(c, x + 10 + q * CW + 2, gy - 38 - (r + 1) * CHh + 2, CW - 4, CHh - 4, a * al, col_, tape=(j % 2 == 0))
        if cur:
            ua = eo(pr(t, cur[0], 0.45))
            label(c, cur[3], W / 2, 250, 62 * settle(t, cur[0] + 0.4), a * ua, AT() if cur[2] == 'acc' else CREAM, 'c', F7)
            label(c, cur[4], W / 2, 304, 34, 0.8 * a * ua, CREAM, 'c', F4)
        swap_line(c, t, lines, 1012, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the ticker board ----------
def ticker_scene(t0, rows, symbol='COST', tape='COST  1,066.00', head=None, lines=(), caps=(), name='ticker'):
    """a stock ticker board: the symbol on its header, lit rows that count, and a tape running along its foot"""
    cue_rows(rows); cue_lines(lines)
    X, Y, BW = 260, 200, 1400

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        n = len(rows)
        bh = 120 + n * (150 + 18) - 18 + 40 + 110
        y = Y + 14 * (1 - a)
        for px in (X + 200, X + BW - 200):
            c.drawRect(R_(px - 10, y + bh - 6, 20, 900 - y - bh), P(STEEL, a))
        panel(c, X, y, BW, bh, 26, a, fill=PAN2)
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R_(X, y, BW, bh), 26, 26), True)
        c.drawRect(R_(X, y, BW, 92), P(A(), a))
        c.restore()
        text(c, symbol, X + 50, y + 64, F7, 44, Hs.ON_ACC, 'l', 0.95 * a, track=8)
        glass_rows(c, t, X + 36, y + 120, BW - 72, rows, a, rh=150, gap=18, size=110, lsize=38)
        # the tape
        ty = y + bh - 110
        glass(c, X + 36, ty, BW - 72, 74, 10, a)
        c.save()
        c.clipRect(R_(X + 40, ty, BW - 80, 74))
        unit = tw(tape, F6, 38, 2) + 160
        off = (t - t0) * 90 % unit
        xx = X + BW - 40 - off
        while xx > X + 40 - unit:
            text(c, tape, xx, ty + 50, F6, 38, AT(), 'l', 0.85 * a, track=2)
            xx -= unit
        c.restore()
        swap_line(c, t, lines, 1000, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
