"""Voice audition, step 2 (needs the joined takes from ElevenLabs): cut every narrator's take into the film's lines, at the places worked out
by cv_prep.py, level the voices against each other, make the deeper copy of Gio's take, and write tts/ev/<voice>/lines/<line>.wav.
python3 h1/cv_slice.py <ALL_VOICES….mp3>"""
import json, os, subprocess, sys, numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 48000
T = json.load(open(f'{ROOT}/tts/ev/takes.json')); V = T['voices']
LINES = ['co1', 'co2', 'co3', 'co4', 'co5', 'co6', 'co7', 'co8', 'co10', 'co11']
DEEPER = -2.0                                    # semitones for "you, deeper"; the vocal-tract resonances move with the pitch, so it sounds like a deeper voice, not a slowed one
src = sys.argv[1]; tmp = f'{ROOT}/tts/ev/_all.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', str(SR), '-c:a', 'pcm_s24le', tmp], check=True)
x, _ = sf.read(tmp); print('joined file', round(len(x) / SR, 2), 's (expected', T['total'], ')')
# where each take really starts: the takes are separated by 2 s of digital silence
q = np.abs(x) < 10 ** (-66 / 20); edges = np.flatnonzero(np.diff(np.r_[0, q.astype(np.int8), 0])); gaps = [(a, b) for a, b in zip(edges[::2], edges[1::2]) if b - a > 1.2 * SR]
lead = int(np.argmax(~q)) if q[0] else 0; starts = [lead] + [b for a, b in gaps if b < len(x) - .2 * SR]
ids = [k for k in T['order'] if 'same_as' not in V[k]]
for i, k in enumerate(ids):
    V[k]['_off'] = V[k]['off']                                # the join's own offsets are exact; the measured gaps only catch a file that was changed on the way
    if len(starts) == len(ids):
        d = starts[i] / SR - V[k]['off']
        if abs(d) > .06: V[k]['_off'] = starts[i] / SR - .02; print('  note:', k, 'starts', round(d, 3), 's away from where the join put it; using the measured start')
    elif i == 0: print('  found', len(starts), 'takes by their gaps, expected', len(ids), '- using the offsets from the join')
def silences(a):
    w = int(.02 * SR); e = np.sqrt(np.array([np.mean(a[i:i + w] ** 2) for i in range(0, len(a) - w, w // 2)]) + 1e-12); ref = np.percentile(e, 95); m = e < ref * 10 ** (-34 / 20); out = []; i = 0
    while i < len(m):
        if m[i]:
            j = i
            while j < len(m) and m[j]: j += 1
            if (j - i) * (w / 2) / SR >= .16: out.append([i * (w / 2) / SR, j * (w / 2) / SR])
            i = j
        else: i += 1
    return out
def level(a):
    """same loudness for every narrator and peaks held to 17 dB over the speech level, so the mix treats all of them alike"""
    w = int(.05 * SR); e = np.sqrt(np.convolve(a ** 2, np.ones(w) / w, 'same')); act = e > e.max() * 10 ** (-30 / 20); rms = np.sqrt(np.mean(a[act] ** 2))
    a = a / rms * 10 ** (-23 / 20); c = 10 ** ((-23 + 17) / 20); return np.tanh(a / c) * c
def cut(take, vid, out):
    seg = json.load(open(f'{ROOT}/tts/ev/{vid}/seg.json')); st = json.load(open(f'{ROOT}/tts/ev/{vid}/stretch.json')); os.makedirs(out, exist_ok=True); nxt = [seg[l][0] for l in LINES[1:]] + [len(take) / SR]
    for l, n in zip(LINES, nxt):
        a, b = seg[l]; e = min(b + .12, n - .01, len(take) / SR); y = take[int(a * SR):int(e * SR)].copy()
        for pos, extra in st.get(l, []):
            c = int(pos * SR); f = int(.012 * SR); y[c - f:c] *= np.linspace(1, 0, f); y[c:c + f] *= np.linspace(0, 1, f); y = np.concatenate([y[:c], np.zeros(int(extra * SR)), y[c:]])
        fi, fo = int(.006 * SR), int(.07 * SR); y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo); sf.write(f'{out}/{l}.wav', y, SR, subtype='PCM_16')
for k in ids:
    v = V[k]; a = x[int(v['_off'] * SR):int((v['_off'] + v['dur']) * SR)]; s = silences(a)
    dev = [min(abs(p[1] - r[1]) for r in s) for p in v['sil']] if s else [9]                       # do the pauses sit where they were measured before the join?
    a = level(a); cut(a, k, f'{ROOT}/tts/ev/{k}/lines'); sf.write(f'{ROOT}/tts/ev/{k}/take.wav', a, SR, subtype='PCM_16')
    print(k, v['name'], 'pauses match within', round(max(dev), 3), 's', '' if max(dev) < .06 else '  <-- CHECK')
for k in T['order']:
    v = V[k]
    if 'same_as' in v:
        s = v['same_as']; st = v.get('st', DEEPER); r = 2 ** (st / 12); o = f'{ROOT}/tts/ev/{k}/take.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{ROOT}/tts/ev/{s}/take.wav', '-af', f'rubberband=pitch={r:.5f}:pitchq=quality:formant=shifted:window=standard', '-ar', str(SR), o], check=True)
        d, _ = sf.read(o); n0 = int(V[s]['dur'] * SR); d = d[:n0] if len(d) >= n0 else np.r_[d, np.zeros(n0 - len(d))]
        cut(level(d), k, f'{ROOT}/tts/ev/{k}/lines'); print(k, v['name'], 'made from', s, f'at {st} semitones')
os.remove(tmp)
