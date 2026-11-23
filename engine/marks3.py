"""Timeline for part three: every line placed after 174.93 s, with air between lines and a longer breath at chapter turns."""
import sys, json
sys.path.insert(0, '/home/claude/eco/engine')
from script3 import S
ROOT = '/home/claude/eco'
AL = json.load(open(f'{ROOT}/vo3/align3.json'))
CH = {'y01': 3.4, 'z01': 3.2, 'r01': 2.6, 'w01': 3.2, 'a01': 3.0, 'b01': 3.2, 'c01': 3.2, 'd01': 3.4}   # silence before a chapter's first line
T0 = 174.93       # end of the last word of part two
TARGET_END = 640.0


def build(scale):
    t = T0
    M = {}
    ids = [k for k, _ in S]
    for n, k in enumerate(ids):
        a = AL[k]
        ln = a['src1'] - a['src0']
        if k in CH:
            t += CH[k]
        cue = t
        M[k] = dict(cue=round(cue, 3), len=round(ln, 3), take=a['take'], src0=a['src0'], src1=a['src1'],
                    sent=[round(cue + s['src0'] - a['src0'], 3) for s in a['sent']],
                    send=[round(cue + s['src1'] - a['src0'], 3) for s in a['sent']])
        t = cue + ln
        if n + 1 < len(ids) and ids[n + 1] not in CH:
            b = AL[ids[n + 1]]
            nat = b['src0'] - a['src1'] if b['take'] == a['take'] else 0.5
            t += min(max(0.55, nat * scale), 1.5)
    return M, t


lo, hi = 1.0, 3.0
for _ in range(30):
    mid = (lo + hi) / 2
    M, end = build(mid)
    if end + 9.0 < TARGET_END:
        lo = mid
    else:
        hi = mid
M, end = build(lo)
M['END'] = dict(cue=round(end + 9.0, 2))
json.dump(M, open(f'{ROOT}/vo3/marks3.json', 'w'), indent=0)
if __name__ == '__main__':
    print('gap scale', round(lo, 2), 'last word ends', round(end, 2), 'film ends', M['END']['cue'])
    txt = dict(S)
    for k, _ in S:
        m = M[k]
        print(k, m['cue'], m['len'], '|', ' / '.join('%.1f' % s for s in m['sent'][1:]), '|', txt[k][:58])
