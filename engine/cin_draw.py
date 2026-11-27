"""Drawings for "The Economics of Owning a Movie Theater" (key cin), first set: the admission ticket torn into who gets
what, the popcorn tub and the cup filled to cost against price, the marquee / the box-office window / the concession
counter as lit boards that count, the ticket against the tub, the auditorium (the screen as the display, the seat map),
the two screen sizes. Solid panels with soft shadows; every label in clear space, tied on with a bracket or a leader.
Builders append their own sound cues to SFX as (kind, t, extra)."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *          # A, AT, label, panel, glass, tnum, head_, swap_line, tail, fit, cur_phase, fig_value, lit_text, bracket, leader

SFX = []
PAPER_T = '#E9E2D4'
POP1, POP2, POP3 = '#F6EBC9', '#EAD9A6', '#FFF6DC'
SEAT_OFF = '#3A332A'


def cue(kind, t, x=None):
    if t is not None:
        SFX.append((kind, float(t), x))


def cue_count(ta, tb, v0=0, v1=1):
    if v0 != v1 and tb - ta >= 0.3:
        cue('roll', ta, tb)
    else:
        cue('land', ta)


def cue_lines(lines, note=64):
    for i, l in enumerate(lines):
        cue('soft', l[0], min(74, note + 2 * i))


def soft(c, x, y, w, h, r, a, blur_=26, dy=18):
    sp = P('#000000', 0.5 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur_))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 4, y + dy, w - 8, h), r, r, sp)


def glow(c, x, y, w, h, a, color=None, sig=30):
    g = P(color or A(), a)
    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, sig))
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, h), g)


def vbr(c, x, y0, y1, a, col_=None):
    """a vertical bracket beside a span of a drawing"""
    if a > 0 and y1 > y0:
        c.drawRoundRect(skia.Rect.MakeXYWH(x - 2.5, y0, 5, y1 - y0), 2, 2, P(col_ or CREAM, 0.8 * a))


def cur_text(items, t):
    """items: [(t, text)] -> (text, alpha) of the one showing"""
    out = (None, 0.0)
    for i, (tl, txt) in enumerate(items):
        if t >= tl:
            out = (txt, eo(pr(t, tl, 0.4)))
    return out


def keyval(keys, t):
    v = keys[0][1]
    for (tk, target, dur) in keys[1:]:
        if t >= tk:
            v = lerp(v, target, eio(pr(t, tk, max(dur, 0.01))))
    return v


# ---------- the admission ticket, torn into who gets what ----------
def ticket_path(x, y, L, Hh, r=34):
    p = skia.Path()
    p.moveTo(x + r, y)
    p.lineTo(x + L - r, y)
    p.arcTo(skia.Rect.MakeLTRB(x + L - r, y - r, x + L + r, y + r), 180, -90, False)
    p.lineTo(x + L, y + Hh - r)
    p.arcTo(skia.Rect.MakeLTRB(x + L - r, y + Hh - r, x + L + r, y + Hh + r), 270, -90, False)
    p.lineTo(x + r, y + Hh)
    p.arcTo(skia.Rect.MakeLTRB(x - r, y + Hh - r, x + r, y + Hh + r), 0, -90, False)
    p.lineTo(x, y + r)
    p.arcTo(skia.Rect.MakeLTRB(x - r, y - r, x + r, y + r), 90, -90, False)
    p.close()
    return p


def zig(xs, y, Hh, side, x_far):
    """a clip polygon for one side of a tear at xs"""
    pts = [(x_far, y - 20)]
    n = int((Hh + 40) / 14)
    for k in range(n + 1):
        pts.append((xs + (5 if k % 2 else -5), y - 20 + k * (Hh + 40) / n))
    pts.append((x_far, y + Hh + 20))
    return mkpath(pts, True)


def draw_ticket(c, x, y, L, Hh, a, xs=None, gap=0.0, colL=None, colR=None, away=0.0, prints=True, s_print=1.0):
    """the ticket at (x, y); xs: where it is torn; the two pieces drift gap apart. returns (dxL, dxR)"""
    tp = ticket_path(x, y, L, Hh, 34 * min(1.0, Hh / 300))
    dxL, dxR = -gap / 2, gap / 2 + away
    for side in (0, 1):
        if xs is None and side == 1:
            break
        dx = (dxL if side == 0 else dxR) if xs is not None else 0
        colr = (colL if side == 0 else colR) or PAPER_T
        c.save()
        c.translate(dx, 0)
        if xs is not None:
            x0p, x1p = (x, xs) if side == 0 else (xs, x + L)
            soft(c, x0p, y, x1p - x0p, Hh, 20, a)
            c.clipPath(zig(xs, y, Hh, side, x - 60 if side == 0 else x + L + 60), skia.ClipOp.kIntersect, True)
        else:
            soft(c, x, y, L, Hh, 20, a)
        c.drawPath(tp, P(colr, a))
        k = Hh / 300
        c.drawRoundRect(skia.Rect.MakeXYWH(x + 26 * k, y + 26 * k, L - 52 * k, Hh - 52 * k), 10, 10, P(INK, 0.22 * a, stroke=2.5))
        if prints:
            text(c, 'ADMIT ONE', x + 62 * k, y + Hh - 58 * k, F7, 40 * k * s_print, INK, 'l', 0.8 * a, track=3 * k)
            text(c, 'No. 204817', x + L - 62 * k, y + Hh - 58 * k, F5, 28 * k * s_print, INK, 'r', 0.55 * a, track=1.5)
            for i in range(5):
                c.drawCircle(x + 74 * k + i * 26 * k, y + 70 * k, 6 * k, P(INK, 0.3 * a))
        c.restore()
    return dxL, dxR


def ticket_scene(t0, keys, t_tear=None, llab=None, ltext=None, rlab=None, rfmt=None, rtext=None, whole=None, away=None,
                 head=None, lines=(), caps=(), L=1300, Hh=300, y0=470, tag=None):
    """keys: [(t, studio share in %, seconds)] the tear's place over time (the studio's piece is on the right).
    llab / rlab: (t, text) the small label over each piece; ltext / rtext: [(t, text)] the big words over it;
    rfmt(share) -> the big figure over the studio's piece (it rolls as the tear moves). whole: (t, big, small) under the
    whole ticket. away: t the studio's piece slides off a little. tag: (t, text) a small accent note by the right piece."""
    X0 = W / 2 - L / 2
    if t_tear is not None:
        cue('paper', t_tear)
    for (tk, v, d) in keys[1:]:
        cue('roll', tk, tk + d) if d >= 0.3 else cue('land', tk)
    if whole:
        cue('land', whole[0])
    for it in (ltext or []) + (rtext or []):
        cue('lift', it[0], 66)
    if tag:
        cue('lift', tag[0], 71)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        share = keyval(keys, t)
        u = eo(pr(t, t_tear, 0.6)) if t_tear is not None else 0.0
        xs = X0 + L * (1 - share / 100)
        aw = 46 * eio(pr(t, away, 0.8)) if away is not None else 0.0
        if u > 0:
            dxL, dxR = draw_ticket(c, X0, y0 + dy, L, Hh, a, xs, 30 * u, mix(PAPER_T, A(), u), mix(PAPER_T, '#7D7568', 0.85 * u), aw)
        else:
            dxL, dxR = draw_ticket(c, X0, y0 + dy, L, Hh, a)
        by = y0 - 34
        if u > 0:
            # the theater's piece (left, accent)
            xa, xb = X0 + dxL + 8, xs + dxL - 12
            c.drawRoundRect(skia.Rect.MakeXYWH(xa, by, max((xb - xa) * u, 2), 5), 2, 2, P(AT(), 0.85 * u))
            if llab:
                label(c, llab[1], (xa + xb) / 2, by - 24, 36, eo(pr(t, llab[0], 0.45)) * 0.95, AT(), 'c', F5)
            if ltext:
                s, sa = cur_text(ltext, t)
                if s:
                    label(c, s, (xa + xb) / 2, by - 78, 76, sa, AT(), 'c', F7)
            # the studio's piece (right)
            xa, xb = xs + dxR + 12, X0 + L + dxR - 8
            ra = eo(pr(t, rlab[0], 0.45)) if rlab else u
            c.drawRoundRect(skia.Rect.MakeXYWH(xa, by, max((xb - xa) * u, 2), 5), 2, 2, P(CREAM, 0.8 * u * ra))
            if rlab:
                label(c, rlab[1], (xa + xb) / 2, by - 24, 36, ra * 0.85, CREAM, 'c', F5)
            if rfmt:
                s = rfmt(share)
                wv = tnum(None, s, 0, 0, 84, CREAM)
                tnum(c, s, (xa + xb) / 2 + wv / 2, by - 76, 84, CREAM, ra)
            elif rtext:
                s, sa = cur_text(rtext, t)
                if s:
                    label(c, s, (xa + xb) / 2, by - 78, 76, sa, CREAM, 'c', F7)
            if tag:
                ta_ = eo(pr(t, tag[0], 0.45)) * ((1 - eo(pr(t, tag[2], 0.3))) if len(tag) > 2 else 1)
                label(c, tag[1], (xa + xb) / 2, by - 176, 34, ta_, AT(), 'c', F6)
        if whole:
            wa = eo(pr(t, whole[0], 0.45))
            if wa > 0:
                yb = y0 + Hh + 30
                c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 8, yb, (L - 16), 5), 2, 2, P(CREAM, 0.5 * wa))
                if whole[1]:
                    sc_ = settle(t, whole[0] + 0.3)
                    label(c, whole[1], W / 2, yb + 104, 92 * sc_, wa, CREAM, 'c', F7)
                    label(c, whole[2], W / 2, yb + 156, 36, 0.75 * wa, CREAM, 'c', F4)
                else:
                    label(c, whole[2], W / 2, yb + 52, 36, 0.75 * wa, CREAM, 'c', F4)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'ticket'
    return fn


