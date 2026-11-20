"""words.py name [gap]: the text lines of a capture and the word spans on each (x0, x1), to place highlight boxes by measurement."""
import sys
import numpy as np
from PIL import Image
n = sys.argv[1]; gap = int(sys.argv[2]) if len(sys.argv) > 2 else 12
im = np.array(Image.open(f'rm/public/a/shots/{n}.png').convert('L')).astype(int)
bg = int(np.median(im)); ink = abs(im - bg) > 70
rows = ink.sum(1) > 0; bands = []; s = None
for y, r in enumerate(rows):
    if r and s is None: s = y
    if not r and s is not None:
        if y - s > 6: bands.append((s, y))
        s = None
if s is not None: bands.append((s, len(rows)))
print(n, im.shape[1], 'x', im.shape[0], 'bg', bg)
for y0, y1 in bands:
    cols = np.where(ink[y0:y1].sum(0) > 0)[0]; spans = []; a = p = cols[0]
    for c in cols[1:]:
        if c - p > gap: spans.append((int(a), int(p))); a = c
        p = c
    spans.append((int(a), int(p))); print(f'  y {y0}-{y1} (h {y1 - y0}):', spans)
