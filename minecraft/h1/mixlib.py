"""Mix library for the first-half parts (generalised from v6/mix.py). Set H1_TL=<timeline name> before importing.
Original header: v6 sample mix: narration + real music beds (sidechained, with tails and silences) + real SFX on the picture cues.
Driven by rm/src/v6.json. Usage: python3 mix.py out.wav"""
import json, sys, os, warnings
import numpy as np, librosa, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
from scipy.ndimage import uniform_filter1d, minimum_filter1d
warnings.filterwarnings('ignore')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # the project folder (works on any machine)
REPO = os.environ.get('VIDEO_ASSETS') or (os.path.dirname(ROOT) if os.path.isdir(os.path.join(os.path.dirname(ROOT), 'assets')) else '/home/claude/video-assets')
MUS = REPO + '/assets/music/'
SFXD = REPO + '/'
SR = 48000
TL = json.load(open(f"{ROOT}/rm/src/{os.environ['H1_TL']}.json"))
IDX = {x['id']: x for x in json.load(open(f'{ROOT}/v6/sfx_index.json'))}
OUT = os.environ.get('H1_OUT') or f"{ROOT}/h1/out/{os.environ['H1_TL']}.wav"
os.makedirs(os.path.dirname(OUT), exist_ok=True)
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
    tau = .07 if x > v else .4; v += (x - v) * (1 - np.exp(-1 / (ctl * tau))); sm[k] = v
duck = np.interp(np.arange(N), np.arange(len(sm)) * step, sm)
VO_RMS = 20 * np.log10(np.sqrt(np.mean(vo[env > db(-40)] ** 2)))
if os.environ.get('H1_VOICE'):                                   # another narrator: bring it to the speech level the mixes were balanced for (the first narrator measured -20.1 dB here)
    _g = float(np.clip(float(os.environ.get('VO_REF', '-20.1')) - VO_RMS, -8, 8)); vo *= db(_g); print('voice', os.environ['H1_VOICE'], 'speech level', round(VO_RMS, 1), 'dB, corrected by', round(_g, 1), 'dB', file=sys.stderr); VO_RMS += _g

# ------------------------------------------------------------------ music
music = np.zeros((N, 2))
MUSIC_TRIM = float(os.environ.get('MUSIC_TRIM', '-0.4'))    # 20 Nov, Gio: "turn the music volume slightly lower" (-2, Nvidia). 22 Nov, Rockstar: at -2 these darker
                                                            # ElevenLabs beds sat about 19 dB under the voice, Nvidia's (approved) 15.5: +3 dB puts the film at that balance.
