"""Sound design + score for the cold open. Every visual event gets a sound; the score builds, drops to silence, slams back."""
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
cues = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
TOTAL = cues["total"] + 1.5
N = int(TOTAL * SR)
SC = {k: v[0] for k, v in cues["scenes"].items()}
rng = np.random.default_rng(5)


def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
def tt(d): return np.arange(int(d * SR)) / SR
def norm(x): return x / (np.max(np.abs(x)) + 1e-9)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def noise(d): return rng.normal(0, 1, int(d * SR))


def ir(dec=2.2, d=2.6, bright=5000):
    t = tt(d)
    l = lp(noise(d), bright) * np.exp(-t * 6.9 / dec)
    r = lp(noise(d), bright) * np.exp(-t * 6.9 / dec)
    return np.stack([l, r], 1) / 40


IR_BIG, IR_ROOM = ir(2.8, 3.2, 3500), ir(.9, 1.2, 6000)


def verb(x, irr, wet):
    """mono or stereo in -> stereo out"""
    if x.ndim == 1: x = np.stack([x, x], 1)
    out = np.zeros((len(x) + len(irr) - 1, 2))
    out[:len(x)] += x
    for c in range(2):
        out[:, c] += fftconvolve(x[:, c], irr[:, c]) * wet
    return out


def pan(x, p=.5):
    return np.stack([x * np.sqrt(1 - p), x * np.sqrt(p)], 1)


# ---------------------------------------------------------------- sound palette
def whoosh(d=.7, lo=250, hi=3200, rev=False):
    t = tt(d); n = noise(d)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2.2
    if rev: env = (t / d) ** 3 * np.exp(-np.maximum(0, t - .9 * d) * 30)
    # sweep the band centre up then down (doppler)
    fc = lo + (hi - lo) * np.sin(np.pi * t / d) ** 1.5
    y = np.zeros_like(n); blk = 1024
    for i in range(0, len(n), blk):
        c = fc[min(i, len(fc) - 1)]
        y[i:i + blk] = bp(n[max(0, i - 2048):i + blk], c * .55, min(c * 1.8, SR / 2 - 100))[-len(n[i:i + blk]):]
    y = norm(y * env)
    p = np.clip(.5 + .45 * np.sin(np.pi * (t / d - .5)), 0, 1)
    return np.stack([y * np.sqrt(1 - p), y * np.sqrt(p)], 1)


def impact(size=1.0, f0=62, tail=True):
    d = 2.4; t = tt(d)
    f = 30 + (f0 - 30) * np.exp(-t * 4)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6)
    crack = lp(noise(d), 2500) * np.exp(-t * 28) * .9
    metal = sum(np.sin(2 * np.pi * fr * t + k) * np.exp(-t * (9 + k * 3)) for k, fr in enumerate((317, 529, 811, 1243))) * .12
    y = np.tanh((sub * 1.3 + crack + metal) * 1.4)
    y = norm(y) * size
    return verb(y, IR_BIG, .55 if tail else .15)


def braam(note=33, d=2.8):
    t = tt(d); y = np.zeros_like(t)
    for m, g in ((note, 1), (note + 12, .7), (note + 7, .45), (note + 19, .25)):
        for det in (-.07, 0, .07):
            ph = 2 * np.pi * hz(m + det) * t
            y += g * (2 * ((ph / (2 * np.pi)) % 1) - 1)  # saw
    cut = 180 + 2400 * np.exp(-t * 1.6) * np.minimum(1, t / .05)
    out = np.zeros_like(y); blk = 2048
    for i in range(0, len(y), blk):
        out[i:i + blk] = lp(y[max(0, i - 4096):i + blk], cut[i], 2)[-len(y[i:i + blk]):]
    out = np.tanh(out * .5) * np.minimum(1, t / .03) * np.exp(-t * .9)
    return verb(norm(out), IR_BIG, .5)


def riser(d=1.6):
    t = tt(d); k = t / d
    sw = np.sin(2 * np.pi * np.cumsum(180 + 1600 * k ** 2) / SR) * .5
    n = hp(noise(d), 800) * .6
    y = (sw + n) * k ** 2.4
    return verb(norm(y), IR_ROOM, .4)


def tick(f=2400, d=.05, g=1.0):
    t = tt(d)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t * 140) + bp(noise(d), 2500, 9000) * np.exp(-t * 220) * .6
    return norm(y) * g


