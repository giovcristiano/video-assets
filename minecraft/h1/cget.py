"""Fetch Wikimedia Commons photographs at 1920 px with their licence:  python h1/cget.py h1/commons_list.txt
List lines: key | File:Title.jpg | what it shows.  Writes $DL/<key>.jpg and h1/commons_credits.json (merged). Slow on purpose (Commons throttles)."""
import json, os, sys, time, urllib.parse, urllib.request, re, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = os.environ.get('DL', '/home/user/work/dl_photos'); os.makedirs(DL, exist_ok=True)
CJ = f'{ROOT}/h1/commons_credits.json'; CR = json.load(open(CJ)) if os.path.exists(CJ) else {}
UA = {'User-Agent': 'TropicDocResearch/1.0 (documentary research; low volume)'}
def get(url, tries=6):
    for k in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except Exception as e: time.sleep(8 * (k + 1))
    return None
strip = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', s or ''))).strip()
for ln in open(sys.argv[1]):
    if not ln.strip() or ln.startswith('#'): continue
    key, title, what = [x.strip() for x in (ln.split('|') + ['', ''])[:3]]
    out = f'{DL}/{key}.jpg'
    if os.path.exists(out) and key in CR: continue
    q = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1920, 'format': 'json'})
    r = get(q)
    if not r: print('FAIL meta', key); continue
    pg = next(iter(json.loads(r)['query']['pages'].values()))
    if 'imageinfo' not in pg: print('MISSING', key, title); continue
    ii = pg['imageinfo'][0]; em = ii.get('extmetadata', {})
    url = ii.get('thumburl') if ii['width'] > 1920 else ii['url']
    if title.lower().endswith(('.png', '.tif', '.tiff', '.svg')): url = ii.get('thumburl') or ii['url']
    b = get(url)
    if not b: print('FAIL img', key); continue
    tmp = out + '.src'; open(tmp, 'wb').write(b)
    os.system(f'python3 -c "from PIL import Image; im=Image.open(\'{tmp}\'); im=im.convert(\'RGB\'); im.save(\'{out}\', quality=92)"'); os.remove(tmp)
    from PIL import Image; w, h = Image.open(out).size
    CR[key] = dict(title=title, what=what, artist=strip(em.get('Artist', {}).get('value')), license=strip(em.get('LicenseShortName', {}).get('value')), page=ii.get('descriptionurl'), w=w, h=h)
    json.dump(CR, open(CJ, 'w'), indent=1, ensure_ascii=False); print('ok', key, w, h, CR[key]['license'], '|', CR[key]['artist'][:40]); time.sleep(3)
