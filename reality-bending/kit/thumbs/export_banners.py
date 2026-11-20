# export_banners.py : writes the 10 channel banners as upload-ready files
#   banners/final/upload/<name>.jpg   2560x1440 JPG, under YouTube's 6 MB limit (upload this)
#   banners/final/noText/<name>.jpg   the artwork without the words, for trying another name treatment or tagline
#   banners/final/web/<name>.jpg      1920x1080 copies for the review canvas
import os
from PIL import Image
NAMES = ['WaveRider', 'NameOnAWave', 'LaneJump', 'TheWell', 'EveryVersion', 'TheRing', 'ManyThenOne', 'TheFork', 'TitleCard', 'TheMirror']
B = '/home/claude/thumbs/banners'
for d in ('upload', 'noText', 'web'): os.makedirs(f'{B}/final/{d}', exist_ok=True)
big = 0
for k, nm in enumerate(NAMES):
    fn = f'TheTransurfer_Banner_{k + 1:02d}_{nm}.jpg'; im = Image.open(f'{B}/bn_{k + 1:02d}.png').convert('RGB'); assert im.size == (2560, 1440)
    im.save(f'{B}/final/upload/{fn}', quality=95, subsampling=0, optimize=True); big = max(big, os.path.getsize(f'{B}/final/upload/{fn}'))
    Image.open(f'{B}/bn_{k + 1:02d}_art.png').convert('RGB').save(f'{B}/final/noText/{fn}', quality=93, subsampling=0, optimize=True)
    im.resize((1920, 1080), Image.LANCZOS).save(f'{B}/final/web/{fn}', quality=90, optimize=True)
assert big < 6_000_000
print(len(NAMES), 'banners; largest upload file', round(big / 1e6, 2), 'MB (limit 6 MB)')
