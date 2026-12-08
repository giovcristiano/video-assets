#!/usr/bin/env python3
"""Where does each narration line actually start in the finished film?  Cross-correlates the first 1.2 s of every
line's own WAV with the film's audio around the timeline start (+-0.6 s) and reports the offset.
usage: synccheck.py <film.mp4>"""
import json, subprocess, sys
import numpy as np
R = '/home/claude/rockstar'
SR = 8000

def load(path, ss=None, t=None):
    cmd = ['ffmpeg', '-v', 'error']
    if ss is not None: cmd += ['-ss', f'{ss:.3f}']
    cmd += ['-i', path]
    if t is not None: cmd += ['-t', f'{t:.3f}']
    cmd += ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32)

film = load(sys.argv[1])
off, rows = 0.0, []
for n in range(1, 13):
    tl = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    for l in tl['lines']:
        exp = off + l['start']
        ref = load(l['file'])[: int(1.2 * SR)]
        if len(ref) < SR * 0.3 or np.abs(ref).max() < 1e-4: continue
        a = int((exp - 0.6) * SR); b = a + len(ref) + int(1.2 * SR)
        seg = film[max(a, 0): b]
        if len(seg) < len(ref): continue
        # normalised cross-correlation
        c = np.correlate(seg, ref, mode='valid')
        e = np.sqrt(np.convolve(seg ** 2, np.ones(len(ref)), mode='valid')) * np.sqrt((ref ** 2).sum()) + 1e-9
        k = int(np.argmax(c / e)); score = float((c / e)[k])
        got = (max(a, 0) + k) / SR
        rows.append((l['id'], exp, got - exp, score))
    off += round(tl['total'] * 30) / 30

d = np.array([r[2] for r in rows]); s = np.array([r[3] for r in rows])
print(f'lines checked: {len(rows)}; median offset {np.median(d)*1000:+.0f} ms; max |offset| {np.abs(d).max()*1000:.0f} ms; '
      f'min match score {s.min():.2f}')
for r in sorted(rows, key=lambda r: -abs(r[2]))[:8]:
    print(f'  {r[0]:8s} expected {int(r[1]//60)}:{r[1]%60:05.2f}  offset {r[2]*1000:+5.0f} ms  match {r[3]:.2f}')
low = [r for r in rows if r[3] < 0.5]
print('weak matches (<0.5):', [(r[0], round(r[3], 2)) for r in low][:12])
