#!/usr/bin/env python3
"""vreport.py <scan.npz> <concat.txt> : flashes (A B A), black frames, long freezes, and jumps at the joins between pieces."""
import sys, subprocess, numpy as np
z = np.load(sys.argv[1]); d1, d2, m = z['d1'], z['d2'], z['mean']; n = len(d1)
fl = [i for i in range(1, n - 1) if d1[i] > 6 and d1[i + 1] > 6 and d2[i + 1] < 0.35 * min(d1[i], d1[i + 1])]
print('one-frame flashes:', [(i, round(i / 30, 2)) for i in fl][:20])
blk = np.where(m < 4)[0]; runs = []
for i in blk:
    if runs and i == runs[-1][1] + 1: runs[-1][1] = i
    else: runs.append([i, i])
print('near-black runs (frames):', [(a, b, round(a / 30, 2)) for a, b in runs][:30])
fz = []; s = None
for i in range(1, n):
    if d1[i] < 0.02:
        s = i if s is None else s
    else:
        if s is not None and i - s >= 45: fz.append((s, i, round(s / 30, 2), round((i - s) / 30, 2)))
        s = None
print('frozen stretches >= 1.5 s:', fz[:30])
if len(sys.argv) > 2:
    js = []; t = 0
    for l in open(sys.argv[2]):
        if not l.startswith('file'): continue
        f = l.split("'")[1]
        k = int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
        t += k; js.append(t)
    bad = []
    for j in js[:-1]:
        loc = np.median(d1[max(1, j - 8):j - 1].tolist() + d1[j + 1:j + 8].tolist())
        if d1[j] > max(4 * loc, 3): bad.append((j, round(j / 30, 2), round(float(d1[j]), 2), round(float(loc), 2)))
    print('joins:', len(js) - 1, 'suspicious:', bad)
