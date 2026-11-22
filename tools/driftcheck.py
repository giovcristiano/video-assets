#!/usr/bin/env python3
"""Does a delivered master's sound slide against its picture from part to part?
For every part: take 6 s of that part's own mix (h1/out/<prefix>_p<n>.wav) from the middle of the part, find it in the
master's audio near where the timelines put it, and print the lag. A -c copy join of AAC parts adds ~21-43 ms per join.
usage: driftcheck.py <project dir> <prefix> <nparts> <master.mp4>"""
import json, subprocess, sys
import numpy as np
P, pre, n_parts, master = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
SR = 8000

def load(path, ss=None, t=None):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', f'{ss:.3f}'] if ss is not None else []) + ['-i', path]
    cmd += (['-t', f'{t:.3f}'] if t is not None else []) + ['-map', '0:a:0', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32)

vstart = float(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=start_time',
                               '-of', 'default=nw=1:nk=1', master], capture_output=True, text=True).stdout.strip() or 0)
off = 0.0; prev = None
for n in range(1, n_parts + 1):
    tl = json.load(open(f'{P}/rm/src/{pre}_p{n}.json'))
    dur = round(tl['total'] * 30) / 30
    mid = min(max(8.0, dur / 2), dur - 8.0)
    ref = load(f'{P}/h1/out/{pre}_p{n}.wav', mid, 6.0)
    seg = load(master, off + mid - 1.5, 9.0)
    c = np.correlate(seg, ref, 'valid'); e = np.sqrt(np.convolve(seg ** 2, np.ones(len(ref)), 'valid')) * np.sqrt((ref ** 2).sum()) + 1e-9
    k = int(np.argmax(c / e)); lag = (k / SR - 1.5) - vstart
    step = '' if prev is None else f'  (step {1000 * (lag - prev):+.0f} ms)'
    print(f'part {n:2d} at {int((off + mid) // 60)}:{(off + mid) % 60:04.1f}: sound vs picture {1000 * lag:+5.0f} ms, match {float((c / e)[k]):.2f}{step}')
    prev = lag; off += dur
