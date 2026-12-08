"""Fetch many Commons files with ONE API call (the API rate-limits hard; the file server does not).   python3 h1/commons_many.py list.txt   (lines: key|File:Title.jpg)
Writes dl_photos/<key>.jpg (2560 px thumbnail, or the original if smaller) and the credit into h1/photos.json. Free licences only."""
import sys, os, json, re, time, subprocess, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from commons import api, clean, ROOT, UA
rows = [l.rstrip('\n').split('|', 1) for l in open(sys.argv[1]) if '|' in l]; rows = [(k, t) for k, t in rows if not os.path.exists(f'{ROOT}/dl_photos/{k}.jpg') or os.path.getsize(f'{ROOT}/dl_photos/{k}.jpg') < 20000]
if not rows: raise SystemExit('nothing to do')
r = api({'action': 'query', 'titles': '|'.join(t for _, t in rows[:48]), 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 2560})
norm = {n['from']: n['to'] for n in r['query'].get('normalized', [])}; pages = {p['title']: p for p in r['query']['pages'].values()}
pj = f'{ROOT}/h1/photos.json'; P = json.load(open(pj)); os.makedirs(f'{ROOT}/dl_photos', exist_ok=True)
for key, title in rows[:48]:
    pg = pages.get(norm.get(title, title))
    if not pg or 'imageinfo' not in pg: print('NOT FOUND', key, title); continue
    ii = pg['imageinfo'][0]; m = ii.get('extmetadata', {}); lic = clean(m.get('LicenseShortName', {}).get('value')); art = clean(m.get('Artist', {}).get('value'))
    if not (re.search(r'(CC0|CC BY|Public domain|PD)', lic, re.I) and 'NC' not in lic and 'ND' not in lic): print('LICENCE', key, lic); continue
    url = ii.get('thumburl') if ii['width'] > 2560 else ii['url']; out = f'{ROOT}/dl_photos/{key}.jpg'
    for i in range(4):
        fp = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(title[5:].replace(' ', '_')) + '?width=1920'   # 28 Nov 2026: odd thumbnail widths and originals answer 429 or an error page; the standard 1920 px thumbnail comes
        subprocess.run(['curl', '-s', '-L', '-m', '120', '-A', UA, '-o', out, fp if (i >= 1 and ii['width'] > 1920) else url if i % 2 == 0 or not ii.get('thumburl') else ii['thumburl']])   # an original that is refused is tried as the 1920 px thumbnail
        if os.path.exists(out) and os.path.getsize(out) > 20000 and open(out, 'rb').read(3) in (b'\xff\xd8\xff', b'\x89PN'): break
        time.sleep(8 * (i + 1))
    else: print('DOWNLOAD FAILED', key, open(out, 'rb').read(120) if os.path.exists(out) else ''); os.path.exists(out) and os.remove(out); continue
    P[key] = dict(title=title, credit=f'{art} · {lic}' if art else lic, licence=lic, artist=art, url=f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}", date=clean(m.get('DateTimeOriginal', {}).get('value'))[:20], src='commons')
    print(key, os.path.getsize(out), ii['width'], 'x', ii['height'], '|', P[key]['credit'][:60], flush=True); time.sleep(2.5)
json.dump(P, open(pj, 'w'), indent=1)
