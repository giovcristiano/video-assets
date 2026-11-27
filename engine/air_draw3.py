"""Airline film, third set of drawings, for the extension chapters l to s (27 Nov 2026): the flight strip over the
cabin (one average flight), the fare ladder printed on a ticket,
the gate counter and the denied-boarding slip, the itemised ticket receipt, the four flight coupons, the fuel truck
with its locked price tag against the oil price, the refinery, the slot board, the engine on its stand with a grounded
tag, rows of parked aircraft without engines, the pilot logbook, the pay-rate card, the pension ledger torn in two, and
small aircraft that created value. Same rules as air_draw.py: solid shapes with soft
shadows, labels in clear space, no logos, liveries or people, names in plain type only."""
import math
import random
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, swap_line, tail
from nt_kit import tnum, fig_value, cur_phase, bracket, leader
from air_draw import (INKD, PAPER_K, BODY, BODY2, SEAT, GREY, soft_shadow, glow_text, plain_text, plane_side, fuselage_plan, seat,
                      _seat_side, _perf)
from air_draw2 import top_figure, plane_glyph

STAGE_D = '#15120F'


def _val(c, t, spec, x, base, size, a, align='c', color=INK, fname=F7):
    """a value that appears at its time: spec = (t, str) | (t, [phases]) ; returns visibility"""
    if not spec:
        return 0.0
    ts, v = spec[0], spec[1]
    u = eo(pr(t, ts - 0.05, 0.3))
    if u <= 0:
        return 0.0
    if isinstance(v, str):
        s, sfull, tb = v, v, ts
    else:
        s, sfull, tb = fig_value(v, t)
    w = tnum(None, sfull, 0, 0, size, color, 1.0, fname)
    xr = x + w / 2 if align == 'c' else (x + w if align == 'l' else x)
    tnum(c, s, xr, base, size * settle(t, tb), color, a * u, fname, False)
    return u


def _paper(c, x, y, w, h, a, r=14, col_=PAPER_K):
    soft_shadow(c, x, y, w, h, r, a, 22, 14)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), r, r, P(col_, a))


# ======================================================================================================
# 1. the flight strip over the cabin: one average flight
# ======================================================================================================
SX0, SY0, SW, SH = 150, 140, 1620, 176
SBLK = 250
CAB_YC, CAB_HW = 660, 150
CAB_XS, CAB_P = 372, 50


def _cab_slots():
    out = []
    for r in range(26):
        for k in ((0, 1, 4, 5) if r == 0 else range(6)):
            out.append((r, k))
    return out


def _cab_xy(r, k):
    """k 0 at the window above the aisle .. 2 at the aisle; 3 at the aisle below .. 5 at the window"""
    x = CAB_XS + r * CAB_P
    y = (CAB_YC - 132 + 38 * k) if k < 3 else (CAB_YC + 22 + 38 * (k - 3))
    return x, y


def strip_scene(t0, cells, fill=None, empty2=None, notes=(), lines=(), caps=(), name='strip'):
    """a paper flight strip (the flight's log) across the top, the cabin from above under it. cells: 6 x (title, spec,
    style) where spec = (t, str) or (t, phases) or (t, phases, [(t, str)]) swaps; style 'acc' lights it. fill: (t_a, t_b)
    119 of 154 seats fill. empty2: (t, text) two filled seats empty again, with a label tied to them. notes: [(cell i,
    t, t_out, text)] a small line under a cell."""
    slots = _cab_slots()
    assert len(slots) == 154
    rng = random.Random(23)
    cand = list(range(4, 154))
    empty = set(rng.sample(cand, 35))
    filled = [i for i in range(154) if i not in empty]
    assert len(filled) == 119
    two = [i for i in filled if slots[i][0] == 20 and slots[i][1] >= 3][:2]
    assert len(two) == 2
    CW = (SW - SBLK) / 6

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        dy = 12 * (1 - a)
        # the strip
        _paper(c, SX0, SY0 + dy, SW, SH, a, 12)
        c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(SX0, SY0 + dy, SW, SH), 12, 12), True)
        c.drawRect(skia.Rect.MakeXYWH(SX0, SY0 + dy, SBLK, SH), P(A(), a))
        c.restore()
        text(c, 'THE AVERAGE', SX0 + 30, SY0 + 80 + dy, F7, 26, Hs.ON_ACC, 'l', a, 1)
        text(c, 'FLIGHT, 2025', SX0 + 30, SY0 + 118 + dy, F7, 26, Hs.ON_ACC, 'l', a, 1)
        for i in range(1, 6):
            x = SX0 + SBLK + i * CW
            c.drawRect(skia.Rect.MakeXYWH(x - 1.5, SY0 + 22 + dy, 3, SH - 44), P(INK, 0.18 * a))
        for i, (ttl, spec, style) in enumerate(cells):
            cx = SX0 + SBLK + (i + 0.5) * CW
            text(c, ttl, cx, SY0 + 54 + dy, F5, 21, GREY, 'c', a, 2)
            if not spec:
                continue
            cur, sy = (spec[0], spec[1]), 1.0
            for (ts, txt) in (spec[2] if len(spec) > 2 else ()):
                v = pr(t, ts - 0.16, 0.32)
                if 0 < v < 1:
                    sy = abs(1 - 2 * v)
                if t >= ts:
                    cur = (ts - 0.3, txt)
            yb = SY0 + 140 + dy
            c.save(); c.translate(0, yb - 20); c.scale(1, max(sy, 0.02)); c.translate(0, -(yb - 20))
            _cellval(c, t, cur, cx, yb, a, style)
            c.restore()
        for (ci, tn, tout, txt) in notes:
            na = eo(pr(t, tn, 0.45)) * (1 - eo(pr(t, tout, 0.4)) if tout else 1.0)
            if na > 0:
                cx = SX0 + SBLK + (ci + 0.5) * CW
                cx = min(cx, 1860 - tw(txt, F5, 32) / 2)
                label(c, txt, cx, SY0 + SH + 58 + dy, 32, 0.85 * na, AT() if cells[ci][2] == 'acc' else CREAM, 'c', F5)
        # the cabin
        fuselage_plan(c, 110, 1810, CAB_YC + dy, CAB_HW, a)
        u2 = eo(pr(t, empty2[0], 0.6)) if empty2 else 0.0
        for i, (r, k) in enumerate(slots):
            x, y = _cab_xy(r, k)
            y += dy
            if i in empty:
                seat(c, x, y, 36, 34, SEAT, 0.55 * a)
                continue
            u = eo(pr(t, fill[0] + (fill[1] - fill[0]) * (r + 0.5 * (k % 3)) / 27, 0.35)) if fill else 1.0
            col_ = mix(SEAT, CREAM, u)
            al = a * (0.55 + 0.45 * u)
            if i in two and u2 > 0:
                col_ = mix(col_, SEAT, u2)
                al = a * lerp(0.55 + 0.45 * u, 0.55, u2)
                c.drawRoundRect(skia.Rect.MakeXYWH(x - 6, y - 6, 48, 46), 9, 9, P(AT(), 0.9 * u2 * a, stroke=4))
            seat(c, x, y, 36, 34, col_, al)
        if empty2 and u2 > 0:
            xs_ = [_cab_xy(*slots[i])[0] for i in two]
            ax = sum(xs_) / 2 + 18
            leader(c, ax, CAB_YC + CAB_HW + 8 + dy, ax - 60, CAB_YC + CAB_HW + 118, empty2[1], eo(pr(t, empty2[0] + 0.3, 0.5)), 'r', 40, AT())
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = name
    return fn


def _cellval(c, t, spec, cx, base, a, style):
    if style == 'acc':
        ts, v = spec[0], spec[1]
        u = eo(pr(t, ts - 0.05, 0.3))
        if u <= 0:
            return
        if isinstance(v, str):
            s, sfull, tb = v, v, ts
        else:
            s, sfull, tb = fig_value(v, t)
        w = tnum(None, sfull, 0, 0, 46, INK)
        tnum(c, s, cx + w / 2, base, 46 * settle(t, tb), mix(A(), INK, 0.25), a * u, F7, False)
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - w / 2, base + 12, w * u, 6), 3, 3, P(A(), a * u))
    else:
        _val(c, t, spec, cx, base, 46, a)


# ======================================================================================================
# 3. the fare ladder printed on a ticket
# ======================================================================================================
RUNGS = ['N', 'T', 'L', 'K', 'Q', 'H', 'M', 'B', 'Y']      # cheapest at the bottom


