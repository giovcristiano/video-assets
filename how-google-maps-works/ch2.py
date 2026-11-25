"""Chapter 2: tiles. Every map image on screen here is a real tile (OpenStreetMap), not a drawing."""
from gmlib import *
Q = Cues('c2'); DUR = Q.end + 0.6; a = Q.at
M = StreetMap()
T = dict(big=CARD, cuts=a('cuts the map'), picture=a('Picture the whole'), px=a('256 pixels'), z0=a('That is zoom'), once=a('Zoom in once'), again=a('Zoom again'), every=a('Every level'),
         z20=a('By zoom level'), never=a('But your phone'), dozen=a('It needs the dozen'), drag=a('As you drag'), throws=a('throws away'), patches=a('That is why'), arrive=a('watching the tiles'),
         flat=a('To flatten'), merc=a('uses the Mercator'), deg=a('cuts the map off'), square=a('That makes'), green=a('It is also why'))
LAT, LON = 37.7880, -122.4075
def txy(z):
    n = 2 ** z; return (LON + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(LAT))) / math.pi) / 2 * n
def tl(z, x, y):
    f = f'tiles/{z}_{x}_{y}.png'; return png(f) if os.path.exists(os.path.join(HERE, f)) else None
def osm(c, k=1.0): caption(c, 'Tiles © OpenStreetMap contributors', k)

def s_big(c, t, u):
    backdrop(c, t); uc = t - T['cuts']; g = out_cubic(pr(uc, .5, .9)) * 22; cols, rows = 6, 4; mw, mh = 1140, 630; mx, my = 110, 200
    k = pop(u, .0, .6)
    if k > 0:
        tw_, th_ = mw / cols, mh / rows
        for i in range(cols):
            for j in range(rows):
                x = mx + i * tw_ + (i - (cols - 1) / 2) * g; y = my + j * th_ + (j - (rows - 1) / 2) * g + (1 - spring(k)) * 900
                if g > 1: rrect(c, x + 8, y + 8, tw_, th_, 6, SHADOW)
                c.save(); c.clipRect(skia.Rect.MakeXYWH(x, y, tw_ + .7, th_ + .7)); c.translate(x - i * tw_, y - j * th_); c.scale(mw / M.MW, mw / M.MW); img(c, M.img, 0, 0, M.MW, M.MH); c.restore()
        for i in range(1, cols): line(c, [(mx + i * tw_, my - 30), (mx + i * tw_, my + mh + 30)], 6, ACC, pr(uc, i * .06, .4) * (g < 6))
        for j in range(1, rows): line(c, [(mx - 30, my + j * th_), (mx + mw + 30, my + j * th_)], 6, ACC, pr(uc, .2 + j * .06, .4) * (g < 6))
    # too big for a phone
    px, py = 1560, 540; kp = pop(u, .5, .5)
    if kp > 0:
        c.save(); c.translate(px, py); c.scale(kp, kp); rrect(c, -130 + 12, -250 + 12, 260, 500, 44, SHADOW); rrect(c, -130, -250, 260, 500, 44, INK); rrect(c, -112, -232, 224, 464, 30, PAPER)
        f = out_cubic(pr(u, 1.2, 1.4)); rrect(c, -90, 180 - 380 * f, 180, 380 * f, 14, ACC); c.restore()
        if f > .95: pill(c, 'storage full', px, py - 320, 34, RED, PAPER, pop(u, 2.5), rot=-4)
    pill(c, 'the whole map', mx + mw / 2, my + mh + 100, 38, INK, PAPER, pop(u, .9) * (1 - pr(uc, .2, .3))); pill(c, 'cut into squares', mx + mw / 2, my + mh + 100, 38, ACC, PAPER, pop(uc, .9))
    caption(c, 'Map data © OpenStreetMap contributors', pr(u, .8, .4))

