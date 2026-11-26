"""Gas station film, second set of drawings (26 Nov 2026, after Gio's note: every figure on something that belongs to a
gas station, no generic squares or bare number cards). Solid panels with soft shadows, like a product's own interface:
the pump's meter, the card reader, the tanker, the forecourt seen from the road, small stations in rows, coffee cups."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label

PAN = '#26211B'      # panel fill
PAN2 = '#322B23'     # raised part
LCD = '#0E0C0A'      # display glass
EDGE = '#F4EFE6'


def panel(c, x, y, w, h, r=22, a=1.0, fill=PAN, shadow=True, edge=0.14):
    if a <= 0:
        return
    if shadow:
        sp = P('#000000', 0.5 * a)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 26))
        c.drawRoundRect(skia.Rect.MakeXYWH(x + 4, y + 18, w - 8, h), r, r, sp)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), r, r, P(fill, a))
    if edge:
        c.drawRoundRect(skia.Rect.MakeXYWH(x + 1, y + 1, w - 2, h - 2), r, r, P(EDGE, edge * a, stroke=2))


def glass(c, x, y, w, h, r=12, a=1.0):
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), r, r, P(LCD, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 1, y + 1, w - 2, h - 2), r, r, P(EDGE, 0.10 * a, stroke=2))


def tnum(c, s, xr, base, size, color, a=1.0, fname=F7, acc_units=True):
    """digits in fixed slots, right-aligned at xr; unit letters in the accent. returns the width"""
    f = font(fname, size)
    dw = max(f.measureText(d) for d in '0123456789')
    ws = [dw if ch.isdigit() else f.measureText(ch) for ch in s]
    x = xr - sum(ws)
    for ch, w in zip(s, ws):
        gw = f.measureText(ch)
        col_ = AT() if (acc_units and ch in 'MB%K¢×+') else color
        c.drawString(ch, x + (w - gw) / 2, base, f, P(col_, a))
        x += w
    return sum(ws)


def head_(c, t, head, y=110):
    if head:
        label(c, head[0], W / 2, y, 34, eo(pr(t, head[1], 0.45)) * 0.72, CREAM, 'c', F4)


def swap_line(c, t, lines, y, size=40):
    for i, (tl, txt) in enumerate(lines):
        la = eo(pr(t, tl, 0.5))
        if i + 1 < len(lines):
            la *= 1 - eo(pr(t, lines[i + 1][0] - 0.1, 0.35))
        if la > 0:
            text(c, txt, W / 2, y + 10 * (1 - eo(pr(t, tl, 0.5))), F4, size, CREAM, 'c', 0.78 * la)


def tail(c, t, caps, foot, ycap=1010, yfoot=1052):
    for cp in caps:
        cap(c, t, *cp, y=ycap)
    if foot:
        note(c, t, foot[1], foot[0], yfoot)


# ---------- the price sign ----------
def sign_scene(t0, t_price, price='3.10', grade_word='regular', sliver=None, caps=(), foot=None):
    """the sign out the front: one price in lit digits. No brand, no logo. sliver: (t, text)"""
    PW, PH_ = 800, 500
    X0, Y0 = W / 2 - PW / 2, 120

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        dy = 16 * (1 - a)
        # pole
        c.drawRect(skia.Rect.MakeXYWH(W / 2 - 46, Y0 + PH_ + dy - 4, 92, 900 - Y0 - PH_), P(PAN2, a))
        c.drawRect(skia.Rect.MakeXYWH(W / 2 - 46, Y0 + PH_ + dy - 4, 12, 900 - Y0 - PH_), P(EDGE, 0.10 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 360, 896, 720, 10), 5, 5, P(EDGE, 0.30 * a))
        panel(c, X0, Y0 + dy, PW, PH_, 28, a)
        # brand panel: a plain lit block (no logo, no letters)
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 36, Y0 + 36 + dy, PW - 72, 104), 14, 14, P(EDGE, 0.16 * a))
        glass(c, X0 + 36, Y0 + 168 + dy, PW - 72, 296, 16, a)
        label(c, grade_word, X0 + 74, Y0 + 232 + dy, 38, 0.72 * a, CREAM, 'l', F5)
        u = eo(pr(t, t_price, 0.7))
        if u > 0:
            sc_ = settle(t, t_price + 0.7)
            c.save()
            c.translate(W / 2, Y0 + 350 + dy); c.scale(sc_, sc_); c.translate(-W / 2, -(Y0 + 350 + dy))
            glow = P(A(), 0.35 * a * u)
            glow.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 22))
            f = font(F7, 230)
            s = f'{float(price) * u:.2f}'
            wtot = tnum(c, s, -9999, 0, 230, CREAM, 0)
            xr = W / 2 + wtot / 2 + 40
            c.saveLayer(None, glow); tnum(c, s, xr, Y0 + 432 + dy, 230, A(), 1.0, acc_units=False); c.restore()
            tnum(c, s, xr, Y0 + 432 + dy, 230, AT(), a * min(1, u * 3), acc_units=False)
            label(c, '$', xr - wtot - 20, Y0 + 396 + dy, 90, a * min(1, u * 3), CREAM, 'r', F6)
            c.restore()
        if sliver:
            ua = eo(pr(t, sliver[0], 0.6))
            if ua > 0:
                bx, by, bw, bh = W / 2 - 560, 948, 1120, 30
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, by, bw, bh), 9, 9, P(EDGE, 0.22 * ua))
                sw = bw * 0.035 * eio(pr(t, sliver[0] + 0.3, 0.7))
                c.drawRoundRect(skia.Rect.MakeXYWH(bx + bw - sw, by, sw, bh), 7, 7, P(A(), ua))
                label(c, sliver[1], bx + bw + 24, by + 25, 32, ua * eo(pr(t, sliver[0] + 0.6, 0.5)), AT(), 'l', F6)
                label(c, 'the price on the sign', bx - 24, by + 25, 32, ua * 0.62, CREAM, 'r', F4)
        tail(c, t, caps, foot, 1036, 1056)
    fn.__name__ = 'sign'
    return fn


# ---------- the pump's meter ----------
def meter_scene(t0, rows, head=None, lines=(), grade=0, caps=(), foot=None):
    """the face of a pump: lit windows that count. rows: [(label, t_a, t_b, v0, v1, fmt, accent?)] (up to three);
    lines: [(t, text)] one line under the pump, replacing each other."""
    n = len(rows)
    PW = 1120
    RH = 190 if n <= 2 else 150
    PH_ = 60 + n * (RH + 22) + 150
    X0, Y0 = W / 2 - PW / 2, 150 + (3 - n) * 36

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 100)
        dy = 14 * (1 - a)
        panel(c, X0, Y0 + dy, PW, PH_, 30, a)
        y = Y0 + 44 + dy
        for (lab, ta, tb, v0, v1, fmt, *acc) in rows:
            ra = eo(pr(t, ta - 0.5, 0.4)) if ta - 0.5 > t0 else 1.0
            glass(c, X0 + 44, y, PW - 88, RH, 16, a)
            label(c, lab, X0 + 80, y + RH / 2 + 12, 38, 0.7 * a, CREAM, 'l', F5)
            u = eo(pr(t, ta, max(tb - ta, 0.01)))
            if t >= ta - 0.02:
                sc_ = settle(t, tb)
                size = 128 if n <= 2 else 104
                room = PW - 168 - tw(lab, F5, 38) - 50
                while tnum(c, fmt(v1), -9999, 0, size, CREAM, 0) > room and size > 60:
                    size -= 6
                size *= sc_
                tnum(c, fmt(lerp(v0, v1, u)), X0 + PW - 84, y + RH / 2 + size * 0.36, size, AT() if (acc and acc[0]) else CREAM, a * ra)
            else:
                tnum(c, fmt(v0), X0 + PW - 84, y + RH / 2 + 46, 128 if n <= 2 else 104, CREAM, 0.22 * a)
            y += RH + 22
        # grade buttons
        bx = X0 + 44
        for i, g in enumerate(('87', '89', '93')):
            r = skia.Rect.MakeXYWH(bx + i * 150, y + 14, 126, 96)
            on = i == grade
            c.drawRoundRect(r, 14, 14, P(A() if on else PAN2, a * (0.95 if on else 1.0)))
            label(c, g, bx + i * 150 + 63, y + 80, 46, a * (1.0 if on else 0.55), Hs.ON_ACC if on else CREAM, 'c', F7)
        label(c, 'regular', bx + 63, y + 142, 24, 0.55 * a, CREAM, 'c', F5)
        # the nozzle holster on the right of the face
        hx = X0 + PW - 250
        c.drawRoundRect(skia.Rect.MakeXYWH(hx, y + 14, 206, 96), 14, 14, P(LCD, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(hx + 28, y + 36, 150, 52), 18, 18, P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(hx + 44, y + 50, 60, 24), 8, 8, P(EDGE, 0.35 * a))
        swap_line(c, t, lines, Y0 + PH_ + 78)
        tail(c, t, caps, foot)
    fn.__name__ = 'meter'
    return fn


# ---------- one gallon inside a pump ----------
def pump_scene(t0, segs, price='$3.10', head=None, split=None, parts=(), pulse=(), whole=None, left=None, margin=None, caps=(), foot=None):
    """a fuel pump whose body is one gallon, filled from the bottom by who takes each cent.
    segs: [(cents, label, value text, t_in, style)] style 'dim' | 'acc'.  split: (segment, t, frac, low text, high text).
    parts: [(t, text)] what the last segment has to cover.  pulse: [(segment, t)].  whole: (t, text) the whole body outlined
    (the card fee is charged on all of it).  left: (t, text) the top slice.  margin: (t, frac, text) a part of the last
    segment marked as the station's own margin."""
    BW, BH = 420, 590
    BX, BY = 330, 270
    tot = sum(s[0] for s in segs)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        # island
        c.drawRoundRect(skia.Rect.MakeXYWH(BX - 70, BY + BH + 4, BW + 140, 34), 10, 10, P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(BX - 380, BY + BH + 38, BW + 1500, 6), 3, 3, P(EDGE, 0.22 * a))
        # hose and nozzle
        hp = skia.Path()
        hp.moveTo(BX + 6, BY + 80)
        hp.cubicTo(BX - 170, BY + 60, BX - 215, BY + 440, BX - 130, BY + 490)
        hp.cubicTo(BX - 74, BY + 524, BX - 62, BY + 340, BX - 84, BY + 262)
        c.drawPath(hp, P('#0B0908', a, stroke=22)); c.drawPath(hp, P(PAN2, a, stroke=14))
        nz = mkpath([(BX - 112, BY + 262), (BX - 54, BY + 262), (BX - 54, BY + 200), (BX - 14, BY + 168), (BX - 30, BY + 146), (BX - 112, BY + 206)], True)
        c.drawPath(nz, P(PAN2, a)); c.drawPath(nz, P(EDGE, 0.5 * a, stroke=3))
        # head with the display
        panel(c, BX - 18, BY - 126, BW + 36, 118, 18, a)
        glass(c, BX + 70, BY - 106, BW - 140, 78, 10, a)
        label(c, price, BX + BW / 2, BY - 49, 56, a, AT(), 'c', F7)
        # body
        panel(c, BX, BY, BW, BH, 18, a, fill=LCD)
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(BX, BY, BW, BH), 18, 18), True)
        cum = 0.0
        geo = []
        for j, (cents_, lab, val, ti, style) in enumerate(segs):
            h = BH * cents_ / tot
            y1 = BY + BH - cum * BH / tot
            y0 = y1 - h
            u = eo(pr(t, ti, 0.7))
            geo.append((y0, y1, u))
            if u > 0:
                r = skia.Rect.MakeLTRB(BX, y1 - h * u, BX + BW, y1)
                c.drawRect(r, P(A(), 0.92 * a) if style == 'acc' else P(EDGE, (0.13 + 0.07 * (j % 2)) * a))
                c.drawRect(skia.Rect.MakeLTRB(BX, y1 - h * u, BX + BW, y1 - h * u + 3), P(LCD, a))
            cum += cents_
        if margin:
            um = eo(pr(t, margin[0], 0.6))
            if um > 0:
                y0, y1, _ = geo[-1]
                ym = y0 + (y1 - y0) * margin[1]
                c.drawRect(skia.Rect.MakeLTRB(BX, y0, BX + BW, ym), P(LCD, 0.6 * um))
                c.drawRect(skia.Rect.MakeLTRB(BX, ym - 2, BX + BW, ym + 2), P(LCD, um))
        if left:
            ul = eo(pr(t, left[0], 0.6))
            if ul > 0:
                c.drawRect(skia.Rect.MakeLTRB(BX, BY, BX + BW, BY + 28), P(CREAM, 0.96 * ul))
        c.restore()
        c.drawRoundRect(skia.Rect.MakeXYWH(BX + 1, BY + 1, BW - 2, BH - 2), 18, 18, P(EDGE, 0.16 * a, stroke=2))
        for (j, tp) in pulse:
            up = pr(t, tp, 0.9)
            if 0 < up < 1:
                y0, y1, _ = geo[j]
                c.drawRoundRect(skia.Rect.MakeLTRB(BX - 8, y0, BX + BW + 8, y1), 6, 6, P(A(), math.sin(math.pi * up), stroke=8))
        LX = BX + BW + 76
        for j, (cents_, lab, val, ti, style) in enumerate(segs):
            y0, y1, u = geo[j]
            if u <= 0:
                continue
            ym = (y0 + y1) / 2
            colr = AT() if style == 'acc' else CREAM
            c.drawLine(BX + BW + 14, ym, LX - 18, ym, P(EDGE, 0.3 * a * u, stroke=2))
            label(c, val, LX, ym + 22, 68, a * u, colr, 'l', F7)
            label(c, lab, LX + tw(val, F7, 68) + 28, ym + 17, 40, a * u * (0.95 if style == 'acc' else 0.78), colr, 'l', F5)
        if split:
            j, ts, frac, lo, hi = split
            us = eo(pr(t, ts, 0.6))
            if us > 0:
                y0, y1, _ = geo[j]
                ys = y1 - (y1 - y0) * frac
                dash = P(CREAM, 0.9 * us, stroke=3)
                dash.setPathEffect(skia.DashPathEffect.Make([12, 9], 0))
                c.drawLine(BX, ys, BX + BW, ys, dash)
                label(c, lo, BX + BW / 2, (ys + y1) / 2 + 9, 25, us * 0.92, CREAM, 'c', F5)
                label(c, hi, BX + BW / 2, (y0 + ys) / 2 + 9, 25, us * eo(pr(t, ts + 0.7, 0.5)) * 0.92, CREAM, 'c', F5)
        if parts:
            y0, y1, _ = geo[-1]
            for i, (tp, txt) in enumerate(parts):
                up = eo(pr(t, tp, 0.45))
                if up > 0:
                    yy = y0 - 4 + i * 54 + 8 * (1 - up)
                    last = i == len(parts) - 1
                    if i == 0:
                        c.drawRoundRect(skia.Rect.MakeXYWH(LX + 590, y0 - 40, 4, y1 - y0 + 150), 2, 2, P(EDGE, 0.3 * up))
                    label(c, txt, LX + 622, yy, 38, up * (1.0 if last else 0.78), AT() if last else CREAM, 'l', F6 if last else F4)
        if margin:
            um = eo(pr(t, margin[0], 0.6))
            if um > 0:
                y0, y1, _ = geo[-1]
                ym = y0 + (y1 - y0) * margin[1]
                label(c, margin[2], BX + BW / 2, (ym + y1) / 2 + 13, 36, um, Hs.ON_ACC, 'c', F7)
        if whole:
            uw = eio(pr(t, whole[0], 0.9))
            if uw > 0:
                path = skia.Path(); path.addRoundRect(skia.Rect.MakeXYWH(BX - 14, BY - 14, BW + 28, BH + 28), 26, 26)
                c.drawPath(trim(path, 0, uw), P(A(), 1.0, stroke=10))
                label(c, whole[1], LX, BY - 40, 40, eo(pr(t, whole[0] + 0.5, 0.5)), AT(), 'l', F6)
        if left:
            ul = eo(pr(t, left[0], 0.6))
            if ul > 0:
                c.drawLine(BX + BW + 14, BY + 14, LX - 30, BY + 14, P(EDGE, 0.5 * ul, stroke=2))
                c.drawLine(LX - 30, BY + 14, LX - 30, BY - 54, P(EDGE, 0.5 * ul, stroke=2))
                c.drawLine(LX - 30, BY - 54, LX - 12, BY - 54, P(EDGE, 0.5 * ul, stroke=2))
                label(c, left[1], LX, BY - 40, 42, ul, CREAM, 'l', F6)
        tail(c, t, caps, foot)
    fn.__name__ = 'pump'
    return fn


