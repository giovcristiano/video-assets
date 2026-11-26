import json, sys
V = sys.argv[1]; OUT = sys.argv[2]; FIX = {'tHooft': "'t Hooft", "tHooft's": "'t Hooft's", 'Druhl': 'Drühl', 'Marchal': 'Marchal'}
L = json.load(open(f'/root/transurfer/new/{V}/layout.json')); words = []
for it in L['items']:
    for wd in it['words']: words.append((it['t0'] + wd['t0'], it['t0'] + wd['t1'], FIX.get(wd['d'].rstrip('.,?!:;'), wd['d'].rstrip('.,?!:;')) + wd['d'][len(wd['d'].rstrip('.,?!:;')):]))
words.sort()
def ts(x): h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)) % 1000:03d}"
caps, cur = [], []
for i, (a, b, d) in enumerate(words):
    cur.append((a, b, d)); text = ' '.join(x[2] for x in cur)
    nxt_gap = words[i + 1][0] - b if i + 1 < len(words) else 9
    import re
    end_sent = d[-1] in '.?!' and not re.fullmatch(r'[A-Z]\.', d); soft = d[-1] in ',:;'
    nxt_w = words[i + 1][2] if i + 1 < len(words) else ''
    orphan = (not end_sent) and nxt_w and nxt_w[-1] in '.?!' and not re.fullmatch(r'[A-Z]\.', nxt_w) and len(text) + 1 + len(nxt_w) <= 48
    if (len(text) >= 38 and not orphan) or end_sent or (soft and len(text) > 22) or nxt_gap > .6:
        caps.append([cur[0][0], cur[-1][1], text]); cur = []
if cur: caps.append([cur[0][0], cur[-1][1], ' '.join(x[2] for x in cur)])
for k in range(len(caps)):  # keep each caption up a little longer, never overlapping the next
    nxt = caps[k + 1][0] if k + 1 < len(caps) else caps[k][1] + 2
    caps[k][1] = min(max(caps[k][1] + .25, caps[k][0] + 1.0), nxt - .04)
with open(OUT, 'w') as f:
    def wrap(t):
        if len(t) <= 42: return t
        w = t.split(' '); best = min(range(1, len(w)), key=lambda i: abs(len(' '.join(w[:i])) - len(' '.join(w[i:]))))
        return ' '.join(w[:best]) + '\n' + ' '.join(w[best:])
    for k, (a, b, t) in enumerate(caps): f.write(f"{k+1}\n{ts(a)} --> {ts(b)}\n{wrap(t)}\n\n")
print(len(caps), 'captions; longest', max(len(c[2]) for c in caps), 'chars')
print(open(OUT).read()[:500])
# YouTube chapter stamps
for it in L['items']:
    if it['kind'] in ('card',): m, s = divmod(int(it['t0']), 60); print(f"{m:02d}:{s:02d} {it['title']}")
