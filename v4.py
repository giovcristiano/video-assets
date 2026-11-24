"""10 text/timer presentation styles + typing SFX + checkpoint messages, over the pixel scenes."""
import math, random, sys, wave
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from common import W, H, FPS, clamp, ease_out, ease_io, fade, text_sprite, blit, encode, FONTS
import v3
from v2 import lines_for, LINE_T, BOX_IN, BOX_OUT, TITLE_END, DUR
import music as M
import audio3 as A3

CPS = 24
TSTART = 16.2
# checkpoint demo (fast-forwards the timer in this preview only)
FF1 = (25.0, 26.2, 25 * 60)          # jump to halfway
CP1 = (26.6, ['Halfway there!', 'Keep going, you\'ve got this.'], 32.0)
FF2 = (33.0, 34.0, 0)                # jump to end of focus block
BREAK_START, BREAK_LEN = 34.2, 5 * 60
CP2 = (34.6, ['Quick break time.', 'Stand up, stretch, sip some water.'], 42.5)
CHANNEL = 'Little Rewards'


def cp_line_times(cp):
    t0, lines, _ = cp
    out, t = [], t0 + 0.4
    for ln in lines:
        out.append(t); t += len(ln) / CPS + 0.5
    return out


CP1_T, CP2_T = cp_line_times(CP1), cp_line_times(CP2)


def typed_at(t, t0, s):
    return s[: int(clamp((t - t0) * CPS, 0, len(s)))]


def fmt(sec):
    sec = max(0, int(math.ceil(sec)))
    return f'{sec // 60:02d}:{sec % 60:02d}'


def timer_state(t):
    """(label, seconds, pulse)"""
    if t < TSTART:
        return 'READY?', 3000, 0
    if t < FF1[0]:
        return 'FOCUS', 3000 - (t - TSTART), math.exp(-(t - TSTART) * 4)
    if t < FF1[1]:
        a = 3000 - (FF1[0] - TSTART); k = ease_io((t - FF1[0]) / (FF1[1] - FF1[0]))
        return '>> PREVIEW', a + (FF1[2] - a) * k, 0
    if t < FF2[0]:
        return 'FOCUS', FF1[2] - (t - FF1[1]), 0
    if t < FF2[1]:
        a = FF1[2] - (FF2[0] - FF1[1]); k = ease_io((t - FF2[0]) / (FF2[1] - FF2[0]))
        return '>> PREVIEW', a * (1 - k), 0
    if t < BREAK_START:
        return 'BREAK', BREAK_LEN, 0
    return 'BREAK', BREAK_LEN - (t - BREAK_START), math.exp(-(t - BREAK_START) * 4)


# ----------------------------------------------------------------- text renderers
@lru_cache(maxsize=4096)
def txt(style, s, size, role):
    """role: ink | acc | timer | label"""
    st = STYLES[style]
    col = st['colors'][role]
    base = text_sprite(s, 'vt', size, col)
    fx = st.get('fx')
    if fx == 'shadow':
        sh = text_sprite(s, 'vt', size, (20, 14, 24))
        im = Image.new('RGBA', (base.width + 12, base.height + 12), (0, 0, 0, 0))
        im.alpha_composite(sh, (9, 9))
        for dx, dy in ((0, 3), (6, 3), (3, 0), (3, 6)):
            im.alpha_composite(sh, (dx, dy))
        im.alpha_composite(base, (3, 3)); return im
    if fx == 'carve':
        hi = text_sprite(s, 'vt', size, (255, 226, 170))
        im = Image.new('RGBA', (base.width + 3, base.height + 3), (0, 0, 0, 0))
        im.alpha_composite(hi, (0, 3)); im.alpha_composite(base, (0, 0)); return im
    if fx in ('glow', 'neon'):
        pad = 24
        im = Image.new('RGBA', (base.width + pad * 2, base.height + pad * 2), (0, 0, 0, 0))
        im.alpha_composite(base, (pad, pad))
        g = im.filter(ImageFilter.GaussianBlur(10 if fx == 'neon' else 6))
        out = Image.new('RGBA', im.size, (0, 0, 0, 0))
        out.alpha_composite(g); out.alpha_composite(g)
        if fx == 'neon':
            core = text_sprite(s, 'vt', size, tuple(min(255, c + 90) for c in col))
            out.alpha_composite(core, (pad, pad))
        else:
            out.alpha_composite(im)
        return out
    if fx == 'chalk':
        arr = np.asarray(base).copy()
        rng = np.random.default_rng(len(s) * 7 + size)
        mask = rng.random(arr.shape[:2]) < 0.18
        arr[..., 3] = np.where(mask, (arr[..., 3] * 0.35).astype(np.uint8), arr[..., 3])
        return Image.fromarray(arr, 'RGBA')
    return base


