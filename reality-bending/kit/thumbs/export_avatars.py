# export_avatars.py : writes the 15 profile pictures as upload-ready files
#   avatars/final/800/<name>.png    800x800, the size YouTube recommends (upload this)
#   avatars/final/2160/<name>.png   2160x2160 master, for banners and other platforms
#   avatars/final/web/<name>.jpg    600x600 copies for the review canvas
import os
from PIL import Image
NAMES = ['WaveRider', 'TheWell', 'TheDoor', 'TheMirror', 'BetweenWorlds', 'Monogram', 'WaveT', 'LaneJump', 'SixAroundOne', 'TheSeal', 'TheRing', 'TheTunnel', 'ThePendulum', 'TheEye', 'TheHead']
B = '/home/claude/thumbs/avatars'
for d in ('800', '2160', 'web'): os.makedirs(f'{B}/final/{d}', exist_ok=True)
big = 0
for k, nm in enumerate(NAMES):
    fn = f'TheTransurfer_PFP_{k + 1:02d}_{nm}'; im = Image.open(f'{B}/av_{k + 1:02d}.png').convert('RGB'); assert im.size == (2160, 2160)
    im.save(f'{B}/final/2160/{fn}.png', optimize=True); im.resize((800, 800), Image.LANCZOS).save(f'{B}/final/800/{fn}.png', optimize=True)
    im.resize((600, 600), Image.LANCZOS).save(f'{B}/final/web/{fn}.jpg', quality=90, optimize=True); big = max(big, os.path.getsize(f'{B}/final/2160/{fn}.png'))
print(len(NAMES), 'profile pictures; largest master', round(big / 1e6, 2), 'MB')
