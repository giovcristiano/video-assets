"""Original synthesised music + sound effects for each style test, mixed under the shared narration."""
import numpy as np, soundfile as sf, json, sys, math
from scipy import signal

ROOT = '/home/claude/eco'
SR = 48000
MARKS = json.load(open(f'{ROOT}/vo/marks.json'))
DUR = MARKS['END'][0]
NS = int(DUR * SR) + SR // 2
rng = np.random.default_rng(3)


def M(k):
    return MARKS[k][0]


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def tt(d):
    return np.arange(int(d * SR)) / SR


def lp(x, fc, order=2):
    b, a = signal.butter(order, min(fc, SR * 0.45) / (SR / 2))
    return signal.lfilter(b, a, x)


def hp(x, fc, order=2):
    b, a = signal.butter(order, fc / (SR / 2), 'high')
    return signal.lfilter(b, a, x)


def bp(x, f0, f1):
    b, a = signal.butter(2, [f0 / (SR / 2), min(f1, SR * 0.45) / (SR / 2)], 'band')
    return signal.lfilter(b, a, x)


def fade(x, a=0.004, r=0.02):
    n = len(x)
    na, nr = min(int(a * SR), n // 2), min(int(r * SR), n // 2)
    x = x.copy()
    if na: x[:na] *= np.linspace(0, 1, na)
    if nr: x[-nr:] *= np.linspace(1, 0, nr)
    return x


def tone(f, d, kind):
    t = tt(d)
    if kind == 'marimba':
        x = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 26)
    elif kind == 'vibes':
        x = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 6)) * np.exp(-t * 2.4) * (1 + 0.25 * np.sin(2 * np.pi * 5.2 * t))
    elif kind == 'glock':
        x = np.sin(2 * np.pi * f * t) * np.exp(-t * 5) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9)
    elif kind == 'piano':
        x = sum(np.sin(2 * np.pi * f * k * t * (1 + 0.0004 * k * k)) * np.exp(-t * (1.6 + k * 0.9)) / k for k in range(1, 7))
    elif kind == 'pizz':
        x = signal.sawtooth(2 * np.pi * f * t, 0.5) * np.exp(-t * 11) + 0.3 * np.sin(2 * np.pi * f * t) * np.exp(-t * 6)
        x = lp(x, 2600)
    elif kind == 'pluck':
        x = lp(signal.sawtooth(2 * np.pi * f * t) * np.exp(-t * 6), 1800 + f)
    elif kind == 'square':
        x = lp(signal.square(2 * np.pi * f * t, 0.5) * np.exp(-t * 6), 3200) * 0.6
    elif kind == 'bass':
        x = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 3.2)
    elif kind == 'tribass':
        x = lp(signal.sawtooth(2 * np.pi * f * t, 0.5), 700) * np.exp(-t * 4.5) * 1.3
    elif kind == 'pad':
        x = sum(signal.sawtooth(2 * np.pi * f * dt * t + ph) for dt, ph in ((0.994, 0), (1.0, 1), (1.007, 2)))
        x = lp(x, 900) * 0.33
        a = int(min(0.6, d * 0.3) * SR); r = int(min(0.8, d * 0.4) * SR)
        e = np.ones(len(t)); e[:a] = np.linspace(0, 1, a); e[-r:] = np.linspace(1, 0, r)
        return x * e
    else:
        x = np.sin(2 * np.pi * f * t) * np.exp(-t * 5)
    return fade(x)


def kick(d=0.3, f0=130, f1=42):
    t = tt(d)
    ph = 2 * np.pi * (f1 * t + (f0 - f1) / 18 * (1 - np.exp(-18 * t)))
    return fade(np.sin(ph) * np.exp(-t * 11))


def hat(d=0.05, g=1.0):
    return fade(hp(rng.standard_normal(int(d * SR)), 7000) * np.exp(-tt(d) * 70)) * g


