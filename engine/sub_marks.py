"""Timeline of the Subway film: every line placed with the approved spacing rule (gaps inside a take scaled by 1.679,
never under 0.55 s or over 1.5 s), a breath before each chapter, a pause for the title after the cold open.
Writes cfa/vo/marks.json: {id: cue, len, take, src0, src1, sent[], send[]} and END."""
import sys, json
sys.path.insert(0, '/home/claude/eco/engine')
from sub_script import S
ROOT = '/home/claude/eco'
AL = json.load(open(f'{ROOT}/sub/vo/align.json'))
SCALE = 1.679                  # the gap scale of the approved McDonald's film
T_START = 1.0                  # first word
TITLE = 7.2                    # from the end of the cold open's last word to the first word of chapter b (the title sits here)
CH = {'c01': 3.2, 'd01': 3.2, 'q01': 3.0, 'e01': 3.4, 'f01': 3.2, 'g01': 3.4, 'h01': 3.2, 'i01': 3.0, 'j01': 3.2, 'k01': 3.2, 'l01': 3.4, 'm01': 3.4, 'n01': 3.0, 'o01': 3.2, 'v01': 3.6}
DROP = {'d10a'}   # voiced, left out: after d10 it would read as Subway's take (see docs/sources_subway.md)
TAIL = 9.0

t = T_START
M = {}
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
        if k == 'd10':            # the dropped line sat between d10 and d11: use d10's own pause after it
            nat = AL['d10a']['src0'] - a['src1']
        t += min(max(0.55, nat * SCALE), 1.5)
M['END'] = dict(cue=round(t + TAIL, 2))
json.dump(M, open(f'{ROOT}/sub/vo/marks.json', 'w'), indent=0)
if __name__ == '__main__':
    print('last word ends', round(t, 2), 'film ends', M['END']['cue'], '=', '%d:%05.2f' % divmod(M['END']['cue'], 60))
    txt = dict(S)
    for k in ids:
        m = M[k]
        if len(sys.argv) > 1 or k[1:] == '01':
            print(k, m['cue'], m['len'], '|', ' / '.join('%.1f' % s for s in m['sent'][1:]), '|', txt[k][:64])