def s_world(c, t, u):          # zoom 0 -> 1 -> 2 with real tiles
    backdrop(c, t); S = 640; ox, oy = 180, 190
    lvl = 0 if t < T['once'] else (1 if t < T['again'] else 2); t0 = [T['picture'], T['once'], T['again']][lvl]; ul = t - t0
    n = 2 ** lvl; g = (0 if lvl == 0 else out_cubic(pr(ul, .15, .6)) * 14)
    k = pop(u, 0, .6); c.save(); c.translate(ox + S / 2, oy + S / 2); c.scale(lerp(.5, 1, clamp(k)), lerp(.5, 1, clamp(k))); c.translate(-S / 2, -S / 2)
    ts = S / n
    for i in range(n):
        for j in range(n):
            x = i * ts + (i - (n - 1) / 2) * g; y = j * ts + (j - (n - 1) / 2) * g
            rrect(c, x + 8, y + 8, ts, ts, 4, SHADOW); im = tl(lvl, i, j)
            if im is not None: img(c, im, x, y, ts + .5, ts + .5)
    c.restore()
    up = t - T['px']
    if lvl == 0:    # dimension brackets
        kb = pr(up, 0, .5); y = oy + S + 46
        line(c, [(ox, y), (ox + S, y)], 6, INK, out_cubic(kb)); line(c, [(ox, y - 16), (ox, y + 16)], 6, INK, kb); line(c, [(ox + S, y - 16), (ox + S, y + 16)], 6, INK, pr(up, .35, .2))
        number(c, '256', ' px', ox + S / 2, y + 62, 64, pr(up, .3, .4))
    label = ['zoom 0', 'zoom 1', 'zoom 2'][lvl]; cnt = [1, 4, 16][lvl]
    pill(c, label, 1180, 250, 54, INK, PAPER, pop(ul, 0 if lvl else T['z0'] - T['picture'], .4))
    number(c, str(cnt), ' tile' + ('s' if cnt > 1 else ''), 1180, 420, 150, pr(ul, (0 if lvl else T['z0'] - T['picture']) + .15, .4))
    source_card(c, 'tiles_px256', 1420, 760, 800, pr(up, .9, .7), pr(up, 1.6, 1.2), 1.5, maxh=260)
    osm(c, pr(u, .6, .4))

def s_grow(c, t, u):           # x4 per level, diving through real tiles down to street level
    backdrop(c, t); uz = t - T['z20']
    zf = lerp(3, 16, io_cubic(pr(u, .2, T['never'] - T['every'] - 1.2))); n = int(min(zf, 15.999)); fr = zf - n; S = 620; cx, cy = 430, 540
    rrect(c, cx - S / 2 + 16, cy - S / 2 + 16, S, S, 36, SHADOW); c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(cx - S / 2, cy - S / 2, S, S), 36, 36), True)
    c.drawRect(skia.Rect.MakeXYWH(cx - S / 2, cy - S / 2, S, S), P(LAND))
    fx, fy = txy(n); bx, by = int(fx), int(fy); sc = (S / 256) * (2 ** fr) * .8
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            im = tl(n, bx + dx, by + dy)
            if im is not None: img(c, im, cx + (bx + dx - fx) * 256 * sc, cy + (by + dy - fy) * 256 * sc, 256 * sc + .6, 256 * sc + .6)
    c.restore(); bluedot(c, cx, cy, pr(u, .3, .4), t, s=.8)
    pill(c, f'zoom {int(round(zf))}', cx, cy + S / 2 + 70, 44, INK, PAPER, pop(u, .2))
    # the ladder of counts
    lv = lerp(2, 20, io_cubic(pr(u, .2, T['z20'] - T['every'] + .9))); x0 = 900
    text(c, 'tiles at each zoom level', x0, 200, 36, 0xFF5F6368, 'd', 500, 'l', alpha=pr(u, .1, .3))
    for i, z in enumerate([2, 5, 8, 11, 14, 17, 20]):
        kk = pop(lv, z - 1.2, 1.0)
        if kk <= 0: continue
        y = 280 + i * 92; text(c, f'{z:>2}', x0, y, 40, ACC, 'm', 700, 'l'); bw = (math.log10(4 ** z) / 12.1) * 520 * clamp(kk)
        rrect(c, x0 + 80, y - 20, bw, 40, 12, INK if z < 20 else ACC); text(c, f'{4 ** z:,}', x0 + 100 + bw, y, 30, INK, 'm', 600, 'l', alpha=clamp(kk))
    pill(c, '× 4 every level', x0 + 260, 955, 40, ACC, PAPER, pop(u, 1.2) * (1 - pr(uz, 2.2, .3)))
    k = pop(uz, 2.4, .5)
    if k > 0: number(c, '1.1', 'T', x0 + 150, 955, 120, k); text(c, 'tiles at zoom 20', x0 + 330, 965, 38, 0xFF5F6368, 'd', 500, 'l', alpha=clamp(k))
    osm(c, pr(u, .4, .4))