# ---------- the popcorn tub and the cup ----------
_POP = None


def popcorn(c, cx, y, w, a, seed=5, rows=3):
    """a heap of popcorn sitting on the rim at y, about w wide"""
    rng = random.Random(seed)
    pts = []
    for i in range(int(w / 8)):
        u = rng.uniform(-1, 1)
        hmax = (1 - u * u) ** 0.5 * w * 0.2 * rows / 3
        pts.append((cx + u * w * 0.47, y - rng.uniform(-0.05, 1) * hmax + 8, rng.uniform(0.045, 0.075) * w, rng.choice((POP1, POP2, POP3, POP1))))
    pts.sort(key=lambda p: -p[1] if False else p[1])
    for (x, yy, r, colr) in pts:
        c.drawCircle(x + 2, yy + 3, r, P('#000000', 0.18 * a))
        c.drawCircle(x, yy, r, P(colr, a))
        c.drawCircle(x - r * 0.25, yy - r * 0.25, r * 0.45, P('#FFFFFF', 0.25 * a))


def tub_path(cx, base, s, kind='tub'):
    if kind == 'tub':
        tw_, bw_, h = 260 * s, 190 * s, 520 * s
    else:
        tw_, bw_, h = 150 * s, 112 * s, 430 * s
    return mkpath([(cx - tw_, base - h), (cx + tw_, base - h), (cx + bw_, base), (cx - bw_, base)], True), tw_, bw_, h


