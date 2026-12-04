"""Cut the API takes into the film's lines using ElevenLabs' own character timings (h1/el_gen.py saves them), instead of the offline aligner.
  python3 h1/el_cut.py        -> tts/ev/vincent/lines/*.wav (48 kHz), durs.json, words.json (word times per line, indexed like words(vo text)), report.json
Each cut between two lines falls at the quietest 10 ms inside the pause between them."""
import json, os, re, sys, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vv_words import words
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VD = f'{ROOT}/tts/ev/vincent'; SR = 48000; LEAD, TRAIL = .06, .14
V = {l: t for _, l, t in json.load(open(f'{ROOT}/tts/vo.json'))}; EL = json.load(open(f'{ROOT}/tts/ev/el_text.json'))
CH = json.load(open(f'{VD}/chunks.json')); os.makedirs(f'{VD}/lines', exist_ok=True)
durs, W, rep = {}, {}, {'mismatch': [], 'short_pause': []}
for c in CH:
    k = c['id']; al = json.load(open(f'{VD}/src/{k}.align.json')); A = al['alignment']; txt = ''.join(A['characters'])
    st, en = A['character_start_times_seconds'], A['character_end_times_seconds']
    y = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{VD}/src/{k}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    y = np.frombuffer(y, np.float32).astype(np.float64); T = len(y) / SR
    e = np.sqrt(np.convolve(y ** 2, np.ones(480) / 480, 'same'))
    pos = 0; spans = []
    for l in c['lines']:
        t = EL[l].strip(); i = txt.find(t, pos)
        assert i >= 0, (k, l, t[:40]); spans.append((l, i, i + len(t))); pos = i + len(t)
    def t0(i, j):
        for q in range(i, j):
            if txt[q].strip(): return st[q]
    def t1(i, j):
        for q in range(j - 1, i - 1, -1):
            if txt[q].strip(): return en[q]
    se = [(l, t0(i, j), t1(i, j)) for l, i, j in spans]
    cuts = [max(0., se[0][1] - LEAD)]
    lastw = [max(q for q in range(i, j) if txt[q] == ' ') + 1 for l, i, j in spans]   # first letter of each line's last word
    thr = np.percentile(e[e > e.max() * .05], 50) * .08
    for n, ((l, a, b), (l2, a2, b2)) in enumerate(zip(se, se[1:])):
        lo, hi = int((st[lastw[n]] + .1) * SR), int((a2 + .06) * SR)     # the character times run late, so look for the real pause by its level
        q = e[lo:hi] < thr; runs = []; r0 = None
        for x, v in enumerate(np.append(q, False)):
            if v and r0 is None: r0 = x
            if not v and r0 is not None: runs.append((r0, x)); r0 = None
        if not runs: rep['short_pause'].append(l2); cuts.append(lo / SR + int(np.argmin(e[lo:hi])) / SR); continue
        r0, r1 = max(runs, key=lambda r: r[1] - r[0])
        if (r1 - r0) / SR < .06: rep['short_pause'].append(l2)
        cuts.append((lo + max(r0 + (r1 - r0) // 2, r1 - int(.08 * SR))) / SR)
    cuts.append(min(T, se[-1][2] + TRAIL))
    for n, (l, i, j) in enumerate(spans):
        a, b = cuts[n], cuts[n + 1]; z = y[int(a * SR):int(b * SR)].copy(); f = int(.008 * SR)
        z[:f] *= np.linspace(0, 1, f); z[-f:] *= np.linspace(1, 0, f)
        sf.write(f'{VD}/lines/{l}.wav', z.astype(np.float32), SR, subtype='PCM_16'); durs[l] = round(len(z) / SR, 3)
        ws = []
        for m in re.finditer(r'\S+', txt[i:j]):
            p, q = i + m.start(), i + m.end(); toks = words(m.group()); s0, s1 = st[p] - a, en[q - 1] - a
            for r, w in enumerate(toks): ws.append([w, round(s0 + (s1 - s0) * r / len(toks), 3), round(s0 + (s1 - s0) * (r + 1) / len(toks), 3)])
        want = words(V[l])
        if [w for w, _, _ in ws] != want:
            rep['mismatch'].append(l)
            if len(ws) != len(want): ws = [[w, round(ws[0][1] + (ws[-1][2] - ws[0][1]) * r / len(want), 3), round(ws[0][1] + (ws[-1][2] - ws[0][1]) * (r + 1) / len(want), 3)] for r, w in enumerate(want)]
            else: ws = [[w2, s, e2] for (w1, s, e2), w2 in zip(ws, want)]
        W[l] = ws
json.dump(durs, open(f'{VD}/durs.json', 'w'), indent=0); json.dump(W, open(f'{VD}/words.json', 'w')); json.dump(rep, open(f'{VD}/report.json', 'w'), indent=1)
print('lines', len(durs), 'speech %.1f min' % (sum(durs.values()) / 60), rep)
