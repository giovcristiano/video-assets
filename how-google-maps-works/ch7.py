"""Outro: the one second again, as six real pieces; then one tap."""
from gmlib import *
Q = Cues('c7', lead=0.5); DUR = Q.end + 2.6; a = Q.at
M = StreetMap(); hand = Cut('phone')
import ch4, ch5
T = dict(db=a('A database built'), tiles=a('cut into tiles'), sats=a('satellites'), search=a('A search across'), speeds=a('speeds from thousands'), model=a('a model that guesses'),
         y2020=a('In 2020'), billion=a('a billion kilometers'), every=a('Every one of those'), tap=a('with one'))
NAMES = ['The map', 'Tiles', 'Location', 'The route', 'Traffic', 'Prediction']; TS = [T['db'], T['tiles'], T['sats'], T['search'], T['speeds'], T['model']]
TW, TH = 540, 330
def d_map(c, t): cover(c, photo('sv_pin'), 0, 0, TW, TH, .5, .55, 1.0 + .05 * clamp(t / 8))
def d_tiles(c, t):
    c.drawRect(skia.Rect.MakeXYWH(0, 0, TW, TH), P(LAND)); s = 96; g = 6
    for i in range(4):
        for j in range(4):
            k = pop(t, .1 + (i + j) * .05, .3)
            if k > 0: c.save(); c.translate(TW / 2 + (i - 1.5) * (s + g), TH / 2 + 18 + (j - 1.5) * (s + g)); c.scale(k, k); img(c, png(f'tiles/2_{i}_{j}.png'), -s / 2, -s / 2, s, s); c.restore()
def d_loc(c, t):
    c.drawRect(skia.Rect.MakeXYWH(0, 0, TW, TH), P(0xFF0B1020)); r = 300; c.save(); p = skia.Path(); p.addCircle(TW / 2, TH + 150, r); c.clipPath(p, True); img(c, photo('earth_a'), TW / 2 - r * 1.12, TH + 150 - r * 1.12, r * 2.24, r * 2.24); c.restore()
    for i, (x, y) in enumerate([(110, 80), (270, 50), (430, 90)]):
        rrect(c, x - 34, y - 9, 22, 18, 4, 0xFF8AB4F8); rrect(c, x + 12, y - 9, 22, 18, 4, 0xFF8AB4F8); rrect(c, x - 10, y - 12, 20, 24, 5, PAPER)
        kk = ((t * .5) + i / 3) % 1; circ(c, lerp(x, TW / 2, kk), lerp(y + 16, TH - 60, kk), 6, 0xFF8AB4F8, 1 - kk * .5)
    bluedot(c, TW / 2, TH - 52, 1, t, s=.7)
def d_route(c, t):
    z = TW / 3000 * 1.05; c.drawRect(skia.Rect.MakeXYWH(0, 0, TW, TH), P(BG)); c.save(); c.translate(TW / 2, TH / 2 + 10); c.scale(z, z); c.translate(-1540, -800); img(c, M.img, 0, 0, M.MW, M.MH, .5)
    ch4.draw_edges(c, ch4.E_A, ch4.DB * 1.02 * io_cubic(pr(t, .1, 1.6)), 16, ACC); line(c, ch4.PATH, 36, INK, pr(t, 1.5, .6)); bluedot(c, *ch4.PA, 1, t, s=4); pin(c, *ch4.PB, 1, RED, 4); c.restore()
def d_traffic(c, t):
    z = TW / 3000 * 1.3; c.drawRect(skia.Rect.MakeXYWH(0, 0, TW, TH), P(BG)); c.save(); c.translate(TW / 2, TH / 2); c.scale(z, z); c.translate(-1560, -860); img(c, M.img, 0, 0, M.MW, M.MH, .5); ch5.traffic(c, pr(t, .1, .8), 16)
    for i in range(0, 420, 3): x, y, f = ch5.apos(ch5.AG[i], t + 40); circ(c, x, y, 13, PAPER); circ(c, x, y, 8, INK)
    c.restore()
def d_pred(c, t):
    c.drawRect(skia.Rect.MakeXYWH(0, 0, TW, TH), P(PAPER)); x0, y0, cw, ch = 50, TH - 50, TW - 100, TH - 130
    def sp(h): return 66 - 20 * math.exp(-((h - 8.3) / 1.2) ** 2) - 48 * math.exp(-((h - 17) / 1.7) ** 2)
    pts = [(x0 + cw * h / 24, y0 - ch * sp(h) / 75) for h in [i / 4 for i in range(97)]]; n = int(1 + 96 * out_cubic(pr(t, .1, 1.4)))
    line(c, [(x0, y0), (x0 + cw, y0)], 5, INK); line(c, pts[:max(2, int(n * .55))], 8, INK);
    if n > 54: p = stroke(ACC, 8); p.setPathEffect(skia.DashPathEffect.Make([16, 12], 0)); path = skia.Path(); path.moveTo(*pts[52]); [path.lineTo(*q) for q in pts[53:n]]; c.drawPath(path, p)
    hx, hy = pts[min(96, max(1, n - 1))]; circ(c, hx, hy, 14, ACC)
DRAW = [d_map, d_tiles, d_loc, d_route, d_traffic, d_pred]

