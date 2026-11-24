"""25 scenes: 5 burger looks + 20 others. Each returns bg/fg painters, fx list, and an in-world timer spec."""
import math, random
from art import *

TB = (300, 16, 472, 110)


def wire(p, y, amp=5, x0=0, x1=PW, step=20, c=(60, 50, 60)):
    pts = [(x, y + amp * math.sin((x - x0) / 34)) for x in range(int(x0), int(x1) + 1, step)]
    p.ln(pts, c, w=.7); return [(int(x), int(yy) + 1) for x, yy in pts]


BULBS = ((255, 214, 120), (255, 150, 150), (150, 220, 235), (190, 240, 150))


# =========================================================== BURGERS
def b1():
    bg = P((30, 42, 56)); bg.grad(0, 0, PW, 200, (24, 36, 52), (42, 58, 76)); tilegrid(bg, 0, 200, 12, (255, 255, 255, 9))
    window(bg, (20, 26, 250, 150), 'city', fc=(170, 178, 190)); bg.txt(32, 36, 'OPEN', 13, (255, 100, 136)); bg.glow(52, 44, 40, 20, (255, 80, 130), 50)
    bg.r(0, 150, 92, PH, (150, 36, 44)); bg.r(0, 150, 92, 158, (198, 62, 64))
    for y in range(170, PH, 17): bg.ln([(4, y), (88, y)], (122, 28, 36), w=1)
    tabletop(bg, 198, (224, 224, 216), x0=58, grain=False, edge=(160, 168, 176)); pendant(bg, 170, 10); board(bg, TB, 'menu')
    bottle(bg, 410, 208, (206, 46, 42), 1.2); bottle(bg, 428, 208, (238, 192, 62), 1.2); bg.r(360, 190, 388, 210, (190, 196, 204), rad=2); bg.r(364, 184, 384, 192, (250, 250, 250))
    for x, w in ((197, 50), (270, 24), (122, 20)): shadow(bg, x, 219, w)
    fg = P(); plate(fg, 197, 219, 46); burger(fg, 197, 218, 1.45, flag=True); fries(fg, 271, 219, 1.25); shake(fg, 122, 217, 1.25)
    return dict(bg=bg, fg=fg, name='Classic diner booth', kind='menu', rect=TB, labels=('TODAY: BURGER & FRIES', 'ORDER UP IN', 'BREAK TIME'), amb='rain',
                fx=[fx_rain((20, 26, 250, 150), 54), fx_steam(188, 136, 3, 22, 9), fx_marquee((295, 11, 477, 115))])


def b2():
    bg = P((60, 50, 90)); sky_sunset(bg, (0, 0, PW, 172), roofs=False); r = random.Random(8); x = 0
    while x < PW: bw = r.randint(20, 46); bh = r.randint(20, 66); bg.r(x, 172 - bh, x + bw, 172, (128, 90, 126)); x += bw + 2
    bg.r(0, 172, PW, PH, (72, 62, 86)); bg.r(0, 172, PW, 175, (100, 88, 114)); T = (62, 168, 170)
    for wx in (86, 392): bg.e(wx - 26, 212, wx + 26, 264, (30, 28, 36)); bg.e(wx - 12, 226, wx + 12, 250, (184, 188, 196))
    bg.r(22, 44, 458, 230, T, rad=9); bg.r(22, 44, 458, 60, lt(T, 1.16), rad=7); bg.r(22, 200, 458, 230, dk(T, .78), rad=7); bg.r(18, 202, 462, 208, (232, 232, 226), rad=2)
    bg.r(44, 78, 278, 182, (44, 32, 42), rad=3); bg.glow(160, 132, 130, 70, (255, 190, 110), 130); shelf(bg, 56, 266, 116, 'bottles', seed=3, c=(96, 64, 52))
    for i in range(13): c = (244, 238, 228) if i % 2 else (216, 72, 62); bg.r(38 + i * 19, 62, 57 + i * 19, 78, c); bg.e(38 + i * 19, 71, 57 + i * 19, 85, c)
    bg.r(34, 180, 288, 191, (238, 234, 224), rad=2); bg.r(34, 189, 288, 192, (176, 172, 166))
    R = (304, 72, 448, 160); board(bg, R, 'chalk', fc=(196, 150, 96)); pts = wire(bg, 30, 6)
    fg = P(); plate(fg, 152, 186, 40); burger(fg, 152, 185, 1.2, bacon=True); fries(fg, 216, 187, 1.05); sodacup(fg, 92, 186, 1.1, (230, 120, 90))
    return dict(bg=bg, fg=fg, name='Food truck at dusk', kind='chalk', rect=R, labels=("TONIGHT'S SPECIAL", 'ORDER UP IN', 'BREAK TIME'), amb='night',
                fx=[fx_twinkle(pts, BULBS), fx_steam(144, 118, 3, 20, 9), fx_glow(160, 132, 110, 60, (255, 190, 110), 40, 3)])


