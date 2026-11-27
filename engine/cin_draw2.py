"""Drawings for the movie theater film, second set: the theater front with its marquee (one large, two side by side,
many small in rows), the strip of film as a run of years, the release window as three strips of days, the strapped
stack of film cans (block booking), rolls of tickets, the projector and its beam, the membership card, the marquee's
letter board. Same rules as cin_draw.py."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *
from cin_draw import SFX, cue, cue_count, cue_lines, soft, glow, vbr, cur_text, bulbs, seat, draw_screen, PAPER_T

FILM = '#2E2720'


# ---------- the theater front ----------
def theater(c, cx, gy, s, a, t, nrows=1, lit=1.0, bays=None, blade=True):
    """a cinema seen from the street: facade, blade sign, marquee with bulbs, three pairs of doors.
    returns the marquee's lit windows as (x, y, w, h) in screen units"""
    def X(v): return cx + v * s
    def Y(v): return gy + v * s
    def box(x0, y0, x1, y1, r, paint):
        c.drawRoundRect(skia.Rect.MakeLTRB(X(x0), Y(y0), X(x1), Y(y1)), r * s, r * s, paint)
    c.drawRoundRect(skia.Rect.MakeXYWH(X(-760), gy, 1520 * s, 7), 3, 3, P(EDGE, 0.25 * a))
    if blade:
        box(-46, -700, 46, -556, 12, P('#453C31', a))
        for i in range(4):
            on = lit > 0.5 and (i + int(t * 3)) % 2 == 0
            c.drawCircle(X(0), Y(-676 + i * 30), 9 * s, P(AT() if on else mix(A(), INK, 0.5), a))
    panel(c, X(-500), Y(-560), 1000 * s, 560 * s, 14 * s, a, fill='#322B23')
    box(-524, -584, 524, -548, 8, P('#453C31', a))
    for px in (-470, -250, 250, 470):
        box(px - 14, -548, px + 14, 0, 2, P('#3D352B', a))
    mh = nrows * 104 + (nrows - 1) * 12 + 56
    my1 = -226
    my0 = my1 - mh
    if nrows == 1:
        for px in (-360, -120, 120, 360):
            box(px - 50, -520, px + 50, -450, 6, P(LCD, a))
            box(px - 50, -520, px + 50, -450, 6, P(CREAM, 0.07 * lit * a))
    # marquee
    soft(c, X(-590), Y(my0), 1180 * s, mh * s, 24 * s, a)
    box(-590, my0, 590, my1, 24, P('#4A4034', a))
    c.drawRoundRect(skia.Rect.MakeLTRB(X(-590) + 1, Y(my0) + 1, X(590) - 1, Y(my1) - 1), 24 * s, 24 * s, P(EDGE, 0.14 * a, stroke=2))
    if lit > 0.5:
        bulbs(c, X(-572), Y(my0 + 18), 1144 * s, (mh - 36) * s, a, t, step=44 * max(s, 0.6), r=6 * max(s, 0.6))
    else:
        per = [(X(-572) + i * 44 * s, Y(my0 + 18)) for i in range(27)] + [(X(-572) + i * 44 * s, Y(my1 - 18)) for i in range(27)]
        for (px, py) in per:
            c.drawCircle(px, py, 6 * max(s, 0.6), P(mix(A(), INK, 0.7), a))
    wins = []
    for r in range(nrows):
        y0 = my0 + 28 + r * 116
        c.drawRoundRect(skia.Rect.MakeLTRB(X(-540), Y(y0), X(540), Y(y0 + 104)), 12 * s, 12 * s, P(LCD, a))
        wins.append((X(-540), Y(y0), 1080 * s, 104 * s))
    # doors
    for i, bx in enumerate((-300, 0, 300)):
        box(bx - 126, -196, bx + 126, 0, 8, P(LCD, a))
        box(bx - 126, -196, bx + 126, 0, 8, P(CREAM, 0.06 * lit * a))
        if bays and bays[i] > 0:
            box(bx - 126, -196, bx + 126, 0, 8, P(A(), 0.92 * bays[i] * a))
        c.drawRect(skia.Rect.MakeLTRB(X(bx) - 2, Y(-196), X(bx) + 2, gy), P(PAN, a))
        for hx in (-16, 12):
            box(bx + hx, -120, bx + hx + 4, -70, 2, P(EDGE, 0.4 * a))
    return wins


