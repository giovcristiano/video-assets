"""Drawings for the movie theater film, third set (the extension, chapters k to r): the booking sheet on its clipboard
beside the ticket, the house nut cut out of a week's ticket sales, the pre-show running before the time on the ticket,
the screen with its blank ad slot over the seats, the monthly pass pouring out tickets, the share certificates, the
release strip with the television at home, the shelf of film cans, the row of seats refitted with recliners, the staff
rota, the pay stub, the 35 mm projector swapped for a digital one with its price tag filling with print-fee tokens, the
drive-in screen in its field. Same rules as cin_draw.py: solid panels, labels in clear space, no logos, no people."""
import math, random
import skia
import house as Hs
from house import *
from nt_kit import *
from cin_draw import SFX, cue, cue_count, cue_lines, soft, glow, vbr, cur_text, keyval, draw_ticket, ticket_path, seat, draw_screen, seat_order, PAPER_T, POP1
from cin_draw2 import theater, film_band, bulbs, FILM

GREY_T = '#7D7568'


def fade_in(t, t0, d=0.45):
    return eo(pr(t, t0, d))


def lit_panel(c, t, x, y, w, rows, a, rh=170, size=96, gap=20):
    """a panel of lit windows, the label on top and the figure under it, right-aligned (for narrow side panels).
    rows: R(...) rows from cin_draw: ([(label, ta, tb, v0, v1, fmt)], accent)"""
    n = len(rows)
    ph = 44 + n * (rh + gap) + 24
    panel(c, x, y, w, ph, 28, a)
    yy = y + 44
    for (phs, acc) in rows:
        glass(c, x + 34, yy, w - 68, rh, 16, a)
        cur = None
        for p_ in phs:
            if t >= p_[1] - 0.35:
                cur = p_
        if cur is not None:
            lab, ta, tb, v0, v1, fmt = cur
            ra = eo(pr(t, ta - 0.35, 0.4))
            for j, part in enumerate(lab.split('|')):
                label(c, part, x + 64, yy + 46 + j * 36, 30, 0.72 * a * ra, CREAM, 'l', F5)
            if t >= ta - 0.02:
                u = eo(pr(t, ta, max(tb - ta, 0.01)))
                sz = fit(fmt(v1), size, w - 128) * settle(t, tb)
                base = yy + rh - 26
                if acc:
                    lit_text(c, fmt(lerp(v0, v1, u)), x + w - 64, base, sz, a)
                else:
                    tnum(c, fmt(lerp(v0, v1, u)), x + w - 64, base, sz, CREAM, a)
        yy += rh + gap
    return ph


def cue_rows(rows):
    for (phs, acc) in rows:
        for (lab, ta, tb, v0, v1, fmt) in phs:
            cue_count(ta, tb, v0, v1)


def phase_fig(c, t, phases, x, base, size, a, align='c', accent=True, flines=(), fy=None, fsize=36):
    """a figure from phases [(ta, tb, v0, v1, fmt)], centred on x (or right-aligned at x), with swapping small lines under"""
    if not phases or t < phases[0][0] - 0.15:
        return
    s, sfull, tb = fig_value(phases, t)
    fa = eo(pr(t, phases[0][0] - 0.15, 0.35)) * a
    sz = size * settle(t, tb)
    wv = tnum(None, sfull, 0, 0, size, CREAM)
    xr = x + wv / 2 if align == 'c' else x
    if accent:
        lit_text(c, s, xr, base, sz, fa)
    else:
        tnum(c, s, xr, base, sz, CREAM, fa)
    for i, (tl, txt) in enumerate(flines):
        la = eo(pr(t, tl, 0.45))
        if i + 1 < len(flines):
            la *= 1 - eo(pr(t, flines[i + 1][0] - 0.1, 0.3))
        if la > 0:
            for j, part in enumerate(txt.split('|')):
                label(c, part, x if align == 'c' else x - wv / 2, (fy or base + 56) + j * (fsize + 8), fsize, 0.82 * la * a, CREAM, 'c', F4)


# ---------- the booking sheet on its clipboard, beside the ticket ----------
def clipboard(c, x, y, w, h, a):
    panel(c, x, y, w, h, 26, a, fill=PAN2)
    soft(c, x + 40, y + 50, w - 80, h - 90, 8, a, 18, 10)
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 40, y + 50, w - 80, h - 90), 6, 6, P(PAPER_T, a))
    cx = x + w / 2
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 120, y - 22, 240, 64), 14, 14, P('#8C8474', a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 120, y - 22, 240, 12), 6, 6, P('#FFFFFF', 0.18 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 60, y + 4, 120, 26), 10, 10, P('#5E574B', a))


