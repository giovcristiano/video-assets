"""Pixel-art toolkit: paint at 4x with shading, then pixelate + quantise + outline. Sprites, set pieces and per-frame FX."""
import math, random
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from common import FONTS
import v3  # noqa (registers pixel fonts)

PW, PH, S = 480, 270, 4
OUT = (40, 26, 32)


def lt(c, k=1.2): return tuple(min(255, int(v * k)) for v in c[:3])
def dk(c, k=0.8): return tuple(int(v * k) for v in c[:3])
def mix(a, b, k): return tuple(int(a[i] * (1 - k) + b[i] * k) for i in range(3))


@lru_cache(None)
def pf(size): return ImageFont.truetype(FONTS['pix'], size)


def comp(dst, src, xy):
    x, y = int(xy[0]), int(xy[1]); sx0, sy0 = max(0, -x), max(0, -y)
    sx1, sy1 = min(src.width, dst.width - x), min(src.height, dst.height - y)
    if sx1 <= sx0 or sy1 <= sy0: return
    dst.alpha_composite(src.crop((sx0, sy0, sx1, sy1)), (x + sx0, y + sy0))


class P:
    def __init__(s, bg=None):
        s.im = Image.new('RGBA', (PW * S, PH * S), tuple(bg) + (255,) if bg else (0, 0, 0, 0)); s.d = ImageDraw.Draw(s.im); s._ov = None
    def _b(s, b): return [int(round(v * S)) for v in b]
    def _do(s, fn, c):
        if s._ov is None and c is not None and len(c) == 4 and c[3] < 255:
            ov = Image.new('RGBA', s.im.size, (0, 0, 0, 0)); fn(ImageDraw.Draw(ov)); s.im.alpha_composite(ov)
        else: fn(s._ov or s.d)
    def begin(s): s._layer = Image.new('RGBA', s.im.size, (0, 0, 0, 0)); s._ov = ImageDraw.Draw(s._layer)
    def end(s): s.im.alpha_composite(s._layer); s._ov = None
    def r(s, x0, y0, x1, y1, c, rad=0):
        if x1 <= x0 or y1 <= y0: return
        if rad: s._do(lambda d: d.rounded_rectangle(s._b((x0, y0, x1, y1)), radius=max(1, int(min(rad, (x1 - x0) / 2, (y1 - y0) / 2) * S)), fill=c), c)
        else: s._do(lambda d: d.rectangle(s._b((x0, y0, x1, y1)), fill=c), c)
    def e(s, x0, y0, x1, y1, c):
        if x1 > x0 and y1 > y0: s._do(lambda d: d.ellipse(s._b((x0, y0, x1, y1)), fill=c), c)
    def ch(s, x0, y0, x1, y1, a0, a1, c):
        if x1 > x0 and y1 > y0: s._do(lambda d: d.chord(s._b((x0, y0, x1, y1)), a0, a1, fill=c), c)
    def arc(s, x0, y0, x1, y1, a0, a1, c, w=1):
        if x1 > x0 and y1 > y0: s._do(lambda d: d.arc(s._b((x0, y0, x1, y1)), a0, a1, fill=c, width=max(1, int(w * S))), c)
    def poly(s, pts, c): s._do(lambda d: d.polygon([(x * S, y * S) for x, y in pts], fill=c), c)
    def ln(s, pts, c, w=1): s._do(lambda d: d.line([(x * S, y * S) for x, y in pts], fill=c, width=max(1, int(w * S))), c)
    def txt(s, x, y, text, size, c, anchor='la'): s.d.text((x * S, y * S), text, font=pf(int(size * S)), fill=c, anchor=anchor)
    def grad(s, x0, y0, x1, y1, c0, c1, horiz=False):
        w, h = int((x1 - x0) * S), int((y1 - y0) * S)
        if w <= 0 or h <= 0: return
        t = np.linspace(0, 1, w if horiz else h)[:, None]
        arr = (np.array(c0[:3])[None] * (1 - t) + np.array(c1[:3])[None] * t).astype(np.uint8)
        arr = np.repeat(arr[None], h, 0) if horiz else np.repeat(arr[:, None], w, 1)
        s.im.paste(Image.fromarray(arr, 'RGB'), (int(x0 * S), int(y0 * S)))
    def glow(s, cx, cy, rx, ry, c, peak=80):
        w, h = max(2, int(rx * 2)), max(2, int(ry * 2))
        y, x = np.mgrid[0:h, 0:w]; d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
        g = Image.new('RGBA', (w, h), tuple(c) + (0,)); g.putalpha(Image.fromarray((np.clip(1 - d, 0, 1) ** 1.6 * peak).astype(np.uint8), 'L'))
        comp(s.im, g.resize((w * S, h * S), Image.BILINEAR), ((cx - rx) * S, (cy - ry) * S))
    def ball(s, x0, y0, x1, y1, c):
        w, h = x1 - x0, y1 - y0
        s.e(x0, y0, x1, y1, dk(c, .76)); s.e(x0, y0, x1 - w * .1, y1 - h * .12, c); s.e(x0 + w * .16, y0 + h * .12, x0 + w * .5, y0 + h * .42, lt(c, 1.14))
    def cyl(s, pts, c, hl=0.27):
        xs = [x for x, _ in pts]; ys = [y for _, y in pts]; x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
        w, h = max(2, int((x1 - x0) * S)), max(2, int((y1 - y0) * S)); u = np.linspace(0, 1, w)
        sh = 0.70 + 0.40 * np.sin(np.pi * u) ** 0.8 - 0.14 * u + 0.20 * np.exp(-((u - hl) / 0.07) ** 2)
        arr = np.clip(np.array(c[:3])[None] * sh[:, None], 0, 255).astype(np.uint8)
        img = Image.fromarray(np.repeat(arr[None], h, 0), 'RGB').convert('RGBA')
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).polygon([((x - x0) * S, (y - y0) * S) for x, y in pts], fill=255)
        img.putalpha(m); comp(s.im, img, (x0 * S, y0 * S))


class L:
    """Local frame: origin at (cx, base y), y points UP, scaled by k."""
    def __init__(s, p, cx, by, k=1): s.p, s.cx, s.by, s.k = p, cx, by, k
    def X(s, x): return s.cx + x * s.k
    def Y(s, y): return s.by - y * s.k
    def r(s, x0, y0, x1, y1, c, rad=0): s.p.r(s.X(x0), s.Y(y1), s.X(x1), s.Y(y0), c, rad * s.k)
    def e(s, x0, y0, x1, y1, c): s.p.e(s.X(x0), s.Y(y1), s.X(x1), s.Y(y0), c)
    def ball(s, x0, y0, x1, y1, c): s.p.ball(s.X(x0), s.Y(y1), s.X(x1), s.Y(y0), c)
    def ch(s, x0, y0, x1, y1, a0, a1, c): s.p.ch(s.X(x0), s.Y(y1), s.X(x1), s.Y(y0), a0, a1, c)
    def arc(s, x0, y0, x1, y1, a0, a1, c, w=1): s.p.arc(s.X(x0), s.Y(y1), s.X(x1), s.Y(y0), a0, a1, c, w * s.k)
    def poly(s, pts, c): s.p.poly([(s.X(x), s.Y(y)) for x, y in pts], c)
    def ln(s, pts, c, w=1): s.p.ln([(s.X(x), s.Y(y)) for x, y in pts], c, w * s.k)
    def cyl(s, pts, c): s.p.cyl([(s.X(x), s.Y(y)) for x, y in pts], c)


def pixelate(im, colors=64):
    n = im.convert('RGB').resize((PW, PH), Image.BOX)
    return n.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGBA')


def pix_sprite(im, colors=48, outline=OUT):
    n = im.resize((PW, PH), Image.BOX)
    a = n.getchannel('A').point(lambda v: 255 if v > 110 else 0)
    spr = n.convert('RGB').quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGBA'); spr.putalpha(a)
    if outline:
        o = Image.new('RGBA', (PW, PH), tuple(outline) + (255,)); o.putalpha(a.filter(ImageFilter.MaxFilter(3))); o.alpha_composite(spr); spr = o
    return spr