def ladder_scene(t0, alpha=None, close=None, seat_t=None, moves=None, basic=None, head=None, lines=(), caps=(), n_close=5):
    """a tall paper ticket with the cabin's fare levels printed as the rungs of a ladder, cheapest at the bottom.
    alpha: t the 26 letters along the top light in turn. close: (t_a, t_b) the lowest n_close rungs close one by one.
    seat_t: t one seat appears beside the ticket ('the same seat'). moves: t the price pointer pulses.
    basic: (t, label, [(t, text)]) a new rung, lower than all the others, slides in at the bottom."""
    TX, TY, TW_, TH_ = 600, 140, 720, 800
    RX0, RX1 = TX + 150, TX + TW_ - 110
    YTOP, YBOT = TY + 236, TY + TH_ - 160
    n = len(RUNGS)
    pitch = (YBOT - YTOP) / (n - 1)
    YB = YBOT + 92

    def rung_y(i):          # i = 0 the cheapest (bottom)
        return YBOT - i * pitch

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 12 * (1 - a)
        _paper(c, TX, TY + dy, TW_, TH_, a, 24)
        c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(TX, TY + dy, TW_, TH_), 24, 24), True)
        c.drawRect(skia.Rect.MakeXYWH(TX, TY + dy, TW_, 84), P(A(), a))
        c.restore()
        text(c, 'ECONOMY', TX + 40, TY + 56 + dy, F7, 32, Hs.ON_ACC, 'l', a, 3)
        text(c, 'FARE LEVELS', TX + TW_ - 40, TY + 56 + dy, F6, 26, Hs.ON_ACC, 'r', 0.85 * a, 3)
        # the alphabet: every letter a price level
        AL_ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        for j, ch in enumerate(AL_):
            x = TX + 46 + j * (TW_ - 92) / 25
            ua = eo(pr(t, alpha + 0.05 * j, 0.3)) if alpha is not None else 0.0
            text(c, ch, x, TY + 140 + dy, F6, 24, mix(GREY, INK, ua), 'c', a)
            if ua > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(x - 9, TY + 152 + dy, 18, 4), 2, 2, P(A(), a * ua))
        c.drawRect(skia.Rect.MakeXYWH(TX + 40, TY + 176 + dy, TW_ - 80, 2), P(INK, 0.12 * a))
        # the rails
        yb_end = (YB if basic else YBOT) + 40
        for rx in (RX0, RX1):
            c.drawRoundRect(skia.Rect.MakeXYWH(rx - 9, YTOP - 46 + dy, 18, yb_end - YTOP + 46), 9, 9, P(mix(PAPER_K, INK, 0.55), a))
        # which rung is the cheapest still on sale
        nclosed = 0
        cl_u = []
        for i in range(n):
            if close and i < n_close:
                tc = close[0] + (close[1] - close[0]) * i / max(n_close - 1, 1)
                u = eo(pr(t, tc, 0.35))
            else:
                u = 0.0
            cl_u.append(u)
            if u >= 0.5:
                nclosed = i + 1
        for i, ch in enumerate(RUNGS):
            y = rung_y(i) + dy
            u = cl_u[i]
            col_ = mix('#FBF7EF', '#B9B1A3', u)
            c.drawRoundRect(skia.Rect.MakeXYWH(RX0 - 4, y - 18, RX1 - RX0 + 8, 36), 10, 10, P(mix(PAPER_K, INK, 0.25), a))
            c.drawRoundRect(skia.Rect.MakeXYWH(RX0 + 2, y - 15, RX1 - RX0 - 4, 30), 9, 9, P(col_, a))
            # the letter in its own box left of the ladder
            bx = TX + 52
            c.drawRoundRect(skia.Rect.MakeXYWH(bx, y - 24, 52, 48), 9, 9, P(mix(INK, '#8A8174', u), a))
            text(c, ch, bx + 26, y + 12, F7, 32, mix(PAPER_K, '#CFC7B8', u), 'c', a)
        # the price pointer, on the right of the ticket
        if basic:
            pi_, pu = -1, eo(pr(t, basic[0] + 0.5, 0.5))
            py_ = YB
        else:
            pi_ = min(nclosed, n - 1)
            py_ = rung_y(0)
            for i in range(n):
                if cl_u[i] > 0:
                    py_ = lerp(rung_y(i), rung_y(i + 1), cl_u[i]) if i + 1 < n else rung_y(i)
            pu = 1.0
        if basic:
            ub = eo(pr(t, basic[0], 0.7))
            if ub > 0:
                y = YB + dy + 40 * (1 - ub)
                c.drawRoundRect(skia.Rect.MakeXYWH(RX0 - 4, y - 18, RX1 - RX0 + 8, 36), 10, 10, P(mix(A(), INK, 0.3), a * ub))
                c.drawRoundRect(skia.Rect.MakeXYWH(RX0 + 2, y - 15, RX1 - RX0 - 4, 30), 9, 9, P(A(), a * ub))
                bx = TX + 52
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, y - 24, 52, 48), 9, 9, P(A(), a * ub))
                text(c, 'BASIC', (RX0 + RX1) / 2, y + 9, F7, 24, Hs.ON_ACC, 'c', a * ub, 4)
                leader(c, TX + TW_ + 14, y, TX + TW_ + 70, y - 64, basic[1], eo(pr(t, basic[0] + 0.4, 0.5)), 'l', 40, AT())
                for i, (tl, txt) in enumerate(basic[2]):
                    la = eo(pr(t, tl, 0.45))
                    if i + 1 < len(basic[2]):
                        la *= 1 - eo(pr(t, basic[2][i + 1][0] - 0.1, 0.3))
                    if la > 0:
                        text(c, txt, TX + TW_ + 70, y + 24, F5, 30, CREAM, 'l', 0.8 * la * ub)
        elif close is not None:
            pa = a * eo(pr(t, close[0] - 1.2, 0.5))
            if pa > 0:
                y = py_ + dy
                pul = 0.0
                if moves is not None:
                    v = pr(t, moves, 1.2)
                    pul = math.sin(math.pi * v) if 0 < v < 1 else 0.0
                x0 = TX + TW_ + 20 + 12 * pul
                c.drawPath(mkpath([(x0, y), (x0 + 34, y - 22), (x0 + 34, y + 22)], True), P(A(), pa))
                c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 30, y - 4, 50, 8), 4, 4, P(A(), pa))
                label(c, 'the cheapest seat', x0 + 96, y - 8, 36, pa, CREAM, 'l', F6)
                label(c, 'still on sale', x0 + 96, y + 34, 32, 0.75 * pa, CREAM, 'l', F5)
        if seat_t is not None:
            us = eo(pr(t, seat_t, 0.6))
            if us > 0:
                _seat_side(c, 300, YBOT + 60 + dy, 0.62, a * us, mix(SEAT, CREAM, 0.25))
                label(c, 'the same seat', 340, YBOT + 126 + dy, 34, 0.85 * us, CREAM, 'c', F6)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'ladder'
    return fn


