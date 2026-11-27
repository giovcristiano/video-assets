"""The Economics of Owning a Casino: drawings, part three (the extension, chapters l to r, 27 Nov 2026).
The back of a slot machine with its par sheet and program chip; an owned machine beside a leased one; the baccarat
felt; a credit marker; a loss-discount schedule; players cards; a theo slip; a hotel folio; the Sphere; the race along
the Strip; the stadium paid from the room tax; a row of casino towers (one dark, one blown up); stacks of chips sized
to a win; the junket register; the licence on the wall with its investigation bill; fine notices.
Solid panels with soft shadows; labels in clear space; no real casino's logo or sign lettering; no people."""
import math
import skia
import house as Hs
from house import *
from cfa_draw import A, AT, label
from gas_draw2 import PAN, PAN2, LCD, EDGE, panel, glass, head_, tail
from nt_kit import tnum, fit, cur_phase, fig_value
from cas_draw import swap_line, R_, soft, felt, chip_top, chip_side, cabinet, CH_CR, CH_DK, WARM, PRINT, FELT, FELT2, RAIL
from cas_draw2 import GREY, tower, sold_sign, _lit

BOARD = '#1E2A22'


def sw_a(t, seq, i, fin=0.45):
    """alpha of item i of a list of (t, ...) that replace each other: the old goes out before the new comes in"""
    la = eo(pr(t, seq[i][0], fin))
    if i + 1 < len(seq):
        la *= 1 - eo(pr(t, seq[i + 1][0] - 0.32, 0.28))
    return la


def paper(c, x, y, w, h, r=16, fill=PAPER):
    soft(c, R_(x, y, w, h), r, 1.0, 30, 22, 0.55)
    c.drawRoundRect(R_(x, y, w, h), r, r, P(fill))


def typed(c, x, y, w, a, k=0):
    """a line of small type on a form, drawn as a grey bar (an illustration, not real words)"""
    ln = w * (0.55 + 0.4 * ((k * 37) % 10) / 10)
    c.drawRoundRect(R_(x, y - 9, ln, 9), 4, 4, P(INK, 0.16 * a))


def lead(c, ax, ay, lx, ly, txt, a, align='l', size=42, col_=None, fnt=F6, dy=54):
    """a label in clear space tied to a point of the drawing by a leader line; txt may hold 'line|line'"""
    if a <= 0:
        return
    c.drawLine(ax, ay, lx + (-18 if align == 'l' else 18 if align == 'r' else 0), ly - size * 0.35, P(AT(), 0.7 * a, stroke=3))
    c.drawCircle(ax, ay, 7, P(AT(), a))
    for j, part in enumerate(txt.split('|')):
        label(c, part, lx, ly + j * dy, size if j == 0 else size - 4, a, (col_ or CREAM) if j == 0 else CREAM, align, fnt if j == 0 else F4)


def bigfig(c, t, phases, x, y, size, color=None, align='l', room=700):
    """a counting figure; phases [(t_a, t_b, v0, v1, fmt)]; align l/c/r on x"""
    if t < phases[0][0] - 0.15:
        return
    s, sfull, tb = fig_value(phases, t)
    fa = eo(pr(t, phases[0][0] - 0.15, 0.35))
    sz = fit(sfull, size, room, 70)
    wv = tnum(None, sfull, 0, 0, sz, CREAM)
    xr = x + wv if align == 'l' else (x + wv / 2 if align == 'c' else x)
    tnum(c, s, xr, y, sz * settle(t, tb), color or CREAM, fa)
    return fa


def fixfig(c, s, x, y, size, a, color=None, align='l', acc=True):
    wv = tnum(None, s, 0, 0, size, CREAM)
    xr = x + wv if align == 'l' else (x + wv / 2 if align == 'c' else x)
    tnum(c, s, xr, y, size, color or CREAM, a, acc_units=acc)


