import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops
from common import *


def np_radial(w, h, color, rx, ry=None, falloff=2.0, peak=255):
    ry = ry or rx
    y, x = np.mgrid[0:h, 0:w]
    d = np.sqrt(((x - w / 2) / rx) ** 2 + ((y - h / 2) / ry) ** 2)
    a = (np.clip(1 - d, 0, 1) ** falloff * peak).astype(np.uint8)
    im = Image.new('RGBA', (w, h), color)
    im.putalpha(Image.fromarray(a, 'L'))
    return im


def vgrad(w, h, c0, c1):
    t = np.linspace(0, 1, h)[:, None, None]
    arr = (np.array(c0)[None, None, :] * (1 - t) + np.array(c1)[None, None, :] * t)
    arr = np.repeat(arr, w, 1).astype(np.uint8)
    return Image.fromarray(arr, 'RGB').convert('RGBA')


def badge(num, color, size=64, txt=(255, 255, 255)):
    def fn(d, s, im):
        d.ellipse([0, 0, size * s - 1, size * s - 1], fill=color)
    im = ss(fn, (size, size))
    t = text_sprite(str(num), 'bold', int(size * 0.55), txt)
    im.alpha_composite(t, ((size - t.width) // 2, (size - t.height) // 2 - 2))
    return im


STEPS = lambda reward: ['Start the timer', 'Finish your work', f'Enjoy your {reward}']
LIKE = 'Earned it? Like & subscribe.'


# =============== STYLE 1: Cozy night desk (lofi, cold soda) ===============
def style1():
    bg = vgrad(W, H, (16, 20, 38), (34, 28, 46))
    # window
    wx0, wy0, wx1, wy1 = 1040, 110, 1780, 640
    sky = vgrad(wx1 - wx0, wy1 - wy0, (20, 34, 70), (44, 54, 92))
    sd = ImageDraw.Draw(sky)
    r = random.Random(2)
    for _ in range(60):
        x, y = r.randint(0, sky.width), r.randint(0, int(sky.height * .6))
        sd.point((x, y), fill=(200, 210, 240))
    # city silhouette
    x = 0
    while x < sky.width:
        bw = r.randint(40, 110); bh = r.randint(80, 260)
        sd.rectangle([x, sky.height - bh, x + bw, sky.height], fill=(14, 18, 34))
        for wy in range(sky.height - bh + 14, sky.height - 10, 26):
            for wx in range(x + 10, x + bw - 10, 22):
                if r.random() < .35:
                    sd.rectangle([wx, wy, wx + 8, wy + 12], fill=(250, 200, 120))
        x += bw + r.randint(4, 20)
    moon = np_radial(160, 160, (230, 230, 255), 80, falloff=0.6, peak=60)
    sky.alpha_composite(moon, (520, 30))
    sd.ellipse([575, 85, 625, 135], fill=(236, 236, 250))
    frame_ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(frame_ov)
    fd.rectangle([wx0 - 22, wy0 - 22, wx1 + 22, wy1 + 22], outline=(58, 44, 40), width=22)
    fd.rectangle([(wx0 + wx1) // 2 - 8, wy0, (wx0 + wx1) // 2 + 8, wy1], fill=(58, 44, 40))
    fd.rectangle([wx0, (wy0 + wy1) // 2 - 8, wx1, (wy0 + wy1) // 2 + 8], fill=(58, 44, 40))
    fd.rectangle([wx0 - 40, wy1 + 22, wx1 + 40, wy1 + 40], fill=(74, 56, 50))
    # desk
    desk = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(desk)
    dd.rectangle([0, 790, W, H], fill=(70, 46, 34))
    dd.rectangle([0, 790, W, 806], fill=(104, 72, 52))
    for i in range(8):
        y = 830 + i * 34
        dd.line([(0, y), (W, y + r.randint(-6, 6))], fill=(78, 52, 38), width=3)
    # notebook + pencil
    dd.polygon([(620, 860), (1010, 845), (1040, 940), (640, 960)], fill=(232, 226, 210))
    dd.line([(700, 900), (980, 888)], fill=(180, 170, 160), width=3)
    dd.line([(705, 925), (960, 914)], fill=(180, 170, 160), width=3)
    dd.line([(1060, 880), (1250, 830)], fill=(240, 190, 60), width=10)
    # lamp glow + lamp
    glow = np_radial(1400, 1100, (255, 190, 110), 700, 550, falloff=1.8, peak=95)
    lamp = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lamp)
    ld.rectangle([300, 520, 316, 795], fill=(40, 36, 40))
    ld.ellipse([230, 770, 390, 810], fill=(40, 36, 40))
    ld.polygon([(220, 520), (400, 520), (350, 420), (270, 420)], fill=(230, 150, 70))
    can = draw_can(230, 420)
    shadow = np_radial(300, 70, (0, 0, 0), 150, 35, falloff=1.2, peak=150)
    static = bg.copy()
    static.alpha_composite(glow, (-350, -200))
    static_top = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    static_top.alpha_composite(frame_ov); static_top.alpha_composite(desk); static_top.alpha_composite(lamp)
    static_top.alpha_composite(shadow, (1345 - 35, 770))
    static_top.alpha_composite(can, (1345, 385))
    rain = [(r.uniform(0, sky.width), r.uniform(0, sky.height), r.uniform(700, 1100), r.randint(14, 30)) for _ in range(140)]
    badges = [badge(i + 1, (232, 140, 72)) for i in range(3)]
    steps = STEPS('cold soda')
    accent = (240, 170, 110)

    def frame(t):
        fr = static.copy()
        sk = sky.copy(); d = ImageDraw.Draw(sk)
        for (x0, y0, sp, ln) in rain:
            y = (y0 + sp * t) % (sky.height + 60) - 30; x = x0 - (y * 0.12)
            d.line([(x, y), (x - ln * 0.12, y + ln)], fill=(120, 140, 185), width=2)
        fr.alpha_composite(sk, (wx0, wy0))
        fr.alpha_composite(static_top)
        out = 1 - ease_io((t - TOUT) / 0.7)
        for i, st in enumerate(steps):
            ts = [T1, T2, T3][i]; a = fade(t, ts) * out
            dy = (1 - ease_out((t - ts) / 0.7)) * 30
            y = 300 + i * 120 + dy
            blit(fr, badges[i], (150, y), a)
            blit(fr, text_sprite(st, 'bold', 64, (250, 244, 236)), (245, y - 6), a)
        blit(fr, text_sprite(LIKE, 'med', 34, accent), (152, 680), fade(t, TLIKE) * out)
        a = fade(t, TSTART - 0.6, 0.9)
        blit(fr, text_sprite('FOCUS SESSION', 'semi', 28, accent, tracking=6), (156, 300), a)
        blit(fr, text_sprite(fmt(remaining(t)), 'bold', 200, (252, 248, 242)), (140, 340), a)
        blit(fr, text_sprite('then you get the cold soda', 'med', 38, (220, 206, 196)), (156, 600), a)
        if a > 0:
            bar = Image.new('RGBA', (700, 8), (255, 255, 255, 40))
            p = clamp((t - TSTART) / SESSION)
            ImageDraw.Draw(bar).rectangle([0, 0, max(6, int(700 * p)), 8], fill=accent + (255,))
            blit(fr, bar, (156, 680), a)
        return fr
    return frame, 'lofi'


# =============== STYLE 2: Clean minimal (piano, burger meal) ===============
def style2():
    cream = (243, 237, 226); ink = (40, 36, 32); accent = (214, 90, 60)
    bg = Image.new('RGBA', (W, H), cream + (255,))
    meal = draw_burger_meal(760, 564)
    shadow = np_radial(700, 90, (120, 90, 60), 350, 45, falloff=1.3, peak=70)
    texts = [['Start the timer'], ['Finish your work'], ['Enjoy your', 'burger & fries']]
    starts = [T1, T2, T3]

    def frame(t):
        fr = bg.copy()
        bob = math.sin(t * 1.3) * 7
        fr.alpha_composite(shadow, (170, 790))
        fr.alpha_composite(meal, (140, int(236 + bob)))
        out = 1 - ease_io((t - TOUT) / 0.6)
        for i in range(3):
            s = starts[i]; e = starts[i + 1] - 0.35 if i < 2 else 99
            a = fade(t, s, 0.5) * (1 - ease_io((t - e) / 0.35)) * out
            if a <= 0: continue
            dx = (1 - ease_out((t - s) / 0.6)) * 40
            blit(fr, text_sprite(str(i + 1), 'bold', 210, accent), (1030 + dx, 210), a)
            for j, line in enumerate(texts[i]):
                blit(fr, text_sprite(line, 'bold', 92, ink), (1036 + dx, 470 + j * 110), a)
        blit(fr, text_sprite(LIKE, 'med', 34, (130, 118, 104)), (1040, 830), fade(t, TLIKE) * out)
        a = fade(t, TSTART - 0.6, 0.9)
        blit(fr, text_sprite('FOCUS', 'semi', 30, accent, tracking=10), (1040, 300), a)
        blit(fr, text_sprite(fmt(remaining(t)), 'bold', 230, ink), (1020, 340), a)
        blit(fr, text_sprite('then: burger & fries', 'med', 42, (130, 118, 104)), (1040, 640), a)
        if a > 0:
            p = clamp((t - TSTART) / SESSION)
            bar = Image.new('RGBA', (W, 10), (0, 0, 0, 18))
            ImageDraw.Draw(bar).rectangle([0, 0, max(8, int(W * p)), 10], fill=accent + (255,))
            blit(fr, bar, (0, H - 10), a)
        return fr
    return frame, 'piano'


# =============== STYLE 3: Deep focus dark neon (brown noise, soda) ===============
def style3():
    neon = (80, 232, 200)
    bg = Image.new('RGBA', (W, H), (8, 9, 12, 255))
    vig = np_radial(2400, 1600, (26, 32, 40), 1200, 800, falloff=1.6, peak=255)
    bg.alpha_composite(vig, (W // 2 - 1200 - 400, H // 2 - 800))
    noise = Image.fromarray((np.random.default_rng(1).random((H, W)) * 14).astype(np.uint8), 'L')
    nz = Image.new('RGBA', (W, H), (255, 255, 255, 0)); nz.putalpha(noise)
    bg.alpha_composite(nz)
    CX, CY, R = 560, 540, 300
    track = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(track).ellipse([CX - R, CY - R, CX + R, CY + R], outline=(40, 46, 54), width=6)
    bg.alpha_composite(track)

    def can_line(d, s, im):
        w, h = 220 * s, 400 * s; lw = 5 * s; c = neon
        d.rounded_rectangle([lw, 30 * s, w - lw, h - 10 * s], radius=26 * s, outline=c, width=lw)
        d.arc([lw, 10 * s, w - lw, 60 * s], 180, 360, fill=c, width=lw)
        d.line([(40 * s, 190 * s), (w - 40 * s, 170 * s)], fill=c, width=lw)
        d.line([(40 * s, 230 * s), (w - 40 * s, 210 * s)], fill=c, width=lw)
        d.rounded_rectangle([90 * s, 24 * s, 130 * s, 40 * s], radius=6 * s, outline=c, width=3 * s)
    canl = ss(can_line, (220, 400))
    canglow = canl.filter(ImageFilter.GaussianBlur(14))
    steps = ['1. start the timer', '2. finish your work', '3. enjoy your cold soda']

    def arc_layer(p, alpha):
        if p <= 0.0005 or alpha <= 0: return None
        size = 2 * R + 120
        sm = Image.new('RGBA', (size // 3, size // 3), (0, 0, 0, 0))
        c = size // 6; rr = R // 3
        ImageDraw.Draw(sm).arc([c - rr, c - rr, c + rr, c + rr], -90, -90 + 360 * p, fill=neon + (255,), width=6)
        glow = sm.filter(ImageFilter.GaussianBlur(4)).resize((size, size), Image.BILINEAR)
        crisp = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        cd = ImageDraw.Draw(crisp); c2 = size // 2
        cd.arc([c2 - R, c2 - R, c2 + R, c2 + R], -90, -90 + 360 * p, fill=(200, 255, 240, 255), width=6)
        ang = math.radians(-90 + 360 * p)
        dx, dy = c2 + R * math.cos(ang), c2 + R * math.sin(ang)
        cd.ellipse([dx - 9, dy - 9, dx + 9, dy + 9], fill=(230, 255, 248, 255))
        glow.alpha_composite(crisp)
        return with_alpha(glow, alpha)

    def frame(t):
        fr = bg.copy()
        out = 1 - ease_io((t - TOUT) / 0.6)
        # ring demo sweep during step 1, then real progress
        if t < T2:
            p = ease_io((t - T1 - 0.4) / 2.0); al = 1 - ease_io((t - T2 + 0.5) / 0.5)
        else:
            p = clamp((t - TSTART) / SESSION); al = fade(t, TSTART - 0.3, 0.6)
        lay = arc_layer(p, al)
        if lay: fr.alpha_composite(lay, (CX - lay.width // 2, CY - lay.height // 2))
        g = 0.35 + 0.65 * fade(t, T3, 0.8) * (1 - 0.6 * ease_io((t - TOUT) / 1.0)) + 0.1 * math.sin(t * 2)
        blit(fr, canglow, (CX - 110, CY - 200), clamp(g))
        blit(fr, canl, (CX - 110, CY - 200), 0.9)
        for i, st in enumerate(steps):
            ts = [T1, T2, T3][i]
            n = int(clamp((t - ts) / 1.1) * len(st))
            if n <= 0: continue
            txt = st[:n]
            blit(fr, text_sprite('> ' + txt, 'mono', 50, (210, 225, 222)), (1000, 330 + i * 100), out)
            if n < len(st) or (i == 2 and t < TLIKE):
                if int(t * 2.5) % 2 == 0:
                    sp = text_sprite('> ' + txt, 'mono', 50, (0, 0, 0))
                    blit(fr, text_sprite('_', 'mono', 50, neon), (1000 + sp.width - 4, 330 + i * 100), out)
        blit(fr, text_sprite('earned it? like & subscribe.', 'mono', 30, (110, 125, 130)), (1004, 690), fade(t, TLIKE) * out)
        a = fade(t, TSTART - 0.6, 0.9)
        blit(fr, text_sprite('BROWN NOISE · DEEP FOCUS', 'mono', 26, (110, 125, 130), tracking=4), (1004, 360), a)
        blit(fr, text_sprite(fmt(remaining(t)), 'monob', 180, (225, 255, 248)), (990, 400), a)
        blit(fr, text_sprite('reward: cold soda', 'mono', 34, neon), (1004, 650), a)
        return fr
    return frame, 'brown'


# =============== STYLE 4: Charge-up controller (synth arp, game time) ===============
def style4():
    bg = vgrad(W, H, (40, 28, 92), (110, 60, 150))
    r = random.Random(9)
    for _ in range(7):
        rad = r.randint(120, 300)
        blob = np_radial(rad * 2, rad * 2, (255, 160, 230) if r.random() < .5 else (120, 200, 255), rad, falloff=1.5, peak=45)
        bg.alpha_composite(blob, (r.randint(-100, W - 100), r.randint(-100, H - 100)))
    CW, CH = 760, 490; CX0, CY0 = (W - CW) // 2, 130
    mask_img = draw_controller(CW, CH, only_mask=True)
    mask = mask_img.getchannel('A')
    empty = Image.new('RGBA', (CW, CH), (30, 20, 70, 255)); empty.putalpha(mask.point(lambda v: int(v * .85)))
    outline = mask.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(5))
    ol = Image.new('RGBA', (CW, CH), (200, 180, 255, 255)); ol.putalpha(outline.point(lambda v: min(255, v * 2)))
    details = draw_controller(CW, CH, body=(0, 0, 0, 0), detail=(255, 255, 255))
    fillgrad = vgrad(CW, CH, (140, 240, 255), (90, 150, 255))
    steps = STEPS('game time')
    pills = [badge(i + 1, (255, 255, 255), 60, txt=(90, 60, 160)) for i in range(3)]

    def level(t):
        if t < T3 + 0.3: return 0.0
        if t < TOUT: return ease_io((t - T3 - 0.3) / 2.0)
        if t < TSTART: return 1 - ease_io((t - TOUT) / 0.9)
        return clamp((t - TSTART) / SESSION)

    def frame(t):
        fr = bg.copy()
        lv = level(t)
        fr.alpha_composite(empty, (CX0, CY0))
        if lv > 0:
            lm = Image.new('L', (CW, CH), 0); d = ImageDraw.Draw(lm)
            top = CH - lv * CH * 1.02
            vis_top = min(top, CH - 6)  # always show a sliver once charging
            pts = [(x, vis_top + math.sin(x / 40 + t * 3) * 7) for x in range(0, CW + 10, 10)]
            d.polygon(pts + [(CW, CH), (0, CH)], fill=255)
            lm = ImageChops.multiply(lm, mask)
            liquid = fillgrad.copy(); liquid.putalpha(lm)
            fr.alpha_composite(liquid, (CX0, CY0))
        fr.alpha_composite(ol, (CX0, CY0))
        fr.alpha_composite(details, (CX0, CY0))
        pct = f'CHARGE {lv * 100:.1f}%' if lv < 0.999 else 'FULLY CHARGED'
        blit(fr, text_sprite(pct, 'semi', 30, (230, 220, 255), tracking=4), (W // 2, CY0 + CH + 40), 1.0, 'mt')
        out = 1 - ease_io((t - TOUT) / 0.6)
        starts = [T1, T2, T3]
        for i in range(3):
            s = starts[i]; e = starts[i + 1] - 0.3 if i < 2 else 99
            a = fade(t, s, 0.5) * (1 - ease_io((t - e) / 0.3)) * out
            if a <= 0: continue
            sp = text_sprite(steps[i], 'bold', 76, (255, 255, 255))
            total = 60 + 28 + sp.width; x0 = (W - total) // 2
            dy = (1 - ease_out((t - s) / 0.6)) * 24
            blit(fr, pills[i], (x0, 760 + dy + 12), a)
            blit(fr, sp, (x0 + 88, 760 + dy), a)
        blit(fr, text_sprite(LIKE, 'med', 32, (225, 210, 255)), (W // 2, 900), fade(t, TLIKE) * out, 'mt')
        a = fade(t, TSTART - 0.6, 0.9)
        blit(fr, text_sprite(fmt(remaining(t)), 'bold', 150, (255, 255, 255)), (W // 2, 720), a, 'mt')
        blit(fr, text_sprite('charging your game time', 'med', 36, (225, 210, 255)), (W // 2, 905), a, 'mt')
        return fr
    return frame, 'arp'


# =============== STYLE 5: Pixel quest (chiptune, burger) ===============
def style5():
    PW, PH = 480, 270
    sky = Image.new('RGB', (PW, PH))
    sd = ImageDraw.Draw(sky)
    bands = [(22, 16, 48), (30, 20, 62), (42, 26, 78), (58, 32, 92), (78, 40, 104)]
    for i, c in enumerate(bands):
        sd.rectangle([0, i * 34, PW, (i + 1) * 34 + 34], fill=c)
    # hills
    for x in range(PW):
        y = int(150 + 10 * math.sin(x / 37) + 6 * math.sin(x / 13))
        sd.line([(x, y), (x, PH)], fill=(34, 24, 60))
    sd.rectangle([0, 172, PW, PH], fill=(92, 58, 44))
    sd.rectangle([0, 172, PW, 175], fill=(130, 86, 60))
    r = random.Random(4)
    stars = [(r.randint(0, PW), r.randint(0, 120), r.random() * 6) for _ in range(45)]

    def burger_sprite():
        s = Image.new('RGBA', (60, 44), (0, 0, 0, 0)); d = ImageDraw.Draw(s)
        d.rectangle([6, 36, 54, 42], fill=(214, 150, 78))
        d.rectangle([4, 28, 56, 35], fill=(96, 52, 34))
        d.rectangle([4, 25, 56, 28], fill=(250, 190, 50)); d.rectangle([24, 28, 30, 31], fill=(250, 190, 50))
        d.rectangle([2, 22, 58, 25], fill=(110, 180, 70))
        d.rectangle([8, 4, 52, 8], fill=(222, 156, 80)); d.rectangle([4, 8, 56, 21], fill=(222, 156, 80))
        d.rectangle([14, 2, 46, 4], fill=(222, 156, 80))
        for (x, y) in [(14, 8), (24, 6), (36, 10), (44, 7), (30, 13)]:
            d.rectangle([x, y, x + 2, y + 1], fill=(250, 236, 200))
        return s

    def fries_sprite():
        s = Image.new('RGBA', (30, 40), (0, 0, 0, 0)); d = ImageDraw.Draw(s)
        for i, h in enumerate([4, 0, 6, 2, 5]):
            d.rectangle([4 + i * 5, h, 6 + i * 5, 20], fill=(250, 210, 90))
        d.polygon([(2, 16), (28, 16), (25, 39), (5, 39)], fill=(214, 58, 48))
        return s
    burger = burger_sprite(); fries = fries_sprite()
    steps = ['1. START THE TIMER', '2. FINISH YOUR WORK', '3. ENJOY YOUR BURGER', 'EARNED IT? LIKE + SUBSCRIBE!']
    starts = [T1, T2, T3, TLIKE]
    f_txt = font('monob', 12); f_big = font('monob', 22); f_sm = font('monob', 9)

    def ptext(d, xy, s, f, fill, anchor='la'):
        d.fontmode = '1'
        d.text(xy, s, font=f, fill=fill, anchor=anchor)

    def frame(t):
        im = sky.copy(); d = ImageDraw.Draw(im)
        for (x, y, ph) in stars:
            if math.sin(t * 2 + ph) > -0.3:
                d.point((x, y), fill=(255, 255, 220))
        bob = 1 if int(t * 2) % 2 else 0
        im.paste(burger, (200, 128 + bob), burger)
        im.paste(fries, (268, 132 - bob), fries)
        ptext(d, (PW // 2, 14), 'LEVEL 1 : FOCUS', f_txt, (255, 230, 140), 'mt')
        # dialog box (generous padding)
        d.rectangle([20, 192, PW - 20, 254], fill=(12, 10, 28))
        d.rectangle([20, 192, PW - 20, 254], outline=(255, 255, 255), width=2)
        d.rectangle([24, 196, PW - 24, 250], outline=(90, 80, 140), width=1)
        if t < TSTART - 0.4:
            idx = max([i for i, s in enumerate(starts) if t >= s], default=-1)
            if idx >= 0:
                s = steps[idx]; n = int(clamp((t - starts[idx]) / 0.9) * len(s))
                ptext(d, (40, 210), s[:n], f_txt, (255, 255, 255))
                if n == len(s) and int(t * 3) % 2 == 0:
                    d.polygon([(PW - 46, 238), (PW - 36, 238), (PW - 41, 243)], fill=(255, 255, 255))
        else:
            ptext(d, (40, 206), 'QUEST: FINISH YOUR WORK', f_txt, (255, 255, 255))
            ptext(d, (40, 226), 'REWARD: BURGER + FRIES', f_txt, (255, 210, 90))
            # timer top-right + xp bar
            ptext(d, (PW - 24, 32), fmt(remaining(t)), f_big, (255, 255, 255), 'ra')
            ptext(d, (24, 38), 'XP', f_sm, (140, 230, 160))
            d.rectangle([40, 38, 160, 45], outline=(255, 255, 255), width=1)
            p = clamp((t - TSTART) / SESSION)
            d.rectangle([42, 40, 42 + max(1, int(116 * p)), 43], fill=(140, 230, 160))
        fr = im.resize((W, H), Image.NEAREST).convert('RGBA')
        return fr
    return frame, 'chip'


STYLES = {1: style1, 2: style2, 3: style3, 4: style4, 5: style5}
NAMES = {1: 'cozy-night-desk', 2: 'clean-minimal', 3: 'deep-focus-dark', 4: 'charge-up', 5: 'pixel-quest'}

if __name__ == '__main__':
    n = int(sys.argv[1]); mode = sys.argv[2] if len(sys.argv) > 2 else 'video'
    fn, track = STYLES[n]()
    if mode == 'stills':
        for tt in [2.5, 5.5, 9.0, 11.0, 20.0]:
            fn(tt).convert('RGB').save(f'/tmp/s{n}_{tt}.png')
    else:
        encode(fn, f'audio/{track}.wav', f'out/style{n}-{NAMES[n]}.mp4')
