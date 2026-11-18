"""Part 5 mix (v7): The Weapon. Soft beds; typing, page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p5'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
EM, AN, SP, TS, FC, DN, TB = 'sb_emergent', 'km_anxiety', 'km_spacial_harvest', 'km_tempting_secrets', 'km_floating_cities', 'km_deep_noise', 'km_thunderbird'
q = SC['card5']['props'].get('q', 'What happens when Claude learns to code?')
sil = card('card5', q, 'The Weapon', EM, 30)
tone(0, 9.3, -24, .4, .25)
# bed 1: some drive, for Claude Code taking off
a, b = st('cc') + .4, st('windsurf') + .5
bed_auto(EM, a, b, 60 - a, level=-26, auto=[(a, -7), (a + 3, 0), (st('bn1', 'bn', 1.1), 2), (st('limits'), 0), (b - .8, 0), (b, -24)], fin=.9, fout=.5)
# bed 1b (35-minute cut): investigative, for Windsurf and OpenAI being cut off
a, b = st('windsurf') + .2, st('vertical') + .4
bed_auto(TS, a, b, 20 - a, level=-26.5, auto=[(a, -5), (a + 2, 0), (st('windsurf', 'cuts'), 1), (st('kaplan'), 0), (st('revoke', 'cuts'), 1), (st('study'), 0), (b - .7, 0), (b, -24)], fin=.8, fout=.5)
# bed 1c: the drive comes back as the valuation climbs
a, b = st('vertical') + .1, st('meta') + .5
bed_auto(EM, a, b, 120 - a, level=-26, auto=[(a, -5), (a + 1.5, 0), (st('vertical', 'dec', .9), 2), (st('msnv'), 0), (b - .7, 0), (b, -24)], fin=.7, fout=.5)
# bed 1d (35-minute cut): lighter pulse for the talent war
a, b = st('meta') + .2, st('scifi') + .5
bed_auto(FC, a, b, 40 - a, level=-26.5, auto=[(a, -5), (a + 2, 0), (st('meta', 'm100', 1.1), 1), (st('nomatch'), 0), (st('retain', 'pct', .9), 1), (b - .8, 0), (b, -24)], fin=.8, fout=.5)
# bed 2: low pulse for the safety tests; eases out on "blackmail"
a2, b2 = st('scifi') + .2, st('blackmail', 'bm') + .4
bed_auto(AN, a2, b2, 30 - a2, level=-27.5, auto=[(a2, -4), (a2 + 2, 0), (st('blackmail'), 1), (b2 - .4, 0), (b2, -24)], fin=.8, fout=.3)
tone(b2 - .2, st('whistle') + 1, -22, .2, .8)
fx(2510, st('publish'), -24, align=0, trim=(4, 4 + st('whistle') - st('publish')), fin=1.0, fout=1.2)
# bed 2b (35-minute cut): dark and low for the whistleblowing test and ASL-3
a, b = st('whistle') + .2, st('game') + .6
bed_auto(DN, a, b, 30 - a, level=-27, auto=[(a, -5), (a + 2, 0), (st('backlash', 'back'), 1), (st('asl3'), 0), (st('asl3', 'l3'), 1), (b - .8, 0), (b, -24)], fin=.8, fout=.6)
# bed 3: lighter, for Claude at play and the shop that loses money; lower for the jobs warning
a3, b3 = st('game') + .3, st('irony') + .5
bed_auto(SP, a3, b3, 200 - a3, level=-26, auto=[(a3, -5), (a3 + 2, 0), (st('wall', 'badges'), 1), (st('wall', 'hours'), 0), (st('lost'), -1), (st('shop'), 0), (st('shopfail', 'cant'), -2), (st('jobs'), -1), (b3 - .7, -2), (b3, -24)], fin=.8, fout=.4)
tone(st('irony'), st('huang') + 1, -22, .2, .8)
fx(2510, st('irony') + .4, -25, align=0, trim=(3, 3 + SC['irony']['dur'] - .6), fin=1.0, fout=.9)
# bed 3b (35-minute cut): low and tense for Jensen Huang and Davos
a, b = st('huang') + .2, st('rev25') + .4
bed_auto(TB, a, b, 100 - a, level=-26.5, auto=[(a, -5), (a + 2, 0), (st('charge'), -1), (st('checks', 'bn', 1.0), 1), (st('davos'), 0), (st('davos', 'nk'), 1), (b - .8, 0), (b, -24)], fin=.8, fout=.5)
# bed 4: the money, then out for the last line
a4, b4 = st('rev25') + .1, st('bill') + .6
bed_auto(EM, a4, b4, 150 - a4, level=-26, auto=[(a4, -4), (st('rev25', 'bn', .9), 2), (b4 - .6, 0), (b4, -24)], fin=.6, fout=.4)
tone(st('bill'), TOTAL - .1, -22, .3, .6)
auto()
part_end(st('bill', 'E_p5_18', .35), ECH, 245.3)
master(silences=[sil])