# ---------- the back of the machine: par sheet and program chip ----------
def backslot_scene(t0, rows, big=(), tags=(), chip=None, net=None, ox=0, head=None, lines=(), caps=(), name='backslot'):
    """a slot machine seen from behind, its door swung open: the par sheet pinned inside the door, the logic board
    with its program chip. rows: [(t, left, right, accent?)] lines typed on the par sheet; big: [(t, text, 'line|line')]
    a figure in the clear space on the right; tags: [(t, 'sheet'|'chip', 'text|line')]; chip: t the chip is swapped;
    net: (t, 'text|line') a cable from the board to the casino's server lights up."""
    CX, CY, CW, CH = 170, 170, 470, 740         # the cabinet
    DX, DW = CX + CW + 22, 430                  # the open door
    RX = 1210                                   # the clear space

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 72)
        c.saveLayerAlpha(None, int(255 * a))
        c.translate(ox, 0)
        # cabinet, open at the back
        panel(c, CX, CY, CW, CH, 26, 1.0, fill=PAN2)
        c.drawRoundRect(R_(CX + 26, CY + 26, CW - 52, CH - 52), 14, 14, P(LCD))
        # the monitor's back with vents
        c.drawRoundRect(R_(CX + 60, CY + 60, CW - 120, 200), 12, 12, P('#2A241D'))
        for k in range(7):
            c.drawRoundRect(R_(CX + 100, CY + 92 + k * 22, CW - 200, 8), 4, 4, P('#14110E'))
        # the logic board
        bx, by, bw, bh = CX + 60, CY + 300, CW - 120, 190
        c.drawRoundRect(R_(bx, by, bw, bh), 10, 10, P(BOARD))
        for k in range(6):
            c.drawRect(R_(bx + 20, by + 26 + k * 28, bw * (0.3 + 0.08 * (k % 3)), 3), P('#3E5A47', 0.8))
            c.drawRect(R_(bx + bw - 20 - bw * 0.25, by + 40 + k * 26, bw * 0.25, 3), P('#3E5A47', 0.8))
        # the chip and its socket
        sx, sy, sw_, sh_ = bx + bw / 2 - 70, by + 60, 140, 70
        c.drawRoundRect(R_(sx - 12, sy - 10, sw_ + 24, sh_ + 20), 6, 6, P('#C9C2B2', 0.85))
        uc = eio(pr(t, chip, 1.4)) if chip is not None else 0.0
        for which in (0, 1):
            if which == 0:
                lift_ = clamp(uc * 2)                 # the old chip rises and goes
                off, al, edge = -150 * lift_, 1 - clamp(uc * 2 - 0.6), None
            else:
                ins = clamp(uc * 2 - 1)               # the new one comes down into the socket
                if ins <= 0:
                    continue
                off, al, edge = -150 * (1 - ins), ins, A()
            if al <= 0:
                continue
            for p_ in range(6):
                c.drawRect(R_(sx + 10 + p_ * 22, sy - 6 + off, 8, sh_ + 12), P('#9A9384', al))
            c.drawRoundRect(R_(sx, sy + off, sw_, sh_), 5, 5, P('#151210', al))
            c.drawCircle(sx + 16, sy + 16 + off, 5, P('#3A332A', al))
            if edge:
                g = P(A(), 0.5 * al)
                g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 14))
                c.drawRoundRect(R_(sx - 6, sy + off - 6, sw_ + 12, sh_ + 12), 8, 8, g)
                c.drawRoundRect(R_(sx, sy + off, sw_, sh_), 5, 5, P(edge, al, stroke=4))
        # the hopper and bill validator
        c.drawRoundRect(R_(CX + 60, CY + 530, CW - 120, 150), 12, 12, P('#2A241D'))
        c.drawRoundRect(R_(CX + 90, CY + 560, 150, 90), 8, 8, P('#14110E'))
        c.drawRoundRect(R_(CX + 270, CY + 560, 110, 90), 8, 8, P('#14110E'))
        # the door, swung open to the right, hinges on the cabinet's edge
        panel(c, DX, CY + 10, DW, CH - 20, 22, 1.0, fill=PAN)
        for hy in (CY + 90, CY + CH - 110):
            c.drawRoundRect(R_(DX - 26, hy, 30, 60), 6, 6, P('#5A4E40'))
        # the par sheet pinned inside the door
        px, py, pw, ph = DX + 34, CY + 54, DW - 68, 480
        c.drawRect(R_(px + 4, py + 10, pw, ph), P('#000000', 0.35))
        c.drawRect(R_(px, py, pw, ph), P(PAPER))
        c.drawCircle(px + pw / 2, py + 18, 9, P(A()))
        text(c, 'PAR SHEET', px + 28, py + 70, F7, 30, INK, 'l', 0.9, 3)
        c.drawRect(R_(px + 28, py + 88, pw - 56, 2), P(INK, 0.3))
        for k in range(6):
            typed(c, px + 28, py + 128 + k * 30, pw - 56, 1.0, k)
        ry = py + 330
        for i, (tr, lt, rt, *acc) in enumerate(rows):
            u = eo(pr(t, tr, 0.45))
            if u <= 0:
                continue
            yy = ry + i * 62
            hot = acc and acc[0]
            if hot:
                c.drawRoundRect(R_(px + 18, yy - 36, (pw - 36) * eio(pr(t, tr + 0.2, 0.6)), 50), 6, 6, P(A(), 0.42))
            text(c, lt, px + 28, yy, F5, 28, INK, 'l', u)
            text(c, rt, px + pw - 28, yy, F7, 30, INK, 'r', u)
        # a cable from the board to the casino's server
        if net:
            un = eo(pr(t, net[0], 0.6))
            if un > 0:
                sxx, syy = 1650 - ox, 790
                pth = mkpath([(CX + CW / 2, CY + CH - 30), (CX + CW / 2, 924), (sxx, 924), (sxx, syy + 80)])
                c.drawPath(trim(pth, 0, un), P('#5A4E40', 1.0, stroke=9))
                if un >= 1:
                    pm = skia.PathMeasure(pth, False)
                    for q in range(4):
                        f_ = ((t - net[0]) * 0.45 + q / 4) % 1
                        pos, _ = pm.getPosTan(pm.getLength() * f_)
                        g = P(A(), 0.6)
                        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 8))
                        c.drawCircle(pos.x(), pos.y(), 12, g)
                        c.drawCircle(pos.x(), pos.y(), 6, P(A()))
                panel(c, sxx - 150, syy - 70, 300, 150, 16, un, fill=PAN2)
                for k in range(3):
                    c.drawRoundRect(R_(sxx - 120, syy - 46 + k * 40, 240, 26), 6, 6, P(LCD, un))
                    c.drawCircle(sxx + 92, syy - 33 + k * 40, 6, P(A() if (int(t * 3) + k) % 2 else '#3A332A', un))
                for j, part in enumerate(net[1].split('|')):
                    label(c, part, sxx, syy - 110 - (len(net[1].split('|')) - 1 - j) * 50, 40 if j == 0 else 36, un, AT() if j == 0 else CREAM, 'c', F6 if j == 0 else F4)
        c.restore()
        for i, (tb_, txt, small) in enumerate(big):
            la = sw_a(t, big, i)
            if la > 0:
                fixfig(c, txt, RX, 470, 190, la, AT(), 'l', acc=False)
                for j, part in enumerate(small.split('|')):
                    label(c, part, RX + 6, 550 + j * 52, 40, 0.85 * la, CREAM, 'l', F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- an owned machine beside a leased one ----------
def leasepair_scene(t0, t_lease, fee=None, win=None, cut=None, head=None, lines=(), caps=(), name='leasepair'):
    """two machines on the floor. Left: bought by the casino. Right: leased from its maker, with a fee meter on its
    glass. fee: (t_a, t_b) the meter counts to $47 a day; win: (t_a, t_b) the machine's own day, $385 won;
    cut: t the maker's share lights in the column at the side of the glass."""
    XS = (250, 1130)
    Y, Wd_, Hd = 300, 540, 250

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 110)
        dy = 14 * (1 - a)
        ul = eo(pr(t, t_lease, 0.5))
        for k, x in enumerate(XS):
            al = a if k == 0 else a * max(0.35, ul)
            cabinet(c, x, Y + dy, Wd_, Hd, al, t, lever=False, plaque=('bought' if k == 0 else ('leased' if ul > 0.5 else ' ')), stand=100)
            glass(c, x, Y + dy, Wd_, Hd, 18, al)
        # left glass: three reels at rest
        for r in range(3):
            rx = XS[0] + 60 + r * 150
            c.drawRoundRect(R_(rx, Y + 40 + dy, 120, Hd - 80), 10, 10, P('#F3EEE4', 0.9 * a))
            text(c, '7', rx + 60, Y + Hd / 2 + 48 + dy, F7, 130, Hs.ACC, 'c', 0.9 * a)
        label(c, 'owned by the casino', XS[0] + Wd_ / 2, Y + Hd + 316, 42, 0.9 * a, CREAM, 'c', F6)
        label(c, 'leased from its maker', XS[1] + Wd_ / 2, Y + Hd + 316, 42, 0.9 * ul * a, CREAM, 'c', F6)
        x = XS[1]
        # the maker's share, a light column at the side of the glass
        if cut is not None:
            uc = eio(pr(t, cut, 1.0))
            c.drawRoundRect(R_(x + 26, Y + 26 + dy, 26, Hd - 52), 10, 10, P('#1B1713', a))
            if uc > 0:
                hh = (Hd - 52) * 47 / 385 * uc
                c.drawRoundRect(R_(x + 26, Y + dy + Hd - 26 - hh, 26, hh), 6, 6, P(A(), a))
        uw = eo(pr(t, win[0] - 0.3, 0.4)) if win else 0.0
        if win and uw > 0:
            cx_ = x + 180
            label(c, 'won, a day', cx_, Y + 76 + dy, 32, 0.8 * uw, CREAM, 'c', F5)
            v = 385 * eo(pr(t, win[0], win[1] - win[0]))
            wv = tnum(None, '$385', 0, 0, 84, CREAM)
            tnum(c, f'${v:.0f}', cx_ + wv / 2, Y + 182 + dy, 84 * settle(t, win[1]), CREAM, uw)
        if fee:
            uf = eo(pr(t, fee[0] - 0.3, 0.4))
            if uf > 0:
                cx_ = x + lerp(Wd_ / 2, 432, uw)
                label(c, 'to the maker, a day', cx_, Y + 76 + dy, 32, 0.8 * uf * (1 - uw), CREAM, 'c', F5)
                label(c, 'to the maker', cx_, Y + 76 + dy, 32, 0.8 * uf * uw, CREAM, 'c', F5)
                v = 47 * eo(pr(t, fee[0], fee[1] - fee[0]))
                sz = lerp(116, 84, uw)
                wv = tnum(None, '$47', 0, 0, sz, CREAM)
                tnum(c, f'${v:.0f}', cx_ + wv / 2, Y + lerp(196, 182, uw) + dy, sz * settle(t, fee[1]), AT(), uf)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the baccarat felt ----------
