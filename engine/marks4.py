"""Timeline of the 20-minute cut. Lines up to c09 keep the approved times (vo3/marks3.json); the nine new chapters follow with
the same spacing rule; the verdict (d01..d11) keeps its internal timing and moves to the end. Writes vo4/marks4.json."""
import sys, json
import numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
from script3 import S
from script4 import S4
ROOT = '/home/claude/eco'
M3 = json.load(open(f'{ROOT}/vo3/marks3.json'))
AL3 = json.load(open(f'{ROOT}/vo3/align3.json'))
AL4 = json.load(open(f'{ROOT}/vo4/align4.json'))
CH = {'e01': 3.2, 'f01': 3.0, 'g01': 3.0, 'h01': 3.0, 'i01': 3.2, 'j01': 3.2, 'k01': 3.2, 'l01': 3.2, 'm01': 3.0}
D_BREATH = 3.4      # silence before the verdict, as in the approved cut
TAIL = 9.0          # from the last word to the end of the film, as in the approved cut

# the gap scale the approved cut was solved with, recovered from its own marks
ids3 = [k for k, _ in S]
sc = []
for a, b in zip(ids3, ids3[1:]):
    if AL3[a]['take'] == AL3[b]['take']:
        nat = AL3[b]['src0'] - AL3[a]['src1']
        got = M3[b]['cue'] - (M3[a]['cue'] + M3[a]['len'])
        if 0.56 < got < 1.49 and nat > 0.1:
            sc.append(got / nat)
SCALE = float(np.median(sc))

M = {k: M3[k] for k in ids3 if k[0] != 'd'}
t = M3['c09']['cue'] + M3['c09']['len']
ids4 = [k for k, _ in S4]
for n, k in enumerate(ids4):
    a = AL4[k]
    ln = a['src1'] - a['src0']
    if k in CH:
        t += CH[k]
    cue = t
    M[k] = dict(cue=round(cue, 3), len=round(ln, 3), take=a['take'], src0=a['src0'], src1=a['src1'],
                sent=[round(cue + s['src0'] - a['src0'], 3) for s in a['sent']],
                send=[round(cue + s['src1'] - a['src0'], 3) for s in a['sent']])
    t = cue + ln
    if n + 1 < len(ids4) and ids4[n + 1] not in CH:
        b = AL4[ids4[n + 1]]
        nat = b['src0'] - a['src1'] if b['take'] == a['take'] else 0.5
        t += min(max(0.55, nat * SCALE), 1.5)
shift = round(t + D_BREATH - M3['d01']['cue'], 3)
for k in ids3:
    if k[0] == 'd':
        m = dict(M3[k])
        m['cue'] = round(m['cue'] + shift, 3)
        m['sent'] = [round(x + shift, 3) for x in m['sent']]
        m['send'] = [round(x + shift, 3) for x in m['send']]
        M[k] = m
last = M['d11']['cue'] + M['d11']['len']
M['END'] = dict(cue=round(last + TAIL, 2))
M['_shift'] = dict(cue=shift)
json.dump(M, open(f'{ROOT}/vo4/marks4.json', 'w'), indent=0)
if __name__ == '__main__':
    print('gap scale', round(SCALE, 3), 'verdict moves by', shift, 'last word ends', round(last, 2), 'film ends', M['END']['cue'], '=', '%d:%05.2f' % divmod(M['END']['cue'], 60))
    txt = dict(S4)
    for k in ids4:
        m = M[k]
        print(k, m['cue'], m['len'], '|', ' / '.join('%.1f' % s for s in m['sent'][1:]), '|', txt[k][:60])
    print('d01', M['d01']['cue'], 'd11', M['d11']['cue'])
