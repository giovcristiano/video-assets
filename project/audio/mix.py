"""Full mix: narration + per-chapter score + SFX for every shot, driven by timeline.json."""
import json, sys, os, wave
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from palette import *  # noqa

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(f"{ROOT}/rm/src/timeline.json"))
OUT = sys.argv[1]
TOTAL = TL['total'] + .5
N = int(TOTAL * SR)
rng = np.random.default_rng(9)

# ---------------------------------------------------------------- narration
vo = np.zeros(N)
for ln in TL['lines']:
    a, r = sf.read(f"{ROOT}/tts/lines/{ln['id']}.wav")
    if a.ndim > 1: a = a.mean(1)
    if r != SR: a = resample_poly(a, SR, r)
    a = hp(a, 70)
    i = int(ln['start'] * SR); n = min(len(a), N - i)
    vo[i:i + n] += a[:n]
vo = vo / (np.max(np.abs(vo)) + 1e-9) * .9
# gentle presence: light compression via soft clip + tiny room
vo = np.tanh(vo * 1.6) / np.tanh(1.6)
vo_st = verb(vo, IR_ROOM, .06)[:N]

# ---------------------------------------------------------------- sfx per shot
sfx = np.zeros((N, 2))


def put(at, s, g=1.0, p=.5):
    if s.ndim == 1: s = pan(s, p)
    i = int(at * SR)
    if i < 0: s = s[-i:]; i = 0
    n = min(len(s), N - i)
    if n > 0: sfx[i:i + n] += s[:n] * g


def powerdown():
    t = tt(.9); f = 400 * np.exp(-t * 4) + 40
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.5) + bp(noise(.9), 200, 3000) * np.exp(-t * 12) * .5
    return norm(y)


def powerup():
    t = tt(.7); f = 60 + 900 * (t / .7) ** 2
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .05) * np.exp(-np.maximum(0, t - .55) * 20))


def ease3(x): return 1 - (1 - x) ** 3