def win_rows(c, t, wins, rows, a, s=1.0):
    """figures in the marquee's windows. rows: [(phases [(label, ta, tb, v0, v1, fmt)], accent)]"""
    for (x, y, w, h), (phs, acc) in zip(wins, rows):
        cur = None
        for p_ in phs:
            if t >= p_[1] - 0.35:
                cur = p_
        if cur is None:
            continue
        lab, ta, tb, v0, v1, fmt = cur
        ra = eo(pr(t, ta - 0.35, 0.4))
        label(c, lab, x + 34 * s, y + h / 2 + 12 * s, 34 * s, 0.72 * a * ra, CREAM, 'l', F5)
        if t >= ta - 0.02:
            u = eo(pr(t, ta, max(tb - ta, 0.01)))
            sz = fit(fmt(v1), 84 * s, w - 80 * s - tw(lab, F5, 34 * s), 40) * settle(t, tb)
            if acc:
                lit_text(c, fmt(lerp(v0, v1, u)), x + w - 34 * s, y + h / 2 + sz * 0.36, sz, a)
            else:
                tnum(c, fmt(lerp(v0, v1, u)), x + w - 34 * s, y + h / 2 + sz * 0.36, sz, CREAM, a)


def building_scene(t0, rows, bay=None, tags=(), dark=None, head=None, lines=(), caps=(), gy=850, name='building'):
    """one theater front; rows: the marquee's lit windows (R(...) from cin_draw). bay: (t, text) one of the three pairs
    of doors fills in the accent, with its label under the ground line. tags: [(t, ax, ay, lx, ly, text, align)] leaders.
    dark: (t_off, t_on) the lights go out and come back."""
    for (phs, acc) in rows:
        for (lab, ta, tb, v0, v1, fmt) in phs:
            cue_count(ta, tb, v0, v1)
    if bay:
        cue('land', bay[0])
    for i, tg in enumerate(tags):
        cue('lift', tg[0], 64 + 2 * i)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        lit = 1.0
        if dark:
            lit = 1 - eo(pr(t, dark[0], 0.5)) + (eo(pr(t, dark[1], 0.6)) if dark[1] else 0)
        ub = eo(pr(t, bay[0], 0.6)) if bay else 0.0
        wins = theater(c, W / 2, gy + 14 * (1 - a), 1.0, a, t, len(rows), lit, (ub, 0, 0) if bay else None)
        win_rows(c, t, wins, rows, a * (0.25 + 0.75 * lit))
        if bay and ub > 0:
            x0, x1 = W / 2 - 300 - 126, W / 2 - 300 + 126
            c.drawRoundRect(skia.Rect.MakeXYWH(x0, gy + 24, (x1 - x0) * ub, 5), 2, 2, P(AT(), 0.85 * ub))
            label(c, bay[1], (x0 + x1) / 2, gy + 68, 36, ub, AT(), 'c', F6)
        for (tt, ax, ay, lx, ly, txt, al) in tags:
            leader(c, ax, ay, lx, ly, txt, eo(pr(t, tt, 0.45)), al, 40)
        swap_line(c, t, lines, 978 if bay else 960)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


def twofronts_scene(t0, names, left, right, head=None, lines=(), caps=(), gy=740, weight=None):
    """two theater fronts side by side, the company's name in plain letters on each marquee; under each, a figure that
    changes. left / right: [(label, ta, tb, v0, v1, fmt, accent?)]"""
    xs = (500, 1420)
    S_ = 0.62
    for side in (left, right):
        for p_ in side:
            cue_count(p_[1], p_[2], p_[3], p_[4])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for cx, nm, phs in zip(xs, names, (left, right)):
            wins = theater(c, cx, gy, S_, a, t, 1, 1.0)
            x, y, w, h = wins[0]
            text(c, nm, cx, y + h / 2 + 15, F7, 44, AT(), 'c', a, track=4)
            cur = None
            for p_ in phs:
                if t >= p_[1] - 0.35:
                    cur = p_
            if cur is None:
                continue
            lab, ta, tb, v0, v1, fmt = cur[:6]
            acc = len(cur) > 6 and cur[6]
            ra = eo(pr(t, ta - 0.35, 0.4))
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                wv = tnum(None, fmt(v1), 0, 0, 120, CREAM)
                tnum(c, fmt(lerp(v0, v1, u)), cx + wv / 2, gy + 142, 120 * settle(t, tb), AT() if acc else CREAM, a, acc_units=not acc)
            label(c, lab, cx, gy + 200, 38, 0.8 * a * ra, CREAM, 'c', F4)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'twofronts'
    return fn


