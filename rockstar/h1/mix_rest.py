"""Mix parts 2 to 12 (chapters 2 to 11 and the outro):  H1_VOICE=vincent python3 h1/mix_rest.py <part>
Music: ten ORIGINAL beds generated for this film on Gio's ElevenLabs account (music/rs_A ... rs_J, 110 s each) plus the sample's two
(rs_cold, rs_ch1), so nothing can match in Content ID.  Each chapter: the card's chord from its own bed, one or two beds under the
narration (ducked under the voice by mixlib.bed), the music cut dead before the chapter's biggest line, a short soft close.
H1_NOMUSIC=1 gives a voice-and-sounds mix."""
import os, sys, subprocess
PART = int(sys.argv[1]); os.environ['H1_TL'] = f'rs_p{PART}'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mixlib
from mixlib import *
mixlib.MUS = '/home/claude/rockstar/music/'
st = lambda s, cue=None, off=0.: SC[s]['start'] + (SC[s]['cues'][cue] if cue else 0) + off
en = lambda s: SC[s]['start'] + SC[s]['dur']
LN = {l['id']: l for l in TL['lines']}
endl = lambda s: max(LN[i]['start'] + LN[i]['dur'] for i in SC[s]['lines']) if SC[s]['lines'] else en(s)   # end of the scene's last line (part time)
_LEN = {}
def tlen(track):
    if track not in _LEN:
        _LEN[track] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{mixlib.MUS}{track}.mp3'], capture_output=True, text=True).stdout or 0)
    return _LEN[track]
NOMUSIC = bool(os.environ.get('H1_NOMUSIC'))
USED = []
def run(track, a, b, pos, level=-25.5, swell=(), fin=1.2, fout=.15, cut=True):
    """a bed from film time a to b, starting `pos` seconds into the track; it never runs past the track's end (it fades out early instead).
    cut=True ends dead (the next line lands in silence); swell = [(t, dB)] lifts in the gaps."""
    if NOMUSIC or b - a < 1.5: return
    room = tlen(track) - pos - .6
    if room < 2: print('no room', track, pos); return
    if b - a > room: b = a + room; cut = False
    au = [(a, -7), (a + min(2.4, (b - a) / 3), 0)] + [(t, g) for t, g in swell if a + 2.5 < t < b - 1.2] + [(b - (.6 if cut else 2.2), -1 if cut else -6), (b, -30)]
    bed_auto(track, a, b, pos - a, level=level, auto=sorted(au), fin=fin, fout=fout if cut else 1.2)
    USED.append((track, round(pos, 1), round(pos + b - a, 1), round(a, 1), round(b, 1)))
if NOMUSIC: chord = part_end = lambda *a, **k: None
for a in range(0, int(TOTAL), 60): tone(a, min(TOTAL, a + 62), -27, .5, .5)       # room tone, so nothing is ever digital silence

def card_rs(name, track, off, g=-10):
    """the chapter card: the title typed, the objective line, a held chord from the chapter's own bed, a breath of silence before the narration"""
    p = st(name); ti = SC[name]['props']['title']; per = .075; done = .9 + len(ti) * per
    KIND['type'](p + .9, len(ti) * per, max(5, int(len(ti) * .8))); KIND['land'](p + done + .1); KIND['ui'](p + done + .7)
    chord(track, off, p + 1.2, g=g, dec=5.0, d=6.4, bright=4200, shimmer=.4, fade=4.8)
    return (p + SC[name]['dur'] - .25, p + SC[name]['dur'] + .1)
def close(track, off):
    """the chapter's last line, then a short soft close over black"""
    last = TL['lines'][-1]; part_end(last['start'] + last['dur'] + .5, track, off)

sil = []
if PART == 2:     # Outrage
    sil.append(card_rs('part2', 'rs_A', 20.0))
    run('rs_A', st('clifford') + .2, st('parl') - .1, 0, swell=[(st('wanted', 'big'), 1.5), (st('wanted', 'now'), 2)])      # cut dead before Parliament
    run('rs_A', st('lords') - .3, endl('usa') + .3, 52, level=-26.5)
    run('rs_ch1', st('avebury') + .2, endl('marketing') + .4, 22, level=-27, swell=[(endl('avebury'), 2.5)])                # the dry joke, then DMA looking back
    close('rs_A', 96.0)
elif PART == 3:   # New York
    sil.append(card_rs('part3', 'rs_B', 15.0))
    run('rs_B', st('t2') + .2, st('pound', 'one') - .15, 0, swell=[(st('label', 'rs'), 1.5)])                               # "One pound." lands in silence
    run('rs_B', st('pound2') + .8, endl('to3d') + .2, 70)
    close('rs_B', 100.0)
