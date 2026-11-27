"""Check the built timelines against the frozen narration timings (h1/scene_times.json).   python h1/timecheck.py"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = json.load(open(f'{R}/h1/scene_times.json')); bad = 0; tot = 0
for n in range(10):
    d = json.load(open(f'{R}/rm/src/rs_p{n}.json')); tot += d['total']
    for s in d['scenes']:
        k = f"{n}.{s['name']}"
        if k not in T: continue
        if abs(T[k]['dur'] - s['dur']) > .006 or any(abs(T[k]['cues'].get(c, -9) - v) > .006 for c, v in s['cues'].items()): bad += 1; print('mismatch', k)
print('timing mismatches', bad, 'total', round(tot, 3))