def bed(name, t0, t1, off, g, auto, duck_db=-11., fin=.4, fout=.4, lowp=None):
    """track `name`: absolute [t0,t1] plays track time [t0+off, t1+off]; `auto` = [(abs_t, dB)] breakpoints on top of gain g"""
    y = load(MUS + name + '.wav', offset=t0 + off, duration=t1 - t0).copy()
    n = len(y); t = t0 + np.arange(n) / SR
    a = np.interp(t, [p[0] for p in auto], [p[1] for p in auto]) if auto else 0.
    i0 = int(t0 * SR); d = duck[i0:i0 + n]; n = min(n, len(d)); y, t, d = y[:n], t[:n], d[:n]
    a = a[:n] if hasattr(a, '__len__') else a
    gain = db(g + a + duck_db * d + MUSIC_TRIM)
    if lowp: y = lp(y, lowp)
    y = y * gain[:, None]
    fi, fo = int(fin * SR), int(fout * SR); y[:fi] *= np.linspace(0, 1, fi)[:, None] ** 2; y[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 2
    put(music, y, t0)
    return y


ECH, INB = 'km_echoes_of_time_v2', 'sb_inbound'
SC = {s['name']: s for s in TL['scenes']}
def tone(t0, t1, g, fi=.6, fo=.8):
    """low room tone so black beats are never digital zero"""
    y = load(SFXD + IDX['3081']['file'], offset=6, duration=min(t1 - t0, 68)).copy(); y = y / (np.abs(y).max() + 1e-9) * db(g)
    a, b = int(fi * SR), int(fo * SR); y[:a] *= np.linspace(0, 1, a)[:, None]; y[-b:] *= np.linspace(1, 0, b)[:, None]; put(sfx, y, t0)

def bed_auto(name, t0, t1, off, level=-25., auto=None, **kw):
    """bed() with the gain worked out from the segment's own loudness, so every track sits at the same level"""
    y = load(MUS + name + '.wav', offset=max(0, t0 + off), duration=t1 - t0); m = y.mean(1); w = SR
    r = np.array([np.sqrt(np.mean(m[i:i + w] ** 2)) for i in range(0, max(1, len(m) - w), w)] or [1e-4])
    g = level - 20 * np.log10(np.median(r) + 1e-7)
    return bed(name, t0, t1, off, float(np.clip(g, -14, 16)), auto or [(t0, 0), (t1, 0)], **kw)

def chord(name, off, t, g=-11, dec=5.5, d=7.5, bright=2600, shimmer=0., fade=None):
    ch = freeze(load(MUS + name + '.wav', offset=off, duration=.55), dec=dec, d=d, bright=bright, shimmer=shimmer)
    if fade: e = np.clip((np.arange(len(ch)) / SR) / fade, 0, 1); ch = ch * (1 - e ** 2.2)[:, None]
    put(music, ch * db(g + MUSIC_TRIM), t - .05)

def roll(t0, t1, g=-19):
    d = min(5.6, max(.3, t1 - t0)); fx(1053, t0, g - 1, align=0, trim=(.2, .2 + d), fin=min(.15, d / 3), fout=.04, lowp=6000)   # v7: the counter is the sound of a number going up (22 Nov: -5 dB, nothing above 6 kHz, so it ticks softly and does not crackle)
KIND = {   # 22 Nov (static): 'paper' -15 -> -18 dB and nothing above 7 kHz; 'mark' 7 kHz; 'roll' -5 dB, 6 kHz; coins 10 kHz
 'pop': lambda t: fx(3005, t, -18), 'tick': lambda t: fx(2568, t, -21), 'ping': lambda t: (fx(2573, t, -15), fx(2299, t + .04, -15)),
 'hit': lambda t: (fx(2299, t, -13), fx(559, t, -18, lowp=500)), 'boom': lambda t: (fx(2299, t, -11), fx(559, t, -13, lowp=400)), 'boom2': lambda t: (fx(2182, t, -13, pitch=-6), fx(559, t, -15, lowp=400)),   # v7: no cinematic booms
 'stamp': lambda t: (fx(2182, t, -11, pitch=-4), fx(833, t, -18, pitch=-5)), 'thud': lambda t: fx(2182, t, -10, pitch=-6),
 'riser': lambda t: None, 'coin': lambda t: fx(1993, t, -18), 'pen': lambda t: fx(2370, t, -19, align=0, trim=(0, 1.05), fout=.15),
 'paper': lambda t: fx(1530, t + .3, -18, lowp=7000), 'snip': lambda t: (fx(2579, t, -12), fx(1487, t, -21)), 'sub': lambda t: fx(559, t, -15, lowp=400),
 'swell': lambda t: fx(786, t, -12), 'shimmer': lambda t: fx(3108, t, -17), 'power': lambda t: fx(3184, t, -21, align=.15), 'heart': lambda t: fx(490, t, -9, align=.04, lowp=1800),
 'whoosh1': lambda t: fx(1471, t, -17), 'whoosh': lambda t: fx(1492, t, -18), 'glitch': lambda t: fx(2594, t + .02, -22, align=0, trim=(0, .26)),
 'camera': lambda t: fx(1133, t, -13), 'bell': lambda t: fx(931, t, -19), 'door': lambda t: fx(201, t, -9), 'lock': lambda t: (fx(196, t, -10), fx(2579, t + .08, -14)),
 'crash': lambda t: fx(2182, t, -12, pitch=-6), 'fire': lambda t: fx(1346, t, -12, align=1.06), 'ring': lambda t: fx(933, t, -17, align=0),
 'rewind': lambda t: fx(1088, t, -15, align=0, trim=(.2, 1.9), fin=.12, fout=.1), 'note': lambda t: fx(2354, t, -12), 'siren': lambda t: None,
 'roll': roll,
 'land': lambda t: (fx(1993, t, -17, lowp=10000), fx(2573, t, -18)),                      # a number lands: coins + a soft interface tick
 'mark': lambda t: fx(2370, t, -21, align=0, trim=(0, .55), fout=.12, lowp=7000),         # highlighter over a real page
 'ui': lambda t: fx(2573, t, -18), 'msg': lambda t: fx(2354, t, -16),
 'msgs': lambda t, n, step: [fx(2354, t + i * step, -19, pitch=-1 + i * .3) for i in range(int(n))],
 'steps': lambda t, n, step: [fx(2182, t + i * step, -18, pitch=-9 + i * .7) for i in range(int(n))],
 'ticks': lambda t, n, step: [fx(2568, t + i * step, -21, pitch=i * .6) for i in range(int(n))],
 'type': lambda t, d, n: [fx(2541, t + (i + 1) / n * d, -16 + rng.uniform(-3, 1), pitch=rng.uniform(-1.5, 1.5), pan=rng.uniform(-.15, .15)) for i in range(int(n))],
}
def auto(first=None, last=None):
    """place the sound tags written in the timeline (h1/build.py) plus a whoosh on every moving transition"""
    on = first is None
    for s in TL['scenes']:
        if s['name'] == first: on = True
        if on:
            if s['enter'] in ('push', 'slide', 'fly', 'burn', 'zoom', 'rise', 'drop', 'side') and s['start'] > .5: fx(1492 if s['enter'] in ('push', 'fly', 'side') else 1471, s['start'] + .12, -19)
            evs = s.get('snd', []); ends = [e[2] for e in evs if e[0] == 'roll' and len(e) > 2 and isinstance(e[2], (int, float))]
            for ev in evs:
                if ev[0] in ('boom', 'boom2', 'riser', 'crash', 'coin', 'hit') and any(abs(ev[1] - x) < .4 for x in ends): continue   # a landing number gets 'land', never a boom
                KIND[ev[0]](ev[1], *ev[2:])
            for x in ends:
                if not any(e[0] == 'land' and abs(e[1] - x) < .4 for e in evs): KIND['land'](x)
        if s['name'] == last: on = False

def card(name, q, title, track, off, g=-9):
    """chapter card typed into the prompt box: keys, send, riser, hit + held shimmering chord in the key of the part's music"""
    p = SC[name]['start']; tt0 = p + 3.05 + 1.05; q = (SC[name].get('props') or {}).get('q', q)   # the card's own question drives the typing
    for k, chh in enumerate(q, 1): fx(2542 if chh == ' ' else 2541, p + .7 + k / len(q) * 1.9, -15 + rng.uniform(-3, 1), pitch=rng.uniform(-1.5, 1.5), pan=rng.uniform(-.15, .15))
    fx(2568, p + 3.05, -9); fx(3124, p + 3.06, -12, align=0); fx(790, tt0, -15, align=2.5, trim=(1.6, 2.58), fin=.2)
    fx(498, tt0, -13); fx(2782, tt0, -14, align=0, lowp=600); fx(677, tt0, -18)
    for k in range(1, len(title) + 1): fx(2541, tt0 + k / len(title) * .75, -23)
    chord(track, off, tt0, g=g, dec=5.0, d=6.2, bright=4200, shimmer=.45, fade=4.6)
    rv = freeze(load(MUS + track + '.wav', offset=off, duration=.6), dec=2.6, d=3.4, bright=1800)[::-1]; rv = rv[-int(3.3 * SR):]; rv[-int(.02 * SR):] *= np.linspace(1, 0, int(.02 * SR))[:, None]
    put(music, rv * db(-17), tt0 - 3.3)
    return (p + 9.35, p + SC[name]['dur'] + .1)       # the dead-silent beat before the narration starts

def part_end(t, track, off, g=-11):
    """section end: boom + a chord from the bed dying over black"""
    fx(2299, t, -14); chord(track, off, t, g=g - 3, dec=1.1, d=1.5)   # v7: a short soft close, not a boom over black

MUS_T0 = float(os.environ.get('MUS_T0', '-33.0'))     # 4 Dec, Rachel (Minecraft): violin swells "WAY too loud ... adjust it to the rest of the music": the music bus is held at one level
def level_music(m, win=.8, cut=-24., boost=14., floor=-72.):
    """slow leveller on the whole music bus: short-term loudness is pulled to MUS_T0 (minus the voice duck), so a swell in a track can't jump out
    and a quiet stretch can't leave a hole; at most `cut` dB down / `boost` dB up, and near-silence (fades, black) is left alone"""
    e = uniform_filter1d(m.mean(1) ** 2, int(win * SR)); r = 10 * np.log10(e + 1e-12)
    tgt = MUS_T0 - 8. * duck[:len(r)]     # under the voice about where it always sat (-41); between lines no higher than -33
    g = np.clip(tgt - r, cut, boost); g[r < floor] = np.minimum(g[r < floor], 0)
    g = minimum_filter1d(g, int(.4 * SR)); g = uniform_filter1d(g, int(.4 * SR))
    print('music leveller: bus level p50 %.1f p95 %.1f dB, gain p5 %.1f p50 %.1f p95 %.1f dB' % (np.percentile(r[r > floor], 50), np.percentile(r[r > floor], 95), *np.percentile(g, [5, 50, 95])), file=sys.stderr)
    return m * db(g)[:, None]

def master(silences=(), fade_out=None):
    vo_st = np.stack([vo, vo], 1); t = np.arange(int(1.6 * SR)) / SR
    irr = np.stack([lp(rng.normal(0, 1, len(t)), 3500) * np.exp(-t * 6.9 / 1.3) for _ in range(2)], 1) / 60   # 22 Nov: 5000 -> 3500 Hz, wet .5 -> .4: no hissy tails
    wet = np.stack([fftconvolve(sfx[:, c_], irr[:, c_])[:N] for c_ in range(2)], 1); sfx_m = sfx + wet * .4
    mus = level_music(music)
    mix = hp(vo_st + mus + sfx_m, 28)
    for a, b in silences:
        a_, b_ = int(a * SR), int(b * SR)
        if b_ > a_: mix[a_:b_] *= np.linspace(1, 0, b_ - a_)[:, None] ** 4
    fo = int((fade_out or .35) * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    pk = np.abs(mix).max(); mix = np.tanh(mix * 1.15) / np.tanh(1.15) * .97 if pk > .97 else mix
    sf.write(OUT, mix, SR, subtype='PCM_16')
    if not os.environ.get('H1_NOSTEMS'):     # the full film skips the stems (disk)
        for nm, x in (('vo', vo_st), ('music', mus), ('sfx', sfx_m)): sf.write(OUT.replace('.wav', f'_{nm}.wav'), np.clip(x, -1, 1), SR, subtype='PCM_16')
    print('wrote', OUT, 'len', round(N / SR, 1), 's peak', round(float(pk), 2), 'sfx events', len(LOG))
