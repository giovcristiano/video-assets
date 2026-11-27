"""Drawings for the Planet Fitness film, second set: the treadmill (from the side on its delivery pallet with the
delivery note; alone with its console read large; three in a row from behind, consoles as the displays), the weight
stack and its pin, the barbell that gains plates, the franchised clubs gathering into their owners, the row of lockers
as a run of years, the bank statement, the letter and the phone. Same rules as gym_draw.py."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *
from gym_draw import (SFX, cue, cue_count, cue_lines, soft, glow, vbr, cur_text, cnum, lines_at, R, rows_cue, row_draw, sign_text,
                      mini_store, draw_tag, METAL, METAL2, RUBBER, BODY, BODY2, RX, RL)

WOOD, WOOD2 = '#A58B62', '#86704E'
PLATE_ON = '#D9D1C0'


# ---------- the treadmill, from the side ----------
def draw_treadmill(c, x, base, s, a, phase=0.0, screen=None, hot=0.0):
    """x = the back end of the deck, base = the floor. phase: the belt's travel in px. screen: text on the console.
    returns the console's centre"""
    def X(v): return x + v * s
    def Y(v): return base + v * s
    def box(x0, y0, x1, y1, r, paint):
        c.drawRoundRect(RL(X(x0), Y(y0), X(x1), Y(y1)), r * s, r * s, paint)
    sp = P('#000000', 0.45 * a)
    sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 18))
    c.drawRoundRect(RL(X(0), Y(-16), X(660), Y(14)), 10, 10, sp)
    for fx in (40, 500):
        box(fx, -24, fx + 56, 0, 5, P('#2B251E', a))
    # handrail and its strut, the upright
    c.drawPath(mkpath([(X(352), Y(-322)), (X(380), Y(-322)), (X(470), Y(-62)), (X(442), Y(-62))], True), P(METAL2, a))
    c.drawPath(mkpath([(X(548), Y(-124)), (X(600), Y(-124)), (X(566), Y(-440)), (X(514), Y(-440))], True), P(BODY2, a))
    c.save()
    c.rotate(-7, X(300), Y(-330))
    box(290, -344, 560, -318, 13, P(METAL, a))
    box(290, -344, 400, -318, 13, P(RUBBER, a))
    c.restore()
    # the deck and the belt
    box(0, -64, 610, -22, 16, P(BODY, a))
    box(10, -70, 540, -56, 6, P(INKD, a))
    c.save()
    c.clipRect(RL(X(14), Y(-70), X(536), Y(-56)))
    k = -(phase % 64)
    while k < 560:
        c.drawRect(RL(X(k), Y(-68), X(k + 10), Y(-58)), P(CREAM, 0.22 * a))
        k += 64
    c.restore()
    box(30, -46, 500, -38, 4, P(EDGE, 0.14 * a))
    c.drawCircle(X(14), Y(-44), 21 * s, P('#2B251E', a))
    # the motor hood
    box(486, -128, 664, -22, 26, P(BODY2, a))
    box(486, -128, 664, -100, 14, P(EDGE, 0.08 * a))
    # the console
    cx_, cy_ = X(520), Y(-486)
    c.save()
    c.rotate(-10, cx_, cy_)
    c.drawRoundRect(RX(cx_ - 132 * s, cy_ - 72 * s, 264 * s, 144 * s), 18 * s, 18 * s, P(PAN2, a))
    c.drawRoundRect(RX(cx_ - 132 * s, cy_ - 72 * s, 264 * s, 144 * s), 18 * s, 18 * s, P(mix(EDGE, A(), hot), (0.14 + 0.6 * hot) * a, stroke=2 + 2 * hot))
    glass(c, cx_ - 108 * s, cy_ - 52 * s, 216 * s, 84 * s, 10 * s, a)
    if screen:
        cnum(c, screen, cx_, cy_ + 8 * s, 50 * s, AT(), a, acc_units=False)
    for i in range(5):
        c.drawCircle(cx_ - 80 * s + i * 40 * s, cy_ + 52 * s, 7 * s, P(METAL2, a))
    c.restore()
    return cx_, cy_


def draw_pallet(c, x, base, wd, a):
    c.drawRect(RX(x, base - 66, wd, 16), P(WOOD, a))
    for i in range(3):
        c.drawRect(RX(x + i * (wd - 90) / 2, base - 50, 90, 36), P(WOOD2, a))
    c.drawRect(RX(x, base - 14, wd, 14), P(WOOD, a))
    for k in range(1, 6):
        c.drawRect(RX(x + k * wd / 6 - 1.5, base - 66, 3, 16), P(INK, 0.25 * a))


