"""Gas station film, third set of drawings (the full film, 27 Nov 2026). Same solid-panel look as gas_draw2.
Rules these follow (skill section 22): every figure sits on an object from a gas station; no source credits under
figures; no text across the lines of a drawing (labels sit in clear space, tied on with a bracket or leader)."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import (PAN, PAN2, LCD, EDGE, panel, glass, tnum, head_, swap_line, tail, mini_station, _cup, _car,
                       _pump_small, GY)

INKD = '#0B0908'


def figure_line(c, t, fig, y=250, size=150):
    """a counting figure with one small line under it. fig: (phases [(t_a, t_b, v0, v1, fmt)], lines [(t, text)])"""
    phases, lines = fig
    if t < phases[0][0] - 0.15:
        return
    cur = phases[0]
    for p in phases:
        if t >= p[0]:
            cur = p
    ta, tb, v0, v1, fmt = cur
    a = eo(pr(t, phases[0][0] - 0.15, 0.35))
    s = fmt(lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01)))))
    wv = tnum(c, s, -9999, 0, size, CREAM, 0)
    tnum(c, s, W / 2 + wv / 2, y, size * settle(t, tb), CREAM, a)
    swap_line(c, t, lines, y + 66, 38)


# ---------- the price sign, as a display for any one figure ----------
def sign2_scene(t0, phases, words, caps=(), lines=()):
    """the sign out the front showing one figure that can change. phases: [(t_a, t_b, v0, v1, fmt)];
    words: [(t, text)] the small word on the glass (changes with the figure); lines: [(t, text)] under the sign."""
    PW, PH_ = 860, 500
    X0, Y0 = W / 2 - PW / 2, 110

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        dy = 16 * (1 - a)
        c.drawRect(skia.Rect.MakeXYWH(W / 2 - 46, Y0 + PH_ + dy - 4, 92, 860 - Y0 - PH_), P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 360, 856, 720, 10), 5, 5, P(EDGE, 0.30 * a))
        panel(c, X0, Y0 + dy, PW, PH_, 28, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 36, Y0 + 36 + dy, PW - 72, 104), 14, 14, P(EDGE, 0.16 * a))
        glass(c, X0 + 36, Y0 + 168 + dy, PW - 72, 296, 16, a)
        for i, (tw_, txt) in enumerate(words):
            wa = eo(pr(t, tw_, 0.4))
            if i + 1 < len(words):
                wa *= 1 - eo(pr(t, words[i + 1][0] - 0.1, 0.3))
            label(c, txt, X0 + 74, Y0 + 232 + dy, 38, 0.72 * a * wa, CREAM, 'l', F5)
        if t >= phases[0][0] - 0.05:
            cur = phases[0]
            for p in phases:
                if t >= p[0]:
                    cur = p
            ta, tb, v0, v1, fmt = cur
            s = fmt(lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01)))))
            size = 200
            wv = tnum(c, s, -9999, 0, size, CREAM, 0)
            while wv > PW - 150:
                size -= 10; wv = tnum(c, s, -9999, 0, size, CREAM, 0)
            fa = eo(pr(t, phases[0][0] - 0.05, 0.3)) * a
            glow = P(A(), 0.35 * fa)
            glow.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 22))
            sc_ = settle(t, tb)
            c.save(); c.translate(W / 2, Y0 + 350 + dy); c.scale(sc_, sc_); c.translate(-W / 2, -(Y0 + 350 + dy))
            c.saveLayer(None, glow); tnum(c, s, W / 2 + wv / 2, Y0 + 426 + dy, size, A(), 1.0, acc_units=False); c.restore()
            tnum(c, s, W / 2 + wv / 2, Y0 + 426 + dy, size, AT(), fa, acc_units=False)
            c.restore()
        swap_line(c, t, lines, 940)
        tail(c, t, caps, None, 1030)
    fn.__name__ = 'sign2'
    return fn


# ---------- the cigarette rack behind the counter ----------
def rack_scene(t0, steps, rows=5, cols=17, head=None, lines=(), fig=None, caps=()):
    """the wall of packs behind the till. steps: [(t, percent of the wall lit in the accent)];
    fig: figure_line tuple shown to the right; lines: under the rack."""
    PWK, PHK, GX, GY_ = 52, 84, 12, 26
    RW = cols * (PWK + GX) - GX
    X0, Y0 = 140, 250

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        panel(c, X0 - 40, Y0 - 40, RW + 80, rows * (PHK + GY_) + 54, 18, a)
        lit = 0.0
        for ts, n in steps:
            if t >= ts:
                lit = lit + (n / 100 * rows * cols - lit) * eio(pr(t, ts, 1.0))
        for r in range(rows):
            y = Y0 + r * (PHK + GY_)
            c.drawRect(skia.Rect.MakeXYWH(X0 - 20, y + PHK + 4, RW + 40, 8), P(INKD, a))
            for k in range(cols):
                i = k * rows + r            # light column by column so the lit block is one tidy block
                u = clamp(lit - i)
                x = X0 + k * (PWK + GX)
                c.drawRoundRect(skia.Rect.MakeXYWH(x, y, PWK, PHK), 5, 5, P(mix('#4A4238', A(), u), a))
                c.drawRect(skia.Rect.MakeXYWH(x, y, PWK, 22), P(mix('#5E5548', '#FFD2A8', u), a))
        cy = Y0 + rows * (PHK + GY_) + 60
        panel(c, X0 - 40, cy, RW + 80, 46, 12, a, fill=PAN2)
        if fig:
            phases, flines = fig
            if t >= phases[0][0] - 0.15:
                cur = phases[0]
                for p in phases:
                    if t >= p[0]:
                        cur = p
                ta, tb, v0, v1, fmt = cur
                fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
                s = fmt(lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01)))))
                xr = X0 + RW + 40 + 80
                wv = tnum(c, fmt(v1), -9999, 0, 132, CREAM, 0)
                tnum(c, s, xr + wv, Y0 + 190, 132 * settle(t, tb), CREAM, fa)
                for i, (tl, txt) in enumerate(flines):
                    la = eo(pr(t, tl, 0.5))
                    if i + 1 < len(flines):
                        la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.35))
                    for j, part in enumerate(txt.split('|')):
                        label(c, part, xr, Y0 + 256 + j * 46, 36, 0.8 * la, CREAM, 'l', F4)
        swap_line(c, t, lines, cy + 120)
        tail(c, t, caps, None, 1030)
    fn.__name__ = 'rack'
    return fn


# ---------- margins as fill levels ----------
def _pack(c, cx, base, h, a, fill=0.0):
    w = h * 0.62
    r = skia.Rect.MakeXYWH(cx - w / 2, base - h, w, h)
    c.drawRoundRect(r, 10, 10, P('#E9E2D4', a))
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(r, 10, 10), True)
    c.drawRect(skia.Rect.MakeLTRB(cx - w, base - h * fill, cx + w, base), P(A(), a))
    c.restore()
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w / 2 - 4, base - h - 10, w + 8, h * 0.24), 8, 8, P('#3D352B', a))


def _box(c, cx, base, h, a, fill=0.0):
    w = h * 1.25
    r = skia.Rect.MakeXYWH(cx - w / 2, base - h * 0.62, w, h * 0.62)
    c.drawRoundRect(r, 14, 14, P('#E9E2D4', a))
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(r, 14, 14), True)
    c.drawRect(skia.Rect.MakeLTRB(cx - w, base - h * 0.62 * fill, cx + w, base), P(A(), a))
    c.restore()
    lid = mkpath([(cx - w / 2 + 6, base - h * 0.62), (cx - w / 2 + 40, base - h * 0.94), (cx + w / 2 - 40, base - h * 0.94), (cx + w / 2 - 6, base - h * 0.62)], True)
    c.drawPath(lid, P('#3D352B', a))


def margin_scene(t0, items, head=None, lines=(), caps=()):
    """things from the store, each filled to its gross margin. items: [(kind 'pack'|'box'|'cup', label, pct, t_a, t_b)]"""
    n = len(items)
    xs = [W / 2 + (i - (n - 1) / 2) * 520 for i in range(n)]
    D = dict(pack=lambda c, x, a, f: _pack(c, x, 660, 330, a, f), box=lambda c, x, a, f: _box(c, x, 660, 330, a, f),
             cup=lambda c, x, a, f: _cup(c, x, 660, 320, a, f))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.45))
        if a <= 0:
            return
        head_(c, t, head, 130)
        panel(c, W / 2 - 860, 660, 1720, 38, 12, a, fill=PAN2)
        for (kind, lab, pct, ta, tb), x in zip(items, xs):
            u = eo(pr(t, ta - 0.7, 0.45))
            if u <= 0:
                continue
            g = eo(pr(t, ta, tb - ta))
            c.save(); c.translate(0, 20 * (1 - u)); D[kind](c, x, u, pct / 100 * g); c.restore()
            label(c, lab, x, 770, 40, u * 0.85, CREAM, 'c', F5)
            if t >= ta - 0.05:
                s = f'{pct * g:.0f}%'
                wv = tnum(c, f'{pct:.0f}%', -9999, 0, 110, CREAM, 0)
                tnum(c, s, x + wv / 2, 890, 110 * settle(t, tb), CREAM, u)
        swap_line(c, t, lines, 980)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'margin'
    return fn


# ---------- the till ----------
def till_scene(t0, rows, head=None, lines=(), caps=()):
    """the till on the counter: lit rows that count. rows: [(label, t_a, t_b, v0, v1, fmt, accent?)]"""
    n = len(rows)
    PW, RH = 1160, 170
    PH_ = 70 + n * (RH + 20) + 170
    X0, Y0 = W / 2 - PW / 2, 150 + (3 - n) * 40

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        panel(c, X0, Y0 + dy, PW, PH_, 30, a)
        y = Y0 + 44 + dy
        for (lab, ta, tb, v0, v1, fmt, *acc) in rows:
            glass(c, X0 + 44, y, PW - 88, RH, 16, a)
            ra = eo(pr(t, ta - 0.3, 0.4))
            label(c, lab, X0 + 80, y + RH / 2 + 12, 36, 0.7 * a * ra, CREAM, 'l', F5)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                size = 112
                room = PW - 168 - tw(lab, F5, 36) - 50      # the figure shrinks rather than run into its label
                while tnum(c, fmt(v1), -9999, 0, size, CREAM, 0) > room and size > 60:
                    size -= 6
                size *= settle(t, tb)
                tnum(c, fmt(lerp(v0, v1, u)), X0 + PW - 84, y + RH / 2 + size * 0.36, size, AT() if (acc and acc[0]) else CREAM, a)
            y += RH + 20
        for r in range(2):
            for k in range(9):
                c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 50 + k * 84, y + 12 + r * 62, 70, 48), 9, 9, P(PAN2, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 + PW - 300, y + 12, 250, 110), 12, 12, P(LCD, a))
        c.drawRoundRect(skia.Rect.MakeXYWH(X0 + PW - 220, y + 56, 90, 20), 8, 8, P(EDGE, 0.3 * a))
        swap_line(c, t, lines, Y0 + PH_ + 76)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'till'
    return fn


# ---------- the crew ----------
def crew_scene(t0, phases, n=10, head=None, lines=(), caps=()):
    """ten people behind the counter; over a year they are replaced one by one. phases: [(t_a, t_b, pct)] the share of
    the crew replaced in a year: each person is redrawn in the accent as their turn comes (130% wraps round)."""
    xs = [W / 2 + (i - (n - 1) / 2) * 150 for i in range(n)]
    BY = 640

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        cur, val = None, 0.0
        for (ta, tb, pct) in phases:
            if t >= ta:
                cur = (ta, tb, pct)
        if cur:
            val = cur[2] * eio(pr(t, cur[0], cur[1] - cur[0]))
        done = val / 100 * n
        for i, x in enumerate(xs):
            first = clamp(done - i)
            second = clamp(done - n - i)
            col_ = mix(mix('#6B6154', A(), first), '#FFD2A8', second)
            c.drawCircle(x, BY - 250, 44, P(col_, a))
            body = mkpath([(x - 62, BY), (x - 62, BY - 130), (x - 30, BY - 190), (x + 30, BY - 190), (x + 62, BY - 130), (x + 62, BY)], True)
            c.drawPath(body, P(col_, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(x - 22, BY - 150, 44, 26), 6, 6, P(LCD, 0.55 * a))
        panel(c, W / 2 - 860, BY, 1720, 60, 12, a, fill=PAN2)
        if cur:
            s = f'{val:.0f}%'
            wv = tnum(c, f'{cur[2]:.0f}%', -9999, 0, 150, CREAM, 0)
            tnum(c, s, W / 2 + wv / 2, BY + 240, 150 * settle(t, cur[1]), CREAM, eo(pr(t, phases[0][0], 0.3)))
        swap_line(c, t, lines, BY + 310)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'crew'
    return fn


# ---------- a 1913 curb pump ----------
def oldpump_scene(t0, t_a, t_b, value, fmt, head=None, lines=(), caps=()):
    """a hand-cranked curb pump with a glass globe; its dial counts the day's gallons"""
    CX, BASE = 620, 880

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(CX - 430, BASE, 1600, 6), 3, 3, P(EDGE, 0.25 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(CX - 130, BASE - 36, 260, 36), 8, 8, P(PAN2, a))
        panel(c, CX - 92, BASE - 560, 184, 524, 26, a)
        c.drawCircle(CX, BASE - 650, 92, P('#E9E2D4', 0.92 * a))
        c.drawCircle(CX, BASE - 650, 92, P(A(), 0.25 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(CX - 44, BASE - 574, 88, 30), 8, 8, P(PAN2, a))
        c.drawCircle(CX, BASE - 420, 66, P(LCD, a)); c.drawCircle(CX, BASE - 420, 66, P(EDGE, 0.2 * a, stroke=3))
        u = eo(pr(t, t_a, t_b - t_a))
        ang = -math.pi * 0.75 + u * math.pi * 1.5
        c.drawLine(CX, BASE - 420, CX + 48 * math.cos(ang), BASE - 420 + 48 * math.sin(ang), P(AT(), a, stroke=6))
        c.drawLine(CX + 92, BASE - 330, CX + 170, BASE - 330, P(PAN2, a, stroke=14))
        c.drawCircle(CX + 176, BASE - 330, 16, P(EDGE, 0.5 * a))
        hp = skia.Path(); hp.moveTo(CX - 92, BASE - 250); hp.cubicTo(CX - 240, BASE - 260, CX - 250, BASE - 60, CX - 170, BASE - 90)
        c.drawPath(hp, P(INKD, a, stroke=18)); c.drawPath(hp, P(PAN2, a, stroke=11))
        if t >= t_a - 0.1:          # the figure, to the right, clear of the pump
            fa = eo(pr(t, t_a - 0.1, 0.3))
            s = fmt(value * u)
            wv = tnum(c, fmt(value), -9999, 0, 230, CREAM, 0)
            tnum(c, s, 1060 + wv, 520, 230 * settle(t, t_b), CREAM, fa)
            for i, (tl, txt) in enumerate(lines):
                la = eo(pr(t, tl, 0.5))
                if i + 1 < len(lines):
                    la *= 1 - eo(pr(t, lines[i + 1][0] - 0.1, 0.35))
                label(c, txt, 1064, 600, 40, 0.8 * la, CREAM, 'l', F4)
        tail(c, t, caps, None, 1036)
    fn.__name__ = 'oldpump'
    return fn


# ---------- small stations in rows, with more steps ----------
def stations2_scene(t0, total, steps, cols=20, scale=1.0, head=None, counter=None, legend=None, lines=(), caps=()):
    """steps: [(t, kind, n)] 'lit' first n light up; 'mark' first n turn to the accent; 'dim' the last n go dark;
    'bright' the last n stay bright while the unmarked middle dims (a second group).
    counter: [(t_a, t_b, v0, v1, fmt)] beside the heading."""
    scale = min(scale, 1720 / (cols * 96))          # never wider than the frame
    rows = math.ceil(total / cols)
    CW, CH = 96 * scale, 104 * scale
    X0 = W / 2 - cols * CW / 2 + CW / 2 + 8 * scale
    Y0 = 560 - rows * CH / 2 + CH - 6

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        hy = Y0 - CH - 30
        if head:
            ha = eo(pr(t, head[1], 0.45))
            if counter and t >= counter[0][0] - 0.1:
                cur = counter[0]
                for p in counter:
                    if t >= p[0]:
                        cur = p
                ta, tb, v0, v1, fmt = cur
                s = fmt(lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01)))))
                wv = tnum(c, fmt(v1), -9999, 0, 64, CREAM, 0)
                wl = tw(head[0], F4, 36)
                x = W / 2 - (wl + 26 + wv) / 2
                label(c, head[0], x, hy, 36, ha * 0.75, CREAM, 'l', F4)
                tnum(c, s, x + wl + 26 + wv, hy + 8, 64, AT(), ha)
            else:
                label(c, head[0], W / 2, hy, 36, ha * 0.75, CREAM, 'c', F4)
        st = dict(lit=0.0, mark=0.0, dim=0.0, bright=0.0)
        tl_ = dict(lit=None, mark=None, dim=None, bright=None)
        for ts, kind, n_ in steps:
            if t >= ts:
                st[kind] = n_; tl_[kind] = ts
        for i in range(total):
            r, k = divmod(i, cols)
            lit = eo(pr(t, tl_['lit'] + 0.9 * (k + r * 0.6) / cols, 0.5)) if (tl_['lit'] is not None and i < st['lit']) else 0.0
            mk = eo(pr(t, tl_['mark'] + 0.8 * i / max(st['mark'], 1), 0.4)) if (tl_['mark'] is not None and i < st['mark']) else 0.0
            if tl_['dim'] is not None and i >= total - st['dim']:
                lit *= 1 - eo(pr(t, tl_['dim'] + 0.9 * (total - 1 - i) / max(st['dim'], 1), 0.5))
            al = a
            if tl_['bright'] is not None and st['mark'] <= i < total - st['bright']:
                al = a * (1 - 0.6 * eo(pr(t, tl_['bright'], 0.6)))
            mini_station(c, X0 + k * CW, Y0 + r * CH, scale, al, lit, mk)
            c.drawRect(skia.Rect.MakeXYWH(X0 + k * CW - 46 * scale, Y0 + r * CH, 92 * scale, 2), P(EDGE, 0.12 * a))
        if legend:
            label(c, legend, W / 2, Y0 + (rows - 1) * CH + 52, 28, a * 0.55, CREAM, 'c', F5)
        swap_line(c, t, lines, Y0 + (rows - 1) * CH + 112)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'stations'
    return fn


