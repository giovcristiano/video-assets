"""The Economics of Owning an NFL Team: drawings, first set (27 Nov 2026). Every figure sits on something that belongs
to a football team: the stadium scoreboard, the league's cheque (one large, 32 small, three in a row), the field seen
from above cut into shares, the television set with the networks as plain text tiles. Solid panels, soft shadows, lit
displays; labels in clear space tied on with brackets; no logos, no shield, no decals, names in plain text only."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, swap_line, tail
from nt_kit import tnum, fit, cur_phase, fig_value, lit_text, bracket, leader, INKD

PAPER_K = '#E9E2D4'
PAPER_D = '#D8CFBD'
TURF = '#1D5229'
TURF_D = '#143A1E'
GROUND = 880


def shadow(c, x, y, w, h, r=20, a=1.0, blur_=26, dy=18):
    sp = P('#000000', 0.5 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur_))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 4, y + dy, w - 8, h), r, r, sp)


def phase_text(phases, t):
    """the figure's text now (None before the first phase starts)"""
    if not phases or t < phases[0][0] - 0.02:
        return None, None, None
    p = cur_phase(phases, t)
    ta, tb, v0, v1, fmt = p[:5]
    return fmt(lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01))))), fmt(v1), tb


# ---------- the stadium scoreboard ----------
def board_scene(t0, title, cols, rows, head=None, lines=(), caps=(), lw=430, pw=1320, name='board'):
    """a scoreboard on two legs. title: plain text on the top strip. cols: column headings ('' for none).
    rows: [(label, t_label, [cell, ...])] one lit window per cell; cell = [(ta, tb, v0, v1, fmt, accent?), ...] or None."""
    n, nc = len(rows), len(cols)
    rh = 170 if n <= 2 else 138
    hh = 74
    chh = 52 if any(cols) else 0
    ph = hh + chh + 24 + n * (rh + 18) + 20
    X0 = W / 2 - pw / 2
    Y0 = {1: 250, 2: 170, 3: 132}[n]
    gap = 18
    ax0 = X0 + 44 + lw
    cwid = (X0 + pw - 44 - ax0 - gap * (nc - 1)) / nc

    SZ = min(fit(ph_[4](ph_[3]), 112 if n <= 2 else 96, cwid - 56, 44, 4) for (_, _, cells) in rows for cell in cells if cell for ph_ in cell)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        dy = 14 * (1 - a)
        # legs, base rail, crown
        for lx in (X0 + 190, X0 + pw - 250):
            c.drawRect(skia.Rect.MakeXYWH(lx, Y0 + ph + dy - 6, 60, GROUND - Y0 - ph + 6), P(PAN2, a))
            c.drawRect(skia.Rect.MakeXYWH(lx, Y0 + ph + dy - 6, 9, GROUND - Y0 - ph + 6), P(EDGE, 0.10 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 40, GROUND, pw - 80, 9), 4, 4, P(EDGE, 0.28 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 150, Y0 + dy - 20, pw - 300, 30), 10, 10, P(PAN2, a))
        panel(c, X0, Y0 + dy, pw, ph, 26, a)
        # title strip
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 24, Y0 + 18 + dy, pw - 48, hh - 22), 12, 12, P(PAN2, a))
        label(c, title, W / 2, Y0 + 18 + dy + 37, 30, 0.85 * a, CREAM, 'c', F6)
        for bx in (X0 + 56, X0 + pw - 56):
            g = P(A(), 0.5 * a)
            g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 8))
            c.drawCircle(bx, Y0 + 18 + dy + 26, 9, g)
            c.drawCircle(bx, Y0 + 18 + dy + 26, 7, P(AT(), a))
        for k, ch_ in enumerate(cols):
            if ch_:
                label(c, ch_, ax0 + k * (cwid + gap) + cwid / 2, Y0 + hh + chh + dy + 2, 30, 0.7 * a, CREAM, 'c', F5)
        y = Y0 + hh + chh + 24 + dy
        for (lab, tl, cells) in rows:
            la = eo(pr(t, tl, 0.4))
            parts = lab.split('|')
            for j, part in enumerate(parts):
                label(c, part, X0 + 58, y + rh / 2 + 12 + (j - (len(parts) - 1) / 2) * 44, 36, 0.8 * a * la, CREAM, 'l', F5)
            for k, cell in enumerate(cells):
                cx = ax0 + k * (cwid + gap)
                glass(c, cx, y, cwid, rh, 14, a)
                if not cell:
                    continue
                s, sfull, tb = phase_text(cell, t)
                if s is None:
                    continue
                p = cur_phase(cell, t)
                acc = len(p) > 5 and p[5]
                sz = SZ * settle(t, tb)
                va = a * eo(pr(t, cell[0][0] - 0.05, 0.3))
                if acc:
                    lit_text(c, s, cx + cwid - 28, y + rh / 2 + sz * 0.36, sz, va)
                else:
                    tnum(c, s, cx + cwid - 28, y + rh / 2 + sz * 0.36, sz, CREAM, va, acc_units=False)
            y += rh + 18
        swap_line(c, t, lines, 962)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the cheque ----------
