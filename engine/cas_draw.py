"""The Economics of Owning a Casino: drawings, part one (27 Nov 2026). Every figure sits on something from a casino:
the slot machine's glass, the roulette wheel from above, chips on the felt, the blackjack layout, a pair of machines.
Solid panels with soft shadows (the gas station look); labels in clear space; no real casino's sign or logo."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, tail
from nt_kit import tnum, fit, cur_phase, fig_value

FELT = '#1D3A30'
FELT2 = '#152A23'
RAIL = '#3B2B1F'
PRINT = '#DCD5BC'
CH_CR = '#E6DFD0'       # a cream chip
CH_DK = '#3D352B'       # a dark chip
WARM = '#FFE9C2'
R_ = skia.Rect.MakeXYWH


def swap_line(c, t, lines, y, size=40):
    """one line under a drawing; a new line replaces the old one only after the old one has gone"""
    for i, (tl, txt) in enumerate(lines):
        la = eo(pr(t, tl, 0.45))
        if i + 1 < len(lines):
            la *= 1 - eo(pr(t, lines[i + 1][0] - 0.32, 0.28))
        if la > 0:
            text(c, txt, W / 2, y + 10 * (1 - eo(pr(t, tl, 0.45))), F4, size, CREAM, 'c', 0.78 * la)


def soft(c, rect, r, a, blur_=26, dy=18, k=0.5):
    sp = P('#000000', k * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur_))
    c.drawRoundRect(skia.Rect.MakeXYWH(rect.x() + 4, rect.y() + dy, rect.width() - 8, rect.height()), r, r, sp)


def felt(c, x, y, w, h, a, r=46):
    """a table top: padded rail around green baize"""
    if a <= 0:
        return
    soft(c, R_(x, y, w, h), r, a)
    c.drawRoundRect(R_(x, y, w, h), r, r, P(RAIL, a))
    c.drawRoundRect(R_(x + 1, y + 1, w - 2, h - 2), r, r, P(EDGE, 0.10 * a, stroke=2))
    g = lin(0, y, 0, y + h, [(0, FELT), (1, FELT2)], a)
    c.drawRoundRect(R_(x + 20, y + 20, w - 40, h - 40), r - 16, r - 16, g)


def chip_top(c, cx, cy, r, a, col_=None, ins=None, n=8, shadow=True, txt=None, tcol=None):
    """a chip seen from above: edge inserts and an inlay"""
    if a <= 0:
        return
    col_ = col_ or CH_CR
    ins = ins or ('#8C8372' if col_ == CH_CR else CREAM)
    if shadow:
        c.drawCircle(cx + 1.5, cy + r * 0.14, r, P('#000000', 0.35 * a))
    c.drawCircle(cx, cy, r, P(col_, a))
    pa = P(ins, 0.75 * a, stroke=r * 0.2, cap='butt')
    ov = skia.Rect.MakeLTRB(cx - r * 0.9, cy - r * 0.9, cx + r * 0.9, cy + r * 0.9)
    for k in range(n):
        c.drawArc(ov, k * 360 / n - 9, 18, False, pa)
    c.drawCircle(cx, cy, r * 0.6, P('#000000', 0.14 * a, stroke=max(1.5, r * 0.05)))
    if txt:
        text(c, txt, cx, cy + r * 0.2, F7, r * 0.6, tcol or INK, 'c', a)


def chip_side(c, cx, y, w, h, a, col_=None):
    """one chip in a stack, seen from the side (y = its top)"""
    col_ = col_ or CH_CR
    c.drawRoundRect(R_(cx - w / 2, y, w, h - 1.5), 4, 4, P(col_, a))
    m = '#8C8372' if col_ == CH_CR else CREAM
    for k in (-0.3, 0.0, 0.3):
        c.drawRect(R_(cx + k * w - w * 0.045, y + 1, w * 0.09, h - 3.5), P(m, 0.6 * a))


# ---------- the slot machine's glass ----------
def cabinet(c, x, y, w, h, a, t, lever=True, plaque=None, deck=True, stand=0):
    """a slot machine's cabinet drawn around a screen box (x, y, w, h). plaque: text on the lit strip above the glass"""
    if a <= 0:
        return
    if deck and stand:
        bw = w * 0.86
        panel(c, x + (w - bw) / 2, y + h + 150 - 24, bw, stand + 24, 18, a, fill='#201B16')
        c.drawRoundRect(R_(x + (w - bw) / 2 + 40, y + h + 150 + 26, bw - 80, max(stand - 70, 10)), 12, 12, P(LCD, 0.8 * a))
        c.drawRoundRect(R_(x - 90, y + h + 150 + stand, w + 180, 7), 3, 3, P(EDGE, 0.25 * a))
    panel(c, x - 40, y - 104, w + 80, h + 104 + (150 if deck else 40), 34, a)
    c.drawRoundRect(R_(x - 8, y - 84, w + 16, 60), 14, 14, P(LCD, a))
    if plaque:
        label(c, plaque, x + w / 2, y - 40, 40, a, AT(), 'c', F7)
    else:
        n = max(5, int(w / 110))
        for k in range(n):
            on = (k + int(t * 2.5)) % 3 == 0
            lx = x + 40 + (w - 80) * k / (n - 1)
            if on:
                g = P(A(), 0.5 * a)
                g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 10))
                c.drawCircle(lx, y - 54, 15, g)
            c.drawCircle(lx, y - 54, 10, P(mix(EDGE, A(), 1.0 if on else 0.0), (0.95 if on else 0.22) * a))
    if deck:
        c.drawRoundRect(R_(x, y + h + 18, w, 78), 16, 16, P(PAN2, a))
        nb = 5
        for k in range(nb):
            bx = x + w * (0.12 + 0.76 * k / (nb - 1))
            last = k == nb - 1
            c.drawCircle(bx, y + h + 57, 24, P(LCD, a))
            c.drawCircle(bx, y + h + 55, 19, P(A() if last else EDGE, (0.95 if last else 0.22) * a))
        c.drawRoundRect(R_(x + w * 0.25, y + h + 112, w * 0.5, 22), 9, 9, P(LCD, a))
    if lever:
        lx0, ly0 = x + w + 40, y + h * 0.66
        c.drawRoundRect(R_(lx0 - 6, ly0 - 34, 34, 68), 10, 10, P(PAN2, a))
        c.drawLine(lx0 + 12, ly0, lx0 + 62, y + h * 0.2, P('#0B0908', a, stroke=18))
        c.drawLine(lx0 + 12, ly0, lx0 + 62, y + h * 0.2, P('#5A4E40', a, stroke=11))
        c.drawCircle(lx0 + 64, y + h * 0.2 - 6, 27, P(A(), a))
        c.drawCircle(lx0 + 56, y + h * 0.2 - 14, 8, P('#FFFFFF', 0.25 * a))


