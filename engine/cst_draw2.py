"""Drawings for the Costco film, second set: steel racking sized to how many items a store carries, the warehouse in
section with its sign and its floor, the pallet against the calendar and the supplier's invoice, the stock against
what is owed for it, the rotisserie chicken in its bag, the fuel pump, the own-brand shelf, the name badge and the
pay slip, the board of badges, the row of warehouses on their land, cartons with shipping labels, the dividend
cheque, the warehouse's footprint against football fields. Same rules as cst_draw.py."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *
from cst_draw import (SFX, cue, cue_count, cue_lines, cue_rows, soft, glow, vbr, cur_text, keyval, R, glass_rows, carton, pallet, sheet,
                      stamp, PAPER_T, PAPER_D, BOXC, BOXD, WOOD, STEEL, GREY, R_)

RACK = '#5A4A38'


# ---------- racking, sized to the number of items ----------
def racks_scene(t0, groups, legend=None, head=None, lines=(), caps=(), name='racks', gy=820):
    """groups: [(name, boxes, cols, t, word, value, fmt, accent?, kind)] kind 'rack' | 'pallet'. Each box is the same
    number of items; the figure counts above each rack and its name sits under the floor line."""
    PX, PY, BS = 46, 54, 40
    ws = [g[2] * PX + 24 for g in groups]
    gap = min((1700 - sum(ws)) / max(len(groups) - 1, 1), 190)
    x = 960 - (sum(ws) + gap * (len(groups) - 1)) / 2
    xs = []
    for w in ws:
        xs.append(x); x += w + gap
    for g in groups:
        cue('roll', g[3], g[3] + 1.0)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(R_(100, gy, 1720, 7), 3, 3, P(EDGE, 0.25 * a))
        for gi, ((nm, nb, cols, ti, word, val, fmt, acc, kind), x0, w) in enumerate(zip(groups, xs, ws)):
            tin = min(ti - 0.9, t0 + 0.2) if gi == 0 else ti - 0.9
            oa = a * (eo(pr(t, tin, 0.45)) if tin > t0 else 1.0)
            if oa <= 0:
                continue
            rows = math.ceil(nb / cols)
            if kind == 'pallet':
                top = gy - 38 - BS
                pallet(c, x0 + 4, gy - 38, w - 8, oa)
            else:
                top = gy - rows * PY
                for ux in (x0, x0 + w - 10):
                    c.drawRect(R_(ux, top - 26, 10, gy - top + 26), P(RACK, oa))
                for r in range(rows):
                    c.drawRect(R_(x0, gy - r * PY - 9, w, 9), P(RACK if r else sh(RACK, 0.8), oa))
            for i in range(nb):
                r, k = divmod(i, cols)
                u = eo(pr(t, ti + 0.9 * i / nb, 0.3))
                if u <= 0:
                    continue
                bx = x0 + 12 + k * PX + 3
                by = (gy - 38 - BS) if kind == 'pallet' else gy - r * PY - 9 - BS
                carton(c, bx, by + 6 * (1 - u), BS, BS, oa * u, mix(BOXC, A(), 0.85) if acc else BOXC, tape=False)
            fa = eo(pr(t, ti - 0.1, 0.4)) * oa
            cxm = x0 + w / 2
            if fa > 0:
                u = eo(pr(t, ti, 1.0))
                s = fmt(val * u)
                wv = tnum(None, fmt(val), 0, 0, 84, CREAM)
                fy = top - 48
                if acc:
                    lit_text(c, s, cxm + wv / 2, fy, 84 * settle(t, ti + 1.0), fa)
                else:
                    tnum(c, s, cxm + wv / 2, fy, 84 * settle(t, ti + 1.0), CREAM, fa)
                if word:
                    label(c, word, cxm, fy - 84, 34, 0.75 * fa, CREAM, 'c', F4)
            label(c, nm, cxm, gy + 60, 38, 0.85 * oa, AT() if acc else CREAM, 'c', F5)
        if legend:
            label(c, legend, W / 2, gy + 130, 32, 0.6 * a, CREAM, 'c', F5)
        swap_line(c, t, lines, gy + 186)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the warehouse, with its sign and its floor ----------
def draw_warehouse(c, a, x0=200, x1=1720, gy=820, hw=240, section=True, seed=4):
    """a wide, low warehouse. section: cut open, the steel racking and the pallets inside showing"""
    c.drawRoundRect(R_(x0 - 100, gy, x1 - x0 + 200, 7), 3, 3, P(EDGE, 0.25 * a))
    top = gy - hw
    roof = mkpath([(x0 - 26, top + 6), (W / 2, top - 58), (x1 + 26, top + 6), (x1 + 26, top + 30), (x0 - 26, top + 30)], True)
    soft(c, x0, top, x1 - x0, hw, 6, a, 30, 18)
    c.drawRect(R_(x0, top, x1 - x0, hw), P(INKD if section else PAN2, a))
    if section:
        c.drawRect(R_(x0, top, x1 - x0, hw), lin(0, top, 0, gy, [(0, '#3A2F22', 0.25), (1, '#6A5A40', 0.22)], a))
        rng = random.Random(seed)
        n = 7
        rw = 150
        sp = (x1 - x0 - 120 - n * rw) / (n - 1)
        for k in range(n):
            rx = x0 + 60 + k * (rw + sp)
            for ux in (rx, rx + rw - 8):
                c.drawRect(R_(ux, top + 44, 8, hw - 44), P(RACK, a))
            for lv in range(3):
                yb = gy - 8 - lv * 64
                c.drawRect(R_(rx, yb, rw, 8), P(RACK, a))
                for j in range(3):
                    if rng.random() < 0.9:
                        bh = rng.choice((36, 42, 46))
                        carton(c, rx + 12 + j * 44, yb - bh, 38, bh, a, mix(BOXC, rng.choice((BOXD, '#D8CDB8', BOXC, '#9C3B33')), rng.uniform(0.0, 0.7)), tape=False)
        c.drawRect(R_(x0, top, 16, hw), P(PAN2, a))
        c.drawRect(R_(x1 - 16, top, 16, hw), P(PAN2, a))
    else:
        c.drawRect(R_(x0, top + 30, x1 - x0, 20), P('#5A5044', a))
        ex = W / 2
        c.drawRect(R_(ex - 190, gy - 150, 380, 150), P(INKD, a))
        c.drawRect(R_(ex - 190, gy - 150, 380, 150), lin(0, gy - 150, 0, gy, [(0, '#3A2F22', 0.0), (1, '#6A5A40', 0.4)], a))
        c.drawRoundRect(R_(ex - 230, gy - 176, 460, 30), 6, 6, P(A(), a))
        for dx in (x0 + 110, x0 + 330, x1 - 470, x1 - 250):
            c.drawRoundRect(R_(dx, gy - 120, 140, 120), 4, 4, P('#3D352B', a))
            for j in range(4):
                c.drawRect(R_(dx + 8, gy - 108 + j * 28, 124, 4), P(INKD, 0.6 * a))
    c.drawPath(roof, P(PAN2, a))
    c.drawPath(roof, P(EDGE, 0.14 * a, stroke=2))


def warehouse_scene(t0, rows, floor=None, section=True, head=None, lines=(), caps=(), name='warehouse', sign_head=None):
    """the warehouse with a sign on its roof whose lit windows count. rows: R(...); floor: (t, text) a bracket under the
    whole floor with the words below it; sign_head: (t, text) a line of words on the sign above its windows."""
    n = len(rows)
    RH = 118
    SX, SW = 460, 1000
    GY, HW = 820, 240
    SH = 34 + n * (RH + 16) + 18 + (54 if sign_head else 0)
    SY = GY - HW - 58 - 30 - SH
    cue_rows(rows)
    if floor:
        cue('lift', floor[0], 66)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        dy = 12 * (1 - a)
        for px in (SX + 160, SX + SW - 160):
            c.drawRect(R_(px - 9, SY + SH - 4 + dy, 18, 80), P(STEEL, a))
        draw_warehouse(c, a, gy=GY + dy, hw=HW, section=section)
        panel(c, SX, SY + dy, SW, SH, 22, a, fill=PAN2)
        yy = SY + 34 + dy
        if sign_head:
            label(c, sign_head[1], SX + SW / 2, yy + 22, 34, 0.8 * a * eo(pr(t, sign_head[0], 0.4)), CREAM, 'c', F6)
            yy += 54
        glass_rows(c, t, SX + 30, yy, SW - 60, rows, a, rh=RH, gap=16, size=88, lsize=34)
        if floor:
            ua = eo(pr(t, floor[0], 0.6))
            if ua > 0:
                c.drawRoundRect(R_(200, GY + 28, 1520 * ua, 5), 2, 2, P(AT(), 0.85 * ua))
                label(c, floor[1], W / 2, GY + 82, 42, ua, AT(), 'c', F6)
        swap_line(c, t, lines, GY + 150 if floor else GY + 100)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a pallet, a calendar, the supplier's invoice ----------
def invoice(c, x, y, w, h, a, title='INVOICE', who='from: the supplier'):
    sheet(c, x, y, w, h, a)
    text(c, title, x + 40, y + 70, F7, 38, INK, 'l', 0.85 * a, track=5)
    text(c, who, x + 40, y + 112, F5, 26, INK, 'l', 0.55 * a)
    c.drawRect(R_(x + 40, y + 134, w - 80, 3), P(INK, 0.25 * a))
    for j in range(4):
        c.drawRoundRect(R_(x + 40, y + 168 + j * 44, (w - 80) * (0.62, 0.5, 0.7, 0.44)[j], 14), 7, 7, P(INK, 0.22 * a))
        c.drawRoundRect(R_(x + w - 120, y + 168 + j * 44, 80, 14), 7, 7, P(INK, 0.22 * a))


def pallet_cal_scene(t0, t_arrive, weeks, t_inv, t_stamp, labs=None, head=None, lines=(), caps=(), name='palletcal'):
    """a pallet of cartons arrives; a calendar crosses off four weeks while the cartons go; the supplier's invoice comes
    in and is stamped only after the pallet is empty. weeks: (t_a, t_b)."""
    ta, tb = weeks
    labs = labs or ('a pallet arrives', 'about four weeks later: gone', 'the supplier is paid after that')
    cue('land', t_arrive); cue('roll', ta, tb); cue('paper', t_inv); cue('land', t_stamp)
    cue_lines(lines)
    GY = 770
    BW, BH = 104, 76

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(R_(100, GY, 1720, 7), 3, 3, P(EDGE, 0.25 * a))
        # the pallet
        ua = eo(pr(t, t_arrive, 0.6))
        px = 190 - 260 * (1 - ua)
        pa = a * ua
        pallet(c, px, GY - 38, 4 * BW + 16, pa)
        order = [(r, k) for r in range(3, -1, -1) for k in range(3, -1, -1)]
        for i, (r, k) in enumerate(order):
            gone = eo(pr(t, ta + (tb - ta) * i / 16, 0.3))
            if gone < 1:
                carton(c, px + 8 + k * BW + 2, GY - 38 - (r + 1) * BH + 2 - 14 * gone, BW - 4, BH - 4, pa * (1 - gone))
        label(c, labs[0], 190 + 2 * BW + 8, GY + 62, 38, 0.85 * a * ua * (1 - eo(pr(t, tb - 0.2, 0.4))), CREAM, 'c', F5)
        label(c, labs[1], 190 + 2 * BW + 8, GY + 62, 38, a * eo(pr(t, tb, 0.4)), AT(), 'c', F6)
        # the calendar
        ca = a * eo(pr(t, ta - 0.7, 0.45))
        if ca > 0:
            CX, CY, CW_, CHh = 760, 250, 440, 440
            sheet(c, CX, CY, CW_, CHh, ca, r=10)
            c.save()
            c.clipRRect(skia.RRect.MakeRectXY(R_(CX, CY, CW_, CHh), 10, 10), True)
            c.drawRect(R_(CX, CY, CW_, 84), P(A(), ca))
            c.restore()
            for hx in (CX + 100, CX + CW_ - 100):
                c.drawRoundRect(R_(hx - 9, CY - 22, 18, 52), 9, 9, P('#8A8072', ca))
            nd = 28 * pr(t, ta, tb - ta)
            wk = min(4, int(nd / 7) + 1) if t >= ta else 1
            text(c, 'WEEK %d' % wk, CX + CW_ / 2, CY + 58, F7, 38, Hs.ON_ACC, 'c', 0.95 * ca, track=6)
            for d in range(28):
                r, k = divmod(d, 7)
                dx, dy = CX + 31 + k * 55, CY + 116 + r * 78
                c.drawRoundRect(R_(dx, dy, 46, 58), 6, 6, P(PAPER_D, ca))
                u = eo(pr(t, ta + (tb - ta) * d / 28, 0.2))
                if u > 0:
                    c.drawRoundRect(R_(dx, dy, 46, 58), 6, 6, P(INK, 0.82 * u * ca))
        # the invoice
        ia = a * eo(pr(t, t_inv, 0.5))
        if ia > 0:
            ix = 1330 + 200 * (1 - eo(pr(t, t_inv, 0.6)))
            invoice(c, ix, 232, 400, 470, ia)
            stamp(c, ix + 200, 232 + 370, 'PAID', pr(t, t_stamp, 0.3), -10, 60)
            label(c, labs[2], 1530, GY + 62, 38, a * eo(pr(t, t_stamp + 0.1, 0.4)), AT(), 'c', F6)
        swap_line(c, t, lines, 940)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def owed_scene(t0, left, right, unit=22.0, head=None, lines=(), caps=(), name='owed', gy=850):
    """the stock on the floor against the pile of unpaid invoices, to one scale.
    left / right: (t_a, t_b, value, fmt, label lines)."""
    cue_count(left[0], left[1]); cue_count(right[0], right[1]); cue_lines(lines)
    rng = random.Random(3)
    jit = [rng.uniform(-9, 9) for _ in range(200)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        c.drawRoundRect(R_(160, gy, 1600, 7), 3, 3, P(EDGE, 0.25 * a))
        # the stock: cartons on racking
        ta, tb, v, fmt, labl = left
        u = eo(pr(t, ta, tb - ta))
        h1 = v * unit
        cols, bw = 6, 68
        x0 = 600 - cols * bw / 2
        rows = 10
        bh = h1 / rows
        for ux in (x0 - 16, x0 + cols * bw + 6):
            c.drawRect(R_(ux, gy - h1 - 20, 10, h1 + 20), P(RACK, a))
        for r in range(rows):
            for k in range(cols):
                i = r * cols + k
                tf = min(ta, t0 + 0.4)
                uu = eo(pr(t, tf + (tb - tf) * 0.9 * i / (rows * cols), 0.25))
                if uu > 0:
                    carton(c, x0 + k * bw + 2, gy - (r + 1) * bh + 2, bw - 4, bh - 4, a * uu, tape=(r + k) % 2 == 0)
        fa = eo(pr(t, ta - 0.1, 0.4)) * a
        wv = tnum(None, fmt(v), 0, 0, 100, CREAM)
        tnum(c, fmt(v * u), 600 + wv / 2, gy - h1 - 56, 100 * settle(t, tb), CREAM, fa)
        for j, s in enumerate(labl):
            label(c, s, 600, gy + 58 + j * 44, 36, 0.85 * fa, CREAM, 'c', F5)
        # the invoices, piled to the same scale
        ta, tb, v, fmt, labl = right
        u = eo(pr(t, ta, tb - ta))
        h2 = v * unit * u
        oa = a * eo(pr(t, ta - 0.5, 0.4))
        if oa > 0:
            n = int(h2 / 9)
            for i in range(n):
                yy = gy - (i + 1) * 9
                c.drawRoundRect(R_(1320 - 170 + jit[i], yy, 340, 8), 2, 2, P(PAPER_T if i % 2 else PAPER_D, oa))
            if n > 0:
                c.drawRoundRect(R_(1320 - 170 + jit[n - 1], gy - n * 9 - 2, 340, 4), 2, 2, P('#FFFFFF', 0.5 * oa))
            # where the stock's height comes on the pile
            d = P(CREAM, 0.5 * oa * eo(pr(t, tb, 0.5)), stroke=3, cap='butt')
            d.setPathEffect(skia.DashPathEffect.Make([14, 10], 0))
            c.drawLine(600 + cols * bw / 2 + 40, gy - h1, 1320 + 230, gy - h1, d)
            wv = tnum(None, fmt(v), 0, 0, 100, CREAM)
            lit_text(c, fmt(v * u), 1320 + wv / 2, gy - v * unit - 56, 100 * settle(t, tb), oa)
            for j, s in enumerate(labl):
                label(c, s, 1320, gy + 58 + j * 44, 36, 0.9 * oa, AT(), 'c', F5)
        swap_line(c, t, lines, gy + 160)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the rotisserie chicken in its bag ----------
def chicken_bag(c, cx, base, s, a):
    """a roast chicken in its domed bag with a carry handle, on a tray"""
    def X(v): return cx + v * s
    def Y(v): return base + v * s
    soft(c, X(-230), Y(-40), 460 * s, 60 * s, 20, a, 24, 14)
    dome = skia.Path()
    dome.moveTo(X(-215), Y(-18))
    dome.cubicTo(X(-240), Y(-250), X(-120), Y(-330), X(0), Y(-340))
    dome.cubicTo(X(120), Y(-330), X(240), Y(-250), X(215), Y(-18))
    dome.close()
    c.drawPath(dome, P('#3A322A', a))
    c.save()
    c.clipPath(dome, skia.ClipOp.kIntersect, True)
    body = '#B5652B'
    c.drawOval(skia.Rect.MakeLTRB(X(-165), Y(-190), X(165), Y(-10)), P(body, a))
    c.drawOval(skia.Rect.MakeLTRB(X(-190), Y(-110), X(-80), Y(-20)), P(sh(body, 0.86), a))
    c.drawOval(skia.Rect.MakeLTRB(X(80), Y(-110), X(190), Y(-20)), P(sh(body, 0.86), a))
    c.drawOval(skia.Rect.MakeLTRB(X(-110), Y(-180), X(60), Y(-110)), P('#FFFFFF', 0.13 * a))
    c.drawRect(skia.Rect.MakeLTRB(X(-240), Y(-350), X(240), Y(0)), lin(X(-240), 0, X(240), 0, [(0, CREAM, 0.20), (0.3, CREAM, 0.05), (0.7, CREAM, 0.03), (1, CREAM, 0.16)], a))
    c.restore()
    c.drawPath(dome, P(EDGE, 0.30 * a, stroke=3))
    c.drawRoundRect(skia.Rect.MakeLTRB(X(-240), Y(-22), X(240), Y(22)), 12 * s, 12 * s, P('#17130F', a))
    c.drawRoundRect(skia.Rect.MakeLTRB(X(-240), Y(-22), X(240), Y(22)), 12 * s, 12 * s, P(EDGE, 0.14 * a, stroke=2))
    # the handle
    c.drawRoundRect(skia.Rect.MakeLTRB(X(-96), Y(-420), X(96), Y(-326)), 26 * s, 26 * s, P(A(), a))
    c.drawRoundRect(skia.Rect.MakeLTRB(X(-56), Y(-396), X(56), Y(-356)), 18 * s, 18 * s, P('#15120F', a))
    # the blank label on the bag
    c.drawRoundRect(skia.Rect.MakeLTRB(X(-92), Y(-296), X(92), Y(-226)), 10 * s, 10 * s, P(PAPER_T, 0.95 * a))
    c.drawRect(skia.Rect.MakeLTRB(X(-92), Y(-272), X(92), Y(-254)), P(A(), a))


def chicken_scene(t0, rows, head=None, lines=(), caps=(), name='chicken', title='ROTISSERIE CHICKEN'):
    """the chicken in its bag under the warming lamp, and the case's price sign with lit windows that count"""
    n = len(rows)
    SX, SW, RH = 900, 860, 132
    SH = 96 + n * (RH + 18) + 16
    SY = 520 - SH / 2
    cue_rows(rows); cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        # the warming case: its hood and the shelf
        panel(c, 150, 196 + dy, 640, 54, 14, a, fill=PAN2)
        glow(c, 250, 250 + dy, 440, 60, 0.20 * a, '#FFB060', 46)
        panel(c, 130, 800 + dy, 680, 40, 12, a, fill=PAN2)
        chicken_bag(c, 470, 800 + dy, 1.12, a)
        panel(c, SX, SY + dy, SW, SH, 26, a)
        text(c, title, SX + 44, SY + 62 + dy, F7, 32, CREAM, 'l', 0.9 * a, track=5)
        c.drawRect(R_(SX + 44, SY + 80 + dy, 120, 5), P(A(), a))
        glass_rows(c, t, SX + 34, SY + 104 + dy, SW - 68, rows, a, rh=RH, gap=18, size=100, lsize=36)
        swap_line(c, t, lines, 940)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the chicken plant in Nebraska ----------
