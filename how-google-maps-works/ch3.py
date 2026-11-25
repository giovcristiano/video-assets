"""Chapter 3: the blue dot."""
from gmlib import *
Q = Cues('c3'); DUR = Q.end + 0.6; a = Q.at
M = StreetMap()
T = dict(above=a('Around 20'), sats=a('GPS satellites'), who=a('Who I am'), listen=a('Your phone listens'), signal=a('A signal from'), mult=a('Multiply that delay'), one=a('One satellite puts'),
         two=a('narrow it down'), four=a('With four'), open=a('Under an open sky'), five=a('five meters'), tall=a('Between tall buildings'), checks=a('It checks which'), cell=a('which cell towers'),
         pale=a('That is what the pale'), words=a('own words'), smaller=a('The smaller the'))
HOME = M.POS[M.nearest(1420, 860, True)]

def sat(c, x, y, s=1.0, rot=0.0, lit=0.0):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    for sg in (-1, 1): rrect(c, sg * 46 - (0 if sg > 0 else 96) + 8, -22 + 8, 96, 44, 8, SHADOW); rrect(c, sg * 46 - (0 if sg > 0 else 96), -22, 96, 44, 8, ACC); rrect(c, sg * 46 - (0 if sg > 0 else 96) + 46, -22, 4, 44, 0, PAPER)
    rrect(c, -40 + 8, -34 + 8, 80, 68, 14, SHADOW); rrect(c, -40, -34, 80, 68, 14, INK); circ(c, 0, 42, 14, INK); circ(c, 0, 0, 12, PAPER if lit > .5 else MUTE2); c.restore()

def s_dot(c, t, u):
    M.view(c, HOME[0], HOME[1], lerp(1.0, 1.25, pr(u, 0, 6))); M.end(c); bluedot(c, W / 2, H / 2, pr(u, .3, .5), t, s=1.6)
    pill(c, 'you are here. But how does it know?', W / 2, 900, 42, INK, PAPER, pop(u, .9)); caption(c, 'Map data © OpenStreetMap contributors', pr(u, .5, .4))