def pallet_scene(t0, rows, title='DELIVERY NOTE', tread=True, head=None, lines=(), caps=(), name='pallet'):
    """a treadmill strapped to a pallet; beside it the delivery note. rows: [(small label, value, t_in, mark?)]"""
    NX, NY, NW = 1060, 190, 720
    NH = 130 + len(rows) * 132 + 24
    for i, r_ in enumerate(rows):
        if r_[2] >= t0:
            cue('land' if (len(r_) > 3 and r_[3]) else 'lift', r_[2], None if (len(r_) > 3 and r_[3]) else min(74, 62 + 3 * i))
    cue('paper', t0 + 0.2)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        BASE = 860
        c.drawRoundRect(RX(90, BASE + dy, 900, 10), 5, 5, P(EDGE, 0.25 * a))
        draw_pallet(c, 130, BASE + dy, 820, a)
        draw_treadmill(c, 190, BASE - 66 + dy, 1.08, a, 0.0)
        for sx in (330, 700):          # the straps
            c.drawRect(RX(sx, BASE - 148 + dy, 18, 98), P(A(), 0.9 * a))
        # the delivery note
        c.save()
        c.rotate(1.5, NX + NW / 2, NY + NH / 2)
        soft(c, NX, NY + dy, NW, NH, 14, a, 30, 20, 0.55)
        c.drawRoundRect(RX(NX, NY + dy, NW, NH), 14, 14, P(PAPER_K, a))
        c.drawRoundRect(RX(NX + NW / 2 - 70, NY - 16 + dy, 140, 36), 4, 4, P(A(), 0.85 * a))
        text(c, title, NX + 52, NY + 84 + dy, F7, 28, INK, 'l', 0.6 * a, track=6)
        c.drawRect(RX(NX + 52, NY + 106 + dy, NW - 104, 3), P(INK, 0.3 * a))
        y = NY + 162 + dy
        for r_ in rows:
            lab, val, ti = r_[:3]
            mk = len(r_) > 3 and r_[3]
            u = eo(pr(t, ti, 0.45))
            if u > 0:
                label(c, lab, NX + 52, y + 6 * (1 - u), 30, 0.62 * u * a, INK, 'l', F5)
                if mk:
                    m = eio(pr(t, ti + 0.25, 0.6))
                    wv = tw(val, F7, 58)
                    marker(c, NX + 42, y + 18, (wv + 20) * m, 68, 1.0)
                    text(c, val, NX + 52, y + 70, F7, 58, INK, 'l', u * a)
                    c.save()
                    c.clipRect(RX(NX + 42, y + 18, (wv + 20) * m, 68))
                    text(c, val, NX + 52, y + 70, F7, 58, Hs.ON_ACC, 'l', u * a)
                    c.restore()
                else:
                    text(c, val, NX + 52, y + 66 + 6 * (1 - u), F6, 50, INK, 'l', u * a)
            y += 132
        c.restore()
        swap_line(c, t, lines, 985)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def console_scene(t0, lab, vals, speed, head=None, lines=(), caps=(), name='treadmill'):
    """one treadmill and its console read large. vals: [(t, text)] the figure on the console; speed: [(t, px/s)] the belt"""
    GX, GY_, GW, GH = 1010, 250, 800, 400
    for i, (tv, s_) in enumerate(vals):
        if tv >= t0:
            cue('land', tv)
    cue_lines(lines)

    def vel(t):
        v = speed[0][1]
        for (ts, target) in speed[1:]:
            if t >= ts:
                v = lerp(v, target, eio(pr(t, ts, 1.4)))
        return v

    def travel(t):
        d, x = 0.0, t0
        while x < t:
            d += vel(x) * min(0.05, t - x)
            x += 0.05
        return d

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        BASE = 850
        c.drawRoundRect(RX(80, BASE + dy, 900, 10), 5, 5, P(EDGE, 0.25 * a))
        cx_, cy_ = draw_treadmill(c, 130, BASE + dy, 1.2, a, travel(t), None, 1.0)
        # the console, read large
        c.drawLine(cx_ + 150, cy_ - 30, GX - 6, GY_ + 120, P(AT(), 0.7 * a, stroke=3))
        c.drawCircle(cx_ + 150, cy_ - 30, 7, P(AT(), a))
        panel(c, GX, GY_ + dy, GW, GH, 30, a, fill=PAN2)
        glass(c, GX + 34, GY_ + 34 + dy, GW - 68, GH - 110, 18, a)
        for i in range(6):
            c.drawRoundRect(RX(GX + 60 + i * 118, GY_ + GH - 56 + dy, 86, 26), 13, 13, P(METAL2, a))
        lines_at(c, lab, GX + 70, GY_ + 96 + dy, 34, 0.72 * a, CREAM, 'l', F5)
        s_, sa = cur_text(vals, t)
        if s_:
            lit_text(c, s_, GX + GW - 70, GY_ + GH - 122 + dy, fit(s_, 150, GW - 150, 60), sa * a)
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- three treadmills in a row, from behind: the consoles are the displays ----------
def draw_tread_back(c, cx, a, hot=0.0):
    """returns the console glass (x, y, w, h)"""
    belt = mkpath([(cx - 150, 800), (cx + 150, 800), (cx + 215, 905), (cx - 215, 905)], True)
    c.drawPath(belt, P('#241F19', a))
    for sx in (-1, 1):
        c.drawPath(mkpath([(cx + sx * 150, 800), (cx + sx * 172, 800), (cx + sx * 246, 905), (cx + sx * 215, 905)], True), P(BODY, a))
    for k in range(3):
        yy = 822 + k * 30
        hw = 150 + (yy - 800) * 65 / 105
        c.drawRect(RL(cx - hw + 8, yy, cx + hw - 8, yy + 5), P(CREAM, 0.08 * a))
    c.drawRoundRect(RX(cx - 196, 736, 392, 70), 20, 20, P(BODY2, a))
    c.drawRoundRect(RX(cx - 196, 736, 392, 18), 9, 9, P(EDGE, 0.08 * a))
    for sx in (-1, 1):
        c.drawRoundRect(RX(cx + sx * 150 - 20, 500, 40, 250), 8, 8, P(BODY2, a))
        c.drawPath(mkpath([(cx + sx * 232, 420), (cx + sx * 262, 420), (cx + sx * 286, 590), (cx + sx * 258, 590)], True), P(METAL, a))
        c.drawRoundRect(RX(cx + sx * 272 - 16, 540, 32, 70), 14, 14, P(RUBBER, a))
    soft(c, cx - 240, 210, 480, 310, 24, a)
    c.drawRoundRect(RX(cx - 240, 210, 480, 310), 26, 26, P(PAN2, a))
    c.drawRoundRect(RX(cx - 239, 211, 478, 308), 26, 26, P(mix(EDGE, A(), hot), (0.14 + 0.7 * hot) * a, stroke=2 + 2 * hot))
    glass(c, cx - 212, 236, 424, 220, 14, a)
    for i in range(5):
        c.drawCircle(cx - 120 + i * 60, 488, 9, P(METAL2, a))
    return cx - 212, 236, 424, 220


