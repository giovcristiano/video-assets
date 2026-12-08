"""How many REAL PHOTOGRAPHS a film shows, from its timelines.  python3 tools/photostats.py <project dir> <timeline prefix>
e.g. python3 tools/photostats.py /home/claude/spacex sx   (reads rm/src/sx_p1.json ... sx_p11.json)
Standing target from 21 Nov 2026 (Gio: "WAY more real photos like 2 to 3x what you've been doing"):
  at least 2x, up to 3x, the SpaceX film of 21 Nov: 78 full-frame photo beats in 33.5 min (2.3 a minute, one every 26 s), 75 different photographs,
  a photograph on screen 24% of the runtime. So a 35-minute film needs at least 165 photo beats (aim 200 to 245), at least 150 different photographs,
  and a photograph on screen for at least half the runtime. (Nvidia on 21 Nov: 42 beats, 30 photographs, 11%. Both are the baseline he called too few.)"""
import json, sys, glob, os
root, pre = sys.argv[1], sys.argv[2]
import re
files = sorted((f for f in glob.glob(f'{root}/rm/src/{pre}_p*.json') if re.search(r'_p\d+\.json$', f)), key=lambda f: int(re.search(r'_p(\d+)\.json$', f).group(1)))
beats = secs = total = 0.0; srcs = set(); portraits = set(); cards = pages = anim = 0; per = []
def tm(v, cues, default):
    if v is None: return default
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, str): return float(cues.get(v, default))
    if isinstance(v, list) and v and isinstance(v[0], str): return float(cues.get(v[0], 0)) + float(v[1] if len(v) > 1 else 0)
    return default
for f in files:
    d = json.load(open(f)); total += d['total']; b0 = beats
    for s in d['scenes']:
        cues = s.get('cues') or {}
        for e in (s.get('props') or {}).get('els', []) or []:
            k = e.get('k')
            if k == 'zphoto':
                beats += 1; srcs.add(e.get('src')); a = tm(e.get('at'), cues, 0.0); b = tm(e.get('out'), cues, s['dur']); secs += max(0.0, min(b, s['dur']) - max(a, 0.0))
            elif k == 'zwho':
                cards += 1
                if e.get('photo'): portraits.add(e['photo'])
            elif k == 'zshot': pages += 1
            elif k and not k.startswith('z') and k not in ('t', 'text', 'label'): anim += 1
    per.append((os.path.basename(f), int(beats - b0), d['total']))
m = total / 60
print(f'{m:.1f} min | full-frame photo beats {int(beats)} ({beats / m:.1f} a minute, one every {total / max(beats, 1):.0f} s) | different photographs {len(srcs)} | photograph on screen {100 * secs / total:.0f}% of the runtime')
print(f'name cards {cards} ({len(portraits)} different portraits) | page captures {pages} | the film\'s own drawn elements {anim}')
print('per part: ' + ', '.join(f'{n.split("_p")[1].split(".")[0]}: {b} ({b / (t / 60):.1f}/min)' for n, b, t in per))
need = 165 * total / 2100
print(f'target for this length: at least {need:.0f} photo beats (aim {200 * total / 2100:.0f} to {245 * total / 2100:.0f}), at least {150 * total / 2100:.0f} different photographs, a photograph on screen at least 50% of the time -> {"OK" if beats >= need and len(srcs) >= 150 * total / 2100 and secs / total >= .5 else "NOT ENOUGH PHOTOS"}')