def grid6(c, t, away=0.0):
    for i in range(6):
        k = pr(t, TS[i] - .25, .6)
        if k <= 0: continue
        x = 130 + (i % 3) * (TW + 30) + TW / 2; y = 200 + (i // 3) * (TH + 100) + TH / 2; e = spring(k)
        c.save(); c.translate(x + away * (i % 3 - 1) * 900, y + (1 - e) * 700 + away * ((i // 3) * 2 - 1) * 600); c.rotate((i % 2 * 2 - 1) * 1.2 * (1 + (1 - e) * 5)); c.scale(1 - .25 * away, 1 - .25 * away)
        rrect(c, -TW / 2 + 16, -TH / 2 + 16, TW, TH + 64, 30, SHADOW); rrect(c, -TW / 2, -TH / 2, TW, TH + 64, 30, PAPER)
        c.save(); c.translate(-TW / 2, -TH / 2); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(8, 8, TW - 16, TH - 8), 22, 22), True); DRAW[i](c, t - TS[i]); c.restore()
        circ(c, -TW / 2 + 44, TH / 2 + 30, 24, ACC); text(c, str(i + 1), -TW / 2 + 44, TH / 2 + 30, 28, PAPER, 'd', 800); text(c, NAMES[i], -TW / 2 + 84, TH / 2 + 30, 34, INK, 'd', 700, 'l'); c.restore()

HS = 1.25; PX, PY = 960, 520
def frame(c, t):
    backdrop(c, t); ub = t - T['y2020']; ue = t - T['every']; ut = t - T['tap']
    if ub < .5:
        pill(c, 'one second', W / 2, 96, 46, INK, PAPER, pop(t, .3) * (1 - pr(ub, -.3, .3))); grid6(c, t, io_cubic(pr(ub, -.4, .8)))
        caption(c, 'Map tiles and data © OpenStreetMap contributors', pr(t, T['tiles'], .4) * (1 - pr(ub, -.3, .3)))
    if ub > -.2 and ue < .2:
        uk = t - T['billion']
        number(c, '1B', ' km', 520, 380, 250, pr(uk, -.7, .4)); text(c, 'driven with Google Maps every day', 520, 560, 40, 0xFF5F6368, 'd', 500, alpha=pr(uk, -.2, .3)); pill(c, 'Google, 2020', 520, 180, 40, INK, PAPER, pop(ub, .2))
        source_card(c, 'traffic101_billion', 1380, 450, 940, pr(ub, .5, .7), pr(uk, -.8, 1.8), 1.5, maxh=360)
        for j in range(26):      # cars streaming along the bottom
            x = ((t * (90 + j * 13) + j * 170) % (W + 200)) - 100; rrect(c, x, 880 + (j % 3) * 46, 60, 26, 10, [INK, ACC, MUTE2][j % 3], pr(ub, .6, .4))
    if ue > 0:
        k = spring(pr(ue, 0, .8)); bob = math.sin(t * 1.2) * 5; hx, hy = PX - 961.5 * HS, PY - 303.5 * HS
        c.save(); c.translate(0, bob + (1 - k) * 900)
        img(c, hand.sh, hx - 40 * HS + 26, hy - 40 * HS + 26, hand.edge.width() * HS); img(c, hand.im, hx, hy, hand.im.width() * HS)
        w, h = 264 * HS, 530 * HS; c.save(); c.translate(PX, PY); c.rotate(-4.9); c.translate(-w / 2, -h / 2); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(0, 0, w, h), 26, 26), True); c.drawRect(skia.Rect.MakeXYWH(0, 0, w, h), P(PAPER))
        c.save(); c.translate(w / 2, h * .5); c.scale(.16, .16); c.translate(-1500, -800); img(c, M.img, 0, 0, M.MW, M.MH); bluedot(c, *ch4.PA, 1, t, s=2.6); pin(c, *ch4.PB, 1, RED, 3); c.restore()
        rrect(c, 14, 18, w - 28, 54, 27, PAPER); text(c, '1 Market St', 36, 45, 23, INK, 'd', 500, 'l')
        press = math.sin(pr(ut, .25, .3) * math.pi); c.save(); c.translate(w / 2, h - 62); c.scale(1 - .06 * press, 1 - .06 * press); rrect(c, -(w - 60) / 2, -30, w - 60, 60, 30, ACC); text(c, 'Directions', 0, 0, 25, PAPER); c.restore(); c.restore()
        kt = pr(ut, -.3, .5); bx, by = PX + 12, PY + 250
        if kt > 0: fx = lerp(bx + 320, bx, out_cubic(kt)); fy = lerp(by + 320, by, out_cubic(kt)); circ(c, fx + 8, fy + 8, 34, SHADOW); circ(c, fx, fy, 34, INK)
        c.restore()
        kw = pr(ut, .45, .7); circle_wipe(c, kw, PX + 12, PY + 250)
        if kw >= 1:
            ke = t - (T['tap'] + 1.15); pin(c, W / 2, 470, pr(ke, 0, .5), PAPER, 2.2, hole=ACC); text(c, 'How Google Maps Works', W / 2, 640, 76, PAPER, 'd', 800, alpha=pr(ke, .3, .4)); text(c, 'SoftwareWorks', W / 2, 740, 40, 0xFFD2E3FC, 'd', 600, alpha=pr(ke, .6, .4))
    circle_open(c, pr(t, 0, .5))

if __name__ == '__main__': main(frame, DUR, 'ch7')
