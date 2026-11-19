"""File the browser captures.  python3 h1/cap.py   reads h1/caps_raw.jsonl (one line per capture, written straight after it is taken):
  {"n": name, "f": screenshot number, "u": url, "hl": {key: [x, y, w, h] in 1/10000 of the capture}, "note": "..."}
and writes rm/public/a/shots/<name>.png, h1/caps.json (pixel boxes for the highlighter) and the log lines in h1/CAPTURES2.md."""
import json, glob, os, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = '/tmp/claude-chrome-screenshots-Of9Hm2'
out = json.load(open(f'{R}/h1/caps.json')) if os.path.exists(f'{R}/h1/caps.json') else {}
for ln in open(f'{R}/h1/caps_raw.jsonl'):
    if not ln.strip(): continue
    c = json.loads(ln); n = c['n']
    if n in out and out[n].get('f') == c['f'] and out[n].get('d', '') == c.get('d', '') and 'dark' in out[n]: continue
    f = glob.glob((f'/tmp/claude-chrome-screenshots-{c["d"]}' if c.get('d') else D) + f'/screenshot-*-{c["f"]}.png'); assert len(f) == 1, (n, c['f'], f)
    im = Image.open(f[0]).convert('RGB')
    if c.get('crop'): W, H = im.size; x0, y0, x1, y1 = c['crop']; im = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)))
    W, H = im.size; dst = f'{R}/rm/public/a/' + ('photos' if c.get('photo') else 'shots'); im.save(f'{dst}/{n}.' + ('jpg' if c.get('photo') else 'png'), **({'quality': 93} if c.get('photo') else {}))
    hl = {}; cx0, cy0, cx1, cy1 = c.get('crop') or (0, 0, 1, 1)
    for k, v in (c.get('hl') or {}).items():
        boxes = v if v and isinstance(v[0], list) else [v]
        hl[k] = [[round((b[0] / 1e4 - cx0) / (cx1 - cx0) * W), round((b[1] / 1e4 - cy0) / (cy1 - cy0) * H), round(b[2] / 1e4 / (cx1 - cx0) * W), round(b[3] / 1e4 / (cy1 - cy0) * H)] for b in boxes]
    import numpy as np
    out[n] = dict(d=c.get('d', ''), dark=int(np.array(im.convert('L')).mean() < 110), f=c['f'], w=W, h=H, url=c.get('u', ''), hl=hl, note=c.get('note', ''), photo=bool(c.get('photo')), credit=c.get('credit', ''))
    print(n, W, H, list(hl))
json.dump(out, open(f'{R}/h1/caps.json', 'w'), indent=1)
with open(f'{R}/h1/CAPTURES2.md', 'w') as fh:
    fh.write('# Captures, second pass (19 Nov 2026, Melbourne time)\n\nReal pages captured through the browser. Boxes are in the image\'s own pixels.\n\n| name | size | page | highlight keys | note |\n|---|---|---|---|---|\n')
    for n, c in out.items(): fh.write(f"| {n} | {c['w']}x{c['h']} | {c['url']} | {', '.join(c['hl'])} | {c['note']} |\n")
