"""earnd — full session video: the burger builds itself over 50 minutes, order-up payoff, 10-minute break where it gets eaten."""
import math, random, sys, os, wave, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from common import W, H, clamp, ease_out, ease_io, fade, text_sprite, blit, FONTS
import v3, v4, v7
from art import *
import music as M
import music_long as ML
from audio2 import bp, clink, plop

SR = M.SR
WR = (22, 24, 300, 150); BR = (384, 14, 468, 60); CX, BY, K = 234, 222, 1.9
FC = (170, 178, 190)

# ------------------------------------------------------------------ timeline
STEPS = v7.STEPS('burger & fries'); STEP_T = v7.schedule(STEPS)
TS = STEP_T[-1][-1] + 2.9; T0 = TS + 3000; TB = T0 + 600
PARTS = [('bun_b', 180), ('patty', 480), ('cheese', 780), ('bacon', 1080), ('tomato', 1320), ('lettuce', 1620), ('bun_t', 1920), ('flag', 2100), ('fries', 2340), ('shake', 2580), ('cream', 2760)]
PT = [TS + e for _, e in PARTS]; PN = [n for n, _ in PARTS]
BITE_T = [T0 + x for x in (40, 90, 140, 190, 240, 290, 340, 390)]
FRY_T = [T0 + x for x in (60, 150, 250, 340)]; SIP_T = [T0 + x for x in (100, 210, 310, 420)]


def mkbox(t_in, header, lines, seed, hold):
    times = v7.schedule(lines, t0=t_in + .8, seed=seed); return dict(t_in=t_in, header=header, lines=lines, times=times, t_out=times[-1][-1] + hold)


BOXES = [dict(t_in=3.6, header='HOW IT WORKS', lines=STEPS, times=STEP_T, t_out=STEP_T[-1][-1] + 2.3),
         mkbox(TS + 1500, 'CHECK-IN', ['Halfway there!', "Keep going, you've got this."], 11, 7.5),
         mkbox(TS + 2400, 'CHECK-IN', ['10 minutes to go.', 'Finish strong.'], 12, 7.5),
         mkbox(T0 + 1.4, 'ORDER UP!', ['You earnd it.', 'Take a 10 minute break and enjoy.'], 13, 9),
         mkbox(TB + .6, "BREAK'S OVER", ['Ready for round two?', 'Like and subscribe to earnd :)'], 14, 9)]
DUR = BOXES[-1]['t_out'] + 3.5


# ------------------------------------------------------------------ scene painting
def city(q, rect, night, seed=5):
    x0, y0, x1, y1 = rect; wins = []
    if night: q.grad(x0, y0, x1, y1, (12, 16, 42), (46, 40, 92)); q.e(x1 - 40, y0 + 10, x1 - 22, y0 + 28, (236, 236, 250))
    else:
        m = y0 + (y1 - y0) * .55; q.grad(x0, y0, x1, m, (98, 94, 172), (242, 152, 140)); q.grad(x0, m, x1, y1, (242, 152, 140), (255, 208, 152)); q.e(x0 + 150, y0 + 70, x0 + 190, y0 + 110, (255, 240, 196))
    r = random.Random(seed)
    for layer, (cn, cd, hmin, hmax) in enumerate([((34, 34, 66), (156, 112, 142), .45, .85), ((16, 18, 34), (74, 58, 92), .25, .65)]):
        x = x0
        while x < x1:
            bw = r.randint(14, 30); bh = int((y1 - y0) * r.uniform(hmin, hmax)); xe = min(x1, x + bw); q.r(x, y1 - bh, xe, y1, cn if night else cd)
            if layer:
                for wy in range(int(y1 - bh) + 4, int(y1) - 4, 6):
                    for wx in range(int(x) + 3, int(xe) - 3, 5):
                        if r.random() < .5: wins.append((wx, wy, r.choice([(250, 210, 120)] * 3 + [(255, 150, 160), (150, 220, 235)])))
            x += bw + r.randint(1, 4)
    return wins


