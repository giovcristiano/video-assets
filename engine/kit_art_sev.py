"""Thumbnails for the 7-Eleven film, made in code (1920x1080 JPEG). Key words in the channel's marker yellow.
usage: python3 engine/kit_art_sev.py -> kit/thumbs/NomicsTube_SevenEleven_S01..S03.jpg"""
import sys, os, skia
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/sev/vo/marks.json', accent='#00875A', accent_text='#3ACB92', on_accent='#F4EFE6', photo_prefix='s_')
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


def hours_thumb():
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    stage(c, 0)
    CW, G = 31, 6
    x0, y0 = 1005, 300
    for d in range(19):
        for h in range(24):
            night = h < 6 or h >= 22
            c.drawRoundRect(skia.Rect.MakeXYWH(x0 + h * (CW + G), y0 - 120 + d * (CW + G), CW, CW), 7, 7, P(MARK if night else CREAM, 0.95 if night else 0.55))
    c.drawRect(skia.Rect.MakeWH(W, H), lin(960, 0, 1060, 0, [(0, '#0D0B09', 1.0), (1, '#0D0B09', 0.0)]))
    words(c, [[('8,760', MARK)], [('hours a year.', CREAM)], [('No days off.', CREAM)]], 110, size=138)
    grain(c, 0, 0.05)
    return surf


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    T = []
    Y0 = 790
    T.append(('S01', photo_thumb('ca_martinez', 0.62, 0.5, 1.0, [[('It never closes.', CREAM)], [('You never ', CREAM), ('own it.', MARK)]], 150)))
    Y0 = 235
    T.append(('S02', photo_thumb('md_city', 0.6, 0.5, 1.0, [[('Head office', CREAM)], [('takes ', CREAM), ('half.', MARK)]], 170)))
    Y0 = None
    T.append(('S03', hours_thumb()))
    for k, s in T:
        save(s, f'{OUT}/NomicsTube_SevenEleven_{k}.jpg')
    from PIL import Image
    S = Image.new('RGB', (3 * 644, 362), '#222')
    for i, (k, _) in enumerate(T):
        S.paste(Image.open(f'{OUT}/NomicsTube_SevenEleven_{k}.jpg').resize((640, 360)), (2 + i * 644, 1))
    S.save(f'{ROOT}/frames/sev_thumbs.jpg', quality=88)