def booking_scene(t0, keys, hl, methods, fig=None, head=None, lines=(), weeks=4, name='booking'):
    """keys: [(t, [theater share % for each week], visible 0..1)] the bars on the sheet (the theater's part on the left,
    the studio's on the right, as on the ticket). hl: [(t, week index)] the week the ticket beside it is torn for.
    methods: [(t, text)] the name of the terms in the stamp at the top of the sheet. fig: [(t, big, small)] under the ticket."""
    BX, BY, BW, BH = 210, 170, 800, 780
    TX, TY, TL, TH = 1150, 500, 560, 180
    RX0, RX1 = BX + 210, BX + BW - 80
    for (tk, _, _) in keys[1:]:
        cue('roll', tk, tk + 0.8)
    for (tk, _) in hl:
        cue('lift', tk, 66)
    for (tk, _) in methods:
        cue('land', tk)
    for f in (fig or []):
        cue('land', f[0])
    cue_lines(lines)

    def shares(t):
        cur, vis = list(keys[0][1]), keys[0][2]
        for (tk, tgt, v) in keys[1:]:
            if t >= tk:
                u = eio(pr(t, tk, 0.8))
                cur = [lerp(p, q, u) for p, q in zip(cur, tgt)]
                vis = lerp(vis, v, u)
        return cur, vis

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        clipboard(c, BX, BY + dy, BW, BH, a)
        px = BX + 70
        text(c, 'BOOKING SHEET', px, BY + 130 + dy, F7, 38, INK, 'l', 0.9 * a, track=4)
        text(c, 'one film, one theater', px, BY + 172 + dy, F4, 28, INK, 'l', 0.6 * a)
        m, ma = cur_text(methods, t)
        if m:
            mw = tw(m, F7, 26, 3) + 40
            c.drawRoundRect(skia.Rect.MakeXYWH(BX + BW - 70 - mw, BY + 96 + dy, mw, 48), 8, 8, P(A(), ma * a))
            text(c, m, BX + BW - 70 - mw / 2, BY + 129 + dy, F7, 26, Hs.ON_ACC, 'c', ma * a, track=3)
        text(c, 'the theater', RX0, BY + 236 + dy, F5, 24, INK, 'l', 0.6 * a)
        text(c, 'the studio', RX1, BY + 236 + dy, F5, 24, INK, 'r', 0.6 * a)
        sh, vis = shares(t)
        cur_w = None
        for (tk, i) in hl:
            if t >= tk:
                cur_w = (i, tk)
        for i in range(weeks):
            ry = BY + 262 + i * 104 + dy
            if cur_w and cur_w[0] == i:
                c.drawRoundRect(skia.Rect.MakeXYWH(BX + 52, ry - 10, BW - 104, 82), 10, 10, P(A(), 0.22 * a * fade_in(t, cur_w[1], 0.35)))
            text(c, f'WEEK {i + 1}', px, ry + 44, F7, 28, INK, 'l', 0.85 * a, track=2)
            c.drawRoundRect(skia.Rect.MakeXYWH(RX0, ry, RX1 - RX0, 62), 8, 8, P(INK, 0.10 * a))
            if vis > 0.01:
                xs = RX0 + (RX1 - RX0) * sh[i] / 100
                c.save()
                c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(RX0, ry, RX1 - RX0, 62), 8, 8), True)
                c.drawRect(skia.Rect.MakeLTRB(RX0, ry, xs, ry + 62), P(A(), vis * a))
                c.drawRect(skia.Rect.MakeLTRB(xs, ry, RX1, ry + 62), P('#4A4238', 0.9 * vis * a))
                c.drawRect(skia.Rect.MakeLTRB(xs - 2, ry, xs + 2, ry + 62), P(PAPER_T, vis * a))
                c.restore()
            else:
                d = P(INK, 0.35 * a, stroke=2.5)
                d.setPathEffect(skia.DashPathEffect.Make([10, 8], 0))
                c.drawRoundRect(skia.Rect.MakeXYWH(RX0 + 2, ry + 2, RX1 - RX0 - 4, 58), 8, 8, d)
        text(c, 'an illustration', RX1, BY + BH - 62 + dy, F4, 24, INK, 'r', 0.5 * a)
        # the ticket, torn for the highlighted week
        if cur_w:
            ua = fade_in(t, hl[0][0], 0.5)
            i = cur_w[0]
            xs = TX + TL * sh[i] / 100
            dxL, dxR = draw_ticket(c, TX, TY + dy, TL, TH, a * ua, xs, 26, A(), mix(PAPER_T, GREY_T, 0.85), 0.0, True, 0.9)
            label(c, f'WEEK {i + 1}', TX + TL / 2, TY - 150 + dy, 40, a * ua, CREAM, 'c', F6)
            by = TY - 34 + dy
            c.drawRoundRect(skia.Rect.MakeXYWH(TX + dxL + 8, by, max(xs - TX - 20, 2), 5), 2, 2, P(AT(), 0.85 * ua * a))
            c.drawRoundRect(skia.Rect.MakeXYWH(xs + dxR + 12, by, max(TX + TL - xs - 20, 2), 5), 2, 2, P(CREAM, 0.8 * ua * a))
            label(c, 'the theater', (TX + xs) / 2 + dxL, by - 22, 32, ua * a, AT(), 'c', F5)
            label(c, 'the studio', (xs + TX + TL) / 2 + dxR, by - 22, 32, ua * a * 0.9, CREAM, 'c', F5)
        if fig:
            for i, (tf, big, small) in enumerate(fig):
                fa = fade_in(t, tf, 0.45)
                if i + 1 < len(fig):
                    fa *= 1 - fade_in(t, fig[i + 1][0] - 0.1, 0.3)
                if fa > 0:
                    label(c, big, TX + TL / 2, TY + TH + 150, 96 * settle(t, tf + 0.3), fa * a, AT(), 'c', F7)
                    for j, part in enumerate(small.split('|')):
                        label(c, part, TX + TL / 2, TY + TH + 206 + j * 44, 34, 0.8 * fa * a, CREAM, 'c', F4)
        swap_line(c, t, lines, 1004, 38)
    fn.__name__ = name
    return fn


# ---------- the house nut: a fixed sum cut off the week's ticket sales, then 90/10 ----------
def nut_scene(t0, t_nut, t_split, nf=0.3, whole=None, head=None, lines=(), name='housenut'):
    L, Hh, Y0 = 1380, 250, 470
    X0 = W / 2 - L / 2
    cue('paper', t_nut); cue('roll', t_split, t_split + 0.8); cue('lift', t_split + 0.5, 69)
    if whole:
        cue('land', whole[0])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        y0 = Y0 + dy
        draw_ticket(c, X0, y0, L, Hh, a)
        un, us = fade_in(t, t_nut, 0.7), eo(pr(t, t_split, 0.8))
        xn = X0 + L * nf
        x9 = xn + (X0 + L - xn) * 0.9
        c.save()
        c.clipPath(ticket_path(X0, y0, L, Hh, 34 * Hh / 300), skia.ClipOp.kIntersect, True)
        if un > 0:
            c.drawRect(skia.Rect.MakeLTRB(X0, y0, X0 + (xn - X0) * un, y0 + Hh), P(A(), 0.95 * a))
            c.drawRect(skia.Rect.MakeLTRB(xn - 2, y0, xn + 2, y0 + Hh), P(INKD, a * un))
        if us > 0:
            c.drawRect(skia.Rect.MakeLTRB(xn + 2, y0, xn + 2 + (x9 - xn) * us, y0 + Hh), P(GREY_T, 0.92 * a))
            c.drawRect(skia.Rect.MakeLTRB(x9, y0, X0 + L, y0 + Hh), P(A(), 0.95 * a * eo(pr(t, t_split + 0.5, 0.5))))
            c.drawRect(skia.Rect.MakeLTRB(x9 - 2, y0, x9 + 2, y0 + Hh), P(INKD, a * us))
        c.restore()
        by = y0 - 34
        if un > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 8, by, (xn - X0 - 16) * un, 5), 2, 2, P(AT(), 0.85 * un * a))
            label(c, 'the house nut', (X0 + xn) / 2, by - 72, 56, un * a, AT(), 'c', F7)
            label(c, 'a fixed sum for the theater', (X0 + xn) / 2, by - 24, 30, 0.9 * un * a, CREAM, 'c', F5)
        if us > 0:
            c.drawRoundRect(skia.Rect.MakeXYWH(xn + 10, by, (x9 - xn - 20) * us, 5), 2, 2, P(CREAM, 0.8 * us * a))
            label(c, '90%', (xn + x9) / 2, by - 72, 76 * settle(t, t_split + 0.8), us * a, CREAM, 'c', F7)
            label(c, 'of everything above it, to the studio', (xn + x9) / 2, by - 24, 30, 0.85 * us * a, CREAM, 'c', F5)
            u2 = eo(pr(t, t_split + 0.5, 0.5))
            xm = (x9 + X0 + L) / 2
            c.drawRoundRect(skia.Rect.MakeXYWH(x9 + 8, y0 + Hh + 30, (X0 + L - x9 - 16) * u2, 5), 2, 2, P(AT(), 0.85 * u2 * a))
            label(c, '10%', xm, y0 + Hh + 104, 64, u2 * a, AT(), 'c', F7)
            label(c, 'to the theater', xm - 30, y0 + Hh + 148, 30, 0.9 * u2 * a, CREAM, 'c', F5)
        if whole:
            wa = fade_in(t, whole[0])
            if wa > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(X0 + 8, y0 + Hh + 30, (xn - X0) + (x9 - xn) - 24, 5), 2, 2, P(CREAM, 0.45 * wa * a))
                label(c, whole[1], X0 + 20, y0 + Hh + 84, 34, 0.78 * wa * a, CREAM, 'l', F4)
        swap_line(c, t, lines, 980)
    fn.__name__ = name
    return fn