def paint_bg(night):
    bg = P((30, 42, 56)); wins = []
    bg.grad(0, 0, PW, 200, *(((24, 36, 52), (42, 58, 76)) if night else ((52, 58, 82), (78, 80, 102)))); tilegrid(bg, 0, 200, 12, (255, 255, 255, 9))
    clipped(bg, WR, lambda q: wins.extend(city(q, WR, night)))
    x0, y0, x1, y1 = WR; w = 3
    bg.r(x0 - w, y0 - w, x1 + w, y0, FC); bg.r(x0 - w, y1, x1 + w, y1 + w, FC); bg.r(x0 - w, y0, x0, y1, FC); bg.r(x1, y0, x1 + w, y1, FC); bg.r((x0 + x1) / 2 - 1.2, y0, (x0 + x1) / 2 + 1.2, y1, FC); bg.r(x0 - w - 3, y1 + w, x1 + w + 3, y1 + w + 3, lt(FC, 1.12))
    bg.r(0, 150, 92, PH, (150, 36, 44)); bg.r(0, 150, 92, 158, (198, 62, 64))
    for y in range(170, PH, 17): bg.ln([(4, y), (88, y)], (122, 28, 36), w=1)
    tabletop(bg, 198, (224, 224, 216), x0=58, grain=False, edge=(160, 168, 176))
    x, y, c = 340, 10, (200, 60, 50); bg.r(x - .7, 0, x + .7, y, (40, 40, 44)); bg.poly([(x - 15, y + 12), (x + 15, y + 12), (x + 8, y), (x - 8, y)], c); bg.poly([(x - 15, y + 12), (x - 9, y + 12), (x - 4, y), (x - 8, y)], lt(c, 1.25)); bg.e(x - 4, y + 9, x + 4, y + 16, (255, 240, 200))
    bg.glow(CX, 216, 150, 50, (255, 226, 180), 44 if night else 14)
    board(bg, BR, 'menu'); bottle(bg, 420, 208, (206, 46, 42), 1.2); bottle(bg, 438, 208, (238, 192, 62), 1.2); shadow(bg, CX, BY + 2, 66)
    return bg, wins


BUN = (224, 152, 72)


def L_bun_b(l): l.r(-28, 0, 28, 9, dk(BUN, .82), rad=4); l.r(-28, 3, 28, 9, BUN, rad=3); l.r(-25, 7, 25, 8.6, lt(BUN, 1.14), rad=1)


def L_patty(l):
    y = 9; l.r(-30, y, 30, y + 8, (70, 38, 26), rad=4); l.r(-28, y + 4, 28, y + 7.2, (106, 60, 38), rad=2)
    for x in (-21, -9, 5, 17): l.r(x, y + 2, x + 3, y + 3, (48, 24, 18))


def L_cheese(l):
    y = 17; C = (250, 186, 40); l.r(-31, y, 31, y + 3, C)
    for x, dr in ((-22, 5), (-4, 7), (14, 4), (25, 6)): l.poly([(x - 5, y), (x + 5, y), (x, y - dr)], C)
    l.r(-29, y + 2, 29, y + 3, (255, 224, 116))


def L_bacon(l):
    y = 20; l.ln([(x, y + 1.6 + 1.3 * math.sin(x * .55)) for x in range(-31, 32, 2)], (168, 48, 42), w=3.2); l.ln([(x, y + 2.2 + 1.3 * math.sin(x * .55)) for x in range(-31, 32, 2)], (232, 128, 104), w=1)


def L_tomato(l): y = 24; l.r(-27, y, 27, y + 4, (212, 56, 46), rad=2); l.r(-24, y + 2.2, 8, y + 3.2, (242, 108, 92), rad=1)


def L_lettuce(l):
    y = 28; G = (104, 178, 64); l.poly([(-33, y + 5)] + [(x, y + .5 + 2.3 * math.sin(x * .58)) for x in range(-33, 34, 2)] + [(33, y + 5)], G); l.ln([(x, y + 3.6 + .8 * math.sin(x * .58)) for x in range(-30, 31, 2)], lt(G, 1.25), w=.8)


