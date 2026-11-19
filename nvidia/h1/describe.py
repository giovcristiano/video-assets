"""Description block for YouTube: chapter timestamps, music credits, photo credits, sources.  python3 h1/describe.py  -> DESCRIPTION.md
Timestamps come from the rendered parts when they exist (rm/out/nvf/Part<n>.mp4), else from the timelines."""
import json, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, f'{R}/h1')
from mixcfg import CFG
def dur(n):
    f = f'{R}/rm/out/nvf/Part{n}.mp4'
    if os.path.exists(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
    TL = json.load(open(f'{R}/rm/src/nv_p{n}.json')); return TL['scenes'][-1]['start'] + TL['scenes'][-1]['dur']
ts = lambda t: f'{int(t // 60)}:{int(t % 60):02d}'
out = ['## Chapters', '0:00 Thirty days']; t = 0
for n in range(1, 12):
    TL = json.load(open(f'{R}/rm/src/nv_p{n}.json')); c = next(s for s in TL['scenes'] if s['name'] == f'part{n}'); out.append(f"{ts(t + c['start'])} {n}. {CFG[n]['title']}"); t += dur(n)
out += ['', f'(total {ts(t)})', '', '## Music', 'All music by Scott Buckley (www.scottbuckley.com.au), released under CC BY 4.0:']
tracks = []
for n in range(1, 12):
    for tr in [CFG[n]['card'][0]] + [b[0] for b in CFG[n]['beds']]:
        if tr not in tracks: tracks.append(tr)
if 'sb_beautiful_oblivion' not in tracks: tracks.append('sb_beautiful_oblivion')
out += ['"' + x[3:].replace('_', ' ').title().replace(' I', ' I').replace('Anabasis I', 'Anabasis I') + '"' for x in tracks]
P = json.load(open(f'{R}/h1/photos.json')); used = set(); src = open(f'{R}/rm/src/nvp1.jsx').read() + ''.join(json.dumps(json.load(open(f'{R}/rm/src/nv_p{n}.json'))) for n in range(1, 12))
out += ['', '## Photos']
for k, v in P.items():
    if f'"{k}"' in src or f"'{k}'" in src or f'"{k}_av"' in src:
        out.append(f"{v.get('desc') or v.get('file', k)}: {v.get('author', '?')}, {v.get('licence', '?')}" + (', via Wikimedia Commons' if 'commons' in str(v.get('url', '')).lower() else ''))
C = json.load(open(f'{R}/h1/caps.json')); urls = []
for k, v in C.items():
    if v.get('url') and v['url'] not in urls and (f'"{k}"' in src or f"'{k}'" in src): urls.append(v['url'])
out += ['', '## Pages shown on screen (captured 19 Nov 2026)'] + urls
open(f'{R}/DESCRIPTION.md', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out[:16])); print('...', len(tracks), 'tracks,', len(urls), 'pages')
