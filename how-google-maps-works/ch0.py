"""Cold open: one tap, then the six things that happen."""
from gmlib import *
Q = Cues('c0', lead=0.4); DUR = Q.end + 0.5
M = StreetMap(); hand = Cut('phone')
A = M.nearest(700, 1180, True); B = M.nearest(2380, 420, True); RT = M.route(A, B, True)
HS = 1.25; HX, HY = 560 - 961.5 * HS, 520 - 303.5 * HS
T_TYPE, T_TAP, T_PLANET, T_MAP, T_ROUTE, T_ETA, T_RIGHT = Q.at('You type'), Q.at('tap directions'), Q.at('found you'), Q.at('drawn a map'), Q.at('picked one route'), Q.at('arrive at'), Q.at('usually right')
T_SIX, T_STACK, T_FOLLOW = Q.at('not one trick'), Q.at('stacked'), Q.at("let's follow")
NAMES = ['The map', 'Tiles', 'Location', 'The route', 'Traffic', 'Prediction']

def screen(c, t):
    w, h = 264 * HS, 530 * HS
    c.save(); c.translate(560, 520); c.rotate(-4.9); c.translate(-w / 2, -h / 2)
    c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(0, 0, w, h), 26, 26), True); c.drawRect(skia.Rect.MakeXYWH(0, 0, w, h), P(PAPER))
    z = .16; c.save(); c.translate(w / 2, h * .5); c.scale(z, z); c.translate(-1500, -800); img(c, M.img, 0, 0, M.MW, M.MH)
    line(c, RT, 44, ACC, io_cubic(pr(t, T_ROUTE, 2.0))); bluedot(c, *RT[0], pr(t, T_PLANET, .4), t, s=2.6); pin(c, *RT[-1], pr(t, T_TAP + .3, .4), RED, 3.0); c.restore()
    rrect(c, 16, 22, w - 32, 54, 27, SHADOW); rrect(c, 14, 18, w - 28, 54, 27, PAPER)
    s = '1 Market St'; n = int(len(s) * pr(t, T_TYPE + .1, 1.3)); text(c, s[:n], 36, 45, 23, INK, 'd', 500, 'l')
    press = math.sin(pr(t, T_TAP + .25, .3) * math.pi); go = t > T_TAP + .4
    bw = w - 60; c.save(); c.translate(w / 2, h - 62); c.scale(1 - .06 * press, 1 - .06 * press)
    rrect(c, -bw / 2, -30, bw, 60, 30, INK if go else ACC); text(c, 'Navigating' if go else 'Directions', 0, 0, 25, PAPER); c.restore()
    k = pop(t, T_ETA, .4)
    if k > 0: rrect(c, 14, h - 190, (w - 28), 84 * k, 18, PAPER); text(c, '6:42', 34, h - 150, 40, INK, 'd', 800, 'l', alpha=k); text(c, 'arrival', 138, h - 146, 22, 0xFF5F6368, 'd', 500, 'l', alpha=k)
    c.restore()

def tile(c, i, x, y, k, t, w=270, h=170):
    if k <= 0: return
    c.save(); c.translate(x, y + (1 - spring(k)) * 500); c.rotate((i % 2 * 2 - 1) * 1.5 * (1 - k))
    rrect(c, -w / 2 + 12, -h / 2 + 12, w, h, 28, SHADOW); rrect(c, -w / 2, -h / 2, w, h, 28, INK if i % 2 else PAPER)
    circ(c, -w / 2 + 50, -h / 2 + 50, 28, ACC); text(c, str(i + 1), -w / 2 + 50, -h / 2 + 50, 32, PAPER, 'd', 800)
    text(c, NAMES[i], -w / 2 + 24, h / 2 - 40, 34, PAPER if i % 2 else INK, 'd', 700, 'l'); c.restore()

