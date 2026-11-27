"""The Economics of Owning an NFL Team: drawings, second set. The stadium bowl in cross-section (who paid for it, what is
sold inside), the seat licence, the sale sign and the ladder of sale signs, 32 plain helmets, the seating ring seen
from above as the ownership of a team, the Packers' stock certificate, the tax form, the empty stands of 2020.
No logos, no decals, no shield; names in plain text only; labels in clear space."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, swap_line, tail
from nt_kit import tnum, fit, cur_phase, lit_text, leader, INKD
from nfl_draw import PAPER_K, PAPER_D, TURF, TURF_D, GROUND, shadow, phase_text


def figure_at(c, t, a, phases, flines, cx, base, size, color=None, fsz=38):
    s, sfull, tb = phase_text(phases, t)
    if s is None:
        return
    p = cur_phase(phases, t)
    acc = len(p) > 5 and p[5]
    fa = a * eo(pr(t, phases[0][0] - 0.05, 0.3))
    sz = size * settle(t, tb)
    wv = tnum(None, s, 0, 0, sz, CREAM)
    tnum(c, s, cx + wv / 2, base, sz, AT() if acc else (color or CREAM), fa, acc_units=not acc)
    for i, (tl, txt) in enumerate(flines):
        la = eo(pr(t, tl, 0.5))
        if i + 1 < len(flines):
            la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.35))
        if la > 0:
            for j, part in enumerate(txt.split('|')):
                label(c, part, cx, base + 58 + j * 44, fsz, 0.8 * la * a, CREAM, 'c', F4)


# ---------- the stadium bowl, cut through ----------
BCX, GB = 960, 800
_P0, _P1, _TH = (BCX - 270, 700), (BCX - 650, 420), 90


def _block(i, side):
    """deck block i (0 at the field, 9 at the top) of the left (-1) or right (+1) stand"""
    def pt(u, dy):
        x, y = lerp(_P0[0], _P1[0], u), lerp(_P0[1], _P1[1], u) + dy
        return (x if side < 0 else 2 * BCX - x, y)
    u0, u1 = i / 10 + 0.006, (i + 1) / 10 - 0.006
    return mkpath([pt(u0, 0), pt(u1, 0), pt(u1, _TH), pt(u0, _TH)], True)


def draw_bowl(c, a, fills, extras=False):
    """fills: 20 values (colour, alpha) for the deck blocks: left stand from the field up, then the right stand"""
    c.drawRoundRect(skia.Rect.MakeXYWH(BCX - 900, GB, 1800, 9), 4, 4, P(EDGE, 0.28 * a))
    c.drawRect(skia.Rect.MakeXYWH(BCX - 262, GB - 14, 524, 14), P(A(), 0.85 * a))
    for side in (-1, 1):
        X = (lambda x: x) if side < 0 else (lambda x: 2 * BCX - x)
        under = mkpath([(X(_P0[0]), _P0[1] + _TH), (X(_P1[0]), _P1[1] + _TH), (X(_P1[0]), GB), (X(_P0[0]), GB)], True)
        c.drawPath(under, P(PAN, a))
        for k in range(3):
            xx = _P0[0] - 110 - k * 100
            top = lerp(_P0[1], _P1[1], (_P0[0] - xx) / (_P0[0] - _P1[0])) + _TH + 26
            x0, x1 = sorted((X(xx), X(xx - 56)))
            c.drawRoundRect(skia.Rect.MakeLTRB(x0, top, x1, GB - 16), 6, 6, P(LCD, a))
        wx0, wx1 = sorted((X(_P1[0]), X(_P1[0] - 34)))
        c.drawRect(skia.Rect.MakeLTRB(wx0, _P1[1] - 96, wx1, GB), P(PAN2, a))
        c.drawRect(skia.Rect.MakeLTRB(wx0, _P1[1] - 96, wx0 + 6, GB), P(EDGE, 0.08 * a))
        # canopy
        cp = mkpath([(X(_P1[0] - 34), _P1[1] - 96), (X(_P1[0] + 240), _P1[1] - 78), (X(_P1[0] + 240), _P1[1] - 60), (X(_P1[0] - 34), _P1[1] - 66)], True)
        c.drawPath(cp, P(PAN2, a))
        c.drawLine(X(_P1[0] - 30), _P1[1] - 96, X(_P1[0] + 240), _P1[1] - 78, P(EDGE, 0.2 * a, stroke=3))
        # suite box under the canopy
        sx0, sx1 = sorted((X(_P1[0] + 4), X(_P1[0] + 86)))
        c.drawRoundRect(skia.Rect.MakeLTRB(sx0, _P1[1] - 58, sx1, _P1[1] - 12), 6, 6, P(LCD, a))
        c.drawRoundRect(skia.Rect.MakeLTRB(sx0, _P1[1] - 58, sx1, _P1[1] - 12), 6, 6, P(EDGE, 0.3 * a, stroke=2))
        for i in range(10):
            col_, al = fills[i if side < 0 else 10 + i]
            c.drawPath(_block(i, side), P(col_, al * a))
    if extras:
        # a sponsor's board on the left canopy, cars outside the left wall, a kiosk outside the right wall
        bx = _P1[0] + 150
        c.drawRect(skia.Rect.MakeXYWH(bx + 30, _P1[1] - 96, 8, 16), P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(bx - 20, _P1[1] - 150, 110, 58), 6, 6, P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(bx - 12, _P1[1] - 142, 94, 42), 4, 4, P(EDGE, 0.3 * a))
        for k in range(2):
            x = BCX - 890 + k * 104
            c.drawRoundRect(skia.Rect.MakeXYWH(x, GB - 30, 88, 24), 8, 8, P(PAN2, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(x + 16, GB - 50, 52, 26), 9, 9, P(PAN2, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(x + 22, GB - 45, 40, 14), 4, 4, P(LCD, a))
            for wx in (x + 20, x + 68):
                c.drawCircle(wx, GB - 6, 9, P(LCD, a)); c.drawCircle(wx, GB - 6, 4, P(EDGE, 0.3 * a))
        kx = BCX + 760
        c.drawRect(skia.Rect.MakeXYWH(kx, GB - 76, 110, 76), P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(kx + 12, GB - 60, 86, 30), 4, 4, P(LCD, a))
        c.drawPath(mkpath([(kx - 14, GB - 76), (kx + 124, GB - 76), (kx + 110, GB - 104), (kx, GB - 104)], True), P(A(), 0.85 * a))


def bowl_scene(t0, build=None, public=None, phases=None, flines=(), callouts=(), legend=None, head=None, lines=(), caps=(), name='bowl'):
    """build: t the deck blocks appear, field first. public: (t, n) the first n of the 20 blocks turn to the accent
    (each block is 5% of the cost). phases / flines: the figure in the open sky over the field. callouts:
    [(t, key, text)] key in tickets | suites | sponsors | parking | beer. legend: (t, accent text, cream text)."""
    order = list(range(20))
    spots = dict(tickets=((BCX - 430, 590), (BCX - 150, 470), 'c'), suites=((BCX + 560, _P1[1] - 35), (BCX + 300, 330), 'c'),
                 sponsors=((_P1[0] + 185, _P1[1] - 152), (_P1[0] + 185, 190), 'c'), parking=((BCX - 795, GB - 56), (BCX - 795, 640), 'c'),
                 beer=((BCX + 815, GB - 108), (BCX + 815, 640), 'c'))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        fills = []
        for i in order:
            b = eo(pr(t, build + 0.05 * i, 0.4)) if build is not None else 1.0
            m = eo(pr(t, public[0] + 0.07 * i, 0.4)) if (public and i < public[1]) else 0.0
            fills.append((mix(CREAM, A(), m), (0.12 + (0.66 + 0.2 * m) * b)))
        draw_bowl(c, a, fills, extras=bool(callouts))
        if phases:
            figure_at(c, t, a, phases, flines, BCX, 330, 132)
        for (tc, key, txt) in callouts:
            u = eo(pr(t, tc, 0.45))
            (ax, ay), (lx, ly), al = spots[key]
            leader(c, ax, ay, lx, ly, txt, u * a, al, 44)
        if legend:
            la = eo(pr(t, legend[0], 0.5)) * a
            if la > 0:
                w1, w2 = tw(legend[1], F6, 36), tw(legend[2], F5, 36)
                x = W / 2 - (34 + 14 + w1 + 70 + 34 + 14 + w2) / 2
                c.drawRoundRect(skia.Rect.MakeXYWH(x, 902, 34, 34), 6, 6, P(A(), la))
                label(c, legend[1], x + 48, 932, 36, la, AT(), 'l', F6)
                x += 48 + w1 + 70
                c.drawRoundRect(skia.Rect.MakeXYWH(x, 902, 34, 34), 6, 6, P(CREAM, 0.8 * la))
                label(c, legend[2], x + 48, 932, 36, 0.85 * la, CREAM, 'l', F5)
        swap_line(c, t, lines, 936 if not legend else 992)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the seat licence ----------
def licence_scene(t0, phases, team_line, head=None, lines=(), caps=(), name='licence'):
    X, Y, Wd_, Ht = 310, 270, 1300, 460
    PX = X + 880

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 130)
        y = Y + 16 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        shadow(c, X, y, Wd_, Ht, 22, 1.0, 30)
        body = skia.Path(); body.addRoundRect(skia.Rect.MakeXYWH(X, y, Wd_, Ht), 22, 22)
        for cy_ in (y, y + Ht):
            n_ = skia.Path(); n_.addCircle(PX, cy_, 30)
            body = skia.Op(body, n_, skia.PathOp.kDifference_PathOp)
        c.drawPath(body, P(PAPER_K))
        c.save(); c.clipPath(body, skia.ClipOp.kIntersect, True)
        c.drawRect(skia.Rect.MakeXYWH(X, y, 26, Ht), P(A(), 0.9))
        c.drawRect(skia.Rect.MakeXYWH(PX, y, X + Wd_ - PX, Ht), P(PAPER_D, 0.6))
        c.restore()
        for i in range(11):
            c.drawRoundRect(skia.Rect.MakeXYWH(PX - 2, y + 48 + i * 34, 4, 20), 2, 2, P(INK, 0.3))
        text(c, 'PERSONAL SEAT LICENSE', X + 76, y + 96, F6, 30, INK, 'l', 0.6, track=3)
        text(c, 'the right to buy', X + 76, y + 190, F7, 62, INK, 'l', 0.95)
        text(c, 'a season ticket', X + 76, y + 262, F7, 62, INK, 'l', 0.95)
        for i, lab in enumerate(('SECTION', 'ROW', 'SEAT')):
            bx = X + 76 + i * 250
            text(c, lab, bx, y + 340, F5, 22, INK, 'l', 0.5, track=2)
            c.drawRoundRect(skia.Rect.MakeXYWH(bx, y + 356, 210, 58), 8, 8, P(INK, 0.14))
            c.drawRoundRect(skia.Rect.MakeXYWH(bx + 18, y + 382, 60, 6), 3, 3, P(INK, 0.4))
        sx = (PX + X + Wd_) / 2
        text(c, 'RAISED', sx, y + 120, F5, 26, INK, 'c', 0.55, track=3)
        s, sfull, tb = phase_text(phases, t)
        if s is not None:
            sz = fit(sfull, 112, X + Wd_ - PX - 70, 50, 4) * settle(t, tb)
            wv = tnum(None, s, 0, 0, sz, INK)
            tnum(c, s, sx + wv / 2, y + 262, sz, INK, 1.0, acc_units=False)
        for j, part in enumerate(team_line.split('|')):
            text(c, part, sx, y + 334 + j * 40, F5, 30, INK, 'c', 0.7)
        c.restore()
        swap_line(c, t, lines, Y + Ht + 110, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the sale sign ----------
def sale_scene(t0, strips, phases, subs=(), tag=None, head=None, lines=(), caps=(), name='sale'):
    """a sale sign hanging from a post. strips: [(t, text)] the accent strip (FOR SALE, SOLD); phases: the lit price;
    subs: [(t, text)] the plain line on the board under the price; tag: (t, big text, line) in the clear space to
    the right of the board."""
    PX = 400 if tag else 590
    BX, BY, BW, BH = PX + 110, 268, 620, 470

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        dy = 14 * (1 - a)
        c.drawRoundRect(skia.Rect.MakeXYWH(PX - 200, GROUND, BW + 520, 9), 4, 4, P(EDGE, 0.28 * a))
        c.drawRect(skia.Rect.MakeXYWH(PX - 24, 150, 48, GROUND - 150), P(PAN2, a))
        c.drawRect(skia.Rect.MakeXYWH(PX - 24, 150, 8, GROUND - 150), P(EDGE, 0.10 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(PX - 24, 192, BW + 180, 32), 8, 8, P(PAN2, a))
        for hx in (BX + 70, BX + BW - 70):
            c.drawLine(hx, 222, hx, BY + dy + 6, P(EDGE, 0.4 * a, stroke=5))
        panel(c, BX, BY + dy, BW, BH, 22, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(BX + 26, BY + 26 + dy, BW - 52, 92), 12, 12, P(A(), a))
        for i, (ts, txt) in enumerate(strips):
            sa = eo(pr(t, ts, 0.3))
            if i + 1 < len(strips):
                sa *= 1 - eo(pr(t, strips[i + 1][0] - 0.1, 0.25))
            if sa > 0:
                text(c, txt, BX + BW / 2, BY + 26 + dy + 64, F7, 52, Hs.ON_ACC, 'c', sa * a, track=4)
        glass(c, BX + 26, BY + 140 + dy, BW - 52, 200, 14, a)
        s, sfull, tb = phase_text(phases, t)
        if s is not None:
            widest = max((p[4](p[3]) for p in phases), key=lambda q: tnum(None, q, 0, 0, 100, CREAM))
            sz = fit(widest, 150, BW - 110, 60, 4) * settle(t, tb)
            wv = tnum(None, s, 0, 0, sz, CREAM)
            lit_text(c, s, BX + BW / 2 + wv / 2, BY + 240 + dy + sz * 0.36, sz, a * eo(pr(t, phases[0][0] - 0.05, 0.3)))
        for i, (ts, txt) in enumerate(subs):
            sa = eo(pr(t, ts, 0.4))
            if i + 1 < len(subs):
                sa *= 1 - eo(pr(t, subs[i + 1][0] - 0.1, 0.3))
            if sa > 0:
                parts = txt.split('|')
                for j, part in enumerate(parts):
                    label(c, part, BX + BW / 2, BY + 404 + dy + j * 42 - (len(parts) - 1) * 21, 34, 0.85 * sa * a, CREAM, 'c', F5)
        if tag:
            ua = eo(pr(t, tag[0], 0.45))
            if ua > 0:
                tx = (BX + BW + 1860) / 2
                sz = fit(tag[1], 190, 1860 - BX - BW - 120, 80, 6) * settle(t, tag[0] + 0.45)
                wv = tnum(None, tag[1], 0, 0, sz, CREAM)
                tnum(c, tag[1], tx + wv / 2, 540, sz, AT(), ua * a, acc_units=False)
                for j, part in enumerate(tag[2].split('|')):
                    label(c, part, tx, 610 + j * 46, 40, 0.8 * ua * a, CREAM, 'c', F4)
        swap_line(c, t, lines, 962)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def ladder_scene(t0, items, head=None, lines=(), caps=(), per=66.7, name='ladder'):
    """sale signs on stakes whose height is the price. items: [(t, year, team, price in $B, price text)]"""
    n = len(items)
    xs = [W / 2 + (i - (n - 1) / 2) * 480 for i in range(n)]
    bw, bh = 400, 214

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, GROUND, 1640, 9), 4, 4, P(EDGE, 0.28 * a))
        for (ti, yr, team, price, ptxt), cx in zip(items, xs):
            u = eo(pr(t, ti, 0.8))
            if u <= 0:
                continue
            hgt = bh + (price * per - bh) * u
            top = GROUND - hgt
            c.drawRect(skia.Rect.MakeXYWH(cx - 17, top + bh - 6, 34, hgt - bh + 6), P(PAN2, a * u))
            c.drawRect(skia.Rect.MakeXYWH(cx - 17, top + bh - 6, 6, hgt - bh + 6), P(EDGE, 0.10 * a * u))
            panel(c, cx - bw / 2, top, bw, bh, 18, a * u)
            c.drawRoundRect(skia.Rect.MakeXYWH(cx - bw / 2 + 18, top + 18, bw - 36, 50), 9, 9, P(A(), a * u))
            text(c, 'SOLD', cx, top + 55, F7, 32, Hs.ON_ACC, 'c', a * u, track=4)
            glass(c, cx - bw / 2 + 18, top + 80, bw - 36, 116, 10, a * u)
            s = ptxt if u > 0.98 else f'${price * u:.2f}B'
            wv = tnum(None, ptxt, 0, 0, 84, CREAM)
            lit_text(c, s, cx + wv / 2, top + 168, 84, a * u)
            label(c, yr, cx, GROUND + 58, 42, a * u, AT(), 'c', F7)
            label(c, team, cx, GROUND + 104, 34, 0.82 * a * u, CREAM, 'c', F5)
        tail(c, t, caps, None, 1040)
        swap_line(c, t, lines, 1040)
    fn.__name__ = name
    return fn


# ---------- 32 plain helmets ----------
def helmet(c, x, y, s, a, lit=1.0, ghost=False):
    """a plain helmet facing right, standing on (x, y): shell, ear hole, face mask. No stripe, no decal."""
    if a <= 0:
        return
    shell = skia.Path()
    shell.moveTo(x - 40 * s, y - 34 * s)
    shell.cubicTo(x - 44 * s, y - 92 * s, x + 30 * s, y - 100 * s, x + 38 * s, y - 52 * s)
    shell.lineTo(x + 16 * s, y - 48 * s)
    shell.lineTo(x + 10 * s, y - 22 * s)
    shell.cubicTo(x + 4 * s, y - 4 * s, x - 6 * s, y, x - 20 * s, y)
    shell.cubicTo(x - 34 * s, y, x - 40 * s, y - 14 * s, x - 40 * s, y - 34 * s)
    shell.close()
    if ghost:
        dp = P(CREAM, 0.55 * a, stroke=3)
        dp.setPathEffect(skia.DashPathEffect.Make([9, 8], 0))
        c.drawPath(shell, dp)
        return
    col_ = mix('#4A4238', CREAM, lit)
    c.drawPath(shell, P(col_, a * (0.6 + 0.35 * lit)))
    c.drawCircle(x - 8 * s, y - 34 * s, 7 * s, P(INKD, 0.55 * a))
    mk = P(mix('#4A4238', AT(), lit), a, stroke=5 * s)
    c.drawLine(x + 14 * s, y - 40 * s, x + 46 * s, y - 34 * s, mk)
    c.drawLine(x + 10 * s, y - 22 * s, x + 44 * s, y - 16 * s, mk)
    c.drawLine(x + 46 * s, y - 34 * s, x + 44 * s, y - 16 * s, mk)
    c.drawLine(x + 30 * s, y - 37 * s, x + 28 * s, y - 19 * s, mk)


def helmets_scene(t0, t_lit, heads=(), lines=(), caps=(), ghost=None, name='helmets'):
    """32 helmets in four rows of eight. heads: [(t, text, phases or None)] the line over them with its counting
    figure, replacing each other; ghost: t a 33rd place appears as a dashed outline."""
    cols, cw, ch, s = 8, 184, 142, 1.12
    X0 = W / 2 - cols * cw / 2 + cw / 2
    Y0 = 360

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        for i, (th, txt, phases) in enumerate(heads):
            ha = eo(pr(t, th, 0.45))
            if i + 1 < len(heads):
                ha *= 1 - eo(pr(t, heads[i + 1][0] - 0.1, 0.3))
            if ha <= 0:
                continue
            s_, sfull, tb = phase_text(phases, t) if phases else (None, None, None)
            if phases:
                wv = tnum(None, phases[-1][4](phases[-1][3]), 0, 0, 84, CREAM)
                wl = tw(txt, F4, 38)
                x = W / 2 - (wl + 28 + wv) / 2
                label(c, txt, x, 168, 38, ha * 0.78, CREAM, 'l', F4)
                if s_ is not None:
                    tnum(c, s_, x + wl + 28 + wv, 180, 84 * settle(t, tb), AT(), ha, acc_units=False)
            else:
                label(c, txt, W / 2, 168, 38, ha * 0.78, CREAM, 'c', F4)
        for i in range(32):
            r, k = divmod(i, cols)
            lit = eo(pr(t, t_lit + 0.6 * (k + r * 0.7) / cols, 0.5))
            helmet(c, X0 + k * cw, Y0 + r * ch, s, a, lit)
        if ghost is not None:
            g = eo(pr(t, ghost, 0.5))
            helmet(c, X0 + 8 * cw - 6, Y0 + 3 * ch, s, a * g, 0, True)
        swap_line(c, t, lines, Y0 + 3 * ch + 110, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the seating ring: who owns a team ----------
RCX, RCY = 640, 520
RO, RI = (470, 330), (275, 150)


def _wedge(d0, d1):
    p = skia.Path()
    n = max(2, int(abs(d1 - d0) / 3))
    for k in range(n + 1):
        th = math.radians(lerp(d0, d1, k / n))
        pt = (RCX + RO[0] * math.cos(th), RCY + RO[1] * math.sin(th))
        p.moveTo(*pt) if k == 0 else p.lineTo(*pt)
    for k in range(n + 1):
        th = math.radians(lerp(d1, d0, k / n))
        p.lineTo(RCX + RI[0] * math.cos(th), RCY + RI[1] * math.sin(th))
    p.close()
    return p


def _rim(deg, f=1.0):
    th = math.radians(deg)
    return RCX + RO[0] * f * math.cos(th), RCY + RO[1] * f * math.sin(th)


def ring_scene(t0, lead=None, owners=None, debt=None, pe=None, firms=(), novote=None, head=None, lines=(), caps=(), name='ring'):
    """a stadium's seating seen from above; the ring is the whole team. lead: t the 30% the lead owner must hold;
    owners: (t, text) a bracket under the whole ring; debt: (t, label, value) a small lit board; pe: t the 10%
    private equity may hold; firms: [(t, plain name)]; novote: [(t, text)] lines replacing the firms."""
    L0, L1 = -100, 8
    Q0, Q1 = 30, 66
    LX = 1240

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        sp = P('#000000', 0.5 * a)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 30))
        c.drawOval(skia.Rect.MakeLTRB(RCX - RO[0], RCY - RO[1] + 22, RCX + RO[0], RCY + RO[1] + 22), sp)
        c.drawPath(_wedge(0, 360), P(PAN2, a))
        ul = eo(pr(t, lead, 0.8)) if lead is not None else 0.0
        if ul > 0:
            c.drawPath(_wedge(L0, lerp(L0, L1, ul)), P(A(), 0.95 * a))
        up = eo(pr(t, pe, 0.7)) if pe is not None else 0.0
        if up > 0:
            c.drawPath(_wedge(Q0, lerp(Q0, Q1, up)), P(CREAM, 0.9 * a))
        for k in range(40):
            th = math.radians(k * 9 + 4)
            c.drawLine(RCX + RI[0] * math.cos(th), RCY + RI[1] * math.sin(th), RCX + RO[0] * math.cos(th), RCY + RO[1] * math.sin(th), P(INKD, 0.55 * a, stroke=4))
        mid = skia.Path(); mid.addOval(skia.Rect.MakeLTRB(RCX - 372, RCY - 240, RCX + 372, RCY + 240))
        c.drawPath(mid, P(INKD, 0.5 * a, stroke=5))
        # the field
        fw, fh = 330, 160
        c.drawRoundRect(skia.Rect.MakeXYWH(RCX - fw / 2 - 10, RCY - fh / 2 - 10, fw + 20, fh + 20), 8, 8, P(TURF_D, a))
        c.drawRect(skia.Rect.MakeXYWH(RCX - fw / 2, RCY - fh / 2, fw, fh), P(TURF, a))
        for k in range(1, 12):
            c.drawRect(skia.Rect.MakeXYWH(RCX - fw / 2 + k * fw / 12 - 1.5, RCY - fh / 2, 3, fh), P(CREAM, (0.7 if k in (1, 11) else 0.35) * a))
        c.drawRect(skia.Rect.MakeXYWH(RCX - fw / 2, RCY - fh / 2, fw, fh), P(CREAM, 0.6 * a, stroke=3))
        if ul > 0:
            la = eo(pr(t, lead + 0.3, 0.5)) * a
            ax, ay = _rim((L0 + L1) / 2 + 8, 1.0)
            c.drawLine(ax, ay, LX - 26, 262, P(AT(), 0.7 * la, stroke=3))
            c.drawCircle(ax, ay, 7, P(AT(), la))
            label(c, 'the lead owner must hold', LX, 222, 38, 0.85 * la, CREAM, 'l', F5)
            label(c, 'at least 30%', LX, 322, 96, la, AT(), 'l', F7)
        if owners:
            oa = eo(pr(t, owners[0], 0.5)) * a
            if oa > 0:
                by = RCY + RO[1] + 44
                c.drawRoundRect(skia.Rect.MakeXYWH(RCX - RO[0], by, 2 * RO[0], 5), 2, 2, P(CREAM, 0.7 * oa))
                for ex in (RCX - RO[0], RCX + RO[0] - 5):
                    c.drawRect(skia.Rect.MakeXYWH(ex, by - 11, 5, 16), P(CREAM, 0.7 * oa))
                label(c, owners[1], RCX, by + 56, 40, 0.9 * oa, CREAM, 'c', F5)
        if debt:
            da = eo(pr(t, debt[0], 0.5)) * a
            if da > 0:
                panel(c, LX, 440, 560, 250, 20, da)
                label(c, debt[1], LX + 34, 496, 34, 0.8 * da, CREAM, 'l', F5)
                glass(c, LX + 28, 522, 504, 140, 12, da)
                wv = tnum(None, debt[2], 0, 0, 104, CREAM)
                lit_text(c, debt[2], LX + 280 + wv / 2, 630, 104, da)
        if up > 0:
            la = eo(pr(t, pe + 0.3, 0.5)) * a
            ax, ay = _rim((Q0 + Q1) / 2, 1.0)
            c.drawLine(ax, ay, LX - 26, 560, P(CREAM, 0.7 * la, stroke=3))
            c.drawCircle(ax, ay, 7, P(CREAM, la))
            label(c, 'private equity funds: up to', LX, 520, 38, 0.85 * la, CREAM, 'l', F5)
            label(c, '10%', LX, 620, 96, la, CREAM, 'l', F7)
            nv = eo(pr(t, novote[0][0] - 0.1, 0.3)) if novote else 0.0
            for i, (tf, nm) in enumerate(firms):
                fa = eo(pr(t, tf, 0.4)) * (1 - nv)
                label(c, nm, LX, 700 + i * 50 + 8 * (1 - eo(pr(t, tf, 0.4))), 38, 0.88 * fa * a, CREAM, 'l', F5)
            for i, (tf, nm) in enumerate(novote or ()):
                fa = eo(pr(t, tf, 0.4))
                last = i == len(novote) - 1
                label(c, nm, LX, 700 + i * 54 + 8 * (1 - fa), 40, fa * a * (1.0 if last else 0.85), AT() if last else CREAM, 'l', F6 if last else F5)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the Packers' stock certificate ----------
def cert_scene(t0, counter=None, head=None, terms=(), mark=None, lines=(), caps=(), name='cert'):
    """head: (text before, text after, t) around the counting figure; terms: [(t, text)] the lines printed on the
    certificate; mark: (index, t) the marker sweeps one of them."""
    X, Y, Wd_, Ht = 400, 220, 1120, 580

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            ha = eo(pr(t, head[2], 0.45))
            s, sfull, tb = phase_text(counter, t)
            wv = tnum(None, sfull or counter[0][4](counter[0][3]), 0, 0, 78, CREAM)
            w1, w2 = tw(head[0], F4, 38), tw(head[1], F4, 38)
            x = W / 2 - (w1 + wv + w2 + 48) / 2
            label(c, head[0], x, 150, 38, 0.78 * ha, CREAM, 'l', F4)
            if s is not None:
                tnum(c, s, x + w1 + 24 + wv, 160, 78 * settle(t, tb), AT(), ha, acc_units=False)
            label(c, head[1], x + w1 + wv + 48, 150, 38, 0.78 * ha, CREAM, 'l', F4)
        y = Y + 16 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        shadow(c, X, y, Wd_, Ht, 10, 1.0, 30)
        c.drawRoundRect(skia.Rect.MakeXYWH(X, y, Wd_, Ht), 10, 10, P(PAPER_K))
        c.drawRect(skia.Rect.MakeXYWH(X + 26, y + 26, Wd_ - 52, Ht - 52), P(A(), 0.9, stroke=12, join='miter'))
        c.drawRect(skia.Rect.MakeXYWH(X + 46, y + 46, Wd_ - 92, Ht - 92), P(INK, 0.35, stroke=2, join='miter'))
        for (qx, qy) in ((X + 26, y + 26), (X + Wd_ - 26, y + 26), (X + 26, y + Ht - 26), (X + Wd_ - 26, y + Ht - 26)):
            c.drawRect(skia.Rect.MakeXYWH(qx - 17, qy - 17, 34, 34), P(A()))
            c.drawRect(skia.Rect.MakeXYWH(qx - 7, qy - 7, 14, 14), P(PAPER_K))
        text(c, 'Green Bay Packers, Inc.', W / 2, y + 138, F7, 58, INK, 'c', 0.95)
        text(c, 'COMMON STOCK  ·  ONE SHARE', W / 2, y + 188, F5, 24, INK, 'c', 0.55, track=4)
        c.drawRect(skia.Rect.MakeXYWH(W / 2 - 150, y + 214, 300, 2.5), P(INK, 0.3))
        for i, (tt, txt) in enumerate(terms):
            ta_ = eo(pr(t, tt, 0.45))
            if ta_ <= 0:
                continue
            yy = y + 292 + i * 70
            hot = mark is not None and mark[0] == i
            u = eio(pr(t, mark[1], 0.7)) if hot else 0.0
            wt = tw(txt, F6, 46)
            if u > 0:
                marker(c, W / 2 - wt / 2 - 14, yy - 42, wt + 28, 56, u)
            text(c, txt, W / 2, yy, F6, 46, mix(INK, Hs.ON_ACC, u), 'c', 0.92 * ta_)
        for sx in (X + 150, X + Wd_ - 430):
            sg = skia.Path(); sy = y + Ht - 96
            sg.moveTo(sx + 20, sy)
            sg.cubicTo(sx + 60, sy - 46, sx + 80, sy + 22, sx + 120, sy - 18)
            sg.cubicTo(sx + 150, sy - 44, sx + 170, sy + 14, sx + 240, sy - 10)
            c.drawPath(sg, P(INK, 0.6, stroke=3))
            c.drawRect(skia.Rect.MakeXYWH(sx, sy + 14, 280, 2.5), P(INK, 0.3))
        c.restore()
        swap_line(c, t, lines, Y + Ht + 100, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the tax form ----------
def tax_scene(t0, title, note_, rows, years=None, mark=None, head=None, lines=(), caps=(), name='taxform'):
    """a paper tax form. rows: [(t, label, value text)] numbered lines with a value box; years: (t0, t1, n) small
    year boxes filling along the foot; mark: t the marker sweeps the last row."""
    X, Y, Wd_ = 360, 150, 1200
    n = len(rows)
    Ht = 150 + n * 100 + (150 if years else 30)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        y = Y + 16 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        shadow(c, X, y, Wd_, Ht, 14, 1.0, 30)
        rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(X, y, Wd_, Ht), 14, 14)
        c.drawRRect(rr, P(PAPER_K))
        c.save(); c.clipRRect(rr, True)
        c.drawRect(skia.Rect.MakeXYWH(X, y, Wd_, 104), P(PAPER_D))
        c.restore()
        c.drawRect(skia.Rect.MakeXYWH(X, y + 102, Wd_, 3), P(INK, 0.5))
        text(c, title, X + 60, y + 66, F7, 36, INK, 'l', 0.9)
        text(c, note_, X + Wd_ - 60, y + 64, F4, 26, INK, 'r', 0.55)
        for i, (tr, lab, val) in enumerate(rows):
            ra = eo(pr(t, tr, 0.45))
            yy = y + 150 + i * 100
            c.drawRoundRect(skia.Rect.MakeXYWH(X + 60, yy, 52, 52), 6, 6, P(INK, 0.85))
            text(c, str(i + 1), X + 86, yy + 37, F7, 30, PAPER_K, 'c', 1.0)
            c.drawRect(skia.Rect.MakeXYWH(X + 60, yy + 76, Wd_ - 120, 2), P(INK, 0.16))
            if ra <= 0:
                continue
            last = i == n - 1
            u = eio(pr(t, mark, 0.8)) if (last and mark is not None) else 0.0
            bw = 430
            bx = X + Wd_ - 60 - bw
            c.drawRoundRect(skia.Rect.MakeXYWH(bx, yy - 8, bw, 68), 6, 6, P('#FFFFFF', 0.5 * ra))
            if u > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, yy - 8, bw * u, 68), 6, 6, P(A(), 0.96))
            c.drawRoundRect(skia.Rect.MakeXYWH(bx, yy - 8, bw, 68), 6, 6, P(INK, 0.4 * ra, stroke=2))
            text(c, lab, X + 136, yy + 38, F5, 36, INK, 'l', 0.9 * ra)
            text(c, val, bx + bw - 22, yy + 43, F7, 46, mix(INK, Hs.ON_ACC, u), 'r', ra)
        if years:
            ya, yb, ny = years
            yy = y + 150 + n * 100 + 26
            bw, gp = 56, 14
            x0 = X + Wd_ / 2 - (ny * bw + (ny - 1) * gp) / 2
            for k in range(ny):
                u = eo(pr(t, ya + (yb - ya) * k / ny, 0.3))
                c.drawRoundRect(skia.Rect.MakeXYWH(x0 + k * (bw + gp), yy, bw, 44), 5, 5, P(INK, 0.12))
                if u > 0:
                    c.drawRoundRect(skia.Rect.MakeXYWH(x0 + k * (bw + gp), yy, bw, 44), 5, 5, P(A(), 0.95 * u))
                text(c, str(k + 1), x0 + k * (bw + gp) + bw / 2, yy + 78, F5, 22, INK, 'c', 0.5)
        c.restore()
        swap_line(c, t, lines, Y + Ht + 96, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the stands, 2020 ----------
def stands_scene(t0, t_empty, wins, head=None, lines=(), caps=(), keep=(7, 31, 58, 86), name='stands'):
    """a block of seats under a small scoreboard. At t_empty the seats go dark, all but a few.
    wins: [(label, [(ta, tb, v0, v1, fmt, acc?)])] the board's two windows."""
    cols, rows_ = 20, 5
    pitch, sw = 74, 60
    aisle = 60
    X0 = W / 2 - (cols * pitch + aisle) / 2
    Y0 = 436
    PXb, PYb, PWb, PHb = 360, 150, 1200, 210

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        panel(c, PXb, PYb, PWb, PHb, 22, a)
        nw = len(wins)
        ww = (PWb - 56 - 20 * (nw - 1)) / nw
        for k, (lab, cell) in enumerate(wins):
            gx = PXb + 28 + k * (ww + 20)
            glass(c, gx, PYb + 28, ww, PHb - 56, 14, a)
            s, sfull, tb = phase_text(cell, t)
            if s is None:
                continue
            fa = a * eo(pr(t, cell[0][0] - 0.3, 0.3))
            label(c, lab, gx + 30, PYb + 74, 30, 0.7 * fa, CREAM, 'l', F5)
            p = cur_phase(cell, t)
            widest = max((q[4](q[3]) for q in cell), key=lambda q: tnum(None, q, 0, 0, 100, CREAM))
            sz = fit(widest, 96, ww - 60, 50, 4) * settle(t, tb)
            if len(p) > 5 and p[5]:
                lit_text(c, s, gx + ww - 30, PYb + PHb - 52, sz, fa)
            else:
                tnum(c, s, gx + ww - 30, PYb + PHb - 52, sz, CREAM, fa, acc_units=False)
        # rail
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 - 20, Y0 - 34, cols * pitch + aisle + 40, 10), 5, 5, P(PAN2, a))
        for r in range(rows_):
            yy = Y0 + r * 92
            c.drawRoundRect(skia.Rect.MakeXYWH(X0 - 20, yy + 70, cols * pitch + aisle + 40, 12), 4, 4, P(PAN, a))
            for k in range(cols):
                i = r * cols + k
                x = X0 + k * pitch + (aisle if k >= cols // 2 else 0) + (pitch - sw) / 2
                d = eo(pr(t, t_empty + 0.9 * (k / cols) + 0.12 * r, 0.6)) if i not in keep else 0.0
                col_ = mix(CREAM, '#3A332B', d)
                al = a * (0.88 - 0.25 * d)
                c.drawRoundRect(skia.Rect.MakeXYWH(x, yy, sw, 50), 12, 12, P(col_, al))
                c.drawRoundRect(skia.Rect.MakeXYWH(x - 2, yy + 54, sw + 4, 14), 5, 5, P(col_, al))
            ax = X0 + (cols // 2) * pitch + 8
            for q in range(3):
                c.drawRoundRect(skia.Rect.MakeXYWH(ax, yy + 16 + q * 26, aisle - 16, 8), 3, 3, P(PAN2, a))
        swap_line(c, t, lines, 950, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