BX, BY = 10484, 25328; GX0, GY0, GC, GR = BX - 4, BY - 3, 9, 7
random.seed(11); DELAY = {(i, j): random.uniform(0, 1) for i in range(GC) for j in range(GR)}
def s_phone(c, t, u):          # only the tiles under the phone are ever fetched
    backdrop(c, t); TS = 190; ud = t - T['drag']; up = t - T['patches']
    path = [(4.3, 3.4), (5.9, 2.6), (6.4, 4.2), (3.1, 4.4), (2.6, 2.4), (4.5, 3.3)]
    vx, vy = along(path, io_cubic(pr(ud, .2, T['flat'] - T['drag'] - 1.0)))                  # viewport centre in tile units
    pw, ph = 470, 820; pcx, pcy = W / 2, 540
    ox, oy = pcx - vx * TS, pcy - vy * TS
    loaded = 0
    for i in range(GC):
        for j in range(GR):
            x, y = ox + i * TS, oy + j * TS
            inside = (x + TS > pcx - pw / 2 and x < pcx + pw / 2 and y + TS > pcy - ph / 2 and y < pcy + ph / 2)
            ring_ = stroke(MUTE, 3); c.drawRoundRect(skia.Rect.MakeXYWH(x + 5, y + 5, TS - 10, TS - 10), 12, 12, ring_)
            if inside:
                loaded += 1; d = DELAY[(i, j)] * (1.6 if up > 0 else .25); kk = pr(u if up < 0 else up, d + (.0 if up < 0 else .2), .3) if (ud < 0 or up > 0) else 1
                rrect(c, x + 5, y + 5, TS - 10, TS - 10, 12, MUTE)
                im = tl(16, GX0 + i, GY0 + j)
                if im is not None and kk > 0:
                    c.save(); c.translate(x + TS / 2, y + TS / 2); s = out_back(clamp(kk)); c.scale(s, s); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-TS / 2 + 3, -TS / 2 + 3, TS - 6, TS - 6), 10, 10), True)
                    img(c, im, -TS / 2, -TS / 2, TS, TS); c.restore()
    # dim everything outside the phone, then the phone frame
    m = skia.Path(); m.addRect(skia.Rect.MakeXYWH(0, 0, W, H)); m.addRoundRect(skia.Rect.MakeXYWH(pcx - pw / 2, pcy - ph / 2, pw, ph), 54, 54); m.setFillType(skia.PathFillType.kEvenOdd); c.drawPath(m, P(BG, alpha=.78))
    c.drawRoundRect(skia.Rect.MakeXYWH(pcx - pw / 2 - 10, pcy - ph / 2 - 10, pw + 20, ph + 20), 62, 62, stroke(INK, 22)); rrect(c, pcx - 70, pcy - ph / 2 + 4, 140, 26, 13, INK)
    bluedot(c, pcx, pcy, pr(u, .4, .4), t)
    number(c, str(loaded), ' tiles', 300, 420, 120, pr(u, .5, .4)); text(c, 'on your screen right now', 300, 520, 36, 0xFF5F6368, 'd', 500, alpha=pr(u, .8, .3))
    number(c, '1.1', 'T', 300, 700, 80, pr(u, .9, .4), color=MUTE2); text(c, 'exist', 300, 765, 32, MUTE2, 'd', 500, alpha=pr(u, 1.1, .3))
    pill(c, 'asks for the next few', 1560, 420, 38, ACC, PAPER, pop(ud, 1.6) * (1 - pr(t - T['throws'], 0, .3))); pill(c, 'throws away the rest', 1560, 420, 38, INK, PAPER, pop(t - T['throws'], .1) * (1 - pr(up, 0, .3)))
    pill(c, 'weak signal: tiles arrive late', 1560, 420, 36, RED, PAPER, pop(up, .4)); osm(c, pr(u, .4, .4))

