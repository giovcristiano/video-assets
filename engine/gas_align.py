"""Where each sentence of the gas station script sits inside Trevor's takes.
Word times come from a transcript of each take (gas/stt/t<n>.json: ElevenLabs Scribe for takes 1 and 2, a local
faster-whisper run for the rest, see gas_stt.py). Script words are matched to transcript words (numbers are written
differently, so the match is by sequence, not word for word); each sentence boundary is then put on the longest quiet
stretch of the take between the last matched word of one sentence and the first matched word of the next.
Writes gas/vo/align.json in the same shape as the other films, and prints any sentence whose words were poorly matched."""
import sys, json, re, subprocess, difflib
import numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
from gas_script import S, TAKES
ROOT = '/home/claude/eco'
SR = 48000


def load(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()


def sentences(t):
    return [s for s in re.split(r'(?<=[.?!])\s+', t.strip()) if s]


norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())

if __name__ == '__main__':
    out, poor = {}, []
    for take, pre in TAKES.items():
        x = load(f'{ROOT}/gas/trevor/gas_trevor_part{take}.mp3')
        env = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, 'same'))[::240]      # 200 frames a second
        thr = 0.035 * np.percentile(env, 99)
        W = json.load(open(f'{ROOT}/gas/stt/t{take}.json'))
        W = [w for w in (W['words'] if isinstance(W, dict) else W) if w.get('type', 'word') == 'word' and norm(w['text'])]
        sw, owner = [], []          # script words and the sentence each belongs to
        sents = []
        for k, t in S:
            if k[0] not in pre:
                continue
            for s in sentences(t):
                for w in s.split():
                    if norm(w):
                        sw.append(norm(w)); owner.append(len(sents))
                sents.append((k, s))
        tw_ = [norm(w['text']) for w in W]
        sm = difflib.SequenceMatcher(None, sw, tw_, autojunk=False)
        first, last, hits = {}, {}, {}
        for a, b, n in sm.get_matching_blocks():
            for i in range(n):
                o = owner[a + i]
                first.setdefault(o, b + i)
                last[o] = b + i
                hits[o] = hits.get(o, 0) + 1
        nw = [sum(1 for o in owner if o == i) for i in range(len(sents))]
        for i, (k, s) in enumerate(sents):
            if hits.get(i, 0) < 0.5 * nw[i]:
                poor.append((take, k, hits.get(i, 0), nw[i], s[:60]))
        # boundaries
        N = len(sents)
        start, end = [0.0] * N, [0.0] * N
        loud = np.nonzero(env > thr)[0]
        start[0] = loud[0] / 200
        end[-1] = (loud[-1] + 1) / 200
        for i in range(N - 1):
            # the gap lies between the last matched word of sentence i and the first matched word of sentence i+1
            ia = max((last[j] for j in range(i, -1, -1) if j in last and j == i), default=None)
            ib = min((first[j] for j in range(i + 1, N) if j in first and j == i + 1), default=None)
            ta = W[ia]['start'] if ia is not None else (end[i - 1] if i else 0.0)
            tb = W[ib]['start'] + 0.08 if ib is not None else None
            if tb is None:      # next sentence had no matched first word: look ahead to the next matched word at all
                nxt = min((first[j] for j in range(i + 1, N) if j in first), default=len(W) - 1)
                tb = W[nxt]['start']
            a_, b_ = int(ta * 200), int(tb * 200)
            q = env[a_:b_] <= thr
            best, cur, cs = (0, None), 0, None
            for n_, v in enumerate(q):
                if v:
                    cs = n_ if cur == 0 else cs
                    cur += 1
                    if cur > best[0]:
                        best = (cur, cs)
                else:
                    cur = 0
            if best[1] is None:
                mid = (ta + tb) / 2
                end[i], start[i + 1] = mid, mid
                poor.append((take, sents[i][0], 'no pause found before', sents[i + 1][1][:40]))
            else:
                end[i] = a_ / 200 + best[1] / 200
                start[i + 1] = a_ / 200 + (best[1] + best[0]) / 200
        for (k, s), a, b in zip(sents, start, end):
            o = out.setdefault(k, dict(take=take, src0=round(a, 3), src1=round(b, 3), sent=[]))
            o['src1'] = round(b, 3)
            o['sent'].append(dict(src0=round(a, 3), src1=round(b, 3), text=s))
        gaps = [start[i + 1] - end[i] for i in range(N - 1)]
        print('take', take, len(sents), 'sentences', 'matched words %.0f%%' % (100 * sum(hits.values()) / max(len(sw), 1)), 'smallest pause %.2f' % min(gaps) if gaps else '', 'length %.1f' % (len(x) / SR), flush=True)
    json.dump(out, open(f'{ROOT}/gas/vo/align.json', 'w'), indent=0)
    for p in poor:
        print('  CHECK', p)
