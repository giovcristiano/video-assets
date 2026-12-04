"""Commons photos without Special:FilePath (the proxy blocks its thumb redirect): the picture is fetched straight from upload.wikimedia.org
(thumb path built from the md5 of the file name), licence and author from the API.  python3 h1/cget2.py h1/commons_list.txt  -> $DL/<key>.jpg + h1/commons_credits.json"""
import json, os, sys, time, hashlib, urllib.parse, urllib.request, re, html, io
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = os.environ.get('DL', '/home/user/work/dl_photos'); os.makedirs(DL, exist_ok=True)
CJ = f'{ROOT}/h1/commons_credits.json'; CR = json.load(open(CJ)) if os.path.exists(CJ) else {}
UA = {'User-Agent': 'TropicDocResearch/1.1 (documentary photo research; sequential, low volume)'}
strip = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', s or ''))).strip()
def get(url, tries=5):
    for k in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
        except Exception as e: print('  retry', k, str(e)[:60], flush=True); time.sleep(20 * (k + 1))
for ln in open(sys.argv[1]):
    if not ln.strip() or ln.startswith('#'): continue
    key, title, what = [x.strip() for x in (ln.split('|') + ['', ''])[:3]]
    out = f'{DL}/{key}.jpg'
    if os.path.exists(out) and key in CR: continue
    r = get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'size|extmetadata', 'format': 'json'}))
    if not r: print('FAIL meta', key, flush=True); continue
    pg = next(iter(json.loads(r)['query']['pages'].values()))
    if 'imageinfo' not in pg: print('MISSING', key, title, flush=True); continue
    ii = pg['imageinfo'][0]; em = ii.get('extmetadata', {}); lic = strip(em.get('LicenseShortName', {}).get('value'))
    if re.search(r'\bNC\b|\bND\b|-NC|-ND', lic): print('SKIP licence', key, lic, flush=True); continue
    name = title.split(':', 1)[1].replace(' ', '_'); h = hashlib.md5(name.encode()).hexdigest(); q = urllib.parse.quote(name)
    base = f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}'
    url = (f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/2560px-{q}' + ('.jpg' if name.lower().endswith(('.tif', '.tiff')) else '')) if ii['width'] > 2560 else base
    b = get(url)
    if not b: print('FAIL img', key, flush=True); continue
    try: im = ImageOps.exif_transpose(Image.open(io.BytesIO(b))).convert('RGB')
    except Exception as e: print('FAIL decode', key, e, flush=True); continue
    im.save(out, quality=92)
    CR[key] = dict(title=title, what=what, artist=strip(em.get('Artist', {}).get('value')), license=lic, page=f'https://commons.wikimedia.org/wiki/File:{q}', w=im.width, h=im.height)
    json.dump(CR, open(CJ, 'w'), indent=1, ensure_ascii=False); print('ok', key, im.size, lic, '|', CR[key]['artist'][:40], flush=True); time.sleep(15)
