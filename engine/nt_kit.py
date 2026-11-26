"""NomicsTube drawing kit (27 Nov 2026): the solid-panel look of the gas station film as builders that take the
business's own objects as small drawing callbacks, so every film gets its own things without rebuilding the basics.

Rules these follow (skill sections 1 and 22): every figure sits on an object that belongs to the business; no source
credits under figures; no text across the lines of a drawing (labels sit in clear space, tied on with a bracket or a
leader); solid panels with soft shadows, never thin outline art.

  board_scene   an object with a lit display that counts rows of figures (a marquee, a departures board, a scoreboard,
                a slot machine's glass): deco(c, x, y, w, h, a, t) draws the object around the display
  split_scene   one long object cut along its length into who gets each part (a ticket, a boarding pass, a stack of
                chips laid on its side, a football field): shape(c, x, y, L, H, a) draws it and returns its clip path
  icons_scene   rows of one small thing (seats, slot machines, aircraft, stadium sections) that light, get marked, dim
  fill_scene    a few objects each filled to a percentage (a popcorn tub, a cup, a fuel tank)
  figure_scene  one object drawn large by obj(c, t, a) with a counting figure and a line beside or above it
  pair_scene_k  two of the same object side by side, each with its own figure over time
"""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, tnum, head_, swap_line, tail

INKD = '#0B0908'
PAPER_K = '#E9E2D4'


def cur_phase(phases, t):
    cur = phases[0]
    for p in phases:
        if t >= p[0]:
            cur = p
    return cur


def fig_value(phases, t):
    ta, tb, v0, v1, fmt = cur_phase(phases, t)
    return fmt(lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01))))), fmt(v1), tb


def fit(s, size, room, floor=56, step=6):
    while tnum(None, s, -9999, 0, size, CREAM, 0) > room and size > floor:
        size -= step
    return size


# tnum(None, ...) is used only to measure: make that safe
_tnum = tnum


def tnum(c, s, xr, base, size, color, a=1.0, fname=F7, acc_units=True):          # noqa: F811
    if c is None:
        f = font(fname, size)
        dw = max(f.measureText(d) for d in '0123456789')
        return sum(dw if ch.isdigit() else f.measureText(ch) for ch in s)
    return _tnum(c, s, xr, base, size, color, a, fname, acc_units)


