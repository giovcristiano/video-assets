#!/usr/bin/env python3
"""sil.py <proj> <clip> <t0> <t1> : silences (align.py's detector) in a window of the raw clip"""
import sys, importlib.util
proj, clip, t0, t1 = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
spec = importlib.util.spec_from_file_location("al", f"/home/claude/{proj}/scripts/align.py"); al = importlib.util.module_from_spec(spec); spec.loader.exec_module(al)
a, rms, sil, dur = al.analyse(sys.argv[5] if len(sys.argv) > 5 else f"/home/claude/{proj}/audio/vo_{clip}.mp3")
print("dur", round(dur, 3)); [print(f"  silence {b:.3f}-{e:.3f} ({e-b:.2f}s)") for b, e in sil if e > t0 and b < t1]