NEB = [(-104.05, 43.0), (-98.5, 43.0), (-97.9, 42.85), (-97.2, 42.82), (-96.7, 42.55), (-96.45, 42.4), (-96.4, 42.0),
       (-96.1, 41.6), (-95.92, 41.2), (-95.85, 40.7), (-95.31, 40.0), (-102.05, 40.0), (-102.05, 41.0), (-104.05, 41.0)]


def plant_scene(t0, t_state, cost, head=None, lines=(), caps=(), name='plant', pin=(-96.5, 41.43),
                pin_lab='Fremont, Nebraska', plant_lab='a chicken processing plant', cost_lab='reported to have cost'):
    """the state of Nebraska as a solid shape with a pin at the town; beside it the processing plant (a long low shed
    with a sawtooth roof, feed silos, loading doors, a chicken bag on its gable) under a sign whose lit window counts
    what it is reported to have cost. cost: (t_a, t_b, value, fmt)."""
    cue('land', t_state); cue('lift', t_state + 0.5, 67); cue_count(cost[0], cost[1]); cue_lines(lines)
    SX0, SY0, SWd = 130, 330, 700
    s_ = SWd / (8.74 * 0.749)        # pixels per degree of latitude; longitude shrunk by cos 41.5

    def pt(lo, la):
        return (SX0 + (lo + 104.05) * 0.749 * s_, SY0 + (43.0 - la) * s_)
    shape = mkpath([pt(*p) for p in NEB], True)
    px, py = pt(*pin)
    GY = 800
    BX0, BX1, BH = 1210, 1790, 190

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        # the plant
        c.drawRoundRect(R_(990, GY, 830, 7), 3, 3, P(EDGE, 0.25 * a))
        dy = 12 * (1 - a)
        for j, sx in enumerate((1030, 1112)):
            sh_ = 300 - 30 * j
            soft(c, sx, GY - sh_, 66, sh_, 6, a, 18, 12, 0.45)
            c.drawRect(R_(sx, GY - sh_ + dy, 66, sh_ - dy), P('#6E6458', a))
            c.drawRect(R_(sx, GY - sh_ + dy, 20, sh_ - dy), P('#FFFFFF', 0.10 * a))
            c.drawPath(mkpath([(sx - 4, GY - sh_ + dy), (sx + 33, GY - sh_ - 40 + dy), (sx + 70, GY - sh_ + dy)], True), P('#857A6C', a))
            for r in range(4):
                c.drawRect(R_(sx, GY - sh_ + 50 + r * 60 + dy, 66, 3), P(INKD, 0.35 * a))
        c.drawRect(R_(1096, GY - 250 + dy, 16, 10), P('#5A5044', a))
        soft(c, BX0, GY - BH, BX1 - BX0, BH, 4, a, 28, 16)
        c.drawRect(R_(BX0, GY - BH + dy, BX1 - BX0, BH - dy), P(PAN2, a))
        teeth = 5
        tw_ = (BX1 - BX0) / teeth
        for i in range(teeth):
            x = BX0 + i * tw_
            c.drawPath(mkpath([(x, GY - BH + dy), (x, GY - BH - 56 + dy), (x + tw_, GY - BH + dy)], True), P('#5A5044', a))
            c.drawRect(R_(x + 4, GY - BH - 50 + dy, 10, 46), P('#FFD9A0', 0.35 * a))
        c.drawRect(R_(BX1 - 120, GY - BH - 150 + dy, 34, 150), P('#453C31', a))
        c.drawRect(R_(BX0, GY - BH + 26 + dy, BX1 - BX0, 14), P(A(), a))
        for i in range(4):
            dx = BX0 + 40 + i * 132
            c.drawRoundRect(R_(dx, GY - 112 + dy, 100, 112 - dy), 4, 4, P('#3D352B', a))
            for j in range(4):
                c.drawRect(R_(dx + 8, GY - 102 + j * 26 + dy, 84, 4), P(INKD, 0.6 * a))
        c.drawRoundRect(R_(BX1 - 52, GY - 128 + dy, 34, 50), 4, 4, P('#FFD9A0', 0.25 * a))
        la = eo(pr(t, t_state + 0.3, 0.5))
        label(c, plant_lab, (1030 + BX1) / 2, GY + 64, 38, 0.85 * la, CREAM, 'c', F5)
        # the sign over it, with what it cost
        ca = a * eo(pr(t, cost[0] - 0.9, 0.45))
        if ca > 0:
            SXs, SYs, SWs, SHs = 1030, 236, 760, 168
            panel(c, SXs, SYs, SWs, SHs, 20, ca, fill=PAN2)
            glass(c, SXs + 24, SYs + 22, SWs - 48, SHs - 44, 12, ca)
            label(c, cost_lab, SXs + 58, SYs + SHs / 2 + 12, 36, 0.75 * ca, CREAM, 'l', F5)
            if t >= cost[0] - 0.02:
                ta, tb, v, fmt = cost
                sv = fmt(v * eo(pr(t, ta, tb - ta)))
                sz = fit(fmt(v), 104, SWs - 116 - tw(cost_lab, F5, 36) - 50, 56)
                lit_text(c, sv, SXs + SWs - 58, SYs + SHs / 2 + sz * 0.36, sz * settle(t, tb), ca)
        # the state, with the pin
        ua = a * eo(pr(t, t_state - 0.2, 0.5))
        if ua > 0:
            c.save()
            c.translate(0, 14 * (1 - ua))
            sp = P('#000000', 0.5 * ua)
            sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 24))
            c.save(); c.translate(0, 16); c.drawPath(shape, sp); c.restore()
            c.drawPath(shape, P(PAN2, ua))
            c.drawPath(shape, P(EDGE, 0.18 * ua, stroke=2))
            label(c, 'NEBRASKA', SX0 + 250, SY0 + 196, 40, 0.5 * ua, CREAM, 'c', F7)
            pu = eo(pr(t, t_state + 0.4, 0.4))
            if pu > 0:
                g = P(A(), 0.45 * pu)
                g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
                c.drawCircle(px, py, 26, g)
                c.drawCircle(px, py, 14 * (0.6 + 0.4 * pu), P(A(), ua * pu))
                c.drawCircle(px, py, 5, P(Hs.ON_ACC, ua * pu))
                ly = SY0 + 3 * s_ + 80
                c.drawRect(R_(px - 1.5, py + 16, 3, (ly - 44 - py - 16) * pu), P(AT(), 0.8 * ua * pu))
                label(c, pin_lab, px, ly, 40, ua * pu, AT(), 'c', F6)
            c.restore()
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the fuel pump ----------
def pump_scene(t0, rows, head=None, lines=(), caps=(), name='fuelpump'):
    """a fuel pump: its display's lit windows count, the grade buttons under them, the hose and the nozzle at its side"""
    n = len(rows)
    PX, PW = 560, 800
    RH = 124
    cue_rows(rows); cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        dy = 14 * (1 - a)
        GY = 900 + dy
        c.drawRoundRect(R_(300, GY, 1320, 7), 3, 3, P(EDGE, 0.25 * a))
        # the hose, behind the body
        hose = skia.Path()
        hose.moveTo(PX + PW - 10, 300 + dy)
        hose.cubicTo(PX + PW + 250, 260 + dy, PX + PW + 250, 860 + dy, PX + PW + 96, 640 + dy)
        c.drawPath(hose, P('#15110E', a, stroke=30))
        c.drawPath(hose, P(EDGE, 0.10 * a, stroke=3))
        panel(c, PX - 40, GY - 46, PW + 80, 46, 10, a, fill=PAN)
        panel(c, PX, 150 + dy, PW, GY - 46 - 150 - dy + dy, 26, a, fill=PAN2)
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R_(PX, 150 + dy, PW, 60), 26, 26), True)
        c.drawRect(R_(PX, 150 + dy, PW, 34), P(A(), a))
        c.restore()
        glass_rows(c, t, PX + 40, 214 + dy, PW - 80, rows, a, rh=RH, gap=16, size=92, lsize=34)
        yb = 214 + dy + n * (RH + 16) + 22
        for k in range(3):
            bx = PX + 40 + k * (PW - 80 - 2 * 20) / 3 + k * 20
            bw = (PW - 80 - 2 * 20) / 3
            c.drawRoundRect(R_(bx, yb, bw, 74), 12, 12, P(A() if k == 0 else '#453C31', a))
            c.drawRoundRect(R_(bx + bw / 2 - 26, yb + 30, 52, 14), 7, 7, P(Hs.ON_ACC if k == 0 else CREAM, (0.9 if k == 0 else 0.35) * a))
        # the nozzle in its holster at the side
        panel(c, PX + PW - 4, 540 + dy, 120, 170, 14, a, fill='#3D352B')
        c.drawRoundRect(R_(PX + PW + 30, 500 + dy, 56, 190), 14, 14, P('#15110E', a))
        c.drawRoundRect(R_(PX + PW + 20, 480 + dy, 76, 60), 14, 14, P(A(), a))
        swap_line(c, t, lines, 980)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the own-brand shelf ----------
