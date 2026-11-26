"""Drawings made for the gas station film (built on house.py). Each returns a scene function fn(c, t).
The film's own things: the price sign out the front, one gallon stacked inside a fuel pump (who takes each cent),
and fuel against the store as two bars. Squares, bars and typeset headlines come from sub_draw."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from sub_draw import grid_scene, bars_scene, headline_scene

DARK = '#17130F'


# ---------- the price sign ----------
def sign_scene(t0, t_price, price='3.10', grade_word='regular', sliver=None, caps=(), foot=None):
    """the sign out the front, in line: a pole, a panel, one price. No brand, no logo.
    sliver: (t, text) a thin slice of a bar under the sign marked in the accent."""
    PW, PH_ = 760, 470
    X0, Y0 = W / 2 - PW / 2, 150

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        dy = 16 * (1 - a)
        cr = P(CREAM, 0.9 * a, stroke=5)
        # pole
        c.drawLine(W / 2 - 40, Y0 + PH_ + dy, W / 2 - 40, 900, cr)
        c.drawLine(W / 2 + 40, Y0 + PH_ + dy, W / 2 + 40, 900, cr)
        c.drawLine(W / 2 - 330, 900, W / 2 + 330, 900, P(CREAM, 0.4 * a, stroke=3))
        # panel
        r = skia.Rect.MakeXYWH(X0, Y0 + dy, PW, PH_)
        c.drawRoundRect(r, 26, 26, P(DARK, a))
        c.drawRoundRect(r, 26, 26, cr)
        # the brand panel on top: a plain block (no logo, no letters)
        hb = skia.Rect.MakeXYWH(X0 + 34, Y0 + 34 + dy, PW - 68, 96)
        c.drawRoundRect(hb, 12, 12, P(CREAM, 0.10 * a))
        c.drawRoundRect(hb, 12, 12, P(CREAM, 0.45 * a, stroke=3))
        # the price row
        rb = skia.Rect.MakeXYWH(X0 + 34, Y0 + 160 + dy, PW - 68, 276)
        c.drawRoundRect(rb, 12, 12, P('#0D0B09', a))
        c.drawRoundRect(rb, 12, 12, P(CREAM, 0.45 * a, stroke=3))
        label(c, grade_word, X0 + 70, Y0 + 222 + dy, 36, 0.7 * a, CREAM, 'l', F5)
        u = eo(pr(t, t_price, 0.7))
        if u > 0:
            v = float(price) * u
            s = f'{v:.2f}'
            f = font(F7, 220)
            dw = max(f.measureText(d) for d in '0123456789')
            ws = [dw if ch.isdigit() else f.measureText(ch) for ch in s]
            x = W / 2 - sum(ws) / 2 + 20
            sc_ = settle(t, t_price + 0.7)
            c.save()
            c.translate(W / 2, Y0 + 330 + dy); c.scale(sc_, sc_); c.translate(-W / 2, -(Y0 + 330 + dy))
            for ch, w in zip(s, ws):
                gw = f.measureText(ch)
                c.drawString(ch, x + (w - gw) / 2, Y0 + 410 + dy, f, P(AT(), a * min(1, u * 3)))
                x += w
            c.restore()
            label(c, '$', X0 + 84, Y0 + 372 + dy, 84, a * min(1, u * 3), CREAM, 'l', F6)
        if sliver:
            ua = eo(pr(t, sliver[0], 0.6))
            if ua > 0:
                bx, by, bw, bh = W / 2 - 520, 946, 1040, 26
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, by, bw, bh), 8, 8, P(CREAM, 0.22 * ua))
                sw = bw * 0.035 * eio(pr(t, sliver[0] + 0.3, 0.7))
                c.drawRoundRect(skia.Rect.MakeXYWH(bx + bw - sw, by, sw, bh), 6, 6, P(A(), ua))
                label(c, sliver[1], bx + bw + 24, by + 22, 30, ua * eo(pr(t, sliver[0] + 0.6, 0.5)), AT(), 'l', F6)
                label(c, 'the price on the sign', bx - 24, by + 22, 30, ua * 0.6, CREAM, 'r', F4)
        for cp in caps:
            cap(c, t, *cp, y=1036)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'sign'
    return fn


# ---------- one gallon inside a pump ----------
def pump_scene(t0, segs, price='$3.10', head=None, split=None, parts=(), pulse=(), whole=None, left=None, caps=(), foot=None):
    """a fuel pump in line whose body is one gallon, filled from the bottom by who takes each cent.
    segs: [(cents, label, value text, t_in, style)] style 'dim' | 'acc'.  split: (segment index, t, frac, low text, high text)
    a line across one segment (federal / state).  parts: [(t, text)] small rows beside the last segment (what it has to cover).
    pulse: [(segment index, t)] a segment's outline flashes in the accent.  whole: (t, text) the whole body outlined in the
    accent (the card fee is charged on all of it).  left: (t, text) a thin top slice marked as what is left."""
    BW, BH = 380, 570
    BX, BY = 370, 290                 # body
    tot = sum(s[0] for s in segs)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            label(c, head[0], W / 2, 104, 34, eo(pr(t, head[1], 0.45)) * 0.72, CREAM, 'c', F4)
        cr = P(CREAM, 0.9 * a, stroke=5)
        body = skia.Rect.MakeXYWH(BX, BY, BW, BH)
        # base and island
        c.drawRoundRect(skia.Rect.MakeXYWH(BX - 46, BY + BH, BW + 92, 34), 8, 8, P(DARK, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(BX - 46, BY + BH, BW + 92, 34), 8, 8, cr)
        c.drawLine(BX - 330, BY + BH + 34, BX + BW + 1060, BY + BH + 34, P(CREAM, 0.35 * a, stroke=3))
        # head with the display
        hd = skia.Rect.MakeXYWH(BX - 14, BY - 112, BW + 28, 100)
        c.drawRoundRect(hd, 16, 16, P(DARK, a)); c.drawRoundRect(hd, 16, 16, cr)
        dp = skia.Rect.MakeXYWH(BX + 76, BY - 96, BW - 152, 68)
        c.drawRoundRect(dp, 8, 8, P('#0D0B09', a)); c.drawRoundRect(dp, 8, 8, P(CREAM, 0.4 * a, stroke=2))
        label(c, price, BX + BW / 2, BY - 44, 50, a, AT(), 'c', F7)
        # hose and nozzle on the left
        hp = skia.Path()
        hp.moveTo(BX, BY + 70)
        hp.cubicTo(BX - 150, BY + 60, BX - 190, BY + 420, BX - 120, BY + 470)
        hp.cubicTo(BX - 70, BY + 505, BX - 60, BY + 330, BX - 78, BY + 250)
        c.drawPath(hp, P(CREAM, 0.75 * a, stroke=7))
        nz = mkpath([(BX - 100, BY + 250), (BX - 52, BY + 250), (BX - 52, BY + 196), (BX - 18, BY + 168), (BX - 30, BY + 150), (BX - 100, BY + 200)], True)
        c.drawPath(nz, P(DARK, a)); c.drawPath(nz, P(CREAM, 0.85 * a, stroke=4))
        # the gallon, stacked from the bottom
        c.drawRoundRect(body, 18, 18, P(DARK, a))
        c.save()
        rr = skia.RRect.MakeRectXY(body, 18, 18)
        c.clipRRect(rr, True)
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
                if style == 'acc':
                    c.drawRect(r, P(A(), 0.88 * a))
                else:
                    c.drawRect(r, P(CREAM, (0.10 + 0.07 * (j % 2)) * a))
                c.drawLine(BX, y1 - h * u, BX + BW, y1 - h * u, P(CREAM, 0.8 * a * u, stroke=3))
            cum += cents_
        if left:
            ul = eo(pr(t, left[0], 0.6))
            if ul > 0:
                c.drawRect(skia.Rect.MakeLTRB(BX, BY, BX + BW, BY + 26), P(CREAM, 0.95 * ul))
        c.restore()
        c.drawRoundRect(body, 18, 18, cr)
        for (j, tp) in pulse:
            up = pr(t, tp, 0.9)
            if 0 < up < 1:
                y0, y1, _ = geo[j]
                c.drawRect(skia.Rect.MakeLTRB(BX - 6, y0, BX + BW + 6, y1), P(A(), math.sin(math.pi * up), stroke=7))
        # labels on the right
        LX = BX + BW + 70
        for j, (cents_, lab, val, ti, style) in enumerate(segs):
            y0, y1, u = geo[j]
            if u <= 0:
                continue
            ym = (y0 + y1) / 2
            colr = AT() if style == 'acc' else CREAM
            c.drawLine(BX + BW + 12, ym, LX - 16, ym, P(CREAM, 0.3 * a * u, stroke=2))
            label(c, val, LX, ym + 18, 58, a * u, colr, 'l', F7)
            vw = tw(val, F7, 58)
            label(c, lab, LX + vw + 26, ym + 14, 36, a * u * (0.95 if style == 'acc' else 0.78), colr, 'l', F5)
        if split:
            j, ts, frac, lo, hi = split
            us = eo(pr(t, ts, 0.6))
            if us > 0:
                y0, y1, _ = geo[j]
                ys = y1 - (y1 - y0) * frac
                dash = P(CREAM, 0.9 * us, stroke=3)
                dash.setPathEffect(skia.DashPathEffect.Make([12, 9], 0))
                c.drawLine(BX, ys, BX + BW, ys, dash)
                label(c, lo, BX + BW / 2, (ys + y1) / 2 + 9, 24, us * 0.9, CREAM, 'c', F5)
                label(c, hi, BX + BW / 2, (y0 + ys) / 2 + 9, 26, us * eo(pr(t, split[1] + 0.7, 0.5)) * 0.9, CREAM, 'c', F5)
        if parts:
            y0, y1, _ = geo[-1]
            for i, (tp, txt) in enumerate(parts):
                up = eo(pr(t, tp, 0.45))
                if up > 0:
                    yy = (y0 + y1) / 2 + 14 + (i - (len(parts) - 1) / 2) * 50 + 8 * (1 - up)
                    last = i == len(parts) - 1
                    if i == 0:
                        c.drawLine(LX + 500, y0 - 12, LX + 500, y1 + 12, P(CREAM, 0.3 * up, stroke=2))
                    label(c, txt, LX + 526, yy, 34, up * (1.0 if last else 0.75), AT() if last else CREAM, 'l', F6 if last else F4)
        if whole:
            uw = eio(pr(t, whole[0], 0.9))
            if uw > 0:
                path = skia.Path(); path.addRoundRect(skia.Rect.MakeXYWH(BX - 12, BY - 12, BW + 24, BH + 24), 24, 24)
                c.drawPath(trim(path, 0, uw), P(A(), 1.0, stroke=9))
                label(c, whole[1], BX + BW / 2, BY + BH + 104, 36, eo(pr(t, whole[0] + 0.5, 0.5)), AT(), 'c', F6)
        if left:
            ul = eo(pr(t, left[0], 0.6))
            if ul > 0:
                c.drawLine(BX + BW + 12, BY + 13, LX - 30, BY + 13, P(CREAM, 0.5 * ul, stroke=2))
                c.drawLine(LX - 30, BY + 13, LX - 30, BY - 52, P(CREAM, 0.5 * ul, stroke=2))
                c.drawLine(LX - 30, BY - 52, LX - 12, BY - 52, P(CREAM, 0.5 * ul, stroke=2))
                label(c, left[1], LX, BY - 40, 38, ul, CREAM, 'l', F6)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1052)
    fn.__name__ = 'pump'
    return fn


# ---------- fuel against the store ----------
def share_scene(t0, rows, head=None, names=('fuel', 'inside the store'), caps=(), foot=None):
    """two or three horizontal bars, each split in two. rows: [(label, pct of the first part, t_in, t_count_end)]"""
    BW, BH = 1180, 120
    X0 = W / 2 - BW / 2 + 110
    n = len(rows)
    ys = [470 + (i - (n - 1) / 2) * 230 for i in range(n)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            label(c, head[0], W / 2, 170, 34, eo(pr(t, head[1], 0.45)) * 0.72, CREAM, 'c', F4)
        for (lab, pct, ti, te), y in zip(rows, ys):
            u = eo(pr(t, ti, 0.45)) * a
            if u <= 0:
                continue
            g = eo(pr(t, ti, te - ti))
            p = pct * g
            label(c, lab, X0 - 40, y + BH / 2 + 12, 36, u * 0.85, CREAM, 'r', F5)
            c.save()
            rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(X0, y, BW, BH), 14, 14)
            c.clipRRect(rr, True)
            c.drawRect(skia.Rect.MakeXYWH(X0, y, BW, BH), P(CREAM, 0.88 * u))
            c.drawRect(skia.Rect.MakeXYWH(X0, y, BW * p / 100, BH), P(A(), u))
            c.restore()
            sc_ = settle(t, te)
            label(c, f'{p:.0f}%' if pct == round(pct) else f'{p:.1f}%', X0 + 30, y + BH / 2 + 22 * sc_, 62 * sc_, u, Hs.ON_ACC, 'l', F7)
            label(c, f'{100 - p:.0f}%' if pct == round(pct) else f'{100 - p:.1f}%', X0 + BW - 30, y + BH / 2 + 22, 62, u * g, INK, 'r', F7)
        la = eo(pr(t, rows[0][2] + 0.2, 0.5)) * a
        label(c, names[0], X0 + 4, ys[0] - 26, 32, la, AT(), 'l', F6)
        label(c, names[1], X0 + BW - 4, ys[0] - 26, 32, la * 0.85, CREAM, 'r', F6)
        for cp in caps:
            cap(c, t, *cp, y=1010)
        if foot:
            note(c, t, foot[1], foot[0], 1050)
    fn.__name__ = 'share'
    return fn