# ------------------------------------------------------------------ set pieces
def sky_city(p, rect, seed=5, top=(14, 18, 44), bot=(46, 40, 90)):
    x0, y0, x1, y1 = rect; p.grad(x0, y0, x1, y1, top, bot); r = random.Random(seed)
    for layer, (shade, hmin, hmax) in enumerate([((34, 34, 66), .45, .85), ((16, 18, 34), .25, .65)]):
        x = x0
        while x < x1:
            bw = r.randint(12, 28); bh = int((y1 - y0) * r.uniform(hmin, hmax)); xe = min(x1, x + bw)
            p.r(x, y1 - bh, xe, y1, shade)
            if layer:
                for wy in range(int(y1 - bh) + 4, int(y1) - 3, 6):
                    for wx in range(int(x) + 3, int(xe) - 3, 5):
                        if r.random() < .4: p.r(wx, wy, wx + 2, wy + 3, r.choice([(250, 210, 120)] * 3 + [(255, 150, 160), (150, 220, 235)]))
            x += bw + r.randint(1, 4)


def sky_sunset(p, rect, seed=5, roofs=True):
    x0, y0, x1, y1 = rect; h = y1 - y0; m = y0 + h * .5
    p.grad(x0, y0, x1, m, (126, 110, 186), (250, 160, 140)); p.grad(x0, m, x1, y1, (250, 160, 140), (255, 220, 152))
    sx = x0 + (x1 - x0) * .64; p.e(sx, y0 + h * .46, sx + h * .36, y0 + h * .82, (255, 244, 200))
    if roofs:
        r = random.Random(seed); x = x0
        while x < x1:
            bw = r.randint(22, 44); bh = int(h * r.uniform(.15, .4)); xe = min(x1, x + bw); c = (150 + r.randint(-10, 10), 108, 124)
            p.r(x, y1 - bh, xe, y1, c); p.poly([(x, y1 - bh), ((x + xe) / 2, y1 - bh - 8), (xe, y1 - bh)], dk(c, .82)); p.r(x + 5, y1 - bh + 5, x + 9, y1 - bh + 10, (255, 226, 160)); x += bw + 2


def sky_snow(p, rect, seed=9):
    x0, y0, x1, y1 = rect; p.grad(x0, y0, x1, y1, (22, 30, 62), (54, 70, 110)); r = random.Random(seed)
    p.e(x1 - 30, y0 + 8, x1 - 12, y0 + 26, (236, 236, 250))
    x = x0 + 4
    while x < x1:
        hgt = r.randint(int((y1 - y0) * .3), int((y1 - y0) * .6)); w = hgt * .36
        p.poly([(x - w, y1 - 8), (x, y1 - 8 - hgt), (x + w, y1 - 8)], (24, 40, 54)); p.poly([(x - w * .5, y1 - 8 - hgt * .5), (x, y1 - 8 - hgt), (x + w * .5, y1 - 8 - hgt * .5)], (220, 228, 240)); x += r.randint(16, 26)
    p.r(x0, y1 - 10, x1, y1, (226, 232, 244))


def sky_day(p, rect, seed=4):
    x0, y0, x1, y1 = rect; p.grad(x0, y0, x1, y1, (112, 176, 238), (206, 232, 250)); r = random.Random(seed)
    for _ in range(4):
        x, y = r.uniform(x0, x1 - 40), r.uniform(y0 + 6, y0 + (y1 - y0) * .5)
        for dx, w in ((0, 22), (12, 28), (28, 20)): p.e(x + dx, y - w * .22, x + dx + w, y + w * .22, (250, 252, 255))
    p.e(x0 - 40, y1 - 26, x0 + (x1 - x0) * .6, y1 + 30, (120, 190, 110)); p.e(x0 + (x1 - x0) * .4, y1 - 18, x1 + 40, y1 + 30, (96, 170, 100))


def sky_beach(p, rect, seed=1):
    x0, y0, x1, y1 = rect; h = y1 - y0; hz = y0 + h * .62
    p.grad(x0, y0, x1, y0 + h * .35, (110, 100, 190), (250, 150, 140)); p.grad(x0, y0 + h * .35, x1, hz, (250, 150, 140), (255, 226, 150))
    sx = x0 + (x1 - x0) * .42; p.e(sx - 22, hz - 26, sx + 22, hz + 18, (255, 246, 204))
    p.grad(x0, hz, x1, y1, (82, 120, 176), (44, 84, 140))
    r = random.Random(seed)
    for i in range(26):
        y = hz + 3 + i * (y1 - hz - 4) / 26; w = r.uniform(6, 26) * (1 + i * .05)
        p.r(sx - w + r.uniform(-8, 8), y, sx + w + r.uniform(-8, 8), y + 1.2, (255, 220, 160))


SKIES = {'city': sky_city, 'sunset': sky_sunset, 'snow': sky_snow, 'day': sky_day, 'beach': sky_beach}


def clipped(p, rect, fn):
    tmp = P(); fn(tmp); box = [int(v * S) for v in rect]; p.im.paste(tmp.im.crop(box), (box[0], box[1]))


def window(p, rect, kind, fc=(150, 110, 80), w=3, cross=True, sill=True, seed=5):
    x0, y0, x1, y1 = rect; clipped(p, rect, lambda q: SKIES[kind](q, rect, seed))
    p.r(x0 - w, y0 - w, x1 + w, y0, fc); p.r(x0 - w, y1, x1 + w, y1 + w, fc); p.r(x0 - w, y0, x0, y1, fc); p.r(x1, y0, x1 + w, y1, fc)
    p.r(x0 - w, y0 - w, x1 + w, y0 - w + 1, lt(fc, 1.2))
    if cross: p.r((x0 + x1) / 2 - 1.2, y0, (x0 + x1) / 2 + 1.2, y1, fc)
    if sill: p.r(x0 - w - 3, y1 + w, x1 + w + 3, y1 + w + 3, lt(fc, 1.15))


def tabletop(p, y, c, x0=0, x1=PW, grain=True, edge=None, seed=3):
    p.r(x0, y, x1, PH, c); p.r(x0, y, x1, y + 3, lt(c, 1.14)); p.r(x0, y + 3, x1, y + 4.5, edge or dk(c, .78))
    if grain:
        r = random.Random(seed)
        for yy in range(int(y) + 11, PH, 9): p.ln([(x0, yy), (x1, yy + r.uniform(-1.5, 1.5))], dk(c, .92), w=.8)


def cloth(p, y, c1, c2, sz=12):
    for iy, yy in enumerate(range(int(y), PH, sz)):
        for ix, xx in enumerate(range(0, PW, sz)): p.r(xx, yy, xx + sz, yy + sz, c1 if (ix + iy) % 2 else c2)
    p.r(0, y, PW, y + 2, lt(c2, 1.05))


def tilegrid(p, y0, y1, sz, c, x0=0, x1=PW):
    p.begin()
    for x in range(int(x0), int(x1) + 1, sz): p.ln([(x, y0), (x, y1)], c, w=.6)
    for y in range(int(y0), int(y1) + 1, sz): p.ln([(x0, y), (x1, y)], c, w=.6)
    p.end()


def bricks(p, rect, c, seed=2):
    x0, y0, x1, y1 = rect; p.r(x0, y0, x1, y1, dk(c, .7)); r = random.Random(seed)
    for iy, y in enumerate(range(int(y0), int(y1), 9)):
        for x in range(int(x0) - (iy % 2) * 10, int(x1), 20): p.r(x + 1, y + 1, x + 19, y + 8, (c[0] + r.randint(-12, 12), c[1] + r.randint(-8, 8), c[2] + r.randint(-6, 6)))


def planks_v(p, y1, w, c, seed=1):
    r = random.Random(seed)
    for x in range(0, PW, w): p.r(x, 0, x + w - 1, y1, (c[0] + r.randint(-5, 5), c[1] + r.randint(-4, 4), c[2])); p.r(x + w - 1, 0, x + w, y1, dk(c, .66))


def pendant(p, x, y, c=(200, 60, 50), glow=(255, 200, 120)):
    p.r(x - .7, 0, x + .7, y, (40, 40, 44)); p.poly([(x - 15, y + 12), (x + 15, y + 12), (x + 8, y), (x - 8, y)], c); p.poly([(x - 15, y + 12), (x - 9, y + 12), (x - 4, y), (x - 8, y)], lt(c, 1.25)); p.e(x - 4, y + 9, x + 4, y + 16, (255, 240, 200))
    p.glow(x, y + 56, 120, 96, glow, 64)