def draw_tub(c, cx, base, s, a, cost=0.0, kind='tub', seed=5):
    """a striped popcorn tub (or a cup with a lid and a straw) standing on base; the bottom `cost` of it goes dark"""
    path, tw_, bw_, h = tub_path(cx, base, s, kind)
    sp = P('#000000', 0.5 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 24 * max(s, 0.4)))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - bw_ - 10 * s, base - 30 * s, 2 * bw_ + 20 * s, 44 * s), 10, 10, sp)
    if kind == 'tub':
        popcorn(c, cx, base - h, 2 * tw_ * 0.98, a, seed)
    else:
        st = mkpath([(cx + 34 * s, base - h - 20 * s), (cx + 50 * s, base - h - 20 * s), (cx + 96 * s, base - h - 190 * s), (cx + 80 * s, base - h - 190 * s)], True)
        c.drawPath(st, P(A(), a))
    c.save()
    c.clipPath(path, skia.ClipOp.kIntersect, True)
    c.drawRect(skia.Rect.MakeLTRB(cx - tw_, base - h, cx + tw_, base), P('#EDE6D8', a))
    if kind == 'tub':
        n = 9
        for i in range(n):
            if i % 2 == 0:
                q = mkpath([(cx - tw_ + 2 * tw_ * i / n, base - h), (cx - tw_ + 2 * tw_ * (i + 1) / n, base - h),
                            (cx - bw_ + 2 * bw_ * (i + 1) / n, base), (cx - bw_ + 2 * bw_ * i / n, base)], True)
                c.drawPath(q, P(A(), a))
    else:
        c.drawRect(skia.Rect.MakeLTRB(cx - tw_, base - h * 0.68, cx + tw_, base - h * 0.30), P(A(), a))
    c.drawRect(skia.Rect.MakeLTRB(cx - tw_, base - h, cx + tw_, base), lin(cx - tw_, 0, cx + tw_, 0, [(0, '#000000', 0.22), (0.35, '#000000', 0.0), (0.8, '#000000', 0.0), (1, '#000000', 0.25)], a))
    if cost > 0:
        yc = base - h * cost
        c.drawRect(skia.Rect.MakeLTRB(cx - tw_, yc, cx + tw_, base), P(INKD, 0.86 * a))
        c.drawRect(skia.Rect.MakeLTRB(cx - tw_, yc - 2 * s - 1, cx + tw_, yc + 2 * s + 1), P(CREAM, a))
    c.restore()
    if kind == 'tub':
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - tw_ - 8 * s, base - h - 6 * s, 2 * tw_ + 16 * s, 26 * s), 8 * s, 8 * s, P('#F7F1E4', a))
    else:
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - tw_ - 12 * s, base - h - 22 * s, 2 * tw_ + 24 * s, 34 * s), 10 * s, 10 * s, P('#F7F1E4', a))
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - tw_ * 0.72, base - h - 40 * s, 2 * tw_ * 0.72, 24 * s), 10 * s, 10 * s, P('#E3DCCD', a))
    return tw_, bw_, h


