"""Upload-kit artwork made in code: thumbnails for the McDonald's film, plus the channel banner, profile picture and watermark."""
import sys, skia
sys.path.insert(0, '/home/claude/eco/engine')
from t3 import *
OUT = f'{ROOT}/kit'
F8 = 'figtree-800'
MARK = '#FFD23F'      # the channel's marker yellow


def save(surf, path, q=92):
    img = surf.makeImageSnapshot()
    img.save(path, skia.kJPEG if path.endswith('.jpg') else skia.kPNG, q)


def shadow_text(c, s, x, y, size, color=CREAM, align='l', fnt=F8):
    p = P('#000000', 0.75)
    p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, size * 0.07))
    text(c, s, x + 4, y + 8, fnt, size, '#000000', align, paint=p)
    text(c, s, x, y, fnt, size, color, align)


def words(c, lines, x=110, y0=None, size=190, gap=1.08):
    """lines: list of list of (text, color)"""
    y0 = y0 if y0 is not None else H / 2 - (len(lines) - 1) * size * gap / 2 + size * 0.34
    for i, parts in enumerate(lines):
        xx = x
        for s, colr in parts:
            shadow_text(c, s, xx, y0 + i * size * gap, size, colr)
            xx += tw(s, F8, size)


def photo_thumb(name, fx, fy, zoom, lines, size=190, side='l', dark=0.82):
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    photo(c, name, 0, 0, W, H, zoom, fx, fy, grade(1.1, 1.05, (1.02, 1.0, 0.97), -0.02))
    if side == 'l':
        c.drawRect(skia.Rect.MakeWH(W, H), lin(0, 0, 1350, 0, [(0, '#000000', dark), (0.55, '#000000', dark * 0.75), (1, '#000000', 0.0)]))
    else:
        c.drawRect(skia.Rect.MakeWH(W, H), lin(W, 0, W - 1350, 0, [(0, '#000000', dark), (0.55, '#000000', dark * 0.75), (1, '#000000', 0.0)]))
    vignette(c, 0.45, inner=0.5)
    wmax = max(sum(tw(s, F8, size) for s, _ in parts) for parts in lines)
    words(c, lines, 110 if side == 'l' else W - 110 - wmax, size=size)
    return surf


def draw_thumb(kind):
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    stage(c, 0)
    if kind == 'lot':
        c.save(); c.translate(760, 150); c.scale(0.8, 0.8)
        lot(c, 1.0, gold=1.0, bgold=0.0)
        c.restore()
        words(c, [[('They own', CREAM)], [('the ', CREAM), ('land.', GOLD)]], 110, size=200)
    else:
        back, front = carton_paths()
        c.save(); c.translate(1340, 600); c.scale(1.45, 1.45); c.translate(-CX, -590)
        c.drawPath(back, P(CREAM, 0.55, stroke=5))
        for row in (0, 1):
            for i, f in enumerate(FR):
                if f['row'] == row:
                    keep = i in (18, 19)
                    fry(c, f['bx'], CTOP + 70, f['ang'], f['ln'], 1.0 if keep else 0.14, 1.0)
        c.drawPath(front, P('#17130F')); c.drawPath(front, P(CREAM, 0.9, stroke=5))
        c.restore()
        words(c, [[('11', CREAM), ('¢', GOLD)]], 120, y0=560, size=520)
        shadow_text(c, 'of every dollar is yours', 130, 740, 84, CREAM, fnt='figtree-600')
    grain(c, 0, 0.05)
    return surf