for k, sh in enumerate(TL['shots']):
    s, d, p, tp = sh['start'], sh['dur'], sh['props'], sh['tpl']
    trk = sh.get('tr', 'cut')
    if trk in ('push', 'whip', 'flip'): put(s - .22, whoosh(.45, 300, 5000), .32, rng.uniform(.3, .7))
    elif trk == 'zoom': put(s - .3, whoosh(.5, 200, 3000, rev=True), .3)
    elif trk == 'cut' and k % 2 == 0: put(s, impact(.45, 75, False), .18)
    for lb in p.get('labels', []):
        put(s + lb['at'], tick(2600, .05), .3); put(s + lb['at'], impact(.4, 95, False), .2)
    if tp == 'tv': put(s, bp(noise(.35), 800, 6000) * np.exp(-tt(.35) * 9), .25); put(s + .1, impact(.6, 70, False), .3)
    if tp == 'collage':
        for i in range(len(p['imgs'])): put(s + .1 + i * .45, paper(.4), .45, .3 if i % 2 == 0 else .7); put(s + .45 + i * .45, impact(.4, 90, False), .2)
    if tp == 'icons':
        for i, it in enumerate(p['items']): at = .15 + sum(x.get('gap', .9) for x in p['items'][:i]); put(s + at, impact(.6, 80, False), .35); put(s + at + .5, stamp(), .3) if it.get('ban') else None
    if tp == 'question': put(s + .1, impact(1.0, 50), .6); put(s + .1, braam(29, 2.8), .4)
    if tp == 'endscreen': put(s + .1, shimmer(2.0), .3)
    for pu in p.get('punches', []):
        put(s + pu['at'] - .06, whoosh(.16, 1500, 8000), .22, rng.uniform(.3, .7))
        put(s + pu['at'], impact(.55, 85, False), .3 if pu.get('color') != '#ff3b2f' else .45)
    if tp == 'over':
        p = dict(p['inner']); tp = p.pop('tpl')
        put(s - .18, whoosh(.38, 400, 4500), .14)
    if tp == 'shot':
        put(s - .18, whoosh(.38, 400, 4500), .16, rng.uniform(.3, .7))
        if p.get('flash'): put(s, impact(.8, 60), .4); put(s, glitch(.15), .25)
        if p.get('tag'): put(s + .35, tick(1800, .05), .2)
        continue
    if tp == 'shotline':
        put(s - .1, paper(.45), .45); put(s + .6, whoosh(.5, 2500, 9000), .22)
        continue
    if tp == 'cutout':
        for i in range(len(p['people'])): put(s + .05 + i * .35, paper(.35), .4); put(s + .5 + i * .35, tick(2400, .04), .25)
        continue
    if tp == 'screen':
        put(s - .15, whoosh(.5, 300, 4000), .25); put(s + .4, key(), .15)
        continue
    if tp == 'chapterg':
        put(s - .9, riser(1.0), .4); put(s + .05, impact(1.0, 46), .6); put(s + .05, braam(28, 3.0), .4)
        n = len(p['title'])
        for i in range(n): put(s + .55 + i * .6 / n, key(), .2)
        continue
    if tp == 'titleg':
        put(s - 1.0, riser(1.3), .55); put(s + .35, impact(1.2, 42), .85); put(s + .35, braam(26, 3.6), .7); put(s + .8, shimmer(2.0), .25)
        continue
    if tp not in ('chapter', 'title') and k > 0:
        put(s - .18, whoosh(.38, 400, 4500), .14, rng.uniform(.3, .7))
    if tp == 'date':
        n = len(p['text']); span = min(1.1, d * .5)
        for i in range(n): put(s + .2 + i * span / n, key(), .22, rng.uniform(.4, .6))
        if p.get('sub'): put(s + 1.2, ping(1300), .25)
    elif tp == 'big':
        put(s + .05, impact(.6, 70, False), .32)
        if p.get('glitch'):
            put(s, glitch(.22), .4); put(s + min(1.1, d - .3), glitch(.18), .35); put(s, braam(27, 2.6), .35)
    elif tp == 'lines':
        gap = p.get('gap', .55)
        for i in range(len(p['lines'])): put(s + .05 + i * gap, impact(.4, 90, False), .25)
    elif tp == 'icon':
        put(s + .05, impact(.8), .45); put(s + 1.0, ping(700), .2)
    elif tp == 'logo':
        put(s + .15, whoosh(.65, 200, 3000, rev=True), .35); put(s + .8, braam(29, 3.0), .5); put(s + .9, shimmer(1.8), .2)
    elif tp == 'montage':
        step = d / len(p['cards'])
        for j in range(len(p['cards'])): put(s + j * step - .12, whoosh(.22, 600, 6000), .3); put(s + j * step, impact(.7, 70 - j * 4, False), .5)
    elif tp == 'title':
        put(s - 1.0, riser(1.1), .5); put(s + .1, impact(1.2, 42), .8); put(s + .1, braam(26, 3.6), .7); put(s + .6, shimmer(2.0), .25)
    elif tp == 'chapter':
        put(s - .9, riser(1.0), .4); put(s + .15, impact(1.0, 46), .65); put(s + .15, braam(28, 3.0), .45); put(s + .55, shimmer(1.6), .18)
    elif tp == 'file':
        put(s, paper(.45), .4)
        if p.get('stamp'): put(s + p.get('stampAt', .55), stamp(), .75); put(s + p.get('stampAt', .55), impact(.9, 55), .35)
    elif tp == 'headline':
        put(s, paper(.45), .45); put(s + .55, whoosh(.45, 2500, 9000), .2)
    elif tp == 'quote':
        put(s + .1, impact(.7, 50), .4); put(s + .1, braam(26, 3.0), .3)
    elif tp == 'person':
        put(s, whoosh(.5, 300, 3500), .3); put(s + .3, ping(900), .18)
        for i in range(len(p.get('facts', []))): put(s + .6 + i * .3, tick(2200, .05), .25)
    elif tp == 'pair':
        put(s, whoosh(.45), .3, .3); put(s + .15, whoosh(.45), .3, .7); put(s + .6, impact(.5, 90, False), .25)
    elif tp == 'counter':
        land = s + p.get('land', 1.6); t0 = s + .35; gap = .1
        while t0 < land - .05:
            put(t0, tick(rng.uniform(1800, 2600), .04), .18, rng.uniform(.3, .7)); t0 += gap; gap = max(.035, gap * .93)
        put(land - 1.3, riser(1.3), .35); put(land, impact(1.0, 50), .7); put(land, coins(), .3)
    elif tp == 'bignum':
        h = s + p.get('hitAt', .8); put(s, riser(max(.4, h - s)), .45); put(h, impact(1.1, 48), .7); put(h, shimmer(1.6), .25)
    elif tp == 'bars':
        for i in range(len(p['items'])): put(s + .2 + i * .35, riser(.7), .18); put(s + .9 + i * .35, impact(.5, 90, False), .3)
    elif tp == 'line':
        up = p.get('upto', len(p['points']) - 1); T = max(1.2, d - .8)
        put(s + .2, riser(min(1.5, T)), .15)
        for i in range(1, up + 1):
            x = 1 - (1 - i / up) ** (1 / 3); put(s + .2 + x * (T - .2), ping(1100 + 150 * i), .3)
        if up == 0: put(s + .3, ping(1100), .3)
    elif tp == 'ring':
        put(s + .2, riser(1.6), .3); put(s + 1.8, ping(1600), .4); put(s + 1.8, impact(.6, 80, False), .3)
    elif tp == 'flow':
        for i in range(len(p['from'])): put(s + .5 + i * .4, whoosh(.8, 300, 3000), .3); put(s + 1.3 + i * .4, coins(), .25)
    elif tp == 'timeline':
        put(s, whoosh(1.2, 200, 1500), .28); put(s + .6, tick(2400), .3)
    elif tp == 'list':
        gap = p.get('gap', .5)
        for i in range(len(p['items'])): put(s + .2 + i * gap, impact(.45, 95, False), .3); put(s + .2 + i * gap, tick(2600), .2)
    elif tp == 'agencies':
        for i in range(24): put(s + .25 + i * .085, flip(), .3, .2 + .6 * (i % 8) / 7)
        put(s + d - 1.0, whoosh(.9, 300, 4000, rev=True), .4)
    elif tp == 'pentagon':
        put(s + .05, braam(31, 3.0), .45); put(s + .1, shimmer(1.4), .14)
        for i in range(5): put(s + .9 + i * .06, tick(1200 + i * 120), .2)
    elif tp == 'flag':
        put(s, impact(.6, 80, False), .4); put(s + .42, whoosh(.18, 1500, 7000), .45, .3); put(s + .52, whoosh(.18, 1500, 7000), .45, .7); put(s + .5, stamp(), .35)
    elif tp == 'months':
        for i in range(len(p['items'])): put(s + .15 + i * .42, flip(), .5); put(s + .15 + i * .42, tick(2000 + i * 300, .05), .25)
    elif tp == 'flap':
        for i in range(len(p.get('big', 'ANT'))): put(s + .5 + i * .25 - .45, flap(10, .45), .32)
        put(s + 1.2, flap(14, .55), .25)
    elif tp == 'warn':
        for i in range(int(d * 1.15)): put(s + .1 + i / 1.15, heartbeat(), .55)
        put(s, glitch(.16), .35); put(s + max(.5, d - .7), glitch(.16), .3); put(s, braam(27, 3.0), .3)
    elif tp == 'terminal':
        chars = sum(len(x[1]) for x in p['lines']); T = chars / 34
        for i in range(int(T * 14)): put(s + .3 + i / 14 + rng.uniform(-.02, .02), key(), .1, rng.uniform(.35, .65))
    elif tp == 'versus':
        put(s, whoosh(.4), .3, .25); put(s + .5, whoosh(.4), .3, .75)
        for side in ('left', 'right'):
            if p[side].get('stamp'): at = s + p[side].get('stampAt', 1.0); put(at, stamp(), .6, .3 if side == 'left' else .7); put(at, impact(.7, 60, False), .3)
    elif tp == 'switch':
        put(s + p.get('offAt', .8), powerdown(), .55)
        if p.get('onAt'): put(s + p['onAt'], powerup(), .45); put(s + p['onAt'] + .6, ping(1500), .3)
    elif tp == 'chat':
        for i in range(14): put(s + .2 + i * (d - 1) / 14, tick(1500 + i * 90, .08), .25, rng.uniform(.2, .8))
    elif tp == 'books':
        for i in range(18): put(s + i * .05 + .25, impact(.3, 110, False), .08, rng.uniform(.3, .7))
        put(s + .3, impact(.8, 60), .35)
    elif tp == 'map':
        put(s, whoosh(min(2.2, max(.8, d * .6)), 120, 1600), .3)
        for pin in p.get('pins', []): put(s + pin[1], ping(1350 if pin[2] != 'red' else 620), .28)
    elif tp == 'outro':
        put(s + 1.4, tick(1200, .08), .5); put(s + 1.45, ping(1700), .3)

