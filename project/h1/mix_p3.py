"""Part 3 mix (v7): Catch-Up. Soft beds; page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p3'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
AD, AUR = 'sb_adrift_among_infinite_stars', 'sb_aurora'
q = SC['card3']['props'].get('q', 'How do you catch up to ChatGPT?')
sil = card('card3', q, 'Catch-Up', AD, 60)
tone(0, 9.3, -24, .4, .25)
# bed 1: calm, for the launch and the constitution
a, b = st('launch') + .4, st('deck') + .5
bed_auto(AD, a, b, 40 - a, level=-25.5, auto=[(a, -7), (a + 3, 0), (st('const1', 'cai'), 1), (st('const2'), 0), (b, -2)], fin=.9, fout=.6)
# bed 2: more drive for the leaked plan; thins out so "decides it has to win it" sits on its own
a2, b2 = st('deck') - .1, st('win', 'feared') + .3
bed_auto(INB, a2, b2, 100 - a2, level=-25.5, auto=[(a2, 0), (st('five', 'bn', 1.0), 2), (st('warning'), 0), (st('win') - .4, 0), (b2, -22)], fin=.6, fout=.4)
tone(st('win') - .2, st('giants') + .6, -22, .3, .6)
fx(2510, st('win', 'feared') + .2, -25, align=0, trim=(3, 3 + st('giants') - st('win', 'feared') - .2), fin=.8, fout=1.0)
# bed 3: warm and steady for the deals
a3, b3 = st('giants') - .1, st('nov23') + .5
bed_auto('km_spacial_harvest', a3, b3, 130 - a3, level=-26, auto=[(a3, -4), (a3 + 2, 0), (st('amazon', 'eight', .7), 2), (st('google'), 0), (st('rsp'), -1), (b3, -6)], fin=.8, fout=.7)
# bed 4: low for the weekend at OpenAI; out just before "He says no."
a4, b4 = st('nov23') + .1, st('no') + .5
bed_auto('km_deep_noise', a4, b4, 20 - a4, level=-27, auto=[(a4, -4), (st('fired', 'fires'), 1), (st('turn'), 0), (st('keys'), 1), (b4 - .8, 0), (b4, -30)], fin=.9, fout=.4)
tone(st('no') - .1, st('back3') + 1, -22, .2, .8)
# bed 5: the lift at the end
a5, b5 = st('back3') + .15, st('end3') + .2
bed_auto(AUR, a5, b5, 60 - a5, level=-25.5, auto=[(a5, -5), (st('back3', 'model'), 2), (b5, -10)], fin=.8, fout=.5)
auto()
part_end(st('back3', 'E_p3_20', .35), AUR, 190)
master(silences=[sil])
