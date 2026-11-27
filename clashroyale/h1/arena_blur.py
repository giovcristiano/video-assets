"""Blurred, darkened 1920x1080 copies of the arena pictures (rm/public/a/photos/ar_*_bl.jpg): what cr_arena shows beyond the edges of the tilted arena.   python h1/arena_blur.py"""
import glob, os
from PIL import Image, ImageFilter, ImageEnhance
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for f in sorted(glob.glob(f'{R}/rm/public/a/photos/ar_*.jpg')):
    if f.endswith('_bl.jpg'): continue
    im = Image.open(f).convert('RGB'); w, h = im.size; s = 1920 / w * 1.25; im = im.resize((int(w * s / 2), int(h * s / 2))); W, H = im.size
    im = im.crop(((W - 960) // 2, (H - 540) // 2, (W - 960) // 2 + 960, (H - 540) // 2 + 540)).filter(ImageFilter.GaussianBlur(14)); ImageEnhance.Brightness(im).enhance(.6).resize((1920, 1080)).save(f[:-4] + '_bl.jpg', quality=85)
print('blurred copies made')