def _battery_pack(c, cx, base, a):
    x, y, w, h = cx - 110, base - 290, 220, 290
    soft(c, x, y, w, h, 10, a, 16, 10, 0.4)
    c.drawRoundRect(R_(x, y, w, h), 10, 10, P('#D8D0C0', a))
    c.drawRect(R_(x, y + 26, w, 54), P(A(), a))
    c.drawCircle(cx, y + 14, 7, P('#15120F', a))
    for k in range(4):
        bx = x + 24 + k * 46
        c.drawRoundRect(R_(bx, y + 110, 34, 150), 8, 8, P('#2A2620', a))
        c.drawRoundRect(R_(bx, y + 110, 34, 46), 8, 8, P('#C9A24A', a))
        c.drawRoundRect(R_(bx + 10, y + 100, 14, 14), 4, 4, P('#B9AE9C', a))


def _bottle(c, cx, base, a, body, hgt=340, wid=112, neck=0.34, cap_=None, lab=PAPER_T):
    w2 = wid / 2
    hn = hgt * neck
    p = skia.Path()
    p.moveTo(cx - w2, base)
    p.lineTo(cx - w2, base - hgt + hn + 30)
    p.cubicTo(cx - w2, base - hgt + hn, cx - 20, base - hgt + hn, cx - 20, base - hgt + hn - 30)
    p.lineTo(cx - 20, base - hgt)
    p.lineTo(cx + 20, base - hgt)
    p.lineTo(cx + 20, base - hgt + hn - 30)
    p.cubicTo(cx + 20, base - hgt + hn, cx + w2, base - hgt + hn, cx + w2, base - hgt + hn + 30)
    p.lineTo(cx + w2, base)
    p.close()
    soft(c, cx - w2, base - 40, wid, 40, 8, a, 16, 10, 0.4)
    c.drawPath(p, P(body, a))
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    c.drawRect(R_(cx - w2, base - hgt, wid * 0.3, hgt), P('#FFFFFF', 0.12 * a))
    c.drawRect(R_(cx - w2, base - hgt * 0.52, wid, hgt * 0.34), P(lab, a))
    c.drawRect(R_(cx - w2, base - hgt * 0.52, wid, hgt * 0.09), P(A(), a))
    c.restore()
    c.drawRoundRect(R_(cx - 25, base - hgt - 26, 50, 34), 6, 6, P(cap_ or '#15120F', a))