if TL.get('subscribe'):
    sb = TL['subscribe']; put(sb, whoosh(.4, 600, 5000), .3); put(sb + 1.3, tick(1200, .08), .5); put(sb + 2.1, ping(1700), .35)

# ---------------------------------------------------------------- score
mus = np.zeros((N, 2))


def add_m(at, x, g=1.0):
    i = int(at * SR); n = min(len(x), N - i)
    if n > 0 and i >= 0: mus[i:i + n] += x[:n] * g


def saw(f, t): return 2 * ((f * t) % 1) - 1


def pad(root, iv, d):
    t = tt(d); y = np.zeros_like(t)
    for m in iv:
        for det in (-.1, .1): y += saw(hz(root + m + det), t) * (.7 if m < 12 else .4)
    y = lp(lp(y, 900), 900) * np.minimum(1, t / 1.5) * np.clip((d - t) / 1.2, 0, 1)
    return pan(y, .5)


def ostinato(root, d, bpm=96, notes=(0, 0, 12, 0, 7, 0, 12, 3), bright=1.0):
    step = 60 / bpm / 4; t0 = 0; out = np.zeros((int(d * SR), 2)); k = 0
    while t0 < d - step:
        m = root + notes[k % len(notes)]; t = tt(step * .9)
        y = lp((saw(hz(m), t) + saw(hz(m + .08), t)) * np.exp(-t * 18), 900 + 1800 * bright)
        i = int(t0 * SR); n = min(len(y), len(out) - i)
        out[i:i + n] += pan(y, .35 if k % 2 else .65)[:n] * (.9 if k % 4 == 0 else .6); t0 += step; k += 1
    fade = int(min(1.0, d / 3) * SR); out[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return out


def kicks(d, bpm=96, every=1.0):
    out = np.zeros(int(d * SR)); beat = 60 / bpm * every; t0 = 0
    while t0 < d:
        t = tt(.5); f = 45 + 70 * np.exp(-t * 35)
        kk = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8)
        i = int(t0 * SR); n = min(len(kk), len(out) - i); out[i:i + n] += kk[:n]; t0 += beat
    return pan(out, .5)


