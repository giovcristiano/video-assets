"""OCR each headline screenshot and find the box around the article's H1 text."""
import json, glob, os, re, subprocess, csv, io
A = '/home/claude/video-assets/assets/headlines'
idx = {}
for f in glob.glob(f'{A}/index_*.json'):
    for r in json.load(open(f)): idx[os.path.basename(r['file'])] = r.get('h1') or r.get('title') or ''
out = {}
norm = lambda s: re.sub(r'[^a-z0-9$]', '', s.lower())
for name, h1 in idx.items():
    img = f'{A}/{name}'
    if not os.path.exists(img) or not h1.strip(): continue
    tsv = subprocess.run(['tesseract', img, '-', '--psm', '3', 'tsv'], capture_output=True, text=True).stdout
    rows = [r for r in csv.DictReader(io.StringIO(tsv), delimiter='\t') if r.get('text', '').strip()]
    toks = set(norm(w) for w in h1.split() if len(norm(w)) > 2)
    lines = {}
    for r in rows:
        k = (r['block_num'], r['par_num'], r['line_num'])
        lines.setdefault(k, []).append(r)
    hits = []
    for k, ws in lines.items():
        m = sum(1 for w in ws if norm(w['text']) in toks)
        if m >= max(2, len(ws) * .5):
            x0 = min(int(w['left']) for w in ws); y0 = min(int(w['top']) for w in ws)
            x1 = max(int(w['left']) + int(w['width']) for w in ws); y1 = max(int(w['top']) + int(w['height']) for w in ws)
            hits.append((y0, x0, x1, y1, m))
    if not hits: continue
    hits.sort()
    # keep the first run of consecutive lines (the headline block)
    blk = [hits[0]]
    for h in hits[1:]:
        if h[0] - blk[-1][3] < 60: blk.append(h)
        else: break
    pad = 14
    out[os.path.splitext(name)[0]] = [min(b[1] for b in blk) - pad, blk[0][0] - pad, max(b[2] for b in blk) + pad, max(b[3] for b in blk) + pad]
json.dump(out, open('/home/claude/anthropic_v2/build/hlbox.json', 'w'), indent=0)
print(len(out), {k: out[k] for k in ['H02_2', 'H07_1', 'H16_3', 'H18_1', 'H20_3', 'H04_2'] if k in out})
