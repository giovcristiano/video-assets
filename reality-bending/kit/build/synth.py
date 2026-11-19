import json, numpy as np, soundfile as sf
from scipy import signal
SR = 48000
rs = np.random.RandomState(7)
tl = json.load(open('/home/claude/build/timeline.json'))
TOTAL = tl[-1]['start'] + tl[-1]['dur']
N = int(TOTAL * SR) + SR

def T(d): return np.arange(int(d * SR)) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def nf(s):  # 'A4' -> Hz
    name, octv = s[:-1], int(s[-1]); return mtof(12 * (octv + 1) + NOTE[name])
def sos(kind, f, order=2):
    return signal.butter(order, f, btype=kind, fs=SR, output='sos')
def lp(x, f, o=2): return signal.sosfilt(sos('low', min(f, SR / 2 - 100), o), x)
def hp(x, f, o=2): return signal.sosfilt(sos('high', f, o), x)
def bp(x, lo, hi, o=2): return signal.sosfilt(sos('band', [lo, hi], o), x)
def noise(d): return rs.randn(int(d * SR))
def adsr(n, a=.01, d=.1, s=.7, r=.2):
    e = np.ones(n) * s; A, Dd, R = int(a * SR), int(d * SR), int(r * SR)
    A = min(A, n); e[:A] = np.linspace(0, 1, A)
    D2 = min(Dd, max(0, n - A)); e[A:A + D2] = np.linspace(1, s, D2)
    if R > 0 and R < n: e[-R:] *= np.linspace(1, 0, R)
    return e
def expdec(n, tau): return np.exp(-np.arange(n) / (tau * SR))
def saw(f, d, det=0.0, ceil=6000):
    t = T(d); out = np.zeros_like(t)
    for ff in ([f] if det == 0 else [f * (1 - det), f, f * (1 + det)]):
        K = max(1, int(min(40, ceil / ff, (SR / 2) / ff))); ph = rs.rand() * 6.28
        for k in range(1, K + 1): out += np.sin(2 * np.pi * k * ff * t + ph * k) / k
    return out / (3 if det else 1) * .6
def sine(f, d, ph=0): return np.sin(2 * np.pi * f * T(d) + ph)
def pluck(f, d, g=.996, bright=.6):
    n = int(d * SR); P = max(2, int(SR / f)); x = np.zeros(n)
    burst = rs.randn(P); burst = lp(burst, 1500 + bright * 9000)
    x[:P] = burst
    a = np.zeros(P + 2); a[0] = 1; a[P] = -g / 2; a[P + 1] = -g / 2
    y = signal.lfilter([1], a, x)
    y *= adsr(n, .002, .05, 1, min(.05, d / 3)); return y / (np.abs(y).max() + 1e-9)
def fm(f, d, ratio=3.5, idx=4, tau=.6, itau=.25):
    t = T(d); I = idx * np.exp(-t / itau)
    y = np.sin(2 * np.pi * f * t + I * np.sin(2 * np.pi * f * ratio * t)) * np.exp(-t / tau)
    return y * adsr(len(t), .003, .01, 1, .02)
def rhodes(f, d):
    t = T(d); I = 1.6 * np.exp(-t / .5)
    y = np.sin(2 * np.pi * f * t + I * np.sin(2 * np.pi * f * t)) * np.exp(-t / 1.4) + .25 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / .3)
    return y * adsr(len(t), .004, .01, 1, .08)
def marimba(f, d=.6):
    t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .22) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / .05)) * adsr(len(t), .002, .01, 1, .02)
def chirp(f0, f1, d, tau=None):
    t = T(d); f = np.geomspace(f0, f1, len(t)); ph = 2 * np.pi * np.cumsum(f) / SR
    e = np.exp(-t / tau) if tau else adsr(len(t), .005, .02, 1, d * .4); return np.sin(ph) * e
def sweep_noise(d, f0, f1, q=.6):
    x = noise(d); out = np.zeros_like(x); blk = 512; zi = None
    fs = np.geomspace(f0, f1, len(x) // blk + 1)
    for i in range(0, len(x), blk):
        fc = fs[i // blk]; lo, hi = max(40, fc * (1 - q / 2)), min(SR / 2 - 200, fc * (1 + q / 2))
        s = sos('band', [lo, hi]);
        if zi is None or zi.shape != (s.shape[0], 2): zi = np.zeros((s.shape[0], 2))
        out[i:i + blk], zi = signal.sosfilt(s, x[i:i + blk], zi=zi)
    return out
def click(d=.012, lo=1500, hi=6000): return bp(noise(d), lo, hi) * expdec(int(d * SR), d / 4)
def thud(f=60, d=.5, tau=.12): return chirp(f * 1.8, f, d, tau)
def reverb(x, rt=1.8, mix=.3, bright=6000, pre=.012):
    n = int(rt * SR); t = np.arange(n) / SR
    out = np.zeros((len(x) + n, 2))
    for c in range(2):
        ir = rs.randn(n) * np.exp(-t * 6.9 / rt); ir = lp(ir, bright); ir[:int(pre * SR)] = 0; ir /= np.sqrt((ir ** 2).sum())
        cv = signal.fftconvolve(x, ir); out[:len(cv), c] = cv[:len(x) + n]
    dry = np.zeros((len(x) + n, 2)); dry[:len(x), 0] = x; dry[:len(x), 1] = x
    return dry * (1 - mix) + out * mix
def mixa(*a):
    L = max(len(x) for x in a); o = np.zeros(L)
    for x in a: o[:len(x)] += x
    return o
def pan(x, p=0.):
    l, r = np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4); return np.stack([x * l, x * r], 1) * 1.414

class Bus:
    def __init__(self, d): self.b = np.zeros((int(d * SR) + 4 * SR, 2)); self.d = d
    def add(self, x, at, g=1., p=0.):
        if x.ndim == 1: x = pan(x, p)
        i = int(at * SR);
        if i < 0: x = x[-i:]; i = 0
        j = min(len(self.b), i + len(x)); self.b[i:j] += x[:j - i] * g
    def out(self, rt=None, mix=.25, bright=6000):
        y = self.b
        if rt:
            m = (y[:, 0] + y[:, 1]) / 2; s = (y[:, 0] - y[:, 1]) / 2
            wet = reverb(m, rt, 1, bright)[:len(y)]; y = y * (1 - mix) + wet * mix + 0
        return y

def W(i, w, n=0, fb=0.):
    k = 0
    for x in tl[i]['words']:
        if x['w'] == w:
            if k == n: return x['t0']
            k += 1
    return fb

