"""The engine loads photos/<name>.png. The repo stores them as JPEG to stay small; run this once after cloning."""
from PIL import Image
import glob, os
for p in glob.glob('/home/claude/eco/photos/*.jpg'):
    q = p[:-4] + '.png'
    if not os.path.exists(q):
        Image.open(p).convert('RGB').save(q, compress_level=3)