def lantern(p, x, y, c=(222, 62, 50)):
    p.ln([(x, 0), (x, y)], (60, 40, 34), w=.8); p.ball(x - 12, y, x + 12, y + 28, c)
    for dy in (7, 14, 21): p.ln([(x - 11, y + dy), (x + 11, y + dy)], lt(c, 1.25), w=.6)
    p.r(x - 7, y - 2, x + 7, y + 2, (40, 28, 28), rad=1); p.r(x - 7, y + 26, x + 7, y + 30, (40, 28, 28), rad=1); p.glow(x, y + 14, 46, 40, (255, 130, 80), 80)


def plant(p, x, y, k=1, pot=(196, 110, 80)):
    r = random.Random(int(x))
    for i in range(9):
        a = -math.pi / 2 + (i - 4) * .33; ln = 18 * k * r.uniform(.7, 1.1)
        p.ln([(x, y - 12 * k), (x + math.cos(a) * ln, y - 12 * k + math.sin(a) * ln)], (70 + r.randint(0, 30), 150 + r.randint(-10, 20), 84), w=2.4 * k)
    p.poly([(x - 8 * k, y - 13 * k), (x + 8 * k, y - 13 * k), (x + 6 * k, y), (x - 6 * k, y)], pot); p.r(x - 9 * k, y - 15 * k, x + 9 * k, y - 12 * k, lt(pot, 1.12))


def shelf(p, x0, x1, y, kind='bottles', seed=1, c=(120, 80, 52)):
    p.r(x0, y, x1, y + 3, c); p.r(x0, y + 3, x1, y + 4, dk(c, .7)); r = random.Random(seed); x = x0 + 4
    PAL = [(90, 150, 120), (200, 90, 80), (230, 190, 90), (120, 140, 200), (180, 120, 200), (240, 150, 170)]
    while x < x1 - 12:
        col = r.choice(PAL)
        if kind == 'bottles':
            w = r.randint(5, 8); h = r.randint(14, 24); p.r(x, y - h, x + w, y, col, rad=1); p.r(x + w / 2 - 1.2, y - h - 5, x + w / 2 + 1.2, y - h, dk(col, .8)); p.r(x + 1, y - h + 2, x + 2, y - 3, lt(col, 1.3)); x += w + r.randint(3, 7)
        elif kind == 'jars':
            w = r.randint(9, 12); h = r.randint(12, 17); p.r(x, y - h, x + w, y, (226, 232, 236), rad=2); p.r(x + 1, y - h + 4, x + w - 1, y - 1, col, rad=1); p.r(x, y - h - 2, x + w, y - h + 1, (170, 120, 80)); x += w + 4
        elif kind == 'books':
            w = r.randint(3, 6); h = r.randint(14, 22); p.r(x, y - h, x + w, y, col); p.r(x, y - h + 3, x + w, y - h + 4, lt(col, 1.3)); x += w + (1 if r.random() < .8 else 6)
        elif kind == 'cups':
            p.r(x, y - 9, x + 9, y, (244, 240, 232), rad=1); p.r(x, y - 9, x + 9, y - 7, col); x += 14
        else:
            plant(p, x + 8, y, .6); x += 26


def bookcase(p, x0, y0, x1, y1, c=(96, 62, 44), seed=3):
    p.r(x0, y0, x1, y1, dk(c, .6)); p.r(x0, y0, x1, y0 + 3, c); p.r(x0, y0, x0 + 3, y1, c); p.r(x1 - 3, y0, x1, y1, c)
    y = y0 + 28; i = 0
    while y <= y1:
        shelf(p, x0 + 3, x1 - 3, y, 'books', seed + i, c); y += 28; i += 1


def couch(p, x0, x1, y, c=(96, 70, 120)):
    p.r(x0 + 8, y - 54, x1 - 8, y, c, rad=6); p.r(x0, y - 62, x0 + 26, y, lt(c, 1.14), rad=6); p.r(x1 - 26, y - 62, x1, y, lt(c, 1.14), rad=6); p.r(x0 + 26, y - 20, x1 - 26, y, lt(c, 1.08), rad=3)


def bottle(p, cx, by, c, k=1):
    l = L(p, cx, by, k); l.cyl([(-5, 0), (5, 0), (5, 18), (-5, 18)], c); l.poly([(-5, 18), (5, 18), (2, 24), (-2, 24)], c); l.r(-1.8, 24, 1.8, 29, (240, 240, 236))


def shadow(p, cx, y, w, a=46): p.e(cx - w, y - w * .08, cx + w, y + w * .12, (0, 0, 0, min(a, 60)))


def clock(p, cx, cy, R, ring=(150, 98, 58), face=(244, 232, 206), tick=(110, 80, 60)):
    p.e(cx - R - 6, cy - R - 6, cx + R + 6, cy + R + 6, dk(ring, .7)); p.e(cx - R - 3, cy - R - 3, cx + R + 3, cy + R + 3, ring); p.e(cx - R - 3, cy - R - 3, cx + R - 6, cy + R - 8, lt(ring, 1.12)); p.e(cx - R + 3, cy - R + 3, cx + R - 3, cy + R - 3, face)
    for k in range(12):
        a = k * math.pi / 6; x, y = cx + math.cos(a) * (R - 7), cy + math.sin(a) * (R - 7); p.r(x - 1, y - 1, x + 1, y + 1, tick)
    return (cx - R + 9, cy - R * .64, cx + R - 9, cy + R * .64)


def fireplace(p, x0, y0, x1, y1):
    p.r(x0, y0, x1, y1, (112, 104, 104)); r = random.Random(3)
    for iy, y in enumerate(range(int(y0) + 3, int(y1), 11)):
        for x in range(int(x0) + 2 + (iy % 2) * 10, int(x1) - 6, 21): p.r(x, y, min(x1 - 2, x + 18), y + 8, (138 + r.randint(-10, 10), 128, 126), rad=1)
    p.r(x0 - 8, y0 - 8, x1 + 8, y0 + 1, (96, 62, 44)); p.r(x0 - 8, y0 - 8, x1 + 8, y0 - 6, (128, 86, 60))
    ox0, ox1 = x0 + (x1 - x0) * .2, x1 - (x1 - x0) * .2; oy = y0 + (y1 - y0) * .34
    p.r(ox0, oy, ox1, y1, (26, 16, 16), rad=5); p.r(ox0 + 8, y1 - 9, ox1 - 8, y1 - 3, (96, 58, 36), rad=2); p.r(ox0 + 14, y1 - 14, ox1 - 14, y1 - 8, (116, 72, 44), rad=2)
    return int(ox0 + 12), int(y1 - 12), int(ox1 - ox0 - 24)