# ---------- small stations in rows ----------
def mini_station(c, x, y, s, a, lit=0.0, mark=0.0):
    """a tiny station seen from the road: sign on a pole, canopy on two posts, a pump"""
    base = mix(mix('#4A4238', CREAM, lit), A(), mark)
    al = a * (0.55 + 0.45 * max(lit, mark))
    if lit > 0 and mark < 1:
        g = P(CREAM, 0.18 * lit * (1 - mark) * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 9 * s))
        c.drawRect(skia.Rect.MakeXYWH(x - 26 * s, y - 34 * s, 60 * s, 34 * s), g)
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 30 * s, y - 44 * s, 66 * s, 11 * s), 3 * s, 3 * s, P(base, al))
    for px in (-22, 26):
        c.drawRect(skia.Rect.MakeXYWH(x + px * s - 1.5 * s, y - 33 * s, 3 * s, 33 * s), P(base, al * 0.8))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 4 * s, y - 20 * s, 12 * s, 20 * s), 2 * s, 2 * s, P(base, al * 0.9))
    c.drawRect(skia.Rect.MakeXYWH(x - 46 * s, y - 52 * s, 2.5 * s, 52 * s), P(base, al * 0.8))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 53 * s, y - 62 * s, 16 * s, 20 * s), 2 * s, 2 * s, P(base, al))


