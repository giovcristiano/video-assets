"""Chapter 5: live traffic from phones. The moving phones are a simulation on the real street graph; road colours are computed from their speeds."""
from gmlib import *
import bisect
Q = Cues('c5'); DUR = Q.end + 0.6; a = Q.at
M = StreetMap(); hand = Cut('phone')
T = dict(where=a('So where do those'), you=a('They come from you'), back=a('Back in'), when=a('When you use'), quote=a('anonymous'), one=a('One phone crawling'), maybe=a('Maybe that driver'),
         combine=a('thousands of phones'), live=a('a live picture'), green=a('A stretch where everyone', 0), red=a('A stretch where everyone', 1), privacy=a('Google also says'), finds=a('It finds the start'),
         deletes=a('permanently'), top=a('On top of'), official=a('Official data'), reports=a('reports from drivers'), stalled=a('stalled car'))
JAMS = [(1250, 760, 420), (2250, 1150, 380)]
def cong(p): return max(.14, min(1.0, min(.14 + 1.05 * (math.dist(p, (jx, jy)) / jr) ** 2 for jx, jy, jr in JAMS)))
def colour(f): return RED if f < .42 else (AMBER if f < .75 else GREEN)
random.seed(21); AG = []
while len(AG) < 420:
    a_, b_ = random.choice(M.NODES), random.choice(M.NODES); d, prev, _ = M.search(a_, b_)
    if b_ not in prev: continue
    ids = [b_]
    while ids[-1] != a_: ids.append(prev[ids[-1]])
    pts = [M.POS[n] for n in ids[::-1]]
    if plen(pts) < 700: continue
    cum = [0.0]
    for i in range(len(pts) - 1): cum.append(cum[-1] + math.dist(pts[i], pts[i + 1]) / (38 * cong(((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2))))
    AG.append((pts, cum, random.uniform(0, cum[-1])))
def apos(ag, t):
    pts, cum, off = ag; s = (t + off) % cum[-1]; i = min(bisect.bisect_right(cum, s) - 1, len(pts) - 2); f = (s - cum[i]) / (cum[i + 1] - cum[i] + 1e-9)
    return lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f), cong(pts[i])