# ======================================================================================================
# 4. the gate counter and the denied-boarding slip
# ======================================================================================================
def slip_scene(t0, rows, screen=('FLIGHT FULL', 'VOLUNTEERS NEEDED'), head=None, lines=(), caps=()):
    """left: the gate counter with its lit screen. right: the paper slip of what the airline owes a passenger bumped
    against their will. rows: [(t, when, (t_x, 'at least 4×', 'your fare'), (t_cap, '$2,150'))]"""
    GY = 900
    SXp, SYp, SWp, SHp = 800, 210, 960, 660

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        c.drawRoundRect(skia.Rect.MakeXYWH(90, GY, 1740, 6), 3, 3, P(EDGE, 0.25 * a))
        # the counter: a podium with a desk slab, and a screen on a post
        dx = -30 * (1 - a)
        c.drawRect(skia.Rect.MakeXYWH(390 + dx, 300, 26, 260), P(PAN2, a))
        panel(c, 220 + dx, 210, 370, 170, 18, a, fill=PAN2)
        glass(c, 240 + dx, 228, 330, 134, 10, a)
        for j, s in enumerate(screen):
            glow_text(c, s, 405 + dx, 284 + j * 52, 34 if j == 0 else 26, a * eo(pr(t, t0 + 0.4 + 0.3 * j, 0.4)), 'c', F7 if j == 0 else F6, glow=0.3)
        panel(c, 180 + dx, 560, 450, 44, 14, a, fill=PAN2)
        panel(c, 210 + dx, 600, 390, GY - 600, 18, a)
        c.drawRect(skia.Rect.MakeXYWH(230 + dx, 640, 350, 6), P(EDGE, 0.08 * a))
        for k in range(3):
            c.drawRoundRect(skia.Rect.MakeXYWH(250 + dx + k * 112, 690, 86, 150), 10, 10, P(PAN2, a))
        # the slip
        ua = eo(pr(t, t0 + 0.2, 0.6))
        y0 = SYp + 16 * (1 - ua)
        _paper(c, SXp, y0, SWp, SHp, a * ua, 18)
        c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(SXp, y0, SWp, SHp), 18, 18), True)
        c.drawRect(skia.Rect.MakeXYWH(SXp, y0, SWp, 86), P(A(), a * ua))
        c.restore()
        text(c, 'DENIED BOARDING', SXp + 44, y0 + 56, F7, 32, Hs.ON_ACC, 'l', a * ua, 3)
        text(c, 'WHAT THE AIRLINE OWES', SXp + SWp - 44, y0 + 55, F6, 24, Hs.ON_ACC, 'r', 0.85 * a * ua, 2)
        d = P(INK, 0.25 * a * ua, stroke=3)
        d.setPathEffect(skia.DashPathEffect.Make([10, 10], 0))
        c.drawLine(SXp + 30, y0 + SHp - 70, SXp + SWp - 30, y0 + SHp - 70, d)
        text(c, 'KEEP THIS SLIP', SXp + 44, y0 + SHp - 26, F5, 20, GREY, 'l', a * ua, 2)
        for j, (tr, when, (tx, big, small), (tc, capv)) in enumerate(rows):
            ry = y0 + 130 + j * 240
            ra = eo(pr(t, tr, 0.4))
            if ra <= 0:
                continue
            if j > 0:
                c.drawRect(skia.Rect.MakeXYWH(SXp + 40, ry - 24, SWp - 80, 2), P(INK, 0.12 * a * ra))
            text(c, when, SXp + 44, ry + 26, F6, 26, GREY, 'l', a * ra, 2)
            ux = eo(pr(t, tx, 0.35))
            if ux > 0:
                w = text(c, big, SXp + 44, ry + 126, F7, 84, INK, 'l', a * ux)
                text(c, small, SXp + 64 + w, ry + 124, F5, 40, INK, 'l', 0.8 * a * ux)
            uc = eo(pr(t, tc, 0.35))
            if uc > 0:
                w = text(c, 'up to ', SXp + 46, ry + 192, F5, 44, INK, 'l', 0.8 * a * uc)
                w2 = tnum(None, capv, 0, 0, 56, INK)
                tnum(c, capv, SXp + 46 + w + w2, ry + 192, 56 * settle(t, tc), mix(A(), INK, 0.25), a * uc, F7, False)
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'slip'
    return fn


# ======================================================================================================
# 5. the itemised ticket receipt
# ======================================================================================================
def _zig(c, x, y, w, a, col_):
    p = skia.Path(); p.moveTo(x, y)
    n = int(w // 24)
    for i in range(n):
        p.lineTo(x + (i + 0.5) * w / n, y + 14); p.lineTo(x + (i + 1) * w / n, y)
    p.lineTo(x + w, y - 2); p.lineTo(x, y - 2); p.close()
    c.drawPath(p, P(col_, a))


def receipt_scene(t0, rows, totals, tax_mark=None, pct=None, head=None, lines=(), caps=()):
    """a paper ticket receipt. rows: [(t, label, sub, value, is_tax)] the lines print as they are said; the tax amounts
    get the marker. totals: [(t, label, value, accent?)] under a dashed rule. tax_mark: (t, '$74.79', 'in tax') a bracket
    beside the tax lines with the sum in clear space. pct: (t, '18.7%', 'of the ticket is tax')."""
    RX, RY, RW = 520, 120, 760
    RH0 = 64
    HDR = 176
    n = len(rows)
    RH_ = HDR + n * RH0 + 40 + len(totals) * 74 + 30

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 80)
        dy = 12 * (1 - a)
        y0 = RY + dy
        soft_shadow(c, RX, y0, RW, RH_, 6, a, 22, 14)
        c.drawRect(skia.Rect.MakeXYWH(RX, y0, RW, RH_), P(PAPER_K, a))
        _zig(c, RX, y0 + RH_, RW, a, PAPER_K)
        text(c, 'TICKET RECEIPT', RX + RW / 2, y0 + 62, F7, 32, INK, 'c', a, 3)
        text(c, 'PEORIA – CHICAGO – RALEIGH-DURHAM, AND BACK', RX + RW / 2, y0 + 108, F5, 23, INK, 'c', 0.75 * a, 1)
        text(c, 'SOLD 1 JANUARY 2026', RX + RW / 2, y0 + 144, F5, 21, GREY, 'c', a, 2)
        c.drawRect(skia.Rect.MakeXYWH(RX + 36, y0 + HDR - 8, RW - 72, 2), P(INK, 0.15 * a))
        ytax = []
        for j, (tr, lab, sub, val, is_tax) in enumerate(rows):
            ry = y0 + HDR + j * RH0 + 44
            ra = eo(pr(t, tr, 0.35))
            if ra <= 0:
                continue
            w = text(c, lab, RX + 40, ry, F6, 25, INK, 'l', a * ra, 1)
            if sub:
                text(c, sub, RX + 54 + w, ry, F5, 23, GREY, 'l', a * ra)
            wv = tnum(None, val, 0, 0, 34, INK, 1.0, F7)
            if is_tax:
                ytax.append(ry)
                um = eio(pr(t, tr + 0.25, 0.5))
                if um > 0:
                    c.drawRoundRect(skia.Rect.MakeXYWH(RX + RW - 40 - wv - 12, ry - 30, (wv + 24) * um, 42), 7, 7, P(A(), 0.9 * a))
            tnum(c, val, RX + RW - 40, ry, 34, INK, a * ra, F7, False)
        yr = y0 + HDR + n * RH0 + 16
        d = P(INK, 0.3 * a, stroke=3)
        d.setPathEffect(skia.DashPathEffect.Make([9, 9], 0))
        c.drawLine(RX + 36, yr, RX + RW - 36, yr, d)
        for j, (tt, lab, val, acc) in enumerate(totals):
            ry = yr + 58 + j * 74
            ra = eo(pr(t, tt, 0.35))
            if ra <= 0:
                continue
            text(c, lab, RX + 40, ry, F7, 28, INK, 'l', a * ra, 2)
            tnum(c, val, RX + RW - 40, ry, 46 * settle(t, tt), mix(A(), INK, 0.3) if acc else INK, a * ra, F7, False)
        # the bracket beside the tax lines and the sum in clear space
        if tax_mark and ytax:
            ub = eo(pr(t, tax_mark[0], 0.5))
            if ub > 0:
                bx = RX + RW + 30
                ya, yb = ytax[0] - 34, ytax[-1] + 12
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, ya, 5, (yb - ya) * ub), 2, 2, P(AT(), 0.9 * a))
                for yy in (ya, ya + (yb - ya) * ub):
                    c.drawRoundRect(skia.Rect.MakeXYWH(bx - 16, yy - 2.5, 21, 5), 2, 2, P(AT(), 0.9 * a * ub))
                ym = (ya + yb) / 2
                c.drawRoundRect(skia.Rect.MakeXYWH(bx + 5, ym - 2.5, 30, 5), 2, 2, P(AT(), 0.9 * a * ub))
                glow_text(c, tax_mark[1], bx + 56, ym + 30, 84 * settle(t, tax_mark[0] + 0.3), a * ub, 'l')
                label(c, tax_mark[2], bx + 60, ym + 84, 36, 0.85 * a * ub, CREAM, 'l', F5)
                if pct:
                    up = eo(pr(t, pct[0], 0.45))
                    if up > 0:
                        w = tnum(None, pct[1], 0, 0, 64, CREAM)
                        tnum(c, pct[1], bx + 60 + w, ym + 190, 64 * settle(t, pct[0]), CREAM, a * up)
                        label(c, pct[2], bx + 60, ym + 240, 34, 0.8 * a * up, CREAM, 'l', F5)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'receipt'
    return fn


