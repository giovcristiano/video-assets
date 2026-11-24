"""The 20-minute cut: nine new chapters between "the biggest franchisee on Earth" and the verdict.
Everything up to 587.93 s is the approved picture; the verdict scenes (t3.py) follow the new chapters because their
times come from the marks file. Timeline: vo4/marks4.json (engine/marks4.py)."""
import os, sys
os.environ['ECO_MARKS'] = '/home/claude/eco/vo4/marks4.json'
sys.path.insert(0, '/home/claude/eco/engine')
import t3
from t3 import *

OLD_D01 = 591.019          # where the verdict began in the 10:40 cut: the photo before it keeps its approved move
pct = lambda v: f'{v:.0f}%'
fUSD = lambda v: f'${v:.0f}'
fM2 = lambda v: f'${v:.2f}M'
fM0 = lambda v: f'${v:.0f}M'


def const(s):
    return lambda v: s


# ---------- builders ----------
def PH(name, t0, t1, z0=1.02, z1=1.08, f0=(0.5, 0.5), f1=None, place=None, shade=0.55, cf=None):
    return ph(name, t0, t1, z0, z1, f0, f1, place, cf, shade)


def photo_cap(name, t0, t1, z0, z1, f0, f1, place, caps, shade=0.7):
    """a photograph with gold-key captions; the place line steps aside while a caption is up"""
    def fn(c, t):
        photo_scene(c, t, t0, t1, name, z0, z1, f0, f1, None, None, None, shade)
        busy = 0.0
        for (a, b, pre, key, post) in caps:
            busy = max(busy, eo(pr(t, a - 0.3, 0.3)) * (1 - eo(pr(t, b - 0.1, 0.3))))
            cap2(c, t, a, b, pre, key, post)
        if place:
            pa = eo(pr(t, t0 + 0.35, 0.6)) * (1 - busy)
            text(c, place, 84, H - 74, F5, 30, CREAM, 'l', 0.95 * pa)
    return fn


def product(name, t0, t1, aspect, label=None, zoom=(0.86, 0.92)):
    """a studio photograph on white, as with the Big Mac in minute two"""
    def fn(c, t):
        u = clamp((t - t0) / (t1 - t0 + 0.6))
        c.drawRect(skia.Rect.MakeWH(W, H), P('#FFFFFF'))
        hh = H * lerp(zoom[0], zoom[1], u)
        ww = hh * aspect
        photo(c, name, W / 2 - ww / 2, H / 2 - hh / 2 - 6, ww, hh, 1.0, 0.5, 0.5, grade(1.03, 0.95, (1.0, 1.0, 0.98), -0.03))
        c.drawRect(skia.Rect.MakeWH(W, H), P('#1a130a', 0.10))
        vignette(c, 0.5, inner=0.42)
        if label:
            a = eo(pr(t, t0 + 0.35, 0.6))
            text(c, label, 84, H - 74, F5, 30, INK, 'l', 0.8 * a)
    return fn


def ledger_scene(title, rows, t0, total=None, mark=None, cw=1240, vsize=46):
    """the paper card, with rows that arrive as they are spoken. rows: (label, value, t_in); total: (label, value, t_in);
    mark: (row index or 'total', t_mark)"""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.45))
        n = len(rows) + (1 if total else 0)
        ch = 190 + n * 96 + (30 if total else 0)
        x, y = W / 2 - cw / 2, H / 2 - ch / 2 + 24 * (1 - a)
        c.saveLayerAlpha(None, int(255 * a))
        sp = P('#000000', 0.55)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 34))
        rrect(c, x + 6, y + 26, cw - 12, ch, 26, sp)
        rrect(c, x, y, cw, ch, 26, P(PAPER))
        text(c, title, x + 72, y + 92, F5, 28, '#7A7166', 'l')
        ry = y + 196
        ty = ry + len(rows) * 96 + 26
        if mark:
            u = eio(pr(t, mark[1], 0.8))
            my = (ty if mark[0] == 'total' else ry + mark[0] * 96) - 50
            marker(c, x + 56, my, cw - 112, 70, u)
        for i, (k, v, ti) in enumerate(rows):
            ra = eo(pr(t, ti, 0.45))
            yy = ry + i * 96 + 8 * (1 - ra)
            hot = bool(mark) and mark[0] == i
            text(c, k, x + 72, yy, F6 if hot else F5, vsize, INK, 'l', ra)
            text(c, v, x + cw - 72, yy, F7 if hot else F5, vsize, INK, 'r', ra)
        if total:
            ra = eo(pr(t, total[2], 0.45))
            c.drawLine(x + 72, ty - 76, x + cw - 72, ty - 76, P('#1B1713', 0.25 * ra, stroke=2))
            hot = bool(mark) and mark[0] == 'total'
            text(c, total[0], x + 72, ty, F6 if hot else F5, vsize, INK, 'l', ra)
            text(c, total[1], x + cw - 72, ty, F7 if hot else F5, vsize, INK, 'r', ra)
        c.restore()
    return fn


def lot_scene(t0, t_gold, caps, t_bgold=None):
    def fn(c, t):
        stage(c, t)
        lot(c, eo(pr(t, t0, 0.5)), gold=eo(pr(t, t_gold, 0.8)), bgold=eo(pr(t, t_bgold, 0.8)) if t_bgold else 0.0, draw=eo(pr(t, t0, 1.0)))
        for (a, b, pre, key, post) in caps:
            cap2(c, t, a, b, pre, key, post)
    return fn