# ---------- the name on the canopy: the supply contract ----------
def brand_scene(t0, t_panel, years=None, give=(), get=(), back=None, head=None, caps=()):
    """a canopy fascia; the brand's panel is hung on it (a plain block, no logo). Under it, what the contract takes and
    gives. years: (t, n, text) a bar that fills; give / get: [(t, text)]; back: (t, text) the panel comes off again."""
    FX, FY, FW, FH = 210, 200, 1500, 120

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for px in (FX + 110, FX + FW - 110):
            c.drawRect(skia.Rect.MakeXYWH(px - 16, FY + FH, 32, 110), P(PAN2, a))
        panel(c, FX, FY, FW, FH, 14, a, fill='#4A4136')
        c.drawRect(skia.Rect.MakeXYWH(FX + 14, FY + FH - 8, FW - 28, 6), P('#FFF3DC', 0.5 * a))
        u = eo(pr(t, t_panel, 0.7))
        off = 0.0
        if back:
            off = eio(pr(t, back[0], 0.8))
        if u > 0:
            py = FY + 20 - 150 * (1 - u) - 150 * off
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 300, py, 600, FH - 40), 12, 12, P(A(), u * (1 - off)))
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 240, py + 26, 180, 28), 10, 10, P(Hs.ON_ACC, 0.35 * u * (1 - off)))
        colx = (FX + 60, W / 2 + 60)
        for (title, items, x) in (('the station must', give, colx[0]), ('the station gets', get, colx[1])):
            if items:
                ta = eo(pr(t, items[0][0] - 0.2, 0.4))
                label(c, title, x, 470, 34, 0.6 * ta, CREAM, 'l', F5)
                c.drawRoundRect(skia.Rect.MakeXYWH(x, 488, 560 * ta, 4), 2, 2, P(EDGE, 0.3))
                for i, (ti, txt) in enumerate(items):
                    ia = eo(pr(t, ti, 0.45))
                    label(c, txt, x, 560 + i * 74 + 8 * (1 - ia), 46, ia, CREAM, 'l', F6)
        if years:
            ya = eo(pr(t, years[0], 0.4))
            if ya > 0:
                bx, by, bw = FX, 880, FW
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, by, bw, 26), 9, 9, P(EDGE, 0.2 * ya))
                g = eio(pr(t, years[0], 1.6))
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, by, bw * g, 26), 9, 9, P(A(), ya))
                for k in range(years[1] + 1):
                    c.drawRect(skia.Rect.MakeXYWH(bx + bw * k / years[1] - 1, by + 34, 2, 12), P(EDGE, 0.4 * ya))
                label(c, years[2], W / 2, by + 96, 40, ya, AT(), 'c', F6)
        if back:
            ba = eo(pr(t, back[0] + 0.4, 0.5))
            label(c, back[1], W / 2, 380, 40, ba, AT(), 'c', F6)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'brand'
    return fn


