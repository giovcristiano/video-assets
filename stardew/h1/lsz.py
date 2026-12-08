"""list pictures of a folder at least N px wide:  python h1/lsz.py <dir> [minw=900]"""
import os, sys
from PIL import Image
d = sys.argv[1]; mw = int(sys.argv[2]) if len(sys.argv) > 2 else 900; o = []
for f in sorted(os.listdir(d)):
    try: w, h = Image.open(f'{d}/{f}').size
    except Exception: continue
    if w >= mw: o.append(f'{f} {w}x{h}')
print(len(o)); print(' | '.join(o))
