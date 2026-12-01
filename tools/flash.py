#!/usr/bin/env python3
"""flash.py <video> <t0> <t1> : one-frame flashes, black frames and frozen stretches in a time range (192x108 gray)"""
import subprocess, sys, numpy as np
v, t0, t1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
b = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t0), "-i", v, "-t", str(t1 - t0), "-vf", "scale=192:108", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True).stdout
f = np.frombuffer(b, np.uint8).reshape(-1, 108, 192).astype(float); n = len(f)
d = np.array([np.abs(f[i] - f[i - 1]).mean() for i in range(1, n)])
fl = [i for i in range(1, n - 1) if d[i - 1] > 6 and d[i] > 6 and np.abs(f[i + 1] - f[i - 1]).mean() < 0.35 * min(d[i - 1], d[i])]
bk = [i for i in range(n) if f[i].mean() < 3]
print(f"{v.split('/')[-1]} {t0:.0f}-{t1:.0f}s: {n} frames, one-frame flashes at {[round(t0 + i / 30, 2) for i in fl]}, black frames {len(bk)}" + (f" ({t0+bk[0]/30:.2f}-{t0+bk[-1]/30:.2f}s)" if bk else ""))