def mini_front(c, x, y, s, a, lit=0.0, mark=0.0, solo=0.0):
    """a small theater front standing on (x, y): the facade, the blade sign, the lit marquee over the doors"""
    body = mix('#40382E', '#6E6454', lit)
    mq = mix(mix(mix('#57503F', CREAM, lit), A(), mark), '#FFFFFF', solo)
    al = a * (0.55 + 0.45 * max(lit, mark))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 4 * s, y - 84 * s, 8 * s, 24 * s), 2 * s, 2 * s, P(mq, al * 0.9))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 38 * s, y - 64 * s, 76 * s, 64 * s), 4 * s, 4 * s, P(body, al))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 38 * s, y - 64 * s, 76 * s, 7 * s), 3 * s, 3 * s, P('#000000', 0.2 * al))
    if solo > 0 or (lit > 0 and mark < 1):
        g = P('#FFFFFF' if solo > 0 else CREAM, (0.5 * solo + 0.2 * lit * (1 - mark)) * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 7 * s))
        c.drawRect(skia.Rect.MakeXYWH(x - 30 * s, y - 46 * s, 60 * s, 18 * s), g)
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 31 * s, y - 45 * s, 62 * s, 16 * s), 3 * s, 3 * s, P(mq, al))
    for dx in (-22, -4, 14):
        c.drawRect(skia.Rect.MakeXYWH(x + dx * s, y - 20 * s, 9 * s, 20 * s), P(LCD, a * 0.9))