def key():  # typewriter key
    t = tt(.09)
    y = bp(noise(.09), 1800, 6000) * np.exp(-t * 160) + np.sin(2 * np.pi * 180 * t) * np.exp(-t * 70) * .8
    return norm(y)


def ping(f=1350):
    t = tt(1.5)
    y = (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 4) * np.minimum(1, t / .004)
    return verb(norm(y), IR_BIG, .6)


def paper(d=.4):
    t = tt(d)
    y = bp(noise(d), 1500, 7000) * np.sin(np.pi * t / d) ** 1.5 * (.6 + .4 * np.abs(np.sin(t * 90)))
    return norm(y)


def stamp():
    t = tt(.6)
    thud = np.sin(2 * np.pi * (70 + 60 * np.exp(-t * 40)) * t) * np.exp(-t * 14)
    slap = bp(noise(.6), 400, 4000) * np.exp(-t * 45)
    return verb(norm(np.tanh((thud * 1.4 + slap) * 1.5)), IR_ROOM, .35)


def glitch(d=.22):
    n = int(d * SR); y = np.zeros(n); i = 0
    while i < n:
        seg = int(rng.uniform(.008, .03) * SR)
        kind = rng.integers(3)
        t = np.arange(seg) / SR
        if kind == 0: s = np.sign(np.sin(2 * np.pi * rng.uniform(200, 2000) * t))
        elif kind == 1: s = rng.normal(0, 1, seg)
        else: s = np.round(np.sin(2 * np.pi * rng.uniform(80, 400) * t) * 3) / 3
        y[i:i + seg] = s[: n - i] * rng.uniform(.4, 1); i += seg
    return norm(hp(y, 150)) * .8


def heartbeat():
    t = tt(.7)
    def thump(a): return np.sin(2 * np.pi * (48 + 30 * np.exp(-t * 30)) * t) * np.exp(-t * 18) * a
    y = thump(1.0); s = int(.22 * SR); y[s:] += thump(.7)[: len(y) - s]
    return norm(lp(y, 300))


def flap(n=8, d=.5):
    y = np.zeros(int(d * SR))
    for i in range(n):
        s = int(i / n * d * SR); c = tick(rng.uniform(900, 1600), .04, rng.uniform(.4, .9))
        y[s:s + len(c)] += c[: len(y) - s]
    return y


def shimmer(d=1.6):
    t = tt(d); y = np.zeros_like(t)
    for f in (1760, 2217, 2637, 3322, 3520):
        y += np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * (0.6 + .4 * np.sin(t * rng.uniform(12, 20)))
    y *= np.minimum(1, t / .05) * np.exp(-t * 2.2)
    return verb(norm(y), IR_BIG, .7)


def coins():
    t = tt(1.2); y = np.zeros_like(t)
    for k in range(9):
        s = int(rng.uniform(0, .35) * SR); f = rng.uniform(2500, 5200)
        c = np.sin(2 * np.pi * f * t) * np.exp(-t * rng.uniform(9, 16))
        y[s:] += c[: len(y) - s] * rng.uniform(.3, .8)
    return verb(norm(y), IR_ROOM, .4)


def flip():
    return norm(bp(noise(.12), 700, 5000) * np.exp(-tt(.12) * 40)) * .8 + tick(900, .12, .5)[: int(.12 * SR)]


# ---------------------------------------------------------------- placement
sfx = np.zeros((N, 2))


def put(at, s, g=1.0, p=.5):
    if s.ndim == 1: s = pan(s, p)
    i = int(at * SR)
    if i < 0: s = s[-i:]; i = 0
    n = min(len(s), N - i)
    if n > 0: sfx[i:i + n] += s[:n] * g


S = SC
# date
put(S["date"] + .05, braam(28, 3.4), .35)
for i in range(17): put(S["date"] + .25 + i * (1.1 / 17) + rng.uniform(-.01, .01), key(), .32, rng.uniform(.4, .6))
put(S["date"] + 1.25, ping(), .45)
put(S["date"] + .9, whoosh(1.7, 150, 900), .25)
# president
put(S["president"] - .35, whoosh(.45), .5)
put(S["president"] + .05, impact(.9), .6)
for i in range(4): put(S["president"] + .5 + i * .07, tick(1700 - i * 150, .05), .3)
put(S["president"] + 1.3, ping(700), .25)
# agencies
for i in range(24):
    at = S["agencies"] + .25 + i * .085
    put(at, flip(), .35, .2 + .6 * (i % 8) / 7)