def board(p, rect, kind, fc=(150, 104, 60)):
    x0, y0, x1, y1 = rect; mx = (x0 + x1) / 2
    if kind == 'menu':
        for x in (x0 + 26, x1 - 26): p.r(x - .7, 0, x + .7, y0, (70, 70, 76))
        p.r(x0 - 4, y0 - 4, x1 + 4, y1 + 4, fc, rad=2); p.r(x0 - 4, y0 - 4, x1 + 4, y0 - 2.6, lt(fc, 1.25)); p.r(x0 - 1, y0 - 1, x1 + 1, y1 + 1, dk(fc, .55)); p.r(x0, y0, x1, y1, (24, 22, 26))
    elif kind == 'chalk':
        p.r(x0 - 5, y0 - 5, x1 + 5, y1 + 5, fc, rad=2); p.r(x0 - 5, y0 - 5, x1 + 5, y0 - 3.4, lt(fc, 1.2)); p.r(x0, y0, x1, y1, (38, 64, 50)); r = random.Random(int(x0))
        for _ in range(7):
            x, y = r.uniform(x0 + 6, x1 - 50), r.uniform(y0 + 6, y1 - 6); p.ln([(x, y), (x + r.uniform(16, 44), y + r.uniform(-2, 2))], (50, 78, 62), w=2.6)
        p.r(x0 + 10, y1 + 2.4, x0 + 24, y1 + 4.6, (244, 244, 234))
    elif kind == 'wood':
        for x in (x0 + 24, x1 - 24): p.ln([(x, 0), (x, y0)], (206, 176, 126), w=.9)
        p.r(x0 - 2.5, y0 - 2.5, x1 + 2.5, y1 + 2.5, (66, 38, 24), rad=2); n = max(3, int((y1 - y0) // 16)); hg = (y1 - y0) / n; r = random.Random(int(x0))
        for i in range(n):
            c = (156 + (i % 2) * 10, 106 + (i % 2) * 6, 62); p.r(x0, y0 + i * hg, x1, y0 + (i + 1) * hg - 1, c)
            for _ in range(3):
                gx = r.uniform(x0 + 6, x1 - 40); gy = y0 + i * hg + r.uniform(3, hg - 4); p.ln([(gx, gy), (gx + r.uniform(12, 34), gy)], dk(c, .86), w=.8)
        for (x, y) in ((x0 + 4, y0 + 4), (x1 - 4, y0 + 4), (x0 + 4, y1 - 4), (x1 - 4, y1 - 4)): p.e(x - 1.4, y - 1.4, x + 1.4, y + 1.4, (200, 200, 206))
    elif kind == 'tv':
        p.r(x0 - 5, y0 - 5, x1 + 5, y1 + 6, (16, 16, 22), rad=3); p.grad(x0, y0, x1, y1, (40, 30, 92), (98, 44, 118)); p.r(mx - 10, y1 + 6, mx + 10, y1 + 12, (30, 30, 38)); p.r(mx - 28, y1 + 11, mx + 28, y1 + 14, (30, 30, 38))
    elif kind == 'led':
        p.r(x0 - 6, y0 - 6, x1 + 6, y1 + 6, (70, 70, 78), rad=4); p.r(x0 - 6, y0 - 6, x1 + 6, y0 - 3.6, (112, 112, 122), rad=3); p.r(x0, y0, x1, y1, (18, 8, 10), rad=2)
    elif kind == 'screen':
        p.r(x0 - 5, y0 - 5, x1 + 5, y1 + 5, (64, 52, 76), rad=5); p.r(x0, y0, x1, y1, (252, 246, 250), rad=2); p.r(mx - 3, y1 + 5, mx + 3, y1 + 20, (64, 52, 76))
    elif kind == 'paper':
        p.r(x0 - 5, y0 - 5, x1 + 5, y1 + 5, fc, rad=2); p.r(x0 - 3.4, y0 - 3.4, x1 + 3.4, y1 + 3.4, lt(fc, 1.3), rad=1); p.r(x0, y0, x1, y1, (250, 244, 228))
    elif kind == 'neon':
        p.glow(mx, (y0 + y1) / 2, (x1 - x0) * .78, (y1 - y0) * .9, (255, 80, 170), 70)
        p.d.rounded_rectangle([x0 * S, y0 * S, x1 * S, y1 * S], radius=9 * S, outline=(255, 130, 204), width=int(2.2 * S)); p.d.rounded_rectangle([(x0 + .7) * S, (y0 + .7) * S, (x1 - .7) * S, (y1 - .7) * S], radius=8 * S, outline=(255, 226, 244), width=int(.7 * S))


# ------------------------------------------------------------------ food + object sprites
def plate(p, cx, by, w, k=1):
    l = L(p, cx, by, k); l.e(-w, -w * .07, w, w * .14, (248, 248, 244)); l.e(-w * .82, -w * .035, w * .82, w * .1, (226, 226, 222))


def burger(p, cx, by, k=1, double=False, flag=False, bacon=False):
    l = L(p, cx, by, k); BUN = (224, 152, 72)
    l.r(-28, 0, 28, 9, dk(BUN, .82), rad=4); l.r(-28, 3, 28, 9, BUN, rad=3); l.r(-25, 7, 25, 8.6, lt(BUN, 1.14), rad=1)
    y = 9

    def patty(y):
        l.r(-30, y, 30, y + 8, (70, 38, 26), rad=4); l.r(-28, y + 4, 28, y + 7.2, (106, 60, 38), rad=2)
        for x in (-21, -9, 5, 17): l.r(x, y + 2, x + 3, y + 3, (48, 24, 18))
        return y + 8

    def cheese(y):
        C = (250, 186, 40); l.r(-31, y, 31, y + 3, C)
        for x, dr in ((-22, 5), (-4, 7), (14, 4), (25, 6)): l.poly([(x - 5, y), (x + 5, y), (x, y - dr)], C)
        l.r(-29, y + 2, 29, y + 3, (255, 224, 116)); return y + 3
    y = cheese(patty(y))
    if double: y = cheese(patty(y))
    if bacon:
        l.ln([(x, y + 1.6 + 1.3 * math.sin(x * .55)) for x in range(-31, 32, 2)], (168, 48, 42), w=3.2); l.ln([(x, y + 2.2 + 1.3 * math.sin(x * .55)) for x in range(-31, 32, 2)], (232, 128, 104), w=1); y += 4
    l.r(-27, y, 27, y + 4, (212, 56, 46), rad=2); l.r(-24, y + 2.2, 8, y + 3.2, (242, 108, 92), rad=1); y += 4
    G = (104, 178, 64); l.poly([(-33, y + 5)] + [(x, y + .5 + 2.3 * math.sin(x * .58)) for x in range(-33, 34, 2)] + [(33, y + 5)], G); l.ln([(x, y + 3.6 + .8 * math.sin(x * .58)) for x in range(-30, 31, 2)], lt(G, 1.25), w=.8); y += 5
    l.r(-30, y - 1, 30, y + 3, dk(BUN, .82), rad=2); l.ch(-30, y - 20, 30, y + 23, 180, 360, BUN); l.ch(-25, y - 10, 8, y + 20.5, 185, 300, lt(BUN, 1.16))
    for sx, sy in ((-17, 9), (-6, 15), (6, 17), (16, 11), (0, 8), (-11, 17.5), (22, 5), (10, 6), (-22, 4)): l.e(sx - 1.5, y + sy - .8, sx + 1.5, y + sy + .8, (254, 240, 204))
    if flag: l.ln([(2, y + 20), (2, y + 36)], (214, 180, 130), w=.8); l.poly([(2, y + 36), (2, y + 29), (12, y + 32.5)], (226, 60, 60))


def fries(p, cx, by, k=1):
    l = L(p, cx, by, k); r = random.Random(7)
    for i in range(10):
        x = -15 + i * 3.1 + r.uniform(-.6, .6); h = 36 + r.uniform(0, 14); t = r.uniform(-3, 3)
        l.poly([(x, 14), (x + 3.2, 14), (x + 3.2 + t, h), (x + t, h)], (244, 200, 80)); l.poly([(x + .3, 14), (x + 1.3, 14), (x + 1.3 + t, h), (x + .3 + t, h)], (255, 232, 144))
    l.cyl([(-13, 0), (13, 0), (17, 27), (-17, 27)], (212, 54, 46))
    l.poly([(-17, 27), (17, 27), (16.3, 22.6), (-16.3, 22.6)], (176, 38, 34)); l.e(-5.4, 6, 5.4, 17, (252, 238, 210)); l.e(-2.6, 9, 2.6, 14, (244, 200, 80))


def shake(p, cx, by, k=1, col=(246, 172, 192)):
    l = L(p, cx, by, k); l.ln([(4, 44), (11, 66)], (240, 84, 96), w=2.6); l.ln([(5.2, 48), (7.4, 55)], (255, 255, 255), w=1)
    l.r(-8, 0, 8, 2.4, (214, 224, 232), rad=1); l.r(-2, 2, 2, 7, (214, 224, 232)); l.cyl([(-9.5, 7), (9.5, 7), (13.5, 43), (-13.5, 43)], col)
    l.ball(-12, 40, 1, 51, (252, 248, 240)); l.ball(-2, 40, 12, 52, (252, 248, 240)); l.ball(-6.5, 46, 6.5, 58, (255, 252, 248)); l.ball(-3, 56, 4, 63, (214, 40, 52)); l.r(-10, 12, -8.4, 38, (255, 255, 255), rad=1)


def sodacup(p, cx, by, k=1, c=(60, 150, 172)):
    l = L(p, cx, by, k); l.ln([(2, 36), (7, 56)], (250, 250, 250), w=2.4); l.ln([(3, 41), (5, 49)], (240, 100, 110), w=2.4)
    l.cyl([(-9, 0), (9, 0), (12.5, 34), (-12.5, 34)], c); l.cyl([(-10.4, 13), (10.4, 13), (11, 19), (-11, 19)], (250, 244, 232)); l.r(-13.6, 33, 13.6, 37, (246, 246, 248), rad=1.4); l.r(-10, 36.6, 10, 39, (228, 228, 234), rad=1)


def pizza(p, cx, by, k=1):
    l = L(p, cx, by, k); l.e(-40, -1, 40, 23, (192, 124, 56)); l.e(-40, 2, 40, 26, (228, 160, 80)); l.e(-35, 6.4, 35, 24.4, (248, 200, 88)); l.e(-33, 9, 29, 23, (253, 218, 116))
    for a in range(0, 180, 45):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a)); l.ln([(-34 * ca, 15.4 - 8.6 * sa), (34 * ca, 15.4 + 8.6 * sa)], (224, 164, 66), w=.7)
    for x, y in ((-20, 14), (-8, 19.5), (6, 12), (18, 18), (-2, 9.6), (24, 12.4), (-26, 18.6), (8, 21)):
        l.e(x - 4.4, y - 2.2, x + 4.4, y + 2.6, (186, 42, 34)); l.e(x - 3, y - .4, x + 1.4, y + 1.8, (222, 74, 58))
    for x, y in ((-12, 12), (14, 15), (0, 18)): l.e(x - 2, y - 1, x + 2, y + 1.2, (70, 150, 70))