def thumbs():
    T = {
        'M01': photo_thumb('arch_hq', 0.8, 0.3, 1.3, [[('$4M', GOLD), (' in sales.', CREAM)], [('11¢', GOLD), (' is yours.', CREAM)]], 158, 'l'),
        'M02': photo_thumb('n_pylon', 0.22, 0.5, 1.45, [[('You don’t own', CREAM)], [('the ', CREAM), ('building.', GOLD)]], 150, 'l'),
        'M03': photo_thumb('fries_hq', 0.25, 0.4, 1.05, [[('The ', CREAM), ('landlord', GOLD)], [('always wins.', CREAM)]], 190, 'l'),
        'M04': photo_thumb('n_downey2', 0.15, 0.45, 1.0, [[('$4,000,000 in sales.', CREAM)], [('You keep ', CREAM), ('$450,000.', GOLD)]], 122, 'r'),
        'M05': draw_thumb('lot'),
        'M06': draw_thumb('fries'),
    }
    for k, s in T.items():
        save(s, f'{OUT}/thumbs/NomicsTube_McDonalds_{k}.jpg', 93)
    return T


def stage_any(c, w, h):
    c.drawRect(skia.Rect.MakeWH(w, h), lin(0, 0, 0, h, [(0, '#15120F'), (1, '#0D0B09')]))
    c.drawRect(skia.Rect.MakeWH(w, h), rad(w / 2, h * 0.4, max(w, h) * 0.6, [(0, '#3A2F22', 0.6), (0.6, '#241D16', 0.2), (1, '#000000', 0.0)]))


def xmark(c, cx, cy, s, a=1.0, ch='N'):
    """the channel mark: the N of NomicsTube in ink, sitting on a block of marker yellow"""
    r = skia.Rect.MakeXYWH(cx - s * 0.5, cy - s * 0.5, s, s)
    c.drawRoundRect(r, s * 0.12, s * 0.12, P(MARK, a))
    text(c, ch, cx, cy + cap_h(F8, s * 0.78) / 2, F8, s * 0.78, INK, 'c', a)


def branding():
    # profile picture 800: the mark alone, large enough to read at 32 px
    s = skia.Surface(800, 800); c = s.getCanvas(); stage_any(c, 800, 800)
    xmark(c, 400, 400, 440)
    save(s, f'{OUT}/art/NomicsTube_profile_picture_800.png')
    # watermark 300 (transparent)
    s = skia.Surface(300, 300); c = s.getCanvas(); c.clear(skia.ColorTRANSPARENT)
    xmark(c, 150, 150, 250)
    save(s, f'{OUT}/art/NomicsTube_watermark_300.png')
    # banner 2560 x 1440, safe area 1546 x 423 in the centre: the mark, then the name in plain type
    s = skia.Surface(2560, 1440); c = s.getCanvas(); stage_any(c, 2560, 1440)
    size = 170
    name = 'NomicsTube'
    wn = tw(name, F8, size)
    blk = size * 1.0
    gap = size * 0.30
    x = 1280 - (blk + gap + wn) / 2
    xmark(c, x + blk / 2, 690, blk)
    text(c, name, x + blk + gap, 690 + cap_h(F8, size) / 2, F8, size, CREAM, 'l')
    text(c, 'The economics of the businesses you already know.', 1280, 850, 'figtree-400', 50, CREAM, 'c', 0.75)
    save(s, f'{OUT}/art/NomicsTube_banner_2560x1440.jpg', 93)


if __name__ == '__main__':
    T = thumbs(); branding()
    from PIL import Image
    S = Image.new('RGB', (1920, 1080 + 360), (25, 25, 25))
    for i, k in enumerate(T):
        im = Image.open(f'{OUT}/thumbs/NomicsTube_McDonalds_{k}.jpg').resize((640, 360)); S.paste(im, ((i % 3) * 640, (i // 3) * 360))
    b = Image.open(f'{OUT}/art/NomicsTube_banner_2560x1440.jpg').resize((640, 360)); S.paste(b, (0, 720))
    p = Image.open(f'{OUT}/art/NomicsTube_profile_picture_800.png').convert('RGB').resize((360, 360)); S.paste(p, (660, 720))
    w = Image.open(f'{OUT}/art/NomicsTube_watermark_300.png').convert('RGBA'); bg = Image.new('RGBA', (300, 300), (90, 90, 90, 255)); bg.alpha_composite(w); S.paste(bg.convert('RGB'), (1060, 740))
    S.save(f'{ROOT}/frames/kit_sheet.jpg', quality=82)
