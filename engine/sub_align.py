"""Where each line of the Subway script sits inside Trevor's takes (same pause-matching method as align3.py).
Writes cfa/vo/align.json (per line: take, src0, src1, and the same for each sentence)."""
import sys, json, os
import numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
import align3 as A
from sub_script import S, TAKES
ROOT = '/home/claude/eco'
if __name__ == '__main__':
    cache_p = f'{ROOT}/sub/vo/pred.json'
    cache = json.load(open(cache_p)) if os.path.exists(cache_p) else {}
    out, worst = {}, []
    for take, pre in TAKES.items():
        lines = [(k, A.sentences(t)) for k, t in S if k[0] in pre]
        need = [s for k, ss in lines for s in ss if s not in cache]
        if need:
            for s, d in zip(need, A.pred_durations(need)):
                cache[s] = d
            json.dump(cache, open(cache_p, 'w'))
        lp = [sum(cache[s] for s in ss) + 0.35 * (len(ss) - 1) for k, ss in lines]
        x = A.load(f'{ROOT}/sub/trevor/sub_trevor_part{take}.mp3')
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
        print('take', take, 'lines', len(lines), 'len', round(len(x) / A.SR, 2), 'smallest line pause', round(min(gl), 2), 'median', round(float(np.median(gl)), 2),
              'pauses found', len(_g(x, 0.22)), flush=True)
    # Pause matching put one sentence of f04 into f03. Fixed by hand from the energy profile,
    # checked against an ElevenLabs Scribe transcript of take 3 (sub/stt/t3.json).
    FIX = {'f03': [(13.227, 15.624), (16.013, 17.2), (17.33, 18.38)],
           'f04': [(18.567, 20.073), (20.614, 23.727)]}
    for k, ss in FIX.items():
        o = out[k]
        assert len(o['sent']) == len(ss)
        for d, (u, v) in zip(o['sent'], ss):
            d['src0'], d['src1'] = u, v
        o['src0'], o['src1'] = ss[0][0], ss[-1][1]
        worst[:] = [w for w in worst if w[1] != k]
    json.dump(out, open(f'{ROOT}/sub/vo/align.json', 'w'), indent=0)
    print('line outliers (actual vs expected seconds):')
    for w in worst:
        print(' ', w)