# ---------- new drawings ----------
RANGE = [(240, 0.50), (520, 0.74), (850, 0.92), (1210, 1.08), (1640, 1.50)]      # five restaurants, slowest to busiest


def sc_range(c, t):
    """nobody owns the average restaurant: the same building at five sizes"""
    stage(c, t)
    t0 = C('e04', -0.25)
    hi = eo(pr(t, C('e04', 3.6), 0.6))                       # the busiest lights up
    lo = eo(pr(t, C('e06', 0.4), 0.6))                       # then the slowest
    mid = eo(pr(t, C('e08', 0.6), 0.6))                      # then the one in the middle
    base = 800
    for i, (x, s) in enumerate(RANGE):
        u = eo(pr(t, t0 + 0.08 * i, 0.45))
        g = hi if i == 4 else lo if i == 0 else mid if i == 2 else 0.0
        bld2(c, x, base + 12 * (1 - u), s, u, wall=mix(CREAM, GOLD, g), fill=g, sign=False)
    c.drawLine(110, base, 1810, base, P(CREAM, 0.35 * eo(pr(t, t0, 0.6)), stroke=3))
    for i, lab, a in ((4, '$20.4M', hi), (0, '$1.06M', lo), (2, '$3.89M', mid)):
        if a > 0:
            text(c, lab, RANGE[i][0], base + 76 + 8 * (1 - a), F7, 50, GOLD, 'c', a)
    cap2(c, t, C('e04', 3.6), C('e05', 0.2), 'The busiest franchised restaurant in the US, 2025: ', 'more than $20 million')
    cap2(c, t, C('e05', 0.5), C('e06', 0.0), 'That is about ', '$56,000', ' a day')
    cap2(c, t, C('e06', 0.4), S_('e06', 1, -0.1), 'The slowest: ', 'just over $1 million')
    cap2(c, t, S_('e06', 1, 0.1), C('e07', -0.1), 'Under ', '$3,000', ' a day')
    cap2(c, t, C('e08', 0.5), E_('e08', 1.0), 'Half of them sold less than ', '$3.9 million')


def sc_bar20(c, t):
    """twenty years of franchise, seven of them carrying the loan"""
    stage(c, t)
    t0 = C('g11', -0.25)
    bw, gap, n = 70, 12, 20
    x0 = W / 2 - (n * bw + (n - 1) * gap) / 2
    y, h = 500, 150
    loan = eo(pr(t, S_('g11', 1, 0.5), 0.9))
    for i in range(n):
        u = eo(pr(t, t0 + 0.035 * i, 0.4))
        if u <= 0:
            continue
        x = x0 + i * (bw + gap)
        g = clamp(loan * 7 - i) if i < 7 else 0.0
        r = skia.Rect.MakeXYWH(x, y + 10 * (1 - u), bw, h)
        if g > 0:
            c.drawRoundRect(r, 8, 8, P(GOLD, 0.9 * g * u))
        c.drawRoundRect(r, 8, 8, P(mix(CREAM, GOLD, g), 0.8 * u, stroke=4))
    a = eo(pr(t, t0 + 0.5, 0.6))
    for i, lab in ((0, 'Year 1'), (6, '7'), (19, '20')):
        text(c, lab, x0 + i * (bw + gap) + bw / 2, y + h + 62, F5, 34, CREAM, 'c', 0.7 * a)
    text(c, 'One franchise term', W / 2, y - 60, F5, 36, CREAM, 'c', 0.7 * a)
    cap2(c, t, C('g11', 0.4), S_('g11', 1, 0.1), 'The franchise: ', '20 years')
    cap2(c, t, S_('g11', 1, 0.5), C('g12', 0.0), 'The loan: gone in ', '7')
    cap2(c, t, C('g12', 0.3), E_('g12', 1.4), 'The first years ', 'carry the debt')


def _lot_at(c, cx, cy, s, a, gold, bgold):
    c.save()
    c.translate(cx, cy); c.scale(s, s); c.translate(-960, -742)
    lot(c, a, gold=gold, bgold=bgold)
    c.restore()


def sc_twolots(c, t):
    """the two deals side by side"""
    stage(c, t)
    t0 = C('j09', -0.25)
    s = 0.52
    xl, xr, cy = 490, 1430, 640
    al = eo(pr(t, t0, 0.5))
    ar = eo(pr(t, C('j10', -0.2), 0.5))
    _lot_at(c, xl, cy, s, al, eo(pr(t, C('j09', 0.6), 0.8)), eo(pr(t, C('j09', 1.0), 0.8)))
    _lot_at(c, xr, cy, s, ar, eo(pr(t, S_('j10', 1, 0.3), 0.8)), eo(pr(t, S_('j10', 1, 0.6), 0.8)))
    text(c, 'Chick-fil-A', xl, 250, F7, 64, CREAM, 'c', al)
    text(c, 'McDonald’s', xr, 250, F7, 64, CREAM, 'c', ar)

    def pair(cx, y, pre, key, a, col=GOLD):
        w = tw(pre, F4, 34) + tw(key, F6, 34)
        x = cx - w / 2
        x += text(c, pre, x, y, F4, 34, CREAM, 'l', 0.8 * a)
        text(c, key, x, y, F6, 34, col, 'l', a)
    a1 = eo(pr(t, C('j09', 0.8), 0.6))
    pair(xl, 800, 'The company keeps: ', 'land, building, kitchen, business', a1)
    pair(xl, 852, 'You keep: ', 'a share of the profit', eo(pr(t, C('j09', 1.9), 0.6)), CREAM)
    a2 = eo(pr(t, S_('j10', 1, 0.4), 0.6))
    pair(xr, 800, 'The company keeps: ', 'land, building', a2)
    pair(xr, 852, 'You keep: ', 'the kitchen and the business', eo(pr(t, C('j10', 0.5), 0.6)), CREAM)
    cap2(c, t, S_('j11', 1, 0.2), E_('j11', 1.6), 'In both, ', 'the company holds the property')


