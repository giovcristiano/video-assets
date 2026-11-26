#!/usr/bin/env python3
"""Look for 'static' in audio files: broadband, noise-like high-frequency energy (hiss/crackle), and impulsive clicks.
usage: staticscan.py <wav> [<wav> ...] [--from S --to S] [--per 1.0]
Per window it prints: HF level (4-16 kHz, dBFS), HF spectral flatness (1 = white noise, ~0 = tonal),
and the number of clicks (1 ms high-passed spikes 18 dB over their 40 ms neighbourhood)."""
import sys, argparse
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, stft
from scipy.ndimage import median_filter

ap = argparse.ArgumentParser(); ap.add_argument('files', nargs='+'); ap.add_argument('--from', dest='t0', type=float, default=0)
ap.add_argument('--to', dest='t1', type=float, default=None); ap.add_argument('--per', type=float, default=1.0)
a = ap.parse_args()

def analyse(path):
    x, sr = sf.read(path, always_2d=True); x = x.mean(1)
    i0 = int(a.t0 * sr); i1 = int(a.t1 * sr) if a.t1 else len(x); x = x[i0:i1]
    f, t, Z = stft(x, sr, nperseg=1024, noverlap=512); P = np.abs(Z) ** 2
    band = (f >= 4000) & (f <= 16000); Pb = P[band] + 1e-20
    hf = 10 * np.log10(Pb.sum(0) * 2 / 1024 + 1e-20)                      # rough band power
    flat = np.exp(np.mean(np.log(Pb), 0)) / np.mean(Pb, 0)
    full = 10 * np.log10(P.sum(0) * 2 / 1024 + 1e-20)
    # clicks: high-passed signal, 1 ms peak envelope vs its 40 ms median
    h = sosfilt(butter(4, 5000, 'high', fs=sr, output='sos'), x)
    w = int(.001 * sr); env = np.abs(h)[: len(h) // w * w].reshape(-1, w).max(1)
    med = median_filter(env, size=41) + 1e-7
    clk = np.where((env > med * 8) & (env > 10 ** (-50 / 20)))[0] * w / sr
    return t, hf, flat, full, clk

rows = {}
for p in a.files:
    rows[p] = analyse(p)
T = max(r[0][-1] for r in rows.values())
names = [p.split('/')[-1] for p in a.files]
print('window   ' + ''.join(f'{n[:22]:>34s}' for n in names))
print('         ' + ''.join(f'{"HF dB  flat  noisy% clicks":>34s}' for n in names))
k = 0.0
while k < T:
    line = f'{a.t0 + k:7.1f}s '
    for p in a.files:
        t, hf, flat, full, clk = rows[p]
        m = (t >= k) & (t < k + a.per)
        if not m.any(): line += ' ' * 34; continue
        noisy = np.mean((flat[m] > .35) & (hf[m] > -62)) * 100
        nclk = int(((clk >= k) & (clk < k + a.per)).sum())
        line += f'{hf[m].max():>10.1f} {np.median(flat[m]):5.2f} {noisy:7.0f} {nclk:6d}   '
    print(line); k += a.per