def L_bun_t(l):
    y = 33; l.r(-30, y - 1, 30, y + 3, dk(BUN, .82), rad=2); l.ch(-30, y - 20, 30, y + 23, 180, 360, BUN); l.ch(-25, y - 10, 8, y + 20.5, 185, 300, lt(BUN, 1.16))
    for sx, sy in ((-17, 9), (-6, 15), (6, 17), (16, 11), (0, 8), (-11, 17.5), (22, 5), (10, 6), (-22, 4)): l.e(sx - 1.5, y + sy - .8, sx + 1.5, y + sy + .8, (254, 240, 204))


def L_flag(l): y = 33; l.ln([(2, y + 20), (2, y + 36)], (214, 180, 130), w=.8); l.poly([(2, y + 36), (2, y + 29), (12, y + 32.5)], (226, 60, 60))


def spr(fn, cx=CX, by=BY, k=K):
    p = P(); fn(L(p, cx, by, k)); return pix_sprite(p.im)


def fries_spr(n):
    p = P(); l = L(p, 322, BY, 1.45); r = random.Random(7); order = [4, 1, 7, 9, 2, 6, 0, 8, 3, 5]
    for i in range(10):
        x = -15 + i * 3.1 + r.uniform(-.6, .6); h = 36 + r.uniform(0, 14); t = r.uniform(-3, 3)
        if order.index(i) < n: l.poly([(x, 14), (x + 3.2, 14), (x + 3.2 + t, h), (x + t, h)], (244, 200, 80)); l.poly([(x + .3, 14), (x + 1.3, 14), (x + 1.3 + t, h), (x + .3 + t, h)], (255, 232, 144))
    l.cyl([(-13, 0), (13, 0), (17, 27), (-17, 27)], (212, 54, 46)); l.poly([(-17, 27), (17, 27), (16.3, 22.6), (-16.3, 22.6)], (176, 38, 34)); l.e(-5.4, 6, 5.4, 17, (252, 238, 210)); l.e(-2.6, 9, 2.6, 14, (244, 200, 80))
    return pix_sprite(p.im)


SHX = 146


def shake_spr(level):
    p = P(); l = L(p, SHX, BY - 1, 1.45); l.ln([(4, 30), (11, 66)], (240, 84, 96), w=2.6)
    l.r(-8, 0, 8, 2.4, (214, 224, 232), rad=1); l.r(-2, 2, 2, 7, (214, 224, 232)); l.cyl([(-9.5, 7), (9.5, 7), (13.5, 43), (-13.5, 43)], (214, 226, 236))
    if level > 0:
        top = 8 + 34 * level; wt = 9.5 + 4 * (top - 7) / 36 - 1; l.cyl([(-8.6, 8), (8.6, 8), (wt, top), (-wt, top)], (246, 172, 192))
    l.r(-10, 12, -8.4, 38, (255, 255, 255), rad=1); return pix_sprite(p.im)


def cream_spr():
    p = P(); l = L(p, SHX, BY - 1, 1.45); l.ball(-12, 40, 1, 51, (252, 248, 240)); l.ball(-2, 40, 12, 52, (252, 248, 240)); l.ball(-6.5, 46, 6.5, 58, (255, 252, 248)); l.ball(-3, 56, 4, 63, (214, 40, 52)); return pix_sprite(p.im)


def plate_spr():
    p = P(); plate(p, CX, BY + 1, 64); return pix_sprite(p.im)


BITE_C = [(300, 150, 26), (298, 198, 26), (272, 170, 24), (270, 214, 22), (246, 146, 24), (242, 192, 24), (216, 166, 24), (212, 208, 22), (190, 182, 30)]


def bitten(merged, k):
    if k >= 8:
        im = Image.new('RGBA', (PW, PH), (0, 0, 0, 0)); d = ImageDraw.Draw(im); r = random.Random(4)
        for _ in range(14): x, y = CX + r.randint(-40, 40), BY + r.randint(-4, 6); d.rectangle([x, y, x + 1, y], fill=r.choice([BUN, (104, 178, 64), (250, 186, 40), dk(BUN, .8)]))
        return im
    XF = [270, 243, 216, -99]; top, bot = (k + 1) // 2, k // 2; yy, xx = np.mgrid[0:PH, 0:PW]
    fr = lambda n: 9999 if n == 0 else XF[n - 1]
    m = np.where(yy < 172, xx > fr(top) - 7 * np.abs(np.sin(np.pi * (yy - 104) / 22)), xx > fr(bot) - 7 * np.abs(np.sin(np.pi * (yy - 172) / 24))).astype(np.uint8) * 255
    a0 = np.array(merged.getchannel('A')); a1 = np.where(m > 0, 0, a0).astype(np.uint8)
    out = merged.copy(); out.putalpha(Image.fromarray(a1, 'L'))
    dil = np.array(Image.fromarray(a1, 'L').filter(ImageFilter.MaxFilter(3))); edge = (dil > 0) & (m > 0) & (a0 > 0)
    arr = np.array(out); arr[edge] = OUT + (255,); return Image.fromarray(arr, 'RGBA')


