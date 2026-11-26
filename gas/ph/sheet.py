import sys, os, glob
from PIL import Image, ImageDraw
root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
a, b, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
names = [f'n{i:02d}' for i in range(a, b + 1) if os.path.exists(f'{root}/photos/g_n{i:02d}.jpg')]
cols, tw, th = 5, 400, 225
S = Image.new('RGB', (cols * tw, ((len(names) + cols - 1) // cols) * th), (20, 20, 20))
d = ImageDraw.Draw(S)
for i, n in enumerate(names):
    im = Image.open(f'{root}/photos/g_{n}.jpg').convert('RGB')
    w, h = im.size
    sc = max(tw / w, th / h)
    im = im.resize((int(w * sc) + 1, int(h * sc) + 1))
    l, t = (im.width - tw) // 2, (im.height - th) // 2
    S.paste(im.crop((l, t, l + tw, t + th)), ((i % cols) * tw, (i // cols) * th))
    d.rectangle(((i % cols) * tw, (i // cols) * th, (i % cols) * tw + 54, (i // cols) * th + 24), fill=(0, 0, 0))
    d.text(((i % cols) * tw + 6, (i // cols) * th + 5), n, fill=(255, 220, 60))
S.save(out, quality=85)