def b3():
    bg = P((150, 214, 206)); bg.grad(0, 0, PW, 130, (118, 198, 196), (158, 218, 208))
    for i, x in enumerate(range(0, PW, 11)):
        for j in (0, 1): bg.r(x, 128 + j * 11, x + 11, 139 + j * 11, (34, 32, 40) if (i + j) % 2 else (246, 246, 240))
    bg.r(0, 150, PW, 154, (214, 222, 230)); bg.r(0, 154, PW, 200, (236, 120, 150)); bg.r(0, 154, PW, 158, (250, 160, 184))
    bg.txt(30, 44, 'EAT', 30, (255, 96, 150)); bg.glow(64, 62, 70, 40, (255, 90, 150), 70); shelf(bg, 120, 262, 96, 'cups', seed=4, c=(214, 222, 230))
    tr = clock(bg, 388, 70, 58, ring=(255, 110, 164), face=(250, 244, 236), tick=(90, 190, 190)); bg.glow(388, 70, 96, 96, (255, 100, 160), 46)
    bg.r(420, 132, 472, 198, (150, 60, 90), rad=14); bg.r(428, 142, 464, 176, (250, 210, 110), rad=10); bg.r(432, 180, 460, 192, (60, 40, 60), rad=2)
    tabletop(bg, 198, (250, 174, 186), grain=False, edge=(206, 212, 222))
    for x, w in ((204, 50), (278, 24), (132, 20)): shadow(bg, x, 221, w, 50)
    fg = P(); plate(fg, 204, 221, 46); burger(fg, 204, 220, 1.4, double=True); fries(fg, 278, 221, 1.2); shake(fg, 132, 219, 1.3, (250, 230, 190))
    return dict(bg=bg, fg=fg, name='Retro 50s counter', kind='clock', rect=tr, labels=('READY?', 'BURGER IN', 'BREAK'), amb=None,
                fx=[fx_glow(388, 70, 90, 90, (255, 100, 160), 34, 2.4), fx_steam(194, 120, 3, 20, 9), fx_twinkle([(434 + i * 6, 146) for i in range(5)], BULBS, 3)])


def b4():
    bg = P((250, 180, 140)); sky_sunset(bg, (0, 0, PW, 150), roofs=False)
    for cx, cy, rr in ((40, 86, 44), (120, 96, 34), (250, 90, 40)): bg.ball(cx - rr, cy - rr * .8, cx + rr, cy + rr * .8, (70, 110, 76))
    for x in range(0, PW, 16): bg.r(x, 100, x + 14, 176, (170, 110, 78), rad=2); bg.r(x, 100, x + 3, 176, (190, 128, 92))
    bg.r(0, 118, PW, 122, (140, 88, 62)); bg.r(0, 172, PW, 200, (92, 142, 82)); bg.r(0, 172, PW, 175, (116, 170, 98))
    bg.r(378, 112, 386, 176, (120, 78, 52)); R = (300, 26, 466, 110); board(bg, R, 'wood')
    bg.ball(410, 138, 460, 176, (44, 44, 50)); bg.r(412, 152, 458, 156, (90, 90, 98)); bg.ln([(420, 174), (414, 196)], (60, 60, 66), w=1.4); bg.ln([(450, 174), (456, 196)], (60, 60, 66), w=1.4)
    tabletop(bg, 198, (176, 122, 80)); pts = wire(bg, 22, 6)
    for iy, yy in enumerate(range(198, PH, 9)):
        for ix, xx in enumerate(range(96, 320, 9)): bg.r(xx, yy, xx + 9, yy + 9, (210, 60, 56) if (ix + iy) % 2 else (246, 240, 230))
    for x, w in ((200, 50), (276, 24), (126, 18)): shadow(bg, x, 223, w, 60)
    fg = P(); plate(fg, 200, 223, 46); burger(fg, 200, 222, 1.45, bacon=True, flag=True); fries(fg, 276, 223, 1.2); iced(fg, 126, 222, 1.25, (240, 200, 70), (250, 236, 150)); bottle(fg, 330, 222, (206, 46, 42), 1.3)
    return dict(bg=bg, fg=fg, name='Backyard BBQ sunset', kind='wood', rect=R, labels=('BACKYARD BURGERS', 'OFF THE GRILL IN', 'BREAK TIME'), amb='night',
                fx=[fx_twinkle(pts, BULBS), fx_fireflies((0, 90, 290, 190)), fx_steam(428, 134, 3, 30, 8, 9, (220, 214, 214)), fx_steam(190, 136, 3, 20, 9)])


def b5():
    bg = P((30, 18, 30)); bg.grad(0, 0, PW, 214, (24, 14, 30), (64, 30, 50)); r = random.Random(3)
    for _ in range(26):
        x, y, rr = r.uniform(0, PW), r.uniform(0, 150), r.uniform(8, 26); bg.e(x - rr, y - rr, x + rr, y + rr, r.choice([(255, 90, 140), (90, 220, 230), (255, 190, 90), (255, 140, 70)]) + (r.randint(22, 46),))
    bg.im = bg.im.filter(ImageFilter.GaussianBlur(22)); bg.d = ImageDraw.Draw(bg.im)
    R = (294, 14, 472, 112); board(bg, R, 'neon'); cloth(bg, 214, (200, 56, 56), (238, 230, 218), 16)
    shadow(bg, 176, 248, 84, 80); shadow(bg, 304, 246, 34, 80)
    fg = P(); fries(fg, 304, 246, 1.75); plate(fg, 176, 249, 78); burger(fg, 176, 247, 2.0, bacon=True)
    return dict(bg=bg, fg=fg, name='Close-up with neon sign', kind='neon', rect=R, labels=('BURGER TIME', 'ORDER UP IN', 'BREAK TIME'), amb='sizzle',
                fx=[fx_steam(160, 130, 5, 34, 14, 13), fx_glow(383, 63, 120, 70, (255, 80, 170), 30, 2.2),
                    fx_twinkle([(152, 150), (176, 142), (206, 152), (190, 160)], ((255, 255, 255),), 2.6, big=False)])