class World:
    def __init__(s):
        b0, w0 = paint_bg(False); b1, _ = paint_bg(True); s.bg0, s.bg1 = pixelate(b0.im, 72), pixelate(b1.im, 72)
        r = random.Random(6); mid = (WR[0] + WR[2]) / 2
        s.wins = [(x, y, c, TS + r.uniform(-400, 2500)) for x, y, c in w0 if abs(x - mid) > 3]
        s.drops = [(r.uniform(WR[0], WR[2]), r.uniform(WR[1], WR[3]), r.uniform(80, 140)) for _ in range(64)]
        s.S = dict(bun_b=spr(L_bun_b), patty=spr(L_patty), cheese=spr(L_cheese), bacon=spr(L_bacon), tomato=spr(L_tomato), lettuce=spr(L_lettuce), bun_t=spr(L_bun_t), flag=spr(L_flag), fries=fries_spr(10), shake=shake_spr(1.0), cream=cream_spr())
        s.plate = plate_spr(); s.fries = [fries_spr(n) for n in (10, 7, 4, 2, 0)]; s.shakes = [shake_spr(v) for v in (1.0, .72, .45, .2, 0)]
        merged = Image.new('RGBA', (PW, PH), (0, 0, 0, 0))
        for n in PN[:7]: merged.alpha_composite(s.S[n])
        s.bit = [None] + [bitten(merged, k) for k in range(1, 9)]; s.cache = {}
        s.marq = fx_marquee((BR[0] - 4, BR[1] - 4, BR[2] + 4, BR[3] + 4), step=8); s.nf = ImageFont.truetype(FONTS['pix'], 14)
        s.spark = [(CX + dx, BY - dy) for dx, dy in ((-70, 60), (-52, 112), (-10, 126), (40, 118), (72, 70), (64, 20), (-76, 16), (0, 100), (88, 44), (-90, 40))]

    def hero(s, key):
        if key not in s.cache:
            n, bites, fr, sip = key; im = s.plate.copy(); names = PN[:n]
            if 'shake' in names: im.alpha_composite(s.shakes[sip])
            if 'cream' in names and sip < 2: im.alpha_composite(s.S['cream'])
            if bites == 0:
                for nm in PN[:8]:
                    if nm in names: im.alpha_composite(s.S[nm])
            else: im.alpha_composite(s.bit[bites])
            if 'fries' in names: im.alpha_composite(s.fries[fr])
            if len(s.cache) > 40: s.cache.clear()
            s.cache[key] = im
        return s.cache[key]

    def native(s, t):
        k = ease_io((t - TS) / 1800); im = s.bg0.copy() if k <= 0 else (s.bg1.copy() if k >= 1 else Image.blend(s.bg0, s.bg1, k)); d = ImageDraw.Draw(im)
        for x, y, c, ton in s.wins:
            if t >= ton: d.rectangle([x, y, x + 1, y + 2], fill=c)
        rk = clamp((t - TS - 1800) / 300)
        if rk > 0: v3.rain(d, WR, s.drops[:int(len(s.drops) * rk)], t)
        mid = (WR[0] + WR[2]) / 2; d.rectangle([mid - 1, WR[1], mid, WR[3] - 1], fill=FC)
        on = t > TS + 600 and not (t < TS + 603 and int(t * 9) % 3 == 0) and not (int(t * 7) % 53 == 0)
        d.fontmode = '1'; d.text((WR[0] + 8, WR[1] + 6), 'OPEN', font=s.nf, fill=(255, 100, 136) if on else (104, 60, 84))
        n = sum(1 for x in PT if x <= t); bites = sum(1 for x in BITE_T if x <= t); fr = sum(1 for x in FRY_T if x <= t); sip = sum(1 for x in SIP_T if x <= t)
        hop = int(round(3 * math.sin(math.pi * (t - T0) / .3))) if T0 < t < T0 + .3 else 0
        comp(im, s.hero((n, bites, fr, sip)), (0, -hop))
        if n < len(PT) and t >= PT[n] - .5:
            u = (t - (PT[n] - .5)) / .5; comp(im, s.S[PN[n]], (0, -int(round(70 * (1 - u) ** 2))))
        d = ImageDraw.Draw(im)
        if n >= 2 and bites < 5:
            top = {2: 17, 3: 20, 4: 24, 5: 28, 6: 33}.get(n, 56); v3.steam(d, CX - 12 - bites * 6, int(BY - top * K) - 3, t, 3, 22, 10, 11, (232, 232, 240))
        if T0 <= t < T0 + 6:
            for i, (x, y) in enumerate(s.spark):
                if math.sin(t * 9 + i * 2.1) > .2: d.rectangle([x - 1, y, x + 1, y], fill=(255, 250, 200)); d.rectangle([x, y - 1, x, y + 1], fill=(255, 250, 200))
        s.marq(im, d, t)
        return im


