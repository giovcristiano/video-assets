"""Airline film, second set of drawings: the bag on the belt with its tag, the miles card (airline, bank, cardholder),
the scale weighing the miles against the airline, the row of tail fins, aircraft parked nose to tail, small aircraft in
rows, and the cabin from above as Delta's revenue. Same rules as air_draw.py."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, swap_line, tail
from nt_kit import tnum, fig_value, cur_phase, bracket, leader, icons_scene, figure_scene
from air_draw import (INKD, PAPER_K, BODY, BODY2, SEAT, GREY, soft_shadow, glow_text, plain_text, plane_side, fuselage_plan, seat)


def top_figure(c, t, phases, flines, x=None, y=240, size=150):
    """a counting figure in the clear space over a drawing, with the small line under it"""
    if not phases or t < phases[0][0] - 0.15:
        return
    x = W / 2 if x is None else x
    s, sfull, tb = fig_value(phases, t)
    fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
    wv = tnum(None, sfull, 0, 0, size, CREAM)
    tnum(c, s, x + wv / 2, y, size * settle(t, tb), CREAM, fa)
    for i, (tl, txt) in enumerate(flines):
        la = eo(pr(t, tl, 0.5))
        if i + 1 < len(flines):
            la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.35))
        if la > 0:
            text(c, txt, x, y + 64 + 8 * (1 - eo(pr(t, tl, 0.5))), F4, 38, CREAM, 'c', 0.8 * la)


# ---------- the bag on the belt, and its tag ----------
def suitcase(c, cx, base, w, h, a, col_=None):
    col_ = col_ or SEAT
    x, y = cx - w / 2, base - h - 16
    hw = w * 0.34
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - hw / 2, y - 46, hw, 70), 14, 14, P(PAN2, a, stroke=13))
    for wx in (x + w * 0.2, x + w * 0.8):
        c.drawCircle(wx, base - 12, 13, P(INKD, a)); c.drawCircle(wx, base - 12, 13, P(EDGE, 0.2 * a, stroke=2))
    soft_shadow(c, x, y, w, h, 26, 0.7 * a, 18, 10)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 26, 26, P(col_, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 1, y + 1, w - 2, h - 2), 26, 26, P(EDGE, 0.14 * a, stroke=2))
    for k in range(1, 4):
        gx = x + w * k / 4
        c.drawRoundRect(skia.Rect.MakeXYWH(gx - 4, y + 30, 8, h - 60), 4, 4, P(INKD, 0.28 * a))
    return cx, y - 46


def bag_tag(c, t, x, y, w, h, a, top, phases, bottom, anchor, fade=None):
    """a paper bag tag: a small word, a counting figure, one or two lines; a string back to the handle"""
    if a <= 0:
        return
    hx, hy = x + w / 2, y + 44
    st = skia.Path(); st.moveTo(anchor[0], anchor[1]); st.cubicTo(anchor[0] + 40, anchor[1] - 90, hx - 60, hy - 110, hx, hy)
    c.drawPath(st, P(CREAM, 0.55 * a, stroke=4))
    soft_shadow(c, x, y, w, h, 22, a, 20, 14)
    pth = skia.Path()
    pth.moveTo(x + 60, y); pth.lineTo(x + w - 60, y); pth.lineTo(x + w, y + 70); pth.lineTo(x + w, y + h - 22)
    pth.quadTo(x + w, y + h, x + w - 22, y + h); pth.lineTo(x + 22, y + h); pth.quadTo(x, y + h, x, y + h - 22)
    pth.lineTo(x, y + 70); pth.close()
    c.drawPath(pth, P(PAPER_K, a))
    c.drawCircle(hx, hy, 15, P('#15120F', a)); c.drawCircle(hx, hy, 21, P(A(), a, stroke=7))
    text(c, top, x + w / 2, y + 126, F6, 27, GREY, 'c', a, 2)
    if phases and t >= phases[0][0] - 0.05:
        s, sfull, tb = fig_value(phases, t)
        fa = eo(pr(t, phases[0][0] - 0.05, 0.3))
        if fade is not None:
            fa *= 1 - 0.8 * eo(pr(t, fade, 0.7))
        size = 128
        while tnum(None, sfull, 0, 0, size, INK) > w - 56 and size > 60:
            size -= 6
        wv = tnum(None, sfull, 0, 0, size, INK)
        tnum(c, s, x + w / 2 + wv / 2, y + 262, size * settle(t, tb), INK, a * fa, F7, False)
    for i, (tl, txt) in enumerate(bottom):
        la = eo(pr(t, tl, 0.45))
        if i + 1 < len(bottom):
            la *= 1 - eo(pr(t, bottom[i + 1][0] - 0.1, 0.3))
        if la > 0:
            for j, part in enumerate(txt.split('|')):
                text(c, part, x + w / 2, y + 322 + j * 40, F5, 29, INK, 'c', 0.8 * a * la)
    c.drawRect(skia.Rect.MakeXYWH(x, y + h - 30, w, 12), P(A(), 0.9 * a))


def bag_scene(t0, units, rivals=(), head=None, lines=(), caps=(), roll=None):
    """the baggage belt. units: [dict(cx, t, top, phases, bottom[(t, text)], fade=t or None, out=t or None)] a suitcase
    with its paper tag beside it. rivals: [(t, cx, w, h)] more bags that ride in on the belt, each with a small blank tag.
    roll: (t_a, t_b) the belt's chevrons move."""
    BY = 800

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        # the belt
        soft_shadow(c, 70, BY, 1780, 46, 20, a, 18, 12)
        c.drawRoundRect(skia.Rect.MakeXYWH(70, BY, 1780, 46), 20, 20, P('#2C261F', a))
        c.drawRoundRect(skia.Rect.MakeXYWH(70, BY, 1780, 10), 5, 5, P(EDGE, 0.16 * a))
        sh_ = 0.0
        if roll:
            sh_ = 120 * eio(pr(t, roll[0], roll[1] - roll[0]))
        for k in range(-1, 16):
            rx = 110 + k * 118 + (sh_ % 118)
            if 100 < rx < 1810:
                c.drawCircle(rx, BY + 62, 15, P(PAN2, a)); c.drawCircle(rx, BY + 62, 5, P(INKD, a))
        for (tr, cx, w_, h_) in rivals:
            u = eo(pr(t, tr, 0.7))
            if u > 0:
                x = lerp(cx - 240, cx, u)
                hx, hy = suitcase(c, x, BY, w_, h_, a * u, mix(SEAT, PAN, 0.25))
                c.drawRoundRect(skia.Rect.MakeXYWH(x + w_ * 0.17 + 8, hy + 30, 34, 62), 6, 6, P(PAPER_K, 0.9 * a * u))
                c.drawRect(skia.Rect.MakeXYWH(x + w_ * 0.17 + 8, hy + 78, 34, 8), P(A(), a * u))
        for un in units:
            u = eo(pr(t, un['t'], 0.5))
            if u <= 0:
                continue
            ox = 0.0
            if un.get('out') is not None:
                ox = 2200 * eio(pr(t, un['out'], 1.3))
            cx = un['cx'] + ox
            bw, bh = un.get('bw', 300), un.get('bh', 400)
            hx, hy = suitcase(c, cx - 230, BY, bw, bh, a * u)
            bag_tag(c, t, cx - 10, BY - 16 - bh - 60 + 14 * (1 - u), 340, 420, a * u, un['top'], un.get('phases'), un.get('bottom', ()),
                    (hx + bw * 0.17, hy + 6), un.get('fade'))
        swap_line(c, t, lines, 930)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'bags'
    return fn