def stations_scene(t0, total, t_lit, mark=None, cols=18, head=None, legend=None, counter=None, caps=(), foot=None):
    """total small stations, each standing for 1,000. They light in a wave at t_lit; mark: (t, n) the first n turn to the
    accent (one-store owners). counter: (t_a, t_b, value, fmt, x-less) a figure on the head line."""
    rows = math.ceil(total / cols)
    CW, CH = 96, 104
    X0 = W / 2 - cols * CW / 2 + CW / 2 + 8
    Y0 = 540 - rows * CH / 2 + CH - 6

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            ha = eo(pr(t, head[1], 0.45))
            if counter:
                ta, tb, v, fmt = counter
                s = fmt(v * eo(pr(t, ta, tb - ta)))
                wv = tnum(c, s, -9999, 0, 60, CREAM, 0)
                wl = tw(head[0], F4, 34)
                x = W / 2 - (wl + 24 + wv) / 2
                label(c, head[0], x, Y0 - CH - 30, 34, ha * 0.72, CREAM, 'l', F4)
                tnum(c, s, x + wl + 24 + wv, Y0 - CH - 22, 60, AT(), ha)
            else:
                label(c, head[0], W / 2, Y0 - CH - 30, 34, ha * 0.72, CREAM, 'c', F4)
        for i in range(total):
            r, k = divmod(i, cols)
            lit = eo(pr(t, t_lit + 0.9 * (k + r * 0.6) / cols, 0.5))
            mk = 0.0
            if mark:
                mk = eo(pr(t, mark[0] + 0.8 * i / max(mark[1], 1), 0.4)) if i < mark[1] else 0.0
            mini_station(c, X0 + k * CW, Y0 + r * CH, 1.0, a, lit, mk)
            c.drawRect(skia.Rect.MakeXYWH(X0 + k * CW - 46, Y0 + r * CH, 92, 2), P(EDGE, 0.12 * a))
        if legend:
            label(c, legend, W / 2, Y0 + (rows - 1) * CH + 54, 28, a * 0.55, CREAM, 'c', F5)
        tail(c, t, caps, foot, 1012, 1054)
    fn.__name__ = 'stations'
    return fn