def slot_scene(t0, rows, head=None, lines=(), caps=(), pw=1120, y0=206, name='slot'):
    """a slot machine whose glass counts rows of figures. rows: [(label, t_a, t_b, v0, v1, fmt, accent?)]"""
    n = len(rows)
    rh = 176 if n <= 2 else 148
    ph = 40 + n * rh + (n - 1) * 20 + 40
    X0 = W / 2 - pw / 2 - 30

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 62)
        dy = 14 * (1 - a)
        cabinet(c, X0, y0 + dy, pw, ph, a, t, stand=max(0, 950 - (y0 + ph + 150)))
        glass(c, X0, y0 + dy, pw, ph, 20, a)
        y = y0 + 40 + dy
        for (lab, ta, tb, v0, v1, fmt, *acc) in rows:
            c.drawRoundRect(R_(X0 + 30, y, pw - 60, rh), 14, 14, P('#1B1713', a))
            c.drawRoundRect(R_(X0 + 31, y + 1, pw - 62, rh - 2), 14, 14, P(EDGE, 0.08 * a, stroke=2))
            ra = eo(pr(t, ta - 0.35, 0.4))
            label(c, lab, X0 + 70, y + rh / 2 + 13, 38, 0.74 * a * max(0.45, ra), CREAM, 'l', F5)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                sz = fit(fmt(v1), 124 if n <= 2 else 108, pw - 150 - tw(lab, F5, 38) - 50) * settle(t, tb)
                tnum(c, fmt(lerp(v0, v1, u)), X0 + pw - 70, y + rh / 2 + sz * 0.36, sz, AT() if (acc and acc[0]) else CREAM, a)
            y += rh + 20
        swap_line(c, t, lines, 1010)
        tail(c, t, caps, None, 1036)
    fn.__name__ = name
    return fn


