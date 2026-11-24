import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from common import W, H, FPS, clamp, ease_out, ease_io, fade, text_sprite, blit, fmt, encode, FONTS
from styles import np_radial
import v2
from v2 import lines_for, typed, LINE_T, BOX_IN, BOX_OUT, TIMER_IN, TITLE_END, DUR, PW, PH, remaining

PARCH, INK, ACC, EDGE = (236, 222, 188), (52, 36, 28), (150, 74, 40), (54, 36, 28)


def panel(w, h, s=4):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, h - 1], fill=EDGE + (255,))
    d.rectangle([s, s, w - 1 - s, h - 1 - s], fill=PARCH + (255,))
    d.rectangle([3 * s, 3 * s, w - 1 - 3 * s, h - 1 - 3 * s], outline=(196, 172, 128, 255), width=s)
    for (cx, cy) in [(0, 0), (w - 4 * s, 0), (0, h - 4 * s), (w - 4 * s, h - 4 * s)]:
        d.rectangle([cx, cy, cx + 4 * s - 1, cy + 4 * s - 1], fill=EDGE + (255,))
    return im


BOX = panel(1080, 430)
TPANEL = panel(640, 300)


def overlay(fr, t, lines, name):
    # title
    if t < TITLE_END + 0.6:
        a = fade(t, 0.2, 0.6) * (1 - ease_io((t - TITLE_END) / 0.6))
        blit(fr, text_sprite(name.lower(), 'vt', 160, (0, 0, 0)), (W // 2 + 7, H // 2 + 7), a * 0.8, 'mm')
        blit(fr, text_sprite(name.lower(), 'vt', 160, (255, 255, 255)), (W // 2, H // 2), a, 'mm')
    # dialogue box
    a = fade(t, BOX_IN, 0.4) * (1 - ease_io((t - BOX_OUT) / 0.5))
    if a > 0:
        box = BOX.copy(); d = ImageDraw.Draw(box)
        last = -1
        for i, line in enumerate(lines):
            txt = typed(t, i, line)
            if not txt:
                continue
            last = i
            col = ACC if i in (0, 4) else INK
            box.alpha_composite(text_sprite(txt, 'vt', 68, col), (56, 34 + i * 72))
        if last >= 0 and len(typed(t, last, lines[last])) == len(lines[last]) and int(t * 3) % 2 == 0:
            d.polygon([(1010, 378), (1034, 378), (1022, 392)], fill=INK + (255,))
        blit(fr, box, (48, 40), a)
    # BIG focus timer — the theme of the video, always on screen after the title
    a = fade(t, BOX_IN, 0.5)
    if a > 0:
        tp = TPANEL.copy()
        running = t >= TIMER_IN
        lab = 'FOCUS' if running else 'READY?'
        tp.alpha_composite(text_sprite(lab, 'vt', 64, ACC, tracking=6), (320 - text_sprite(lab, 'vt', 64, ACC, tracking=6).width // 2, 26))
        digits = text_sprite(fmt(remaining(t)), 'vt', 250, INK)
        # tiny pulse when it starts
        pulse = 1 + 0.06 * math.exp(-max(0, t - TIMER_IN) * 4) if running else 1
        if pulse > 1.001:
            digits = digits.resize((int(digits.width * pulse), int(digits.height * pulse)), Image.LANCZOS)
        tp.alpha_composite(digits, (320 - digits.width // 2, 168 - digits.height // 2 + 20))
        blit(fr, tp, (W - 48 - 640, 40), a)


def blur_intro(im, t):
    if t < TITLE_END + 0.6:
        b = im.filter(ImageFilter.GaussianBlur(3))
        return Image.blend(b, im, ease_io((t - TITLE_END) / 0.6)) if t > TITLE_END else b
    return im


def pfont(size):
    return ImageFont.truetype(FONTS['pix'], size)


def steam(d, x, y, t, cols=3, height=26, spacing=6, speed=12, color=(226, 228, 236)):
    for k in range(cols):
        for j in range(6):
            ph = (t * speed + j * (height / 6) + k * 9) % height
            xx = x + k * spacing + int(round(math.sin((t * 2 + j * 0.9 + k) * 1.2) * 2))
            if ph < height - 3:
                d.point((xx, y - ph), fill=color)
                if ph < height * 0.5:
                    d.point((xx + 1, y - ph), fill=color)


def rain(d, rect, drops, t, col=(120, 140, 190)):
    x0, y0, x1, y1 = rect
    for (x, yy, sp) in drops:
        y = y0 + ((yy - y0) + sp * t) % (y1 - y0)
        d.line([(x, y), (x - 1, y + 4)], fill=col)


def glow(w, h, col, peak):
    return np_radial(w, h, col, w // 2, h // 2, falloff=1.6, peak=peak)


# ============================================================ 1. ZOOMED BURGER CLOSE-UP
def burger_art():
    s = Image.new('RGBA', (70, 52), (0, 0, 0, 0)); d = ImageDraw.Draw(s)
    d.rectangle([6, 42, 62, 49], fill=(204, 140, 70)); d.rectangle([8, 49, 60, 50], fill=(170, 110, 52))
    d.rectangle([4, 33, 66, 41], fill=(96, 52, 34)); d.rectangle([6, 35, 64, 36], fill=(120, 68, 44))
    d.rectangle([3, 30, 67, 33], fill=(250, 190, 50)); d.rectangle([28, 33, 34, 37], fill=(250, 190, 50)); d.rectangle([50, 33, 54, 35], fill=(250, 190, 50))
    for x in range(1, 69, 4):
        d.rectangle([x, 26, x + 3, 29 + (x // 4) % 2], fill=(110, 182, 70))
    d.rectangle([4, 23, 66, 26], fill=(226, 72, 60)); d.rectangle([10, 24, 22, 25], fill=(246, 110, 96))
    d.rectangle([8, 6, 62, 10], fill=(222, 156, 80)); d.rectangle([3, 10, 67, 22], fill=(222, 156, 80))
    d.rectangle([16, 2, 54, 6], fill=(222, 156, 80)); d.rectangle([24, 0, 46, 2], fill=(222, 156, 80))
    d.rectangle([10, 7, 26, 9], fill=(244, 192, 126)); d.rectangle([7, 10, 14, 14], fill=(240, 184, 116))
    d.rectangle([3, 20, 67, 22], fill=(198, 132, 64))
    for (x, y) in [(18, 6), (30, 4), (42, 8), (52, 6), (36, 12), (24, 12), (58, 12), (12, 15), (46, 15)]:
        d.rectangle([x, y, x + 2, y + 1], fill=(252, 240, 206))
    return s


def fries_art():
    s = Image.new('RGBA', (36, 48), (0, 0, 0, 0)); d = ImageDraw.Draw(s)
    for i, hgt in enumerate([5, 0, 7, 2, 6, 1, 4]):
        d.rectangle([3 + i * 4, hgt, 5 + i * 4, 24], fill=(250, 210, 90)); d.point((4 + i * 4, hgt + 1), fill=(255, 236, 150))
    d.polygon([(1, 18), (35, 18), (31, 47), (5, 47)], fill=(214, 58, 48))
    d.rectangle([2, 18, 34, 21], fill=(188, 42, 36))
    d.rectangle([14, 28, 22, 36], fill=(250, 210, 90))
    return s


def scene_zoom():
    base = Image.new('RGBA', (PW, PH), (40, 22, 30, 255)); d = ImageDraw.Draw(base)
    bands = [(34, 20, 34), (44, 24, 40), (56, 28, 44), (70, 34, 46)]
    for i, c in enumerate(bands):
        d.rectangle([0, i * 45, PW, (i + 1) * 45], fill=c)
    # out-of-focus neon/bokeh blobs (chunky pixels)
    r = random.Random(3)
    bok = Image.new('RGBA', (PW // 4, PH // 4), (0, 0, 0, 0)); bd = ImageDraw.Draw(bok)
    for _ in range(16):
        x, y, rr = r.randint(0, PW // 4), r.randint(0, 34), r.randint(2, 6)
        c = r.choice([(255, 90, 140), (90, 220, 230), (255, 190, 90), (255, 140, 70)])
        bd.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c + (70,))
    base.alpha_composite(bok.resize((PW, PH), Image.NEAREST))
    # counter
    d.rectangle([0, 205, PW, PH], fill=(214, 206, 192))
    for x in range(0, PW, 16):
        for y in range(205, PH, 16):
            if (x // 16 + y // 16) % 2:
                d.rectangle([x, y, x + 15, y + 15], fill=(196, 58, 58))
    d.rectangle([0, 203, PW, 206], fill=(240, 236, 228))
    base.alpha_composite(glow(360, 180, (255, 200, 130), 70), (60, 60))
    # plate
    d.ellipse([90, 208, 330, 236], fill=(246, 244, 240)); d.ellipse([110, 212, 310, 232], fill=(232, 230, 226))
    big = burger_art().resize((210, 156), Image.NEAREST)
    fr_ = fries_art().resize((108, 144), Image.NEAREST)
    base.alpha_composite(fr_, (318, 92))
    base.alpha_composite(big, (105, 66))
    drops = []
    L = lines_for('burger & fries')

    def native(t):
        im = base.copy(); dd = ImageDraw.Draw(im)
        # cheese drip that slowly grows and resets
        ph = (t % 6) / 6
        dd.rectangle([186, 177, 189, 177 + int(ph * 10)], fill=(250, 190, 50))
        steam(dd, 170, 60, t, cols=5, height=40, spacing=14, speed=14)
        steam(dd, 340, 86, t + 2, cols=3, height=26, spacing=10, speed=11)
        # sesame twinkle
        for k, (x, y) in enumerate([(162, 84), (198, 78), (232, 90), (260, 84)]):
            if math.sin(t * 2.5 + k * 1.7) > 0.85:
                dd.rectangle([x, y, x + 1, y + 1], fill=(255, 255, 255))
        return im

    return native, L


# ============================================================ 2. RAMEN NIGHT STALL
def scene_ramen():
    base = Image.new('RGBA', (PW, PH), (18, 20, 40, 255)); d = ImageDraw.Draw(base)
    # night street outside
    for i, c in enumerate([(14, 16, 36), (20, 22, 48), (28, 28, 60), (36, 32, 66)]):
        d.rectangle([0, i * 30, PW, (i + 1) * 30 + 30], fill=c)
    r = random.Random(7)
    x = 0
    while x < PW:
        bw, bh = r.randint(30, 60), r.randint(60, 120)
        d.rectangle([x, 150 - bh, x + bw, 150], fill=(22, 22, 44))
        for wy in range(150 - bh + 6, 146, 9):
            for wx in range(x + 4, x + bw - 4, 8):
                if r.random() < .3:
                    d.rectangle([wx, wy, wx + 3, wy + 4], fill=r.choice([(250, 200, 120), (255, 140, 150), (140, 220, 230)]))
        x += bw + 3
    d.rectangle([0, 150, PW, 170], fill=(30, 30, 50))
    # stall roof + noren curtains
    d.rectangle([0, 96, PW, 104], fill=(90, 46, 34))
    for i in range(8):
        x0 = 8 + i * 59
        d.rectangle([x0, 104, x0 + 54, 128], fill=(236, 222, 196))
        d.rectangle([x0, 104, x0 + 54, 107], fill=(170, 60, 50))
        d.rectangle([x0 + 22, 112, x0 + 32, 122], fill=(170, 60, 50))
    # lanterns
    lant = [(150, 70), (330, 70)]
    for (lx, ly) in lant:
        base.alpha_composite(glow(120, 100, (255, 120, 80), 90), (lx - 60, ly - 40))
    # counter
    d.rectangle([0, 186, PW, PH], fill=(120, 76, 46)); d.rectangle([0, 186, PW, 190], fill=(150, 98, 60))
    for y in range(196, PH, 10):
        d.line([(0, y), (PW, y + 2)], fill=(108, 68, 40))
    # bowl
    bx, by = 240, 196
    d.ellipse([bx - 70, by - 26, bx + 70, by + 8], fill=(40, 30, 34))
    d.polygon([(bx - 70, by - 10), (bx + 70, by - 10), (bx + 50, by + 34), (bx - 50, by + 34)], fill=(160, 40, 40))
    for k in range(-3, 4):
        d.rectangle([bx + k * 18 - 3, by + 6, bx + k * 18 + 3, by + 9], fill=(230, 200, 150))
    d.rectangle([bx - 30, by + 34, bx + 30, by + 38], fill=(120, 30, 30))
    d.ellipse([bx - 64, by - 24, bx + 64, by + 2], fill=(222, 150, 70))  # broth
    for k in range(9):
        y = by - 18 + k * 2
        d.line([(bx - 50 + (k % 3) * 4, y), (bx + 40 - (k % 2) * 6, y + 1)], fill=(250, 220, 130))
    d.rectangle([bx + 18, by - 30, bx + 40, by - 10], fill=(30, 50, 34))  # nori
    d.ellipse([bx - 44, by - 20, bx - 22, by - 6], fill=(250, 248, 240)); d.ellipse([bx - 38, by - 17, bx - 28, by - 9], fill=(250, 170, 50))
    d.ellipse([bx - 20, by - 18, bx + 2, by - 4], fill=(250, 248, 240)); d.ellipse([bx - 14, by - 15, bx - 4, by - 7], fill=(250, 170, 50))
    d.ellipse([bx + 2, by - 16, bx + 18, by - 6], fill=(232, 170, 150)); d.ellipse([bx + 6, by - 13, bx + 14, by - 9], fill=(250, 220, 210))
    for (x, y) in [(bx - 6, by - 22), (bx + 44, by - 14), (bx - 52, by - 12), (bx + 24, by - 4)]:
        d.rectangle([x, y, x + 3, y + 2], fill=(110, 200, 90))
    d.line([(bx + 60, by - 46), (bx + 10, by - 4)], fill=(200, 160, 110), width=2)
    d.line([(bx + 66, by - 44), (bx + 16, by - 2)], fill=(200, 160, 110), width=2)
    drops = [(r.uniform(0, PW), r.uniform(0, 170), r.uniform(80, 140)) for _ in range(90)]
    L = lines_for('ramen')

    def native(t):
        im = base.copy(); dd = ImageDraw.Draw(im)
        rain(dd, (0, 0, PW, 96), drops, t)
        for k, (lx, ly) in enumerate(lant):
            sw = int(round(math.sin(t * 1.3 + k) * 2))
            dd.line([(lx, 56), (lx + sw, 62)], fill=(60, 40, 30))
            dd.ellipse([lx - 12 + sw, 62, lx + 12 + sw, 88], fill=(220, 60, 50))
            dd.rectangle([lx - 8 + sw, 60, lx + 8 + sw, 63], fill=(40, 30, 30)); dd.rectangle([lx - 8 + sw, 87, lx + 8 + sw, 90], fill=(40, 30, 30))
            dd.line([(lx - 6 + sw, 70), (lx + 6 + sw, 70)], fill=(250, 140, 90)); dd.line([(lx - 6 + sw, 80), (lx + 6 + sw, 80)], fill=(250, 140, 90))
        steam(dd, 212, 170, t, cols=6, height=44, spacing=10, speed=13)
        return im

    return native, L


# ============================================================ 3. PIZZA MOVIE NIGHT
def scene_pizza():
    base = Image.new('RGBA', (PW, PH), (30, 26, 44, 255)); d = ImageDraw.Draw(base)
    for y in range(0, 200, 12):
        d.line([(0, y), (PW, y)], fill=(34, 30, 50))
    # window right with rain
    d.rectangle([340, 30, 460, 140], fill=(18, 22, 46)); d.rectangle([340, 30, 460, 140], outline=(80, 62, 80), width=3)
    d.line([(400, 30), (400, 140)], fill=(80, 62, 80), width=2)
    # fairy lights
    bulbs = [(x, 20 + int(6 * math.sin(x / 30))) for x in range(10, PW, 22)]
    for i in range(len(bulbs) - 1):
        d.line([bulbs[i], bulbs[i + 1]], fill=(60, 50, 60))
    # TV left on a stand
    d.rectangle([20, 92, 150, 170], fill=(16, 16, 22)); d.rectangle([60, 170, 110, 186], fill=(50, 40, 50))
    # couch (behind table)
    d.rectangle([150, 130, 330, 186], fill=(96, 70, 120)); d.rectangle([140, 120, 170, 186], fill=(110, 80, 136)); d.rectangle([310, 120, 340, 186], fill=(110, 80, 136))
    d.rectangle([176, 136, 230, 160], fill=(230, 190, 120)); d.rectangle([250, 138, 300, 162], fill=(120, 170, 170))
    # floor + coffee table
    d.rectangle([0, 186, PW, PH], fill=(60, 44, 54))
    d.rectangle([110, 200, 380, 210], fill=(130, 90, 60)); d.rectangle([110, 210, 380, 214], fill=(100, 66, 44))
    d.rectangle([120, 214, 128, PH], fill=(100, 66, 44)); d.rectangle([362, 214, 370, PH], fill=(100, 66, 44))
    # pizza box + pizza
    d.polygon([(150, 200), (290, 200), (300, 180), (160, 180)], fill=(214, 180, 130))
    d.polygon([(160, 180), (300, 180), (290, 140), (170, 140)], fill=(196, 160, 112))
    d.ellipse([168, 182, 286, 206], fill=(214, 140, 60))
    d.ellipse([173, 184, 281, 204], fill=(244, 196, 90))
    r = random.Random(4)
    for _ in range(12):
        x, y = r.randint(180, 270), r.randint(186, 199)
        d.ellipse([x, y, x + 6, y + 4], fill=(196, 52, 40))
    for k in range(4):
        d.line([(227, 194), (227 + int(56 * math.cos(k * math.pi / 2)), 194 + int(11 * math.sin(k * math.pi / 2)))], fill=(220, 160, 70))
    # soda cup
    d.rectangle([316, 168, 336, 200], fill=(230, 236, 240)); d.rectangle([318, 176, 334, 198], fill=(80, 36, 30))
    d.line([(330, 156), (327, 172)], fill=(90, 200, 220), width=2)
    drops = [(r.uniform(342, 458), r.uniform(32, 138), r.uniform(70, 120)) for _ in range(30)]
    L = lines_for('pizza')
    tvglow = glow(320, 220, (120, 170, 255), 70)

    def native(t):
        im = base.copy(); dd = ImageDraw.Draw(im)
        rain(dd, (342, 32, 458, 138), drops, t)
        # tv picture: slow shifting colour blocks
        for i in range(4):
            hue = (t * 0.05 + i * 0.25) % 1
            c = tuple(int(90 + 120 * (0.5 + 0.5 * math.sin(2 * math.pi * (hue + k / 3)))) for k in range(3))
            dd.rectangle([24 + i * 31, 96, 54 + i * 31, 166], fill=c)
        g = tvglow.copy(); fl = 0.75 + 0.25 * math.sin(t * 3.1) * math.sin(t * 1.7)
        g.putalpha(g.getchannel('A').point(lambda v: int(v * fl)))
        im.alpha_composite(g, (-60, 40))
        for i, (bx, by) in enumerate(bulbs):
            on = math.sin(t * 1.5 + i * 1.3) > -0.6
            dd.rectangle([bx - 1, by + 1, bx + 1, by + 3], fill=(255, 210, 120) if on else (150, 110, 70))
        steam(dd, 206, 178, t, cols=4, height=30, spacing=12, speed=10)
        return im

    return native, L


# ============================================================ 4. MORNING CAFE WINDOW
def scene_cafe():
    base = Image.new('RGBA', (PW, PH), (236, 220, 196, 255)); d = ImageDraw.Draw(base)
    # big window with sunrise rooftops
    WX0, WY0, WX1, WY1 = 40, 20, 440, 168
    for i, c in enumerate([(255, 214, 160), (255, 196, 150), (250, 176, 150), (220, 160, 170), (180, 150, 190)][::-1]):
        d.rectangle([WX0, WY0 + i * 30, WX1, WY0 + (i + 1) * 30], fill=c)
    d.ellipse([290, 110, 330, 150], fill=(255, 240, 190))
    r = random.Random(5)
    x = WX0
    while x < WX1:
        bw, bh = r.randint(24, 50), r.randint(20, 60)
        d.rectangle([x, WY1 - bh, x + bw, WY1], fill=(150, 110, 120))
        d.polygon([(x - 2, WY1 - bh), (x + bw // 2, WY1 - bh - 10), (x + bw + 2, WY1 - bh)], fill=(120, 80, 90))
        x += bw + 2
    d.rectangle([WX0 - 6, WY0 - 6, WX1 + 6, WY1 + 6], outline=(150, 110, 80), width=6)
    d.rectangle([(WX0 + WX1) // 2 - 3, WY0, (WX0 + WX1) // 2 + 3, WY1], fill=(150, 110, 80))
    d.rectangle([WX0 - 10, WY1 + 6, WX1 + 10, WY1 + 14], fill=(170, 126, 90))
    # plants on sill
    for px in (70, 400):
        d.rectangle([px - 10, 150, px + 10, 168], fill=(200, 110, 80))
        for k in range(7):
            ang = -math.pi / 2 + (k - 3) * 0.4
            d.line([(px, 150), (px + int(18 * math.cos(ang)), 150 + int(18 * math.sin(ang)))], fill=(90, 160, 90), width=3)
    # table
    d.rectangle([0, 196, PW, PH], fill=(196, 150, 104)); d.rectangle([0, 196, PW, 200], fill=(220, 176, 128))
    for y in range(206, PH, 9):
        d.line([(0, y), (PW, y + 1)], fill=(184, 138, 94))
    # iced coffee glass
    gx, gy = 196, 132
    d.rectangle([gx, gy, gx + 40, gy + 70], fill=(230, 236, 240))
    d.rectangle([gx + 3, gy + 14, gx + 37, gy + 68], fill=(120, 72, 40))
    d.rectangle([gx + 3, gy + 14, gx + 37, gy + 24], fill=(214, 180, 140))
    for (ix, iy) in [(6, 18), (20, 26), (10, 36), (24, 44)]:
        d.rectangle([gx + ix, gy + iy, gx + ix + 9, gy + iy + 8], fill=(220, 210, 200)); d.point((gx + ix + 2, gy + iy + 2), fill=(255, 255, 255))
    d.rectangle([gx + 2, gy + 2, gx + 4, gy + 64], fill=(250, 252, 255))
    d.line([(gx + 28, gy - 14), (gx + 24, gy + 18)], fill=(90, 160, 140), width=3)
    # croissant on plate
    d.ellipse([250, 188, 340, 204], fill=(246, 244, 238))
    for k in range(7):
        a = math.radians(200 + k * 23.3)
        cx = 295 + int(36 * math.cos(a)); cy = 207 + int(28 * math.sin(a))
        rr = 7 + (3 - abs(k - 3)) * 2
        d.ellipse([cx - rr, cy - rr + 2, cx + rr, cy + rr - 2], fill=(222, 150, 70) if k % 2 else (238, 176, 88))
        d.point((cx - 2, cy - rr + 4), fill=(252, 214, 140))
    beams = Image.new('RGBA', (PW, PH), (0, 0, 0, 0)); bd = ImageDraw.Draw(beams)
    for x0 in (60, 150, 230):
        bd.polygon([(x0, 20), (x0 + 40, 20), (x0 + 200, PH), (x0 + 150, PH)], fill=(255, 246, 220, 40))
    motes = [(r.uniform(60, 420), r.uniform(30, 200), r.uniform(0, 6)) for _ in range(30)]
    L = lines_for('iced coffee')

    def native(t):
        im = base.copy()
        b = beams.copy(); a = 0.7 + 0.3 * math.sin(t * 0.6)
        b.putalpha(b.getchannel('A').point(lambda v: int(v * a)))
        im.alpha_composite(b)
        dd = ImageDraw.Draw(im)
        for (x, y, ph) in motes:
            yy = (y - t * 3) % 180 + 20
            dd.point((x + math.sin(t * 0.5 + ph) * 4, yy), fill=(255, 250, 230))
        # cat on the sill with flicking tail
        cx, cy = 120, 156
        dd.ellipse([cx, cy, cx + 30, cy + 14], fill=(70, 60, 66))
        dd.polygon([(cx + 24, cy + 2), (cx + 26, cy - 5), (cx + 29, cy + 2)], fill=(70, 60, 66))
        dd.polygon([(cx + 18, cy + 2), (cx + 20, cy - 5), (cx + 23, cy + 2)], fill=(70, 60, 66))
        tail = int(round(math.sin(t * 2.2) * 4))
        dd.line([(cx + 2, cy + 10), (cx - 8, cy + 6 + tail)], fill=(70, 60, 66), width=3)
        # birds crossing
        for k in range(2):
            ph = (t * 18 + k * 230) % 520 - 40
            by = 50 + k * 18 + int(math.sin(t * 2 + k) * 3)
            wing = 2 if int(t * 6 + k) % 2 else -1
            dd.line([(ph, by), (ph + 3, by + wing), (ph + 6, by)], fill=(90, 70, 90))
        # condensation drip
        dp = (t % 5) / 5
        dd.point((233, 150 + int(dp * 48)), fill=(250, 252, 255))
        return im

    return native, L


# ============================================================ 5. SNOWY CABIN COCOA
def scene_cabin():
    base = Image.new('RGBA', (PW, PH), (70, 42, 34, 255)); d = ImageDraw.Draw(base)
    for x in range(0, PW, 20):
        d.rectangle([x, 0, x + 18, 196], fill=(84, 52, 40)); d.line([(x + 19, 0), (x + 19, 196)], fill=(56, 34, 28))
    # fireplace left
    d.rectangle([20, 70, 170, 196], fill=(120, 112, 110))
    for y in range(74, 196, 12):
        for x in range(22 + (y // 12 % 2) * 12, 168, 24):
            d.rectangle([x, y, x + 20, y + 9], fill=(140, 130, 126))
    d.rectangle([10, 62, 180, 72], fill=(90, 60, 44))
    d.rectangle([50, 120, 140, 196], fill=(24, 16, 16))
    d.rectangle([60, 184, 130, 192], fill=(90, 56, 36)); d.rectangle([66, 178, 124, 184], fill=(110, 70, 44))
    # stockings / garland
    for i, x in enumerate(range(20, 180, 16)):
        d.rectangle([x, 72, x + 10, 76], fill=(60, 120, 70))
    # window right with snow + pines
    WX0, WY0, WX1, WY1 = 300, 30, 450, 140
    d.rectangle([WX0, WY0, WX1, WY1], fill=(40, 56, 90))
    r = random.Random(9)
    for i in range(6):
        px = WX0 + 10 + i * 26; hgt = r.randint(30, 60)
        d.polygon([(px - 14, WY1 - 10), (px, WY1 - 10 - hgt), (px + 14, WY1 - 10)], fill=(26, 42, 56))
    d.rectangle([WX0, WY1 - 12, WX1, WY1], fill=(226, 232, 244))
    d.rectangle([WX0 - 5, WY0 - 5, WX1 + 5, WY1 + 5], outline=(120, 80, 56), width=5)
    d.line([((WX0 + WX1) // 2, WY0), ((WX0 + WX1) // 2, WY1)], fill=(120, 80, 56), width=3)
    d.line([(WX0, (WY0 + WY1) // 2), (WX1, (WY0 + WY1) // 2)], fill=(120, 80, 56), width=3)
    # rug + armchair + side table
    d.rectangle([0, 196, PW, PH], fill=(96, 60, 44))
    d.ellipse([140, 214, 420, 268], fill=(170, 60, 50)); d.ellipse([160, 220, 400, 262], fill=(200, 90, 70))
    d.rectangle([334, 128, 416, 180], fill=(56, 86, 76)); d.rectangle([330, 176, 420, 204], fill=(70, 104, 92)); d.rectangle([320, 160, 340, 212], fill=(78, 114, 100)); d.rectangle([410, 160, 430, 212], fill=(78, 114, 100))
    d.rectangle([346, 150, 404, 176], fill=(200, 170, 130)); d.rectangle([326, 212, 332, 222], fill=(60, 40, 30)); d.rectangle([418, 212, 424, 222], fill=(60, 40, 30))
    d.rectangle([210, 190, 300, 196], fill=(120, 78, 50)); d.rectangle([250, 196, 258, 232], fill=(100, 64, 42))
    # mug + cookies
    mx, my = 236, 160
    d.rectangle([mx, my, mx + 30, my + 30], fill=(236, 226, 210)); d.rectangle([mx, my, mx + 30, my + 3], fill=(250, 244, 236))
    d.rectangle([mx + 30, my + 8, mx + 38, my + 22], fill=(236, 226, 210)); d.rectangle([mx + 30, my + 12, mx + 34, my + 18], fill=(70, 42, 34))
    d.rectangle([mx + 3, my + 2, mx + 27, my + 6], fill=(110, 62, 40))
    d.rectangle([mx + 6, my + 6, mx + 24, my + 24], fill=(220, 90, 80)); d.rectangle([mx + 9, my + 12, mx + 21, my + 14], fill=(255, 255, 255))
    d.ellipse([268, 184, 296, 192], fill=(246, 240, 232))
    for cx_ in (274, 284):
        d.ellipse([cx_ - 6, 180, cx_ + 6, 188], fill=(200, 140, 80)); d.point((cx_ - 2, 183), fill=(80, 50, 30)); d.point((cx_ + 2, 185), fill=(80, 50, 30))
    flakes = [(r.uniform(WX0, WX1), r.uniform(WY0, WY1), r.uniform(10, 26), r.uniform(0, 6)) for _ in range(40)]
    L = lines_for('hot chocolate')
    fglow = glow(360, 300, (255, 140, 60), 110)

    def native(t):
        im = base.copy(); dd = ImageDraw.Draw(im)
        for (x, y0, sp, ph) in flakes:
            y = WY0 + ((y0 - WY0) + sp * t) % (WY1 - WY0 - 12)
            xx = x + math.sin(t + ph) * 2
            if WX0 < xx < WX1:
                dd.point((xx, y), fill=(240, 244, 255))
        # fire
        for k in range(14):
            x = 66 + k * 4
            h_ = 14 + int(10 * abs(math.sin(t * 6 + k * 1.7))) + int(6 * math.sin(t * 3.3 + k))
            dd.rectangle([x, 178 - h_, x + 3, 178], fill=(240, 110, 40))
            dd.rectangle([x + 1, 178 - int(h_ * 0.6), x + 2, 178], fill=(255, 200, 80))
        g = fglow.copy(); fl = 0.8 + 0.2 * math.sin(t * 7) * math.sin(t * 3.1)
        g.putalpha(g.getchannel('A').point(lambda v: int(v * fl)))
        im.alpha_composite(g, (-85, 40))
        dd = ImageDraw.Draw(im)
        # marshmallows drop in on step 3
        for k in range(3):
            td = 10.7 + k * 0.3
            if t > td:
                fall = clamp((t - td) / 0.3)
                y = my_ = 160 - 3 + int((1 - fall) ** 2 * -60)
                x = 239 + k * 8
                dd.rectangle([x, y, x + 5, y + 4], fill=(252, 248, 244) if k % 2 == 0 else (250, 220, 228))
        steam(dd, 242, 156, t, cols=3, height=30, spacing=8, speed=9)
        return im

    return native, L


SCENES = {'zoom': scene_zoom, 'ramen': scene_ramen, 'pizza': scene_pizza, 'cafe': scene_cafe, 'cabin': scene_cabin}
NAMES = {'zoom': '6-burger-closeup', 'ramen': '7-ramen-stall', 'pizza': '8-pizza-night', 'cafe': '9-morning-cafe', 'cabin': '10-snowy-cabin'}
CH = 'Earnd'


def build(name):
    native, L = SCENES[name]()

    def frame(t):
        im = blur_intro(native(t), t)
        fr = im.resize((W, H), Image.NEAREST).convert('RGBA')
        overlay(fr, t, L, CH)
        return fr
    return frame


if __name__ == '__main__':
    name = sys.argv[1]; mode = sys.argv[2] if len(sys.argv) > 2 else 'video'
    fn = build(name)
    if mode == 'stills':
        for tt in [9.0, 12.0, 20.0]:
            fn(tt).convert('RGB').resize((960, 540)).save(f'/tmp/v3_{name}_{tt}.png')
    else:
        encode(fn, f'audio3/{name}.wav', f'out3/{NAMES[name]}.mp4', dur=DUR)
