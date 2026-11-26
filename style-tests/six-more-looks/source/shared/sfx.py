#!/usr/bin/env python3
"""Procedural sound-effect library (all synthesised, no samples). Writes sfx/<name>.wav (48 kHz mono float).
python3 sfx.py OUTDIR"""
import sys, os, numpy as np, wave
from scipy.signal import butter, sosfilt

SR = 48000
rng = np.random.default_rng(7)
def T(d): return np.arange(int(SR * d)) / SR
def env(d, a=0.005, decay=8.0):
    t = T(d); e = np.exp(-decay * t); n = int(a * SR)
    if n > 0: e[:n] *= np.linspace(0, 1, n)
    return e
def noise(d): return rng.standard_normal(int(SR * d))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def sweep(f0, f1, d, curve='exp'):
    t = T(d); f = f0 * (f1 / f0) ** (t / d) if curve == 'exp' else f0 + (f1 - f0) * t / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def tvbp(x, f0, f1, q=3.0, steps=40):
    # time-varying band-pass by blocks with crossfade
    n = len(x); out = np.zeros(n); blk = n // steps + 1
    for k in range(steps):
        f = f0 * (f1 / f0) ** (k / max(1, steps - 1)); bw = f / q
        y = bp(x, max(30, f - bw), min(SR / 2 - 100, f + bw))
        w = np.zeros(n); s = k * blk; e = min(n, s + blk)
        w[max(0, s - blk // 2):min(n, e + blk // 2)] = 1
        out += y * w
    return out / 2
def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1; return x / m * peak
def pad(x, d=0.02): return np.concatenate([x, np.zeros(int(SR * d))])

S = {}
S['pop'] = sweep(900, 180, .09) * env(.09, .001, 45) + 0.3 * hp(noise(.09), 2000) * env(.09, .0005, 120)
d = .5; x = tvbp(noise(d), 300, 2500, 2.5); t = T(d); S['whoosh'] = x * np.sin(np.pi * t / d) ** 2
d = .28; x = tvbp(noise(d), 1200, 5000, 3); t = T(d); S['swish'] = x * np.sin(np.pi * t / d) ** 1.5
S['thud'] = sweep(110, 45, .35) * env(.35, .002, 12) + 0.5 * lp(noise(.35), 300) * env(.35, .001, 25)
t = T(1.4); S['ding'] = (np.sin(2*np.pi*1318.5*t) + .45*np.sin(2*np.pi*2637*t) + .2*np.sin(2*np.pi*3955*t)) * env(1.4, .002, 3.2)
S['tick'] = hp(noise(.012), 3000) * env(.012, .0003, 400)
S['click'] = bp(noise(.03), 1500, 6000) * env(.03, .0005, 180) + .4 * np.sin(2*np.pi*1800*T(.03)) * env(.03, .0005, 200)
t = T(.7); f = 160 + 90 * np.exp(-4 * t) * np.sin(2 * np.pi * 14 * t); S['boing'] = np.sin(2 * np.pi * np.cumsum(f * 2.2) / SR) * env(.7, .003, 4.5)
S['impact'] = 1.2 * sweep(90, 35, 1.0) * env(1.0, .001, 5) + .8 * lp(noise(1.0), 1800) * env(1.0, .001, 7) + .3 * hp(noise(1.0), 4000) * env(1.0, .0005, 14)
d = 1.4; t = T(d); S['riser'] = (tvbp(noise(d), 300, 6000, 4) + .4 * sweep(200, 1200, d)) * (t / d) ** 2.2
d = .45; t = T(d); carrier = noise(d); mod = 700 + 600 * np.sin(2 * np.pi * 9 * t)
S['scratch'] = sum(bp(carrier, f - 150, f + 150) * ((np.abs(np.sin(2*np.pi*9*t + k)) > .3)) for k, f in enumerate([600, 1100, 1700])) * np.sin(np.pi * t / d)
d = .85; t = T(d); f = 1700 * (300 / 1700) ** (t / d) * (1 + .02 * np.sin(2 * np.pi * 6 * t)); S['slidedown'] = (np.sin(2*np.pi*np.cumsum(f)/SR) + .15*noise(d)*.2) * np.minimum(1, t/.03) * np.minimum(1, (d-t)/.1)
def bell(f, d=1.2): t = T(d); return (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*2.76*t) + .25*np.sin(2*np.pi*f*5.4*t)) * env(d, .002, 3.5)
c = np.zeros(int(SR * 1.6))
for k, f in enumerate([1046.5, 1318.5, 1568]): b = bell(f); s = int(k * .11 * SR); c[s:s+len(b)] += b
S['chime'] = c
t = T(.45); sq = np.sign(np.sin(2*np.pi*110*t)) + .5*np.sign(np.sin(2*np.pi*116*t)); S['buzz'] = lp(sq, 2500) * np.minimum(1, t/.01) * np.minimum(1, (.45-t)/.05)
d = .45; x = bp(noise(d), 1500, 7000); am = np.abs(lp(rng.standard_normal(int(SR*d)), 40)); S['paper'] = x * am / am.max() * np.sin(np.pi * T(d) / d)
k1 = bp(noise(.02), 800, 5000) * env(.02, .0005, 250); k2 = bp(noise(.05), 400, 4000) * env(.05, .0005, 120)
sh = np.zeros(int(SR*.16)); sh[:len(k1)] += k1; sh[int(.07*SR):int(.07*SR)+len(k2)] += k2; S['shutter'] = sh
S['typekey'] = bp(noise(.04), 1000, 5000) * env(.04, .0003, 150) + .6 * sweep(260, 140, .04) * env(.04, .0005, 90)
cash = np.zeros(int(SR*1.4)); b = bell(2093, 1.3); cash[:len(b)] += b
for k in range(6):
    s = int((.05 + k * .045) * SR); g = np.sin(2*np.pi*(3500+400*rng.random())*T(.12)) * env(.12, .0005, 40); cash[s:s+len(g)] += .4 * g
S['cash'] = cash
hb = np.zeros(int(SR*.9)); th = lambda: sweep(70, 40, .16) * env(.16, .003, 22)
for s in (0, .22): x = th(); i = int(s*SR); hb[i:i+len(x)] += x * (1 if s == 0 else .7)
S['heartbeat'] = hb
d = .32; n = int(SR*d); g = np.zeros(n); i = 0
while i < n:
    L = min(n - i, int(SR * (0.005 + .03 * rng.random()))); f = 100 + 2000 * rng.random(); tt = np.arange(L) / SR
    g[i:i+L] = np.sign(np.sin(2*np.pi*f*tt)) * (rng.random() > .25) * .7; i += L
S['glitch'] = g[:n]

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else 'sfx'; os.makedirs(out, exist_ok=True)
    for k, v in S.items():
        y = (pad(norm(v.astype(np.float64))) * 32767).astype(np.int16)
        with wave.open(f'{out}/{k}.wav', 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
    print('wrote', len(S), 'sfx to', out)