def baccarat_scene(t0, t_drop, figs, head=None, lines=(), caps=(), name='baccarat'):
    """a baccarat table: two stacks of the month's bets (a year apart, the second 15% taller), and on the right what
    the house kept. figs: [(t, big text, 'line|line', accent, row 0|1)] on the right."""
    FXa, FY, FW, FH = 130, 150, 1660, 720
    SX = (430, 690)
    BASE = 740
    N0 = 24
    CHH = 12

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 84)
        felt(c, FXa, FY, FW, FH, a)
        # the printed layout along the top of the felt
        for k, wd in enumerate(('PLAYER', 'TIE', 'BANKER')):
            bx = 300 + k * 460
            c.drawRoundRect(R_(bx, 214, 380, 74), 37, 37, P(PRINT, 0.4 * a, stroke=3))
            text(c, wd, bx + 190, 264, F6, 34, PRINT, 'c', 0.6 * a, 5)
        # two stacks: September a year ago, and this September (15% more)
        ud = eo(pr(t, t_drop, 0.9))
        for k, x in enumerate(SX):
            n = N0 if k == 0 else int(round(N0 * lerp(1.0, 1.15, ud)))
            ua = a if k == 0 else a * eo(pr(t, t_drop - 0.4, 0.4))
            if ua <= 0:
                continue
            for i in range(n):
                chip_side(c, x, BASE - (i + 1) * CHH, 150, CHH, ua, CH_CR)
            label(c, 'Sept 2024' if k == 0 else 'Sept 2025', x, BASE + 46, 34, 0.85 * ua, CREAM, 'c', F5)
        if ud > 0:
            top = BASE - int(round(N0 * 1.15)) * CHH
            c.drawRoundRect(R_(SX[1] - 75, top - 30, 150, 5), 2, 2, P(AT(), ud))
            label(c, '+15%', SX[1], top - 50, 46, ud, AT(), 'c', F7)
        label(c, 'the money brought to the tables', (SX[0] + SX[1]) / 2, BASE + 88, 32, 0.7 * a, CREAM, 'c', F4)
        # what the house kept
        for (tf, big, small, acc, row) in figs:
            la = eo(pr(t, tf, 0.45))
            if la <= 0:
                continue
            y, sz = (470, 160) if row == 0 else (730, 110)
            fixfig(c, big, 1010, y, sz, la, AT() if acc else CREAM, 'l', acc=False)
            for j, part in enumerate(small.split('|')):
                label(c, part, 1016, y + 58 + j * 46, 36, 0.85 * la, CREAM, 'l', F4)
        swap_line(c, t, lines, 970)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a credit marker ----------
