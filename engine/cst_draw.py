"""Drawings for "The Economics of Owning a Costco" (key cst), first set: the food-court menu board with its year
counter, the hanging shelf price signs cut into cost and markup, the till receipt that prints line by line, the
membership cards (and the renewal stamp), small cards against cartons on the checkout belt, the door scanner gate.
Solid panels with soft shadows; every label in clear space, tied on with a bracket. No logo, no wordmark: names are
plain text. Builders append their own sound cues to SFX as (kind, t, extra)."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *          # A, AT, label, panel, glass, tnum, head_, swap_line, tail, fit, cur_phase, fig_value, lit_text, bracket, leader

SFX = []
PAPER_T = '#EFE8DA'
PAPER_D = '#D6CDBA'
BOXC = '#B8905A'       # cardboard
BOXD = '#8F6C3F'
WOOD = '#7C5E3A'
STEEL = '#4A4034'
GREY = '#7A7166'
R_ = skia.Rect.MakeXYWH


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


def cue_rows(rows):
    for (phs, acc) in rows:
        for (lab, ta, tb, v0, v1, fmt) in phs:
            cue_count(ta, tb, v0, v1)


def soft(c, x, y, w, h, r, a, blur_=26, dy=18, k=0.5):
    sp = P('#000000', k * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur_))
    c.drawRoundRect(R_(x + 4, y + dy, w - 8, h), r, r, sp)


def glow(c, x, y, w, h, a, color=None, sig=30):
    g = P(color or A(), a)
    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, sig))
    c.drawRect(R_(x, y, w, h), g)


def vbr(c, x, y0, y1, a, col_=None):
    """a vertical bracket beside a span of a drawing"""
    if a > 0 and y1 > y0:
        c.drawRoundRect(R_(x - 2.5, y0, 5, y1 - y0), 2, 2, P(col_ or CREAM, 0.8 * a))


def cur_text(items, t):
    out = (None, 0.0)
    for (tl, txt) in items:
        if t >= tl:
            out = (txt, eo(pr(t, tl, 0.4)))
    return out


def keyval(keys, t):
    v = keys[0][1]
    for (tk, target, dur) in keys[1:]:
        if t >= tk:
            v = lerp(v, target, eio(pr(t, tk, max(dur, 0.01))))
    return v


def R(lab, ta, tb, v0, v1, fmt, acc=False, more=()):
    """one lit window of a board. more: further phases (label, ta, tb, v0, v1, fmt) that replace the first"""
    return ([(lab, ta, tb, v0, v1, fmt)] + list(more), acc)


def glass_rows(c, t, x, y, w, rows, a, rh=130, gap=18, size=96, lsize=34):
    """lit windows one under another, each with its label on the left and its counting figure on the right"""
    for (phs, acc) in rows:
        glass(c, x, y, w, rh, 14, a)
        cur = phs[0]
        for p_ in phs:
            if t >= p_[1] - 0.35:
                cur = p_
        lab, ta, tb, v0, v1, fmt = cur
        ra = eo(pr(t, ta - 0.35, 0.4))
        parts = lab.split('|')
        for j, part in enumerate(parts):
            label(c, part, x + 34, y + rh / 2 + lsize * 0.34 + (j - (len(parts) - 1) / 2) * (lsize + 8), lsize, 0.72 * a * ra, CREAM, 'l', F5)
        if t >= ta - 0.02:
            u = eo(pr(t, ta, max(tb - ta, 0.01)))
            lw_ = max(tw(p, F5, lsize) for p in parts)
            sz = fit(fmt(v1), size, w - 68 - lw_ - 40, 44) * settle(t, tb)
            if acc:
                lit_text(c, fmt(lerp(v0, v1, u)), x + w - 34, y + rh / 2 + sz * 0.36, sz, a)
            else:
                tnum(c, fmt(lerp(v0, v1, u)), x + w - 34, y + rh / 2 + sz * 0.36, sz, CREAM, a)
        y += rh + gap


# ---------- small things that come back: a carton, a pallet, a sheet of paper ----------
def carton(c, x, y, w, h, a, col_=None, tape=True, shade=True):
    """a cardboard carton, (x, y) its top left"""
    if a <= 0:
        return
    col_ = col_ or BOXC
    c.drawRoundRect(R_(x, y, w, h), 4, 4, P(col_, a))
    if shade:
        c.drawRoundRect(R_(x, y + h * 0.72, w, h * 0.28), 4, 4, P('#000000', 0.16 * a))
        c.drawRect(R_(x, y, w, max(2, h * 0.06)), P('#FFFFFF', 0.14 * a))
    if tape:
        c.drawRect(R_(x + w * 0.44, y, w * 0.12, h * 0.34), P('#E8D9B8', 0.55 * a))


def pallet(c, x, y, w, a):
    """a wooden pallet, (x, y) the top left of its deck; 38 high"""
    if a <= 0:
        return
    c.drawRoundRect(R_(x, y, w, 12), 3, 3, P(WOOD, a))
    for k in range(3):
        bx = x + k * (w - 46) / 2
        c.drawRect(R_(bx, y + 12, 46, 18), P(sh(WOOD, 0.75), a))
    c.drawRoundRect(R_(x, y + 30, w, 8), 3, 3, P(sh(WOOD, 0.9), a))


def sheet(c, x, y, w, h, a, col_=None, r=6):
    soft(c, x, y, w, h, r, a, 24, 16, 0.5)
    c.drawRoundRect(R_(x, y, w, h), r, r, P(col_ or PAPER_T, a))


def stamp(c, cx, cy, txt, u, rot=-11, size=58, w=None, sub=None):
    """a rubber stamp landing: u 0..1"""
    if u <= 0:
        return
    w = w or tw(txt, F7, size, 5) + 64
    h = size * 1.5 + (34 if sub else 0)
    sc = lerp(1.7, 1.0, eo(u))
    c.save()
    c.translate(cx, cy)
    c.rotate(rot)
    c.scale(sc, sc)
    c.drawRoundRect(R_(-w / 2, -h / 2, w, h), 12, 12, P(A(), 0.10 * u))
    c.drawRoundRect(R_(-w / 2, -h / 2, w, h), 12, 12, P(A(), u, stroke=7))
    text(c, txt, 0, -h / 2 + size * 1.08, F7, size, A(), 'c', u, track=5)
    if sub:
        text(c, sub, 0, h / 2 - 20, F6, 26, A(), 'c', u, track=2)
    c.restore()


# ---------- the food-court menu board ----------
def hotdog(c, cx, cy, s, a):
    """a hot dog as solid shapes, centred on (cx, cy), about 330 s wide"""
    c.drawRoundRect(R_(cx - 150 * s, cy - 22 * s, 300 * s, 70 * s), 35 * s, 35 * s, P('#B07A3A', a))
    c.drawRoundRect(R_(cx - 168 * s, cy - 40 * s, 336 * s, 52 * s), 26 * s, 26 * s, P('#A3412C', a))
    c.drawRoundRect(R_(cx - 160 * s, cy - 36 * s, 320 * s, 14 * s), 7 * s, 7 * s, P('#FFFFFF', 0.12 * a))
    c.drawRoundRect(R_(cx - 150 * s, cy - 2 * s, 300 * s, 62 * s), 31 * s, 31 * s, P('#D9A55C', a))
    c.drawRoundRect(R_(cx - 140 * s, cy + 4 * s, 280 * s, 14 * s), 7 * s, 7 * s, P('#FFFFFF', 0.16 * a))
    pts = [(cx - 130 * s + k * 26 * s, cy - (30 if k % 2 else 12) * s) for k in range(11)]
    c.drawPath(mkpath(pts), P('#E8C246', a, stroke=8 * s))


def soda(c, cx, base, s, a):
    """a paper cup with a lid and a straw standing on base"""
    c.drawPath(mkpath([(cx + 10 * s, base - 196 * s), (cx + 22 * s, base - 196 * s), (cx + 50 * s, base - 290 * s), (cx + 38 * s, base - 290 * s)], True), P(CREAM, 0.9 * a))
    cup = mkpath([(cx - 62 * s, base - 180 * s), (cx + 62 * s, base - 180 * s), (cx + 46 * s, base), (cx - 46 * s, base)], True)
    c.drawPath(cup, P('#EDE6D8', a))
    c.save()
    c.clipPath(cup, skia.ClipOp.kIntersect, True)
    c.drawRect(R_(cx - 70 * s, base - 128 * s, 140 * s, 64 * s), P(A(), a))
    c.drawRect(R_(cx + 26 * s, base - 190 * s, 50 * s, 200 * s), P('#000000', 0.16 * a))
    c.restore()
    c.drawRoundRect(R_(cx - 70 * s, base - 198 * s, 140 * s, 24 * s), 8 * s, 8 * s, P('#F7F1E4', a))


def menu_scene(t0, year=None, rows=(), ylab='the price in', sub=None, head=None, lines=(), caps=(), name='menu', t_price=None):
    """the food-court menu board: the hot dog and the soda, their price lit, and a year window that runs.
    year: [(t, value, seconds)] keys of the year window (or sub: plain words there instead); rows: R(...) lit windows under it."""
    n = len(rows)
    PW, X0 = 1400, 260
    PH = 84 + 300 + n * 166 + 26
    Y0 = {0: 300, 1: 200, 2: 130}.get(n, 110)
    tp = t_price if t_price is not None else t0 + 0.2
    cue('land', tp)
    for (tk, v, d) in (year or [])[1:]:
        cue('roll', tk, tk + d) if d >= 0.3 else cue('land', tk)
    cue_rows(rows); cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 80)
        y = Y0 + 14 * (1 - a)
        for hx in (X0 + 220, X0 + PW - 220):
            c.drawRect(R_(hx - 7, 0, 14, y + 10), P(STEEL, a))
        panel(c, X0, y, PW, PH, 26, a)
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R_(X0, y, PW, PH), 26, 26), True)
        c.drawRect(R_(X0, y, PW, 84), P(A(), a))
        c.restore()
        text(c, 'FOOD COURT', X0 + 60, y + 56, F7, 34, Hs.ON_ACC, 'l', 0.95 * a, track=6)
        ty = y + 84 + 24
        glass(c, X0 + 34, ty, PW - 68, 252, 16, a)
        hotdog(c, X0 + 176, ty + 140, 0.60, a)
        soda(c, X0 + 346, ty + 226, 0.62, a)
        text(c, 'HOT DOG + SODA', X0 + 440, ty + 104, F7, 46, CREAM, 'l', 0.95 * a, track=2)
        if year:
            yv = keyval(year, t)
            ya = eo(pr(t, year[0][0], 0.4)) if year[0][0] > t0 else 1.0
            label(c, ylab, X0 + 440, ty + 184, 36, 0.72 * a * ya, CREAM, 'l', F5)
            wy = tnum(None, '2026', 0, 0, 64, CREAM)
            tnum(c, '%d' % round(yv), X0 + 440 + tw(ylab, F5, 36) + 20 + wy, ty + 192, 64, AT(), a * ya)
        elif sub:
            label(c, sub, X0 + 440, ty + 184, 36, 0.72 * a, CREAM, 'l', F5)
        pa = eo(pr(t, tp, 0.4))
        if pa > 0:
            lit_text(c, '$1.50', X0 + PW - 70, ty + 176, 140 * settle(t, tp + 0.4), a * pa)
        glass_rows(c, t, X0 + 34, ty + 252 + 18, PW - 68, rows, a, rh=148, gap=18, size=112, lsize=40)
        swap_line(c, t, lines, min(y + PH + 110, 1000))
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the hanging shelf price signs, cut into cost and markup ----------
def tags_scene(t0, tags, head=None, lines=(), caps=(), name='tags'):
    """tags: [(store, cents, t, word before the figure or '', accent?)] one hanging price sign each: the sign is one
    dollar of sales; the band at its top is the gap between what the store paid and what it charged. The figure sits
    under its sign; a bracket beside the band marks what it measures."""
    n = len(tags)
    w, pitch = 300, 430
    xs = [960 - ((n - 1) * pitch + w) / 2 + i * pitch for i in range(n)]
    BY, CY, CH_, HD = 150, 232, 520, 92
    for tg in tags:
        cue('roll', tg[2], tg[2] + 0.8)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        panel(c, 90, BY, 1740, 46, 8, a, fill=STEEL)
        for k in range(12):
            c.drawCircle(150 + k * 148, BY + 23, 6, P(INKD, 0.8 * a))
        for x0, (store, cents, ti, word, acc) in zip(xs, tags):
            oa = a * eo(pr(t, ti - 1.0, 0.45)) if ti - 1.0 > t0 else a
            if oa <= 0:
                continue
            for hx in (x0 + 60, x0 + w - 60):
                c.drawRoundRect(R_(hx - 5, BY + 40, 10, CY - BY - 30), 3, 3, P('#8A8072', oa))
            sheet(c, x0, CY, w, CH_, oa)
            text(c, store, x0 + w / 2, CY + 60, F7, 36, INK, 'c', 0.9 * oa, track=4)
            c.drawRect(R_(x0 + 20, CY + HD - 8, w - 40, 3), P(INK, 0.25 * oa))
            by0, bh = CY + HD + 10, CH_ - HD - 30
            c.drawRoundRect(R_(x0 + 20, by0, w - 40, bh), 4, 4, P(PAPER_D, oa))
            u = eo(pr(t, ti, 0.8))
            mh = bh * cents / 100 * u
            if u > 0:
                c.drawRoundRect(R_(x0 + 20, by0, w - 40, max(mh, 2)), 4, 4, P(A(), oa))
            text(c, 'what it paid', x0 + w / 2, by0 + bh - 52, F5, 30, INK, 'c', 0.55 * oa)
            text(c, 'for the goods', x0 + w / 2, by0 + bh - 16, F5, 30, INK, 'c', 0.55 * oa)
            if u > 0:
                vbr(c, x0 + w + 20, by0, by0 + max(mh, 6), u * oa, AT())
                sz = 104 * settle(t, ti + 0.8)
                s = '%d¢' % round(cents * u)
                wv = tnum(None, '%d¢' % cents, 0, 0, 104, CREAM)
                ww = (tw(word + ' ', F4, 36) if word else 0)
                xl = x0 + w / 2 - (ww + wv) / 2
                fy = CY + CH_ + 118
                if word:
                    label(c, word, xl, fy, 36, 0.75 * u * oa, CREAM, 'l', F4)
                if acc:
                    lit_text(c, s, xl + ww + wv, fy, sz, u * oa)
                else:
                    tnum(c, s, xl + ww + wv, fy, sz, CREAM, u * oa, acc_units=False)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the till receipt ----------
def receipt_scene(t0, rows, notes=(), title='LAST YEAR', head=None, lines=(), caps=(), cx=650, name='receipt'):
    """a receipt printing upward out of the till, one line at a time.
    rows: [(label, t_a, t_b, v0, v1, fmt, style)] style '' | 'acc' (highlighted) | 'rule' (a rule above it) | 'accrule'.
    notes: [(t, first row, last row, [text lines], accent?)] a bracket on the right of those rows with the words beside it."""
    PW, RH, HD, YS = 860, 122, 160, 868
    x = cx - PW / 2
    for r in rows:
        cue_count(r[1], r[2], r[3], r[4])
    for i, nt in enumerate(notes):
        cue('lift', nt[0], 66 + 2 * i)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        gs = [eo(pr(t, r[1] - 0.45, 0.5)) for r in rows]
        L = (HD + sum(g * RH for g in gs) + 36) * a
        top = YS - L
        soft(c, x, top, PW, L, 4, a, 28, 14, 0.55)
        pts = [(x, YS + 30)]
        nz = 28
        pts += [(x + k * PW / nz, top + (0 if k % 2 else 12)) for k in range(nz + 1)]
        pts += [(x + PW, YS + 30)]
        c.drawPath(mkpath(pts, True), P(PAPER_T, a))
        c.save()
        c.clipRect(R_(x, top, PW, max(YS - top, 1)))
        text(c, title, cx, top + 84, F7, 34, INK, 'c', 0.8 * a, track=6)
        d = P(INK, 0.35 * a, stroke=3, cap='butt')
        d.setPathEffect(skia.DashPathEffect.Make([10, 8], 0))
        c.drawLine(x + 50, top + 120, x + PW - 50, top + 120, d)
        ys = []
        yy = top + HD
        for (lab, ta, tb, v0, v1, fmt, style), g in zip(rows, gs):
            ys.append(yy)
            ra = eo(pr(t, ta - 0.25, 0.4))
            if ra > 0:
                if 'rule' in style:
                    c.drawLine(x + 50, yy - 6, x + PW - 50, yy - 6, P(INK, 0.4 * ra, stroke=3))
                hot = 'acc' in style
                if hot:
                    c.drawRoundRect(R_(x + 34, yy + 10, (PW - 68) * eio(pr(t, ta - 0.1, 0.6)), RH - 22), 8, 8, P(A(), 0.96))
                col_ = Hs.ON_ACC if hot else INK
                text(c, lab, x + 60, yy + 80, F6 if hot else F5, 44, col_, 'l', ra)
                if t >= ta - 0.02:
                    u = eo(pr(t, ta, max(tb - ta, 0.01)))
                    tnum(c, fmt(lerp(v0, v1, u)), x + PW - 60, yy + 84, 62, col_, ra, acc_units=False)
            yy += g * RH
        c.restore()
        # the till's printer
        panel(c, cx - 520, YS, 1040, 104, 22, a, fill=PAN2)
        c.drawRoundRect(R_(x - 16, YS - 5, PW + 32, 14), 7, 7, P(INKD, a))
        c.drawCircle(cx + 466, YS + 54, 9, P(AT(), a))
        for k in range(3):
            c.drawRoundRect(R_(cx - 480 + k * 64, YS + 38, 46, 30), 8, 8, P(PAN, a))
        for (tn, i0, i1, txts, acc) in notes:
            ua = eo(pr(t, tn, 0.45))
            if ua <= 0 or i1 >= len(ys):
                continue
            y0, y1 = ys[i0] + 14, ys[i1] + RH - 14
            xb = x + PW + 34
            col_ = AT() if acc else CREAM
            vbr(c, xb, y0, y1, ua, col_)
            ym = (y0 + y1) / 2
            for j, s_ in enumerate(txts):
                if j == 0:
                    label(c, s_, xb + 30, ym + 2, 66, ua, col_, 'l', F7)
                else:
                    label(c, s_, xb + 30, ym + j * 42, 34, 0.8 * ua, CREAM, 'l', F4)
        swap_line(c, t, lines, 1026, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the membership card ----------
def draw_card(c, x, y, w, h, a, title, dark=False, bars=True, groups=3):
    """a plain membership card: a band with its name, the member's number as dots, a bar code. No brand marks."""
    if a <= 0:
        return
    k = w / 700
    panel(c, x, y, w, h, 34 * k, a, fill='#191512' if dark else PAN2)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R_(x, y, w, h), 34 * k, 34 * k), True)
    c.drawRect(R_(x, y, w, 92 * k), P(A() if not dark else '#0E0C0A', a))
    if dark:
        c.drawRect(R_(x, y + 92 * k - 6, w, 6), P(A(), a))
    c.restore()
    text(c, title, x + 48 * k, y + 60 * k, F7, 32 * k, Hs.ON_ACC if not dark else AT(), 'l', 0.95 * a, track=5 * k)
    for i in range(groups):
        for j in range(4):
            c.drawCircle(x + 62 * k + i * 112 * k + j * 21 * k, y + h - 58 * k, 6.5 * k, P(CREAM, 0.35 * a))
    if bars:
        rng = random.Random(7)
        bx = x + w - 250 * k
        while bx < x + w - 52 * k:
            bw = rng.choice((3, 3, 5, 8)) * k
            c.drawRect(R_(bx, y + h - 92 * k, bw, 58 * k), P(CREAM, 0.5 * a))
            bx += bw + rng.choice((4, 5, 7)) * k