# ------------------------------------------------------------------ overlays
_adv = None


def digits(fr, sstr, size, col, cx, cy, a=1.0):
    adv = ImageFont.truetype(FONTS['vt'], size).getlength('0'); x = cx - adv * len(sstr) / 2
    for i, ch in enumerate(sstr): blit(fr, text_sprite(ch, 'vt', size, col), (x + i * adv + adv / 2, cy), a, 'mm')


def timer(fr, t):
    if t < TS: lab, secs = 'READY?', 3000
    elif t < T0: lab, secs = 'ORDER UP IN', 3000 - (t - TS)
    elif t < TB: lab, secs = 'BREAK', 600 - (t - T0)
    else: lab, secs = 'SEE YOU SOON', 0
    a = fade(t, 3.6, .5); x0, y0, x1, y1 = BR; cx = (x0 + x1) * 2; h = (y1 - y0) * 4
    blit(fr, text_sprite(lab, 'vt', 38, (255, 200, 110)), (cx, y0 * 4 + h * .2), a, 'mm'); digits(fr, v4.fmt(secs), 112, (255, 246, 230), cx, y0 * 4 + h * .63, a)


_world = None


def world():
    global _world
    if _world is None: _world = World()
    return _world


def frame(t):
    w = world(); fr = v3.blur_intro(w.native(t), t).resize((W, H), Image.NEAREST).convert('RGBA')
    if t > 2.6: timer(fr, t)
    v7.title(fr, t)
    for b in BOXES:
        if b['t_in'] - .1 < t < b['t_out'] + .6: v7.textbox(fr, t, b['lines'], b['times'], b['t_in'], b['t_out'], b['header'])
    if t > DUR - 2: fr = Image.blend(fr, Image.new('RGBA', (W, H), (0, 0, 0, 255)), clamp((t - (DUR - 2)) / 1.8))
    return fr


# ------------------------------------------------------------------ audio
rng = np.random.default_rng(31)


def thud(f=130, g=.3, d=.07):
    m = int(.3 * SR); tt = np.arange(m) / SR; return g * (np.sin(2 * np.pi * f * tt * (1 + .5 * np.exp(-tt / .01))) * np.exp(-tt / d) + .25 * M.lp(rng.standard_normal(m), 900) * np.exp(-tt / .02))


def sizzle(dur=2.6, g=.07):
    m = int(dur * SR); tt = np.arange(m) / SR; return g * M.hp(rng.standard_normal(m), 3500) * np.exp(-tt / (dur * .35)) * (.6 + .4 * np.abs(np.sin(tt * 23)))


def rustle(g=.12):
    m = int(.22 * SR); tt = np.arange(m) / SR; return g * bp(rng.standard_normal(m), 2000, 6500) * np.sin(np.pi * tt / tt[-1]) ** 2