def draw_cheque(c, x, y, w, h, a, payee='', amount=None, memo='', title='', date='', amt_a=1.0, hot=0.0):
    """a large paper cheque (designed at 1240 x 500). All its words are plain type on its own lines."""
    if a <= 0:
        return
    s = w / 1240
    c.saveLayerAlpha(None, int(255 * a))
    shadow(c, x, y, w, h, 18 * s, 1.0, 30)
    rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 18 * s, 18 * s)
    c.drawRRect(rr, P(PAPER_K))
    c.save(); c.clipRRect(rr, True)
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, 20 * s), P(A(), 0.9))
    c.drawRect(skia.Rect.MakeXYWH(x, y + h - 74 * s, w, 74 * s), P(PAPER_D))
    c.restore()
    text(c, title, x + 64 * s, y + 104 * s, F6, 34 * s, INK, 'l', 0.85)
    text(c, date, x + w - 64 * s, y + 104 * s, F5, 30 * s, INK, 'r', 0.6)
    text(c, 'PAY TO', x + 64 * s, y + 226 * s, F5, 24 * s, INK, 'l', 0.5)
    text(c, payee, x + 184 * s, y + 228 * s, F6, 54 * s, INK, 'l', 0.95)
    c.drawRect(skia.Rect.MakeXYWH(x + 184 * s, y + 248 * s, w - 184 * s - 470 * s, 3 * s), P(INK, 0.3))
    bx, by, bw, bh = x + w - 424 * s, y + 160 * s, 360 * s, 112 * s
    c.drawRoundRect(skia.Rect.MakeXYWH(bx, by, bw, bh), 10 * s, 10 * s, P(mix(PAPER_D, A(), hot * 0.55)))
    c.drawRoundRect(skia.Rect.MakeXYWH(bx, by, bw, bh), 10 * s, 10 * s, P(INK, 0.3, stroke=2.5 * s))
    if amount:
        sz = fit(amount, 78 * s, bw - 40 * s, 20, 2)
        tnum(c, amount, bx + bw - 22 * s, by + bh / 2 + sz * 0.36, sz, INK, amt_a, acc_units=False)
    text(c, 'FOR', x + 64 * s, y + 356 * s, F5, 24 * s, INK, 'l', 0.5)
    text(c, memo, x + 184 * s, y + 358 * s, F5, 36 * s, INK, 'l', 0.8)
    c.drawRect(skia.Rect.MakeXYWH(x + 184 * s, y + 376 * s, w - 184 * s - 470 * s, 3 * s), P(INK, 0.3))
    # signature
    sg = skia.Path()
    sx, sy = x + w - 400 * s, y + 352 * s
    sg.moveTo(sx, sy)
    sg.cubicTo(sx + 40 * s, sy - 60 * s, sx + 70 * s, sy + 30 * s, sx + 110 * s, sy - 24 * s)
    sg.cubicTo(sx + 140 * s, sy - 60 * s, sx + 150 * s, sy + 26 * s, sx + 200 * s, sy - 12 * s)
    sg.cubicTo(sx + 240 * s, sy - 40 * s, sx + 260 * s, sy + 6 * s, sx + 320 * s, sy - 16 * s)
    c.drawPath(sg, P(INK, 0.7, stroke=4 * s))
    c.drawRect(skia.Rect.MakeXYWH(x + w - 424 * s, y + 376 * s, 360 * s, 3 * s), P(INK, 0.3))
    for i in range(26):
        if i % 9 != 8:
            c.drawRect(skia.Rect.MakeXYWH(x + 64 * s + i * 22 * s, y + h - 50 * s, 13 * s, 26 * s), P(INK, 0.35))
    c.restore()