def treads_scene(t0, rows, hot=None, head=None, lines=(), caps=(), name='treadmills'):
    """rows: three R windows, one per console. hot: (index, t) that machine's console lights in the accent"""
    xs = (330, 960, 1590)
    rows_cue(rows, t0)
    if hot:
        cue('lift', hot[1], 71)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 120)
        c.save(); c.translate(0, 14 * (1 - a))
        for i, (cx, row) in enumerate(zip(xs, rows)):
            h = eo(pr(t, hot[1], 0.5)) if (hot and hot[0] == i) else 0.0
            x, y, w, hh = draw_tread_back(c, cx, a, h)
            if row:
                row_draw(c, t, row, x, y, w, hh, a, size=96, lsize=28, stacked=True, pane=False)
        c.restore()
        swap_line(c, t, lines, 985)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the weight stack and its pin ----------
def stack_scene(t0, keys, fmt, flines, side='every dollar|one of its own|clubs takes in', band=None, head=None, lines=(), caps=(), name='stack'):
    """a machine's weight stack standing for 100 cents; the plates above the pin are what is kept.
    keys: [(t, cents, seconds)] where the pin sits; flines: [(t, 'label|second line')] over the figure; band: the level
    from which the plates given up are shown in the accent"""
    PX0, PX1, YT, PXC = 720, 1040, 236, 6.0
    for (tk, v, d) in keys[1:]:
        cue('roll', tk, tk + d)
    cue_lines(flines, 66)
    cue_lines(lines)

    def val(t):
        v = keys[0][1]
        for (tk, target, dur) in keys[1:]:
            if t >= tk:
                v = lerp(v, target, eio(pr(t, tk, max(dur, 0.01))))
        return v

    def plates(c, col_, a):
        for i in range(50):
            c.drawRoundRect(RX(PX0, YT + i * 12 + 1, PX1 - PX0, 10), 3, 3, P(col_, a))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        c.save(); c.translate(0, dy)
        v = val(t)
        yv = YT + v * PXC
        panel(c, 676, 150, 408, 740, 22, a)
        for gx in (770, 978):
            c.drawRect(RX(gx, 176, 12, 690), P(METAL2, a))
        c.drawRoundRect(RX(676, 150, 408, 30), 14, 14, P(BODY2, a))
        c.drawRect(RX(876, 180, 8, YT - 180), P(METAL, a))
        c.drawRoundRect(RX(PX0 + 60, YT - 22, PX1 - PX0 - 120, 22), 6, 6, P(METAL, a))
        plates(c, BODY, a)
        c.save()
        c.clipRect(RL(PX0 - 4, YT, PX1 + 4, yv))
        plates(c, PLATE_ON, a)
        c.restore()
        if band is not None and v < band - 0.05:
            c.save()
            c.clipRect(RL(PX0 - 4, yv, PX1 + 4, YT + band * PXC))
            plates(c, A(), a)
            c.restore()
        # the pin
        c.drawRoundRect(RX(PX1 - 70, yv - 6, 150, 12), 6, 6, P(AT(), a))
        c.drawCircle(PX1 + 86, yv, 17, P(AT(), a))
        c.drawCircle(PX1 + 86, yv, 7, P(INKD, 0.5 * a))
        # the whole stack, on the left
        vbr(c, 636, YT, YT + 600, a)
        for j, part in enumerate(side.split('|')):
            label(c, part, 606, YT + 270 + j * 46, 36, 0.8 * a, CREAM, 'r', F4)
        # the figure, on the right
        if t >= keys[1][0] - 0.1:
            fa = eo(pr(t, keys[1][0] - 0.1, 0.35))
            FX = 1230
            c.drawLine(PX1 + 104, yv, FX - 26, 500, P(AT(), 0.7 * fa, stroke=3))
            s_, sa = cur_text(flines, t)
            if s_:
                for j, part in enumerate(s_.split('|')):
                    label(c, part, FX, 372 + j * 46, 38, 0.8 * sa * fa, CREAM, 'l', F4)
            last = keys[-1]
            wv = tnum(None, fmt(88), 0, 0, 190, CREAM)
            tnum(c, fmt(v), FX + wv, 640, 190 * settle(t, last[0] + last[2]), CREAM, fa)
        c.restore()
        swap_line(c, t, lines, 985)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the barbell that gains plates ----------
