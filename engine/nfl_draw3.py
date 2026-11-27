"""The Economics of Owning an NFL Team: drawings, third set (the extension, chapters k to r, 27 Nov 2026).
Every figure sits on something that belongs to a football team: the labor deals as yard lines down a field, a player's
contract page with its signing bonus cut into yearly slices (and torn, the slices falling onto the cap), the franchise
tag, stacks of rookie contracts, a court order, the sponsor boards along the sideline, a sportsbook board, a jersey on
a hanger with its price tag, a passport of road games, a ticket, the name on a stadium as blank letter panels with a
price tag, moving trucks at night, the seating ring as the public's share and as the ownership limits, the sale signs
continued. No logos, no shield, no decals, no people; names are plain type on the object. Labels in clear space."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, swap_line, tail
from nt_kit import tnum, fit, cur_phase, lit_text, leader, INKD
from nfl_draw import PAPER_K, PAPER_D, TURF, TURF_D, GROUND, shadow, phase_text, draw_field, field_lines
from nfl_draw2 import RCX, RCY, RO, RI, _wedge, _rim

INK2 = '#5A5148'


def fade_in_out(t, ti, to=None, d=0.4):
    a = eo(pr(t, ti, d))
    if to is not None:
        a *= 1 - eo(pr(t, to - 0.1, 0.3))
    return a


def num_ink(c, s, cx, base, size, a, color=INK):
    """a figure in ink on paper, centred on cx"""
    wv = tnum(None, s, 0, 0, size, color)
    tnum(c, s, cx + wv / 2, base, size, color, a, acc_units=False)


def paper(c, x, y, w, h, r=12, a=1.0, fill=PAPER_K):
    shadow(c, x, y, w, h, r, a, 30)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), r, r, P(fill, a))


def stamp(c, cx, cy, txt, a, rot=-8, size=40, col_=None, sub=None):
    """an inked rubber stamp: a double rounded border and plain capitals"""
    if a <= 0:
        return
    col_ = col_ or A()
    s = 1 + 0.25 * (1 - eo(clamp(a * 1.4)))
    c.save()
    c.translate(cx, cy)
    c.rotate(rot)
    c.scale(s, s)
    w = tw(txt, F7, size, 3) + 64
    h = size * 1.6 + (size * 0.9 if sub else 0)
    c.drawRoundRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), 12, 12, P(col_, 0.92 * a, stroke=6))
    c.drawRoundRect(skia.Rect.MakeXYWH(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20), 7, 7, P(col_, 0.7 * a, stroke=2.5))
    yb = size * 0.36 - (size * 0.42 if sub else 0)
    text(c, txt, 0, yb, F7, size, col_, 'c', 0.95 * a, track=3)
    if sub:
        text(c, sub, 0, yb + size * 0.95, F6, size * 0.55, col_, 'c', 0.9 * a, track=2)
    c.restore()


# =====================================================================================================
# the labor deals, as yard lines down a field
# =====================================================================================================
def yardline_scene(t0, marks, head=None, lines=(), caps=(), L=1600, Hh=250, y0=430, name='yardlines'):
    """the field seen from above, end zone to end zone; each deal is a marker across the field at its own yard line.
    marks: [(t_in, x_frac 0..1 along the playing field, year, share phases or None, [(t, line below), ...])]
    the newest marker is bright, the older ones step back."""
    X0 = W / 2 - L / 2
    ez = L / 12

    def xat(f):
        return X0 + ez + f * (L - 2 * ez)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        draw_field(c, X0, y0, L, Hh, a)
        field_lines(c, X0, y0, L, Hh, a)
        live = [m for m in marks if t >= m[0] - 0.05]
        newest = live[-1][0] if live else None
        for (ti, f, yr, share, subs) in marks:
            u = eo(pr(t, ti, 0.6))
            if u <= 0:
                continue
            later = [m[0] for m in marks if m[0] > ti]
            old = 1 - 0.38 * eo(pr(t, min(later), 0.5)) if later else 1.0
            x = xat(f)
            # the marker across the field (the bright first-down line) and the down-marker pole above it
            c.drawRect(skia.Rect.MakeXYWH(x - 5, y0, 10, Hh * u), P(A(), 0.95 * a * old))
            g = P(A(), 0.35 * a * u * old)
            g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 10))
            c.drawRect(skia.Rect.MakeXYWH(x - 6, y0, 12, Hh * u), g)
            pt = y0 - 16 - 66
            c.drawRoundRect(skia.Rect.MakeXYWH(x - 7, pt, 14, 66), 4, 4, P(PAN2, a * u))
            c.drawRoundRect(skia.Rect.MakeXYWH(x - 26, pt - 30, 52, 32), 7, 7, P(A(), a * u * old))
            label(c, yr, x, pt - 46, 54, a * u * old, AT() if old > 0.99 else CREAM, 'c', F7)
            if share:
                s, sfull, tb = phase_text(share, t)
                if s is not None:
                    sz = 92 * settle(t, tb)
                    wv = tnum(None, s, 0, 0, sz, CREAM)
                    fa = a * old * eo(pr(t, share[0][0] - 0.05, 0.3))
                    lit_text(c, s, x + wv / 2, pt - 128, sz, fa)
            for j, (ts, txt) in enumerate(subs):
                sa = eo(pr(t, ts, 0.45)) * u
                if sa > 0:
                    label(c, txt, x, y0 + Hh + 76 + j * 46 + 8 * (1 - eo(pr(t, ts, 0.45))), 34, 0.9 * sa * a * (0.75 + 0.25 * old),
                          CREAM, 'c', F6 if j == 0 else F5)
        swap_line(c, t, lines, 1000 if not caps else 960, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# a player's contract page, the signing bonus in slices, the cap season by season
# =====================================================================================================
PGX, PGY, PGW, PGH = 150, 150, 780, 760
COLX, COLW, COLG, COLT, COLB = 1060, 124, 30, 270, 830


def _tear_path(x, y, w, k=22, amp=14):
    pts = [(x - 4, y)]
    for i in range(1, k):
        pts.append((x + w * i / k, y + (amp if i % 2 else -amp)))
    pts.append((x + w + 4, y))
    return pts


def draw_page(c, t, a, pg, x=PGX, y=PGY):
    """pg: dict(name, sub, rows=[(t, label, phases or text)], bonus=(t, value text) or None, slices=n, t_split, t_fly,
    t_tear, t_gone). Draws the page (torn in two after t_tear: the lower half drops away)."""
    w, h = PGW, PGH
    tear = pg.get('t_tear')
    ut = eio(pr(t, tear, 1.1)) if tear is not None else 0.0
    ty = y + 455
    tp = _tear_path(x, ty, w)
    top = skia.Path(); top.moveTo(x - 4, y - 4)
    top.lineTo(x + w + 4, y - 4)
    for p in reversed(tp):
        top.lineTo(*p)
    top.close()
    bot = skia.Path(); bot.moveTo(*tp[0])
    for p in tp[1:]:
        bot.lineTo(*p)
    bot.lineTo(x + w + 4, y + h + 4); bot.lineTo(x - 4, y + h + 4); bot.close()

    def body(c, al):
        rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 14, 14)
        c.drawRRect(rr, P(PAPER_K, al))
        c.save(); c.clipRRect(rr, True)
        c.drawRect(skia.Rect.MakeXYWH(x, y, w, 18), P(A(), 0.9 * al))
        c.restore()
        text(c, 'PLAYER CONTRACT', x + 60, y + 82, F6, 26, INK, 'l', 0.6 * al, track=4)
        text(c, pg.get('title', ''), x + w - 60, y + 82, F5, 22, INK, 'r', 0.45 * al, track=2)
        nm_a = eo(pr(t, pg.get('t_name', -99), 0.45))
        text(c, pg['name'], x + 60, y + 168, F7, 56, INK, 'l', 0.95 * al * nm_a)
        text(c, pg.get('sub', ''), x + 60, y + 218, F5, 32, INK, 'l', 0.7 * al * nm_a)
        c.drawRect(skia.Rect.MakeXYWH(x + 60, y + 248, w - 120, 3), P(INK, 0.3 * al))
        for i, (tr, lab, val) in enumerate(pg.get('rows', ())):
            ra = eo(pr(t, tr, 0.45))
            yy = y + 316 + i * 74
            c.drawRect(skia.Rect.MakeXYWH(x + 60, yy + 22, w - 120, 2), P(INK, 0.14 * al))
            if ra <= 0:
                continue
            text(c, lab, x + 60, yy, F5, 32, INK, 'l', 0.85 * ra * al)
            if isinstance(val, str):
                text(c, val, x + w - 60, yy + 2, F7, 40, INK, 'r', ra * al)
            else:
                s, sfull, tb = phase_text(val, t)
                if s is not None:
                    tnum(c, s, x + w - 60, yy + 4, 44 * settle(t, tb), INK, ra * al, acc_units=False)
        # signature line
        sg = skia.Path(); sx, sy = x + w - 360, y + h - 74
        sg.moveTo(sx, sy)
        sg.cubicTo(sx + 40, sy - 50, sx + 70, sy + 24, sx + 110, sy - 18)
        sg.cubicTo(sx + 140, sy - 50, sx + 160, sy + 20, sx + 230, sy - 8)
        c.drawPath(sg, P(INK, 0.6 * al, stroke=3.5))
        c.drawRect(skia.Rect.MakeXYWH(sx - 20, sy + 16, 300, 2.5), P(INK, 0.3 * al))
        text(c, 'SIGNED', sx - 20, sy + 46, F5, 20, INK, 'l', 0.45 * al, track=3)

    c.saveLayerAlpha(None, int(255 * a))
    shadow(c, x, y, w, h, 14, 1.0 - 0.6 * ut, 30)
    c.save(); c.clipPath(top, skia.ClipOp.kIntersect, True)
    body(c, 1.0)
    c.restore()
    c.save()
    c.translate(0, 260 * ut ** 1.6)
    c.rotate(7 * ut, x + w * 0.3, ty)
    c.clipPath(bot, skia.ClipOp.kIntersect, True)
    body(c, 1.0 - ut)
    c.restore()
    if ut > 0:
        c.drawPath(mkpath(tp), P(INK, 0.25 * (1 - ut), stroke=2))
    c.restore()
    return ut


def slice_geo(i, n, x=PGX, y=PGY):
    """slice i of the bonus strip on the page"""
    sw = (PGW - 120 - (n - 1) * 10) / n
    return x + 60 + i * (sw + 10), y + 560, sw, 66


def col_geo(k):
    return COLX + k * (COLW + COLG)


def contract_scene(t0, pg, prorate=None, stacks=None, head=None, lines=(), caps=(), name='contract'):
    """prorate: dict(n=5, bonus='$50M', t_split, t_fly, t_per, per='$10M', t_cut, t_drop, dead=(t, text), played=(t, text))
    the bonus strip on the page splits into n slices, they fly to the n season columns of the cap; after t_cut the
    page tears, and the slices of the seasons not yet played drop into the current season at once.
    stacks: [(t, label lines under, phases, height px, accent?)] piles of torn pages on the cap, the dead money."""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        if prorate:
            n = prorate['n']
            # the cap: one glass column a season
            label(c, 'the salary cap, season by season', col_geo(0) + (n * COLW + (n - 1) * COLG) / 2, COLT - 34, 32, 0.7 * a, CREAM, 'c', F5)
            for k in range(n):
                glass(c, col_geo(k), COLT, COLW, COLB - COLT, 12, a)
                label(c, f'season {k + 1}', col_geo(k) + COLW / 2, COLB + 46, 28, 0.72 * a, CREAM, 'c', F5)
            pl = prorate.get('played')
            if pl:
                pa = eo(pr(t, pl[0], 0.5)) * a
                if pa > 0:
                    x0, x1 = col_geo(0), col_geo(1) + COLW
                    by = COLB + 70
                    c.drawRoundRect(skia.Rect.MakeXYWH(x0, by, x1 - x0, 5), 2, 2, P(AT(), 0.85 * pa))
                    for ex in (x0, x1 - 5):
                        c.drawRect(skia.Rect.MakeXYWH(ex, by - 11, 5, 16), P(AT(), 0.85 * pa))
                    label(c, pl[1], (x0 + x1) / 2, by + 48, 32, pa, AT(), 'c', F6)
        ut = draw_page(c, t, a, pg)
        if prorate:
            n = prorate['n']
            ts, tf, tc, tdrop = prorate['t_split'], prorate['t_fly'], prorate.get('t_cut'), prorate.get('t_drop')
            us = eo(pr(t, ts, 0.6))
            bx, by, bw, bh = slice_geo(0, 1)
            if t < tf + 0.05:
                text(c, 'SIGNING BONUS', bx, by - 22, F5, 22, INK, 'l', 0.55 * a * (1 - ut), track=3)
            if us <= 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(bx, by, bw, bh), 8, 8, P(A(), 0.9 * a))
                bt = eo(pr(t, prorate.get('t_bonus', 1e9), 0.4))
                if bt > 0:
                    text(c, prorate['bonus'], bx + bw / 2, by + 47, F7, 40, Hs.ON_ACC, 'c', bt * a)
            sh = 64
            for i in range(n):
                sx, sy, sw, sh_ = slice_geo(i, n)
                # split on the page: slices move apart from one strip
                px = lerp(bx + i * bw / n, sx, us)
                pw = lerp(bw / n, sw, us)
                uf = eio(pr(t, tf + 0.14 * i, 0.8))
                k = i
                cx_ = col_geo(k) + 8
                cy_ = COLB - 8 - sh
                if tc is not None and i >= 2:
                    ud = eio(pr(t, tdrop + 0.12 * (i - 2), 0.7))
                    cx_ = lerp(cx_, col_geo(2) + 8, ud)
                    cy_ = lerp(cy_, COLB - 8 - sh * (i - 1) - 4 * (i - 2), ud)
                else:
                    ud = 0.0
                x = lerp(px, cx_, uf)
                y = lerp(by, cy_, uf) - math.sin(math.pi * uf) * 120
                w_ = lerp(pw, COLW - 16, uf)
                h_ = lerp(bh, sh, uf)
                if us > 0:
                    spent = (tc is not None and i < 2) and eo(pr(t, tc, 0.6)) or 0.0
                    col_ = mix(A(), '#6E6152', 0.65 * spent)
                    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w_, h_), 7, 7, P(col_, 0.95 * a))
                    pa = eo(pr(t, prorate.get('t_per', 1e9), 0.4))
                    if pa > 0 and uf > 0.98:
                        text(c, prorate['per'], x + w_ / 2, y + h_ / 2 + 12, F7, 32, Hs.ON_ACC, 'c', pa * a * (1 - 0.4 * spent))
            dd = prorate.get('dead')
            if dd:
                da = eo(pr(t, dd[0], 0.5)) * a
                if da > 0:
                    cx = col_geo(2) + COLW / 2
                    top = COLB - 8 - sh * 3 - 8
                    c.drawRect(skia.Rect.MakeXYWH(cx - 1.5, top - 120, 3, 100), P(AT(), 0.7 * da))
                    lit_text(c, dd[1], cx + tnum(None, dd[1], 0, 0, 84, CREAM) / 2, top - 140, 84, da)
                    for j, part in enumerate(dd[2].split('|')):
                        label(c, part, cx, top - 250 + j * 44 - 30 * (len(dd[2].split('|')) - 1), 34, 0.88 * da, CREAM, 'c', F5)
        if stacks:
            xs = [1200, 1600] if len(stacks) == 2 else [1400]
            base = 830
            c.drawRoundRect(skia.Rect.MakeXYWH(1020, base, 800, 8), 4, 4, P(EDGE, 0.28 * a))
            for (ti, sub, phases, hgt, acc), cx in zip(stacks, xs):
                u = eo(pr(t, ti, 0.9))
                if u <= 0:
                    continue
                hh = hgt * u
                nsh = max(1, int(hh / 14))
                for k in range(nsh):
                    yy = base - (k + 1) * hh / nsh
                    off = ((k * 37) % 11 - 5) * 2.2
                    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 150 + off, yy, 300, hh / nsh - 2), 3, 3,
                                    P(mix(PAPER_K, A(), 0.55 if acc else 0.18), 0.95 * a))
                    jag = _tear_path(cx - 150 + off, yy + hh / nsh - 2, 300, 12, 3)
                    c.drawPath(mkpath(jag), P(INK, 0.18 * a, stroke=1.5))
                s, sfull, tb = phase_text(phases, t)
                if s is not None:
                    sz = 92 * settle(t, tb)
                    wv = tnum(None, s, 0, 0, sz, CREAM)
                    fa = a * eo(pr(t, phases[0][0] - 0.05, 0.3))
                    if acc:
                        lit_text(c, s, cx + wv / 2, base - hh - 36, sz, fa)
                    else:
                        tnum(c, s, cx + wv / 2, base - hh - 36, sz, CREAM, fa, acc_units=False)
                for j, part in enumerate(sub.split('|')):
                    label(c, part, cx, base + 52 + j * 42, 32 if j == 0 else 30, (0.9 if j == 0 else 0.72) * u * a, CREAM, 'c', F6 if j == 0 else F5)
        swap_line(c, t, lines, 1000 if not caps else 960, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# the franchise tag: a luggage tag on a string
# =====================================================================================================
def draw_tag(c, x, y, w, h, a, top='FRANCHISE TAG', pos='', phases=None, t=0.0, sub='one year', pa=1.0):
    if a <= 0:
        return
    c.saveLayerAlpha(None, int(255 * a))
    cut = 70
    body = mkpath([(x + cut, y), (x + w, y), (x + w, y + h), (x + cut, y + h), (x, y + h - cut), (x, y + cut)], True)
    sp = P('#000000', 0.5)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 26))
    c.save(); c.translate(4, 18); c.drawPath(body, sp); c.restore()
    hole = skia.Path(); hole.addCircle(x + 62, y + h / 2, 22)
    shape = skia.Op(body, hole, skia.PathOp.kDifference_PathOp)
    c.drawPath(shape, P(PAPER_K))
    c.save(); c.clipPath(shape, skia.ClipOp.kIntersect, True)
    c.drawRect(skia.Rect.MakeXYWH(x, y, 124, h), P(A(), 0.92))
    c.restore()
    c.drawCircle(x + 62, y + h / 2, 30, P(EDGE, 0.85, stroke=6))
    tx = x + 168
    text(c, top, tx, y + 70, F6, 26, INK, 'l', 0.6, track=4)
    text(c, pos, tx, y + 146, F7, 60, INK, 'l', 0.95 * pa)
    c.drawRect(skia.Rect.MakeXYWH(tx, y + 176, w - 168 - 50, 2.5), P(INK, 0.25))
    text(c, sub, tx, y + 216, F5, 28, INK, 'l', 0.7 * pa)
    if phases:
        s, sfull, tb = phase_text(phases, t)
        if s is not None:
            sz = fit(sfull, 80, w - 168 - 50, 40, 4) * settle(t, tb)
            tnum(c, s, x + w - 50, y + h - 26, sz, INK, 1.0, acc_units=False)
    c.restore()


def ftag_scene(t0, tags, head=None, lines=(), caps=(), name='ftag'):
    """tags: [(t_in, position, phases, sub)] hung side by side from a rail by their strings"""
    n = len(tags)
    w, h, gap = 700, 330, 80
    x0 = W / 2 - (n * w + (n - 1) * gap) / 2

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, 200, 1640, 22), 10, 10, P(PAN2, a))
        c.drawRect(skia.Rect.MakeXYWH(140, 200, 1640, 4), P(EDGE, 0.12 * a))
        for i, (ti, pos, phases, sub) in enumerate(tags):
            u = eo(pr(t, ti, 0.6))
            x = x0 + i * (w + gap)
            y = 420 + 30 * (1 - u)
            sw = math.sin(max(0.0, t - ti) * 2.2) * 2.5 * math.exp(-max(0.0, t - ti) * 0.9)
            c.save()
            c.rotate(sw, x + 62, 222)
            hx, hy = x + 62, y + h / 2
            c.drawLine(x + 62, 222, hx - 18, hy - 26, P(EDGE, 0.75 * a * max(u, 0.0), stroke=4))
            c.drawLine(x + 62, 222, hx + 18, hy - 26, P(EDGE, 0.75 * a * max(u, 0.0), stroke=4))
            draw_tag(c, x, y, w, h, a * u, 'FRANCHISE TAG', pos, phases, t, sub)
            c.restore()
        swap_line(c, t, lines, 900, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# rookie contracts: stacks of pages, before and after the 2011 deal
# =====================================================================================================
def rookie_scene(t0, stacks, divider=None, per=4.6, head=None, lines=(), caps=(), name='rookies'):
    """stacks: [(t_in, x, year, name, phases (in $M), term line, t_name)]; height = per px for each $1M.
    divider: (t, x, text) a dashed line between the stacks: the deal that brought in the wage scale."""
    base = 800

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, base, 1640, 9), 4, 4, P(EDGE, 0.28 * a))
        if divider:
            da = eo(pr(t, divider[0], 0.6)) * a
            if da > 0:
                dp = P(CREAM, 0.5 * da, stroke=3)
                dp.setPathEffect(skia.DashPathEffect.Make([12, 10], 0))
                c.drawLine(divider[1], 200, divider[1], base + 120, dp)
                for j, part in enumerate(divider[2].split('|')):
                    label(c, part, divider[1], 176 - 40 * (len(divider[2].split('|')) - 1 - j), 32, 0.85 * da, AT(), 'c', F6)
        for (ti, cx, yr, nm, phases, term, tn) in stacks:
            u = eo(pr(t, ti, 0.5))
            if u <= 0:
                continue
            s, sfull, tb = phase_text(phases, t)
            v = 0.0
            if s is not None:
                p = cur_phase(phases, t)
                v = lerp(p[2], p[3], eo(pr(t, p[0], max(p[1] - p[0], 0.01))))
            hh = max(10.0, v * per)
            sw = 330
            nsh = max(1, int(hh / 11))
            for k in range(nsh):
                yy = base - (k + 1) * hh / nsh
                off = ((k * 29) % 7 - 3) * 1.6
                c.drawRoundRect(skia.Rect.MakeXYWH(cx - sw / 2 + off, yy, sw, hh / nsh - 1.5), 2, 2, P(PAPER_K if k % 2 else PAPER_D, 0.95 * a * u))
            # the name label pasted on the front of the stack
            na = eo(pr(t, tn, 0.45)) * u
            if na > 0:
                lw = max(tw(nm, F6, 30) + 40, 200)
                ly = base - min(hh, 64) + 2 if hh >= 64 else base - hh - 70
                c.drawRoundRect(skia.Rect.MakeXYWH(cx - lw / 2, ly, lw, 58), 6, 6, P('#FFFFFF', 0.92 * a * na))
                c.drawRoundRect(skia.Rect.MakeXYWH(cx - lw / 2, ly, lw, 58), 6, 6, P(INK, 0.35 * a * na, stroke=2))
                text(c, nm, cx, ly + 40, F6, 30, INK, 'c', na * a)
            if s is not None:
                fa = a * eo(pr(t, phases[0][0] - 0.05, 0.3))
                sz = 96 * settle(t, tb)
                wv = tnum(None, s, 0, 0, sz, CREAM)
                top = base - hh - (84 if hh < 64 else 14)
                lit_text(c, s, cx + wv / 2, top - 70, sz, fa)
                label(c, term, cx, top - 20, 32, 0.8 * fa, CREAM, 'c', F4)
            label(c, yr, cx, base + 60, 44, a * u, AT(), 'c', F7)
            label(c, 'the first pick', cx, base + 104, 30, 0.72 * a * u, CREAM, 'c', F5)
        swap_line(c, t, lines, 1040, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# a court order
# =====================================================================================================
CX_, CY_, CW_, CH_ = 330, 140, 1260, 790


def draw_order(c, t, a, pg, x=CX_, y=CY_):
    """pg: dict(court, case (lines with '|'), kind, rows=[(t, label, value or None, strike_t, replacement)],
    stamps=[(t_in, t_out, text, sub)])"""
    w, h = CW_, CH_
    if a <= 0:
        return
    c.saveLayerAlpha(None, int(255 * a))
    paper(c, x, y, w, h, 10)
    c.drawRect(skia.Rect.MakeXYWH(x + 36, y + 30, w - 72, 3), P(INK, 0.4))
    text(c, pg['court'], x + w / 2, y + 82, F6, 26, INK, 'c', 0.65, track=4)
    parts = pg['case'].split('|')
    for j, part in enumerate(parts):
        text(c, part, x + w / 2, y + 150 + j * 50, F7, 40, INK, 'c', 0.92)
    yk = y + 150 + len(parts) * 50 + 6
    text(c, pg['kind'], x + w / 2, yk, F5, 26, INK, 'c', 0.6, track=5)
    c.drawRect(skia.Rect.MakeXYWH(x + w / 2 - 160, yk + 24, 320, 2.5), P(INK, 0.3))
    r0 = yk + 104
    for i, (tr, lab, val, ts, rep) in enumerate(pg['rows']):
        ra = eo(pr(t, tr, 0.45))
        yy = r0 + i * 86
        if ra <= 0:
            continue
        text(c, lab, x + 80, yy, F5, 34, INK, 'l', 0.88 * ra)
        if val is not None:
            bw = 340
            bx = x + w - 80 - bw
            c.drawRoundRect(skia.Rect.MakeXYWH(bx, yy - 46, bw, 64), 6, 6, P('#FFFFFF', 0.5 * ra))
            c.drawRoundRect(skia.Rect.MakeXYWH(bx, yy - 46, bw, 64), 6, 6, P(INK, 0.4 * ra, stroke=2))
            us = eio(pr(t, ts, 0.5)) if ts is not None else 0.0
            text(c, val, bx + bw - 24, yy + 2, F7, 42, INK, 'r', ra * (1 - 0.55 * us))
            if us > 0:
                wv = tw(val, F7, 42)
                c.drawLine(bx + bw - 34 - wv, yy - 12, bx + bw - 34 - wv + (wv + 20) * us, yy - 16, P(A(), 0.95, stroke=7))
                if rep:
                    rp = eo(pr(t, ts + 0.45, 0.4))
                    text(c, rep, bx - 26, yy + 2, F7, 42, mix(INK, A(), 0.0), 'r', rp)
    for (ti, to, txt, sub) in pg.get('stamps', ()):
        sa = eo(pr(t, ti, 0.35)) * (1 - eo(pr(t, to - 0.1, 0.3)) if to else 1.0)
        stamp(c, x + w - 300, y + h - 120, txt, sa, -7, 44, A(), sub)
    c.restore()


def court_scene(t0, pages, head=None, lines=(), caps=(), name='order'):
    """pages: [(t_from, page dict)] a new page slides over the last one"""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 16 * (1 - a)
        cur = 0
        for i, (tp, pg) in enumerate(pages):
            if t >= tp:
                cur = i
        if cur > 0:
            u = eio(pr(t, pages[cur][0], 0.7))
            if u < 1:
                draw_order(c, t, a, pages[cur - 1][1], CX_, CY_ + dy)
            draw_order(c, t, a * eo(clamp(u * 2)), pages[cur][1], CX_ + 900 * (1 - u), CY_ + dy)
        else:
            draw_order(c, t, a, pages[0][1], CX_, CY_ + dy)
        swap_line(c, t, lines, 1000 if not caps else 984, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# the sponsor boards along the sideline
# =====================================================================================================
def sideline_scene(t0, t_fill, phases, sub, tag=None, head=None, lines=(), caps=(), n=7, name='sideline'):
    """a row of blank sponsor boards on the sideline, lighting one after another while the total counts.
    phases: the total over the boards; sub: the line under it; tag: (t, text) a small accent tab beside the total."""
    bw, bh, gap = 214, 118, 18
    x0 = W / 2 - (n * bw + (n - 1) * gap) / 2
    by = 560

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        # turf and the sideline in front of the boards
        c.drawRect(skia.Rect.MakeXYWH(0, by + bh + 70, W, H - by - bh - 70), lin(0, by + bh + 70, 0, H, [(0, TURF, 0.95 * a), (1, TURF_D, 0.95 * a)]))
        c.drawRect(skia.Rect.MakeXYWH(0, by + bh + 112, W, 10), P(CREAM, 0.75 * a))
        for k in range(-1, 12):
            c.drawRect(skia.Rect.MakeXYWH(k * 190 + 70, by + bh + 122, 4, 40), P(CREAM, 0.4 * a))
        # the rail and the boards
        c.drawRoundRect(skia.Rect.MakeXYWH(x0 - 40, by + bh + 4, n * bw + (n - 1) * gap + 80, 30), 8, 8, P(PAN2, a))
        for i in range(n):
            x = x0 + i * (bw + gap)
            c.drawRect(skia.Rect.MakeXYWH(x + 20, by + bh, 12, 40), P(PAN, a))
            c.drawRect(skia.Rect.MakeXYWH(x + bw - 32, by + bh, 12, 40), P(PAN, a))
            panel(c, x, by, bw, bh, 10, a, fill=PAN2)
            glass(c, x + 10, by + 10, bw - 20, bh - 20, 6, a)
            u = eo(pr(t, t_fill + 0.32 * i, 0.5))
            if u > 0:
                g = rad(x + bw / 2, by + bh / 2, bw * 0.8, [(0, A(), 0.85 * u * a), (1, A(), 0.25 * u * a)])
                c.drawRoundRect(skia.Rect.MakeXYWH(x + 10, by + 10, bw - 20, bh - 20), 6, 6, g)
                for k in range(3):
                    c.drawRoundRect(skia.Rect.MakeXYWH(x + 30, by + 30 + k * 22, (bw - 60) * (0.9 - 0.25 * k), 9), 4, 4, P(EDGE, 0.28 * u * a))
        s, sfull, tb = phase_text(phases, t)
        if s is not None:
            fa = a * eo(pr(t, phases[0][0] - 0.05, 0.3))
            sz = 150 * settle(t, tb)
            wv = tnum(None, sfull, 0, 0, 150, CREAM)
            lit_text(c, s, W / 2 + wv / 2, 330, sz, fa)
            label(c, sub, W / 2, 410, 38, 0.82 * fa, CREAM, 'c', F5)
            if tag:
                ta = eo(pr(t, tag[0], 0.4)) * a
                if ta > 0:
                    tx = W / 2 + wv / 2 + 60
                    tww = tw(tag[1], F7, 46) + 44
                    c.drawRoundRect(skia.Rect.MakeXYWH(tx, 248, tww, 80), 14, 14, P(A(), ta))
                    text(c, tag[1], tx + tww / 2, 304, F7, 46, Hs.ON_ACC, 'c', ta)
        swap_line(c, t, lines, 980 if not caps else 950, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# the sportsbook board
# =====================================================================================================
def led_text(c, s, x, y, size, a, col_=None, align='l'):
    g = P(A(), 0.3 * a)
    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
    c.saveLayer(None, g); text(c, s, x, y, F6, size, A(), align, 1.0); c.restore()
    text(c, s, x, y, F6, size, col_ or AT(), align, a)


def odds_scene(t0, cols, head=None, lines=(), caps=(), name='sportsbook'):
    """a lit board on a sportsbook wall. cols: [(t_in, heading, [(t, name)], (t, label, value))] two columns; the
    second column comes on while the first dims."""
    X, Y, BW, BH = 250, 170, 1420, 680

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        panel(c, X, Y, BW, BH, 24, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(X + 24, Y + 22, BW - 48, 64), 10, 10, P(PAN2, a))
        text(c, 'THE LEAGUE’S BETTING PARTNERS', W / 2, Y + 66, F6, 30, CREAM, 'c', 0.85 * a, track=4)
        # the running ticker: lit dots, no figures
        c.save(); c.clipRect(skia.Rect.MakeXYWH(X + 24, Y + 98, BW - 48, 30))
        glass(c, X + 24, Y + 98, BW - 48, 30, 6, a)
        off = (t * 90) % 36
        for k in range(42):
            xx = X + 30 + k * 36 - off
            for j in range(3):
                if (k * 7 + j * 3) % 5:
                    c.drawCircle(xx + j * 9, Y + 113, 3, P(A(), 0.55 * a))
        c.restore()
        nc = len(cols)
        cw = (BW - 48 - 24 * (nc - 1)) / nc
        for i, (ti, hd, names, foot) in enumerate(cols):
            u = eo(pr(t, ti, 0.5))
            cx = X + 24 + i * (cw + 24)
            later = [cc[0] for cc in cols[i + 1:]]
            dim = 1 - 0.45 * eo(pr(t, later[0], 0.5)) if later else 1.0
            glass(c, cx, Y + 146, cw, BH - 170, 14, a)
            if u <= 0:
                continue
            label(c, hd, cx + cw / 2, Y + 210, 46, u * a * dim, CREAM, 'c', F7)
            c.drawRect(skia.Rect.MakeXYWH(cx + 40, Y + 236, cw - 80, 2), P(EDGE, 0.15 * a))
            for j, (tn, nm) in enumerate(names):
                na = eo(pr(t, tn, 0.35))
                if na > 0:
                    yy = Y + 306 + j * 72
                    c.drawCircle(cx + 56, yy - 14, 8, P(A(), na * a * dim))
                    led_text(c, nm, cx + 84, yy, 46, na * a * dim)
            if foot:
                fa = eo(pr(t, foot[0], 0.4)) * a * dim
                if fa > 0:
                    label(c, foot[1], cx + cw / 2, Y + BH - 92, 30, 0.8 * fa, CREAM, 'c', F5)
                    led_text(c, foot[2], cx + cw / 2, Y + BH - 38, 50, fa, None, 'c')
        swap_line(c, t, lines, 960, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# a jersey on a hanger, with its price tag
# =====================================================================================================
def jersey_path(cx, top, s=1.0):
    p = skia.Path()
    pts = [(-70, 0), (-210, 40), (-300, 180), (-230, 240), (-170, 170), (-170, 560), (170, 560), (170, 170), (230, 240),
           (300, 180), (210, 40), (70, 0)]
    p.moveTo(cx + pts[0][0] * s, top + pts[0][1] * s)
    for (x, y) in pts[1:]:
        p.lineTo(cx + x * s, top + y * s)
    p.quadTo(cx, top + 80 * s, cx - 70 * s, top)
    p.close()
    return p


def jersey_scene(t0, rows, head=None, lines=(), caps=(), name='jersey'):
    """rows: [(t, small label, phases)] printed on the price tag that hangs from the jersey's sleeve"""
    JX, JT = 640, 300

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, 170, 1000, 20), 9, 9, P(PAN2, a))
        # hanger
        hk = skia.Path(); hk.moveTo(JX, JT - 10); hk.lineTo(JX, JT - 60)
        hk.cubicTo(JX, JT - 110, JX + 50, JT - 110, JX + 50, JT - 80)
        c.drawPath(hk, P(EDGE, 0.7 * a, stroke=7))
        c.drawLine(JX - 250, JT + 50, JX, JT - 10, P(EDGE, 0.6 * a, stroke=9))
        c.drawLine(JX + 250, JT + 50, JX, JT - 10, P(EDGE, 0.6 * a, stroke=9))
        jp = jersey_path(JX, JT)
        sp = P('#000000', 0.5 * a)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 26))
        c.save(); c.translate(6, 22); c.drawPath(jp, sp); c.restore()
        c.drawPath(jp, P(mix(A(), '#0E2414', 0.35), a))
        c.save(); c.clipPath(jp, skia.ClipOp.kIntersect, True)
        c.drawRect(skia.Rect.MakeXYWH(JX - 170, JT + 520, 340, 40), P('#000000', 0.18 * a))
        c.drawRect(skia.Rect.MakeXYWH(JX - 170, JT, 30, 560), P('#FFFFFF', 0.06 * a))
        c.restore()
        collar = skia.Path(); collar.moveTo(JX - 70, JT); collar.quadTo(JX, JT + 80, JX + 70, JT)
        c.drawPath(collar, P(CREAM, 0.85 * a, stroke=12))
        # the price tag on its string, from the right sleeve
        ax, ay = JX + 262, JT + 214
        TX, TY, TW, TH = 1110, 470, 600, 400
        c.drawLine(ax, ay, TX + 60, TY + 60, P(EDGE, 0.7 * a, stroke=3))
        tp = mkpath([(TX + 50, TY), (TX + TW, TY), (TX + TW, TY + TH), (TX, TY + TH), (TX, TY + 50)], True)
        hole = skia.Path(); hole.addCircle(TX + 60, TY + 60, 14)
        shape = skia.Op(tp, hole, skia.PathOp.kDifference_PathOp)
        sp2 = P('#000000', 0.5 * a)
        sp2.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 22))
        c.save(); c.translate(4, 16); c.drawPath(tp, sp2); c.restore()
        c.drawPath(shape, P(PAPER_K, a))
        text(c, 'PRICE TAG', TX + 110, TY + 72, F6, 24, INK, 'l', 0.55 * a, track=4)
        for i, (tr, lab, phases) in enumerate(rows):
            ra = eo(pr(t, tr, 0.45)) * a
            yy = TY + 150 + i * 132
            if i:
                c.drawRect(skia.Rect.MakeXYWH(TX + 50, yy - 48, TW - 100, 2), P(INK, 0.18 * a))
            if ra <= 0:
                continue
            text(c, lab, TX + 60, yy, F5, 28, INK, 'l', 0.75 * ra)
            s, sfull, tb = phase_text(phases, t)
            if s is not None:
                tnum(c, s, TX + TW - 60, yy + 70, 76 * settle(t, tb), INK, ra, acc_units=False)
        swap_line(c, t, lines, 990, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# a passport of road games
# =====================================================================================================
def passport_scene(t0, first, counter, season, stamps_, head=None, lines=(), caps=(), name='passport'):
    """first: (t, city, year) the first stamp on the left page; counter: (t, phases, label) under it;
    season: (t, phases, label) the heading on the right page; stamps_: [(t, country)] up to 9 stamps."""
    X, Y, PW_, PH_ = 230, 170, 1460, 720
    SPX = X + PW_ / 2

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        c.saveLayerAlpha(None, int(255 * a))
        shadow(c, X - 20, Y - 16, PW_ + 40, PH_ + 32, 18, 1.0, 30)
        c.drawRoundRect(skia.Rect.MakeXYWH(X - 20, Y - 16, PW_ + 40, PH_ + 32), 18, 18, P('#2A3A2E'))
        for side in (0, 1):
            px = X + side * PW_ / 2
            c.drawRoundRect(skia.Rect.MakeXYWH(px + (6 if side else 0), Y, PW_ / 2 - 6, PH_), 10, 10, P(PAPER_K))
            c.save(); c.clipRect(skia.Rect.MakeXYWH(px, Y, PW_ / 2, PH_))
            for k in range(26):
                yy = Y + 18 + k * 27
                c.drawLine(px + 20, yy, px + PW_ / 2 - 20, yy + 6 * math.sin(k * 0.7), P(A(), 0.08, stroke=1.5))
            c.restore()
        c.drawRect(skia.Rect.MakeXYWH(SPX - 6, Y, 12, PH_), lin(SPX - 6, 0, SPX + 6, 0, [(0, '#000000', 0.0), (0.5, '#000000', 0.35), (1, '#000000', 0.0)]))
        text(c, 'ROAD GAMES', X + 50, Y + 64, F6, 24, INK, 'l', 0.5, track=5)
        text(c, 'VISAS', SPX + 50, Y + 64, F6, 24, INK, 'l', 0.5, track=5)
        # the first stamp
        fa = eo(pr(t, first[0], 0.35))
        stamp(c, X + PW_ / 4, Y + 230, first[1], fa, -6, 50, '#7A2E22', first[2])
        # the count under it
        ca = eo(pr(t, counter[0], 0.45))
        if ca > 0:
            s, sfull, tb = phase_text(counter[1], t)
            if s is not None:
                num_ink(c, s, X + PW_ / 4, Y + 520, 130 * settle(t, tb), ca)
            for j, part in enumerate(counter[2].split('|')):
                text(c, part, X + PW_ / 4, Y + 584 + j * 40, F5, 30, INK, 'c', 0.75 * ca)
        sa = eo(pr(t, season[0], 0.45))
        if sa > 0:
            s, sfull, tb = phase_text(season[1], t)
            if s is not None:
                wv = tnum(None, s, 0, 0, 96, INK)
                lab = season[2]
                wl = tw(lab, F5, 32)
                x = SPX + PW_ / 4 - (wv + 24 + wl) / 2
                tnum(c, s, x + wv, Y + 160, 96 * settle(t, tb), INK, sa, acc_units=False)
                text(c, lab, x + wv + 24, Y + 150, F5, 32, INK, 'l', 0.8 * sa)
        cols_ = [SPX + 125, SPX + 365, SPX + 605]
        rows_ = [Y + 300, Y + 455, Y + 610]
        rots = [-7, 5, -3, 8, -6, 4, -8, 6, -4]
        inks = ['#22406E', '#7A2E22', '#2F5E35', '#5A2E6E', '#22406E', '#7A2E22', '#2F5E35', '#5A2E6E', '#22406E']
        for i, (ts, nm) in enumerate(stamps_):
            u = eo(pr(t, ts, 0.3))
            r, k = divmod(i, 3)
            stamp(c, cols_[k], rows_[r], nm, u, rots[i] * 0.6, 26, inks[i])
        c.restore()
        swap_line(c, t, lines, 990 if not caps else 966, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# a ticket
# =====================================================================================================
def ticket_scene(t0, phases, rows=(), tag=None, head=None, lines=(), caps=(), name='ticket'):
    """the average ticket, as a ticket: the main part says what it is, the stub holds the price.
    rows: [(t, text)] lines on the main part; tag: (t, text) an accent band across the main part's foot."""
    X, Y, TW, TH = 270, 270, 1380, 480
    SX = X + TW - 430

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 130)
        y = Y + 16 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        shadow(c, X, y, TW, TH, 22, 1.0, 30)
        body = skia.Path(); body.addRoundRect(skia.Rect.MakeXYWH(X, y, TW, TH), 22, 22)
        for cy_ in (y, y + TH):
            n_ = skia.Path(); n_.addCircle(SX, cy_, 30)
            body = skia.Op(body, n_, skia.PathOp.kDifference_PathOp)
        c.drawPath(body, P(PAPER_K))
        c.save(); c.clipPath(body, skia.ClipOp.kIntersect, True)
        c.drawRect(skia.Rect.MakeXYWH(X, y, TW, 22), P(A(), 0.9))
        c.drawRect(skia.Rect.MakeXYWH(SX, y, X + TW - SX, TH), P(PAPER_D, 0.6))
        c.drawRect(skia.Rect.MakeXYWH(X + 60, y + 110, 24, TH - 170), P(TURF, 0.35))
        c.restore()
        for i in range(12):
            c.drawRoundRect(skia.Rect.MakeXYWH(SX - 2, y + 48 + i * 34, 4, 20), 2, 2, P(INK, 0.3))
        text(c, 'ADMIT ONE', X + 120, y + 100, F6, 30, INK, 'l', 0.6, track=5)
        for i, (tr, txt) in enumerate(rows):
            ra = eo(pr(t, tr, 0.45))
            text(c, txt, X + 120, y + 196 + i * 72, F7 if i == 0 else F5, 60 if i == 0 else 40, INK, 'l', ra * (0.95 if i == 0 else 0.7))
        for i, lab in enumerate(('SECTION', 'ROW', 'SEAT')):
            bx = X + 120 + i * 230
            text(c, lab, bx, y + 362, F5, 22, INK, 'l', 0.5, track=2)
            c.drawRoundRect(skia.Rect.MakeXYWH(bx, y + 378, 190, 56), 8, 8, P(INK, 0.14))
            c.drawRoundRect(skia.Rect.MakeXYWH(bx + 18, y + 402, 54, 6), 3, 3, P(INK, 0.4))
        sx = (SX + X + TW) / 2
        text(c, 'PRICE', sx, y + 130, F5, 26, INK, 'c', 0.55, track=4)
        s, sfull, tb = phase_text(phases, t)
        if s is not None:
            sz = fit(sfull, 104, X + TW - SX - 60, 50, 4) * settle(t, tb)
            num_ink(c, s, sx, y + 270, sz, 1.0)
        if tag:
            ta = eo(pr(t, tag[0], 0.4))
            if ta > 0:
                tww = tw(tag[1], F7, 36) + 48
                c.drawRoundRect(skia.Rect.MakeXYWH(sx - tww / 2, y + 330, tww, 64), 12, 12, P(A(), ta))
                text(c, tag[1], sx, y + 374, F7, 36, Hs.ON_ACC, 'c', ta)
        c.restore()
        swap_line(c, t, lines, Y + TH + 130, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# the name on the building: blank letter panels, with a price tag
# =====================================================================================================
def namesign_scene(t0, t_lit, tags, years=None, head=None, lines=(), caps=(), n=10, name='namesign'):
    """the top of a stadium wall with a row of blank lit letter panels (no letters). tags: [(t, top, value, sub)]
    the price tag hanging from the sign's corner, its words replacing each other; years: (t0, t1, n) small year boxes
    under the wall, filling one by one."""
    FX, FY, FW, FH = 150, 330, 1040, 300
    pw, gap = 78, 14
    lx0 = FX + (FW - n * pw - (n - 1) * gap) / 2

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        panel(c, FX, FY, FW, FH, 16, a, fill=PAN)
        for k in range(6):
            c.drawRect(skia.Rect.MakeXYWH(FX + 20, FY + 190 + k * 18, FW - 40, 8), P(PAN2, a))
        for i in range(n):
            x = lx0 + i * (pw + gap)
            u = eo(pr(t, t_lit + 0.09 * i, 0.4))
            c.drawRoundRect(skia.Rect.MakeXYWH(x, FY + 40, pw, 124), 8, 8, P(LCD, a))
            if u > 0:
                g = P(CREAM, 0.35 * u * a)
                g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
                c.drawRoundRect(skia.Rect.MakeXYWH(x + 6, FY + 46, pw - 12, 112), 6, 6, g)
                c.drawRoundRect(skia.Rect.MakeXYWH(x + 8, FY + 48, pw - 16, 108), 6, 6, P(mix(CREAM, A(), 0.25), 0.9 * u * a))
        # the price tag on its string from the sign's right corner
        ax, ay = FX + FW - 30, FY + 26
        TX, TY, TW, TH = 1300, 400, 460, 300
        c.drawLine(ax, ay, TX + 50, TY + 50, P(EDGE, 0.7 * a, stroke=3))
        c.drawCircle(ax, ay, 8, P(EDGE, 0.7 * a))
        tp = mkpath([(TX + 44, TY), (TX + TW, TY), (TX + TW, TY + TH), (TX, TY + TH), (TX, TY + 44)], True)
        hole = skia.Path(); hole.addCircle(TX + 50, TY + 50, 12)
        shape = skia.Op(tp, hole, skia.PathOp.kDifference_PathOp)
        sp2 = P('#000000', 0.5 * a)
        sp2.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 22))
        c.save(); c.translate(4, 16); c.drawPath(tp, sp2); c.restore()
        c.drawPath(shape, P(PAPER_K, a))
        for i, (ti, top, val, sub) in enumerate(tags):
            ua = fade_in_out(t, ti, tags[i + 1][0] if i + 1 < len(tags) else None, 0.35) * a
            if ua <= 0:
                continue
            text(c, top, TX + TW / 2 + 20, TY + 72, F6, 24, INK, 'c', 0.6 * ua, track=3)
            sz = 64
            while tw(val, F7, sz) > TW - 80 and sz > 36:
                sz -= 4
            text(c, val, TX + TW / 2 + 10, TY + 170, F7, sz, INK, 'c', ua)
            for j, part in enumerate(sub.split('|')):
                text(c, part, TX + TW / 2 + 10, TY + 226 + j * 34, F5, 26, INK, 'c', 0.7 * ua)
        if years:
            ya, yb, ny = years
            bw, gp = 40, 11
            yx0 = FX + (FW - ny * bw - (ny - 1) * gp) / 2
            yy = FY + FH + 60
            for k in range(ny):
                u = eo(pr(t, ya + (yb - ya) * k / ny, 0.3))
                c.drawRoundRect(skia.Rect.MakeXYWH(yx0 + k * (bw + gp), yy, bw, 44), 5, 5, P(PAN2, a))
                if u > 0:
                    c.drawRoundRect(skia.Rect.MakeXYWH(yx0 + k * (bw + gp), yy, bw, 44), 5, 5, P(A(), 0.95 * u * a))
            ua = eo(pr(t, ya, 0.4)) * a
            label(c, 'year 1', yx0 + bw / 2, yy + 86, 26, 0.65 * ua, CREAM, 'c', F5)
            label(c, f'year {ny}', yx0 + (ny - 1) * (bw + gp) + bw / 2, yy + 86, 26, 0.65 * ua, CREAM, 'c', F5)
        swap_line(c, t, lines, 940 if not caps else 920, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# moving trucks at night
# =====================================================================================================
def truck(c, x, base, s, a, lights=1.0):
    """a plain box truck facing right, wheels on base: no company marks"""
    if a <= 0:
        return
    sp = P('#000000', 0.45 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 10))
    c.drawRoundRect(skia.Rect.MakeXYWH(x, base - 8, 300 * s, 16), 8, 8, sp)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, base - 160 * s, 210 * s, 132 * s), 6, 6, P('#B9B0A2', a))
    c.drawRect(skia.Rect.MakeXYWH(x, base - 160 * s, 210 * s, 10 * s), P('#D8D0C2', a))
    for k in range(5):
        c.drawRect(skia.Rect.MakeXYWH(x + (20 + k * 40) * s, base - 150 * s, 3 * s, 112 * s), P('#8E8578', 0.6 * a))
    cab = mkpath([(x + 216 * s, base - 28 * s), (x + 216 * s, base - 116 * s), (x + 262 * s, base - 116 * s),
                  (x + 296 * s, base - 70 * s), (x + 300 * s, base - 28 * s)], True)
    c.drawPath(cab, P('#8C8376', a))
    win = mkpath([(x + 226 * s, base - 106 * s), (x + 258 * s, base - 106 * s), (x + 284 * s, base - 74 * s), (x + 226 * s, base - 74 * s)], True)
    c.drawPath(win, P(LCD, a))
    c.drawRect(skia.Rect.MakeXYWH(x, base - 30 * s, 300 * s, 10 * s), P('#3A332B', a))
    for wx in (x + 54 * s, x + 160 * s, x + 254 * s):
        c.drawCircle(wx, base - 12 * s, 22 * s, P('#15120F', a))
        c.drawCircle(wx, base - 12 * s, 9 * s, P('#6E6458', a))
    if lights > 0:
        g = P('#FFF2C8', 0.5 * a * lights)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 26))
        beam = mkpath([(x + 300 * s, base - 50 * s), (x + 470 * s, base - 70 * s), (x + 470 * s, base - 4 * s)], True)
        c.drawPath(beam, g)
        c.drawCircle(x + 296 * s, base - 46 * s, 7 * s, P('#FFF2C8', a * lights))
        c.drawCircle(x + 3 * s, base - 46 * s, 6 * s, P('#C0392B', 0.9 * a * lights))


