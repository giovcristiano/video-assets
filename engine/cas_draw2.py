"""The Economics of Owning a Casino: drawings, part two. The roll of chips cut into shares, one chip from above with a
slice of it lit, the hotel tower (who owns it, how full it is, what it costs), three towers and their landlord, the
comp slip and the room key, the lease, the floor of machines, the closed days, and the phone."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, tail
from nt_kit import tnum, fit, cur_phase, fig_value
from cas_draw import swap_line, R_, soft, felt, chip_top, chip_side, cabinet, CH_CR, CH_DK, WARM, PRINT
from sub_draw import SERIF

GREY = '#7A7166'


# ---------- a roll of a hundred chips, cut into shares ----------
def _roll(c, x, y, L, Hh, a, colour, n=100, dyf=None):
    """a hundred chips on their edges in a tray. colour(i) -> (hex, alpha); dyf(i) -> a vertical offset"""
    c.drawRoundRect(R_(x - 34, y + Hh * 0.5, L + 68, Hh * 0.5 + 44), 22, 22, P(PAN2, a))
    c.drawRoundRect(R_(x - 33, y + Hh * 0.5 + 1, L + 66, Hh * 0.5 + 42), 22, 22, P(EDGE, 0.12 * a, stroke=2))
    c.drawRoundRect(R_(x - 14, y + Hh - 6, L + 28, 26), 10, 10, P('#0B0908', 0.6 * a))
    w = L / n
    for i in range(n):
        colr, al = colour(i)
        yy = y + (dyf(i) if dyf else 0)
        c.drawRoundRect(R_(x + i * w + 1, yy, w - 2, Hh), 5, 5, P(colr, al * a))
        c.drawRect(R_(x + i * w + 1, yy + Hh * 0.2, w - 2, Hh * 0.09), P('#FFFFFF', 0.16 * al * a))
        c.drawRect(R_(x + i * w + 1, yy + Hh * 0.78, w - 2, Hh * 0.22 - 4), P('#000000', 0.22 * al * a))
        if i % 3 == 0:
            c.drawRect(R_(x + i * w + 3, yy + Hh * 0.46, w - 6, Hh * 0.1), P('#000000', 0.25 * al * a))


def roll_scene(t0, segs, head=None, pulse=None, whole=None, lines=(), caps=(), total=100.0, L=1440, Hh=210, y0=480, name='roll'):
    """segs: [(size, label, value text, t_in, style)] style 'acc' | 'dim' | 'you'. Each share gets a bracket above the
    roll with its value and label; narrow neighbours sit at two heights. pulse: (segment, t) one share outlined."""
    X0 = W / 2 - L / 2
    bounds = []
    cum = 0.0
    for s in segs:
        bounds.append((cum, cum + s[0]))
        cum += s[0]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)

        def colour(i):
            pos = (i + 0.5) / 100 * total
            for j, ((b0, b1), sg) in enumerate(zip(bounds, segs)):
                if b0 <= pos < b1:
                    u = eo(pr(t, sg[3] + 0.5 * (pos - b0) / max(b1 - b0, 1e-6), 0.4))
                    tgt = A() if sg[4] == 'acc' else (CH_CR if sg[4] == 'you' else ('#8A8072' if j % 2 else '#6B6256'))
                    return mix(CH_DK, tgt, u), 1.0
            return CH_DK, 1.0
        _roll(c, X0, y0, L, Hh, a, colour)
        for j, ((b0, b1), (sz, lab, val, ti, style)) in enumerate(zip(bounds, segs)):
            u = eo(pr(t, ti, 0.6))
            if u <= 0 or not (lab or val):
                continue
            x0, x1 = X0 + b0 / total * L, X0 + b1 / total * L
            hi = (j % 2 == 1) and (x1 - x0) < 330
            by = y0 - 34
            ly = by - (150 if hi else 40)
            col_ = AT() if style == 'acc' else CREAM
            c.drawRoundRect(R_(x0 + 8, by, max((x1 - x0 - 16) * u, 2), 5), 2, 2, P(col_, 0.8 * u))
            xm = (x0 + x1) / 2
            if hi:
                c.drawRect(R_(xm - 1.5, ly + 16, 3, by - ly - 16), P(col_, 0.5 * u))
            label(c, lab, xm, ly, 34, u * (0.95 if style != 'dim' else 0.8), col_, 'c', F5)
            label(c, val, xm, ly - 46, 54, u, col_, 'c', F7)
        if pulse:
            up = pr(t, pulse[1], 1.6)
            if 0 < up < 1:
                b0, b1 = bounds[pulse[0]]
                c.drawRoundRect(R_(X0 + b0 / total * L - 6, y0 - 12, (b1 - b0) / total * L + 12, Hh + 24), 12, 12, P(CREAM, math.sin(math.pi * up), stroke=7))
        if whole:
            uw = eio(pr(t, whole[0], 0.8))
            if uw > 0:
                c.drawRoundRect(R_(X0 + 8, y0 + Hh + 66, (L - 16) * uw, 5), 2, 2, P(CREAM, 0.8))
                wa_ = eo(pr(t, whole[0] + 0.3, 0.5))
                wv, wl = tw(whole[1], F7, 54), tw(whole[2], F5, 36)
                x = W / 2 - (wv + 22 + wl) / 2
                label(c, whole[1], x, y0 + Hh + 134, 54, wa_, CREAM, 'l', F7)
                label(c, whole[2], x + wv + 22, y0 + Hh + 130, 36, 0.85 * wa_, CREAM, 'l', F5)
        swap_line(c, t, lines, y0 + Hh + (236 if whole else 150))
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def comps_roll_scene(t0, n_with, n_without, t_a, t_b, texts, head=None, lines=(), caps=(), L=1440, Hh=210, y0=450, name='compsroll'):
    """the same roll: with the comps counted the gambling share is n_with chips; take them out and it is n_without.
    texts: (label with, label without, label for the chips handed back)"""
    X0 = W / 2 - L / 2

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        ua = eo(pr(t, t_a, 0.6))
        ub = eio(pr(t, t_b, 0.9))

        def colour(i):
            if i < n_without:
                return mix(CH_DK, A(), ua), 1.0
            if i < n_with:
                return mix(mix(CH_DK, A(), ua), CH_CR, ub), 1.0
            return '#6B6256', 1.0

        def dyf(i):
            return 250 * ub if n_without <= i < n_with else 0
        # the slip the comps land on
        if ub > 0:
            xa, xb = X0 + n_without / 100 * L, X0 + n_with / 100 * L
            c.drawRoundRect(R_(xa - 26, y0 + 250 + Hh - 18, xb - xa + 52, 40), 10, 10, P('#F3EEE4', ub))
        _roll(c, X0, y0, L, Hh, a, colour, dyf=dyf)
        by = y0 - 34
        w_ = L / 100
        if ua > 0:
            n_ = lerp(n_with, n_without, ub)
            c.drawRoundRect(R_(X0 + 8, by, max((n_ * w_ - 16) * ua, 2), 5), 2, 2, P(AT(), 0.85 * ua))
            la = ua * (1 - eo(pr(t, t_b - 0.1, 0.35)))
            label(c, texts[0], X0 + 4, by - 40, 46, la, CREAM, 'l', F6)
            lb = eo(pr(t, t_b + 0.4, 0.5))
            label(c, texts[1], X0 + 4, by - 40, 46, lb, CREAM, 'l', F6)
        if ub > 0:
            xm = X0 + (n_without + n_with) / 200 * L
            label(c, texts[2], xm + (n_with - n_without) / 200 * L + 60, y0 + 250 + Hh / 2 + 12, 40, eo(pr(t, t_b + 0.6, 0.5)), CREAM, 'l', F5)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- one chip from above: a slice of every dollar ----------
def chip_scene(t0, wedges, fig=None, words=(), inlay='$1', head=None, lines=(), caps=(), name='chip'):
    """a single chip seen from above, standing for one dollar taken in; part of its rim lights in the accent.
    wedges: [(t, share 0..1)] the lit share over time; fig: (phases, [(t, 'text|second line')]) the figure beside it;
    words: [(t, text)] used instead of a counting figure (a share said in words)."""
    CX, CY, R = 560, 560, 330
    FXl = 1090

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        sh_ = 0.0
        for (tw_, s) in wedges:
            if t >= tw_:
                sh_ = lerp(sh_, s, eio(pr(t, tw_, 0.9)))
        sp = P('#000000', 0.55 * a)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 30))
        c.drawCircle(CX, CY + 22, R, sp)
        c.drawCircle(CX, CY, R, P('#4A4136', a))
        ov = skia.Rect.MakeLTRB(CX - R * 0.8, CY - R * 0.8, CX + R * 0.8, CY + R * 0.8)
        for k in range(8):
            c.drawArc(ov, k * 45 + 13.5, 18, False, P('#7D7263', 0.9 * a, stroke=R * 0.4, cap='butt'))
        if sh_ > 0:
            sw = max(360 * sh_, 2.2)
            g = P(A(), 0.5 * a, stroke=R * 0.4, cap='butt')
            g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
            c.drawArc(ov, -90, sw, False, g)
            c.drawArc(ov, -90, sw, False, P(A(), a, stroke=R * 0.4, cap='butt'))
        c.drawCircle(CX, CY, R - 1, P(EDGE, 0.16 * a, stroke=2))
        c.drawCircle(CX, CY, R * 0.6, P(PAN, a))
        c.drawCircle(CX, CY, R * 0.6, P('#0B0908', 0.7 * a, stroke=4))
        c.drawCircle(CX, CY, R * 0.52, P(EDGE, 0.2 * a, stroke=2))
        text(c, inlay, CX, CY + 52, F7, 150, CREAM, 'c', 0.9 * a)
        # the leader from the lit slice to the words beside it
        show = (fig and t >= fig[0][0][0] - 0.15) or (words and t >= words[0][0])
        if show and sh_ > 0:
            ta_ = fig[0][0][0] - 0.15 if fig else words[0][0]
            fa = eo(pr(t, ta_, 0.4))
            an = math.radians(-90 + max(360 * sh_, 2.2) / 2)
            px, py = CX + math.cos(an) * (R + 12), CY + math.sin(an) * (R + 12)
            ex, ey = FXl - 34, 392
            c.drawLine(px, py, ex, ey, P(AT(), 0.7 * fa, stroke=3))
            c.drawCircle(px, py, 7, P(AT(), fa))
        if fig and t >= fig[0][0][0] - 0.15:
            phases, fl = fig
            s, sfull, tb = fig_value(phases, t)
            fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
            size = fit(sfull, 180, 700, 110)
            wv = tnum(None, sfull, 0, 0, size, CREAM)
            tnum(c, s, FXl + wv, 440, size * settle(t, tb), CREAM, fa)
            for i, (tl, txt) in enumerate(fl):
                la = eo(pr(t, tl, 0.5))
                if i + 1 < len(fl):
                    la *= 1 - eo(pr(t, fl[i + 1][0] - 0.3, 0.28))
                if la > 0:
                    for j, part in enumerate(txt.split('|')):
                        label(c, part, FXl + 6, 520 + j * 54, 42, 0.82 * la, CREAM, 'l', F4)
        for i, (tl, txt) in enumerate(words):
            la = eo(pr(t, tl, 0.5))
            if i + 1 < len(words):
                la *= 1 - eo(pr(t, words[i + 1][0] - 0.3, 0.28))
            if la > 0:
                parts = txt.split('|')
                label(c, parts[0], FXl, 420, 84, la, AT(), 'l', F7)
                for j, part in enumerate(parts[1:]):
                    label(c, part, FXl + 6, 500 + j * 54, 42, 0.82 * la, CREAM, 'l', F4)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the hotel tower ----------
def _lit(i, j):
    return ((i * 7 + j * 13 + (i * j) % 5) % 10)


def tower(c, cx, base, a, s=1.0, share=None, wins=0.72, win_u=1.0, glow=0.0, half=False):
    """a resort from the road: the low casino podium with its entrance, and the hotel slab above it. No sign, no name.
    share: fill the slab from the bottom to this fraction in the accent; wins: the fraction of windows lit."""
    if a <= 0:
        return
    pw, ph, tw_, th = 640 * s, 100 * s, 300 * s, 600 * s
    top = base - ph - th
    if glow > 0:
        g = P(A(), 0.3 * glow * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 50 * s))
        c.drawRect(R_(cx - tw_ / 2, top, tw_, th), g)
    soft(c, R_(cx - tw_ / 2, top, tw_, th + ph), 10 * s, a, 24 * s, 10 * s, 0.45)
    # slab
    c.drawRoundRect(R_(cx - tw_ / 2, top, tw_, th + 8), 10 * s, 10 * s, P(PAN, a))
    c.drawRoundRect(R_(cx - tw_ / 2 - 10 * s, top - 14 * s, tw_ + 20 * s, 22 * s), 6 * s, 6 * s, P(PAN2, a))
    if share is not None and share > 0:
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R_(cx - tw_ / 2, top, tw_, th + 8), 10 * s, 10 * s), True)
        c.drawRect(R_(cx - tw_ / 2, top + th * (1 - share), tw_, th * share + 8), P(A(), 0.92 * a))
        c.restore()
    cols, rows = 10, 24
    cw, chh = tw_ / (cols + 0.6), th / (rows + 0.6)
    nl = wins * cols * rows
    for j in range(rows):
        for i in range(cols):
            x = cx - tw_ / 2 + cw * (0.3 + i) + cw * 0.15
            y = top + chh * (0.4 + j) + chh * 0.2
            infill = share is not None and (rows - 1 - j + 0.5) / rows < share
            if infill:
                c.drawRect(R_(x, y, cw * 0.7, chh * 0.55), P('#3A0D0D', 0.55 * a))
                continue
            rank = (_lit(i, j) * 24 + (j * 10 + i) % 24)
            on = rank < nl * win_u
            c.drawRect(R_(x, y, cw * 0.7, chh * 0.55), P(WARM if on else '#0E0C0A', (0.85 if on else 0.9) * a))
    c.drawRoundRect(R_(cx - tw_ / 2 + 1, top + 1, tw_ - 2, th + 6), 10 * s, 10 * s, P(EDGE, 0.14 * a, stroke=2))
    if half:
        d = P(CREAM, 0.9 * a, stroke=3)
        d.setPathEffect(skia.DashPathEffect.Make([12, 9], 0))
        c.drawLine(cx - tw_ / 2 - 26 * s, top + th / 2, cx + tw_ / 2 + 26 * s, top + th / 2, d)
    # podium: the casino
    c.drawRoundRect(R_(cx - pw / 2, base - ph, pw, ph), 12 * s, 12 * s, P(PAN2, a))
    c.drawRoundRect(R_(cx - pw / 2 + 1, base - ph + 1, pw - 2, ph - 2), 12 * s, 12 * s, P(EDGE, 0.12 * a, stroke=2))
    c.drawRect(R_(cx - pw / 2 + 24 * s, base - ph + 22 * s, pw - 48 * s, 12 * s), P(WARM, 0.5 * a))
    c.drawRoundRect(R_(cx - 110 * s, base - 62 * s, 220 * s, 62 * s), 6 * s, 6 * s, P(WARM, 0.75 * a))
    for k in (-1, 0, 1):
        c.drawRect(R_(cx + k * 55 * s - 2 * s, base - 62 * s, 4 * s, 62 * s), P(PAN2, a))
    c.drawRoundRect(R_(cx - 150 * s, base - 80 * s, 300 * s, 16 * s), 6 * s, 6 * s, P('#4A4136', a))
    c.drawRoundRect(R_(cx - pw / 2 - 60 * s, base, pw + 120 * s, 7), 3, 3, P(EDGE, 0.28 * a))


def sold_sign(c, x, base, a, u):
    """the estate agent's board on its post: SOLD"""
    if a <= 0 or u <= 0:
        return
    c.drawRect(R_(x - 6, base - 210, 12, 210), P('#5A4E40', a * u))
    c.save()
    c.translate(0, -18 * (1 - u))
    c.drawRoundRect(R_(x - 84, base - 230, 168, 92), 10, 10, P('#000000', 0.35 * a * u))
    c.drawRoundRect(R_(x - 88, base - 240, 176, 92), 10, 10, P(A(), a * u))
    text(c, 'SOLD', x, base - 176, F7, 50, Hs.ON_ACC, 'c', a * u, 3)
    c.restore()