def frame(c, t):
    backdrop(c, t)
    # right-hand stage
    ke = pop(t, T_PLANET - .1, .5); small = io_cubic(pr(t, T_MAP - .2, .6)); gone = io_cubic(pr(t, T_SIX - .3, .6))
    if ke > 0 and gone < 1:
        ex, ey, er = lerp(1380, 1740, small), lerp(520, 190, small) - gone * 500, lerp(330, 110, small) * ke
        circ(c, ex + 14, ey + 14, er, SHADOW); c.save(); p = skia.Path(); p.addCircle(ex, ey, er); c.clipPath(p, True)
        e = photo('earth_a'); c.translate(ex, ey); c.rotate(math.sin(t * .2) * 3); img(c, e, -er * 1.04, -er * 1.04, er * 2.08, er * 2.08); c.restore()
        bluedot(c, ex - er * .36, ey - er * .29, pr(t, T_PLANET + .5, .4), t, s=lerp(1, .45, small))
    km = pop(t, T_MAP, .6)
    if km > 0 and gone < 1:
        mw, mh = 820, 600; mx, my = 1010 + (1 - spring(km)) * 1200, 240 - gone * 1100; z = lerp(.455, .5, pr(t, T_MAP, 10))
        rrect(c, mx + 16, my + 16, mw, mh, 40, SHADOW); M.view(c, 1540, 800, z, mx, my, mw, mh, r=40)
        rv = out_cubic(pr(t, T_MAP + .1, 1.6)) * 1700; c.drawPath(skia.Path().addCircle(1540, 800, 2600).addCircle(1540, 800, rv, skia.PathDirection.kCCW), P(BG))
        line(c, RT, 24, ACC, io_cubic(pr(t, T_ROUTE, 2.0)))
        bluedot(c, *RT[0], pr(t, T_MAP + .9, .4), t, s=1.8); pin(c, *RT[-1], pr(t, T_ROUTE - .2, .4), RED, 1.9); M.end(c)
        k = pop(t, T_ETA, .45)
        if k > 0:
            c.save(); c.translate(mx + mw - 190, my + mh - 20); c.scale(k, k); rrect(c, -170 + 10, -62 + 10, 340, 124, 62, SHADOW); rrect(c, -170, -62, 340, 124, 62, INK)
            text(c, '6:42', -30, 0, 70, PAPER, 'd', 800); text(c, 'pm', 96, 8, 40, 0xFF8AB4F8, 'd', 800); c.restore()
        k = pop(t, T_RIGHT, .4)
        if k > 0:
            cx, cy = mx + mw - 30, my + mh - 92; circ(c, cx + 6, cy + 6, 40 * k, SHADOW); circ(c, cx, cy, 40 * k, GREEN)
            line(c, [(cx - 18, cy + 2), (cx - 5, cy + 15), (cx + 19, cy - 13)], 9, PAPER, pr(t, T_RIGHT + .15, .25))
        caption(c, 'Map data © OpenStreetMap contributors', pr(t, T_MAP + .5, .4) * (1 - gone))
    # six systems
    stack = io_cubic(pr(t, T_STACK, .7)); away = io_cubic(pr(t, T_FOLLOW, .6))
    for i in range(6):
        k = pr(t, T_SIX + .35 + i * .2, .5)
        gx, gy = 1120 + (i % 3) * 300, 400 + (i // 3) * 210; sx, sy = 1420 + (i - 2.5) * 22, 560 - i * 52
        x, y = lerp(gx, sx, stack), lerp(gy, sy, stack) - away * 60
        tile(c, i, x + away * (i - 2.5) * 0, y, k * (1 - away * .0), t)
    if away > 0:
        k = pop(t, T_FOLLOW + .25, .5); text(c, 'How Google Maps', 1420, 800 + (1 - k) * 40, 84, INK, 'd', 800, alpha=clamp(k)); text(c, 'Works', 1420, 900 + (1 - k) * 40, 84, ACC, 'd', 800, alpha=clamp(k))
    # the phone in a real hand
    bob = math.sin(t * 1.2) * 5; c.save(); c.translate(0, bob + (1 - spring(pr(t, 0, .7))) * 700); c.rotate(math.sin(t * .5) * .4)
    img(c, hand.sh, HX - 40 * HS + 26, HY - 40 * HS + 26, hand.edge.width() * HS); img(c, hand.im, HX, HY, hand.im.width() * HS); screen(c, t)
    # tap
    kt = pr(t, T_TAP - .35, .45); ko = pr(t, T_TAP + .45, .5); bx, by = 560 + 12, 520 + 250
    if kt > 0 and ko < 1:
        fx = lerp(bx + 300, bx, out_cubic(kt)) + 320 * in_cubic(ko); fy = lerp(by + 300, by, out_cubic(kt)) + 300 * in_cubic(ko); circ(c, fx + 8, fy + 8, 34, SHADOW); circ(c, fx, fy, 34, INK)
    r = pr(t, T_TAP + .3, .7)
    if 0 < r < 1: ring(c, bx, by, 60 + 180 * out_cubic(r), ACC, 10 * (1 - r) + 1, 1 - r)
    c.restore()
    circle_wipe(c, pr(t, DUR - .55, .5), 1420, 850)

if __name__ == '__main__': main(frame, DUR, 'ch0')
