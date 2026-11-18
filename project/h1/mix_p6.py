"""Part 6 mix (v7): The Bill. Soft beds; page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p6'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
TS, FC, AN, TB = 'km_tempting_secrets', 'km_floating_cities', 'km_anxiety', 'km_thunderbird'
q = SC['card6']['props'].get('q', 'What did all of this cost?')
sil = card('card6', q, 'The Bill', TS, 60)
tone(0, 9.3, -24, .4, .25)
# bed 1: investigative, for the books, the lawsuit and the split ruling; lifts a little into the settlement
a, b = st('feed') + .4, st('settle', 'largest') + 2.6
bed_auto(TS, a, b, 20 - a, level=-26, auto=[(a, -7), (a + 3, 0), (st('split'), -1), (st('fair', 'fair'), 1), (st('trial'), -1), (st('scan'), 0), (st('settle', 'bn', 1.3), 2), (b - 1.5, 0), (b, -24)], fin=.9, fout=.8)
# bed 2: lighter pulse for the other lawsuits, out before "the money itself"
a2, b2 = st('more') + .1, st('moneyit') + .5
bed_auto(FC, a2, b2, 40 - a2, level=-26.5, auto=[(a2, -4), (a2 + 2, 0), (b2 - .6, 0), (b2, -24)], fin=.8, fout=.5)
tone(st('moneyit'), st('memo') + 1, -22, .2, .8)
# bed 3: the memo and the Gulf money; lower under the memo's own words
a3, b3 = st('memo') + .1, st('hack') + .4
bed_auto(FC, a3, b3, 80 - a3, level=-26, auto=[(a3, -4), (a3 + 2, 0), (st('dictators'), -4), (st('qatar'), 0), (st('qatar', 'bn', 1.0), 2), (st('china'), 0), (st('china', 'maj', 1.0), 1), (b3 - .5, 0), (b3, -24)], fin=.8, fout=.4)
# bed 4: low pulse for the hacking campaign; eases out for "used as a weapon"
a4, b4 = st('hack') + .2, st('weapon6') + .5
bed_auto(AN, a4, b4, 30 - a4, level=-27, auto=[(a4, -4), (a4 + 2, 0), (st('hack', 'tool'), 1), (b4 - .6, 0), (b4, -30)], fin=.8, fout=.3)
tone(st('weapon6'), st('dc') + 1, -22, .2, .8)
fx(2510, st('weapon6') + .5, -25, align=0, trim=(3, 3 + SC['weapon6']['dur'] - .4), fin=.8, fout=.9)
# bed 5: low and tense for Washington, rising gently into 2026
a5, b5 = st('dc') + .1, st('end6') + .2
bed_auto(TB, a5, b5, 100 - a5, level=-26, auto=[(a5, -5), (a5 + 2, 0), (st('dollar', 'one'), 1), (st('dollar', 'agree'), -1), (st('rules'), 0), (st('rules', 'fear'), 1), (st('lines6'), 0), (st('y2026'), 1), (st('y2026', 'y', .85), 2), (b5, -12)], fin=.9, fout=.5)
auto()
part_end(st('y2026', 'E_p6_18', .35), ECH, 245.3)
master(silences=[sil])
