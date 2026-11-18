"""Part 2 mix (v7): The Crypto King. Soft beds under the voice; page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p2'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
q = SC['card2']['props'].get('q', 'Who gave Anthropic $500 million?')
sil = card('card2', q, 'The Crypto King', 'sb_emergent', 30)
tone(0, 9.3, -24, .4, .25)
# bed 1: the money, the man, the computers, the first Claude. Eases out as the switch stays off.
a, b = st('r580') + .4, st('hold', 'not') + .5
bed_auto('sb_emergent', a, b, 4 - a, level=-25.5, auto=[(a, -7), (a + 3, 0), (st('claude1', 'cl') - .2, 0), (st('claude1', 'cl') + .3, 2), (st('before'), 0), (st('hold'), -2), (b - .5, -6), (b, -30)], fin=.9, fout=.4)
tone(b - .3, st('nov22') + 1.2, -22, .3, .9)
fx(2510, b + .4, -24, align=0, trim=(4, 4 + st('nov22') - b - .2), fin=1.2, fout=1.4)   # quiet air under "why it stayed in the lab", never dead silence
bed_auto('sb_aurora', b + .5, st('nov22') + .4, 24 - (b + .5), level=-28.5, auto=[(b + .5, -6), (b + 3, 0), (st('nov22') - .4, 0), (st('nov22') + .4, -14)], fin=1.6, fout=.7)   # a thin bed for the same stretch
# bed 2: low pulse for November 2022: collapse, arrest, the bankrupt shareholder
a2, b2 = st('nov22') - .1, st('gpt22', 'gpt')
bed_auto('km_anxiety', a2, b2, 2 - a2, level=-27.5, auto=[(a2, -4), (st('collapse', 'ftx'), 1), (st('prison'), 0), (st('shareholder'), -1), (st('gpt22'), -2), (b2 - .3, -8), (b2, -20)], fin=.6, fout=.15)
# bed 3: brighter for ChatGPT taking off; thins under "without them" and "catch-up"
a3, b3 = st('gpt22', 'gpt') - .05, st('stake') + .4
bed_auto('sb_catalyst', a3, b3, 70 - a3, level=-25.5, auto=[(a3, 1), (a3 + 1.5, 0), (st('without', 'without') - .5, 0), (st('without', 'without') - .1, -9), (st('without', 'catch'), -6), (b3 - .4, -7), (b3, -20)], fin=.1, fout=.4)
# bed 4: what the stake was worth
a4, b4 = st('stake') + .1, st('end2') + .2
bed_auto(ECH, a4, b4, 62 - a4, level=-25.5, auto=[(a4, -3), (st('stake', 'bn', 1.5), 2), (st('tens'), 0), (st('tens', 'E_p2_18'), 1), (b4, -12)], fin=.7, fout=.5)
auto()
part_end(st('tens', 'E_p2_18', .35), ECH, 245.3)
master(silences=[sil])
