"""Chapter 6: predicting traffic that has not happened yet."""
from gmlib import *
Q = Cues('c6'); DUR = Q.end + 0.6; a = Q.at
M = StreetMap()
T = dict(now=a('right now'), far=a('far end'), predict=a('So Google has to predict'), history=a('It keeps a history'), ex=a('own example'), f65=a('65 miles'), f15=a('but only 15'), ml=a('Machine learning blends'),
         y2020=a('in 2020'), split=a('They split'), groups=a('groups of'), gnn=a('trained a graph'), jam=a('A jam on'), learn=a('learn that pattern'), said=a('Google said its'), p97=a('over 97'),
         dm=a('DeepMind said'), p50=a('up to 50'), berlin=a('Berlin'), jakarta=a('Jakarta'), sao=a('Sao'), sydney=a('Sydney'), tokyo=a('Tokyo'), wash=a('Washington'))
A = M.nearest(700, 1180, True); B = M.nearest(2380, 420, True); RT = M.route(A, B, True)

def s_now(c, t, u):
    z = .66; M.view(c, 1540, 800, z, alpha=.7); uf = t - T['far']
    known = .32; pts = [along(RT, i / 120) for i in range(121)]
    line(c, pts[:int(known * 120) + 1], 26, GREEN, pr(u, .3, .8));
    p = stroke(MUTE2, 22, pr(u, .8, .6)); p.setPathEffect(skia.DashPathEffect.Make([30, 26], -t * 40)); path = skia.Path(); path.moveTo(*pts[int(known * 120)]); [path.lineTo(*q) for q in pts[int(known * 120) + 1:]]; c.drawPath(path, p)
    car = along(RT, .04 + .05 * pr(u, 0, 9)); circ(c, car[0], car[1], 34, PAPER); circ(c, car[0], car[1], 24, DOTBLUE); pin(c, *RT[-1], pr(u, .3, .5), RED, 2.2); M.end(c)
    def scr(p): return (W / 2 + (p[0] - 1540) * z, H / 2 + (p[1] - 800) * z)
    x, y = scr(car); pill(c, 'now: traffic known', x + 40, y + 90, 36, GREEN, PAPER, pop(t - T['now'], -.3))
    x, y = scr(along(RT, .78)); pill(c, 'in 30 minutes: ?', x, y - 80, 40, INK, PAPER, pop(uf, .3))
    pill(c, 'so it has to predict', W / 2, 960, 46, ACC, PAPER, pop(t - T['predict'], .2)); caption(c, 'Map data © OpenStreetMap contributors', 1)

def s_hist(c, t, u):
    backdrop(c, t); ue = t - T['ex']; u65 = t - T['f65']; u15 = t - T['f15']
    photo_card(c, 'i280_aerial', 420, 330, 620, 400, pr(ue, -.2, .7), -3, u, enter='left', back=INK)
    photo_card(c, 'i280_road', 500, 760, 520, 330, pr(ue, .5, .7), 3, u, enter='up')
    pill(c, 'Interstate 280, California', 420, 80, 34, INK, PAPER, pop(ue, .4))
    # speed by hour of day: two values are Google's, the rest of the curve is only a sketch
    x0, y0, cw, ch = 960, 720, 860, 420; k = pr(u, .2, .6)
    if k > 0:
        rrect(c, x0 - 70 + 14, y0 - ch - 150 + 14, cw + 130, ch + 260, 36, SHADOW); rrect(c, x0 - 70, y0 - ch - 150, cw + 130, ch + 260, 36, PAPER)
        text(c, 'typical speed on one road, by hour', x0 - 30, y0 - ch - 100, 32, 0xFF5F6368, 'd', 500, 'l')
        line(c, [(x0, y0), (x0 + cw * out_cubic(k), y0)], 5, INK)
        for hh in (0, 6, 12, 18, 24): xx = x0 + cw * hh / 24; line(c, [(xx, y0), (xx, y0 + 12)], 4, INK); text(c, f'{hh:02d}:00', xx, y0 + 38, 22, 0xFF5F6368, 'm', 500)
        for v in (20, 40, 60): yy = y0 - ch * v / 75; line(c, [(x0, yy), (x0 + cw, yy)], 2, GRID); text(c, f'{v}', x0 - 16, yy, 22, 0xFF5F6368, 'm', 500, 'r')
        text(c, 'mph', x0 - 16, y0 - ch - 20, 22, 0xFF5F6368, 'm', 500, 'r')
        def sp(h): return 66 - 20 * math.exp(-((h - 8.3) / 1.2) ** 2) - 48 * math.exp(-((h - 17) / 1.7) ** 2)
        pts = [(x0 + cw * h / 24, y0 - ch * sp(h) / 75) for h in [i / 4 for i in range(97)]]
        p = stroke(MUTE2, 5, pr(u, .8, .5)); p.setPathEffect(skia.DashPathEffect.Make([14, 12], 0)); path = skia.Path(); path.moveTo(*pts[0])
        for q in pts[1:int(1 + 96 * out_cubic(pr(u, .8, 1.6)))]: path.lineTo(*q)
        c.drawPath(path, p)
        k1 = pr(u65, -.3, .5)
        if k1 > 0: xa, xb = x0 + cw * 6 / 24, x0 + cw * 7 / 24; hgt = ch * 65 / 75 * out_back(k1); rrect(c, xa, y0 - hgt, xb - xa, hgt, 8, ACC); number(c, '65', ' mph', (xa + xb) / 2 + 10, y0 - hgt - 44, 46, pr(u65, 0, .3)); text(c, '6–7 am', (xa + xb) / 2, y0 + 76, 22, ACC, 'd', 700, alpha=clamp(k1))
        k2 = pr(u15, -.2, .5)
        if k2 > 0:
            xa, xb = x0 + cw * 15.5 / 24, x0 + cw * 18.5 / 24; h1, h2 = ch * 15 / 75, ch * 20 / 75; rrect(c, xa, y0 - h2 * out_back(k2), xb - xa, h2 * out_back(k2), 8, RED); rrect(c, xa, y0 - h1 * out_back(k2), xb - xa, h1 * out_back(k2), 0, 0xFFC5221F)
            number(c, '15–20', ' mph', (xa + xb) / 2, y0 - h2 - 44, 46, pr(u15, .1, .3)); text(c, 'late afternoon', (xa + xb) / 2, y0 + 76, 22, RED, 'd', 700, alpha=clamp(k2))
        text(c, 'dashed line: illustrative shape', x0 + cw, y0 - ch - 100, 22, MUTE2, 'd', 500, 'r', alpha=pr(u, 1.4, .4))
    source_card(c, 'traffic101_f280', 1390, 930, 900, pr(u65, 1.2, .7), pr(u65, 1.9, 2.4), -1, maxh=190)