def offs(style):
    fx = STYLES[style].get('fx')
    return -24 if fx in ('glow', 'neon') else 0


# ----------------------------------------------------------------- containers
def pix_corners(d, w, h, s, col):
    for (cx, cy) in [(0, 0), (w - s, 0), (0, h - s), (w - s, h - s)]:
        d.rectangle([cx, cy, cx + s - 1, cy + s - 1], fill=col)


def box_parchment(w, h):
    return v3.panel(w, h)


def box_dark(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = 4
    d.rectangle([s, s, w - 1 - s, h - 1 - s], fill=(18, 22, 56, 225))
    d.rectangle([s, s, w - 1 - s, h - 1 - s], outline=(255, 255, 255, 255), width=s)
    d.rectangle([3 * s, 3 * s, w - 1 - 3 * s, h - 1 - 3 * s], outline=(96, 116, 210, 255), width=s)
    return im


def box_wood(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = 4
    d.rectangle([0, 0, w - 1, h - 1], fill=(70, 42, 24, 255))
    r = random.Random(w * 3 + h)
    ph = 56
    for i, y in enumerate(range(s * 2, h - s * 2, ph)):
        c = (150 + r.randint(-10, 10), 98 + r.randint(-8, 8), 58)
        d.rectangle([s * 2, y, w - 1 - s * 2, min(h - 1 - s * 2, y + ph - s)], fill=c)
        for _ in range(4):
            gx = r.randint(20, w - 80); gy = y + r.randint(8, ph - 16); d.rectangle([gx, gy, gx + r.randint(30, 90), gy + 3], fill=(c[0] - 22, c[1] - 18, c[2] - 12))
    for (x, y) in [(14, 14), (w - 26, 14), (14, h - 26), (w - 26, h - 26)]:
        d.rectangle([x, y, x + 11, y + 11], fill=(190, 190, 196)); d.rectangle([x + 4, y + 4, x + 7, y + 7], fill=(120, 120, 128))
    return im


def box_sticky(w, h, col=(252, 232, 120)):
    im = Image.new('RGBA', (w + 16, h + 16), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle([12, 12, w + 11, h + 11], fill=(0, 0, 0, 70))
    d.rectangle([0, 0, w - 1, h - 1], fill=col + (255,))
    d.rectangle([0, 0, w - 1, 36], fill=tuple(int(c * .9) for c in col) + (255,))
    for y in range(90, h - 20, 72):
        d.line([(30, y + 58), (w - 30, y + 58)], fill=tuple(int(c * .86) for c in col) + (255,), width=3)
    d.rectangle([w // 2 - 70, -8, w // 2 + 70, 22], fill=(236, 236, 226, 170))  # tape
    return im


def box_chalk(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, h - 1], fill=(128, 86, 48, 255)); d.rectangle([4, 4, w - 5, h - 5], fill=(150, 104, 60, 255))
    d.rectangle([20, 20, w - 21, h - 21], fill=(36, 62, 48, 255))
    rng = np.random.default_rng(w + h)
    arr = np.asarray(im).copy()
    dust = rng.random((h, w)) < 0.04
    inner = np.zeros((h, w), bool); inner[24:h - 24, 24:w - 24] = True
    arr[dust & inner, :3] = (58, 86, 70)
    smudge = Image.fromarray(arr, 'RGBA')
    sd = ImageDraw.Draw(smudge)
    for _ in range(5):
        x, y = rng.integers(40, w - 200), rng.integers(40, h - 60)
        sd.line([(x, y), (x + rng.integers(80, 220), y + rng.integers(-10, 10))], fill=(70, 98, 82, 255), width=10)
    return smudge


def box_terminal(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, h - 1], fill=(6, 14, 8, 236))
    for y in range(0, h, 4):
        d.line([(0, y), (w, y)], fill=(0, 0, 0, 120))
    d.rectangle([0, 0, w - 1, h - 1], outline=(70, 220, 110, 255), width=4)
    d.rectangle([0, 0, w - 1, 34], fill=(70, 220, 110, 255))
    for k, x in enumerate((w - 120, w - 84, w - 48)):
        d.rectangle([x, 10, x + 20, 24], fill=(6, 14, 8, 255))
    return im


def box_receipt(w, h):
    im = Image.new('RGBA', (w + 12, h + 30), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    zig = [(0, h)] + [(x, h + (16 if (x // 16) % 2 else 0)) for x in range(0, w + 1, 16)] + [(w, h), (w, 0), (0, 0)]
    shadow = [(p[0] + 10, p[1] + 10) for p in zig]
    d.polygon(shadow, fill=(0, 0, 0, 70))
    d.polygon(zig, fill=(250, 248, 240, 255))
    for y in (96, h - 70):
        for x in range(30, w - 30, 20):
            d.rectangle([x, y, x + 10, y + 3], fill=(170, 170, 176, 255))
    return im


def box_led(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w - 1, h - 1], fill=(40, 40, 46, 255)); d.rectangle([10, 10, w - 11, h - 11], fill=(14, 8, 8, 255))
    for x in range(14, w - 14, 6):
        for y in range(14, h - 14, 6):
            d.point((x, y), fill=(36, 14, 12, 255))
    return im


def box_bubble(w, h):
    im = Image.new('RGBA', (w + 10, h + 70), (0, 0, 0, 0)); d = ImageDraw.Draw(im); s = 6
    d.rectangle([s * 2, 0, w - 1 - s * 2, h - 1], fill=(40, 30, 40, 255))
    d.rectangle([0, s * 2, w - 1, h - 1 - s * 2], fill=(40, 30, 40, 255))
    d.rectangle([s, s, w - 1 - s, h - 1 - s], fill=(40, 30, 40, 255))
    d.rectangle([s * 2, s, w - 1 - s * 2, h - 1 - s], fill=(255, 252, 246, 255))
    d.rectangle([s, s * 2, w - 1 - s, h - 1 - s * 2], fill=(255, 252, 246, 255))
    # tail
    for i in range(6):
        d.rectangle([120 - i * s, h - s + i * s, 120 + (6 - i) * s, h - s + (i + 1) * s], fill=(40, 30, 40, 255))
        d.rectangle([120 - i * s + s, h - s + i * s, 120 + (6 - i) * s - s, h - s + (i + 1) * s], fill=(255, 252, 246, 255))
    return im


def cat_avatar():
    a = Image.new('RGBA', (26, 22), (0, 0, 0, 0)); d = ImageDraw.Draw(a)
    d.rectangle([3, 6, 22, 21], fill=(240, 150, 70)); d.polygon([(3, 7), (5, 0), (10, 6)], fill=(240, 150, 70)); d.polygon([(15, 6), (20, 0), (22, 7)], fill=(240, 150, 70))
    d.rectangle([8, 12, 9, 13], fill=(40, 30, 40)); d.rectangle([16, 12, 17, 13], fill=(40, 30, 40)); d.rectangle([12, 15, 13, 16], fill=(230, 100, 110))
    d.rectangle([5, 16, 8, 17], fill=(250, 190, 140)); d.rectangle([17, 16, 20, 17], fill=(250, 190, 140))
    return a.resize((104, 88), Image.NEAREST)


CAT = cat_avatar()

STYLES = {
    'parchment': dict(box=box_parchment, tbox=box_parchment, colors=dict(ink=(52, 36, 28), acc=(150, 74, 40), timer=(52, 36, 28), label=(150, 74, 40)), sfx='blip'),
    'bare': dict(box=None, tbox=None, fx='shadow', colors=dict(ink=(255, 250, 240), acc=(255, 210, 130), timer=(255, 255, 255), label=(255, 210, 130)), sfx='blip_hi'),
    'darkwindow': dict(box=box_dark, tbox=box_dark, colors=dict(ink=(255, 255, 255), acc=(255, 214, 110), timer=(255, 255, 255), label=(255, 214, 110)), sfx='blip_lo'),
    'wood': dict(box=box_wood, tbox=box_wood, fx='shadow', colors=dict(ink=(255, 244, 222), acc=(255, 214, 120), timer=(255, 248, 232), label=(255, 214, 120)), sfx='knock'),
    'sticky': dict(box=box_sticky, tbox=lambda w, h: box_sticky(w, h, (250, 176, 196)), rot=(-1.6, 2.0), colors=dict(ink=(60, 50, 42), acc=(196, 56, 56), timer=(60, 40, 50), label=(150, 40, 70)), sfx='pencil'),
    'chalk': dict(box=box_chalk, tbox=box_chalk, fx='chalk', colors=dict(ink=(238, 238, 228), acc=(250, 228, 140), timer=(238, 238, 228), label=(250, 190, 200)), sfx='chalk'),
    'terminal': dict(box=box_terminal, tbox=box_terminal, fx='glow', colors=dict(ink=(120, 255, 150), acc=(200, 255, 210), timer=(140, 255, 170), label=(70, 220, 110)), sfx='key', prefix='> ', top=24),
    'neon': dict(box=None, tbox=None, fx='neon', colors=dict(ink=(255, 110, 200), acc=(255, 200, 90), timer=(110, 230, 255), label=(255, 110, 200)), sfx='zap'),
    'receipt': dict(box=box_receipt, tbox=box_led, colors=dict(ink=(44, 44, 52), acc=(180, 50, 50), timer=(255, 80, 60), label=(255, 160, 80)), sfx='printer', receipt=True, tfx='led'),
    'bubble': dict(box=box_bubble, tbox=box_bubble, colors=dict(ink=(50, 40, 50), acc=(220, 100, 80), timer=(50, 40, 50), label=(220, 100, 80)), sfx='bop', avatar=True),
}


@lru_cache(maxsize=64)
def container(style, kind, w, h):
    st = STYLES[style]
    fn = st['box'] if kind == 'box' else st['tbox']
    return fn(w, h) if fn else None


def led_text(s, size):
    base = text_sprite(s, 'vt', size, (255, 80, 60))
    pad = 20
    im = Image.new('RGBA', (base.width + 2 * pad, base.height + 2 * pad), (0, 0, 0, 0))
    im.alpha_composite(base, (pad, pad))
    g = im.filter(ImageFilter.GaussianBlur(8))
    out = Image.new('RGBA', im.size, (0, 0, 0, 0)); out.alpha_composite(g); out.alpha_composite(g); out.alpha_composite(im)
    return out


def draw_textbox(fr, style, t, lines, starts, pos, size_wh, alpha, slide_t0, kind='box', cursor=True, header='*** YOUR ORDER ***'):
    st = STYLES[style]
    w, h = size_wh
    cont = container(style, kind, w, h)
    layer = Image.new('RGBA', (w + 40, h + 90), (0, 0, 0, 0))
    if cont is not None:
        layer.alpha_composite(cont, (0, 0))
    top = st.get('top', 0)
    x0 = 56
    if st.get('receipt'):
        hdr = txt(style, header, 52, 'acc')
        layer.alpha_composite(hdr, ((w - hdr.width) // 2, 34))
        top = 70
    last = -1
    for i, (line, t0) in enumerate(zip(lines, starts)):
        s = typed_at(t, t0, line)
        if not s:
            continue
        last = i
        role = 'acc' if (i == 0 or (len(lines) == 5 and i == 4)) else 'ink'
        pre = st.get('prefix', '')
        spr = txt(style, pre + s, 68, role)
        o = offs(style)
        layer.alpha_composite(spr, (max(0, x0 + o), max(0, 34 + top + i * 72 + o)))
    if cursor and last >= 0:
        s = typed_at(t, starts[last], lines[last])
        if len(s) < len(lines[last]) or int(t * 3) % 2 == 0:
            pre = st.get('prefix', '')
            wid = text_sprite(pre + s, 'vt', 68, (0, 0, 0)).width
            cc = STYLES[style]['colors']['ink']
            ImageDraw.Draw(layer).rectangle([x0 + wid + 4, 34 + top + last * 72 + 14, x0 + wid + 26, 34 + top + last * 72 + 62], fill=cc + (200,))
    if st.get('avatar'):
        layer.alpha_composite(CAT, (40, h + 2 if h + 90 <= layer.height else h - 90))
    if st.get('rot'):
        layer = layer.rotate(st['rot'][0 if kind == 'box' else 1], resample=Image.BICUBIC, expand=True)
    dy = (1 - ease_out((t - slide_t0) / 0.5)) * 18
    blit(fr, layer, (pos[0], pos[1] + dy), alpha)


def draw_timer(fr, style, t):
    st = STYLES[style]
    label, secs, pulse = timer_state(t)
    a = fade(t, BOX_IN, 0.5)
    if a <= 0:
        return
    w, h = 640, 300
    cont = container(style, 'tbox', w, h)
    layer = Image.new('RGBA', (w + 40, h + 90), (0, 0, 0, 0))
    if cont is not None:
        layer.alpha_composite(cont, (0, 0))
    top = st.get('top', 0)
    lab = txt(style, label, 64, 'label')
    o = offs(style)
    layer.alpha_composite(lab, (max(0, (w - lab.width) // 2), max(0, 22 + top // 2 + o)))
    digits = led_text(fmt(secs), 240) if st.get('tfx') == 'led' else txt(style, fmt(secs), 240, 'timer')
    if pulse > 0.002:
        k = 1 + 0.07 * pulse
        digits = digits.resize((int(digits.width * k), int(digits.height * k)), Image.LANCZOS)
    layer.alpha_composite(digits, (max(0, (w - digits.width) // 2), max(0, 170 + top // 2 - digits.height // 2 + 16)))
    if st.get('rot'):
        layer = layer.rotate(st['rot'][1], resample=Image.BICUBIC, expand=True)
    blit(fr, layer, (W - 48 - 640 - (20 if st.get('rot') else 0), 40), a)


def overlay(fr, t, style, reward):
    L = lines_for(reward)
    # title
    if t < TITLE_END + 0.6:
        a = fade(t, 0.2, 0.6) * (1 - ease_io((t - TITLE_END) / 0.6))
        blit(fr, text_sprite(CHANNEL.lower(), 'vt', 160, (0, 0, 0)), (W // 2 + 7, H // 2 + 7), a * 0.8, 'mm')
        blit(fr, text_sprite(CHANNEL.lower(), 'vt', 160, (255, 255, 255)), (W // 2, H // 2), a, 'mm')
    a = fade(t, BOX_IN, 0.4) * (1 - ease_io((t - BOX_OUT) / 0.5))
    if a > 0:
        draw_textbox(fr, style, t, L, LINE_T, (48, 40), (1080, 430 + (70 if STYLES[style].get('receipt') else 0)), a, BOX_IN)
    for cp, starts in ((CP1, CP1_T), (CP2, CP2_T)):
        t0, lines, t1 = cp
        a = fade(t, t0, 0.4) * (1 - ease_io((t - t1) / 0.5))
        if a > 0:
            wmax = max(text_sprite((STYLES[style].get('prefix', '')) + s, 'vt', 68, (0, 0, 0)).width for s in lines)
            bw = wmax + 140; bh = 34 + 72 * len(lines) + 60 + (70 if STYLES[style].get('receipt') else 0) + STYLES[style].get('top', 0)
            draw_textbox(fr, style, t, lines, starts, (48, 40), (bw, bh), a, t0, header='*** NOTE ***')
    draw_timer(fr, style, t)


# ----------------------------------------------------------------- audio
SR = M.SR
rng = np.random.default_rng(5)


def snd(kind, pitch_jit):
    if kind.startswith('blip') or kind == 'bop':
        f = {'blip': 620, 'blip_hi': 820, 'blip_lo': 440, 'bop': 900}[kind] * pitch_jit
        m = int(0.035 * SR); tt = np.arange(m) / SR
        wave_ = np.where((f * tt) % 1 < 0.5, 1.0, -1.0) if kind != 'bop' else np.sin(2 * np.pi * f * tt * (1 - tt * 4))
        return 0.10 * wave_ * np.exp(-tt / 0.012) * np.minimum(1, tt / 0.002)
    if kind == 'key':
        m = int(0.04 * SR); tt = np.arange(m) / SR
        n = M.hp(rng.standard_normal(m), 2500) * np.exp(-tt / 0.004) * 0.5
        th = np.sin(2 * np.pi * 180 * pitch_jit * tt) * np.exp(-tt / 0.01) * 0.6
        return 0.25 * (n + th)
    if kind == 'printer':
        m = int(0.045 * SR); tt = np.arange(m) / SR
        buzz = np.where((170 * pitch_jit * tt) % 1 < 0.3, 1.0, -1.0) * 0.5 + M.hp(rng.standard_normal(m), 1500) * 0.4
        return 0.12 * buzz * np.minimum(1, tt / 0.003) * np.exp(-tt / 0.03)
    if kind == 'chalk':
        m = int(0.05 * SR); tt = np.arange(m) / SR
        n = M.lp(M.hp(rng.standard_normal(m), 3000), 9000) * np.exp(-tt / 0.012)
        tap = np.sin(2 * np.pi * 900 * pitch_jit * tt) * np.exp(-tt / 0.004)
        return 0.2 * (n * 0.8 + tap * 0.3)
    if kind == 'pencil':
        m = int(0.06 * SR); tt = np.arange(m) / SR
        n = M.lp(M.hp(rng.standard_normal(m), 2000), 6000) * np.sin(np.pi * tt / tt[-1])
        return 0.12 * n
    if kind == 'knock':
        m = int(0.08 * SR); tt = np.arange(m) / SR
        return 0.3 * np.sin(2 * np.pi * 260 * pitch_jit * tt) * np.exp(-tt / 0.018)
    if kind == 'zap':
        m = int(0.05 * SR); tt = np.arange(m) / SR
        f = 1400 * pitch_jit
        return 0.08 * np.sin(2 * np.pi * f * tt + 6 * np.sin(2 * np.pi * 90 * tt)) * np.exp(-tt / 0.015)
    raise ValueError(kind)


def chime(n, at, gain=0.12):
    out = np.zeros(n)
    for k, f in enumerate((880, 1318.5, 1760)):
        m = int(1.2 * SR); tt = np.arange(m) / SR
        s = np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.5) * gain
        M.add(out, s, at + k * 0.09)
    return out


def ff_ticks(n, t0, t1):
    out = np.zeros(n); t = t0
    while t < t1:
        k = (t - t0) / (t1 - t0)
        rate = 18 + 40 * math.sin(math.pi * k)
        M.add(out, snd('key', 1.6) * 0.5, t); t += 1 / rate
    return out


def build_audio(scene, style, path):
    n = int(DUR * SR)
    mus = A3.cozy(DUR, **A3.SCENES[scene])
    amb = {'zoom': A3.sizzle(n) + A3.rain(n, 0.01), 'ramen': A3.rain(n, 0.035), 'pizza': A3.rain(n, 0.02),
           'cafe': A3.birds(n), 'cabin': A3.fire(n, 0.05)}[scene]
    typ = np.zeros(n)
    kind = STYLES[style]['sfx']
    r = random.Random(3)

    def add_line(t0, s):
        for k, ch in enumerate(s):
            if ch != ' ':
                M.add(typ, snd(kind, r.uniform(0.92, 1.1)), t0 + k / CPS)
    for t0, s in zip(LINE_T, lines_for(REWARD[scene])):
        add_line(t0, s)
    for t0, s in zip(CP1_T, CP1[1]):
        add_line(t0, s)
    for t0, s in zip(CP2_T, CP2[1]):
        add_line(t0, s)
    typ += chime(n, TSTART) + chime(n, CP1[0], 0.1) + chime(n, BREAK_START, 0.1)
    typ += ff_ticks(n, *FF1[:2]) + ff_ticks(n, *FF2[:2])
    # duck music a touch under the typing
    duck = np.ones(n)
    for a_, b_ in ((BOX_IN, BOX_OUT), (CP1[0], CP1[2]), (CP2[0], CP2[2])):
        duck[int(a_ * SR):int(b_ * SR)] = 0.78
    duck = M.lp(duck, 3)
    st = mus * duck[:, None] + np.stack([amb + typ, (amb + typ) * 0.96], 1)
    st = st / np.max(np.abs(st)) * 0.78
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


REWARD = {'zoom': 'burger & fries', 'ramen': 'ramen', 'pizza': 'pizza', 'cafe': 'iced coffee', 'cabin': 'hot chocolate'}
COMBOS = [
    (1, 'parchment', 'cabin'), (2, 'bare', 'ramen'), (3, 'darkwindow', 'pizza'), (4, 'wood', 'ramen'), (5, 'sticky', 'cafe'),
    (6, 'chalk', 'cafe'), (7, 'terminal', 'pizza'), (8, 'neon', 'zoom'), (9, 'receipt', 'zoom'), (10, 'bubble', 'cabin'),
]


def build(idx):
    _, style, scene = COMBOS[idx - 1]
    native, _ = v3.SCENES[scene]()

    def frame(t):
        im = v3.blur_intro(native(t), t)
        fr = im.resize((W, H), Image.NEAREST).convert('RGBA')
        overlay(fr, t, style, REWARD[scene])
        return fr
    return frame, style, scene


if __name__ == '__main__':
    idx = int(sys.argv[1]); mode = sys.argv[2] if len(sys.argv) > 2 else 'video'
    frame, style, scene = build(idx)
    if mode == 'stills':
        for tt in [9.0, 29.5, 38.0]:
            frame(tt).convert('RGB').resize((960, 540)).save(f'/tmp/v4_{idx}_{tt}.png')
    else:
        ap = f'audio4/{idx:02d}.wav'
        build_audio(scene, style, ap)
        encode(frame, ap, f'out4/style{idx:02d}-{style}-{scene}.mp4', dur=DUR)