def sc_split20(c, t):
    """each building is 5% of McDonald's restaurants: gold = run by the company"""
    stage(c, t)
    t0 = C('k09', -0.25)
    sell = eo(pr(t, S_('k09', 1, 0.2), 1.0))
    for n in range(20):
        i, j = n // 10, n % 10
        u = eo(pr(t, t0 + 0.02 * n, 0.4))
        own = n < 4
        g = 0.0
        if own:
            g = 1.0 if n == 0 else 1 - clamp(sell * 3 - (3 - n))       # three of the four are sold on
            g *= eo(pr(t, C('k09', 0.5), 0.6))
        bld2(c, 960 + (j - 4.5) * 178 + 14, 440 + i * 210, 0.56, u * (0.5 + 0.5 * g), wall=mix(CREAM, GOLD, g), roof=mix(CREAM, GOLD, g), fill=g, sign=False)
    a = eo(pr(t, t0 + 0.5, 0.6))
    text(c, 'Each building: 5% of McDonald’s restaurants · gold: run by the company', W / 2, 770, F4, 32, CREAM, 'c', 0.6 * a)
    cap2(c, t, C('k09', 0.5), S_('k09', 1, 0.0), '2015: about ', '80%', ' franchised')
    cap2(c, t, S_('k09', 1, 0.3), C('k10', -0.1), 'Today: about ', '95%')
    cap2(c, t, C('k10', 0.2), E_('k10', 1.3), 'Fewer kitchens to run. ', 'More tenants', ' to collect from.')


# ---------- the new scenes ----------
N = []


def add(t, fn, xf=0.3):
    N.append((t, fn, xf))


# e: nobody owns the average restaurant
add(C('e01', -0.3), PH('q_commerce', C('e01', -0.3), C('e02', -0.2), 1.03, 1.09, (0.5, 0.5), (0.46, 0.5), 'Commerce, Texas'), 0.4)
add(C('e02', -0.2), PH('q_indiana', C('e02', -0.2), C('e03', -0.2), 1.03, 1.08, (0.5, 0.55), None, 'Indiana, Pennsylvania'), 0)
add(C('e03', -0.2), numscene(C('e03', 0.05), [(C('e03', 0.1), C('e03', 0.8), 0, 4.06, fM2), (C('e03', 2.0), C('e03', 2.9), 0, 11115, fD)],
                             [(C('e03', 1.0), 'average sales of a franchised McDonald’s in the US, 2025'), (C('e03', 1.95), 'a day'), (S_('e03', 1, 0.1), 'every day of the year')], 300))
add(C('e04', -0.25), sc_range)
add(S_('e07', 0, -0.2), PH('q_brunswick', S_('e07', 0, -0.2), S_('e07', 1, -0.1), 1.03, 1.07, (0.4, 0.4), None, 'Brunswick, Georgia'), 0.25)
add(S_('e07', 1, -0.1), product('q_mcdouble', S_('e07', 1, -0.1), S_('e07', 2, -0.1), 1920 / 1158, None, (0.80, 0.84)), 0)
add(S_('e07', 2, -0.1), PH('q_madison', S_('e07', 2, -0.1), C('e08', -0.25), 1.04, 1.08, (0.55, 0.55), None, 'Madison Heights, Virginia'), 0)
add(C('e08', -0.25), sc_range)
add(C('e09', -0.25), PH('q_quitman', C('e09', -0.25), C('e10', 2.5), 1.04, 1.12, (0.6, 0.45), (0.66, 0.42), 'Quitman, Georgia'))
add(C('e10', 2.5), numscene(C('e10', 2.8), [(C('e10', 2.9), C('e10', 2.95), 0, 0, pct), (C('e10', 4.5), C('e10', 5.3), 0, 33, pct)],
                            [(C('e10', 3.2), 'the lowest effective rent paid by a US franchisee in 2025'), (C('e10', 4.45), 'the highest: a third of the restaurant’s sales')], 340))
add(C('e11', -0.25), lot_scene(C('e11', -0.25), C('e11', 0.4), [(C('e11', 0.5), S_('e11', 1, 0.0), 'Every restaurant gets ', 'its own rent', ''),
                                                               (S_('e11', 1, 0.2), E_('e11', 1.4), 'written by ', 'the landlord', '')]))