def tub_scene(t0, frac, cost=None, second=None, kind='tub', head=None, lines=(), caps=(), s=1.0, base=840):
    """cost: (t, big text, small label) the dark bottom `frac` of the tub, bracketed on the left.
    second: (t, big text, small label, 'whole' | 'rest') a bracket on the right over the whole height or over the rest."""
    cx = W / 2
    if cost:
        cue('roll', cost[0], cost[0] + 0.7)
    if second:
        cue('land', second[0])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 16 * (1 - a)
        uc = eo(pr(t, cost[0], 0.7)) if cost else 0.0
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - 250, base + dy, 500, 8), 4, 4, P(EDGE, 0.25 * a))
        tw_, bw_, h = draw_tub(c, cx, base + dy, s, a, frac * uc, kind)
        if cost and uc > 0 and cost[1]:
            xb = cx - tw_ - 54
            vbr(c, xb, base - h * frac * uc + dy, base + dy, uc, AT())
            ym = base - h * frac / 2
            ym = min(ym, base - 40)
            label(c, cost[1], xb - 34, ym + 6, 104, uc, AT(), 'r', F7)
            if len(cost) > 3:
                label(c, cost[3], xb - 34, ym - 92, 36, 0.85 * uc, CREAM, 'r', F4)
            for j, part in enumerate(cost[2].split('|')):
                label(c, part, xb - 34, ym + 62 + j * 44, 36, 0.85 * uc, CREAM, 'r', F4)
        if second:
            us = eo(pr(t, second[0], 0.6))
            if us > 0:
                xb = cx + tw_ + 54
                top = base - h - 6 * s
                y1 = base if second[3] == 'whole' else base - h * frac - 10
                vbr(c, xb, top + dy + (y1 - top) * (1 - us), y1 + dy, us, CREAM)
                ym = (top + y1) / 2
                label(c, second[1], xb + 34, ym + 30, 104 * settle(t, second[0] + 0.5), us, CREAM, 'l', F7)
                for j, part in enumerate(second[2].split('|')):
                    label(c, part, xb + 34, ym + 86 + j * 44, 36, 0.85 * us, CREAM, 'l', F4)
        swap_line(c, t, lines, base + 110)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'tub' if kind == 'tub' else 'cup'
    return fn


