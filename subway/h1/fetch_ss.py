"""Runs on a GitHub Actions runner (open network). Fetches official Subway Surfers material: Steam store data, screenshots and trailers
for every FNAF game on Steam, official YouTube trailers (yt-dlp), archived scottgames.com teaser images, and Commons search results.
Output: out/ (uploaded as a workflow artifact)."""
import json, os, subprocess, sys, time, urllib.parse, requests
O = 'out'; os.makedirs(O, exist_ok=True)
S = requests.Session(); S.headers['User-Agent'] = 'Mozilla/5.0 (asset fetch for a documentary; contact via repo)'
log = open(f'{O}/log.txt', 'a')
def L(*a): print(*a); print(*a, file=log); log.flush()
PART = os.environ.get('PART', 'steam')
APPS = [319510, 332800, 354140, 388090, 427920, 506610, 738060, 871720, 732690, 747660, 2287520, 2638370, 2215390, 1714990, 2380190, 2894730, 3058630]
def get(url, out, **kw):
    try:
        r = S.get(url, timeout=120, **kw)
        if r.status_code == 200 and len(r.content) > 1000:
            open(out, 'wb').write(r.content); return True
        L('fail', r.status_code, url)
    except Exception as e: L('err', url, e)
    return False
if PART == 'never':
    meta = {}
    for a in APPS:
        try: d = S.get(f'https://store.steampowered.com/api/appdetails?appids={a}&l=english', timeout=60).json()[str(a)]
        except Exception as e: L('appdetails err', a, e); continue
        if not d.get('success'): L('no app', a); continue
        d = d['data']; meta[a] = d; L('APP', a, d.get('name'), d.get('release_date'), d.get('developers'), d.get('publishers'))
        dd = f'{O}/steam/{a}'; os.makedirs(dd, exist_ok=True)
        for k in ('header_image', 'background_raw', 'capsule_imagev5'):
            if d.get(k): get(d[k], f'{dd}/{k}.jpg')
        for i, s in enumerate(d.get('screenshots', [])): get(s['path_full'].split('?')[0], f'{dd}/ss_{i:02d}.jpg')
        for i, m in enumerate(d.get('movies', [])):
            out = f'{dd}/mv_{i:02d}_{m["id"]}.mp4'; src = (m.get('mp4') or {}).get('max') or m.get('hls_h264') or m.get('dash_h264')
            L('MOVIE', a, m.get('name'), src)
            if not src: continue
            if src.endswith('.mp4') or '.mp4?' in src: ok = get(src, out)
            else: ok = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-map', '0:v:0', '-c', 'copy', out]).returncode == 0
            if ok: L('got', out, os.path.getsize(out))
    json.dump(meta, open(f'{O}/steam/meta.json', 'w'), indent=1)
elif PART == 'yt':
    for q in open('subway/h1/yt_list.txt'):
        q = q.strip()
        if not q or q.startswith('#'): continue
        key, url = [x.strip() for x in q.split('|', 1)]
        r = subprocess.run(['yt-dlp', '-f', 'bv*[height<=1440][ext=mp4]/bv*[height<=1440]', '--no-playlist', '--write-info-json', '-o', f'{O}/yt/{key}.%(ext)s', url], capture_output=True, text=True)
        L('YT', key, url, r.returncode, r.stderr[-300:])
elif PART == 'teasers':
    os.makedirs(f'{O}/teasers', exist_ok=True); seen = set()
    for pat in ['scottgames.com/*']:
        cdx = S.get('http://web.archive.org/cdx/search/cdx', params={'url': pat, 'output': 'json', 'filter': ['statuscode:200', 'mimetype:image/.*'], 'collapse': 'digest', 'limit': 3000}, timeout=180).json()
        L('cdx rows', len(cdx))
        for row in cdx[1:]:
            ts, orig, mime, size = row[1], row[2], row[3], int(row[6]) if row[6].isdigit() else 0
            if size < 20000: continue
            name = orig.split('/')[-1].split('?')[0]
            key = f'{ts[:8]}_{name}'
            if key in seen: continue
            seen.add(key)
            if get(f'http://web.archive.org/web/{ts}im_/{orig}', f'{O}/teasers/{key}'): L('TEASER', ts, orig, size)
            time.sleep(0.5)
    for ts in ['20140901000000', '20141001000000', '20150101000000', '20150401000000', '20150701000000', '20160101000000', '20170101000000', '20180101000000', '20190101000000', '20200101000000', '20210617000000']:
        get(f'http://web.archive.org/web/{ts}/http://scottgames.com/', f'{O}/teasers/page_{ts[:8]}.html')