def ramen(p, cx, by, k=1):
    l = L(p, cx, by, k); l.ln([(34, 54), (8, 30)], (206, 170, 120), w=1.7); l.ln([(38, 51), (12, 28)], (206, 170, 120), w=1.7)
    l.r(-14, -2.4, 14, 1, (136, 28, 30), rad=1); l.cyl([(-21, 0), (21, 0), (36, 27), (-36, 27)], (198, 44, 44))
    for x in range(-27, 28, 9): l.r(x - 2, 17, x + 2, 19.4, (246, 216, 172))
    l.e(-36, 20, 36, 34, (240, 230, 214)); l.e(-33, 22, 33, 32.6, (228, 150, 64)); l.e(-30, 24, 10, 31.4, (238, 170, 80))
    for i in range(8): l.arc(-28 + i * 4, 23 + (i % 2), -8 + i * 4, 31 + (i % 2), 190, 340, (254, 230, 150), w=.9)
    for x in (-24, -10): l.e(x, 25, x + 13, 33, (254, 252, 246)); l.e(x + 3.6, 27.2, x + 9.4, 31, (250, 172, 44))
    l.e(2, 24, 17, 31.6, (212, 146, 126)); l.e(5, 25.6, 14, 30, (240, 196, 180)); l.poly([(15, 27), (29, 29), (27, 45), (13, 43)], (32, 56, 40)); l.poly([(15, 27), (18, 27.4), (16, 43.4), (13, 43)], (52, 82, 60))
    for x, y in ((-4, 30.6), (-14, 23.6), (20, 24.6), (8, 22.8)): l.r(x, y, x + 2.6, y + 1.5, (110, 204, 90))


def mug(p, cx, by, k=1, body=(240, 230, 214), liquid=(112, 64, 42), band=(214, 88, 78), top='mallow', saucer=False):
    l = L(p, cx, by, k)
    if saucer: l.e(-28, -4.4, 28, 6, dk(body, .84)); l.e(-23, -2.4, 23, 5, body)
    l.arc(9, 6, 31, 27, -92, 92, dk(body, .86), w=4.2); l.cyl([(-16, 0), (16, 0), (17.6, 30), (-17.6, 30)], body)
    if band:
        l.cyl([(-16.5, 9), (16.5, 9), (17, 18), (-17, 18)], band); W = (255, 250, 244); l.e(-4.4, 12.6, .2, 16.4, W); l.e(-.2, 12.6, 4.4, 16.4, W); l.poly([(-4.2, 14.2), (4.2, 14.2), (0, 10.2)], W)
    l.e(-17.6, 25, 17.6, 35, lt(body, 1.05)); l.e(-15.4, 26.6, 15.4, 33.6, liquid); l.e(-11, 28.8, 1, 32.2, lt(liquid, 1.22))
    if top == 'mallow':
        for x, y, c in ((-8, 30, (254, 250, 246)), (1, 31.6, (250, 220, 228)), (8.4, 29.6, (254, 250, 246)), (-1.6, 27.8, (250, 220, 228))): l.r(x - 3.6, y - 2, x + 3.6, y + 3.2, dk(c, .9), rad=1.4); l.r(x - 3.6, y - .4, x + 3.6, y + 3.2, c, rad=1.4)
    elif top == 'latte':
        l.e(-8, 27.8, 8, 32.8, (238, 208, 172)); l.e(-3.4, 29.2, 3.4, 31.6, liquid); l.poly([(-3, 30.4), (3, 30.4), (0, 27.6)], (238, 208, 172))


def iced(p, cx, by, k=1, liq=(120, 72, 42), milk=(228, 198, 162)):
    l = L(p, cx, by, k); l.ln([(5, 40), (10, 62)], (90, 170, 150), w=2.8)
    l.cyl([(-12, 0), (12, 0), (15, 46), (-15, 46)], (212, 226, 234)); l.cyl([(-10.6, 1.8), (10.6, 1.8), (13, 38), (-13, 38)], liq); l.cyl([(-12.2, 27), (12.2, 27), (13, 38), (-13, 38)], mix(liq, milk, .7)); l.cyl([(-11.8, 22), (11.8, 22), (12.2, 27), (-12.2, 27)], mix(liq, milk, .35))
    for x, y in ((-8, 28), (2, 31), (-3, 18), (5, 21), (-7, 9)): l.r(x, y, x + 8, y + 7, (236, 242, 246), rad=1.6); l.r(x + 1, y + 4.4, x + 4, y + 6, (255, 255, 255), rad=.6)
    l.r(-12.4, 6, -10.6, 40, (255, 255, 255), rad=1); l.e(-15, 43.4, 15, 48.6, (232, 240, 246))


def boba(p, cx, by, k=1, tea=(228, 188, 150)):
    l = L(p, cx, by, k); l.ln([(3, 40), (9, 66)], (240, 120, 152), w=4)
    l.cyl([(-11, 0), (11, 0), (15, 44), (-15, 44)], (220, 232, 240)); l.cyl([(-9.8, 1.6), (9.8, 1.6), (13.4, 39), (-13.4, 39)], tea); r = random.Random(4)
    for i in range(17):
        x, y = r.uniform(-8.4, 8.4), r.uniform(3.4, 13.4); l.e(x - 2.1, y - 2.1, x + 2.1, y + 2.1, (58, 34, 30)); l.e(x - 1.3, y + .2, x - .1, y + 1.3, (126, 90, 76))
    l.ch(-15, 35, 15, 55, 180, 360, (234, 242, 246)); l.r(-16.4, 43, 16.4, 46, (252, 252, 254), rad=1.2); l.r(-12, 6, -10.2, 37, (255, 255, 255), rad=1); l.e(-5, 22, 5, 30, lt(tea, 1.08))


def sushi(p, cx, by, k=1):
    l = L(p, cx, by, k); W = (150, 100, 60); l.r(-40, -4, -32, 1, dk(W, .78)); l.r(32, -4, 40, 1, dk(W, .78)); l.r(-45, 0, 45, 5.4, W, rad=1); l.r(-45, 4, 45, 5.4, lt(W, 1.2), rad=1)
    for x, top in ((-36, (246, 132, 88)), (-18, (228, 66, 70)), (0, (250, 204, 84))):
        l.r(x, 5.4, x + 15, 12.4, (252, 250, 242), rad=3); l.r(x - 1, 10.4, x + 16, 16.6, top, rad=3)
        for sx in (3, 8, 13): l.ln([(x + sx - 2, 11), (x + sx, 16)], lt(top, 1.24), w=.8)
    l.r(4.6, 5.4, 9.4, 16.6, (32, 48, 38))
    for x in (21, 33): l.cyl([(x, 5.4), (x + 10.6, 5.4), (x + 10.6, 13.6), (x, 13.6)], (36, 54, 42)); l.e(x, 10.4, x + 10.6, 16.8, (252, 250, 242)); l.e(x + 3, 12, x + 7.6, 15.2, (240, 112, 82))
    l.e(-8, -12, 8, -5, (40, 34, 40)); l.e(-6, -10.6, 6, -6.4, (90, 44, 24)); l.ln([(16, -11), (46, -6)], (206, 170, 120), w=1.3); l.ln([(16, -8.4), (46, -3.4)], (206, 170, 120), w=1.3)


