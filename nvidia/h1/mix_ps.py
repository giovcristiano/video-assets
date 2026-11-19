"""Sample mix: the cold open, the first chapter card and the first three lines of chapter 1. Soft: beds under the voice, page and marker sounds on real captures, a counter on numbers."""
import os, sys
os.environ.setdefault('H1_TL', 'nv_ps'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
OBL, BOR = 'sb_beautiful_oblivion', 'sb_borealis'
tone(0, 5, -24, .3, 1.5)
# cold open: one sustained bed from the first line to the results, cut thin for "time did run out" and "the strange part"
a, b = .4, st('title') + .3
bed_auto(OBL, a, b, 40, level=-25.5, auto=[(a, -8), (st('line'), -3), (st('y1997'), -2), (st('five', 'five'), 1), (st('runout'), -3), (st('runout', 'out', .2), -10), (st('him'), -8), (st('resigned'), -2), (st('nowhy', 'pct', .7), 1), (st('quarter'), -6),
                                          (st('quarter', 'rep'), -3), (st('quarter', 'num', 1.7), 3), (b - 1.0, 1), (b, -26)], fin=1.5, fout=.6)
# the title: the track's own swell (269 s in) lands on the name, then sits under the last line
hitT = st('title', 'nv'); a2, b2 = hitT - 1.6, st('black') + .6
bed_auto(OBL, a2, b2, 269.2 - hitT, level=-24.5, auto=[(a2, -10), (hitT, 1), (st('how'), -2), (st('how', 'out') - .7, -7), (st('how', 'thirteen', .5), 1), (b2 - .7, 0), (b2, -30)], fin=1.0, fout=.6)
# chapter card
sil = card('part1', SC['part1']['props']['q'], 'The Booth', BOR, 62.0)
tone(st('part1'), st('part1') + 9.3, -24, .4, .25)
# chapter 1, first lines
y0 = st('who'); a3, b3 = y0 + .3, TOTAL - .25
bed_auto(BOR, a3, b3, 12 - y0, level=-25.5, auto=[(a3, -4), (st('born'), 0), (st('usa'), 1), (b3 - 1.4, 0), (b3, -30)], fin=.9, fout=1.2)
auto()
master(silences=[sil], fade_out=1.2)
