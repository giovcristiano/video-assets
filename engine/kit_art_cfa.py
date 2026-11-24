"""Thumbnails for the Chick-fil-A film, made in code (1920x1080 JPEG). Key words in the channel's marker yellow.
usage: python3 engine/kit_art_cfa.py -> kit/thumbs/NomicsTube_ChickfilA_C01..C06.jpg"""
import sys, os, skia
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/cfa/vo/marks.json', accent='#E51636', accent_text='#FF5468', on_accent='#F4EFE6', photo_prefix='c_')
OUT = f'{ROOT}/kit/thumbs'
F8 = 'figtree-800'
MARK = '#FFD23F'


def save(surf, path, q=93):
    surf.makeImageSnapshot().save(path, skia.kJPEG, q)


def shadow_text(c, s, x, y, size, color=CREAM, align='l', fnt=F8):
    p = P('#000000', 0.75)
    p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, size * 0.07))
    text(c, s, x + 4, y + 8, fnt, size, '#000000', align, paint=p)
    text(c, s, x, y, fnt, size, color, align)


def words(c, lines, x=110, y0=None, size=190, gap=1.08):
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


def lot_thumb():
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    stage(c, 0)
    c.save(); c.translate(1010, 250); c.scale(0.62, 0.62)
    lot(c, 1.0, gold=1.0, bgold=1.0, kit=1.0)
    c.restore()
    words(c, [[('They own', CREAM)], [('everything.', MARK)]], 110, size=190)
    grain(c, 0, 0.05)
    return surf


def dots_thumb():
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    stage(c, 0)
    cols, rows, g = 25, 20, 40
    x0, y0 = 880, 150
    for j in range(rows):
        for i in range(cols):
            x, y = x0 + i * g, y0 + j * g
            if (i, j) == (17, 8):
                c.drawCircle(x, y, 20, P(MARK)); c.drawCircle(x, y, 32, P(MARK, 0.5, stroke=4))
            else:
                c.drawCircle(x, y, 8, P(CREAM, 0.3))
    words(c, [[('1', MARK), (' in', CREAM)], [('500', MARK)]], 110, size=300)
    shadow_text(c, 'gets a Chick-fil-A', 120, 880, 84, CREAM, fnt='figtree-600')
    grain(c, 0, 0.05)
    return surf


def thumbs():
    os.makedirs(OUT, exist_ok=True)
    T = {
        'C01': photo_thumb('fairlawn', 0.5, 0.5, 1.0, [[('$10,000', MARK), (' to get in.', CREAM)], [('You never own it.', CREAM)]], 136, 'r'),
        'C02': photo_thumb('hillsboro', 0.85, 0.45, 1.25, [[('$9M', MARK), (' in sales.', CREAM)], [('You keep ', CREAM), ('2.5¢.', MARK)]], 168, 'l'),
        'C03': photo_thumb('closed', 0.5, 0.5, 1.0, [[('Closed ', CREAM), ('Sundays.', MARK)], [('$9M a year.', CREAM)]], 136, 'l'),
        'C04': photo_thumb('lakecity', 0.5, 0.4, 1.2, [[('You’re not buying', CREAM)], [('a business.', CREAM)], [('You’re buying ', CREAM), ('a job.', MARK)]], 124, 'l'),
        'C05': lot_thumb(),
        'C06': dots_thumb(),
    }
    for k, s in T.items():
        save(s, f'{OUT}/NomicsTube_ChickfilA_{k}.jpg')
    from PIL import Image
    ims = [Image.open(f'{OUT}/NomicsTube_ChickfilA_{k}.jpg').resize((640, 360)) for k in T]
    S = Image.new('RGB', (1920, 720))
    for i, im in enumerate(ims):
        S.paste(im, ((i % 3) * 640, (i // 3) * 360))
    S.save(f'{ROOT}/cfa/frames/thumbs_sheet.jpg', quality=88)
    for k in T:
        print(k, os.path.getsize(f'{OUT}/NomicsTube_ChickfilA_{k}.jpg') // 1024, 'KB')


if __name__ == '__main__':
    thumbs()
