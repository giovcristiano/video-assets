"""Split the joined music file Gio downloaded (beds separated by 3 s of digital silence) into the film's named beds.
python3 h1/music_split.py <file.wav> name1,name2,...   -> music/<name>.mp3 (320 kbps)"""
import sys, subprocess, numpy as np, soundfile as sf, os
R = '/home/claude/rockstar'; src, names = sys.argv[1], sys.argv[2].split(',')
x, sr = sf.read(src); m = np.abs(x).max(1) if x.ndim > 1 else np.abs(x)
q = m < 10 ** (-70 / 20); ed = np.flatnonzero(np.diff(np.r_[0, q.astype(np.int8), 0])); gaps = [(s, e) for s, e in zip(ed[::2], ed[1::2]) if e - s > 2.4 * sr]
cuts = [0] + [int((s + e) / 2) for s, e in gaps] + [len(x)]; parts = [x[cuts[i]:cuts[i + 1]] for i in range(len(cuts) - 1)]
parts = [p[np.flatnonzero((np.abs(p).max(1) if p.ndim > 1 else np.abs(p)) > 1e-4)[0]:np.flatnonzero((np.abs(p).max(1) if p.ndim > 1 else np.abs(p)) > 1e-4)[-1] + 1] for p in parts if np.abs(p).max() > .01]
assert len(parts) == len(names), (len(parts), 'pieces for', names)
for n, p in zip(names, parts):
    tmp = f'{R}/music/_{n}.wav'; sf.write(tmp, p, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-c:a', 'libmp3lame', '-b:a', '320k', f'{R}/music/{n}.mp3'], check=True); os.remove(tmp)
    print(n, round(len(p) / sr, 2), 's')
