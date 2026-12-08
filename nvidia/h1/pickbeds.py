"""Choose music beds for parts 2-11:  python3 h1/pickbeds.py   -> prints the beds lines for h1/mixcfg.py
Two beds per part (split at the scene boundary nearest the middle). For each, the steadiest stretch of the track that is long enough."""
import json, os, numpy as np, librosa
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = '/home/claude/video-assets/assets/music/'
PLAN = {2: ('sb_filaments', 'sb_borealis'), 3: ('sb_incantation', 'sb_in_search_of_solitude'), 4: ('sb_in_search_of_solitude', 'sb_call_to_adventure'), 5: ('sb_horizons', 'sb_goliath'), 6: ('sb_call_to_adventure', 'sb_golden_hour'),
        7: ('sb_goliath', 'sb_anabasis_i'), 8: ('sb_golden_hour', 'sb_hymn_to_the_dawn'), 9: ('sb_hymn_to_the_dawn', 'sb_cirrus'), 10: ('sb_anabasis_i', 'sb_incantation'), 11: ('sb_beautiful_oblivion', 'sb_beautiful_oblivion')}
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
    TL = json.load(open(f'{R}/rm/src/nv_p{p}.json')); sc = [s for s in TL['scenes'] if not s['name'].startswith('part') and s['name'] not in ('black', 'outro')]
    mid = (sc[0]['start'] + sc[-1]['start'] + sc[-1]['dur']) / 2; k = min(range(1, len(sc)), key=lambda i: abs(sc[i]['start'] - mid))
    A, B = sc[:k], sc[k:]; beds = []
    for tr, grp in ((ta, A), (tb, B)):
        L = grp[-1]['start'] + grp[-1]['dur'] - grp[0]['start']; off, score, dur = pick(tr, L)
        beds.append((tr, grp[0]['name'], grp[-1]['name'], off, -25.5)); print(f'  part {p}: {tr:28s} {grp[0]["name"]:>10s}..{grp[-1]["name"]:<10s} {L:5.0f}s  from {off:3d}s of {dur}s  score {score}')
    out[p] = beds
json.dump(out, open(f'{R}/h1/beds.json', 'w'), indent=1)
