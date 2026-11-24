"""earnd, simple versions: one painted pixel-art still per video + light animation, chef dialogue and a small timer."""
import sys, math, random
import numpy as np
from PIL import Image, ImageDraw
from common import W, H, clamp, ease_out, ease_io, fade, text_sprite, blit
import v3, v4, v7, hour
import music as M
import audio3 as A3

SR = M.SR; NW, NH = 640, 360; NEAR = Image.NEAREST; INK, ACC = (52, 36, 28), (150, 74, 40)


def load(name): return Image.open(f'ai/{name}.jpg').convert('RGB').resize((NW, NH), Image.BOX).convert('RGBA')


def chef_bust():
    im = Image.open('ai/chef.jpg').convert('RGB').resize((160, 90), Image.BOX); a = np.asarray(im).astype(int); g = a[..., 1] - np.maximum(a[..., 0], a[..., 2])
    alpha = np.where(g > 70, 0, 255).astype(np.uint8); rgb = a.copy(); edge = (g > 25) & (g <= 70); rgb[edge] = (40, 26, 32)
    out = Image.fromarray(np.dstack([rgb.astype(np.uint8), alpha]), 'RGBA'); return out.crop(out.getbbox()).resize((out.getbbox()[2] * 0 + (out.getbbox()[2] - out.getbbox()[0]) * 6, (out.getbbox()[3] - out.getbbox()[1]) * 6), NEAR)


# ------------------------------------------------------------------ effects, drawn on a transparent 640x360 layer
class Rain:
    def __init__(s, rect, n=60, seed=1, col=(150, 178, 226, 150)):
        r = random.Random(seed); s.rect = rect; s.col = col; s.d = [(r.uniform(rect[0], rect[2]), r.uniform(0, 999), r.uniform(190, 300)) for _ in range(n)]

    def draw(s, d, t):
        x0, y0, x1, y1 = s.rect; h = y1 - y0
        for x, off, sp in s.d:
            y = y0 + (off + sp * t) % h; d.line([(x, y), (x - 1, min(y1, y + 6))], fill=s.col)


class Snow:
    def __init__(s, rect, n=46, seed=2):
        r = random.Random(seed); s.rect = rect; s.f = [(r.uniform(rect[0], rect[2]), r.uniform(0, 999), r.uniform(9, 24), r.uniform(0, 6.28), r.choice([1, 1, 2])) for _ in range(n)]

    def draw(s, d, t):
        x0, y0, x1, y1 = s.rect; h = y1 - y0
        for x, off, sp, ph, sz in s.f:
            y = y0 + (off + sp * t) % h; xx = x + math.sin(t * .8 + ph) * 4
            X, Y = int(xx), int(y)
            if x0 <= X < x1 - sz: d.rectangle([X, Y, X + sz - 1, Y + sz - 1], fill=(244, 248, 255, 230))


class Puffs:
    def __init__(s, x, y, height=80, n=7, spread=10, speed=.16, size=7, a=64, col=(236, 236, 244)): s.p = (x, y, height, n, spread, speed, size, a, col)

    def draw(s, d, t):
        x, y, height, n, spread, speed, size, a, col = s.p
        for i in range(n):
            ph = (t * speed + i / n) % 1; yy = y - ph * height; xx = x + math.sin(ph * 5 + i * 1.7 + t * .3) * spread * (.3 + ph); r = 2 + size * ph; al = int(a * (1 - ph) * min(1, ph * 6))
            if al > 3: d.ellipse([xx - r, yy - r * .8, xx + r, yy + r * .8], fill=col + (al,))