def s_blend(c, t, u):
    backdrop(c, t); uy = t - T['y2020']
    if uy < -.2:
        for i, (lab, y, col) in enumerate([('history', 380, INK), ('live', 700, GREEN)]):
            k = pop(u, .2 + i * .5, .45); pill(c, lab, 420, y, 60, col, PAPER, k)
            for j in range(5):
                kk = ((u * .5) + j / 5) % 1
                if u > 1 + i * .3: x, yy = lerp(600, 1180, kk), lerp(y, 540, io_cubic(kk)); circ(c, x, yy, 16, col)
        k = pop(u, 1.3, .5)
        if k > 0: circ(c, 1300 + 14, 540 + 14, 150 * k, SHADOW); circ(c, 1300, 540, 150 * k, ACC); text(c, 'prediction', 1300, 540, 44, PAPER, 'd', 800, alpha=clamp(k))
        pill(c, 'machine learning blends both', W / 2, 940, 42, INK, PAPER, pop(u, 1.8))
    else:
        top_card(c, 'deepmind', 640, 540, 1040, 760, pr(uy, -.2, .7), -1.5, .0, uy)
        pill(c, '2020', 1500, 330, 110, ACC, PAPER, pop(uy, .3), rot=-3); pill(c, 'Google + DeepMind', 1500, 560, 48, INK, PAPER, pop(uy, 1.6)); text(c, 'Alphabet’s AI research lab', 1500, 660, 34, 0xFF5F6368, 'd', 500, alpha=pr(uy, 2.6, .4))

# chunks of neighbouring roads: a coarse grid over the real map (illustrative stand-in for Supersegments)
GX, GY = 6, 3; CELL = {}
for w in M.ways:
    for i in range(len(w['xy']) - 1):
        p, q = w['xy'][i], w['xy'][i + 1]; m = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); key = (min(GX - 1, int(m[0] / M.MW * GX)), min(GY - 1, int(m[1] / M.MH * GY)))
        CELL.setdefault(key, skia.Path()); CELL[key].moveTo(*p); CELL[key].lineTo(*q)