# ---------- the pre-show: three parts before the time on the ticket ----------
def ad_slot(c, x, y, w, h, a, lit=1.0):
    d = P(CREAM, 0.45 * a, stroke=3)
    d.setPathEffect(skia.DashPathEffect.Make([16, 10], 0))
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 10, 10, d)
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 18, y + 16, 190, 34), 6, 6, P(A(), 0.85 * a * lit))
    text(c, 'ADVERTISEMENT', x + 113, y + 40, F7, 18, Hs.ON_ACC, 'c', a * lit, track=2)


def preshow_scene(t0, t_parts, t_each, t_post, t_ticket, head=None, lines=(), name='preshow_reel'):
    """the screen with its ad slot; under it the pre-show as a strip of three parts and the film after them; the time
    printed on the ticket marks where the film was due to start; t_post: part of the pre-show runs after that time"""
    SX, SY, SW, SH = 520, 150, 880, 260
    TY, TH = 640, 64
    segs = [(260, 560), (572, 872), (884, 1184)]
    FILMX = (1196, 1660)
    for i in range(3):
        cue('lift', t_parts + 0.3 * i, 64 + 2 * i)
    cue('soft', t_each, 70); cue('land', t_ticket); cue('roll', t_post, t_post + 0.9)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        draw_screen(c, SX, SY, SW, SH, a, 0.85)
        ad_slot(c, SX + 60, SY + 50, SW - 120, SH - 100, a)
        cols = (A(), mix(A(), INK, 0.22), mix(A(), INK, 0.42))
        for i, (x0, x1) in enumerate(segs):
            u = eo(pr(t, t_parts + 0.3 * i, 0.5))
            c.drawRoundRect(skia.Rect.MakeXYWH(x0, TY, x1 - x0, TH), 8, 8, P(PAN2, a))
            if u > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(x0, TY, (x1 - x0) * u, TH), 8, 8, P(cols[i], a))
        film_band(c, FILMX[0], FILMX[1], TY - 8, TH + 16, a * 0.9, FILMX[0], hole=(14, 9), pitch=30, margin=20)
        label(c, 'the film', (FILMX[0] + FILMX[1]) / 2, TY - 30, 34, 0.8 * a, CREAM, 'c', F5)
        ue = fade_in(t, t_each)
        if ue > 0:
            bracket(c, segs[0][0] + 6, segs[2][1] - 6, TY - 30, 'three parts, each about 4 to 10 minutes', ue * a, AT(), 34)
        # the time printed on the ticket
        ut = fade_in(t, t_ticket)
        if ut > 0:
            up = eio(pr(t, t_post, 0.9))
            xm = lerp(1190, 1010, up)
            c.drawRoundRect(skia.Rect.MakeXYWH(xm - 3, TY - 16, 6, TH + 120), 3, 3, P(CREAM, 0.9 * ut * a))
            draw_ticket(c, xm - 90, TY + TH + 110, 180, 60, ut * a, prints=False)
            label(c, 'the time printed on your ticket', xm, TY + TH + 232, 34, ut * a, CREAM, 'c', F6)
            if up > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(xm + 6, TY + TH + 14, 1184 - xm - 12, 6), 3, 3, P(AT(), up * a))
        swap_line(c, t, lines, 1004, 38)
    fn.__name__ = name
    return fn


# ---------- the screen with a blank ad slot, over the seats ----------
def adslot_scene(t0, phases, flines=(), people=None, empty=None, head=None, lines=(), name='adslot'):
    """phases: [(ta, tb, v0, v1, fmt)] the figure lit in the ad slot; people: (t_a, t_b, fraction of seats taken);
    empty: (t, fraction left) seats empty again"""
    SX, SY, SW, SH = 360, 140, 1200, 340
    rows, cols, PX, PY, Y0 = 6, 26, 44, 50, 600
    order = seat_order(rows, cols, 7)
    rank = {rk: i for i, rk in enumerate(order)}
    N = rows * cols
    for p_ in phases:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    if people:
        cue('roll', people[0], people[1])
    if empty:
        cue('roll', empty[0], empty[0] + 1.0)
    cue_lines(lines); cue_lines(flines, 66)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        draw_screen(c, SX, SY, SW, SH, a)
        ad_slot(c, SX + 70, SY + 40, SW - 140, SH - 80, a)
        phase_fig(c, t, phases, W / 2, SY + SH / 2 + 46, 140, a, flines=flines, fy=SY + SH - 64, fsize=34)
        n_on = 0
        if people:
            n_on = int(round(N * people[2]))
        n_left = N
        if empty:
            n_left = int(round(n_on * (1 - (1 - empty[1]) * eo(pr(t, empty[0], 1.0)))))
        for r in range(rows):
            for k in range(cols):
                x = W / 2 + (k - (cols - 1) / 2) * PX + (18 if k >= cols / 2 else -18)
                y = Y0 + r * PY
                i = rank[(r, k)]
                on = 0.0
                if people and i < n_on:
                    on = eo(pr(t, people[0] + (people[1] - people[0]) * i / max(n_on, 1), 0.35))
                    if empty and i >= n_left:
                        on *= 0.0
                seat(c, x, y, 1.0, a, on, on)
        swap_line(c, t, lines, Y0 + (rows - 1) * PY + 90, 38)
    fn.__name__ = name
    return fn


# ---------- the monthly pass ----------
def pass_card(c, x, y, w, h, a, title, flabel, t, phases):
    panel(c, x, y, w, h, 34, a, fill=PAN2)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 34, 34), True)
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, 90), P(A(), a))
    c.restore()
    text(c, title, x + 50, y + 58, F7, 30, Hs.ON_ACC, 'l', 0.9 * a, track=4)
    glass(c, x + 44, y + 130, w - 88, 170, 16, a)
    label(c, flabel, x + 80, y + 226, 34, 0.72 * a, CREAM, 'l', F5)
    if phases and t >= phases[0][0] - 0.02:
        s, sfull, tb = fig_value(phases, t)
        sz = fit(sfull, 116, w - 200 - tw(flabel, F5, 34)) * settle(t, tb)
        lit_text(c, s, x + w - 80, y + 215 + sz * 0.36, sz, a)
    for i in range(4):
        for j in range(4):
            c.drawCircle(x + 64 + i * 110 + j * 20, y + h - 52, 6, P(CREAM, 0.35 * a))


