import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageFont
from common import W, H, FPS, clamp, ease_out, ease_io, fade, text_sprite, blit, fmt, encode, FONTS, font
from styles import np_radial, vgrad

import os as _os
_HERE = _os.path.dirname(_os.path.abspath(__file__))
FONTS['vt'] = _os.path.join(_HERE, 'fonts', 'VT323.ttf')
FONTS['pix'] = _os.path.join(_HERE, 'fonts', 'Pixelify.ttf')
FONTS['disp'] = '/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf'

DUR = 46.0
TITLE_END, BOX_IN = 3.0, 3.6
LINE_T = [4.2, 6.2, 8.2, 10.2, 12.6]
POUR = 10.4
BOX_OUT, TIMER_IN = 15.6, 16.2
SESSION = 50 * 60
CPS = 24  # typewriter chars per second
CHANNEL = 'Then You Can'


def lines_for(reward):
    return ["Here's how this works:", '1. Start the timer.', '2. Finish your work.', f'3. Enjoy your {reward}.', 'Earned it? Like & subscribe.']


def typed(t, i, s):
    return s[: int(clamp((t - LINE_T[i]) * CPS, 0, len(s)))]


def remaining(t):
    return SESSION - max(0.0, t - TIMER_IN)


# ------------------------------------------------------------- overlays (realistic)
def real_overlay(fr, t, lines, dark=True):
    """Title, typewriter instruction box, then a small focus timer."""
    bg = (14, 11, 10, 170) if dark else (255, 252, 246, 215)
    ink = (250, 244, 236) if dark else (44, 34, 28)
    acc = (244, 176, 112) if dark else (176, 104, 52)
    # title card
    if t < TITLE_END + 0.8:
        a = fade(t, 0.2, 0.8) * (1 - ease_io((t - TITLE_END) / 0.8))
        blit(fr, text_sprite(CHANNEL, 'disp', 120, (255, 255, 255)), (W // 2, H // 2 - 70), a, 'mm')
        blit(fr, text_sprite('focus  ·  finish  ·  enjoy', 'reg', 36, (235, 230, 222), tracking=3), (W // 2, H // 2 + 40), a * 0.9, 'mm')
    a = fade(t, BOX_IN, 0.5) * (1 - ease_io((t - BOX_OUT) / 0.6))
    if a > 0:
        bw, bh, x0, y0 = 880, 450, 96, 84
        box = Image.new('RGBA', (bw, bh), (0, 0, 0, 0))
        d = ImageDraw.Draw(box)
        d.rounded_rectangle([0, 0, bw - 1, bh - 1], radius=30, fill=bg, outline=(255, 255, 255, 40) if dark else (0, 0, 0, 25), width=2)
        for i, s in enumerate(lines):
            txt = typed(t, i, s)
            if not txt:
                continue
            kind, size, col = ('semi', 40, acc) if i == 0 else ('med', 46, ink)
            if i == 4:
                kind, size, col = 'reg', 38, acc
            y = 52 + i * 74 + (6 if i == 4 else 0)
            spr = text_sprite(txt, kind, size, col)
            box.alpha_composite(spr, (56, y))
            if len(txt) < len(s) and int(t * 6) % 2 == 0:
                d.rectangle([56 + spr.width + 2, y + 8, 56 + spr.width + 6, y + size + 4], fill=col)
        blit(fr, box, (x0, y0 + (1 - ease_out((t - BOX_IN) / 0.6)) * 16), a)
    a = fade(t, TIMER_IN - 0.4, 0.8)
    if a > 0:
        pill = Image.new('RGBA', (330, 92), (0, 0, 0, 0))
        d = ImageDraw.Draw(pill)
        d.rounded_rectangle([0, 0, 329, 91], radius=46, fill=bg)
        pill.alpha_composite(text_sprite('FOCUS', 'semi', 24, acc, tracking=4), (42, 30))
        pill.alpha_composite(text_sprite(fmt(remaining(t)), 'semi', 50, ink), (160, 14))
        blit(fr, pill, (W - 96 - 330, 84), a)


# ------------------------------------------------------------- glass engine
GW, GH = 520, 720
CX = GW // 2
Y0, Y1, YB = 40, 680, 632
RY = 26


def hw(y):
    return 185 - 22 * (y - Y0) / (Y1 - Y0)


def inner_mask():
    m = Image.new('L', (GW, GH), 0)
    d = ImageDraw.Draw(m)
    pts_l = [(CX - (hw(y) - 9), y) for y in range(Y0, YB + 1, 4)]
    pts_r = [(CX + (hw(y) - 9), y) for y in range(YB, Y0 - 1, -4)]
    d.polygon(pts_l + pts_r, fill=255)
    d.ellipse([CX - (hw(YB) - 9), YB - 20, CX + (hw(YB) - 9), YB + 20], fill=255)
    return m


def surface_y(level):
    return YB - level * (YB - Y0)


def liquid_texture(dark, light, glow_c=(80, 460), glow_r=(150, 230), glow_amt=0.6, alpha=246):
    y, x = np.mgrid[0:GH, 0:GW].astype(np.float32)
    u = (x - CX) / 185.0
    s = np.clip(1 - u ** 2, 0, 1)
    g = np.exp(-(((x - (CX + glow_c[0])) / glow_r[0]) ** 2 + ((y - glow_c[1]) / glow_r[1]) ** 2) / 2)
    k = np.clip(0.12 + glow_amt * g * (0.4 + 0.6 * s), 0, 1)[..., None]
    col = np.array(dark)[None, None] * (1 - k) + np.array(light)[None, None] * k
    edge = np.clip(1 - s, 0, 1)[..., None] ** 3
    col = col * (1 - 0.45 * edge)
    arr = np.dstack([np.clip(col, 0, 255), np.full((GH, GW), alpha)]).astype(np.uint8)
    return Image.fromarray(arr, 'RGBA')


def ice_layer(seed=1):
    lay = Image.new('RGBA', (GW, GH), (0, 0, 0, 0))
    big = Image.new('RGBA', (GW * 2, GH * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    r = random.Random(seed)
    cubes = [(150, 520, 118), (300, 540, 112), (210, 410, 120), (330, 395, 104), (160, 300, 108), (285, 280, 116), (225, 175, 98)]
    for (x, y, s) in cubes:
        ang = r.uniform(-0.5, 0.5)
        pts = []
        for k in range(4):
            a = ang + k * math.pi / 2 + math.pi / 4
            rr = s * 0.68 * (1 + r.uniform(-0.06, 0.06))
            pts.append(((x + math.cos(a) * rr) * 2, (y + math.sin(a) * rr * 0.92) * 2))
        d.polygon(pts, fill=(226, 236, 246, 60))
        d.line(pts + [pts[0]], fill=(255, 255, 255, 190), width=5, joint='curve')
        # inner facet + highlight
        cxp = sum(p[0] for p in pts) / 4; cyp = sum(p[1] for p in pts) / 4
        inner = [((p[0] - cxp) * 0.55 + cxp - 10, (p[1] - cyp) * 0.55 + cyp - 12) for p in pts]
        d.polygon(inner, fill=(255, 255, 255, 46))
        d.line([pts[0], inner[0]], fill=(255, 255, 255, 90), width=3)
        d.line([pts[1], inner[1]], fill=(255, 255, 255, 60), width=3)
        d.line([(cxp - 50, cyp - 46), (cxp - 10, cyp - 52)], fill=(255, 255, 255, 170), width=6)
    lay = big.resize((GW, GH), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))
    lay.putalpha(ImageChops.multiply(lay.getchannel('A'), inner_mask()))
    return lay


def tint(img, rgb_mul, add, a_mul):
    arr = np.asarray(img).astype(np.float32)
    arr[..., :3] = np.clip(arr[..., :3] * np.array(rgb_mul) + np.array(add), 0, 255)
    arr[..., 3] *= a_mul
    return Image.fromarray(arr.astype(np.uint8), 'RGBA')


def lemon_layer():
    big = Image.new('RGBA', (GW * 2, GH * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    cx, cy, rx, ry = 150 * 2, 150 * 2, 78 * 2, 74 * 2
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=(238, 196, 38, 255))
    d.ellipse([cx - rx + 12, cy - ry + 12, cx + rx - 12, cy + ry - 12], fill=(252, 246, 214, 255))
    d.ellipse([cx - rx + 22, cy - ry + 22, cx + rx - 22, cy + ry - 22], fill=(246, 222, 108, 235))
    for k in range(9):
        a = k * 2 * math.pi / 9
        d.line([(cx, cy), (cx + math.cos(a) * (rx - 22), cy + math.sin(a) * (ry - 22))], fill=(252, 244, 200, 255), width=6)
    d.ellipse([cx - 12, cy - 12, cx + 12, cy + 12], fill=(252, 244, 210, 255))
    lay = big.resize((GW, GH), Image.LANCZOS)
    lay.putalpha(ImageChops.multiply(lay.getchannel('A'), inner_mask()))
    return lay


def glass_front(seed=3):
    big = Image.new('RGBA', (GW * 2, GH * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    S = 2
    # faint body
    pts_l = [((CX - hw(y)) * S, y * S) for y in range(Y0, Y1 + 1, 4)]
    pts_r = [((CX + hw(y)) * S, y * S) for y in range(Y1, Y0 - 1, -4)]
    d.polygon(pts_l + pts_r, fill=(255, 255, 255, 10))
    # base
    d.ellipse([(CX - hw(Y1)) * S, (Y1 - 22) * S, (CX + hw(Y1)) * S, (Y1 + 22) * S], fill=(255, 255, 255, 34))
    d.rectangle([(CX - hw(Y1)) * S, YB * S, (CX + hw(Y1)) * S, Y1 * S], fill=(255, 255, 255, 30))
    d.arc([(CX - hw(Y1)) * S, (Y1 - 22) * S, (CX + hw(Y1)) * S, (Y1 + 22) * S], 0, 180, fill=(255, 255, 255, 170), width=5)
    d.arc([(CX - hw(YB) + 9) * S, (YB - 20) * S, (CX + hw(YB) - 9) * S, (YB + 20) * S], 0, 180, fill=(255, 255, 255, 90), width=4)
    # walls
    for y in range(Y0, Y1, 2):
        xl, xr = CX - hw(y), CX + hw(y)
        d.line([(xl * S, y * S), ((xl + 7) * S, y * S)], fill=(255, 255, 255, 120), width=S * 2)
        d.line([((xr - 6) * S, y * S), (xr * S, y * S)], fill=(255, 255, 255, 80), width=S * 2)
    # front rim
    d.arc([(CX - hw(Y0)) * S, (Y0 - RY) * S, (CX + hw(Y0)) * S, (Y0 + RY) * S], 0, 180, fill=(255, 255, 255, 210), width=6)
    lay = big.resize((GW, GH), Image.LANCZOS)
    # speculars
    sp = Image.new('RGBA', (GW, GH), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sp)
    sd.rounded_rectangle([CX - hw(200) + 30, 90, CX - hw(200) + 48, 590], radius=9, fill=(255, 255, 255, 120))
    sd.rounded_rectangle([CX - hw(200) + 60, 120, CX - hw(200) + 66, 480], radius=3, fill=(255, 255, 255, 70))
    sd.rounded_rectangle([CX + hw(200) - 38, 110, CX + hw(200) - 28, 560], radius=5, fill=(255, 255, 255, 60))
    lay.alpha_composite(sp.filter(ImageFilter.GaussianBlur(3)))
    return lay


def glass_back():
    big = Image.new('RGBA', (GW * 2, GH * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    S = 2
    d.arc([(CX - hw(Y0)) * S, (Y0 - RY) * S, (CX + hw(Y0)) * S, (Y0 + RY) * S], 180, 360, fill=(255, 255, 255, 120), width=5)
    return big.resize((GW, GH), Image.LANCZOS)


def condensation(seed=5, n=230):
    lay = Image.new('RGBA', (GW * 2, GH * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    r = random.Random(seed)
    for _ in range(n):
        y = r.uniform(110, 610); x = CX + r.uniform(-1, 1) * (hw(y) - 16)
        rr = r.choice([1.5, 2, 2.5, 3, 3.5, 4.5, 6]) * 2
        X, Y = x * 2, y * 2
        d.ellipse([X - rr, Y - rr, X + rr, Y + rr * 1.25], fill=(255, 255, 255, 46))
        d.ellipse([X - rr, Y + rr * 0.3, X + rr, Y + rr * 1.3], fill=(0, 0, 0, 30))
        d.ellipse([X - rr * 0.45, Y - rr * 0.55, X + rr * 0.05, Y - rr * 0.05], fill=(255, 255, 255, 190))
    return lay.resize((GW, GH), Image.LANCZOS)


def foam_texture(base=(196, 150, 110), hi=(236, 206, 172), seed=2):
    lay = Image.new('RGBA', (GW, 120), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    r = random.Random(seed)
    d.rectangle([0, 0, GW, 120], fill=base + (235,))
    for _ in range(900):
        x, y = r.uniform(0, GW), r.uniform(0, 120); rr = r.uniform(1.5, 6)
        d.ellipse([x - rr, y - rr, x + rr, y + rr], outline=hi + (200,), width=1)
    return lay.filter(ImageFilter.GaussianBlur(0.6))


class Bubbles:
    def __init__(self, n, seed=4, col=(220, 160, 110)):
        self.r = random.Random(seed)
        self.p = [self.new(random_y=True) for _ in range(n)]
        self.col = col

    def new(self, random_y=False):
        y = self.r.uniform(Y0 + 20, YB) if random_y else YB - self.r.uniform(0, 30)
        return [self.r.uniform(-1, 1), y, self.r.uniform(35, 110), self.r.uniform(1.4, 4.2), self.r.uniform(0, 6)]

    def step(self, dt, ys, boost=1.0):
        for b in self.p:
            b[1] -= b[2] * dt * boost
            if b[1] < ys + 4:
                b[:] = self.new()
                b[1] = YB - self.r.uniform(0, 40)

    def draw(self, d, ys, t):
        for (u, y, sp, rr, ph) in self.p:
            if y < ys + 3:
                continue
            x = CX + u * (hw(y) - 18) + math.sin(t * 3 + ph) * 2
            d.ellipse([x - rr, y - rr, x + rr, y + rr], outline=self.col + (220,), width=1)
            d.point((x - rr * 0.4, y - rr * 0.4), fill=(255, 240, 220, 255))


# ------------------------------------------------------------- scene: cola
def bokeh_layer(seed, n, colors, area, rad=(30, 110), alpha=(35, 85), blur=10):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    r = random.Random(seed)
    for _ in range(n):
        x, y = r.uniform(area[0], area[2]), r.uniform(area[1], area[3]); rr = r.uniform(*rad)
        c = r.choice(colors)
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c + (r.randint(*alpha),))
    return lay.filter(ImageFilter.GaussianBlur(blur))


def wood(w, h, c0, c1, seed=1, grain=(0, 0, 0)):
    img = vgrad(w, h, c0, c1)
    d = ImageDraw.Draw(img)
    r = random.Random(seed)
    for _ in range(int(h / 5)):
        y = r.uniform(0, h); amp = r.uniform(1, 5); f = r.uniform(0.002, 0.01); ph = r.uniform(0, 6)
        col = grain + (r.randint(10, 35),)
        pts = [(x, y + amp * math.sin(x * f + ph) + (y / h) * 0) for x in range(0, w + 20, 20)]
        d.line(pts, fill=col, width=r.randint(1, 3))
    return img.filter(ImageFilter.GaussianBlur(1.2))


def vignette(strength=170):
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((x - W / 2) / (W * 0.62)) ** 2 + ((y - H / 2) / (H * 0.68)) ** 2)
    a = (np.clip(d - 0.55, 0, 1) ** 1.4 * strength).clip(0, 255).astype(np.uint8)
    v = Image.new('RGBA', (W, H), (0, 0, 0, 255)); v.putalpha(Image.fromarray(a, 'L'))
    return v


GX, GY = 1040, 186  # glass position on screen


def scene_cola():
    bg = vgrad(W, H, (16, 11, 9), (30, 20, 15))
    bg.alpha_composite(bokeh_layer(3, 22, [(255, 166, 86), (255, 206, 140), (255, 130, 60)], (0, 0, W, 700)))
    glow = np_radial(1500, 1100, (255, 140, 60), 700, 520, falloff=1.6, peak=80)
    bg.alpha_composite(glow, (260, -40))
    table = wood(W, H - 760, (58, 36, 24), (22, 14, 10), seed=2, grain=(10, 5, 2))
    bg.alpha_composite(table, (0, 760))
    hl = Image.new('RGBA', (W, 6), (255, 190, 130, 50)); bg.alpha_composite(hl, (0, 760))
    shadow = np_radial(560, 90, (0, 0, 0), 280, 45, falloff=1.1, peak=190)
    bg.alpha_composite(shadow, (GX - 20, GY + Y1 - 40))
    refl = np_radial(380, 160, (255, 150, 70), 190, 80, falloff=1.5, peak=40)
    bg.alpha_composite(refl, (GX + 70, GY + Y1 + 10))
    vig = vignette(190)
    imask = inner_mask()
    liq = liquid_texture((34, 11, 4), (165, 66, 18), glow_c=(70, 420), glow_r=(140, 240), glow_amt=0.75)
    ice = ice_layer(); ice_sub = tint(ice, (0.55, 0.32, 0.2), (40, 12, 2), 0.85)
    lem = lemon_layer(); lem_sub = tint(lem, (0.72, 0.5, 0.3), (30, 10, 0), 0.92)
    front, back = glass_front(), glass_back()
    cond = condensation()
    foam = foam_texture()
    bub = Bubbles(150, col=(214, 150, 96))
    r = random.Random(8)
    splash = []
    state = {'t': 0.0}
    L = lines_for('cola')
    LMAX = 0.84

    def level(t):
        return LMAX * ease_out((t - POUR - 0.15) / 3.6) if t > POUR else 0.0

    def frame(t):
        dt = t - state['t']; state['t'] = t
        lv = level(t)
        ys = int(surface_y(lv))
        pouring = POUR - 0.05 < t < POUR + 3.8
        g = Image.new('RGBA', (GW, GH), (0, 0, 0, 0))
        g.alpha_composite(back)
        # glass contents above liquid (dry ice/lemon)
        if ys > 0:
            g.alpha_composite(ice.crop((0, 0, GW, ys)), (0, 0))
            g.alpha_composite(lem.crop((0, 0, GW, ys)), (0, 0))
        if lv > 0.002:
            m = Image.new('L', (GW, GH), 0); md = ImageDraw.Draw(m)
            hwy = hw(ys) - 9; ry = RY * 0.85
            wob = math.sin(t * 14) * 3 * (1 if pouring else 0.15)
            md.ellipse([CX - hwy, ys - ry + wob, CX + hwy, ys + ry - wob], fill=255)
            md.rectangle([0, ys, GW, GH], fill=255)
            m = ImageChops.multiply(m, imask)
            lq = liq.copy(); lq.putalpha(ImageChops.multiply(lq.getchannel('A'), m))
            g.alpha_composite(lq)
            g.alpha_composite(ice_sub.crop((0, ys, GW, GH)), (0, ys))
            g.alpha_composite(lem_sub.crop((0, ys, GW, GH)), (0, ys))
            # foam
            pk = clamp((t - POUR) / 3.6)
            fh = int(10 + 44 * (pk if t < POUR + 3.8 else math.exp(-(t - POUR - 3.8) / 2.2)))
            fm = Image.new('L', (GW, GH), 0); fd = ImageDraw.Draw(fm)
            fd.ellipse([CX - hwy, ys - ry - fh * 0.6, CX + hwy, ys + ry - fh * 0.2], fill=255)
            fd.rectangle([CX - hwy, ys - fh * 0.2, CX + hwy, ys + fh * 0.35], fill=255)
            fm = ImageChops.multiply(fm, imask).filter(ImageFilter.GaussianBlur(1.5))
            ft = Image.new('RGBA', (GW, GH), (0, 0, 0, 0))
            top = max(0, int(ys - ry - fh))
            ft.paste(foam.crop((0, 0, GW, min(120, GH - top))), (0, top))
            ft.putalpha(ImageChops.multiply(ft.getchannel('A'), fm))
            g.alpha_composite(ft)
            # bubbles
            bub.step(dt if dt > 0 else 1 / FPS, ys, boost=2.2 if pouring else 1.0)
            bub.draw(ImageDraw.Draw(g), ys + 6, t)
        if t > POUR + 1:
            g.alpha_composite(Image.blend(Image.new('RGBA', (GW, GH), (0, 0, 0, 0)), cond, clamp((t - POUR - 1) / 4)))
        g.alpha_composite(front)
        fr = bg.copy()
        fr.alpha_composite(g, (GX, GY))
        # pour stream + splash (screen space)
        d = ImageDraw.Draw(fr, 'RGBA')
        sx = GX + CX + 30
        if pouring:
            top = 0 if t < POUR + 3.5 else int((t - POUR - 3.5) / 0.3 * (GY + ys))
            bot = GY + ys - 6 if t > POUR + 0.15 else int((t - POUR + 0.05) / 0.2 * (GY + ys))
            pts_l, pts_r = [], []
            for y in range(top, max(top + 1, bot), 12):
                wv = math.sin(y * 0.03 - t * 22) * 2.5 + math.sin(t * 7) * 2
                wdt = 13 - 4 * (y / (GY + ys))
                pts_l.append((sx + wv - wdt, y)); pts_r.append((sx + wv + wdt, y))
            if len(pts_l) > 1:
                d.polygon(pts_l + pts_r[::-1], fill=(70, 24, 8, 235))
                d.line([(p[0] + 5, p[1]) for p in pts_l], fill=(220, 120, 60, 150), width=3)
                d.line([(p[0] + 3, p[1]) for p in pts_l], fill=(255, 210, 160, 120), width=1)
            for _ in range(6):
                splash.append([sx + r.uniform(-14, 14), GY + ys - 8, r.uniform(-90, 90), r.uniform(-260, -90), 0.0])
        for p in splash:
            p[4] += 1 / FPS; p[0] += p[2] / FPS; p[1] += p[3] / FPS; p[3] += 900 / FPS
        splash[:] = [p for p in splash if p[4] < 0.5]
        for p in splash:
            d.ellipse([p[0] - 2, p[1] - 2, p[0] + 2, p[1] + 2], fill=(120, 50, 20, 200))
        fr.alpha_composite(vig)
        return fr
    return frame, L, True


# ------------------------------------------------------------- scene: iced coffee
def smooth_noise(w, h, seed, scales=((64, 1.0), (24, 0.5), (10, 0.25))):
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), np.float32)
    for s, a in scales:
        small = rng.random((h // s + 3, w // s + 3)).astype(np.float32)
        im = Image.fromarray((small * 255).astype(np.uint8), 'L').resize(((w // s + 3) * s, (h // s + 3) * s), Image.BICUBIC)
        acc += a * np.asarray(im, np.float32)[:h, :w] / 255
    acc -= acc.min(); acc /= acc.max()
    return acc


def scene_coffee():
    bg = vgrad(W, H, (236, 228, 216), (214, 202, 186))
    beams = Image.new('RGBA', (W, H), (0, 0, 0, 0)); bd = ImageDraw.Draw(beams)
    for k, (x, wdt) in enumerate([(120, 240), (480, 180), (760, 120)]):
        bd.polygon([(x, -50), (x + wdt, -50), (x + wdt + 700, H), (x + 700, H)], fill=(255, 250, 236, 70))
    bg.alpha_composite(beams.filter(ImageFilter.GaussianBlur(40)))
    plant = Image.new('RGBA', (W, H), (0, 0, 0, 0)); pd = ImageDraw.Draw(plant)
    r = random.Random(4)
    for _ in range(26):
        x, y = r.uniform(1450, 1850), r.uniform(150, 640); rr = r.uniform(40, 110)
        pd.ellipse([x - rr, y - rr * 0.5, x + rr, y + rr * 0.5], fill=(84 + r.randint(-10, 20), 120 + r.randint(-10, 20), 70, 150))
    pd.rectangle([1580, 560, 1720, 760], fill=(196, 170, 140, 200))
    bg.alpha_composite(plant.filter(ImageFilter.GaussianBlur(22)))
    table = wood(W, H - 760, (206, 172, 132), (176, 138, 100), seed=5, grain=(120, 80, 50))
    bg.alpha_composite(table, (0, 760))
    bg.alpha_composite(Image.new('RGBA', (W, 5), (255, 255, 255, 60)), (0, 760))
    shadow = np_radial(700, 110, (90, 60, 30), 350, 55, falloff=1.2, peak=110)
    bg.alpha_composite(shadow, (GX + 40, GY + Y1 - 50))
    vig = vignette(90)
    imask = inner_mask()
    coffee = liquid_texture((30, 16, 8), (130, 74, 36), glow_c=(-90, 380), glow_r=(130, 260), glow_amt=0.7)
    coffee_np = np.asarray(coffee).astype(np.float32)
    milk = np.array([222, 196, 164], np.float32)
    N1 = smooth_noise(GW, GH * 2, 1); N2 = smooth_noise(GW * 2, GH, 2)
    ice = ice_layer(seed=7); ice_sub = tint(ice, (0.7, 0.55, 0.45), (30, 16, 6), 0.8)
    front, back, cond = glass_front(), glass_back(), condensation(seed=9, n=260)
    bub = Bubbles(40, col=(200, 170, 140))
    L = lines_for('iced coffee')
    yy, xx = np.mgrid[0:GH, 0:GW].astype(np.float32)
    state = {'t': 0.0}
    LV0, LV1 = 0.66, 0.84

    def level(t):
        return LV0 + (LV1 - LV0) * ease_out((t - POUR - 0.1) / 2.6) if t > POUR else LV0

    def milk_density(t, ys):
        if t < POUR + 0.1:
            return None
        dt = t - POUR
        px, py = CX + 30, ys
        R = 60 + 210 * ease_out(dt / 3.0) + 6 * dt
        depth = min(1.0, 0.25 + dt / 6)
        dist = np.sqrt(((xx - px) / 1.3) ** 2 + ((yy - py) / (1.0 + 2.2 * depth)) ** 2)
        env = np.clip(1 - dist / R, 0, 1) ** 0.6
        env *= np.clip((yy - ys) / 6, 0, 1)
        o1 = int((t * 9) % GH); o2 = int((t * 7) % GW)
        n = 0.6 * N1[o1:o1 + GH, :] + 0.4 * N2[:, o2:o2 + GW]
        swirl = np.clip((n - 0.38) * 3.2, 0, 1)
        top_blend = np.clip(1 - (yy - ys) / 160, 0, 1) * min(1, dt / 4) * 0.45
        return np.clip(env * (0.25 + 0.75 * swirl) + top_blend * env, 0, 0.92)

    def frame(t):
        dt = t - state['t']; state['t'] = t
        lv = level(t); ys = int(surface_y(lv))
        pouring = POUR - 0.05 < t < POUR + 2.7
        g = Image.new('RGBA', (GW, GH), (0, 0, 0, 0))
        g.alpha_composite(back)
        g.alpha_composite(ice.crop((0, 0, GW, ys)), (0, 0))
        D = milk_density(t, ys)
        if D is not None:
            arr = coffee_np.copy()
            arr[..., :3] = arr[..., :3] * (1 - D[..., None]) + milk[None, None] * D[..., None] * (0.75 + 0.25 * (coffee_np[..., :3] / 140))
            lq = Image.fromarray(arr.clip(0, 255).astype(np.uint8), 'RGBA')
        else:
            lq = coffee.copy()
        m = Image.new('L', (GW, GH), 0); md = ImageDraw.Draw(m)
        hwy = hw(ys) - 9; ry = RY * 0.85
        md.ellipse([CX - hwy, ys - ry, CX + hwy, ys + ry], fill=255)
        md.rectangle([0, ys, GW, GH], fill=255)
        m = ImageChops.multiply(m, imask)
        lq.putalpha(ImageChops.multiply(lq.getchannel('A'), m))
        g.alpha_composite(lq)
        g.alpha_composite(ice_sub.crop((0, ys, GW, GH)), (0, ys))
        bub.step(dt if dt > 0 else 1 / FPS, ys, 1.5 if pouring else 0.5)
        bub.draw(ImageDraw.Draw(g), ys + 6, t)
        g.alpha_composite(cond)
        g.alpha_composite(front)
        fr = bg.copy()
        fr.alpha_composite(g, (GX, GY))
        if pouring:
            d = ImageDraw.Draw(fr, 'RGBA')
            sx = GX + CX + 30
            top = 0 if t < POUR + 2.4 else int((t - POUR - 2.4) / 0.3 * (GY + ys))
            bot = GY + ys - 4 if t > POUR + 0.15 else int((t - POUR + 0.05) / 0.2 * (GY + ys))
            pl, pr = [], []
            for y in range(top, max(top + 1, bot), 12):
                wv = math.sin(y * 0.03 - t * 20) * 2 + math.sin(t * 6) * 2
                wdt = 10 - 3 * (y / (GY + ys))
                pl.append((sx + wv - wdt, y)); pr.append((sx + wv + wdt, y))
            if len(pl) > 1:
                d.polygon(pl + pr[::-1], fill=(244, 240, 232, 240))
                d.line([(p[0] + 4, p[1]) for p in pl], fill=(255, 255, 255, 200), width=2)
                d.line([(p[0] - 2, p[1]) for p in pr], fill=(200, 190, 175, 160), width=2)
        fr.alpha_composite(vig)
        return fr
    return frame, L, False


# ------------------------------------------------------------- scene: hot chocolate
def scene_cocoa():
    bg = vgrad(W, H, (20, 18, 34), (34, 26, 40))
    # window with snow (left)
    wx0, wy0, wx1, wy1 = 120, 120, 640, 700
    win = vgrad(wx1 - wx0, wy1 - wy0, (40, 56, 90), (70, 84, 118))
    wd = ImageDraw.Draw(win)
    r = random.Random(3)
    for i in range(7):
        x = i * 80 + r.randint(-20, 20); h = r.randint(140, 300)
        wd.polygon([(x - 70, win.height), (x, win.height - h), (x + 70, win.height)], fill=(22, 34, 52))
    wd.rectangle([0, win.height - 40, win.width, win.height], fill=(210, 220, 236))
    bg.paste(win, (wx0, wy0))
    fd = ImageDraw.Draw(bg)
    fd.rectangle([wx0 - 18, wy0 - 18, wx1 + 18, wy1 + 18], outline=(58, 44, 46), width=18)
    fd.rectangle([(wx0 + wx1) // 2 - 7, wy0, (wx0 + wx1) // 2 + 7, wy1], fill=(58, 44, 46))
    bg.alpha_composite(bokeh_layer(6, 30, [(255, 200, 120), (255, 170, 90), (255, 220, 160)], (600, 40, W, 520), rad=(12, 40), alpha=(70, 140), blur=5))
    glow = np_radial(1400, 1000, (255, 150, 80), 650, 480, falloff=1.7, peak=70)
    bg.alpha_composite(glow, (300, 60))
    table = wood(W, H - 790, (64, 40, 28), (26, 16, 12), seed=8, grain=(10, 5, 3))
    bg.alpha_composite(table, (0, 790))
    flakes = [(r.uniform(wx0, wx1), r.uniform(wy0, wy1), r.uniform(25, 60), r.uniform(1.5, 3.5), r.uniform(0, 6)) for _ in range(90)]
    vig = vignette(170)
    # mug sprite
    MX, MY, MW, MH = 1300, 470, 420, 400
    mug = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    S = 2
    big = Image.new('RGBA', (MW * 2 * S, (MH + 200) * S), (0, 0, 0, 0))
    bd = ImageDraw.Draw(big)
    ox = MW * S // 2  # local x offset so the mug's left edge sits at ox
    for x in range(MW * S):
        u = x / (MW * S)
        sh = 0.55 + 0.6 * math.sin(math.pi * u) ** 0.7 - 0.15 * u + 0.25 * math.exp(-((u - 0.78) / 0.06) ** 2)
        c = tuple(int(clamp(v * sh / 255) * 255) for v in (238, 226, 210))
        bd.line([(ox + x, 30 * S), (ox + x, (MH - 20) * S)], fill=c)
    bd.ellipse([ox, (MH - 50) * S, ox + MW * S, (MH + 10) * S], fill=(180, 168, 152))
    # handle
    hx = ox + MW * S - 20 * S
    bd.ellipse([hx - 10 * S, 90 * S, hx + 150 * S, 290 * S], fill=(214, 202, 186))
    bd.ellipse([hx + 22 * S, 128 * S, hx + 112 * S, 252 * S], fill=(0, 0, 0, 0))
    big2 = big.copy()
    b2 = ImageDraw.Draw(big2)
    b2.ellipse([hx + 22 * S, 128 * S, hx + 112 * S, 252 * S], fill=(0, 0, 0, 0))
    # redraw body over handle root
    for x in range(MW * S):
        u = x / (MW * S)
        sh = 0.55 + 0.6 * math.sin(math.pi * u) ** 0.7 - 0.15 * u + 0.25 * math.exp(-((u - 0.78) / 0.06) ** 2)
        c = tuple(int(clamp(v * sh / 255) * 255) for v in (238, 226, 210))
        b2.line([(ox + x, 30 * S), (ox + x, (MH - 20) * S)], fill=c)
    b2.ellipse([ox, (MH - 50) * S, ox + MW * S, (MH + 10) * S], fill=tuple(int(v * .82) for v in (238, 226, 210)))
    # rim + cocoa surface
    b2.ellipse([ox, 0, ox + MW * S, 64 * S], fill=(246, 238, 226))
    b2.ellipse([ox + 14 * S, 8 * S, ox + MW * S - 14 * S, 56 * S], fill=(92, 52, 32))
    b2.ellipse([ox + 60 * S, 16 * S, ox + MW * S - 60 * S, 48 * S], outline=(140, 92, 62), width=5 * S)
    b2.ellipse([ox + 130 * S, 24 * S, ox + MW * S - 130 * S, 40 * S], outline=(160, 112, 80), width=3 * S)
    mug_spr = big2.resize((MW * 2, MH + 200), Image.LANCZOS)
    MX0, MY0 = MX - MW, MY - 32
    shadow = np_radial(700, 110, (0, 0, 0), 350, 55, falloff=1.1, peak=200)
    sauc = Image.new('RGBA', (760, 120), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sauc)
    sd.ellipse([0, 0, 759, 119], fill=(206, 194, 178)); sd.ellipse([120, 18, 640, 96], fill=(226, 214, 198))
    surf_c = (MX, MY)  # cocoa surface centre in screen space
    mallows = [(-110, 0), (-30, -8), (55, 4), (120, -4), (10, 12)]
    mshape = []
    rr = random.Random(9)
    for i in range(5):
        s = Image.new('RGBA', (120, 100), (0, 0, 0, 0))
        dd = ImageDraw.Draw(s)
        col = (252, 248, 244) if i % 2 == 0 else (250, 224, 230)
        dd.rounded_rectangle([10, 22, 104, 84], radius=22, fill=tuple(int(c * .86) for c in col))
        dd.rounded_rectangle([10, 10, 104, 62], radius=22, fill=col)
        for _ in range(14):
            x, y = rr.uniform(24, 92), rr.uniform(16, 54)
            dd.ellipse([x, y, x + 3, y + 3], fill=(120, 72, 44))
        mshape.append(s.resize((72, 60), Image.LANCZOS))
    L = lines_for('hot chocolate')
    # steam field
    sw, sh_ = 160, 140

    def steam(t):
        y, x = np.mgrid[0:sh_, 0:sw].astype(np.float32)
        hgt = 1 - y / sh_
        acc = np.zeros_like(x)
        for k in range(4):
            x0 = sw * (0.3 + 0.13 * k) + 10 * math.sin(t * 0.4 + k)
            cx_ = x0 + 14 * np.sin(y * 0.06 - t * (1.2 + 0.2 * k) + k * 1.7) * (1.2 - hgt)
            acc += np.exp(-((x - cx_) / (4 + 10 * (1 - hgt))) ** 2) * np.clip(hgt * 1.6, 0, 1) * (0.6 + 0.4 * math.sin(t * 0.9 + k * 2))
        a = np.clip(acc * 0.55, 0, 1) * np.clip((sh_ - y) / 10, 0, 1) * np.clip(y / (sh_ * 0.35), 0, 1)
        im = Image.new('RGBA', (sw, sh_), (255, 250, 245, 0))
        im.putalpha(Image.fromarray((a * 230).astype(np.uint8), 'L'))
        return im.resize((sw * 4, sh_ * 4), Image.BILINEAR).filter(ImageFilter.GaussianBlur(6))

    static = bg.copy()
    static.alpha_composite(shadow, (MX - 350, MY + MH - 120))
    static.alpha_composite(sauc, (MX - 380, MY + MH - 110))

    def frame(t):
        fr = static.copy()
        d = ImageDraw.Draw(fr, 'RGBA')
        for (x, y0, sp, rr_, ph) in flakes:
            y = wy0 + ((y0 - wy0) + sp * t) % (wy1 - wy0 - 40)
            xx = x + math.sin(t * 0.8 + ph) * 8
            if wx0 < xx < wx1:
                d.ellipse([xx - rr_, y - rr_, xx + rr_, y + rr_], fill=(240, 244, 255, 200))
        fr.alpha_composite(mug_spr, (MX0, MY0))
        # marshmallows
        for i, ((dx, dy), s) in enumerate(zip(mallows, mshape)):
            td = POUR + 0.3 + i * 0.28
            if t < td:
                continue
            fall = clamp((t - td) / 0.32)
            y = surf_c[1] + dy - 26 + (1 - fall) ** 2 * -460
            bob = math.sin(t * 1.6 + i) * 2 if fall >= 1 else 0
            x = surf_c[0] + dx - 36
            fr.alpha_composite(s, (int(x), int(y + bob)))
        st = steam(t)
        fr.alpha_composite(st, (MX - st.width // 2 - 10, MY - st.height + 10))
        fr.alpha_composite(vig)
        return fr
    return frame, L, True


# ------------------------------------------------------------- pixel scenes
PW, PH = 480, 270


def parchment_overlay(fr, t, lines, native_scale=4):
    """Reference-style parchment dialogue box with VT323 text, drawn at full res."""
    a = fade(t, BOX_IN, 0.4) * (1 - ease_io((t - BOX_OUT) / 0.5))
    if a > 0:
        bw, bh = 1080, 430
        box = Image.new('RGBA', (bw, bh), (0, 0, 0, 0))
        d = ImageDraw.Draw(box)
        s = native_scale
        d.rectangle([0, 0, bw - 1, bh - 1], fill=(54, 36, 28, 255))
        d.rectangle([s, s, bw - 1 - s, bh - 1 - s], fill=(236, 222, 188, 255))
        d.rectangle([3 * s, 3 * s, bw - 1 - 3 * s, bh - 1 - 3 * s], outline=(196, 172, 128, 255), width=s)
        for (cx, cy) in [(0, 0), (bw - 4 * s, 0), (0, bh - 4 * s), (bw - 4 * s, bh - 4 * s)]:
            d.rectangle([cx, cy, cx + 4 * s - 1, cy + 4 * s - 1], fill=(54, 36, 28, 255))
        for i, line in enumerate(lines):
            txt = typed(t, i, line)
            if not txt:
                continue
            col = (150, 74, 40) if i in (0, 4) else (52, 36, 28)
            spr = text_sprite(txt, 'vt', 68, col)
            box.alpha_composite(spr, (56, 34 + i * 72))
            if len(txt) == len(line) and i == max(j for j in range(5) if typed(t, j, lines[j])) and int(t * 3) % 2 == 0:
                d.polygon([(bw - 70, bh - 52), (bw - 46, bh - 52), (bw - 58, bh - 38)], fill=(52, 36, 28, 255))
        blit(fr, box, (48, 40), a)
    a = fade(t, TIMER_IN - 0.4, 0.6)
    if a > 0:
        tag = Image.new('RGBA', (300, 92), (0, 0, 0, 0))
        d = ImageDraw.Draw(tag)
        d.rectangle([0, 0, 299, 91], fill=(54, 36, 28, 255)); d.rectangle([4, 4, 295, 87], fill=(236, 222, 188, 255))
        tag.alpha_composite(text_sprite('FOCUS ' + fmt(remaining(t)), 'vt', 64, (52, 36, 28)), (26, 12))
        blit(fr, tag, (W - 48 - 300, 40), a)


def pixel_title(fr, t):
    if t < TITLE_END + 0.6:
        a = fade(t, 0.2, 0.6) * (1 - ease_io((t - TITLE_END) / 0.6))
        sh = text_sprite(CHANNEL.lower(), 'vt', 150, (0, 0, 0))
        blit(fr, sh, (W // 2 + 6, H // 2 + 6), a * 0.8, 'mm')
        blit(fr, text_sprite(CHANNEL.lower(), 'vt', 150, (255, 255, 255)), (W // 2, H // 2), a, 'mm')


def scene_diner():
    base = Image.new('RGB', (PW, PH), (26, 34, 46))
    d = ImageDraw.Draw(base)
    for y in range(0, PH, 8):
        for x in range(0, PW, 8):
            if (x // 8 + y // 8) % 2 == 0:
                d.rectangle([x, y, x + 7, y + 7], fill=(30, 40, 54))
    # window
    WX0, WY0, WX1, WY1 = 120, 18, 468, 150
    bands = [(14, 18, 44), (20, 24, 58), (28, 30, 72), (40, 36, 84)]
    for i, c in enumerate(bands):
        d.rectangle([WX0, WY0 + i * 33, WX1, WY0 + (i + 1) * 33], fill=c)
    r = random.Random(5)
    x = WX0
    lit = []
    while x < WX1:
        bw = r.randint(18, 40); bh = r.randint(40, 110)
        d.rectangle([x, WY1 - bh, x + bw, WY1], fill=(16, 20, 34))
        for wy in range(WY1 - bh + 6, WY1 - 4, 8):
            for wx in range(x + 4, x + bw - 4, 7):
                if r.random() < .4:
                    lit.append((wx, wy))
                    d.rectangle([wx, wy, wx + 2, wy + 3], fill=(250, 210, 120))
        x += bw + r.randint(2, 8)
    d.rectangle([WX0 - 4, WY0 - 4, WX1 + 4, WY1 + 4], outline=(160, 170, 180), width=3)
    d.rectangle([WX0 + (WX1 - WX0) // 2 - 1, WY0, WX0 + (WX1 - WX0) // 2 + 1, WY1], fill=(160, 170, 180))
    # booth seats + table
    d.rectangle([0, 150, 110, PH], fill=(150, 34, 40)); d.rectangle([0, 150, 110, 158], fill=(190, 54, 58))
    for y in range(166, PH, 14):
        d.line([(4, y), (106, y)], fill=(128, 28, 34))
    d.rectangle([60, 186, PW, PH], fill=(214, 214, 206))
    d.rectangle([60, 186, PW, 190], fill=(236, 236, 230))
    d.rectangle([60, 191, PW, 193], fill=(170, 174, 178))
    for x in range(60, PW, 24):
        d.line([(x, 194), (x + 10, PH)], fill=(206, 206, 198))

    def burger(dd, x, y):
        dd.rectangle([x + 4, y + 30, x + 50, y + 36], fill=(214, 150, 78))
        dd.rectangle([x + 2, y + 23, x + 52, y + 29], fill=(96, 52, 34))
        dd.rectangle([x + 2, y + 20, x + 52, y + 23], fill=(250, 190, 50)); dd.rectangle([x + 22, y + 23, x + 28, y + 26], fill=(250, 190, 50))
        dd.rectangle([x, y + 17, x + 54, y + 20], fill=(110, 180, 70))
        dd.rectangle([x + 3, y + 14, x + 51, y + 17], fill=(226, 72, 60))
        dd.rectangle([x + 6, y + 2, x + 48, y + 6], fill=(222, 156, 80)); dd.rectangle([x + 2, y + 6, x + 52, y + 14], fill=(222, 156, 80))
        dd.rectangle([x + 14, y, x + 40, y + 2], fill=(222, 156, 80))
        dd.rectangle([x + 8, y + 4, x + 20, y + 6], fill=(240, 186, 116))
        for (sx, sy) in [(14, 6), (24, 4), (34, 8), (42, 5), (28, 10)]:
            dd.rectangle([x + sx, y + sy, x + sx + 2, y + sy + 1], fill=(250, 236, 200))
    burger(d, 230, 150)
    # plate
    d.ellipse([214, 182, 300, 194], fill=(244, 244, 240)); burger(d, 230, 150)
    # fries
    fx, fy = 310, 150
    for i, hgt in enumerate([4, 0, 6, 2, 5, 1]):
        d.rectangle([fx + 4 + i * 5, fy + hgt, fx + 6 + i * 5, fy + 22], fill=(250, 210, 90))
    d.polygon([(fx, fy + 16), (fx + 36, fy + 16), (fx + 32, fy + 40), (fx + 4, fy + 40)], fill=(214, 58, 48))
    # drink
    cx_, cy_ = 180, 140
    d.rectangle([cx_, cy_, cx_ + 22, cy_ + 46], fill=(220, 226, 232)); d.rectangle([cx_ + 2, cy_ + 8, cx_ + 20, cy_ + 44], fill=(90, 40, 30))
    d.rectangle([cx_ + 4, cy_ + 10, cx_ + 8, cy_ + 16], fill=(230, 240, 250))
    d.line([(cx_ + 14, cy_ - 16), (cx_ + 12, cy_ + 6)], fill=(240, 80, 90), width=2)
    # lamp
    d.polygon([(258, 0), (262, 0), (262, 10), (258, 10)], fill=(40, 40, 40))
    d.polygon([(240, 10), (280, 10), (290, 22), (230, 22)], fill=(200, 60, 50))
    glow = np_radial(260, 200, (255, 200, 120), 130, 100, falloff=1.6, peak=60)
    base_rgba = base.convert('RGBA'); base_rgba.alpha_composite(glow, (130, 10))
    drops = [(r.uniform(WX0, WX1), r.uniform(WY0, WY1), r.uniform(80, 140)) for _ in range(70)]
    L = [s.upper() if False else s for s in lines_for('burger & fries')]

    def native(t):
        im = base_rgba.copy()
        d = ImageDraw.Draw(im)
        for (x, y0, sp) in drops:
            y = WY0 + ((y0 - WY0) + sp * t) % (WY1 - WY0)
            d.line([(x, y), (x - 1, y + 4)], fill=(120, 140, 190))
        # neon sign
        on = not (int(t * 7) % 23 == 0)
        col = (255, 90, 120) if on else (120, 50, 60)
        nf = ImageFont.truetype(FONTS['pix'], 14)
        d.fontmode = '1'
        d.text((WX0 + 150, WY0 + 40), 'OPEN', font=nf, fill=col)
        # steam
        for k in range(3):
            for j in range(5):
                ph = (t * 14 + j * 7 + k * 11) % 34
                x = 244 + k * 12 + int(math.sin((t * 3 + j + k) * 1.3) * 2)
                y = 146 - ph
                if ph < 30:
                    d.point((x, y), fill=(220, 224, 230))
        return im

    def frame(t):
        im = native(t)
        if t < TITLE_END + 0.6:
            b = im.filter(ImageFilter.GaussianBlur(3))
            im = Image.blend(b, im, ease_io((t - TITLE_END) / 0.6)) if t > TITLE_END else b
        fr = im.resize((W, H), Image.NEAREST).convert('RGBA')
        return fr
    return frame, L


def scene_gaming():
    base = Image.new('RGBA', (PW, PH), (34, 26, 52, 255))
    d = ImageDraw.Draw(base)
    for y in range(0, 190, 10):
        d.line([(0, y), (PW, y)], fill=(38, 30, 58))
    # window left
    d.rectangle([20, 30, 130, 140], fill=(12, 14, 36)); d.rectangle([20, 30, 130, 140], outline=(70, 56, 90), width=3)
    d.line([(75, 30), (75, 140)], fill=(70, 56, 90), width=2)
    d.ellipse([92, 44, 112, 64], fill=(240, 236, 210)); d.ellipse([99, 42, 117, 60], fill=(12, 14, 36))
    r = random.Random(2)
    stars = [(r.randint(24, 126), r.randint(34, 136), r.random() * 6) for _ in range(22)]
    # poster
    d.rectangle([150, 40, 190, 96], fill=(230, 120, 90)); d.rectangle([154, 44, 186, 92], fill=(250, 200, 110))
    d.polygon([(160, 86), (170, 56), (180, 86)], fill=(90, 160, 120))
    # desk
    d.rectangle([140, 188, 470, 196], fill=(110, 76, 56)); d.rectangle([140, 196, 470, 200], fill=(80, 54, 40))
    d.rectangle([150, 200, 158, PH], fill=(80, 54, 40)); d.rectangle([452, 200, 460, PH], fill=(80, 54, 40))
    # monitor
    MX0, MY0, MX1, MY1 = 238, 92, 392, 178
    d.rectangle([MX0 - 5, MY0 - 5, MX1 + 5, MY1 + 5], fill=(20, 20, 28))
    d.rectangle([308, MY1 + 5, 322, 188], fill=(30, 30, 40)); d.rectangle([290, 184, 340, 188], fill=(30, 30, 40))
    # controller
    cx, cy = 200, 178
    d.rounded_rectangle([cx, cy, cx + 30, cy + 10], radius=4, fill=(236, 236, 244))
    d.rectangle([cx + 5, cy + 4, cx + 9, cy + 5], fill=(60, 60, 80)); d.rectangle([cx + 6, cy + 3, cx + 7, cy + 6], fill=(60, 60, 80))
    d.point((cx + 22, cy + 3), fill=(90, 200, 140)); d.point((cx + 25, cy + 5), fill=(240, 90, 90))
    # chair + cat
    d.rectangle([400, 150, 440, 200], fill=(60, 50, 90)); d.rectangle([396, 196, 444, 204], fill=(70, 60, 100))
    d.ellipse([404, 184, 436, 198], fill=(240, 150, 70)); d.polygon([(406, 186), (408, 178), (413, 184)], fill=(240, 150, 70))
    d.polygon([(416, 184), (420, 177), (423, 185)], fill=(240, 150, 70))
    d.line([(436, 194), (444, 190)], fill=(240, 150, 70), width=3)
    # floor
    d.rectangle([0, 200, PW, PH], fill=(52, 38, 64))
    screen_glow = np_radial(300, 160, (120, 200, 255), 150, 80, falloff=1.5, peak=55)
    base.alpha_composite(screen_glow, (165, 110))
    hills = [int(40 + 10 * math.sin(i * 0.5) + 6 * math.sin(i * 1.3)) for i in range(40)]
    L = lines_for('game time')

    def screen(t):
        sw, sh = MX1 - MX0, MY1 - MY0
        s = Image.new('RGBA', (sw, sh), (0, 0, 0, 255))
        sd = ImageDraw.Draw(s)
        for i, c in enumerate([(250, 170, 120), (250, 196, 140), (170, 200, 240), (130, 180, 240)]):
            sd.rectangle([0, sh - (i + 1) * 22 - 20, sw, sh - i * 22], fill=c)
        sd.rectangle([0, 0, sw, 20], fill=(110, 160, 230))
        sun_y = 52 - min(20, t * 0.4)
        sd.rectangle([110, sun_y, 124, sun_y + 14], fill=(255, 236, 150))
        for k in range(3):
            cxp = (k * 70 + t * 6) % (sw + 40) - 30
            sd.rectangle([cxp, 14 + k * 8, cxp + 24, 20 + k * 8], fill=(250, 250, 255))
            sd.rectangle([cxp + 6, 10 + k * 8, cxp + 18, 14 + k * 8], fill=(250, 250, 255))
        for i, hgt in enumerate(hills):
            x = i * 4
            top = sh - hgt
            sd.rectangle([x, top, x + 3, top + 3], fill=(96, 176, 70))
            sd.rectangle([x, top + 4, x + 3, sh], fill=(134, 96, 60))
        # tiny player bobbing
        px = 70; py = sh - hills[17] - 10 + (1 if int(t * 2) % 2 else 0)
        sd.rectangle([px, py, px + 3, py + 3], fill=(240, 200, 160)); sd.rectangle([px, py + 4, px + 3, py + 9], fill=(70, 160, 220))
        return s

    def native(t):
        im = base.copy()
        d = ImageDraw.Draw(im)
        for (x, y, ph) in stars:
            if math.sin(t * 2 + ph) > -0.4:
                d.point((x, y), fill=(255, 255, 230))
        im.alpha_composite(screen(t), (MX0, MY0))
        # rgb strip
        for i in range(0, 330, 6):
            hue = (i / 330 + t * 0.15) % 1
            rgb = tuple(int(255 * clamp(abs(hue * 6 - k) - 1 if k == 3 else 2 - abs(hue * 6 - k))) for k in (3, 2, 4))
            d.rectangle([140 + i, 197, 143 + i, 198], fill=rgb)
        # zzz
        for k in range(3):
            ph = (t * 0.7 + k / 3) % 1
            if ph < 0.85:
                nf = ImageFont.truetype(FONTS['pix'], 8 + k * 2)
                d.fontmode = '1'
                d.text((436 + k * 5 + ph * 6, 172 - k * 9 - ph * 10), 'z', font=nf, fill=(230, 230, 255))
        return im

    def frame(t):
        im = native(t)
        if t < TITLE_END + 0.6:
            b = im.filter(ImageFilter.GaussianBlur(3))
            im = Image.blend(b, im, ease_io((t - TITLE_END) / 0.6)) if t > TITLE_END else b
        return im.resize((W, H), Image.NEAREST)
    return frame, L


# ------------------------------------------------------------- render
SCENES = {
    'cola': ('real', scene_cola), 'coffee': ('real', scene_coffee), 'cocoa': ('real', scene_cocoa),
    'diner': ('pix', scene_diner), 'gaming': ('pix', scene_gaming),
}
NAMES = {'cola': '1-cola-pour', 'coffee': '2-iced-coffee', 'cocoa': '3-hot-chocolate', 'diner': '4-pixel-diner', 'gaming': '5-pixel-gaming'}


def build(name):
    kind, fn = SCENES[name]
    if kind == 'real':
        sc, lines, dark = fn()

        def frame(t):
            fr = sc(t)
            if t < TITLE_END + 0.8:
                b = fr.filter(ImageFilter.GaussianBlur(16))
                fr = Image.blend(b, fr, ease_io((t - TITLE_END) / 0.8)) if t > TITLE_END else b
            real_overlay(fr, t, lines, dark)
            return fr
    else:
        sc, lines = fn()

        def frame(t):
            fr = sc(t)
            pixel_title(fr, t)
            parchment_overlay(fr, t, lines)
            return fr
    return frame


if __name__ == '__main__':
    name = sys.argv[1]; mode = sys.argv[2] if len(sys.argv) > 2 else 'video'
    frame = build(name)
    if mode == 'stills':
        ts = [1.5, 9.0, 11.2, 13.5, 20.0]
        last = 0
        for tt in ts:
            # advance stateful sims roughly
            for k in np.arange(last, tt, 1 / FPS):
                if name in ('cola', 'coffee') and k > 9.5:
                    frame(k)
            last = tt
            frame(tt).convert('RGB').resize((960, 540)).save(f'/tmp/v2_{name}_{tt}.png')
    else:
        encode(frame, f'audio2/{name}.wav', f'out2/{NAMES[name]}.mp4', dur=DUR)