# ---------- the roulette wheel from above ----------
def wheel_scene(t0, zeros=2, t_count=None, t_zero=None, t_third=None, fig=None, legend=None, head=None, lines=(), caps=(), name='wheel'):
    """an American wheel seen from above: 36 numbers and the zeros. t_count: the pockets are counted round once;
    t_zero: the house's pockets light in the accent; t_third: a third zero opens beside the second.
    fig: (phases [(t_a, t_b, v0, v1, fmt)], lines [(t, 'text|second line')]) beside the wheel; legend: (t, text)."""
    CX, CY, R = 560, 566, 396
    FX = 1400

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 62)
        u3 = eio(pr(t, t_third, 0.9)) if t_third is not None else (1.0 if zeros == 3 else 0.0)
        tot = 38 + u3
        rot = (t - t0) * 7.0
        zl = eo(pr(t, t_zero, 0.6)) if t_zero is not None else 1.0
        sp = P('#000000', 0.55 * a)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 30))
        c.drawCircle(CX, CY + 22, R, sp)
        c.drawCircle(CX, CY, R, P(RAIL, a))
        c.drawCircle(CX, CY, R - 1, P(EDGE, 0.12 * a, stroke=2))
        c.drawCircle(CX, CY, R * 0.925, P('#241A12', a))
        # pockets: index 0 = the single zero, 19 = the double zero, then the new one
        spans = []
        ang = -90.0 + rot
        for i in range(39):
            wdt = 360 / tot * (u3 if i == 20 else 1.0)
            kind = 'z' if i in (0, 19) else ('z3' if i == 20 else 'n')
            spans.append((ang, wdt, kind, i))
            ang += wdt
        ro, ri, rm = R * 0.86, R * 0.58, R * 0.70
        oo = skia.Rect.MakeLTRB(CX - ro, CY - ro, CX + ro, CY + ro)
        ii = skia.Rect.MakeLTRB(CX - ri, CY - ri, CX + ri, CY + ri)
        k = 0
        for (a0, wd, kind, i) in spans:
            if wd <= 0.01:
                continue
            p = skia.Path()
            p.arcTo(oo, a0, wd, True)
            p.arcTo(ii, a0 + wd, -wd, False)
            p.close()
            if kind == 'n':
                colr, al = ('#4B4035' if k % 2 else '#16120F'), a
                k += 1
            else:
                lit = zl if kind == 'z' else u3
                colr, al = mix('#2A241D', A(), lit), a
                if lit > 0:
                    g = P(A(), 0.5 * lit * a)
                    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 16))
                    c.drawPath(p, g)
            c.drawPath(p, P(colr, al))
            c.drawPath(p, P('#0B0908', a, stroke=3))
        c.drawCircle(CX, CY, rm, P('#0B0908', 0.8 * a, stroke=3))
        # the count going round
        if t_count is not None:
            uc = pr(t, t_count, 1.5)
            if 0 < uc < 1:
                a0 = -90 + rot + 360 * uc
                c.drawArc(skia.Rect.MakeLTRB(CX - ro - 9, CY - ro - 9, CX + ro + 9, CY + ro + 9), -90 + rot, 360 * uc, False, P(CREAM, 0.9 * a, stroke=7, cap='butt'))
        # zeros printed in their pockets
        for (a0, wd, kind, i) in spans:
            if kind == 'n' or wd < 360 / tot * 0.8:
                continue
            lit = zl if kind == 'z' else u3
            c.save()
            c.rotate(a0 + wd / 2 + 90, CX, CY)
            s = '0' if i == 0 else ('00' if i == 19 else '000')
            text(c, s, CX, CY - R * 0.755, F7, 27 if len(s) < 3 else 21, Hs.ON_ACC, 'c', a * lit)
            c.restore()
        # the cone and the turret
        c.drawCircle(CX, CY, ri - 2, rad(CX - 40, CY - 60, ri * 1.2, [(0, '#5E4833'), (1, '#2B1F15')], a))
        c.drawCircle(CX, CY, ri - 2, P('#0B0908', 0.7 * a, stroke=3))
        for q in range(4):
            an = math.radians(rot * 1.0 + q * 90 + 20)
            x1, y1 = CX + math.cos(an) * R * 0.33, CY + math.sin(an) * R * 0.33
            c.drawLine(CX, CY, x1, y1, P('#8E7B55', a, stroke=12))
            c.drawCircle(x1, y1, 15, P('#B9A473', a))
        c.drawCircle(CX, CY, R * 0.115, P('#B9A473', a))
        c.drawCircle(CX, CY, R * 0.06, P('#6B5A3B', a))
        # the ball in its track
        ba = math.radians(-(t - t0) * 150 + 40)
        bx, by = CX + math.cos(ba) * R * 0.895, CY + math.sin(ba) * R * 0.895
        c.drawCircle(bx + 2, by + 4, 12, P('#000000', 0.4 * a))
        c.drawCircle(bx, by, 12, P('#F7F3EA', a))
        # the figure beside the wheel
        if fig:
            phases, fl = fig
            if t >= phases[0][0] - 0.15:
                s, sfull, tb = fig_value(phases, t)
                fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
                size = fit(sfull, 200, 760, 120)
                wv = tnum(None, sfull, 0, 0, size, CREAM)
                tnum(c, s, FX + wv / 2, 470, size * settle(t, tb), CREAM, fa)
            for i, (tl, txt) in enumerate(fl):
                la = eo(pr(t, tl, 0.5))
                if i + 1 < len(fl):
                    la *= 1 - eo(pr(t, fl[i + 1][0] - 0.3, 0.28))
                if la > 0:
                    for j, part in enumerate(txt.split('|')):
                        label(c, part, FX, 548 + j * 52, 40, 0.8 * la, CREAM, 'c', F4)
        if legend:
            la = eo(pr(t, legend[0], 0.5))
            if la > 0:
                wl = tw(legend[1], F6, 38)
                x = FX - (wl + 62) / 2
                c.drawRoundRect(R_(x, 742, 44, 44), 8, 8, P(A(), la))
                label(c, legend[1], x + 62, 778, 38, la, AT(), 'l', F6)
        swap_line(c, t, lines, 880)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- chips on the felt: what a winning number pays ----------