def pass_scene(t0, phases, flabel, pour=None, full=None, share=None, head=None, lines=(), title='MONTHLY MOVIE PASS', name='pass', count_label=('films seen,', 'one a day')):
    """the pass on the left with its lit price. pour: (t_a, t_b, n) n tickets, one a day, fly off it onto a pile on the
    right, with the count of films seen; full: (t, text) under the pile. share: (t, text) a row of twenty tickets, one
    in the accent (one in twenty)."""
    CX, CY, CW, CH = 150, 290, 760, 420
    for p_ in phases:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    if pour:
        cue('roll', pour[0], pour[1])
    if full:
        cue('soft', full[0], 70)
    if share:
        cue('land', share[0])
    cue_lines(lines)
    cols_x = (1060, 1320)

    def slot(i):
        col, k = divmod(i, 15)
        return cols_x[col], 790 - k * 24

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        pass_card(c, CX, CY + dy, CW, CH, a, title, flabel, t, phases)
        if pour:
            ta, tb, n = pour
            c.drawRoundRect(skia.Rect.MakeXYWH(1020, 880, 560, 10), 4, 4, P(EDGE, 0.22 * a))
            shown = 0
            for i in range(n):
                ti = ta + (tb - ta) * i / max(n - 1, 1)
                u = eio(pr(t, ti, 0.35))
                if u <= 0:
                    break
                shown = i + 1
                x1, y1 = slot(i)
                x = lerp(CX + CW - 120, x1, u)
                y = lerp(CY + 260, y1, u) - 90 * math.sin(math.pi * u)
                draw_ticket(c, x, y + dy, 220, 74, a, prints=False)
            if shown:
                wv = tnum(None, '30', 0, 0, 120, CREAM)
                lit_text(c, f'{shown}', 1790, 560, 120 * settle(t, tb), a)
                for j, part in enumerate(count_label):
                    label(c, part, 1790 - wv / 2 + 4, 616 + 40 * j, 32, 0.8 * a, CREAM, 'c', F4)
            if full:
                fa = fade_in(t, full[0])
                label(c, full[1], 1300, 950, 38, fa * a, AT(), 'c', F6)
        if share:
            ua = fade_in(t, share[0] - 0.6)
            us = fade_in(t, share[0])
            for i in range(20):
                r, k = divmod(i, 5)
                x, y = 1020 + k * 156, 330 + r * 96
                hot = us if i == 0 else 0.0
                draw_ticket(c, x, y + dy, 136, 62, a * ua, prints=False)
                if hot > 0:
                    c.save()
                    c.clipPath(ticket_path(x, y + dy, 136, 62, 7), skia.ClipOp.kIntersect, True)
                    c.drawRect(skia.Rect.MakeXYWH(x, y + dy, 136, 62), P(A(), hot * a))
                    c.restore()
            if us > 0:
                for j, part in enumerate(share[1].split('|')):
                    label(c, part, 1408, 790 + j * 48, 38, us * a * (1.0 if j == 0 else 0.85), AT() if j == 0 else CREAM, 'c', F6 if j == 0 else F4)
        swap_line(c, t, lines, 1004, 38)
    fn.__name__ = name
    return fn


# ---------- share certificates ----------
def certificate(c, x, y, w, h, a, hot=0.0, face=True):
    soft(c, x, y, w, h, 6, a, 12, 6)
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), 6, 6, P(mix(PAPER_T, '#F3E3B0', hot), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x + 10, y + 10, w - 20, h - 20), 4, 4, P(mix(INK, A(), 0.35), 0.5 * a, stroke=3))
    if face:
        k = w / 420
        c.drawRoundRect(skia.Rect.MakeXYWH(x + 20, y + 20, w - 40, h - 40), 3, 3, P(INK, 0.25 * a, stroke=1.5))
        text(c, 'SHARE CERTIFICATE', x + w / 2, y + 66 * k, F7, 26 * k, INK, 'c', 0.85 * a, track=3)
        text(c, 'CLASS A COMMON STOCK', x + w / 2, y + 100 * k, F5, 17 * k, INK, 'c', 0.6 * a, track=2)
        for i in range(3):
            c.drawRect(skia.Rect.MakeXYWH(x + 50 * k, y + (128 + i * 18) * k, w - 170 * k, 3), P(INK, 0.2 * a))
        c.drawCircle(x + w - 62 * k, y + h - 58 * k, 30 * k, P(A(), a))
        c.drawCircle(x + w - 62 * k, y + h - 58 * k, 20 * k, P(mix(A(), INK, 0.3), a, stroke=3))


def certs_scene(t0, stacks=(), grow=None, rows=(), head=None, lines=(), name='certs'):
    """stacks: [(cx, label, t_a, t_b, value, fmt, sheets, accent)] piles of share certificates that grow to `sheets`
    with a counting figure over each. grow: (cx, t_a, t_b, sheets) one pile that grows, with lit rows on the right."""
    CW_, CH_, OFF, BASE = 400, 230, 12, 840
    for s in stacks:
        cue('roll', s[2], s[3])
    if grow:
        cue('roll', grow[1], grow[2])
    cue_rows(rows)
    cue_lines(lines)

    def pile(c, cx, n_f, a, hot):
        n = int(n_f)
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - CW_ / 2 - 40, BASE, CW_ + 80, 8), 4, 4, P(EDGE, 0.22 * a))
        for i in range(n):
            certificate(c, cx - CW_ / 2 + (i % 2) * 6, BASE - CH_ - i * OFF, CW_, CH_, a, hot, face=(i == n - 1))
        return BASE - CH_ - max(n - 1, 0) * OFF

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for (cx, lab, ta, tb, v, fmt, sheets, acc) in stacks:
            ra = fade_in(t, min(ta - 0.6, t0 + 0.1))
            if ra <= 0:
                continue
            u = eo(pr(t, ta, tb - ta))
            top = pile(c, cx, 1 + (sheets - 1) * u, a * ra, 0.6 if acc else 0.0)
            if t >= ta - 0.02:
                wv = tnum(None, fmt(v), 0, 0, 100, CREAM)
                if acc:
                    lit_text(c, fmt(v * u), cx + wv / 2, top - 40, 100 * settle(t, tb), a)
                else:
                    tnum(c, fmt(v * u), cx + wv / 2, top - 40, 100 * settle(t, tb), CREAM, a, acc_units=False)
            label(c, lab, cx, BASE + 60, 38, 0.85 * a * ra, AT() if acc else CREAM, 'c', F6)
        if grow:
            cx, ta, tb, sheets = grow
            u = eo(pr(t, ta, tb - ta)) if t >= ta else 0.0
            pile(c, cx, 1 + (sheets - 1) * u, a, 0.0)
        if rows:
            lit_panel(c, t, 1010, 220, 760, rows, a, rh=214, size=104)
        swap_line(c, t, lines, 990, 38)
    fn.__name__ = name
    return fn