# ---------- an object with a lit display that counts ----------
def board_scene(t0, rows, head=None, lines=(), caps=(), deco=None, over=None, pw=1160, rh=170, size=112, y0=None, name='board'):
    """rows: [(label, t_a, t_b, v0, v1, fmt, accent?)] one lit window each. deco / over: callbacks
    (c, x, y, w, h, a, t) that draw the object behind and in front of the panel (x, y, w, h = the panel's box)."""
    n = len(rows)
    ph = 70 + n * (rh + 20) + 30
    X0 = W / 2 - pw / 2
    Y0 = y0 if y0 is not None else 200 + (3 - n) * 50

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        if deco:
            deco(c, X0, Y0 + dy, pw, ph, a, t)
        panel(c, X0, Y0 + dy, pw, ph, 30, a)
        y = Y0 + 44 + dy
        for (lab, ta, tb, v0, v1, fmt, *acc) in rows:
            glass(c, X0 + 44, y, pw - 88, rh, 16, a)
            ra = eo(pr(t, ta - 0.3, 0.4))
            label(c, lab, X0 + 80, y + rh / 2 + 12, 36, 0.7 * a * ra, CREAM, 'l', F5)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                sz = fit(fmt(v1), size, pw - 168 - tw(lab, F5, 36) - 50) * settle(t, tb)
                tnum(c, fmt(lerp(v0, v1, u)), X0 + pw - 84, y + rh / 2 + sz * 0.36, sz, AT() if (acc and acc[0]) else CREAM, a)
            y += rh + 20
        if over:
            over(c, X0, Y0 + dy, pw, ph, a, t)
        swap_line(c, t, lines, min(Y0 + ph + 150, 980))
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- one long object cut into who gets each part ----------
def split_scene(t0, segs, shape, head=None, lines=(), caps=(), L=1440, Hh=220, y0=520, total=None, name='split'):
    """segs: [(size, label, value text, t_in, style)] style 'acc' | 'dim' | 'you' (cream). shape(c, x, y, L, H, a)
    draws the object and returns the path the fills are clipped to. Each part gets a bracket above the object with
    its value and label over it (two heights, so narrow neighbours do not collide). total: sum the object stands for."""
    X0 = W / 2 - L / 2
    tot = total or sum(s[0] for s in segs)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        clip = shape(c, X0, y0, L, Hh, a)
        cum = 0.0
        c.save()
        c.clipPath(clip, skia.ClipOp.kIntersect, True)
        geo = []
        for j, (sz, lab, val, ti, style) in enumerate(segs):
            u = eo(pr(t, ti, 0.6))
            x0, x1 = X0 + cum / tot * L, X0 + (cum + sz) / tot * L
            geo.append((x0, x1, u))
            if u > 0:
                r = skia.Rect.MakeLTRB(x0, y0 - 20, x0 + (x1 - x0) * u, y0 + Hh + 20)
                if style == 'acc':
                    c.drawRect(r, P(A(), 0.9 * a))
                elif style == 'you':
                    c.drawRect(r, P(CREAM, 0.85 * a))
                else:
                    c.drawRect(r, P(INKD, (0.55 + 0.12 * (j % 2)) * a))
                c.drawRect(skia.Rect.MakeXYWH(x1 - 2, y0 - 20, 4, Hh + 40), P(INKD, a * u))
            cum += sz
        c.restore()
        for j, ((sz, lab, val, ti, style), (x0, x1, u)) in enumerate(zip(segs, geo)):
            if u <= 0:
                continue
            hi = (j % 2 == 1) and (x1 - x0) < 300
            by = y0 - 34
            ly = by - (150 if hi else 40)
            col_ = AT() if style == 'acc' else CREAM
            c.drawRoundRect(skia.Rect.MakeXYWH(x0 + 8, by, max((x1 - x0 - 16) * u, 2), 5), 2, 2, P(col_, 0.8 * u))
            xm = (x0 + x1) / 2
            if hi:
                c.drawRect(skia.Rect.MakeXYWH(xm - 1.5, ly + 14, 3, by - ly - 14), P(col_, 0.5 * u))
            label(c, lab, xm, ly, 32, u * (0.95 if style != 'dim' else 0.78), col_, 'c', F5)
            label(c, val, xm, ly - 44, 50, u, col_, 'c', F7)
        swap_line(c, t, lines, y0 + Hh + 150)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- rows of one small thing ----------
def icons_scene(t0, total, steps, glyph, cols=20, cw=96, ch=104, scale=1.0, head=None, counter=None, legend=None, lines=(), caps=(), name='icons'):
    """glyph(c, x, y, s, a, lit, mark) draws one thing standing on (x, y). steps: [(t, kind, n)] 'lit' first n light
    up; 'mark' first n turn to the accent; 'dim' the last n go dark; 'bright' the last n stay bright while the unmarked
    middle dims. counter: [(t_a, t_b, v0, v1, fmt)] beside the heading."""
    scale = min(scale, 1720 / (cols * cw))
    rows = math.ceil(total / cols)
    CW, CH = cw * scale, ch * scale
    X0 = W / 2 - cols * CW / 2 + CW / 2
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
                s, sfull, tb = fig_value(counter, t)
                wv = tnum(None, sfull, 0, 0, 64, CREAM)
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
            glyph(c, X0 + k * CW, Y0 + r * CH, scale, al, lit, mk)
        if legend:
            label(c, legend, W / 2, Y0 + (rows - 1) * CH + 52, 28, a * 0.55, CREAM, 'c', F5)
        swap_line(c, t, lines, Y0 + (rows - 1) * CH + 112)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- objects filled to a percentage ----------
def fill_scene(t0, items, head=None, lines=(), caps=(), base=660, gap=520, shelf=True, name='fill'):
    """items: [(draw(c, cx, base, a, fill), label, pct, t_a, t_b, value fmt or None)] each object filled from the
    bottom to pct; the figure sits under its label, below the shelf."""
    n = len(items)
    xs = [W / 2 + (i - (n - 1) / 2) * gap for i in range(n)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.45))
        if a <= 0:
            return
        head_(c, t, head, 130)
        if shelf:
            panel(c, W / 2 - 860, base, 1720, 38, 12, a, fill=PAN2)
        for it, x in zip(items, xs):
            draw_, lab, pct, ta, tb = it[:5]
            fmt = it[5] if len(it) > 5 and it[5] else (lambda v: f'{v:.0f}%')
            u = eo(pr(t, ta - 0.7, 0.45))
            if u <= 0:
                continue
            g = eo(pr(t, ta, tb - ta))
            c.save(); c.translate(0, 20 * (1 - u)); draw_(c, x, base, u, pct / 100 * g); c.restore()
            label(c, lab, x, base + 110, 40, u * 0.85, CREAM, 'c', F5)
            if t >= ta - 0.05:
                wv = tnum(None, fmt(pct), 0, 0, 110, CREAM)
                tnum(c, fmt(pct * g), x + wv / 2, base + 230, 110 * settle(t, tb), CREAM, u)
        swap_line(c, t, lines, base + 320)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- one object, one figure ----------
