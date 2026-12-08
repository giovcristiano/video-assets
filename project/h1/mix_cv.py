"""Voice audition mix: the cold open's own music and sounds (as in mix_p1.py) under another narrator.   H1_TL=cv_v03 python3 h1/mix_cv.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
vid = os.environ['H1_TL'].split('_', 1)[1]; os.environ.setdefault('H1_OUT', f"{os.path.dirname(os.path.dirname(os.path.abspath(__file__)))}/h1/out/cv/{vid}.wav")
import mixlib
from mixlib import *
REF = float(os.environ.get('VO_REF', '-20.1'))                                 # the speech level of the film's current narrator after the same voice chain
g = 0. if os.environ.get('H1_VOICE') else float(np.clip(REF - mixlib.VO_RMS, -8, 8)); mixlib.vo *= db(g)             # every narrator sits at the same level against the music
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
tone(0, 4.5, -24, .3, 1.5)
a, b = .3, st('title') + .3
bed_auto(ECH, a, b, 0, level=-25.5, auto=[(a, -6), (st('order'), -3), (st('order') + 2.5, 0), (st('risk', 'supply'), 1), (st('sf'), 0), (st('crazy'), -5), (st('valuation'), -2), (st('valuation', 'nine', 1.7), 3), (b - 1.0, 1), (b, -26)], fin=1.2, fout=.6)
hitT = st('title', 'anthropic'); a2, b2 = hitT - 1.4, st('black') + .6
bed_auto(ECH, a2, b2, 236.5 - hitT, level=-24.5, auto=[(a2, -8), (hitT, 1), (st('fear'), -2), (st('fear', 'then') - .6, -6), (st('fear', 'powerful'), 2), (b2 - .7, 0), (b2, -30)], fin=1.0, fout=.6)
auto()
master(fade_out=.5)
print(vid, 'speech level', round(mixlib.VO_RMS, 1), 'dB, corrected by', round(g, 1), 'dB')