def _golf(c, cx, base, a):
    x, y, w, h = cx - 150, base - 120, 300, 120
    soft(c, x, y, w, h, 10, a, 16, 10, 0.4)
    c.drawRoundRect(R_(x, y, w, h), 10, 10, P('#2A2620', a))
    c.drawRect(R_(x, y + h - 34, w, 34), P(A(), a))
    for k in range(3):
        bx = cx - 92 + k * 92
        c.drawCircle(bx, y + 44, 36, P('#F3EEE4', a))
        c.drawCircle(bx - 10, y + 34, 22, P('#FFFFFF', 0.6 * a))
        for (dx, dy) in ((-12, 6), (6, -8), (10, 12), (-4, -16), (-18, -8), (0, 20)):
            c.drawCircle(bx + dx, y + 44 + dy, 3.2, P('#B9AE9C', 0.7 * a))


def shelf_scene(t0, phases, flabs, t_items=None, head=None, lines=(), caps=(), name='ownbrand', names=None):
    """a shelf of plain own-brand goods (a pack of batteries, a bottle of oil, a bottle of spirits, a sleeve of golf
    balls) and, on the shelf's edge, the price rail with a lit window that counts.
    phases: [(t_a, t_b, v0, v1, fmt)]; flabs: [(t, text)] the label in the window; t_items: when each of the four lands."""
    SY = 620
    t_items = t_items or [t0 + 0.15 * i for i in range(4)]
    for p_ in phases:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    for i, ti in enumerate(t_items):
        if ti > t0 + 0.6:
            cue('lift', ti, 62 + 2 * i)
    cue_lines(lines)
    xs = (330, 730, 1110, 1540)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for ux in (130, 1770):
            c.drawRect(R_(ux, 180, 20, 760), P(RACK, a))
        draws = (lambda aa, d: _battery_pack(c, xs[0], SY + d, aa),
                 lambda aa, d: _bottle(c, xs[1], SY + d, aa, '#46512B', 350, 116, 0.34, '#C9A24A'),
                 lambda aa, d: _bottle(c, xs[2], SY + d, aa, '#8FA3A8', 380, 104, 0.30, '#D8D0C0'),
                 lambda aa, d: _golf(c, xs[3], SY + d, aa))
        for i, dr in enumerate(draws):
            u = eo(pr(t, t_items[i], 0.45))
            if u > 0:
                dr(a * u, -14 * (1 - u))
            if names:
                label(c, names[i], xs[i], 166, 34, 0.75 * a * u, CREAM, 'c', F5)
        panel(c, 120, SY, 1680, 34, 8, a, fill=RACK)
        # the price rail on the shelf's edge
        RX, RW, RHh = 400, 1120, 176
        ra_ = a * eo(pr(t, flabs[0][0] - 0.6, 0.45)) if flabs[0][0] - 0.6 > t0 else a
        panel(c, RX, SY + 56 + 12 * (1 - ra_ / max(a, 1e-6)), RW, RHh, 20, ra_, fill=PAN2)
        glass(c, RX + 24, SY + 78 + 12 * (1 - ra_ / max(a, 1e-6)), RW - 48, RHh - 44, 12, ra_)
        s, sa = cur_text(flabs, t)
        if s:
            parts = s.split('|')
            for j, part in enumerate(parts):
                label(c, part, RX + 58, SY + 56 + RHh / 2 + 12 + (j - (len(parts) - 1) / 2) * 44, 36, 0.72 * a * sa, CREAM, 'l', F5)
        if t >= phases[0][0] - 0.02:
            sv, sfull, tb = fig_value(phases, t)
            sz = 116 * settle(t, tb)
            lit_text(c, sv, RX + RW - 58, SY + 56 + RHh / 2 + sz * 0.36, sz, a)
        swap_line(c, t, lines, 940)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the name badge and the pay slip ----------