def keycard(c, x, y, a, w=520, h=320):
    """a hotel room key card: stripe, a printed arrow, nothing else"""
    if a <= 0:
        return
    soft(c, R_(x, y, w, h), 26, a)
    c.drawRoundRect(R_(x, y, w, h), 26, 26, P('#E9E2D4', a))
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R_(x, y, w, h), 26, 26), True)
    c.drawRect(R_(x, y + 34, w, 46), P('#1B1713', a))
    c.restore()
    c.drawRoundRect(R_(x + 1, y + 1, w - 2, h - 2), 26, 26, P('#000000', 0.12 * a, stroke=2))


def tower_scene(t0, head=None, share=None, fig=None, tags=(), sold=None, meter=(), wins=None, key=None, half=False, textfig=None,
                lines=(), caps=(), cx=500, name='tower'):
    """the resort on the left, its figures on the right.
    share: [(t, fraction, seconds)] the slab fills from the bottom (gambling's share);  fig: (phases, flines) a counting
    figure;  tags: [(t, 'podium'|'slab', text)] labels tied to the casino floor or to the building;  sold: t the board goes
    up;  meter: [(label, t_a, t_b, v0, v1, fmt, accent?)] lit rows on a meter beside the tower (the rent);
    wins: (t, fraction) the windows light up to this share;  key: (t_a, t_b, value, fmt, small line) a room key card with
    a figure;  textfig: [(t, big text, small line)] a figure said in words."""
    CXT, BASE = cx, 890
    FX = 1360

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 78)
        sh_ = None
        if share:
            sh_ = 0.0
            for (ts, fr, dur) in share:
                if t >= ts:
                    sh_ = lerp(sh_, fr, eio(pr(t, ts, dur)))
        wn, wu = 0.72, 1.0
        if wins:
            wn, wu = wins[1], lerp(0.35, 1.0, eo(pr(t, wins[0], 1.4)))
        tower(c, CXT, BASE, a, 1.0, sh_, wn, wu, half=half)
        if half:
            label(c, 'half', CXT - 196, 502, 34, 0.8 * a, CREAM, 'r', F5)
        if sold is not None:
            sold_sign(c, CXT - 396, BASE, a, eo(pr(t, sold, 0.5)))
        for (tt, where, txt) in tags:
            u = eo(pr(t, tt, 0.45))
            if u <= 0:
                continue
            if where == 'podium':
                ax, ay, lx, ly = CXT + 322, BASE - 50, CXT + 430, BASE - 150
            else:
                ax, ay, lx, ly = CXT + 152, 420, CXT + 430, 330
            c.drawLine(ax, ay, lx - 22, ly - 14, P(AT(), 0.7 * u, stroke=3))
            c.drawCircle(ax, ay, 7, P(AT(), u))
            parts = txt.split('|')
            label(c, parts[0], lx, ly, 46, u, CREAM, 'l', F6)
            if len(parts) > 1:
                label(c, parts[1], lx, ly + 54, 46, u, AT(), 'l', F7)
        if fig and t >= fig[0][0][0] - 0.15:
            phases, fl = fig
            s, sfull, tb = fig_value(phases, t)
            fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
            size = fit(sfull, 190, 760, 110)
            wv = tnum(None, sfull, 0, 0, size, CREAM)
            tnum(c, s, FX + wv / 2, 480, size * settle(t, tb), CREAM, fa)
            for i, (tl, txt) in enumerate(fl):
                la = eo(pr(t, tl, 0.5))
                if i + 1 < len(fl):
                    la *= 1 - eo(pr(t, fl[i + 1][0] - 0.3, 0.28))
                if la > 0:
                    for j, part in enumerate(txt.split('|')):
                        label(c, part, FX, 560 + j * 52, 40, 0.8 * la, CREAM, 'c', F4)
        if textfig:
            for i, (tl, big, small) in enumerate(textfig):
                la = eo(pr(t, tl, 0.5))
                if i + 1 < len(textfig):
                    la *= 1 - eo(pr(t, textfig[i + 1][0] - 0.3, 0.28))
                if la > 0:
                    size = fit(big, 150, 800, 90)
                    wv = tnum(None, big, 0, 0, size, CREAM)
                    tnum(c, big, FX + wv / 2, 470, size, CREAM, la, acc_units=False)
                    for j, part in enumerate(small.split('|')):
                        label(c, part, FX, 548 + j * 52, 40, 0.8 * la, CREAM, 'c', F4)
        if meter:
            n = len(meter)
            rh, pw = 150, 860
            ph = 40 + n * rh + (n - 1) * 18 + 40
            mx, my = 940, 500 - ph / 2
            ma = eo(pr(t, meter[0][1] - 0.6, 0.45)) if meter[0][1] - 0.6 > t0 else a
            panel(c, mx, my, pw, ph, 26, ma)
            y = my + 40
            for (lab, ta, tb, v0, v1, fmt, *acc) in meter:
                glass(c, mx + 34, y, pw - 68, rh, 14, ma)
                ra = eo(pr(t, ta - 0.35, 0.4))
                label(c, lab, mx + 66, y + rh / 2 + 12, 34, 0.74 * ma * max(0.45, ra), CREAM, 'l', F5)
                if t >= ta - 0.02:
                    u = eo(pr(t, ta, max(tb - ta, 0.01)))
                    sz = fit(fmt(v1), 100, pw - 140 - tw(lab, F5, 34) - 40) * settle(t, tb)
                    tnum(c, fmt(lerp(v0, v1, u)), mx + pw - 62, y + rh / 2 + sz * 0.36, sz, AT() if (acc and acc[0]) else CREAM, ma)
                y += rh + 18
        if key:
            ta, tb, v, fmt, small = key
            ka = eo(pr(t, ta - 0.5, 0.45))
            keycard(c, 1090 + 40 * (1 - ka), 230, ka)
            if t >= ta - 0.02:
                s = fmt(v * eo(pr(t, ta, tb - ta)))
                wv = tnum(None, fmt(v), 0, 0, 150, INK)
                tnum(c, s, 1350 + wv / 2, 462, 150 * settle(t, tb), INK, ka, acc_units=False)
                label(c, small, 1350, 512, 32, 0.7 * ka, INK, 'c', F5)
        if wins and len(wins) > 2:
            ta = wins[0]
            if t >= ta - 0.02:
                fa = eo(pr(t, ta - 0.1, 0.35))
                v = wins[1] * 100 * eo(pr(t, ta, 1.2))
                wv = tnum(None, '89%', 0, 0, 160, CREAM)
                tnum(c, f'{v:.0f}%', 1350 + wv / 2, 760, 160 * settle(t, ta + 1.2), CREAM, fa)
                label(c, wins[2], 1350, 820, 40, 0.8 * fa, CREAM, 'c', F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- three famous buildings, one landlord ----------
def landlord_scene(t0, names, own=None, rents=(), share=None, head=None, lines=(), caps=(), name='landlord'):
    """names: [(t, name)] three towers, named in plain type under each. own: (t, text, accent text) the bracket under
    all three. rents: [(tower index, t_a, t_b, value, fmt, small line)] a figure over a tower. share: (t, text, key)
    a bracket over the first two."""
    XS = (390, 960, 1530)
    BASE, S = 800, 0.6

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        ha = 1 - (eo(pr(t, share[0] - 0.3, 0.3)) if share else 0)
        if head:
            label(c, head[0], W / 2, 84, 34, eo(pr(t, head[1], 0.45)) * 0.72 * ha, CREAM, 'c', F4)
        uo = eio(pr(t, own[0], 0.9)) if own else 0.0
        for (tn, nm), x in zip(names, XS):
            u = eo(pr(t, tn, 0.5))
            tower(c, x, BASE, a, S, glow=uo * 0.6)
            label(c, nm, x, BASE + 60 + 8 * (1 - u), 42, u, CREAM, 'c', F6)
        if own and uo > 0:
            c.drawRoundRect(R_(170, BASE + 92, 1580 * uo, 6), 3, 3, P(AT(), 0.9))
            oa = eo(pr(t, own[0] + 0.5, 0.5))
            wl = tw(own[1], F5, 46) + tw(own[2], F7, 46)
            x = W / 2 - wl / 2
            x += text(c, own[1], x, BASE + 160, F5, 46, CREAM, 'l', oa)
            text(c, own[2], x, BASE + 160, F7, 46, AT(), 'l', oa)
        for (idx, ta, tb, v, fmt, small) in rents:
            if t < ta - 0.15:
                continue
            fa = eo(pr(t, ta - 0.15, 0.35))
            wv = tnum(None, fmt(v), 0, 0, 104, CREAM)
            tnum(c, fmt(v * eo(pr(t, ta, tb - ta))), XS[idx] + wv / 2, 262, 104 * settle(t, tb), CREAM, fa)
            label(c, small, XS[idx], 312, 32, 0.78 * fa, CREAM, 'c', F5)
        if share:
            us = eio(pr(t, share[0], 0.8))
            if us > 0:
                c.drawRoundRect(R_(XS[0] - 250, 146, (XS[1] - XS[0] + 500) * us, 5), 2, 2, P(AT(), 0.9))
                sa = eo(pr(t, share[0] + 0.4, 0.5))
                wl = tw(share[1], F5, 42) + tw(share[2], F7, 42)
                x = (XS[0] + XS[1]) / 2 - wl / 2
                x += text(c, share[1], x, 122, F5, 42, CREAM, 'l', sa)
                text(c, share[2], x, 122, F7, 42, AT(), 'l', sa)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the comp slip and the room key ----------
def comp_scene(t0, items, title_t=None, total=None, key=None, cx=960, head=None, lines=(), caps=(), name='comp'):
    """a comp slip from the pit: each free thing is written on it at no charge. items: [(t, text)];
    total: (t_a, t_b, value, fmt, label) the figure at the foot of the slip; key: (t_a, t_b, value, fmt, small line)
    a room key card beside it."""
    SW, SH = 640, 790
    Y = 120

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 78)
        x = cx - SW / 2
        y = Y + 16 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        soft(c, R_(x, y, SW, SH), 8, 1.0, 30, 22, 0.55)
        c.drawRect(R_(x, y, SW, SH), P('#F3EEE4'))
        for k in range(17):                      # the torn edges, top and bottom
            ex = x + 20 + k * (SW - 40) / 16
            c.drawCircle(ex, y, 13, P('#14110E'))
            c.drawCircle(ex, y + SH, 13, P('#14110E'))
        ta_ = eo(pr(t, title_t, 0.45)) if title_t is not None else 1.0
        text(c, 'COMPLIMENTARY', cx, y + 110, F7, 48, INK, 'c', 0.9 * ta_, 5)
        c.drawRect(R_(x + 56, y + 142, SW - 112, 3), P(INK, 0.3))
        for i, (ti, txt) in enumerate(items):
            u = eo(pr(t, ti, 0.4))
            yy = y + 236 + i * 92 + 8 * (1 - u)
            text(c, txt, x + 60, yy, F5, 46, INK, 'l', u)
            text(c, '$0.00', x + SW - 60, yy, F6, 46, INK, 'r', u)
        c.drawRect(R_(x + 56, y + 236 + (len(items) - 1) * 92 + 48, SW - 112, 3), P(INK, 0.3))
        if total and t >= total[0] - 0.4:
            ta, tb, v, fmt, lab = total
            fa = eo(pr(t, ta - 0.4, 0.4))
            for j, part in enumerate(lab.split('|')):
                text(c, part, cx, y + 540 + j * 40, F5, 30, GREY, 'c', fa)
            if t >= ta - 0.02:
                wv = tnum(None, fmt(v), 0, 0, 124, INK)
                tnum(c, fmt(v * eo(pr(t, ta, tb - ta))), cx + wv / 2, y + 716, 124 * settle(t, tb), INK, fa, acc_units=False)
        c.restore()
        if key:
            ta, tb, v, fmt, small = key
            ka = eo(pr(t, ta - 0.6, 0.45))
            kx = cx + SW / 2 + 110 + 40 * (1 - ka)
            keycard(c, kx, 330, ka, 560, 340)
            if t >= ta - 0.02:
                wv = tnum(None, fmt(v), 0, 0, 150, INK)
                tnum(c, fmt(v * eo(pr(t, ta, tb - ta))), kx + 280 + wv / 2, 580, 150 * settle(t, tb), INK, ka, acc_units=False)
            for j, part in enumerate(small.split('|')):
                label(c, part, kx + 280, 740 + j * 50, 40, 0.82 * ka * eo(pr(t, ta + 0.2, 0.5)), CREAM, 'c', F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the lease ----------
def lease_scene(t0, outlet, date, lines_, key_line, key, t_mark, bills, bills_head=(None, 'the tenant pays'), size=58, name='lease'):
    """a page of the lease: the filing's own sentence with the marker on its key words, then the tenant's bills, ticked
    one after another. bills: [(t, text)]"""
    PW, PH_ = 1240, 830
    X, Y = W / 2 - PW / 2, 120

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        y = Y + 18 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        soft(c, R_(X, y, PW, PH_), 20, 1.0, 34, 26, 0.55)
        c.drawRoundRect(R_(X, y, PW, PH_), 20, 20, P(PAPER))
        text(c, outlet, X + 90, y + 84, F6, 30, INK, 'l', 0.8)
        text(c, date, X + PW - 90, y + 84, F4, 28, INK, 'r', 0.55)
        c.drawLine(X + 90, y + 110, X + PW - 90, y + 110, P(INK, 0.18, stroke=2))
        ys = [y + 196 + i * size * 1.24 for i in range(len(lines_))]
        ln = lines_[key_line]
        kx = X + 90 + tw(ln[:ln.index(key)], SERIF, size)
        u = eio(pr(t, t_mark, 0.8))
        if u > 0:
            c.drawRoundRect(R_(kx - 10, ys[key_line] - size * 0.80, (tw(key, SERIF, size) + 20) * u, size * 1.04), 7, 7, P(A(), 0.5))
        for s, yy in zip(lines_, ys):
            text(c, s, X + 90, yy, SERIF, size, INK, 'l', 1.0)
        yb = ys[-1] + 70
        c.drawLine(X + 90, yb, X + PW - 90, yb, P(INK, 0.18, stroke=2))
        ba = eo(pr(t, bills_head[0] if bills_head[0] is not None else bills[0][0] - 0.3, 0.4))
        text(c, bills_head[1], X + 90, yb + 62, F5, 32, GREY, 'l', ba)
        n = len(bills)
        colw = (PW - 180) / 2
        for i, (tb_, txt) in enumerate(bills):
            ub = eo(pr(t, tb_, 0.4))
            if ub <= 0:
                continue
            bx = X + 90 + (i % 2) * colw
            by = yb + 150 + (i // 2) * 104 + 8 * (1 - ub)
            c.drawRoundRect(R_(bx, by - 46, 56, 56), 10, 10, P(INK, 0.9 * ub, stroke=4))
            uk = eio(pr(t, tb_ + 0.15, 0.35))
            if uk > 0:
                ck = mkpath([(bx + 12, by - 18), (bx + 24, by - 4), (bx + 46, by - 36)])
                c.drawPath(trim(ck, 0, uk), P(Hs.ACC, 1.0, stroke=8))
            text(c, txt, bx + 84, by, F6, 52, INK, 'l', ub)
        c.restore()
    fn.__name__ = name
    return fn


# ---------- one small slot machine, for a floor of them ----------
def mini_slot(c, x, y, s, a, lit=0.0, mark=0.0):
    """a small machine standing on (x, y): cabinet, lit screen, button deck"""
    base = mix(mix('#3A332A', '#5E5447', lit), A(), mark * 0.85)
    if lit > 0:
        g = P(A() if mark > 0.5 else WARM, 0.22 * lit * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 8 * s))
        c.drawRect(R_(x - 18 * s, y - 60 * s, 36 * s, 34 * s), g)
    c.drawRoundRect(R_(x - 22 * s, y - 70 * s, 44 * s, 70 * s), 6 * s, 6 * s, P(base, a))
    c.drawRoundRect(R_(x - 17 * s, y - 80 * s, 34 * s, 9 * s), 3 * s, 3 * s, P(base, 0.9 * a))
    scr = mix('#0E0C0A', mix(WARM, CREAM, mark), lit)
    c.drawRoundRect(R_(x - 16 * s, y - 62 * s, 32 * s, 26 * s), 3 * s, 3 * s, P(scr, a))
    c.drawRoundRect(R_(x - 18 * s, y - 30 * s, 36 * s, 8 * s), 3 * s, 3 * s, P('#0E0C0A', 0.55 * a))
    c.drawRect(R_(x - 26 * s, y, 52 * s, 2), P(EDGE, 0.14 * a))


def floor_scene(icons_fn, lines, y):
    """the kit's rows of machines, with this film's own swapping line under them"""
    def fn(c, t):
        icons_fn(c, t)
        swap_line(c, t, lines, y)
    fn.__name__ = 'floor'
    return fn


# ---------- the closed days ----------
def calendar_scene(t0, t_dark, year=2020, head=None, lines=(), caps=(), name='calendar'):
    """March to June 2020 as four pages of a calendar; from 18 March to 3 June the days go dark, one by one, and
    the count runs to 78"""
    MONTHS = [('March', 31, 0), ('April', 30, 3), ('May', 31, 5), ('June', 30, 1)]     # name, days, weekday of the 1st (Sunday = 0)
    CELL, BW, GAP = 50, 350, 56
    X0 = W / 2 - (4 * BW + 3 * GAP) / 2
    Y0 = 500
    days = []
    for m, (nm, nd, off) in enumerate(MONTHS):
        for d in range(1, nd + 1):
            closed = (m == 0 and d >= 18) or m in (1, 2) or (m == 3 and d <= 3)
            days.append((m, d, off, closed))
    ncl = sum(1 for d in days if d[3])

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 170)
        k = 0
        dark_n = 0
        for (m, d, off, closed) in days:
            bx = X0 + m * (BW + GAP)
            col_, row = (d - 1 + off) % 7, (d - 1 + off) // 7
            x, y = bx + col_ * CELL, Y0 + row * CELL
            ud = 0.0
            if closed:
                ud = eo(pr(t, t_dark + 1.6 * k / ncl, 0.3))
                if t >= t_dark + 1.6 * k / ncl:
                    dark_n += 1
                k += 1
            c.drawRoundRect(R_(x + 3, y + 3, CELL - 6, CELL - 6), 7, 7, P(mix('#E9E2D4', '#0E0C0A', ud), (0.92 - 0.1 * ud) * a))
            if ud > 0:
                c.drawRoundRect(R_(x + 4, y + 4, CELL - 8, CELL - 8), 7, 7, P(A(), 0.55 * ud * a, stroke=2))
            text(c, str(d), x + CELL / 2, y + CELL / 2 + 8, F6, 21, mix(INK, CREAM, ud), 'c', (0.85 - 0.45 * ud) * a)
        for m, (nm, nd, off) in enumerate(MONTHS):
            label(c, nm, X0 + m * (BW + GAP) + 4, Y0 - 22, 34, 0.85 * a, CREAM, 'l', F6)
        if t >= t_dark - 0.1:
            fa = eo(pr(t, t_dark - 0.1, 0.35))
            s = str(dark_n)
            wv = tnum(None, str(ncl), 0, 0, 170, CREAM)
            wd = tw(' days', F6, 70)
            x = W / 2 - (wv + wd) / 2
            tnum(c, s, x + wv, 380, 170 * settle(t, t_dark + 1.9), CREAM, fa)
            label(c, ' days', x + wv, 380, 70, fa, AT(), 'l', F6)
        swap_line(c, t, lines, 900)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the phone ----------