# ---------- the release strip and the television at home ----------
def tv_set(c, cx, top, w, h, a, on=0.0):
    soft(c, cx - w / 2, top, w, h, 18, a)
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 30, top + h, 60, 44), 6, 6, P(PAN2, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(cx - 150, top + h + 40, 300, 16), 8, 8, P(PAN2, a))
    panel(c, cx - w / 2, top, w, h, 18, a, fill='#2A2520')
    sx, sy, sw, sh = cx - w / 2 + 22, top + 22, w - 44, h - 44
    c.drawRoundRect(skia.Rect.MakeXYWH(sx, sy, sw, sh), 8, 8, P(LCD, a))
    if on > 0:
        glow(c, sx + 30, sy + 30, sw - 60, sh - 60, 0.35 * on * a, CREAM, 40)
        c.drawRoundRect(skia.Rect.MakeXYWH(sx, sy, sw, sh), 8, 8, rad(cx, sy + sh / 2, sw * 0.7, [(0, mix(CREAM, A(), 0.25), 0.55 * on), (1, A(), 0.18 * on)], a))
        tri = mkpath([(cx - 30, sy + sh / 2 - 40), (cx - 30, sy + sh / 2 + 40), (cx + 44, sy + sh / 2)], True)
        c.drawPath(tri, P(INK, 0.55 * on * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(sx, sy, sw, sh), 8, 8, P(EDGE, 0.12 * a, stroke=2))


def tv_scene(t0, ndays=45, tv=None, brackets=(), left=None, right=None, head=None, lines=(), name='tvwindow'):
    """a strip of film, a frame a day, over a theater front (left) and a television at home (right).
    tv: (t_on, t_off or None). brackets: [(t, first day, last day, text, accent)] under the strip.
    left / right: (phases [(ta, tb, v0, v1, fmt)], flines [(t, text)]) a figure under the theater / the television"""
    SY, SH = 200, 96
    PITCH = 1440 / ndays
    X0 = W / 2 - 720
    if tv:
        cue('land', tv[0])
        if tv[1]:
            cue('soft', tv[1], 62)
    for i, b in enumerate(brackets):
        cue('lift', b[0], 66 + 2 * i)
    for side in (left, right):
        if side:
            for p_ in side[0]:
                cue_count(p_[0], p_[1], p_[2], p_[3])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        film_band(c, X0 - 20, X0 + 1440 + 10, SY, SH, a, X0 + 2, hole=(12, 8), pitch=PITCH / 2, margin=20)
        for k in range(ndays):
            u = eo(pr(t, t0 + 0.2 + 0.6 * k / ndays, 0.3))
            c.drawRoundRect(skia.Rect.MakeXYWH(X0 + k * PITCH + 3, SY + 22, PITCH - 8, SH - 44), 3, 3, P(mix('#57503F', A(), 0.8 * u), a))
        label(c, 'day 1', X0 + PITCH / 2, SY - 20, 28, 0.6 * a, CREAM, 'c', F5)
        label(c, f'day {ndays}', X0 + 1440 - PITCH / 2, SY - 20, 28, 0.6 * a, CREAM, 'c', F5)
        for (tb_, d0, d1, txt, acc) in brackets:
            ba = fade_in(t, tb_)
            if ba > 0:
                bracket(c, X0 + (d0 - 1) * PITCH + 3, X0 + d1 * PITCH - 5, SY + SH + 22, txt, ba * a, AT() if acc else CREAM, 32, up=False)
        # the theater and the television
        wins = theater(c, 560, 760, 0.44, a, t, 1, 1.0, blade=True)
        x, y, w, h = wins[0]
        text(c, 'IN THEATERS', 560, y + h / 2 + 13, F7, 36, AT(), 'c', a, track=4)
        on = 0.0
        if tv:
            on = fade_in(t, tv[0], 0.5) * (1 - (fade_in(t, tv[1], 0.5) if tv[1] else 0.0))
        tv_set(c, 1360, 470, 560, 290, a, on)
        label(c, 'at home', 1360, 446, 34, 0.75 * a, CREAM, 'c', F5)
        for cx, side in ((560, left), (1360, right)):
            if side:
                phase_fig(c, t, side[0], cx, 900, 100, a, accent=(cx == 560), flines=side[1], fy=950, fsize=34)
        swap_line(c, t, lines, 1022, 36)
    fn.__name__ = name
    return fn


# ---------- film cans on a shelf: one can for every ten films released ----------
def cans_scene(t0, rows, legend='each can: ten films', head=None, lines=(), name='cans_shelf'):
    """rows: [(year label, t_a, t_b, films, accent)] a shelf of film cans standing on edge, one per ten films"""
    YS = [400, 620, 840]
    X0, PITCH = 330, 13
    for r in rows:
        cue('roll', r[1], r[2])
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for (lab, ta, tb, v, acc), y in zip(rows, YS):
            panel(c, 290, y, 1300, 26, 8, a, fill=PAN2)
            ra = fade_in(t, ta - 0.6)
            label(c, lab, 262, y - 54, 44, 0.85 * a * ra, AT() if acc else CREAM, 'r', F6)
            if t < ta - 0.02:
                continue
            u = eo(pr(t, ta, tb - ta))
            n = int(round(v / 10 * u))
            for i in range(n):
                x = X0 + i * PITCH
                body = A() if acc else ('#6A6254' if i % 2 else '#5A5348')
                c.drawRoundRect(skia.Rect.MakeXYWH(x, y - 150, 11, 150), 3, 3, P(mix(body, INK, 0.15), a))
                c.drawRoundRect(skia.Rect.MakeXYWH(x, y - 150, 3, 150), 1.5, 1.5, P('#FFFFFF', 0.16 * a))
                c.drawRect(skia.Rect.MakeXYWH(x, y - 92, 11, 30), P(PAPER_T, 0.55 * a))
            fmt = lambda q: f'{int(round(q)):,}'
            wv = tnum(None, fmt(v), 0, 0, 100, CREAM)
            if acc:
                lit_text(c, fmt(v * u), 1820, y - 40, 100 * settle(t, tb), a)
            else:
                tnum(c, fmt(v * u), 1820, y - 40, 100 * settle(t, tb), CREAM, a, acc_units=False)
            label(c, 'films', 1820 - wv / 2, y + 2 + 30, 30, 0.7 * a, CREAM, 'c', F4)
        label(c, legend, W / 2, YS[-1] + 74, 30, 0.6 * a, CREAM, 'c', F5)
        swap_line(c, t, lines, 1004, 38)
    fn.__name__ = name
    return fn


# ---------- the refit: rows of seats out, fewer wide recliners in ----------
def seat_front(c, x, base, s, a, col):
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 34 * s, base - 110 * s, 68 * s, 80 * s), 12 * s, 12 * s, P(col, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 38 * s, base - 40 * s, 76 * s, 26 * s), 8 * s, 8 * s, P(mix(col, '#FFFFFF', 0.12), a))
    for dx in (-44, 36):
        c.drawRoundRect(skia.Rect.MakeXYWH(x + dx * s, base - 64 * s, 8 * s, 50 * s), 3 * s, 3 * s, P(mix(col, INK, 0.3), a))
    c.drawRect(skia.Rect.MakeXYWH(x - 4 * s, base - 14 * s, 8 * s, 14 * s), P(mix(col, INK, 0.5), a))


