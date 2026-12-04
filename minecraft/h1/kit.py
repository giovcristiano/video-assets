"""Upload kit pieces from the final timelines: English captions (.srt) and the chapter list.   python3 h1/kit.py <out dir>"""
import json, os, re, sys, math
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SHOW = [('Por-sair', 'Porsér'), ('Berg-en-sten', 'Bergensten')]          # spoken respellings back to the real names
CHS = ['The Commodore', 'Cave Game', 'Alpha', 'MineCon', 'Everywhere', 'My Sanity', "Microsoft's Minecraft", 'The Biggest Game Ever', 'Still Building']
def st(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000); return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'
def split(text, maxc=84):
    if len(text) <= maxc: return [text]
    w = text.split(); k = math.ceil(len(text) / maxc); tgt = len(text) / k; out = []; cur = []
    for x in w:
        if cur and len(' '.join(cur + [x])) > tgt + 8 and len(out) < k - 1: out.append(' '.join(cur)); cur = []
        cur.append(x)
    return out + [' '.join(cur)]
def two(c, maxl=42):
    if len(c) <= maxl: return c
    i = min((i for i, ch in enumerate(c) if ch == ' '), key=lambda i: abs(i - len(c) / 2) - (5 if c[i - 1] in ',.;:?!' else 0)); return c[:i] + '\n' + c[i + 1:]
rows = []; off = 0.; chap = []; n = 0
for p in range(1, 10):
    tl = json.load(open(f'{ROOT}/rm/src/rs_p{p}.json'))
    for s in tl['scenes']:
        if s['comp'] == 'mc_chapter': chap.append((off + s['start'], CHS[p - 1]))
    for ln in tl['lines']:
        txt = re.sub(r'\s+', ' ', ln['text']).strip()
        for a, b in SHOW: txt = txt.replace(a, b)
        cs = split(txt); tot = sum(map(len, cs)); t = off + ln['start']
        for c in cs:
            d = ln['dur'] * len(c) / tot; n += 1; rows.append(f'{n}\n{st(t)} --> {st(t + d - .04)}\n{two(c)}\n'); t += d
    off += round(tl['total'] * 30) / 30
open(f'{OUT}/The_Entire_Story_of_Minecraft.en.srt', 'w').write('\n'.join(rows))
mm = lambda t: f'{int(t // 60)}:{int(t % 60):02d}'
lines = ['0:00 A $2.5 billion game about blocks'] + [f'{mm(t)} {c}' for t, c in chap]
open(f'{OUT}/chapters.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines)); print('cues', n, 'length', mm(off))