def fronts_scene(t0, total, steps, cols=10, scale=1.0, head=None, counter=None, legend=None, lines=(), caps=(), name='fronts'):
    """rows of small theater fronts. steps: [(t, kind, n)] 'lit' the first n light in a wave; 'mark' the first n turn to
    the accent; 'solo' the first n turn white (inside the marked ones); 'dim' the last n go dark; counter beside the heading."""
    cw, ch = 96, 112
    scale = min(scale, 1720 / (cols * cw))
    rows = math.ceil(total / cols)
    CW, CH = cw * scale, ch * scale
    X0 = W / 2 - cols * CW / 2 + CW / 2
    Y0 = 560 - rows * CH / 2 + CH - 6
    for (ts, kind, n_) in steps:
        if ts > t0 - 1:
            cue('roll', ts, ts + 0.9)
    for p_ in (counter or []):
        cue_count(p_[0], p_[1], p_[2], p_[3])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        hy = min(Y0 - CH - 30, 250)
        if head:
            ha = eo(pr(t, head[1], 0.45))
            if counter and t >= counter[0][0] - 0.1:
                s, sfull, tb = fig_value(counter, t)
                wv = tnum(None, sfull, 0, 0, 72, CREAM)
                wl = tw(head[0], F4, 38)
                x = W / 2 - (wl + 26 + wv) / 2
                label(c, head[0], x, hy, 38, ha * 0.78, CREAM, 'l', F4)
                tnum(c, s, x + wl + 26 + wv, hy + 9, 72 * settle(t, tb), AT(), ha)
            else:
                label(c, head[0], W / 2, hy, 38, ha * 0.78, CREAM, 'c', F4)
        st = dict(lit=0, mark=0, solo=0, dim=0)
        tl_ = dict(lit=None, mark=None, solo=None, dim=None)
        for ts, kind, n_ in steps:
            if t >= ts:
                st[kind] = n_; tl_[kind] = ts
        for i in range(total):
            r, k = divmod(i, cols)
            lit = eo(pr(t, tl_['lit'] + 0.9 * (k + r * 0.6) / cols, 0.5)) if (tl_['lit'] is not None and i < st['lit']) else 0.0
            mk = eo(pr(t, tl_['mark'] + 0.8 * i / max(st['mark'], 1), 0.4)) if (tl_['mark'] is not None and i < st['mark']) else 0.0
            so = eo(pr(t, tl_['solo'] + 0.7 * i / max(st['solo'], 1), 0.4)) if (tl_['solo'] is not None and i < st['solo']) else 0.0
            if tl_['dim'] is not None and i >= total - st['dim']:
                lit *= 1 - eo(pr(t, tl_['dim'] + 0.9 * (total - 1 - i) / max(st['dim'], 1), 0.5))
            if tl_['mark'] is not None and i >= st['mark']:
                lit *= 1 - 0.8 * eo(pr(t, tl_['mark'], 0.6))
            mini_front(c, X0 + k * CW, Y0 + r * CH, scale, a, lit, mk, so)
        yb = Y0 + (rows - 1) * CH
        if legend:
            label(c, legend, W / 2, yb + 56, 30, a * 0.55, CREAM, 'c', F5)
        swap_line(c, t, lines, yb + (124 if legend else 96))
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a strip of film as a run of years ----------
def film_band(c, x0, x1, y, h, a, off=0.0, hole=(30, 20), pitch=58, margin=44):
    """a length of film: the band and its two rows of sprocket holes"""
    soft(c, x0, y, x1 - x0, h, 4, a)
    c.drawRect(skia.Rect.MakeLTRB(x0, y, x1, y + h), P(FILM, a))
    c.drawRect(skia.Rect.MakeLTRB(x0, y, x1, y + 2), P(EDGE, 0.16 * a))
    c.drawRect(skia.Rect.MakeLTRB(x0, y + h - 2, x1, y + h), P(EDGE, 0.10 * a))
    k0 = int((x0 - off) // pitch) - 1
    xx = off + k0 * pitch
    c.save()
    c.clipRect(skia.Rect.MakeLTRB(x0, y, x1, y + h))
    while xx < x1 + pitch:
        for yy in (y + (margin - hole[1]) / 2, y + h - (margin + hole[1]) / 2):
            c.drawRoundRect(skia.Rect.MakeXYWH(xx, yy, hole[0], hole[1]), 5, 5, P('#0D0B09', a))
            c.drawRoundRect(skia.Rect.MakeXYWH(xx, yy, hole[0], hole[1]), 5, 5, P(EDGE, 0.10 * a, stroke=1.5))
        xx += pitch
    c.restore()


def strip_scene(t0, frames, cam, head=None, lines=(), caps=(), name='strip'):
    """frames: [text or ''] along a strip of film; cam: [(t, frame index, seconds)] which frame sits in the middle.
    A frame with a year lights when it reaches the middle."""
    PITCH, FW, FH = 520, 440, 270
    BY, BH = 330, 400
    for (tk, v, d) in cam[1:]:
        cue('roll', tk, tk + d)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        pos = cam[0][1]
        for (tk, target, dur) in cam[1:]:
            if t >= tk:
                pos = lerp(pos, target, eio(pr(t, tk, max(dur, 0.01))))
        off = W / 2 - pos * PITCH
        film_band(c, -20, W + 20, BY, BH, a, off % 58)
        for i, txt in enumerate(frames):
            cx = off + i * PITCH
            if cx < -FW or cx > W + FW:
                continue
            near = clamp(1 - abs(cx - W / 2) / 300)
            c.drawRoundRect(skia.Rect.MakeXYWH(cx - FW / 2, BY + (BH - FH) / 2, FW, FH), 10, 10, P(mix('#0D0B09', '#2A2620', near if txt else 0.0), a))
            c.drawRoundRect(skia.Rect.MakeXYWH(cx - FW / 2, BY + (BH - FH) / 2, FW, FH), 10, 10, P(EDGE, 0.12 * a, stroke=2))
            if txt:
                wv = tnum(None, txt, 0, 0, 170, CREAM)
                if near > 0.5:
                    lit_text(c, txt, cx + wv / 2, BY + BH / 2 + 60, 170, a * near)
                else:
                    tnum(c, txt, cx + wv / 2, BY + BH / 2 + 60, 170, CREAM, 0.35 * a, acc_units=False)
        c.drawRect(skia.Rect.MakeXYWH(0, BY - 30, 260, BH + 80), lin(0, 0, 260, 0, [(0, '#0F0D0B', 1.0), (1, '#0F0D0B', 0.0)], a))
        c.drawRect(skia.Rect.MakeXYWH(W - 260, BY - 30, 260, BH + 80), lin(W - 260, 0, W, 0, [(0, '#0F0D0B', 0.0), (1, '#0F0D0B', 1.0)], a))
        swap_line(c, t, lines, 860, 44)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the release window: three strips of film, a frame a day ----------
def days_scene(t0, t_cut=None, keep=17, total=90, fig=None, flines=(), weekends=None, head=None, lines=(), caps=(), name='days'):
    """90 frames in three strips of 30 (a frame for each day a film played only in theaters). t_cut: every frame after
    `keep` goes dark. fig: [(t_a, t_b, v0, v1, fmt)] the count of days above the strips; weekends: t the three weekends
    inside the 17 days are bracketed."""
    FW, PITCH = 40, 50
    X0 = W / 2 - 15 * PITCH
    YS = (430, 560, 690)
    BH = 104
    for p_ in (fig or []):
        cue_count(p_[0], p_[1], p_[2], p_[3])
    if t_cut is not None and t_cut > t0:
        cue('roll', t_cut, t_cut + 1.0)
    if weekends is not None:
        for i in range(3):
            cue('lift', weekends + 0.25 * i, 66 + 2 * i)
    cue_lines(lines); cue_lines(flines, 66)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        if fig and t >= fig[0][0] - 0.15:
            s, sfull, tb = fig_value(fig, t)
            fa = eo(pr(t, fig[0][0] - 0.15, 0.35))
            wv = tnum(None, sfull, 0, 0, 150, CREAM)
            xr = X0 + wv
            tnum(c, s, xr, 290, 150 * settle(t, tb), AT(), fa * a)
            for i, (tl, txt) in enumerate(flines):
                la = eo(pr(t, tl, 0.45))
                if i + 1 < len(flines):
                    la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.3))
                for j, part in enumerate(txt.split('|')):
                    label(c, part, xr + 36, 238 + j * 50, 42, 0.85 * la * a, CREAM, 'l', F4)
        for r, y in enumerate(YS):
            film_band(c, X0 - 26, X0 + 30 * PITCH + 16, y, BH, a, X0 + 4, hole=(16, 10), pitch=PITCH / 2, margin=22)
            for k in range(30):
                i = r * 30 + k
                on = 1.0
                if t_cut is not None and i >= keep:
                    on = 1 - eo(pr(t, t_cut + 0.9 * (total - 1 - i) / (total - keep), 0.4))
                kept = (t_cut is not None and i < keep)
                ua = eo(pr(t, t_cut, 0.5)) if kept else 0.0
                wk = 0.0
                if weekends is not None and kept and (i % 7) < 3:
                    wk = eo(pr(t, weekends + 0.25 * (i // 7), 0.4))
                colr = mix(mix('#57503F', A(), ua * 0.75 + 0.25 * wk * ua), '#FFF1C4', 0.0)
                al = a * (0.16 + 0.84 * on) * (1.0 if not kept else (0.62 + 0.38 * max(wk, 1 - eo(pr(t, weekends, 0.4)) if weekends is not None else 1)))
                c.drawRoundRect(skia.Rect.MakeXYWH(X0 + k * PITCH, y + 24, FW, BH - 48), 4, 4, P(colr, al))
        if weekends is not None:
            for wkd in range(3):
                wa = eo(pr(t, weekends + 0.25 * wkd, 0.4))
                xa = X0 + wkd * 7 * PITCH
                bracket(c, xa, xa + 2 * PITCH + FW, YS[0] - 22, f'weekend {wkd + 1}', wa * a, AT(), 30)
        swap_line(c, t, lines, 880, 42)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- block booking: a strapped stack of film cans ----------
def can(c, cx, y, w, h, a, hot=0.0):
    """a film can seen from the side, its top edge at y"""
    body = mix('#5A5348', A(), hot)
    soft(c, cx - w / 2, y, w, h, 10, a, 14, 10)
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w / 2, y + 12, w, h - 12), 10, 10, P(mix(body, INK, 0.35), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w / 2 - 8, y, w + 16, 22), 9, 9, P(body, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - w / 2 - 8, y, w + 16, 6), 3, 3, P('#FFFFFF', 0.16 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 110, y + 32, 220, h - 46), 5, 5, P(PAPER_T, (0.5 + 0.4 * hot) * a))


def bundle_scene(t0, t_one, t_rest, t_strap, t_name=None, name_text='block booking', one='the film the theater wanted',
                 rest='the films it had to take with it', head=None, lines=(), caps=()):
    """five cans of film strapped together: the one on top in the accent, the four under it bracketed"""
    CX, CW, CHh = 640, 560, 96
    Y0 = 300
    cue('lift', t_one, 64); cue('lift', t_rest, 67); cue('land', t_strap)
    if t_name:
        cue('land', t_name)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(CX - 420, Y0 + 5 * (CHh + 8), 840, 8), 4, 4, P(EDGE, 0.25 * a))
        u1 = eo(pr(t, t_one, 0.5))
        for i in range(4, -1, -1):
            drop = (1 - eo(pr(t, t0 + 0.08 * (4 - i), 0.45))) * -30
            can(c, CX, Y0 + i * (CHh + 8) + drop, CW, CHh, a, u1 if i == 0 else 0.0)
        us = eo(pr(t, t_strap, 0.6))
        if us > 0:
            hh = 5 * (CHh + 8) - 8
            for sx in (-170, 170):
                c.drawRect(skia.Rect.MakeXYWH(CX + sx - 17, Y0 - 6, 34, (hh + 6) * us), P('#0B0908', 0.92 * a))
                c.drawRect(skia.Rect.MakeXYWH(CX + sx - 17, Y0 - 6, 5, (hh + 6) * us), P(EDGE, 0.14 * a))
            if us > 0.95:
                for sx in (-170, 170):
                    c.drawRoundRect(skia.Rect.MakeXYWH(CX + sx - 26, Y0 + hh / 2 - 22, 52, 44), 6, 6, P('#8C8474', a))
        LX = CX + CW / 2 + 70
        if u1 > 0:
            c.drawLine(CX + CW / 2 + 16, Y0 + CHh / 2, LX - 14, Y0 + CHh / 2, P(AT(), 0.7 * u1, stroke=3))
            label(c, one, LX, Y0 + CHh / 2 + 14, 42, u1, AT(), 'l', F6)
        u2 = eo(pr(t, t_rest, 0.5))
        if u2 > 0:
            ya, yb = Y0 + CHh + 14, Y0 + 5 * (CHh + 8) - 14
            vbr(c, LX - 30, ya + (yb - ya) * (1 - u2) * 0, ya + (yb - ya) * u2, u2)
            label(c, rest, LX, (ya + yb) / 2 + 14, 42, u2 * 0.9, CREAM, 'l', F5)
        if t_name:
            un = eo(pr(t, t_name, 0.5))
            if un > 0:
                label(c, 'the trade’s name for it:', W / 2, 890, 36, 0.75 * un, CREAM, 'c', F4)
                label(c, name_text, W / 2, 962, 64, un, AT(), 'c', F7)
        else:
            swap_line(c, t, lines, 930)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'bundle'
    return fn