class Fire:
    def __init__(s, x0, x1, y, hmax=34, n=None, seed=4):
        r = random.Random(seed); n = n or max(3, int((x1 - x0) / 10)); s.y = y; s.hmax = hmax; s.t = [(x0 + (x1 - x0) * (i + .5) / n + r.uniform(-1, 1), r.uniform(0, 6.28), r.uniform(5, 9), r.uniform(.5, 1)) for i in range(n)]

    def draw(s, d, t):
        for x, ph, sp, k in s.t:
            h = int(s.hmax * k * (.35 + .4 * (math.sin(t * sp + ph) * .5 + .5) + .25 * (math.sin(t * sp * 2.7 + ph * 3) * .5 + .5)))
            for dy in range(h):
                q = dy / h; w = 3 if q < .3 else (2 if q < .6 else (1 if q < .85 else 0)); c = (255, 226, 130) if q < .3 else ((255, 170, 60) if q < .65 else (236, 100, 40)); xx = int(x + math.sin(t * 5 + dy * .3 + ph) * 2.2 * q)
                d.rectangle([xx - w, s.y - dy, xx + w, s.y - dy], fill=c + (int(150 * (1 - q * .7)),))


class Embers:
    def __init__(s, rect, n=16, seed=5):
        r = random.Random(seed); s.rect = rect; s.e = [(r.uniform(rect[0], rect[2]), r.uniform(0, 999), r.uniform(10, 26), r.uniform(0, 6.28)) for _ in range(n)]

    def draw(s, d, t):
        x0, y0, x1, y1 = s.rect; h = y1 - y0
        for x, off, sp, ph in s.e:
            q = ((off + sp * t) % h) / h; y = y1 - q * h; xx = x + math.sin(t * 1.3 + ph) * 6; d.point((xx, y), fill=(255, 190 - int(70 * q), 70, int(255 * (1 - q))))


class Glow:
    def __init__(s, cx, cy, rx, ry, col=(255, 190, 110), peak=70, speed=7, seed=0):
        w, h = int(rx * 2), int(ry * 2); yy, xx = np.mgrid[0:h, 0:w]; dd = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2); al = (np.clip(1 - dd, 0, 1) ** 1.6 * peak)
        al = np.round(al / 6) * 6; s.im = Image.fromarray(np.dstack([np.full((h, w, 3), col, np.uint8), al.astype(np.uint8)]), 'RGBA'); s.xy = (int(cx - rx), int(cy - ry)); s.sp = speed; s.ph = seed * 1.7; s.zero = Image.new('RGBA', s.im.size, (0, 0, 0, 0))

    def put(s, im, t):
        f = .45 + .55 * (.5 + .25 * math.sin(t * s.sp + s.ph) + .25 * math.sin(t * s.sp * 2.3 + s.ph * 2)); im.alpha_composite(Image.blend(s.zero, s.im, round(f * 8) / 8), s.xy)


class Flame:   # a candle flame
    def __init__(s, x, y): s.x, s.y = x, y

    def draw(s, d, t):
        o = int(round(math.sin(t * 9) * .8 + math.sin(t * 23) * .5)); h = 9 + int(math.sin(t * 11) * 1.5); x, y = s.x, s.y
        d.polygon([(x - 3, y), (x + 3, y), (x + 1 + o, y - h), (x + o, y - h - 2)], fill=(255, 176, 60, 255)); d.polygon([(x - 1, y), (x + 1, y), (x + o, y - h + 3)], fill=(255, 244, 190, 255))