# ---------- two signs across the street ----------
def twosigns_scene(t0, left, right, labels, head=None, lines=(), caps=(), fmt=lambda v: f'{v:.2f}', words=('regular', 'regular')):
    """two price signs facing each other across a road. left / right: [(t, value, seconds to get there)] each sign's
    figure over time; labels: (text under the left sign, text under the right sign)."""
    def val(keys, t):
        v = keys[0][1]
        for (tk, target, dur) in keys[1:]:
            if t >= tk:
                v = lerp(v, target, eio(pr(t, tk, dur)))
        return v

    def one(c, t, cx, keys, lab, a, word):
        PW, PH_ = 560, 330
        x0, y0 = cx - PW / 2, 210
        c.drawRect(skia.Rect.MakeXYWH(cx - 30, y0 + PH_ - 4, 60, 800 - y0 - PH_), P(PAN2, a))
        panel(c, x0, y0, PW, PH_, 22, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 26, y0 + 26, PW - 52, 64), 10, 10, P(EDGE, 0.16 * a))
        glass(c, x0 + 26, y0 + 108, PW - 52, 196, 12, a)
        label(c, word, x0 + 52, y0 + 150, 28, 0.7 * a, CREAM, 'l', F5)
        s = fmt(val(keys, t))
        size = 150
        wv = tnum(c, s, -9999, 0, size, CREAM, 0)
        while wv > PW - 110:
            size -= 8; wv = tnum(c, s, -9999, 0, size, CREAM, 0)
        tnum(c, s, cx + wv / 2, y0 + 282, size, AT(), a, acc_units=False)
        label(c, lab, cx, 880, 40, 0.85 * a, CREAM, 'c', F5)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        c.drawRoundRect(skia.Rect.MakeXYWH(120, 800, 1680, 8), 4, 4, P(EDGE, 0.28 * a))
        for k in range(7):          # the road's centre line, between the two signs
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 5, 250 + k * 78, 10, 44), 4, 4, P(EDGE, 0.22 * a))
        one(c, t, 520, left, labels[0], a, words[0])
        one(c, t, 1400, right, labels[1], a, words[1])
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'twosigns'
    return fn