def barbell_scene(t0, keys, fmt, flines, head=None, lines=(), caps=(), name='barbell'):
    """each pair of plates is one percent of dues. keys: [(t, percent, seconds)]; flines: [(t, 'label|line')] in the display"""
    BY = 640
    for (tk, v, d) in keys[1:]:
        cue('roll', tk, tk + d) if d >= 0.3 else cue('land', tk)
    cue_lines(flines, 64)
    cue_lines(lines, 71)
    base_n = keys[1][1]

    def val(t):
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
        c.save(); c.translate(0, dy)
        v = val(t)
        # the stands
        c.drawRoundRect(RX(560, 896, 800, 22), 8, 8, P(BODY2, a))
        for ux in (650, 1232):
            c.drawRoundRect(RX(ux, BY - 20, 38, 290), 8, 8, P(METAL2, a))
            c.drawRoundRect(RX(ux - 8, BY + 10, 54, 22), 8, 8, P(BODY2, a))
        # the bar, the sleeves, the collars
        c.drawRoundRect(RX(232, BY - 9, 1456, 18), 9, 9, P(METAL, a))
        c.drawRoundRect(RX(232, BY - 9, 1456, 6), 3, 3, P(CREAM, 0.3 * a))
        for (x0, x1) in ((232, 566), (1354, 1688)):
            c.drawRoundRect(RL(x0, BY - 16, x1, BY + 16), 8, 8, P('#A39A88', a))
        for cxx in (566, 1354):
            c.drawRoundRect(RX(cxx - 13, BY - 38, 26, 76), 6, 6, P(METAL2, a))
        # the plates, one pair for each percent
        for i in range(8):
            f = clamp(v - i)
            if f <= 0:
                continue
            f = eo(f)
            wd = 34 * (0.35 + 0.65 * f)
            hh = 330 * (0.75 + 0.25 * f)
            col_ = BODY if i < base_n - 0.5 else mix(A(), INK, 0.1)
            for sx in (-1, 1):
                xc = (553 - 22 - i * 40) if sx < 0 else (1367 + 22 + i * 40)
                c.drawRoundRect(RX(xc - wd / 2 + 3, BY - hh / 2 + 8, wd, hh), 9, 9, P('#000000', 0.3 * a))
                c.drawRoundRect(RX(xc - wd / 2, BY - hh / 2, wd, hh), 9, 9, P(col_, a))
                c.drawRoundRect(RX(xc - wd / 2 + 4, BY - hh / 2 + 10, 6, hh - 20), 3, 3, P(CREAM, 0.12 * a))
        # the display between the stands
        panel(c, 620, 170, 680, 290, 26, a)
        glass(c, 644, 194, 632, 242, 16, a)
        s_, sa = cur_text(flines, t)
        if s_:
            for j, part in enumerate(s_.split('|')):
                label(c, part, 676, 248 + j * 40, 32, 0.72 * sa * a, CREAM, 'l', F5)
        if t >= keys[1][0] - 0.05:
            last = [k for k in keys if t >= k[0]][-1]
            lit_text(c, fmt(v), 1246, 412, 132 * settle(t, last[0] + last[2]), a)
        c.restore()
        swap_line(c, t, lines, 985)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the franchised clubs and the groups that own them ----------