L = {ln['id']: ln for ln in TL['lines']}
cards = {sh['line']: sh for sh in TL['shots'] if sh['tpl'] in ('chapter', 'title', 'chapterg')}
import collections
_END = TL['total']
cards = collections.defaultdict(lambda: {'start': _END}, cards)
st = lambda lid: L[lid]['start'] if lid in L else _END
en = lambda lid: (L[lid]['start'] + L[lid]['dur']) if lid in L else _END
# (start, end, root, intervals, bpm, ostinato notes, bright, kick-every or None)
SECTIONS = [
    (0, st('co7') - .45, 45, [0, 7, 12, 15], 96, (0, 0, 12, 0, 7, 0, 12, 3), .5, 1.0),
    (st('co8'), st('co10'), 50, [0, 7, 12, 15], 104, (0, 0, 12, 0, 7, 0, 12, 3), .8, .5),
    (st('co10') + .3, st('co11') + 1.5, 45, [0, 12, 19], None, None, 0, None),
    (st('co11') + 1.5, en('co11') + .3, 45, [0, 7, 12], 112, (0, 12, 0, 7), 1.0, .5),
    (cards['ch1']['start'], cards['ch2']['start'], 50, [0, 3, 7, 10], 88, (0, 7, 12, 7), .3, None),
    (cards['ch2']['start'], cards['ch3']['start'], 52, [0, 3, 7, 12], 96, (0, 0, 12, 0, 3, 0, 12, 7), .5, 1.0),
    (cards['ch3']['start'], cards['ch4']['start'], 53, [0, 4, 7, 11], 96, (0, 7, 12, 16), .6, 2.0),
    (cards['ch4']['start'], cards['ch5']['start'], 48, [0, 3, 7, 10], 104, (0, 0, 12, 0, 10, 0, 7, 0), .8, 1.0),
    (cards['ch5']['start'], cards['ch6']['start'], 45, [0, 1, 7, 12], 92, (0, 0, 1, 0, 0, 0, 7, 1), .4, 2.0),
    (cards['ch6']['start'], cards['ch7']['start'], 50, [0, 4, 7, 14], 112, (0, 12, 7, 12, 0, 12, 4, 12), 1.0, .5),
    (cards['ch7']['start'], st('c7f'), 45, [0, 7, 12, 16], 96, (0, 7, 12, 7), .6, 1.0),
    (st('c7f'), st('c7k'), 45, [0, 1, 7, 12], 92, (0, 0, 1, 0), .4, 2.0),
    (st('c7k'), en('c7n') + 1.5, 45, [0, 7, 12, 15, 19], 100, (0, 0, 12, 0, 7, 0, 12, 3), .8, 1.0),
    (en('c7n') + 1.0, TL['total'], 50, [0, 4, 7, 12], None, None, 0, None),
]
for a, b, root, iv, bpm, notes, bright, ke in SECTIONS:
    d = b - a
    if d <= .5: continue
    add_m(a, pad(root - 12, iv, d + .8), .55)
    if bpm: add_m(a + .4, ostinato(root, d - .4, bpm, notes, bright), .3)
    if ke: add_m(a + .8, kicks(d - 1.2, bpm or 96, ke), .45)
