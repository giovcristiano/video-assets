"""Download photographs of PLACES AND THINGS from Wikimedia Commons (never people: those come from Gio). The licence of each was read on Commons
(API extmetadata, through Gio's Chrome) before it was listed here.   python3 commons_get.py <film> < list   (key|Commons title|licence|author|what)"""
import sys, subprocess, urllib.parse, time, json, os
from PIL import Image
film = sys.argv[1]; R = f'/home/claude/{film}'; P = json.load(open(f'{R}/h1/photos.json')); led = []
for line in sys.stdin:
    line = line.strip()
    if not line: continue
    key, title, lic, by, what = line.split('|'); out = f'{R}/rm/public/a/photos/{key}.jpg'; tmp = out + '.dl'
    u = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(title) + '?width=1920'
    for k in range(4):
        r = subprocess.run(['curl', '-s', '-L', '-m', '90', '-A', 'documentary-photo-fetch/1.0 curl', '-o', tmp, '-w', '%{http_code}', u], capture_output=True, text=True).stdout
        if r == '200': break
        time.sleep(6 + 6 * k)
    if r != '200': print('FAILED', key, r); os.path.exists(tmp) and os.remove(tmp); continue
    try: im = Image.open(tmp).convert('RGB'); im.save(out, quality=92); os.remove(tmp)
    except Exception as e: print('BAD', key, e); continue
    P[key] = {'what': what, 'credit': f'{by} · {lic}'}; led.append(f'- `{key}` {im.size}: {what}. {by} · {lic}. Commons file: "{title}" (downloaded by Claude, 1920 px wide: a place or thing, no person as subject)')
    print('ok', key, im.size); time.sleep(3)
json.dump(P, open(f'{R}/h1/photos.json', 'w'), indent=1)
open(f'/home/claude/gio_photos/{film}/licences.md', 'a').write('\n' + '\n'.join(led) + '\n')