# =========================================================== 20 MORE
def g01():
    bg = P((16, 18, 38)); sky_city(bg, (0, 0, PW, 150), seed=7, top=(12, 14, 34), bot=(40, 34, 70)); bg.r(0, 150, PW, 200, (26, 26, 46))
    bg.r(0, 92, PW, 101, (96, 50, 36)); bg.r(0, 92, PW, 94.4, (134, 74, 52))
    for i in range(9): x = 4 + i * 53; bg.r(x, 101, x + 49, 127, (240, 226, 200)); bg.r(x, 101, x + 49, 104.4, (178, 60, 50)); bg.e(x + 18, 108, x + 31, 121, (178, 60, 50))
    lantern(bg, 140, 50); lantern(bg, 262, 50); R = (300, 8, 470, 86); board(bg, R, 'wood'); tabletop(bg, 198, (128, 82, 48)); shadow(bg, 200, 232, 66)
    fg = P(); ramen(fg, 200, 234, 1.75); fg.e(280, 222, 318, 238, (40, 34, 40)); fg.e(284, 224, 314, 234, (236, 196, 110))
    return dict(bg=bg, fg=fg, name='Ramen stall, rainy night', kind='wood', rect=R, labels=('RAMEN TONIGHT', 'BOWL READY IN', 'BREAK TIME'), amb='rain',
                fx=[fx_rain((0, 0, PW, 92), 80), fx_steam(172, 170, 6, 40, 10, 13), fx_glow(140, 64, 44, 38, (255, 130, 80), 40, 2), fx_glow(262, 64, 44, 38, (255, 130, 80), 40, 2.6)])


def g02():
    bg = P(); bricks(bg, (0, 0, PW, 200), (160, 88, 66)); bg.e(26, 56, 250, 280, (128, 116, 110)); bg.e(40, 70, 236, 280, (146, 134, 126)); bg.e(74, 104, 202, 270, (26, 16, 14))
    bg.glow(138, 176, 120, 80, (255, 140, 50), 150); R = (298, 16, 470, 110); board(bg, R, 'chalk'); shelf(bg, 290, 476, 152, 'jars', seed=6)
    for i in range(5): bg.ball(262 + i * 3, 30 + i * 9, 274 + i * 3, 41 + i * 9, (244, 238, 226))
    cloth(bg, 198, (206, 56, 50), (240, 232, 220), 13); bg.e(126, 208, 300, 246, (190, 138, 82)); bg.r(290, 222, 356, 232, (190, 138, 82), rad=3); bg.e(130, 210, 296, 242, (208, 156, 98))
    fg = P(); pizza(fg, 212, 236, 1.6); bottle(fg, 376, 226, (120, 150, 60), 1.3); sodacup(fg, 96, 228, 1.25, (206, 60, 60))
    return dict(bg=bg, fg=fg, name='Wood-fired pizzeria', kind='chalk', rect=R, labels=('PIZZA NIGHT', 'OUT OF THE OVEN IN', 'BREAK TIME'), amb='fire',
                fx=[fx_fire(100, 196, 76, 40), fx_glow(138, 176, 110, 70, (255, 140, 50), 60, 6), fx_steam(196, 196, 4, 26, 11, 10)])


def g03():
    bg = P(); planks_v(bg, 204, 20, (86, 54, 42)); fx_, fy_, fw_ = fireplace(bg, 20, 86, 172, 204); window(bg, (196, 34, 286, 124), 'snow', fc=(124, 82, 58), w=4)
    tr = clock(bg, 392, 76, 58); bg.r(372, 138, 412, 198, (96, 58, 36), rad=3); bg.r(378, 144, 406, 192, (40, 26, 20))
    for x in range(14, 180, 15): bg.e(x, 74, x + 12, 84, (60, 124, 72))
    bg.glow(96, 180, 150, 110, (255, 140, 60), 110); tabletop(bg, 204, (124, 80, 52)); shadow(bg, 212, 232, 34); shadow(bg, 294, 232, 30)
    fg = P(); mug(fg, 212, 232, 1.75); cookies(fg, 296, 232, 1.2)
    return dict(bg=bg, fg=fg, name='Snowy cabin, hot chocolate', kind='clock', rect=tr, labels=('READY?', 'FOCUS', 'BREAK'), amb='fire',
                fx=[fx_fire(fx_, fy_, fw_, 30), fx_glow(96, 180, 140, 100, (255, 140, 60), 44, 6), fx_snow((196, 34, 286, 114), 26), fx_steam(202, 168, 3, 30, 9, 9),
                    lambda im, d, t: (d.line([(392, 146), (392 + math.sin(t * math.pi) * 9, 178)], fill=(206, 164, 72)), d.ellipse([387 + math.sin(t * math.pi) * 9, 175, 397 + math.sin(t * math.pi) * 9, 185], fill=(224, 184, 84)))])


def g04():
    bg = P((238, 222, 198)); bg.grad(0, 0, PW, 200, (242, 228, 206), (230, 210, 182)); window(bg, (20, 26, 250, 150), 'sunset'); plant(bg, 44, 153, 1.1); plant(bg, 228, 153, 1.1)
    R = (298, 16, 470, 110); board(bg, R, 'chalk'); shelf(bg, 296, 472, 156, 'cups', seed=2, c=(170, 126, 90))
    for x0 in (60, 150, 230): bg.poly([(x0, 20), (x0 + 40, 20), (x0 + 200, PH), (x0 + 150, PH)], (255, 246, 220, 34))
    tabletop(bg, 198, (198, 152, 106)); shadow(bg, 176, 232, 26, 50); shadow(bg, 262, 232, 40, 50)
    fg = P(); iced(fg, 176, 232, 1.75); plate(fg, 262, 232, 40); croissant(fg, 262, 232, 1.6)
    return dict(bg=bg, fg=fg, name='Morning café, iced coffee', kind='chalk', rect=R, labels=("TODAY'S SPECIAL", 'COFFEE BREAK IN', 'BREAK TIME'), amb='birds', fx=[fx_motes((40, 20, 300, 200))])