# ---------- the miles card ----------
def credit_card(c, x, y, w, h, a, hot=0.0):
    """a plain invented card in the film's colour: a chip, a line of dots, no network and no bank"""
    soft_shadow(c, x, y, w, h, 22, a, 20, 14)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 22, 22, P(A(), a))
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 22, 22), True)
    c.drawRect(skia.Rect.MakeXYWH(x, y + h * 0.62, w, h * 0.38), P(INKD, 0.18 * a))
    c.restore()
    c.drawRoundRect(skia.Rect.MakeXYWH(x + w * 0.09, y + h * 0.22, w * 0.15, h * 0.2), 7, 7, P('#D9C27A', a))
    for g in range(4):
        for d in range(4):
            c.drawCircle(x + w * 0.11 + g * w * 0.21 + d * w * 0.036, y + h * 0.56, w * 0.011, P(Hs.ON_ACC, 0.75 * a))
    text(c, 'MILES CARD', x + w * 0.09, y + h * 0.86, F6, h * 0.10, Hs.ON_ACC, 'l', 0.85 * a, 2)
    if hot > 0:
        c.drawRoundRect(skia.Rect.MakeXYWH(x - 10, y - 10, w + 20, h + 20), 28, 28, P(CREAM, hot, stroke=6))


def bank(c, cx, base, w, h, a):
    col_ = '#6A6053'
    c.drawRect(skia.Rect.MakeXYWH(cx - w / 2, base - 22, w, 22), P(col_, a))
    c.drawRect(skia.Rect.MakeXYWH(cx - w / 2 + 14, base - 40, w - 28, 18), P(mix(col_, CREAM, 0.15), a))
    n = 5
    for i in range(n):
        x = cx - w / 2 + 34 + i * (w - 68 - 30) / (n - 1)
        c.drawRoundRect(skia.Rect.MakeXYWH(x, base - h + 70, 30, h - 110), 5, 5, P(mix(col_, CREAM, 0.3), a))
    c.drawRect(skia.Rect.MakeXYWH(cx - w / 2 + 6, base - h + 50, w - 12, 22), P(mix(col_, CREAM, 0.15), a))
    c.drawPath(mkpath([(cx - w / 2 - 6, base - h + 50), (cx, base - h - 26), (cx + w / 2 + 6, base - h + 50)], True), P(col_, a))