# ---------- under the forecourt ----------
def tanks_scene(t0, t_tanks, leak=None, lift=None, head=None, fig=None, caps=()):
    """the ground cut open under a station: three tanks under the pumps. leak: t a stain spreads from the middle tank;
    lift: t one tank is lifted out; fig: figure_line tuple above the ground."""
    GL = 600

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        c.drawRoundRect(skia.Rect.MakeXYWH(560, GL - 250, 680, 46), 8, 8, P('#4A4136', a))
        for px in (620, 1180):
            c.drawRect(skia.Rect.MakeXYWH(px - 10, GL - 204, 20, 204), P(PAN2, a))
        for px in (790, 1010):
            c.drawRoundRect(skia.Rect.MakeXYWH(px - 28, GL - 120, 56, 120), 7, 7, P(PAN2, a))
            c.drawRoundRect(skia.Rect.MakeXYWH(px - 19, GL - 110, 38, 26), 4, 4, P(LCD, a))
        c.drawRect(skia.Rect.MakeXYWH(0, GL, W, H - GL), P('#1D1813', a))
        c.drawRect(skia.Rect.MakeXYWH(0, GL, W, 14), P('#5A4E40', a))
        u = eo(pr(t, t_tanks, 0.8))
        if leak is not None:
            lk = eio(pr(t, leak, 3.0))
            if lk > 0:
                st = P(A(), 0.55 * lk)
                st.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 40))
                c.drawOval(skia.Rect.MakeXYWH(900 - 300 * lk, 840, 600 * lk, 240 * lk), st)
        for i, tx in enumerate((380, 900, 1500)):
            up = 0.0
            if lift is not None and i == 2:
                up = eio(pr(t, lift, 1.6))
            ty = 720 - 400 * up
            ta = u * a
            r = skia.Rect.MakeXYWH(tx - 210, ty, 420, 170)
            c.drawRoundRect(r, 85, 85, P('#3A332A', ta)); c.drawRoundRect(r, 85, 85, P(EDGE, 0.25 * ta, stroke=3))
            c.drawRect(skia.Rect.MakeXYWH(tx - 6, GL + 14, 12, 720 - GL - 14), P(PAN2, ta * (1 - up)))
            if up > 0:
                c.drawLine(tx, ty, tx, 0, P(EDGE, 0.5 * up, stroke=4))
        if fig:
            figure_line(c, t, fig, 180, 120)
        tail(c, t, caps, None, 1050)
    fn.__name__ = 'tanks'
    return fn