# ---------- lit boards that count: the marquee, the box-office window, the menu board over the counter ----------
def R(lab, ta, tb, v0, v1, fmt, acc=False, more=()):
    """one lit window of a board. more: further phases (label, ta, tb, v0, v1, fmt) that replace the first"""
    return ([(lab, ta, tb, v0, v1, fmt)] + list(more), acc)


def board(t0, rows, deco=None, over=None, pw=1160, rh=170, size=112, y0=None, ly=None, head=None, lines=(), caps=(), name='board', lsize=36):
    n = len(rows)
    ph = 70 + n * (rh + 20) + 30
    X0 = W / 2 - pw / 2
    Y0 = y0 if y0 is not None else 200 + (3 - n) * 50
    LY = ly if ly is not None else min(Y0 + ph + 150, 980)
    for (phs, acc) in rows:
        for (lab, ta, tb, v0, v1, fmt) in phs:
            cue_count(ta, tb, v0, v1)
    cue_lines(lines)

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
        for (phs, acc) in rows:
            glass(c, X0 + 44, y, pw - 88, rh, 16, a)
            cur = phs[0]
            for p_ in phs:
                if t >= p_[1] - 0.35:
                    cur = p_
            lab, ta, tb, v0, v1, fmt = cur
            ra = eo(pr(t, ta - 0.35, 0.4))
            parts = lab.split('|')
            for j, part in enumerate(parts):
                label(c, part, X0 + 80, y + rh / 2 + 12 + (j - (len(parts) - 1) / 2) * (lsize + 8), lsize, 0.7 * a * ra, CREAM, 'l', F5)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                lw_ = max(tw(p, F5, lsize) for p in parts)
                sz = fit(fmt(v1), size, pw - 168 - lw_ - 50) * settle(t, tb)
                if acc:
                    lit_text(c, fmt(lerp(v0, v1, u)), X0 + pw - 84, y + rh / 2 + sz * 0.36, sz, a)
                else:
                    tnum(c, fmt(lerp(v0, v1, u)), X0 + pw - 84, y + rh / 2 + sz * 0.36, sz, CREAM, a)
            y += rh + 20
        if over:
            over(c, X0, Y0 + dy, pw, ph, a, t)
        swap_line(c, t, lines, LY)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def bulbs(c, x, y, w, h, a, t, step=46, r=7, speed=3.0):
    """a row of bulbs round a frame, chasing"""
    per = 2 * (w + h)
    n = int(per / step)
    k = int(t * speed)
    for i in range(n):
        d = i * per / n
        if d < w:
            px, py = x + d, y
        elif d < w + h:
            px, py = x + w, y + d - w
        elif d < 2 * w + h:
            px, py = x + w - (d - w - h), y + h
        else:
            px, py = x, y + h - (d - 2 * w - h)
        on = (i + k) % 3 == 0
        if on:
            g = P(A(), 0.45 * a)
            g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 9))
            c.drawCircle(px, py, r * 2.0, g)
        c.drawCircle(px, py, r, P(AT() if on else mix(A(), INK, 0.45), a))


def marquee_deco(c, x, y, w, h, a, t):
    """a cinema marquee: a deep frame with chasing bulbs, a lit crown above and the soffit lights below"""
    panel(c, x - 44, y - 44, w + 88, h + 88, 40, a, fill=PAN2)
    bulbs(c, x - 22, y - 22, w + 44, h + 44, a, t)
    panel(c, W / 2 - 250, y - 44 - 52, 500, 52, 14, a, fill=PAN2, shadow=False)
    for i in range(9):
        c.drawCircle(W / 2 - 200 + i * 50, y - 44 - 26, 8, P(AT() if (i + int(t * 3)) % 2 == 0 else mix(A(), INK, 0.45), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 20, y + h + 44, w + 40, 20), 8, 8, P(PAN, a))
    for i in range(12):
        c.drawCircle(x + 20 + i * (w - 40) / 11, y + h + 54, 5, P(CREAM, 0.55 * a))