def brush(d=0.16):
    return fade(bp(rng.standard_normal(int(d * SR)), 2500, 9000) * np.exp(-tt(d) * 16)) * 0.6


def snare(d=0.18):
    t = tt(d)
    return fade((bp(rng.standard_normal(len(t)), 1200, 6000) * 0.9 + 0.4 * np.sin(2 * np.pi * 190 * t)) * np.exp(-t * 22))


def shaker(d=0.07):
    return fade(bp(rng.standard_normal(int(d * SR)), 4000, 11000) * np.hanning(int(d * SR))) * 0.5


class Track:
    def __init__(self):
        self.L = np.zeros(NS); self.R = np.zeros(NS)

    def add(self, x, t, g=1.0, pan=0.0):
        i = int(t * SR)
        if i >= NS or i < 0:
            return
        x = x[:NS - i]
        self.L[i:i + len(x)] += x * g * (1 - max(0, pan))
        self.R[i:i + len(x)] += x * g * (1 + min(0, pan))


def reverb(tr, wet=0.2, d=1.1):
    n = int(d * SR)
    out = []
    for k, ch in enumerate((tr.L, tr.R)):
        ir = np.random.default_rng(10 + k).standard_normal(n) * np.exp(-np.arange(n) / SR * (5.5 / d))
        ir = lp(ir, 5000)
        w = signal.fftconvolve(ch, ir)[:NS] * 0.02
        out.append(ch + w * wet)
    tr.L, tr.R = out