def marker_scene(t0, t_sign, figs, head=None, lines=(), caps=(), name='marker'):
    """a casino credit marker (an IOU signed at the table), a stack of them behind it; figures beside it.
    figs: [(t, big text, 'line|line', accent?, row)] row 0 or 1 on the right, each stays once in"""
    X, Y, SW, SH = 150, 250, 820, 520

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        c.saveLayerAlpha(None, int(255 * a))
        for k in (2, 1):
            c.drawRoundRect(R_(X + k * 16, Y - k * 16, SW, SH), 12, 12, P(mix(PAPER, '#8C8372', 0.35 + 0.15 * k)))
        paper(c, X, Y, SW, SH, 12)
        text(c, 'MARKER', X + 50, Y + 80, F7, 44, INK, 'l', 0.9, 6)
        typed(c, X + SW - 230, Y + 74, 180, 1.0, 4)
        c.drawRect(R_(X + 50, Y + 104, SW - 100, 3), P(Hs.ACC, 0.9))
        for k, (lab, yy) in enumerate((('pay to the order of', Y + 190), ('the sum of', Y + 290), ('signed', Y + 420))):
            text(c, lab, X + 50, yy, F5, 28, GREY, 'l', 1.0)
            c.drawRect(R_(X + 330, yy + 6, SW - 390, 2), P(INK, 0.35))
        typed(c, X + 340, Y + 186, 300, 1.0, 1)
        c.drawRoundRect(R_(X + 340, Y + 238, 200, 62), 6, 6, P(INK, 0.5, stroke=2))
        text(c, '$', X + 360, Y + 284, F6, 34, INK, 'l', 0.8)
        us = eio(pr(t, t_sign, 1.0))
        if us > 0:
            sig = skia.Path()
            pts = [(X + 350 + i * 9, Y + 418 - 22 * math.sin(i * 0.9) * (0.6 + 0.4 * math.cos(i * 0.37))) for i in range(40)]
            sig.moveTo(*pts[0])
            for p_ in pts[1:]:
                sig.lineTo(*p_)
            c.drawPath(trim(sig, 0, us), P('#2B2F6A', 0.9, stroke=4))
        c.restore()
        for (tf, big, small, *rest) in figs:
            acc = rest[0] if rest else False
            row = rest[1] if len(rest) > 1 else 0
            la = eo(pr(t, tf, 0.45))
            if la <= 0:
                continue
            y = 400 + row * 300
            v = big
            fixfig(c, v, 1100, y, 140, la, AT() if acc else CREAM, 'l', acc=False)
            for j, part in enumerate(small.split('|')):
                label(c, part, 1106, y + 62 + j * 48, 36, 0.85 * la, CREAM, 'l', F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a loss-discount schedule on a casino form ----------
def schedule_scene(t0, title, rows, back=None, foot=None, head=None, lines=(), caps=(), name='schedule'):
    """a casino's printed form: loss and discount, row by row. rows: [(t, loss, discount, accent?)]; a row of None
    is a faint gap (rows not spoken). back: (t_a, t_b, value, 'line') the money back on the marked row;
    foot: (t, text) the form's last line."""
    X, Y, PW, PH_ = 300, 200, 1320, 600

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 130)
        c.saveLayerAlpha(None, int(255 * a))
        y = Y + 14 * (1 - a)
        paper(c, X, y, PW, PH_, 14)
        text(c, title, X + 70, y + 80, F7, 38, INK, 'l', 0.9)
        text(c, 'as reported', X + PW - 70, y + 78, F4, 26, GREY, 'r', 1.0)
        c.drawRect(R_(X + 70, y + 104, PW - 140, 3), P(INK, 0.35))
        text(c, 'loss', X + 110, y + 162, F6, 30, GREY, 'l', 1.0)
        text(c, 'discount', X + 720, y + 162, F6, 30, GREY, 'r', 1.0)
        c.drawRect(R_(X + 70, y + 184, 700, 2), P(INK, 0.2))
        for i, (tr, loss, disc, *acc) in enumerate(rows):
            yy = y + 262 + i * 96
            if loss is None:
                u = eo(pr(t, tr, 0.5))
                for k in range(3):
                    c.drawCircle(X + 400 + k * 30, yy - 16, 5, P(INK, 0.3 * u))
                continue
            u = eo(pr(t, tr, 0.45))
            if u <= 0:
                continue
            if acc and acc[0]:
                c.drawRoundRect(R_(X + 86, yy - 58, 670 * eio(pr(t, tr + 0.3, 0.6)), 78), 8, 8, P(A(), 0.42))
            text(c, loss, X + 110, yy + 8 * (1 - u), F6, 52, INK, 'l', u)
            text(c, disc, X + 720, yy + 8 * (1 - u), F7, 52, INK, 'r', u)
        if back and t >= back[0] - 0.3:
            ba = eo(pr(t, back[0] - 0.3, 0.4))
            c.drawRect(R_(X + 790, y + 200, 3, 330), P(INK, 0.18 * ba))
            text(c, 'back to the player', X + 1060, y + 300, F5, 32, GREY, 'c', ba)
            v = back[2] * eo(pr(t, back[0], back[1] - back[0]))
            wv = tnum(None, f'${back[2]:,.0f}', 0, 0, 88, INK)
            tnum(c, f'${v:,.0f}', X + 1060 + wv / 2, y + 410, 88 * settle(t, back[1]), INK, ba, acc_units=False)
            text(c, back[3], X + 1060, y + 464, F4, 30, GREY, 'c', ba)
        if foot:
            uf = eo(pr(t, foot[0], 0.5))
            if uf > 0:
                c.drawRect(R_(X + 70, y + PH_ - 130, PW - 140, 2), P(INK, 0.2))
                text(c, foot[1], X + 110, y + PH_ - 66, F7, 44, Hs.ACC, 'l', uf)
        c.restore()
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- players cards ----------
def pcard(c, x, y, a, w=560, h=350, top=False):
    """a plain players-club card: no brand, a lit stripe, an embossed number"""
    if a <= 0:
        return
    soft(c, R_(x, y, w, h), 28, a)
    c.drawRoundRect(R_(x, y, w, h), 28, 28, lin(x, y, x + w, y + h, [(0, '#3A332A' if not top else '#16120F'), (1, '#211C17' if not top else '#0B0908')], a))
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R_(x, y, w, h), 28, 28), True)
    c.drawRect(R_(x, y + h * 0.62, w, h * 0.13), P(A(), 0.9 * a))
    c.restore()
    c.drawRoundRect(R_(x + 1, y + 1, w - 2, h - 2), 28, 28, P(A() if top else EDGE, (0.8 if top else 0.18) * a, stroke=3 if top else 2))
    text(c, 'PLAYERS CLUB', x + 40, y + 74, F7, 30, CREAM, 'l', 0.85 * a, 4)
    c.drawRoundRect(R_(x + 40, y + 110, 86, 64), 10, 10, P('#B9A473', 0.85 * a))
    c.drawRect(R_(x + 40, y + 140, 86, 2), P('#6B5A3B', a))
    c.drawRect(R_(x + 82, y + 110, 2, 64), P('#6B5A3B', a))
    for k in range(12):
        c.drawCircle(x + 48 + k * 22 + (k // 4) * 18, y + h - 44, 5, P(CREAM, 0.5 * a))


def players_scene(t0, cards=(), top=None, head=None, lines=(), caps=(), name='players'):
    """cards: [(t, name under it, (t_a, t_b, v, fmt))] two plain players cards with their member counts above;
    top: (t_card, t_fig, big, 'line|line') one dark card for the top tier, its figure beside it"""
    XS = (230, 1130)

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 96)
        for (tc, nm, fig), x in zip(cards, XS):
            u = eo(pr(t, tc - 0.4, 0.5)) * a
            pcard(c, x, 430 + 20 * (1 - u), u)
            label(c, nm, x + 280, 860, 40, 0.9 * u, CREAM, 'c', F6)
            ta, tb, v, fmt = fig
            if t >= ta - 0.15:
                fa = eo(pr(t, ta - 0.15, 0.35))
                wv = tnum(None, fmt(v), 0, 0, 150, CREAM)
                tnum(c, fmt(v * eo(pr(t, ta, tb - ta))), x + 280 + wv / 2, 330, 150 * settle(t, tb), CREAM, fa)
                label(c, 'members', x + 280, 382, 34, 0.75 * fa, CREAM, 'c', F4)
        if top:
            u = eo(pr(t, top[0], 0.5)) * a
            pcard(c, 260, 360 + 20 * (1 - u), u, top=True)
            label(c, 'by invitation only', 540, 790, 40, 0.9 * u, AT(), 'c', F6)
            ub = eo(pr(t, top[1], 0.5))
            if ub > 0:
                fixfig(c, top[2], 1000, 520, 150, ub, CREAM, 'l', acc=False)
                for j, part in enumerate(top[3].split('|')):
                    label(c, part, 1006, 596 + j * 50, 38, 0.85 * ub, CREAM, 'l', F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the theo slip ----------
def theo_scene(t0, rows, total, sub=None, head=None, lines=(), caps=(), name='theo'):
    """a slip from the players club worked by hand: rows [(t, label, value)] multiplied down to the theoretical loss.
    total: (t_a, t_b, value, fmt)"""
    SW, SH = 940, 800
    X, Y = W / 2 - SW / 2, 130

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        if sub:
            head_(c, t, (sub, t0), 92)
        c.saveLayerAlpha(None, int(255 * a))
        y = Y + 14 * (1 - a)
        paper(c, X, y, SW, SH, 10)
        text(c, 'THEORETICAL LOSS', X + 70, y + 86, F7, 40, INK, 'l', 0.9, 5)
        c.drawRect(R_(X + 70, y + 112, SW - 140, 3), P(INK, 0.3))
        for i, (tr, lab, val) in enumerate(rows):
            u = eo(pr(t, tr, 0.4))
            if u <= 0:
                continue
            yy = y + 200 + i * 92 + 8 * (1 - u)
            text(c, ('× ' if i else '') + lab, X + 90, yy, F5, 44, INK, 'l', u)
            text(c, val, X + SW - 90, yy, F7, 52, INK, 'r', u)
        yr = y + 200 + len(rows) * 92 - 40
        ta, tb, v, fmt = total
        if t >= ta - 0.4:
            fa = eo(pr(t, ta - 0.4, 0.4))
            c.drawRect(R_(X + 70, yr, (SW - 140) * fa, 4), P(INK, 0.6))
            text(c, 'theo', X + 90, yr + 120, F6, 48, INK, 'l', fa)
            c.drawRoundRect(R_(X + SW - 450, yr + 26, 380, 130), 10, 10, P(A(), 0.42 * fa))
            wv = tnum(None, fmt(v), 0, 0, 120, INK)
            tnum(c, fmt(v * eo(pr(t, ta, tb - ta))), X + SW - 90, yr + 134, 120 * settle(t, tb), INK, fa, acc_units=False)
        c.restore()
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the hotel folio ----------
def folio_scene(t0, rows, side=(), bracket=None, head=None, lines=(), caps=(), name='folio'):
    """a hotel bill for one night. rows: [(t, label, amount, accent?)]; side: [(t, big, 'line|line')] figures in the
    clear space on the right, replacing each other; bracket: (t, first row, last row, 'text|line') a bracket over
    some rows on the right with its words."""
    X, Y, BW, BH = 220, 130, 860, 790

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 92)
        c.saveLayerAlpha(None, int(255 * a))
        y = Y + 14 * (1 - a)
        paper(c, X, y, BW, BH, 12)
        text(c, 'GUEST FOLIO', X + 70, y + 84, F7, 40, INK, 'l', 0.9, 6)
        text(c, 'one night', X + BW - 70, y + 82, F4, 28, GREY, 'r', 1.0)
        c.drawRect(R_(X + 70, y + 110, BW - 140, 3), P(INK, 0.3))
        for k in range(2):
            typed(c, X + 70, y + 160 + k * 34, 340, 1.0, k + 3)
        for i, (tr, lab, amt, *acc) in enumerate(rows):
            u = eo(pr(t, tr, 0.4))
            if u <= 0:
                continue
            yy = y + 300 + i * 110
            if acc and acc[0]:
                c.drawRoundRect(R_(X + 54, yy - 60, (BW - 108) * eio(pr(t, tr + 0.2, 0.6)), 82), 8, 8, P(A(), 0.42))
            text(c, lab, X + 80, yy + 6 * (1 - u), F5, 50, INK, 'l', u)
            text(c, amt, X + BW - 80, yy + 6 * (1 - u), F7, 54, INK, 'r', u)
        c.drawRect(R_(X + 70, y + BH - 150, BW - 140, 2), P(INK, 0.2))
        typed(c, X + 70, y + BH - 90, 300, 1.0, 7)
        c.restore()
        for i, (ts, big, small) in enumerate(side):
            la = sw_a(t, side, i)
            if la > 0:
                fixfig(c, big, 1200, 470, 170, la, AT(), 'l', acc=False)
                for j, part in enumerate(small.split('|')):
                    label(c, part, 1206, 548 + j * 50, 38, 0.85 * la, CREAM, 'l', F4)
        if bracket:
            ub = eo(pr(t, bracket[0], 0.6))
            if ub > 0:
                y0_ = Y + 300 + bracket[1] * 110 - 70
                y1_ = Y + 300 + bracket[2] * 110 + 30
                bx = X + BW + 40
                c.drawRoundRect(R_(bx, y0_, 6, (y1_ - y0_) * ub), 3, 3, P(AT(), 0.9))
                c.drawRect(R_(bx - 20, y0_, 26, 5), P(AT(), 0.9 * ub))
                c.drawRect(R_(bx - 20, y0_ + (y1_ - y0_) * ub - 5, 26, 5), P(AT(), 0.9 * ub))
                for j, part in enumerate(bracket[3].split('|')):
                    label(c, part, bx + 50, (y0_ + y1_) / 2 - 10 + j * 52, 44 if j == 0 else 38, ub, AT() if j == 0 else CREAM, 'l', F6 if j == 0 else F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the Sphere ----------
def sphere_scene(t0, rows, head=None, lines=(), caps=(), name='sphere'):
    """the venue as a solid ball of lights on its base; rows [(label, t_a, t_b, v0, v1, fmt, accent?)] lit one by
    one on a panel beside it"""
    CX, CY, R = 520, 500, 330

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 72)
        sp = P('#000000', 0.55 * a)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 40))
        c.drawOval(skia.Rect.MakeLTRB(CX - R * 1.05, CY + R * 0.86, CX + R * 1.05, CY + R * 1.12), sp)
        panel(c, CX - 300, CY + R * 0.86, 600, 70, 16, a, fill=PAN2)
        g = P(A(), 0.22 * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 60))
        c.drawCircle(CX, CY, R * 1.02, g)
        c.drawCircle(CX, CY, R, rad(CX - R * 0.35, CY - R * 0.4, R * 1.5, [(0, '#3A2F22'), (1, '#0E0C0A')], a))
        c.save()
        c.clipPath(skia.Path().addCircle(CX, CY, R), True)
        st = 26
        sweep = (t - t0) * 0.35
        for j in range(-13, 14):
            yy = CY + j * st
            hw = math.sqrt(max(0.0, R * R - (j * st) ** 2))
            if hw < 4:
                continue
            n = int(hw * 2 / st)
            for i in range(n + 1):
                xx = CX - hw + i * (2 * hw / max(n, 1))
                nx, ny = (xx - CX) / R, (yy - CY) / R
                b = 0.5 + 0.5 * math.sin(nx * 4.0 + ny * 2.0 - sweep * 6.0)
                shade = clamp(0.25 + 0.75 * (1 - (nx + 0.3) ** 2 - (ny + 0.35) ** 2))
                col_ = mix(WARM, A(), b)
                c.drawCircle(xx, yy, 6.2 * (0.55 + 0.45 * shade), P(col_, (0.25 + 0.75 * b) * shade * a))
        c.restore()
        c.drawCircle(CX, CY, R, P(EDGE, 0.14 * a, stroke=2))
        # the panel of figures
        n = len(rows)
        rh, pw = 138, 780
        ph = 40 + n * rh + (n - 1) * 16 + 40
        mx, my = 1030, 520 - ph / 2
        panel(c, mx, my, pw, ph, 26, a)
        y = my + 40
        for (lab, ta, tb, v0, v1, fmt, *acc) in rows:
            ra = eo(pr(t, ta - 0.5, 0.4)) * a
            glass(c, mx + 34, y, pw - 68, rh, 14, a)
            if ra > 0:
                label(c, lab, mx + 66, y + rh / 2 + 12, 34, 0.78 * ra, CREAM, 'l', F5)
                if t >= ta - 0.02:
                    u = eo(pr(t, ta, max(tb - ta, 0.01)))
                    sz = fit(fmt(v1), 96, pw - 140 - tw(lab, F5, 34) - 40) * settle(t, tb)
                    tnum(c, fmt(lerp(v0, v1, u)), mx + pw - 62, y + rh / 2 + sz * 0.36, sz, AT() if (acc and acc[0]) else CREAM, ra)
            y += rh + 16
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- a row of casino towers ----------
def mini_tower(c, x, base, w, h, a, dark=0.0, fall=0.0, glow=0.0, seed=0):
    """one resort tower, small: a lit slab on a podium. dark: the windows go out; fall: it comes down (0..1)"""
    if a <= 0:
        return
    pw_, ph_ = w + 50, 46
    hh = h * (1 - eio(fall))
    if glow > 0:
        g = P(A(), 0.35 * glow * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 30))
        c.drawRect(R_(x - w / 2, base - ph_ - hh, w, hh), g)
    if hh > 2:
        top = base - ph_ - hh
        c.save()
        c.clipRect(R_(x - w / 2 - 12, top - 12, w + 24, hh + 12))
        top0 = base - ph_ - h
        dy = top - top0
        c.translate(0, dy)
        c.drawRoundRect(R_(x - w / 2, top0, w, h + 6), 6, 6, P(PAN, a))
        c.drawRoundRect(R_(x - w / 2 - 6, top0 - 8, w + 12, 12), 4, 4, P(PAN2, a))
        cols, rows = max(3, int(w / 20)), max(6, int(h / 22))
        cw, chh = w / (cols + 0.6), h / (rows + 0.6)
        for j in range(rows):
            for i in range(cols):
                on = ((i * 7 + j * 13 + seed * 5 + (i * j) % 5) % 10) < 7
                wx = x - w / 2 + cw * (0.3 + i) + cw * 0.15
                wy = top0 + chh * (0.4 + j) + chh * 0.2
                col_ = mix(WARM if on else '#0E0C0A', '#0E0C0A', dark)
                c.drawRect(R_(wx, wy, cw * 0.7, chh * 0.55), P(col_, 0.9 * a))
        c.drawRoundRect(R_(x - w / 2 + 1, top0 + 1, w - 2, h + 4), 6, 6, P(EDGE, 0.12 * a, stroke=2))
        c.restore()
    # podium
    if fall < 0.98:
        pa = a * (1 - clamp((fall - 0.6) / 0.4))
        c.drawRoundRect(R_(x - pw_ / 2, base - ph_, pw_, ph_), 8, 8, P(PAN2, pa))
        c.drawRect(R_(x - pw_ / 2 + 12, base - ph_ + 12, pw_ - 24, 7), P(mix(WARM, '#0E0C0A', dark), 0.6 * pa))
    if fall > 0:
        # rubble, then the dust going up and away
        ra = clamp(fall * 2)
        c.drawRoundRect(R_(x - pw_ / 2 - 10, base - 22 * ra, pw_ + 20, 22 * ra), 8, 8, P('#3A332A', a))
        du = clamp(fall * 1.4) * (1 - clamp((fall - 0.7) / 0.3))
        if du > 0:
            for k in range(9):
                ox = (k - 4) * w * 0.32
                oy = -h * (0.15 + 0.55 * fall) * (0.6 + 0.4 * ((k * 5) % 3) / 2)
                rr = w * (0.5 + 0.5 * fall) * (0.7 + 0.3 * (k % 3) / 2)
                d = P('#8C8372', 0.35 * du * a)
                d.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 24))
                c.drawCircle(x + ox, base + oy, rr, d)