def crunch(g=.22, hi=False):
    m = int(.4 * SR); out = np.zeros(m)
    for k in range(3):
        n = int(.07 * SR); tt = np.arange(n) / SR; b = bp(rng.standard_normal(n), 1500 if hi else 800, 6000 if hi else 4200) * np.exp(-tt / .018); i = int(k * .1 * SR); out[i:i + n] += b * (1 - k * .25)
    return g * out


def bell(g=.4):
    n = int(2.2 * SR); return clink(n, 0, g) + clink(n, .2, g * .8) + v7.start_chime(n, .5)


def drop_sound(name):
    return {'bun_b': lambda: thud(), 'patty': lambda: _mix(thud(110, .34), sizzle()), 'cheese': lambda: plop(int(.4 * SR), 0, .22), 'bacon': lambda: _mix(rustle(), sizzle(1.4, .05)),
            'tomato': lambda: plop(int(.4 * SR), 0, .2), 'lettuce': lambda: rustle(), 'bun_t': lambda: thud(150, .3), 'flag': lambda: v7.tick_note(1318.5, .12), 'fries': lambda: _mix(rustle(.16), thud(170, .18)),
            'shake': lambda: clink(int(.8 * SR), 0, .22), 'cream': lambda: _mix(rustle(.08), plop(int(.4 * SR), .12, .16))}[name]()


def _mix(a, b):
    n = max(len(a), len(b)); out = np.zeros(n); out[:len(a)] += a; out[:len(b)] += b; return out


def events():
    ev = []
    for b in BOXES:
        n = int((b['t_out'] - b['t_in'] + 2) * SR); rel = [[x - b['t_in'] for x in ts] for ts in b['times']]; ev.append((b['t_in'], v7.typing_bus(n, b['lines'], rel).astype(np.float32)))
    ev.append((TS, v7.start_chime(int(2 * SR), 0.0)))
    for nm, tt in zip(PN, PT): ev.append((tt - .04, drop_sound(nm)))
    ev.append((T0, bell()))
    for tt in BITE_T: ev.append((tt, crunch()))
    for tt in FRY_T: ev.append((tt, crunch(.12, True)))
    return ev


def add(mm, t, buf, g=1.0):
    i = int(t * SR)
    if i < 0 or i >= len(mm): return
    buf = np.asarray(buf, np.float32); e = min(len(mm), i + len(buf))
    if buf.ndim == 1: mm[i:e, 0] += buf[:e - i] * g; mm[i:e, 1] += buf[:e - i] * g * .96
    else: mm[i:e] += buf[:e - i] * g


def write_wav(path, mm):
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        for i in range(0, len(mm), SR * 30): w.writeframes((M.soft_limit(np.asarray(mm[i:i + SR * 30], np.float64) * .97, .8) * 32767).astype(np.int16).tobytes())


def ambience(n, t0):
    tt = t0 + np.arange(n) / SR; room = M.lp(rng.standard_normal(n), 300) * .012
    rk = np.clip((tt - TS - 1800) / 300, 0, 1); rain = M.lp(M.hp(rng.standard_normal(n), 1200), 7000) * .026 * rk
    return (room + rain).astype(np.float32)


