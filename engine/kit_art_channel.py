"""Ten profile pictures (1600 x 1600 PNG) and ten banners (2560 x 1440 JPG) for NomicsTube, drawn in code.
Banner text stays inside YouTube's safe area: the centre 1546 x 423 (x 507..2053, y 508..931)."""
import sys, skia
sys.path.insert(0, '/home/claude/eco/engine')
from t3 import *
from PIL import Image
OUT = f'{ROOT}/kit/channel-art'
F8, F4, F6 = 'figtree-800', 'figtree-400', 'figtree-600'
MARK = '#FFD23F'
T1 = 'The economics of the businesses you already know.'
T2 = 'Where the money actually goes.'
T3 = 'One business. One question. Follow the dollar.'


def save(surf, path, q=95):
    surf.makeImageSnapshot().save(path, skia.kJPEG if path.endswith('.jpg') else skia.kPNG, q)


def stage_any(c, w, h):
    c.drawRect(skia.Rect.MakeWH(w, h), lin(0, 0, 0, h, [(0, '#15120F'), (1, '#0D0B09')]))
    c.drawRect(skia.Rect.MakeWH(w, h), rad(w / 2, h * 0.4, max(w, h) * 0.6, [(0, '#3A2F22', 0.6), (0.6, '#241D16', 0.2), (1, '#000000', 0.0)]))


def N(c, cx, cy, size, color, ch='N', f=F8):
    text(c, ch, cx, cy + cap_h(f, size) / 2, f, size, color, 'c')


def shadow(c, x, y, w, h, r, blur=40, a=0.5):
    p = P('#000000', a); p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur))
    rrect(c, x + 6, y + 22, w - 12, h, r, p)


# ---------------- profiles (drawn on an 800 grid, saved at 1600) ----------------
def prof(k):
    s = skia.Surface(1600, 1600); c = s.getCanvas(); c.scale(2, 2)
    full = skia.Rect.MakeWH(800, 800)
    if k == 1:
        stage_any(c, 800, 800); rrect(c, 180, 180, 440, 440, 53, P(MARK)); N(c, 400, 400, 343, INK)
    elif k == 2:
        c.drawRect(full, P(MARK)); N(c, 400, 400, 470, INK)
    elif k == 3:
        stage_any(c, 800, 800); N(c, 400, 400, 470, MARK)
    elif k == 4:
        stage_any(c, 800, 800); rrect(c, 150, 400, 500, 200, 24, P(MARK)); N(c, 400, 400, 450, CREAM)
        c.save(); c.clipRect(skia.Rect.MakeXYWH(150, 400, 500, 200)); N(c, 400, 400, 450, INK); c.restore()
    elif k == 5:
        stage_any(c, 800, 800); c.drawCircle(400, 400, 290, P(MARK)); c.drawCircle(400, 400, 250, P(INK, 0.9, stroke=8)); N(c, 400, 400, 300, INK)
    elif k == 6:
        stage_any(c, 800, 800); shadow(c, 150, 150, 500, 500, 44); rrect(c, 150, 150, 500, 500, 44, P(PAPER))
        N(c, 400, 372, 300, INK); rrect(c, 250, 520, 300, 34, 8, P(MARK))
    elif k == 7:
        c.drawRect(full, P(MARK)); wn, wt = tw('N', F8, 400), tw('T', F8, 400)
        x = 400 - (wn + wt - 26) / 2
        text(c, 'N', x, 400 + cap_h(F8, 400) / 2, F8, 400, INK, 'l'); text(c, 'T', x + wn - 26, 400 + cap_h(F8, 400) / 2, F8, 400, INK, 'l')
    elif k == 8:
        stage_any(c, 800, 800); N(c, 400, 370, 430, CREAM); rrect(c, 235, 590, 330, 30, 8, P(MARK))
    elif k == 9:
        c.drawRect(full, P('#12100D')); c.drawRect(skia.Rect.MakeWH(800, 400), P(MARK))
        c.save(); c.clipRect(skia.Rect.MakeWH(800, 400)); N(c, 400, 400, 480, INK); c.restore()
        c.save(); c.clipRect(skia.Rect.MakeXYWH(0, 400, 800, 400)); N(c, 400, 400, 480, MARK); c.restore()
    elif k == 10:
        c.drawRect(full, P(PAPER)); wn = tw('N', F8, 430)
        text(c, 'N', 400 - wn / 2 - 34, 400 + cap_h(F8, 430) / 2, F8, 430, INK, 'l'); c.drawCircle(400 + wn / 2 + 14, 400 + cap_h(F8, 430) / 2 - 38, 40, P(MARK))
        c.drawCircle(400 + wn / 2 + 14, 400 + cap_h(F8, 430) / 2 - 38, 40, P(INK, 0.18, stroke=3))
    save(s, f'{OUT}/NomicsTube_profile_{k:02d}_1600.png')
    return s