def skyline_scene(t0, n, events, fig=None, flines=(), head=None, lines=(), caps=(), base=820, x0=170, x1=1750, hmin=200, hmax=430, name='skyline'):
    """a row of n resort towers. events: {index: (kind 'dark'|'fall', t, 'name|line')} the tower goes dark or comes
    down at t, its name under it; fig: phases of a figure in the clear sky above; flines: [(t, text)] under it"""
    step = (x1 - x0) / max(n - 1, 1)
    spec = []
    for i in range(n):
        h = hmin + (hmax - hmin) * (((i * 7 + 3) % 5) / 4.0)
        w = 64 + 26 * (((i * 3 + 1) % 3) / 2.0)
        spec.append((x0 + i * step, w, h))

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 62)
        for i, (x, w, h) in enumerate(spec):
            dark = fall = glow = 0.0
            ev = events.get(i)
            if ev:
                kind, te, _ = ev
                if kind == 'dark':
                    dark = eio(pr(t, te, 1.0))
                    glow = math.sin(math.pi * clamp(pr(t, te - 0.6, 1.2))) * 0.8
                else:
                    fall = clamp(pr(t, te, 2.2))
            mini_tower(c, x, base, w, h, a * (0.92 if not ev else 1.0), dark, fall, glow, i)
        c.drawRoundRect(R_(x0 - 120, base, x1 - x0 + 240, 7), 3, 3, P(EDGE, 0.28 * a))
        for i, ev in events.items():
            kind, te, nm = ev
            u = eo(pr(t, te - 0.2, 0.5))
            if u <= 0:
                continue
            x = spec[i][0]
            c.drawRect(R_(x - 1.5, base + 16, 3, 26), P(AT(), 0.8 * u))
            parts = nm.split('|')
            label(c, parts[0], x, base + 80, 34, u, AT(), 'c', F6)
            for j, part in enumerate(parts[1:]):
                label(c, part, x, base + 120 + j * 38, 30, 0.85 * u, CREAM, 'c', F4)
        if fig:
            bigfig(c, t, fig, W / 2, 230, 130, CREAM, 'c', 900)
        for i, (tl, txt) in enumerate(flines):
            la = sw_a(t, flines, i)
            if la > 0:
                label(c, txt, W / 2, 290, 38, 0.85 * la, CREAM, 'c', F4)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the race along the Strip ----------