def trucks_scene(t0, t_go, sign=None, dawn=None, crates=(), date=None, building='the team’s training complex', n=4, head=None,
                 lines=(), caps=(), name='trucks'):
    """night; a low building with loading bays at the left, a road, plain trucks pulling away to the right one after
    another toward a road sign (t, city). dawn: t the sky lightens. crates: [(t, text)] boxes left on the kerb."""
    base = 860

    def fn(c, t):
        a = eo(pr(t, t0, 0.5))
        stage(c, t)
        if a <= 0:
            return
        dw = eo(pr(t, dawn, 2.5)) if dawn is not None else 0.0
        sky = lin(0, 0, 0, base, [(0, mix('#0A0E18', '#3A4A6A', dw), a), (1, mix('#141A28', '#C98B5A', dw), a)])
        c.drawRect(skia.Rect.MakeXYWH(0, 0, W, base), sky)
        for k in range(40):
            sx, sy = (k * 397) % W, 40 + (k * 211) % 420
            c.drawCircle(sx, sy, 1.6 + (k % 3) * 0.6, P(CREAM, 0.5 * a * (1 - dw)))
        c.drawCircle(1580, 170, 46, P('#EDE6D6', 0.8 * a * (1 - dw)))
        # the road
        c.drawRect(skia.Rect.MakeXYWH(0, base, W, H - base), P('#1A1714', a))
        for k in range(12):
            c.drawRect(skia.Rect.MakeXYWH(k * 180 + 40, base + 80, 100, 8), P(CREAM, 0.45 * a))
        # the building with loading bays
        BX, BW_, BT = 70, 560, 520
        panel(c, BX, BT, BW_, base - BT, 8, a, fill='#2B2620')
        c.drawRect(skia.Rect.MakeXYWH(BX - 10, BT - 20, BW_ + 20, 24), P(PAN2, a))
        for k in range(3):
            dx = BX + 40 + k * 170
            c.drawRect(skia.Rect.MakeXYWH(dx, base - 200, 140, 200), P('#0C0A08', a))
            gl = P('#FFE6A8', 0.18 * a)
            gl.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 30))
            c.drawRect(skia.Rect.MakeXYWH(dx + 10, base - 190, 120, 180), gl)
        for k in range(6):
            c.drawRect(skia.Rect.MakeXYWH(BX + 30 + k * 88, BT + 50, 56, 40), P('#FFE6A8', 0.35 * a * (1 - 0.6 * dw)))
        label(c, building, BX + BW_ / 2, BT - 44, 30, 0.72 * a, CREAM, 'c', F5)
        # the sign
        if sign:
            sa = eo(pr(t, sign[0], 0.5)) * a
            if sa > 0:
                sx, sy, sw, sh = 1480, 420, 380, 130
                c.drawRect(skia.Rect.MakeXYWH(sx + sw / 2 - 10, sy + sh, 20, base - sy - sh), P(PAN2, sa))
                c.drawRoundRect(skia.Rect.MakeXYWH(sx, sy, sw, sh), 12, 12, P('#1F4A33', sa))
                c.drawRoundRect(skia.Rect.MakeXYWH(sx + 8, sy + 8, sw - 16, sh - 16), 8, 8, P(CREAM, 0.85 * sa, stroke=3))
                fs = 46
                while tw(sign[1], F7, fs) > sw - 110 and fs > 26:
                    fs -= 2
                text(c, sign[1], sx + 34, sy + sh / 2 + 16, F7, fs, CREAM, 'l', sa)
                ar = mkpath([(sx + sw - 70, sy + sh / 2 - 22), (sx + sw - 30, sy + sh / 2), (sx + sw - 70, sy + sh / 2 + 22)], True)
                c.drawPath(ar, P(CREAM, sa))
        # the trucks: parked at the bays, then pulling away one by one
        for i in range(n):
            ug = eio(pr(t, t_go + 0.9 * i, 4.0))
            x0 = 40 + (n - 1 - i) * 205
            x1 = 760 + (n - 1 - i) * 330 - (0 if sign is None else 120)
            x = lerp(x0, x1, ug)
            s = lerp(0.62, 0.78, ug)
            truck(c, x, base + 4 + 10 * ug, s, a, lights=0.4 + 0.6 * eo(pr(t, t_go + 0.9 * i - 0.6, 0.5)))
        for i, (tc, txt) in enumerate(crates):
            ca = eo(pr(t, tc, 0.4)) * a
            if ca <= 0:
                continue
            cw_ = tw(txt, F6, 26) + 40
            cx = 110 + sum(tw(c_[1], F6, 26) + 40 + 18 for c_ in crates[:i])
            c.drawRoundRect(skia.Rect.MakeXYWH(cx, base - 84, cw_, 84), 4, 4, P('#A07C52', ca))
            c.drawRect(skia.Rect.MakeXYWH(cx, base - 84, cw_, 8), P('#7C5E3C', ca))
            c.drawRect(skia.Rect.MakeXYWH(cx + 12, base - 62, cw_ - 24, 40), P(PAPER_K, ca))
            text(c, txt, cx + cw_ / 2, base - 33, F6, 26, INK, 'c', ca)
        if date:
            da = eo(pr(t, date[0], 0.5)) * a
            label(c, date[1], W / 2, 120, 44, 0.9 * da, CREAM, 'c', F6)
        head_(c, t, head, 190)
        swap_line(c, t, lines, 990 if not caps else 966, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# the seating ring, seen from above: the public's share of a venue's cost
# =====================================================================================================
def ring_base(c, a, fills=()):
    """the ring with its seat aisles and the field in the middle. fills: [(deg0, deg1, colour, alpha)] drawn under
    the aisle lines."""
    sp = P('#000000', 0.5 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 30))
    c.drawOval(skia.Rect.MakeLTRB(RCX - RO[0], RCY - RO[1] + 22, RCX + RO[0], RCY + RO[1] + 22), sp)
    c.drawPath(_wedge(0, 360), P(PAN2, a))
    for (d0, d1, col_, al) in fills:
        if d1 > d0 + 0.05:
            c.drawPath(_wedge(d0, d1), P(col_, al * a))
    for k in range(40):
        th = math.radians(k * 9 + 4)
        c.drawLine(RCX + RI[0] * math.cos(th), RCY + RI[1] * math.sin(th), RCX + RO[0] * math.cos(th), RCY + RO[1] * math.sin(th), P(INKD, 0.55 * a, stroke=4))
    mid = skia.Path(); mid.addOval(skia.Rect.MakeLTRB(RCX - 372, RCY - 240, RCX + 372, RCY + 240))
    c.drawPath(mid, P(INKD, 0.5 * a, stroke=5))
    fw, fh = 330, 160
    c.drawRoundRect(skia.Rect.MakeXYWH(RCX - fw / 2 - 10, RCY - fh / 2 - 10, fw + 20, fh + 20), 8, 8, P(TURF_D, a))
    c.drawRect(skia.Rect.MakeXYWH(RCX - fw / 2, RCY - fh / 2, fw, fh), P(TURF, a))
    for k in range(1, 12):
        c.drawRect(skia.Rect.MakeXYWH(RCX - fw / 2 + k * fw / 12 - 1.5, RCY - fh / 2, 3, fh), P(CREAM, (0.7 if k in (1, 11) else 0.35) * a))
    c.drawRect(skia.Rect.MakeXYWH(RCX - fw / 2, RCY - fh / 2, fw, fh), P(CREAM, 0.6 * a, stroke=3))


