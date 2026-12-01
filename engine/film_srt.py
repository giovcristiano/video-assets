"""Captions for a film from its script and timeline (usage: film_srt.py <key> <Name>): one cue per sentence, split into pieces of at
most two lines of 42 characters, time shared by length. Writes <key>/out/NomicsTube_<Name>_EN.srt."""
import sys, json, re, textwrap
sys.path.insert(0, '/tmp/nteco/engine')
ROOT = '/tmp/nteco'
KEY, NAME = sys.argv[1], sys.argv[2]
M = json.load(open(f'{ROOT}/{KEY}/vo/marks.json'))
AL = json.load(open(f'{ROOT}/{KEY}/vo/align.json'))


def fix(s):
    s = re.sub(r'(\d[\d,.]*) dollars and (\d+) cents?', lambda m: f'${m.group(1)}.{int(m.group(2)):02d}', s)
    s = re.sub(r'(\d[\d,.]*) (million|billion) dollars', r'$\1 \2', s)
    s = re.sub(r'(\d[\d,.]*) dollars', r'$\1', s)
    s = re.sub(r'(\d[\d,.]*) percent', r'\1%', s)
    return s


def ts(t):
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return '%02d:%02d:%02d,%03d' % (h, m, int(s), int(round((s - int(s)) * 1000)) % 1000)


cues = []
for k in M:
    if k == 'END':
        continue
    for i, sdat in enumerate(AL[k]['sent']):
        if sdat.get('cut'):          # cut from the voice (1 Dec 2026)
            continue
        a, b = M[k]['sent'][i], M[k]['send'][i]
        txt = fix(sdat['text'])
        parts = textwrap.wrap(txt, 76)
        if len(parts) > 1:          # rebalance so no piece is a stub
            per = -(-len(txt) // len(parts))
            parts = textwrap.wrap(txt, min(max(per + 8, 44), 76))
        tot = sum(len(p) for p in parts)
        t = a
        for p in parts:
            d = (b - a) * len(p) / tot
            cues.append([t, t + d, '\n'.join(textwrap.wrap(p, 42))])
            t += d
for i, c in enumerate(cues):          # hold each caption until just before the next, at least 0.7 s, never overlapping
    nxt = cues[i + 1][0] if i + 1 < len(cues) else M['END']['cue']
    c[1] = min(max(c[1] + 0.25, c[0] + 0.7), nxt - 0.04)
out = f'{ROOT}/{KEY}/out/NomicsTube_{NAME}_EN.srt'
with open(out, 'w') as f:
    for i, (a, b, txt) in enumerate(cues, 1):
        f.write(f'{i}\n{ts(a)} --> {ts(b)}\n{txt}\n\n')
bad = [c for c in cues if any(len(l) > 42 for l in c[2].split('\n')) or c[2].count('\n') > 1 or c[1] - c[0] < 0.5]
print(len(cues), 'cues; problems:', len(bad))
for c in bad[:8]:
    print('  ', round(c[0], 1), round(c[1] - c[0], 2), repr(c[2]))