# ======================================================================================================
# 6. four flight coupons, and what the airline keeps beside them
# ======================================================================================================
def coupons_scene(t0, legs, t_tax, tax, keep=None, times=None, head=None, lines=(), caps=()):
    """four flight coupons torn from one ticket, one per flight, each carrying its share of the tax. keep: (t, share,
    big, small) a sliver coupon in the accent, as wide as the airline's profit a passenger is to the tax. times: (t,
    big, small) in clear space."""
    CW_, CH_, GAP = 382, 210, 24
    X0 = W / 2 - (4 * CW_ + 3 * GAP) / 2
    Y0 = 230

    def coupon(c, x, y, w, h, a, route, col_=PAPER_K, band=INK):
        _paper(c, x, y, w, h, a, 16, col_)
        c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 16, 16), True)
        c.drawRect(skia.Rect.MakeXYWH(x, y, w, 56), P(band, a))
        c.restore()
        if route:
            text(c, route, x + 24, y + 37, F6, 22, PAPER_K, 'l', 0.92 * a, 2)
        for yy in (y, y + h):
            c.drawCircle(x + w - 46, yy, 12, P(STAGE_D, a))
        d = P(INK, 0.25 * a, stroke=2)
        d.setPathEffect(skia.DashPathEffect.Make([7, 7], 0))
        c.drawLine(x + w - 46, y + 64, x + w - 46, y + h - 14, d)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.4))
        if a <= 0:
            return
        head_(c, t, head, 120)
        for i, (tl, route) in enumerate(legs):
            u = eo(pr(t, tl, 0.45))
            if u <= 0:
                continue
            x = X0 + i * (CW_ + GAP)
            y = Y0 + 20 * (1 - u)
            coupon(c, x, y, CW_, CH_, a * u, route)
            text(c, 'TAX, A PASSENGER', x + 24, y + 104, F5, 20, GREY, 'l', a * u, 2)
            ut = eo(pr(t, t_tax + 0.12 * i, 0.35))
            if ut > 0:
                tnum(c, tax, x + 26 + tnum(None, tax, 0, 0, 72, INK), y + 182, 72 * settle(t, t_tax + 0.12 * i), INK, a * u * ut, F7, False)
        if keep:
            uk = eo(pr(t, keep[0], 0.6))
            if uk > 0:
                x, y = X0, Y0 + CH_ + 110
                wk = max(CW_ * keep[1], 30)
                _paper(c, x, y, wk, CH_, a * uk, 10, A())
                xl = x + wk + 34
                c.drawRoundRect(skia.Rect.MakeXYWH(x + wk + 10, y + CH_ / 2 - 2.5, 18, 5), 2, 2, P(AT(), 0.9 * uk * a))
                glow_text(c, keep[2], xl, y + CH_ / 2 + 22, 76, a * uk, 'l')
                label(c, keep[3], xl, y + CH_ / 2 + 74, 34, 0.85 * a * uk, CREAM, 'l', F5)
        if times:
            ux = eo(pr(t, times[0], 0.5))
            if ux > 0:
                xr = X0 + 4 * CW_ + 3 * GAP
                w = text(c, times[1], xr, Y0 + CH_ + 270, F7, 120, AT(), 'r', a * ux)
                label(c, times[2], xr, Y0 + CH_ + 330, 34, 0.85 * a * ux, CREAM, 'r', F5)
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'coupons'
    return fn


# ======================================================================================================
# 7. the fuel truck with a locked price tag, against the oil price
# ======================================================================================================
def _fuel_truck(c, x, gy, a):
    """an airport fuel truck from the side, cab to the right: tank, cab, chassis and wheels, a hose reel at the back"""
    c.drawRect(skia.Rect.MakeXYWH(x + 10, gy - 92, 960, 28), P(PAN2, a))
    soft_shadow(c, x, gy - 300, 760, 200, 70, a, 22, 14)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, gy - 300, 760, 210), 80, 80, P('#9C968B', a))
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, gy - 300, 760, 210), 80, 80), True)
    c.drawRect(skia.Rect.MakeXYWH(x, gy - 160, 760, 80), P('#857F74', a))
    c.restore()
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 300, gy - 318, 160, 22), 6, 6, P(PAN2, a))        # the hatch walkway
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 36, gy - 210, 60, 110), 12, 12, P(PAN2, a))        # the hose reel
    c.drawCircle(x - 6, gy - 155, 34, P(INKD, a)); c.drawCircle(x - 6, gy - 155, 34, P(SEAT, a, stroke=10))
    cab = skia.Path()
    cab.moveTo(x + 790, gy - 92); cab.lineTo(x + 790, gy - 250); cab.lineTo(x + 900, gy - 250)
    cab.cubicTo(x + 940, gy - 250, x + 980, gy - 200, x + 984, gy - 160); cab.lineTo(x + 990, gy - 92); cab.close()
    c.drawPath(cab, P('#B7B1A5', a))
    c.drawPath(mkpath([(x + 820, gy - 230), (x + 900, gy - 230), (x + 948, gy - 170), (x + 820, gy - 170)], True), P(LCD, 0.9 * a))
    for wx in (x + 130, x + 280, x + 880):
        c.drawCircle(wx, gy - 40, 44, P(INKD, a)); c.drawCircle(wx, gy - 40, 44, P(EDGE, 0.2 * a, stroke=3)); c.drawCircle(wx, gy - 40, 15, P(PAN2, a))


def _padlock(c, cx, cy, a, open_=0.0, col_=None):
    col_ = col_ or A()
    lift_ = 20 * open_
    sh = skia.Path()
    sh.moveTo(cx - 17, cy - 6 - lift_); sh.lineTo(cx - 17, cy - 26 - lift_)
    sh.arcTo(skia.Rect.MakeXYWH(cx - 17, cy - 44 - lift_, 34, 36), 180, 180, False)
    sh.lineTo(cx + 17, cy - 6 - (0 if open_ < 0.5 else lift_))
    c.drawPath(sh, P(BODY2, a, stroke=8))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 28, cy - 12, 56, 46), 8, 8, P(col_, a))
    c.drawCircle(cx, cy + 8, 6, P(INKD, 0.7 * a))


