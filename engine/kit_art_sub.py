"""Thumbnails for the Subway film, made in code (1920x1080 JPEG). Key words in the channel's marker yellow.
usage: python3 engine/kit_art_sub.py -> kit/thumbs/NomicsTube_Subway_S01..S03.jpg"""
import sys, os, skia
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
import kit_art_htl as KA                      # its helpers; it sets up the Hampton Inn film on import, so set up Subway after it
from kit_art_htl import save, shadow_text, words, photo_thumb, F8, MARK
Hs.setup('/home/claude/eco/sub/vo/marks.json', accent='#00A04B', accent_text='#5BD68F', on_accent='#F4EFE6', photo_prefix='w_')
import sub_draw as D


def inch_thumb():
    """the film's footlong: one dollar of sales as 12 inches, the owner's last inch in yellow"""
    surf = skia.Surface(W, H)
    c = surf.getCanvas()
    stage(c, 0)
    L, BH = 1500, 230
    x0, y0 = (W - L) / 2, 640
    p = D.bun_path(x0, y0, L, BH)
    D.draw_bun(c, x0, y0, L, BH, 1.0)
    c.save()
    c.clipPath(p, skia.ClipOp.kIntersect, True)
    c.drawRect(skia.Rect.MakeLTRB(x0, y0 - 40, x0 + L * 1.5 / 12, y0 + BH + 10), P(Hs.ACC, 0.9))     # Subway's 1.5 inches, in the film's green
    c.drawRect(skia.Rect.MakeLTRB(x0 + L * 10.74 / 12, y0 - 40, x0 + L, y0 + BH + 10), P(MARK, 0.85))  # the owner's inch
    c.restore()
    c.drawPath(p, P(D.BREAD, 1.0, stroke=6))
    for k in range(13):                                   # a ruler under it: 12 inches
        x = x0 + L * k / 12
        c.drawLine(x, y0 + BH + 60, x, y0 + BH + 86, P(CREAM, 0.6, stroke=4))
    c.drawLine(x0, y0 + BH + 60, x0 + L, y0 + BH + 60, P(CREAM, 0.6, stroke=4))
    words(c, [[('The owner keeps', CREAM)], [('about ', CREAM), ('an inch.', MARK)]], 110, y0=250, size=150)
    grain(c, 0, 0.05)
    return surf


if __name__ == '__main__':
    OUT = f'{ROOT}/kit/thumbs'
    os.makedirs(OUT, exist_ok=True)
    T = []
    KA.Y0 = 230
    T.append(('S01', photo_thumb('u42', 0.6, 0.62, 1.12, [[('Who makes ', CREAM), ('money', MARK)], [('from a Subway?', CREAM)]], 126, dark=0.7)))
    KA.Y0 = None
    T.append(('S02', inch_thumb()))
    KA.Y0 = 300
    T.append(('S03', photo_thumb('u36', 0.5, 0.5, 1.02, [[('Fewer shops.', CREAM)], [('Far ', CREAM), ('more profit.', MARK)]], 160, dark=0.9)))
    for k, s in T:
        save(s, f'{OUT}/NomicsTube_Subway_{k}.jpg')
    from PIL import Image
    S = Image.new('RGB', (3 * 644, 362), '#222')
    for i, (k, _) in enumerate(T):
        S.paste(Image.open(f'{OUT}/NomicsTube_Subway_{k}.jpg').resize((640, 360)), (2 + i * 644, 1))
    S.save(f'{ROOT}/frames/sub_thumbs.jpg', quality=88)
