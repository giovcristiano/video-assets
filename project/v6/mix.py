"""v6 sample mix: narration + real music beds (sidechained, with tails and silences) + real SFX on the picture cues.
Driven by rm/src/v6.json. Usage: python3 mix.py out.wav"""
import json, sys, os, warnings
import numpy as np, librosa, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
from scipy.ndimage import uniform_filter1d
warnings.filterwarnings('ignore')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # the project folder (works on any machine)
REPO = os.environ.get('VIDEO_ASSETS') or (os.path.dirname(ROOT) if os.path.isdir(os.path.join(os.path.dirname(ROOT), 'assets')) else '/home/claude/video-assets')
MUS = REPO + '/assets/music/'
SFXD = REPO + '/'
SR = 48000
TL = json.load(open(f'{ROOT}/rm/src/v6.json'))
IDX = {x['id']: x for x in json.load(open(f'{ROOT}/v6/sfx_index.json'))}
OUT = sys.argv[1] if len(sys.argv) > 1 else f'{ROOT}/v6/v6_mix.wav'
TOTAL = TL['total']; N = int((TOTAL + .2) * SR)
rng = np.random.default_rng(11)
S = {s['name']: s['start'] for s in TL['scenes']}
C = {s['name']: s['cues'] for s in TL['scenes']}
A = lambda sc, cue=None, off=0.: S[sc] + (C[sc][cue] if cue else 0) + off   # absolute time of a cue

db = lambda x: 10 ** (x / 20)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x, axis=0)
eo = lambda x: 1 - (1 - np.clip(x, 0, 1)) ** 3
eio = lambda x: (lambda x: np.where(x < .5, 4 * x ** 3, 1 - (-2 * x + 2) ** 3 / 2))(np.clip(x, 0, 1))
seg = lambda t, a, b: np.clip((t - a) / (b - a), 0, 1)

_cache = {}
def load(path, offset=0., duration=None):
    k = (path, offset, duration)
    if k not in _cache:
        y, _ = librosa.load(path, sr=SR, mono=False, offset=offset, duration=duration)
        if y.ndim == 1: y = np.stack([y, y])
        _cache[k] = y.T.astype(np.float64)
    return _cache[k]

def attack(y):
    m = np.abs(y).max(1); h = 240; r = np.sqrt(uniform_filter1d(m ** 2, 480))[::h]
    d = r[3:] - r[:-3]; return float(np.argmax(d) * h / SR)

sfx = np.zeros((N, 2)); LOG = []
def put(bus, y, at):
    i = int(round(at * SR))
    if i < 0: y = y[-i:]; i = 0
    n = min(len(y), N - i)
    if n > 0: bus[i:i + n] += y[:n]

