"""Drawings for "The Economics of Owning a Planet Fitness" (key gym), first set: the gym floor seen from above with its
300 places, the membership key tag (one, two, a row), the black membership card, the strip-mall storefront with a plain
GYM sign whose windows are the displays, the front-desk turnstile and its check-in board, the alarm on the wall, the
stack of pizza boxes, the dumbbell rack whose weights are sized to the shares.
Solid panels with soft shadows; labels in clear space, tied on with a bracket or a leader. No logo, no brand colours,
no people. Builders append their own sound cues to SFX as (kind, t, extra)."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *          # A, AT, label, panel, glass, tnum, head_, swap_line, tail, fit, fig_value, lit_text, bracket, leader, PAN, PAN2, LCD, EDGE, INKD, PAPER_K

SFX = []
METAL = '#8C8372'
METAL2 = '#57503F'
RUBBER = '#1A1714'
BODY = '#3A332A'
BODY2 = '#453C31'
RX = skia.Rect.MakeXYWH
RL = skia.Rect.MakeLTRB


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


def soft(c, x, y, w, h, r, a, blur_=26, dy=18, k=0.5):
    sp = P('#000000', k * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur_))
    c.drawRoundRect(RX(x + 4, y + dy, w - 8, h), r, r, sp)


def glow(c, x, y, w, h, a, color=None, sig=30):
    g = P(color or A(), a)
    g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, sig))
    c.drawRect(RX(x, y, w, h), g)


def vbr(c, x, y0, y1, a, col_=None):
    """a vertical bracket beside a span of a drawing"""
    if a > 0 and y1 > y0:
        c.drawRoundRect(RX(x - 2.5, y0, 5, y1 - y0), 2, 2, P(col_ or CREAM, 0.8 * a))


def cur_text(items, t):
    out = (None, 0.0)
    for (tl, txt) in items:
        if t >= tl:
            out = (txt, eo(pr(t, tl, 0.4)))
    return out


def cnum(c, s, cx, base, size, color, a=1.0, acc_units=True, fname=F7):
    w = tnum(None, s, 0, 0, size, color, fname=fname)
    tnum(c, s, cx + w / 2, base, size, color, a, fname, acc_units)
    return w


def lines_at(c, parts, x, y, size, a, col_=None, align='c', fnt=F4, gap=8):
    for j, part in enumerate(parts.split('|') if isinstance(parts, str) else parts):
        label(c, part, x, y + j * (size + gap), size, a, col_ or CREAM, align, fnt)


# ---------- lit windows that count ----------
def R(lab, ta, tb, v0, v1, fmt, acc=False, more=()):
    """one lit window. more: further phases (label, ta, tb, v0, v1, fmt) that replace the first"""
    return ([(lab, ta, tb, v0, v1, fmt)] + list(more), acc)


def rows_cue(rows, t0=-1e9):
    for row in rows:
        if row:
            for (lab, ta, tb, v0, v1, fmt) in row[0]:
                if ta >= t0 - 0.2:
                    cue_count(ta, tb, v0, v1)


def row_draw(c, t, row, x, y, w, h, a, size=104, lsize=34, stacked=False, pane=True):
    """a display glass with a label and a counting figure. stacked: label on top, figure under it (narrow windows)"""
    phs, acc = row
    if pane:
        glass(c, x, y, w, h, 16, a)
    cur = phs[0]
    for p_ in phs:
        if t >= p_[1] - 0.35:
            cur = p_
    lab, ta, tb, v0, v1, fmt = cur
    ra = eo(pr(t, ta - 0.35, 0.4))
    if cur is phs[0]:
        ra = 0.5 + 0.5 * ra
    parts = lab.split('|')
    if stacked:
        for j, part in enumerate(parts):
            label(c, part, x + 28, y + 50 + j * (lsize + 6), lsize, 0.72 * a * ra, CREAM, 'l', F5)
        room = w - 56
    else:
        for j, part in enumerate(parts):
            label(c, part, x + 36, y + h / 2 + 12 + (j - (len(parts) - 1) / 2) * (lsize + 8), lsize, 0.72 * a * ra, CREAM, 'l', F5)
        room = w - 76 - max(tw(p, F5, lsize) for p in parts) - 40
    if t >= ta - 0.02:
        u = eo(pr(t, ta, max(tb - ta, 0.01)))
        sz = fit(fmt(v1), size, room, floor=40, step=4) * settle(t, tb)
        s = fmt(lerp(v0, v1, u))
        xr, base = (x + w - 28, y + h - 32) if stacked else (x + w - 40, y + h / 2 + sz * 0.36)
        if acc:
            lit_text(c, s, xr, base, sz, a)
        else:
            tnum(c, s, xr, base, sz, CREAM, a)


def sign_text(c, s, cx, base, size, a, lit=1.0, track=10):
    """lit letters on a sign: plain capitals, a soft glow"""
    if lit > 0:
        g = P(CREAM, 0.30 * a * lit)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
        text(c, s, cx, base, F7, size, CREAM, 'c', 1.0, track=track, paint=g)
    text(c, s, cx, base, F7, size, mix(METAL2, CREAM, lit), 'c', a, track=track)


# ---------- the gym floor, seen from above ----------
def _machine(c, x, y, kind, a):
    if kind == 0:        # a treadmill: the belt, the console bar
        c.drawRoundRect(RX(x - 14, y - 22, 28, 44), 5, 5, P(BODY, a))
        c.drawRoundRect(RX(x - 10, y - 10, 20, 28), 3, 3, P(INKD, a))
        c.drawRoundRect(RX(x - 11, y - 19, 22, 5), 2, 2, P(METAL, 0.8 * a))
    elif kind == 1:      # a bike: the frame, the handlebar, the seat
        c.drawRoundRect(RX(x - 6, y - 20, 12, 40), 6, 6, P(BODY, a))
        c.drawRoundRect(RX(x - 13, y - 21, 26, 6), 3, 3, P(METAL, 0.8 * a))
        c.drawCircle(x, y + 8, 8, P(BODY2, a))
    else:                # a weight machine: the frame, the stack, the bench
        c.drawRoundRect(RX(x - 14, y - 21, 28, 16), 4, 4, P(BODY2, a))
        c.drawRoundRect(RX(x - 9, y - 18, 18, 10), 2, 2, P(INKD, a))
        c.drawRoundRect(RX(x - 7, y - 3, 14, 24), 4, 4, P(BODY, a))


def floor_scene(t0, rows, t_lit, queue=None, dim=None, head=None, lines=(), caps=(), name='floor'):
    """the club from above: three blocks of machines, 300 places. rows: the wall display beside it (R windows).
    t_lit: the 300 places light. queue: (t_in, t_out) the members who would not fit, outside the door.
    dim: (t, keep) all but `keep` places go dark again."""
    X0, Y0, FW, FH = 80, 170, 1250, 640
    rng = random.Random(7)
    cells = []
    for b in range(3):
        bx = X0 + 35 + b * 410
        for r in range(10):
            for k in range(10):
                cells.append((bx + 19 + k * 38, Y0 + 62 + r * 53, b))
    order = list(range(300))
    rng.shuffle(order)
    rank = {i: n for n, i in enumerate(order)}
    DX = X0 + 625
    qd = []
    while len(qd) < 240:
        qx, qy = rng.gauss(0, 170), abs(rng.gauss(0, 26))
        if abs(qx) < 400 and qy < 62:
            qd.append((DX + qx, Y0 + FH + 26 + qy, rng.random()))
    n = len(rows)
    PX, PW, RH = 1392, 448, 196
    PH_ = 34 + n * (RH + 18) + 16
    PY = Y0 + (FH - PH_) / 2
    rows_cue(rows, t0)
    if t_lit >= t0:
        cue('roll', t_lit, t_lit + 1.3)
    if queue:
        cue('lift', queue[0], 64)
    if dim:
        cue('soft', dim[0], 62)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        soft(c, X0, Y0, FW, FH, 18, a)
        c.drawRoundRect(RX(X0, Y0, FW, FH), 18, 18, P('#1D1915', a))
        c.drawRoundRect(RX(X0, Y0, FW, FH), 18, 18, P('#5A5144', a, stroke=10))
        # the door, the front desk
        c.drawRect(RX(DX - 70, Y0 + FH - 8, 140, 16), P('#1D1915', a))
        for sx in (-78, 70):
            c.drawRoundRect(RX(DX + sx, Y0 + FH - 11, 8, 22), 3, 3, P(CREAM, 0.85 * a))
        c.drawRoundRect(RX(DX + 130, Y0 + FH - 62, 250, 34), 12, 12, P(BODY2, a))
        c.drawRoundRect(RX(DX + 130, Y0 + FH - 62, 250, 9), 4, 4, P(METAL, 0.5 * a))
        label(c, 'the door', DX + 430, Y0 + FH + 50, 30, 0.7 * a, CREAM, 'l', F5)
        for i, (x, y, b) in enumerate(cells):
            _machine(c, x, y, b, a)
            u = eo(pr(t, t_lit + 1.1 * rank[i] / 300, 0.35))
            if dim and rank[i] >= dim[1]:
                u *= 1 - eo(pr(t, dim[0] + 0.9 * rank[i] / 300, 0.5))
            if u > 0:
                c.drawCircle(x, y + 5, 13, P(A(), 0.30 * u * a))
                c.drawCircle(x, y + 5, 7.5 * (0.6 + 0.4 * u), P(AT(), u * a))
        if queue:
            for (qx, qy, r_) in qd:
                u = eo(pr(t, queue[0] + 1.4 * r_, 0.4)) * (1 - eo(pr(t, queue[1] + 0.7 * r_, 0.4)))
                if u > 0:
                    c.drawCircle(qx, qy + 10 * (1 - u), 6.5, P(AT(), 0.9 * u * a))
        c.restore()
        panel(c, PX, PY + dy, PW, PH_, 26, a)
        y = PY + 28 + dy
        for row in rows:
            row_draw(c, t, row, PX + 24, y, PW - 48, RH, a, size=118, lsize=32, stacked=True)
            y += RH + 18
        swap_line(c, t, lines, 970)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the membership key tag ----------
def draw_tag(c, cx, cy, s, a, price, sub='a month', rot=0.0, dim=0.0, room=None):
    """a key tag on its ring: a plain card, the price printed on it, a bar code, a band of the accent at the foot"""
    w, h = 280 * s, 440 * s
    x, y = cx - w / 2, cy - h / 2
    hy = y + 54 * s
    c.save()
    c.rotate(rot, cx, y)
    al = a * (1 - 0.6 * dim)
    c.drawCircle(cx, hy - 52 * s, 62 * s, P(METAL, al, stroke=9 * s))
    soft(c, x, y, w, h, 30 * s, a, 22 * max(s, 0.4), 14 * s)
    body = skia.RRect.MakeRectXY(RX(x, y, w, h), 34 * s, 34 * s)
    c.drawRRect(body, P(mix(PAPER_K, INK, 0.45 * dim), a))
    c.save()
    c.clipRRect(body, skia.ClipOp.kIntersect, True)
    c.drawRect(RX(x, y + h - 58 * s, w, 58 * s), P(mix(A(), INK, 0.45 * dim), a))
    c.restore()
    c.drawCircle(cx, hy, 24 * s, P('#12100D', a))
    c.save()
    hole = skia.Path()
    hole.addCircle(cx, hy, 24 * s)
    c.clipPath(hole, skia.ClipOp.kIntersect, True)
    c.drawCircle(cx, hy - 52 * s, 62 * s, P(METAL, al, stroke=9 * s))
    c.restore()
    text(c, 'MEMBER', cx, y + 130 * s, F6, 22 * s, INK, 'c', 0.5 * a, track=5 * s)
    sz = fit(price, 132 * s, room or (w - 44 * s), floor=30, step=4)
    cnum(c, price, cx, y + 262 * s, sz, INK, a, acc_units=False)
    label(c, sub, cx, y + 310 * s, 34 * s, 0.75 * a, INK, 'c', F5)
    rng = random.Random(3)
    bx = cx - 90 * s
    while bx < cx + 90 * s:
        bw = rng.choice((3, 3, 5, 8)) * s
        c.drawRect(RX(bx, y + 332 * s, bw, 36 * s), P(INK, 0.55 * a))
        bx += bw + rng.choice((3, 4, 6)) * s
    c.restore()


def board_panel(c, x, y, w, h, a, title=None):
    """the wall board: a panel with a small lit name strip"""
    panel(c, x, y, w, h, 28, a)
    if title:
        text(c, title, x + 44, y + 52, F7, 24, AT(), 'l', 0.85 * a, track=6)


def tag_scene(t0, price, rows=(), sub='a month', head=None, lines=(), caps=(), title='MEMBERSHIP', name='tag'):
    """one key tag, large, and the price board beside it. price: [(ta, tb, v0, v1, fmt)] the figure printed on the tag"""
    n = len(rows)
    PX, PW, RH = 900, 880, 170
    PH_ = 78 + n * (RH + 18) + 20
    PY = 500 - PH_ / 2
    for p_ in price:
        if p_[0] >= t0 - 0.2:
            cue_count(p_[0], p_[1], p_[2], p_[3])
    rows_cue(rows, t0)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        s, sfull, tb = fig_value(price, t)
        sw = 3.0 * math.sin((t - t0) * 1.3) * math.exp(-0.35 * max(t - t0, 0))
        draw_tag(c, 500, 560 + dy, 1.32 * settle(t, tb), a, s, sub, -7 + sw, room=tnum(None, sfull, 0, 0, 174, INK) + 2)
        if n:
            board_panel(c, PX, PY + dy, PW, PH_, a, title)
            y = PY + 78 + dy
            for row in rows:
                row_draw(c, t, row, PX + 36, y, PW - 72, RH, a, size=112, lsize=34)
                y += RH + 18
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def tags_scene(t0, tags, s=1.0, cy=455, head=None, lines=(), caps=(), name='tags'):
    """key tags side by side. tags: [(price, sub, t_in, 'label|second line', dim?)] each with its line underneath"""
    n = len(tags)
    gap = min(800, 1560 / n)
    xs = [W / 2 + (i - (n - 1) / 2) * gap for i in range(n)]
    for i, tg in enumerate(tags):
        if tg[2] >= t0:
            cue('lift', tg[2], min(74, 62 + 3 * i))
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for i, (x, tg) in enumerate(zip(xs, tags)):
            price, sub, ti, lab = tg[:4]
            dm = tg[4] if len(tg) > 4 else 0.0
            u = eo(pr(t, ti, 0.45)) * a
            if u <= 0:
                continue
            sw = 2.5 * math.sin((t - ti) * 1.5 + i) * math.exp(-0.4 * max(t - ti, 0))
            draw_tag(c, x, cy + 30 * (1 - u), s, u, price, sub, sw + (-3 if i % 2 == 0 else 3), dm)
            la = eo(pr(t, ti + 0.25, 0.45)) * a
            for j, part in enumerate(lab.split('|')):
                label(c, part, x, cy + 220 * s + 96 + j * 46, 36, (0.9 if j == 0 else 0.72) * la * (1 - 0.3 * dm), AT() if (j == 0 and not dm) else CREAM, 'c', F5 if j == 0 else F4)
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the black membership card ----------
def draw_card(c, x, y, w, h, a, price, sub, name_='BLACK CARD'):
    soft(c, x, y, w, h, 30, a, 30, 22, 0.6)
    body = skia.RRect.MakeRectXY(RX(x, y, w, h), 32, 32)
    c.drawRRect(body, lin(x, y, x + w, y + h, [(0, '#1B1815'), (1, '#0B0A08')], a))
    c.save()
    c.clipRRect(body, skia.ClipOp.kIntersect, True)
    c.drawRect(RX(x, y + h - 22, w, 22), P(A(), a))
    c.drawRect(RX(x, y, w, h * 0.42), lin(0, y, 0, y + h * 0.42, [(0, CREAM, 0.06), (1, CREAM, 0.0)], a))
    c.restore()
    c.drawRoundRect(RX(x + 1, y + 1, w - 2, h - 2), 32, 32, P(EDGE, 0.22 * a, stroke=2))
    text(c, name_, x + 52, y + 84, F7, 34, CREAM, 'l', 0.9 * a, track=8)
    for i in range(4):
        for j in range(4):
            c.drawCircle(x + 58 + i * 88 + j * 15, y + h - 62, 4.5, P(CREAM, 0.35 * a))
    if price:
        wv = tnum(None, price, 0, 0, 160, CREAM)
        tnum(c, price, x + 52 + wv, y + h / 2 + 50, 160, CREAM, a, acc_units=False)
        label(c, sub, x + 56, y + h / 2 + 104, 40, 0.75 * a, CREAM, 'l', F4)


def blackcard_scene(t0, price, t_two, rows, two_label='two out of three|members pay for it', head=None, lines=(), caps=(), name='blackcard'):
    """the card with its monthly price; three small key tags (two lit) over the board; the board counts the fee and the year"""
    CX, CY, CW, CH = 120, 300, 740, 460
    PX, PW, RH = 980, 820, 150
    n = len(rows)
    PH_ = 34 + n * (RH + 18) + 16
    PY = 460
    cue_count(price[0][0], price[0][1], price[0][2], price[0][3])
    cue('lift', t_two, 64); cue('lift', t_two + 0.18, 67)
    rows_cue(rows, t0)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        s, sfull, tb = fig_value(price, t)
        shown = t >= price[0][0] - 0.05
        c.save()
        c.rotate(-3, CX + CW / 2, CY + CH / 2)
        draw_card(c, CX, CY + dy, CW, CH, a, s if shown else None, 'a month')
        c.restore()
        for i in range(3):
            u = eo(pr(t, t_two + 0.18 * i, 0.4)) if i < 2 else 0.0
            draw_tag(c, PX + 80 + i * 130, 268 + dy, 0.36, a, '', '', (-5, 3, -2)[i], dim=1 - u)
        la = eo(pr(t, t_two + 0.3, 0.45))
        lines_at(c, two_label, PX + 430, 256, 38, 0.9 * la * a, AT(), 'l', F5)
        panel(c, PX, PY + dy, PW, PH_, 26, a)
        y = PY + 28 + dy
        for row in rows:
            row_draw(c, t, row, PX + 28, y, PW - 56, RH, a, size=104, lsize=34)
            y += RH + 18
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- one club: the strip-mall storefront, its windows as the displays ----------
BAYS = [(230, 420), (680, 420), (1130, 420)]


def draw_store(c, t, a, lit=1.0, closed=0.0, sign='GYM'):
    """a unit in a strip mall, from the car park: the fascia with a plain lit sign, three windows, the door.
    returns the windows as (x, y, w, h)"""
    GY = 770
    # the neighbours
    for (x0, x1) in ((40, 178), (1742, 1880)):
        c.drawRect(RL(x0, 262, x1, GY), P('#211C17', a))
        c.drawRect(RL(x0, 262, x1, 392), P('#2A241D', a))
        c.drawRoundRect(RL(x0 + 24, 300, x1 - 24, 356), 6, 6, P(INKD, 0.8 * a))
        c.drawRoundRect(RL(x0 + 20, 440, x1 - 20, 730), 6, 6, P(INKD, 0.75 * a))
    soft(c, 190, 230, 1540, GY - 230, 10, a, 30, 14)
    c.drawRect(RL(190, 390, 1730, GY), P('#2B251E', a))
    c.drawRoundRect(RL(178, 230, 1742, 396), 10, 10, P(BODY2, a))
    c.drawRect(RL(178, 380, 1742, 396), P('#000000', 0.25 * a))
    c.drawRoundRect(RL(179, 231, 1741, 395), 10, 10, P(EDGE, 0.12 * a, stroke=2))
    # the sign
    glass(c, 690, 262, 540, 104, 14, a)
    sign_text(c, sign, 960 + 13, 346, 86, a, lit * (1 - closed), track=26)
    wins = []
    for (bx, bw) in BAYS:
        c.drawRoundRect(RX(bx - 10, 420, bw + 20, 320), 8, 8, P('#1F1A15', a))
        glass(c, bx, 430, bw, 300, 10, a)
        if lit * (1 - closed) > 0:
            c.drawRoundRect(RX(bx, 430, bw, 300), 10, 10, P('#FFE9C2', 0.05 * lit * (1 - closed) * a))
        wins.append((bx, 430, bw, 300))
    # the door: two leaves
    c.drawRoundRect(RX(1572, 452, 136, GY - 452), 6, 6, P('#1F1A15', a))
    for dx in (1580, 1642):
        c.drawRoundRect(RX(dx, 460, 58, GY - 460), 4, 4, P(LCD, a))
        c.drawRoundRect(RX(dx, 460, 58, GY - 460), 4, 4, P('#FFE9C2', 0.06 * lit * (1 - closed) * a))
    c.drawRoundRect(RX(1630, 590, 6, 60), 3, 3, P(METAL, a))
    c.drawRoundRect(RX(1644, 590, 6, 60), 3, 3, P(METAL, a))
    if closed > 0:
        c.save()
        c.rotate(-4, 1640, 560)
        c.drawRoundRect(RX(1584, 532, 112, 54), 6, 6, P(PAPER_K, closed * a))
        text(c, 'CLOSED', 1640, 568, F7, 22, INK, 'c', closed * a, track=2)
        c.restore()
    # the pavement, the car park
    c.drawRect(RL(40, GY, 1880, GY + 22), P(EDGE, 0.20 * a))
    for i in range(12):
        x = 150 + i * 150
        c.drawPath(mkpath([(x, GY + 44), (x + 9, GY + 44), (x - 37, GY + 130), (x - 46, GY + 130)], True), P(EDGE, 0.13 * a))
    return wins


def store_scene(t0, wins, dark=None, head=None, lines=(), caps=(), name='storefront'):
    """wins: three R windows (or None for an empty one). dark: t the lights go off and a CLOSED card hangs on the door"""
    rows_cue(wins, t0)
    if dark is not None and dark >= t0:
        cue('land', dark)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 150)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        cl = eo(pr(t, dark, 0.7)) if dark is not None else 0.0
        rects = draw_store(c, t, a, 1.0, cl)
        for row, (x, y, w, h) in zip(wins, rects):
            if row:
                row_draw(c, t, row, x, y, w, h, a, size=112, lsize=30, stacked=True, pane=False)
        c.restore()
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def mini_store(c, x, y, s, a, lit=1.0, mark=0.0):
    """a small storefront standing on (x, y): the fascia, the window, the door"""
    body = mix('#40382E', '#6E6454', lit)
    fas = mix(mix('#57503F', CREAM, lit), A(), mark)
    c.drawRoundRect(RX(x - 28 * s, y - 44 * s, 56 * s, 44 * s), 3 * s, 3 * s, P(body, a))
    c.drawRoundRect(RX(x - 28 * s, y - 44 * s, 56 * s, 14 * s), 3 * s, 3 * s, P(fas, a))
    c.drawRect(RX(x - 22 * s, y - 24 * s, 26 * s, 16 * s), P(LCD, 0.9 * a))
    c.drawRect(RX(x + 10 * s, y - 24 * s, 12 * s, 24 * s), P(LCD, 0.9 * a))


# ---------- the front desk: the turnstile and the check-in board ----------
def draw_turnstile(c, cx, base, a, ang, lamp=None):
    """a waist-high turnstile: the post, the hub, three arms. lamp: 'in' | 'out' | None lights one of the two pills"""
    soft(c, cx - 110, base - 430, 220, 430, 20, a)
    c.drawRoundRect(RX(cx - 110, base - 430, 220, 430), 22, 22, P(BODY2, a))
    c.drawRoundRect(RX(cx - 110, base - 430, 220, 60), 22, 22, P(METAL2, a))
    c.drawRoundRect(RX(cx - 109, base - 429, 218, 428), 22, 22, P(EDGE, 0.12 * a, stroke=2))
    glass(c, cx - 94, base - 352, 124, 58, 10, a)
    for i, (k, s_) in enumerate((('out', 'OUT'), ('in', 'IN'))):
        on = lamp == k
        text(c, s_, cx - 62 + i * 60, base - 315, F7, 21, AT() if on else METAL2, 'c', a, track=1)
    hx, hy = cx + 170, base - 205
    c.drawRoundRect(RX(cx + 60, hy - 40, 110, 80), 12, 12, P(METAL2, a))
    for k in range(3):
        th = ang + k * 2 * math.pi / 3
        c.save()
        c.rotate(math.degrees(th), hx, hy)
        c.drawRoundRect(RX(hx, hy - 13, 198, 26), 13, 13, P('#000000', 0.25 * a))
        c.drawRoundRect(RX(hx, hy - 15, 198, 26), 13, 13, P(METAL, a))
        c.drawRoundRect(RX(hx + 6, hy - 12, 186, 7), 3, 3, P(CREAM, 0.35 * a))
        c.restore()
    c.drawCircle(hx, hy, 46, P(METAL2, a))
    c.drawCircle(hx, hy, 22, P(METAL, a))
    c.drawRoundRect(RX(cx - 260, base, 760, 10), 5, 5, P(EDGE, 0.25 * a))


def turnstile_scene(t0, rows, spins=None, lamps=(), head=None, lines=(), caps=(), title='FRONT DESK', name='turnstile'):
    """spins: [(ta, tb, turns)] the arms turn (by default, with each counting window). lamps: [(t, 'in' | 'out')]"""
    n = len(rows)
    PX, PW = 800, 1000
    RH = 150 if n >= 3 else 170 if n == 2 else 230
    PH_ = 78 + n * (RH + 18) + 20
    PY = 520 - PH_ / 2
    if spins is None:
        spins = [(p_[1], p_[2], 1.0) for (phs, acc) in rows for p_ in phs if p_[3] != p_[4] and p_[2] - p_[1] >= 0.3]
    rows_cue(rows, t0)
    for (tl, k) in lamps:
        cue('lift', tl, 66 if k == 'out' else 71)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        ang = -0.5 + sum(turns * 2 * math.pi / 3 * eio(pr(t, ta, max(tb - ta, 0.01))) for (ta, tb, turns) in spins)
        lamp = None
        for (tl, k) in lamps:
            if t >= tl:
                lamp = k
        draw_turnstile(c, 330, 850 + dy, a, ang, lamp)
        board_panel(c, PX, PY + dy, PW, PH_, a, title)
        y = PY + 78 + dy
        for row in rows:
            row_draw(c, t, row, PX + 36, y, PW - 72, RH, a, size=108 if n >= 3 else 116 if n == 2 else 150, lsize=34 if n > 1 else 38)
            y += RH + 18
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the alarm on the wall ----------
def draw_dumbbell(c, cx, cy, s, a, col_=None):
    """a dumbbell from the side: two heads and the handle"""
    col_ = col_ or RUBBER
    c.drawRoundRect(RX(cx - 70 * s, cy - 12 * s, 140 * s, 24 * s), 6 * s, 6 * s, P(METAL, a))
    for sx in (-1, 1):
        x = cx + sx * 96 * s
        c.drawRoundRect(RX(x - 34 * s, cy - 62 * s, 68 * s, 124 * s), 14 * s, 14 * s, P(col_, a))
        c.drawRoundRect(RX(x - 34 * s, cy - 62 * s, 68 * s, 124 * s), 14 * s, 14 * s, P(EDGE, 0.16 * a, stroke=2))
        c.drawRoundRect(RX(x - 26 * s, cy - 52 * s, 14 * s, 104 * s), 6 * s, 6 * s, P(CREAM, 0.08 * a))


def alarm_scene(t0, t_drop, t_name, name_text='the Lunk Alarm', pre='it’s called', head=None, lines=(), caps=(), name='alarm'):
    """a plain alarm box high on the wall; a dumbbell drops to the floor; the lamp goes off; the name lands under it"""
    AX, AY = 1250, 200
    FY = 820
    t_hit = t_drop + 0.42
    cue('land', t_hit); cue('lift', t_hit + 0.1, 72); cue('lift', t_hit + 0.5, 72); cue('land', t_name)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        on = 1.0 if t >= t_hit else 0.0
        fl = (0.55 + 0.45 * math.sin((t - t_hit) * 2 * math.pi * 2.6)) * on
        # the wall box
        if on:
            g = P(A(), 0.55 * fl * a)
            g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 70))
            c.drawCircle(AX, AY + 110, 190, g)
            for k in range(7):
                th = math.pi * (1.08 + 0.84 * k / 6)
                c.save()
                c.rotate(math.degrees(th), AX, AY + 120)
                c.drawRoundRect(RX(AX + 128, AY + 114, 54 + 16 * fl, 12), 6, 6, P(AT(), (0.35 + 0.65 * fl) * a))
                c.restore()
        panel(c, AX - 170, AY + 120, 340, 300, 24, a, fill=PAN2)
        dome = skia.Path()
        dome.addArc(RX(AX - 92, AY + 28, 184, 184), 180, 180)
        dome.close()
        c.drawPath(dome, P(mix(mix(A(), INK, 0.55), AT(), fl), a))
        c.drawPath(dome, lin(AX - 92, 0, AX + 92, 0, [(0, '#FFFFFF', 0.0), (0.3, '#FFFFFF', 0.22), (0.5, '#FFFFFF', 0.0), (1, '#000000', 0.25)], a))
        c.drawRoundRect(RX(AX - 112, AY + 116, 224, 28), 10, 10, P(METAL2, a))
        for k in range(5):
            c.drawRoundRect(RX(AX - 96, AY + 190 + k * 26, 192, 10), 5, 5, P(INKD, 0.85 * a))
        glass(c, AX - 96, AY + 340, 192, 48, 10, a)
        c.drawCircle(AX - 70, AY + 364, 8, P(AT() if on else METAL2, a))
        # the floor and the dropped weight
        panel(c, 150, FY, 1620, 34, 10, a, fill='#1D1915')
        if t >= t_drop - 1.2:
            da = eo(pr(t, t_drop - 1.2, 0.4)) * a
            u = pr(t, t_drop, 0.42)
            yb = lerp(400, FY - 62, u * u)
            if t > t_hit:
                yb -= 26 * abs(math.sin((t - t_hit) * 9)) * math.exp(-5 * (t - t_hit))
            rot = 9 * (1 - u) + (4 * math.sin((t - t_hit) * 9) * math.exp(-5 * (t - t_hit)) if t > t_hit else 0)
            c.save()
            c.rotate(rot, 560, yb)
            draw_dumbbell(c, 560, yb, 1.0, da)
            c.restore()
            if t > t_hit:
                k = 1 - eo(pr(t, t_hit, 0.5))
                for sx in (-1, 1):
                    for j in range(3):
                        c.save()
                        c.rotate(sx * (20 + 22 * j) - 90 if sx > 0 else -90 - (20 + 22 * j), 560 + sx * 150, FY - 8)
                        c.drawRoundRect(RX(560 + sx * 150 + 20, FY - 13, 46 * (1.3 - k), 10), 5, 5, P(CREAM, 0.7 * k * a))
                        c.restore()
        na = eo(pr(t, t_name, 0.45))
        if na > 0:
            label(c, pre, AX, AY + 492 + 8 * (1 - na), 36, 0.72 * na, CREAM, 'c', F4)
            label(c, name_text, AX, AY + 574 + 8 * (1 - na), 84 * settle(t, t_name + 0.4), na, CREAM, 'c', F7)
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the pizza boxes ----------
def pizza_scene(t0, ta, tb, big, pre, post, n=14, head=None, lines=(), caps=(), name='pizza'):
    """flat boxes stack up on the front desk as the figure counts. big(u) -> the figure's text at progress u"""
    CX, BASE, BW, BH, PT = 640, 850, 430, 38, 43
    rng = random.Random(4)
    jit = [rng.uniform(-9, 9) for _ in range(n)]
    cue('roll', ta, tb)
    for i in range(0, n, 3):
        cue('lift', ta + (tb - ta) * i / n, min(74, 62 + i))
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        panel(c, CX - 330, BASE, 660, 40, 12, a, fill=PAN2)
        u = eo(pr(t, ta, tb - ta))
        top = BASE
        for i in range(n):
            ui = eo(pr(t, ta + (tb - ta) * 0.8 * i / n, 0.3))
            if ui <= 0:
                continue
            x, y = CX - BW / 2 + jit[i], BASE - (i + 1) * PT - 60 * (1 - ui)
            top = min(top, BASE - (i + 1) * PT)
            c.drawRoundRect(RX(x + 4, y + 8, BW - 8, BH), 5, 5, P('#000000', 0.30 * ui * a))
            c.drawRoundRect(RX(x, y, BW, BH), 5, 5, P('#CBB892', ui * a))
            c.drawRect(RX(x, y, BW, 10), P('#E3D3B0', ui * a))
            c.drawRect(RX(x, y + 10, BW, 3), P(INK, 0.22 * ui * a))
            c.drawRoundRect(RX(x + BW / 2 - 34, y + 17, 68, 12), 5, 5, P(mix(A(), INK, 0.25), 0.85 * ui * a))
            c.drawRect(RX(x, y, 12, BH), P('#000000', 0.10 * ui * a))
        if t >= ta - 0.1:
            fa = eo(pr(t, ta - 0.1, 0.35))
            xb = CX + BW / 2 + 70
            vbr(c, xb, top, BASE, fa, AT())
            ym = 520
            label(c, pre, xb + 44, ym - 120, 40, 0.8 * fa, CREAM, 'l', F4)
            label(c, big(u), xb + 44, ym + 26, 150 * settle(t, tb), fa, CREAM, 'l', F7)
            lines_at(c, post, xb + 48, ym + 96, 42, 0.85 * fa, AT(), 'l', F5)
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the dumbbell rack: weights sized to the shares ----------
def hexagon(cx, cy, r):
    return mkpath([(cx + r * math.cos(math.pi / 3 * k), cy + r * math.sin(math.pi / 3 * k)) for k in range(6)], True)


