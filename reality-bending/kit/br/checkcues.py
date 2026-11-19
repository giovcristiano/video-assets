import re, json, glob
L = json.load(open('/home/claude/br/layout.json')); words = {i['id']: [w['w'] for w in i['words']] for i in L['items']}
src = ''.join(open(f).read() for f in sorted(glob.glob('/home/claude/build/web/L*.js')))
blocks = re.split(r"\nSC\.(\w+)\s*=", src); bad = 0; have = set()
for k in range(1, len(blocks), 2):
    sid, body = blocks[k], blocks[k + 1]; have.add(sid)
    for m in re.finditer(r"\bw\('([^']+)'(?:,\s*(\d+))?", body):
        wd, n = m.group(1), int(m.group(2) or 0)
        if sid in words and words[sid].count(wd) <= n: print('MISSING CUE', sid, wd, n); bad += 1
    for m in re.finditer(r"\[\s*'([a-z0-9']+)'\s*,\s*(\d+)\s*,", body):  # [cue, n, ...] arrays
        pass
missing = [i for i in words if i not in have and not i.startswith('card_')]
print('cue problems:', bad, '| scenes without code:', len(missing), missing[:12])