SEG = {GREEN: skia.Path(), AMBER: skia.Path(), RED: skia.Path()}
for w in M.ways:
    for i in range(len(w['xy']) - 1):
        p, q = w['xy'][i], w['xy'][i + 1]; path = SEG[colour(cong(((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)))]; path.moveTo(*p); path.lineTo(*q)
def traffic(c, k, width=11):
    if k > 0:
        for col in (GREEN, AMBER, RED): c.drawPath(SEG[col], stroke(col, width, k))
CX, CY = 1560, 860

def s_clock(c, t, u):
    backdrop(c, t)
    for i, (name, lab, x, col, sp) in enumerate([('berlin_night', 'midnight', 500, GREEN, 420), ('traffic_day', '5 pm', 1420, RED, 46)]):
        k = pr(u, i * .9, .7); photo_card(c, name, x, 420, 760, 480, k, -2 + i * 4, u, enter='left' if i == 0 else 'right', back=INK if i else None)
        pill(c, lab, x, 130, 50, INK, PAPER, pop(u, .4 + i * .9))
        kb = pr(u, .7 + i * .9, .5)
        if kb > 0:
            rrect(c, x - 380, 800, 760 * out_cubic(kb), 60, 30, col)
            for j in range(7 if i else 3):
                xx = x - 360 + ((u * sp + j * (760 / (7 if i else 3))) % 720); rrect(c, xx, 814, 44, 32, 10, PAPER)
    pill(c, 'same road', W / 2, 960, 40, ACC, PAPER, pop(u, 1.6))

def s_lines(c, t, u):
    z = lerp(.66, .74, pr(u, 0, 8)); M.view(c, CX, CY, z, alpha=.7); traffic(c, out_cubic(pr(u, .3, 1.2)), 12); M.end(c)
    uy = t - T['you']; k = spring(pr(uy, -.2, .8))
    if pr(uy, -.2, .8) > 0:
        hs = 1.05; hx, hy = 1560 - 961.5 * hs, 600 - 303.5 * hs + (1 - k) * 900
        img(c, hand.sh, hx - 40 * hs + 26, hy - 40 * hs + 26, hand.edge.width() * hs); img(c, hand.edge, hx - 40 * hs, hy - 40 * hs, hand.edge.width() * hs); img(c, hand.im, hx, hy, hand.im.width() * hs)
        c.save(); c.translate(1560, 600 + (1 - k) * 900); c.rotate(-4.9); rrect(c, -139, -278, 278, 556, 26, PAPER); bluedot(c, 0, 0, 1, t, s=1.4)
        for j in range(3):
            kk = ((uy * .8) + j / 3) % 1; rrect(c, -30, -90 - 190 * kk, 60, 22, 11, ACC, 1 - kk)
        c.restore(); pill(c, 'they come from you', 1560, 100, 44, ACC, PAPER, pop(uy, .5))
    pill(c, 'green · orange · red', 520, 960, 44, INK, PAPER, pop(u, .8)); caption(c, 'Colours are simulated  ·  Map data © OpenStreetMap contributors', 1, x=80, y=1030)

def s_2009(c, t, u):
    backdrop(c, t); uw = t - T['when']; uq = t - T['quote']
    k = pr(u, .1, .7)
    if k > 0:      # the real 2009 post: header, title and date
        im = png('shots/bright2009_top.png'); e = spring(k); w, h = 800, 760; sc = w / 1380
        c.save(); c.translate(470, 500 + (1 - e) * 900); c.rotate(-2 + (1 - e) * 6); rrect(c, -w / 2 + 16, -h / 2 + 16, w, h, 22, SHADOW); rrect(c, -w / 2, -h / 2, w, h, 22, PAPER)
        c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16), 14, 14), True); img(c, im, -w / 2 - 90 * sc, -h / 2 - 60 * sc - min(60, u * 6), im.width() * sc); c.restore()
    pill(c, 'Official Google Blog · 25 August 2009', 470, 960, 32, INK, PAPER, pop(u, 1.0))
    source_card(c, 'bright2009_bits', 1400, 430, 920, pr(uw, -.4, .7), pr(uq, -.5, 3.2), 1.5, maxh=460, label='googleblog.blogspot.com')
    ks = pop(uq, 2.2, .4)
    if ks > 0:
        for j in range(4):
            kk = ((uq * .7) + j / 4) % 1; x = lerp(1060, 1740, kk); rrect(c, x - 40, 830 - 16, 80, 32, 16, ACC, math.sin(kk * math.pi))
        rrect(c, 1010 - 34, 830 - 54, 68, 108, 14, INK); circ(c, 1010, 830, 12, DOTBLUE); rrect(c, 1790 - 60, 830 - 50, 120, 100, 18, INK); [circ(c, 1790 - 28 + j * 28, 830, 7, ACC) for j in range(3)]
        text(c, 'your speed', 1400, 900, 30, 0xFF5F6368, 'd', 500, alpha=clamp(ks))