def payout_scene(t0, t37, t_two, head=None, lines=(), caps=(), name='payout'):
    """one chip on the right number: 35 chips come back. A fair price would be 37; the two missing go to the house."""
    FXa, FY, FW, FH = 150, 140, 1620, 740
    GX, GY_, ST = 690, 330, 82

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        felt(c, FXa, FY, FW, FH, a)
        # the number box with the bet on it
        c.drawRoundRect(R_(300, 400, 190, 230), 10, 10, P(PRINT, 0.5 * a, stroke=4))
        label(c, '17', 395, 470, 60, 0.5 * a, PRINT, 'c', F7)
        chip_top(c, 395, 560, 44, a, A(), CREAM)
        label(c, 'one chip,', 395, 700, 36, 0.8 * a, CREAM, 'c', F5)
        label(c, 'on the right number', 395, 746, 36, 0.8 * a, CREAM, 'c', F5)
        u37 = eo(pr(t, t37, 0.5))
        u2 = eio(pr(t, t_two, 0.9))
        # the house's tray
        ta_ = eo(pr(t, t_two - 0.3, 0.5))
        if ta_ > 0:
            c.drawRoundRect(R_(1440, 400, 210, 250), 22, 22, P(LCD, 0.85 * ta_))
            c.drawRoundRect(R_(1441, 401, 208, 248), 22, 22, P(EDGE, 0.14 * ta_, stroke=2))
            label(c, 'the house’s', 1545, 372, 40, ta_, AT(), 'c', F6)
        for i in range(37):
            r, k = divmod(i, 8)
            x, y = GX + k * ST, GY_ + r * ST
            if i < 35:
                ua = eo(pr(t, t0 + 0.15 + 0.018 * i, 0.3))
                chip_top(c, x, y + 10 * (1 - ua), 34, a * ua)
            else:
                if u37 <= 0:
                    continue
                j = i - 35
                tx, ty = 1545, 470 + j * 100
                chip_top(c, lerp(x, tx, u2), lerp(y, ty, u2) - 60 * math.sin(math.pi * u2), 34 + 6 * u2, a * u37, A(), CREAM)
        la = 1 - eo(pr(t, t37 - 0.35, 0.3))
        label(c, 'it pays 35 chips', GX + 3.5 * ST, 262, 46, a * la, CREAM, 'c', F6)
        if u37 > 0:
            wa, wb = tw('a fair price would be ', F5, 46), tw('37', F7, 46)
            x = GX + 3.5 * ST - (wa + wb) / 2
            label(c, 'a fair price would be ', x, 262, 46, u37, CREAM, 'l', F5)
            label(c, '37', x + wa, 262, 46, u37, AT(), 'l', F7)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- one bet after another ----------