def cheque_scene(t0, payee, phases=None, memo='', title='', date='', head=None, lines=(), caps=(), hot=None, y=220, name='cheque'):
    """the league's cheque, large. phases: the amount counting in its box (None = the box is still empty)."""
    w, h = 1240, 500
    x = W / 2 - w / 2

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        s, sfull, tb = phase_text(phases, t)
        ht = eo(pr(t, hot, 0.5)) if hot is not None else 0.0
        draw_cheque(c, x, y + 16 * (1 - a), w, h, a, payee, s, memo, title, date, hot=ht)
        swap_line(c, t, lines, y + h + 110, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def mini_cheque(c, x, y, w, h, a, hot=0.0):
    """a small cheque with no words: the paper, the two lines, the amount box"""
    if a <= 0:
        return
    sp = P('#000000', 0.45 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 8))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 2, y + 7, w - 4, h), 6, 6, sp)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 6, 6, P(mix(PAPER_K, AT(), 0.35 * hot), a))
    c.drawRect(skia.Rect.MakeXYWH(x + 3, y + 3, w - 6, 5), P(A(), 0.9 * a))
    c.drawRect(skia.Rect.MakeXYWH(x + 12, y + h * 0.42, w * 0.46, 3), P(INK, 0.4 * a))
    c.drawRect(skia.Rect.MakeXYWH(x + 12, y + h * 0.66, w * 0.46, 3), P(INK, 0.4 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + w * 0.62, y + h * 0.30, w * 0.31, h * 0.34), 3, 3, P(mix(PAPER_D, A(), hot), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + w * 0.62, y + h * 0.30, w * 0.31, h * 0.34), 3, 3, P(INK, 0.35 * a, stroke=1.5))
    if hot > 0:
        c.drawRoundRect(skia.Rect.MakeXYWH(x - 5, y - 5, w + 10, h + 10), 9, 9, P(AT(), hot * a, stroke=4))


def cheques32_scene(t0, t_deal, hi=(), head=None, counter=None, lines=(), caps=(), name='cheques32'):
    """one cheque becomes 32 identical ones, dealt out in four rows of eight. hi: [(t, index, label)] a cheque
    outlined in the accent, its label above the top row or below the bottom row."""
    cols, rows_ = 8, 4
    cw, ch = 196, 124
    mw, mh = 164, 84
    X0 = W / 2 - cols * cw / 2
    Y0 = 330

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if head:
            ha = eo(pr(t, head[1], 0.45))
            if counter and t >= counter[0] - 0.05:
                ta, tb, v0, v1, fmt = counter
                s = fmt(lerp(v0, v1, eo(pr(t, ta, tb - ta))))
                wv = tnum(None, fmt(v1), 0, 0, 64, CREAM)
                wl = tw(head[0], F4, 36)
                x = W / 2 - (wl + 26 + wv) / 2
                label(c, head[0], x, 150, 36, ha * 0.75, CREAM, 'l', F4)
                tnum(c, s, x + wl + 26 + wv, 158, 64, AT(), ha, acc_units=False)
            else:
                label(c, head[0], W / 2, 150, 36, ha * 0.75, CREAM, 'c', F4)
        hot = {}
        for (th, idx, lab) in hi:
            hot[idx] = (eo(pr(t, th, 0.45)), lab)
        for i in reversed(range(32)):
            r, k = divmod(i, cols)
            u = eio(pr(t, t_deal + 0.035 * i, 0.55))
            tx, ty = X0 + k * cw + (cw - mw) / 2, Y0 + r * ch + (ch - mh) / 2
            sx, sy = W / 2 - mw / 2, Y0 + 2 * ch - mh / 2 - i * 0.6
            h_ = hot.get(i, (0.0, ''))[0]
            mini_cheque(c, lerp(sx, tx, u), lerp(sy, ty, u), mw, mh, a, h_)
        for i, (h_, lab) in hot.items():
            if h_ <= 0:
                continue
            r, k = divmod(i, cols)
            xm = X0 + k * cw + cw / 2
            if r == 0:
                yy = Y0 + (ch - mh) / 2 - 16
                c.drawRect(skia.Rect.MakeXYWH(xm - 1.5, yy - 36, 3, 30), P(AT(), 0.8 * h_))
                label(c, lab, xm, yy - 50, 36, h_, AT(), 'c', F6)
            else:
                yy = Y0 + r * ch + (ch + mh) / 2 + 16
                c.drawRect(skia.Rect.MakeXYWH(xm - 1.5, yy + 6, 3, 30), P(AT(), 0.8 * h_))
                label(c, lab, xm, yy + 76, 36, h_, AT(), 'c', F6)
        swap_line(c, t, lines, 966)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def mid_cheque(c, x, y, w, h, a, amount, payee):
    if a <= 0:
        return
    c.saveLayerAlpha(None, int(255 * a))
    shadow(c, x, y, w, h, 12, 1.0, 18, 12)
    rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 12, 12)
    c.drawRRect(rr, P(PAPER_K))
    c.save(); c.clipRRect(rr, True)
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, 10), P(A(), 0.9))
    c.drawRect(skia.Rect.MakeXYWH(x, y + h - 34, w, 34), P(PAPER_D))
    c.restore()
    text(c, 'PAY TO', x + 30, y + 58, F5, 19, INK, 'l', 0.5)
    text(c, payee, x + 30, y + 98, F6, 31, INK, 'l', 0.92)
    c.drawRect(skia.Rect.MakeXYWH(x + 30, y + 112, w - 60, 2.5), P(INK, 0.3))
    bw, bh = 250, 84
    c.drawRoundRect(skia.Rect.MakeXYWH(x + w - bw - 30, y + 134, bw, bh), 8, 8, P(PAPER_D))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + w - bw - 30, y + 134, bw, bh), 8, 8, P(INK, 0.3, stroke=2))
    if amount:
        tnum(c, amount, x + w - 46, y + 134 + bh / 2 + 21, 58, INK, 1.0, acc_units=False)
    for i in range(9):
        c.drawRect(skia.Rect.MakeXYWH(x + 30 + i * 15, y + h - 26, 9, 16), P(INK, 0.35))
    c.restore()