# ---------- rolls of tickets ----------
def rolls_scene(t0, rows, vmax, head=None, lines=(), caps=()):
    """rows: [(year label, t_a, t_b, value, fmt, accent?)] a roll of tickets paid out to a length that is the count"""
    n = len(rows)
    RX, LMAX, TH = 430, 960, 84
    YS = [330 + i * 200 for i in range(n)]
    for r in rows:
        cue('roll', r[1], r[2])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for (lab, ta, tb, v, fmt, *acc), cy in zip(rows, YS):
            ra = eo(pr(t, ta - 0.6, 0.45))
            if ra <= 0:
                continue
            hot = bool(acc and acc[0])
            u = eo(pr(t, ta, tb - ta))
            Lh = LMAX * v / vmax * u
            colr = A() if hot else PAPER_T
            if Lh > 4:
                soft(c, RX, cy - 62, Lh, TH, 6, a * ra, 14, 10)
                c.save()
                c.clipRect(skia.Rect.MakeLTRB(RX, cy - 62, RX + Lh, cy - 62 + TH))
                c.drawRect(skia.Rect.MakeLTRB(RX, cy - 62, RX + Lh, cy - 62 + TH), P(colr, a * ra))
                xx = RX + 70
                while xx < RX + Lh + 96:
                    c.drawCircle(xx, cy - 62, 9, P('#14110E', a))
                    c.drawCircle(xx, cy - 62 + TH, 9, P('#14110E', a))
                    d = P(INK, 0.3 * a, stroke=2)
                    d.setPathEffect(skia.DashPathEffect.Make([6, 6], 0))
                    c.drawLine(xx, cy - 50, xx, cy + 10, d)
                    c.drawRoundRect(skia.Rect.MakeXYWH(xx - 76, cy - 44, 56, 48), 4, 4, P(INK, 0.18 * a, stroke=2))
                    xx += 96
                c.restore()
            # the roll
            soft(c, RX - 70, cy - 70, 140, 140, 70, a * ra, 16, 12)
            c.drawCircle(RX, cy, 70, P(mix(colr, INK, 0.12), a * ra))
            for rr in (58, 46, 34):
                c.drawCircle(RX, cy, rr, P(INK, 0.16 * a * ra, stroke=2))
            c.drawCircle(RX, cy, 22, P('#14110E', a * ra))
            c.drawCircle(RX, cy, 22, P(EDGE, 0.2 * a * ra, stroke=2))
            label(c, lab, RX - 110, cy + 16, 48, 0.85 * a * ra, AT() if hot else CREAM, 'r', F6)
            if t >= ta - 0.02:
                wv = tnum(None, fmt(v), 0, 0, 92, CREAM)
                tnum(c, fmt(v * u), RX + Lh + 40 + wv, cy - 20 + 34, 92 * settle(t, tb), AT() if hot else CREAM, a, acc_units=not hot)
        swap_line(c, t, lines, YS[-1] + 150)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'rolls'
    return fn


