"""earnd music: one sound world per video, and no song ever repeated between videos.

Every video names a PALETTE (which instruments play) and a BASE (which song numbers it uses).
A song is fully decided by (palette, number): its key, tempo, chords and tune all come from that seed,
so two videos that share a palette but use different BASE ranges still have different songs.

RULE (Gio, 24 Nov 2026: "from now on, the music needs to be different, they are all the same"):
  - a new video takes a (palette, base) pair that no earlier video used. Add it to LEDGER below.
  - prefer a palette the previous two uploads did not use.
  - a multi-part video (the three-course dinner) uses a different palette for every part.

Palettes
  felt      felt piano alone, slow waltz or ballad            (course_long.starter_song)
  trio      rhodes, upright bass, brushes, rotating lead      (course_long.main_song)
  musicbox  music box over warm pads, very slow               (course_long.dessert_song)
  guitar    one nylon guitar, fingerpicked, with a tune       (here)
  night     rhodes chords and vibes over a pad, no drums      (here)
  chip      the first five videos' soft pulse / bell tracks   (music_long.song, 24 songs, kept for rebuilding them only)
"""
import numpy as np
import music as M
import course_music as CM
import course_long as CL

SR = M.SR; f = M.mtof; A = CM.A

# video -> [(palette, first song number)]   KEEP THIS UP TO DATE. Song numbers used = base .. base+~25 per hour.
LEDGER = {
    '1-burger-by-the-window': [('chip', 'pool order 0')],
    '2-the-chef-at-his-cart': [('chip', 'pool order 1')],
    '3-hot-chocolate-in-the-cabin': [('chip', 'pool order 2')],
    '4-ramen-in-the-alley': [('chip', 'pool order 3')],
    '5-pizza-from-the-oven': [('chip', 'pool order 4')],
    'three-course-dinner': [('felt', 0), ('trio', 0), ('musicbox', 0)],
    # next free bases: felt 100, trio 100, musicbox 100, guitar 0, night 0   (step by 100 per video)
}


def guitar_song(i):
    """One nylon guitar: thumb on the bass, fingers rolling the chord, a tune on the top strings."""
    r = np.random.default_rng(4000 + i); key = int(r.choice([52, 57, 50, 55, 59, 48, 53, 62])); bpm = r.uniform(64, 78); beat = 60 / bpm; bars, pa, pb = CL.plan(r)
    n = int(len(bars) * 4 * beat * SR) + SR * 3; out = np.zeros(n + SR * 5); pats = [[0, 1, 2, 1, 0, 2, 1, 2], [0, 2, 1, 2, 0, 1, 2, 1], [0, 1, 2, 0, 1, 2, 1, 0]]; pat = pats[i % 3]; hz = lambda: r.uniform(-.007, .007)
    rh = [[0, 2], [0, 1.5, 3], [0, 2, 3], [1, 2.5], [0], [.5, 2]]; tA = CL.tune(r, key + 12, pa, CL.phrase(r, rh, rest=.25), 4, 67, 86); tB = CL.tune(r, key + 12, pb, CL.phrase(r, rh, rest=.35), 4, 69, 88)
    for k, (sec, d) in enumerate(bars):
        t = k * 4 * beat; tones = CL.voice(CL.chord(key, d), 55, 67); b = CL.low(CL.deg(key, d), 40)
        if sec == 'end': A(out, .5 * CM.nylon(f(b), 5, r), t); [A(out, .3 * CM.nylon(f(x), 5, r), t + .035 * (q + 1)) for q, x in enumerate(tones)]; break
        A(out, .42 * CM.nylon(f(b), beat * 3.6, r), t + hz()); A(out, .3 * CM.nylon(f(b + 7 if b + 7 < 55 else b), beat * 1.8, r), t + 2 * beat + hz())
        for q, p in enumerate(pat):
            if q == 0 or (sec in ('A', 'B') and r.random() < .18): continue
            A(out, .24 * r.uniform(.75, 1) * CM.nylon(f(tones[p]), beat * 1.6, r), t + q * beat / 2 + hz())
    t0 = 0.0; seen = 0
    for sec in CL.FORM:
        nb = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(out, .44 * r.uniform(.8, 1) * CM.nylon(f(note), ln * beat * 1.6, r), t0 + bt * beat + hz())
        t0 += nb * 4 * beat
    return CL.finish(M.reverb(M.lp(out[:n], 2800, 2), r.uniform(1.8, 2.4), .24), n)