def draw_hex(c, cx, shelf, r, a, txt, style='acc'):
    """a hex dumbbell seen end-on, standing on the shelf, its figure stamped on the face"""
    cy = shelf - r * 0.866
    fill = {'acc': mix(A(), INK, 0.12), 'dim': '#5A5144', 'you': '#D9D1C0'}[style]
    tcol = {'acc': Hs.ON_ACC, 'dim': CREAM, 'you': INK}[style]
    sp = P('#000000', 0.45 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 16))
    c.drawPath(hexagon(cx + 3, cy + 12, r), sp)
    c.drawPath(hexagon(cx + r * 0.16, cy - r * 0.10, r * 0.97), P(mix(fill, INK, 0.55), a))
    c.drawPath(hexagon(cx, cy, r), P(fill, a))
    c.drawPath(hexagon(cx, cy, r), lin(cx - r, cy - r, cx + r, cy + r, [(0, '#FFFFFF', 0.16), (0.5, '#FFFFFF', 0.0), (1, '#000000', 0.28)], a))
    c.drawPath(hexagon(cx, cy, r * 0.80), P(tcol, 0.18 * a, stroke=max(2, r * 0.03)))
    sz = min(r * 0.62, 150)
    cnum(c, txt, cx, cy + sz * 0.36, sz, tcol, a, acc_units=False)
    return cy