GROUPS = [21, 16, 14, 12, 10, 9, 8, 8, 7, 7, 6, 6, 5, 5, 5, 4] + [3] * 15 + [2] * 17 + [1] * 38     # 86 groups, 260 storefronts


def _cluster_layout():
    """the storefronts first in rows, then gathered into their groups (flowing left to right, biggest first)"""
    grid = [(180 + (i % 20) * 82, 300 + (i // 20) * 47) for i in range(260)]
    gp, gr = 38, 33
    slots, unders = [], []
    x, y, rowh = 170.0, 286.0, 0
    for n in GROUPS:
        cols = n if n <= 3 else max(3, math.ceil(math.sqrt(n * 2.3)))
        rws = math.ceil(n / cols)
        wd = cols * gp
        if x + wd > 1752:
            x, y, rowh = 170.0, y + rowh * gr + 36, 0
        rowh = max(rowh, rws)
        for k in range(n):
            slots.append((x + (k % cols) * gp + gp / 2, y + (k // cols) * gr + gr - 4))
        unders.append((x + 2, x + wd - 4, y + rws * gr + 3))
        x += wd + 26
    return grid, slots, unders


def cluster_scene(t0, counter, heads, t_group=None, big=None, legend=None, s_grid=0.92, s_group=0.6, head=None, lines=(), caps=(), name='cluster'):
    """counter: [(ta, tb, v0, v1, fmt)] beside the heading; heads: [(t, text)] the heading's words;
    t_group: the storefronts gather into the 86 groups; big: (t, text) the biggest group is marked and named"""
    grid, slots, unders = _cluster_layout()
    rng = random.Random(5)
    stag = [rng.random() for _ in range(260)]
    for p_ in counter:
        if p_[0] >= t0 - 0.2:
            cue_count(p_[0], p_[1], p_[2], p_[3])
    if t_group is not None and t_group >= t0:
        cue('roll', t_group, t_group + 1.6)
    if big:
        cue('land', big[0])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        ht, ha = cur_text(heads, t)
        s_, sfull, tb = fig_value(counter, t)
        if ht:
            wv = tnum(None, sfull, 0, 0, 84, CREAM)
            wl = tw(ht, F4, 40)
            x = W / 2 - (wl + 28 + wv) / 2
            label(c, ht, x, 150, 40, ha * 0.8 * a, CREAM, 'l', F4)
            if t >= counter[0][0] - 0.1:
                tnum(c, s_, x + wl + 28 + wv, 160, 84 * settle(t, tb), AT(), a)
        mk = eo(pr(t, big[0], 0.5)) if big else 0.0
        for i in range(260):
            g = eio(pr(t, t_group + 0.6 * stag[i], 1.0)) if t_group is not None else 0.0
            x = lerp(grid[i][0], slots[i][0], g)
            y = lerp(grid[i][1], slots[i][1], g)
            sc_ = lerp(s_grid, s_group, g)
            lit = eo(pr(t, t0 + 0.9 * (i % 20 + (i // 20) * 0.6) / 20, 0.5))
            mini_store(c, x, y, sc_, a * (0.5 + 0.5 * lit), lit, mk if i < GROUPS[0] else 0.0)
        if t_group is not None:
            ua = eo(pr(t, t_group + 1.4, 0.5))
            for j, (x0, x1, yy) in enumerate(unders):
                c.drawRoundRect(RX(x0, yy, x1 - x0, 4), 2, 2, P(mix(CREAM, AT(), mk) if j == 0 else CREAM, (0.9 if j == 0 else 0.45) * ua * a))
        if big and mk > 0:
            label(c, big[1], unders[0][0], 262, 34, mk, AT(), 'l', F6)
        if legend:
            la = eo(pr(t, legend[0], 0.5)) if isinstance(legend, tuple) else a
            label(c, legend[1] if isinstance(legend, tuple) else legend, W / 2, 935, 28, 0.55 * la, CREAM, 'c', F5)
        swap_line(c, t, lines, 985)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the lockers: a run of years ----------
def lockers_scene(t0, items, head=None, lines=(), caps=(), name='lockers'):
    """items: [(year, t_on, 'line|line|line', big)] one locker each; big: None or (t, figure, 'line under|line', 'small line over')"""
    n = len(items)
    LW, LH, GP = 316, 630, 14
    X0 = W / 2 - (n * LW + (n - 1) * GP) / 2
    Y0 = 180
    for i, it in enumerate(items):
        if it[1] >= t0:
            cue('lift', it[1], min(74, 62 + 3 * i))
        if it[3] and it[3][0] >= t0:
            cue('land', it[3][0])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        soft(c, X0 - 16, Y0 - 16 + dy, n * (LW + GP) + 18, LH + 32, 14, a)
        c.drawRoundRect(RX(X0 - 16, Y0 - 16 + dy, n * (LW + GP) + 18, LH + 32), 14, 14, P('#1D1915', a))
        c.drawRoundRect(RX(X0 - 30, Y0 + LH + 16 + dy, n * (LW + GP) + 46, 26), 8, 8, P(BODY2, a))
        for i, (year, ton, txt, big) in enumerate(items):
            x, y = X0 + i * (LW + GP), Y0 + dy
            u = eo(pr(t, ton, 0.5))
            c.drawRoundRect(RX(x, y, LW, LH), 12, 12, P(mix(PAN, '#3A332A', u), a))
            c.drawRoundRect(RX(x + 1, y + 1, LW - 2, LH - 2), 12, 12, P(mix(EDGE, AT(), u), (0.12 + 0.5 * u) * a, stroke=2 + u))
            for k in range(4):
                c.drawRoundRect(RX(x + LW / 2 - 70, y + 30 + k * 18, 140, 8), 4, 4, P(INKD, 0.85 * a))
            glass(c, x + LW / 2 - 100, y + 118, 200, 84, 12, a)
            if u > 0:
                g = P(A(), 0.3 * u * a)
                g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 16))
                c.drawRect(RX(x + LW / 2 - 70, y + 140, 140, 40), g)
            cnum(c, year, x + LW / 2, y + 180, 56, mix(METAL2, AT(), u), a, acc_units=False)
            c.drawRoundRect(RX(x + LW - 40, y + 440, 14, 78), 7, 7, P(METAL, a))
            if u > 0:
                parts = txt.split('|')
                for j, part in enumerate(parts):
                    label(c, part, x + 34, y + 264 + j * 40 + 8 * (1 - u), 30, 0.9 * u * a, CREAM, 'l', F5)
                if big:
                    bu = eo(pr(t, big[0], 0.45))
                    if bu > 0:
                        yb = y + 264 + len(parts) * 40
                        if len(big) > 3 and big[3]:
                            label(c, big[3], x + 34, yb + 16, 30, 0.72 * bu * a, CREAM, 'l', F4)
                            yb += 34
                        wv = tnum(None, big[1], 0, 0, 96, CREAM)
                        tnum(c, big[1], x + 34 + wv, yb + 96, 96 * settle(t, big[0] + 0.4), AT(), bu * a, acc_units=False)
                        for j, part in enumerate(big[2].split('|')):
                            label(c, part, x + 34, yb + 136 + j * 34, 28, 0.72 * bu * a, CREAM, 'l', F4)
        swap_line(c, t, lines, 975)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the bank statement ----------
MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT']


def statement_scene(t0, t_rows, fig, pre, post, amount='$10.00', n=9, step=0.33, head=None, lines=(), caps=(), name='statement'):
    """a bank statement: the same direct debit, month after month. fig: (ta, tb, value, fmt) beside it"""
    SX, SY, SW_, SH_ = 150, 150, 900, 760
    for i in range(0, n, 2):
        cue('lift', t_rows + i * step, min(74, 62 + i))
    cue('paper', t0 + 0.15)
    cue('roll', fig[0], fig[1])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 16 * (1 - a)
        c.save()
        c.rotate(-1.2, SX + SW_ / 2, SY + SH_ / 2)
        soft(c, SX, SY + dy, SW_, SH_, 12, a, 32, 22, 0.55)
        c.drawRoundRect(RX(SX, SY + dy, SW_, SH_), 12, 12, P(PAPER_K, a))
        text(c, 'BANK STATEMENT', SX + 56, SY + 78 + dy, F7, 30, INK, 'l', 0.7 * a, track=6)
        text(c, 'current account', SX + SW_ - 56, SY + 78 + dy, F5, 26, INK, 'r', 0.5 * a)
        c.drawRect(RX(SX + 56, SY + 104 + dy, SW_ - 112, 3), P(INK, 0.35 * a))
        for (lab, xx, al) in (('date', SX + 56, 'l'), ('payment', SX + 190, 'l'), ('out', SX + SW_ - 56, 'r')):
            text(c, lab, xx, SY + 146 + dy, F5, 22, INK, al, 0.45 * a)
        for i in range(n):
            u = eo(pr(t, t_rows + i * step, 0.35))
            if u <= 0:
                continue
            y = SY + 170 + i * 62 + dy
            if i % 2 == 0:
                c.drawRect(RX(SX + 40, y, SW_ - 80, 62), P(INK, 0.045 * u * a))
            text(c, MONTHS[i], SX + 56, y + 42, F5, 28, INK, 'l', 0.6 * u * a, track=1)
            x_ = SX + 190
            x_ += text(c, 'DIRECT DEBIT', x_, y + 42, F7, 28, INK, 'l', 0.9 * u * a, track=1)
            text(c, '   GYM MEMBERSHIP', x_ + 12, y + 42, F5, 28, INK, 'l', 0.6 * u * a, track=1)
            tnum(c, amount, SX + SW_ - 56, y + 43, 30, INK, 0.9 * u * a, F6, False)
        c.restore()
        if t >= fig[0] - 0.1:
            fa = eo(pr(t, fig[0] - 0.1, 0.35))
            xb = SX + SW_ + 62
            vbr(c, xb, SY + 176, SY + 170 + n * 62, fa, AT())
            u = eo(pr(t, fig[0], fig[1] - fig[0]))
            label(c, pre, xb + 44, 392, 40, 0.8 * fa, CREAM, 'l', F4)
            wv = tnum(None, fig[3](fig[2]), 0, 0, 210, CREAM)
            tnum(c, fig[3](fig[2] * u), xb + 40 + wv, 580, 210 * settle(t, fig[1]), CREAM, fa)
            lines_at(c, post, xb + 46, 652, 40, 0.85 * fa, CREAM, 'l', F4, 10)
        swap_line(c, t, lines, 985)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- how to stop the payments: the club's door, the letter, the phone ----------
def cancel_scene(t0, t_door, t_letter, t_phone, t_press, labels=('walk into your home club', 'or send a letter'), span='for years',
                 phone_label='since last year', head=None, lines=(), caps=(), name='cancel'):
    PXX, PYY, PW_, PHH = 1330, 170, 360, 690
    cue('lift', t_door, 64); cue('paper', t_letter); cue('lift', t_phone, 69); cue('land', t_press)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        old = 1 - 0.55 * eo(pr(t, t_phone, 0.6))
        # the club's door
        u = eo(pr(t, t_door, 0.45)) * a
        if u > 0:
            c.drawRoundRect(RX(180, 596, 380, 8), 4, 4, P(EDGE, 0.25 * u * old))
            mini_store(c, 370, 596 - 16 * (1 - u), 5.6, u * old, 1.0, 0.0)
            label(c, labels[0], 370, 668, 38, 0.9 * u * old, CREAM, 'c', F5)
        # the letter and its envelope
        u = eo(pr(t, t_letter, 0.45)) * a
        if u > 0:
            al = u * old
            ex, ey, ew, eh = 700, 366, 380, 232
            sl = eio(pr(t, t_letter + 0.3, 1.0))
            ly = ey - 150 + 96 * sl
            c.drawRoundRect(RX(ex + 40, ly, ew - 80, 250), 6, 6, P('#F7F1E4', al))
            text(c, 'Please cancel', ex + 64, ly + 50, F5, 26, INK, 'l', 0.8 * al)
            text(c, 'my membership.', ex + 64, ly + 84, F5, 26, INK, 'l', 0.8 * al)
            soft(c, ex, ey, ew, eh, 10, al, 22, 14)
            c.drawRoundRect(RX(ex, ey, ew, eh), 10, 10, P(PAPER_K, al))
            c.drawPath(mkpath([(ex, ey + 4), (ex + ew / 2, ey + 120), (ex + ew, ey + 4), (ex + ew, ey + 14), (ex + ew / 2, ey + 134), (ex, ey + 14)], True), P(INK, 0.16 * al))
            c.drawRoundRect(RX(ex + ew - 78, ey + 24, 50, 60), 4, 4, P(A(), al))
            for k in range(3):
                c.drawRoundRect(RX(ex + 110, ey + 150 + k * 22, 160 - k * 30, 9), 4, 4, P(INK, 0.35 * al))
            label(c, labels[1], ex + ew / 2, 668, 38, 0.9 * al, CREAM, 'c', F5)
            c.drawRoundRect(RX(180, 716, 900 * u, 5), 2, 2, P(CREAM, 0.7 * al))
            label(c, span, 630, 772, 40, 0.85 * al, CREAM, 'c', F6)
        # the phone
        u = eo(pr(t, t_phone, 0.5)) * a
        if u > 0:
            yy = PYY + 30 * (1 - u)
            soft(c, PXX, yy, PW_, PHH, 50, u, 30, 20, 0.6)
            c.drawRoundRect(RX(PXX, yy, PW_, PHH), 52, 52, P('#12100D', u))
            c.drawRoundRect(RX(PXX + 1, yy + 1, PW_ - 2, PHH - 2), 52, 52, P(EDGE, 0.3 * u, stroke=3))
            c.drawRoundRect(RX(PXX + 16, yy + 16, PW_ - 32, PHH - 32), 38, 38, P('#221D18', u))
            c.drawRoundRect(RX(PXX + PW_ / 2 - 50, yy + 30, 100, 22), 11, 11, P('#0B0908', u))
            text(c, 'My membership', PXX + PW_ / 2, yy + 118, F6, 28, CREAM, 'c', 0.9 * u)
            for k in range(3):
                c.drawRoundRect(RX(PXX + 40, yy + 160 + k * 92, PW_ - 80, 74), 14, 14, P(CREAM, 0.07 * u))
                c.drawRoundRect(RX(PXX + 60, yy + 184 + k * 92, 130 + 30 * (k % 2), 10), 5, 5, P(CREAM, 0.35 * u))
                c.drawRoundRect(RX(PXX + 60, yy + 206 + k * 92, 80, 8), 4, 4, P(CREAM, 0.18 * u))
            pz = pr(t, t_press, 0.5)
            k_ = 1 - 0.06 * math.sin(math.pi * pz) if 0 < pz < 1 else 1.0
            bx, by, bw, bh = PXX + 40, yy + 520, PW_ - 80, 84
            c.save()
            c.translate(bx + bw / 2, by + bh / 2); c.scale(k_, k_); c.translate(-(bx + bw / 2), -(by + bh / 2))
            if t >= t_press:
                g = P(A(), 0.6 * (1 - eo(pr(t, t_press, 1.2))) * u)
                g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 26))
                c.drawRoundRect(RX(bx - 10, by - 10, bw + 20, bh + 20), 30, 30, g)
            c.drawRoundRect(RX(bx, by, bw, bh), 24, 24, P(A(), u))
            text(c, 'Cancel membership', bx + bw / 2, by + 53, F6, 27, Hs.ON_ACC, 'c', u)
            c.restore()
            label(c, phone_label, PXX + PW_ / 2, PYY + PHH + 62, 40, 0.9 * u, AT(), 'c', F6)
        swap_line(c, t, lines, 995, 36)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