def g05():
    bg = P((250, 214, 224)); bg.grad(0, 0, PW, 200, (252, 222, 230), (244, 196, 214))
    for x in range(0, PW, 24): bg.r(x, 0, x + 12, 150, (255, 255, 255, 26))
    shelf(bg, 20, 262, 70, 'jars', seed=9, c=(240, 170, 190)); shelf(bg, 20, 262, 120, 'cups', seed=5, c=(240, 170, 190)); bg.r(0, 150, PW, 200, (176, 224, 208)); bg.r(0, 150, PW, 154, (206, 240, 228))
    R = (300, 16, 470, 106); board(bg, R, 'screen'); plant(bg, 440, 198, 1.2, (250, 250, 250)); tabletop(bg, 198, (252, 246, 240), grain=False, edge=(236, 170, 190))
    shadow(bg, 192, 236, 28, 40); shadow(bg, 262, 236, 22, 40)
    fg = P(); boba(fg, 192, 236, 1.9); boba(fg, 262, 236, 1.5, (198, 172, 232)); fg.ball(310, 222, 334, 238, (250, 190, 200)); fg.ball(328, 224, 352, 240, (190, 230, 200))
    return dict(bg=bg, fg=fg, name='Boba tea shop', kind='screen', rect=R, labels=('ORDER #50', 'BOBA READY IN', 'BREAK TIME'), amb=None,
                fx=[fx_bubbles((176, 150, 208, 222), 8, c=(255, 244, 236), speed=5), fx_twinkle([(30 + i * 40, 20 + (i % 2) * 14) for i in range(11)], ((255, 255, 255), (255, 170, 200)), 2)])


def g06():
    bg = P((60, 40, 34)); bg.grad(0, 0, PW, 200, (50, 34, 30), (78, 52, 40)); bg.r(20, 24, 252, 152, (246, 236, 210)); bg.glow(136, 90, 130, 70, (255, 220, 150), 90)
    for x in range(20, 253, 29): bg.r(x - 1, 24, x + 1, 152, (70, 44, 30))
    for y in range(24, 153, 32): bg.r(20, y - 1, 252, y + 1, (70, 44, 30))
    bg.ln([(60, 152), (70, 96), (64, 60)], (90, 130, 80, 110), w=2); bg.ln([(96, 152), (90, 100), (98, 50)], (90, 130, 80, 110), w=2)
    R = (300, 14, 470, 100); board(bg, R, 'wood'); lantern(bg, 280, 104, (240, 226, 200)); tabletop(bg, 198, (208, 162, 112)); shadow(bg, 200, 236, 74, 50)
    fg = P(); sushi(fg, 196, 228, 1.95); teacup(fg, 346, 236, 1.4, (96, 126, 108), (160, 180, 96))
    return dict(bg=bg, fg=fg, name='Sushi bar', kind='wood', rect=R, labels=('SUSHI TONIGHT', 'SERVED IN', 'BREAK TIME'), amb=None, fx=[fx_steam(340, 210, 2, 22, 8, 8), fx_glow(280, 118, 44, 38, (255, 220, 150), 36, 2)])


def g07():
    bg = P((240, 160, 86)); bg.grad(0, 0, PW, 150, (236, 146, 78), (246, 180, 104)); pts = wire(bg, 16, 5, c=(120, 70, 50)); FL = ((230, 60, 90), (60, 170, 180), (250, 210, 70), (120, 190, 90), (190, 100, 200))
    for i, (x, y) in enumerate(pts[:-1]): bg.r(x + 2, y, x + 17, y + 14, FL[i % 5]); bg.poly([(x + 2, y + 14), (x + 9.5, y + 20), (x + 17, y + 14)], FL[i % 5]); bg.e(x + 7, y + 4, x + 12, y + 9, lt(FL[i % 5], 1.4))
    for iy, y in enumerate(range(150, 200, 12)):
        for ix, x in enumerate(range(0, PW, 12)): bg.r(x, y, x + 12, y + 12, (60, 120, 180) if (ix + iy) % 2 else (246, 240, 226)); bg.e(x + 4, y + 4, x + 8, y + 8, (250, 200, 70) if (ix + iy) % 2 else (60, 120, 180))
    R = (298, 44, 470, 132); board(bg, R, 'chalk', fc=(56, 150, 170)); plant(bg, 40, 150, 1.4, (60, 150, 170)); bg.ball(96, 112, 116, 150, (90, 160, 90)); bg.ball(84, 126, 96, 140, (90, 160, 90)); bg.ball(116, 120, 128, 134, (90, 160, 90))
    tabletop(bg, 198, (150, 96, 58)); shadow(bg, 200, 238, 76, 60)
    fg = P(); tacos(fg, 196, 232, 1.9); bottle(fg, 346, 232, (200, 50, 40), 1.3)
    return dict(bg=bg, fg=fg, name='Taqueria', kind='chalk', rect=R, labels=('TACO TUESDAY', 'TACOS UP IN', 'BREAK TIME'), amb=None, fx=[fx_steam(190, 176, 3, 20, 12, 9), fx_motes((0, 40, 300, 190), 14)])