def recliner(c, x, base, s, a, col, foot=1.0):
    soft(c, x - 130 * s, base - 20 * s, 260 * s, 30 * s, 12, a, 14, 6)
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 100 * s, base - 150 * s, 200 * s, 104 * s), 34 * s, 34 * s, P(col, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 86 * s, base - 136 * s, 172 * s, 20 * s), 10 * s, 10 * s, P('#FFFFFF', 0.10 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 108 * s, base - 58 * s, 216 * s, 40 * s), 14 * s, 14 * s, P(mix(col, '#FFFFFF', 0.12), a))
    for dx in (-128, 92):
        c.drawRoundRect(skia.Rect.MakeXYWH(x + dx * s, base - 92 * s, 36 * s, 78 * s), 12 * s, 12 * s, P(mix(col, INK, 0.25), a))
    if foot > 0:
        fh = 30 * s * foot
        c.drawRoundRect(skia.Rect.MakeXYWH(x - 92 * s, base - 18 * s, 184 * s, fh + 10 * s), 8 * s, 8 * s, P(mix(col, INK, 0.15), a))


def recliner_scene(t0, t_swap, figs=(), tags=None, head=None, lines=(), start_new=False, name='recliners'):
    """three rows of twelve seats; at t_swap they go and three rows of four recliners come in (two thirds of the seats
    gone). figs: [(t, big, small)] above the rows. tags: t a small price tag rises over each recliner."""
    YB = (540, 720, 900)
    if not start_new:
        cue('roll', t_swap, t_swap + 1.2)
    for f in figs:
        cue('land', f[0])
    if tags:
        for i in range(4):
            cue('lift', tags + 0.15 * i, 64 + 2 * i)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        us = 1.0 if start_new else eio(pr(t, t_swap, 1.2))
        for r, yb in enumerate(YB):
            c.drawRoundRect(skia.Rect.MakeXYWH(250, yb + 4, 1420, 10), 4, 4, P(PAN2, 0.8 * a))
            if us < 1:
                for k in range(12):
                    ka = 1 - eo(pr(us, 0.05 * k / 12 + 0.1 * r, 0.45))
                    if ka > 0:
                        seat_front(c, 960 + (k - 5.5) * 112, yb + 30 * (1 - ka), 1.0, a * ka, '#6E6454')
            if us > 0:
                for k in range(4):
                    ka = eo(pr(us, 0.35 + 0.08 * k + 0.05 * r, 0.4))
                    if ka > 0:
                        x = 960 + (k - 1.5) * 336
                        recliner(c, x, yb - 24 * (1 - ka), 0.95, a * ka, mix(A(), INK, 0.18), 1.0)
                        if tags and r == 0:
                            ta_ = fade_in(t, tags + 0.15 * k, 0.4)
                            if ta_ > 0:
                                ty = yb - 190 - 12 * (1 - ta_)
                                c.drawLine(x, ty + 40, x, yb - 150, P(CREAM, 0.5 * ta_ * a, stroke=2))
                                c.drawRoundRect(skia.Rect.MakeXYWH(x - 46, ty - 10, 92, 50), 8, 8, P(PAPER_T, ta_ * a))
                                text(c, '+$', x, ty + 28, F7, 34, INK, 'c', ta_ * a)
        for i, (tf, big, small) in enumerate(figs):
            fa = fade_in(t, tf)
            if i + 1 < len(figs):
                fa *= 1 - fade_in(t, figs[i + 1][0] - 0.1, 0.3)
            if fa > 0:
                label(c, big, W / 2, 250, 84 * settle(t, tf + 0.3), fa * a, AT(), 'c', F7)
                label(c, small, W / 2, 304, 36, 0.82 * fa * a, CREAM, 'c', F4)
        swap_line(c, t, lines, 1004, 38)
    fn.__name__ = name
    return fn


# ---------- the staff rota ----------
def rota_scene(t0, rows, t_pt, t_ft, head=None, lines=(), name='rota'):
    """a rota pinned on a board: ten rows, one full-time (five long shifts), nine part-time (short evening shifts).
    rows: lit rows on the right (R(...)). t_pt: the part-time shifts light; t_ft: the full-time row is bracketed."""
    BX, BY, BW, BH = 130, 190, 940, 720
    PX0, PY0 = BX + 40, BY + 40
    COLX, COLW = BX + 250, 92
    rng = random.Random(4)
    shifts = [[(d, 0.0, 1.0) for d in range(5)]]
    for r in range(9):
        days = sorted(rng.sample(range(7), rng.choice((2, 3, 3))))
        shifts.append([(d, rng.choice((0.35, 0.45, 0.5)), 1.0) for d in days])
    cue_rows(rows)
    cue('roll', t_pt, t_pt + 1.0); cue('land', t_ft)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        panel(c, BX, BY + dy, BW, BH, 22, a, fill='#4A4034')
        soft(c, PX0, PY0 + dy, BW - 80, BH - 80, 6, a, 14, 8)
        c.drawRoundRect(skia.Rect.MakeXYWH(PX0, PY0 + dy, BW - 80, BH - 80), 6, 6, P(PAPER_T, a))
        for px in (PX0 + 30, PX0 + BW - 110):
            c.drawCircle(px, PY0 + 22 + dy, 10, P(A(), a))
        text(c, 'STAFF ROTA', PX0 + 40, PY0 + 74 + dy, F7, 34, INK, 'l', 0.88 * a, track=4)
        for d, nm in enumerate(('MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN')):
            text(c, nm, COLX + d * COLW + COLW / 2, PY0 + 130 + dy, F7, 20, INK, 'c', 0.55 * a, track=2)
        upt, uft = fade_in(t, t_pt, 0.8), fade_in(t, t_ft, 0.5)
        for r, sh in enumerate(shifts):
            ry = PY0 + 156 + r * 46 + dy
            c.drawRect(skia.Rect.MakeXYWH(PX0 + 30, ry + 42, BW - 140, 2), P(INK, 0.12 * a))
            text(c, 'full-time' if r == 0 else 'part-time', PX0 + 40, ry + 30, F5, 22, INK, 'l', 0.65 * a)
            for (d, start, _) in sh:
                x0 = COLX + d * COLW + 6 + (COLW - 12) * start
                x1 = COLX + d * COLW + COLW - 6
                if r == 0:
                    col = mix('#4A4238', A(), 0.0)
                else:
                    col = mix('#9A9080', A(), upt)
                c.drawRoundRect(skia.Rect.MakeXYWH(x0, ry + 8, x1 - x0, 28), 6, 6, P(col, a))
        if uft > 0:
            ry = PY0 + 156 + dy
            c.drawRoundRect(skia.Rect.MakeXYWH(COLX - 6, ry + 2, 5 * COLW + 12, 40), 8, 8, P(A(), 0.85 * uft * a, stroke=4))
        if rows:
            lit_panel(c, t, 1140, 340, 660, rows, a, rh=204, size=100)
        swap_line(c, t, lines, 1004, 38)
    fn.__name__ = name
    return fn