# ------------------------------------------------------------------ the five scenes
SCENES = {
    'burger': dict(title='1-burger-by-the-window', mus=0, amb='rain', lines=["Sit down, friend. You've got work to do.", 'Finish it, and this burger is yours.', 'Ready in 50 minutes.'],
                   fx=lambda: [Rain((0, 0, 297, 212), 70), Puffs(418, 150, 76, 7, 9), Puffs(512, 160, 50, 5, 6, a=50)], glows=lambda: [Glow(435, 62, 120, 60, peak=60, speed=5), Glow(584, 58, 40, 26, peak=50, speed=6, seed=2), Glow(410, 215, 150, 50, peak=30, speed=4, seed=3)]),
    'cart': dict(title='2-the-chef-at-his-cart', mus=1, amb='rainfire', lines=['Evening, friend. Got work to do?', "Get it done. I'll fire up the grill.", "Your burger's ready in 50 minutes."],
                 fx=lambda: [Rain((0, 0, 292, 360), 80, col=(150, 178, 226, 105)), Fire(366, 398, 197, 36, n=5), Embers((356, 90, 420, 190), 14), Puffs(392, 150, 70, 6, 10, a=40, col=(200, 196, 196))], glows=lambda: [Glow(384, 180, 90, 70, (255, 160, 70), 80, 8), Glow(325, 108, 46, 46, peak=64, speed=6, seed=2), Glow(330, 330, 120, 40, peak=30, speed=5, seed=3)]),
    'cocoa': dict(title='3-hot-chocolate-in-the-cabin', mus=2, amb='fire', lines=['Cold out there. Stay a while.', 'Do your work. This cocoa will be waiting.', 'Ready in 50 minutes.'],
                  fx=lambda: [Snow((0, 0, 246, 214)), Puffs(432, 168, 150, 9, 14, speed=.12, size=10, a=70), Flame(324, 168), Embers((540, 80, 606, 170), 10)], glows=lambda: [Glow(324, 172, 60, 50, peak=56, speed=9), Glow(572, 140, 110, 90, (255, 150, 60), 70, 7, 2), Glow(450, 250, 140, 60, peak=26, speed=5, seed=3)]),
    'ramen': dict(title='4-ramen-in-the-alley', mus=3, amb='rain', lines=['Long day? Sit. Do your work.', 'Finish it, and this bowl is yours.', 'Ready in 50 minutes.'],
                  fx=lambda: [Rain((0, 0, 236, 332), 90), Puffs(455, 168, 110, 8, 16, speed=.13, size=10, a=64), Puffs(520, 160, 80, 6, 10, a=48)], glows=lambda: [Glow(345, 64, 70, 70, (255, 110, 70), 54, 2.2), Glow(289, 82, 44, 44, (255, 110, 70), 46, 2.6, 2), Glow(515, 30, 90, 70, (255, 110, 70), 54, 1.9, 3)]),
    'pizza': dict(title='5-pizza-from-the-oven', mus=4, amb='fire', lines=["It's nearly done, friend. Are you?", "Finish your work, and it's all yours.", 'Out of the oven in 50 minutes.'],
                  fx=lambda: [Rain((16, 22, 122, 150), 26, col=(160, 186, 232, 150)), Embers((330, 20, 630, 300), 22), Puffs(450, 200, 46, 5, 12, a=34)], glows=lambda: [Glow(575, 150, 130, 110, (255, 150, 60), 80, 7), Glow(450, 240, 170, 70, (255, 160, 80), 30, 5, 2)]),
}


