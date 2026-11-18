"""Part 5 mix: The Weapon."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p5'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
EM, AN, SP = 'sb_emergent', 'km_anxiety', 'km_spacial_harvest'
sil = card('card5', 'What is Part 5 called?', 'The Weapon', EM, 30)
tone(0, 9.3, -22, .4, .25)
# bed 1: driving, for Claude Code taking off and the valuation going vertical
a, b = st('cc') + .4, st('scifi') + .3
bed_auto(EM, a, b, 60 - a, level=-25.5, auto=[(a, -7), (a + 3, 0), (st('bn1', 'bn', 1.1), 3), (st('vertical'), 0), (st('vertical', 'dec', .9), 3), (st('msnv'), 0), (b - .6, 0), (b, -24)], fin=.9, fout=.4)
# bed 2: dark pulse for the safety tests; cut dead on "blackmail"
a2, b2 = st('scifi') + .2, st('blackmail', 'bm')
bed_auto(AN, a2, b2, 30 - a2, level=-27, auto=[(a2, -4), (a2 + 2, 0), (st('blackmail') , 1), (b2, 1)], fin=.8, fout=.03)
tone(b2 - .1, st('shop') + 1, -19, .1, .8)
fx(2510, st('publish'), -21, align=0, trim=(4, 4 + st('shop') - st('publish')), fin=1.0, fout=1.2)
# bed 3: lighter, for the shop that loses money; darkens for the jobs warning
a3, b3 = st('shop') + .1, st('irony') + .3
bed_auto(SP, a3, b3, 200 - a3, level=-25.5, auto=[(a3, -4), (a3 + 2, 0), (st('shopfail', 'cant'), -3), (st('jobs'), -1), (b3 - .5, -2), (b3, -24)], fin=.8, fout=.3)
tone(st('irony'), st('rev25') + 1, -20, .2, .8)
# bed 4: the money, then out for the last line
a4, b4 = st('rev25') + .1, st('bill') + .4
bed_auto(EM, a4, b4, 150 - a4, level=-25.5, auto=[(a4, -4), (st('rev25', 'bn', .9), 3), (b4 - .4, 0), (b4, -24)], fin=.6, fout=.3)
tone(st('bill'), TOTAL - .1, -20, .3, 1.0)
auto()
part_end(st('bill', 'E_p5_18', .35), ECH, 245.3)
master(silences=[sil])
