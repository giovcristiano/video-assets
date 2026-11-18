import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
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