def figure_scene(t0, obj, phases=None, flines=(), head=None, lines=(), caps=(), fx=None, fy=250, fsize=150, align='c', name='figure'):
    """obj(c, t, a) draws the business's object (it owns its own animation). phases: [(t_a, t_b, v0, v1, fmt)] a counting
    figure at (fx, fy) (centred on the frame by default, or left-aligned at fx when align='l'); flines: [(t, text)]
    the small line under the figure; lines: [(t, text)] under the whole drawing."""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        obj(c, t, a)
        if phases and t >= phases[0][0] - 0.15:
            s, sfull, tb = fig_value(phases, t)
            fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
            wv = tnum(None, sfull, 0, 0, fsize, CREAM)
            if align == 'l':
                x = fx
                tnum(c, s, x + wv, fy, fsize * settle(t, tb), CREAM, fa)
            else:
                x = (fx if fx is not None else W / 2)
                tnum(c, s, x + wv / 2, fy, fsize * settle(t, tb), CREAM, fa)
            for i, (tl, txt) in enumerate(flines):
                la = eo(pr(t, tl, 0.5))
                if i + 1 < len(flines):
                    la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.35))
                if la > 0:
                    for j, part in enumerate(txt.split('|')):
                        label(c, part, x + (4 if align == 'l' else 0), fy + 62 + j * 46, 38, 0.8 * la, CREAM, align, F4)
        swap_line(c, t, lines, 970)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- two of the same object, side by side ----------
def pair_scene_k(t0, left, right, labels, obj, head=None, lines=(), caps=(), fmt=lambda v: f'{v:.2f}', xs=(520, 1400), name='pairk'):
    """obj(c, cx, a, text, t) draws one object showing text. left / right: [(t, value, seconds to get there)] each
    object's figure over time; labels: the line under each."""
    def val(keys, t):
        v = keys[0][1]
        for (tk, target, dur) in keys[1:]:
            if t >= tk:
                v = lerp(v, target, eio(pr(t, tk, max(dur, 0.01))))
        return v

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        for cx, keys, lab in ((xs[0], left, labels[0]), (xs[1], right, labels[1])):
            obj(c, cx, a, fmt(val(keys, t)), t)
            label(c, lab, cx, 880, 40, 0.85 * a, CREAM, 'c', F5)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- small shared parts ----------
def lit_text(c, s, xr, base, size, a, color=None):
    """lit digits with a soft glow, for signs and boards"""
    glow = P(A(), 0.35 * a)
    glow.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 22))
    c.saveLayer(None, glow); tnum(c, s, xr, base, size, A(), 1.0, acc_units=False); c.restore()
    tnum(c, s, xr, base, size, color or AT(), a, acc_units=False)


def bracket(c, x0, x1, y, txt, a, col_=None, size=36, up=True):
    """a label over (or under) a span of a drawing, tied to it with a bracket line"""
    col_ = col_ or CREAM
    c.drawRoundRect(skia.Rect.MakeXYWH(x0, y, max(x1 - x0, 2), 5), 2, 2, P(col_, 0.8 * a))
    label(c, txt, (x0 + x1) / 2, y - 18 if up else y + 46, size, a, col_, 'c', F6)


def leader(c, ax, ay, lx, ly, txt, a, align='c', size=42, col_=None):
    """a label in clear space tied to a point of the drawing by a leader line"""
    if a <= 0:
        return
    c.drawLine(ax, ay, lx, ly + (18 if ly < ay else -34), P(AT(), 0.7 * a, stroke=3))
    c.drawCircle(ax, ay, 7, P(AT(), a))
    label(c, txt, lx, ly, size, a, col_ or CREAM, align, F6)
