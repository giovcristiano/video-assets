"""Mix for the standalone closing scene ("this video, end to end"): one warm bed, counters, interface sounds."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p10'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
a, b = .2, TOTAL - .3
bed_auto('sb_aurora', a, b, 100 - a, level=-25.5, auto=[(a, -6), (a + 2, 0), (st('effort', 'scenes'), 1), (st('effort', 'worth'), 2), (b - 1.6, 1), (b, -30)], fin=.9, fout=1.6)
auto()
master(fade_out=1.0)
