"""Thumbnails for the Hampton Inn film, made in code (1920x1080 JPEG). Key words in the channel's marker yellow.
usage: python3 engine/kit_art_htl.py -> kit/thumbs/NomicsTube_HamptonInn_H01..H03.jpg"""
import sys, os, skia
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/htl/vo/marks.json', accent='#2E6FD8', accent_text='#7FB0FF', on_accent='#F4EFE6', photo_prefix='h_')
OUT = f'{ROOT}/kit/thumbs'
F8 = 'figtree-800'
MARK = '#FFD23F'


Y0 = None


def save(surf, path, q=93):
    surf.makeImageSnapshot().save(path, skia.kJPEG, q)


def shadow_text(c, s, x, y, size, color=CREAM, align='l', fnt=F8):
    p = P('#000000', 0.75)
    p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, size * 0.07))
    text(c, s, x + 4, y + 8, fnt, size, '#000000', align, paint=p)
    text(c, s, x, y, fnt, size, color, align)


def words(c, lines, x=110, y0=None, size=190, gap=1.08):
    y0 = Y0 if (y0 is None and Y0 is not None) else y0
    y0 = y0 if y0 is not None else H / 2 - (len(lines) - 1) * size * gap / 2 + size * 0.34
    for i, parts in enumerate(lines):
        xx = x
        for s, colr in parts:
            shadow_text(c, s, xx, y0 + i * size * gap, size, colr)
            xx += tw(s, F8, size)


def photo_thumb(name, fx, fy, zoom, lines, size=190, side='l', dark=0.84):
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    photo(c, name, 0, 0, W, H, zoom, fx, fy, grade(1.1, 1.05, (1.02, 1.0, 0.97), -0.02))
    if side == 'l':
        c.drawRect(skia.Rect.MakeWH(W, H), lin(0, 0, 1400, 0, [(0, '#000000', dark), (0.6, '#000000', dark * 0.78), (1, '#000000', 0.0)]))
    else:
        c.drawRect(skia.Rect.MakeWH(W, H), lin(W, 0, W - 1400, 0, [(0, '#000000', dark), (0.6, '#000000', dark * 0.78), (1, '#000000', 0.0)]))
    vignette(c, 0.45, inner=0.5)
    wmax = max(sum(tw(s, F8, size) for s, _ in parts) for parts in lines)
    words(c, lines, 110 if side == 'l' else W - 110 - wmax, size=size)
    return surf


def squares_thumb():
    """Hilton's system as 199 squares of 46 hotels, the one owned square in yellow (as in the film)"""
    import random
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    stage(c, 0)
    COLS, S, G = 15, 44, 10
    x0, y0 = 1040, 175
    owned = 67
    for i in range(199):
        r, k = divmod(i, COLS)
        rect = skia.Rect.MakeXYWH(x0 + k * (S + G), y0 + r * (S + G), S, S)
        c.drawRoundRect(rect, 7, 7, P(MARK if i == owned else CREAM, 1.0 if i == owned else 0.42))
    c.drawRect(skia.Rect.MakeWH(W, H), lin(940, 0, 1060, 0, [(0, '#0D0B09', 1.0), (1, '#0D0B09', 0.0)]))
    words(c, [[('9,158 hotels.', CREAM)], [('Hilton owns', CREAM)], [('or leases ', CREAM), ('46.', MARK)]], 110, size=140)
    grain(c, 0, 0.05)
    return surf


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    T = []
    Y0 = 800
    T.append(('H01', photo_thumb('downey', 0.62, 0.45, 1.05, [[('Who ', CREAM), ('owns', MARK)], [('a Hampton Inn?', CREAM)]], 160)))
    Y0 = None
    T.append(('H02', squares_thumb()))
    Y0 = 250
    T.append(('H03', photo_thumb('ng1', 0.62, 0.45, 1.0, [[('$15 million', MARK)], [('to build it.', CREAM)], [('Hilton’s name on top.', CREAM)]], 124, dark=0.93)))
    for k, s in T:
        save(s, f'{OUT}/NomicsTube_HamptonInn_{k}.jpg')
    from PIL import Image
    S = Image.new('RGB', (3 * 644, 362), '#222')
    for i, (k, _) in enumerate(T):
        S.paste(Image.open(f'{OUT}/NomicsTube_HamptonInn_{k}.jpg').resize((640, 360)), (2 + i * 644, 1))
    S.save(f'{ROOT}/frames/htl_thumbs.jpg', quality=88)