def grind_scene(t0, beats, edge='5.26%', head=None, lines=(), caps=(), name='grind'):
    """the same chip bet again and again; each time a thin slice of it goes to the house's pile (an illustration)"""
    FXa, FY, FW, FH = 150, 140, 1620, 740
    n = len(beats)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        felt(c, FXa, FY, FW, FH, a)
        done = sum(1 for b in beats if t >= b)
        # the bet, in its circle
        c.drawCircle(960, 500, 150, P(PRINT, 0.4 * a, stroke=4))
        pulse = 0.0
        for b in beats:
            up = pr(t, b, 0.35)
            if 0 < up < 1:
                pulse = math.sin(math.pi * up)
        chip_top(c, 960, 500 - 14 * pulse, 104 + 5 * pulse, a, CH_CR)
        # the counter on the left
        label(c, 'bets placed', 440, 410, 38, 0.78 * a, CREAM, 'c', F5)
        if done:
            wv = tnum(None, str(n), 0, 0, 170, CREAM)
            tnum(c, str(done), 440 + wv / 2, 580, 170, CREAM, a)
        # the house's pile on the right: thin slices
        px, pb = 1480, 640
        c.drawRoundRect(R_(px - 150, pb + 4, 300, 14), 6, 6, P(LCD, 0.7 * a))
        for i, b in enumerate(beats):
            uf = eio(pr(t, b + 0.05, 0.45))
            if uf <= 0:
                continue
            tx, ty = px, pb - (i + 1) * 13
            x = lerp(960, tx, uf)
            y = lerp(500, ty, uf) - 90 * math.sin(math.pi * uf)
            c.drawRoundRect(R_(x - 110, y, 220, 11), 4, 4, P(A(), a))
            c.drawRoundRect(R_(x - 110, y, 220, 3), 2, 2, P('#FFFFFF', 0.18 * a))
        label(c, 'the house’s share', px, 372, 40, a * eo(pr(t, beats[0], 0.5)), AT(), 'c', F6)
        la = eo(pr(t, beats[min(2, n - 1)], 0.5))
        label(c, f'{edge} of every bet,', px, 716, 34, 0.8 * la, CREAM, 'c', F5)
        label(c, 'win or lose', px, 760, 34, 0.8 * la, CREAM, 'c', F5)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- what the tables kept: chips spread on the felt ----------
