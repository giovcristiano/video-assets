"""Mix one part:  H1_VOICE=vincent python3 h1/mix.py <n>
Beds under the voice from h1/mixcfg.py, the sounds written in the scene specs, the chapter card, a soft close. Part 1 also carries the cold open."""
import os, sys
PART = sys.argv[1]; os.environ['H1_TL'] = f'sx_p{PART}'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *
from mixcfg import CFG, COLD
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
cfg = CFG[int(PART)]; sil = []
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
def card_sx(name, track, off, g=-10):
    """chapter card (editorial): the title is typed out, then the chapter's question under it"""
    p = SC[name]['start']; q = SC[name]['props']['q']; ti = SC[name]['props']['title']; done = .9 + len(ti) * .075
    KIND['type'](p + .9, len(ti) * .075, max(5, int(len(ti) * .7))); KIND['land'](p + done + .1); KIND['type'](p + done + .7, len(q) * .035, max(6, int(len(q) * .45)))
    chord(track, off, p + 1.2, g=g, dec=5.0, d=6.4, bright=4200, shimmer=.4, fade=4.8)
    return (p + SC[name]['dur'] - .25, p + SC[name]['dur'] + .1)       # a breath of silence before the narration starts
if PART == '1':
    tr, off = COLD; a, b = .4, st('title') - .25   # cold open: one sustained bed from the first line to the three failures, thinned for "and lost all three", cut dead before the name
    bed_auto(tr, a, b, off, level=-25.5, auto=[(a, -8), (st('fall', 'falls'), -1), (st('catch', 'close'), -4), (st('catch', 'catch', .4), 1), (st('mass'), -2), (st('ipo', 'big'), 1), (st('three'), -4), (st('three', 'lost', .2), -9), (st('kaput'), -6), (b - .8, -5), (b, -30)], fin=1.5, fout=.5)
    hit = st('title', 'sx'); a2, b2 = hit - .3, st('black') + .5
    chord(tr, off + 20, hit - .2, g=-8, dec=5.5, d=7.5, bright=4200, shimmer=.35)
    bed_auto(tr, a2 + 1.0, b2, off + 60 - a2, level=-25.5, auto=[(a2 + 1.0, -12), (st('how'), -3), (st('how', 'pay', -.6), -7), (st('how', 'million'), -2), (b2 - .8, 0), (b2, -30)], fin=1.2, fout=.6)
cn = f'part{PART}'
if cn in SC: sil.append(card_sx(cn, cfg['card'][0], cfg['card'][1]))
for i, (track, s0, s1, off, lvl) in enumerate(cfg['beds']):
    t0 = st(s0) + .3; t1 = min(TOTAL - .2, en(s1) + (.0 if i < len(cfg['beds']) - 1 else -.2)); dips = [(st(s, cu, o), d) for s, cu, o, d in cfg.get('dips', []) if t0 < st(s, cu, o) < t1]
    au = sorted([(t0, -5), (t0 + 2.5, 0), (t1 - 1.6, 0), (t1, -30)] + [x for tt, d in dips for x in ((tt - .8, 0), (tt, d), (tt + 1.6, d), (tt + 2.6, 0))])
    bed_auto(track, t0, t1, off - t0, level=lvl, auto=au, fin=1.0, fout=1.4)
auto()
if TL['lines']:
    last = TL['lines'][-1]; part_end(last['start'] + last['dur'] + .35, cfg['card'][0], cfg['card'][1])
master(silences=sil, fade_out=.6)