put(S["agencies"] + 2.5, stamp(), .5)
put(S["agencies"] + 2.75, riser(1.2), .35)
put(S["agencies"] + 3.0, whoosh(.9, 300, 4000, rev=True), .45)
# week later
put(S["weeklater"] - .25, whoosh(.5, 300, 5000), .6)
put(S["weeklater"] + .05, impact(.8), .55)
for i in range(5): put(S["weeklater"] + .4 + i * .3, tick(2900 if i % 2 else 2300, .04), .2)
# pentagon
put(S["pentagon"] + .05, braam(31, 3.2), .55)
put(S["pentagon"] + .1, shimmer(1.6), .18)
for i in range(5): put(S["pentagon"] + .9 + i * .06, tick(1200 + i * 120), .25)
# stamp
put(S["stamp"] - .05, paper(.45), .45)
put(S["stamp"] + .55, stamp(), .85)
put(S["stamp"] + .55, impact(1.0, 55), .5)
# adversary
put(S["adversary"] - .2, whoosh(.5, 200, 2500), .5)
for i, d in enumerate((.5, .7, .9, 1.1)): put(S["adversary"] + d, ping(620 - i * 40), .3, .35 + i * .1)
put(S["adversary"] + .2, braam(29, 2.6), .3)
# flags
for k in ("notcn", "notru"):
    put(S[k], impact(.6, 80, False), .45)
    put(S[k] + .42, whoosh(.18, 1500, 7000), .55, .3)
    put(S[k] + .52, whoosh(.18, 1500, 7000), .55, .7)
    put(S[k] + .5, stamp(), .4)
# SF flight
put(S["sf"] - .1, whoosh(2.2, 120, 1800), .55)
put(S["sf"] + 1.35, ping(1500), .5)
put(S["sf"] + 1.4, impact(.5, 90, False), .35)
# crazy part: silence, then slam
put(S["crazy"], braam(26, 3.0), .9)
put(S["crazy"], impact(1.0, 50), .7)
put(S["crazy"], glitch(.22), .5)
put(S["crazy"] + 1.1, glitch(.2), .45)
# months
for i in range(3): put(S["months"] + .15 + i * .42, flip(), .55); put(S["months"] + .15 + i * .42, tick(2000 + i * 300, .05), .3)
for i in range(6): put(S["months"] + i * .3, tick(3000 if i % 2 else 2500, .04), .15)
# counter
land = S["counter"] + 2.4
t = S["counter"] + .4; gap = .11
while t < land - .05:
    put(t, tick(rng.uniform(1800, 2600), .04), .22, rng.uniform(.3, .7)); t += gap; gap = max(.035, gap * .93)
put(land - 1.5, riser(1.5), .5)
put(land, impact(1.1, 50), .85)
put(land, coins(), .4)
put(land + .05, shimmer(1.8), .3)
# ipo
put(S["ipo"] - .25, whoosh(.5, 300, 5000), .55)
for i in range(3): put(S["ipo"] + .5 + i * .25 - .45, flap(10, .45), .4)
put(S["ipo"] + 1.2, flap(14, .55), .3)
for i in range(4): put(S["ipo"] + 1.8 + i * .18, tick(3200, .05), .18)
# trillion
put(S["trillion"], riser(.85), .55)
put(S["trillion"] + .85, impact(1.1, 48), .8)
put(S["trillion"] + .85, shimmer(1.8), .35)
put(S["trillion"] + .85, coins(), .3)
# reveal
put(S["reveal"] + .45, whoosh(.7, 200, 3000, rev=True), .5)
put(S["reveal"] + 1.0, braam(29, 3.4), .9)
put(S["reveal"] + 1.0, impact(1.0, 45), .6)
put(S["reveal"] + 1.1, shimmer(2.0), .35)
# scared
for i in range(int((S["montage"] - S["scared"]) * 1.15)): put(S["scared"] + .1 + i / 1.15, heartbeat(), .8)
for g in (0, 1.6, 2.9): put(S["scared"] + g, glitch(.16), .45)
put(S["scared"], braam(27, 3.6), .4)
# montage
step = (S["title"] - S["montage"]) / 5
for i in range(5):
    put(S["montage"] + i * step - .15, whoosh(.25, 600, 6000), .4, .3 + .1 * i)
    put(S["montage"] + i * step, impact(.75 + .05 * i, 70 - i * 4, False), .6)
# title
put(S["title"] - 1.0, riser(1.15), .6)
put(S["title"] + .15, impact(1.2, 42), .9)
put(S["title"] + .15, braam(26, 4.0), .8)
put(S["title"] + .7, shimmer(2.2), .3)