# ---------- the pay stub ----------
def paystub_scene(t0, rows, head=None, lines=(), name='paystub'):
    """rows: [(t, label, value text or (v, fmt, seconds), accent)] lines of an earnings statement; the accent row gets a
    marker swept behind its figure"""
    X, Y, Wd_, Hd = 420, 190, 1080, 700
    for r in rows:
        if isinstance(r[2], tuple):
            cue('roll', r[0], r[0] + r[2][2])
        else:
            cue('lift', r[0], 64)
        if len(r) > 3 and r[3]:
            cue('marker', r[0] + 0.2)
    cue_lines(lines)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        dy = 14 * (1 - a)
        soft(c, X, Y + dy, Wd_, Hd, 8, a)
        c.drawRoundRect(skia.Rect.MakeXYWH(X, Y + dy, Wd_, Hd), 8, 8, P(PAPER_T, a))
        c.drawRect(skia.Rect.MakeXYWH(X, Y + dy, 170, Hd), P(mix(PAPER_T, INK, 0.08), a))
        for k in range(int(Hd / 22)):
            c.drawCircle(X + 170, Y + 12 + k * 22 + dy, 4, P('#14110E', 0.55 * a))
        for k in range(3):
            c.drawCircle(X + 85, Y + 180 + k * 170 + dy, 18, P('#14110E', 0.8 * a))
        x0 = X + 230
        text(c, 'EARNINGS STATEMENT', x0, Y + 92 + dy, F7, 38, INK, 'l', 0.88 * a, track=4)
        c.drawRect(skia.Rect.MakeXYWH(x0, Y + 122 + dy, Wd_ - 290, 4), P(A(), a))
        for i, row in enumerate(rows):
            tr, lab, val = row[:3]
            acc = len(row) > 3 and row[3]
            ra = fade_in(t, tr - 0.2, 0.4)
            ry = Y + 230 + i * 120 + dy
            text(c, lab, x0, ry, F5, 32, INK, 'l', 0.7 * a * ra)
            if isinstance(val, tuple):
                v, fmt, d = val
                s = fmt(v * eo(pr(t, tr, d)))
                sfull = fmt(v)
            else:
                s = sfull = val
            fw = F7 if acc else F6
            sz = 64 if acc else 40
            xr = X + Wd_ - 60
            if acc and ra > 0:
                wv = tw(sfull, fw, sz)
                u = eio(pr(t, tr + 0.2, 0.7))
                if u > 0:
                    c.drawRoundRect(skia.Rect.MakeXYWH(xr - wv - 18, ry - sz * 0.82, (wv + 36) * u, sz * 1.06), 7, 7, P(A(), 0.96 * a))
            text(c, s, xr, ry + (6 if acc else 0), fw, sz * (settle(t, tr + 1.0) if acc else 1), INK, 'r', a * ra)
            c.drawRect(skia.Rect.MakeXYWH(x0, ry + 44, Wd_ - 290, 2), P(INK, 0.14 * a * ra))
        swap_line(c, t, lines, 990, 38)
    fn.__name__ = name
    return fn


# ---------- 35 mm out, digital in; the price tag fills with print-fee tokens ----------
def projector_35(c, cx, base, a):
    """a 35 mm projector: pedestal, body with lens, the feed and take-up reels on their arms"""
    panel(c, cx - 70, base - 220, 140, 220, 8, a, fill=PAN2)
    panel(c, cx - 150, base - 20, 300, 22, 8, a, fill=PAN2, shadow=False)
    panel(c, cx - 170, base - 400, 300, 190, 18, a, fill='#4A4238')
    panel(c, cx + 130, base - 350, 80, 80, 10, a, fill=PAN2)
    c.drawRoundRect(skia.Rect.MakeXYWH(cx + 204, base - 340, 10, 60), 4, 4, P(AT(), a))
    for (rx, ry) in ((cx - 110, base - 560), (cx + 70, base - 520)):
        c.drawLine(rx, ry, cx - 20, base - 400, P('#5E574B', a, stroke=12))
    for (rx, ry, rr) in ((cx - 110, base - 560, 118), (cx + 70, base - 520, 96)):
        soft(c, rx - rr, ry - rr, 2 * rr, 2 * rr, rr, a, 14, 8)
        c.drawCircle(rx, ry, rr, P(FILM, a))
        c.drawCircle(rx, ry, rr * 0.86, P('#3E362C', a))
        for k in range(3):
            ang = k * 2 * math.pi / 3 + 0.4
            c.drawCircle(rx + rr * 0.48 * math.cos(ang), ry + rr * 0.48 * math.sin(ang), rr * 0.2, P('#14110E', a))
        c.drawCircle(rx, ry, rr * 0.13, P('#8C8474', a))


def projector_dig(c, cx, base, a):
    panel(c, cx - 110, base - 170, 220, 170, 8, a, fill=PAN2)
    panel(c, cx - 190, base - 20, 380, 22, 8, a, fill=PAN2, shadow=False)
    panel(c, cx - 280, base - 470, 520, 300, 26, a)
    panel(c, cx - 240, base - 540, 320, 76, 16, a, fill=PAN2)
    for i in range(6):
        c.drawRoundRect(skia.Rect.MakeXYWH(cx - 210 + i * 46, base - 518, 26, 34), 5, 5, P(LCD, a))
    glass(c, cx - 240, base - 420, 400, 150, 14, a)
    c.drawCircle(cx - 220, base - 220, 9, P(A(), a))
    panel(c, cx + 240, base - 390, 80, 130, 12, a, fill=PAN2)
    c.drawRoundRect(skia.Rect.MakeXYWH(cx + 314, base - 360, 8, 70), 4, 4, P(AT(), a))


