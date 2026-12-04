"""Captions and chapter times for the finished film, from the timelines.  python3 h1/srt.py <out.srt>"""
import json, re, sys, textwrap
ROOT = __file__.rsplit('/h1/', 1)[0]
def tc(t): ms = int(round(t * 1000)); return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
def pieces(txt, maxc=84):
    if len(txt) <= maxc: return [txt]
    parts = re.split(r'(?<=[.?!])\s+', txt); out = []
    for p in parts:
        while len(p) > maxc:
            cut = max(p.rfind(', ', 0, maxc), p.rfind(' and ', 0, maxc)); cut = cut if cut > 20 else p.rfind(' ', 0, maxc)
            out.append(p[:cut + (1 if p[cut] == ',' else 0)].strip()); p = p[cut + 1:].strip()
        out.append(p)
    res = []
    for p in out:
        if res and len(res[-1]) + len(p) + 1 <= maxc: res[-1] += ' ' + p
        else: res.append(p)
    return res
off = 0; cues = []; chap = []
for n in range(1, 10):
    j = json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))
    for s in j['scenes']:
        if s['comp'] == 'sd_chapter': chap.append((off + s['start'], s['props'].get('title') or s['props'].get('name')))
    for l in j['lines']:
        ps = pieces(l['text']); tot = sum(len(p) for p in ps); t = off + l['start']
        for p in ps:
            d = l['dur'] * len(p) / tot; cues.append((t, t + d, '\n'.join(textwrap.wrap(p, 42)))); t += d
    off += round(j['total'] * 30) / 30
with open(sys.argv[1], 'w') as f:
    for i, (a, b, x) in enumerate(cues, 1): f.write(f'{i}\n{tc(a)} --> {tc(b - .02)}\n{x}\n\n')
print('cues', len(cues), 'film', round(off, 2), 's')
for t, nm in chap: print(f'{int(t//60)}:{int(t%60):02d}', nm)
