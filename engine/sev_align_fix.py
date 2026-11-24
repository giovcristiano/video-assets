"""Hand fix after sev_align.py: in take 6 Trevor ran e15 into the first sentence of e16 (a 0.4 s gap with a click in it
that the pause finder split), so e14..e17 are set from the measured quiet points. Run after sev_align.py, before sev_marks.py."""
import json
P = '/home/claude/eco/sev/vo/align.json'
al = json.load(open(P))
FIX = {'e14': [(63.28, 66.48)], 'e15': [(66.96, 71.35)], 'e16': [(71.80, 74.60), (75.04, 78.26)], 'e17': [(78.78, 80.42), (80.72, 81.76)]}
for k, ss in FIX.items():
    a = al[k]
    assert len(a['sent']) == len(ss), k
    a['src0'], a['src1'] = ss[0][0], ss[-1][1]
    for s, (u, v) in zip(a['sent'], ss):
        s['src0'], s['src1'] = u, v
json.dump(al, open(P, 'w'), indent=0)
print('fixed', list(FIX))