def rack_scene(t0, items, amounts=(), k=160.0, head=None, lines=(), caps=(), name='rack'):
    """items: [(cx, [(t, share, seconds)], fmt, 'label|second line', t_in, style)] one weight each, its size following
    its share (radius k at 7). amounts: [(x0, x1, t, big, small)] a bracket under the labels with a figure in dollars"""
    SH = 590
    for it in items:
        if it[4] >= t0 - 0.2:
            cue('land', it[4])
        for (tk, v, d) in it[1][1:]:
            cue('roll', tk, tk + d)
    for am in amounts:
        cue('land', am[2])
    cue_lines(lines)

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
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        # the rack: two uprights, the shelf, the feet
        for ux in (236, 1648):
            c.drawRoundRect(RX(ux, SH - 90 + dy, 36, 440), 8, 8, P(METAL2, a))
            c.drawRoundRect(RX(ux - 44, SH + 336 + dy, 124, 22), 8, 8, P(BODY2, a))
        soft(c, 216, SH + dy, 1488, 40, 10, a)
        c.drawRoundRect(RX(216, SH + dy, 1488, 40), 10, 10, P(BODY2, a))
        c.drawRoundRect(RX(216, SH + dy, 1488, 9), 4, 4, P(METAL, 0.55 * a))
        for (cx, keys, fmt, lab, ti, style) in items:
            u = eo(pr(t, ti, 0.45))
            if u <= 0:
                continue
            v = val(keys, t)
            r = k * math.sqrt(max(v, 0.01) / 7.0)
            c.save()
            c.translate(0, -40 * (1 - u) * (1 - u) + dy)
            draw_hex(c, cx, SH, r * (0.9 + 0.1 * u), u * a, fmt(v), style)
            c.restore()
            parts = lab.split('|')
            label(c, parts[0], cx, SH + 104, 40, u * a, AT() if style == 'acc' else CREAM, 'c', F6)
            for j, part in enumerate(parts[1:]):
                label(c, part, cx, SH + 150 + j * 40, 32, 0.72 * u * a, CREAM, 'c', F4)
        for (x0, x1, ta, big, small) in amounts:
            u = eo(pr(t, ta, 0.45))
            if u <= 0:
                continue
            xm = (x0 + x1) / 2
            c.drawRoundRect(RX(xm - (x1 - x0) / 2 * u, SH + 212, (x1 - x0) * u, 5), 2, 2, P(CREAM, 0.8 * u))
            label(c, small, xm, SH + 262, 34, 0.75 * u, CREAM, 'c', F4)
            label(c, big, xm, SH + 346, 86 * settle(t, ta + 0.4), u, CREAM, 'c', F7)
        swap_line(c, t, lines, 1008, 36)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
