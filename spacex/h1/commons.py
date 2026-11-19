"""Real photographs of hardware and places from Wikimedia Commons (never photographs whose subject is a person).
  python3 h1/commons.py search "<query>" [n]          list candidates with licence, size and author
  python3 h1/commons.py get "<File:Title.jpg>" <name>  download at up to 2400 px wide to rm/public/a/photos/<name>.<ext>, log the credit in h1/photos.json
Only public-domain, CC0, CC BY and CC BY-SA files are accepted (no NC, no ND)."""
import sys, os, json, re, html, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); API = 'https://commons.wikimedia.org/w/api.php'; UA = {'User-Agent': 'sx-documentary-research/1.0 (one-off photo research for a video; python urllib)'}
import time
def api(**kw):
    q = urllib.parse.urlencode(dict(format='json', maxlag=5, **kw))
    for k in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(API + '?' + q, headers=UA), timeout=40))
        except Exception as e:
            if k == 5: raise RuntimeError(f'commons API failed: {e}')
            time.sleep(45 * (k + 1))
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
def info(pages):
    out = []
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]; em = ii.get('extmetadata', {}); g = lambda k: clean(em.get(k, {}).get('value', ''))
        out.append(dict(title=p['title'], w=ii.get('width'), h=ii.get('height'), lic=g('LicenseShortName'), artist=g('Artist')[:90], credit=g('Credit')[:90], date=g('DateTimeOriginal')[:22], url=ii.get('thumburl') or ii.get('url'), page=ii.get('descriptionurl'), desc=g('ImageDescription')[:150], mime=ii.get('mime')))
    return out
OKLIC = re.compile(r'^(public domain|pd|cc0|cc by(-sa)? [0-9.]+|cc-by(-sa)?-[0-9.]+|cc by-sa|cc by)', re.I)
if __name__ == '__main__':
    if sys.argv[1] == 'batch':                      # python3 h1/commons.py batch <file with one query per line> [n]  (paced, to stay under the API's rate limit)
        for q in [l.strip() for l in open(sys.argv[2]) if l.strip()]:
            print('==', q, flush=True)
            try: r = api(action='query', generator='search', gsrsearch=q + ' filetype:bitmap', gsrnamespace=6, gsrlimit=int(sys.argv[3]) if len(sys.argv) > 3 else 8, prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=2400)
            except RuntimeError as e: print('  !!', e, flush=True); time.sleep(120); continue
            for x in info(sorted(r.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 0))): print(f"{'OK ' if OKLIC.match(x['lic']) else '-- '}{x['title'][:80]:80s} {x['w']}x{x['h']} | {x['lic'][:12]:12s} | {x['artist'][:30]} | {x['date'][:10]} | {x['desc'][:80]}", flush=True)
            time.sleep(25)
    elif sys.argv[1] == 'search':
        r = api(action='query', generator='search', gsrsearch=sys.argv[2] + ' filetype:bitmap', gsrnamespace=6, gsrlimit=int(sys.argv[3]) if len(sys.argv) > 3 else 12, prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=2400)
        pg = sorted(r.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 0))
        for x in info(pg): print(f"{'OK ' if OKLIC.match(x['lic']) else '-- '}{x['title'][:78]:78s} {x['w']}x{x['h']} | {x['lic'][:14]:14s} | {x['artist'][:40]} | {x['date'][:10]} | {x['desc'][:90]}")
    else:
        title, name = sys.argv[2], sys.argv[3]; r = api(action='query', titles=title, prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=2400); x = info(list(r['query']['pages'].values()))[0]
        assert OKLIC.match(x['lic']), ('licence not accepted', x['lic'])
        ext = 'png' if x['mime'] == 'image/png' else 'jpg'; dst = f'{ROOT}/rm/public/a/photos/{name}.{ext}'
        open(dst, 'wb').write(urllib.request.urlopen(urllib.request.Request(x['url'], headers=UA), timeout=120).read())
        P = json.load(open(f'{ROOT}/h1/photos.json')) if os.path.exists(f'{ROOT}/h1/photos.json') else {}
        who = x['artist'] or x['credit'] or 'unknown author'; lic = x['lic'].replace('Public domain', 'public domain')
        P[name] = dict(credit=f"Photo: {who} · {lic} · Wikimedia Commons", title=x['title'], page=x['page'], licence=x['lic'], artist=who, ext=ext, desc=x['desc'])
        json.dump(P, open(f'{ROOT}/h1/photos.json', 'w'), indent=1); from PIL import Image; print(name, Image.open(dst).size, '|', P[name]['credit'])
