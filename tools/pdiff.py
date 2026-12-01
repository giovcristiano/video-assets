#!/usr/bin/env python3
"""pdiff.py <old.mp4> <new.mp4> : where/when two filmed pieces differ (gray 960x540)"""
import subprocess, sys, numpy as np
def rd(p):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-vf", "scale=960:540", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.uint8).reshape(-1, 540, 960).astype(np.int16)
a, b = rd(sys.argv[1]), rd(sys.argv[2]); n = min(len(a), len(b))
print("frames", len(a), len(b))
bad = []; box = [999, 999, 0, 0]
for i in range(n):
    d = np.abs(a[i] - b[i]) > 12
    if d.sum() > 20:
        ys, xs = np.where(d); bad.append(i); box = [min(box[0], xs.min()), min(box[1], ys.min()), max(box[2], xs.max()), max(box[3], ys.max())]
if bad: print(f"differs in {len(bad)} frames ({bad[0]/30:.2f}s-{bad[-1]/30:.2f}s), area x{box[0]*2}-{box[2]*2} y{box[1]*2}-{box[3]*2} (1080p px)")
else: print("identical (within encoder noise)")
