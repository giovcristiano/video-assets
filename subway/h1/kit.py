"""captions (SRT) and chapter times for the Subway Surfers film, from the timelines (part start = sum of earlier parts' frame-rounded totals)"""
import json, re, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = sys.argv[1]
V = {l: t for _, l, t in json.load(open(f'{R}/tts/vo.json'))}
def ts(t): h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60; return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}'
def mmss(t): return f'{int(t // 60)}:{int(t % 60):02d}'
T0 = 0.; subs = []; chap = []
for n in range(1, 10):
    tl = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
    for s in tl['scenes']:
        if s['comp'] == 'ss_chapter': chap.append((T0 + s['start'], s['props']['title']))
    for l in tl['lines']:
        txt = V[l['id']].replace('Veeborg', 'Viborg').replace('Holbeck', 'Holbæk').replace('Nurvig', 'Nørvig').replace('Jacob Muller', 'Jacob Møller').replace('Rishoy', 'Rishøj').replace('Yahn-Mulliner', 'Jahn-Mulliner').replace('S Y for', 'SY for').replace('B O for', 'BO for').replace('three D', '3D')
        # split long lines into caption-sized pieces, timed by length
        parts = re.split(r'(?<=[.?!,;:])\s+', txt); pieces = []; cur = ''
        for p in parts:
            if len(cur) + len(p) + 1 <= 84: cur = (cur + ' ' + p).strip()
            else:
                if cur: pieces.append(cur)
                cur = p
        if cur: pieces.append(cur)
        a = T0 + l['start']; tot = sum(len(p) for p in pieces)
        for p in pieces:
            d = l['dur'] * len(p) / tot; subs.append((a, a + d - .02, p)); a += d
    T0 += round(tl['total'] * 30) / 30
with open(f'{OUT}/The_Entire_Story_of_Subway_Surfers.en.srt', 'w') as f:
    for i, (a, b, t) in enumerate(subs, 1): f.write(f'{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n')
print('length', mmss(T0), round(T0, 2), 'captions', len(subs))
for t, title in chap: print(mmss(t), title)