elif PART == 'commons':
    os.makedirs(f'{O}/commons', exist_ok=True); res = {}
    for q in [l.strip() for l in open('subway/h1/commons_queries.txt') if l.strip()]:
        r = S.get('https://commons.wikimedia.org/w/api.php', params={'action': 'query', 'generator': 'search', 'gsrsearch': q, 'gsrnamespace': 6, 'gsrlimit': 20, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1920, 'format': 'json'}, timeout=60)
        try: pages = r.json().get('query', {}).get('pages', {})
        except Exception: L('commons bad', q, r.status_code); continue
        res[q] = []
        for p in pages.values():
            ii = (p.get('imageinfo') or [{}])[0]; em = ii.get('extmetadata', {})
            res[q].append({'title': p['title'], 'w': ii.get('width'), 'h': ii.get('height'), 'thumb': ii.get('thumburl'), 'url': ii.get('url'), 'page': ii.get('descriptionurl'),
                           'license': em.get('LicenseShortName', {}).get('value'), 'artist': em.get('Artist', {}).get('value'), 'desc': (em.get('ImageDescription', {}).get('value') or '')[:300]})
        time.sleep(1)
    json.dump(res, open(f'{O}/commons/search.json', 'w'), indent=1)
elif PART == 'cdl':
    # subway/h1/cdl_queries.txt: "query|n": the first n free-licence bitmaps (1400 px wide or more) for each search, saved at 1920 px with their credits
    import re
    os.makedirs(f'{O}/cdl', exist_ok=True); meta = {}
    def api(params):
        for i in range(6):
            r = S.get('https://commons.wikimedia.org/w/api.php', params=params, timeout=60)
            if r.status_code == 200:
                try: return r.json()
                except Exception: pass
            L('api', r.status_code); time.sleep(15 * (i + 1))
        return {}
    for ln in open('subway/h1/cdl_queries.txt'):
        if '|' not in ln: continue
        q, n = ln.strip().rsplit('|', 1); n = int(n); got = 0
        d = api({'action': 'query', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 25, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1920, 'format': 'json'})
        pages = sorted(d.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99))
        for p in pages:
            if got >= n: break
            ii = (p.get('imageinfo') or [{}])[0]; em = ii.get('extmetadata', {}); lic = (em.get('LicenseShortName', {}) or {}).get('value', '')
            if (ii.get('width') or 0) < 1400 or not re.search(r'CC0|CC BY|Public domain|PD', lic, re.I) or re.search(r'NC|ND', lic): continue
            key = re.sub(r'[^a-z0-9]+', '_', q.lower()).strip('_') + f'_{got}'
            for i in range(5):
                r = S.get(ii.get('thumburl') or ii['url'], timeout=120)
                if r.status_code == 200: open(f'{O}/cdl/{key}.jpg', 'wb').write(r.content); break
                L('img', r.status_code); time.sleep(20 * (i + 1))
            else: continue
            meta[key] = {'title': p['title'], 'page': ii.get('descriptionurl'), 'license': lic, 'artist': re.sub(r'<[^>]+>', '', (em.get('Artist', {}) or {}).get('value', '')).strip()[:120], 'w': ii.get('width'), 'h': ii.get('height')}
            L('GOT', key, p['title'], lic); got += 1; time.sleep(3)
        time.sleep(2)
    json.dump(meta, open(f'{O}/cdl/meta.json', 'w'), indent=1)
