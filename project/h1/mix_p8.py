"""Part 8 mix (v7): The Explosion. Soft beds; page, highlighter, counter and interface sounds only."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p8'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
EV, BV, DI, ED, DN, EM, TB, GH, AW = 'sb_escape_velocity', 'km_black_vortex', 'sb_discovery', 'sb_electric_dreams', 'km_deep_noise', 'sb_emergent', 'km_thunderbird', 'sb_i_walk_with_ghosts', 'sb_age_of_wonder'
q = SC['card8']['props'].get('q', 'How fast can a company grow?')
sil = card('card8', q, 'The Explosion', EV, 60)
tone(0, 9.3, -24, .4, .25)
# bed 1: quick and bright, for Cowork and the add-ons
a, b = st('letin') + .4, st('panic') + .2
bed_auto(EV, a, b, 90 - a, level=-26, auto=[(a, -7), (a + 3, 0), (st('cowork', 'cw'), 1), (st('addons'), 0), (b - .5, 0), (b, -26)], fin=.9, fout=.3)
# bed 2: the selloff; out before "who needs the software?"
a2, b2 = st('panic') + .1, st('fear8') + .3
bed_auto(BV, a2, b2, 50 - a2, level=-26.5, auto=[(a2, -3), (a2 + 1.5, 0), (st('panic', 'bn', 1.3), 2), (st('saas'), 0), (st('saas', 'saas'), 1), (b2 - .4, 0), (b2, -30)], fin=.5, fout=.3)
tone(st('fear8'), st('superbowl') + 1, -22, .2, .8)
# bed 3: light, for the Super Bowl promise
a3, b3 = st('superbowl') + .1, st('rev26') + .4
bed_auto(DI, a3, b3, 60 - a3, level=-26.5, auto=[(a3, -4), (a3 + 2, 0), (st('superbowl', 'noads'), 1), (st('tagline'), 0), (st('tagline', 'dis'), 1), (st('hands'), -1), (st('hands', 'fist'), 1), (st('fake'), -2), (st('distill'), -1), (st('distill', 'm16', 1.1), 1), (b3 - .6, -1), (b3, -24)], fin=.8, fout=.5)
# bed 4: the climb: builds bar by bar, lifts on $81B and on $965B
a4, b4 = st('rev26', 'e25') - .2, st('whatis') + .5
bed_auto(ED, a4, b4, 40 - a4, level=-26.5, auto=[(a4, -8), (st('rev26', 'nine'), -3), (st('rev26', 'feb'), -2), (st('rev26', 'apr'), -1), (st('rev26', 'may'), 0), (st('rev26', 'oct', .9), 2), (st('nine'), 0), (st('val26'), 0), (st('val26', 'may', 1.5), 2), (b4 - .8, 0), (b4, -26)], fin=1.0, fout=.5)
# bed 4b (35-minute cut): quiet and curious, for what Claude is
a4b, b4b = st('whatis') + .4, st('mythos') + .3
bed_auto(GH, a4b, b4b, 30 - a4b, level=-26.5, auto=[(a4b, -6), (a4b + 2.5, 0), (st('endconv'), -1), (st('const'), 0), (st('const', 'admits'), 1), (st('unsure'), 0), (b4b - .8, -1), (b4b, -26)], fin=1.0, fout=.4)
tone(st('mythos'), st('mythos', 'myth'), -22, .2, .3)
# bed 5: dark, for Mythos and the security holes; eases for the defenders
a5, b5 = st('mythos', 'myth'), st('fable') + .3
bed_auto(DN, a5, b5, 30 - a5, level=-26.5, auto=[(a5, -3), (a5 + 2, 0), (st('holes', 'thou'), 2), (st('y27'), 0), (st('y27', 'y', .8), 1), (st('escape'), 0), (st('sandwich', 'email'), 1), (st('posts'), 0), (st('aligned'), -1), (st('aligned', 'risk'), 2), (st('defenders'), 0), (st('defenders', 'instead'), -2), (b5 - .6, -2), (b5, -24)], fin=.5, fout=.5)
# bed 6: the launch; out when the models go dark
a6, b6 = st('fable') + .2, st('switchoff', 'off') + .1
bed_auto(EM, a6, b6, 60 - a6, level=-26, auto=[(a6, -4), (a6 + 2, 0), (st('fable', 'myth'), 2), (st('order8'), -2), (st('order8', 'time'), 0), (st('switchoff'), 0), (b6 - .3, 0), (b6, -30)], fin=.8, fout=.15)
tone(b6 - .1, st('lifted') + 1, -22, .1, .8)
# bed 7: low, for the 18 days and what they meant
a7, b7 = st('lifted') + .1, st('jacobian') + .6
bed_auto(TB, a7, b7, 150 - a7, level=-26.5, auto=[(a7, -5), (a7 + 2, 0), (st('lifted', 'lifts'), 1), (st('likechips'), 0), (st('likechips', 'chips'), 1), (b7 - .6, 0), (b7, -24)], fin=.9, fout=.5)
# bed 7b (35-minute cut): wonder, for the Jacobian conjecture; pulls back for the caveat
a7b, b7b = st('jacobian') + .4, st('torun') + .4
bed_auto(AW, a7b, b7b, 60 - a7b, level=-26.5, auto=[(a7b, -6), (a7b + 2.5, 0), (st('jacobian', 'false'), 2), (st('holds'), 0), (st('holds', 'not'), -2), (b7b - .6, -2), (b7b, -24)], fin=.9, fout=.5)
# bed 8: the bill; thins out for the last line
a8, b8 = st('torun') + .2, st('end8') + .2
bed_auto(ECH, a8, b8, 100 - a8, level=-26, auto=[(a8, -5), (a8 + 2, 0), (st('rainier', 'bn', 1.0), 1), (st('rainier', 'half'), 0), (st('compute'), 0), (st('compute', 'bn', 1.3), 2), (st('contrast'), 0), (st('contrast', 'm41'), -2), (st('oneplace'), -4), (b8, -12)], fin=.9, fout=.5)
auto()
part_end(st('oneplace', 'E_p8_28', .35), ECH, 245.3)
master(silences=[sil])