# ---------- an average station against a big-box forecourt ----------
def bigbox_scene(t0, t_small, t_big, n=10, head=None, lines=(), caps=()):
    """one canopy with two pumps beside a very long one. Under each, what it sells in a day."""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        c.drawRoundRect(skia.Rect.MakeXYWH(80, GY, 1760, 8), 4, 4, P(EDGE, 0.28 * a))
        us, ub = eo(pr(t, t_small, 0.5)), eo(pr(t, t_big, 0.9))
        c.drawRoundRect(skia.Rect.MakeXYWH(130, GY - 330, 300, 54), 8, 8, P('#4A4136', a * us))
        for px in (170, 390):
            c.drawRect(skia.Rect.MakeXYWH(px - 9, GY - 276, 18, 276), P(PAN2, a * us))
        _pump_small(c, 280, a * us)
        label(c, 'an average station', 280, GY + 70, 36, 0.8 * us, CREAM, 'c', F5)
        tnum(c, '2,500', 280 + tnum(c, '2,500', -9999, 0, 84, CREAM, 0) / 2, GY + 170, 84, CREAM, us)
        label(c, 'gallons a day', 280, GY + 216, 30, 0.6 * us, CREAM, 'c', F4)
        x0, x1 = 560, 560 + 1240 * ub
        if ub > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(x0, GY - 330, x1 - x0, 54), 8, 8, P('#4A4136', a))
            for k in range(n):
                px = 640 + k * 120
                if px + 50 < x1:
                    _pump_small(c, px, a, 1.0)
            for px in (590, 1770):
                if px < x1:
                    c.drawRect(skia.Rect.MakeXYWH(px - 9, GY - 276, 18, 276), P(PAN2, a))
            la = eo(pr(t, t_big + 0.8, 0.5))
            label(c, 'a big-box forecourt', 1180, GY + 70, 36, 0.8 * la, CREAM, 'c', F5)
            tnum(c, '10×', 1180 + tnum(c, '10×', -9999, 0, 84, CREAM, 0) / 2, GY + 170, 84, AT(), la)
            label(c, 'as much, often', 1180, GY + 216, 30, 0.6 * la, CREAM, 'c', F4)
        tail(c, t, caps, None, 1050)
    fn.__name__ = 'bigbox'
    return fn