def race_scene(t0, fig, flines=(), head=None, lines=(), caps=(), name='race'):
    """towers along the back, the pit building, the circuit with its kerbs and a grandstand; cars' lights stream
    past. fig: phases of a figure in the clear sky above; flines: [(t, text)] under it"""
    spec = [(150 + i * 136, 60 + 20 * ((i * 3) % 3) / 2, 130 + 120 * (((i * 7 + 2) % 5) / 4.0)) for i in range(13)]

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 62)
        for i, (x, w, h) in enumerate(spec):
            mini_tower(c, x, 640, w, h, a * 0.85, seed=i + 3)
        # the pit building
        panel(c, 220, 560, 820, 90, 10, a, fill=PAN2)
        for k in range(12):
            c.drawRoundRect(R_(250 + k * 66, 586, 46, 34), 4, 4, P(WARM, 0.55 * a))
        # the track
        c.drawRect(R_(60, 660, 1800, 150), P('#1A1714', a))
        for k in range(46):
            c.drawRect(R_(60 + k * 40, 660, 40, 12), P(A() if k % 2 else CREAM, 0.85 * a))
            c.drawRect(R_(60 + k * 40, 798, 40, 12), P(CREAM if k % 2 else A(), 0.85 * a))
        for k in range(18):
            c.drawRect(R_(80 + k * 104, 733, 56, 5), P(CREAM, 0.25 * a))
        for q in range(3):
            f_ = ((t - t0) * 0.45 + q * 0.37) % 1.0
            xx = lerp(-200, 2100, f_)
            yy = 705 + q * 40
            g = P(A() if q != 1 else WARM, 0.55 * a)
            g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 10))
            c.drawRoundRect(R_(xx - 260, yy - 6, 260, 12), 6, 6, g)
            c.drawRoundRect(R_(xx - 40, yy - 5, 46, 10), 5, 5, P(CREAM, 0.9 * a))
        # the grandstand
        for k in range(4):
            c.drawRoundRect(R_(1120 + k * 22, 830 + k * 18, 640 - k * 44, 22), 4, 4, P(PAN2 if k % 2 else PAN, a))
        bigfig(c, t, fig, W / 2, 230, 140, CREAM, 'c', 900)
        for i, (tl, txt) in enumerate(flines):
            la = sw_a(t, flines, i)
            if la > 0:
                label(c, txt, W / 2, 292, 38, 0.85 * la, CREAM, 'c', F4)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the stadium paid from the room tax ----------