# ---------------- banners ----------------
def name_line(c, cx, cy, size, color, mark=True, mark_col=MARK, mark_ink=INK):
    name = 'NomicsTube'; wn = tw(name, F8, size); blk = size * 1.0 if mark else 0; gap = size * 0.30 if mark else 0
    x = cx - (blk + gap + wn) / 2
    if mark:
        rrect(c, x, cy - blk / 2, blk, blk, blk * 0.12, P(mark_col)); N(c, x + blk / 2, cy, blk * 0.78, mark_ink)
    text(c, name, x + blk + gap, cy + cap_h(F8, size) / 2, F8, size, color, 'l')


def tag(c, s, cx, y, color, size=50, a=0.78):
    text(c, s, cx, y, F4, size, color, 'c', a)


def ban(k):
    s = skia.Surface(2560, 1440); c = s.getCanvas(); Wd, Hd = 2560, 1440
    if k == 1:
        stage_any(c, Wd, Hd); name_line(c, 1280, 690, 170, CREAM); tag(c, T1, 1280, 850, CREAM)
    elif k == 2:
        c.drawRect(skia.Rect.MakeWH(Wd, Hd), P(MARK)); name_line(c, 1280, 690, 190, INK, mark=False); tag(c, T2, 1280, 860, INK, 56, 0.85)
    elif k == 3:
        c.drawRect(skia.Rect.MakeWH(Wd, Hd), P(PAPER)); size = 190; wn = tw('NomicsTube', F8, size); x = 1280 - wn / 2
        rrect(c, x - 14, 690 - 20, tw('Nomics', F8, size) + 22, 120, 14, P(MARK)); text(c, 'NomicsTube', x, 690 + cap_h(F8, size) / 2, F8, size, INK, 'l')
        tag(c, T1, 1280, 870, INK, 52, 0.8)
    elif k == 4:
        stage_any(c, Wd, Hd); cw, g = 86, 12; x0 = 1280 - (24 * cw + 23 * g) / 2
        for d in range(14):
            for h in range(24):
                dark = 1 <= h < 6 and d in (5, 6, 7)
                c.drawRoundRect(skia.Rect.MakeXYWH(x0 + h * (cw + g), 30 + d * (cw + g), cw, cw), 12, 12, P(MARK if dark else CREAM, 0.22 if dark else 0.07))
        c.drawRect(skia.Rect.MakeXYWH(0, 0, Wd, Hd), lin(330, 0, 2230, 0, [(0, '#0D0B09', 0.0), (0.2, '#0D0B09', 0.95), (0.8, '#0D0B09', 0.95), (1, '#0D0B09', 0.0)]))
        name_line(c, 1280, 690, 170, CREAM); tag(c, T2, 1280, 850, CREAM)
    elif k == 5:
        stage_any(c, Wd, Hd); size = 98; pre, key, post = 'Where the money ', 'actually', ' goes.'
        wt = tw(pre + key + post, F8, size); x = 1280 - wt / 2; y = 690 + cap_h(F8, size) / 2
        rrect(c, x + tw(pre, F8, size) - 10, y - cap_h(F8, size) - 22, tw(key, F8, size) + 20, cap_h(F8, size) + 50, 12, P(MARK))
        text(c, pre, x, y, F8, size, CREAM, 'l'); text(c, key, x + tw(pre, F8, size), y, F8, size, INK, 'l'); text(c, post, x + tw(pre + key, F8, size), y, F8, size, CREAM, 'l')
        name_line(c, 1280, 850, 70, CREAM)
    elif k == 6:
        stage_any(c, Wd, Hd); name_line(c, 1280, 615, 140, CREAM); tag(c, T3, 1280, 762, CREAM, 46)
        x0, wbar, y = 527, 1506, 845; segs = [(0.62, CREAM, 0.16, 'costs'), (0.24, MARK, 1.0, 'head office'), (0.14, CREAM, 0.95, 'the owner')]
        x = x0
        for sh, col, a, lab in segs:
            rrect(c, x + 4, y, wbar * sh - 8, 72, 12, P(col, a)); text(c, lab, x + wbar * sh / 2, y + 49, F6, 36, INK if a > 0.5 else CREAM, 'c', 0.9); x += wbar * sh
    elif k == 7:
        stage_any(c, Wd, Hd); c.drawRect(skia.Rect.MakeXYWH(507, 0, 400, Hd), P(MARK)); N(c, 707, 720, 330, INK)
        text(c, 'NomicsTube', 980, 690 + cap_h(F8, 150) / 2, F8, 150, CREAM, 'l'); text(c, T2, 984, 850, F4, 50, CREAM, 'l', 0.78)
    elif k == 8:
        stage_any(c, Wd, Hd); x, y, w, h = 620, 514, 1320, 412; shadow(c, x, y, w, h, 30, 46, 0.55); rrect(c, x, y, w, h, 30, P(PAPER))
        text(c, 'NomicsTube · the economics of owning', x + 70, y + 76, 'figtree-500', 34, '#7A7166', 'l')
        rows = ['a McDonald’s', 'a Chick-fil-A', 'a 7-Eleven']
        rrect(c, x + 52, y + 108 + 2 * 90, w - 104, 80, 10, P(MARK))
        for i, r in enumerate(rows):
            text(c, r, x + 70, y + 164 + i * 90, F6 if i == 2 else 'figtree-500', 58, INK, 'l'); text(c, ('19:18', '19:44', 'next')[i], x + w - 70, y + 164 + i * 90, 'figtree-500', 50, INK, 'r', 0.75)
    elif k == 9:
        stage_any(c, Wd, Hd)
        for j in range(26):
            for i in range(46):
                one = (i, j) == (5, 12)
                c.drawCircle(60 + i * 54.2, 44 + j * 54, 11 if one else 6, P(MARK if one else CREAM, 1.0 if one else 0.13))
        c.drawRect(skia.Rect.MakeXYWH(0, 0, Wd, Hd), lin(380, 0, 2180, 0, [(0, '#0D0B09', 0.0), (0.2, '#0D0B09', 0.95), (0.8, '#0D0B09', 0.95), (1, '#0D0B09', 0.0)]))
        name_line(c, 1280, 690, 170, CREAM); tag(c, T1, 1280, 850, CREAM)
    elif k == 10:
        stage_any(c, Wd, Hd); size = 230; wn = tw('NomicsTube', F8, size); text(c, 'NomicsTube', 1280 - wn / 2, 680 + cap_h(F8, size) / 2, F8, size, CREAM, 'l')
        rrect(c, 1280 - wn / 2, 800, 230, 18, 6, P(MARK)); text(c, T3, 1280 - wn / 2, 892, F4, 48, CREAM, 'l', 0.78)
    save(s, f'{OUT}/NomicsTube_banner_{k:02d}_2560x1440.jpg', 95)
    return s