# ---------- 120 pumps ----------
def pumps_scene(t0, t_pumps, n=120, cols=30, sq=None, head=None, lines=(), caps=()):
    """rows of pumps appearing in a wave; sq: (t, big sq ft, small sq ft, big label, small label) two floor plans to scale"""
    CW, CH = 54, 92
    X0 = W / 2 - cols * CW / 2 + CW / 2
    Y0 = 250

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        rows = math.ceil(n / cols)
        sh = eio(pr(t, sq[0] - 0.4, 0.8)) if sq else 0.0
        c.save(); c.translate(0, -70 * sh)
        for i in range(n):
            r, k = divmod(i, cols)
            u = eo(pr(t, t_pumps + 1.6 * i / n, 0.35))
            if u > 0:
                x, y = X0 + k * CW, Y0 + r * CH
                c.drawRoundRect(skia.Rect.MakeXYWH(x - 15, y - 60 * u, 30, 60 * u), 4, 4, P(A(), a * (0.55 + 0.45 * u)))
                c.drawRoundRect(skia.Rect.MakeXYWH(x - 10, y - 54 * u, 20, 14), 2, 2, P(LCD, a * u))
                c.drawRoundRect(skia.Rect.MakeXYWH(x - 20, y, 40, 6), 2, 2, P('#3D352B', a))
        cnt = int(round(n * eo(pr(t, t_pumps, 1.9))))
        if t >= t_pumps:
            y = Y0 + (rows - 1) * CH + 150
            tnum(c, str(cnt), W / 2 - 20, y, 110, CREAM, a)
            label(c, 'pumps', W / 2 + 4, y - 4, 44, 0.8 * a, CREAM, 'l', F5)
        c.restore()
        if sq:
            ts, big, small, lb, ls = sq
            ua = eo(pr(t, ts, 0.6))
            if ua > 0:
                by = 990
                side = 190.0
                r1 = skia.Rect.MakeXYWH(520, by - side, side * 1.6, side)             # big footprint
                c.drawRoundRect(r1, 6, 6, P(EDGE, 0.22 * ua)); c.drawRoundRect(r1, 6, 6, P(EDGE, 0.5 * ua, stroke=3))
                k = math.sqrt(small / big)
                r2 = skia.Rect.MakeXYWH(1180, by - side * k, side * 1.6 * k, side * k)
                c.drawRoundRect(r2, 3, 3, P(A(), ua))
                label(c, lb, 520 + side * 1.6 + 30, by - side / 2 + 14, 38, ua, CREAM, 'l', F6)
                label(c, ls, 1180 + side * 1.6 * k + 30, by - side * k / 2 + 14, 38, ua * eo(pr(t, ts + 1.0, 0.5)), AT(), 'l', F6)
        swap_line(c, t, lines, 1040, 34)
        tail(c, t, caps, None, 1050)
    fn.__name__ = 'pumps'
    return fn


