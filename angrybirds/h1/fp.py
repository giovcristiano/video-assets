"""Wikimedia Commons photos without the API (it rate-limits): licence and author read from the file page, the picture fetched through Special:FilePath at 1920 px wide.
  python3 h1/fp.py list.txt      (lines: key|File:Title.jpg[|width])  -> rm/public/a/photos/<key>.jpg, credits in h1/photos.json"""
import sys, json, os, re, html, time, subprocess, urllib.parse
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); UA = 'DocPhotoFetch/1.1 (documentary photo research; sequential, low volume)'
pj = f'{ROOT}/h1/photos.json'; P = json.load(open(pj)) if os.path.exists(pj) else {}
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
os.makedirs(f'{ROOT}/dl_photos', exist_ok=True); os.makedirs(f'{ROOT}/rm/public/a/photos', exist_ok=True)
for line in open(sys.argv[1]):
    line = line.strip()
    if not line or line.startswith('#'): continue
    key, title, *w = line.split('|'); w = int(w[0]) if w else 1920; dst = f'{ROOT}/rm/public/a/photos/{key}.jpg'
    if key in P and os.path.exists(dst): continue
    name = title.split(':', 1)[1].replace(' ', '_'); q = urllib.parse.quote(name)
    pg = subprocess.run(['curl', '-s', '-L', '-m', '40', '-A', UA, f'https://commons.wikimedia.org/wiki/File:{q}'], capture_output=True, text=True).stdout
    ls = [clean(x) for x in re.findall(r'licensetpl(?:_|&#95;)short"[^>]*>(.*?)</span>', pg, re.S)]; lic = next((x for x in ls if re.search(r'CC0|CC BY|Public domain', x)), ls[0] if ls else '')
    m = re.search(r'fileinfotpl(?:_|&#95;)aut".*?</td>\s*<td[^>]*>(.*?)</td>', pg, re.S); art = clean(m.group(1))[:60] if m else ''
    if not lic and re.search(r'PD-|Public_domain|pd-license', pg) and not re.search(r'licenses/by', pg): lic = 'Public domain'
    if not re.search(r'(CC0|CC BY|Public domain|PD)', lic, re.I) or 'NC' in lic or 'ND' in lic: print('SKIP licence', key, repr(lic)); continue
    raw = f'{ROOT}/dl_photos/{key}.jpg'
    im = None
    for k in range(4):
        subprocess.run(['curl', '-s', '-L', '-m', '120', '-A', UA, '-o', raw, f'https://commons.wikimedia.org/wiki/Special:FilePath/{q}' + (f'?width={w}' if w else '')])
        try: im = ImageOps.exif_transpose(Image.open(raw)).convert('RGB'); break
        except Exception as e: time.sleep(6 + 10 * k)
    if im is None: print('FAILED', key, flush=True); continue
    if im.width > 2560: im = im.resize((2560, round(im.height * 2560 / im.width)), Image.LANCZOS)
    im.save(dst, quality=88); P[key] = dict(title=title, credit=f'{art} · {lic}' if art else lic, licence=lic, artist=art, url=f'https://commons.wikimedia.org/wiki/File:{q}', src='commons', size=list(im.size))
    json.dump(P, open(pj, 'w'), indent=1, ensure_ascii=False); print(key, im.size, '|', P[key]['credit'], flush=True); time.sleep(1.5)