def g08():
    bg = P((192, 222, 240)); bg.grad(0, 0, PW, 200, (200, 228, 244), (180, 212, 236))
    for x in range(0, PW, 20): bg.r(x, 0, x + 10, 200, (255, 255, 255, 30))
    window(bg, (20, 26, 250, 150), 'day', fc=(250, 250, 250)); tr = clock(bg, 388, 70, 58, ring=(246, 150, 182), face=(254, 250, 244), tick=(246, 150, 182))
    bg.r(290, 146, 476, 200, (250, 250, 252), rad=3); bg.r(296, 152, 470, 196, (214, 232, 244), rad=2)
    for i in range(5): donut(bg, 314 + i * 34, 178, .8, ((246, 150, 182), (112, 70, 50), (250, 236, 200), (160, 200, 240), (250, 190, 90))[i], i)
    tabletop(bg, 198, (240, 236, 240), grain=False, edge=(246, 150, 182)); shadow(bg, 204, 236, 52, 40); shadow(bg, 304, 236, 28, 40)
    fg = P(); plate(fg, 204, 236, 52); donut(fg, 180, 234, 1.5, (246, 150, 182), 1); donut(fg, 230, 234, 1.5, (112, 70, 50), 2); donut(fg, 205, 212, 1.5, (250, 236, 200), 3); mug(fg, 306, 236, 1.3, band=(120, 180, 220), top='latte', liquid=(150, 96, 60))
    return dict(bg=bg, fg=fg, name='Donut bakery', kind='clock', rect=tr, labels=('READY?', 'DONUTS IN', 'BREAK'), amb='birds', fx=[fx_steam(298, 186, 2, 22, 9, 8), fx_motes((20, 20, 280, 190), 14)])


def g09():
    bg = P((250, 226, 170)); bg.grad(0, 0, PW, 150, (252, 232, 180), (246, 216, 156)); window(bg, (20, 26, 250, 150), 'day', fc=(252, 250, 244))
    for x0, x1 in ((20, 60), (210, 250)):
        for iy, y in enumerate(range(26, 150, 8)):
            for ix, x in enumerate(range(x0, x1, 8)): bg.r(x, y, x + 8, y + 8, (230, 90, 90) if (ix + iy) % 2 else (252, 240, 234))
    bg.r(0, 154, PW, 200, (250, 250, 246)); tilegrid(bg, 154, 200, 12, (200, 210, 220)); R = (304, 22, 468, 104); board(bg, R, 'led'); shelf(bg, 292, 476, 148, 'jars', seed=4)
    tabletop(bg, 198, (190, 140, 96)); shadow(bg, 204, 236, 58, 50)
    fg = P(); pancakes(fg, 204, 236, 1.7); milk(fg, 300, 238, 1.5, (250, 170, 50)); mug(fg, 110, 236, 1.15, band=(240, 190, 80), top='latte', liquid=(110, 66, 40))
    return dict(bg=bg, fg=fg, name='Pancake breakfast', kind='led', rect=R, labels=('GOOD MORNING', 'BREAKFAST IN', 'BREAK TIME'), amb='birds', fx=[fx_steam(190, 172, 4, 26, 10, 9), fx_motes((20, 20, 280, 190), 16)])


def g10():
    bg = P((250, 180, 140)); sky_beach(bg, (0, 0, PW, 200)); bg.r(0, 176, PW, 200, (236, 204, 150))
    bg.ln([(60, 200), (70, 120), (88, 62)], (120, 84, 60), w=6)
    for a in (-2.9, -2.3, -1.7, -1.1, -.5, .1):
        ex, ey = 88 + math.cos(a) * 52, 62 + math.sin(a) * 22 + 20; mx_, my_ = 88 + math.cos(a) * 30, 62 + math.sin(a) * 26 - 4
        bg.ln([(88, 62), (mx_, my_), (ex, ey)], (44, 110, 76), w=5); bg.ln([(88, 61), (mx_, my_ - 1)], (80, 150, 96), w=2)
    R = (302, 22, 468, 104); bg.r(288, 0, 296, 200, (150, 104, 66)); bg.r(288, 4, 476, 12, (150, 104, 66)); board(bg, R, 'wood'); tabletop(bg, 198, (228, 192, 132)); shadow(bg, 200, 240, 30, 50)
    fg = P(); sundae(fg, 200, 240, 1.9); iced(fg, 280, 238, 1.3, (250, 150, 90), (250, 220, 120)); fg.ball(110, 228, 136, 244, (250, 220, 200))
    return dict(bg=bg, fg=fg, name='Beach kiosk sundae', kind='wood', rect=R, labels=('ICE CREAM HUT', 'SUNDAE IN', 'BREAK TIME'), amb='night',
                fx=[fx_twinkle([(120 + i * 23 % 190, 130 + (i * 7) % 40) for i in range(16)], ((255, 240, 200),), 3, big=False)])


def g11():
    bg = P((26, 22, 40)); bg.grad(0, 0, PW, 204, (22, 18, 38), (40, 32, 58)); window(bg, (24, 30, 130, 120), 'city', fc=(80, 62, 84)); pts = wire(bg, 14, 5)
    R = (286, 32, 466, 130); board(bg, R, 'tv'); bg.r(300, 146, 452, 204, (64, 46, 54), rad=3); couch(bg, 30, 250, 204, (104, 76, 130)); bg.r(70, 150, 120, 176, (232, 190, 120), rad=4); bg.r(150, 152, 204, 178, (120, 172, 172), rad=4)
    bg.glow(376, 90, 200, 130, (120, 150, 255), 60); tabletop(bg, 204, (112, 76, 54)); shadow(bg, 196, 244, 36); shadow(bg, 276, 242, 20)
    fg = P(); popcorn(fg, 196, 244, 1.85); sodacup(fg, 276, 242, 1.5); fg.r(318, 234, 366, 244, (40, 40, 50), rad=2); fg.e(324, 237, 330, 241, (220, 60, 60))
    return dict(bg=bg, fg=fg, name='Movie night', kind='tv', rect=R, labels=('MOVIE NIGHT', 'MOVIE STARTS IN', 'INTERMISSION'), amb='rain',
                fx=[fx_rain((24, 30, 130, 120), 20), fx_twinkle(pts, BULBS), fx_glow(376, 90, 180, 120, (120, 150, 255), 30, 3)])