def notes_col(c, t, a, notes, LX=1220):
    """the right-hand column: notes = [(t_in, t_out or None, y, [(text, size, colour key 'acc'|'cream'|'dim', font, lit?)])]"""
    for (ti, to, y, parts) in notes:
        na = fade_in_out(t, ti, to, 0.45) * a
        if na <= 0:
            continue
        yy = y + 8 * (1 - eo(pr(t, ti, 0.45)))
        for (txt, size, ck, fnt, lit) in parts:
            if lit:
                wv = tnum(None, txt, 0, 0, size, CREAM)
                lit_text(c, txt, LX + wv, yy + size * 0.8, size * settle(t, ti + 0.45), na)
                yy += size * 1.05
            else:
                col_ = AT() if ck == 'acc' else CREAM
                al = 0.9 if ck != 'dim' else 0.7
                label(c, txt, LX, yy + size * 0.8, size, al * na, col_, 'l', fnt)
                yy += size * 1.3


def pie_scene(t0, share, notes, head=None, lines=(), caps=(), deg0=-90, name='pie'):
    """the seating ring as a pie: share = (t, fraction, t_label) the accent wedge grows clockwise from the top;
    a leader ties its middle to the note at the right. notes: as notes_col."""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        u = eo(pr(t, share[0], 1.2)) if share else 0.0
        fills = []
        if u > 0:
            fills.append((deg0, deg0 + 360 * share[1] * u, A(), 0.95))
            fills.append((deg0 + 360 * share[1] * u, deg0 + 360, CREAM, 0.16))
        ring_base(c, a, fills)
        if share and len(share) > 3:
            la = eo(pr(t, share[2], 0.5)) * a
            if la > 0:
                ax, ay = _rim(deg0 + 360 * share[1] * 0.18, 1.0)
                lx, ly = share[3]
                c.drawLine(ax, ay, lx - 26, ly, P(AT(), 0.7 * la, stroke=3))
                c.drawCircle(ax, ay, 7, P(AT(), la))
        notes_col(c, t, a, notes)
        swap_line(c, t, lines, 1000 if not caps else 980, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def ringx_scene(t0, wedges, leaders, notes, head=None, lines=(), caps=(), name='ring_limits'):
    """the ownership ring (the whole team) with the limits for outside money.
    wedges: [(t_in, deg0, deg1, colour key 'cream'|'acc'|'dim', t_out or None)] grown clockwise;
    leaders: [(t, deg, (lx, ly), key)] from the rim to a note; notes: as notes_col."""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 90)
        fills = []
        for (ti, d0, d1, ck, to) in wedges:
            u = eo(pr(t, ti, 0.7))
            if u <= 0:
                continue
            al = 0.95 * (1 - 0.7 * eo(pr(t, to, 0.5)) if to else 1.0)
            col_ = A() if ck == 'acc' else CREAM if ck == 'cream' else '#6E6152'
            fills.append((d0, lerp(d0, d1, u), col_, al))
        ring_base(c, a, fills)
        for (tl, deg, (lx, ly), ck) in leaders:
            la = eo(pr(t, tl, 0.45)) * a
            if la <= 0:
                continue
            ax, ay = _rim(deg, 1.0)
            col_ = AT() if ck == 'acc' else CREAM
            c.drawLine(ax, ay, lx - 26, ly, P(col_, 0.7 * la, stroke=3))
            c.drawCircle(ax, ay, 7, P(col_, la))
        notes_col(c, t, a, notes)
        swap_line(c, t, lines, 1000 if not caps else 980, 40)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# =====================================================================================================