def badge_scene(t0, fig, flab, slip, head=None, lines=(), caps=(), name='badge'):
    """a staff badge on its lanyard with a lit window (people employed), and a pay slip whose rows arrive.
    fig: phases; slip: [(label, t_a, t_b, v0, v1, fmt)] rows of the pay slip."""
    for p_ in fig:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    for r in slip:
        cue_count(r[1], r[2], r[3], r[4])
    cue('paper', slip[0][1] - 0.6)
    cue_lines(lines)
    BX, BY, BW, BHh = 200, 290, 620, 540

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        dy = 14 * (1 - a)
        cxb = BX + BW / 2
        # the lanyard
        c.drawPath(mkpath([(cxb - 150, 0), (cxb - 22, BY - 40 + dy), (cxb + 22, BY - 40 + dy), (cxb + 150, 0), (cxb + 118, 0), (cxb, BY - 76 + dy), (cxb - 118, 0)], True), P(A(), 0.92 * a))
        c.drawRoundRect(R_(cxb - 34, BY - 58 + dy, 68, 84), 10, 10, P('#B9AE9C', a))
        panel(c, BX, BY + dy, BW, BHh, 30, a, fill=PAN2)
        c.drawRoundRect(R_(cxb - 60, BY + 22 + dy, 120, 20), 10, 10, P('#15120F', a))
        c.save()
        c.clipRect(R_(BX, BY + 64 + dy, BW, 86))
        c.drawRect(R_(BX, BY + 64 + dy, BW, 86), P(A(), a))
        c.restore()
        text(c, 'STAFF', cxb, BY + 124 + dy, F7, 44, Hs.ON_ACC, 'c', 0.95 * a, track=12)
        fa = eo(pr(t, fig[0][0] - 0.4, 0.4))
        label(c, flab, cxb, BY + 214 + dy, 36, 0.75 * a * fa, CREAM, 'c', F5)
        glass(c, BX + 44, BY + 240 + dy, BW - 88, 170, 16, a)
        if t >= fig[0][0] - 0.02:
            sv, sfull, tb = fig_value(fig, t)
            sz = fit(sfull, 124, BW - 150, 60) * settle(t, tb)
            wv = tnum(None, sfull, 0, 0, sz, CREAM)
            lit_text(c, sv, cxb + wv / 2, BY + 325 + dy + sz * 0.36, sz, a)
        for j in range(2):
            c.drawRoundRect(R_(BX + 60, BY + 446 + j * 36 + dy, (BW - 120) * (0.7, 0.45)[j], 16), 8, 8, P(CREAM, 0.22 * a))
        # the pay slip
        sa = a * eo(pr(t, slip[0][1] - 0.6, 0.5))
        if sa > 0:
            SXp, SYp, SWp = 1000, 230 + 20 * (1 - sa), 720
            SHp = 150 + len(slip) * 200 + 10
            sheet(c, SXp, SYp, SWp, SHp, sa)
            for k in range(int(SHp / 34)):
                c.drawCircle(SXp + 26, SYp + 26 + k * 34, 7, P('#14110E', 0.85 * sa))
            text(c, 'PAY SLIP', SXp + 76, SYp + 84, F7, 38, INK, 'l', 0.85 * sa, track=6)
            c.drawRect(R_(SXp + 76, SYp + 112, SWp - 130, 3), P(INK, 0.25 * sa))
            for i, (lab, ta, tb, v0, v1, fmt) in enumerate(slip):
                ra = eo(pr(t, ta - 0.3, 0.4))
                yy = SYp + 190 + i * 200
                for j, part in enumerate(lab.split('|')):
                    text(c, part, SXp + 76, yy + j * 38, F5, 32, GREY, 'l', ra * sa)
                if t >= ta - 0.02:
                    u = eo(pr(t, ta, max(tb - ta, 0.01)))
                    tnum(c, fmt(lerp(v0, v1, u)), SXp + SWp - 60, yy + 96, 104 * settle(t, tb), INK, ra * sa, acc_units=False)
                if i + 1 < len(slip):
                    c.drawRect(R_(SXp + 76, yy + 140, SWp - 130, 2), P(INK, 0.15 * sa))
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def mini_badge(c, x, y, a, on=1.0):
    """a small staff badge hanging from a peg at (x, y)"""
    c.drawCircle(x, y, 6, P('#8A8072', a))
    al = a * (0.28 + 0.72 * on)
    c.drawRect(R_(x - 3, y, 6, 22), P(mix('#5A5044', A(), on), al))
    c.drawRoundRect(R_(x - 30, y + 20, 60, 76), 8, 8, P(mix('#2A2520', PAPER_T, on), al))
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R_(x - 30, y + 20, 60, 76), 8, 8), True)
    c.drawRect(R_(x - 30, y + 20, 60, 22), P(mix('#3A332A', A(), on), al))
    c.restore()
    for j in range(2):
        c.drawRoundRect(R_(x - 20, y + 56 + j * 16, (40, 26)[j], 7), 3, 3, P(INK, 0.3 * al * on))