SATS = [(430, 210, -12), (980, 130, 4), (1560, 250, 14)]
def s_space(c, t, u):
    backdrop(c, t, blobs=((250, 260, 200, 0), (1700, 300, 220, 1)))
    ER = 1500; ex, ey = W / 2, 2260    # Earth: real NASA photo, only its top arc is in frame
    ke = spring(pr(u, 0, .9)); c.save(); c.translate(0, (1 - ke) * 500)
    circ(c, ex, ey + 10, ER + 14, SHADOW); c.save(); p = skia.Path(); p.addCircle(ex, ey, ER); c.clipPath(p, True); c.translate(ex, ey); c.rotate(-20 + u * .25); img(c, photo('earth_a'), -ER * 1.13, -ER * 1.13, ER * 2.26, ER * 2.26); c.restore(); c.restore()
    gy = ey - ER; px, py = W / 2, gy - 6
    for i, (sx, sy, r) in enumerate(SATS):
        k = pop(u, .4 + i * .3, .5)
        if k > 0: sat(c, sx + math.sin(t * .4 + i) * 14, sy + math.cos(t * .5 + i) * 8, k, r, 1)
    # altitude
    ka = pr(u, 1.0, .7) * (1 - pr(t - T['signal'], -.3, .3))
    if ka > 0:
        x = 1500; line(c, [(x, gy - 10), (x, 250)], 6, INK, out_cubic(ka)); line(c, [(x - 18, gy - 10), (x + 18, gy - 10)], 6, INK, ka); line(c, [(x - 18, 250), (x + 18, 250)], 6, INK, pr(u, 1.6, .2))
        number(c, f'{count(0, 20200, pr(u, 1.1, 1.3)):,.0f}', ' km', x + 210, 470, 60, pr(u, 1.1, .3) * ka); text(c, 'above you', x + 210, 530, 30, 0xFF5F6368, 'd', 500, alpha=pr(u, 1.5, .3) * ka)
    photo_card(c, 'gps_museum', 330, 600, 420, 300, pr(t - T['sats'], .2, .7) * (1 - pr(t - T['signal'], -.5, .4)), -3, u, enter='left')
    pill(c, 'a real GPS satellite, in a museum', 330, 800, 28, INK, PAPER, pop(t - T['sats'], .9) * (1 - pr(t - T['signal'], -.3, .3)))
    # the phone on the ground
    kp = pop(u, .8, .4)
    if kp > 0: c.save(); c.translate(px, py - 40); c.scale(kp, kp); rrect(c, -26 + 6, -46 + 6, 52, 92, 12, SHADOW); rrect(c, -26, -46, 52, 92, 12, INK); rrect(c, -20, -38, 40, 70, 6, PAPER); circ(c, 0, -4, 8, DOTBLUE); c.restore()
    uw = t - T['who']; us = t - T['signal']; um = t - T['mult']
    if uw > 0 and us < 0:      # the broadcast: who I am, what time it is
        for i, (sx, sy, r) in enumerate(SATS):
            for rep in range(3):
                kk = pr((uw - i * .35 - rep * 1.5), 0, 1.4)
                if 0 < kk < 1:
                    x, y = lerp(sx, px, io_cubic(kk)), lerp(sy + 40, py - 90, io_cubic(kk)); s = f'SAT {7 + i * 6:02d} · 12:00:0{rep}.000'
                    w = tw(s, 22, 'm', 600) + 30; rrect(c, x - w / 2 + 5, y - 20 + 5, w, 40, 20, SHADOW); rrect(c, x - w / 2, y - 20, w, 40, 20, PAPER); text(c, s, x, y, 22, INK, 'm', 600)
        pill(c, '“who I am, and what time it is”', 900, 600, 38, ACC, PAPER, pop(uw, .2) * (1 - pr(t - T['listen'], 1.2, .3)))
    if us > 0:                 # overhead vs near the horizon: real travel times
        for i, (sx, sy, ms, d) in enumerate([(SATS[1][0], SATS[1][1], 67, .0), (SATS[0][0], SATS[0][1], 86, .15)]):
            kk = pr(us, .3 + d, 1.6 + (ms - 67) / 30); line(c, [(sx, sy + 44), (px, py - 90)], 7, ACC, kk, .85)
            hx, hy = lerp(sx, px, kk), lerp(sy + 44, py - 90, kk); circ(c, hx, hy, 12, ACC)
            lx, ly = (sx + px) / 2 + (-170 if i else 130), (sy + py) / 2 - 30
            number(c, f'{count(0, ms, kk):.0f}', ' ms', lx, ly, 56, pr(us, .4, .3))
        pill(c, 'straight overhead', 1240, 250, 30, INK, PAPER, pop(us, .5) * (1 - pr(um, -.2, .3))); pill(c, 'near the horizon', 360, 400, 30, INK, PAPER, pop(us, 1.6) * (1 - pr(um, -.2, .3)))
    if um > 0:                 # delay x speed of light = distance (67.4 ms x 299,792 km/s = 20,206 km)
        parts = [('0.0674 s', INK), ('×', ACC), ('299,792 km/s', INK), ('=', ACC), ('20,200 km', ACC)]; x = 1010
        for i, (s, col) in enumerate(parts):
            k = pop(um, .2 + i * .32, .35); w = tw(s, 54, 'm', 700); y = 300 + [0, 0, 110, 110, 220][i]; x = [1010, 1330, 1010, 1470, 1010][i]
            if k > 0:
                if s not in '×=': rrect(c, x - 18 + 8, y - 44 + 8, w + 36, 88, 20, SHADOW); rrect(c, x - 18, y - 44, w + 36, 88, 20, PAPER if col == INK else INK)
                text(c, s, x, y, 54, (INK if col == INK else (PAPER if s not in '×=' else ACC)), 'm', 700, 'l', alpha=clamp(k))
        text(c, 'delay', 1560, 300, 28, 0xFF5F6368, 'd', 500, 'l', alpha=pr(um, .4, .3)); text(c, 'speed of light', 1560, 410, 28, 0xFF5F6368, 'd', 500, 'l', alpha=pr(um, 1.0, .3)); text(c, 'distance', 1400, 520, 28, 0xFF5F6368, 'd', 500, 'l', alpha=pr(um, 1.6, .3))