def spread_scene(t0, rows, head=None, legend=None, lines=(), caps=(), name='spread'):
    """rows: [(label, pct, t_a, t_b, fmt)] a hundred chips spread along the felt, the house's in the accent"""
    FXa, FY, FW, FH = 130, 140, 1660, 740
    ys = [320, 510, 700] if len(rows) == 3 else [400, 620]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        felt(c, FXa, FY, FW, FH, a)
        for (lab, pct, ta, tb, fmt), y in zip(rows, ys):
            ra = a
            label(c, lab, 196, y + 14, 40, 0.9 * ra, CREAM, 'l', F5)
            g = eo(pr(t, ta, tb - ta))
            nl = pct * g / 4
            for i in range(25):
                x = 600 + i * 31.0
                lit = clamp(nl - i)
                chip_top(c, x, y, 37, ra, CH_DK, '#6A5F50', shadow=True)
                if lit > 0:
                    c.save()
                    c.clipRect(R_(x - 38, y - 38, 76 * lit, 76))
                    chip_top(c, x, y, 37, ra, A(), CREAM, shadow=False)
                    c.restore()
                c.drawCircle(x, y, 37, P('#0B0908', 0.6 * ra, stroke=2))
            if t >= ta - 0.02:
                tnum(c, fmt(pct * g), 1750, y + 30, 80 * settle(t, tb), CREAM, ra)
        if legend:
            label(c, legend, 960, 838, 28, 0.6 * a, CREAM, 'c', F5)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the blackjack layout ----------
def _card(c, x, y, a, rank, rot=0.0):
    c.save()
    c.rotate(rot, x + 70, y + 100)
    c.drawRoundRect(R_(x + 3, y + 8, 140, 200), 12, 12, P('#000000', 0.35 * a))
    c.drawRoundRect(R_(x, y, 140, 200), 12, 12, P('#F3EEE4', a))
    text(c, rank, x + 18, y + 54, F7, 50, Hs.ACC, 'l', a)
    d = skia.Path()
    cx, cy = x + 70, y + 118
    d.moveTo(cx, cy - 44); d.lineTo(cx + 32, cy); d.lineTo(cx, cy + 44); d.lineTo(cx - 32, cy); d.close()
    c.drawPath(d, P(Hs.ACC, a))
    c.restore()


