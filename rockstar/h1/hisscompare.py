#!/usr/bin/env python3
"""Compare the hiss in two masters: for each chapter, the high band (5-16 kHz) in the quiet frames between words, and how
noise-like (flat) that band is. usage: hisscompare.py old.mp4 new.mp4"""
import json, subprocess, sys
import numpy as np
from scipy.signal import stft
R = '/home/claude/rockstar'; SR = 48000

def load(p):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-map', '0:a', '-ac', '1', '-f', 'f32le', '-'],
                                        capture_output=True, check=True).stdout, dtype=np.float32)

A = {k: load(p) for k, p in (('old', sys.argv[1]), ('new', sys.argv[2]))}
off = 0.0
print(f'{"chapter":9s} {"window":>13s}   {"old floor":>9s} {"new floor":>9s}   {"old flat":>8s} {"new flat":>8s}')
for n in range(1, 13):
    tl = json.load(open(f'{R}/rm/src/rs_p{n}.json')); d = round(tl['total'] * 30) / 30
    row = []
    for k in ('old', 'new'):
        x = A[k][int(off * SR): int((off + d) * SR)]
        f, t, Z = stft(x, SR, nperseg=2048, noverlap=1024); P = np.abs(Z) ** 2 + 1e-20
        b = (f >= 5000) & (f <= 16000); hf = 10 * np.log10(P[b].sum(0)); tot = 10 * np.log10(P.sum(0))
        q = tot > np.percentile(tot, 20)                      # skip the black breaths
        floor = np.percentile(hf[q], 10)                     # the quiet frames: what sits under everything
        flat = np.median((np.exp(np.mean(np.log(P[b]), 0)) / np.mean(P[b], 0))[q])
        row += [floor, flat]
    print(f'part {n:2d}   {int(off // 60):2d}:{off % 60:04.1f}-{int((off + d) // 60):2d}:{(off + d) % 60:04.1f}   {row[0]:9.1f} {row[2]:9.1f}   {row[1]:8.2f} {row[3]:8.2f}')
    off += d