def marquee_scene(t0, rows, **k):
    k.setdefault('name', 'marquee')
    k.setdefault('pw', 1200)
    return board(t0, rows, deco=marquee_deco, **k)


def window_scene(t0, rows, **k):
    """the box-office window: a booth with its sign, the display where the price shows, the ledge and the slot"""
    n = len(rows)
    k.setdefault('name', 'window')
    k.setdefault('pw', 1040)
    k.setdefault('rh', 150 if n <= 2 else 118)
    k.setdefault('size', 108 if n <= 2 else 88)
    k.setdefault('y0', 270 if n <= 2 else 250)
    ph = 70 + n * (k['rh'] + 20) + 30
    k.setdefault('ly', k['y0'] + ph + 178)

    def deco(c, x, y, w, h, a, t):
        panel(c, x - 80, y - 132, w + 160, h + 132 + 54, 34, a, fill=PAN2)
        glass(c, W / 2 - 250, y - 108, 500, 72, 14, a)
        lit_w = tw('BOX OFFICE', F7, 44, 10)
        g = P(A(), 0.35 * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
        text(c, 'BOX OFFICE', W / 2, y - 56, F7, 44, A(), 'c', 1.0, track=10, paint=g)
        text(c, 'BOX OFFICE', W / 2, y - 56, F7, 44, AT(), 'c', a, track=10)
        # the ledge with the slot and a ticket half out of it
        panel(c, x - 130, y + h + 54, w + 260, 38, 12, a, fill=PAN)
        c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 150, y + h + 30, 300, 16), 8, 8, P(INKD, a))
        draw_ticket(c, W / 2 - 96, y + h + 38, 192, 46, a, prints=False)

    return board(t0, rows, deco=deco, **k)


def counter_scene(t0, rows, **k):
    """the concession counter: the menu board on the wall behind, the counter with a tub and a cup standing on it"""
    n = len(rows)
    k.setdefault('name', 'counter')
    k.setdefault('pw', 980)
    k.setdefault('rh', 150)
    k.setdefault('size', 108)
    k.setdefault('y0', 190 if n >= 2 else 250)
    k.setdefault('ly', 968)
    CY = 800

    def deco(c, x, y, w, h, a, t):
        panel(c, x - 26, y - 26, w + 52, h + 52, 30, a, fill=PAN2)
        panel(c, 110, CY + 22, 1700, 96, 14, a, fill=PAN)
        panel(c, 90, CY, 1740, 30, 10, a, fill=PAN2, shadow=False)
        draw_tub(c, 268, CY, 0.44, a, 0, 'tub', 3)
        draw_tub(c, 1652, CY, 0.5, a, 0, 'cup')

    return board(t0, rows, deco=deco, **k)


# ---------- the ticket against the tub ----------
def duo_scene(t0, left, right, head=None, lines=(), caps=()):
    """left / right: (top label, t_a, t_b, value, fmt, bottom label). The ticket on the left, the tub on the right,
    each over a lit window that counts what it leaves the theater."""
    cue_count(left[1], left[2]); cue_count(right[1], right[2]); cue_lines(lines)
    xs = (500, 1420)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for i, (cx, it) in enumerate(zip(xs, (left, right))):
            top, ta, tb, v, fmt, bot = it
            oa = a * eo(pr(t, ta - 1.0, 0.45)) if i == 1 else a
            if oa <= 0:
                continue
            label(c, top, cx, 186, 40, 0.85 * oa, CREAM, 'c', F5)
            if i == 0:
                draw_ticket(c, cx - 260, 320, 520, 170, oa, s_print=1.0)
            else:
                draw_tub(c, cx, 520, 0.42, oa, 0, 'tub', 9)
            panel(c, cx - 330, 560, 660, 250, 28, oa)
            glass(c, cx - 290, 596, 580, 178, 16, oa)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                s = fmt(v * u)
                wv = tnum(None, fmt(v), 0, 0, 128, CREAM)
                sz = 128 * settle(t, tb)
                if i == 1:
                    lit_text(c, s, cx + wv / 2, 596 + 89 + sz * 0.36, sz, oa)
                else:
                    tnum(c, s, cx + wv / 2, 596 + 89 + sz * 0.36, sz, CREAM, oa)
            label(c, bot, cx, 876, 38, 0.8 * oa * eo(pr(t, ta - 0.3, 0.4)), CREAM, 'c', F4)
        swap_line(c, t, lines, 962)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'duo'
    return fn


