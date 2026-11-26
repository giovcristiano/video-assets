#!/usr/bin/env python3
"""Mix narration (as recorded, -16 LUFS) + music bed (~17 dB under) + sfx cues -> 48 kHz stereo wav.
  python mix.py OUT.wav '[[t,"pop"],...]'
Expects beside this file: audio.wav (narration), bed.wav (music bed, pre-normalised to -33 LUFS), sfx/<name>.wav."""
import sys, json, subprocess, pathlib, numpy as np, wave
HERE = pathlib.Path(__file__).resolve().parent; SR = 48000
def load(p, ch=2):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).astype(np.float64)
out = sys.argv[1]; cues = json.loads(sys.argv[2])
vo = load(HERE / 'audio.wav'); n = len(vo); mixd = vo.copy()
bed = load(HERE / 'bed.wav')[:n]
fade = np.ones(len(bed)); k = int(1.5 * SR); fade[-k:] = np.linspace(1, 0, k); fade[:int(.3*SR)] = np.linspace(0, 1, int(.3*SR))
mixd[:len(bed)] += bed * fade[:, None]
GAIN = {'impact': .32, 'thud': .30, 'riser': .16, 'whoosh': .20, 'swish': .16, 'heartbeat': .30, 'buzz': .12, 'glitch': .10, 'scratch': .18}
cache = {}
for t, name in cues:
    if name not in cache:
        f = HERE / 'sfx' / f'{name}.wav'
        if not f.exists(): print('unknown sfx', name, file=sys.stderr); continue
        cache[name] = load(f)
    s = cache[name] * GAIN.get(name, .20); i = int(max(0, t) * SR)
    if i >= n: continue
    j = min(n, i + len(s)); mixd[i:j] += s[:j - i]
peak = np.max(np.abs(mixd))
if peak > .97: mixd *= .97 / peak  # simple safety; levels are set so this rarely triggers
y = (np.clip(mixd, -1, 1) * 32767).astype(np.int16)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