# ---------------------------------------------------------------- music presets
PRESETS = {
    1: dict(bpm=112, prog=[[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], lead='marimba', bass='bass', pad=False, kit='pop', arp=[0, 1, 2, 1, 0, 2, 1, 2]),
    2: dict(bpm=96, prog=[[62, 65, 69], [58, 62, 65], [53, 57, 60], [60, 64, 67]], lead='square', bass='bass', pad=True, kit='tick', arp=[0, 2, 1, 2, 0, 2, 1, 2]),
    3: dict(bpm=126, prog=[[65, 69, 72, 74], [62, 65, 69, 72], [67, 70, 74, 77], [60, 64, 67, 70]], lead='vibes', bass='tribass', pad=False, kit='swing', arp=[0, 2, 3, 1]),
    4: dict(bpm=72, prog=[[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], lead='piano', bass='bass', pad=True, kit='pulse', arp=[0, 2, 1, 2]),
    5: dict(bpm=104, prog=[[67, 71, 74], [64, 67, 71], [60, 64, 67], [62, 66, 69]], lead='pizz', bass='tribass', pad=False, kit='toy', arp=[0, 1, 2, 1, 2, 1, 0, 2]),
    6: dict(bpm=84, prog=[[62, 65, 69], [57, 60, 64], [58, 62, 65], [60, 64, 67]], lead='piano', bass='bass', pad=True, kit='pulse', arp=[0, 2, 1, 2]),
    7: dict(bpm=92, prog=[[64, 67, 71], [60, 64, 67], [57, 60, 64], [59, 62, 66]], lead='pluck', bass='bass', pad=True, kit='tick', arp=[0, 2, 1, 2, 0, 1, 2, 1]),
    8: dict(bpm=108, prog=[[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]], lead='pluck', bass='tribass', pad=True, kit='pop', arp=[0, 1, 2, 0, 2, 1, 0, 2]),
}


def music(style):
    p = PRESETS[style]
    beat = 60 / p['bpm']
    bar = beat * 4
    tr, dr = Track(), Track()
    b2, c2, d1, e3, e4 = M('b2'), M('c2'), M('d1'), M('e3'), M('e4')
    # sections: A 0.4..b2 (full) | silence b2..c2 | B c2..e3 (sparser until d1, then full) | build e3..e4 | hit e4
    def section(t):
        if t < 0.4: return None
        if t < b2 - 0.05: return 'A'
        if t < c2 - 0.05: return None
        if t < d1 - 0.1: return 'B0'
        if t < e3 - 0.05: return 'B'
        if t < e4 - 0.02: return 'build'
        return None
    starts = [0.4, c2]
    for s0 in starts:
        t = s0
        i = 0
        while t < DUR:
            sec = section(t)
            if s0 == 0.4 and t >= b2 - 0.05:
                break
            if sec is None and t > c2:
                break
            chord = p['prog'][(i // (8 if style in (4, 6) else 4 if style != 3 else 4)) % 4] if False else p['prog'][int((t - s0) / bar) % 4]
            step = beat / 2
            k = int(round((t - s0) / step))
            onbeat = k % 2 == 0
            barpos = k % 8
            if sec:
                swing = (beat * 0.16 if (style == 3 and not onbeat) else 0)
                # lead arpeggio
                if p['kit'] in ('pulse',):
                    if barpos in (0, 3, 6) and sec != 'build':
                        n = chord[p['arp'][(k // 2) % len(p['arp'])] % len(chord)] + 12
                        tr.add(tone(midi(n), 2.4, p['lead']), t, 0.2, pan=0.2 * math.sin(k))
                else:
                    if sec != 'B0' or onbeat:
                        n = chord[p['arp'][k % len(p['arp'])] % len(chord)] + (12 if style in (1, 5, 2) else 0)
                        tr.add(tone(midi(n), 0.9 if style != 3 else 1.6, p['lead']), t + swing, 0.2 if sec != 'build' else 0.13, pan=0.3 * math.sin(k * 1.7))
                # bass
                if style == 3:
                    if onbeat:
                        walk = [chord[0], chord[1], chord[2], chord[1] + 1][(k // 2) % 4] - 24
                        tr.add(tone(midi(walk), 0.5, p['bass']), t, 0.34)
                elif barpos in (0, 5) or (p['kit'] == 'tick' and onbeat):
                    tr.add(tone(midi(chord[0] - 24), 0.9, p['bass']), t, 0.36 if sec != 'B0' else 0.26)
                # pad once per bar
                if p['pad'] and barpos == 0:
                    for n in chord:
                        tr.add(tone(midi(n - 12), bar * 1.05, 'pad'), t, 0.07)
                # drums
                kit = p['kit']
                full = sec in ('A', 'B')
                if kit == 'pop':
                    if barpos in (0, 4) and full: dr.add(kick(), t, 0.5)
                    if barpos in (2, 6) and full: dr.add(snare(), t, 0.16)
                    dr.add(shaker(), t, 0.10 if full else 0.05, pan=0.3)
                elif kit == 'tick':
                    if barpos == 0 and full: dr.add(kick(0.25, 100, 40), t, 0.42)
                    dr.add(hat(0.03), t, 0.07 if onbeat else 0.035, pan=-0.3)
                elif kit == 'swing':
                    dr.add(brush(), t + swing, 0.16 if onbeat else 0.10, pan=0.25)
                    if barpos in (2, 6) and full: dr.add(hat(0.08), t, 0.10)
                elif kit == 'pulse':
                    if barpos == 0: dr.add(kick(0.5, 70, 34), t, 0.5 if full else 0.3)
                elif kit == 'toy':
                    if barpos in (0, 4) and full: dr.add(kick(0.2, 150, 60), t, 0.36)
                    if barpos in (2, 6): dr.add(tone(midi(84), 0.2, 'glock'), t, 0.05)
                    if not onbeat and full: dr.add(shaker(0.05), t, 0.08, pan=-0.3)
                if sec == 'build':
                    dr.add(hat(0.04), t, 0.09)
                    dr.add(hat(0.04), t + step / 2, 0.07)
            t += step
            i += 1
    # the reveal chord
    chord = p['prog'][0]
    for n in chord + [chord[0] + 12, chord[0] - 12]:
        tr.add(tone(midi(n), 2.6, 'piano' if style in (4, 6, 7) else p['lead']), e4, 0.26)
        tr.add(tone(midi(n - 12), 2.4, 'pad'), e4, 0.10)
    tr.add(tone(midi(chord[0] - 24), 2.0, 'bass'), e4, 0.5)
    reverb(tr, 0.35 if style in (4, 6) else 0.22)
    out = Track()
    out.L = tr.L + dr.L
    out.R = tr.R + dr.R
    return out


# ---------------------------------------------------------------- sound effects
def whoosh(d=0.5, f0=400, f1=4000):
    n = int(d * SR)
    x = rng.standard_normal(n)
    out = np.zeros(n)
    blk = 512
    for i in range(0, n, blk):
        u = i / n
        fc = f0 * (f1 / f0) ** (math.sin(u * math.pi))
        seg = x[max(0, i - blk):i + blk]
        y = bp(seg, fc * 0.6, fc * 1.6)
        out[i:i + blk] = y[-min(blk, n - i):][:min(blk, n - i)] if i else y[:min(blk, n - i)]
    return out * np.hanning(n) * 0.8


def popfx(f=520, up=True):
    t = tt(0.12)
    fr = f * (1 + (0.9 if up else -0.5) * t / 0.12)
    return fade(np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 22))


def ding(f=1320):
    t = tt(1.1)
    return fade((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.01 * t) + 0.25 * np.sin(2 * np.pi * f * 3.02 * t)) * np.exp(-t * 4.5))


def coinfx():
    t = tt(0.5)
    return fade((np.sin(2 * np.pi * 1975 * t) * (t < 0.07) + np.sin(2 * np.pi * 2637 * t) * (t >= 0.07)) * np.exp(-t * 7) * 0.8)


def tick(f=2200):
    t = tt(0.025)
    return fade(np.sin(2 * np.pi * f * t) * np.exp(-t * 160), 0.001, 0.005)


def thud():
    t = tt(0.35)
    return fade(np.sin(2 * np.pi * (60 + 80 * np.exp(-t * 30)) * t) * np.exp(-t * 12) + 0.25 * lp(rng.standard_normal(len(t)), 500) * np.exp(-t * 30))


def riser(d):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = rng.standard_normal(n)
    y = np.zeros(n)
    blk = 1024
    for i in range(0, n, blk):
        u = i / n
        fc = 300 * (9000 / 300) ** u
        seg = x[i:i + blk]
        if len(seg) > 30:
            y[i:i + len(seg)] = bp(seg, fc * 0.7, fc * 1.4)
    tone_ = np.sin(2 * np.pi * np.cumsum(220 * 2 ** (t / d * 1.5)) / SR) * 0.25
    return (y * 0.6 + tone_) * (t / d) ** 2


def impact():
    t = tt(1.8)
    x = np.sin(2 * np.pi * (44 + 60 * np.exp(-t * 14)) * t) * np.exp(-t * 3.2)
    x += lp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 7) * 0.35
    x += hp(rng.standard_normal(len(t)), 6000) * np.exp(-t * 3.5) * 0.10
    return fade(x)


def boing():
    t = tt(0.4)
    f = 300 * (1 + 0.5 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 6)) * (1 - 0.3 * t / 0.4)
    return fade(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6))


def sfx(style):
    s = Track()
    a2, b1, b2, c1, c2, d1, d2, e1, e2, e3, e4 = [M(k) for k in ('a2', 'b1', 'b2', 'c1', 'c2', 'd1', 'd2', 'e1', 'e2', 'e3', 'e4')]
    soft = style in (4, 6, 7)          # the quieter, more cinematic styles
    pitch = {1: 1.0, 2: 0.8, 3: 0.9, 4: 0.7, 5: 1.15, 6: 0.7, 7: 0.85, 8: 1.0}[style]
    s.add(whoosh(0.7, 300, 3000), 0.1, 0.25)
    if not soft:
        s.add(thud(), 0.95 if style != 5 else 0.45, 0.5)
        for k in range(4):
            s.add(popfx(480 * pitch + k * 60), 1.25 + k * 0.12, 0.16, pan=0.4 * (-1) ** k)
    # the counter
    tk = 3.0
    while tk < 5.38:
        u = (tk - 3.0) / 2.4
        s.add(tick((1700 + 900 * u) * pitch), tk, 0.10 if not soft else 0.06)
        tk += 0.045 + 0.05 * u * u
    s.add(ding(1320 * pitch), 5.42, 0.22)
    s.add(popfx(600 * pitch), a2, 0.22)
    s.add(whoosh(0.45, 500, 5000), b1 - 0.45, 0.3)
    s.add(coinfx(), b1 + 0.9, 0.16)
    if not soft:
        for k in range(5):
            s.add(tick(2600 * pitch), b1 + 0.4 + k * 0.22, 0.10)
    s.add(boing() if not soft else popfx(300, False), b2 - 0.02, 0.26)
    s.add(thud(), c1, 0.55)
    s.add(whoosh(0.5, 300, 2500), c2 - 0.5, 0.22)
    s.add(popfx(360 * pitch, False), c2 + 1.6, 0.2)
    for (tl, f) in ((d1 + 0.45, 1175), (d2 + 0.55, 1047)):
        s.add(whoosh(0.35, 800, 5000), tl - 0.4, 0.2)
        s.add(popfx(520 * pitch), tl, 0.22)
        s.add(ding(f * pitch), tl + 0.05, 0.16)
    s.add(whoosh(0.6, 250, 2500), e1 - 0.1, 0.3)
    s.add(thud(), e1 + 0.45, 0.5)
    for k in range(4):
        s.add(coinfx(), e1 + 0.9 + k * 0.42, 0.08, pan=0.3)
    s.add(popfx(440 * pitch), e2 + 0.3, 0.2)
    rd = e4 - e3 + 0.02
    s.add(riser(rd), e3 - 0.02, 0.36)
    s.add(impact(), e4, 0.85)
    s.add(ding(660 * pitch), e4 + 0.03, 0.2)
    s.add(ding(990 * pitch), e4 + 0.12, 0.14)
    return s


def build(style):
    vo, sr = sf.read(f'{ROOT}/vo/vo.wav')
    vo = signal.resample_poly(vo, SR, sr)
    vo = vo / np.max(np.abs(vo)) * 0.7
    v = np.zeros(NS); v[:len(vo)] = vo[:NS]
    m = music(style)
    f = sfx(style)
    mp = max(np.max(np.abs(m.L)), np.max(np.abs(m.R)), 1e-6)
    mg = 0.19 / mp                      # music peak ~ -16.5 dBFS, voice peak -3 dBFS
    # duck the music a little more while the voice is present
    env = lp(np.abs(v), 6)
    env = np.clip(env / (np.max(env) + 1e-9) * 3, 0, 1)
    duck = 1 - 0.35 * env
    # after the last word, let the reveal ring louder
    post = np.clip((np.arange(NS) / SR - M('e4')) / 0.4, 0, 1)
    duck = duck * (1 + 0.9 * post)
    L = v + m.L * mg * duck + f.L * 0.55
    R = v + m.R * mg * duck + f.R * 0.55
    x = np.stack([L, R], 1)
    n_out = int(DUR * SR)
    x = x[:n_out]
    fo = int(0.6 * SR)
    x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    x = np.tanh(x * 1.15) / np.tanh(1.15) * 0.92
    sf.write(f'{ROOT}/vo/mix{style}.wav', x, SR)
    def db(a): return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
    print(style, 'voice rms', round(db(v[v != 0]), 1), 'music rms', round(db(m.L * mg), 1), 'sfx rms', round(db(f.L * 0.55), 1), 'peak', round(float(np.max(np.abs(x))), 2))


if __name__ == '__main__':
    for st in sys.argv[1:]:
        build(int(st))