def tacos(p, cx, by, k=1):
    l = L(p, cx, by, k); SH = (242, 190, 86); l.r(-42, 0, 42, 4.4, (150, 100, 60), rad=1); l.r(-42, 3.2, 42, 4.4, (184, 130, 84), rad=1)
    for x in (-26, 0, 26):
        l.ch(x - 13, 9, x + 13, 37, 0, 180, dk(SH, .8)); l.r(x - 11, 18, x + 11, 24, (118, 68, 42), rad=1)
        for dx in (-8, -3, 2, 7): l.ball(x + dx - 4, 21, x + dx + 4, 30.4, (108, 180, 68))
        for dx in (-6, 1, 6.4): l.e(x + dx - 2.1, 25, x + dx + 2.1, 29.4, (228, 68, 54))
        for dx in (-9.4, -1, 4, 9): l.ln([(x + dx, 22), (x + dx + 1.6, 29.6)], (252, 218, 96), w=1.1)
        l.ln([(x - 8, 27), (x - 3, 29.4), (x + 2, 27), (x + 7, 29.4)], (252, 250, 244), w=.9)
        l.ch(x - 13, 4.2, x + 13, 32.2, 0, 180, SH); l.arc(x - 12, 5.4, x + 12, 31, 100, 172, lt(SH, 1.16), w=1.4)
        for dx, dy in ((-6, 12), (3, 9), (7.4, 14), (-1.6, 15.4)): l.e(x + dx - .8, dy - .6, x + dx + .8, dy + .6, dk(SH, .78))
    l.ch(34, -13, 50, 3, 180, 360, (112, 186, 78)); l.ch(36, -11, 48, 1, 180, 360, (206, 236, 150)); l.e(-52, -12, -34, -3, (236, 230, 220)); l.e(-50, -10.4, -36, -5, (204, 52, 40))


def donut(p, cx, by, k=1, glaze=(246, 150, 182), seed=1):
    l = L(p, cx, by, k); D = (216, 152, 84); r = random.Random(seed)
    l.e(-17, 0, 17, 15, dk(D, .8)); l.e(-17, 2, 17, 17, D); l.e(-15.6, 5, 15.6, 18, glaze)
    for x in (-11, -4, 3, 10): l.e(x - 3, 3.4, x + 3, 8, glaze)
    l.e(-5.6, 10, 5.6, 14.6, dk(glaze, .72)); l.e(-4, 10, 4, 12.6, dk(D, .58)); l.e(-11, 13.4, -4, 16.2, lt(glaze, 1.12))
    for i in range(13):
        a = r.uniform(0, 6.28); rr = r.uniform(.58, .9); x, y = math.cos(a) * 13 * rr, 11.6 + math.sin(a) * 5.2 * rr
        l.ln([(x - 1, y - .4), (x + 1, y + .4)], r.choice([(255, 255, 255), (250, 222, 90), (120, 200, 232), (250, 110, 110), (140, 222, 140)]), w=.9)


def pancakes(p, cx, by, k=1):
    l = L(p, cx, by, k); C = (234, 172, 92); plate(p, cx, by, 34 * k)
    for i in range(4):
        y = 1 + i * 6.4; x = (-1.5, 1, -.5, 1.4)[i]; l.e(x - 25, y, x + 25, y + 12, dk(C, .76)); l.e(x - 25, y + 3, x + 25, y + 15, C); l.e(x - 22, y + 5, x + 20, y + 13.6, lt(C, 1.1))
    SY = (148, 76, 28); l.e(-17, 24, 17, 34.6, SY)
    for x, d in ((-20, 12), (-8, 18), (9, 9), (21, 15)): l.r(x - 2.4, 29 - d, x + 2.4, 30, SY, rad=2)
    l.e(-12, 28, 2, 32.6, lt(SY, 1.4)); l.r(-6, 30, 6, 36.4, (246, 220, 110), rad=1.5); l.r(-6, 33.2, 6, 36.4, (255, 242, 166), rad=1.2)
    for x, y in ((-14, 33), (13, 32), (17.4, 27)): l.ball(x - 3, y - 3, x + 3, y + 3, (72, 84, 168))
    for x, y in ((-19, 28.4), (9.6, 36.6)): l.ball(x - 3.4, y - 3, x + 3.4, y + 3.8, (222, 52, 62))


def sundae(p, cx, by, k=1):
    l = L(p, cx, by, k); G = (214, 228, 238); l.r(-9, 0, 9, 2.4, G, rad=1); l.r(-1.6, 2, 1.6, 10, G); l.ln([(8, 44), (17, 62)], (228, 172, 92), w=3.2)
    l.cyl([(-6, 10), (6, 10), (18, 31), (-18, 31)], G); l.ball(-16.4, 26, -1, 42, (252, 238, 204)); l.ball(1, 26, 16.4, 42, (246, 162, 184)); l.ball(-8, 35, 8, 52, (122, 74, 50))
    l.poly([(-6.4, 50), (6.4, 50), (8, 43.6), (3.4, 45.4), (0, 41.4), (-3.4, 45.4), (-8, 43.6)], (88, 46, 28)); l.ball(-3.2, 50.4, 3.4, 57, (216, 40, 52)); l.ln([(0, 56.6), (3, 62)], (120, 40, 40), w=.7)
    for x, y, c in ((-11, 38, (250, 222, 90)), (10, 37, (120, 200, 232)), (-4, 46, (250, 250, 250)), (5, 47, (250, 222, 90))): l.ln([(x - 1, y), (x + 1, y + .8)], c, w=.9)


def popcorn(p, cx, by, k=1):
    l = L(p, cx, by, k); r = random.Random(3)
    for i in range(30):
        x = r.uniform(-17, 17); y = 38 + r.uniform(0, 15) * (1 - abs(x) / 23); l.ball(x - 4.6, y - 4, x + 4.6, y + 4.8, r.choice([(254, 246, 216), (250, 232, 168), (255, 252, 236)]))
    l.cyl([(-13, 0), (13, 0), (19, 40), (-19, 40)], (248, 242, 234))
    for i in range(-2, 3): xb, xt = i * 5.6, i * 8.2; l.poly([(xb - 1.5, 0), (xb + 1.5, 0), (xt + 2.1, 40), (xt - 2.1, 40)], (208, 50, 46))
    l.poly([(-19, 40), (19, 40), (18.4, 36), (-18.4, 36)], (252, 248, 242))


def cookies(p, cx, by, k=1):
    l = L(p, cx, by, k); plate(p, cx, by, 27 * k)
    for x, y in ((-10, 3), (9, 3), (-1, 9)):
        l.e(x - 10.6, y - 1, x + 10.6, y + 7.4, (168, 108, 58)); l.e(x - 10.6, y + .4, x + 10.6, y + 9, (208, 148, 86)); l.e(x - 8, y + 4, x + 2, y + 8, (224, 168, 104))
        for dx, dy in ((-5, 5), (2, 6.4), (5.4, 3.4), (-1, 3), (-7, 2.6)): l.e(x + dx - 1.5, y + dy - 1.1, x + dx + 1.5, y + dy + 1.1, (82, 48, 30))


def milk(p, cx, by, k=1, col=(252, 252, 248)):
    l = L(p, cx, by, k); l.cyl([(-9, 0), (9, 0), (11.4, 34), (-11.4, 34)], (214, 228, 236)); l.cyl([(-8, 1.6), (8, 1.6), (9.8, 28), (-9.8, 28)], col); l.e(-9.8, 26, 9.8, 30, lt(col, 1.04)); l.r(-8.6, 4, -7, 30, (255, 255, 255), rad=1)