elif PART == 4:   # Liberty City
    sil.append(card_rs('part4', 'rs_C', 18.0))
    run('rs_C', st('city') + .1, st('nine11') - .1, 0)                                                                      # cut dead before the 11th of September
    run('rs_E', st('nyoffice') + .3, endl('cover') + .3, 70, level=-27.5)
    run('rs_C', st('out3') - .2, st('hidden') - .1, 42, swell=[(st('eight', 'eight'), 1.5), (st('sales02', 'jump'), 2)])
    close('rs_D', 5.0)
elif PART == 5:   # Hot Coffee
    sil.append(card_rs('part5', 'rs_D', 12.0))
    run('rs_D', st('mod') + .2, st('ao', 'adults') - .2, 0)                                                                  # "Adults Only" lands in silence
    run('rs_A', st('shelves') + .2, endl('cost') + .3, 0, level=-26.5)                                                       # chapter 2's outrage bed comes back for the bill
    run('rs_D', st('thompson') - .2, endl('disbar') + .3, 68, level=-26.5)
    run('rs_F', st('censors') - .2, endl('mh18') + .3, 30, level=-27)                                                       # 22 Nov: was rs_cold (sub-bass, inaudible on a phone); rs_F's middle is steady and carries
    close('rs_D', 100.0)
elif PART == 6:   # The Takeover
    sil.append(card_rs('part6', 'rs_G', 15.0))
    run('rs_G', st('brant') + .2, st('someone') - .1, 0)                                                                     # "someone tried to buy the whole company", alone
    run('rs_G', st('ea') - .1, st('gaveup', 'sep') - .2, 42, swell=[(st('day1iv', 'd1'), 1.5), (st('wk1iv', 'w1'), 2)])
    run('rs_G', st('gaveup', 'stat') - .2, endl('stayed') + .6, 90.3, level=-26.5)                                            # 22 Nov: back after "EA gave up" (was 12.6 s with no music)
    close('rs_G', 100.0)
elif PART == 7:   # A Billion Dollars
    sil.append(card_rs('part7', 'rs_H', 15.0))
    run('rs_H', st('reveal') + .2, endl('online') + .3, 0, swell=[(st('billion', 'bn'), 2.5), (st('day1v', 'first'), 1)])
    run('rs_H', st('v235') - .2, st('interview') - .1, 72)                                                                    # the interview line, alone
    close('rs_E', 5.0)
elif PART == 8:   # 100-Hour Weeks
    sil.append(card_rs('part8', 'rs_E', 15.0))
    run('rs_E', st('vulture') + .2, st('benzies') - .1, 0, level=-26.5, swell=[(st('stats', 'own'), 1.5)])
    run('rs_G', st('benzies') + .2, st('onlysam') - .1, 0, level=-26.5, swell=[(st('sued', 'n'), 1.5)])                     # 22 Nov: the lawsuit gets the takeover bed (rs_E ran out at 1:58: 35 s had no music); "only Sam was left", alone
    close('rs_G', 33.0)
elif PART == 9:   # Room M15
    # 22 Nov: rs_I is sub-bass like rs_cold (4% of it in the band a phone or laptop plays): the hack chapter gets the thriller bed
    # instead, the same one that tells the hack in the cold open
    sil.append(card_rs('part9', 'rs_D', 33.25))
    run('rs_D', st('lapsus') + .2, st('arrest') - .1, 0, swell=[(st('posted', 'n'), 1.5)])                                   # police waiting outside M15: silence, then busted
    run('rs_E', st('spoil') - .1, endl('hospital') + .3, 70, level=-30)                                                     # 22 Nov: was rs_cold (sub-bass, inaudible on a phone); this passage is loud, so -30
    close('rs_D', 93.25)
elif PART == 10:  # Slipping
    sil.append(card_rs('part10', 'rs_J', 15.0))
    run('rs_J', st('set') + .2, endl('trailer2') + .6, 0, swell=[(st('views', 'n'), 2), (st('trailer2', 'n'), 2)])
    run('rs_J', st('slip2') - .1, st('protest'), 61, level=-26.5)
    run('rs_C', st('protest') + .1, st('yearlater') - .1, 16, level=-26.5)                                                   # 22 Nov: rs_J ran out at 1:59 (15 s had no music); "A year later, the game came out.", alone
    close('rs_F', 5.0)
elif PART == 11:  # Day One
    sil.append(card_rs('part11', 'rs_F', 10.0))
    run('rs_F', st('sale') + .2, endl('stats11') + .4, 0, swell=[(st('d1', 'day'), 2)])
    run('rs_F', st('reprise') - .1, endl('criminal') + 1.6, 52, swell=[(st('biggest', 'big'), 2.5)], cut=False)
    close('rs_F', 104.0)
elif PART == 12:  # Outro
    run('rs_ch1', .3, TOTAL - .4, 60, level=-27, cut=False)
auto()
print('beds', USED)
master(silences=sil, fade_out=.8)