def hedge_scene(t0, T, head=None):
    """the fuel truck with a paper price tag padlocked to it ($51 a barrel, 70% of that year's fuel), and a lit column of
    the oil price beside it. T: dict of times: tag, mkt (rises past $140), gain, profit, fall (the price drops; the bet
    turns), turn, loss, unlock (the lock opens and the tag falls), lines [(t, text)]."""
    GY = 900
    TX = 150
    CX0, CY0, CY1 = 1560, 220, 820
    VMAX = 160

    def vy(v):
        return CY1 - v / VMAX * (CY1 - CY0)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        c.drawRoundRect(skia.Rect.MakeXYWH(90, GY, 1740, 6), 3, 3, P(EDGE, 0.25 * a))
        _fuel_truck(c, TX, GY, a)
        # the oil price column
        mu = eio(pr(t, T['mkt'], 1.2))
        fu = eio(pr(t, T['fall'], 1.6)) if T.get('fall') else 0.0
        v = lerp(lerp(30, 145, mu), 72, fu)
        text(c, 'OIL, A BARREL', CX0 + 40, CY0 - 50, F5, 24, CREAM, 'c', 0.7 * a, 2)
        panel(c, CX0 - 20, CY0 - 20, 120, CY1 - CY0 + 40, 20, a, fill=PAN2)
        glass(c, CX0, CY0, 80, CY1 - CY0, 12, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(CX0 + 12, vy(v), 56, CY1 - vy(v) - 10), 8, 8, P(A(), 0.85 * a))
        for k in range(0, VMAX + 1, 20):
            yk = vy(k)
            c.drawRect(skia.Rect.MakeXYWH(CX0 + 104, yk - 1.5, 18 if k % 40 == 0 else 10, 3), P(CREAM, 0.5 * a))
            if k % 40 == 0:
                text(c, f'${k}', CX0 + 132, yk + 10, F6, 28, CREAM, 'l', 0.7 * a)
        c.drawPath(mkpath([(CX0 - 26, vy(v)), (CX0 - 60, vy(v) - 20), (CX0 - 60, vy(v) + 20)], True), P(AT(), a))
        ml = eo(pr(t, T['mkt'] + 0.8, 0.5)) * (1 - eo(pr(t, T['fall'], 0.4))) if T.get('fall') else eo(pr(t, T['mkt'] + 0.8, 0.5))
        if ml > 0:
            label(c, 'well above $140', CX0 - 76, vy(v) + 14, 38, ml, AT(), 'r', F6)
        # the price tag, padlocked to the tank
        ut = eo(pr(t, T['tag'], 0.6))
        uu = eio(pr(t, T['unlock'], 0.6)) if T.get('unlock') else 0.0
        drop = eio(pr(t, T['unlock'] + 0.5, 0.9)) if T.get('unlock') else 0.0
        turn = eo(pr(t, T['turn'], 0.8)) if T.get('turn') else 0.0
        if ut > 0 and drop < 1:
            al = a * ut * (1 - drop)
            hx, hy = TX + 560, GY - 300
            gx, gy_ = TX + 420, 330 + 220 * drop
            c.drawLine(hx, hy, gx + 180, gy_ + 40, P(CREAM, 0.55 * al * (1 - uu), stroke=4))
            _paper(c, gx, gy_, 360, 210, al, 18, mix(PAPER_K, '#A39C90', 0.6 * turn))
            c.drawCircle(gx + 180, gy_ + 40, 12, P(STAGE_D, al))
            text(c, 'LOCKED IN', gx + 180, gy_ + 90, F6, 22, GREY, 'c', al, 3)
            text(c, '$51', gx + 180, gy_ + 160, F7, 74, INK, 'c', al)
            text(c, 'A BARREL · 70% OF 2008’S FUEL', gx + 180, gy_ + 194, F5, 19, INK, 'c', 0.8 * al, 0)
            _padlock(c, gx + 180, gy_ + 26, al, uu, mix(A(), '#8A8174', turn))
            # where $51 sits on the oil price
            la = al * eo(pr(t, T['tag'] + 0.8, 0.6))
            if la > 0:
                d = P(mix(AT(), CREAM, turn), 0.7 * la, stroke=3)
                d.setPathEffect(skia.DashPathEffect.Make([12, 10], 0))
                c.drawLine(gx + 360, gy_ + 120, CX0 - 70, vy(51), d)
                c.drawCircle(CX0 - 70, vy(51), 6, P(mix(AT(), CREAM, turn), la))
        # readouts, top left
        def readout(x, ttl, s, ta, tb, acc=True, w=470):
            ua = eo(pr(t, ta, 0.4)) * (1 - eo(pr(t, tb, 0.4))) if tb else eo(pr(t, ta, 0.4))
            if ua <= 0:
                return
            glass(c, x, 120, w, 150, 14, a * ua)
            text(c, ttl, x + 26, 162, F5, 22, CREAM, 'l', 0.65 * a * ua, 2)
            if acc:
                glow_text(c, s, x + w - 26, 248, 76 * settle(t, ta), a * ua, 'r')
            else:
                tnum(c, s, x + w - 26, 248, 76 * settle(t, ta), CREAM, a * ua, F7, False)
        if T.get('gain'):
            readout(150, 'HEDGING GAINS, JAN–MAR 2008', '$291M', T['gain'], T.get('fall'))
            readout(650, 'PROFIT, JAN–MAR 2008', '$34M', T['profit'], T.get('fall'), False, 380)
        if T.get('loss'):
            readout(150, 'RESULT, JUL–SEP 2008', '−$120M', T['loss'], T.get('loss_out'), True, 520)
        swap_line(c, t, T.get('lines', ()), 1000)
    fn.__name__ = 'hedge'
    return fn


# ======================================================================================================
# 8. the refinery, with its price, and a pipe to an aircraft
# ======================================================================================================
def refinery_scene(t0, fig, t_bpd, t_flow=None, head=None, lines=(), caps=()):
    """the refinery as solid shapes: tanks, two columns, a flare stack, a pipe rack, a pipe out to an aircraft.
    fig: (phases, flines) at the top right; t_bpd: the capacity label tied to the tall column; t_flow: fuel runs to the
    aircraft."""
    GY = 830
    MT = '#6F675B'
    MT2 = '#857C6F'

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(90, GY, 1740, 6), 3, 3, P(EDGE, 0.25 * a))
        # pipe rack and pipes
        for yy in (GY - 150, GY - 118):
            c.drawRoundRect(skia.Rect.MakeXYWH(560, yy, 760, 14), 7, 7, P(PAN2, a))
        for xx in range(600, 1320, 120):
            c.drawRect(skia.Rect.MakeXYWH(xx, GY - 150, 10, 150), P(PAN2, a))
        # tanks
        for i, cx in enumerate((210, 380, 550)):
            h_ = 190 - 20 * (i % 2)
            soft_shadow(c, cx - 76, GY - h_, 152, h_, 10, a, 16, 10)
            c.drawRoundRect(skia.Rect.MakeXYWH(cx - 76, GY - h_, 152, h_), 10, 10, P(MT2, a))
            c.drawOval(skia.Rect.MakeXYWH(cx - 76, GY - h_ - 16, 152, 32), P(mix(MT2, CREAM, 0.15), a))
            for k in range(1, 4):
                c.drawRect(skia.Rect.MakeXYWH(cx - 76, GY - h_ + k * h_ / 4, 152, 3), P(MT, a))
        # the columns, with platforms and ladders
        for (x, w, top) in ((720, 70, 360), (830, 56, 440)):
            soft_shadow(c, x, top, w, GY - top, 20, a, 16, 10)
            c.drawRoundRect(skia.Rect.MakeXYWH(x, top, w, GY - top), w / 2, w / 2, P(mix(MT2, CREAM, 0.08), a))
            for k in range(1, 5):
                py_ = top + k * (GY - top) / 5.4
                c.drawRoundRect(skia.Rect.MakeXYWH(x - 16, py_, w + 32, 9), 4, 4, P(PAN2, a))
            c.drawRect(skia.Rect.MakeXYWH(x + w + 6, top + 40, 6, GY - top - 40), P(PAN2, a))
        # the process unit and the flare stack
        panel(c, 930, GY - 190, 220, 190, 10, a, fill='#5E574D')
        for k in range(3):
            c.drawRect(skia.Rect.MakeXYWH(954 + k * 66, GY - 160, 44, 26), P(LCD, 0.7 * a))
        c.drawRect(skia.Rect.MakeXYWH(1210, 430, 18, GY - 430), P(MT2, a))
        fl = 0.85 + 0.15 * math.sin(t * 9.0)
        fp = skia.Path(); fp.moveTo(1219, 360 - 18 * fl); fp.cubicTo(1250, 395, 1246, 432, 1219, 434); fp.cubicTo(1192, 432, 1188, 395, 1219, 360 - 18 * fl)
        gp = P(A(), 0.5 * a); gp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
        c.drawPath(fp, gp); c.drawPath(fp, P(A(), 0.95 * a))
        # the pipe out to the aircraft
        pp = skia.Path(); pp.moveTo(1150, GY - 60); pp.lineTo(1420, GY - 60); pp.lineTo(1420, GY - 100)
        c.drawPath(pp, P(INKD, a, stroke=24)); c.drawPath(pp, P(PAN2, a, stroke=16))
        if t_flow is not None and t >= t_flow:
            fa = eo(pr(t, t_flow, 0.4))
            d = P(A(), 0.95 * fa * a, stroke=7)
            d.setPathEffect(skia.DashPathEffect.Make([24, 28], -(t * 160) % 52))
            c.drawPath(pp, d)
        plane_side(c, 1330, GY - 67, 480, a)
        # capacity, tied to the tall column
        leader(c, 755, 350, 470, 300, '185,000 barrels a day', eo(pr(t, t_bpd, 0.5)), 'c', 42)
        if fig:
            top_figure(c, t, fig[0], fig[1], 1440, 250, 140)
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'refinery'
    return fn


# ======================================================================================================
# 9. the slot board: take-off and landing times as numbered strips
# ======================================================================================================
SL_COLS, SL_ROWS = 18, 4