def s_merc(c, t, u):
    backdrop(c, t); um = t - T['merc']; ud = t - T['deg']; ug = t - T['green']; us = t - T['square']
    ex, ey, er = 420, 530, 250; ke = pop(u, 0, .6)
    if ke > 0:
        circ(c, ex + 14, ey + 14, er * ke, SHADOW); c.save(); p = skia.Path(); p.addCircle(ex, ey, er * ke); c.clipPath(p, True); c.translate(ex, ey); c.rotate(u * 1.5); img(c, photo('earth_a'), -er * 1.04 * ke, -er * 1.04 * ke, er * 2.08 * ke, er * 2.08 * ke); c.restore()
    pill(c, 'a round planet', ex, ey + er + 80, 38, INK, PAPER, pop(u, .7) * (1 - pr(ud, 1.0, .3)))
    marker(c, [(760, 420), (850, 350), (940, 380), (1000, 440)], out_cubic(pr(um, .1, .6)), 12, ACC, 3, head=True)
    S = 620; ox, oy = 1060, 190; km = pop(um, .4, .6)
    if km > 0:
        c.save(); c.translate(ox + S / 2, oy + S / 2); c.scale(km, km); rrect(c, -S / 2 + 14, -S / 2 + 14, S, S, 6, SHADOW); img(c, tl(0, 0, 0), -S / 2, -S / 2, S, S)
        for sgn, lab in ((-1, '85° N'), (1, '85° S')):
            kk = pr(ud, .2 + (sgn > 0) * .4, .5)
            if kk > 0: line(c, [(-S / 2 - 30, sgn * S / 2), (S / 2 + 30, sgn * S / 2)], 9, ACC, out_cubic(kk)); pill(c, lab, S / 2 + 110, sgn * (S / 2 - 30), 32, ACC, PAPER, pop(ud, .5 + (sgn > 0) * .4))
        if ug > 0:
            mring(c, -S / 2 + .383 * S, -S / 2 + .2 * S, 96, 78, out_cubic(pr(ug, .5, .7)), RED, 5); mring(c, -S / 2 + .556 * S, -S / 2 + .487 * S, 96, 110, out_cubic(pr(ug, 1.4, .7)), INK, 7)
        c.restore()
    pill(c, 'Mercator projection', ox + S / 2, oy + S + 76, 40, INK, PAPER, pop(um, .9) * (1 - pr(us, 0, .3))); pill(c, 'a perfect square', ox + S / 2, oy + S + 76, 40, ACC, PAPER, pop(us, .3))
    source_card(c, 'tiles_deg85', 430, 910, 700, pr(ud, 1.4, .7), pr(ud, 2.1, 1.0), -1.5, maxh=190)
    k = pop(ug, 1.0, .4)
    if k > 0: pill(c, 'Greenland  2.2M km²', 440, 100, 38, RED, PAPER, k, rot=-2)
    k = pop(ug, 1.9, .4)
    if k > 0: pill(c, 'Africa  30.4M km²: 14× bigger', 480, 196, 38, INK, PAPER, k, rot=1.5)
    osm(c, pr(um, .6, .4))

SCENES = [(CARD, s_big), (T['picture'] - .2, s_world), (T['every'] - .2, s_grow), (T['never'] - .1, s_phone), (T['flat'] - .2, s_merc)]
def frame(c, t):
    if t < CARD:
        chapter_card(c, t, 2, 'why does the map load so fast?'); circle_open(c, pr(t, 0, .5)); return
    i = max(j for j, (s, _) in enumerate(SCENES) if t >= s); s0, fn = SCENES[i]; fn(c, t, t - s0)
    circle_wipe(c, pr(t, DUR - .5, .45))

if __name__ == '__main__': main(frame, DUR, 'ch2')