# f: the small print behind the 25 cents
add(C('f01', -0.3), numscene(C('f01', 0.7), [(C('f01', 0.8), C('f01', 1.3), 0, 25, fC)], [(C('f01', 1.5), 'left before rent and royalties, in McDonald’s own example')], 340), 0.4)
add(C('f02', -0.25), name_scene('Franchise Disclosure Document', 'by US law, every buyer gets one before signing', C('f02', 1.2), S_('f02', 1, 0.2), 104))
add(C('f04', -0.25), ledger_scene('Not counted at that line', [('Rent', 'not included', S_('f04', 0, 1.0)), ('Royalties', 'not included', S_('f04', 1, 0.3)),
                                                              ('Interest on the loan', 'not included', S_('f04', 2, 0.3)), ('Equipment wearing out', 'not included', S_('f04', 3, 0.4)),
                                                              ('The owner’s office, car and other overhead', 'not included', C('f05', 1.0))], C('f04', -0.25), cw=1400))
add(C('f06', -0.25), photo_cap('q_alexandria', C('f06', -0.25), C('f07', 1.4), 1.03, 1.1, (0.5, 0.5), (0.5, 0.55), 'Alexandria, Virginia',
                               [(S_('f06', 1, 0.2), E_('f06', 0.8), 'Already counted: ', 'a manager’s salary', ' for the owner')]))
add(C('f07', 1.4), numscene(C('f07', 1.8), [(C('f07', 1.9), C('f07', 2.9), 0, 864000, fD), (C('f08', 1.2), C('f08', 1.25), 1, 1, const('1 in 3'))],
                            [(C('f07', 3.1), 'operating income before occupancy costs, at $3.4M of sales'), (C('f08', 1.15), 'franchised restaurants fell short of that in 2025')], 260))
add(C('f09', -0.25), PH('q_pitts', C('f09', -0.25), C('f10', -0.25), 1.03, 1.1, (0.5, 0.5), (0.55, 0.45)))
add(C('f10', -0.25), ledger_scene('McDonald’s own restaurants, 2025 · per dollar of sales', [('Food and paper', '31¢', C('f10', 0.5)), ('Pay and benefits', '30¢', S_('f10', 1, 0.4)),
                                                                                           ('The building and everything else', '24¢', S_('f10', 2, 0.8))],
                                  C('f10', -0.25), total=('Left', '15¢', C('f11', 0.3)), mark=('total', C('f11', 0.6))))
add(C('f12', -0.25), PH('q_cheese', C('f12', -0.25), C('g01', -0.3), 1.05, 1.14, (0.5, 0.5), (0.5, 0.52)))
# g: the loan
add(C('g01', -0.3), PH('q_adel', C('g01', -0.3), C('g02', -0.25), 1.03, 1.09, (0.4, 0.5), (0.36, 0.5), 'Adel, Georgia'), 0.4)
add(C('g02', -0.25), PH('q_peru', C('g02', -0.25), S_('g02', 1, -0.15), 1.03, 1.08, (0.55, 0.5), None, 'Peru, Illinois'))
add(S_('g02', 1, -0.15), PH('q_elkoday', S_('g02', 1, -0.15), C('g03', -0.25), 1.03, 1.09, (0.5, 0.45), None, 'Elko, Nevada'), 0)
add(C('g03', -0.25), PH('q_woodmere', C('g03', -0.25), C('g04', -0.25), 1.02, 1.08, (0.4, 0.5), (0.45, 0.5), 'Woodmere, Ohio'))
add(C('g04', -0.25), numscene(C('g04', 0.3), [(C('g04', 0.4), C('g04', 1.1), 0, 25, pct), (S_('g04', 1, 1.2), S_('g04', 1, 1.8), 25, 40, pct)],
                              [(C('g04', 1.3), 'of the price, in cash, to buy an existing restaurant'), (S_('g04', 1, 1.15), 'for a brand-new one')], 340))
add(C('g05', -0.25), PH('q_wildwood', C('g05', -0.25), C('g06', 0.5), 1.03, 1.1, (0.6, 0.5), (0.64, 0.48), 'Wildwood, New Jersey'))
add(C('g06', 0.5), numscene(C('g06', 1.0), [(C('g06', 1.1), C('g06', 1.7), 0, 7, lambda v: f'{v:.0f} years')], [(C('g06', 1.9), 'the longest McDonald’s allows for paying it back')], 280))
add(C('g07', -0.25), ledger_scene('A simple example', [('Borrowed', '$1,000,000', S_('g07', 1, 0.1)), ('Paid back over', '7 years', S_('g07', 1, 1.5)), ('Interest (our assumption)', '8%', S_('g07', 1, 2.4))],
                                  C('g07', -0.25), total=('Repayments', '$187,000 a year', C('g08', 0.9)), mark=('total', C('g08', 1.2))))
add(C('g09', -0.25), numscene(C('g09', 0.6), [(C('g09', 0.7), C('g09', 0.75), 450000, 450000, fD), (C('g10', 1.3), C('g10', 2.1), 0, 41, fC)],
                              [(C('g09', 0.9), 'what the restaurant left you, before the loan'), (C('g10', 1.25), 'of each of those dollars goes to the bank, for 7 years')], 280))
add(C('g11', -0.25), sc_bar20)
# h: the crew
add(C('h01', -0.3), PH('q_savannah', C('h01', -0.3), C('h02', 0.3), 1.03, 1.1, (0.5, 0.5), (0.5, 0.55), 'Savannah, Georgia'), 0.4)
add(C('h02', 0.3), numscene(C('h02', 0.6), [(C('h02', 0.7), C('h02', 1.4), 0, 30, fC)],
                            [(C('h02', 1.6), 'of each dollar goes on pay and benefits in McDonald’s own restaurants'), (S_('h02', 1, 0.2), 'in a franchise, the owner sets the wages')], 340))
