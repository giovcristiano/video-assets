"""Print every scene of the film with what is on screen and when (seconds inside the scene).   python h1/tldump.py"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def A(c, v):
    if v is None: return 0.
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, list): return c.get(v[0], 0) + v[1]
    return c.get(v, 0)
for n in range(10):
    d = json.load(open(f'{R}/rm/src/rs_p{n}.json')); print(f'== part {n} t0 {d.get("t0", 0):.1f} total {d["total"]:.1f}')
    for s in d['scenes']:
        c = s.get('cues') or {}; els = (s.get('props') or {}).get('els', [])
        o = []
        for e in els:
            a = A(c, e.get('at')); x = f"{e['k'].replace('cr_', '')}{':' + e['src'] if e.get('src') and e['k'] in ('zphoto', 'zvid') else ''}@{a:.1f}"
            if e.get('out') is not None: x += f"-{A(c, e['out']):.1f}"
            o.append(x)
        print(f"{s['name']:9s} {s['dur']:5.1f}  " + '  '.join(o))
# quiet stretches: gaps of 4 s or more between one cue-timed event and the next inside a scene (where a cutaway fits)
import sys
if 'gaps' in sys.argv:
    def walk(v, c, out, key=''):
        if isinstance(v, dict):
            for k, x in v.items(): walk(x, c, out, k)
        elif isinstance(v, list):
            if len(v) == 2 and isinstance(v[0], str) and isinstance(v[1], (int, float)) and v[0] in c: out.append(c[v[0]] + v[1])
            else:
                for x in v: walk(x, c, out, key)
        elif isinstance(v, (int, float)) and (key.lower().endswith('at') or key == 'out') and 0 <= v < 90: out.append(float(v))
    print('---- quiet stretches')
    for n in range(10):
        d = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
        for s in d['scenes']:
            c = s.get('cues') or {}; ev = []; walk((s.get('props') or {}).get('els', []), c, ev); ev = sorted(set(round(x, 1) for x in ev if 0 <= x <= s['dur'])) + [round(s['dur'], 1)]
            g = [(a, b) for a, b in zip([0.] + ev, ev) if b - a >= 4.0]
            if g and 'all' not in sys.argv: print(n, s['name'], s['dur'], ' '.join(f'{a}-{b}' for a, b in g), '| events', ev)
            if 'all' in sys.argv: print(n, s['name'], ' '.join(str(x) for x in ev))