# ---------- the tanker ----------
def tanker_scene(t0, t_fill, filled=4, comps=5, big=None, line=None, labels=None, caps=(), foot=None, bigtext=None):
    """a fuel tanker from the side; its tank is all the fuel sold, split into compartments. filled of comps fill in the
    accent one after another. big: (text, t) the figure; line: (t, text); labels: (t, text for the filled part, text for the rest)"""
    TX, TY, TW_, TH = 520, 470, 1180, 250

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        dx = -60 * (1 - a)
        c.save(); c.translate(dx, 0)
        gy = TY + TH + 96
        c.drawRoundRect(skia.Rect.MakeXYWH(120, gy, 1680, 6), 3, 3, P(EDGE, 0.25 * a))
        # cab
        cab = mkpath([(210, gy - 14), (210, TY + 70), (300, TY + 50), (360, TY - 20), (480, TY - 20), (480, gy - 14)], True)
        c.drawPath(cab, P(PAN2, a)); c.drawPath(cab, P(EDGE, 0.18 * a, stroke=2))
        c.drawPath(mkpath([(318, TY + 46), (368, TY - 2), (452, TY - 2), (452, TY + 70), (318, TY + 70)], True), P(LCD, a))
        c.drawRect(skia.Rect.MakeXYWH(470, gy - 60, TW_ + 70, 22), P(PAN2, a))
        # tank
        tank = skia.Rect.MakeXYWH(TX, TY, TW_, TH)
        c.drawRoundRect(tank, 110, 110, P(LCD, a))
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(tank, 110, 110), True)
        cw = TW_ / comps
        for i in range(comps):
            if i < filled:
                u = eo(pr(t, t_fill + i * 0.28, 0.6))
                if u > 0:
                    c.drawRect(skia.Rect.MakeLTRB(TX + i * cw, TY + TH * (1 - u), TX + (i + 1) * cw, TY + TH), P(A(), 0.92 * a))
            else:
                c.drawRect(skia.Rect.MakeLTRB(TX + i * cw, TY, TX + (i + 1) * cw, TY + TH), P(EDGE, 0.16 * a))
        for i in range(1, comps):
            c.drawRect(skia.Rect.MakeXYWH(TX + i * cw - 3, TY, 6, TH), P(LCD, a))
        c.restore()
        c.drawRoundRect(tank, 110, 110, P(EDGE, 0.22 * a, stroke=3))
        for i in range(comps):      # hatches on top
            c.drawRoundRect(skia.Rect.MakeXYWH(TX + (i + 0.5) * cw - 26, TY - 16, 52, 18), 6, 6, P(PAN2, a))
        for wx in (290, 420, TX + TW_ - 330, TX + TW_ - 200, TX + TW_ - 70):
            c.drawCircle(wx, gy - 30, 44, P('#0B0908', a)); c.drawCircle(wx, gy - 30, 44, P(EDGE, 0.22 * a, stroke=3)); c.drawCircle(wx, gy - 30, 15, P(PAN2, a))
        c.restore()
        if labels:
            ul = eo(pr(t, labels[0], 0.5))
            # labels sit above the tank, clear of the compartment lines, each under its own bracket
            for x0, x1, txt, col_, fn_, al in ((TX + 60, TX + filled * cw - 10, labels[1], AT(), F6, 1.0), (TX + filled * cw + 10, TX + TW_ - 60, labels[2], CREAM, F5, 0.8)):
                c.drawRoundRect(skia.Rect.MakeXYWH(x0 + dx, TY - 44, (x1 - x0) * ul, 5), 2, 2, P(col_, 0.8 * al))
                label(c, txt, (x0 + x1) / 2 + dx, TY - 62, 36, ul * al, col_, 'c', fn_)
        if big:
            ub = eo(pr(t, big[1], 0.4))
            v = big[0] * eo(pr(t, big[1], 0.9))
            tnum(c, f'{v:.0f}%', W / 2 + tnum(c, f'{big[0]:.0f}%', -9999, 0, 190, CREAM, 0) / 2, 290 + 10 * (1 - ub), 190 * settle(t, big[1] + 0.9), CREAM, ub)
        if bigtext:
            ub = eo(pr(t, bigtext[1], 0.4))
            wv = tnum(c, bigtext[0], -9999, 0, 170, CREAM, 0)
            tnum(c, bigtext[0], W / 2 + wv / 2, 290 + 10 * (1 - ub), 170, CREAM, ub)
        if line:
            la = eo(pr(t, line[0], 0.5))
            text(c, line[1], W / 2, gy + 96 + 10 * (1 - la), F4, 40, CREAM, 'c', 0.78 * la)
        tail(c, t, caps, foot, 1012, 1054)
    fn.__name__ = 'tanker'
    return fn


