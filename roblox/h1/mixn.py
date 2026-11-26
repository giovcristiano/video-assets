"""Mix one chapter of the Among Us film:  H1_VOICE=vincent python3 h1/mixn.py <n>   -> h1/out/rs_p<n>.wav
Music: original beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, instrumental; filtered copies in music/), so nothing can match in Content ID.
Each chapter has its own bed; a bed longer than the track is laid in overlapping passes. Named scenes get a dead-silent beat before them."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = '/home/claude/amongus/music/'
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
#        track, offset, level, scenes with silence before them
PLAN = {2: ('au_rise', 0, -25.5, ['three']), 3: ('au_bed', 14, -25.5, ['cancel', 'oneprog']), 4: ('au_tense', 4, -25.5, ['hackhead', 'awards']), 5: ('au_sad', 6, -25, ['done', 'changed']),
        6: ('au_sad', 52, -25, ['nugget']), 7: ('au_tense', 30, -26, ['credit', 'collab']), 8: ('au_rise', 36, -26.5, ['no2020']), 9: ('au_warm', 0, -25.5, ['ending', 'cta'])}
track, off0, level, cuts = PLAN[PN]
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)
card = f'part{PN}'; p = st(card)
KIND['sub'](p + .5); KIND['shimmer'](p + .55); KIND['ui'](p + 2.4)
chord(track, off0 + 20, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil = [(en(card) - .25, en(card) + .1)]
# the stretches of bed: from the first narrated scene to the end, broken before each named scene
names = [s['name'] for s in TL['scenes']]; first = names[names.index(card) + 1]
marks = [st(first) + .2] + [st(c) for c in cuts if c in SC] + [TOTAL - .6]
segs = [(marks[i] + (0 if i == 0 else 1.6), marks[i + 1] - (.2 if i + 1 < len(marks) - 1 else 0)) for i in range(len(marks) - 1)]
LEN = 112.; pos = float(off0)
for a, b in segs:
    if b - a < 2: continue
    t = a
    while t < b - .5:                       # passes of at most what is left of the track, overlapping by 2 s
        if pos > LEN - 20: pos = 24.
        d = min(b - t, LEN - pos); last = t + d >= b - .5
        bed_auto(track, t, t + d, pos - t, level=level, auto=[(t, -8 if t == a else -3), (t + 1.8, 0), (t + d - 1.0, -1 if last else 0), (t + d, -30 if last else -3)], fin=1.2 if t == a else 2.0, fout=(.15 if last else 2.0))
        pos += d - (0 if last else 2.0); t += d - (0 if last else 2.0)
    pos += 3
if PN == 9: chord(track, 100.0, st('cta', 'sub') - .2, g=-8, dec=5.5, d=7.5, bright=4200, shimmer=.35)
auto()
master(silences=sil, fade_out=.8 if PN < 9 else 2.0)