# ---------- the auditorium: the screen as the display, the seat map under it ----------
def seat(c, x, y, s, a, on=0.0, mark=0.0):
    """one seat seen from above, standing on (x, y) (centre bottom)"""
    base = mix(mix(SEAT_OFF, '#B9AE9C', on), A(), mark)
    al = a * (0.75 + 0.25 * max(on, mark))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 15 * s, y - 30 * s, 30 * s, 30 * s), 7 * s, 7 * s, P(base, al))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 15 * s, y - 10 * s, 30 * s, 10 * s), 4 * s, 4 * s, P('#000000', 0.28 * al))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 19 * s, y - 24 * s, 5 * s, 20 * s), 2 * s, 2 * s, P(base, al * 0.8))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 14 * s, y - 24 * s, 5 * s, 20 * s), 2 * s, 2 * s, P(base, al * 0.8))


def draw_screen(c, x, y, w, h, a, lit=1.0):
    """the cinema screen: a lit slab with a soft spill of light under it"""
    glow(c, x + 40, y + h - 10, w - 80, 60, 0.10 * a * lit, CREAM, 40)
    panel(c, x - 16, y - 16, w + 32, h + 32, 14, a, fill=INKD)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 6, 6, P(mix(LCD, '#2A2620', lit), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 6, 6, rad(x + w / 2, y + h / 2, w * 0.6, [(0, CREAM, 0.10 * lit), (1, CREAM, 0.0)], a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 1, y + 1, w - 2, h - 2), 6, 6, P(EDGE, 0.16 * a, stroke=2))


def seat_order(rows, cols, seed=11):
    """seats in the order an audience fills them: the middle and the back first, scattered"""
    rng = random.Random(seed)
    sc = []
    for r in range(rows):
        for k in range(cols):
            d = abs(k - (cols - 1) / 2) / cols + abs(r - rows * 0.62) / rows * 0.7
            sc.append((d + rng.uniform(0, 0.55), r, k))
    sc.sort()
    return [(r, k) for (_, r, k) in sc]


