"""Smoke test of nt_kit: every builder drawn once with plain callbacks. usage: _kit_test.py stills 2,6,10,14,18,22 kit"""
import sys
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
from house import *
Hs.setup('/tmp/nteco/cin/vo/marks.json', accent='#E8B23A', accent_text='#F5CB5C', on_accent='#1B1713', photo_prefix='mv_')
from nt_kit import *
import skia
usd = lambda v: f'${v:,.2f}'

def deco(c, x, y, w, h, a, t):
    panel(c, x - 30, y - 60, w + 60, 60, 16, a)
def shape(c, x, y, L, H, a):
    p = skia.Path(); p.addRoundRect(skia.Rect.MakeXYWH(x, y, L, H), 26, 26)
    c.drawPath(p, P(PAN, a)); return p
def glyph(c, x, y, s, a, lit, mark):
    col = A() if mark > 0.5 else CREAM
    c.drawRoundRect(skia.Rect.MakeXYWH(x - 30 * s, y - 60 * s, 60 * s, 60 * s), 8, 8, P(col, a * (0.25 + 0.7 * lit)))
def tub(c, cx, base, a, fill):
    c.drawRect(skia.Rect.MakeXYWH(cx - 90, base - 300, 180, 300), P(PAN, a))
    c.drawRect(skia.Rect.MakeXYWH(cx - 90, base - 300 * fill, 180, 300 * fill), P(A(), a))
def obj(c, t, a):
    panel(c, 360, 420, 1200, 420, 30, a)
def pobj(c, cx, a, text, t):
    panel(c, cx - 300, 360, 600, 380, 30, a); glass(c, cx - 240, 440, 480, 180, 16, a); tnum(c, text, cx + 200, 570, 110, CREAM, a)

add(0.0, board_scene(0.2, [('tickets', 1, 2, 0, 12.09, usd), ('to the studio', 2.5, 3.5, 0, 5.82, usd, True)], head=('one ticket at the biggest chain', 0.5), lines=[(1.5, 'the average ticket in 2025'), (3.0, 'about 48 cents of every dollar')], caps=[(0.5, 3.8, 'half of it ', 'leaves the building', '')], deco=deco), 0)
add(4.0, split_scene(4.1, [(48, 'studio', '$5.82', 4.5, 'dim'), (20, 'rent', '$2.40', 5.2, 'dim'), (12, 'staff', '$1.45', 5.6, 'dim'), (20, 'the theater', '$2.42', 6.2, 'acc')], shape, head=('a $12.09 ticket', 4.3), lines=[(6.5, 'what stays')]), 0.3)
add(8.0, icons_scene(8.1, 62, [(8.4, 'lit', 62), (9.4, 'mark', 30)], glyph, cols=16, head=('tickets a day, per screen:', 8.3), counter=[(8.5, 9.4, 0, 62, lambda v: f'{v:.0f}')], legend='each seat is one ticket', lines=[(9.6, 'in a room built for hundreds')]), 0.3)
add(12.0, fill_scene(12.1, [(tub, 'cost to make', 11, 13.0, 13.8), (tub, 'kept', 89, 14.0, 14.8)], head=('a tub of popcorn', 12.3), lines=[(14.5, 'about 90 cents to make, $7.99 to buy')]), 0.3)
add(16.0, figure_scene(16.1, obj, [(16.6, 17.5, 0, 887, lambda v: f'${v:.0f}M')], flines=[(17.0, 'rent paid by AMC in 2025')], head=('the building', 16.3), lines=[(17.8, 'whether anyone comes or not')], fy=300), 0.3)
add(20.0, pair_scene_k(20.1, [(20.2, 0, 0), (20.6, 6.27, 0.9)], [(20.2, 0, 0), (21.6, 6.13, 0.9)], ('a $12.09 ticket leaves', 'a $7.62 trip to the counter leaves'), pobj, head=('our arithmetic, on AMC’s numbers', 20.3), fmt=lambda v: f'${v:.2f}'), 0.3)
add(24.0, board_scene(24.1, [('x', 24.2, 24.8, 0, 1, usd)]), 0.3)
if __name__ == '__main__':
    Hs.cli('cin')