def bj_scene(t0, t65, t_bet, t15, t12, t_deal=None, head=None, lines=(), caps=(), name='blackjack'):
    """the felt of a blackjack table: the printed payout changes from 3 TO 2 to 6 TO 5; a $10 bet and what a
    blackjack pays on it"""
    FXa, FY, FW, FH = 150, 130, 1620, 760
    SZ, TR = 60, 7

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 78)
        felt(c, FXa, FY, FW, FH, a)
        # the print on the layout
        pre, old, new = 'BLACKJACK PAYS ', '3 TO 2', '6 TO 5'
        wp, wo = tw(pre, F6, SZ, TR) + TR, tw(old, F6, SZ, TR)
        x0 = 960 - (wp + wo) / 2
        u = eio(pr(t, t65, 0.7))
        for yy in (212, 316):
            c.drawRoundRect(R_(x0 - 40, yy, wp + wo + 80, 4), 2, 2, P(PRINT, 0.45 * a))
        text(c, pre, x0, 288, F6, SZ, PRINT, 'l', 0.8 * a, TR)
        text(c, old, x0 + wp, 288, F6, SZ, PRINT, 'l', 0.8 * a * (1 - clamp(u * 2.2)), TR)
        if u > 0.5:
            text(c, new, x0 + wp, 288, F7, SZ, AT(), 'l', a * clamp((u - 0.5) * 2.2), TR)
        # the hand
        ub = eo(pr(t, t_bet, 0.45))
        td = t_deal if t_deal is not None else t_bet
        for k, (cx_, cy_, rk, rot) in enumerate(((560, 400, 'A', -7), (668, 392, 'K', 6))):
            ud = eo(pr(t, td + 0.35 * k, 0.45))
            if ud > 0:
                _card(c, cx_ + 260 * (1 - ud), cy_ - 120 * (1 - ud), ud, rk, rot)
        c.drawCircle(700, 730, 78, P(PRINT, 0.45 * a, stroke=4))
        if ub > 0:
            chip_top(c, 692, 736, 50, ub, A(), CREAM, txt='5', tcol=Hs.ON_ACC)
            chip_top(c, 708, 722, 50, ub, A(), CREAM, txt='5', tcol=Hs.ON_ACC)
            label(c, 'the bet: $10', 430, 742, 38, 0.85 * ub, CREAM, 'c', F5)
        # what it pays
        u15 = eo(pr(t, t15, 0.45))
        u12 = eio(pr(t, t12, 0.6))
        if u15 > 0:
            label(c, 'a blackjack pays', 1250, 440, 38, 0.85 * u15, CREAM, 'c', F5)
            s = '$15' if u12 < 0.5 else '$12'
            wv = tnum(None, '$15', 0, 0, 150, CREAM)
            tnum(c, s, 1250 + wv / 2, 590, 150 * settle(t, t12 + 0.6 if u12 >= 0.5 else t15 + 0.45), AT() if u12 >= 0.5 else CREAM, u15, acc_units=False)
            for k in range(2):
                chip_top(c, 1140 + k * 110, 730, 50, u15, A(), CREAM, txt='5', tcol=Hs.ON_ACC)
            chip_top(c, 1360, 730, 50, u15 * (1 - u12), A(), CREAM, txt='5', tcol=Hs.ON_ACC)
            if u12 > 0:
                for k in range(2):
                    chip_top(c, 1340 + k * 84, 730 + 14 * (1 - u12), 38, u12, CH_CR, txt='1')
        swap_line(c, t, lines, 968)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- one machine, three reels ----------
def reels_scene(t0, digits, t_spin, t_stop, big, sub=(), extra=None, head=None, lines=(), caps=(), name='reels'):
    """a slot machine whose three reels stop on a figure. digits: '385'; big: the figure as text beside the machine;
    sub: [(t, text)] lines under it; extra: (t, text) one more line in the accent."""
    X, Y, Wd_, Hd = 300, 270, 600, 360
    FXl = 1130

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 78)
        dy = 14 * (1 - a)
        cabinet(c, X, Y + dy, Wd_, Hd, a, t, stand=120)
        glass(c, X, Y + dy, Wd_, Hd, 20, a)
        for k, ch in enumerate(digits):
            wx, wy, ww, wh = X + 30 + k * 190, Y + 40 + dy, 160, Hd - 80
            stop = t_stop + k * 0.35
            c.save()
            c.clipRRect(skia.RRect.MakeRectXY(R_(wx, wy, ww, wh), 12, 12), True)
            c.drawRect(R_(wx, wy, ww, wh), lin(0, wy, 0, wy + wh, [(0, '#B9B2A3'), (0.25, '#F3EEE4'), (0.75, '#F3EEE4'), (1, '#B9B2A3')], a))
            if t < t_spin:
                off, seq = 0.0, ['7']
            else:
                rem = (1 - eo(pr(t, t_spin, stop - t_spin))) * 9
                off, seq = rem, None
            base = wy + wh / 2 + 78
            if seq:
                text(c, '7', wx + ww / 2, base, F7, 220, INK, 'c', 0.85 * a)
            else:
                i0 = int(math.floor(off))
                fr = off - i0
                for j in (0, 1):
                    d = int(ch) if (i0 + j) == 0 else (int(ch) + (i0 + j) * 3) % 10
                    yy = base - (j - fr) * wh
                    text(c, str(d), wx + ww / 2, yy, F7, 220, INK, 'c', a)
            c.restore()
            c.drawRoundRect(R_(wx, wy, ww, wh), 12, 12, P('#0B0908', 0.6 * a, stroke=3))
        # the figure beside the machine
        ub = eo(pr(t, t_stop + 0.35 * len(digits) - 0.2, 0.4))
        if ub > 0:
            wv = tnum(None, big, 0, 0, 190, CREAM)
            tnum(c, big, FXl + wv, 420, 190 * settle(t, t_stop + 0.35 * len(digits) + 0.2), CREAM, ub, acc_units=False)
        for i, (tl, txt) in enumerate(sub):
            la = eo(pr(t, tl, 0.5))
            label(c, txt, FXl + 6, 500 + i * 54, 40, 0.8 * la, CREAM, 'l', F4)
        if extra:
            la = eo(pr(t, extra[0], 0.5))
            if la > 0:
                c.drawRoundRect(R_(FXl + 6, 500 + len(sub) * 54 + 6, 150 * la, 5), 2, 2, P(A(), la))
                for j, part in enumerate(extra[1].split('|')):
                    label(c, part, FXl + 6, 500 + len(sub) * 54 + 68 + j * 52, 42, la, AT(), 'l', F6)
        swap_line(c, t, lines, 920)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- two machines side by side ----------
