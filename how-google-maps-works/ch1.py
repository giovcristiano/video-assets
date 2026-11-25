"""Chapter 1: where the map comes from."""
from gmlib import *
Q = Cues('c1'); DUR = Q.end + 0.6
M = StreetMap()
a = Q.at
T = dict(draw=a('somebody has to draw'), pics=a('It started with pictures'), cams=a('carries nine cameras'), lidar=a('LiDAR sensors'), miles=a('Google says those'), circle=a('enough to circle'),
         above=a('From above'), p98=a('more than 98'), stitch=a('Then software stitches'), meter=a('in Google', 0), alone=a('Pictures alone'), src=a('So Google adds'), agencies=a('like national'),
         ml=a('And machine learning'), taught=a('When Google taught'), year=a('mapped as many'), result=a('The result is not'), db=a('It is a giant'))

def seg(t, a, b): return (t - a) if a <= t < b else None

def s_draw(c, t, u):          # an empty sheet; somebody has to draw the map
    backdrop(c, t)
    rd = [[(300, 420), (700, 380), (1100, 430), (1620, 390)], [(360, 700), (800, 740), (1240, 690), (1580, 730)], [(620, 250), (640, 520), (600, 860)], [(1180, 230), (1210, 560), (1170, 880)]]
    for i, r in enumerate(rd): marker(c, r, out_cubic(pr(u, .2 + i * .45, .9)), 16, INK, seed=i + 2)
    k = pop(u, T['draw'] - CARD - .1 + 1.3, .4); pin(c, 1208, 520, pr(u, 2.6, .5), ACC, 1.4)
    pill(c, 'Step 1: a map has to exist', W / 2, 960, 40, INK, PAPER, pop(u, 1.4))

def s_pics(c, t, u):          # it started with pictures: real Street View cars
    backdrop(c, t)
    photo_card(c, 'sv_pin', 520, 500, 760, 520, pr(u, .0, .7), -3, u, .5, .55, back=ACC, enter='left')
    photo_card(c, 'sv_black', 1320, 330, 560, 360, pr(u, .5, .7), 4, u, .5, .5, enter='right')
    photo_card(c, 'sv_white', 1380, 760, 600, 360, pr(u, .95, .7), -2, u, .5, .5, enter='up')
    pill(c, 'Google Street View cars', 520, 860, 40, INK, PAPER, pop(u, 1.2))

def s_cams(c, t, u):          # nine cameras + lidar
    backdrop(c, t)
    photo_card(c, 'sv_close', 430, 540, 520, 760, pr(u, 0, .7), -2, u, .5, .25, back=INK, enter='left')
    # camera ring: nine lenses lighting one at a time
    cx, cy, R = 1010, 400, 150; k0 = pop(u, .5, .5)
    if k0 > 0:
        circ(c, cx + 12, cy + 12, (R + 46) * k0, SHADOW); circ(c, cx, cy, (R + 46) * k0, INK); circ(c, cx, cy, 60 * k0, 0xFF3C4043)
        for i in range(9):
            kk = pop(u, .9 + i * .16, .3); ang = -math.pi / 2 + i * 2 * math.pi / 9 + u * .08
            if kk > 0: circ(c, cx + R * math.cos(ang), cy + R * math.sin(ang), 30 * kk, ACC); circ(c, cx + R * math.cos(ang), cy + R * math.sin(ang), 12 * kk, PAPER)
        n = int(clamp((u - .9) / .16 + 1, 0, 9)); text(c, str(n), cx, cy, 70, PAPER, 'd', 800)
    pill(c, 'cameras', cx, cy + 250, 36, INK, PAPER, pop(u, 1.2) * (1 - pr(t - T['lidar'], -.4, .3)))
    source_card(c, 'imagery_cams', 1500, 330, 640, pr(u, 1.3, .7), pr(u, 2.0, 1.4), 2, maxh=330)
    # lidar: a car seen from above sweeping laser beams across flat buildings
    ul = t - T['lidar']
    if ul > -.3:
        k = pop(ul, 0, .5); ox, oy = 1290, 830
        blocks = [(-420, -150, 150, 100), (-200, -160, 130, 90), (230, -160, 170, 100), (-380, 60, 120, 100), (260, 60, 150, 100), (40, -165, 110, 70)]
        for i, (bx, by, bw, bh) in enumerate(blocks):
            kb = pop(ul, .1 + i * .07, .35)
            if kb > 0: c.save(); c.translate(ox + bx + bw / 2, oy + by + bh / 2); c.scale(kb, kb); rrect(c, -bw / 2 + 8, -bh / 2 + 8, bw, bh, 12, SHADOW); rrect(c, -bw / 2, -bh / 2, bw, bh, 12, MUTE2); c.restore()
        rrect(c, ox - 520, oy - 34, 1040, 68, 34, PAPER, k)
        carx = ox - 300 + clamp(ul / 5.5) * 560
        for j in range(14):
            ang = ul * 3.2 + j * 2 * math.pi / 14; L = 1e9
            for bx, by, bw, bh in blocks:      # ray / box intersection: where the beam stops
                for s in range(8, 520, 8):
                    px, py = carx + s * math.cos(ang) - ox, s * math.sin(ang)
                    if bx <= px <= bx + bw and by <= py <= by + bh: L = min(L, s); break
            if L < 1e9 and k > 0:
                c.drawLine(carx, oy, carx + L * math.cos(ang), oy + L * math.sin(ang), stroke(ACC, 4, .55)); circ(c, carx + L * math.cos(ang), oy + L * math.sin(ang), 8, ACC)
        c.save(); c.translate(carx, oy); c.scale(k, k); rrect(c, -46 + 6, -24 + 6, 92, 48, 16, SHADOW); rrect(c, -46, -24, 92, 48, 16, INK); circ(c, 4, 0, 12, ACC); c.restore()
        pill(c, 'lidar: laser beams measure distance', ox, oy + 205, 34, ACC, PAPER, pop(ul, .7))