def seats_scene(t0, rows=9, cols=26, people=None, phases=None, flines=(), slides=None, fade=None, head=None, lines=(), caps=(),
                counter=None, all_lit=None, name='seats'):
    """people: (t_a, t_b, n) n seats light one after another (the audience). all_lit: t every seat is taken;
    fade: (t, n, seconds) n of the taken seats empty again. phases: [(t_a, t_b, v0, v1, fmt)] the figure on the screen,
    flines: [(t, text)] the small line on the screen under it. slides: [(t, text)] lines on the screen before the figure.
    counter: (t_a, t_b, v0, v1, fmt, label) a small count at the right end of the first row's bracket (beside the heading)."""
    SX, SY, SW, SH = 420, 150, 1080, 250
    PX, PY = 44, 50
    Y0 = 480
    order = seat_order(rows, cols)
    rank = {rk: i for i, rk in enumerate(order)}
    if people:
        cue('roll', people[0], people[1])
    if all_lit is not None:
        cue('land', all_lit)
    if fade:
        cue('roll', fade[0], fade[0] + fade[2])
    for p_ in (phases or []):
        cue_count(p_[0], p_[1], p_[2], p_[3])
    for i, s_ in enumerate(slides or []):
        cue('lift', s_[0], 64 + 2 * i)
    cue_lines(lines); cue_lines(flines, 66)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        draw_screen(c, SX, SY, SW, SH, a)
        if slides and not (phases and t >= phases[0][0] - 0.1):
            n = len(slides)
            for i, (ts, txt) in enumerate(slides):
                sa = eo(pr(t, ts, 0.4))
                label(c, txt, W / 2, SY + SH / 2 + 16 + (i - (n - 1) / 2) * 62, 46, sa * a, CREAM, 'c', F6)
        if phases and t >= phases[0][0] - 0.15:
            s, sfull, tb = fig_value(phases, t)
            fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
            has_l = any(t >= fl[0] for fl in flines)
            fy = SY + SH / 2 + (30 if has_l else 50)
            sz = 132 * settle(t, tb)
            wv = tnum(None, sfull, 0, 0, 132, CREAM)
            lit_text(c, s, W / 2 + wv / 2, fy, sz, fa * a)
            for i, (tl, txt) in enumerate(flines):
                la = eo(pr(t, tl, 0.45))
                if i + 1 < len(flines):
                    la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.3))
                label(c, txt, W / 2, SY + SH - 30, 34, 0.8 * la * a, CREAM, 'c', F4)
        # seats, with an aisle down the middle
        for r in range(rows):
            for k in range(cols):
                x = W / 2 + (k - (cols - 1) / 2) * PX + (18 if k >= cols / 2 else -18)
                y = Y0 + r * PY
                i = rank[(r, k)]
                on = 0.0
                if all_lit is not None:
                    on = eo(pr(t, all_lit + 0.6 * i / (rows * cols), 0.4))
                    if fade and i >= rows * cols - fade[1]:
                        j = rows * cols - 1 - i
                        on *= 1 - eo(pr(t, fade[0] + fade[2] * j / fade[1], 0.4))
                elif people and i < people[2]:
                    on = eo(pr(t, people[0] + (people[1] - people[0]) * i / people[2], 0.35))
                seat(c, x, y, 1.0, a, on, on)
        if counter and t >= counter[0] - 0.4:
            ta, tb, v0, v1, fmt, lab = counter
            ca = eo(pr(t, ta - 0.4, 0.4))
            xr = W / 2 + cols / 2 * PX + 60
            yb = Y0 - 30
            vbr(c, xr, yb, Y0 + (rows - 1) * PY, ca, AT())
            u = eo(pr(t, ta, max(tb - ta, 0.01)))
            wv = tnum(None, fmt(v1), 0, 0, 96, CREAM)
            tnum(c, fmt(lerp(v0, v1, u)), xr + 30 + wv, yb + 120, 96 * settle(t, tb), AT(), ca)
            for j, part in enumerate(lab.split('|')):
                label(c, part, xr + 30, yb + 172 + j * 42, 34, 0.8 * ca, CREAM, 'l', F4)
        swap_line(c, t, lines, Y0 + (rows - 1) * PY + 76)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def screens_scene(t0, t_grow, phases, flines=(), head=None, lines=(), caps=(), small='a standard screen', big='the biggest screen in the building'):
    """a standard screen that grows into the big one, the figure lit on it; a row of seats under it for scale"""
    cue('roll', t_grow, t_grow + 1.0)
    for p_ in phases:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    cue_lines(lines); cue_lines(flines, 66)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        u = eio(pr(t, t_grow, 1.0))
        w, h = lerp(620, 1400, u), lerp(260, 560, u)
        x, y = W / 2 - w / 2, 760 - h
        draw_screen(c, x, y, w, h, a, 0.6 + 0.4 * u)
        # where the standard screen was
        if u > 0:
            d = P(CREAM, 0.45 * u * a, stroke=3)
            d.setPathEffect(skia.DashPathEffect.Make([14, 10], 0))
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 310, 500, 620, 260), 6, 6, d)
        for k in range(26):
            seat(c, W / 2 + (k - 12.5) * 54, 868, 1.25, a, 0.0, 0.0)
        if t >= phases[0][0] - 0.15:
            s, sfull, tb = fig_value(phases, t)
            fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
            sz = 190 * settle(t, tb)
            wv = tnum(None, sfull, 0, 0, 190, CREAM)
            lit_text(c, s, W / 2 + wv / 2, 395, sz, fa * a)
            for i, (tl, txt) in enumerate(flines):
                la = eo(pr(t, tl, 0.45))
                if i + 1 < len(flines):
                    la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.3))
                label(c, txt, W / 2, 458, 38, 0.8 * la * a, CREAM, 'c', F4)
        else:
            label(c, small, W / 2, 640, 38, 0.7 * a * (1 - u), CREAM, 'c', F4)
        swap_line(c, t, lines, 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'screens'
    return fn