def cards_scene(t0, cards, stamp_=None, head=None, lines=(), caps=(), name='cards', y0=250):
    """cards: [dict(cx, title, dark, t, phases [(t_a, t_b, v0, v1, fmt)], lab [(t, text)], w, acc)] each card has a lit
    window that shows its figure. stamp_: (t, card index, text, sub) a rubber stamp lands on that card."""
    for cd in cards:
        for p_ in cd['phases']:
            cue_count(p_[0], p_[1], p_[2], p_[3])
    if stamp_:
        cue('land', stamp_[0])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for i, cd in enumerate(cards):
            w = cd.get('w', 700)
            k = w / 700
            h = 440 * k
            ti = cd.get('t', t0)
            oa = a * (eo(pr(t, ti - 0.5, 0.45)) if ti > t0 + 0.3 else 1.0)
            if oa <= 0:
                continue
            x, y = cd['cx'] - w / 2, y0 + 16 * (1 - oa)
            st = stamp_ and stamp_[1] == i
            draw_card(c, x, y, w, h, oa, cd['title'], cd.get('dark', False), bars=not st, groups=2 if st else 3)
            glass(c, x + 44 * k, y + 128 * k, w - 88 * k, 172 * k, 16, oa)
            phs = cd['phases']
            s, sa = cur_text(cd['lab'], t)
            if s:
                parts = s.split('|')
                for j, part in enumerate(parts):
                    label(c, part, x + 78 * k, y + 226 * k + (j - (len(parts) - 1) / 2) * 44 * k, 36 * k, 0.72 * oa * sa, CREAM, 'l', F5)
            if t >= phs[0][0] - 0.02:
                sv, sfull, tb = fig_value(phs, t)
                sz = fit(sfull, 124 * k, w - 88 * k - 68 * k - max(tw(p, F5, 36 * k) for p in (s or '').split('|')) - 30, 60) * settle(t, tb)
                if cd.get('acc', True):
                    lit_text(c, sv, x + w - 78 * k, y + 214 * k + sz * 0.36, sz, oa)
                else:
                    tnum(c, sv, x + w - 78 * k, y + 214 * k + sz * 0.36, sz, CREAM, oa)
            if st:
                stamp(c, x + w - 210 * k, y + h - 74 * k, stamp_[2], pr(t, stamp_[0], 0.3), -8, 46 * k, sub=stamp_[3] if len(stamp_) > 3 else None)
        swap_line(c, t, lines, y0 + 440 * (cards[0].get('w', 700) / 700) + 150)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- who holds the dearer card, and what they buy ----------
