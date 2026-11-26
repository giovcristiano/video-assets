"""Mix one part of the Clash of Clans film (0 = cold open, 1 to 9 = chapters):  H1_VOICE=vincent python3 h1/mixn.py <part>
Music: four original beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, 105 s each): music/coc_main, coc_soft, coc_tense, coc_rise
(filtered copies of music/raw/*: high-pass 70 Hz, bass shelf -5 dB, treble shelf +2.5 dB). One bed per part, in crossfaded passes, about 20 dB under the voice
(MUSIC_TRIM -4.84: Gio, 26 Nov 2026, "40% quieter"). Sounds: the tags h1/build.py writes."""
import os, sys
PN = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PN}'; os.environ.setdefault('MUSIC_TRIM', '-4.84')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = mixlib.ROOT + '/music/'
BEDS = {0: 'coc_main', 1: 'coc_soft', 2: 'coc_main', 3: 'coc_rise', 4: 'coc_rise', 5: 'coc_tense', 6: 'coc_main', 7: 'coc_tense', 8: 'coc_soft', 9: 'coc_rise'}
BED = BEDS[PN]; LEN = 105; scs = TL['scenes']
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence
sil = []
if PN == 0: a = .4
else:
    ch = scs[0]; first = scs[1]
    # the chapter card (the loading screen): a held chord taken from the bed, a breath of silence before the narration
    p = ch['start']; KIND['ui'](p + .5); KIND['shimmer'](p + 1.2); KIND['ui'](p + 3.2)
    chord(BED, 30.0, p + .6, g=-9, dec=5.0, d=6.2, bright=4200, shimmer=.4, fade=5.0)
    sil = [(ch['start'] + ch['dur'] - .25, ch['start'] + ch['dur'] + .1)]; a = first['start'] + .2
# the bed in passes: each pass starts a little into the track, crossfaded with the one before
end = TOTAL - .2; off = {0: 2, 1: 4, 2: 8, 3: 2, 4: 20, 5: 4, 6: 14, 7: 10, 8: 6, 9: 4}[PN]; k = 0
while a < end - 3:
    b = min(end, a + LEN - off - 6)
    bed_auto(BED, a, b, off - a, level=-25.5, auto=[(a, -8), (a + 2.0, 0), (b - 2.5, 0), (b, -24)], fin=1.2 if k == 0 else 2.5, fout=2.5)
    a = b - 2.5; off = 6 + 7 * (k % 3); k += 1
auto()
master(silences=sil, fade_out=.8)
