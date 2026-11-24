"""Renderer for the new scenes: contact sheets, burger demo videos (with typing), and a numbered gallery video."""
import math, random, sys, wave
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from common import W, H, FPS, clamp, ease_out, ease_io, fade, text_sprite, blit, encode
import v3, v4
from art import PW, PH, pixelate, pix_sprite, comp
import scenes7 as SC
import music as M
import audio3 as A3
from audio2 import bp, clink

SR = M.SR
CHANNEL = 'earnd'
TSTY = {'menu': ((255, 200, 110), (255, 246, 230), None), 'chalk': ((250, 228, 140), (240, 240, 230), None), 'wood': ((255, 222, 136), (255, 248, 232), 'shadow'),
        'tv': ((255, 214, 150), (255, 255, 255), 'glow'), 'led': ((255, 170, 90), (255, 84, 64), 'glow'), 'screen': ((226, 100, 140), (70, 56, 80), None),
        'paper': ((184, 64, 54), (56, 40, 32), None), 'neon': ((255, 150, 220), (140, 244, 255), 'glow'), 'clock': ((150, 80, 54), (60, 40, 30), None)}


@lru_cache(maxsize=2048)
def tsprite(s, size, col, fx):
    base = text_sprite(s, 'vt', size, col)
    if fx == 'shadow':
        sh = text_sprite(s, 'vt', size, (30, 18, 14)); p = max(3, size // 40)
        im = Image.new('RGBA', (base.width + 4 * p, base.height + 4 * p), (0, 0, 0, 0))
        for dx, dy in ((0, p), (2 * p, p), (p, 0), (p, 2 * p), (2 * p, 2 * p), (3 * p, 3 * p)): im.alpha_composite(sh, (dx, dy))
        im.alpha_composite(base, (p, p)); return im
    if fx == 'glow':
        pad = 28; im = Image.new('RGBA', (base.width + 2 * pad, base.height + 2 * pad), (0, 0, 0, 0)); im.alpha_composite(base, (pad, pad))
        g = im.filter(ImageFilter.GaussianBlur(9)); out = Image.new('RGBA', im.size, (0, 0, 0, 0)); out.alpha_composite(g); out.alpha_composite(g); out.alpha_composite(im); return out
    return base


def draw_timer(fr, sc, label, secs, pulse=0.0, a=1.0):
    x0, y0, x1, y1 = sc['rect']; w, h = (x1 - x0) * 4, (y1 - y0) * 4
    lc, dc, fx = TSTY[sc['kind']]
    ds = int(min(h * .60, (w - 24) / 2.2) * (1 + .06 * pulse)); ls = int(min(50, (w - 30) / (0.44 * max(len(s) for s in sc['labels']))))
    cx = (x0 + x1) * 2
    blit(fr, tsprite(label, ls, lc, fx), (cx, y0 * 4 + h * .19), a, 'mm')
    blit(fr, tsprite(v4.fmt(secs), ds, dc, fx), (cx, y0 * 4 + h * .61), a, 'mm')


class Scene:
    def __init__(s, fn):
        s.sc = fn(); s.bg = pixelate(s.sc['bg'].im, 72); s.hero = pix_sprite(s.sc['fg'].im) if s.sc.get('fg') else None
    def native(s, t, hop=0):
        im = s.bg.copy()
        if s.hero is not None: comp(im, s.hero, (0, -hop))
        d = ImageDraw.Draw(im)
        for f in s.sc['fx']: f(im, d, t)
        return im


# ----------------------------------------------------------------- instructions box (receipt) with natural typing
FS = 62
STEPS = lambda reward: ['1. Start the timer.', '2. Finish your work/study.', f'3. Grab yourself a {reward}.', '4. Like and subscribe to earnd :)']


def schedule(lines, t0=4.4, seed=2, cps=15.5, gap=0.6):
    r = random.Random(seed); out = []; t = t0
    for ln in lines:
        ts = []
        for ch in ln:
            ts.append(t); t += (1 / cps) * r.uniform(.62, 1.38) * (1.5 if ch in '.,:&' else 1)
        out.append(ts); t += gap
    return out


def ntyped(ts, t): return sum(1 for x in ts if x <= t)


def textbox(fr, t, lines, times, t_in, t_out, header='HOW IT WORKS'):
    a = fade(t, t_in, 0.4) * (1 - ease_io((t - t_out) / 0.5))
    if a <= 0: return
    wmax = max(text_sprite(s, 'vt', FS, (0, 0, 0)).width for s in lines); w = wmax + 130; n = len(lines); h = 190 + 66 * n
    layer = Image.new('RGBA', (w + 30, h + 50), (0, 0, 0, 0)); layer.alpha_composite(v4.box_receipt(w, h), (0, 0))
    hd = text_sprite(header, 'vt', 56, (184, 52, 52), tracking=6); layer.alpha_composite(hd, ((w - hd.width) // 2, 28))
    last = -1
    for i, (line, ts) in enumerate(zip(lines, times)):
        k = ntyped(ts, t)
        if k == 0: continue
        last = i; layer.alpha_composite(text_sprite(line[:k], 'vt', FS, (44, 44, 52)), (54, 106 + i * 66))
    if last >= 0:
        k = ntyped(times[last], t)
        if k < len(lines[last]) or int(t * 3) % 2 == 0:
            wid = text_sprite(lines[last][:k], 'vt', FS, (0, 0, 0)).width; ImageDraw.Draw(layer).rectangle([54 + wid + 4, 106 + last * 66 + 12, 54 + wid + 24, 106 + last * 66 + 56], fill=(44, 44, 52, 210))
    blit(fr, layer, (48, 40 + (1 - ease_out((t - t_in) / 0.5)) * 18), a)


def title(fr, t):
    if t < 3.6:
        a = fade(t, 0.2, 0.6) * (1 - ease_io((t - 3.0) / 0.6))
        blit(fr, text_sprite(CHANNEL, 'vt', 180, (0, 0, 0)), (W // 2 + 8, H // 2 + 8), a * 0.8, 'mm'); blit(fr, text_sprite(CHANNEL, 'vt', 180, (255, 255, 255)), (W // 2, H // 2), a, 'mm')


# ----------------------------------------------------------------- satisfying typing sounds
def thock(r, space=False):
    m = int(0.13 * SR); tt = np.arange(m) / SR; nz = np.random.default_rng(r.randint(0, 10 ** 6)).standard_normal(m)
    f0 = 112 if space else r.uniform(168, 214)
    body = np.sin(2 * np.pi * f0 * tt * (1 + .35 * np.exp(-tt / .006))) * np.exp(-tt / (.034 if space else .024))
    body2 = .42 * np.sin(2 * np.pi * f0 * 2.37 * tt) * np.exp(-tt / .011)
    click = bp(nz, 1400, 5200) * np.exp(-tt / .0034) * 1.1
    s = (body + body2) * .95 + click
    k = int(r.uniform(.052, .07) * SR); up = bp(nz, 2200, 6400) * np.exp(-tt / .003) * .30 + .2 * np.sin(2 * np.pi * f0 * 1.6 * tt) * np.exp(-tt / .008)
    s[k:] += up[: m - k]
    return M.lp(s, 5600) * r.uniform(.85, 1.0) * (.9 if space else 1)


def tick_note(f, g=.16):
    m = int(.9 * SR); tt = np.arange(m) / SR
    return g * (np.sin(2 * np.pi * f * tt) * np.exp(-tt / .22) + .35 * np.sin(2 * np.pi * f * 4 * tt) * np.exp(-tt / .05) + .2 * np.sin(2 * np.pi * f * 2 * tt) * np.exp(-tt / .12))


def start_chime(n, at):
    out = np.zeros(n)
    for k, f in enumerate((659.3, 880, 1318.5)): M.add(out, tick_note(f, .12), at + k * .1)
    return out


def typing_bus(n, lines, times):
    r = random.Random(9); dry = np.zeros(n)
    for i, (ln, ts) in enumerate(zip(lines, times)):
        for ch, t in zip(ln, ts): M.add(dry, thock(r, ch == ' ') * .34, t)
        M.add(dry, tick_note((523.3, 659.3, 784, 1046.5)[i % 4]), ts[-1] + .12)
    return M.reverb(dry, .5, .14)


AMB = {'rain': lambda n: A3.rain(n, .03), 'fire': lambda n: A3.fire(n, .05), 'birds': lambda n: A3.birds(n), 'sizzle': lambda n: A3.sizzle(n) + A3.rain(n, .008),
       'night': lambda n: M.lp(np.random.default_rng(3).standard_normal(n), 400) * .02, None: lambda n: np.zeros(n)}
MUS = [dict(key=60, bpm=72, prog=((0, 4, 7), (-3, 0, 4), (-7, -3, 0), (-5, -1, 2)), seed=3, lead='tri'), dict(key=62, bpm=70, prog=((0, 3, 7), (-4, 0, 3), (-2, 2, 5), (-5, -2, 2)), seed=5, lead='sine'),
       dict(key=57, bpm=78, prog=((0, 4, 7), (5, 9, 12), (-3, 0, 4), (2, 5, 9)), seed=8, lead='tri'), dict(key=65, bpm=76, prog=((0, 4, 7), (-1, 2, 7), (-3, 0, 4), (-7, -3, 0)), seed=11, lead='sine'),
       dict(key=55, bpm=66, prog=((0, 4, 7), (-5, -1, 2), (-3, 0, 4), (-7, -3, 0)), seed=13, lead='tri')]


def write_wav(path, st):
    st = st / np.max(np.abs(st)) * .8
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())


# ----------------------------------------------------------------- outputs
def demo(idx):
    s = Scene(SC.BURGERS[idx]); sc = s.sc; lines = STEPS('burger & fries'); times = schedule(lines)
    t_out = times[-1][-1] + 2.3; TS = t_out + .6; DUR = 30.0; t_food = times[2][0] + .9

    def frame(t):
        hop = int(round(3 * math.sin(math.pi * clamp((t - t_food) / .28)))) if t_food < t < t_food + .28 else 0
        fr = v3.blur_intro(s.native(t, hop), t).resize((W, H), Image.NEAREST).convert('RGBA')
        if t > 2.6:
            run = t >= TS; draw_timer(fr, sc, sc['labels'][1 if run else 0], 3000 - max(0, t - TS), math.exp(-(t - TS) * 4) if run else 0, fade(t, 3.6, .5))
        title(fr, t); textbox(fr, t, lines, times, 3.6, t_out)
        return fr
    n = int(DUR * SR); mus = A3.cozy(DUR, **MUS[idx]); amb = AMB[sc['amb']](n); typ = typing_bus(n, lines, times)
    fxs = start_chime(n, TS) + clink(n, t_food, .3)
    duck = np.ones(n); duck[int(3.6 * SR):int(t_out * SR)] = .62; duck = M.lp(duck, 3)
    write_wav(f'audio7/b{idx + 1}.wav', mus * duck[:, None] + typ + np.stack([amb + fxs, (amb + fxs) * .96], 1))
    encode(frame, f'audio7/b{idx + 1}.wav', f'out7/burger-{idx + 1}-{sc["name"].lower().replace(" ", "-").replace(",", "")}.mp4', dur=DUR)


def tag(text):
    spr = text_sprite(text, 'vt', 64, (52, 36, 28)); p = v3.panel(spr.width + 80, 104); p.alpha_composite(spr, (40, 16)); return p


def sheets():
    for name, fns, cols in (('burgers', SC.BURGERS, 5), ('others', SC.OTHERS, 5)):
        tw, th = 768, 432; rows = (len(fns) + cols - 1) // cols; sheet = Image.new('RGB', (tw * cols, th * rows), (20, 16, 20))
        for i, fn in enumerate(fns):
            s = Scene(fn); fr = s.native(20.0).resize((W, H), Image.NEAREST).convert('RGBA'); draw_timer(fr, s.sc, s.sc['labels'][1], 2996)
            lab = (f'B{i + 1}' if name == 'burgers' else f'{i + 1:02d}') + '  ' + s.sc['name'].upper(); blit(fr, tag(lab), (40, 36))
            sheet.paste(fr.convert('RGB').resize((tw, th), Image.LANCZOS), ((i % cols) * tw, (i // cols) * th)); print(name, i + 1, flush=True)
        sheet.save(f'out7/sheet-{name}.png')


def gallery():
    SEG = 6.0; scenes = [Scene(fn) for fn in SC.OTHERS]; DUR = SEG * len(scenes); tags = [tag(f'{i + 1:02d}  {s.sc["name"].upper()}') for i, s in enumerate(scenes)]

    def frame(t):
        i = min(len(scenes) - 1, int(t / SEG)); lt_ = t - i * SEG; s = scenes[i]
        fr = s.native(10 + lt_).resize((W, H), Image.NEAREST).convert('RGBA'); draw_timer(fr, s.sc, s.sc['labels'][1], 3000 - lt_ - 1); blit(fr, tags[i], (40, 36))
        k = min(lt_, SEG - lt_)
        if k < .25: fr = Image.blend(Image.new('RGBA', (W, H), (0, 0, 0, 255)), fr, k / .25)
        return fr
    n = int(DUR * SR); write_wav('audio7/gallery.wav', A3.cozy(DUR, **MUS[0]) + np.stack([AMB['fire'](n)] * 2, 1) * .5)
    encode(frame, 'audio7/gallery.wav', 'out7/gallery-20-scenes.mp4', dur=DUR)


if __name__ == '__main__':
    import os; os.makedirs('out7', exist_ok=True); os.makedirs('audio7', exist_ok=True)
    cmd = sys.argv[1]
    if cmd == 'sheets': sheets()
    elif cmd == 'demo': demo(int(sys.argv[2]) - 1)
    elif cmd == 'gallery': gallery()