# ---------- the station from the road ----------
GY = 800


def _pump_small(c, x, a, hot=0.0):
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 34, GY - 150, 68, 150), 8, 8, P(mix(PAN2, A(), hot), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 24, GY - 138, 48, 34), 5, 5, P(LCD, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 46, GY - 6, 92, 12), 4, 4, P('#3D352B', a))
    hp = skia.Path(); hp.moveTo(x + 34, GY - 120); hp.cubicTo(x + 74, GY - 120, x + 70, GY - 30, x + 50, GY - 40)
    c.drawPath(hp, P('#3D352B', a, stroke=6))


def _car(c, x, a):
    body = mkpath([(x - 150, GY - 34), (x - 150, GY - 78), (x - 96, GY - 84), (x - 58, GY - 124), (x + 52, GY - 124), (x + 96, GY - 84), (x + 150, GY - 76), (x + 150, GY - 34)], True)
    c.drawPath(body, P('#5A5146', a)); c.drawPath(body, P(EDGE, 0.2 * a, stroke=2))
    c.drawPath(mkpath([(x - 48, GY - 112), (x + 44, GY - 112), (x + 78, GY - 84), (x - 78, GY - 84)], True), P(LCD, a))
    for wx in (x - 88, x + 90):
        c.drawCircle(wx, GY - 30, 30, P('#0B0908', a)); c.drawCircle(wx, GY - 30, 11, P(PAN2, a))


