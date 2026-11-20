"""Description block for YouTube: chapter timestamps, music credits, photo credits, sources.  python3 h1/describe.py  -> DESCRIPTION.md
Timestamps come from the rendered parts when they exist (rm/out/nvf/Part<n>.mp4), else from the timelines."""
import json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, f'{R}/h1')
from mixcfg import CFG
def dur(n):
    f = next((x for x in (f'{R}/rm/out/nvg/Part{n}.mp4',) if os.path.exists(x)), '')   # the fifth-pass parts; the older ones in nvf are a different cut of the picture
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
# de-duplicate photo lines (a portrait and its round crop are the same file)
seen = []; out = [x for x in out if not (x in seen and ':' in x and 'CC' in x) and not seen.append(x)]
# Sources: the numbered list in script/facts.md, cut to "outlet, date" plus the link
srcs = []
for ln in open(f'{R}/script/facts.md'):
    if not re.match(r'- S\d+ ', ln): continue
    for part in re.split(r'\s{2,}(?=S\d+ )', ln[2:].strip()):
        m = re.match(r'S\d+ (.*)', part)
        if not m: continue
        body = m.group(1); u = re.findall(r'https?://[^\s)>"]+', body); u = u[0].rstrip('.,') if u else ''
        lab = re.split(r'(?<=\d{4})[:.]\s|(?<=\))[:.]\s|: | https?://', body)[0].strip().rstrip('.')
        if re.match(r'(again|addition)', lab) or lab in [x[0] for x in srcs]: continue
        srcs.append((lab, u))
LG = json.load(open(f'{R}/h1/logos.json')) if os.path.exists(f'{R}/h1/logos.json') else {}
if '"k": "logo"' in src: out += ['', '## Company marks', 'Symbols from the Simple Icons set (CC0). Marks captured from the companies\' own sites on 19 November 2026: ' + '; '.join(sorted(v['url'] for v in LG.values())) + '. All trademarks belong to their owners.']
SUP = [('p_lori', 'Lori Huang'), ('p_lori2', 'Lori Huang (second photo)'), ('p_priem', 'Curtis Priem'), ('p_malachowsky', 'Chris Malachowsky'), ('p_irimajiri', 'Shoichiro Irimajiri'), ('p_su', 'Lisa Su'), ('p_chang', 'Morris Chang')]
sup = [nm for k, nm in SUP if f'"{k}"' in src]
out += ['', '## Portraits supplied by the channel (20 November 2026)', ', '.join(sup) + '.', 'Where each one came from and who to credit: to be filled in by Gio before upload.']
out += ['', '## Sources'] + [a + ('  ' + b if b else '') for a, b in srcs]
open(f'{R}/DESCRIPTION.md', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out[:16])); print('...', len(tracks), 'tracks,', len(urls), 'pages,', len(srcs), 'sources')
# YouTube copy: the description box takes 5,000 characters, so this one is cut to fit
i = out.index('## Music'); ch = out[1:i - 3]
ph = [x for x in out[out.index('## Photos') + 1:out.index('## Pages shown on screen (captured 19 Nov 2026)') - 1]]
short = lambda x: re.sub(r'\.(jpe?g|png|JPG)(?=:)', '', re.sub(r', via Wikimedia Commons$', '', x))
yt = ['CHAPTERS'] + ch + ['', 'MUSIC', 'Scott Buckley (www.scottbuckley.com.au), CC BY 4.0: ' + ', '.join(x.strip('"') for x in out[i + 2:out.index('## Photos') - 1]) + '.',
      '', 'PHOTOS (Wikimedia Commons; licence after each name)', '; '.join(short(x) for x in ph) + '.',
      '', 'PORTRAITS', ', '.join(sup) + ': [credits to add].',
      '', 'SOURCES', "Nvidia's filings with the SEC (sec.gov) and its newsroom (nvidianews.nvidia.com); the White House, the Commerce Department, China's cyberspace and market regulators and foreign ministry, as shown on screen; reporting by Reuters, CNBC, Fortune, Forbes, the BBC, Yahoo Finance, The Register, Tom's Hardware and others, credited on screen where they are used. Full source list with links: see the pinned comment.",
      '', 'This video is a documentary made from public records and published reporting. Where an event is disputed, each side\'s stated position is given.']
open(f'{R}/DESCRIPTION_youtube.txt', 'w').write('\n'.join(yt) + '\n'); print('youtube copy:', len('\n'.join(yt)), 'characters')