if __name__ == '__main__':
    import numpy as np
    def pil(s, w, h):
        a = s.makeImageSnapshot().resize(w, h, skia.SamplingOptions(skia.FilterMode.kLinear)).toarray(colorType=skia.kRGBA_8888_ColorType)
        return Image.fromarray(a[:, :, :3])
    S1 = Image.new('RGB', (5 * 330 + 10, 2 * 330 + 10), '#444')
    for k in range(1, 11):
        S1.paste(pil(prof(k), 320, 320), (10 + (k - 1) % 5 * 330, 10 + (k - 1) // 5 * 330))
    S1.save(f'{ROOT}/frames/profiles_sheet.jpg', quality=88)
    S2 = Image.new('RGB', (2 * 810 + 10, 5 * 460 + 10), '#444')
    for k in range(1, 11):
        im = pil(ban(k), 800, 450); d = np.array(im)
        x0, y0, x1, y1 = int(507 / 3.2), int(508 / 3.2), int(2053 / 3.2), int(931 / 3.2)
        d[y0, x0:x1] = d[y1, x0:x1] = (255, 0, 255); d[y0:y1, x0] = d[y0:y1, x1] = (255, 0, 255)
        S2.paste(Image.fromarray(d), (10 + (k - 1) % 2 * 810, 10 + (k - 1) // 2 * 460))
    S2.save(f'{ROOT}/frames/banners_sheet.jpg', quality=86)
    print('ok')
