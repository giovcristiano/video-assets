"""What each scene of a part says and shows, compactly: python3 h1/digest.py <part> [from_scene]   (for rewriting scenes in the editorial kinds)"""
import sys, json, os
R = os.path.dirname(os.path.abspath(__file__)); n = sys.argv[1]; d = json.load(open(f'{R}/../rm/src/sx_p{n}.json')); L = {l['id']: l for l in d['lines']}; go = len(sys.argv) < 3
KEYS = ('text', 'label', 'title', 'name', 'role', 'src', 'to', 'unit', 'pre', 'cap', 'sub', 'kind', 'value', 'photo', 'head', 'note')
def short(v, k=0):
    if isinstance(v, dict): return '{' + ', '.join(f'{a}={short(b, k + 1)}' for a, b in v.items() if a in KEYS or a in ('items', 'lines', 'rows', 'ev', 'parts')) + '}'
    if isinstance(v, list): return '[' + ', '.join(short(x, k + 1) for x in v[:9]) + ']'
    return str(v)[:70]
for s in d['scenes']:
    if not go:
        go = s['name'] == sys.argv[2]
        if not go: continue
    p = s.get('props') or {}; cues = {k: round(v, 2) for k, v in (s.get('cues') or {}).items() if not k.startswith(('L_', 'E_'))}
    print(f"\n## {s['name']}  {s['comp']}  {s['dur']:.2f}s  vo={s.get('lines')}  cues={cues}")
    for i in s.get('lines') or []: print('   "' + L[i]['text'] + '"')
    if p.get('bg'): print('   BG:', [g.get('src') + ' | ' + str(g.get('cap', ''))[:80] for g in (p['bg'] if isinstance(p['bg'], list) else [p['bg']])])
    if p.get('map'): print('   MAP: hl=', list((p['map'].get('hl') or {}).keys()), 'pins=', [(q.get('p'), q.get('label'), q.get('sub')) for q in p['map'].get('pins', [])], 'routes=', len(p['map'].get('routes', [])))
    for e in p.get('els', []): print('   -', e['k'], short({k: v for k, v in e.items() if k != 'k'}))
    if p.get('src'): print('   NOTE:', p['src'])