def station_scene(t0, head=None, brand=None, owner=None, callouts=(), zones=(), steps=None, store_glow=None, canopy_glow=None,
                  car=None, figure=None, lines=(), caps=(), foot=None, tags=(), names=('fuel', 'everything sold inside'), textfig=None, sign_text='3.10'):
    """the station seen from the road: sign, canopy with two pumps, the store with its door.
    brand: (t, text) the band on the canopy picked out.  owner: (t, text, accent text) a bracket under the whole station.
    callouts: [(t, 'staff'|'building'|'lights'|'card', text)].  zones: [(t_a, t_b, label, fuel value, store value)] figures
    over the pumps and over the store.  steps: (t_a, t_b) footprints from the pump to the door.  store_glow / canopy_glow: t.
    car: (t_a, t_b) a car rolls up to the pump.  figure: (t_a, t_b, v, fmt, small line) a counting figure over the store."""
    CX0, CX1 = 300, 1010          # canopy
    SX0, SX1 = 1130, 1730         # store
    P1, P2 = 500, 810

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 66)
        sg = eo(pr(t, store_glow, 0.9)) if store_glow is not None else 0.0
        cg = eo(pr(t, canopy_glow, 0.9)) if canopy_glow is not None else 0.0
        lights = max([eo(pr(t, tc, 0.5)) for (tc, k, _) in callouts if k == 'lights'] + [cg])
        # ground
        c.drawRoundRect(skia.Rect.MakeXYWH(90, GY, 1740, 8), 4, 4, P(EDGE, 0.28 * a))
        # sign on its pole
        c.drawRect(skia.Rect.MakeXYWH(168, GY - 330, 14, 330), P(PAN2, a))
        panel(c, 110, GY - 470, 130, 150, 12, a, shadow=False)
        c.drawRoundRect(skia.Rect.MakeXYWH(122, GY - 458, 106, 40), 6, 6, P(EDGE, 0.16 * a))
        glass(c, 122, GY - 408, 106, 76, 6, a)
        label(c, sign_text, 175, GY - 356, 34, a, AT(), 'c', F7)
        # canopy
        if lights > 0:
            g = lin(0, GY - 380, 0, GY, [(0, '#FFF3DC', 0.20 * lights * a), (1, '#FFF3DC', 0.0)])
            c.drawPath(mkpath([(CX0 + 30, GY - 380), (CX1 - 30, GY - 380), (CX1 + 40, GY), (CX0 - 40, GY)], True), g)
        for px in (CX0 + 70, CX1 - 70):
            c.drawRect(skia.Rect.MakeXYWH(px - 13, GY - 380, 26, 380), P(PAN2, a))
        bu = eo(pr(t, brand[0], 0.5)) if brand else 0.0
        c.drawRoundRect(skia.Rect.MakeXYWH(CX0, GY - 450, CX1 - CX0, 74), 10, 10, P(mix(PAN2, '#4A4136', 1.0), a))
        c.drawRoundRect(skia.Rect.MakeXYWH(CX0, GY - 450, CX1 - CX0, 74), 10, 10, P(EDGE, 0.16 * a, stroke=2))
        c.drawRoundRect(skia.Rect.MakeXYWH(CX0 + 250, GY - 436, CX1 - CX0 - 500, 46), 8, 8, P(mix(EDGE, A(), bu), (0.22 + 0.7 * bu) * a))
        c.drawRect(skia.Rect.MakeXYWH(CX0 + 12, GY - 380, CX1 - CX0 - 24, 5), P('#FFF3DC', (0.25 + 0.6 * lights) * a))
        card_hot = max([eo(pr(t, tc, 0.5)) for (tc, k, _) in callouts if k == 'card'] + [0.0])
        _pump_small(c, P1, a)
        _pump_small(c, P2, a, card_hot)
        if car:
            cu = eio(pr(t, car[0], car[1] - car[0]))
            if cu > 0:
                _car(c, lerp(-200, (P1 + P2) / 2, cu), a)
        # store
        bld_hot = max([eo(pr(t, tc, 0.5)) for (tc, k, _) in callouts if k == 'building'] + [0.0])
        if sg > 0:
            g = P(A(), 0.30 * sg * a)
            g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 60))
            c.drawRect(skia.Rect.MakeXYWH(SX0, GY - 330, SX1 - SX0, 330), g)
        c.drawRect(skia.Rect.MakeXYWH(SX0, GY - 330, SX1 - SX0, 330), P(PAN, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(SX0 - 16, GY - 372, SX1 - SX0 + 32, 52), 8, 8, P(mix('#4A4136', A(), sg), a))
        win = mix(mix('#3A3228', '#FFE9C2', 0.55), A(), 0.55 * sg)
        c.drawRoundRect(skia.Rect.MakeXYWH(SX0 + 190, GY - 270, SX1 - SX0 - 230, 170), 8, 8, P(win, (0.75 + 0.25 * sg) * a))
        for k in range(1, 4):
            c.drawRect(skia.Rect.MakeXYWH(SX0 + 190 + k * (SX1 - SX0 - 230) / 4 - 3, GY - 270, 6, 170), P(PAN, a))
        c.drawRect(skia.Rect.MakeXYWH(SX0 + 190, GY - 190, SX1 - SX0 - 230, 6), P(PAN, 0.8 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(SX0 + 50, GY - 270, 104, 270), 6, 6, P(win, a))
        c.drawRect(skia.Rect.MakeXYWH(SX0 + 99, GY - 270, 6, 270), P(PAN, a))
        if bld_hot > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(SX0 - 22, GY - 380, SX1 - SX0 + 44, 384), 12, 12, P(A(), bld_hot, stroke=6))
        staff = max([eo(pr(t, tc, 0.5)) for (tc, k, _) in callouts if k == 'staff'] + [0.0])
        if staff > 0:       # someone behind the counter, in the window
            px_ = SX0 + 330
            c.drawCircle(px_, GY - 224, 20, P(LCD, staff * a))
            c.drawRoundRect(skia.Rect.MakeXYWH(px_ - 32, GY - 200, 64, 100), 22, 22, P(LCD, staff * a))
            c.drawRect(skia.Rect.MakeXYWH(SX0 + 190, GY - 140, SX1 - SX0 - 230, 40), P('#5A4E40', staff * a))
        # footprints from the pump to the door
        if steps:
            n = 30
            x0, x1 = P2 + 60, SX0 + 102
            for i in range(n):
                u = eo(pr(t, steps[0] + (steps[1] - steps[0]) * i / n, 0.25))
                if u > 0:
                    x = x0 + (x1 - x0) * (i + 0.5) / n
                    c.drawRoundRect(skia.Rect.MakeXYWH(x - 7, GY + 30 + (9 if i % 2 else -9), 15, 8), 4, 4, P(AT(), u * a))
        # labels
        if brand and bu > 0:
            label(c, brand[1], (CX0 + CX1) / 2, GY - 478, 40, bu, AT(), 'c', F6)
        if owner:
            uo = eio(pr(t, owner[0], 0.8))
            if uo > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(100, GY + 44, 1720 * uo, 6), 3, 3, P(CREAM, 0.9))
                oa = eo(pr(t, owner[0] + 0.4, 0.5))
                wl = tw(owner[1], F6, 46) + tw(owner[2], F7, 46)
                x = W / 2 - wl / 2
                x += text(c, owner[1], x, GY + 116, F6, 46, CREAM, 'l', oa)
                text(c, owner[2], x, GY + 116, F7, 46, AT(), 'l', eo(pr(t, owner[3] if len(owner) > 3 else owner[0] + 0.4, 0.5)))
        AN = dict(staff=(SX0 + 330, GY - 250, 1500, 290, 'c'), building=(SX1 - 60, GY - 384, 1640, 370, 'c'),
                  lights=((CX0 + CX1) / 2, GY - 456, (CX0 + CX1) / 2, 290, 'c'), card=(P2, GY - 156, P2 + 150, GY - 232, 'l'))
        for (tc, k, txt) in callouts:
            u = eo(pr(t, tc, 0.45))
            if u > 0:
                ax, ay, lx, ly, al = AN[k]
                if k == 'staff':
                    lx, ly, al = SX0 + 250, 300, 'c'
                if k == 'building':
                    lx, ly, al = SX1 - 30, 300, 'r'
                if k == 'card':
                    lx, ly, al = P2 - 60, GY - 250, 'r'
                tx = lx - (60 if al == 'r' else 0)
                c.drawLine(ax, ay, tx, ly + 16, P(AT(), 0.7 * u, stroke=3))
                c.drawCircle(ax, ay, 7, P(AT(), u))
                label(c, txt, lx, ly, 44, u, AT() if k == 'card' else CREAM, al, F6)
        for i, (ta, tb, lab, fv, sv) in enumerate(zones):
            u = eo(pr(t, ta, 0.4))
            if u > 0:
                y = 150 + i * 132
                g = eo(pr(t, ta, tb - ta))
                label(c, lab, 100, y + 18, 34, u * 0.75, CREAM, 'l', F5)
                tnum(c, f'{fv * g:.0f}%' if fv == round(fv) else f'{fv * g:.1f}%', (CX0 + CX1) / 2 + 250, y + 30, 104 * settle(t, tb), AT() if i == 0 else CREAM, u)
                tnum(c, f'{sv * g:.0f}%' if sv == round(sv) else f'{sv * g:.1f}%', (SX0 + SX1) / 2 + 150, y + 30, 104 * settle(t, tb), CREAM if i == 0 else AT(), u)
        if zones:
            za = eo(pr(t, zones[0][0] - 0.2, 0.4))
            label(c, names[0], (CX0 + CX1) / 2, GY + 70, 36, za * 0.8, CREAM, 'c', F6)
            label(c, names[1], (SX0 + SX1) / 2, GY + 70, 36, za * 0.8, CREAM, 'c', F6)
        if figure:
            ta, tb, v, fmt, small = figure
            u = eo(pr(t, ta - 0.1, 0.35))
            if u > 0:
                s = fmt(v * eo(pr(t, ta, tb - ta)))
                wv = tnum(c, fmt(v), -9999, 0, 170, CREAM, 0)
                tnum(c, s, (SX0 + SX1) / 2 + wv / 2 - 60, 232, 160 * settle(t, tb), CREAM, u)
                label(c, small, (SX0 + SX1) / 2 - 60, 296, 36, u * 0.75 * eo(pr(t, ta + 0.3, 0.5)), CREAM, 'c', F4)
        for (tt, ax, ay, lx, ly, txt, al) in tags:       # a label in clear space, tied to its part by a leader line
            u = eo(pr(t, tt, 0.45))
            if u > 0:
                c.drawLine(ax, ay, lx, ly + (18 if ly < ay else -34), P(AT(), 0.7 * u, stroke=3))
                c.drawCircle(ax, ay, 7, P(AT(), u))
                label(c, txt, lx, ly, 42, u, CREAM, al, F6)
        if textfig:
            u = eo(pr(t, textfig[0], 0.4))
            wv = tnum(c, textfig[1], -9999, 0, 120, CREAM, 0)
            tnum(c, textfig[1], W / 2 + wv / 2, 190, 120, CREAM, u)
            label(c, textfig[2], W / 2, 246, 36, 0.75 * u, CREAM, 'c', F4)
        swap_line(c, t, lines, GY + 130)
        tail(c, t, caps, foot, 1012, 1054)
    fn.__name__ = 'station'
    return fn