def vpf_scene(t0, t_swap, t_tag, coins, pct=70, price=('$65,000 to $150,000', 'a digital projector, a screen'), head=None, lines=(), name='vpf'):
    """the 35 mm projector slides out, the digital one slides in; a price tag hangs off it; tokens marked VPF drop into
    the tag and fill it to pct. coins: (t_a, t_b, n)"""
    BASE = 880
    TX, TY, TW_, TH_ = 1010, 250, 460, 640
    cue('roll', t_swap, t_swap + 1.2); cue('paper', t_tag)
    ta, tb, n = coins
    for i in range(n):
        cue('lift', ta + (tb - ta) * i / max(n - 1, 1), min(74, 62 + i))
    cue('land', tb + 0.4)
    cue_lines(lines)
    CX = 520

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRoundRect(skia.Rect.MakeXYWH(140, BASE + 4, 900, 7), 3, 3, P(EDGE, 0.25 * a))
        u = eio(pr(t, t_swap, 1.2))
        if u < 1:
            c.save(); c.translate(-520 * u, 0)
            projector_35(c, CX, BASE, a * (1 - u))
            c.restore()
            if u < 0.3:
                label(c, '35 mm film', CX, BASE + 60, 34, a * (1 - u / 0.3) * 0.8, CREAM, 'c', F5)
        if u > 0:
            c.save(); c.translate(600 * (1 - u), 0)
            projector_dig(c, CX + 20, BASE, a * u)
            c.restore()
            label(c, 'digital', CX, BASE + 60, 34, a * eo(pr(t, t_swap + 0.9, 0.4)) * 0.8, CREAM, 'c', F5)
        ut = fade_in(t, t_tag, 0.5)
        if ut > 0:
            # string from the projector's handle to the tag's hole
            c.drawLine(CX + 200, BASE - 540, TX + TW_ / 2, TY + 40, P(CREAM, 0.5 * ut * a, stroke=3))
            tag = mkpath([(TX + 70, TY), (TX + TW_ - 70, TY), (TX + TW_, TY + 70), (TX + TW_, TY + TH_), (TX, TY + TH_), (TX, TY + 70)], True)
            c.save(); c.translate(0, -20 * (1 - ut))
            sp = P('#000000', 0.45 * ut * a)
            sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 20))
            c.save(); c.translate(6, 18); c.drawPath(tag, sp); c.restore()
            c.drawPath(tag, P(PAPER_T, ut * a))
            c.drawCircle(TX + TW_ / 2, TY + 40, 14, P('#14110E', ut * a))
            text(c, price[0], TX + TW_ / 2, TY + 128, F7, fit(price[0], 40, TW_ - 50, 24), INK, 'c', ut * a)
            text(c, price[1], TX + TW_ / 2, TY + 170, F4, 26, INK, 'c', 0.65 * ut * a)
            # the fill column
            fx, fy, fw, fh = TX + 70, TY + 220, TW_ - 140, TH_ - 260
            c.drawRoundRect(skia.Rect.MakeXYWH(fx, fy, fw, fh), 10, 10, P(INK, 0.12 * ut * a))
            k = 0
            for i in range(n):
                if t >= ta + (tb - ta) * i / max(n - 1, 1) + 0.5:
                    k = i + 1
            fill = pct / 100 * (k / n)
            if fill > 0:
                c.drawRoundRect(skia.Rect.MakeXYWH(fx, fy + fh * (1 - fill), fw, fh * fill), 10, 10, P(A(), ut * a))
            c.drawRoundRect(skia.Rect.MakeXYWH(fx, fy, fw, fh), 10, 10, P(INK, 0.3 * ut * a, stroke=3))
            c.restore()
            # tokens falling into the tag
            for i in range(n):
                ti = ta + (tb - ta) * i / max(n - 1, 1)
                q = pr(t, ti, 0.5)
                if 0 < q < 1:
                    yy = lerp(150, fy + fh * (1 - fill) - 30, q * q)
                    c.drawCircle(TX + TW_ / 2, yy, 34, P(A(), a * (1 - 0.3 * q)))
                    c.drawCircle(TX + TW_ / 2, yy, 26, P(mix(A(), INK, 0.3), a, stroke=3))
                    text(c, 'VPF', TX + TW_ / 2, yy + 8, F7, 20, INK, 'c', a)
            if k == n:
                fa = fade_in(t, tb + 0.4)
                ytop = fy + fh * (1 - pct / 100)
                vbr(c, TX + TW_ + 30, ytop, fy + fh, fa, AT())
                label(c, f'about {pct}%', TX + TW_ + 60, (ytop + fy + fh) / 2, 60, fa * a, AT(), 'l', F7)
                label(c, 'of the cost', TX + TW_ + 62, (ytop + fy + fh) / 2 + 48, 32, 0.85 * fa * a, CREAM, 'l', F4)
        swap_line(c, t, lines, 1004, 38)
    fn.__name__ = name
    return fn


# ---------- the drive-in: a screen in a field, cars as simple shapes ----------
def car(c, x, y, s, a, col):
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 30 * s, y - 50 * s, 60 * s, 24 * s), 9 * s, 9 * s, P(mix(col, INK, 0.2), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 25 * s, y - 46 * s, 50 * s, 14 * s), 6 * s, 6 * s, P('#14110E', 0.7 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 52 * s, y - 30 * s, 104 * s, 30 * s), 10 * s, 10 * s, P(col, a))
    for dx in (-40, 32):
        c.drawRoundRect(skia.Rect.MakeXYWH(x + dx * s, y - 22 * s, 9 * s, 6 * s), 2, 2, P(AT(), 0.8 * a))
    for dx in (-40, 30):
        c.drawRoundRect(skia.Rect.MakeXYWH(x + dx * s, y - 4 * s, 12 * s, 8 * s), 2, 2, P('#0B0908', a))


def drivein_scene(t0, phases, flines=(), vmax=None, head=None, lines=(), name='drivein'):
    """a drive-in screen on its posts over a field of parked cars; the count is lit on the screen and the cars thin
    out with it"""
    SX, SY, SW, SH = 520, 150, 880, 300
    GY = 560
    rng = random.Random(9)
    ROWS = [(650, 9, 1.0), (740, 11, 1.1), (840, 13, 1.2), (944, 14, 1.3)]
    cars = []
    for (y, n, s) in ROWS:
        span = 1500 * (0.6 + 0.4 * s / 1.3)
        for k in range(n):
            cars.append((W / 2 + (k - (n - 1) / 2) * span / n + rng.uniform(-8, 8), y, s, rng.choice(('#5A5348', '#6E6454', '#4A4238', '#7D6E58', '#3D352B'))))
    order = list(range(len(cars)))
    rng.shuffle(order)
    keep = {i: r for r, i in enumerate(order)}
    vmax = vmax or max(p_[3] for p_ in phases)
    for p_ in phases:
        cue_count(p_[0], p_[1], p_[2], p_[3])
    cue_lines(lines); cue_lines(flines, 66)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.drawRect(skia.Rect.MakeLTRB(0, GY, W, H), lin(0, GY, 0, H, [(0, '#1C1813', 0.0), (0.15, '#1C1813', 0.9), (1, '#100E0B', 1.0)], a))
        for (y, n, s) in ROWS:
            c.drawRoundRect(skia.Rect.MakeXYWH(W / 2 - 800 * s / 1.3, y + 4, 1600 * s / 1.3, 6), 3, 3, P(EDGE, 0.08 * a))
        for px in (SX + 120, SX + SW - 120):
            c.drawRect(skia.Rect.MakeXYWH(px - 14, SY + SH, 28, GY - SY - SH + 60), P('#3D352B', a))
        c.drawRect(skia.Rect.MakeXYWH(SX + 100, SY + SH + 60, SW - 200, 14), P('#3D352B', a))
        draw_screen(c, SX, SY, SW, SH, a)
        # the beam from the projection hut at the back of the field
        val = None
        if t >= phases[0][0] - 0.15:
            ta, tb, v0, v1, fmt = cur_phase(phases, t)
            val = lerp(v0, v1, eo(pr(t, ta, max(tb - ta, 0.01))))
        frac = 1.0 if (val is None or t < phases[min(1, len(phases) - 1)][0]) else max(val / vmax, 0.0)
        nvis = len(cars) * frac
        for i, (x, y, s, col) in enumerate(cars):
            r = keep[i]
            ca = clamp(nvis - r) if r >= 2 else 1.0
            if ca > 0:
                car(c, x, y, s, a * ca, col)
        phase_fig(c, t, phases, W / 2, SY + SH / 2 + 40, 140, a, flines=flines, fy=SY + SH - 40, fsize=32)
        swap_line(c, t, lines, 1012, 36)
    fn.__name__ = name
    return fn