# the sale signs, continued (posts in proportion to the price above a sign of fixed size)
# =====================================================================================================
def ladder2_scene(t0, items, head=None, lines=(), caps=(), per=50.0, name='ladder2'):
    """sale signs on stakes; the stake above the ground grows with the price. items: [(t, year, team, price $B, text)]"""
    n = len(items)
    xs = [W / 2 + (i - (n - 1) / 2) * 500 for i in range(n)]
    bw, bh = 420, 214

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, GROUND, 1640, 9), 4, 4, P(EDGE, 0.28 * a))
        for (ti, yr, team, price, ptxt), cx in zip(items, xs):
            u = eo(pr(t, ti, 0.9))
            if u <= 0:
                continue
            post = 60 + price * per * u
            top = GROUND - post - bh
            c.drawRect(skia.Rect.MakeXYWH(cx - 17, top + bh - 6, 34, post + 6), P(PAN2, a * min(1, u * 3)))
            c.drawRect(skia.Rect.MakeXYWH(cx - 17, top + bh - 6, 6, post + 6), P(EDGE, 0.10 * a * min(1, u * 3)))
            panel(c, cx - bw / 2, top, bw, bh, 18, a * min(1, u * 3))
            c.drawRoundRect(skia.Rect.MakeXYWH(cx - bw / 2 + 18, top + 18, bw - 36, 50), 9, 9, P(A(), a * min(1, u * 3)))
            text(c, 'SOLD', cx, top + 55, F7, 32, Hs.ON_ACC, 'c', a * min(1, u * 3), track=4)
            glass(c, cx - bw / 2 + 18, top + 80, bw - 36, 116, 10, a * min(1, u * 3))
            dec = len(ptxt.split('.')[-1]) - 1 if '.' in ptxt else 0
            s = ptxt if u > 0.985 else f'${price * u:.{max(dec, 1)}f}B'
            wv = tnum(None, ptxt, 0, 0, 84, CREAM)
            sz = 84 if wv < bw - 70 else 84 * (bw - 70) / wv
            wv = tnum(None, ptxt, 0, 0, sz, CREAM)
            lit_text(c, s, cx + wv / 2, top + 168, sz, a * min(1, u * 3))
            label(c, yr, cx, GROUND + 58, 42, a * min(1, u * 3), AT(), 'c', F7)
            label(c, team, cx, GROUND + 104, 34, 0.82 * a * min(1, u * 3), CREAM, 'c', F5)
        swap_line(c, t, lines, 1040, 36)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