# ---------- the card reader on the pump ----------
def reader_scene(t0, phases, t_card, lines=(), head=None, tag=None, caps=(), foot=None):
    """the pump's card reader: a screen, a keypad, a card going in. phases: [(t_a, t_b, v0, v1, fmt)] the figure on its
    screen. tag: (t, text) a small line on the screen under the figure."""
    RX, RY, RW, RH_ = 610, 120, 700, 760

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        dy = 14 * (1 - a)
        # the card, sliding up into the slot
        cu = eio(pr(t, t_card, 0.8))
        cx_ = lerp(RX + RW + 330, RX + RW - 150, cu)
        if t > t_card - 0.4:
            ca = eo(pr(t, t_card - 0.4, 0.3))
            c.drawRoundRect(skia.Rect.MakeXYWH(cx_, RY + 520 + dy, 340, 214), 18, 18, P('#D8D2C6', ca))
            c.drawRoundRect(skia.Rect.MakeXYWH(cx_ + 236, RY + 560 + dy, 60, 46), 8, 8, P('#B9A25E', ca))
            c.drawRoundRect(skia.Rect.MakeXYWH(cx_ + 150, RY + 690 + dy, 150, 14), 6, 6, P(INK, 0.25 * ca))
        panel(c, RX, RY + dy, RW, RH_, 30, a)
        glass(c, RX + 44, RY + 44 + dy, RW - 88, 300, 16, a)
        cur = phases[0]
        for p in phases:
            if t >= p[0]:
                cur = p
        ta, tb, v0, v1, fmt = cur
        if t >= phases[0][0] - 0.1:
            fa = eo(pr(t, phases[0][0] - 0.1, 0.3))
            s = fmt(lerp(v0, v1, eo(pr(t, ta, tb - ta))))
            wv = tnum(c, s, -9999, 0, 170, CREAM, 0)
            tnum(c, s, W / 2 + wv / 2, RY + 240 + dy, 170 * settle(t, tb), CREAM, a * fa)
        if tag:
            ua = eo(pr(t, tag[0], 0.4)) * (1 - eo(pr(t, tag[2] - 0.2, 0.3)) if len(tag) > 2 else 1)
            label(c, tag[1], W / 2, RY + 306 + dy, 30, ua * 0.75, AT(), 'c', F5)
        # keypad
        for r in range(4):
            for k in range(3):
                kx, ky = RX + 60 + k * 118, RY + 384 + r * 86 + dy
                c.drawRoundRect(skia.Rect.MakeXYWH(kx, ky, 100, 68), 12, 12, P(PAN2, a))
                c.drawRoundRect(skia.Rect.MakeXYWH(kx + 38, ky + 28, 24, 12), 5, 5, P(EDGE, 0.22 * a))
        # slot
        c.drawRoundRect(skia.Rect.MakeXYWH(RX + RW - 26, RY + 510 + dy, 26, 234), 8, 8, P(LCD, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(RX + RW - 316, RY + 384 + dy, 252, 150), 12, 12, P(LCD, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(RX + RW - 290, RY + 410 + dy, 200, 12), 5, 5, P(mix(EDGE, A(), cu), (0.25 + 0.6 * cu) * a))
        label(c, 'insert card', RX + RW - 190, RY + 470 + dy, 26, 0.5 * a, CREAM, 'c', F5)
        swap_line(c, t, lines, RY + RH_ + 84)
        tail(c, t, caps, foot, 1012, 1056)
    fn.__name__ = 'reader'
    return fn


# ---------- what the store sells ----------
def _cup(c, cx, base, h, a, fill=0.0, col_=None):
    w0, w1 = h * 0.36, h * 0.5
    body = mkpath([(cx - w0, base), (cx + w0, base), (cx + w1, base - h), (cx - w1, base - h)], True)
    c.drawPath(body, P('#E9E2D4', a))
    if fill > 0:
        c.save(); c.clipPath(body, skia.ClipOp.kIntersect, True)
        c.drawRect(skia.Rect.MakeLTRB(cx - w1, base - h * fill, cx + w1, base), P(col_ or A(), a))
        c.restore()
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w1 - 10, base - h - 26, 2 * w1 + 20, 30), 10, 10, P('#3D352B', a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w1 * 0.6, base - h - 44, w1 * 1.2, 22), 8, 8, P('#3D352B', a))