def fx(i, at, g=-12, align='atk', pitch=0, pan=0., trim=None, fin=.004, fout=.03, lowp=None, highp=None, rev=False, bus=None):
    """place sfx id `i` so that its `align` point (attack / seconds / 0) lands on `at`; gain = peak dBFS"""
    y = load(SFXD + IDX[str(i)]['file']).copy()
    al = attack(y) if align == 'atk' else float(align)
    if trim: a, b = int(trim[0] * SR), int(trim[1] * SR); y = y[a:b]; al = max(0, al - trim[0])
    if rev: y = y[::-1]; al = len(y) / SR - al
    if pitch:
        r = 2 ** (-pitch / 12); y = resample_poly(y, int(round(1000 * r)), 1000, axis=0); al *= r
    if lowp: y = lp(y, lowp)
    if highp: y = hp(y, highp)
    y = y / (np.abs(y).max() + 1e-9) * db(g)
    n = len(y); fi, fo = int(fin * SR), int(fout * SR)
    if fi: y[:fi] *= np.linspace(0, 1, fi)[:, None]
    if fo: y[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if pan: y = y * np.array([np.sqrt(1 - pan), np.sqrt(1 + pan)])[None]
    put(sfx if bus is None else bus, y, at - al)
    LOG.append((round(at, 2), IDX[str(i)]['title'], g))

def freeze(src, dec=5., d=7., bright=3200, shimmer=0., lo=90):
    """hold a slice of real music as a decaying chord cloud (same harmony as the bed)"""
    w = np.hanning(len(src))[:, None]; s = src * w; t = np.arange(int(d * SR)) / SR
    out = np.zeros((len(s) + len(t) - 1, 2))
    for c in range(2):
        irr = lp(rng.normal(0, 1, len(t)), bright) * np.exp(-t * 6.9 / dec)
        out[:, c] = fftconvolve(s[:, c], irr)
    out = hp(out, lo)
    if shimmer:
        up = resample_poly(out, 1, 2, axis=0); up = np.concatenate([up, up[::-1] * .0])[:len(out)]
        e = np.exp(-np.arange(len(up)) / SR * 1.2)[:, None]; out[:len(up)] += hp(up, 400) * e * shimmer
    return out / (np.abs(out).max() + 1e-9)

# ------------------------------------------------------------------ narration
vo = np.zeros(N)
for ln in TL['lines']:
    f = ln['file']
    if not os.path.exists(f): f = f.replace('/home/claude/anthropic_v2', ROOT)   # timeline written on another machine
    a, r = sf.read(f)
    if a.ndim > 1: a = a.mean(1)
    if r != SR: a = resample_poly(a, SR, r)
    a = hp(a, 75); i = int(ln['start'] * SR); n = min(len(a), N - i); vo[i:i + n] += a[:n]
vo = vo / (np.abs(vo).max() + 1e-9) * .92
vo = np.tanh(vo * 1.7) / np.tanh(1.7) * .8
# presence shelf
vo = vo + hp(vo, 3500) * .25
env = np.sqrt(uniform_filter1d(vo ** 2, int(.05 * SR)))
ctl = 200; step = SR // ctl; spk = (env[::step] > db(-40)).astype(float)
spk = np.maximum.reduce([np.roll(spk, -k) for k in range(0, int(.14 * ctl))])       # look-ahead so the bed is down before the word
sm = np.zeros_like(spk); v = 0.
for k, x in enumerate(spk):
    tau = .07 if x > v else .55; v += (x - v) * (1 - np.exp(-1 / (ctl * tau))); sm[k] = v
duck = np.interp(np.arange(N), np.arange(len(sm)) * step, sm)
VO_RMS = 20 * np.log10(np.sqrt(np.mean(vo[env > db(-40)] ** 2)))

# ------------------------------------------------------------------ music
music = np.zeros((N, 2))
def bed(name, t0, t1, off, g, auto, duck_db=-11., fin=.4, fout=.4, lowp=None):
    """track `name`: absolute [t0,t1] plays track time [t0+off, t1+off]; `auto` = [(abs_t, dB)] breakpoints on top of gain g"""
    y = load(MUS + name + '.mp3', offset=t0 + off, duration=t1 - t0).copy()
    n = len(y); t = t0 + np.arange(n) / SR
    a = np.interp(t, [p[0] for p in auto], [p[1] for p in auto]) if auto else 0.
    i0 = int(t0 * SR); d = duck[i0:i0 + n]; n = min(n, len(d)); y, t, d = y[:n], t[:n], d[:n]
    a = a[:n] if hasattr(a, '__len__') else a
    gain = db(g + a + duck_db * d)
    if lowp: y = lp(y, lowp)
    y = y * gain[:, None]
    fi, fo = int(fin * SR), int(fout * SR); y[:fi] *= np.linspace(0, 1, fi)[:, None] ** 2; y[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 2
    put(music, y, t0)
    return y

ECH, INB = 'km_echoes_of_time_v2', 'sb_inbound'
crazy, val, ipo, ttl, fear, blk, p1 = S['crazy'], S['valuation'], S['ipo'], S['title'], S['fear'], S['black'], S['part1']
hitT = A('title', 'anthropic'); scared, then, powerful = A('fear', 'scared'), A('fear', 'then'), A('fear', 'powerful')
v1, v2 = A('wrong', 'very1'), A('wrong', 'very2')

# A: cold open bed. the track's own lift at ~10 s lands on "stop". hard cut into "the crazy part".
bed(ECH, 0, crazy + .05, 0, -3, [(0, 7), (8.5, 7), (10.6, 1), (27, 1), (29.8, 4), (crazy, 4)], fin=1.2, fout=.06)
# B: comes back on the burn into the valuation scene, grows through both numbers
bed(ECH, val - .05, ttl + .6, 60 - val, -3, [(val, 0), (A('valuation', 'nine'), 0), (A('valuation', 'nine', 1.75), 4), (ipo + 1, 1), (A('ipo', 'one'), 1), (A('ipo', 'one', 1.45), 5), (ttl - .4, 3), (ttl + .6, -20)], fin=.12, fout=.5)
# C: the track's big swell: its entrance (236.5 s) lands on the title hit, plateau under "scared", out for the pause, back for "powerful", dies over black
bed(ECH, ttl - 1.4, blk + 3.7, 236.5 - hitT, -4,
    [(ttl - 1.4, 2), (hitT, 0), (fear - .3, 0), (fear + .5, -6), (scared - .2, -7), (scared + .7, -11), (then - .75, -50), (then - .1, -50), (then + .15, -22), (powerful - .05, -9),
     (powerful + .1, -2), (powerful + 1.6, -5), (blk, -10), (blk + 2.0, -22), (blk + 3.7, -55)], fin=1.0, fout=.3)
# held chord on "powerful" (boom + 5 s decaying chord over black)
ch = freeze(load(MUS + ECH + '.mp3', offset=245.3, duration=.5), dec=5.5, d=7.5, bright=2600)
put(music, ch * db(-11), powerful - .05)

# Part 1 card: rising reverse chord under the typing -> hit + shimmering held chord -> silence -> dry narration
tt0 = p1 + 3.05 + 1.05
pc = freeze(load(MUS + INB + '.mp3', offset=28.9, duration=.6), dec=5.0, d=6.2, bright=4200, shimmer=.45)
e = np.clip((np.arange(len(pc)) / SR) / 4.6, 0, 1); pc = pc * (1 - e ** 2.2)[:, None]
put(music, pc * db(-9), tt0 - .04)
rv = freeze(load(MUS + INB + '.mp3', offset=28.9, duration=.6), dec=2.6, d=3.4, bright=1800)[::-1]
rv = rv[-int(3.3 * SR):]; rv[-int(.02 * SR):] *= np.linspace(1, 0, int(.02 * SR))[:, None]
put(music, rv * db(-17), tt0 - 3.3)
# D: Part 1 bed. the track's quiet intro sits under the first line, lifts when Dario arrives; thins before "very," and cuts dead.
y0 = S['y2020']; care = A('wrong', 'care')
bed(INB, y0 + .35, v1, -(y0 - 1.25), 3, [(y0, 0), (S['dario'] - .5, 0), (S['dario'] + 1.5, -3.5), (S['gpt'], -4), (S['two'], -3.5), (S['one'], -3), (care - .3, -3), (v1 - .15, -9), (v1, -9)], fin=.9, fout=.025)

# ------------------------------------------------------------------ sfx
# room tone under the black beats so they are never digital zero (the 0.6 s before Part 1 narration IS)
def tone(t0, t1, g, fi=.6, fo=.8):
    y = load(SFXD + IDX['3081']['file'], offset=6, duration=t1 - t0).copy(); y = y / (np.abs(y).max() + 1e-9) * db(g)
    a, b = int(fi * SR), int(fo * SR); y[:a] *= np.linspace(0, 1, a)[:, None]; y[-b:] *= np.linspace(1, 0, b)[:, None]; put(sfx, y, t0)
tone(0, 5.5, -22, .3, 2.5); tone(crazy - .1, val + .4, -18, .15, .5); tone(then - 1.0, p1 + 9.3, -22, .4, .25)

# 1 date: one tick per day as the counter rolls, thud when it lands on 27, four keys for 2026
b = C['date']['L_co1'] + .95; tt = np.arange(0, 4, 1 / 480); days = np.maximum(1, np.round(1 + 26 * eo(seg(tt, .3, b))))
for k in np.nonzero(np.diff(days))[0]:
    fx(1125, tt[k], -19 + rng.uniform(-2, 1), pitch=rng.uniform(-1, 1), pan=rng.uniform(-.2, .2))
fx(2299, b, -9); fx(559, b, -11, lowp=400)
for k in range(1, 5): fx(2542, b + .55 + k * .1, -15, pitch=-2 + k * .4)

# 2 the order
o = S['order']; c = C['order']
fx(1492, o + .12, -17); fx(2354, o + c['posts'], -11); fx(2357, o + c['posts'] + .04, -17)
for k in range(4): fx(2541, o + c['posts'] + .2 + k * .12, -24)
fx(166, o + c['every'] - .25, -18)
for k in range(12):
    px = np.cos((k * 30 - 90) * np.pi / 180) * .6
    fx(2568, o + c['every'] + k * .085, -23, pitch=k * .5, pan=px)
    fx(2579, o + c['stop'] + k * .15, -12, pitch=-k * .45, pan=px); fx(1487, o + c['stop'] + k * .15, -22, pan=px)
fx(498, o + c['stop'] + 11 * .15 + .12, -9); fx(559, o + c['stop'] + 11 * .15 + .12, -12)

# 3 pentagon
p = S['pentagon']
fx(1471, p + .1, -15); fx(2370, p + .27, -19, align=0, trim=(0, 1.05), fout=.15); fx(2568, p + .92, -22)

# 4 supply chain risk -> adversaries -> not china / russia
r = S['risk']; c = C['risk']
fx(1530, r + .3, -14)
st = r + c['supply']; fx(2182, st, -5, pitch=-4); fx(833, st, -13, pitch=-5); fx(559, st, -6); fx(2782, st, -12, align=0, lowp=900)
adv = r + c['adv']; fx(786, adv, -11); fx(565, adv, -8); fx(2299, adv, -11, pitch=-3)
for k in range(4): fx(900, r + c['usually'] - .1 + .5 + k * .5, -21, pitch=-k * 2.5, pan=(.3, .1, -.2, .5)[k])
for k, nm in enumerate(('cn', 'ru')):
    fx(1476, r + c[nm], -14, pan=.2); fx(2182, r + c[nm] + .02, -10, pitch=-6); fx(2299, r + c[nm] + .02, -13, pitch=-5)

# 5 san francisco: fly in, pin drops
s5 = S['sf']; land = s5 + C['sf']['sf'] + .1
fx(1469, s5 + .45, -19, align=.54); fx(2608, land - .02, -17, align=.5); fx(2573, land, -13); fx(2299, land + .05, -12); fx(1486, land + .05, -17, align=.6, trim=(0, 3.4), fout=1.2)

# 6 the crazy part: music is gone, a clock, then a riser into the number scene
fx(1059, crazy + .08, -13, align=0, trim=(.1, 2.75), fin=.05, fout=.35)
fx(790, val, -12, align=2.5)

# 7 $965 billion
c = C['valuation']; fx(498, val + .02, -8); fx(2182, val + .16, -11, pitch=-3); fx(833, val + .16, -18, pitch=-4)
for x in (.25, .25 + .206 * (c['investors'] - .35), c['investors'] - .1): fx(2568, val + x, -21)
fx(3005, val + c['investors'], -19)
la = val + c['nine'] + 1.75
fx(1053, val + c['nine'], -18, align=0, trim=(.2, 1.9), fin=.25, fout=.04); fx(790, la, -10, align=2.5)
fx(788, la, -4); fx(2908, la, -8); fx(1993, la + .06, -18); fx(1345, la + .05, -14, align=.62)

# 8 going public, $1.4 trillion
c = C['ipo']; fx(1492, ipo + .12, -17); fx(2568, ipo + c['public'] - .15, -22)
for k in range(3): fx(2542, ipo + c['public'] + .35 + k * .22 + .2, -10, pitch=-6 + k); fx(1117, ipo + c['public'] + .35 + k * .22 + .2, -17)
fx(931, ipo + c['public'] + 1.12, -19)
lb = ipo + c['one'] + 1.45
fx(1053, ipo + c['one'], -18, align=0, trim=(.2, 1.6), fin=.2, fout=.04); fx(790, lb, -9, align=2.5, pitch=-2)
fx(2918, lb, -5); fx(788, lb, -3, pitch=-2); fx(1993, lb + .06, -18); fx(1345, lb + .05, -13, align=.62)

# 9 title
fx(790, hitT, -10, align=2.5, pitch=-4); fx(788, hitT, -3); fx(677, hitT, -12); fx(2782, hitT, -10, align=0, lowp=700)

# 10 scared -> (silence) -> the most powerful
fx(559, scared, -8); fx(2594, scared, -19, align=0, trim=(0, .26)); fx(2594, scared + .42, -23, align=0, trim=(0, .2)); fx(490, scared + .85, -14, align=0)
fx(1346, powerful, -11, align=1.06); fx(1348, powerful, -15, align=1.0)
fx(788, powerful, -3); fx(2782, powerful, -9, align=0, lowp=800)
y = load(SFXD + IDX['1330']['file'], offset=2, duration=5.2).copy(); y = hp(y, 500); y = y / (np.abs(y).max() + 1e-9) * db(-27)
k = int(.3 * SR); y[:k] *= np.linspace(0, 1, k)[:, None]; k = int(3 * SR); y[-k:] *= np.linspace(1, 0, k)[:, None]; put(sfx, y, powerful)

# 12 Part 1 card typed into the prompt box
q = 'What is Part 1 called?'
for k, chh in enumerate(q, 1):
    fx(2542 if chh == ' ' else 2541, p1 + .7 + k / len(q) * 1.9, -15 + rng.uniform(-3, 1), pitch=rng.uniform(-1.5, 1.5), pan=rng.uniform(-.15, .15))
send = p1 + 3.05; fx(2568, send, -9); fx(3124, send + .01, -12, align=0)
fx(790, tt0, -15, align=2.5, trim=(1.6, 2.58), fin=.2)
fx(498, tt0, -5); fx(2782, tt0, -9, align=0, lowp=600); fx(677, tt0, -15)
for k in range(1, 12): fx(2541, tt0 + k / 11 * .75, -23)

# 13 rewind to 2020 -> OpenAI
c = C['y2020']; r0, r1 = y0 + c['L_c1a'] + .7, y0 + c['openai'] - .35
fx(1088, r0, -15, align=0, trim=(.2, .2 + (r1 - r0)), fin=.12, fout=.1)
tt = np.arange(0, 3, 1 / 480); yrs = np.round(2026 - 6 * eio(seg(tt, 0, r1 - r0)))
for k in np.nonzero(np.diff(yrs))[0]: fx(1125, r0 + tt[k], -15, pitch=-2)
fx(2299, r1, -12); fx(1492, y0 + c['openai'] - .1, -19); fx(2573, y0 + c['openai'] + .15, -17, pitch=-3)

# 14 dario
d = S['dario']; fx(1471, d + .12, -17); fx(2370, d + .47, -19, align=0, trim=(0, 1.05), fout=.15); fx(3005, d + C['dario']['vp'], -18); fx(2568, d + C['dario']['vp'] + .25, -23)

# 15 gpt-2, gpt-3: bigger, more data, smarter
g = S['gpt']; c = C['gpt']
fx(900, g + c['gpt2'], -18); fx(3184, g + c['gpt3'], -20, align=.15); fx(900, g + c['gpt3'], -18, pitch=-5)
fx(2133, g + c['gpt3'] + 1.2, -24, align=0, trim=(.2, 4.2), fin=.8, fout=1.2); fx(2299, g + c['bigger'], -9, pitch=-3); fx(2299, g + c['data'], -9, pitch=-1); fx(1461, g + c['data'], -22)
fx(2299, g + c['smarter'], -7, pitch=2); fx(559, g + c['smarter'], -10); fx(3108, g + c['smarter'] + .02, -17)

# 16 daniela
dn = S['daniela']; c = C['daniela']
fx(1471, dn + .12, -17); fx(3005, dn + c['daniela'] - .2, -18); fx(2370, dn + c['daniela'] + .02, -19, align=0, trim=(0, 1.1), fout=.15); fx(2998, dn + c['daniela'] + .5, -21, align=0); fx(2568, dn + c['safety'], -21)

# 17-18 two things / one
tw = S['two'] + C['two']['two']; fx(1486, S['two'] + .1, -21, align=.6, trim=(0, 3.0), fout=1.2); fx(790, tw, -15, align=2.5); fx(559, tw, -9); fx(2299, tw, -11); fx(3005, tw + .25, -18)
on = S['one']; fx(1492, on - .02, -21); fx(2299, on + .07, -11, pitch=-2)
for k in range(8): fx(2356, on + C['one']['change'] + k * .07, -19, pitch=-3 + k, pan=np.cos((k * 45 - 90) * np.pi / 180) * .5)
fx(2573, on + C['one']['change'] + .27, -16)

# 19 very ... very wrong
w = S['wrong']; fx(2299, w + C['wrong']['L_c1g'] - .03, -11, pitch=-2)
fx(790, v1, -15, align=2.5, trim=(1.2, 2.58), fin=.3)
fx(1022, v1, -7); fx(565, v1, -7); fx(2594, v1 + .02, -17, align=0, trim=(0, .26))
fx(490, v1 + .40, -5, align=.04, lowp=1800)
fx(565, v2, -2, pitch=-3); fx(788, v2, -3); fx(1343, v2, -7, align=1.51); fx(2951, v2, -11, align=0); fx(678, v2, -11, align=.26, trim=(0, 5.0), fout=1.5)
fx(1022, v2 + 1.3, -13); fx(2594, v2 + 1.32, -20, align=0, trim=(0, .26))

# ------------------------------------------------------------------ master
vo_st = np.stack([vo, vo], 1)
# a little air on the hits only
t = np.arange(int(1.6 * SR)) / SR
irr = np.stack([lp(rng.normal(0, 1, len(t)), 5000) * np.exp(-t * 6.9 / 1.3) for _ in range(2)], 1) / 60
wet = np.stack([fftconvolve(sfx[:, c_], irr[:, c_])[:N] for c_ in range(2)], 1)
sfx_m = sfx + wet * .5
mix = vo_st + music + sfx_m
mix = hp(mix, 28)
# end fade with the picture, start clean
fo = int(1.2 * SR); e0 = int((TOTAL - 1.5) * SR); mix[e0:e0 + fo] *= np.linspace(1, 0, fo)[:, None] ** 1.5; mix[e0 + fo:] = 0
# the dead-silent beat before Part 1 narration
a_, b_ = int((p1 + 9.35) * SR), int((y0 + C['y2020']['L_c1a'] - .02) * SR); mix[a_:b_] *= np.linspace(1, 0, b_ - a_)[:, None] ** 4
pk = np.abs(mix).max(); mix = np.tanh(mix * 1.15) / np.tanh(1.15) * .97 if pk > .97 else mix
sf.write(OUT, mix, SR, subtype='PCM_16')
for nm, x in (('vo', vo_st), ('music', music), ('sfx', sfx_m)): sf.write(OUT.replace('.wav', f'_{nm}.wav'), np.clip(x, -1, 1), SR, subtype='PCM_16')
print('wrote', OUT, 'peak before limit', round(float(pk), 2), 'VO rms dB', round(float(VO_RMS), 1), 'sfx events', len(LOG))