CEN = [(-1500, -900), (2400, -1300), (2900, 1500), (-900, 1900)]
def s_tri(c, t, u):            # circles on the real map: one, two, four
    z = lerp(.7, .78, pr(u, 0, 11)); M.view(c, HOME[0], HOME[1], z)
    times = [T['one'] + .3, T['two'], T['four'] + .2, T['four'] + .7]
    for i, (dx, dy) in enumerate(CEN):
        k = pr(t, times[i], 1.0)
        if k <= 0: continue
        cx, cy = HOME[0] + dx, HOME[1] + dy; R = math.hypot(dx, dy); a0 = math.degrees(math.atan2(-dy, -dx)); span = 46 * out_cubic(k)
        c.drawArc(skia.Rect.MakeLTRB(cx - R, cy - R, cx + R, cy + R), a0 - span, span * 2, False, stroke(ACC, 70, .16)); c.drawArc(skia.Rect.MakeLTRB(cx - R, cy - R, cx + R, cy + R), a0 - span, span * 2, False, stroke(ACC, 9))
    M.end(c)
    bluedot(c, W / 2, H / 2, pr(t, T['four'] + 1.3, .5), t, s=1.5)
    n = sum(1 for x in times if t > x); lab = {0: '', 1: '1 satellite: somewhere on this circle', 2: '2 satellites: narrower', 3: '4 satellites', 4: '4 satellites: one spot'}[n]
    if lab: pill(c, lab, W / 2, 930, 42, INK if n < 4 else ACC, PAPER, 1)
    caption(c, 'Map data © OpenStreetMap contributors', 1)

def s_acc(c, t, u):            # 4.9 m, drawn to scale on real streets
    z = lerp(9, 12, io_cubic(pr(u, 0, 1.6))); M.view(c, HOME[0], HOME[1], z); M.end(c); m = z / M.MX
    k = pr(t - T['five'], -1.2, .6)
    if k > 0: circ(c, W / 2, H / 2, 4.9 * m * out_back(k), DOTBLUE, .2); ring(c, W / 2, H / 2, 4.9 * m * out_back(k), DOTBLUE, 5)
    bluedot(c, W / 2, H / 2, 1, t)
    kb = pr(u, .8, .5); bx, by = 150, 940; line(c, [(bx, by), (bx + 10 * m * out_cubic(kb), by)], 10, INK); line(c, [(bx, by - 16), (bx, by + 16)], 8, INK); text(c, '10 m', bx + 5 * m, by - 44, 34, INK, 'd', 700, alpha=kb)
    kc = pop(u, .6, .5)
    if kc > 0:
        c.save(); c.translate(1470, 330 + (1 - spring(pr(u, .6, .6))) * -500); rrect(c, -330 + 14, -190 + 14, 660, 380, 40, SHADOW); rrect(c, -330, -190, 660, 380, 40, PAPER)
        number(c, '4.9', ' m', 0, -50, 170, pr(u, 1.0, .4)); text(c, 'typical smartphone accuracy,', 0, 70, 34, 0xFF5F6368, 'd', 500); text(c, 'under open sky', 0, 114, 34, 0xFF5F6368, 'd', 500)
        circ(c, -110, 158, 7, ACC); text(c, 'Source: GPS.gov', -92, 158, 24, 0xFF5F6368, 'd', 500, 'l'); c.restore()
    caption(c, 'Circle drawn to scale  ·  Map data © OpenStreetMap contributors', pr(u, .8, .4))