def g12():
    bg = P((28, 18, 48)); bg.grad(0, 0, PW, 210, (24, 14, 46), (50, 26, 76)); bg.txt(30, 26, 'ARCADE', 26, (255, 110, 200)); bg.glow(96, 44, 110, 44, (255, 90, 190), 70)
    for i, c in enumerate(((40, 90, 130), (130, 50, 80), (60, 110, 70))):
        x = 24 + i * 84; bg.r(x, 96, x + 70, 216, dk(c, .7), rad=4); bg.r(x + 8, 108, x + 62, 150, (20, 16, 30), rad=2); bg.r(x + 12, 112, x + 58, 146, lt(c, 1.5)); bg.glow(x + 35, 130, 50, 36, lt(c, 1.6), 60); bg.r(x + 6, 156, x + 64, 166, c)
    bg.r(0, 210, PW, PH, (36, 24, 60)); r = random.Random(4); conf = [(r.randint(0, 280), r.randint(214, 266)) for _ in range(40)]
    fg = P(); scr = arcade(fg, 292, 12, 470, 264); fg.r(214, 232, 252, 262, (60, 50, 80), rad=3); fg.e(208, 224, 258, 238, (90, 76, 116)); sodacup(fg, 233, 232, 1.0, (240, 110, 170))
    return dict(bg=bg, fg=fg, name='Arcade', kind='tv', rect=scr, labels=('PLAYER 1 READY?', 'GAME STARTS IN', 'PAUSED'), amb=None,
                fx=[fx_twinkle(conf, BULBS + ((255, 110, 200),), 1.2, big=False), fx_marquee((300, 16, 462, 40), (255, 255, 255), (200, 140, 60), 12), fx_glow(96, 44, 100, 40, (255, 90, 190), 30, 2)])


def g13():
    bg = P((34, 28, 56)); bg.grad(0, 0, PW, 194, (28, 22, 52), (52, 38, 80)); window(bg, (24, 30, 130, 116), 'snow', fc=(74, 60, 96))
    bg.r(150, 46, 196, 106, (232, 120, 92), rad=2); bg.r(154, 50, 192, 102, (250, 202, 112)); bg.poly([(160, 96), (173, 62), (186, 96)], (92, 160, 122))
    R = (274, 40, 464, 148); board(bg, R, 'tv'); bg.r(30, 126, 84, 194, (30, 26, 44), rad=3)
    for cy in (144, 172): bg.e(40, cy - 12, 74, cy + 12, (20, 16, 30)); bg.arc(42, cy - 10, 72, cy + 10, 0, 360, (120, 220, 255), w=1.6)
    bg.glow(369, 100, 210, 130, (120, 160, 255), 60); tabletop(bg, 194, (64, 50, 76), grain=False); bg.r(268, 212, 430, 234, (30, 28, 42), rad=3)
    keys = [(274 + i * 8, 216 + j * 6) for j in range(3) for i in range(19)]
    for x, y in keys: bg.r(x, y, x + 6, y + 4, (60, 58, 80), rad=1)
    bg.ball(440, 214, 458, 238, (40, 38, 54)); shadow(bg, 176, 246, 56); shadow(bg, 100, 244, 24)
    fg = P(); controller(fg, 176, 246, 1.75); mug(fg, 100, 244, 1.1, body=(60, 56, 84), band=(120, 220, 255), top='latte', liquid=(90, 56, 40))
    return dict(bg=bg, fg=fg, name='Gaming setup', kind='tv', rect=R, labels=('PLAYER ONE', 'GAME UNLOCKS IN', 'BREAK'), amb=None,
                fx=[fx_strip(130, 470, 190, 1), fx_twinkle([(x + 2, y + 1) for x, y in keys[::3]], ((255, 90, 160), (90, 220, 255), (160, 255, 140)), 2.4, big=False), fx_snow((24, 30, 130, 106), 14), fx_glow(369, 100, 190, 110, (120, 160, 255), 26, 2.6)])


def g14():
    bg = P((140, 104, 150)); bg.grad(0, 0, PW, PH, (168, 128, 172), (104, 76, 128))
    for i in range(7): bg.ln([(0, 60 + i * 34), (160, 44 + i * 36), (320, 70 + i * 32), (PW, 50 + i * 36)], (255, 255, 255, 22), w=5)
    bg.r(20, 10, 220, 96, (250, 240, 232), rad=22); bg.r(30, 18, 210, 60, (255, 250, 244), rad=18); pts = wire(bg, 112, 8, 0, 300, 24, (90, 70, 100))
    shadow(bg, 306, 258, 150, 60); fg = P(); B = (242, 238, 230)
    B = (196, 176, 238); fg.r(150, 136, 462, 258, dk(B, .82), rad=22); fg.r(150, 136, 462, 252, B, rad=22); fg.r(160, 140, 452, 146, lt(B, 1.12), rad=3)
    fg.r(212, 140, 400, 254, (22, 20, 30), rad=6); R = (222, 148, 390, 246); fg.grad(*R, (20, 24, 60), (46, 36, 96)); D = (40, 44, 60)
    fg.r(168, 190, 198, 200, D, rad=2); fg.r(178, 180, 188, 210, D, rad=2); fg.ball(172, 222, 194, 244, D)
    for dx, dy in ((0, -12), (12, 0), (0, 12), (-12, 0)): fg.ball(424 + dx, 190 + dy, 436 + dx, 202 + dy, D)
    fg.ball(420, 226, 442, 248, D); mug(fg, 84, 240, 1.4)
    return dict(bg=bg, fg=fg, name='Cosy handheld', kind='tv', rect=R, labels=('COZY MODE', 'PLAY TIME IN', 'BREAK'), amb=None,
                fx=[fx_twinkle(pts, BULBS), fx_stars((224, 150, 388, 244), 22), fx_steam(76, 190, 3, 26, 8, 8)])