def smore(p, cx, by, k=1):
    l = L(p, cx, by, k); G = (208, 152, 86); l.r(-14, 0, 14, 4, G, rad=1); l.r(-13, 4, 13, 8, (82, 46, 28), rad=1); l.poly([(-13, 6), (-10, 6), (-11.6, 0.6)], (82, 46, 28)); l.poly([(6, 6), (10, 6), (8, 1.6)], (82, 46, 28))
    l.r(-12, 8, 12, 17.4, (252, 246, 234), rad=4); l.r(-12, 13.6, 12, 17.4, (228, 180, 122), rad=2.4); l.poly([(-15, 17), (13, 19.4), (13, 23.4), (-15, 21)], G)
    for x in (-9, -3, 3, 9): l.e(x - .7, 1.4, x + .7, 2.8, dk(G, .7)); l.e(x - .7, 19.6 + x * .08, x + .7, 21 + x * .08, dk(G, .7))


def cake(p, cx, by, k=1):
    l = L(p, cx, by, k); plate(p, cx, by, 31 * k); SP = (246, 214, 142); F = (250, 176, 196)
    l.poly([(-19, 2), (20, 2), (20, 26), (-19, 26)], SP); l.r(-19, 8.6, 20, 11.6, (254, 250, 244)); l.r(-19, 16.6, 20, 19.6, (254, 250, 244)); l.r(-19, 9.6, 20, 10.6, (232, 90, 100)); l.r(-19, 17.6, 20, 18.6, (232, 90, 100))
    l.poly([(-19, 26), (20, 26), (13, 35), (-26, 35)], lt(F, 1.04)); l.poly([(-19, 26.4), (20, 26.4), (20, 23), (16, 21), (12, 24), (6, 21), (0, 24), (-6, 21), (-12, 24), (-19, 21)], F)
    l.poly([(-19, 2), (-19, 26), (-26, 35), (-26, 11)], dk(SP, .86)); l.poly([(-19, 21), (-19, 26), (-26, 35), (-26, 30)], dk(F, .88))
    l.ball(-9, 31, 2, 42, (222, 44, 58)); l.poly([(-6, 41), (-3.6, 45.4), (-1, 41.6)], (92, 164, 82)); l.ln([(28, 0), (48, 4)], (204, 208, 214), w=1.5); l.r(46, 2.4, 54, 5.4, (204, 208, 214), rad=1)


def steamer(p, cx, by, k=1):
    l = L(p, cx, by, k); B = (216, 174, 112); l.e(27, 1, 61, 14, dk(B, .78)); l.e(29, 3.4, 59, 13, B); l.e(40.6, 7.4, 47.4, 10.6, dk(B, .6))
    l.cyl([(-28, 0), (28, 0), (28, 17), (-28, 17)], B); l.r(-28, 3, 28, 5, dk(B, .72)); l.r(-28, 11, 28, 13, dk(B, .72)); l.e(-28, 10, 28, 24, dk(B, .84)); l.e(-25, 12, 25, 22.4, (238, 228, 202))
    for x, y in ((-13, 15), (0, 13.6), (13, 15), (-6.4, 19), (7, 19)):
        l.ball(x - 7, y - 2, x + 7, y + 7.4, (252, 248, 238)); l.ln([(x - 3, y + 5), (x, y + 7), (x + 3, y + 5)], (212, 204, 188), w=.7)
    l.e(-56, -4, -38, 4, (236, 230, 220)); l.e(-54, -2.4, -40, 2.6, (70, 40, 26))


def teapot(p, cx, by, k=1, c=(118, 160, 172)):
    l = L(p, cx, by, k); l.poly([(-14, 9), (-31, 22), (-27.6, 25.4), (-11, 16)], c); l.arc(7, 5, 29, 27, -84, 84, dk(c, .78), w=3.6)
    l.ball(-18, 0, 18, 28, c); l.r(-12, -.6, 12, 2, dk(c, .68), rad=1); l.e(-9.4, 24.6, 9.4, 31, dk(c, .84)); l.ball(-3, 29, 3.2, 35.4, lt(c, 1.1))


def teacup(p, cx, by, k=1, c=(242, 234, 222), tea=(190, 110, 50)):
    l = L(p, cx, by, k); l.e(-17, -4, 17, 4, dk(c, .86)); l.e(-13, -2.6, 13, 2.6, c); l.arc(7, 2, 19, 13, -90, 90, dk(c, .9), w=2.6)
    l.ch(-11, -2, 11, 22, 0, 180, c); l.e(-11, 7, 11, 13, lt(c, 1.05)); l.e(-9.4, 8, 9.4, 12, tea)


def book(p, cx, by, k=1, c=(152, 60, 62)):
    l = L(p, cx, by, k); l.poly([(-27, 0), (27, 0), (29, 4), (-29, 4)], c); l.poly([(-26, 3), (0, 1), (0, 9.6), (-25, 11)], (250, 242, 222)); l.poly([(26, 3), (0, 1), (0, 9.6), (25, 11)], (236, 228, 206))
    for i in range(3): l.ln([(-22, 5.4 + i * 1.7), (-4, 3.8 + i * 1.7)], (170, 160, 150), w=.5); l.ln([(22, 5.4 + i * 1.7), (4, 3.8 + i * 1.7)], (170, 160, 150), w=.5)


def cereal(p, cx, by, k=1):
    l = L(p, cx, by, k); B = (88, 150, 222); l.ln([(12, 20), (36, 38)], (204, 208, 216), w=1.8); l.ch(-24, -2, 24, 40, 0, 180, B); l.arc(-21, 1, 21, 37, 100, 168, lt(B, 1.3), w=1.6); l.r(-8, -2.6, 8, 1, dk(B, .72), rad=1)
    l.e(-24, 14, 24, 24, lt(B, 1.16)); l.e(-21, 15.6, 21, 23, (252, 252, 246)); r = random.Random(2)
    for i in range(17):
        x = r.uniform(-16, 16); y = 19.2 + r.uniform(-2.2, 2.2) * (1 - abs(x) / 20); col = r.choice([(240, 90, 90), (250, 190, 60), (120, 200, 110), (150, 120, 230), (250, 140, 60)])
        l.e(x - 2.7, y - 1.7, x + 2.7, y + 1.7, col); l.e(x - .9, y - .5, x + .9, y + .5, (252, 252, 246))


def croissant(p, cx, by, k=1):
    l = L(p, cx, by, k); C = (228, 162, 78)
    for dx, w, h in ((-20, 11, 9), (-11.4, 13, 13), (0, 16, 16.4), (11.4, 13, 13), (20, 11, 9)): l.ball(dx - w / 2, 0, dx + w / 2, h, C)
    for dx in (-15.6, -5.8, 5.8, 15.6): l.ln([(dx, 2), (dx + (1 if dx < 0 else -1), 11)], dk(C, .72), w=.9)


def controller(p, cx, by, k=1, c=(238, 238, 246)):
    l = L(p, cx, by, k); l.ball(-31, 0, -8, 23, c); l.ball(8, 0, 31, 23, c); l.r(-24, 8, 24, 27, c, rad=8); l.r(-21, 23.4, 21, 25.6, lt(c, 1.1), rad=1); D = (58, 58, 84)
    l.r(-21.4, 15.4, -10.6, 18.6, D, rad=.6); l.r(-17.6, 11.6, -14.4, 22.4, D, rad=.6)
    for dx, dy, col in ((16, 21.4, (90, 200, 140)), (20.4, 17, (240, 90, 90)), (16, 12.6, (90, 150, 240)), (11.6, 17, (240, 200, 80))): l.e(dx - 2.1, dy - 2.1, dx + 2.1, dy + 2.1, col)
    for x in (-6, 6): l.e(x - 3.4, 7, x + 3.4, 13.8, D); l.e(x - 2, 9.4, x + 1, 12.6, (104, 104, 130))
    l.r(-3, 19, 3, 20.6, (150, 150, 170), rad=.6)