# ---------- the projector and its beam ----------
def projector_scene(t0, phases, big=None, head=None, lines=(), caps=()):
    """a digital cinema projector throwing its beam on a screen seen edge-on; the price shows in the window on its side.
    phases: [(t_a, t_b, v0, v1, fmt)]; big: t the screen grows to the biggest size"""
    for p_ in phases:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    if big:
        cue('roll', big, big + 0.9)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        ub = eio(pr(t, big, 0.9)) if big else 0.0
        hs = lerp(170, 300, ub)
        MY = 540
        SXs = 1640
        # beam
        bp = mkpath([(1052, MY - 36), (SXs, MY - hs), (SXs, MY + hs), (1052, MY + 36)], True)
        c.drawPath(bp, lin(1052, 0, SXs, 0, [(0, A(), 0.42), (1, A(), 0.10)], a))
        # the screen, edge-on
        glow(c, SXs - 30, MY - hs, 30, 2 * hs, 0.3 * a, A(), 26)
        panel(c, SXs, MY - hs - 14, 30, 2 * hs + 28, 8, a, fill='#D8D0C0')
        label(c, 'the screen', SXs + 15, MY - hs - 44, 34, 0.7 * a, CREAM, 'c', F4)
        # stand
        c.drawRoundRect(skia.Rect.MakeXYWH(380, 868, 1340, 7), 3, 3, P(EDGE, 0.25 * a))
        panel(c, 500, 700, 220, 150, 8, a, fill=PAN2)
        panel(c, 420, 846, 380, 24, 8, a, fill=PAN2, shadow=False)
        # lamp house and body
        panel(c, 330, 316, 380, 80, 16, a, fill=PAN2)
        for i in range(7):
            c.drawRoundRect(skia.Rect.MakeXYWH(366 + i * 46, 338, 26, 36), 5, 5, P(LCD, a))
        panel(c, 290, 380, 640, 330, 26, a)
        glass(c, 330, 428, 560, 200, 16, a)
        c.drawCircle(350, 668, 9, P(A(), a))
        for i in range(3):
            c.drawRoundRect(skia.Rect.MakeXYWH(790 + i * 36, 656, 24, 24), 6, 6, P(PAN2, a))
        # lens
        panel(c, 930, 470, 96, 140, 12, a, fill=PAN2)
        panel(c, 1022, 452, 34, 176, 10, a, fill='#4A4238', shadow=False)
        c.drawRoundRect(skia.Rect.MakeXYWH(1048, 486, 8, 108), 4, 4, P(AT(), a))
        if t >= phases[0][0] - 0.15:
            s, sfull, tb = fig_value(phases, t)
            fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
            sz = fit(sfull, 118, 500) * settle(t, tb)
            wv = tnum(None, sfull, 0, 0, sz, CREAM)
            lit_text(c, s, 610 + wv / 2, 528 + sz * 0.36, sz, fa * a)
        swap_line(c, t, lines, 950)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'projector'
    return fn