def badgeboard_scene(t0, t_leave, fig, over, under, n=50, cols=10, leave=3, head=None, lines=(), caps=(), name='badgeboard'):
    """the board where the staff's badges hang: after a year a few pegs are empty, the rest are still there.
    fig: phases of the figure beside the board; over / under: the words above and below it."""
    for p_ in fig:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    cue('roll', t_leave, t_leave + 0.8)
    cue_lines(lines)
    rng = random.Random(21)
    gone = set(rng.sample(range(n), leave))
    BX, BY = 130, 190
    PXp, PYp = 100, 126
    rows = n // cols

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        panel(c, BX, BY, cols * PXp + 60, rows * PYp + 60, 22, a, fill=PAN)
        k = 0
        for i in range(n):
            r, q = divmod(i, cols)
            x, y = BX + 80 + q * PXp, BY + 50 + r * PYp
            on = 1.0
            if i in gone:
                on = 1 - eo(pr(t, t_leave + 0.3 * k, 0.5)); k += 1
            mini_badge(c, x, y, a, on)
        FX = BX + cols * PXp + 60 + (W - 60 - (BX + cols * PXp + 60)) / 2
        fa = eo(pr(t, fig[0][0] - 0.4, 0.4)) * a
        for j, s in enumerate(over):
            label(c, s, FX, 380 + j * 46, 38, 0.82 * fa, CREAM, 'c', F4)
        if t >= fig[0][0] - 0.02:
            sv, sfull, tb = fig_value(fig, t)
            wv = tnum(None, sfull, 0, 0, 210, CREAM)
            lit_text(c, sv, FX + wv / 2, 380 + len(over) * 46 + 170, 210 * settle(t, tb), fa)
        for j, s in enumerate(under):
            label(c, s, FX, 380 + len(over) * 46 + 250 + j * 50, 46, fa, AT(), 'c', F6)
        swap_line(c, t, lines, 950)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a row of warehouses, each on its land ----------