GP = (2300, 420); RP = (1250, 760)
def s_sim(c, t, u):
    uc = t - T['combine']; ul = t - T['live']; ug = t - T['green']; ur = t - T['red']
    z = lerp(.7, .8, pr(u, 0, 22)); M.view(c, CX, CY, z, alpha=.6); traffic(c, out_cubic(pr(ul, -.6, 1.6)), 13)
    n = 1 if uc < 0 else int(len(AG) * out_cubic(pr(uc, 0, 1.6)))
    for i in range(max(1, n)):
        x, y, f = apos(AG[i], t * 1.0) if i else apos(AG[0], t * .25)
        circ(c, x, y, 13, PAPER); circ(c, x, y, 9, INK if ul < 0 else colour(f))
    if uc < 0:
        x, y, f = apos(AG[0], t * .25); ring(c, x, y, 40 + 20 * math.sin(t * 4), ACC, 6, .8)
    for (px, py), uu, col in ((GP, ug, GREEN), (RP, ur, RED)):
        if uu > .2: mring(c, px, py, 230, 170, out_cubic(pr(uu, .2, .8)), INK, 4, 12)
    M.end(c)
    def scr(p): return (W / 2 + (p[0] - CX) * z, H / 2 + (p[1] - CY) * z)
    if uc < 0:
        x, y, f = apos(AG[0], t * .25); sx, sy = scr((x, y)); pill(c, 'traffic? or parked?' if t > T['maybe'] else 'one phone, crawling', sx, sy - 80, 34, INK, PAPER, pop(u, .5))
    k = pop(uc, .3, .4)
    if k > 0:
        c.save(); c.translate(330, 150); rrect(c, -250 + 12, -90 + 12, 500, 180, 36, SHADOW); rrect(c, -250, -90, 500, 180, 36, PAPER); text(c, 'phones reporting speed', -210, -44, 30, 0xFF5F6368, 'd', 500, 'l')
        text(c, f'{n:,}', -210, 28, 84, INK, 'm', 700, 'l'); c.restore()
    x, y = scr(GP); pill(c, 'full speed: green', x, y - 150, 36, GREEN, PAPER, pop(ug, .6)); x, y = scr(RP); pill(c, 'crawling: red', x, y - 150, 36, RED, PAPER, pop(ur, .6))
    caption(c, 'Simulated phones on real streets  ·  Map data © OpenStreetMap contributors', 1)

TR = next(a[0] for a in AG if 1300 < plen(a[0]) < 2200 and min(p[0] for p in a[0]) > 500 and max(p[0] for p in a[0]) < 2100 and min(p[1] for p in a[0]) > 450 and max(p[1] for p in a[0]) < 1250 and (max(p[0] for p in a[0]) - min(p[0] for p in a[0])) > 700)
def s_priv(c, t, u):
    uf = t - T['finds']; ud = t - T['deletes']; cx = sum(p[0] for p in TR) / len(TR); cy = sum(p[1] for p in TR) / len(TR)
    xs = [p[0] for p in TR]; ys = [p[1] for p in TR]; z = min(1.3, 820 / (max(xs) - min(xs) + 1), 640 / (max(ys) - min(ys) + 1))
    M.view(c, cx + 460 / z, cy - 30 / z, z, alpha=.6)
    cut = out_cubic(pr(ud, -.2, 1.0)); L = plen(TR); a0, b0 = .16, .84
    def part(k0, k1): return [along(TR, lerp(k0, k1, i / 40)) for i in range(41)]
    line(c, TR, 20 / z, MUTE2, io_cubic(pr(u, .3, 1.4)) * (1 if cut <= 0 else 0));
    if cut > 0:
        for seg in (part(0, a0), part(b0, 1)):
            p = stroke(RED, 12 / z, 1 - cut); p.setPathEffect(skia.DashPathEffect.Make([22 / z, 18 / z], 0)); path = skia.Path(); path.moveTo(*seg[0]); [path.lineTo(*q) for q in seg[1:]]; c.drawPath(path, p)
    line(c, part(a0, b0) if cut > 0 else TR, 20 / z, INK, io_cubic(pr(u, .3, 1.4)))
    for kpos, lab in ((a0, 'start'), (b0, 'end')):
        kk = pr(uf, .3 + (kpos > .5) * .9, .4)
        if kk > 0:
            x, y = along(TR, kpos); a_ = along(TR, kpos + .01); ang = math.atan2(a_[1] - y, a_[0] - x) + math.pi / 2
            c.drawLine(x - 60 / z * math.cos(ang), y - 60 / z * math.sin(ang), x + 60 / z * math.cos(ang), y + 60 / z * math.sin(ang), stroke(RED, 9 / z, kk))
    for k0 in (0, 1):
        x, y = along(TR, k0); kk = (1 - cut); circ(c, x, y, 26 / z * kk, PAPER); circ(c, x, y, 18 / z * kk, INK)
    M.end(c)
    source_card(c, 'bright2009_delete', 1420, 420, 880, pr(uf, -.5, .7), pr(uf, .3, 3.0), 1.5, maxh=470, label='googleblog.blogspot.com')
    pill(c, 'privacy built in from the start', 420, 110, 40, INK, PAPER, pop(u, .3)); pill(c, 'start and end of every trip: deleted', 1420, 820, 38, RED, PAPER, pop(ud, .6))
    caption(c, 'Illustrative trip  ·  Map data © OpenStreetMap contributors', 1, x=80, y=1030)