# ---------- the membership card ----------
def card_scene(t0, phases, flabel, t_fifth=None, fifth='', head=None, lines=(), caps=()):
    """a monthly membership card (no brand marks) with a lit window that counts its members; under it five seats,
    one of them taken: the members' share of the audience"""
    CX, CY, CW_, CH_ = W / 2 - 430, 170, 860, 470
    for p_ in phases:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    if t_fifth:
        cue('land', t_fifth)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        panel(c, CX, CY + dy, CW_, CH_, 36, a, fill=PAN2)
        c.save()
        rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(CX, CY + dy, CW_, CH_), 36, 36)
        c.clipRRect(rr, True)
        c.drawRect(skia.Rect.MakeXYWH(CX, CY + dy, CW_, 96), P(A(), a))
        c.restore()
        text(c, 'MONTHLY MOVIE MEMBERSHIP', CX + 56, CY + 62 + dy, F7, 32, Hs.ON_ACC, 'l', 0.9 * a, track=4)
        glass(c, CX + 50, CY + 140 + dy, CW_ - 100, 190, 16, a)
        label(c, flabel, CX + 86, CY + 247 + dy, 36, 0.72 * a, CREAM, 'l', F5)
        if t >= phases[0][0] - 0.02:
            s, sfull, tb = fig_value(phases, t)
            sz = 124 * settle(t, tb)
            lit_text(c, s, CX + CW_ - 90, CY + 235 + dy + sz * 0.36, sz, a)
        for i in range(4):
            for j in range(4):
                c.drawCircle(CX + 70 + i * 120 + j * 22, CY + 400 + dy, 7, P(CREAM, 0.35 * a))
        label(c, 'member', CX + CW_ - 60, CY + 410 + dy, 30, 0.5 * a, CREAM, 'r', F5)
        if t_fifth:
            uf = eo(pr(t, t_fifth - 0.5, 0.45))
            for i in range(5):
                on = eo(pr(t, t_fifth, 0.5)) if i == 0 else 0.0
                seat(c, W / 2 + (i - 2) * 130, 800, 3.0, a * uf, on, on)
            xa = W / 2 - 2 * 130 - 57
            ub = eo(pr(t, t_fifth, 0.5))
            if ub > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(xa, 826, 114 * ub, 5), 2, 2, P(AT(), 0.85 * ub))
                label(c, fifth, W / 2, 900, 40, ub, AT(), 'c', F6)
        swap_line(c, t, lines, 968)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'card'
    return fn