# silence before "here's the crazy part"
i0, i1 = int((st('co7') - .45) * SR), int(st('co8') * SR); f = int(.05 * SR)
mus[i0 - f:i0] *= np.linspace(1, 0, f)[:, None]; mus[i0:i1] = 0
mus = mus / (np.max(np.abs(mus)) + 1e-9)

# ---------------------------------------------------------------- mix with ducking
env = np.convolve(np.abs(vo), np.ones(4800) / 4800, mode='same')
env = env / (env.max() + 1e-9)
venv = np.clip(env * 4, 0, 1)
venv = np.convolve(venv, np.ones(9600) / 9600, mode='same')
dyn = np.ones(N)
# swell: each section ramps from 0.55 to 1.15 so tension builds
for a_, b_, *_ in SECTIONS:
    i, j = int(max(0, a_) * SR), int(min(TOTAL, b_) * SR)
    if j > i: dyn[i:j] = np.linspace(.55, 1.15, j - i)
# deliberate silences just before the big moments
PAUSES = []
for sh in TL['shots']:
    if sh['tpl'] in ('chapterg', 'titleg', 'question'): PAUSES.append(sh['start'])
    if sh['props'].get('flash') or (sh['tpl'] in ('big', 'warn') and sh['props'].get('glitch')): PAUSES.append(sh['start'])
    for pu in sh['props'].get('punches', []):
        if pu.get('color') == '#ff3b2f' or pu.get('size', 0) >= 200: PAUSES.append(sh['start'] + pu['at'])
    inner = sh['props'].get('inner', {})
    if inner.get('tpl') in ('counter', 'bignum'): PAUSES.append(sh['start'] + inner.get('land', inner.get('hitAt', 1.2)))
last = -9
for pt in sorted(PAUSES):
    if pt - last < 5: continue
    last = pt; i0, i1 = int((pt - .5) * SR), int((pt - .02) * SR); f = int(.06 * SR)
    if i0 - f < 0: continue
    dyn[i0 - f:i0] *= np.linspace(1, 0, f); dyn[i0:i1] = 0
    sfx[i0 - f:i0] *= np.linspace(1, .15, f)[:, None]; sfx[i0:i1] *= .15
    put(pt - 1.6, riser(1.1), .3)   # suck-in, then silence, then the hit
print('pause candidates', len(PAUSES))
music_g = .34 * (1 - .55 * venv) * dyn
sfx_g = .55 * (1 - .35 * venv)
mix = vo_st * 1.0 + mus * music_g[:, None] + sfx * sfx_g[:, None]
end = int((TL['total'] + .2) * SR); fo = int(1.2 * SR)
mix[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mix[end:] = 0
mix = np.tanh(mix * 1.15) / np.tanh(1.15)
mix /= max(1, np.max(np.abs(mix)) / .95)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('mix', OUT, round(len(mix) / SR, 1), 's')
