"""Part 2 mix: The Crypto King."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p2'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
sil = card('card2', 'What is Part 2 called?', 'The Crypto King', 'sb_emergent', 30)
tone(0, 9.3, -22, .4, .25)
# bed 1: driving, for the money, the crypto king, the computers and the first Claude. Cuts dead when the lock slams.
a, b = st('r580') + .4, st('hold', 'not')
bed_auto('sb_emergent', a, b, 4 - a, level=-25.5, auto=[(a, -7), (a + 3, 0), (st('claude1', 'cl') - .2, 0), (st('claude1', 'cl') + .3, 3), (st('before'), 0), (b, 0)], fin=.9, fout=.03)
tone(b - .1, st('nov22') + 1.2, -19, .1, .9)
fx(2510, b + .9, -20, align=0, trim=(4, 4 + st('nov22') - b - .6), fin=1.2, fout=1.4)   # quiet tension under the 'why hold it back' beat, so it is never dead air
# bed 2: dark low pulse for November 2022: collapse, arrest, the bankrupt shareholder
a2, b2 = st('nov22') - .1, st('gpt22', 'gpt')
bed_auto('km_anxiety', a2, b2, 2 - a2, level=-27, auto=[(a2, -4), (st('collapse', 'ftx'), 2), (st('prison'), 0), (st('gpt22'), -2), (b2 - .3, -8), (b2, -20)], fin=.6, fout=.1)
# bed 3: bright and fast for ChatGPT taking off; thins out under "playing catch-up"
a3, b3 = st('gpt22', 'gpt') - .05, st('stake') + .4
bed_auto('sb_catalyst', a3, b3, 70 - a3, level=-25, auto=[(a3, 2), (a3 + 1.5, 0), (st('without', 'without') - .5, 0), (st('without', 'without') - .1, -30), (st('catchup') + .3, -30), (st('catchup') + 1.5, -7), (b3 - .4, -7), (b3, -20)], fin=.08, fout=.4)
# bed 4: low and dark for what the stake was worth
a4, b4 = st('stake') + .1, st('end2') + .2
bed_auto(ECH, a4, b4, 62 - a4, level=-25, auto=[(a4, -3), (st('stake', 'bn', 1.5), 2), (st('tens'), 0), (st('tens', 'E_p2_18'), 1), (b4, -12)], fin=.7, fout=.5)
auto()
part_end(st('tens', 'E_p2_18', .35), ECH, 245.3)
tone(st('end2') - .5, TOTAL - .1, -22, .5, 1.0)
master(silences=[sil])