def arcade(p, x0, y0, x1, y1, c=(64, 44, 120)):
    w = x1 - x0; sh = (w - 20) * .62
    p.poly([(x0, y1), (x0, y0 + 18), (x0 + 10, y0), (x1 - 10, y0), (x1, y0 + 18), (x1, y1)], c); p.poly([(x0, y1), (x0, y0 + 18), (x0 + 10, y0), (x0 + 16, y0), (x0 + 7, y0 + 18), (x0 + 7, y1)], lt(c, 1.3))
    p.r(x0 + 9, y0 + 4, x1 - 9, y0 + 27, (250, 204, 84), rad=2); p.r(x0 + 11, y0 + 6, x1 - 11, y0 + 25, (255, 228, 130), rad=2); p.txt((x0 + x1) / 2, y0 + 15.4, 'EARND QUEST', 10, (150, 50, 100), anchor='mm')
    p.r(x0 + 10, y0 + 32, x1 - 10, y0 + 32 + sh, (14, 12, 24), rad=3); scr = (x0 + 16, y0 + 38, x1 - 16, y0 + 26 + sh); p.grad(*scr, (16, 14, 50), (50, 26, 86))
    cy = y0 + 36 + sh; p.poly([(x0 + 3, cy + 26), (x1 - 3, cy + 26), (x1 - 10, cy + 4), (x0 + 10, cy + 4)], lt(c, 1.6)); p.poly([(x0 + 3, cy + 26), (x1 - 3, cy + 26), (x1 - 3, cy + 31), (x0 + 3, cy + 31)], dk(c, .7))
    jx = x0 + w * .3; p.r(jx - 1.4, cy + 2, jx + 1.4, cy + 15, (40, 40, 50)); p.ball(jx - 5.4, cy - 6, jx + 5.4, cy + 5, (226, 54, 60))
    for i, col in enumerate(((250, 210, 70), (90, 200, 232), (240, 110, 170))): bx = x0 + w * (.56 + i * .11); p.e(bx - 4.4, cy + 10 - i * 1.6, bx + 4.4, cy + 15.4 - i * 1.6, dk(col, .6)); p.e(bx - 4.4, cy + 8.6 - i * 1.6, bx + 4.4, cy + 14 - i * 1.6, col)
    p.r(x0 + 14, cy + 38, x1 - 14, y1 - 8, dk(c, .66), rad=2)
    for i in (-1, 1): sx = (x0 + x1) / 2 + i * 16; p.r(sx - 7, cy + 48, sx + 7, cy + 66, (30, 26, 44), rad=1); p.r(sx - 2, cy + 52, sx + 2, cy + 60, (250, 204, 84), rad=1)
    return scr


# ------------------------------------------------------------------ per-frame FX (native resolution)
def fx_steam(x, y, cols=3, h=28, sp=8, speed=11, c=(232, 232, 240)): return lambda im, d, t: v3.steam(d, x, y, t, cols, h, sp, speed, c)


def fx_rain(rect, n=40, seed=1, c=(120, 140, 190)):
    r = random.Random(seed); drops = [(r.uniform(rect[0], rect[2]), r.uniform(rect[1], rect[3]), r.uniform(80, 140)) for _ in range(n)]
    return lambda im, d, t: v3.rain(d, rect, drops, t, c)


def fx_snow(rect, n=30, seed=2):
    r = random.Random(seed); fl = [(r.uniform(rect[0], rect[2]), r.uniform(0, 999), r.uniform(8, 22), r.uniform(0, 6)) for _ in range(n)]
    def f(im, d, t):
        for x, y0, sp, ph in fl:
            xx = x + math.sin(t + ph) * 2; yy = rect[1] + (y0 + sp * t) % (rect[3] - rect[1])
            if rect[0] < xx < rect[2]: d.point((xx, yy), fill=(240, 244, 255))
    return f


def fx_twinkle(points, cols=((255, 214, 120),), speed=1.5, off=None, big=True):
    def f(im, d, t):
        for i, (x, y) in enumerate(points):
            on = math.sin(t * speed + i * 1.7) > -0.5; c = cols[i % len(cols)]
            if on or off: d.rectangle([x, y, x + (1 if big else 0), y + (1 if big else 0)], fill=c if on else off)
    return f


def fx_fire(x0, y, w, hmax=24):
    def f(im, d, t):
        for k in range(w // 3):
            x = x0 + k * 3; e = math.sin(math.pi * (k + .5) / (w / 3))
            h = int((hmax * .45 + hmax * .4 * abs(math.sin(t * 6 + k * 1.7)) + hmax * .2 * math.sin(t * 3.3 + k)) * (.45 + .55 * e))
            d.rectangle([x, y - h, x + 2, y], fill=(240, 108, 40)); d.rectangle([x, y - int(h * .62), x + 2, y], fill=(252, 160, 50)); d.rectangle([x + 1, y - int(h * .34), x + 1, y], fill=(255, 226, 120))
    return f


def fx_glow(cx, cy, rx, ry, c, peak=70, speed=5):
    w, h = int(rx * 2), int(ry * 2); yy, xx = np.mgrid[0:h, 0:w]; dd = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    base = np.clip(1 - dd, 0, 1) ** 1.6 * peak; g = Image.new('RGBA', (w, h), tuple(c) + (0,))
    def f(im, d, t):
        k = 0.8 + 0.2 * math.sin(t * speed) * math.sin(t * speed * .43 + 1)
        g.putalpha(Image.fromarray((base * k).astype(np.uint8), 'L')); comp(im, g, (cx - rx, cy - ry))
    return f


def fx_stars(rect, n=24, seed=3, c=(255, 255, 230)):
    r = random.Random(seed); st = [(r.randint(int(rect[0]), int(rect[2])), r.randint(int(rect[1]), int(rect[3])), r.uniform(0, 6)) for _ in range(n)]
    def f(im, d, t):
        for x, y, ph in st:
            if math.sin(t * 2 + ph) > -0.4: d.point((x, y), fill=c)
    return f


def fx_bubbles(rect, n=14, seed=5, c=(255, 255, 255), speed=10):
    r = random.Random(seed); b = [(r.uniform(rect[0], rect[2]), r.uniform(0, 99), r.uniform(.6, 1.4)) for _ in range(n)]
    def f(im, d, t):
        for x, y0, k in b: d.point((x + math.sin(t * 2 + y0), rect[3] - (y0 + t * speed * k) % (rect[3] - rect[1])), fill=c)
    return f


def fx_fireflies(rect, n=10, seed=6):
    r = random.Random(seed); ff = [(r.uniform(rect[0], rect[2]), r.uniform(rect[1], rect[3]), r.uniform(0, 6), r.uniform(.3, .8)) for _ in range(n)]
    def f(im, d, t):
        for x, y, ph, sp in ff:
            if math.sin(t * 1.6 + ph) > 0: xx, yy = x + math.sin(t * sp + ph) * 10, y + math.cos(t * sp * .8 + ph) * 6; d.rectangle([xx, yy, xx + 1, yy + 1], fill=(250, 240, 130))
    return f


def fx_marquee(rect, c1=(255, 224, 130), c2=(120, 84, 44), step=9):
    x0, y0, x1, y1 = [int(v) for v in rect]; pts = [(x, y0) for x in range(x0, x1 + 1, step)] + [(x1, y) for y in range(y0 + step, y1, step)] + [(x, y1) for x in range(x1, x0 - 1, -step)] + [(x0, y) for y in range(y1 - step, y0, -step)]
    def f(im, d, t):
        ph = int(t * 3)
        for i, (x, y) in enumerate(pts): d.rectangle([x - 1, y - 1, x, y], fill=c1 if (i + ph) % 3 == 0 else c2)
    return f


def fx_strip(x0, x1, y, h=1):
    def f(im, d, t):
        for x in range(int(x0), int(x1), 4):
            hue = (x / 200 + t * .12) % 1; d.rectangle([x, y, x + 2, y + h], fill=tuple(int(127 + 127 * math.sin(2 * math.pi * (hue + k / 3))) for k in range(3)))
    return f


def fx_motes(rect, n=22, seed=8, c=(255, 250, 230)):
    r = random.Random(seed); m = [(r.uniform(rect[0], rect[2]), r.uniform(0, 999), r.uniform(0, 6)) for _ in range(n)]
    def f(im, d, t):
        for x, y, ph in m: d.point((x + math.sin(t * .5 + ph) * 4, rect[1] + (y - t * 3) % (rect[3] - rect[1])), fill=c)
    return f