def phone_scene(t0, title, cards, button, side=(), reels=None, head=None, lines=(), caps=(), name='phone'):
    """a phone showing a plain betting app (no real app, no logo). title: the screen's title; cards: [(label, t_a, t_b,
    v0, v1, fmt, accent?)] lit cards on the screen; button: the text on the button at the foot of the screen;
    side: [(t, 'l'|'r', 'text|second line', accent?)] words in the clear space beside the phone;
    reels: t three small reels at the top of the screen (an online slot)."""
    PWd, PHt = 500, 880
    X, Y = W / 2 - PWd / 2, 86

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        y = Y + 16 * (1 - a)
        soft(c, R_(X, y, PWd, PHt), 56, a, 30, 22, 0.55)
        c.drawRoundRect(R_(X, y, PWd, PHt), 56, 56, P('#2E2821', a))
        c.drawRoundRect(R_(X + 1, y + 1, PWd - 2, PHt - 2), 56, 56, P(EDGE, 0.18 * a, stroke=2))
        c.drawRoundRect(R_(X + 16, y + 16, PWd - 32, PHt - 32), 42, 42, P('#0E0C0A', a))
        c.drawRoundRect(R_(W / 2 - 60, y + 30, 120, 26), 13, 13, P('#2E2821', a))
        label(c, title, X + 48, y + 124, 36, 0.95 * a, CREAM, 'l', F7)
        c.drawCircle(X + PWd - 62, y + 112, 9, P(A(), a))
        c.drawRect(R_(X + 48, y + 146, PWd - 96, 2), P(EDGE, 0.16 * a))
        yy = y + 172
        if reels is not None:
            for k in range(3):
                rx = X + 48 + k * 138
                c.drawRoundRect(R_(rx, yy, 128, 128), 14, 14, P('#F3EEE4', a))
                spin = 1 - eo(pr(t, reels + 0.1, 0.9 + 0.3 * k))
                c.save()
                c.clipRRect(skia.RRect.MakeRectXY(R_(rx, yy, 128, 128), 14, 14), True)
                for j in (0, 1):
                    text(c, '7', rx + 64, yy + 100 - (j - (spin * 5) % 1) * 128 if spin > 0 else yy + 100 - j * 400, F7, 104, Hs.ACC, 'c', a)
                c.restore()
            yy += 150
        n = len(cards)
        by = y + PHt - 138
        chh = (by - 24 - yy - (n - 1) * 20) / n
        for (lab, ta, tb, v0, v1, fmt, *acc) in cards:
            c.drawRoundRect(R_(X + 40, yy, PWd - 80, chh), 22, 22, P('#211C17', a))
            c.drawRoundRect(R_(X + 41, yy + 1, PWd - 82, chh - 2), 22, 22, P(EDGE, 0.1 * a, stroke=2))
            ra = eo(pr(t, ta - 0.35, 0.4))
            for j, part in enumerate(lab.split('|')):
                label(c, part, X + 70, yy + 58 + j * 38, 30, 0.72 * a * max(0.45, ra), CREAM, 'l', F5)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                sz = fit(fmt(v1), 96, PWd - 150, 60) * settle(t, tb)
                tnum(c, fmt(lerp(v0, v1, u)), X + PWd - 70, yy + chh - 50, sz, AT() if (acc and acc[0]) else CREAM, a)
            yy += chh + 20
        c.drawRoundRect(R_(X + 40, by, PWd - 80, 84), 26, 26, P(A(), a))
        label(c, button, W / 2, by + 54, 36, a, Hs.ON_ACC, 'c', F7)
        for (ts, sd, txt, *acc) in side:
            u = eo(pr(t, ts, 0.5))
            if u <= 0:
                continue
            parts = txt.split('|')
            n_ = len(parts)
            for j, part in enumerate(parts):
                yy2 = 520 - (n_ - 1) * 30 + j * 60 + 10 * (1 - u)
                colr = AT() if (acc and acc[0] and j == 0) else CREAM
                fnt = F7 if (acc and acc[0] and j == 0) else F5
                if sd == 'l':
                    label(c, part, X - 70, yy2, 46, u * (1.0 if fnt == F7 else 0.85), colr, 'r', fnt)
                else:
                    label(c, part, X + PWd + 70, yy2, 46, u * (1.0 if fnt == F7 else 0.85), colr, 'l', fnt)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