def cheques_row_scene(t0, items, payee, head=None, lines=(), caps=(), name='cheques3'):
    """three cheques side by side. items: [(t_in, name above, [(ta, tb, v0, v1, fmt)], line below)]"""
    n = len(items)
    w, h, gap = 520, 262, 44
    x0 = W / 2 - (n * w + (n - 1) * gap) / 2
    y = 400

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 130)
        for i, (ti, top, phases, below) in enumerate(items):
            u = eo(pr(t, ti, 0.5))
            if u <= 0:
                continue
            x = x0 + i * (w + gap)
            s, sfull, tb = phase_text(phases, t)
            label(c, top, x + w / 2, y - 44, 44, u * a, CREAM, 'c', F6)
            mid_cheque(c, x, y + 18 * (1 - u), w, h, u * a, s, payee)
            label(c, below, x + w / 2, y + h + 76, 36, 0.78 * u * a, CREAM, 'c', F4)
        swap_line(c, t, lines, 900, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the field, seen from above, cut along its length ----------
def draw_field(c, x, y, L, Hh, a):
    shadow(c, x - 16, y - 16, L + 32, Hh + 32, 14, a, 28)
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 16, y - 16, L + 32, Hh + 32), 12, 12, P(TURF_D, a))
    c.drawRect(skia.Rect.MakeXYWH(x, y, L, Hh), P(TURF, a))


def field_lines(c, x, y, L, Hh, a):
    ez = L / 12
    for k in (0, 11):
        c.drawRect(skia.Rect.MakeXYWH(x + k * ez, y, ez, Hh), P('#000000', 0.16 * a))
    for k in range(1, 12):
        c.drawRect(skia.Rect.MakeXYWH(x + k * ez - 2, y, 4, Hh), P(CREAM, (0.75 if k in (1, 11) else 0.42) * a))
    for k in range(10):
        xm = x + ez + k * ez + ez / 2
        c.drawRect(skia.Rect.MakeXYWH(xm - 1, y, 2, Hh), P(CREAM, 0.2 * a))
    for i in range(1, 100):
        xm = x + ez + i * ez / 10
        for fy in (0.0, 0.345, 0.655, 1.0):
            yy = y + Hh * fy - (0 if fy == 0 else 12 if fy == 1 else 6)
            c.drawRect(skia.Rect.MakeXYWH(xm - 1, yy, 2, 12), P(CREAM, 0.3 * a))
    c.drawRect(skia.Rect.MakeXYWH(x, y, L, Hh), P(CREAM, 0.7 * a, stroke=4))


