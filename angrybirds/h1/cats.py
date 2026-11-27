"""List landscape photographs (>= 1800 px wide) in Wikimedia Commons categories by reading the category pages (no API): python3 h1/cats.py cats.txt > found.txt"""
import sys, re, html, time, subprocess, urllib.parse
UA = 'DocPhotoFetch/1.1 (documentary photo research; sequential, low volume)'
for cat in open(sys.argv[1]):
    cat = cat.strip()
    if not cat: continue
    pg = ''
    for k in range(3):
        pg = subprocess.run(['curl', '-s', '-L', '-m', '40', '-A', UA, 'https://commons.wikimedia.org/wiki/Category:' + urllib.parse.quote(cat.replace(' ', '_'))], capture_output=True, text=True).stdout
        if 'gallerybox' in pg or 'mw-category' in pg: break
        time.sleep(5 + 6 * k)
    out = []
    for m in re.finditer(r'<li class="gallerybox".*?</li>', pg, re.S):
        b = m.group(0); t = re.search(r'title="(File:[^"]+)"', b); d = re.search(r'([\d,]+) × ([\d,]+)', b)
        if not t or not d: continue
        w, h = int(d.group(1).replace(',', '')), int(d.group(2).replace(',', '')); name = html.unescape(t.group(1))
        if w >= 1800 and w > h * 1.15 and re.search(r'\.jpe?g$', name, re.I): out.append(f'{w}x{h} | {name}')
    print(f'### {cat} ({len(out)})'); print('\n'.join(out[:int(sys.argv[2]) if len(sys.argv) > 2 else 14]), flush=True); time.sleep(1.5)
