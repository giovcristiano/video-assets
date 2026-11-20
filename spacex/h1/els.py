"""Element positions of scenes, for placing real material:  python3 h1/els.py <n> [scene ...]"""
import json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; want = sys.argv[2:]
for s in json.load(open(f'{R}/rm/src/sx_p{n}.json'))['scenes']:
    if want and s['name'] not in want: continue
    if s['comp'] != 't': continue
    p = s['props']; c = s.get('cues') or {}
    def A(v):
        if isinstance(v, (int, float)): return round(v, 1)
        if isinstance(v, str): return round(c.get(v, -1), 1)
        if isinstance(v, list) and len(v) == 2 and isinstance(v[0], str): return round(c.get(v[0], -1) + v[1], 1)
        return v
    bg = p.get('bg'); print(f"== {n}:{s['name']}  {s['dur']:.1f}s  bg={(bg.get('src') + ' b=' + str(bg.get('b')) + (' rect=' + str(bg.get('rect')) if bg.get('rect') else '')) if isinstance(bg, dict) else bg}  map={'yes' if p.get('map') else '-'} limb={p.get('limb')}")
    for e in p.get('els') or []:
        k = e.get('k'); txt = e.get('text') or e.get('src') or e.get('name') or e.get('label') or e.get('title') or ''
        if isinstance(txt, (list, dict)): txt = ''
        print(f"   {k:8s} x={e.get('x')!s:5s} y={e.get('y')!s:5s} w={e.get('w')!s:5s} h={e.get('h')!s:5s} s={e.get('s') or e.get('size')!s:5s} at={A(e.get('at'))!s:5s} {str(txt)[:56]}")