class Scene:
    def __init__(s, key):
        c = SCENES[key]; s.c = c; s.name = c['title']; s.base = load(key); s.fx = c['fx'](); s.gl = c['glows'](); s.lines = c['lines']; s.bust = BUST
        s.times = v7.schedule(s.lines, t0=4.4, seed=3, cps=14.5, gap=.75); s.t_in = 3.4; s.t_out = s.times[-1][-1] + 2.4; s.ts = s.t_out + .6; s.dur = s.ts + 15.0
        wd = max(text_sprite(l, 'vt', 56, INK).width for l in s.lines); s.bw = wd + 120; s.bh = 96 + 68 * len(s.lines)

    def native(s, t):
        im = s.base.copy()
        for g in s.gl: g.put(im, t)
        lay = Image.new('RGBA', (NW, NH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        for f in s.fx: f.draw(d, t)
        im.alpha_composite(lay); return im

    def overlay(s, fr, t):
        a = fade(t, s.t_in, .4) * (1 - ease_io((t - s.t_out) / .5))
        if a > 0:
            sl = (1 - ease_out((t - s.t_in) / .6)) + ease_io((t - s.t_out) / .5); bob = 6 if int(t * 1.3) % 2 else 0; blit(fr, s.bust, (56, H - s.bust.height + int(sl * (s.bust.height + 20)) + bob), 1.0)
            lay = Image.new('RGBA', (s.bw, s.bh + 60), (0, 0, 0, 0)); tb = text_sprite('CHEF', 'vt', 44, ACC, tracking=4); tp = v3.panel(tb.width + 56, 74); tp.alpha_composite(tb, (28, 10)); lay.alpha_composite(tp, (28, 0)); lay.alpha_composite(v3.panel(s.bw, s.bh), (0, 58)); d = ImageDraw.Draw(lay); last = -1
            for i, (line, ts) in enumerate(zip(s.lines, s.times)):
                k = v7.ntyped(ts, t)
                if k: last = i; lay.alpha_composite(text_sprite(line[:k], 'vt', 56, INK), (56, 100 + i * 68))
            if last >= 0:
                k = v7.ntyped(s.times[last], t)
                if k < len(s.lines[last]) or int(t * 3) % 2 == 0: wd = text_sprite(s.lines[last][:k], 'vt', 56, INK).width; d.rectangle([60 + wd, 112 + last * 68, 78 + wd, 152 + last * 68], fill=INK + (220,))
            blit(fr, lay, (44, 36 + (1 - ease_out((t - s.t_in) / .5)) * 16), a)
        if t >= s.ts:
            a = fade(t, s.ts, .8); blit(fr, v7.tsprite('READY IN', 34, (255, 214, 130), 'shadow'), (W - 56, 40), a, 'rt'); blit(fr, v7.tsprite(v4.fmt(3000 - (t - s.ts)), 88, (255, 255, 255), 'shadow'), (W - 52, 76), a, 'rt')

    def amb(s, n):
        k = s.c['amb']; out = np.zeros(n)
        if 'rain' in k: out += A3.rain(n, .026)
        if 'fire' in k: out += A3.fire(n, .05)
        return out


def render(key):
    s = Scene(key); dur = s.dur

    def frame(i):
        t = i / 30; fr = v3.blur_intro(s.native(t), t).resize((W, H), NEAR).convert('RGBA'); s.overlay(fr, t); v7.title(fr, t)
        if t > dur - 1.2: fr = Image.blend(fr, Image.new('RGBA', (W, H), (0, 0, 0, 255)), clamp((t - (dur - 1.2)) / 1.1))
        return fr
    n = int(dur * SR); mm = np.zeros((n, 2), np.float32); mu = A3.cozy(dur + 1, **v7.MUS[s.c['mus']]).astype(np.float32)[:n] * .7; mm[:len(mu)] += mu
    a, e = int(2.8 * SR), int((s.t_out + .5) * SR); mm[a:e] *= .62; am = s.amb(n).astype(np.float32); mm[:, 0] += am; mm[:, 1] += am
    hour.add(mm, 0, v7.typing_bus(n, s.lines, s.times).astype(np.float32)); hour.add(mm, s.ts, v7.start_chime(int(2 * SR), 0.0)); mm[-SR:] *= np.linspace(1, 0, SR, dtype=np.float32)[:, None]
    hour.write_wav(f'audio_h/{s.name}.wav', mm); hour.pipe(frame, int(dur * 30), f'out_s/{s.name}.mp4', 30, f'audio_h/{s.name}.wav')


BUST = chef_bust()
if __name__ == '__main__':
    key = sys.argv[1]
    if len(sys.argv) > 2:
        s = Scene(key); ims = []
        for t in (s.times[-1][-1] - .4, s.ts + 6):
            fr = s.native(t).resize((W, H), NEAR).convert('RGBA'); s.overlay(fr, t); ims.append(fr.convert('RGB').resize((960, 540)))
        sh = Image.new('RGB', (1920, 540)); sh.paste(ims[0], (0, 0)); sh.paste(ims[1], (960, 0)); sh.save(f'/tmp/s_{key}.png'); print(s.dur, s.ts)
    else: render(key)