# ---------------------------------------------------------------- score
mus = np.zeros((N, 2))


def saw(f, t): return 2 * ((f * t) % 1) - 1


def add_m(at, s, g=1.0):
    i = int(at * SR); n = min(len(s), N - i)
    if n > 0: mus[i:i + n] += s[:n] * g


def pad(root, iv, d, g=1.0):
    t = tt(d); y = np.zeros_like(t)
    for m in iv:
        for det in (-.1, .1):
            y += saw(hz(root + m + det), t) * (.7 if m < 12 else .4)
    y = lp(lp(y, 900), 900) * np.minimum(1, t / 1.2) * np.clip((d - t) / 1.0, 0, 1)
    return pan(y * g, .5)


def ostinato(root, d, bpm=96, notes=(0, 0, 12, 0, 7, 0, 12, 3), bright=1.0):
    step = 60 / bpm / 4; t0 = 0; out = np.zeros((int(d * SR), 2)); k = 0
    while t0 < d - step:
        m = root + notes[k % len(notes)]
        t = tt(step * .9)
        y = (saw(hz(m), t) + saw(hz(m + .08), t)) * np.exp(-t * 18)
        y = lp(y, 900 + 1800 * bright)
        p = .35 if k % 2 else .65
        i = int(t0 * SR); n = min(len(y), len(out) - i)
        out[i:i + n] += pan(y, p)[:n] * (.9 if k % 4 == 0 else .6)
        t0 += step; k += 1
    return out


def kick_line(d, bpm=96, every=1.0, g=1.0):
    out = np.zeros(int(d * SR)); beat = 60 / bpm * every; t0 = 0
    while t0 < d:
        t = tt(.5); f = 45 + 70 * np.exp(-t * 35)
        k = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8)
        i = int(t0 * SR); n = min(len(k), len(out) - i)
        out[i:i + n] += k[:n] * g; t0 += beat
    return pan(out, .5)


A, D = 45, 50  # A2, D3
# section 1: build (0 -> crazy)
add_m(0, pad(A - 12, [0, 7, 12, 15], S["crazy"] + .3), .55)
add_m(S["agencies"], ostinato(A, S["crazy"] - S["agencies"], bright=.4), .32)
add_m(S["pentagon"], ostinato(A + 12, S["crazy"] - S["pentagon"], notes=(0, 3, 7, 3), bright=.6), .14)
add_m(S["weeklater"], kick_line(S["crazy"] - S["weeklater"], every=1.0), .55)
# hard silence for "crazy part", music back on the months
add_m(S["months"], pad(D - 12, [0, 7, 12, 15], S["reveal"] - S["months"] + .3), .55)
add_m(S["months"], ostinato(D, S["reveal"] - S["months"], bpm=104, bright=.8), .36)
add_m(S["counter"], kick_line(S["reveal"] - S["counter"], bpm=104, every=.5), .5)
# reveal: drone only, then heartbeat section
add_m(S["reveal"], pad(A - 12, [0, 12, 19], S["montage"] - S["reveal"] + .5), .6)
# montage: full drive
add_m(S["montage"], ostinato(A, S["title"] - S["montage"], bpm=112, bright=1.0), .4)
add_m(S["montage"], kick_line(S["title"] - S["montage"], bpm=112, every=.5), .6)
add_m(S["title"], pad(A - 12, [0, 7, 12, 16], cues["total"] - S["title"] + 1.2), .5)

# hard cut the score right before the crazy part / reveal (tension drops)
def gate(a, b, fade=.04):
    i, j = int(a * SR), int(b * SR); f = int(fade * SR)
    mus[i - f:i] *= np.linspace(1, 0, f)[:, None]; mus[i:j] = 0
gate(S["crazy"] - .45, S["months"] - .02)

mus = mus / (np.max(np.abs(mus)) + 1e-9) * .42

# duck music under big sfx
env = np.abs(sfx).max(1)
env = np.convolve(env, np.ones(2400) / 2400, mode="same")
duck = 1 - np.clip(env * 1.2, 0, .55)
mix = mus * duck[:, None] + sfx * .62
fo = int(1.2 * SR); end = int((cues["total"] + .3) * SR)
mix[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mix[end:] = 0
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
mix /= max(1, np.max(np.abs(mix)) / .95)
pcm = (mix * 32767).astype(np.int16)
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("wrote", OUT, round(len(mix) / SR, 1), "s")
