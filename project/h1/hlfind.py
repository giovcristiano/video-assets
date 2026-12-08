"""Find text lines and word boxes in a capture, so highlight boxes are measured, not guessed.
python3 h1/hlfind.py <shot name> [gap]   -> prints each line band and its word x-ranges"""
import sys, numpy as np
from PIL import Image
def lines(im, dark_bg=False, minh=10):
    a = np.array(im.convert('L')).astype(int); ink = (a > 150) if dark_bg else (a < 130)
    rows = ink.sum(1) > 1; out = []; s = None
    for y, v in enumerate(list(rows) + [False]):
        if v and s is None: s = y
        if not v and s is not None:
            if y - s >= minh: out.append((s, y))
            s = None
    return out, ink
def words(ink, y0, y1, gap):
    cols = ink[y0:y1].sum(0) > 0; out = []; s = None; last = None
    for x, v in enumerate(list(cols) + [False]):
        if v:
            if s is None: s = x
            last = x
        elif s is not None and x - last > gap:
            out.append((s, last + 1)); s = None
    return out
if __name__ == '__main__':
    n = sys.argv[1]; gap = int(sys.argv[2]) if len(sys.argv) > 2 else 14
    im = Image.open(f'/home/claude/anthropic_v2/rm/public/a/shots/{n}.png').convert('RGB')
    a = np.array(im.convert('L')); dark = a.mean() < 110
    ls, ink = lines(im, dark)
    print(n, im.size, 'dark' if dark else 'light')
    for (y0, y1) in ls:
        ws = words(ink, y0, y1, gap); print(f'  y {y0}-{y1} (h {y1-y0}):', ' '.join(f'{i}:{a}-{b}' for i, (a, b) in enumerate(ws)))