def field_scene(t0, segs, whole=None, head=None, lines=(), caps=(), total=None, L=1500, Hh=310, y0=455, name='field'):
    """segs: [(size, label, value text, t_in, style)] style 'acc' (bright turf) | 'dim' | 'you' (cream). Each part is
    bracketed above the field with its value and label; whole: (text, t) a bracket under the whole field."""
    X0 = W / 2 - L / 2
    tot = total or sum(s[0] for s in segs)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        draw_field(c, X0, y0, L, Hh, a)
        cum = 0.0
        geo = []
        c.save()
        c.clipRect(skia.Rect.MakeXYWH(X0, y0, L, Hh))
        for j, (sz, lab, val, ti, style) in enumerate(segs):
            u = eo(pr(t, ti, 0.7))
            x0, x1 = X0 + cum / tot * L, X0 + (cum + sz) / tot * L
            geo.append((x0, x1, u))
            if u > 0:
                r = skia.Rect.MakeLTRB(x0, y0, x0 + (x1 - x0) * u, y0 + Hh)
                if style == 'acc':
                    c.drawRect(r, P(A(), 0.95 * a))
                elif style == 'you':
                    c.drawRect(r, P(CREAM, 0.82 * a))
                else:
                    c.drawRect(r, P('#000000', 0.5 * a))
            cum += sz
        c.restore()
        field_lines(c, X0, y0, L, Hh, a)
        for j, ((sz, lab, val, ti, style), (x0, x1, u)) in enumerate(zip(segs, geo)):
            if u <= 0:
                continue
            if j > 0:
                c.drawRect(skia.Rect.MakeXYWH(x0 - 4, y0 - 16, 8, Hh + 32), P(INKD, a * u))
            by = y0 - 44
            col_ = AT() if style == 'acc' else CREAM
            al = u * (1.0 if style != 'dim' else 0.7)
            c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 10, by, max((x1 - x0 - 20) * u, 2), 5), 2, 2, P(col_, 0.8 * al))
            for ex in (x0 + 10, x0 + 10 + max((x1 - x0 - 20) * u, 2) - 5):
                c.drawRect(skia.Rect.MakeXYWH(ex, by, 5, 16), P(col_, 0.8 * al))
            xm = (x0 + x1) / 2
            label(c, lab, xm, by - 22, 36, al, col_, 'c', F5)
            if val:
                label(c, val, xm, by - 76, 68, al, col_, 'c', F7)
        if whole:
            wa = eo(pr(t, whole[1], 0.5))
            if wa > 0:
                by = y0 + Hh + 36
                c.drawRoundRect(skia.Rect.MakeXYWH(X0, by, L, 5), 2, 2, P(CREAM, 0.6 * wa))
                for ex in (X0, X0 + L - 5):
                    c.drawRect(skia.Rect.MakeXYWH(ex, by - 11, 5, 16), P(CREAM, 0.6 * wa))
                label(c, whole[0], W / 2, by + 52, 36, 0.8 * wa, CREAM, 'c', F5)
        swap_line(c, t, lines, y0 + Hh + 170, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the television set ----------
def tv_scene(t0, tiles, phases=None, flines=(), extra=None, hi=None, dimt=None, head=None, lines=(), caps=(), old=False, name='tv'):
    """a television whose screen shows who pays: tiles: [(plain name, t_in)]; extra: (name, sub, t_in) a wider tile in
    a second row; hi: (index, t) one tile turns to the accent; dimt: the first row dims; phases: the figure on the
    screen; flines: [(t, text)] the small line under the figure. old=True draws a 1962 set with knobs and an aerial."""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        dy = 14 * (1 - a)
        if old:
            BX, BY, BW, BH = 440, 250 + dy, 1040, 570
            for sgn in (-1, 1):
                c.drawLine(W / 2, BY + 6, W / 2 + sgn * 250, BY - 110, P(PAN2, a, stroke=11))
                c.drawCircle(W / 2 + sgn * 250, BY - 110, 11, P(EDGE, 0.5 * a))
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 60, BY - 22, 120, 40), 18, 18, P(PAN2, a))
            for lx in (BX + 90, BX + BW - 130):
                c.drawRect(skia.Rect.MakeXYWH(lx, BY + BH - 4, 40, GROUND - BY - BH + 4), P(PAN2, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(BX - 60, GROUND, BW + 120, 9), 4, 4, P(EDGE, 0.28 * a))
            panel(c, BX, BY, BW, BH, 46, a, fill='#3A2C1E')
            SX, SY, SW, SH = BX + 40, BY + 40, 720, BH - 80
            c.drawRoundRect(skia.Rect.MakeXYWH(SX, SY, SW, SH), 72, 72, P(LCD, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(SX + 1, SY + 1, SW - 2, SH - 2), 72, 72, P(EDGE, 0.14 * a, stroke=3))
            kx = BX + 900
            for ky in (BY + 130, BY + 268):
                c.drawCircle(kx, ky, 50, P(LCD, a))
                c.drawCircle(kx, ky, 40, P(PAN2, a))
                c.drawLine(kx, ky, kx + 20, ky - 26, P(EDGE, 0.5 * a, stroke=6))
            for i in range(6):
                c.drawRoundRect(skia.Rect.MakeXYWH(kx - 60, BY + 370 + i * 24, 120, 9), 4, 4, P(LCD, a))
            fbase, fsz = SY + 300, 136
        else:
            BX, BY, BW, BH = 350, 140 + dy, 1220, 660
            c.drawRect(skia.Rect.MakeXYWH(W / 2 - 70, BY + BH - 4, 140, GROUND - 36 - BY - BH + 4), P(PAN2, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 300, GROUND - 36, 600, 22), 10, 10, P(PAN2, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 560, GROUND - 14, 1120, 9), 4, 4, P(EDGE, 0.28 * a))
            panel(c, BX, BY, BW, BH, 28, a)
            SX, SY, SW, SH = BX + 24, BY + 24, BW - 48, BH - 48
            glass(c, SX, SY, SW, SH, 12, a)
            fbase, fsz = (SY + 452, 168) if extra else (SY + 400, 190)
        c.drawRoundRect(skia.Rect.MakeXYWH(SX, SY, SW, SH), 72 if old else 12, 72 if old else 12,
                        rad(SX + SW / 2, SY + SH * 0.45, SW * 0.6, [(0, A(), 0.10 * a), (1, A(), 0.0)]))
        nt = len(tiles)
        tw_, th_, gp = (206, 104, 20) if not old else (220, 92, 20)
        tx0 = SX + (SW - nt * tw_ - (nt - 1) * gp) / 2
        ty = SY + (36 if not old else 54)
        dm = 1 - 0.55 * eo(pr(t, dimt, 0.5)) if dimt is not None else 1.0
        for i, (nm, ti) in enumerate(tiles):
            u = eo(pr(t, ti, 0.4))
            if u <= 0:
                continue
            h_ = eo(pr(t, hi[1], 0.5)) if (hi and hi[0] == i) else 0.0
            al = a * u * (1.0 if h_ > 0 else dm)
            x = tx0 + i * (tw_ + gp)
            c.drawRoundRect(skia.Rect.MakeXYWH(x, ty + 10 * (1 - u), tw_, th_), 14, 14, P(mix(PAN2, A(), h_), al))
            label(c, nm, x + tw_ / 2, ty + 10 * (1 - u) + th_ / 2 + 14, 40, al, mix(CREAM, Hs.ON_ACC, h_), 'c', F6)
        if extra:
            nm, sub, te = extra
            u = eo(pr(t, te, 0.45))
            if u > 0:
                w1, w2 = tw(nm, F6, 40), tw(sub, F4, 32)
                ew = w1 + w2 + 22 + 80
                x = SX + SW / 2 - ew / 2
                y = ty + th_ + 22 + 10 * (1 - u)
                c.drawRoundRect(skia.Rect.MakeXYWH(x, y, ew, th_), 14, 14, P(A(), a * u))
                label(c, nm, x + 40, y + th_ / 2 + 14, 40, a * u, Hs.ON_ACC, 'l', F6)
                label(c, sub, x + 40 + w1 + 22, y + th_ / 2 + 12, 32, a * u * 0.85, Hs.ON_ACC, 'l', F5)
        s, sfull, tb = phase_text(phases, t)
        if s is not None:
            fa = a * eo(pr(t, phases[0][0] - 0.05, 0.3))
            sz = fit(sfull, fsz, SW - 120, 60, 6) * settle(t, tb)
            wv = tnum(None, s, 0, 0, sz, CREAM)
            tnum(c, s, SX + SW / 2 + wv / 2, fbase, sz, CREAM, fa)
        for i, (tl, txt) in enumerate(flines):
            la = eo(pr(t, tl, 0.5))
            if i + 1 < len(flines):
                la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.35))
            if la > 0:
                label(c, txt, SX + SW / 2, fbase + (66 if not old else 62), 36 if not old else 32, 0.8 * la * a, CREAM, 'c', F4)
        swap_line(c, t, lines, 962)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
