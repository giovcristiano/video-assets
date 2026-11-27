"""Timeline of the gas station film (first three minutes): every line placed with the approved spacing rule (gaps inside a take scaled by 1.679,
never under 0.55 s or over 1.5 s), a breath before each chapter, a pause for the title after the cold open.
Writes cfa/vo/marks.json: {id: cue, len, take, src0, src1, sent[], send[]} and END."""
import sys, json
sys.path.insert(0, '/tmp/nteco/engine')
from cst_script import S
ROOT = '/tmp/nteco'
AL = json.load(open(f'{ROOT}/cst/vo/align.json'))
SCALE = 1.679                  # the gap scale of the approved McDonald's film
T_START = 1.0                  # first word
TITLE = 7.6                    # from the end of the cold open's last word to the first word of chapter b (the title sits here)
CH = {i: (4.0 if i[0] == 'v' else 3.6) for i in dict.fromkeys(x[0] for x, _ in S) for i in [[y for y, _ in S if y[0] == i][0]] if i[0] not in 'ab'}
GLUE = 0.12                    # two lines Trevor ran together (under this many seconds apart) keep their natural spacing and are cut as one piece
DROP = set()
TAIL = 9.5

t = T_START
M = {}
GLUED = set()
ids = [k for k, _ in S if k not in DROP]
for n, k in enumerate(ids):
    a = AL[k]
    ln = a['src1'] - a['src0']
    if k == 'b01':
        t += TITLE
    elif k in CH:
        t += CH[k]
    cue = t
    M[k] = dict(cue=round(cue, 3), len=round(ln, 3), take=a['take'], src0=a['src0'], src1=a['src1'],
                sent=[round(cue + s['src0'] - a['src0'], 3) for s in a['sent']],
                send=[round(cue + s['src1'] - a['src0'], 3) for s in a['sent']])
    t = cue + ln
    if n + 1 < len(ids) and ids[n + 1] not in CH and ids[n + 1] != 'b01':
        b = AL[ids[n + 1]]
        nat = b['src0'] - a['src1'] if b['take'] == a['take'] else 0.5
        if b['take'] == a['take'] and nat < GLUE:
            t += max(nat, 0.0); GLUED.add(ids[n + 1])
        else:
            t += min(max(0.55, nat * SCALE), 1.5)
for k in GLUED:
    M[k]['glue'] = True
M['END'] = dict(cue=round(t + TAIL, 2))
json.dump(M, open(f'{ROOT}/cst/vo/marks.json', 'w'), indent=0)
if __name__ == '__main__':
    print('last word ends', round(t, 2), 'film ends', M['END']['cue'], '=', '%d:%05.2f' % divmod(M['END']['cue'], 60))
    txt = dict(S)
    for k in ids:
        m = M[k]
        if len(sys.argv) > 1 or k[1:] == '01':
            print(k, m['cue'], m['len'], '|', ' / '.join('%.1f' % s for s in m['sent'][1:]), '|', txt[k][:64])
