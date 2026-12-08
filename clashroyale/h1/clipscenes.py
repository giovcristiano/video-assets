"""Every scene holding a footage clip: its narration, its cues, and its elements with times (seconds in the scene).   python h1/clipscenes.py"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VO = {l: t for _, l, t in json.load(open(f'{R}/tts/vo.json'))} if True else {}
def A(c, v, d=0.):
    if v is None: return d
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, list): return c.get(v[0], 0) + v[1]
    return c.get(v, d)
for n in range(10):
    d = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    for s in d['scenes']:
        els = (s.get('props') or {}).get('els', [])
        if not any(e['k'] == 'zvid' for e in els): continue
        c = s.get('cues') or {}
        print(f"\n## p{n} {s['name']} dur {s['dur']:.1f} | " + ' '.join(VO.get(l, l) if isinstance(VO.get(l, l), str) else str(VO.get(l)) for l in s.get('vo', [])))
        print('   cues: ' + ', '.join(f'{k}={v:.1f}' for k, v in sorted(c.items(), key=lambda x: x[1]) if not k.startswith(('L_', 'E_'))))
        for e in els:
            x = e['k'] + (':' + e['src'] if e.get('src') else '') + f" @{A(c, e.get('at')):.1f}" + (f"-{A(c, e['out']):.1f}" if e.get('out') is not None else '')
            if e['k'] != 'zvid' and e['k'] != 'zphoto':
                sub = json.dumps({k: v for k, v in e.items() if k not in ('k', 'at', 'out')}, ensure_ascii=False); x += '  ' + sub[:260]
            elif e['k'] == 'zphoto' and e.get('label'): x += f"  [{e.get('label')}]"
            print('   ' + x)