def stadium_scene(t0, t_tax, t_pub, t_team, tax_text, pub, team, head=None, lines=(), caps=(), name='stadium'):
    """a resort tower and a guest's room bill with its tax line; the bill's tax flows into a stadium bowl seen from
    above, whose seat sections light by who paid. pub/team: (big text, 'line') figures over the bowl"""
    BX, BY, RX_, RY_ = 1440, 640, 330, 220
    NS = 36
    SH = 750 / 1970

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 72)
        tower(c, 300, 900, a, 0.5)
        # the room bill
        c.saveLayerAlpha(None, int(255 * a))
        sx, sy, sw_, sh_ = 560, 470, 380, 330
        paper(c, sx, sy, sw_, sh_, 10)
        text(c, 'ROOM BILL', sx + 36, sy + 60, F7, 28, INK, 'l', 0.9, 4)
        c.drawRect(R_(sx + 36, sy + 78, sw_ - 72, 2), P(INK, 0.3))
        typed(c, sx + 36, sy + 130, 200, 1.0, 2)
        typed(c, sx + 36, sy + 176, 160, 1.0, 5)
        ut = eo(pr(t, t_tax, 0.45))
        if ut > 0:
            c.drawRoundRect(R_(sx + 22, sy + 210, (sw_ - 44) * eio(pr(t, t_tax + 0.2, 0.6)), 70), 8, 8, P(A(), 0.42))
            text(c, 'room tax', sx + 36, sy + 258, F5, 34, INK, 'l', ut)
            text(c, tax_text, sx + sw_ - 36, sy + 258, F7, 38, INK, 'r', ut)
        c.restore()
        # the bowl
        up = eio(pr(t, t_pub, 1.2))
        ut2 = eio(pr(t, t_team, 1.0))
        sp = P('#000000', 0.5 * a)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 30))
        c.drawOval(skia.Rect.MakeLTRB(BX - RX_, BY - RY_ + 24, BX + RX_, BY + RY_ + 24), sp)
        c.drawOval(skia.Rect.MakeLTRB(BX - RX_, BY - RY_, BX + RX_, BY + RY_), P(PAN2, a))
        npub = int(round(NS * SH))
        for k in range(NS):
            a0 = -90 + k * 360 / NS
            pth = skia.Path()
            pth.arcTo(skia.Rect.MakeLTRB(BX - RX_ + 16, BY - RY_ + 16, BX + RX_ - 16, BY + RY_ - 16), a0 + 1, 360 / NS - 2, True)
            pth.arcTo(skia.Rect.MakeLTRB(BX - RX_ * 0.62, BY - RY_ * 0.62, BX + RX_ * 0.62, BY + RY_ * 0.62), a0 + 360 / NS - 1, -(360 / NS - 2), False)
            pth.close()
            if k < npub:
                col_ = mix('#4A4136', A(), clamp(up * npub - k))
            else:
                col_ = mix('#4A4136', CH_CR, clamp(ut2 * (NS - npub) - (k - npub)))
            c.drawPath(pth, P(col_, a))
        c.drawOval(skia.Rect.MakeLTRB(BX - RX_ * 0.6, BY - RY_ * 0.6, BX + RX_ * 0.6, BY + RY_ * 0.6), P('#2F5A3A', a))
        for k in range(-3, 4):
            xx = BX + k * RX_ * 0.12
            c.drawRect(R_(xx - 1.5, BY - RY_ * 0.36, 3, RY_ * 0.72), P(CREAM, 0.35 * a))
        # the flow from the bill to the bowl
        if ut > 0 and t > t_tax + 0.6:
            for q in range(5):
                f_ = ((t - t_tax) * 0.5 + q / 5) % 1
                xx = lerp(sx + sw_ + 10, BX - RX_ + 30, f_)
                yy = lerp(sy + 245, BY, f_) - 70 * math.sin(math.pi * f_)
                chip_top(c, xx, yy, 14, ut * math.sin(math.pi * f_), A(), CREAM, n=6)
        for (big, small), tt, x, col_ in ((pub, t_pub, BX - 170, AT()), (team, t_team, BX + 170, CREAM)):
            u = eo(pr(t, tt, 0.5))
            if u > 0:
                fixfig(c, big, x, 280, 96, u, col_, 'c', acc=False)
                label(c, small, x, 330, 32, 0.85 * u, CREAM, 'c', F4)
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- stacks of chips sized to a win ----------
def stacks_scene(t0, stacks, scale, taxes=(), head=None, lines=(), caps=(), hmax=500, base=800, name='stacks'):
    """stacks: [(x, labels [(t, text)], grow [(t, value, seconds)], figs phases or None, t_in, t_out)] chips stacked
    to the value (scale = the value at hmax); a figure rides on top of each. taxes: [(index, t, share, 'text|line', 'l'|'r')]
    the top share of a stack turns the accent, with words beside it"""
    CHH = 13

    def height(grow, t):
        v = 0.0
        for (tg, val, dur) in grow:
            if t >= tg:
                v = lerp(v, val, eio(pr(t, tg, max(dur, 0.01))))
        return v

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 72)
        c.drawRoundRect(R_(240, base + 2, 1440, 16), 8, 8, P(PAN2, a))
        for si, (x, labels, grow, figs, t_in, t_out) in enumerate(stacks):
            ua = a * eo(pr(t, t_in, 0.5)) * (1 - (eo(pr(t, t_out, 0.5)) if t_out else 0))
            if ua <= 0:
                continue
            v = height(grow, t)
            hpx = hmax * v / scale
            n = int(hpx / CHH)
            fr = hpx / CHH - n
            tax = [tx for tx in taxes if tx[0] == si]
            tsh = 0.0
            if tax:
                tsh = tax[0][2] * eio(pr(t, tax[0][1], 0.9))
            ntax = int(round((n + fr) * tsh))
            tot = n + (1 if fr > 0.05 else 0)
            for i in range(tot):
                hot = i >= tot - ntax
                chip_side(c, x, base - (i + 1) * CHH, 240, CHH, ua * (fr if i == n else 1.0) if i == n else ua, A() if hot else CH_CR)
            top = base - tot * CHH
            if figs:
                if t >= figs[0][0] - 0.15:
                    s, sfull, tb = fig_value(figs, t)
                    fa = eo(pr(t, figs[0][0] - 0.15, 0.35)) * ua
                    sz = fit(sfull, 92, 560, 60)
                    wv = tnum(None, sfull, 0, 0, sz, CREAM)
                    tnum(c, s, x + wv / 2, top - 34, sz * settle(t, tb), CREAM, fa)
            for i, (tl, txt) in enumerate(labels):
                la = sw_a(t, labels, i) if len(labels) > 1 else eo(pr(t, tl, 0.45))
                label(c, txt, x, base + 66, 40, la * ua, CREAM, 'c', F6)
            if tax and tsh > 0:
                txa = eo(pr(t, tax[0][1] + 0.4, 0.5)) * ua
                ty = top + ntax * CHH / 2
                sd = tax[0][4] if len(tax[0]) > 4 else 'r'
                if sd == 'r':
                    lead(c, x + 128, ty, x + 200, ty + 14, tax[0][3], txa, 'l', 38)
                else:
                    lead(c, x - 128, ty, x - 200, ty + 14, tax[0][3], txa, 'r', 38)
        swap_line(c, t, lines, 1000)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the junket register ----------