elif PART == 'web':
    # subway/h1/web_list.txt: "get <name> <url>" saves one file; "scrape <prefix> <page url> <regex>" saves every link on the page that matches
    import re, time
    os.makedirs('out/web', exist_ok=True); H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'}
    for ln in open('subway/h1/web_list.txt'):
        a = ln.split()
        if not a or a[0].startswith('#'): continue
        try:
            if a[0] == 'get':
                hh = {'User-Agent': 'VideoAssetsFetcher/1.0 (GitHub Actions; documentary research)'} if 'wikimedia.org' in a[2] else H
                for tr in range(8):
                    r = requests.get(a[2], headers=hh, timeout=120); L(a[1], r.status_code, len(r.content))
                    if r.status_code != 429: break
                    time.sleep(30 + 15 * tr)
                if r.ok: open(f'out/web/{a[1]}', 'wb').write(r.content)
                time.sleep(12)
            elif a[0] == 'scrape':
                r = requests.get(a[2], headers=H, timeout=60); L('page', a[2], r.status_code, len(r.text))
                open(f'out/web/{a[1]}_page.html', 'w').write(r.text)
                seen = []
                for u in re.findall(a[3], r.text):
                    u = u.replace('&amp;', '&')
                    if u.startswith('//'): u = 'https:' + u
                    if u in seen: continue
                    seen.append(u)
                for i, u in enumerate(seen[:80]):
                    if 'play-lh' in u: u += '=w2560'
                    q = requests.get(u, headers=H, timeout=60); ext = os.path.splitext(u.split('?')[0])[1][:5] or '.jpg'
                    L(' ', u, q.status_code, len(q.content))
                    if q.ok and len(q.content) > 5000: open(f'out/web/{a[1]}_{i:02d}{ext}', 'wb').write(q.content)
                    time.sleep(.5)
        except Exception as e: L('ERR', ln.strip(), e)
L('DONE', PART)
if PART == 'vid':
    # official App Store preview videos (HLS); YouTube is not used from the runner
    import re
    os.makedirs(f'{O}/vid', exist_ok=True); H = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'}
    pages = []
    for term in ['subway surfers', 'subway surfers city', 'subway surfers blast', 'blades of brim', 'subway surfers match']:
        try:
            j = requests.get('https://itunes.apple.com/search', params={'term': term, 'entity': 'software', 'country': 'us', 'limit': 10}, timeout=60).json()
            json.dump(j, open(f"{O}/vid/itunes_{term.replace(' ', '_')}.json", 'w'), indent=1)
            for x in j.get('results', []):
                L('ITUNES', x.get('trackId'), x.get('trackName'), x.get('sellerName'), x.get('releaseDate'))
                if 'sybo' in (x.get('sellerName') or '').lower() or 'kiloo' in (x.get('sellerName') or '').lower():
                    pages.append(f"as_{x['trackId']} | {x['trackViewUrl'].split('?')[0]}")
                    for i, u in enumerate(x.get('screenshotUrls', []) + x.get('ipadScreenshotUrls', [])):
                        get(u.replace('392x696bb', '1290x2796bb').replace('/392x', '/2048x'), f"{O}/vid/shot_{x['trackId']}_{i:02d}.jpg")
        except Exception as e: L('ERR itunes', term, e)
    for ln in list(open('subway/h1/vid_list.txt')) + pages:
        if '|' not in ln or ln.startswith('#'): continue
        name, url = [x.strip() for x in ln.split('|', 1)]
        try:
            t = requests.get(url, headers=H, timeout=60).text; open(f'{O}/vid/{name}.html', 'w').write(t)
            hls = sorted(set(u.replace('\\u002F', '/') for u in re.findall(r'https://[^"\s]+?\.m3u8', t)))
            L('APPSTORE', name, len(t), len(hls))
            for i, u in enumerate(hls[:10]):
                out = f'{O}/vid/{name}_{i}.mp4'
                r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', u, '-map', '0:v:0', '-c', 'copy', out], capture_output=True, text=True)
                L(' hls', i, u, r.returncode, r.stderr[-200:], os.path.getsize(out) if os.path.exists(out) else 0)
        except Exception as e: L('ERR', name, e)
    L('DONE vid')