def mini_card(c, x, y, w, h, a, hot=0.0):
    soft(c, x, y, w, h, 12, a, 14, 10, 0.45)
    c.drawRoundRect(R_(x, y, w, h), 12, 12, P(mix(PAN2, '#3A2A24', hot), a))
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R_(x, y, w, h), 12, 12), True)
    c.drawRect(R_(x, y, w, h * 0.26), P(mix('#5A5044', A(), hot), a))
    c.restore()
    c.drawRoundRect(R_(x + 1, y + 1, w - 2, h - 2), 12, 12, P(EDGE, 0.14 * a, stroke=2))
    for j in range(4):
        c.drawCircle(x + 22 + j * 15, y + h - 22, 4.5, P(CREAM, 0.35 * a))


def exec_scene(t0, t_half, t_sales, n=8, head=None, lines=(), caps=(), name='exec',
               lab1=('about half the membership', 'executive members'), lab2=('three quarters of the sales', 'what they buy')):
    """a row of membership cards, half of them the dearer kind; under it the checkout belt with cartons, three in four
    of them bought by those members"""
    cue('roll', t_half, t_half + 0.7); cue('lift', t_half + 0.3, 66)
    cue('roll', t_sales, t_sales + 0.8); cue('lift', t_sales + 0.3, 69)
    cue_lines(lines)
    X0, PT = 170, 200
    CW, CHh = 176, 112
    BW, BH = 160, 130

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        y1 = 170
        for i in range(n):
            hot = eo(pr(t, t_half + 0.08 * i, 0.4)) if i < n // 2 else 0.0
            mini_card(c, X0 + i * PT, y1, CW, CHh, a, hot)
        u1 = eo(pr(t, t_half, 0.6))
        xa, xb = X0, X0 + (n // 2 - 1) * PT + CW
        if u1 > 0:
            c.drawRoundRect(R_(xa, y1 + CHh + 26, (xb - xa) * u1, 5), 2, 2, P(AT(), 0.85 * u1))
        label(c, lab1[0], (xa + xb) / 2, y1 + CHh + 92, 54, u1, AT(), 'c', F7)
        label(c, lab1[1], (xa + xb) / 2, y1 + CHh + 138, 36, 0.8 * u1, CREAM, 'c', F4)
        y2 = 720
        ba = a * eo(pr(t, t_sales - 1.2, 0.5))
        if ba > 0:
            panel(c, X0 - 50, y2, n * PT + 76, 46, 12, ba, fill=PAN2)
            for k in range(n * 4):
                c.drawCircle(X0 - 22 + k * PT / 4, y2 + 23, 10, P(INKD, 0.9 * ba))
            nh = round(n * 0.75)
            for i in range(n):
                hot = eo(pr(t, t_sales + 0.07 * i, 0.4)) if i < nh else 0.0
                bh = BH + (18 if i % 3 == 1 else 0)
                carton(c, X0 + i * PT + 8, y2 - bh, BW, bh, ba, mix(BOXC, A(), hot))
            u2 = eo(pr(t, t_sales, 0.6))
            xb2 = X0 + (nh - 1) * PT + 8 + BW
            if u2 > 0:
                c.drawRoundRect(R_(X0 + 8, y2 + 72, (xb2 - X0 - 8) * u2, 5), 2, 2, P(AT(), 0.85 * u2))
            label(c, lab2[0], (X0 + 8 + xb2) / 2, y2 + 138, 54, u2, AT(), 'c', F7)
            label(c, lab2[1], (X0 + 8 + xb2) / 2, y2 + 184, 36, 0.8 * u2, CREAM, 'c', F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the door, with its scanner ----------
def gate_scene(t0, sign, t_deny=None, t_card=None, fig=None, flab=None, head=None, lines=(), caps=(), name='gate'):
    """the warehouse door seen from outside: the sign over it, the scanner on its post, the two arms across the way in.
    sign: [(t, text)] words lit on the sign; fig: phases of a counting figure on the sign instead, flab its label.
    t_deny: the arms and the scanner's light turn to the accent (no card); t_card: a card is shown and the arms open."""
    if t_deny is not None:
        cue('land', t_deny)
    if t_card is not None:
        cue('lift', t_card, 67); cue('land', t_card + 0.6)
    for s_ in sign[1:]:
        cue('lift', s_[0], 69)
    for p_ in (fig or []):
        cue_count(p_[0], p_[1], p_[2], p_[3])
    cue_lines(lines)
    GY = 830
    DX0, DX1 = 640, 1280

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(R_(120, GY, 1680, 7), 3, 3, P(EDGE, 0.25 * a))
        panel(c, 220, 330, 1480, GY - 330, 10, a, fill=PAN)
        c.drawRect(R_(220, 330, 1480, 26), P(PAN2, a))
        # the way in
        c.drawRect(R_(DX0, 420, DX1 - DX0, GY - 420), P(INKD, a))
        c.drawRect(R_(DX0, 420, DX1 - DX0, GY - 420), lin(0, 420, 0, GY, [(0, '#3A2F22', 0.0), (1, '#6A5A40', 0.35)], a))
        for k in range(4):                           # racking far inside
            rx = DX0 + 70 + k * 150
            c.drawRect(R_(rx, 500, 90, GY - 500 - 60), P('#2A241D', a))
            for j in range(3):
                c.drawRect(R_(rx + 8, 520 + j * 80, 74, 44), P(BOXD, 0.45 * a))
        panel(c, DX0 - 40, 386, DX1 - DX0 + 80, 40, 8, a, fill=PAN2, shadow=False)
        # the sign
        SX, SY, SW, SH = 460, 136, 1000, 190
        panel(c, SX, SY, SW, SH, 20, a, fill=PAN2)
        glass(c, SX + 26, SY + 24, SW - 52, SH - 48, 12, a)
        if fig and t >= fig[0][0] - 0.4:
            fa = eo(pr(t, fig[0][0] - 0.4, 0.4))
            sv, sfull, tb = fig_value(fig, t)
            label(c, flab, SX + 62, SY + SH / 2 + 12, 38, 0.75 * a * fa, CREAM, 'l', F5)
            sz = 112 * settle(t, tb)
            if t >= fig[0][0] - 0.02:
                lit_text(c, sv, SX + SW - 62, SY + SH / 2 + sz * 0.36, sz, a * fa)
        else:
            s, sa = cur_text(sign, t)
            if s:
                g = P(A(), 0.35 * a * sa)
                g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
                text(c, s, SX + SW / 2, SY + SH / 2 + 22, F7, 60, A(), 'c', 1.0, track=8, paint=g)
                text(c, s, SX + SW / 2, SY + SH / 2 + 22, F7, 60, AT(), 'c', a * sa, track=8)
        # the scanner on its post, left of the way in
        deny = eo(pr(t, t_deny, 0.3)) if t_deny is not None else 0.0
        ok = eo(pr(t, t_card + 0.5, 0.4)) if t_card is not None else 0.0
        px = 500
        c.drawRoundRect(R_(px - 22, 600, 44, GY - 600), 6, 6, P(PAN2, a))
        panel(c, px - 80, 500, 160, 118, 16, a, fill='#3D352B')
        glass(c, px - 60, 518, 120, 66, 8, a)
        lc = mix(mix('#5A5044', A(), deny), CREAM, ok)
        gl = P(lc, 0.5 * a * max(deny, ok))
        gl.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
        c.drawCircle(px, 551, 26, gl)
        c.drawCircle(px, 551, 16, P(lc, a))
        # the arms
        op = eio(pr(t, t_card + 0.6, 0.7)) if t_card is not None else 0.0
        half = (DX1 - DX0) / 2 - 8
        ac = mix(mix('#B9AE9C', A(), deny), CREAM, ok)
        for sgn, bx in ((1, DX0), (-1, DX1)):
            c.drawRoundRect(R_(bx - 16, 610, 32, GY - 610), 8, 8, P('#453C31', a))
            ln = half * (1 - 0.86 * op)
            c.drawRoundRect(R_(bx if sgn > 0 else bx - ln, 664, ln, 22), 8, 8, P(ac, a))
            c.drawRoundRect(R_(bx if sgn > 0 else bx - ln, 716, ln, 22), 8, 8, P(ac, 0.8 * a))
        if t_card is not None:
            ca = eo(pr(t, t_card - 0.1, 0.4))
            if ca > 0:
                cxp = lerp(250, 372, eo(pr(t, t_card - 0.1, 0.6)))
                mini_card(c, cxp, 506, 126, 82, a * ca, 1.0)
        swap_line(c, t, lines, 930)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
