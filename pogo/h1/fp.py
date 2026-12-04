"""Wikimedia Commons photographs by file name, slowly, without the API (it throttles the shared client): the picture through Special:FilePath at 1920 px,
the licence and author read from the file's own page.   python h1/fp.py            (list in h1/commons_list.txt: key | File name)
Free licences only (CC0, public domain, CC BY, CC BY-SA). Result: /dev/shm/tg/pogo/dl/commons/<key>.jpg and h1/commons_credits.json."""
import os, re, json, time, html, subprocess, urllib.parse, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = '/dev/shm/tg/pogo/dl/commons'; os.makedirs(DL, exist_ok=True)
UA = 'DocFilmResearch/1.1 (low volume; one request every few seconds)'; CJ = f'{ROOT}/h1/commons_credits.json'
C = json.load(open(CJ)) if os.path.exists(CJ) else {}; TMP = f'/dev/shm/tg/pogo/tmp/fp_{os.getpid()}.html'
import sys
VERIFY = 'verify' in sys.argv     # read every file page again (one process, its own temp file) and rewrite the credit from it
def curl(url, out=None):
    for i in range(4):
        r = subprocess.run(['curl', '-sL', '-m', '90', '-A', UA, '-w', '%{http_code}'] + (['-o', out] if out else ['-o', TMP]) + [url], capture_output=True, text=True)
        if r.stdout.strip() == '200': return True
        if r.stdout.strip() in ('400', '404'): return False
        time.sleep(20 * (i + 1))
    return False
def clean(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
for ln in open(f'{ROOT}/h1/commons_list.txt'):
    if '|' not in ln or ln.startswith('#'): continue
    key, name = [x.strip() for x in ln.split('|', 1)]; out = f'{DL}/{key}.jpg'
    if key in C and os.path.exists(out) and not VERIFY: continue
    q = urllib.parse.quote(name.replace(' ', '_'))
    if not curl(f'https://commons.wikimedia.org/wiki/File:{q}'): print('NOPAGE', key, name, flush=True); time.sleep(4); continue
    pg = open(TMP, encoding='utf-8', errors='replace').read()
    body = pg[pg.find('mw-imagepage-content'):]; body = body.split('id="footer')[0].split('printfooter')[0]
    m = re.search(r'creativecommons\.org/(?:licenses/([a-z\-]+)/([\d.]+)|publicdomain/(zero|mark)/1\.0)', body)
    lic = ('CC0' if m.group(3) == 'zero' else 'Public domain' if m.group(3) else f'CC {m.group(1).upper()} {m.group(2)}') if m else ('Public domain' if re.search(r'public domain', body, re.I) else '')
    m = re.search(r'>\s*Author\s*</td>\s*<td[^>]*>(.*?)</td>', body, re.S); art = clean(m.group(1))[:80] if m else ''
    if not re.search(r'(CC0|CC BY|Public domain|PD)', lic, re.I) or 'NC' in lic or 'ND' in lic: print('LICENCE', key, name, repr(lic), flush=True); time.sleep(4); continue
    time.sleep(3)
    if VERIFY and os.path.exists(out): pass
    else:
        n_ = name.replace(' ', '_'); h_ = hashlib.md5(n_.encode()).hexdigest(); q_ = urllib.parse.quote(n_); base = f'https://upload.wikimedia.org/wikipedia/commons'
        ok = curl(f'{base}/thumb/{h_[0]}/{h_[:2]}/{q_}/1920px-{q_}' + ('.jpg' if n_.lower().endswith(('.tif', '.tiff')) else '.png' if n_.lower().endswith('.svg') else ''), out) or curl(f'{base}/{h_[0]}/{h_[:2]}/{q_}', out)   # the 1920 px copy, or the original when it is narrower (never enlarged)
        if not ok or os.path.getsize(out) < 20000: print('NOFILE', key, name, flush=True); time.sleep(4); continue
    C[key] = dict(title='File:' + name, credit=f'{art} · {lic}' if art else lic, licence=lic, artist=art, url=f'https://commons.wikimedia.org/wiki/File:{q}', src='commons'); json.dump(C, open(CJ, 'w'), indent=1)
    print('OK', key, os.path.getsize(out), '|', C[key]['credit'], flush=True); time.sleep(4)