def g15():
    bg = P((40, 50, 80)); bg.grad(0, 0, PW, 154, (34, 44, 76), (56, 66, 100)); window(bg, (20, 26, 250, 150), 'snow', fc=(230, 232, 240)); bg.r(0, 154, PW, 200, (220, 226, 236)); tilegrid(bg, 154, 200, 12, (180, 190, 206))
    R = (304, 22, 468, 104); board(bg, R, 'led'); bg.r(296, 124, 476, 200, (210, 214, 222), rad=3); bg.r(312, 138, 460, 196, (30, 22, 20), rad=3); bg.glow(386, 168, 100, 50, (255, 150, 60), 150); bg.r(312, 132, 460, 135, (150, 154, 164))
    tabletop(bg, 198, (236, 232, 228), grain=False, edge=(170, 176, 190)); shadow(bg, 196, 238, 48, 44); shadow(bg, 282, 238, 20, 44)
    fg = P(); cookies(fg, 196, 236, 1.75); milk(fg, 282, 238, 1.6)
    return dict(bg=bg, fg=fg, name='Cookies & milk', kind='led', rect=R, labels=('OVEN TIMER', 'COOKIES OUT IN', 'BREAK TIME'), amb=None,
                fx=[fx_glow(386, 168, 90, 44, (255, 150, 60), 50, 4), fx_snow((20, 26, 250, 140), 26), fx_steam(182, 204, 4, 24, 10, 8)])


def g16():
    bg = P((14, 18, 44)); bg.grad(0, 0, PW, 176, (12, 16, 42), (44, 56, 96)); r = random.Random(5)
    for x in list(range(-10, 130, 26)) + list(range(330, PW + 20, 26)): h = r.randint(70, 120); bg.poly([(x - 20, 176), (x, 176 - h), (x + 20, 176)], (16, 30, 36))
    bg.r(0, 172, PW, PH, (32, 46, 42)); bg.poly([(60, 180), (124, 106), (188, 180)], (226, 120, 60)); bg.poly([(124, 106), (188, 180), (150, 180)], (190, 90, 44)); bg.poly([(112, 180), (124, 140), (136, 180)], (60, 30, 24)); bg.glow(124, 160, 60, 40, (255, 200, 120), 80)
    bg.r(380, 100, 388, 200, (110, 72, 48)); R = (304, 26, 466, 106); board(bg, R, 'wood'); bg.glow(250, 190, 200, 120, (255, 140, 50), 120)
    for x in (214, 232, 250, 268, 286): bg.ball(x - 8, 198, x + 8, 210, (120, 116, 120))
    bg.r(222, 196, 280, 203, (96, 58, 36), rad=3); bg.r(232, 190, 270, 197, (116, 72, 44), rad=3); bg.r(60, 222, 420, 250, (108, 70, 46), rad=14); bg.r(60, 222, 420, 228, (136, 92, 62), rad=6)
    fg = P(); plate(fg, 150, 238, 30); smore(fg, 150, 238, 1.6); smore(fg, 156, 264 - 44, 1.3); mug(fg, 330, 240, 1.2, body=(70, 120, 150), band=None, liquid=(90, 54, 36), top='mallow')
    return dict(bg=bg, fg=fg, name="Campfire s'mores", kind='wood', rect=R, labels=('CAMP EARND', "S'MORES IN", 'BREAK TIME'), amb='fire',
                fx=[fx_stars((0, 0, PW, 90), 46), fx_fire(226, 194, 50, 44), fx_glow(250, 190, 180, 110, (255, 140, 50), 50, 6), fx_fireflies((0, 100, 300, 200), 8), fx_steam(322, 196, 2, 20, 8, 8)])


def g17():
    bg = P((250, 240, 226)); bg.grad(0, 0, PW, 200, (252, 244, 232), (246, 232, 216))
    for x in range(0, PW, 22): bg.r(x, 0, x + 9, 200, (250, 200, 210, 70))
    window(bg, (20, 26, 250, 150), 'day', fc=(252, 250, 246)); R = (304, 20, 468, 106); board(bg, R, 'paper', fc=(206, 166, 84)); shelf(bg, 292, 476, 156, 'cups', seed=7, c=(206, 166, 84))
    tabletop(bg, 198, (246, 242, 240), grain=False, edge=(206, 166, 84)); shadow(bg, 202, 238, 54, 40); shadow(bg, 306, 240, 26, 40)
    fg = P(); cake(fg, 200, 238, 1.8); teacup(fg, 310, 240, 1.5, (250, 232, 238), (200, 120, 60))
    return dict(bg=bg, fg=fg, name='Patisserie cake', kind='paper', rect=R, labels=('PATISSERIE EARND', 'DESSERT IN', 'BREAK TIME'), amb='birds', fx=[fx_steam(304, 208, 2, 22, 8, 8), fx_motes((20, 20, 280, 190), 14)])


