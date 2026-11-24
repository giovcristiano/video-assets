"""Alignment of the new chapters (takes 8 onward): same method as align3.py, script4 lines, files in vo4/."""
import sys, json, os
import numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
import align3 as A
from script4 import S4, TAKES4
ROOT = '/home/claude/eco'
if __name__ == '__main__':
    cache_p = f'{ROOT}/vo4/pred4.json'
    cache = json.load(open(cache_p)) if os.path.exists(cache_p) else {}
    out, worst = {}, []
    for take, pre in TAKES4.items():
        lines = [(k, A.sentences(t)) for k, t in S4 if k[0] in pre]
        need = [s for k, ss in lines for s in ss if s not in cache]
        if need:
            for s, d in zip(need, A.pred_durations(need)):
                cache[s] = d
            json.dump(cache, open(cache_p, 'w'))
        lp = [sum(cache[s] for s in ss) + 0.35 * (len(ss) - 1) for k, ss in lines]
        x = A.load(f'{ROOT}/vo4/trevor/trevor_part{take}.mp3')
        _g = A.gaps
        A.gaps = lambda xx, min_gap=0.22: _g(xx, min_gap)
        res, pp, gl = A.align(x, lp)
        A.gaps = _g
        for (k, ss), (a, b), p in zip(lines, res, pp):
            r = (b - a) / p
            if r < 0.75 or r > 1.35:
                worst.append((take, k, round(b - a, 2), round(p, 2), ss[0][:40]))
            sub = A.sub_align(x, a, b, [cache[s] for s in ss])
            out[k] = dict(take=take, src0=a, src1=b, sent=[dict(src0=u, src1=v, text=s) for (u, v), s in zip(sub, ss)])
        print('take', take, 'lines', len(lines), 'len', round(len(x) / A.SR, 2), 'smallest line pause', round(min(gl), 2), 'median', round(float(np.median(gl)), 2), 'pauses found', len(_g(x, 0.22)))
    json.dump(out, open(f'{ROOT}/vo4/align4.json', 'w'), indent=0)
    print('line outliers (actual vs expected seconds):')
    for w in worst:
        print(' ', w)