def night_song(i):
    """Late-night keys: rhodes chords held over a pad, a slow vibraphone tune, no drums."""
    r = np.random.default_rng(5000 + i); key = int(r.choice([58, 60, 63, 65, 56, 61, 53, 55])); bpm = r.uniform(56, 66); beat = 60 / bpm; bars, pa, pb = CL.plan(r, True)
    n = int(len(bars) * 4 * beat * SR) + SR * 4; out = np.zeros(n + SR * 6); padb = np.zeros(n + SR * 6); hits = [[0, 2.5], [0, 1.5, 3], [0, 3]][i % 3]
    rh = [[0, 2], [1, 3], [0, 1.5, 2.5], [2], [0, 3], [.5, 2]]; tA = CL.tune(r, key, pa, CL.phrase(r, rh, rest=.3), 4, 67, 86); tB = CL.tune(r, key, pb, CL.phrase(r, rh, rest=.4), 4, 70, 89)
    for k, (sec, d) in enumerate(bars):
        t = k * 4 * beat; tones = CL.voice(CL.chord(key, d, True), 53, 65); pd = CL.voice(CL.chord(key, d), 48, 60); b = CL.low(CL.deg(key, d), 36)
        if sec == 'end': [A(out, .18 * M.rhodes(f(x), 6), t + .03 * q) for q, x in enumerate(tones)]; A(padb, .4 * M.pad([f(x) for x in pd], 6, 700), t); break
        A(padb, .42 * M.pad([f(x) for x in pd], 4 * beat * 1.2, 700), t - .3); nb = int(4 * beat * SR); tt = np.arange(nb) / SR; A(out, .12 * np.sin(2 * np.pi * f(b) * tt) * M.env(nb, .06, .9), t)
        for h in hits:
            for q, x in enumerate(tones): A(out, .15 * (1.0 if h == 0 else .7) * M.rhodes(f(x), beat * 2.4), t + h * beat + q * .012)
    t0 = 0.0; seen = 0
    for sec in CL.FORM:
        nb = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(out, .2 * r.uniform(.8, 1) * CL.vibes(f(note), ln * beat * 1.6), t0 + bt * beat)
        t0 += nb * 4 * beat
    return CL.finish(M.reverb(out[:n], 3.0, .32) + M.reverb(padb[:n], 2.5, .25) * .9, n)


def chip_song(i):
    import music_long as ML
    return ML.song(i % 24).astype(np.float32) * .62


PALETTES = {'felt': CL.starter_song, 'trio': CL.main_song, 'musicbox': CL.dessert_song, 'guitar': guitar_song, 'night': night_song, 'chip': chip_song}


def fill(mm, palette, a, b, base=0, gap=2.0, gain=1.0):
    """Write songs base, base+1, ... of this palette into mm[a:b] (sample indices), one after another; the last one fades at b."""
    pos = a; i = base; info = []
    while pos < b - 8 * SR:
        s = PALETTES[palette](i); e = min(b, pos + len(s)); seg = s[:e - pos].copy()
        if e == b: k = min(len(seg), 4 * SR); seg[-k:] *= np.linspace(1, 0, k, dtype=np.float32)[:, None]
        mm[pos:e] += seg * gain; info.append((palette, i, round(len(s) / SR))); pos = e + int(gap * SR); i += 1
    return info


def describe(palette, i):
    """Numbers to judge a song without hearing it: length, peak, RMS and where the energy sits."""
    s = PALETTES[palette](i); m = s.mean(1); w = min(len(m) - SR * 20, SR * 16); sp = np.abs(np.fft.rfft(m[SR * 20:SR * 20 + w] * np.hanning(w))) ** 2; fr = np.fft.rfftfreq(w, 1 / SR)
    e = np.array([sp[(fr >= lo) & (fr < hi)].sum() for lo, hi in ((20, 150), (150, 500), (500, 2000), (2000, 6000), (6000, 16000))])
    return dict(palette=palette, song=i, seconds=round(len(s) / SR, 1), peak=round(float(np.abs(s).max()), 3), rms_db=round(float(20 * np.log10(np.sqrt((s ** 2).mean()))), 1), bands_db=[float(x) for x in np.round(10 * np.log10(e / e.sum() + 1e-12), 1)])


if __name__ == '__main__':
    import sys, time
    for p in (sys.argv[1:] or ['guitar', 'night']):
        for i in range(2):
            t = time.time(); print(describe(p, i), f'synth {time.time() - t:.1f}s', flush=True)