def s_miles(c, t, u):         # 10 million miles; around the Earth 400 times
    backdrop(c, t)
    number(c, f'{count(0, 10, pr(u, .3, 1.4)):.0f}M', ' mi', 500, 330, 190, pr(u, .2, .4))
    text(c, 'of Street View imagery', 500, 470, 40, 0xFF5F6368, 'd', 500, alpha=pr(u, .9, .3))
    source_card(c, 'imagery_miles', 500, 760, 760, pr(u, 1.2, .7), pr(u, 1.9, 1.2), -1.5, maxh=260)
    uc = t - T['circle']; ke = pop(uc, -.4, .6)
    if ke > 0:
        ex, ey, er = 1400, 520, 300 * ke; circ(c, ex + 14, ey + 14, er, SHADOW)
        c.save(); p = skia.Path(); p.addCircle(ex, ey, er); c.clipPath(p, True); c.translate(ex, ey); c.rotate(uc * 2); img(c, photo('earth_c'), -er * 1.04, -er * 1.04, er * 2.08, er * 2.08); c.restore()
        loops = count(0, 400, pr(uc, .2, 2.6))
        for j in range(3):
            c.save(); c.translate(ex, ey); c.rotate(-18 + j * 9); ph = uc * (5 + j)
            c.drawArc(skia.Rect.MakeLTRB(-er - 46 - j * 22, -70 - j * 16, er + 46 + j * 22, 70 + j * 16), math.degrees(ph) % 360, 250, False, stroke(ACC, 7, .9 - j * .25)); c.restore()
        number(c, f'{loops:.0f}', '×', ex, ey + 410, 96, pr(uc, .2, .3)); text(c, 'around the Earth', ex, ey + 482, 34, 0xFF5F6368, 'd', 500, alpha=pr(uc, .5, .3))

def s_above(c, t, u):         # satellite and aerial imagery, 98% of population
    backdrop(c, t)
    photo_card(c, 'sf_plane2', 480, 360, 720, 440, pr(u, 0, .7), -3, u, enter='left')
    photo_card(c, 'ortho_embarc', 620, 760, 640, 400, pr(u, .5, .7), 3, u, .5, .25, back=ACC, enter='up')
    pill(c, 'Aerial imagery · San Francisco', 480, 96, 34, INK, PAPER, pop(u, 1.0))
    up = t - T['p98']
    number(c, f'{count(0, 98, pr(up, 0, 1.2)):.0f}', '%', 1400, 360, 230, pr(up, -.1, .4)); text(c, 'of the world’s population covered', 1400, 520, 38, 0xFF5F6368, 'd', 500, alpha=pr(up, .6, .3))
    source_card(c, 'imagery_pop', 1400, 790, 780, pr(up, .8, .7), pr(up, 1.5, 1.0), 1.5, maxh=250)

