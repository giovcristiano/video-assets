"""Mix one part of the Rocket League film:  H1_VOICE=vincent python3 h1/mixn.py <part>      (part 1 = cold open + chapter 1)
Music: four original beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, 45 s each, looped to three minutes by h1/loopbed.py):
music/rl_drive, rl_soft, rl_tense, rl_rise. One bed per chapter, in passes, about 20 dB under the voice (MUSIC_TRIM -4.84: Gio, 26 Nov 2026, "40% quieter").
Sounds: the tags h1/build.py writes."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {1: 'rl_soft', 2: 'rl_drive', 3: 'rl_tense', 4: 'rl_rise', 5: 'rl_tense', 6: 'rl_rise', 7: 'rl_drive', 8: 'rl_tense', 9: 'rl_rise'}
BED, LEN = BEDS[PN], 182; scs = TL['scenes']; sil = []
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
ci = next(i for i, s in enumerate(scs) if s['name'].startswith('part')); ch = scs[ci]; first = scs[ci + 1]
if ci > 0:   # the cold open: its own bed from the first frame, cut before the title, a held chord on the title, back under the last line
    ti = next(s for s in scs if s['name'] == 'title'); a, b = .4, ti['start'] - .15
    bed_auto('rl_drive', a, b, 3.0 - a, level=-24.5, auto=[(a, -8), (a + 1.8, 0), (b - .8, -2), (b, -30)], fin=1.2, fout=.15)
    chord('rl_drive', 20.0, ti['start'] + ti['cues'].get('story', .5) - .3, g=-8, dec=5.5, d=7.5, bright=4200, shimmer=.35)
    a, b = ti['start'] + 1.8, ch['start'] - .1
    bed_auto('rl_drive', a, b, 60.0 - a, level=-26, auto=[(a, -12), (a + 2.5, -2), (b - .9, -2), (b, -30)], fin=1.2, fout=.6)
# the chapter card: a held chord taken from the bed, a breath of silence before the narration
p = ch['start']; KIND['ui'](p + .5); KIND['shimmer'](p + 1.2); KIND['ui'](p + 3.2)
chord(BED, 40.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
sil.append((ch['start'] + ch['dur'] - .25, ch['start'] + ch['dur'] + .1))
# the bed in passes: each pass starts a little into the track, crossfaded with the one before
a = first['start'] + .2; end = TOTAL - .2; off = {1: 4, 2: 8, 3: 4, 4: 2, 5: 40, 6: 6, 7: 60, 8: 30, 9: 4}[PN]; k = 0
while a < end - 3:
    b = min(end, a + LEN - off - 8)
    bed_auto(BED, a, b, off - a, level=-25.5, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == 0 else 2.5, fout=2.5)
    a = b - 2.5; off = 12 + 9 * k; k += 1
auto()
master(silences=sil, fade_out=.8)