def full_audio(path):
    N = int(DUR * SR) + SR; mm = np.memmap('audio_h/mix.f32', dtype=np.float32, mode='w+', shape=(N, 2)); pos = 0; i = 0
    while pos < N - 8 * SR:
        trk = ML.song(i); e = min(N, pos + len(trk)); mm[pos:e] += trk[:e - pos] * .62; pos += len(trk) - int(3.5 * SR); i += 1; print('song', i, round(pos / SR), flush=True)
    fo = int(5 * SR); mm[N - fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    for b in BOXES:
        a, e = int((b['t_in'] - .5) * SR), min(N, int((b['t_out'] + .5) * SR)); env = np.full(e - a, .6, np.float32); r = int(.5 * SR); env[:r] = np.linspace(1, .6, r); env[-r:] = np.linspace(.6, 1, r); mm[a:e] *= env[:, None]
    for c in range(0, N, SR * 20):
        e = min(N, c + SR * 20); am = ambience(e - c, c / SR); mm[c:e, 0] += am; mm[c:e, 1] += am
    for t, buf in events(): add(mm, t, buf)
    write_wav(path, mm); del mm; os.remove('audio_h/mix.f32')


# ------------------------------------------------------------------ preview mapping (real-time windows + fast-forward)
def preview_segments():
    rt = [(0, TS + 2.5)] + [(x - .9, x + 1.4) for x in PT] + [(BOXES[1]['t_in'] - .3, BOXES[1]['t_out'] + .8), (T0 - 1.5, T0 + 12.5), (TB - 1.0, DUR)]
    rt.sort(); segs = []; cur = 0
    for a, b in rt:
        if a > cur + 1e-6: segs.append((cur, a, 14.0 if cur > T0 else .9, True))
        segs.append((a, b, b - a, False)); cur = b
    return segs


def vmap(tau, segs):
    for v0, v1, d, ff in segs:
        if tau < d: return v0 + (v1 - v0) * tau / d, ff
        tau -= d
    return segs[-1][1] - .01, False


def pipe(times_fn, n, out, fps_in, audio=None, hd=False, crf=20):
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps_in), '-i', '-'] + (['-i', audio] if audio else []) + (['-vf', 'scale=2560:1440:flags=lanczos'] if hd else []) + \
          ['-r', '30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', str(crf), '-pix_fmt', 'yuv420p', '-g', '60'] + (['-c:a', 'aac', '-b:a', '192k', '-shortest'] if audio else ['-an']) + ['-movflags', '+faststart', out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(n): p.stdin.write(times_fn(i).convert('RGB').tobytes())
    p.stdin.close(); p.wait()


def preview():
    segs = preview_segments(); PD = sum(s[2] for s in segs); n = int(PD * SR); mm = np.zeros((n, 2), np.float32)
    trk = ML.song(0); e = min(n, len(trk)); mm[:e] += trk[:e] * .62
    if e < n: t2 = ML.song(1); e2 = min(n - e + int(3.5 * SR), len(t2)); mm[e - int(3.5 * SR):e - int(3.5 * SR) + e2] += t2[:e2] * .62
    tau0 = 0
    for v0, v1, d, ff in segs:
        if not ff:
            for t, buf in EV:
                if v0 <= t < v1: add(mm, tau0 + (t - v0), buf)
        tau0 += d
    mm[-SR * 2:] *= np.linspace(1, 0, SR * 2, dtype=np.float32)[:, None]; write_wav('audio_h/preview.wav', mm)
    tag = v7.tag('>> FAST FORWARD')

    def f(i):
        t, ff = vmap(i / 30, segs); fr = frame(t)
        if ff: blit(fr, tag, (40, 36))
        return fr
    pipe(f, int(PD * 30), 'out_h/earnd-burger-preview.mp4', 30, 'audio_h/preview.wav')
    print('preview seconds', PD)


FPS_R = 15

if __name__ == '__main__':
    os.makedirs('out_h', exist_ok=True); os.makedirs('audio_h', exist_ok=True); cmd = sys.argv[1]
    if cmd == 'info': print('TS', TS, 'T0', T0, 'TB', TB, 'DUR', DUR, DUR / 60)
    elif cmd == 'stills':
        for i, t in enumerate([10, TS + 200, TS + 1100, TS + 1505, TS + 2700, T0 + 4, T0 + 215, TB + 6]): frame(t).convert('RGB').resize((960, 540)).save(f'/tmp/h{i}.png')
    elif cmd == 'preview': EV = events(); preview()
    elif cmd == 'audio': full_audio('audio_h/full.wav')
    elif cmd == 'seg':
        i, Kn = int(sys.argv[2]), int(sys.argv[3]); NF = int(math.ceil(DUR * FPS_R)); a, b = i * NF // Kn, (i + 1) * NF // Kn
        pipe(lambda j: frame((a + j) / FPS_R), b - a, f'out_h/seg_{i:02d}.mp4', FPS_R, hd=True, crf=int(sys.argv[4]) if len(sys.argv) > 4 else 21)
        print('seg', i, 'done', flush=True)