def card_scene(t0, names, miles1=None, money=None, miles2=None, swipe=None, fig=None, head=None, lines=(), caps=(), t_card=None, by=None):
    """the airline, the bank and the card. names: [(t, text)] x3 the words under each. miles1: t miles run from the airline
    to the bank; money: t dollars run back; miles2: t miles run from the bank to the card; swipe: t the card flashes and a
    payment runs from the bank to the airline. fig: (phases, lines) a counting figure over the middle."""
    XA, XB, XC = 330, 950, 1560
    BY = by or (720 if fig else 650)
    Y1, Y2 = BY - 190, BY - 100

    def run(c, t, ts, xa, xb, y, col_, a, dur=1.3, loops=2):
        if ts is None or t < ts:
            return 0.0
        ua = eo(pr(t, ts, 0.4))
        c.drawRoundRect(skia.Rect.MakeXYWH(min(xa, xb), y - 2.5, abs(xb - xa), 5), 2, 2, P(col_, 0.35 * ua * a))
        d = 1 if xb > xa else -1
        hx = xb - d * 4
        c.drawPath(mkpath([(hx, y), (hx - d * 22, y - 14), (hx - d * 22, y + 14)], True), P(col_, 0.9 * ua * a))
        for k in range(5):
            ph = ((t - ts) / dur - k / 5.0)
            if ph < 0 or ph > loops:
                continue
            f = ph % 1.0
            c.drawCircle(lerp(xa, xb - d * 30, f), y, 9, P(col_, a * math.sin(math.pi * f)))
        return ua

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        tc_ = t0 if t_card is None else t_card
        # the airline: one aircraft
        na = eo(pr(t, names[0][0] - 0.2, 0.5))
        if na > 0:
            plane_side(c, XA - 230, BY - 124, 460, a * na)
        nb = eo(pr(t, names[1][0] - 0.2, 0.5))
        if nb > 0:
            bank(c, XB, BY, 330, 290, a * nb)
        ca = eo(pr(t, tc_, 0.5))
        hot = 0.0
        if swipe is not None:
            v = pr(t, swipe, 0.9)
            hot = math.sin(math.pi * v) if 0 < v < 1 else 0.0
        credit_card(c, XC - 220, BY - 300 + 16 * (1 - ca), 440, 278, a * ca, hot)
        c.drawRoundRect(skia.Rect.MakeXYWH(120, BY + 8, 1680, 6), 3, 3, P(EDGE, 0.22 * a))
        for (tn, txt), x in zip(names, (XA, XB, XC)):
            label(c, txt, x, BY + 70, 40, eo(pr(t, tn, 0.45)) * 0.9, CREAM, 'c', F6)
        u1 = run(c, t, miles1, XA + 260, XB - 200, Y1, AT(), a)
        if u1 > 0:
            label(c, 'miles', (XA + 210 + XB - 170) / 2, Y1 - 26, 34, u1, AT(), 'c', F6)
        u2 = run(c, t, money, XB - 200, XA + 260, Y2, CREAM, a)
        if u2 > 0:
            label(c, 'dollars', (XA + 210 + XB - 170) / 2, Y2 + 50, 34, u2 * 0.9, CREAM, 'c', F6)
        u3 = run(c, t, miles2, XB + 200, XC - 250, Y1, AT(), a)
        if u3 > 0:
            label(c, 'miles', (XB + 170 + XC - 220) / 2, Y1 - 26, 34, u3, AT(), 'c', F6)
        if swipe is not None:
            run(c, t, swipe + 0.5, XB - 200, XA + 260, Y2, CREAM, a, 0.9, 3)
        if fig:
            top_figure(c, t, fig[0], fig[1], None, 250, 150)
        swap_line(c, t, lines, BY + 170)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'card'
    return fn


