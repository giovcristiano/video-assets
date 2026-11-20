"""Description block for YouTube: chapter timestamps, music credits, photo credits, pages shown, sources.  python3 h1/describe.py -> DESCRIPTION.md, DESCRIPTION_youtube.txt
Timestamps come from the rendered parts when they exist (rm/out/sxf/Part<n>.mp4), else from the timelines."""
import json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, f'{R}/h1')
from mixcfg import CFG, COLD, PLAN
from bk import NAMES
def dur(n):
    f = f'{R}/rm/out/sxf/Part{n}.mp4'
    if os.path.exists(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
    return json.load(open(f'{R}/rm/src/sx_p{n}.json'))['total']
ts = lambda t: f'{int(t // 60)}:{int(t % 60):02d}'
TL = {n: json.load(open(f'{R}/rm/src/sx_p{n}.json')) for n in range(1, 12)}; src = ''.join(json.dumps(TL[n]) for n in TL)
ch = ['0:00 A ship comes home']; t = 0
for n in range(1, 12):
    c = next(s for s in TL[n]['scenes'] if s['name'] == f'part{n}'); ch.append(f"{ts(t + c['start'])} {n}. {NAMES[n - 1]}"); t += dur(n)
tracks = [COLD[0]]
for n in range(1, 12):
    for tr in [CFG[n]['card'][0]] + [b[0] for b in CFG[n]['beds']]:
        if tr not in tracks: tracks.append(tr)
M = {os.path.basename(x['file'])[:-4]: x for x in json.load(open('/home/claude/video-assets/assets/credits2_music.json'))}
def tname(k):
    u = M.get(k, {}).get('title', ''); slug = u.rstrip('/').split('/')[-1] if u else k[3:].replace('_', '-')
    return ' '.join(w.upper() if w in ('ii', 'iii') else w.capitalize() for w in slug.split('-'))
P = json.load(open(f'{R}/h1/photos.json')); photos = [f"{v.get('title', k)}. {v['credit']}." for k, v in P.items() if f'"src": "{k}"' in src or f'"photo": "{k}"' in src]
L = json.load(open(f'{R}/h1/caps_log.json')); pages = []
for k, v in L.items():
    if f'"src": "{k}"' in src and v.get('url') and v['url'] not in [p[1] for p in pages]: pages.append((v.get('note') or k, v['url']))
srcs = []
for ln in open(f'{R}/script/facts.md'):
    m = re.match(r'- (S\d+)\s+(.*)', ln)
    if not m: continue
    body = m.group(2); u = re.findall(r'https?://[^\s)>"]+', body); lab = re.split(r' https?://|: https?://', body)[0].strip().rstrip(':.')
    if 'POINTER' in body or 'pointer' in body: continue
    srcs.append(f"{lab}" + (f" {u[0].rstrip('.,')}" if u else ''))
logos = sorted(set(re.findall(r'"k": "logo", [^}]*?"name": "([^"]+)"', src)) | set(re.findall(r'"logo": "([^"]+)"', src)))
REG = json.load(open(f'{R}/rm/src/logos.json')); real = [n for n in logos if n in REG]; tiles = [n for n in logos if n not in REG]
md = ['# The Story of SpaceX', '', f'Length {ts(t)} · 1920x1080, 30 fps · narration: Michael C. Vincent (ElevenLabs, licensed AI voice)', '', '## Chapters'] + ch + ['', '## Music', 'All music by Scott Buckley (www.scottbuckley.com.au), released under CC BY 4.0:'] + ['"' + tname(x) + '"' for x in tracks]
md += ['', '## Photographs'] + photos + ['', '## Pages shown on screen (captured 19 to 20 November 2026)'] + [f'{a}: {b}' for a, b in pages] + ['', '## Sources'] + srcs
md += ['', '## Company marks', 'Real marks, shown to identify the companies: ' + ', '.join(real) + '.', 'Plain name tiles (no logo file used): ' + ', '.join(tiles) + '.',
       '', '## Notes', 'Diagrams are schematic and say so on screen. The webcast-style telemetry is an illustration except for the times, which are as reported.', 'The narrator is a licensed AI voice: tick YouTube\'s "altered or synthetic content" label.',
       'Suggested disclosure line: "This video was researched, written and produced with Claude, an AI model made by Anthropic. Anthropic appears in this story as a SpaceX customer (per SpaceX\'s prospectus)."']
open(f'{R}/DESCRIPTION.md', 'w').write('\n'.join(md) + '\n')
used = {k: v for k, v in P.items() if f'"src": "{k}"' in src or f'"photo": "{k}"' in src}
nasa = sorted({w.strip() for v in used.values() if v['credit'].startswith('Photo: NASA') for w in re.split(r' and |, ', v['credit'][len('Photo: NASA'):].lstrip('/')) if w.strip()})
other = [f"{v.get('title', k).replace('File:', '').rsplit('.', 1)[0] if v.get('title', '').startswith(('File:', 'Official')) else v.get('title', k)} ({v['credit'].split(': ', 1)[-1]})" for k, v in used.items() if not v['credit'].startswith('Photo: NASA')]
ytphotos = f"{sum(v['credit'].startswith('Photo: NASA') for v in used.values())} photographs from NASA's image library (credit: NASA; photographers and teams: {', '.join(nasa)}). Also: " + '; '.join(other) + '. Full list with image IDs in the project notes.'
yt = ['The story of SpaceX: from three failed rockets to the biggest stock-market debut on record at the time, and a pay deal that depends on a million people living on Mars.', '', 'CHAPTERS'] + ch + ['', 'MUSIC', 'All music by Scott Buckley (www.scottbuckley.com.au), CC BY 4.0: ' + ', '.join('"' + tname(x) + '"' for x in tracks),
      '', 'PHOTOS', ytphotos, '', 'MAIN SOURCES'] + srcs[:14] + ['', 'This video was researched, written and produced with Claude, an AI model made by Anthropic. Anthropic appears in this story as a SpaceX customer (per SpaceX\'s prospectus). Narration: a licensed AI voice.']
open(f'{R}/DESCRIPTION_youtube.txt', 'w').write('\n'.join(yt) + '\n'); print('\n'.join(md[:22])); print('...', len(photos), 'photos,', len(pages), 'pages,', len(srcs), 'sources; yt chars', len('\n'.join(yt))); print('tiles:', tiles); print('real:', real)
