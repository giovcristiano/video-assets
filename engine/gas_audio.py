"""Voice stem of the gas station film: Trevor's two takes cut line by line at the quiet points and laid on the timeline
(sub/vo/marks.json), each take levelled to -21 dBFS RMS. Music and effects are made by nt_remix via film_remix.py."""
import sys, json
import numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
import audio as A
import audio_t2 as T2

ROOT, SR = A.ROOT, A.SR
M = json.load(open(f'{ROOT}/gas/vo/marks.json'))
END = M['END']['cue']
N = int(round(END * SR))
IDS = [k for k in M if k != 'END']          # marks.json is in script order and leaves out the dropped line


def C(k, d=0.0): return M[k]['cue'] + d
def E_(k, d=0.0): return M[k]['cue'] + M[k]['len'] + d
def db(a): return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)


def voice():
    v = np.zeros(N, np.float32)
    target = 10 ** (-21 / 20)
    rep = []
    for take in sorted(set(M[k]['take'] for k in IDS)):
        x = T2.load(f'{ROOT}/gas/trevor/gas_trevor_part{take}.mp3')
        nz = x[np.abs(x) > 1e-4]
        g = target / np.sqrt(np.mean(nz ** 2))
        rep.append((take, round(db(nz), 1)))
        for n_, k in enumerate(IDS):
            m = M[k]
            if m['take'] != take or m.get('glue'):
                continue
            src1 = m['src1']
            j = n_ + 1
            while j < len(IDS) and M[IDS[j]].get('glue'):       # lines Trevor ran together are cut as one piece
                src1 = M[IDS[j]]['src1']; j += 1
            a = max(int((m['src0'] - 0.06) * SR), 0)
            b = min(int((src1 + 0.16) * SR), len(x))
            seg = x[a:b] * g
            thr = 0.06 * np.max(np.abs(seg))
            on = int(np.argmax(np.abs(seg) > thr))
            f = int(0.01 * SR)
            seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
            s = max(int(m['cue'] * SR) - on, 0)
            e = min(s + len(seg), N)
            v[s:e] += seg[:e - s]
    print('take levels before matching (dBFS):', rep)
    return v