add(C('h03', -0.25), PH('q_ajay', C('h03', -0.25), C('h04', -0.25), 1.02, 1.08, (0.5, 0.55), (0.45, 0.55)))
add(C('h04', -0.25), PH('q_blackshear', C('h04', -0.25), C('h05', -0.25), 1.08, 1.15, (0.5, 0.62), (0.45, 0.62), 'Blackshear, Georgia'), 0)
add(C('h05', -0.25), date_scene('April 2024', C('h05', -0.1), size=210))
add(C('h05', 1.5), PH('n_mdowney', C('h05', 1.5), C('h05', 3.7), place='Downey, California', **MARG))
add(C('h05', 3.7), numscene(C('h05', 4.0), [(C('h05', 4.1), C('h05', 4.8), 0, 20, fUSD), (C('h06', 1.7), C('h06', 1.75), 16, 16, fUSD), (S_('h06', 1, 1.0), S_('h06', 1, 1.7), 0, 25, lambda v: f'+{v:.0f}%')],
                            [(C('h05', 5.0), 'an hour: California’s minimum wage for fast-food workers'), (C('h06', 1.65), 'an hour: the state’s general minimum at the time'),
                             (S_('h06', 1, 0.95), 'the rise, on 1 April 2024')], 340))
add(C('h07', -0.25), numscene(C('h07', 0.2), [(C('h07', 0.3), C('h07', 1.5), 0, 553000, fI)], [(C('h07', 1.7), 'fast-food workers in California')], 300))
add(C('h07b', -0.25), PH('q_capitol', C('h07b', -0.25), C('h08', -0.25), 1.03, 1.1, (0.5, 0.45), (0.5, 0.4), 'California State Capitol, Sacramento'))
add(C('h08', -0.25), PH('n_sanb1', C('h08', -0.25), C('h08', 4.8), 1.03, 1.09, (0.55, 0.45), (0.58, 0.45), 'San Bernardino, California'))
add(C('h08', 4.8), numscene(C('h08', 5.1), [(C('h08', 5.2), C('h08', 6.2), 0, 250000, fD)],
                            [(C('h08', 6.4), 'a year in extra cost, by a restaurant owners’ coalition’s estimate'), (S_('h08', 1, 0.1), 'for one typical restaurant')], 280))
add(C('h09', -0.25), PH('n_mazusa2', C('h09', -0.25), C('h10', -0.25), place='Azusa, California', **MARG))
add(C('h10', -0.25), PH('r_wells', C('h10', -0.25), S_('h10', 1, -0.2), 1.03, 1.09, (0.5, 0.45), (0.55, 0.42), 'Wells, Nevada'))
add(S_('h10', 1, -0.2), PH('q_bfmenu', S_('h10', 1, -0.2), C('h11', -0.25), 1.04, 1.12, (0.5, 0.5), (0.5, 0.45)), 0)
add(C('h11', -0.25), lot_scene(C('h11', -0.25), C('h11', 0.5), [(C('h11', 0.6), E_('h11', 1.8), 'Rent is a share of sales: ', 'higher prices, higher rent', '')]))
# i: what the owner does not control
add(C('i01', -0.3), PH('q_franklin', C('i01', -0.3), S_('i02', 0, -0.2), 1.03, 1.09, (0.5, 0.5), (0.55, 0.5), 'Franklin, North Carolina'), 0.4)
add(S_('i02', 0, -0.2), PH('q_crispy', S_('i02', 0, -0.2), S_('i02', 1, -0.1), 1.3, 1.36, (0.9, 0.3), (0.92, 0.3)), 0.25)
add(S_('i02', 1, -0.1), PH('q_delivery', S_('i02', 1, -0.1), S_('i02', 2, -0.1), 1.05, 1.1, (0.5, 0.62)), 0)
add(S_('i02', 2, -0.1), PH('r_card', S_('i02', 2, -0.1), C('i03', -0.25), 1.03, 1.08, (0.45, 0.55)), 0)
add(C('i03', -0.25), date_scene('December 2020', C('i03', -0.1), size=190))
add(C('i03', 1.6), PH('r_wauwatosa', C('i03', 1.6), C('i03', 3.5), 1.03, 1.09, (0.5, 0.45), (0.45, 0.45), 'Wauwatosa, Wisconsin'))
add(C('i03', 3.5), numscene(C('i03', 3.8), [(C('i03', 3.9), C('i03', 4.8), 0, 70, fM0), (C('i04', 0.1), C('i04', 0.8), 0, 423, fUSD)],
                            [(C('i03', 5.0), 'in technology fees McDonald’s said its US owners owed'), (C('i04', 0.05), 'a month, until the debt was cleared')], 320))
add(C('i05', -0.25), PH('q_durham', C('i05', -0.25), C('i06', -0.25), 1.03, 1.09, (0.5, 0.5), (0.55, 0.5), 'Durham, North Carolina'))
add(C('i06', -0.25), quote_scene(['“…a rounding error.”'], 0, 'a rounding error', 'Chris Kempczinski', 'Chief executive, McDonald’s · as reported by Restaurant Business, 2021',
                                 C('i06', 3.0), C('i06', 3.5), C('i06', 1.4), 120))