def icon(c, kind, x, y, k):
    if k <= 0: return
    c.save(); c.translate(x, y - (1 - out_cubic(clamp(k))) * 300); c.scale(out_back(clamp(k)), out_back(clamp(k))); circ(c, 8, 8, 56, SHADOW); circ(c, 0, 0, 56, AMBER if kind != 'closed' else RED)
    if kind == 'cone': p = skia.Path(); p.moveTo(-8, -30); p.lineTo(8, -30); p.lineTo(22, 22); p.lineTo(-22, 22); p.close(); c.drawPath(p, P(INK)); rrect(c, -30, 20, 60, 10, 4, INK); rrect(c, -15, -8, 30, 9, 2, PAPER)
    elif kind == 'closed': rrect(c, -32, -9, 64, 18, 5, PAPER)
    else: rrect(c, -34, -8, 68, 26, 9, INK); rrect(c, -20, -24, 40, 20, 8, INK); circ(c, -18, 20, 9, INK); circ(c, 18, 20, 9, INK); rrect(c, -4, -44, 8, 14, 2, INK)
    c.restore()
def s_more(c, t, u):
    backdrop(c, t); uo = t - T['official']; ur = t - T['reports']
    pill(c, 'two more ingredients', W / 2, 96, 44, INK, PAPER, pop(u, .2))
    photo_card(c, 'construction', 470, 430, 700, 440, pr(uo, -.3, .7), -3, u, enter='left', back=INK)
    for i, s in enumerate(['speed limits', 'road closures']): pill(c, s, 330 + i * 320, 740, 38, ACC if i else INK, PAPER, pop(uo, 1.6 + i * .9))
    source_card(c, 'traffic101_gov', 520, 920, 900, pr(uo, .9, .7), pr(uo, 1.6, 1.4), 1, maxh=170)
    if ur > -.3:
        mx, my, mw, mh = 1010, 210, 820, 560; k = spring(pr(ur, -.3, .7)); c.save(); c.translate((1 - k) * 1100, 0)
        rrect(c, mx + 16, my + 16, mw, mh, 40, SHADOW); M.view(c, 1700, 700, .62, mx, my, mw, mh, r=40, alpha=.75); traffic(c, .9, 12); M.end(c)
        for i, (kind, x, y, lab) in enumerate([('closed', 1200, 400, 'closed lane'), ('cone', 1440, 580, 'construction'), ('car', 1660, 380, 'stalled car')]):
            kk = pr(ur, 1.0 + i * 1.0, .5); icon(c, kind, x, y, kk); pill(c, lab, x, y + 96, 32, INK, PAPER, pop(ur, 1.3 + i * 1.0))
        c.restore(); pill(c, 'reports from drivers', mx + mw / 2, 860, 40, ACC, PAPER, pop(ur, .4))

SCENES = [(CARD, s_clock), (T['where'] - .2, s_lines), (T['back'] - .2, s_2009), (T['one'] - .3, s_sim), (T['privacy'] - .2, s_priv), (T['top'] - .2, s_more)]
def frame(c, t):
    if t < CARD:
        chapter_card(c, t, 5, 'how does it know about traffic?'); circle_open(c, pr(t, 0, .5)); return
    i = max(j for j, (s, _) in enumerate(SCENES) if t >= s); s0, fn = SCENES[i]; fn(c, t, t - s0)
    circle_wipe(c, pr(t, DUR - .5, .45))

if __name__ == '__main__': main(frame, DUR, 'ch5')
