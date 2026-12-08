"""Choose music beds for every part:  python3 h1/pickbeds.py   -> prints the beds lines for h1/mixcfg.py
Two beds per part (split at the scene boundary nearest the middle). For each, the steadiest stretch of the track that is long enough."""
import json, os, numpy as np, librosa
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = '/home/claude/video-assets/assets/music/'
import sys; sys.path.insert(0, R + '/h1'); from mixcfg import PLAN
lv = {}; used = {}
def level(n):
    if n not in lv:
        y, sr = librosa.load(M + n + '.mp3', sr=11025, mono=True); lv[n] = np.array([20 * np.log10(np.sqrt(np.mean(y[i:i + sr] ** 2) + 1e-12)) for i in range(0, len(y) - sr, sr)])
    return lv[n]
def pick(n, L):
    d = level(n); L = int(L) + 4; med = np.median(d); best = None
    for a in range(8, max(9, len(d) - L - 6)):
        w = d[a:a + L]
        if len(w) < L or w.mean() < med - 5 or any(abs(a - u) < L * .7 for u in used.get(n, [])): continue
        sc = w.std() + .25 * abs(w.mean() - med) + 2.5 * max(0, (w.max() - w.mean()) - 7)
        if best is None or sc < best[0]: best = (sc, a)
    if best is None: best = (9, 8)
    used.setdefault(n, []).append(best[1]); return best[1], round(float(best[0]), 1), len(d)
out = {}
for p, (ta, tb) in PLAN.items():
    if not os.path.exists(f'{R}/rm/src/sx_p{p}.json'): continue
    TL = json.load(open(f'{R}/rm/src/sx_p{p}.json')); i0 = next(i for i, s in enumerate(TL['scenes']) if s['name'].startswith('part')); sc = [s for s in TL['scenes'][i0 + 1:] if s['name'] not in ('black', 'outro')]
    if len(sc) < 2: continue
    mid = (sc[0]['start'] + sc[-1]['start'] + sc[-1]['dur']) / 2; k = min(range(1, len(sc)), key=lambda i: abs(sc[i]['start'] - mid))
    A, B = sc[:k], sc[k:]; beds = []
    for tr, grp in ((ta, A), (tb, B)):
        L = grp[-1]['start'] + grp[-1]['dur'] - grp[0]['start']; off, score, dur = pick(tr, L)
        beds.append((tr, grp[0]['name'], grp[-1]['name'], off, -25.5)); print(f'  part {p}: {tr:28s} {grp[0]["name"]:>10s}..{grp[-1]["name"]:<10s} {L:5.0f}s  from {off:3d}s of {dur}s  score {score}')
    out[p] = beds
json.dump(out, open(f'{R}/h1/beds.json', 'w'), indent=1)