def g18():
    bg = P((150, 40, 40)); bg.grad(0, 0, PW, 200, (136, 34, 38), (166, 50, 44))
    for y in range(12, 200, 24):
        for x in range(12 + (y // 24 % 2) * 12, PW, 24): bg.e(x - 1.6, y - 1.6, x + 1.6, y + 1.6, (226, 170, 80))
    bg.e(30, 16, 190, 176, (226, 170, 80)); bg.e(38, 24, 182, 168, (40, 60, 70)); bg.e(120, 40, 150, 70, (250, 244, 220))
    for x in (70, 92, 108): bg.ln([(x, 168), (x + 6, 100), (x - 2, 44)], (80, 140, 90), w=2.4)
    lantern(bg, 236, 40); R = (300, 14, 470, 100); board(bg, R, 'wood'); tabletop(bg, 198, (80, 34, 32), grain=False, edge=(226, 170, 80)); shadow(bg, 200, 236, 60, 60)
    fg = P(); steamer(fg, 196, 234, 1.75); teacup(fg, 334, 236, 1.3, (96, 126, 108), (160, 180, 96)); fg.ln([(60, 252), (140, 246)], (30, 24, 24), w=1.6); fg.ln([(60, 256), (140, 250)], (30, 24, 24), w=1.6)
    return dict(bg=bg, fg=fg, name='Dim sum tea house', kind='wood', rect=R, labels=('TEA HOUSE', 'DUMPLINGS IN', 'BREAK TIME'), amb=None,
                fx=[fx_steam(170, 190, 6, 44, 10, 12), fx_steam(328, 210, 2, 20, 8, 8), fx_glow(236, 54, 44, 38, (255, 130, 80), 40, 2)])


def g19():
    bg = P((70, 60, 56)); bg.grad(0, 0, PW, 204, (64, 54, 54), (92, 74, 66)); x0, y0, x1, y1 = 20, 26, 250, 150; 
    def view(q):
        q.grad(x0, y0, x1, y1, (110, 122, 140), (150, 160, 172))
        for cx, cy, rr in ((60, 150, 40), (150, 160, 50), (230, 150, 36)): q.ball(cx - rr, cy - rr * .7, cx + rr, cy + rr * .7, (70, 100, 84))
    clipped(bg, (x0, y0, x1, y1), view)
    bg.r(x0 - 4, y0 - 4, x1 + 4, y0, (60, 40, 30)); bg.r(x0 - 4, y1, x1 + 4, y1 + 6, (60, 40, 30)); bg.r(x0 - 4, y0, x0, y1, (60, 40, 30)); bg.r(x1, y0, x1 + 4, y1, (60, 40, 30)); bg.r(134, y0, 137, y1, (60, 40, 30))
    tr = clock(bg, 386, 70, 56, ring=(70, 44, 32), face=(240, 228, 204)); bookcase(bg, 292, 132, 476, 204, seed=5); bg.r(262, 60, 265, 204, (40, 30, 30)); bg.poly([(248, 60), (280, 60), (272, 36), (256, 36)], (236, 190, 110)); bg.glow(264, 90, 110, 110, (255, 200, 120), 80)
    tabletop(bg, 204, (120, 78, 52)); shadow(bg, 190, 240, 40); shadow(bg, 316, 238, 44)
    fg = P(); teapot(fg, 186, 238, 1.65); teacup(fg, 250, 242, 1.4); book(fg, 322, 236, 1.6)
    return dict(bg=bg, fg=fg, name='Rainy reading nook', kind='clock', rect=tr, labels=('READY?', 'TEA TIME IN', 'BREAK'), amb='rain',
                fx=[fx_rain((20, 26, 250, 150), 60, c=(200, 210, 224)), fx_steam(244, 214, 2, 22, 8, 8), fx_steam(140, 190, 2, 18, 6, 8), fx_glow(264, 90, 100, 100, (255, 200, 120), 24, 1.6)])


def g20():
    bg = P((240, 200, 140)); bg.grad(0, 0, PW, 200, (244, 208, 150), (232, 186, 124))
    for y in range(10, 200, 26):
        for x in range(10 + (y // 26 % 2) * 13, PW, 26): bg.e(x - 5, y - 5, x + 5, y + 5, (236, 170, 110)); bg.e(x - 2, y - 2, x + 2, y + 2, (250, 220, 160))
    window(bg, (20, 26, 250, 150), 'day', fc=(252, 248, 236)); bg.r(14, 20, 50, 158, (120, 190, 180), rad=4); bg.r(220, 20, 256, 158, (120, 190, 180), rad=4)
    bg.ln([(380, 58), (350, 14)], (150, 150, 160), w=1.2); bg.ln([(384, 58), (420, 10)], (150, 150, 160), w=1.2)
    bg.r(284, 56, 476, 192, (150, 96, 58), rad=10); bg.r(284, 56, 476, 66, (176, 118, 74), rad=8); bg.r(292, 64, 432, 174, (40, 34, 36), rad=10); R = (298, 70, 426, 168); bg.grad(*R, (24, 60, 80), (40, 96, 110))
    for i, cy in enumerate((84, 108)): bg.ball(442, cy - 8, 458, cy + 8, (60, 44, 36)); bg.ln([(450, cy), (450 + 5 * math.cos(i + 1), cy - 5)], (230, 220, 200), w=1.2)
    for y in range(128, 170, 6): bg.r(440, y, 468, y + 2, (96, 60, 38))
    bg.r(300, 192, 312, 206, (110, 70, 44)); bg.r(448, 192, 460, 206, (110, 70, 44)); bg.glow(362, 120, 150, 100, (150, 230, 240), 50)
    bg.r(0, 200, PW, PH, (206, 110, 84)); bg.r(0, 200, PW, 203, (226, 134, 104)); bg.r(96, 184, 136, 240, (240, 190, 60), rad=2); bg.e(104, 196, 128, 220, (250, 110, 90)); bg.r(96, 184, 136, 192, (250, 214, 100), rad=2)
    shadow(bg, 204, 244, 50, 50)
    fg = P(); cereal(fg, 204, 244, 1.9); milk(fg, 286, 246, 1.3, (250, 170, 50))
    return dict(bg=bg, fg=fg, name='Saturday cartoons & cereal', kind='tv', rect=R, labels=('SATURDAY MORNING', 'CARTOONS START IN', 'AD BREAK'), amb='birds',
                fx=[fx_glow(362, 120, 140, 90, (150, 230, 240), 26, 3), fx_motes((20, 20, 280, 200), 16)])


BURGERS = [b1, b2, b3, b4, b5]
OTHERS = [g01, g02, g03, g04, g05, g06, g07, g08, g09, g10, g11, g12, g13, g14, g15, g16, g17, g18, g19, g20]