def _slot_times():
    out = []
    rng = random.Random(5)
    for i in range(SL_COLS * SL_ROWS):
        hh = 6 + (i % SL_COLS)
        mm = (i // SL_COLS) * 15 + rng.choice((0, 0, 5))
        out.append(f'{hh:02d}{mm:02d}')
    return out


def slots_scene(t0, one=None, jet=None, sold=None, counts=(), fig=None, fig_gap=None, head=None, lines=(), caps=()):
    """an airport schedule board, one section per airport (Reagan National, LaGuardia), each a grid of paper strips, one
    per daily round trip, printed with its time. one: (t, text) one strip lifts and glows, with a label tied to it.
    jet: (t, t_out) eight strips in each section turn to the accent. sold: (t, n_dca, n_lga) strips go bright with an
    accent edge. counts: [(section, t, text)] beside the section's name. fig: (phases, flines) over the board."""
    PX, PY, PW, PH_ = 140, 330, 1640, 600
    SW_, SH_, GX, GY_ = 80, 40, 6, 10
    TM = _slot_times()
    rng = random.Random(9)
    jet_ix = [sorted(rng.sample(range(72), 8)) for _ in range(2)]
    sold_ix = [sorted(rng.sample([i for i in range(72) if i not in jet_ix[0]], 52)),
               sorted(rng.sample([i for i in range(72) if i not in jet_ix[1]], 17))]
    NAMES = ('REAGAN NATIONAL', 'LAGUARDIA')
    gw = SL_COLS * (SW_ + GX) - GX
    XS = W / 2 - gw / 2

    def strip_xy(sec, i):
        r, k = divmod(i, SL_COLS)
        return XS + k * (SW_ + GX), PY + 104 + sec * 250 + 44 + r * (SH_ + GY_)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        panel(c, PX, PY, PW, PH_, 26, a)
        from air_draw import _takeoff
        _takeoff(c, PX + 70, PY + 52, 0.9, a)
        text(c, 'Slots: take-off and landing times', PX + 128, PY + 64, F6, 36, CREAM, 'l', 0.9 * a)
        c.drawRect(skia.Rect.MakeXYWH(PX + 36, PY + 92, PW - 72, 3), P(EDGE, 0.14 * a))
        uj = eo(pr(t, jet[0], 0.5)) * (1 - eo(pr(t, jet[1], 0.5))) if jet else 0.0
        us = sold[0] if sold else None
        lift_i = (1, 3)
        uo = eo(pr(t, one[0], 0.5)) * (1 - eo(pr(t, one[2], 0.4))) if one else 0.0
        for sec in range(2):
            ys = PY + 104 + sec * 250
            text(c, NAMES[sec], XS, ys + 28, F6, 26, CREAM, 'l', 0.7 * a, 2)
            for i in range(72):
                x, y = strip_xy(sec, i)
                col_, tcol, edge = mix(PAPER_K, PAN, 0.35), INK, 0.0
                if i in jet_ix[sec] and uj > 0:
                    col_, tcol = mix(col_, A(), uj), mix(INK, Hs.ON_ACC, uj)
                if sold and i in sold_ix[sec][:(sold[1] if sec == 0 else sold[2])]:
                    k_ = sold_ix[sec].index(i)
                    u = eo(pr(t, us + 0.9 * k_ / max(len(sold_ix[sec]), 1), 0.3))
                    col_ = mix(col_, '#FBF7EF', u); edge = u
                yy = y
                if (sec, i) == lift_i and uo > 0:
                    col_ = mix(col_, LCD, uo)
                c.drawRoundRect(skia.Rect.MakeXYWH(x, yy, SW_, SH_), 6, 6, P(col_, a))
                c.drawRect(skia.Rect.MakeXYWH(x, yy + 4, 5, SH_ - 8), P(INK, 0.35 * a))
                text(c, TM[i], x + SW_ / 2 + 3, yy + 28, F6, 20, tcol, 'c', 0.85 * a, 1)
                if edge > 0:
                    c.drawRoundRect(skia.Rect.MakeXYWH(x - 2, yy - 2, SW_ + 4, SH_ + 4), 7, 7, P(A(), a * edge, stroke=3))
        for (sec, tc, txt) in counts:
            ua = eo(pr(t, tc, 0.4))
            if ua > 0:
                ys = PY + 104 + sec * 250
                glow_text(c, txt, XS + gw, ys + 30, 32, a * ua, 'r', F7, glow=0.25)
        label(c, 'each strip: one daily round trip', W / 2, PY + PH_ + 46, 28, 0.55 * a, CREAM, 'c', F5)
        if one and uo > 0:
            x, y = strip_xy(*lift_i)
            sc = lerp(1.0, 2.4, uo)
            bx, by = lerp(x, 520, uo), lerp(y, 150, uo)
            c.save(); c.translate(bx, by); c.scale(sc, sc)
            sp = P(A(), 0.45 * uo * a); sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 8))
            c.drawRoundRect(skia.Rect.MakeXYWH(-3, -3, SW_ + 6, SH_ + 6), 8, 8, sp)
            c.drawRoundRect(skia.Rect.MakeXYWH(0, 0, SW_, SH_), 6, 6, P(A(), a * uo))
            c.drawRect(skia.Rect.MakeXYWH(0, 4, 5, SH_ - 8), P(INK, 0.35 * a * uo))
            text(c, TM[lift_i[1]], SW_ / 2 + 3, 28, F6, 20, Hs.ON_ACC, 'c', a * uo, 1)
            c.restore()
            label(c, one[1], 520 + SW_ * 2.4 + 40, 230, 40, a * eo(pr(t, one[0] + 0.4, 0.4)) * (1 - eo(pr(t, one[2], 0.4))), CREAM, 'l', F6)
        if fig and not (fig_gap and fig_gap[0] < t < fig_gap[1]):
            top_figure(c, t, fig[0], fig[1], None, 210, 130)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'slots'
    return fn


# ======================================================================================================
# 10. the engine on its stand, with a grounded tag
# ======================================================================================================
def _engine(c, x, cy, a):
    """a turbofan off the wing, seen from the side, intake to the left: fan case, core, exhaust; on a transport stand"""
    MT, MT2 = '#7D766B', '#9A9387'
    # stand
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 30, cy + 230, 820, 34), 10, 10, P(PAN2, a))
    for sx in (x + 120, x + 640):
        c.drawPath(mkpath([(sx, cy + 230), (sx + 40, cy + 120), (sx + 90, cy + 120), (sx + 130, cy + 230)], True), P(PAN2, a))
    for wx in (x + 90, x + 330, x + 570, x + 790):
        c.drawCircle(wx, cy + 300, 34, P(INKD, a)); c.drawCircle(wx, cy + 300, 34, P(EDGE, 0.2 * a, stroke=3)); c.drawCircle(wx, cy + 300, 11, P(PAN2, a))
        c.drawRect(skia.Rect.MakeXYWH(wx - 6, cy + 262, 12, 30), P(PAN2, a))
    # body
    soft_shadow(c, x, cy - 230, 880, 460, 60, a, 24, 16)
    fan = skia.Path(); fan.addRoundRect(skia.Rect.MakeXYWH(x, cy - 230, 230, 460), 90, 90)
    c.drawPath(fan, P(MT2, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 18, cy - 206, 46, 412), 23, 23, P(INKD, 0.75 * a))
    core = skia.Path()
    core.moveTo(x + 220, cy - 170); core.cubicTo(x + 420, cy - 168, x + 620, cy - 120, x + 760, cy - 96)
    core.lineTo(x + 760, cy + 96); core.cubicTo(x + 620, cy + 120, x + 420, cy + 168, x + 220, cy + 170); core.close()
    c.drawPath(core, P(MT, a))
    for k, xx in enumerate((300, 400, 520, 640)):
        hh = 166 - k * 18
        c.drawRect(skia.Rect.MakeXYWH(x + xx, cy - hh, 10, 2 * hh), P(mix(MT, INKD, 0.35), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 740, cy - 96, 70, 192), 18, 18, P(mix(MT, INKD, 0.25), a))
    c.drawPath(mkpath([(x + 810, cy - 60), (x + 880, cy), (x + 810, cy + 60)], True), P(SEAT, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 300, cy - 210, 260, 34), 12, 12, P(mix(MT2, CREAM, 0.1), a))    # the mount


def engine_scene(t0, t_tag, fig=None, readout=None, head=None, lines=(), caps=()):
    """an engine on its transport stand, a paper tag hanging from it (GROUNDED). fig: (phases, flines) right of it.
    readout: (t, title, text) a lit window under the figure."""
    EX, ECY = 170, 520

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(90, ECY + 334, 1740, 6), 3, 3, P(EDGE, 0.25 * a))
        _engine(c, EX, ECY, a)
        ut = eo(pr(t, t_tag, 0.6))
        if ut > 0:
            sw = math.sin(max(t - t_tag, 0) * 3.0) * 6 * math.exp(-max(t - t_tag, 0) * 1.2)
            hx, hy = EX + 430, ECY - 210
            tx, ty = EX + 530 + sw, 104 + 20 * (1 - ut)
            c.drawLine(hx, hy, tx + 30, ty + 150, P(CREAM, 0.55 * a * ut, stroke=4))
            _paper(c, tx, ty, 300, 170, a * ut, 14)
            c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(tx, ty, 300, 170), 14, 14), True)
            c.drawRect(skia.Rect.MakeXYWH(tx, ty, 300, 72), P(A(), a * ut))
            c.restore()
            c.drawCircle(tx + 30, ty + 150, 10, P(STAGE_D, a * ut))
            text(c, 'GROUNDED', tx + 150, ty + 50, F7, 34, Hs.ON_ACC, 'c', a * ut, 3)
            text(c, 'OFF FOR INSPECTION', tx + 150, ty + 120, F6, 22, INK, 'c', 0.85 * a * ut, 2)
        if fig:
            top_figure(c, t, fig[0], fig[1], 1460, 330, 140)
        if readout:
            ur = eo(pr(t, readout[0], 0.45))
            if ur > 0:
                glass(c, 1150, 520, 620, 170, 14, a * ur)
                text(c, readout[1], 1180, 566, F5, 22, CREAM, 'l', 0.65 * a * ur, 2)
                glow_text(c, readout[2], 1740, 660, 78 * settle(t, readout[0]), a * ur, 'r')
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'engine'
    return fn