# ---------- pizza ----------
def pizza_scene(t0, t_pie, t_slice, frac, big, small, head=None, lines=(), caps=()):
    """a pizza as a year's sales; the slice lifted out is the gross profit. big / small: (text, label) the two figures
    set to the right of the pizza."""
    CX, CY, R = 560, 560, 300

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        u = eo(pr(t, t_pie, 0.6)) * a
        panel(c, CX - R - 70, CY - R - 70, 2 * R + 140, 2 * R + 140, 30, u, fill='#3A332A')
        us = eio(pr(t, t_slice, 0.9))
        a0 = -90.0
        sweep = 360 * frac
        mid = math.radians(a0 + sweep / 2)
        ox, oy = 46 * us * math.cos(mid), 46 * us * math.sin(mid)

        def wedge(cx, cy, s0, sw, col_, al):
            p = skia.Path(); p.moveTo(cx, cy); p.arcTo(skia.Rect.MakeXYWH(cx - R, cy - R, 2 * R, 2 * R), s0, sw, False); p.close()
            c.drawPath(p, P('#D9A55B', al))
            p2 = skia.Path(); p2.moveTo(cx, cy); p2.arcTo(skia.Rect.MakeXYWH(cx - R + 26, cy - R + 26, 2 * R - 52, 2 * R - 52), s0, sw, False); p2.close()
            c.drawPath(p2, P(col_, al))
        wedge(CX, CY, a0 + sweep, 360 - sweep, '#C8553D', u * (1 - 0.45 * us))
        wedge(CX + ox, CY + oy, a0, sweep, mix('#C8553D', A(), us), u)
        for k in range(14):       # pepperoni, kept off the cut lines
            ang = math.radians(a0 + sweep + 12 + k * (360 - sweep - 24) / 13)
            rr = R * (0.38 + 0.3 * (k % 2))
            c.drawCircle(CX + rr * math.cos(ang), CY + rr * math.sin(ang), 20, P('#8E2F22', u * (1 - 0.45 * us)))
        bx = 1010
        ba = eo(pr(t, t_pie + 0.3, 0.5))
        tnum(c, big[0], bx + tnum(c, big[0], -9999, 0, 130, CREAM, 0), 400, 130, CREAM, ba)
        label(c, big[1], bx + 4, 456, 38, 0.8 * ba, CREAM, 'l', F4)
        sa = eo(pr(t, t_slice + 0.3, 0.5))
        tnum(c, small[0], bx + tnum(c, small[0], -9999, 0, 130, CREAM, 0), 680, 130, AT(), sa)
        label(c, small[1], bx + 4, 736, 38, 0.9 * sa, AT(), 'l', F5)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1046)
    fn.__name__ = 'pizza'
    return fn