def pairslots_scene(t0, left, right, plaques, names, heads=(), fmt=lambda v: f'{v:.2f}%', scale=14.0, sub=None, lines=(), caps=(), name='pairslots'):
    """two slot machines, each showing its own figure. left / right: [(t, value, seconds to count)] (the first key is
    when the figure first appears); plaques: the text on each machine's lit strip; names: the line under each;
    heads: [(t, text)] the heading, replacing each other; scale: the value that fills the light column."""
    XS = (250, 1130)
    Y, Wd_, Hd = 300, 540, 250

    def val(keys, t):
        v, f = 0.0, fmt
        for (tk, target, dur, *ff) in keys:
            if t >= tk:
                v = lerp(v, target, eo(pr(t, tk, max(dur, 0.01))))
                f = ff[0] if ff else fmt
        return v, f

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        for i, (th, txt) in enumerate(heads):
            ha = eo(pr(t, th, 0.45))
            if i + 1 < len(heads):
                ha *= 1 - eo(pr(t, heads[i + 1][0] - 0.32, 0.28))
            label(c, txt, W / 2, 110, 36, 0.75 * ha, CREAM, 'c', F4)
        dy = 14 * (1 - a)
        for x, keys, plq, nm in ((XS[0], left, plaques[0], names[0]), (XS[1], right, plaques[1], names[1])):
            cabinet(c, x, Y + dy, Wd_, Hd, a, t, lever=False, plaque=plq, stand=100)
            glass(c, x, Y + dy, Wd_, Hd, 18, a)
            v, f = val(keys, t)
            on = t >= keys[0][0] - 0.02
            # the light column down the side of the glass
            c.drawRoundRect(R_(x + 26, Y + 26 + dy, 26, Hd - 52), 10, 10, P('#1B1713', a))
            if on:
                hh = (Hd - 52) * clamp(v / scale)
                c.save()
                c.clipRRect(skia.RRect.MakeRectXY(R_(x + 26, Y + 26 + dy, 26, Hd - 52), 10, 10), True)
                c.drawRect(R_(x + 26, Y + dy + Hd - 26 - hh, 26, hh), P(A(), a))
                c.restore()
                last = ([k for k in keys if t >= k[0]] or keys[:1])[-1]
                sz = fit(f(last[1]), 128, Wd_ - 130, 80) * settle(t, last[0] + last[2])
                tnum(c, f(v), x + Wd_ - 44, Y + Hd / 2 + sz * 0.36 + dy, sz, CREAM, a)
            label(c, nm, x + Wd_ / 2, Y + Hd + 316, 42, 0.9 * a, CREAM, 'c', F6)
        if sub:
            label(c, sub, W / 2, Y + Hd + 370, 32, 0.62 * a, CREAM, 'c', F4)
        swap_line(c, t, lines, 950)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