def junket_scene(t0, t_list, t_cut, total=235, left=18, head=None, lines=(), caps=(), name='junkets'):
    """a register of licensed junket operators: 235 entries fill the page, then all but 18 are struck off"""
    X, Y, PW, PH_ = 200, 130, 1520, 790
    COLS = 15
    rows_ = int(math.ceil(total / COLS))
    keep = set(range(0, total, max(1, total // left)))
    keep = set(sorted(keep)[:left])

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        c.saveLayerAlpha(None, int(255 * a))
        y = Y + 14 * (1 - a)
        paper(c, X, y, PW, PH_, 14)
        text(c, 'Licensed junket operators', X + 70, y + 84, F7, 40, INK, 'l', 0.9)
        text(c, 'Macau', X + 70, y + 126, F4, 28, GREY, 'l', 1.0)
        c.drawRect(R_(X + 70, y + 150, PW - 140, 3), P(INK, 0.3))
        cw = (PW - 140) / COLS
        rh = (PH_ - 230) / rows_
        shown = 0
        struck = 0
        for i in range(total):
            r, k = divmod(i, COLS)
            ui = eo(pr(t, t_list + 1.6 * i / total, 0.25))
            if ui <= 0:
                continue
            shown += 1
            ex, ey = X + 70 + k * cw, y + 196 + r * rh
            if i in keep:
                us = 0.0
            else:
                order = (i * 37) % total
                us = eo(pr(t, t_cut + 1.6 * order / total, 0.3))
                if t >= t_cut + 1.6 * order / total:
                    struck += 1
            ln = cw * (0.5 + 0.35 * ((i * 13) % 7) / 6)
            c.drawRoundRect(R_(ex + 6, ey, ln, 10), 4, 4, P(INK, (0.4 - 0.3 * us) * ui))
            if us > 0:
                c.drawRect(R_(ex, ey + 3, (ln + 12) * us, 4), P(Hs.ACC, 0.9 * ui))
            if i in keep and t >= t_cut + 1.0:
                c.drawRoundRect(R_(ex + 6, ey, ln, 10), 4, 4, P(INK, 0.85))
        cnt = shown - struck
        wv = tnum(None, str(total), 0, 0, 110, INK)
        tnum(c, str(cnt), X + PW - 70, y + 118, 110 * settle(t, t_cut + 1.9 if t >= t_cut else t_list + 1.6), INK, 1.0, acc_units=False)
        c.restore()
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- the licence on the wall, and the bill for the investigation ----------
def certificate(c, x, y, w, h, a, glow=0.0):
    if a <= 0:
        return
    if glow > 0:
        g = P(A(), 0.35 * glow * a)
        g.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 40))
        c.drawRoundRect(R_(x - 10, y - 10, w + 20, h + 20), 12, 12, g)
    soft(c, R_(x, y, w, h), 8, a, 30, 22, 0.55)
    c.drawRoundRect(R_(x, y, w, h), 8, 8, P('#4A3726', a))
    c.drawRoundRect(R_(x + 10, y + 10, w - 20, h - 20), 4, 4, P('#2B1F15', a))
    px, py, pw, ph = x + 34, y + 34, w - 68, h - 68
    c.drawRect(R_(px, py, pw, ph), P(PAPER, a))
    c.drawRect(R_(px + 18, py + 18, pw - 36, ph - 36), P(INK, 0.25 * a, stroke=2))
    text(c, 'GAMING LICENSE', px + pw / 2, py + 96, F7, 44, INK, 'c', 0.9 * a, 6)
    c.drawRect(R_(px + pw / 2 - 120, py + 122, 240, 3), P(Hs.ACC, 0.9 * a))
    for k in range(5):
        lw = pw - 160 - 60 * (k % 2)
        c.drawRoundRect(R_(px + pw / 2 - lw / 2, py + 180 + k * 40, lw, 9), 4, 4, P(INK, 0.16 * a))
    sx, sy = px + 110, py + ph - 110
    for k in (-1, 1):
        rb = mkpath([(sx + 18 * k, sy + 30), (sx + 34 * k, sy + 96), (sx + 10 * k, sy + 80)], True)
        c.drawPath(rb, P(Hs.ACC, 0.85 * a))
    c.drawCircle(sx, sy, 50, P(Hs.ACC, a))
    c.drawCircle(sx, sy, 38, P(Hs.ON_ACC, 0.7 * a, stroke=3))
    c.drawRect(R_(px + pw - 300, py + ph - 90, 220, 2), P(INK, 0.4 * a))
    sig = skia.Path()
    pts = [(px + pw - 290 + i * 5.2, py + ph - 100 - 14 * math.sin(i * 0.8) * (0.6 + 0.4 * math.cos(i * 0.31))) for i in range(40)]
    sig.moveTo(*pts[0])
    for p_ in pts[1:]:
        sig.lineTo(*p_)
    c.drawPath(sig, P('#2B2F6A', 0.8 * a, stroke=3))


def licence_scene(t0, bill=None, cx=500, glow=None, head=None, lines=(), caps=(), name='licence'):
    """the licence framed on the wall; bill: (t_in, rows [(t, label, value, accent?)], foot (t, text)) the bill for
    the investigation beside it; glow: t the licence lights"""
    CW_, CH_ = 640, 760

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 72)
        gl = eo(pr(t, glow, 0.8)) if glow is not None else 0.0
        certificate(c, cx - CW_ / 2, 140, CW_, CH_, a, gl)
        if bill:
            tb_, rows, foot = bill
            ub = eo(pr(t, tb_, 0.5))
            if ub > 0:
                c.saveLayerAlpha(None, int(255 * ub * a))
                X, Y, BW, BH = 940, 130 + 14 * (1 - ub), 840, 800
                paper(c, X, Y, BW, BH, 12)
                text(c, 'INVESTIGATION', X + 60, Y + 80, F7, 36, INK, 'l', 0.9, 5)
                text(c, 'paid by the applicant', X + BW - 60, Y + 78, F4, 28, GREY, 'r', 1.0)
                c.drawRect(R_(X + 60, Y + 104, BW - 120, 3), P(INK, 0.3))
                for i, (tr, lab, val, *acc) in enumerate(rows):
                    u = eo(pr(t, tr, 0.4))
                    if u <= 0:
                        continue
                    yy = Y + 186 + i * 86 + 6 * (1 - u)
                    if val is None:
                        bx = X + 60
                        c.drawRoundRect(R_(bx, yy - 40, 48, 48), 9, 9, P(INK, 0.85 * u, stroke=4))
                        uk = eio(pr(t, tr + 0.15, 0.35))
                        if uk > 0:
                            ck = mkpath([(bx + 10, yy - 16), (bx + 21, yy - 4), (bx + 40, yy - 32)])
                            c.drawPath(trim(ck, 0, uk), P(Hs.ACC, 1.0, stroke=7))
                        text(c, lab, bx + 76, yy, F6, 44, INK, 'l', u)
                    else:
                        text(c, lab, X + 60, yy, F5, 40, INK, 'l', u)
                        text(c, val, X + BW - 60, yy, F7, 48, INK, 'r', u)
                if foot:
                    uf = eo(pr(t, foot[0], 0.5))
                    if uf > 0:
                        c.drawRoundRect(R_(X + 44, Y + BH - 136, (BW - 88) * eio(pr(t, foot[0] + 0.2, 0.6)), 82), 8, 8, P(A(), 0.42))
                        text(c, foot[1], X + 60, Y + BH - 80, F7, 44, INK, 'l', uf)
                c.restore()
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn


# ---------- notices of fine ----------
def notices_scene(t0, notes, head=None, lines=(), caps=(), name='notices'):
    """up to four paper notices of fine in a row. notes: [(slot 0..3, t, (t_a, t_b, value, fmt), 'who|year', note, accent?)]"""
    NW, NH, GAP = 390, 600, 40
    nvis = max(n[0] for n in notes) + 1
    X0 = W / 2 - (nvis * NW + (nvis - 1) * GAP) / 2
    Y = 210

    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.5))
        if a <= 0:
            return
        head_(c, t, head, 92)
        for (slot, tn, fig, who, note_, *acc) in notes:
            u = eo(pr(t, tn - 0.3, 0.5)) * a
            if u <= 0:
                continue
            x, y = X0 + slot * (NW + GAP), Y + 26 * (1 - u)
            c.saveLayerAlpha(None, int(255 * u))
            paper(c, x, y, NW, NH, 12)
            text(c, 'NOTICE OF FINE', x + NW / 2, y + 70, F7, 28, INK, 'c', 0.85, 4)
            c.drawRect(R_(x + 40, y + 92, NW - 80, 2), P(INK, 0.3))
            for j, part in enumerate(who.split('|')):
                text(c, part, x + NW / 2, y + 152 + j * 40, F6, 32, INK, 'c', 0.9)
            ta, tb, v, fmt = fig
            hot = acc and acc[0]
            if hot:
                c.drawRoundRect(R_(x + 24, y + 270, NW - 48, 150), 10, 10, P(A(), 0.42 * eio(pr(t, ta, 0.6))))
            if t >= ta - 0.05:
                s = fmt(v * eo(pr(t, ta, tb - ta)))
                sz = fit(fmt(v), 104, NW - 70, 60)
                wv = tnum(None, fmt(v), 0, 0, sz, INK)
                tnum(c, s, x + NW / 2 + wv / 2, y + 382, sz * settle(t, tb), INK, 1.0, acc_units=False)
            c.drawRect(R_(x + 40, y + 460, NW - 80, 2), P(INK, 0.2))
            for j, part in enumerate(note_.split('|')):
                text(c, part, x + NW / 2, y + 520 + j * 40, F5, 32, Hs.ACC if hot and j == 0 else INK, 'c', 0.9)
            c.restore()
        swap_line(c, t, lines, 990)
        tail(c, t, caps, None, 1040)
    fn.__name__ = name
    return fn