# ---------- the marquee's letter board ----------
def letterboard_scene(t0, rows, head=None, lines=(), caps=(), title='NOW SHOWING'):
    """a marquee with a lit white letter board: rows [(t, left text, right text)] set between its rails"""
    X, Y, BW, RH = 360, 250, 1200, 112
    n = len(rows)
    BH = 96 + n * RH + 24
    for i, r in enumerate(rows):
        cue('lift', r[0], 62 + 2 * i)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        panel(c, X - 50, Y - 50 + dy, BW + 100, BH + 100, 40, a, fill=PAN2)
        bulbs(c, X - 25, Y - 25 + dy, BW + 50, BH + 50, a, t)
        glow(c, X + 40, Y + 40 + dy, BW - 80, BH - 80, 0.22 * a, CREAM, 40)
        c.drawRoundRect(skia.Rect.MakeXYWH(X, Y + dy, BW, BH), 10, 10, P('#EFE8DA', a))
        text(c, title, W / 2, Y + 66 + dy, F7, 44, INK, 'c', 0.85 * a, track=8)
        for i in range(n + 1):
            yy = Y + 96 + i * RH + dy
            c.drawRect(skia.Rect.MakeXYWH(X + 30, yy - 2, BW - 60, 4), P(INK, 0.28 * a))
        for i, (tr, lt, rt) in enumerate(rows):
            ra = eo(pr(t, tr, 0.4))
            yy = Y + 96 + i * RH + RH / 2 + 22 + dy
            text(c, lt, X + 64, yy, F7, 60, INK, 'l', ra * a, track=3)
            text(c, rt, X + BW - 64, yy, F7, 60, INK, 'r', ra * a, track=3)
        c.drawRoundRect(skia.Rect.MakeXYWH(X - 30, Y + BH + 50 + dy, BW + 60, 20), 8, 8, P(PAN, a))
        swap_line(c, t, lines, Y + BH + 150)
        tail(c, t, caps, None, 1040)
    fn.__name__ = 'letterboard'
    return fn