# ======================================================================================================
# 11. rows of parked aircraft without engines
# ======================================================================================================
def _plane_noeng(c, x0, yc, L, a, dim=0.4):
    """plane_side with the engine gone: the nacelle is clipped away, the wing redrawn, only the pylon left"""
    r = 0.048 * L
    c.save()
    c.clipRect(skia.Rect.MakeXYWH(x0 + 0.45 * L, yc + r * 0.86, 0.12 * L, r * 1.2), skia.ClipOp.kDifference)
    gy = plane_side(c, x0, yc, L, a, dim=dim)
    c.restore()
    wg = mkpath([(x0 + 0.585 * L, yc + r * 0.50), (x0 + 0.425 * L, yc + r * 0.50), (x0 + 0.335 * L, yc + r * 1.42), (x0 + 0.375 * L, yc + r * 1.42)], True)
    c.save(); c.clipRect(skia.Rect.MakeXYWH(x0 + 0.45 * L, yc + r * 0.86, 0.12 * L, r * 1.2)); c.drawPath(wg, P(mix(BODY2, PAN, dim), a)); c.restore()
    c.drawRect(skia.Rect.MakeXYWH(x0 + 0.49 * L, yc + r * 0.9, 0.05 * L, r * 0.36), P(mix(SEAT, PAN, dim), a))
    return gy


def noeng_scene(t0, fig, legend=None, head=None, lines=(), caps=(), rows=5, cols=7):
    """small aircraft parked in rows, every one of them without its engine; a counting figure over them"""
    L = 196
    PXp = 244
    X0 = W / 2 - (cols * PXp - (PXp - L)) / 2
    Y0, PY_ = 440, 100

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for r in range(rows):
            for k in range(cols):
                u = eo(pr(t, t0 + 0.1 + 0.04 * (r * cols + k), 0.4))
                if u > 0:
                    _plane_noeng(c, X0 + k * PXp, Y0 + r * PY_, L, a * u, 0.45)
        if legend:
            label(c, legend, W / 2, Y0 + (rows - 1) * PY_ + 92, 28, 0.55 * a, CREAM, 'c', F5)
        top_figure(c, t, fig[0], fig[1], None, 250, 140)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'noeng'
    return fn


# ======================================================================================================
# 12. the pilot logbook
# ======================================================================================================
def logbook_scene(t0, hours=None, cost_rows=(), head=None, lines=(), caps=()):
    """an open pilot logbook. Left page: flights written in, and the TOTAL TIME box counting (hours: (t_a, t_b, n)).
    Right page: the cost of getting there, written in as it is said: [(t, text, value)]."""
    BX, BY, PW_, PH_ = 230, 210, 720, 640
    COLS_L = [('DATE', 0), ('AIRCRAFT', 120), ('FROM', 290), ('TO', 400), ('HOURS', 520)]
    rng = random.Random(3)
    ENTR = [(rng.uniform(0.5, 0.9), rng.uniform(0.4, 0.9), rng.uniform(0.3, 0.6), rng.uniform(0.3, 0.6), f'{rng.uniform(1.1, 3.4):.1f}') for _ in range(9)]

    def page(c, x, y, a):
        c.drawRoundRect(skia.Rect.MakeXYWH(x, y, PW_, PH_), 10, 10, P(PAPER_K, a))

    def scrib(c, x, y, w, a):
        c.drawRoundRect(skia.Rect.MakeXYWH(x, y - 9, w, 5), 2.5, 2.5, P('#3A4A66', 0.55 * a))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        dy = 12 * (1 - a)
        y0 = BY + dy
        # the cover behind the pages
        soft_shadow(c, BX - 24, y0 - 20, 2 * PW_ + 68, PH_ + 40, 18, a, 26, 18)
        c.drawRoundRect(skia.Rect.MakeXYWH(BX - 24, y0 - 20, 2 * PW_ + 68, PH_ + 40), 18, 18, P('#2A3346', a))
        page(c, BX, y0, a)
        page(c, BX + PW_ + 20, y0, a)
        sp = lin(BX + PW_ - 40, 0, BX + PW_ + 60, 0, [(0, '#000000', 0.0), (0.5, '#000000', 0.28), (1, '#000000', 0.0)])
        c.drawRect(skia.Rect.MakeXYWH(BX + PW_ - 40, y0, 100, PH_), sp)
        # left page: the flights
        text(c, 'PILOT LOGBOOK', BX + 40, y0 + 56, F7, 26, INK, 'l', a, 3)
        for (nm, dx) in COLS_L:
            text(c, nm, BX + 40 + dx, y0 + 104, F5, 18, GREY, 'l', a, 2)
        for k in range(1, len(COLS_L)):
            c.drawRect(skia.Rect.MakeXYWH(BX + 28 + COLS_L[k][1], y0 + 82, 2, 392), P(INK, 0.10 * a))
        nfill = 0.0
        if hours:
            nfill = eo(pr(t, hours[0], hours[1] - hours[0]))
        for j, (w1, w2, w3, w4, hh) in enumerate(ENTR):
            ry = y0 + 152 + j * 38
            c.drawRect(skia.Rect.MakeXYWH(BX + 30, ry + 8, PW_ - 60, 2), P(INK, 0.08 * a))
            ue = clamp(nfill * 9 - j) if hours else 0.0
            if ue > 0:
                scrib(c, BX + 40, ry, 90 * w1, a * ue); scrib(c, BX + 160, ry, 140 * w2, a * ue)
                scrib(c, BX + 330, ry, 80 * w3, a * ue); scrib(c, BX + 440, ry, 80 * w4, a * ue)
                text(c, hh, BX + 650, ry, F6, 22, '#3A4A66', 'r', 0.8 * a * ue)
        # the total time box
        bx_, by_ = BX + 40, y0 + PH_ - 140
        c.drawRoundRect(skia.Rect.MakeXYWH(bx_, by_, PW_ - 80, 104), 10, 10, P(INK, 0.9 * a))
        text(c, 'TOTAL TIME', bx_ + 30, by_ + 62, F6, 24, PAPER_K, 'l', 0.8 * a, 3)
        if hours:
            v = int(round(hours[2] * nfill))
            s = f'{v:,}'
            glow_text(c, s, bx_ + PW_ - 80 - 150, by_ + 78, 64 * settle(t, hours[1]), a * eo(pr(t, hours[0] - 0.3, 0.3)), 'r')
            text(c, 'HOURS', bx_ + PW_ - 80 - 30, by_ + 62, F6, 22, PAPER_K, 'r', 0.7 * a, 2)
        # right page: the cost
        rx = BX + PW_ + 20
        text(c, 'TRAINING, FROM ZERO', rx + 40, y0 + 56, F7, 26, INK, 'l', a, 3)
        for j in range(12):
            c.drawRect(skia.Rect.MakeXYWH(rx + 30, y0 + 120 + j * 40, PW_ - 60, 2), P(INK, 0.07 * a))
        for j, (tr, txt, val) in enumerate(cost_rows):
            ua = eo(pr(t, tr, 0.4))
            if ua <= 0:
                continue
            ry = y0 + 190 + j * 150
            text(c, txt, rx + 40, ry, F6, 24, GREY, 'l', a * ua, 2)
            tnum(c, val, rx + PW_ - 40, ry + 78, 76 * settle(t, tr + 0.3), INK if j else mix(A(), INK, 0.25), a * ua, F7, False)
            if j == 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(rx + PW_ - 40 - tnum(None, val, 0, 0, 76, INK), ry + 92, tnum(None, val, 0, 0, 76, INK) * ua, 6), 3, 3, P(A(), a * ua))
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'logbook'
    return fn


