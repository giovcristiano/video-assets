"""Real documents as captures: a band of a PDF page around a passage, with highlight boxes measured from the PDF's own word positions.
  from pdfcap import pdfcap;  pdfcap(name, 'docs/x.pdf', anchor='phrase in the passage', hl={'key': 'exact phrase'}, before=2, after=2, url='...', note='...')
Writes rm/public/a/shots/<name>.png and the entry in h1/caps.json / h1/caps_log.json.  python3 h1/pdfcap.py runs the list in h1/pdf_spec.py."""
import json, os, re, sys, subprocess, datetime, pdfplumber
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DPI = 220
nz = lambda s: re.sub(r'[^a-z0-9$%.]', '', s.lower().replace('’', "'").replace('“', '"').replace('”', '"'))
def find(words, phrase):
    want = [nz(w) for w in phrase.split()]; want = [w for w in want if w]; toks = [nz(w['text']) for w in words]
    for i in range(len(toks) - len(want) + 1):
        if toks[i].endswith(want[0]) and all(toks[i + j] == want[j] or (j == len(want) - 1 and toks[i + j].startswith(want[j])) for j in range(1, len(want))): return i, i + len(want)
    return None
def lines_of(words):
    L = []
    for w in sorted(words, key=lambda w: (round(w['top']), w['x0'])):
        if L and abs(L[-1][0]['top'] - w['top']) < 4: L[-1].append(w)
        else: L.append([w])
    return L
def boxes(ws):
    out = []
    for w in ws:
        if out and abs(out[-1][1] - w['top']) < 4: out[-1][2] = w['x1']; out[-1][3] = max(out[-1][3], w['bottom'])
        else: out.append([w['x0'], w['top'], w['x1'], w['bottom']])
    return out
def pdfcap(name, pdf, anchor, hl=None, before=2, after=2, url='', note='', page=None, padx=36, pady=22, top_of_page=False):
    with pdfplumber.open(f'{ROOT}/{pdf}') as doc:
        for pn, pg in enumerate(doc.pages):
            if page is not None and pn != page: continue
            words = pg.extract_words(use_text_flow=False, keep_blank_chars=False); f = find(words, anchor)
            if not f: continue
            L = lines_of(words); li = next(i for i, l in enumerate(L) if any(w is words[f[0]] for w in l)); hb = {}; last = li
            for k, ph in (hl or {}).items():
                g = find(words, ph)
                if not g: print(f'  {name}: highlight {k!r} not found on page {pn + 1}'); continue
                hb[k] = boxes(words[g[0]:g[1]]); last = max(last, next(i for i, l in enumerate(L) if any(w is words[g[1] - 1] for w in l)))
            a = max(0, li - before); b = min(len(L) - 1, last + after); ta = min(w['top'] for w in L[a]); bb = max(w['bottom'] for w in L[b])
            pa = max(w['bottom'] for w in L[a - 1]) if a > 0 else ta - 2 * pady; nb = min(w['top'] for w in L[b + 1]) if b < len(L) - 1 else bb + 2 * pady          # cut between lines, never through one
            y0 = 0 if top_of_page else max(ta - pady, (pa + ta) / 2 + 1) if ta - pa < 2 * pady else ta - pady; y1 = min(bb + pady, (bb + nb) / 2 - 1) if nb - bb < 2 * pady else bb + pady
            x0 = min(w['x0'] for l in L for w in l) - padx; x1 = max(w['x1'] for l in L for w in l) + padx; k = DPI / 72
            tmp = f'{ROOT}/docs/_pg'; subprocess.run(['pdftoppm', '-r', str(DPI), '-f', str(pn + 1), '-l', str(pn + 1), '-png', f'{ROOT}/{pdf}', tmp], check=True)
            src = [x for x in os.listdir(f'{ROOT}/docs') if x.startswith('_pg') and x.endswith('.png')][0]; im = Image.open(f'{ROOT}/docs/{src}').convert('RGB')
            crop = im.crop((int(max(0, x0) * k), int(max(0, y0) * k), int(min(pg.width, x1) * k), int(min(pg.height, y1) * k))); dst = f'{ROOT}/rm/public/a/shots/{name}.png'; crop.save(dst); os.remove(f'{ROOT}/docs/{src}')
            caps = json.load(open(f'{ROOT}/h1/caps.json')) if os.path.exists(f'{ROOT}/h1/caps.json') else {}; log = json.load(open(f'{ROOT}/h1/caps_log.json')) if os.path.exists(f'{ROOT}/h1/caps_log.json') else {}
            ox, oy = max(0, x0), max(0, y0)
            caps[name] = dict(hl={kk: [[round((q[0] - ox) * k), round((q[1] - oy) * k), round((q[2] - q[0]) * k), round((q[3] - q[1]) * k)] for q in bs] for kk, bs in hb.items()}, w=crop.size[0], h=crop.size[1])
            log[name] = dict(url=url, captured=datetime.datetime.now(datetime.UTC).strftime('%Y-%m-%d %H:%M UTC'), note=note + f' (PDF page {pn + 1})', via='PDF rendered locally')
            json.dump(caps, open(f'{ROOT}/h1/caps.json', 'w'), indent=1); json.dump(log, open(f'{ROOT}/h1/caps_log.json', 'w'), indent=1); print(f'OK   {name}: page {pn + 1}, {crop.size[0]}x{crop.size[1]}, hl {list(hb)}'); return True
    print(f'MISS {name}: anchor not found: {anchor!r}'); return False
if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from pdf_spec import PDFS
    for a in PDFS:
        if len(sys.argv) < 2 or a['name'] in sys.argv[1:]: pdfcap(**a)