# ---------- the charger ----------
def charger_scene(t0, phases, words, timer=None, head=None, lines=(), caps=()):
    """a fast charger beside the old pump. Its screen shows one figure (phases, like the reader); words: [(t, text)]
    the words to the right of it ('first line|second line'); timer: (t_a, t_b, minutes) the screen counts a session up."""
    CX = 820

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, 880, 1640, 8), 4, 4, P(EDGE, 0.28 * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(300, 600, 150, 280), 12, 12, P(PAN2, 0.7 * a))      # the pump, small and dim
        c.drawRoundRect(skia.Rect.MakeXYWH(322, 624, 106, 60), 6, 6, P(LCD, 0.7 * a))
        panel(c, CX - 190, 170, 380, 710, 40, a)
        glass(c, CX - 150, 220, 300, 250, 16, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(CX - 150, 500, 300, 16), 8, 8, P(A(), 0.9 * a))
        cab = skia.Path(); cab.moveTo(CX + 190, 620); cab.cubicTo(CX + 420, 600, CX + 430, 860, CX + 300, 800)
        c.drawPath(cab, P(INKD, a, stroke=24)); c.drawPath(cab, P(PAN2, a, stroke=15))
        c.drawRoundRect(skia.Rect.MakeXYWH(CX + 268, 770, 64, 44), 10, 10, P(AT(), a))
        if timer and t >= timer[0]:
            m = timer[2] * eo(pr(t, timer[0], timer[1] - timer[0]))
            s = f'{int(m):d}:{int((m % 1) * 60):02d}'
            wv = tnum(c, f'{timer[2]}:00', -9999, 0, 110, CREAM, 0)
            tnum(c, s, CX + wv / 2, 380, 110, CREAM, a)
        elif phases and t >= phases[0][0] - 0.1:
            cur = phases[0]
            for p in phases:
                if t >= p[0]:
                    cur = p
            ta, tb, v0, v1, fmt = cur
            s = fmt(lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01)))))
            size = 110
            wv = tnum(c, s, -9999, 0, size, CREAM, 0)
            while wv > 270:
                size -= 6; wv = tnum(c, s, -9999, 0, size, CREAM, 0)
            tnum(c, s, CX + wv / 2, 380, size * settle(t, tb), CREAM, a * eo(pr(t, phases[0][0] - 0.1, 0.3)))
        for i, (tl, txt) in enumerate(words):          # to the right of the charger, clear of the cable
            la = eo(pr(t, tl, 0.5))
            if i + 1 < len(words):
                la *= 1 - eo(pr(t, words[i + 1][0] - 0.1, 0.35))
            for j, part in enumerate(txt.split('|')):
                label(c, part, CX + 470, 330 + j * 60, 50, la, CREAM if j else AT(), 'l', F6 if j == 0 else F4)
        swap_line(c, t, lines, 970)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'charger'
    return fn
