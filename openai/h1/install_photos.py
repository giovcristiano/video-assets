"""dl_photos/<key>.jpg (Commons downloads) -> rm/public/a/photos/<key>.jpg, at most 2400 px wide, JPEG q88; skips files that are not images."""
import os, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = f'{R}/rm/public/a/photos'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(f'{R}/dl_photos')):
    if not f.endswith('.jpg'): continue
    out = f'{D}/{f}'
    if os.path.exists(out) and os.path.getmtime(out) > os.path.getmtime(f'{R}/dl_photos/{f}'): continue
    try: im = Image.open(f'{R}/dl_photos/{f}').convert('RGB')
    except Exception as e: print('NOT AN IMAGE', f, e); continue
    if im.width > 2400: im = im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)
    im.save(out, quality=88); print('installed', f, im.size)