def s_stitch(c, t, u):        # photogrammetry: misaligned pieces snap together
    backdrop(c, t)
    im = photo('ortho_maritime'); cx, cy, w, h = 640, 520, 900, 560; snap = io_cubic(pr(u, 1.0, 2.2))
    rrect(c, cx - w / 2 - 16 + 18, cy - h / 2 - 16 + 18, w + 32, h + 32, 10, SHADOW, snap); rrect(c, cx - w / 2 - 16, cy - h / 2 - 16, w + 32, h + 32, 10, PAPER, snap)
    random.seed(4)
    for i in range(12):
        gx, gy = i % 4, i // 4; pw, ph = w / 4, h / 3; ox, oy, orot = random.uniform(-150, 150), random.uniform(-120, 120), random.uniform(-14, 14)
        k = pop(u, i * .05, .4)
        if k <= 0: continue
        c.save(); c.translate(cx - w / 2 + gx * pw + pw / 2 + ox * (1 - snap), cy - h / 2 + gy * ph + ph / 2 + oy * (1 - snap)); c.rotate(orot * (1 - snap)); c.scale(k, k)
        if snap < 1: rrect(c, -pw / 2 + 8, -ph / 2 + 8, pw, ph, 0, SHADOW, 1 - snap)
        c.clipRect(skia.Rect.MakeXYWH(-pw / 2, -ph / 2, pw + .6, ph + .6)); sc = max(w / im.width(), h * 1.1 / im.height())
        img(c, im, -pw / 2 - gx * pw, -ph / 2 - gy * ph, im.width() * sc, im.height() * sc); c.restore()
    pill(c, 'photogrammetry', cx, cy + h / 2 + 90, 40, INK, PAPER, pop(u, 2.6))
    um = t - T['meter']
    for i, nm in enumerate(['Street View', 'Aerial', 'Satellite']): pill(c, nm, 1470, 420 + i * 110, 40, ACC if i == 0 else INK, PAPER, pop(u, 2.2 + i * .45) * (1 - pr(um, -1.0, .3)))
    source_card(c, 'imagery_meter', 1470, 420, 700, pr(um, -.6, .7), pr(um, .3, 1.2), 2, maxh=330)
    number(c, '1', ' m', 1470, 800, 150, pr(um, 1.4, .4)); text(c, 'alignment accuracy', 1470, 900, 34, 0xFF5F6368, 'd', 500, alpha=pr(um, 1.7, .3))

def s_src(c, t, u):           # 1,000+ data sources
    backdrop(c, t)
    photo_card(c, 'sf_plane', 380, 560, 480, 640, pr(u, -.2 + .2, .7), -3, u, enter='left')
    us = t - T['src']
    number(c, f'{count(0, 1000, pr(us, .9, 1.3)):,.0f}', '+', 1180, 300, 210, pr(us, .8, .4)); text(c, 'outside data sources', 1180, 440, 40, 0xFF5F6368, 'd', 500, alpha=pr(us, 1.3, .3))
    source_card(c, 'mapworld_sources', 1180, 690, 860, pr(us, 1.6, .7), pr(us, 2.3, 1.3), -1, maxh=250)
    ua = t - T['agencies']
    for i, s in enumerate(['USGS', 'INEGI, Mexico', 'Local councils']): pill(c, s, 880 + i * 330 + (20 if i == 1 else 0), 950, 36, ACC if i == 2 else INK, PAPER, pop(ua, i * .35))