def mini_wh(c, cx, gy, w, a, own=0.0):
    """a small warehouse front standing on its plot; own: the plot and the door's canopy turn to the accent"""
    h = w * 0.42
    x = cx - w / 2
    soft(c, x, gy - h, w, h, 4, a, 16, 10, 0.45)
    c.drawRect(R_(x, gy - h, w, h), P(mix('#2A2520', PAN2, own), a))
    c.drawPath(mkpath([(x - 10, gy - h + 4), (cx, gy - h - 22), (x + w + 10, gy - h + 4), (x + w + 10, gy - h + 18), (x - 10, gy - h + 18)], True), P(mix('#3A332A', '#5A5044', own), a))
    c.drawRect(R_(cx - w * 0.16, gy - h * 0.48, w * 0.32, h * 0.48), P(INKD, a))
    c.drawRect(R_(cx - w * 0.16, gy - h * 0.48, w * 0.32, h * 0.48), P('#FFD9A0', 0.16 * own * a))
    c.drawRoundRect(R_(cx - w * 0.2, gy - h * 0.48 - 12, w * 0.4, 12), 3, 3, P(mix('#5A5044', A(), own), a))
    for dx in (x + w * 0.07, x + w * 0.75):
        c.drawRoundRect(R_(dx, gy - h * 0.36, w * 0.18, h * 0.36), 3, 3, P('#3D352B', a))
    c.drawRoundRect(R_(x - 16, gy + 10, w + 32, 30), 6, 6, P(mix('#2A2520', A(), own), a * (0.6 + 0.4 * own)))


