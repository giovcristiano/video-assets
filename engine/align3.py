"""Find where each sentence of part three sits inside Trevor's takes, without a transcript:
a local voice gives the expected length of every sentence; pauses in Trevor's take give the candidate boundaries;
dynamic programming picks the pauses that best match. Writes vo3/align3.json (per sentence: take, src0, src1)."""
import sys, re, json, subprocess
import numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
from script3 import S, TAKES

ROOT = '/home/claude/eco'
SR = 22050


def sentences(text):
    parts = re.split(r'(?<=[.?!:])\s+(?=[A-Z0-9])', text.strip())
    return [p for p in parts if p]


def load(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def pred_durations(units):
    from kokoro_onnx import Kokoro
    k = Kokoro(f'{ROOT}/models/kokoro-v1.0.onnx', f'{ROOT}/models/voices-v1.0.bin')
    out = []
    for u in units:
        s, sr = k.create(u, voice='am_michael', speed=1.0, lang='en-us')
        idx = np.where(np.abs(s) > 0.01)[0]
        out.append((idx[-1] - idx[0]) / sr if len(idx) else 0.3)
    return out


def gaps(x, min_gap=0.14):
    w = int(0.02 * SR)
    env = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, 'same'))
    thr = 0.035 * np.percentile(env, 99)
    quiet = env < thr
    g = []
    i = 0
    n = len(x)
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if (j - i) / SR >= min_gap:
                g.append((i / SR, j / SR))
            i = j
        else:
            i += 1
    return g


def align(x, pred):
    g = gaps(x)
    T = len(x) / SR
    # speech start/end
    start = g[0][1] if g and g[0][0] < 0.05 else 0.0
    end = g[-1][0] if g and g[-1][1] > T - 0.05 else T
    inner = [q for q in g if q[0] > start + 0.2 and q[1] < end - 0.2]
    n = len(pred)
    m = len(inner)
    # the pauses themselves take time: predicted unit = speech + a typical pause
    tot_pause = sum(b - a for a, b in inner)
    scale = (end - start - tot_pause * 0.75) / sum(pred)
    pp = [p * scale for p in pred]
    INF = 1e18
    # dp[i][j]: best cost with unit i ending at gap j
    dp = np.full((n, m + 1), INF)
    bk = np.zeros((n, m + 1), int)

    def seg_cost(i, t0, t1):
        d = t1 - t0
        return (d - pp[i]) ** 2 / (pp[i] + 0.3)

    for j in range(m):
        dp[0][j] = seg_cost(0, start, inner[j][0]) - 0.6 * min(inner[j][1] - inner[j][0], 0.8)
    for i in range(1, n - 1):
        for j in range(i, m):
            best, arg = INF, -1
            for k in range(i - 1, j):
                if dp[i - 1][k] >= INF:
                    continue
                c = dp[i - 1][k] + seg_cost(i, inner[k][1], inner[j][0])
                if c < best:
                    best, arg = c, k
            dp[i][j] = best - 0.6 * min(inner[j][1] - inner[j][0], 0.8)
            bk[i][j] = arg
    best, arg = INF, -1
    for k in range(n - 2, m):
        c = dp[n - 2][k] + seg_cost(n - 1, inner[k][1], end)
        if c < best:
            best, arg = c, k
    cuts = [arg]
    for i in range(n - 2, 0, -1):
        cuts.append(bk[i][cuts[-1]])
    cuts = cuts[::-1]
    res = []
    t0 = start
    for i in range(n):
        t1 = inner[cuts[i]][0] if i < n - 1 else end
        res.append((round(t0, 3), round(t1, 3)))
        if i < n - 1:
            t0 = inner[cuts[i]][1]
    return res, pp, [inner[c][1] - inner[c][0] for c in cuts]


def sub_align(x, a, b, pred):
    """sentence boundaries inside one line: the best pauses between a and b"""
    n = len(pred)
    if n == 1:
        return [(a, b)]
    seg = x[int(a * SR):int(b * SR)]
    g = [(a + u, a + v) for u, v in gaps(seg, 0.06) if u > 0.15 and v < (b - a) - 0.15]
    tot = sum(pred)
    exp = np.cumsum(pred)[:-1] / tot * (b - a) + a
    if len(g) < n - 1:
        cuts = [(e, e) for e in exp]
    else:
        import itertools
        best, arg = 1e18, None
        # choose n-1 gaps in order; score: distance from expected boundary, minus pause length
        idxs = range(len(g))
        cand = itertools.combinations(idxs, n - 1) if len(g) <= 14 else None
        if cand is None:
            arg = []
            last = -1
            for e in exp:
                j = min((j for j in idxs if j > last), key=lambda j: abs((g[j][0] + g[j][1]) / 2 - e))
                arg.append(j); last = j
        else:
            for c in cand:
                sc = sum(abs((g[j][0] + g[j][1]) / 2 - e) - 1.5 * min(g[j][1] - g[j][0], 0.6) for j, e in zip(c, exp))
                if sc < best:
                    best, arg = sc, c
        cuts = [g[j] for j in arg]
    res = []
    t0 = a
    for u, v in cuts:
        res.append((round(t0, 3), round(u, 3)))
        t0 = v
    res.append((round(t0, 3), round(b, 3)))
    return res


if __name__ == '__main__':
    import os
    cache_p = f'{ROOT}/vo3/pred3.json'
    cache = json.load(open(cache_p)) if os.path.exists(cache_p) else {}
    out = {}
    worst = []
    for take, pre in TAKES.items():
        lines = [(k, sentences(t)) for k, t in S if k[0] in pre]
        need = [s for k, ss in lines for s in ss if s not in cache]
        if need:
            for s, d in zip(need, pred_durations(need)):
                cache[s] = d
            json.dump(cache, open(cache_p, 'w'))
        lp = [sum(cache[s] for s in ss) + 0.35 * (len(ss) - 1) for k, ss in lines]
        x = load(f'{ROOT}/vo3/trevor/trevor_part{take}.mp3')
        _g = gaps
        globals()['gaps'] = lambda xx, min_gap=0.22: _g(xx, min_gap)
        res, pp, gl = align(x, lp)
        globals()['gaps'] = _g
        for (k, ss), (a, b), p in zip(lines, res, pp):
            r = (b - a) / p
            if r < 0.75 or r > 1.35:
                worst.append((take, k, round(b - a, 2), round(p, 2), ss[0][:40]))
            sub = sub_align(x, a, b, [cache[s] for s in ss])
            out[k] = dict(take=take, src0=a, src1=b, sent=[dict(src0=u, src1=v, text=s) for (u, v), s in zip(sub, ss)])
        print('take', take, 'lines', len(lines), 'len', round(len(x) / SR, 2), 'smallest line pause', round(min(gl), 2), 'median', round(float(np.median(gl)), 2))
    json.dump(out, open(f'{ROOT}/vo3/align3.json', 'w'), indent=0)
    print('line outliers (actual vs expected seconds):')
    for w in worst:
        print(' ', w)
    a = out['a07']; print('a07', [(q['src0'], q['src1'], q['text']) for q in a['sent']])
    a = out['a09']; print('a09', [(q['src0'], q['src1'], q['text']) for q in a['sent']])
    a = out['c02']; print('c02', [(q['src0'], q['src1'], q['text']) for q in a['sent']])
