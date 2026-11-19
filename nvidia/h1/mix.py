"""Mix one part:  python3 h1/mix.py <n>     (H1_VOICE=vincent for the real narrator)
Beds under the voice from h1/mixcfg.py, the sounds written in the scene specs (h1/build.py), a chapter card, a soft close. Part 1 also carries the cold open."""
import os, sys
PART = sys.argv[1]; os.environ['H1_TL'] = f'nv_p{PART}'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
from mixcfg import CFG
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
cfg = CFG[int(PART)]; sil = []
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
if PART == '1':
    OBL = 'sb_beautiful_oblivion'
    a, b = .4, st('title') + .3   # cold open: one sustained bed from the first line to the results, cut thin for "time did run out" and "the strange part"
    bed_auto(OBL, a, b, 40, level=-25.5, auto=[(a, -8), (st('line'), -3), (st('y1997'), -2), (st('five', 'five'), 1), (st('runout'), -3), (st('runout', 'out', .2), -10), (st('him'), -8), (st('resigned'), -2), (st('nowhy', 'pct', .7), 1), (st('quarter'), -6),
                                              (st('quarter', 'rep'), -3), (st('quarter', 'num', 1.7), 3), (b - 1.0, 1), (b, -26)], fin=1.5, fout=.6)
    hitT = st('title', 'nv'); a2, b2 = hitT - 1.6, st('black') + .6   # the track's own swell (269 s in) lands on the name
    bed_auto(OBL, a2, b2, 269.2 - hitT, level=-24.5, auto=[(a2, -10), (hitT, 1), (st('how'), -2), (st('how', 'out') - .7, -7), (st('how', 'thirteen', .5), 1), (b2 - .7, 0), (b2, -30)], fin=1.0, fout=.6)
cn = f'part{PART}'
if cn in SC: sil.append(card(cn, SC[cn]['props']['q'], cfg['title'], cfg['card'][0], cfg['card'][1]))
for i, (track, s0, s1, off, lvl) in enumerate(cfg['beds']):
    t0 = st(s0) + .3; t1 = min(TOTAL - .2, en(s1) + (.0 if i < len(cfg['beds']) - 1 else -.2)); dips = [(st(s, cu, o), d) for s, cu, o, d in cfg.get('dips', []) if t0 < st(s, cu, o) < t1]
    au = sorted([(t0, -5), (t0 + 2.5, 0), (t1 - 1.6, 0), (t1, -30)] + [x for tt, d in dips for x in ((tt - .8, 0), (tt, d), (tt + 1.6, d), (tt + 2.6, 0))])
    bed_auto(track, t0, t1, off - t0, level=lvl, auto=au, fin=1.0, fout=1.4)
auto()
last = TL['lines'][-1]; part_end(last['start'] + last['dur'] + .35, cfg['card'][0], cfg['card'][1])
master(silences=sil, fade_out=.6)