add(C('i07', -0.25), PH('q_bethsign', C('i07', -0.25), S_('i07', 1, 1.4), 1.03, 1.09, (0.55, 0.5), (0.6, 0.5), 'Bethlehem, Pennsylvania'))
add(S_('i07', 1, 1.4), numscene(S_('i07', 1, 1.8), [(S_('i07', 1, 1.9), S_('i07', 1, 2.7), 0, 62, lambda v: f'−{v:.0f}%')], [(S_('i07', 1, 2.9), 'cut from the bill after an outside review, June 2021')], 340))
add(C('i08', -0.25), PH('r_blue', C('i08', -0.25), C('i09', 0.0), 1.05, 1.12, (0.5, 0.4), (0.5, 0.36)))
add(C('i09', 0.0), numscene(C('i09', 0.1), [(C('i09', 0.15), C('i09', 0.7), 0, 4, pct), (C('i09', 2.2), C('i09', 3.2), 0, 13062, fI), (C('i09', 4.9), C('i09', 5.8), 0, 2.1, lambda v: f'${v:.1f}B')],
                            [(C('i09', 0.9), 'of sales, at least, goes to advertising'), (C('i09', 2.15), 'franchised restaurants in the US'),
                             (C('i09', 4.85), 'a year, roughly · our estimate, at average sales'), (S_('i09', 1, 0.1), 'paid by the owners')], 320))
add(C('i10', -0.25), PH('q_rock', C('i10', -0.25), C('i11', 1.3), 1.03, 1.1, (0.5, 0.5), (0.55, 0.5), 'Chicago, Illinois'))
add(C('i11', 1.3), numscene(C('i11', 1.7), [(C('i11', 1.8), C('i11', 2.3), 0, 5, fUSD)], [(C('i11', 2.6), 'a sandwich, nuggets, fries and a drink: the 2024 meal deal')], 360))
add(C('i12', -0.25), PH('r_jamestown', C('i12', -0.25), S_('i12', 1, 0.7), 1.03, 1.08, (0.5, 0.5), None, 'Jamestown, New York'))
add(S_('i12', 1, 0.7), name_scene('No.', 'how US owners voted the first time, spring 2024', S_('i12', 1, 1.1), S_('i12', 1, 1.7), 230))
add(C('i13', -0.25), PH('q_kiosk', C('i13', -0.25), C('i13', 1.6), 1.03, 1.08, (0.6, 0.6), (0.64, 0.62)))
add(C('i13', 1.6), numscene(C('i13', 1.9), [(C('i13', 2.0), C('i13', 2.9), 0, 4.6, lambda v: f'${v:.1f}M')], [(C('i13', 3.1), 'put in by Coca-Cola, as reported by The Wall Street Journal')], 320))
add(C('i14', -0.25), PH('r_sign', C('i14', -0.25), S_('i14', 1, -0.15), 1.1, 1.18, (0.5, 0.5), (0.5, 0.55)))
add(S_('i14', 1, -0.15), photo_cap('q_dewitt', S_('i14', 1, -0.15), C('j01', -0.3), 1.03, 1.12, (0.6, 0.6), (0.65, 0.62), None,
                                   [(S_('i14', 1, 0.3), C('i15', -0.1), 'Royalty and rent are charged on ', 'sales', ', not on profit'),
                                    (C('i15', 0.3), E_('i15', 1.6), 'A discount can pay ', 'the landlord', ' first')]), 0)
# j: the opposite deal
add(C('j01', -0.3), PH('q_cfa1', C('j01', -0.3), S_('j02', 1, -0.15), 1.03, 1.1, (0.5, 0.45), (0.5, 0.4)), 0.4)
add(S_('j02', 1, -0.15), PH('q_cfa2', S_('j02', 1, -0.15), C('j03', 0.9), 1.03, 1.09, (0.4, 0.5), (0.36, 0.5), 'Chick-fil-A · Cornelia, Georgia'), 0)
add(C('j03', 0.9), numscene(C('j03', 1.4), [(C('j03', 1.5), C('j03', 2.3), 0, 10000, fD)], [(C('j03', 2.5), 'the fee to become a Chick-fil-A operator'), (S_('j03', 1, 0.2), 'not $1.47 million or more')], 300))
add(C('j04', -0.25), PH('q_cfa3', C('j04', -0.25), C('j05', 0.2), 1.03, 1.09, (0.5, 0.5), (0.55, 0.5), 'Chick-fil-A · Cleveland, Tennessee'))
add(C('j05', 0.2), numscene(C('j05', 1.1), [(C('j05', 1.2), C('j05', 1.9), 0, 15, pct), (S_('j05', 1, 0.3), S_('j05', 1, 0.9), 15, 50, pct)],
                            [(C('j05', 2.1), 'of sales goes to Chick-fil-A'), (S_('j05', 1, 0.25), 'of the profit that is left, as well')], 340))
add(C('j06', -0.25), numscene(C('j06', 0.3), [(C('j06', 0.3), C('j06', 0.35), 1, 1, const('<1%'))], [(C('j06', 1.2), 'of applicants are chosen')], 340))
add(C('j07', -0.25), photo_cap('q_cfa4', C('j07', -0.25), C('j08', 0.5), 1.03, 1.1, (0.5, 0.5), (0.45, 0.5), None,
                               [(S_('j07', 0, 0.3), S_('j07', 1, -0.05), 'You never ', 'own it', ''), (S_('j07', 1, 0.1), S_('j07', 2, -0.05), 'You can’t ', 'sell it', ''),
                                (S_('j07', 2, 0.1), E_('j07', 0.7), 'You can’t ', 'pass it on', '')]))