def s_city(c, t, u):           # tall buildings: signals bounce and get blocked
    backdrop(c, t)
    photo_card(c, 'skyline', 500, 430, 760, 470, pr(u, 0, .7), -3, u, enter='left', back=INK)
    pill(c, 'between tall buildings', 500, 760, 36, INK, PAPER, pop(u, .8))
    bx = 1380; gy = 990
    for i, (x, w, h) in enumerate([(bx - 330, 210, 640), (bx + 130, 230, 740)]):
        k = pop(u, .3 + i * .15, .45)
        if k > 0:
            rrect(c, x + 12, gy - h * k + 12, w, h * k, 18, SHADOW); rrect(c, x, gy - h * k, w, h * k, 18, INK)
            for j in range(40):
                yy = 40 + (j // 4) * 64
                if yy < h * k - 50: rrect(c, x + 26 + (j % 4) * 44, gy - h * k + yy, 28, 38, 6, 0xFF3C4043)
    sat(c, bx + 420 + math.sin(t * .4) * 10, 120, pop(u, .5, .4), 14, 1)
    zig = [(bx + 400, 160), (bx - 120, 420), (bx + 130, 560), (bx - 120, 700), (bx + 10, 930)]; kz = pr(u, 1.0, 1.6); line(c, zig, 8, RED, kz, .9)
    blocked = [(bx + 380, 170), (bx + 250, 250)]; line(c, blocked, 8, MUTE2, pr(u, 2.6, .5))
    if pr(u, 3.1, .2) > 0: line(c, [(bx + 226, 226), (bx + 274, 274)], 9, RED, 1); line(c, [(bx + 274, 226), (bx + 226, 274)], 9, RED, 1)
    rrect(c, bx - 20, gy - 84, 52, 84, 12, PAPER); circ(c, bx + 6, gy - 44, 11, DOTBLUE)
    pill(c, 'signals bounce and get blocked', bx, 1036, 32, RED, PAPER, pop(u, 1.8))

def s_help(c, t, u):           # Wi-Fi networks and cell towers fill the gap
    backdrop(c, t); ul = t - T['cell']
    photo_card(c, 'router_b', 430, 380, 560, 380, pr(u, .0, .7), -3, u, enter='left', back=ACC)
    pill(c, 'nearby Wi-Fi networks', 430, 650, 38, INK, PAPER, pop(u, .6))
    photo_card(c, 'tower', 1560, 440, 380, 620, pr(ul, -.2, .7), 2, u, .5, .3, enter='right')
    pill(c, 'cell towers', 1560, 800, 38, INK, PAPER, pop(ul, .5))
    px, py = 980, 470
    for src, on in (((430, 380), u > .5), ((1560, 440), ul > .3)):
        if not on: continue
        for j in range(3):
            kk = ((t * .55) + j / 3) % 1; x, y = lerp(src[0], px, kk), lerp(src[1], py, kk); circ(c, x, y, 14 * (1 - abs(kk - .5)) + 5, ACC, .9)
    kp = pop(u, .2, .5)
    if kp > 0: c.save(); c.translate(px, py); c.scale(kp, kp); rrect(c, -86 + 12, -160 + 12, 172, 320, 30, SHADOW); rrect(c, -86, -160, 172, 320, 30, INK); rrect(c, -72, -144, 144, 288, 18, PAPER); c.restore(); bluedot(c, px, py, 1, t, halo=lerp(60, 34, pr(ul, .5, 1.0)), s=.9)
    source_card(c, 'bluedot_wifi', 880, 930, 940, pr(u, 1.4, .7), pr(u, 2.1, 1.0), -1, maxh=170, label='support.google.com')

def s_halo(c, t, u):
    us = t - T['smaller']; z = lerp(1.6, 1.9, pr(u, 0, 10)); M.view(c, HOME[0], HOME[1], z, 0, 0, W, H); M.end(c)
    R = lerp(330, 70, io_cubic(pr(us, .3, 1.6))) * out_back(pr(u, .2, .6)) if pr(u, .2, .6) > 0 else 0
    bx, by = 620, H / 2
    c.save(); c.translate(bx - W / 2, 0); M.view(c, HOME[0], HOME[1], z, -bx + W / 2, 0, W, H); M.end(c); c.restore()
    if R > 0: circ(c, bx, by, R, DOTBLUE, .2); ring(c, bx, by, R, DOTBLUE, 4, .7)
    bluedot(c, bx + math.sin(t * 1.1) * R * .12, by + math.cos(t * .9) * R * .12, 1, t)
    uw = t - T['words']
    source_card(c, 'bluedot_circle', 1400, 430, 820, pr(uw, -.6, .7), pr(uw, .3, 1.0), 1.5, maxh=300, label='support.google.com')
    pill(c, 'big circle: not sure', 1400, 760, 40, INK, PAPER, pop(u, 1.4) * (1 - pr(us, .2, .3))); pill(c, 'small circle: sure', 1400, 760, 40, ACC, PAPER, pop(us, .9))
    caption(c, 'Map data © OpenStreetMap contributors', 1)

SCENES = [(CARD, s_dot), (T['above'] - .3, s_space), (T['one'] - .2, s_tri), (T['open'] - .2, s_acc), (T['tall'] - .2, s_city), (T['checks'] - .2, s_help), (T['pale'] - .2, s_halo)]
def frame(c, t):
    if t < CARD:
        chapter_card(c, t, 3, 'how does it know where I am?'); circle_open(c, pr(t, 0, .5)); return
    i = max(j for j, (s, _) in enumerate(SCENES) if t >= s); s0, fn = SCENES[i]; fn(c, t, t - s0)
    circle_wipe(c, pr(t, DUR - .5, .45))

if __name__ == '__main__': main(frame, DUR, 'ch3')