# ======================================================================================================
# 13. the pay-rate card
# ======================================================================================================
def paycard_scene(t0, rows, title='PAY, AN HOUR · FIRST YEAR', corner='PIEDMONT, 2022', head=None, lines=(), caps=()):
    """a crew pay-rate card on its lanyard. rows: [(t, role, (t_old, '$51'), (t_new, '$90'))] old rate, arrow, new rate."""
    CX0, CY0, CW0, CH0 = 400, 300, 1120, 540

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        # the lanyard and its clip
        c.drawPath(mkpath([(W / 2 - 40, 0), (W / 2 + 40, 0), (W / 2 + 18, CY0 - 70 + dy), (W / 2 - 18, CY0 - 70 + dy)], True), P(mix(A(), PAN, 0.35), a))
        c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 30, CY0 - 80 + dy, 60, 70), 12, 12, P(BODY2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 50, CY0 - 26 + dy, 100, 26), 8, 8, P(BODY, a))
        _paper(c, CX0, CY0 + dy, CW0, CH0, a, 26)
        c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(CX0, CY0 + dy, CW0, CH0), 26, 26), True)
        c.drawRect(skia.Rect.MakeXYWH(CX0, CY0 + dy, CW0, 86), P(INK, a))
        c.restore()
        text(c, title, CX0 + 44, CY0 + 56 + dy, F7, 28, PAPER_K, 'l', a, 3)
        text(c, corner, CX0 + CW0 - 44, CY0 + 56 + dy, F6, 24, PAPER_K, 'r', 0.75 * a, 2)
        for j, (tr, role, (to, old), (tn, new)) in enumerate(rows):
            ry = CY0 + dy + 140 + j * 200
            ra = eo(pr(t, tr, 0.4))
            if ra <= 0:
                continue
            if j:
                c.drawRect(skia.Rect.MakeXYWH(CX0 + 40, ry - 30, CW0 - 80, 2), P(INK, 0.12 * a))
            text(c, role, CX0 + 44, ry + 30, F6, 28, GREY, 'l', a * ra, 2)
            uo = eo(pr(t, to, 0.35))
            un = eo(pr(t, tn, 0.35))
            if uo > 0:
                tnum(c, old, CX0 + 640, ry + 120, 92 * settle(t, to), mix(INK, '#A39C90', un), a * uo, F7, False)
            if un > 0:
                ax = CX0 + 680
                c.drawRoundRect(skia.Rect.MakeXYWH(ax, ry + 82, 90 * un, 9), 4, 4, P(A(), a))
                c.drawPath(mkpath([(ax + 90 * un + 26, ry + 86), (ax + 90 * un, ry + 68), (ax + 90 * un, ry + 104)], True), P(A(), a * un))
                w = tnum(None, new, 0, 0, 110, INK)
                tnum(c, new, CX0 + CW0 - 50, ry + 126, 110 * settle(t, tn), INK, a * un, F7, False)
                c.drawRoundRect(skia.Rect.MakeXYWH(CX0 + CW0 - 50 - w, ry + 140, w * un, 7), 3, 3, P(A(), a * un))
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'paycard'
    return fn


# ======================================================================================================
# 14. the pension ledger torn in two
# ======================================================================================================
def pension_scene(t0, t_tear, fig, left, right, head=None, lines=(), caps=(), share=0.68):
    """a ledger page of promised pensions that tears in two; the shortfall over the gap; the two halves are who carried
    it. left / right: (t, big, small) under each half, tied by a bracket."""
    LX, LY, LW, LH = 510, 340, 900, 470
    rng = random.Random(8)
    tear = [(LX + LW * share + rng.uniform(-14, 14), LY + k * LH / 14) for k in range(15)]
    ROWS_ = [(rng.uniform(0.3, 0.8), rng.uniform(0.4, 0.9)) for _ in range(7)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        u = eio(pr(t, t_tear, 0.9))
        for side in (0, 1):
            ox = (-50 if side == 0 else 110) * u
            oy = (8 if side == 0 else -6) * u
            pth = skia.Path()
            if side == 0:
                pth.moveTo(LX, LY); pth.lineTo(tear[0][0], LY)
                for (x, y) in tear[1:]:
                    pth.lineTo(x, y)
                pth.lineTo(LX, LY + LH); pth.close()
            else:
                pth.moveTo(tear[0][0], LY); pth.lineTo(LX + LW, LY); pth.lineTo(LX + LW, LY + LH)
                for (x, y) in reversed(tear[:-1]):
                    pth.lineTo(x, y)
                pth.close()
            c.save(); c.translate(ox, oy)
            sp = P('#000000', 0.5 * a); sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 22))
            c.save(); c.translate(0, 16); c.drawPath(pth, sp); c.restore()
            c.drawPath(pth, P(PAPER_K, a))
            c.save(); c.clipPath(pth, skia.ClipOp.kIntersect, True)
            c.drawRect(skia.Rect.MakeXYWH(LX, LY, LW, 80), P(INK, a))
            text(c, 'UNITED AIRLINES · PENSION PLANS', LX + 40, LY + 52, F7, 26, PAPER_K, 'l', a, 3)
            text(c, 'PROMISED', LX + 360, LY + 124, F5, 20, GREY, 'l', a, 2)
            text(c, 'SET ASIDE', LX + 640, LY + 124, F5, 20, GREY, 'l', a, 2)
            for j, (w1, w2) in enumerate(ROWS_):
                ry = LY + 176 + j * 40
                c.drawRect(skia.Rect.MakeXYWH(LX + 30, ry + 10, LW - 60, 2), P(INK, 0.08 * a))
                c.drawRoundRect(skia.Rect.MakeXYWH(LX + 40, ry - 8, 220 * w1, 5), 2, 2, P('#3A4A66', 0.5 * a))
                c.drawRoundRect(skia.Rect.MakeXYWH(LX + 360, ry - 8, 200 * w2, 5), 2, 2, P('#3A4A66', 0.5 * a))
                c.drawRoundRect(skia.Rect.MakeXYWH(LX + 640, ry - 8, 110 * w2 * 0.5, 5), 2, 2, P('#3A4A66', 0.5 * a))
            c.restore(); c.restore()
        # the shortfall over the gap
        if fig:
            top_figure(c, t, fig[0], fig[1], None, 230, 140)
        # who carried it: a bracket under each half
        xt = LX + LW * share
        for (spec, x0, x1) in ((left, LX - 50, xt - 50), (right, xt + 110, LX + LW + 110)):
            if not spec:
                continue
            ub = eo(pr(t, spec[0], 0.5))
            if ub <= 0:
                continue
            yb = LY + LH + 40
            c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 10, yb, (x1 - x0 - 20) * ub, 5), 2, 2, P(AT(), 0.9 * a))
            xm = (x0 + x1) / 2
            label(c, spec[1], xm, yb + 76, 60, a * ub, AT(), 'c', F7)
            label(c, spec[2], xm, yb + 122, 32, 0.85 * a * ub, CREAM, 'c', F5)
        swap_line(c, t, lines, 1030)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'pension'
    return fn


# ======================================================================================================
# 16. small aircraft: the airlines that created value
# ======================================================================================================
def value_scene(t0, total, steps, fig=None, legend=None, head=None, lines=(), caps=(), cols=20):
    """small aircraft in rows, all dim; steps: [(t, n, kind)] kind 'acc' the first n turn to the accent, 'lit' the next
    ones up to n light in cream. Marks only ever grow, so the first group stays as the second is added."""
    CWp, CHp = 80, 100
    rows = math.ceil(total / cols)
    X0 = W / 2 - cols * CWp / 2 + CWp / 2
    Y0 = 560 - rows * CHp / 2 + CHp + 60

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for i in range(total):
            r, k = divmod(i, cols)
            lit, mk = 0.0, 0.0
            prev_n = 0
            for (ts, n_, kind) in steps:
                if prev_n <= i < n_:
                    u = eo(pr(t, ts + 0.8 * (i - prev_n) / max(n_ - prev_n, 1), 0.4))
                    if kind == 'acc':
                        mk = u
                    else:
                        lit = u
                prev_n = max(prev_n, n_)
            plane_glyph(c, X0 + k * CWp, Y0 + r * CHp, 1.0, a, lit, mk)
        if legend:
            label(c, legend, W / 2, Y0 + (rows - 1) * CHp + 52, 28, a * 0.55, CREAM, 'c', F5)
        if fig:
            top_figure(c, t, fig[0], fig[1], None, 250, 140)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'value'
    return fn
