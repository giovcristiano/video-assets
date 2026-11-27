"""Drawings for the Planet Fitness film, third set (the extension, chapters k to r): one club's year as plates on a
plate rack sized to each bill, the box seen as a floor plan, the build-out clipboard beside the empty shell being
fitted, the agreement as a run of twelve year pages, the empty big-box store taking a GYM sign, a shopping-centre
frontage of gyms, the lease, the wall calendar of joins, the New Year's Eve ball on its pole, the monthly card against
the ten-visit pass, cardio giving way to a strength rack, the stack of notes and its lock, the tax form's split line,
and two blocks of storefronts. Same rules as gym_draw.py: solid panels, labels in clear space, no logos, no people."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *
from gym_draw import (SFX, cue, cue_count, cue_lines, soft, glow, vbr, cur_text, cnum, lines_at, R, rows_cue, row_draw, sign_text,
                      mini_store, draw_tag, draw_card, board_panel, draw_store, _machine, METAL, METAL2, RUBBER, BODY, BODY2, RX, RL)
from gym_draw2 import draw_treadmill, PLATE_ON

CONC = '#4A4339'


def _board(c, t, rows, x, y, w, a, title=None, rh=170, size=108, lsize=32, gap=18, stacked=False):
    """a wall board of lit windows (R rows); returns its height"""
    n = len(rows)
    top = 78 if title else 28
    h = top + n * (rh + gap) + 20 - gap
    board_panel(c, x, y, w, h, a, title)
    yy = y + top
    for row in rows:
        row_draw(c, t, row, x + 28, yy, w - 56, rh, a, size=size, lsize=lsize, stacked=stacked)
        yy += rh + gap
    return h


# ---------- one club's year: plates on a rack, each sized to a bill ----------
def draw_plate(c, cx, base, r, a, fill, txt=None, tcol=CREAM):
    """a bumper plate standing on edge, seen face on: rim, face, raised ring, the sleeve hole"""
    cy = base - r
    sp = P('#000000', 0.45 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 16))
    c.drawCircle(cx + 4, cy + 12, r, sp)
    c.drawCircle(cx, cy, r, P(mix(fill, INK, 0.35), a))
    c.drawCircle(cx, cy, r * 0.93, P(fill, a))
    c.drawCircle(cx, cy, r * 0.93, rad(cx - r * 0.4, cy - r * 0.5, r * 1.6, [(0, '#FFFFFF', 0.14), (0.6, '#FFFFFF', 0.0), (1, '#000000', 0.25)], a))
    c.drawCircle(cx, cy, r * 0.62, P(mix(fill, INK, 0.18), a, stroke=max(2, r * 0.035)))
    c.drawCircle(cx, cy, max(9, r * 0.17), P(METAL, a))
    c.drawCircle(cx, cy, max(6, r * 0.12), P('#0D0B09', a))
    if txt and r > 90:
        sz = min(r * 0.30, 60)
        cnum(c, txt, cx, cy + r * 0.47 + sz * 0.36, sz, tcol, a, acc_units=False)


def plates_scene(t0, items, total=None, head=None, lines=(), caps=(), kr=6.6, name='plates'):
    """items: [(cx, thousands, 'label|line', figure or None, t_in, style, (t, share) or None)] style 'cost' | 'dim' | 'left'.
    total: (x0, x1, t, text) a bracket over the cost plates"""
    BASE = 720
    for i, it in enumerate(items):
        if it[4] >= t0 - 0.2:
            cue('land' if it[5] == 'left' else 'lift', it[4], None if it[5] == 'left' else min(74, 62 + 2 * i))
        if it[6] and it[6][0] >= t0:
            cue('soft', it[6][0], 70)
    if total and total[2] >= t0:
        cue('land', total[2])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        # the rack: a long low base on feet
        soft(c, 96, BASE, 1768, 30, 8, a)
        c.drawRoundRect(RX(96, BASE, 1768, 30), 8, 8, P(BODY2, a))
        c.drawRoundRect(RX(96, BASE, 1768, 7), 3, 3, P(METAL, 0.5 * a))
        for fx in (130, 960, 1800):
            c.drawRoundRect(RX(fx - 30, BASE + 30, 60, 14), 5, 5, P(METAL2, a))
        for (cx, v, lab, fig, ti, style, share) in items:
            u = eo(pr(t, ti, 0.45))
            r = kr * math.sqrt(v)
            # the cradle each plate sits in
            c.drawRoundRect(RX(cx - r * 0.55, BASE - 12, r * 1.1, 14), 5, 5, P(METAL2, a))
            if u <= 0:
                continue
            fill = {'cost': '#2E2822', 'dim': '#3A342C', 'left': mix(A(), INK, 0.1)}[style]
            tcol = Hs.ON_ACC if style == 'left' else CREAM
            sv = None
            if share and t >= share[0] - 0.05:
                sv = share[1]
            c.save()
            c.translate(0, -60 * (1 - u) * (1 - u))
            draw_plate(c, cx, BASE, r, u, fill, sv, tcol)
            c.restore()
            parts = lab.split('|')
            for j, part in enumerate(parts):
                label(c, part, cx, BASE + 70 + j * 36, 30, (0.95 if j == 0 else 0.75) * u, AT() if (style == 'left' and j == 0) else CREAM, 'c', F6 if j == 0 else F4)
            if fig:
                label(c, fig, cx, BASE + 70 + len(parts) * 36 + 40, 42 * settle(t, ti + 0.3), u, CREAM, 'c', F7)
        if total:
            x0, x1, tt, txt = total
            u = eo(pr(t, tt, 0.5))
            if u > 0:
                yb = 430
                c.drawRoundRect(RX(x0, yb, (x1 - x0) * u, 5), 2, 2, P(CREAM, 0.8 * u))
                for xx in (x0, x0 + (x1 - x0) * u):
                    c.drawRoundRect(RX(xx - 2.5, yb, 5, 22), 2, 2, P(CREAM, 0.8 * u))
                label(c, txt, (x0 + x1) / 2, yb - 22, 38, u, CREAM, 'c', F6)
        c.restore()
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the box as a floor plan ----------
def plan_scene(t0, rows, t_fill, area='the typical box: 20,000 square feet', head=None, lines=(), caps=(), name='floorplan'):
    """the club seen as a plan: walls, the cardio rows, the strength floor, two locker rooms, the desk by the door.
    t_fill: the floor tints square by square (the rent spread over it). rows: R windows on the board beside it"""
    X0, Y0, FW, FH = 90, 190, 1150, 600
    rows_cue(rows, t0)
    cue('roll', t_fill, t_fill + 1.5)
    cue('soft', t0 + 0.6, 64)
    cue_lines(lines)
    cols, rws = 23, 12
    rng = random.Random(11)
    order = list(range(cols * rws))
    rng.shuffle(order)
    rank = {k: i for i, k in enumerate(order)}

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        soft(c, X0, Y0, FW, FH, 10, a)
        c.drawRect(RX(X0, Y0, FW, FH), P('#1D1915', a))
        # the rent, square by square
        tw_, th_ = FW / cols, FH / rws
        for k in range(cols * rws):
            u = eo(pr(t, t_fill + 1.4 * rank[k] / (cols * rws), 0.3))
            if u > 0:
                i, j = k % cols, k // cols
                c.drawRect(RX(X0 + i * tw_ + 1, Y0 + j * th_ + 1, tw_ - 2, th_ - 2), P(A(), 0.22 * u * a))
        # rooms: two locker rooms at the back, the desk at the front
        for (rx, ry, rw, rh) in ((X0 + 20, Y0 + 20, 260, 170), (X0 + 20, Y0 + 210, 260, 170)):
            c.drawRect(RX(rx, ry, rw, rh), P('#2B251E', a))
            for k in range(6):
                c.drawRoundRect(RX(rx + 18 + k * 40, ry + 16, 30, 40), 3, 3, P(BODY2, a))
        c.drawRoundRect(RX(X0 + 760, Y0 + FH - 92, 250, 40), 10, 10, P(BODY2, a))
        # the cardio rows and the strength floor
        for r_ in range(3):
            for k in range(14):
                _machine(c, X0 + 350 + k * 52, Y0 + 60 + r_ * 70, k % 2, a)
        for r_ in range(2):
            for k in range(9):
                _machine(c, X0 + 350 + k * 78, Y0 + 300 + r_ * 70, 2, a)
        # walls, the door
        c.drawRect(RX(X0, Y0, FW, FH), P('#5A5144', a, stroke=12))
        c.drawRect(RX(X0 + 280, Y0 + 6, 10, 380), P('#5A5144', a))
        c.drawRect(RX(X0 + 500, Y0 + FH - 8, 160, 16), P('#1D1915', a))
        # the area, under the plan
        u = eo(pr(t, t0 + 0.6, 0.5))
        yb = Y0 + FH + 40
        c.drawRoundRect(RX(X0, yb, FW, 5), 2, 2, P(CREAM, 0.8 * u * a))
        for xx in (X0, X0 + FW):
            c.drawRoundRect(RX(xx - 2.5, yb - 16, 5, 21), 2, 2, P(CREAM, 0.8 * u * a))
        label(c, area, X0 + FW / 2, yb + 50, 36, u * a, CREAM, 'c', F6)
        c.restore()
        _board(c, t, rows, 1300, 250 + dy, 540, a, None, rh=200, size=110, lsize=30, stacked=True)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the build: a clipboard beside the empty shell ----------
def draw_shell(c, x, y, w, h, a, t, fit):
    """an empty unit seen from the car park with the front off: bare walls, then fitted. fit: name -> progress 0..1"""
    g = lambda k: fit.get(k, 0.0)
    # fascia and sign
    c.drawRoundRect(RX(x - 20, y, w + 40, 90), 8, 8, P(BODY2, a))
    glass(c, x + w / 2 - 170, y + 16, 340, 58, 10, a)
    if g('signs') > 0:
        sign_text(c, 'GYM', x + w / 2 + 8, y + 64, 46, a * g('signs'), g('signs'), 14)
    # the box, the floor
    b = g('build')
    c.drawRect(RX(x, y + 90, w, h - 90), P(mix('#3B352D', '#2B251E', b), a))
    c.drawRect(RX(x, y + h - 26, w, 26), P(mix(CONC, '#5A5144', b), a))
    for k in range(5):     # ceiling lights
        lx = x + 70 + k * (w - 140) / 4
        c.drawRoundRect(RX(lx - 40, y + 104, 80, 10), 4, 4, P(mix(METAL2, '#FFE9C2', b), (0.5 + 0.5 * b) * a))
        if b > 0:
            gp = P('#FFE9C2', 0.10 * b * a)
            gp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 40))
            c.drawCircle(lx, y + 150, 90, gp)
    if b < 1:      # the bare shell: a stud wall
        for k in range(9):
            c.drawRect(RX(x + 30 + k * (w - 60) / 8, y + 120, 10, h - 146), P(METAL2, 0.6 * (1 - b) * a))
    # the machines
    m = g('machines')
    for k in range(3):
        u = eo(clamp(m * 3 - k))
        if u > 0:
            draw_treadmill(c, x + 40 + k * 170, y + h - 26, 0.22, u * a, 0.0)
    # everything else inside: the desk and the lockers
    e = g('inside')
    if e > 0:
        lx = x + w - 230
        for k in range(4):
            c.drawRoundRect(RX(lx + k * 48, y + h - 236, 42, 210), 4, 4, P(mix(PAN, '#3A332A', 1.0), e * a))
            c.drawRoundRect(RX(lx + k * 48 + 30, y + h - 150, 5, 30), 2, 2, P(METAL, e * a))
        c.drawRoundRect(RX(x + 40, y + h - 300, 260, 48), 10, 10, P(BODY2, e * a))
        c.drawRoundRect(RX(x + 40, y + h - 300, 260, 10), 4, 4, P(METAL, 0.6 * e * a))
    # the walls of the unit
    c.drawRect(RX(x - 14, y + 90, 14, h - 90), P('#57503F', a))
    c.drawRect(RX(x + w, y + 90, 14, h - 90), P('#57503F', a))
    c.drawRoundRect(RX(x - 60, y + h, w + 120, 10), 5, 5, P(EDGE, 0.25 * a))


def clipboard_scene(t0, rows, fits, total=None, title='TO OPEN A CLUB', head=None, lines=(), caps=(), name='clipboard'):
    """rows: [(label, value, t)] ticked off one by one; fits: [(t, part)] the shell gains that part; total: (label, value, t)"""
    CX, CY, CW = 110, 150, 820
    RH = 70
    n = len(rows) + (1 if total else 0)
    CH = 150 + n * RH + 30
    for i, r_ in enumerate(rows):
        if r_[2] >= t0 - 0.2:
            cue('lift', r_[2], min(74, 62 + i))
    if total and total[2] >= t0:
        cue('land', total[2])
    cue('paper', t0 + 0.2)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        # the clipboard
        c.save()
        c.rotate(-1.2, CX + CW / 2, CY + CH / 2)
        soft(c, CX, CY + dy, CW, CH, 22, a, 30, 20, 0.6)
        c.drawRoundRect(RX(CX, CY + dy, CW, CH), 22, 22, P('#5B4A36', a))
        c.drawRoundRect(RX(CX + 22, CY + 40 + dy, CW - 44, CH - 62), 6, 6, P(PAPER_K, a))
        c.drawRoundRect(RX(CX + CW / 2 - 120, CY - 18 + dy, 240, 64), 14, 14, P(METAL, a))
        c.drawRoundRect(RX(CX + CW / 2 - 70, CY - 6 + dy, 140, 22), 8, 8, P(METAL2, a))
        text(c, title, CX + 60, CY + 116 + dy, F7, 26, INK, 'l', 0.6 * a, track=5)
        c.drawRect(RX(CX + 60, CY + 134 + dy, CW - 120, 3), P(INK, 0.3 * a))
        y = CY + 150 + dy
        allrows = list(rows) + ([total] if total else [])
        for i, (lab, val, ti) in enumerate(allrows):
            last = total and i == len(allrows) - 1
            u = eo(pr(t, ti, 0.4))
            if last:
                c.drawRect(RX(CX + 60, y + 8, CW - 120, 3), P(INK, 0.35 * u * a))
            bx, by = CX + 60, y + 24
            if not last:
                c.drawRoundRect(RX(bx, by, 30, 30), 6, 6, P(INK, 0.16 * a))
                if u > 0:
                    k = eo(pr(t, ti, 0.35))
                    c.drawRoundRect(RX(bx, by, 30, 30), 6, 6, P(A(), k * a))
                    ck = mkpath([(bx + 7, by + 16), (bx + 13, by + 23), (bx + 24, by + 8)])
                    c.drawPath(ck, P(Hs.ON_ACC, k * a, stroke=4.5))
            if u > 0:
                label(c, lab, CX + (60 if last else 110), y + 50 + 4 * (1 - u), 29, (0.9 if last else 0.75) * u * a, INK, 'l', F7 if last else F5)
                text(c, val, CX + CW - 60, y + 50 + 4 * (1 - u), F7 if last else F6, 31, INK, 'r', u * a)
            y += RH
        c.restore()
        fit = {}
        for (tf, part) in fits:
            fit[part] = eo(pr(t, tf, 0.9))
        draw_shell(c, 1030, 260 + dy, 760, 560, a, t, fit)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the agreement: twelve year pages ----------
def agreement_scene(t0, t_pages, t_equip, t_remodel, t_renew=None, head=None, lines=(), caps=(), name='agreement'):
    X0, Y0, PW, PH_, GP = 112, 380, 128, 250, 10
    cue('roll', t_pages, t_pages + 1.4)
    cue('soft', t_equip, 66); cue('soft', t_remodel, 70)
    if t_renew:
        cue('paper', t_renew)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        ren = eo(pr(t, t_renew, 0.6)) if t_renew else 0.0
        ue = eo(pr(t, t_equip, 0.5)) * (1 - ren)
        ur = eo(pr(t, t_remodel, 0.5))
        # the whole run, over the pages
        u0 = eo(pr(t, t_pages, 0.5))
        x1 = X0 + 12 * (PW + GP) - GP
        c.drawRoundRect(RX(X0, Y0 - 50, (x1 - X0) * u0, 5), 2, 2, P(CREAM, 0.8 * u0 * a))
        label(c, 'the agreement: up to 12 years', W / 2, Y0 - 72, 38, u0 * a, CREAM, 'c', F6)
        for i in range(12):
            x = X0 + i * (PW + GP)
            u = eo(pr(t, t_pages + 1.2 * i / 12, 0.35))
            if u <= 0:
                continue
            eq = 4 <= i <= 8
            rm = i == 11
            fill = mix(PAPER_K, A(), 0.85 * ur) if rm else PAPER_K
            soft(c, x, Y0, PW, PH_, 10, u * a, 18, 12)
            c.drawRoundRect(RX(x, Y0 + 14 * (1 - u), PW, PH_), 10, 10, P(fill, u * a))
            c.drawRoundRect(RX(x, Y0 + 14 * (1 - u), PW, 30), 10, 10, P(BODY2, u * a))
            for k in range(3):
                c.drawCircle(x + 30 + k * 34, Y0 + 15 + 14 * (1 - u), 6, P(METAL, u * a))
            tc = Hs.ON_ACC if (rm and ur > 0.5) else INK
            text(c, 'YEAR', x + PW / 2, Y0 + 78, F6, 20, tc, 'c', 0.55 * u * a, track=4)
            cnum(c, str(i + 1), x + PW / 2, Y0 + 158, 74, tc, u * a, acc_units=False)
            if eq and ue > 0:      # a band at the foot of the page: the machines come out
                c.save()
                c.clipRRect(skia.RRect.MakeRectXY(RX(x, Y0, PW, PH_), 10, 10), skia.ClipOp.kIntersect, True)
                c.drawRect(RX(x, Y0 + PH_ - 34, PW, 34), P(A(), ue * u * a))
                c.restore()
        if ue > 0:
            xa, xb = X0 + 4 * (PW + GP), X0 + 9 * (PW + GP) - GP
            yb = Y0 + PH_ + 36
            c.drawRoundRect(RX(xa, yb, xb - xa, 5), 2, 2, P(AT(), 0.85 * ue * a))
            label(c, 'new machines, every five to nine years', (xa + xb) / 2, yb + 50, 34, ue * a, AT(), 'c', F6)
        if ur > 0:
            x = X0 + 11 * (PW + GP)
            yb = Y0 + PH_ + 36
            c.drawRoundRect(RX(x, yb, PW, 5), 2, 2, P(AT(), 0.85 * ur * (1 - ren) * a))
            lines_at(c, 'refurbished|and remodelled', x + PW, yb + 50, 32, ur * (1 - ren) * a, AT(), 'r', F6, 6)
        if ren > 0:      # the next agreement, on the then-current terms
            sx, sy, sw, sh = 660, 700, 600, 250
            c.save()
            c.rotate(1.2, sx + sw / 2, sy + sh / 2)
            soft(c, sx, sy + 30 * (1 - ren), sw, sh, 12, ren * a, 26, 18)
            c.drawRoundRect(RX(sx, sy + 30 * (1 - ren), sw, sh), 12, 12, P(PAPER_K, ren * a))
            text(c, 'RENEWAL', sx + 48, sy + 66 + 30 * (1 - ren), F7, 26, INK, 'l', 0.6 * ren * a, track=6)
            text(c, 'the new terms', sx + 48, sy + 120 + 30 * (1 - ren), F6, 36, INK, 'l', ren * a)
            for k in range(2):
                c.drawRoundRect(RX(sx + 48, sy + 150 + k * 30 + 30 * (1 - ren), 420 - k * 120, 10), 5, 5, P(INK, 0.22 * ren * a))
            c.drawRoundRect(RX(sx + 48, sy + 232 + 30 * (1 - ren), 240, 4), 2, 2, P(INK, 0.5 * ren * a))
            text(c, 'sign here', sx + 300, sy + 238 + 30 * (1 - ren), F5, 22, INK, 'l', 0.5 * ren * a)
            c.restore()
        c.restore()
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the empty big-box store ----------
def bigbox_scene(t0, marks, t_dark, t_swap, row, head=None, lines=(), caps=(), name='bigbox'):
    """marks: [(t, which)] 'see' | 'sign' | 'park' labels tied on with leaders; t_dark: the store closes (lights off,
    the old sign blank); t_swap: the old sign face comes down and a GYM sign lights; row: an R window on the doors"""
    BX0, BX1, BY0, GY = 380, 1540, 400, 700
    for i, (tm, k) in enumerate(marks):
        cue('soft', tm, 64 + 3 * i)
    cue('land', t_dark); cue('lift', t_swap, 67); cue('lift', t_swap + 0.8, 71)
    rows_cue([row], t0)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        dk = eo(pr(t, t_dark, 0.8))
        sw = eo(pr(t, t_swap, 0.9))
        lit = (1 - dk) * 0.6 + sw
        lit = clamp(lit)
        # the box
        soft(c, BX0, BY0, BX1 - BX0, GY - BY0, 6, a, 30, 14)
        c.drawRect(RL(BX0, BY0, BX1, GY), P(mix('#2A241D', '#3A332A', lit * 0.6), a))
        for k in range(1, 10):
            xx = BX0 + k * (BX1 - BX0) / 10
            c.drawRect(RL(xx - 2, BY0 + 10, xx + 2, GY), P('#000000', 0.12 * a))
        c.drawRect(RL(BX0 - 10, BY0 - 14, BX1 + 10, BY0 + 10), P(BODY2, a))
        # the parapet sign, standing above the roof line
        SX0, SX1, SY0, SY1 = 700, 1220, 300, 392
        c.drawRect(RL(SX0 - 20, SY0 - 10, SX1 + 20, BY0), P(BODY2, a))
        glass(c, SX0, SY0, SX1 - SX0, SY1 - SY0, 12, a)
        old = 1 - sw
        if old > 0:       # the old sign face: plain, no name
            oy = 60 * sw
            c.save()
            c.clipRect(RL(SX0, SY0, SX1, SY1))
            c.drawRoundRect(RL(SX0 + 12, SY0 + 12 + oy, SX1 - 12, SY1 - 12 + oy), 8, 8, P(mix('#CFC6B4', '#6E6454', dk), old * a))
            c.restore()
        if sw > 0:
            sign_text(c, 'GYM', (SX0 + SX1) / 2 + 13, SY1 - 18, 70, sw * a, sw, 24)
        # the doors: the display
        DX0, DX1, DY0 = 740, 1180, 470
        c.drawRoundRect(RL(DX0 - 12, DY0 - 12, DX1 + 12, GY), 8, 8, P('#1F1A15', a))
        glass(c, DX0, DY0, DX1 - DX0, GY - DY0 - 4, 10, a)
        if lit > 0:
            c.drawRoundRect(RL(DX0, DY0, DX1, GY - 4), 10, 10, P('#FFE9C2', 0.05 * lit * a))
        hd = 1 - eo(pr(t, row[0][0][1] - 0.6, 0.3)) if row else 1.0
        for k in (0, 1):
            c.drawRoundRect(RX((DX0 + DX1) / 2 - 16 + k * 26, GY - 110, 6, 50), 3, 3, P(METAL, hd * a))
        if row and t >= row[0][0][1] - 0.4:
            row_draw(c, t, row, DX0, DY0, DX1 - DX0, GY - DY0 - 4, a, size=120, lsize=30, stacked=True, pane=False)
        # the car park
        c.drawRect(RL(200, GY, 1720, GY + 18), P(EDGE, 0.2 * a))
        for i in range(10):
            x = 300 + i * 130
            c.drawPath(mkpath([(x, GY + 50), (x + 9, GY + 50), (x - 30, GY + 170), (x - 39, GY + 170)], True), P(EDGE, 0.14 * a))
        # the marks
        mk = {k: eo(pr(t, tm, 0.45)) * (1 - eo(pr(t, t_dark - 0.2, 0.4))) for (tm, k) in marks}
        if mk.get('see', 0) > 0:
            leader(c, BX0 + 2, 520, 330, 520, '', mk['see'] * a)
            lines_at(c, 'high|visibility', 312, 500, 38, mk['see'] * a, CREAM, 'r', F6)
        if mk.get('sign', 0) > 0:
            leader(c, (SX0 + SX1) / 2, SY0 - 10, (SX0 + SX1) / 2, 216, 'room for a sign', mk['sign'] * a)
        if mk.get('park', 0) > 0:
            leader(c, 1580, GY + 110, 1630, GY + 110, '', mk['park'] * a)
            lines_at(c, 'plenty of|parking', 1648, GY + 96, 38, mk['park'] * a, CREAM, 'l', F6)
        c.restore()
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a shopping-centre frontage filling with gyms ----------
def centre_scene(t0, ta, tb, v1, fmt, pre, n=14, legend='each storefront: about 1,000 gyms', head=None, lines=(), caps=(), name='centre'):
    X0, UW, Y0, GY = 120, 120, 520, 800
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
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        soft(c, X0, Y0, n * UW, GY - Y0, 8, a, 26, 12)
        c.drawRoundRect(RL(X0 - 14, Y0 - 30, X0 + n * UW + 14, Y0 + 50), 8, 8, P(BODY2, a))
        c.drawRect(RL(X0, Y0 + 50, X0 + n * UW, GY), P('#2B251E', a))
        u = eo(pr(t, ta, tb - ta))
        for i in range(n):
            x = X0 + i * UW
            on = eo(pr(t, ta + (tb - ta) * 0.9 * i / n, 0.35))
            glass(c, x + 14, Y0 - 18, UW - 28, 52, 8, a)
            if on > 0:
                sign_text(c, 'GYM', x + UW / 2 + 4, Y0 + 20, 30, on * a, on, 6)
            glass(c, x + 12, Y0 + 80, UW - 50, 190, 8, a)
            c.drawRoundRect(RX(x + UW - 34, Y0 + 110, 24, GY - Y0 - 110), 4, 4, P(LCD, a))
            if on > 0:
                c.drawRoundRect(RX(x + 12, Y0 + 80, UW - 50, 190), 8, 8, P('#FFE9C2', 0.07 * on * a))
            if i:
                c.drawRect(RX(x - 3, Y0 + 50, 6, GY - Y0 - 50), P(BODY2, a))
        c.drawRect(RL(X0 - 30, GY, X0 + n * UW + 30, GY + 16), P(EDGE, 0.2 * a))
        if t >= ta - 0.1:
            fa = eo(pr(t, ta - 0.1, 0.35))
            label(c, pre, W / 2, 250, 40, 0.8 * fa * a, CREAM, 'c', F4)
            s_ = fmt(lerp(0, v1, u))
            cnum(c, s_, W / 2, 400, 150 * settle(t, tb), CREAM, fa * a, acc_units=False)
        label(c, legend, W / 2, GY + 80, 28, 0.55 * a, CREAM, 'c', F5)
        c.restore()
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- paper documents: the lease, the tax form ----------
def doc_rows(c, t, x, y, w, rows, a, rh=118):
    """rows of a typed document: [(label, value, t, mark?)]; the marked value gets the marker"""
    for r_ in rows:
        lab, val, ti = r_[:3]
        mk = len(r_) > 3 and r_[3]
        u = eo(pr(t, ti, 0.45))
        if u > 0:
            label(c, lab, x, y + 6 * (1 - u), 29, 0.62 * u * a, INK, 'l', F5)
            if mk:
                m = eio(pr(t, ti + 0.25, 0.6))
                wv = tw(val, F7, 52)
                marker(c, x - 10, y + 16, (wv + 20) * m, 64, 1.0)
                text(c, val, x, y + 66, F7, 52, INK, 'l', u * a)
                c.save()
                c.clipRect(RX(x - 10, y + 16, (wv + 20) * m, 64))
                text(c, val, x, y + 66, F7, 52, Hs.ON_ACC, 'l', u * a)
                c.restore()
            else:
                text(c, val, x, y + 62 + 6 * (1 - u), F6, 46, INK, 'l', u * a)
        y += rh
    return y


def lease_scene(t0, rows, store_label='the franchisee’s club', t_store=None, title='LEASE', head=None, lines=(), caps=(), name='lease'):
    NX, NY, NW = 150, 170, 900
    NH = 130 + len(rows) * 118 + 20
    for i, r_ in enumerate(rows):
        if r_[2] >= t0:
            cue('land' if (len(r_) > 3 and r_[3]) else 'lift', r_[2], None if (len(r_) > 3 and r_[3]) else min(74, 62 + 3 * i))
    cue('paper', t0 + 0.2)
    ts = t_store if t_store is not None else t0 + 0.3
    cue('lift', ts, 66)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save()
        c.rotate(-1.0, NX + NW / 2, NY + NH / 2)
        soft(c, NX, NY + dy, NW, NH, 12, a, 30, 20, 0.55)
        c.drawRoundRect(RX(NX, NY + dy, NW, NH), 12, 12, P(PAPER_K, a))
        text(c, title, NX + 56, NY + 82 + dy, F7, 30, INK, 'l', 0.65 * a, track=8)
        c.drawRect(RX(NX + 56, NY + 104 + dy, NW - 112, 3), P(INK, 0.3 * a))
        doc_rows(c, t, NX + 56, NY + 160 + dy, NW - 112, rows, a)
        c.restore()
        u = eo(pr(t, ts, 0.5)) * a
        if u > 0:
            c.drawRoundRect(RX(1230, 760, 520, 8), 4, 4, P(EDGE, 0.25 * u))
            mini_store(c, 1490, 760 - 16 * (1 - u), 7.0, u, 1.0, 0.0)
            label(c, store_label, 1490, 830, 38, 0.9 * u, CREAM, 'c', F5)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def taxform_scene(t0, t_split, rows, head=None, lines=(), caps=(), title='TAX SAVINGS FROM BEFORE THE LISTING', name='taxform'):
    """a form with its one line split in two boxes, 85 to the old owners and 15 kept; the board beside it counts"""
    FX, FY, FW, FH = 110, 190, 1000, 640
    cue('paper', t0 + 0.2)
    cue('lift', t_split, 64); cue('lift', t_split + 0.7, 69)
    rows_cue(rows, t0)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save()
        c.rotate(-0.8, FX + FW / 2, FY + FH / 2)
        soft(c, FX, FY + dy, FW, FH, 10, a, 30, 20, 0.55)
        c.drawRoundRect(RX(FX, FY + dy, FW, FH), 10, 10, P(PAPER_K, a))
        text(c, title, FX + 56, FY + 80 + dy, F7, 24, INK, 'l', 0.62 * a, track=4)
        c.drawRect(RX(FX + 56, FY + 100 + dy, FW - 112, 3), P(INK, 0.3 * a))
        for k in range(3):        # the form's other lines, blank
            yy = FY + 150 + k * 56 + dy
            c.drawRoundRect(RX(FX + 56, yy, 300 - 40 * k, 12), 6, 6, P(INK, 0.16 * a))
            c.drawRoundRect(RX(FX + FW - 296, yy - 10, 240, 34), 5, 5, P(INK, 0.07 * a))
        # the line: the savings, split
        yb, hb = FY + 370 + dy, 110
        x0, x1 = FX + 56, FX + FW - 56
        xs = x0 + (x1 - x0) * 0.85
        text(c, 'the tax savings', x0, yb - 20, F6, 28, INK, 'l', 0.7 * a)
        c.drawRoundRect(RL(x0, yb, x1, yb + hb), 8, 8, P(INK, 0.07 * a))
        u1 = eio(pr(t, t_split, 0.8))
        u2 = eo(pr(t, t_split + 0.7, 0.5))
        if u1 > 0:
            c.drawRoundRect(RL(x0, yb, x0 + (xs - x0) * u1, yb + hb), 8, 8, P(A(), a))
            if u1 > 0.6:
                text(c, '85%', x0 + (xs - x0) / 2, yb + 76, F7, 64, Hs.ON_ACC, 'c', eo((u1 - 0.6) / 0.4) * a)
        if u2 > 0:
            c.drawRoundRect(RL(xs + 8, yb, x1, yb + hb), 8, 8, P('#D9D1C0', u2 * a))
            text(c, '15%', (xs + 8 + x1) / 2, yb + 72, F7, 46, INK, 'c', u2 * a)
        if u1 > 0.6:
            text(c, 'to the owners from before the listing', x0 + (xs - x0) / 2, yb + hb + 52, F6, 30, INK, 'c', 0.8 * eo((u1 - 0.6) / 0.4) * a)
        if u2 > 0:
            text(c, 'kept', (xs + 8 + x1) / 2, yb + hb + 52, F6, 30, INK, 'c', 0.8 * u2 * a)
        c.restore()
        _board(c, t, rows, 1180, 300 + dy, 660, a, None, rh=190, size=104, lsize=30, stacked=True)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the wall calendar of joins ----------
MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
JOINS = [24, 19, 17, 5, 4, 4, 5, 4, 5, 4, 4, 5]          # 100 joins: 60 in the first three months (an illustration)


def calendar_scene(t0, t_fill, t_q1, fig, pre, post, legend='100 joins: 60 in the first three months (an illustration)', head=None, lines=(), caps=(), name='calendar'):
    """the front desk's wall calendar: each month's tile fills with joins; the first three light; fig: (ta, tb, v, fmt)"""
    CX, CY, CW, CH = 130, 150, 1060, 720
    TW, TH, GX, GY_ = 230, 164, 20, 18
    cue('roll', t_fill, t_fill + 2.0)
    cue('soft', t_q1, 68)
    cue('roll', fig[0], fig[1])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        soft(c, CX, CY, CW, CH, 14, a, 30, 20, 0.55)
        c.drawRoundRect(RX(CX, CY, CW, CH), 14, 14, P(PAPER_K, a))
        c.drawRoundRect(RX(CX, CY, CW, 70), 14, 14, P(BODY2, a))
        c.drawRect(RX(CX, CY + 50, CW, 20), P(BODY2, a))
        for k in range(8):
            c.drawRoundRect(RX(CX + 420 + k * 82, CY - 18, 16, 50), 8, 8, P(METAL, a))
        text(c, 'NEW MEMBERS', CX + 50, CY + 62, F7, 22, AT(), 'l', 0.9 * a, track=6)
        q1 = eo(pr(t, t_q1, 0.5))
        for m in range(12):
            i, j = m % 4, m // 4
            x, y = CX + 40 + i * (TW + GX), CY + 100 + j * (TH + GY_)
            hot = m < 3
            c.drawRoundRect(RX(x, y, TW, TH), 10, 10, P(mix('#D9D1C0', A(), 0.25 * q1) if hot else '#DCD4C3', a))
            text(c, MON[m], x + 18, y + 36, F7, 24, INK, 'l', 0.7 * a, track=3)
            for d in range(JOINS[m]):
                u = eo(pr(t, t_fill + 1.6 * (m / 12 + d / 26 / 12), 0.25))
                if u <= 0:
                    continue
                dx, dyy = x + 30 + (d % 7) * 29, y + 66 + (d // 7) * 26
                c.drawCircle(dx, dyy, 9 * u, P(mix(A(), INK, 0.15) if hot else '#8C8372', a))
        c.restore()
        # the first three months, tied to the figure
        xb = CX + CW + 44
        ya, yb = CY + 100 + dy, CY + 100 + TH + dy
        if q1 > 0:
            vbr(c, xb, ya, yb, q1 * a, AT())
        if t >= fig[0] - 0.1:
            fa = eo(pr(t, fig[0] - 0.1, 0.35))
            u = eo(pr(t, fig[0], fig[1] - fig[0]))
            label(c, pre, xb + 40, 300 + dy, 38, 0.8 * fa * a, CREAM, 'l', F4)
            wv = tnum(None, fig[3](fig[2]), 0, 0, 190, CREAM)
            tnum(c, fig[3](fig[2] * u), xb + 40 + wv, 470 + dy, 190 * settle(t, fig[1]), CREAM, fa * a)
            lines_at(c, post, xb + 44, 540 + dy, 38, 0.85 * fa * a, AT(), 'l', F5, 8)
        label(c, legend, CX + CW / 2, CY + CH + 52 + dy, 26, 0.5 * a, CREAM, 'c', F5)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the New Year's Eve ball on its pole ----------
def ball_scene(t0, rows, t_drop=None, title='NEW YEAR’S EVE', head=None, lines=(), caps=(), name='ball'):
    PXc, TOP, ROOF = 470, 230, 800
    rows_cue(rows, t0)
    if t_drop:
        cue('roll', t_drop, t_drop + 3.0)
    cue_lines(lines)
    rng = random.Random(9)
    fac = [(rng.random(), rng.random()) for _ in range(140)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        # the building top and the mast
        soft(c, 230, ROOF, 480, 110, 10, a)
        c.drawRoundRect(RX(230, ROOF, 480, 110), 10, 10, P(BODY2, a))
        c.drawRoundRect(RX(270, ROOF + 24, 400, 40), 6, 6, P(LCD, a))
        c.drawRoundRect(RX(PXc - 14, TOP, 28, ROOF - TOP), 8, 8, P(METAL2, a))
        c.drawRoundRect(RX(PXc - 14, TOP, 9, ROOF - TOP), 4, 4, P(METAL, 0.6 * a))
        for k in range(5):
            c.drawRoundRect(RX(PXc - 40, TOP + 80 + k * 100, 80, 8), 4, 4, P(METAL2, a))
        # the ball
        dropu = eio(pr(t, t_drop, 3.0)) if t_drop else 0.0
        R_ = 128
        by = TOP + 40 + R_ + 230 * dropu
        gp = P(A(), 0.45 * a)
        gp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 70))
        c.drawCircle(PXc, by, R_ * 1.5, gp)
        c.drawCircle(PXc, by, R_, P(mix(A(), INK, 0.35), a))
        c.save()
        clip = skia.Path(); clip.addCircle(PXc, by, R_)
        c.clipPath(clip, skia.ClipOp.kIntersect, True)
        for k in range(-7, 8):
            for j in range(-7, 8):
                x, y = PXc + k * 34 + (j % 2) * 17, by + j * 30
                d = math.hypot(x - PXc, y - by) / R_
                if d > 1.05:
                    continue
                f = fac[(k * 15 + j) % 140]
                tw_ = 0.5 + 0.5 * math.sin(t * 2.2 + f[0] * 6.3)
                col_ = mix(mix(A(), AT(), f[1]), CREAM, 0.35 * tw_ * (1 - d))
                c.drawPath(mkpath([(x, y - 14), (x + 15, y), (x, y + 14), (x - 15, y)], True), P(col_, (0.55 + 0.45 * (1 - d)) * a))
        c.restore()
        c.drawCircle(PXc, by, R_, rad(PXc - 50, by - 60, R_ * 1.8, [(0, '#FFFFFF', 0.25), (0.5, '#FFFFFF', 0.0), (1, '#000000', 0.35)], a))
        c.restore()
        _board(c, t, rows, 860, 520 - (78 + len(rows) * 188) / 2 + dy, 960, a, title, rh=170, size=112, lsize=32)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the monthly card against the ten-visit pass ----------
def draw_punch(c, x, y, w, h, a, punched, ring=0.0, ring_u=0.0, title='TEN-VISIT PASS'):
    """a paper pass with ten circles; punched: holes punched (float, the last one fading in); ring: holes ringed (predicted)"""
    soft(c, x, y, w, h, 24, a, 26, 18, 0.55)
    c.drawRoundRect(RX(x, y, w, h), 24, 24, P(PAPER_K, a))
    c.drawRoundRect(RX(x, y, w, 70), 24, 24, P(A(), a))
    c.drawRect(RX(x, y + 46, w, 24), P(A(), a))
    text(c, title, x + 40, y + 48, F7, 26, Hs.ON_ACC, 'l', a, track=6)
    for k in range(10):
        cx_, cy_ = x + 80 + (k % 5) * ((w - 160) / 4), y + 140 + (k // 5) * 110
        c.drawCircle(cx_, cy_, 34, P(INK, 0.12 * a))
        if ring > k:
            f = clamp(ring - k)
            rr = P(A(), ring_u * a, stroke=6)
            if f >= 0.999:
                c.drawCircle(cx_, cy_, 40, rr)
            else:
                c.drawArc(RX(cx_ - 40, cy_ - 40, 80, 80), -90, 360 * f, False, rr)
        u = clamp(punched - k)
        if u > 0:
            c.drawCircle(cx_, cy_, 28 * eo(u), P('#12100D', a))


def punch_scene(t0, card_row, pass_row, punches=None, rings=None, head=None, lines=(), caps=(), name='punchcard'):
    """left: the monthly card and its display; right: the ten-visit pass and its display.
    punches: (ta, tb, n) holes punched as visits tick; rings: (ta, tb, n) holes ringed for a prediction"""
    rows_cue([card_row, pass_row], t0)
    if punches:
        for k in range(int(math.ceil(punches[2]))):
            cue('lift', punches[0] + (punches[1] - punches[0]) * k / max(punches[2], 1), min(74, 62 + 2 * k))
    if rings:
        cue('roll', rings[0], rings[1])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save()
        c.rotate(-3, 450, 440)
        draw_card(c, 130, 250 + dy, 640, 400, a, '$70+', 'a month', 'MONTHLY CONTRACT')
        c.restore()
        pu = punches[2] * eo(pr(t, punches[0], punches[1] - punches[0])) if punches else 0.0
        ru = rings[2] * eo(pr(t, rings[0], rings[1] - rings[0])) if rings else 0.0
        rg = eo(pr(t, rings[0], 0.3)) if rings else 0.0
        c.save()
        c.rotate(2, 1400, 440)
        draw_punch(c, 1030, 270 + dy, 740, 360, a, pu, ru, rg)
        c.restore()
        for (row, x) in ((card_row, 140), (pass_row, 1040)):
            if row:
                glass(c, x, 720 + dy, 740, 190, 18, a)
                row_draw(c, t, row, x, 720 + dy, 740, 190, a, size=116, lsize=32, pane=False)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- cardio giving way to strength ----------
def draw_power_rack(c, x, base, a, plates=1.0):
    """a power rack from the front: two uprights, the top bar, a loaded barbell on the hooks, a bench"""
    UH = 470
    for ux in (x, x + 420):
        c.drawRoundRect(RX(ux, base - UH, 34, UH), 6, 6, P(METAL2, a))
        for k in range(14):
            c.drawCircle(ux + 17, base - UH + 30 + k * 30, 4, P('#12100D', 0.7 * a))
        c.drawRoundRect(RX(ux - 30, base - 18, 94, 18), 6, 6, P(BODY2, a))
    c.drawRoundRect(RX(x, base - UH, 454, 30), 8, 8, P(METAL2, a))
    # the bench
    c.drawRoundRect(RX(x + 110, base - 130, 234, 34), 12, 12, P(RUBBER, a))
    c.drawRoundRect(RX(x + 210, base - 96, 34, 96), 6, 6, P(METAL2, a))
    # the bar on its hooks
    by = base - 300
    for ux in (x, x + 420):
        c.drawRoundRect(RX(ux + 20, by + 8, 30, 14), 4, 4, P(METAL, a))
    c.drawRoundRect(RX(x - 170, by - 7, 794, 14), 7, 7, P(METAL, a))
    for sx in (-1, 1):
        xc = (x - 60) if sx < 0 else (x + 514)
        for k in range(3):
            u = clamp(plates * 3 - k)
            if u <= 0:
                continue
            xx = xc + sx * k * 30
            hh = (220 - 40 * k) * (0.6 + 0.4 * eo(u))
            c.drawRoundRect(RX(xx - 13, by - hh / 2, 26, hh), 8, 8, P(mix(A(), INK, 0.1) if k == 0 else BODY, eo(u) * a))


def strength_scene(t0, t_swap, rows, head=None, lines=(), caps=(), name='strength'):
    BASE = 840
    rows_cue(rows, t0)
    cue('lift', t_swap, 64); cue('land', t_swap + 1.2)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        c.drawRoundRect(RX(80, BASE, 1150, 10), 5, 5, P(EDGE, 0.25 * a))
        s = eio(pr(t, t_swap, 1.2))
        draw_treadmill(c, 100, BASE, 0.5, a, 0.0)
        for k in (1, 2):
            x = 100 + k * 370 + 260 * s
            draw_treadmill(c, x, BASE, 0.5, a * (1 - s), 0.0)
        if s > 0:
            draw_power_rack(c, 640 - 120 * (1 - s), BASE, s * a, eo(pr(t, t_swap + 0.8, 0.9)))
        c.restore()
        _board(c, t, rows, 1290, 300 + dy, 560, a, None, rh=230, size=130, lsize=30, stacked=True)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the notes, and the lock on them ----------
def draw_note(c, x, y, w, h, a, big=None, small=None, rot=0.0):
    c.save()
    c.rotate(rot, x + w / 2, y + h / 2)
    soft(c, x, y, w, h, 10, a, 20, 12, 0.5)
    c.drawRoundRect(RX(x, y, w, h), 10, 10, P(PAPER_K, a))
    c.drawRoundRect(RX(x + 18, y + 18, w - 36, h - 36), 6, 6, P(mix(PAPER_K, A(), 0.12), a))
    c.drawRoundRect(RX(x + 18, y + 18, w - 36, 46), 6, 6, P(mix(A(), INK, 0.15), a))
    text(c, 'NOTE', x + 44, y + 52, F7, 24, Hs.ON_ACC, 'l', a, track=8)
    if big:
        text(c, big, x + 44, y + 150, F7, 72, INK, 'l', a)
        if small:
            text(c, small, x + 46, y + 200, F6, 32, INK, 'l', 0.75 * a)
    else:
        for k in range(3):
            c.drawRoundRect(RX(x + 44, y + 100 + k * 34, w - 160 - 60 * k, 12), 6, 6, P(INK, 0.2 * a))
    c.restore()


def bond_scene(t0, rows, t_lock=None, new=None, old=None, lock_label='pledged to the lenders', head=None, lines=(), caps=(), name='notes'):
    """a stack of notes; t_lock: a chain and a padlock close round it; new: (t, big, small) a note laid on top;
    old: (t, big, small) a note slid out of the stack"""
    SX, SY, SW_, SH_ = 170, 300, 640, 300
    rows_cue(rows, t0)
    if t_lock:
        cue('land', t_lock)
    if new:
        cue('paper', new[0])
    if old:
        cue('lift', old[0], 64)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        if old and old[0] <= t < old[0] + 1.6:
            u = eio(pr(t, old[0], 1.6))
            draw_note(c, SX - 60 * u, SY + 320 * u, SW_, SH_, a * (1 - u), old[1], old[2], -1 - 3 * u)
        for k in range(5, 0, -1):
            draw_note(c, SX + k * 14, SY + k * 30, SW_, SH_, a, rot=(-2, 1.5, -1, 2, -0.5)[k - 1])
        top = new and t >= new[0] - 0.05
        if top:
            u = eo(pr(t, new[0], 0.6))
            draw_note(c, SX, SY - 120 * (1 - u), SW_, SH_, a * u, new[1], new[2], -1)
        else:
            draw_note(c, SX, SY, SW_, SH_, a, rot=-1)
        if t_lock:
            u = eo(pr(t, t_lock, 0.6))
            if u > 0:
                yc = SY + 260
                for k in range(16):
                    xx = SX - 40 + k * 46
                    if xx > SX - 40 + (SW_ + 160) * u:
                        break
                    c.drawRoundRect(RX(xx, yc - 13, 50, 26), 13, 13, P(METAL, a, stroke=8))
                px, py = SX + SW_ / 2 + 50, yc + 30
                c.drawArc(RX(px - 40, py - 74, 80, 90), 180, 180, False, P(METAL, u * a, stroke=14))
                c.drawRoundRect(RX(px - 62, py - 30, 124, 110), 16, 16, P(METAL2, u * a))
                c.drawRoundRect(RX(px - 62, py - 30, 124, 20), 10, 10, P(METAL, 0.5 * u * a))
                c.drawCircle(px, py + 22, 12, P('#12100D', u * a))
                c.drawRoundRect(RX(px - 4, py + 22, 8, 30), 4, 4, P('#12100D', u * a))
                label(c, lock_label, SX + SW_ / 2 + 40, 900, 38, u * a, AT(), 'c', F6)
        c.restore()
        _board(c, t, rows, 1000, 520 - (28 + len(rows) * 210) / 2 + dy, 840, a, None, rh=190, size=118, lsize=32)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- two blocks of storefronts ----------
def clubrows_scene(t0, blocks, legend='each storefront: about 20 clubs', sp=(62, 52), ms=0.92, head=None, lines=(), caps=(), name='clubrows'):
    """blocks: [(x0, cols, n, 'name', (ta, tb, v1, fmt, pre))] storefronts lighting in rows, a count over each"""
    for i, b in enumerate(blocks):
        cue_count(b[4][0], b[4][1], 0, b[4][2])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        for (x0, cols, n, nm, (ta, tb, v1, fmt, pre)) in blocks:
            u = eo(pr(t, ta, tb - ta))
            shown = int(round(n * u))
            for k in range(n):
                x, y = x0 + (k % cols) * sp[0] + sp[0] / 2, 470 + (k // cols) * sp[1] + dy
                on = k < shown
                mini_store(c, x, y, ms, a * (0.35 + 0.65 * on), 1.0 if on else 0.0, 0.0)
            wd = cols * sp[0]
            fa = eo(pr(t, ta - 0.2, 0.4))
            label(c, nm, x0 + wd / 2, 250 + dy, 40, fa * a, AT(), 'c', F6)
            label(c, pre, x0 + wd / 2, 296 + dy, 30, 0.72 * fa * a, CREAM, 'c', F4)
            cnum(c, fmt(lerp(0, v1, u)), x0 + wd / 2, 380 + dy, 84 * settle(t, tb), CREAM, fa * a, acc_units=False)
        label(c, legend, W / 2, 1000 + dy, 28, 0.55 * a, CREAM, 'c', F5)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the bank statement, with the last visit marked ----------
MONTHS8 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG']


def statement_lv_scene(t0, t_rows, t_last, gap, fig, pre, post, amount='$70+', n=8, step=0.25, last_label='the last visit', head=None, lines=(), caps=(), name='statement'):
    """the bank statement of gym_draw2, the same debit month after month; a rule marks the last visit, `gap` months
    before the end, and a bracket ties those months to the figure. fig: (ta, tb, value, fmt)"""
    SX, SY, SW_ = 150, 170, 900
    RH = 72
    SH_ = 190 + n * RH + 30
    for i in range(0, n, 2):
        cue('lift', t_rows + i * step, min(74, 62 + i))
    cue('paper', t0 + 0.15)
    cue('soft', t_last, 66)
    cue('roll', fig[0], fig[1])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 16 * (1 - a)
        y_rows = SY + 170 + dy
        y_end = y_rows + n * RH
        y_last = y_end - gap * RH
        soft(c, SX, SY + dy, SW_, SH_, 12, a, 32, 22, 0.55)
        c.drawRoundRect(RX(SX, SY + dy, SW_, SH_), 12, 12, P(PAPER_K, a))
        text(c, 'BANK STATEMENT', SX + 56, SY + 78 + dy, F7, 30, INK, 'l', 0.7 * a, track=6)
        text(c, 'current account', SX + SW_ - 56, SY + 78 + dy, F5, 26, INK, 'r', 0.5 * a)
        c.drawRect(RX(SX + 56, SY + 104 + dy, SW_ - 112, 3), P(INK, 0.35 * a))
        for (lab, xx, al) in (('date', SX + 56, 'l'), ('payment', SX + 190, 'l'), ('out', SX + SW_ - 56, 'r')):
            text(c, lab, xx, SY + 146 + dy, F5, 22, INK, al, 0.45 * a)
        lu = eo(pr(t, t_last, 0.5))
        for i in range(n):
            u = eo(pr(t, t_rows + i * step, 0.35))
            if u <= 0:
                continue
            y = y_rows + i * RH
            if i % 2 == 0:
                c.drawRect(RX(SX + 40, y, SW_ - 80, RH), P(INK, 0.045 * u * a))
            text(c, MONTHS8[i % 8], SX + 56, y + 47, F5, 28, INK, 'l', 0.6 * u * a, track=1)
            x_ = SX + 190
            x_ += text(c, 'DIRECT DEBIT', x_, y + 47, F7, 28, INK, 'l', 0.9 * u * a, track=1)
            text(c, '   GYM MEMBERSHIP', x_ + 12, y + 47, F5, 28, INK, 'l', 0.6 * u * a, track=1)
            tnum(c, amount, SX + SW_ - 56, y + 48, 30, INK, 0.9 * u * a, F6, False)
        if lu > 0:          # the months after the last visit, shaded; the rule between them
            c.drawRect(RX(SX + 40, y_last, SW_ - 80, y_end - y_last), P(A(), 0.16 * lu * a))
            c.drawRect(RX(SX + 18, y_last - 3, 16, 6), P(A(), lu * a))
            xb = SX + SW_ + 62
            vbr(c, xb, y_last, y_end, lu * a, AT())
            c.drawLine(SX + SW_ - 30, y_last, xb - 6, y_last, P(AT(), 0.7 * lu * a, stroke=3))
            c.drawCircle(SX + SW_ - 30, y_last, 6, P(AT(), lu * a))
            label(c, last_label, xb + 30, y_last + 12, 36, lu * a, AT(), 'l', F6)
        if t >= fig[0] - 0.1:
            fa = eo(pr(t, fig[0] - 0.1, 0.35))
            xb = SX + SW_ + 62
            u = eo(pr(t, fig[0], fig[1] - fig[0]))
            label(c, pre, xb + 44, y_last - 300, 38, 0.8 * fa * a, CREAM, 'l', F4)
            wv = tnum(None, fig[3](fig[2]), 0, 0, 170, CREAM)
            tnum(c, fig[3](fig[2] * u), xb + 40 + wv, y_last - 130, 170 * settle(t, fig[1]), CREAM, fa * a)
            lines_at(c, post, xb + 46, y_last - 74, 38, 0.85 * fa * a, CREAM, 'l', F4, 10)
        swap_line(c, t, lines, 1000, 36)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- key tags side by side, each price landing on its word ----------
def tags_t_scene(t0, tags, s=1.1, cy=455, head=None, lines=(), caps=(), name='tags'):
    """as tags_scene in gym_draw, but each tag hangs blank from t_in and its price lands at t_price.
    tags: [(price, sub, t_in, t_price, 'label|second line')]"""
    n = len(tags)
    gap = min(800, 1560 / n)
    xs = [W / 2 + (i - (n - 1) / 2) * gap for i in range(n)]
    for i, tg in enumerate(tags):
        cue('lift', tg[2], min(74, 62 + 3 * i)); cue('land', tg[3])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for i, (x, tg) in enumerate(zip(xs, tags)):
            price, sub, ti, tp, lab = tg
            u = eo(pr(t, ti, 0.45)) * a
            if u <= 0:
                continue
            sw = 2.5 * math.sin((t - ti) * 1.5 + i) * math.exp(-0.4 * max(t - ti, 0))
            shown = t >= tp
            c.save()
            sc = s * (settle(t, tp) if shown else 1.0)
            draw_tag(c, x, cy + 30 * (1 - u), sc, u, price if shown else '', sub, sw + (-3 if i % 2 == 0 else 3))
            c.restore()
            la = eo(pr(t, ti + 0.25, 0.45)) * a
            for j, part in enumerate(lab.split('|')):
                label(c, part, x, cy + 220 * s + 96 + j * 46, 36, (0.9 if j == 0 else 0.72) * la, AT() if j == 0 else CREAM, 'c', F5 if j == 0 else F4)
        swap_line(c, t, lines, 990, 38)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