def fronts_scene(t0, rows, t_own, t_four, four='four out of five', other='leased', own_lab='its own land and building', head=None, lines=(), caps=(), name='fronts'):
    """five warehouses in a row, each on its plot of land; four of the plots turn to the accent (owned). Over them a
    sign whose lit windows count. rows: R(...)."""
    cue_rows(rows); cue('roll', t_own, t_own + 0.8); cue('lift', t_four, 69); cue_lines(lines)
    n = len(rows)
    SX, SW, RH = 460, 1000, 112
    SH = 30 + n * (RH + 14) + 16
    GY = 760
    xs = [280 + i * 340 for i in range(5)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        panel(c, SX, 130, SW, SH, 22, a, fill=PAN2)
        glass_rows(c, t, SX + 30, 160, SW - 60, rows, a, rh=RH, gap=14, size=84, lsize=34)
        for i, cx in enumerate(xs):
            own = eo(pr(t, t_own + 0.15 * i, 0.5)) if i < 4 else 0.0
            mini_wh(c, cx, GY, 290, a, own)
        u = eo(pr(t, t_four, 0.6))
        if u > 0:
            x0, x1 = xs[0] - 161, xs[3] + 161
            c.drawRoundRect(R_(x0, GY + 62, (x1 - x0) * u, 5), 2, 2, P(AT(), 0.85 * u))
            label(c, four, (x0 + x1) / 2, GY + 122, 52, u, AT(), 'c', F7)
            label(c, own_lab, (x0 + x1) / 2, GY + 168, 34, 0.8 * u, CREAM, 'c', F4)
            c.drawRoundRect(R_(xs[4] - 161, GY + 62, 322 * u, 5), 2, 2, P(CREAM, 0.5 * u))
            label(c, other, xs[4], GY + 116, 36, 0.7 * u, CREAM, 'c', F5)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- cartons with shipping labels ----------
def cartons_scene(t0, items, head=None, lines=(), caps=(), name='cartons'):
    """cartons on a roller conveyor, each with a shipping label: where it is going and a figure.
    items: [(place, t, value, fmt)]"""
    n = len(items)
    pitch = min(430, 1700 / n)
    bw, bh = pitch - 70, 330
    xs = [960 + (i - (n - 1) / 2) * pitch for i in range(n)]
    for i, it in enumerate(items):
        cue('lift', max(it[1] - 0.5, t0 + 0.15), 62 + 2 * i); cue_count(it[1], it[1] + 0.7)
    cue_lines(lines)
    BY = 720

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        panel(c, 80, BY, 1760, 50, 12, a, fill=PAN2)
        for k in range(30):
            c.drawCircle(120 + k * 58, BY + 25, 13, P(INKD, 0.9 * a))
            c.drawCircle(120 + k * 58, BY + 25, 4, P('#5A5044', a))
        for lg in (200, 900, 1700):
            c.drawRect(R_(lg, BY + 50, 26, 120), P(PAN, a))
        for cx, (place, ti, v, fmt) in zip(xs, items):
            u = eo(pr(t, ti - 0.5, 0.5))
            if u <= 0:
                continue
            x = cx - bw / 2 + 120 * (1 - u)
            oa = a * u
            soft(c, x, BY - bh, bw, bh, 6, oa, 22, 10, 0.45)
            carton(c, x, BY - bh, bw, bh, oa)
            lw_, lh = bw - 60, 190
            lx, ly = x + 30, BY - bh + 104
            c.drawRoundRect(R_(lx, ly, lw_, lh), 6, 6, P(PAPER_T, oa))
            text(c, place, lx + lw_ / 2, ly + 46, F7, fit_text(place, 26, lw_ - 30), INK, 'c', 0.8 * oa, track=3)
            c.drawRect(R_(lx + 20, ly + 62, lw_ - 40, 3), P(INK, 0.25 * oa))
            if t >= ti - 0.02:
                uu = eo(pr(t, ti, 0.7))
                wv = tnum(None, fmt(v), 0, 0, 96, INK)
                tnum(c, fmt(v * uu), lx + lw_ / 2 + wv / 2, ly + 158, 96 * settle(t, ti + 0.7), INK, oa, acc_units=False)
        swap_line(c, t, lines, 940)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def fit_text(s, size, room, fnt=F7, track=3):
    while tw(s, fnt, size, track) > room and size > 14:
        size -= 1
    return size


# ---------- the dividend cheque ----------
def cheque_scene(t0, t_share, total, t_six=None, date='December 2026', payee='every shareholder', share='$30 a share', six='No. 6',
                 total_lab='in all, about', head=None, lines=(), caps=(), name='cheque'):
    """a dividend cheque: who it pays, how much a share, the total counting in its box; then a stamp with its number.
    total: (t_a, t_b, value, fmt)."""
    cue('paper', t0 + 0.2); cue('land', t_share); cue_count(total[0], total[1])
    if t_six:
        cue('land', t_six)
    cue_lines(lines)
    X, Y, CW_, CHh = 290, 230, 1340, 560

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        y = Y + 16 * (1 - a)
        sheet(c, X, y, CW_, CHh, a, r=14)
        c.drawRoundRect(R_(X + 22, y + 22, CW_ - 44, CHh - 44), 8, 8, P(INK, 0.22 * a, stroke=3))
        c.drawRect(R_(X + 22, y + 22, 14, CHh - 44), P(A(), a))
        text(c, 'SPECIAL DIVIDEND', X + 76, y + 104, F7, 40, INK, 'l', 0.88 * a, track=6)
        text(c, date, X + CW_ - 70, y + 104, F5, 34, INK, 'r', 0.6 * a)
        text(c, 'PAY', X + 76, y + 226, F6, 28, GREY, 'l', a, track=4)
        text(c, payee, X + 170, y + 230, F6, 52, INK, 'l', 0.92 * a)
        c.drawRect(R_(X + 170, y + 250, 620, 3), P(INK, 0.3 * a))
        ua = eo(pr(t, t_share, 0.4))
        c.drawRoundRect(R_(X + CW_ - 470, y + 160, 400, 110), 10, 10, P(INK, 0.55 * a, stroke=4))
        text(c, share, X + CW_ - 270, y + 236, F7, 58 * settle(t, t_share + 0.4), INK, 'c', ua * a)
        ta, tb, v, fmt = total
        fa = eo(pr(t, ta - 0.4, 0.4))
        text(c, total_lab, X + 76, y + 420, F5, 40, GREY, 'l', fa * a)
        if t >= ta - 0.02:
            wv = tnum(None, fmt(v), 0, 0, 170, INK)
            x0 = X + 76 + tw(total_lab, F5, 40) + 36
            c.drawRoundRect(R_(x0 - 16, y + 296, wv + 32, 170 * 0.98), 8, 8, P(A(), 0.96 * eio(pr(t, tb - 0.1, 0.6)) * a))
            tnum(c, fmt(v * eo(pr(t, ta, tb - ta))), x0 + wv, y + 432, 170 * settle(t, tb), mix(INK, Hs.ON_ACC, eio(pr(t, tb - 0.1, 0.6))), fa * a, acc_units=False)
        for k in range(22):
            c.drawRoundRect(R_(X + 76 + k * 20, y + CHh - 76, (6, 10, 6, 14)[k % 4], 26), 2, 2, P(INK, 0.35 * a))
        if t_six:
            stamp(c, X + CW_ - 250, y + CHh - 140, six, pr(t, t_six, 0.3), -9, 64)
        swap_line(c, t, lines, 900)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the warehouse's footprint against football fields ----------
def field(c, x, y, w, h, a, part=1.0):
    """an American football field seen from above, (x, y) top left; part: how much of its length is there"""
    c.save()
    c.clipRect(R_(x, y, w * part, h))
    c.drawRoundRect(R_(x, y, w, h), 6, 6, P('#2F5238', a))
    ez = w / 12
    c.drawRect(R_(x, y, ez, h), P('#254230', a))
    c.drawRect(R_(x + w - ez, y, ez, h), P('#254230', a))
    for k in range(11):
        lx = x + ez + k * (w - 2 * ez) / 10
        c.drawRect(R_(lx - 1.5, y + 8, 3, h - 16), P(CREAM, (0.75 if k in (0, 5, 10) else 0.38) * a))
    c.restore()
    if part < 1:
        d = P(CREAM, 0.4 * a, stroke=3, cap='butt')
        d.setPathEffect(skia.DashPathEffect.Make([12, 9], 0))
        c.drawRoundRect(R_(x + 1, y + 1, w - 2, h - 2), 6, 6, d)


def fields_scene(t0, t_wh, t_fields, wh_lab, f_lab, ft=1.4, head=None, lines=(), caps=(), name='fields'):
    """the roof of the average warehouse seen from above, and beside it, to the same scale, two and a half football
    fields. wh_lab / f_lab: (big, small) under each."""
    cue('land', t_wh); cue('roll', t_fields, t_fields + 1.0); cue_lines(lines)
    side = math.sqrt(148000) * ft
    fw, fh = 360 * ft, 160 * ft
    Y0 = 150
    WX = 250
    FX = 1130

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        ua = eo(pr(t, t_wh - 0.3, 0.5)) * a
        soft(c, WX, Y0, side, side, 8, ua, 30, 18)
        c.drawRoundRect(R_(WX, Y0, side, side), 8, 8, P(PAN2, ua))
        c.drawRoundRect(R_(WX + 1, Y0 + 1, side - 2, side - 2), 8, 8, P(EDGE, 0.14 * ua, stroke=2))
        for r in range(6):
            for k in range(6):
                c.drawRoundRect(R_(WX + 44 + k * (side - 110) / 5, Y0 + 44 + r * (side - 150) / 5, 22, 22), 4, 4, P(CREAM, 0.20 * ua))
        for k in range(3):
            c.drawRoundRect(R_(WX + 90 + k * 130, Y0 + side * 0.48, 60, 34), 5, 5, P('#453C31', ua))
        c.drawRoundRect(R_(WX + side / 2 - 80, Y0 + side - 16, 160, 30), 5, 5, P(A(), ua))
        la = eo(pr(t, t_wh, 0.45))
        label(c, wh_lab[0], WX + side / 2, Y0 + side + 92, 60 * settle(t, t_wh + 0.4), la, CREAM, 'c', F7)
        label(c, wh_lab[1], WX + side / 2, Y0 + side + 140, 36, 0.8 * la, CREAM, 'c', F4)
        for i in range(3):
            u = eo(pr(t, t_fields + 0.3 * i, 0.5))
            if u > 0:
                field(c, FX, Y0 + i * (fh + 10) + 14 * (1 - u), fw, fh, a * u, 1.0 if i < 2 else 0.5)
        lb = eo(pr(t, t_fields + 0.7, 0.45))
        yb = Y0 + 3 * fh + 20
        label(c, f_lab[0], FX + fw / 2, yb + 82, 60 * settle(t, t_fields + 1.1), lb, AT(), 'c', F7)
        label(c, f_lab[1], FX + fw / 2, yb + 130, 36, 0.8 * lb, CREAM, 'c', F4)
        # the same floor, tied across
        ue = eo(pr(t, t_fields + 0.6, 0.5))
        if ue > 0:
            xm = (WX + side + FX) / 2
            ym = Y0 + side / 2
            label(c, 'about', xm, ym - 34, 34, 0.7 * ue, CREAM, 'c', F4)
            c.drawRoundRect(R_(xm - 40, ym - 8, 80 * ue, 6), 3, 3, P(CREAM, 0.7 * ue))
            c.drawRoundRect(R_(xm - 40, ym + 12, 80 * ue, 6), 3, 3, P(CREAM, 0.7 * ue))
        label(c, lines[0][1], WX + side / 2, Y0 + side + 230, 44, eo(pr(t, lines[0][0], 0.5)), AT(), 'c', F6) if lines else None
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