add(C('j08', 0.5), numscene(C('j08', 0.9), [(C('j08', 1.0), C('j08', 1.05), 1, 1, fI)], [(C('j08', 1.6), 'restaurant for almost every Chick-fil-A operator'), (S_('j08', 1, 0.1), 'the average McDonald’s owner has nine')], 360))
add(C('j09', -0.25), sc_twolots)
# k: Wall Street
add(C('k01', -0.3), PH('r_prairie', C('k01', -0.3), C('k01b', 0.3), 1.03, 1.1, (0.5, 0.6), (0.5, 0.66)), 0.4)
add(C('k01b', 0.3), numscene(C('k01b', 0.4), [(C('k01b', 0.4), C('k01b', 0.45), 0, 0, const('2009–2014')), (C('k01b', 4.8), C('k01b', 5.6), 0, 26, lambda v: f'+{v:.0f}%')],
                             [(C('k01b', 2.2), 'rent collected by McDonald’s from its franchisees'), (C('k01b', 4.75), 'rent collected by McDonald’s, 2009 to 2014'), (S_('k01b', 1, 0.2), 'while its US sales struggled')], 250))
add(C('k02', -0.25), date_scene('2015', C('k02', -0.1)))
add(C('k02', 1.4), PH('q_wallst', C('k02', 1.4), C('k04', 0.8), 1.03, 1.1, (0.6, 0.5), (0.62, 0.5), 'Wall Street, New York'))
add(C('k04', 0.8), numscene(C('k04', 1.3), [(C('k04', 1.4), C('k04', 2.2), 0, 20, fB)], [(C('k04', 2.5), 'what Glenview Capital said a property spin-off could be worth'), (S_('k04', 1, 0.0), 'at least')], 320))
add(C('k05', -0.25), PH('r_oakbrook', C('k05', -0.25), S_('k05', 1, -0.1), 1.05, 1.12, (0.5, 0.5), (0.5, 0.55), 'Oak Brook, Illinois · McDonald’s home at the time'))
add(S_('k05', 1, -0.1), date_scene('10 November 2015', S_('k05', 1, 0.0), 'McDonald’s investor meeting', S_('k05', 1, 0.7), 150))
add(C('k06', -0.3), quote_scene(['“The potential upside is not compelling,', 'and the future value at risk', 'too great.”'], 2, 'too great', 'Steve Easterbrook',
                                'Chief executive, McDonald’s · investor meeting, 10 November 2015', C('k06', -0.15), C('k06', 3.7), C('k06', 4.3), 80))
add(C('k07', 0.3), lot_scene(C('k07', 0.3), C('k07', 0.9), [(C('k07', 1.0), E_('k07', 1.2), 'The land stays ', 'with McDonald’s', '')], t_bgold=C('k07', 1.3)))
add(C('k08', -0.25), PH('q_largo', C('k08', -0.25), S_('k08', 1, 0.6), 1.03, 1.1, (0.5, 0.5), (0.45, 0.5), 'Largo, Florida'))
add(S_('k08', 1, 0.6), numscene(S_('k08', 1, 1.0), [(S_('k08', 1, 1.1), S_('k08', 1, 1.9), 0, 4000, fI)], [(S_('k08', 1, 2.1), 'of its own restaurants to be sold to franchisees by the end of 2018')], 320))
add(C('k09', -0.25), sc_split20)
add(C('k11', -0.25), PH('r_nyse2', C('k11', -0.25), S_('k11', 1, 1.9), 1.03, 1.1, (0.5, 0.5), (0.5, 0.45), 'New York Stock Exchange'))
add(S_('k11', 1, 1.9), numscene(S_('k11', 1, 2.4), [(S_('k11', 1, 2.5), S_('k11', 1, 3.3), 0, 50, fI)], [(S_('k11', 1, 3.5), 'years in a row of dividend increases, 1976 to 2026'), (C('k12', 0.6), 'and not one cut')], 360))
# l: a bad year
add(C('l01', -0.3), PH('q_closing', C('l01', -0.3), C('l02', -0.25), 1.03, 1.09, (0.5, 0.55), (0.5, 0.6), 'Carroll, Ohio'), 0.4)
add(C('l02', -0.25), date_scene('October 2024', C('l02', -0.1), size=200))
add(C('l02', 1.7), product('q_qp', C('l02', 1.7), C('l03', -0.25), 1920 / 1353, 'Quarter Pounder with Cheese'))
add(C('l03', -0.25), numscene(C('l03', 0.6), [(C('l03', 0.6), C('l03', 0.65), 104, 104, fI)], [(C('l03', 1.4), 'people ill across 14 states, by the CDC’s count'), (S_('l03', 1, 0.2), 'one of them died')], 320))
add(C('l04', 1.2), numscene(C('l04', 1.6), [(C('l04', 1.7), C('l04', 1.75), 1, 1, const('1 in 5'))], [(C('l04', 2.3), 'US restaurants stopped selling the Quarter Pounder for a time')], 300))
add(C('l05', -0.25), PH('q_washtenaw', C('l05', -0.25), S_('l05', 1, 0.5), 1.03, 1.09, (0.5, 0.5), (0.55, 0.5), 'Pittsfield Township, Michigan'))
add(S_('l05', 1, 0.5), numscene(S_('l05', 1, 0.9), [(S_('l05', 1, 1.0), S_('l05', 1, 1.7), 0, 1.4, lambda v: f'−{v:.1f}%')], [(S_('l05', 1, 1.9), 'US comparable sales, fourth quarter of 2024')], 340))
add(C('l06', -0.25), PH('q_elko', C('l06', -0.25), C('l07', 0.3), 1.03, 1.1, (0.5, 0.55), (0.5, 0.6), 'Elko, Nevada'))
add(C('l07', 0.3), numscene(C('l07', 1.0), [(C('l07', 1.1), C('l07', 1.9), 0, 100, fM0), (S_('l07', 1, 0.1), S_('l07', 1, 0.8), 100, 65, fM0)],
                            [(C('l07', 2.1), 'put up by McDonald’s after the outbreak'), (S_('l07', 1, 0.05), 'of it for the franchisees hit hardest')], 320))