def _bottle(c, cx, base, h, a):
    w = h * 0.2
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w, base - h * 0.74, 2 * w, h * 0.74), 22, 22, P('#9DB7BD', 0.85 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w * 0.42, base - h * 0.95, w * 0.84, h * 0.26), 8, 8, P('#9DB7BD', 0.85 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w * 0.5, base - h, w, h * 0.07), 5, 5, P('#3D352B', a))
    c.drawRect(skia.Rect.MakeXYWH(cx - w, base - h * 0.52, 2 * w, h * 0.22), P('#E9E2D4', 0.9 * a))


def _hotdog(c, cx, base, h, a):
    w = h * 0.62
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w, base - h * 0.42, 2 * w, h * 0.36), 44, 44, P('#D9A55B', a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w * 1.08, base - h * 0.56, 2 * w * 1.08, h * 0.24), 30, 30, P('#B5523A', a))
    p = skia.Path(); p.moveTo(cx - w * 0.9, base - h * 0.47)
    for i in range(1, 9):
        p.lineTo(cx - w * 0.9 + 1.8 * w * i / 8, base - h * 0.47 + (9 if i % 2 else -9))
    c.drawPath(p, P('#E8C547', a, stroke=7))
    for k in range(3):       # steam
        sx = cx - w * 0.5 + k * w * 0.5
        s = skia.Path(); s.moveTo(sx, base - h * 0.66); s.cubicTo(sx - 16, base - h * 0.8, sx + 16, base - h * 0.9, sx, base - h * 1.04)
        c.drawPath(s, P(CREAM, 0.35 * a, stroke=5))


def shelf_scene(t0, items, head=None, caps=(), foot=None):
    """three things from the store on a counter, each arriving on its word. items: [(t, 'coffee'|'cold'|'hot', label)]"""
    xs = [520, 960, 1400]
    D = dict(coffee=lambda c, x, a: _cup(c, x, 700, 300, a, 0.0), cold=lambda c, x, a: _bottle(c, x, 700, 360, a), hot=lambda c, x, a: _hotdog(c, x, 700, 300, a))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.4))
        if a <= 0:
            return
        head_(c, t, head, 150)
        panel(c, 260, 700, 1400, 40, 12, a, fill=PAN2)
        for (ti, kind, lab), x in zip(items, xs):
            u = eo(pr(t, ti, 0.45))
            if u > 0:
                c.save(); c.translate(0, 26 * (1 - u))
                D[kind](c, x, u)
                c.restore()
                label(c, lab, x, 824, 50, u, CREAM, 'c', F6)
        tail(c, t, caps, foot)
    fn.__name__ = 'shelf'
    return fn


def cups_scene(t0, cups, head=None, line=None, caps=(), foot=None):
    """coffee cups as the whole store: the level in each is prepared food's share. cups: [(label, pct, t_a, t_b)]"""
    xs = [400, 1200] if len(cups) == 2 else [960]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.45))
        if a <= 0:
            return
        head_(c, t, head, 110)
        panel(c, 300, 800, 1320, 36, 12, a, fill=PAN2)
        for (lab, pct, ta, tb), x in zip(cups, xs):
            u = eo(pr(t, ta - 0.6, 0.45)) if ta - 0.6 > t0 else a
            if u <= 0:
                continue
            g = eo(pr(t, ta, tb - ta))
            _cup(c, x, 800, 380, u, pct / 100 * g)
            if t >= ta - 0.05:
                wv = tnum(c, f'{pct:.1f}%', -9999, 0, 120, CREAM, 0)
                tnum(c, f'{pct * g:.1f}%', x + 215 + wv, 590, 120 * settle(t, tb), CREAM, u)
                label(c, lab, x + 215, 650, 34, u * 0.78, CREAM, 'l', F5)
        if line:
            la = eo(pr(t, line[0], 0.5))
            text(c, line[1], W / 2, 916 + 10 * (1 - la), F4, 40, CREAM, 'c', 0.78 * la)
        tail(c, t, caps, foot, 1012, 1054)
    fn.__name__ = 'cups'
    return fn