# ---------- the scale: the miles against the airline ----------
def balance_scene(t0, left, right, t_tip, head=None, lines=(), caps=(), tilt=6.0):
    """a balance. On the left pan a stack of miles cards, on the right pan an aircraft. left / right:
    (phases or text, t, word under the figure). t_tip: the beam tips to the left."""
    PX, PY = 960, 452
    BL = 500
    HANG = 170

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        ang = math.radians(tilt) * (1 - math.exp(-3.2 * max(t - t_tip, 0)) * math.cos(5.5 * max(t - t_tip, 0))) if t > t_tip else 0.0
        # the stand
        c.drawRoundRect(skia.Rect.MakeXYWH(PX - 16, PY, 32, 400), 8, 8, P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(PX - 16, PY, 8, 400), 4, 4, P(EDGE, 0.10 * a))
        panel(c, PX - 230, PY + 390, 460, 40, 14, a, fill=PAN2)
        ends = []
        for sg in (-1, 1):
            ex = PX + sg * BL * math.cos(ang)
            ey = PY - sg * BL * math.sin(ang)
            ends.append((ex, ey))
        (lx, ly), (rx, ry) = ends
        c.drawLine(lx, ly, rx, ry, P(BODY2, a, stroke=18))
        c.drawCircle(PX, PY, 26, P(PAN2, a)); c.drawCircle(PX, PY, 26, P(EDGE, 0.2 * a, stroke=3)); c.drawCircle(PX, PY, 8, P(AT(), a))
        for (ex, ey), kind in (((lx, ly), 'cards'), ((rx, ry), 'plane')):
            py_ = ey + HANG
            for dx in (-170, 170):
                c.drawLine(ex, ey, ex + dx, py_, P(CREAM, 0.45 * a, stroke=3))
            c.drawCircle(ex, ey, 10, P(BODY2, a))
            if kind == 'cards':
                for k in range(3):
                    c.drawRoundRect(skia.Rect.MakeXYWH(ex - 120 + k * 0, py_ - 34 - k * 30, 240, 26), 8, 8, P(mix(A(), INKD, 0.25 * (2 - k)), a))
                    c.drawRoundRect(skia.Rect.MakeXYWH(ex - 104, py_ - 28 - k * 30, 34, 14), 3, 3, P('#D9C27A', a))
            else:
                plane_side(c, ex - 160, py_ - 54, 320, a)
            c.drawRoundRect(skia.Rect.MakeXYWH(ex - 200, py_, 400, 16), 8, 8, P(PAN2, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(ex - 200, py_, 400, 5), 3, 3, P(EDGE, 0.2 * a))
        for (val, tv, word), x, col_ in ((left, 420, AT()), (right, 1500, CREAM)):
            u = eo(pr(t, tv - 0.1, 0.35))
            if u <= 0:
                continue
            if isinstance(val, str):
                s, sfull, tb = val, val, tv
            else:
                s, sfull, tb = fig_value(val, t)
            size = 124
            while tnum(None, sfull, 0, 0, size, CREAM) > 640 and size > 60:
                size -= 6
            wv = tnum(None, sfull, 0, 0, size, CREAM)
            tnum(c, s, x + wv / 2, 236, size * settle(t, tb), col_, u, F7, False)
            for j, part in enumerate(word.split('|')):
                label(c, part, x, 290 + j * 42, 34, 0.8 * u, CREAM, 'c', F4)
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'balance'
    return fn


# ---------- a row of tail fins ----------
def tail_fin(c, x, base, s, a, col_, dim=0.0):
    """one tail from the side as a plain solid: a fin on the end of a fuselage. No livery."""
    al = a
    DK = '#1C1814'
    col_ = mix(col_, DK, 0.7 * dim)
    c.save(); c.translate(x, base); c.scale(s, s)
    f = mkpath([(-64, -52), (-110, -300), (-36, -300), (110, -52)], True)
    c.drawPath(f, P(col_, al)); c.drawPath(f, P(col_, al, stroke=12))
    b = skia.Path()
    b.moveTo(-150, -34); b.cubicTo(-110, -62, -40, -66, 20, -66); b.lineTo(170, -66); b.lineTo(170, 0); b.lineTo(-40, 0)
    b.cubicTo(-90, 0, -130, -14, -150, -34); b.close()
    c.drawPath(b, P(mix(mix(BODY, PAN, 0.1), DK, 0.7 * dim), al))
    c.drawPath(mkpath([(-150, -36), (-60, -30), (-60, -18), (-128, -22)], True), P(mix(BODY2, DK, 0.7 * dim), al))
    c.restore()


def fins_scene(t0, n0, merge=None, names=(), fig=None, head=None, lines=(), caps=(), dim=None, t_in=None):
    """tail fins standing in a row on the apron. n0 fins (8, or 4); merge: (t_a, t_b) pairs slide together and four are
    left; names: [(t, name)] under the four that remain; fig: (phases, lines) over them; dim: t all four go dark."""
    GYF = 760
    X8 = [250 + i * 203 for i in range(8)]
    X4 = [360, 760, 1160, 1560]
    COLS = [mix(BODY, PAN, 0.35), mix(A(), PAN, 0.25), mix(BODY, PAN, 0.15), mix(A(), CREAM, 0.25), mix(BODY, PAN, 0.5), mix(A(), PAN, 0.45), mix(BODY, PAN, 0.0), mix(A(), PAN, 0.1)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        c.drawRoundRect(skia.Rect.MakeXYWH(100, GYF, 1720, 6), 3, 3, P(EDGE, 0.25 * a))
        dm = eo(pr(t, dim, 0.8)) if dim is not None else 0.0
        if n0 == 8:
            um = eio(pr(t, merge[0], merge[1] - merge[0])) if merge else 0.0
            for i in range(8):
                ta_ = (t_in if t_in is not None else t0) + 0.07 * i
                ai = eo(pr(t, ta_, 0.45))
                j = i // 2
                x = lerp(X8[i], X4[j], um)
                keep = (i % 2 == 0)
                al = ai * (1.0 if keep else (1 - eo(pr(um, 0.55, 0.45))))
                s = lerp(0.62, 0.92, um if keep else 0.0)
                if al > 0:
                    tail_fin(c, x, GYF, s, a * al, mix(COLS[i], A(), um) if keep else COLS[i], dm)
        else:
            for j in range(4):
                aj = eo(pr(t, (t_in if t_in is not None else t0) + 0.12 * j, 0.45))
                if aj > 0:
                    tail_fin(c, X4[j], GYF + 20 * (1 - aj), 0.92, a * aj, A(), dm)
        for j, (tn, nm) in enumerate(names):
            label(c, nm, X4[j] + 10, GYF + 78, 46, eo(pr(t, tn, 0.4)) * (1 - 0.5 * dm), CREAM, 'c', F7)
        if fig:
            top_figure(c, t, fig[0], fig[1], None, 240, 150)
        swap_line(c, t, lines, 940)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'fins'
    return fn


# ---------- small aircraft in rows; aircraft parked nose to tail ----------
def plane_glyph(c, x, y, s, a, lit, mark):
    """a small aircraft from above, nose up, standing on (x, y)"""
    base = mix(mix('#4A4238', CREAM, lit), A(), mark)
    al = a * (0.5 + 0.5 * max(lit, mark))
    c.save(); c.translate(x, y - 40 * s); c.scale(s, s)
    c.drawRoundRect(skia.Rect.MakeXYWH(-6, -38, 12, 78), 6, 6, P(base, al))
    c.drawPath(mkpath([(-5, -12), (5, -12), (34, 12), (34, 20), (5, 8), (-5, 8), (-34, 20), (-34, 12)], True), P(base, al))
    c.drawPath(mkpath([(-4, 24), (4, 24), (15, 36), (15, 41), (-15, 41), (-15, 36)], True), P(base, al))
    c.restore()


def fleet_scene(t0, total, steps, cols=23, head=None, counter=None, legend=None, lines=(), caps=()):
    fn = icons_scene(t0, total, steps, plane_glyph, cols=cols, cw=72, ch=100, scale=1.0, head=head, counter=counter, legend=legend, lines=lines, caps=caps, name='fleet')
    return fn


def parked_scene(t0, phases, flines, head=None, lines=(), caps=()):
    """three aircraft parked nose to tail, engines covered, going nowhere; a counting figure over them"""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        Lp = 540
        gy = 0
        for i in range(3):
            x = 90 + i * (Lp + 50) - 40 * (1 - a)
            gy = plane_side(c, x, 660, Lp, a, dim=0.35)
            r = 0.048 * Lp
            c.drawRoundRect(skia.Rect.MakeXYWH(x + 0.545 * Lp, 660 + r * 0.92, 0.022 * Lp, r * 0.98), 4, 4, P(A(), a))      # the engine cover
            for gx in (0.44 * Lp, 0.875 * Lp):
                c.drawPath(mkpath([(x + gx + 10, gy), (x + gx + 26, gy), (x + gx + 26, gy - 14)], True), P(A(), a))
        c.drawRoundRect(skia.Rect.MakeXYWH(60, gy, 1800, 6), 3, 3, P(EDGE, 0.25 * a))
        top_figure(c, t, phases, flines, None, 300, 170)
        swap_line(c, t, lines, 900)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'parked'
    return fn


# ---------- the cabin, front to back, as one airline's revenue ----------
def cabin_scene(t0, fig=None, main=None, front=None, items=(), whole=None, head=None, lines=(), caps=()):
    """the cabin from above, nose to the left; its length is the airline's revenue. main: (t, share, big, small) the
    back of the cabin lights and gets a bracket under it. front: (t, share, big, small) the front lights in the accent
    with a bracket under it. items: [(t, text)] what the front is made of, listed in the clear space above.
    whole: (t, text) a bracket under the whole cabin. fig: (phases, lines)."""
    X0, X1, YC, HW = 110, 1810, 600, 150
    CX0, CX1 = 300, 1650
    CL = CX1 - CX0

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        fuselage_plan(c, X0, X1, YC, HW, a, wings=False)
        um = eo(pr(t, main[0], 0.7)) if main else 0.0
        uf = eo(pr(t, front[0], 0.7)) if front else 0.0
        xm = CX1 - CL * (main[1] if main else 0.37)
        xf = CX0 + CL * (front[1] if front else 0.60)
        # the front: wide seats, two and two
        x = CX0
        while x + 52 <= xf:
            for k, y in enumerate((YC - 126, YC - 70, YC + 22, YC + 78)):
                seat(c, x, y, 48, 48, mix(SEAT, A(), uf), a * (0.6 + 0.4 * uf))
            x += 64
        # the few rows between (everything not counted in either part)
        # the main cabin: three and three
        x = xm + 4
        while x + 34 <= CX1:
            for k in range(6):
                y = (YC - 22 - 38 * (k + 1) + 4) if k < 3 else (YC + 22 + 38 * (k - 3))
                seat(c, x, y, 34, 34, mix(SEAT, CREAM, um), a * (0.6 + 0.4 * um))
            x += 44
        c.drawRect(skia.Rect.MakeXYWH(xm - 14, YC - HW + 14, 6, 2 * HW - 28), P(EDGE, 0.25 * a))       # the curtain
        yb = YC + HW + 44
        if whole:
            uw = eio(pr(t, whole[0], 0.7))
            if uw > 0 and um < 1 and uf < 1:
                c.drawRoundRect(skia.Rect.MakeXYWH(CX0, yb, CL * uw, 5), 2, 2, P(CREAM, 0.8 * (1 - max(um, uf))))
                label(c, whole[1], (CX0 + CX1) / 2, yb + 56, 38, eo(pr(t, whole[0] + 0.3, 0.4)) * (1 - max(um, uf)) * 0.85, CREAM, 'c', F5)
        if main and um > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(xm, yb, (CX1 - xm) * um, 5), 2, 2, P(CREAM, 0.85))
            label(c, main[2], (xm + CX1) / 2, yb + 78, 68, um, CREAM, 'c', F7)
            label(c, main[3], (xm + CX1) / 2, yb + 126, 34, um * 0.8, CREAM, 'c', F5)
        if front and uf > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(CX0, yb, (xf - CX0) * uf, 5), 2, 2, P(AT(), 0.9))
            label(c, front[2], (CX0 + xf) / 2, yb + 78, 68, uf, AT(), 'c', F7)
            label(c, front[3], (CX0 + xf) / 2, yb + 126, 34, uf * 0.85, CREAM, 'c', F5)
        if items:
            n = len(items)
            wtot = sum(tw(s_, F6, 40) for _, s_ in items) + (n - 1) * 70
            x = W / 2 - wtot / 2
            for i, (ti, s_) in enumerate(items):
                ui = eo(pr(t, ti, 0.4))
                text(c, s_, x, 300 + 8 * (1 - ui), F6, 40, CREAM, 'l', ui)
                x += tw(s_, F6, 40)
                if i < n - 1:
                    c.drawCircle(x + 35, 288, 5, P(AT(), eo(pr(t, items[i + 1][0], 0.4))))
                x += 70
            ua = eo(pr(t, items[0][0], 0.5))
            c.drawRoundRect(skia.Rect.MakeXYWH(CX0, YC - HW - 44, (xf - CX0) * ua, 5), 2, 2, P(AT(), 0.9))
            c.drawRect(skia.Rect.MakeXYWH((CX0 + xf) / 2 - 1.5, 330, 3, (YC - HW - 44 - 330) * ua), P(AT(), 0.6))
        if fig:
            top_figure(c, t, fig[0], fig[1], None, 236, 140)
        swap_line(c, t, lines, 972)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'cabin'
    return fn