CEN = {k: ((k[0] + .5) * M.MW / GX, (k[1] + .5) * M.MH / GY) for k in CELL}; SRC = (2, 1)
def s_super(c, t, u):
    z = .64; M.view(c, 1500, 830, z, alpha=.55); ug = t - T['groups']; un = t - T['gnn']; uj = t - T['jam']
    for i, (key, path) in enumerate(sorted(CELL.items())):
        k = pr(u, .4 + ((key[0] + key[1] * 2) % 7) * .22, .5)
        if k <= 0: continue
        d = abs(key[0] - SRC[0]) + abs(key[1] - SRC[1]); hot = pr(uj, .3 + d * .9, .6) if (uj > 0 and d <= 2) else 0
        base = [ACC, INK, 0xFF5F6368][(key[0] + key[1] * 2) % 3]; c.drawPath(path, stroke(base, 12, k * (1 - hot)))
        if hot > 0: c.drawPath(path, stroke(RED if d < 2 else AMBER, 14, hot))
    if un > 0:
        for key in CEN:
            for dk in ((1, 0), (0, 1)):
                o = (key[0] + dk[0], key[1] + dk[1])
                if o in CEN: line(c, [CEN[key], CEN[o]], 9, PAPER, out_cubic(pr(un, .3, 1.0))); line(c, [CEN[key], CEN[o]], 5, INK, out_cubic(pr(un, .3, 1.0)))
        for key, p in CEN.items():
            k = pop(un, .2 + (key[0] + key[1]) * .08, .35); d = abs(key[0] - SRC[0]) + abs(key[1] - SRC[1]); hot = pr(uj, .3 + d * .9, .6) if (uj > 0 and d <= 2) else 0
            if k > 0: circ(c, p[0] + 8, p[1] + 8, 44 * k, SHADOW); circ(c, p[0], p[1], 44 * k, PAPER); circ(c, p[0], p[1], 32 * k * (1 + .25 * math.sin(hot * math.pi)), RED if (hot > 0 and d < 2) else (AMBER if hot > 0 else INK))
    M.end(c)
    source_card(c, 'deepmind_super', 1390, 250, 940, pr(ug, -.6, .7) * (1 - pr(un, -.4, .4)), pr(ug, .1, 2.0), 1, maxh=300, label='deepmind.google')
    lab = 'Supersegments' if un < 0 else ('graph neural network' if uj < 0 else ('a jam spills into the next road' if t < T['learn'] else 'the model learns the pattern'))
    pill(c, lab, W / 2, 960, 46, ACC if un < 0 else (RED if uj > 0 and t < T['learn'] else INK), PAPER, pop(u, .6))
    caption(c, 'Chunks shown are illustrative  ·  Map data © OpenStreetMap contributors', 1, x=80, y=1030)

CITY = [('Berlin', 'berlin'), ('Jakarta', 'jakarta'), ('São Paulo', 'sao'), ('Sydney', 'sydney'), ('Tokyo', 'tokyo'), ('Washington D.C.', 'wash')]
def s_result(c, t, u):
    backdrop(c, t); u97 = t - T['p97']; ud = t - T['dm']; u50 = t - T['p50']
    if ud < -.2:
        number(c, f'{count(0, 97, pr(u97, -.6, 1.2)):.0f}', '%', 520, 440, 200, pr(u, .4, .4)); text(c, 'of trips: arrival time accurate', 520, 870, 40, 0xFF5F6368, 'd', 500, alpha=pr(u, 1.0, .3))
        ring(c, 520, 440, 330, MUTE, 26, pr(u, .4, .3)); c.drawArc(skia.Rect.MakeLTRB(190, 110, 850, 770), -90, 360 * .97 * out_cubic(pr(u97, -.6, 1.4)), False, stroke(ACC, 26))
        source_card(c, 'traffic101_p97', 1390, 480, 900, pr(u, .9, .7), pr(u97, -.4, 2.2), 1.5, maxh=420)
    else:
        number(c, f'{count(0, 50, pr(u50, -.5, 1.0)):.0f}', '%', 500, 300, 280, pr(ud, 0, .4)); text(c, 'up to: improvement in', 500, 480, 38, 0xFF5F6368, 'd', 500, alpha=pr(ud, .5, .3)); text(c, 'real-time arrival estimates', 500, 530, 38, 0xFF5F6368, 'd', 500, alpha=pr(ud, .5, .3))
        source_card(c, 'deepmind_p50', 1380, 330, 940, pr(ud, .4, .7), pr(u50, -.6, 1.6), -1.5, maxh=300, label='deepmind.google')
        for i, (name, key) in enumerate(CITY):
            k = pop(t - T[key], -.1, .4); pin(c, 250 + i * 285, 800, pr(t - T[key], -.2, .4), ACC, .9); pill(c, name, 250 + i * 285, 880, 36, INK if i % 2 else ACC, PAPER, k, rot=(-2, 2, -1, 1.5, -1.5, 1)[i])

SCENES = [(CARD, s_now), (T['history'] - .2, s_hist), (T['ml'] - .2, s_blend), (T['split'] - .2, s_super), (T['said'] - .2, s_result)]
def frame(c, t):
    if t < CARD:
        chapter_card(c, t, 6, 'how does it see the future?'); circle_open(c, pr(t, 0, .5)); return
    i = max(j for j, (s, _) in enumerate(SCENES) if t >= s); s0, fn = SCENES[i]; fn(c, t, t - s0)
    circle_wipe(c, pr(t, DUR - .5, .45))

if __name__ == '__main__': main(frame, DUR, 'ch6')