BLD = [(.105, .30, .135, .37), (.305, .28, .14, .40), (.535, .30, .12, .38), (.72, .29, .15, .40)]
def s_ml(c, t, u):            # machine learning traces building outlines on real aerial imagery
    backdrop(c, t)
    cx, cy, w, h = 700, 500, 1020, 640; k = pr(u, 0, .7)
    photo_card(c, 'ortho_maritime', cx, cy, w, h, k, -1.5, 0, .5, .32, tape=False, enter='left')
    ut = t - T['taught']
    if k >= 1:
        c.save(); c.translate(cx, cy); c.rotate(-1.5 + math.sin(t * .6 + cx) * .35)
        for i, (bx, by, bw, bh) in enumerate(BLD):
            kk = pr(ut, .2 + i * .7, .9)
            if kk <= 0: continue
            x0, y0, x1, y1 = -w / 2 + bx * w, -h / 2 + by * h, -w / 2 + (bx + bw) * w, -h / 2 + (by + bh) * h
            line(c, [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], 9, ACC, out_cubic(kk))
            if kk >= 1: rrect(c, x0, y0, x1 - x0, y1 - y0, 0, ACC, .22)
            hx, hy = line(c, [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], 0.1, ACC, out_cubic(kk)); circ(c, hx, hy, 12 * (kk < 1), PAPER); circ(c, hx, hy, 8 * (kk < 1), ACC)
        c.restore()
    pill(c, 'machine learning traces the shapes', cx, 940, 38, INK, PAPER, pop(u, .9))
    caption(c, 'Outlines drawn for illustration on a real aerial photo', pr(ut, .5, .4), x=110, y=1020)
    uy = t - T['year']
    # one year vs the previous ten: eleven bars
    bx0, by0 = 1330, 400
    for i in range(10):
        kk = pop(uy, .1 + i * .05, .3); rrect(c, bx0 + i * 46, by0 - 150 * kk, 34, 150 * kk, 10, MUTE2)
    kk = out_cubic(pr(uy, .9, .9)); rrect(c, bx0, by0 + 40, (10 * 46 - 12) * kk, 60, 16, ACC)
    text(c, 'previous 10 years', bx0, by0 - 190, 30, 0xFF5F6368, 'd', 500, 'l', alpha=pr(uy, .2, .3)); text(c, '1 year, with machine learning', bx0, by0 + 136, 30, ACC, 'd', 700, 'l', alpha=pr(uy, 1.2, .3))
    source_card(c, 'mapworld_buildings', 1555, 800, 620, pr(uy, 1.6, .7), pr(uy, 2.3, 1.3), 1.5, maxh=230)

ROWS = [('ROAD', 'Market St', 'primary · 2-way'), ('ROAD', 'Bush St', 'secondary · 1-way'), ('BUILDING', '1 Maritime Plaza', '25 floors'), ('ADDRESS', '1 Market St', '37.794, -122.395'), ('ROAD', 'Embarcadero', 'primary · 2-way'), ('BUILDING', 'Ferry Building', 'landmark')]
def s_db(c, t, u):            # not a picture: a database
    backdrop(c, t)
    photo_card(c, 'ortho_embarc', 520, 520, 760, 520, 1 - io_cubic(pr(u, 1.4, .6)) * .0, -2, u, .5, .25, enter='none')
    ud = t - T['db']; kx = io_cubic(pr(ud, -.5, .7))
    if kx > 0:    # the photo is replaced by the vector map of the same city
        mw, mh, mx, my = 792, 552, 520 - 396, 520 - 276
        c.save(); c.clipRect(skia.Rect.MakeXYWH(mx, my, mw * kx, mh)); M.view(c, 2300, 520, .62, mx, my, mw, mh); M.end(c); c.restore()
        rrect(c, mx + mw * kx - 5, my - 14, 10, mh + 28, 5, ACC)
    for i, (kind, name, meta) in enumerate(ROWS):
        k = pop(ud, .2 + i * .22, .4)
        if k <= 0: continue
        y = 250 + i * 104; c.save(); c.translate(1420 + (1 - spring(k)) * 700, y)
        rrect(c, -390 + 8, -40 + 8, 780, 80, 20, SHADOW); rrect(c, -390, -40, 780, 80, 20, PAPER)
        rrect(c, -374, -24, 170, 48, 24, ACC if kind == 'ROAD' else (INK if kind == 'BUILDING' else MUTE2)); text(c, kind, -289, 0, 22, PAPER, 'm', 600)
        text(c, name, -180, 0, 30, INK, 'd', 700, 'l'); text(c, meta, 370, 0, 23, 0xFF5F6368, 'm', 500, 'r'); c.restore()
    pill(c, 'a database, not a picture', 1420, 930, 40, INK, PAPER, pop(ud, 1.6))
    caption(c, 'Example rows are illustrative  ·  Map data © OpenStreetMap contributors', pr(ud, .6, .4), x=110, y=1020)

SCENES = [(CARD, s_draw), (T['pics'], s_pics), (T['cams'] - .3, s_cams), (T['miles'] - .2, s_miles), (T['above'] - .2, s_above), (T['stitch'] - .2, s_stitch),
          (T['alone'] - .1, s_src), (T['ml'] - .2, s_ml), (T['result'] - .2, s_db)]
def frame(c, t):
    if t < CARD:
        chapter_card(c, t, 1, 'where does the map come from?'); circle_open(c, pr(t, 0, .5)); return
    i = max(j for j, (s, _) in enumerate(SCENES) if t >= s); s0, fn = SCENES[i]; fn(c, t, t - s0)
    circle_wipe(c, pr(t, DUR - .5, .45))

if __name__ == '__main__': main(frame, DUR, 'ch1')