add(C('l08', -0.25), date_scene('2020', C('l08', -0.1)))
add(C('l08', 1.5), PH('q_chantilly', C('l08', 1.5), C('l08', 4.7), 1.03, 1.09, (0.5, 0.5), (0.45, 0.5), 'Chantilly, Virginia · 25 March 2020'))
add(C('l08', 4.7), numscene(C('l08', 5.2), [(C('l08', 5.3), C('l08', 5.35), 1, 1, const('$1B'))],
                            [(C('l08', 6.0), 'of rent and royalties put off'), (S_('l09', 1, 0.1), 'put off, not written off'), (S_('l09', 2, 0.3), 'collected by the middle of 2021')], 340))
add(C('l09b', -0.25), photo_cap('r_auburn', C('l09b', -0.25), C('l10', -0.25), 1.14, 1.2, (0.62, 0.55), (0.64, 0.58), 'Auburn, Washington · August 2020',
                                [(S_('l09b', 1, 1.6), E_('l09b', 0.9), 'US franchisee cash flow per restaurant: ', 'a record in 2020', '')]))
add(C('l10', -0.25), PH('q_ephraim', C('l10', -0.25), C('m01', -0.3), 1.02, 1.12, (0.5, 0.45), (0.55, 0.45), 'Mount Ephraim, New Jersey'))
# m: twenty years, added up
add(C('m01', -0.3), photo_cap('r_ludlow', C('m01', -0.3), C('m02', -0.4), 1.03, 1.1, (0.5, 0.5), (0.55, 0.5), 'Ludlow, Massachusetts',
                              [(S_('m01', 1, 0.0), S_('m01', 2, -0.05), '', 'One restaurant', ''), (S_('m01', 2, 0.05), S_('m01', 3, -0.05), '', '20 years', ''),
                               (S_('m01', 3, 0.05), E_('m01', 0.5), 'at ', 'today’s numbers', '')]), 0.4)
add(C('m02', -0.4), ledger_scene('One restaurant · 20 years · at today’s numbers', [('Sales over the counter', '$80M', C('m02', 0.2)), ('Rent and royalties to McDonald’s', '$11M', C('m03', 0.4)),
                                                                                  ('Advertising', '$3M', C('m04', 0.4)), ('Left for the owner, before loan, remodels, tax', '$9M', C('m05', 0.6))],
                                 C('m02', -0.4), mark=(1, C('m03', 1.4)), cw=1440))
add(C('m06', -0.25), PH('q_chairs', C('m06', -0.25), C('m07', -0.25), 1.03, 1.1, (0.5, 0.5), (0.5, 0.55)))
add(C('m07', -0.25), PH('r_arches', C('m07', -0.25), C('d01', -0.3), 1.03, 1.1, (0.5, 0.5), (0.45, 0.5)), 0)

# ---------- put them into the film ----------
c09 = C('c09', -0.3)
for i, (s, fn, xf) in enumerate(t3.SC):
    if abs(s - c09) < 1e-6:
        t3.SC[i] = (s, P3('mequi', s, OLD_D01 - 0.3, 1.0, 1.06, (0.4, 0.5), (0.36, 0.5), 'Méqui 1000, São Paulo'), xf)
t3.SC.extend(N)
t3.SC.sort(key=lambda s: s[0])
draw = t3.draw

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'stills':
        ts = [float(x) for x in sys.argv[2].split(',')]
        stills(draw, ts, f'{ROOT}/frames/t4', 0.5, f'{ROOT}/frames/t4_sheet_{sys.argv[3]}.jpg', cols=int(sys.argv[4]) if len(sys.argv) > 4 else 4)
    elif cmd == 'mid':            # one still in the middle of every new scene, in sheets of 16
        ss = sorted(N, key=lambda s: s[0])
        ts = []
        for a, b in zip(ss, ss[1:] + [(C('d01', -0.3),)]):
            ts.append(round(a[0] + (b[0] - a[0]) * 0.8, 2))
        for k in range(0, len(ts), 16):
            stills(draw, ts[k:k + 16], f'{ROOT}/frames/t4', 0.5, f'{ROOT}/frames/t4_mid_{k // 16}.jpg', cols=4)
        print(len(ts), 'stills')
    elif cmd == 'render':
        a, b = float(sys.argv[2]), float(sys.argv[3])
        sys.exit(render(draw, sys.argv[4], a, b, 1.0))
    elif cmd == 'list':
        for s, fn, xf in t3.SC:
            print(round(s, 2), getattr(fn, '__name__', '?'))
