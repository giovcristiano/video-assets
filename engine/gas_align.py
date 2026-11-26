"""Where each line of the gas station script sits inside Trevor's take. Sentence starts come from the free ElevenLabs
Scribe transcript (gas/stt/t1.json, word times); each start and end is then snapped to the energy profile of the take
(Scribe pads its word ends). Writes gas/vo/align.json in the same shape as the other films."""
import sys, json, re, subprocess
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
    out = {}
    for take, pre in TAKES.items():
        x = load(f'{ROOT}/gas/trevor/gas_trevor_part{take}.mp3')
        hop = SR // 200
        env = np.sqrt(np.convolve(x ** 2, np.ones(hop * 2) / (hop * 2), 'same'))[::hop]
        thr = 0.035 * np.percentile(env, 99)
        W = json.load(open(f'{ROOT}/gas/stt/t{take}.json'))
        W = W['words'] if isinstance(W, dict) else W
        W = [w for w in W if w.get('type', 'word') == 'word']
        wi = 0
        sents = []          # (line id, text, first word index, last word index)
        for k, t in S:
            if k[0] not in pre:
                continue
            for s in sentences(t):
                ws = s.split()
                assert norm(W[wi]['text']) == norm(ws[0]), (k, s, W[wi])
                assert norm(W[wi + len(ws) - 1]['text']) == norm(ws[-1]), (k, s, W[wi + len(ws) - 1])
                sents.append((k, s, wi, wi + len(ws) - 1))
                wi += len(ws)
        assert wi == len(W), (wi, len(W))
        rows = []
        for n, (k, s, a, b) in enumerate(sents):
            t0 = W[a]['start']
            nxt = W[sents[n + 1][2]]['start'] if n + 1 < len(sents) else len(x) / SR
            # onset: first loud frame from 0.12 s before Scribe's start; end: last loud frame before the next sentence
            i0 = max(int((t0 - 0.12) * 200), 0)
            i1 = int(nxt * 200)
            loud = np.nonzero(env[i0:i1] > thr)[0]
            on = (i0 + loud[0]) / 200 if len(loud) else t0
            # the sentence ends at the start of the longest quiet run before the next sentence's first word
            seg = env[int(W[b]['start'] * 200):i1] > thr
            end = nxt - 0.02
            if len(seg):
                last = np.nonzero(seg)[0]
                # walk back from the next start to the last loud frame of this sentence's last word
                j = len(seg) - 1
                gap_start = None
                q = ~seg
                # longest quiet run
                best, cur, cs = (0, None), 0, None
                for i, v in enumerate(q):
                    if v:
                        cs = i if cur == 0 else cs
                        cur += 1
                        if cur > best[0]:
                            best = (cur, cs)
                    else:
                        cur = 0
                if best[1] is not None and best[0] >= 8:
                    end = W[b]['start'] + best[1] / 200
                    nxt_on = W[b]['start'] + (best[1] + best[0]) / 200
                elif len(last):
                    end = W[b]['start'] + (last[-1] + 1) / 200
            rows.append([k, s, round(on, 3), round(end, 3)])
        # a sentence starts where the quiet run before it ends
        for n in range(1, len(rows)):
            lo = int(rows[n - 1][3] * 200)
            hi = int((rows[n][2] + 0.3) * 200)
            lq = env[lo:hi] > thr
            quiet = np.nonzero(~lq)[0]
            if len(quiet):                      # the previous sentence really ends at the first quiet frame
                q0 = quiet[0]
                rows[n - 1][3] = round((lo + q0) / 200, 3)
                loud = np.nonzero(lq[q0:])[0]
                if len(loud):
                    rows[n][2] = round((lo + q0 + loud[0]) / 200, 3)
        for k, s, a, b in rows:
            o = out.setdefault(k, dict(take=take, src0=a, src1=b, sent=[]))
            o['src1'] = b
            o['sent'].append(dict(src0=a, src1=b, text=s))
    json.dump(out, open(f'{ROOT}/gas/vo/align.json', 'w'), indent=0)
    ks = list(out)
    for i, k in enumerate(ks):
        o = out[k]
        gap = out[ks[i + 1]]['src0'] - o['src1'] if i + 1 < len(ks) else 0
        print(k, '%.2f-%.2f' % (o['src0'], o['src1']), 'pause after %.2f' % gap, '|', ' / '.join('%.2f' % s['src0'] for s in o['sent'][1:]), '|', o['sent'][0]['text'][:40])
