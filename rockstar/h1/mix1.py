"""Mix the sample (part 1: cold open + chapter 1 opening):  H1_VOICE=vincent python3 h1/mix1.py
Music: two ORIGINAL beds generated for this film on Gio's ElevenLabs account (eleven_music_v2_5, instrumental), so nothing can match in Content ID:
music/rs_cold.mp3 (80 s, the cold open) and music/rs_ch1.mp3 (105 s, chapter 1). Sounds: the Mixkit effects the other films use."""
import os, sys
os.environ['H1_TL'] = 'rs_p1'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = '/home/claude/rockstar/music/'          # the film's own score instead of the CC BY library
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
COLD, CH1 = 'rs_cold', 'rs_ch1'
if os.environ.get('H1_NOMUSIC'):                      # a voice-and-sounds-only mix while the score is still on its way
    bed_auto = chord = part_end = lambda *a, **k: None
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence

# ---- cold open: one bed under the record; cut dead before "Four years earlier"; back for the hack; cut dead before the name
# 22 Nov (Gio: "there is just not [music] in the first minute"): rs_cold is 81% sub-bass (5% of it is in the band a phone or laptop
# speaker plays), so the cold open now uses the finale bed (the launch; it comes back for Day One) and the thriller bed for the hack.
OPEN, HEIST = 'rs_F', 'rs_D'
a, b = .4, st('stolen') - .05
bed_auto(OPEN, a, b, 12.0 - a, level=-25.5, auto=[(a, -8), (a + 1.6, -1), (st('units'), 0), (b - .6, -1), (b, -30)], fin=1.2, fout=.12)
KIND['sub'](st('stolen', 'st', -.05))                                                # one low note under "stolen"
a, b = st('hack') - .2, st('title') - .25
bed_auto(HEIST, a, b, 0.0 - a, level=-25.5, auto=[(a, -7), (a + 2.2, 0), (st('room'), 0), (st('statement'), 1), (b - .9, -2), (b, -30)], fin=1.4, fout=.15)
hit = st('title', 'rs')
chord(OPEN, 61.5, hit - .25, g=-8, dec=5.5, d=7.5, bright=4200, shimmer=.35)
a, b = hit + .8, en('two')
bed_auto(OPEN, a, b, 54.0 - a, level=-26.5, auto=[(a, -12), (st('two'), -4), (st('two', 'sc'), -2), (b - .9, -2), (b, -30)], fin=1.2, fout=.6)

# ---- the chapter card: the title typed, the objective line, a held chord from the chapter's own bed, a breath of silence before the narration
def card_rs(name, track, off, g=-10):
    p = st(name); ti = SC[name]['props']['title']; per = .075; done = .9 + len(ti) * per
    KIND['type'](p + .9, len(ti) * per, max(5, int(len(ti) * .8))); KIND['land'](p + done + .1); KIND['ui'](p + done + .7)
    chord(track, off, p + 1.2, g=g, dec=5.0, d=6.4, bright=4200, shimmer=.4, fade=4.8)
    return (p + SC[name]['dur'] - .25, p + SC[name]['dur'] + .1)
sil = [card_rs('part1', CH1, 24.0)]

# ---- chapter 1: one bed from Dundee to the publicist; it stops before "His job was to make people angry"
a, b = st('dundee') + .2, st('angry') - .1
bed_auto(CH1, a, b, 3.0 - a, level=-25.5, auto=[(a, -6), (a + 2.4, 0), (st('cop'), 0), (st('cop', 'crim'), 1), (st('bmg'), 0), (b - 1.0, -1), (b, -30)], fin=1.0, fout=.15)
auto()
last = TL['lines'][-1]; part_end(last['start'] + last['dur'] + .5, CH1, 90.0)
master(silences=sil, fade_out=.8)
