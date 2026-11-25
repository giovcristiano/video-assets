# mkphotos.py key=path [key=path ...] -> bk_photos.js (photos embedded as data URLs, longest edge <= 1800 px)
import sys, base64, io
from PIL import Image, ImageOps
out = {}
for arg in sys.argv[1:]:
    k, p = arg.split('=', 1)
    im = ImageOps.exif_transpose(Image.open(p)).convert('RGB'); im.thumbnail((1800, 1800), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=90, optimize=True)
    out[k] = 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode(); print(k, im.size, len(b.getvalue()) // 1024, 'KB')
open('/home/claude/build/neon_bk/bk_photos.js', 'w').write('window.PHOTOS = {\n' + ',\n'.join(f'"{k}": "{v}"' for k, v in out.items()) + '\n};\n')
