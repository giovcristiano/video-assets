"""Fetch named Commons files slowly: one request at a time, waiting out every rate-limit reply (retry-after).  python3 h1/commons_patient.py h1/photo_get.txt
Lines: <name>|<File:Title>. Same licence rule as commons.py (public domain, CC0, CC BY, CC BY-SA only). Skips names already on disk."""
import sys, os, json, time, urllib.parse, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commons import info, OKLIC, API, UA, ROOT
def fetch(url, tries=40):
    for k in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(int(e.headers.get('retry-after') or 40) + 8); continue
            raise
        except Exception: time.sleep(30)
    raise RuntimeError('still rate-limited')
for l in open(sys.argv[1]):
    if '|' not in l: continue
    name, title = l.strip().split('|')
    if any(os.path.exists(f'{ROOT}/rm/public/a/photos/{name}.{e}') for e in ('jpg', 'png')): continue
    try:
        r = json.loads(fetch(API + '?' + urllib.parse.urlencode(dict(format='json', action='query', titles=title, prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=2400))))
        pg = list(r['query']['pages'].values())[0]
        if 'imageinfo' not in pg: print(name, '-> no such file:', title, flush=True); continue
        x = info([pg])[0]
        if not OKLIC.match(x['lic']): print(name, '-> licence not accepted:', x['lic'], flush=True); continue
        time.sleep(6); data = fetch(x['url']); ext = 'png' if x['mime'] == 'image/png' else 'jpg'; open(f'{ROOT}/rm/public/a/photos/{name}.{ext}', 'wb').write(data)
        P = json.load(open(f'{ROOT}/h1/photos.json')) if os.path.exists(f'{ROOT}/h1/photos.json') else {}; who = x['artist'] or x['credit'] or 'unknown author'
        P[name] = dict(credit=f"Photo: {who} · {x['lic'].replace('Public domain', 'public domain')} · Wikimedia Commons", title=x['title'], page=x['page'], licence=x['lic'], artist=who, ext=ext, desc=x['desc'])
        json.dump(P, open(f'{ROOT}/h1/photos.json', 'w'), indent=1); print(name, '-> ok', x['w'], x['h'], x['lic'], '|', who[:40], flush=True)
    except Exception as e: print(name, '-> failed:', str(e)[:120], flush=True)
    time.sleep(20)
