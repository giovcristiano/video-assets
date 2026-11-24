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
  kalimba   kalimba ostinato and tune over a soft pad and sine bass, no drums   (here)
  harp      flowing harp arpeggios over a slow string pad and a low cello note (here)
  lofi      rhodes 7th chords with a slow wobble, soft kick, rim and brushed hats, round bass (here)
  folk      fingerpicked nylon guitar, a wooden flute on the tune, round upright bass, no drums, 70-84 bpm (here)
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
    '7-apple-pie-on-the-windowsill': [('guitar', 0)],
    '8-fish-and-chips-on-the-pier': [('night', 0)],
    '9-the-night-train-3h': [('kalimba', 0), ('harp', 0), ('lofi', 0)],                                   # one per hour
    '10-campfire-under-the-stars-5h': [('guitar', 100), ('kalimba', 100), ('harp', 100), ('felt', 100), ('musicbox', 100)],
    '11-the-library-at-night-7h': [('felt', 200), ('night', 100), ('harp', 200), ('lofi', 100), ('musicbox', 200), ('trio', 100), ('felt', 300)],
    '12-cinnamon-donuts-at-the-cider-farm': [('folk', 0)],
    '13-christmas-eve-by-the-tree': [('musicbox', 300)],
    '14-dumplings-on-the-rooftop-2h': [('lofi', 200), ('night', 200)],
    '15-pancakes-at-sunrise-3h': [('felt', 400), ('harp', 300), ('guitar', 200)],
    '16-the-tea-house-in-spring-4h': [('kalimba', 200), ('folk', 100), ('trio', 200), ('musicbox', 400)],
    # next free bases: felt 500, trio 300, musicbox 500, guitar 300, night 300, kalimba 300, harp 400, lofi 300, folk 200   (step by 100 per video)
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


def kalimba(freq, dur):
    """Kalimba tine: a round fundamental, a quick metallic overtone, a soft thumb click. Every partial under 6 kHz."""
    n = int(dur * SR); t = np.arange(n) / SR; x = np.sin(2 * np.pi * freq * t) * np.exp(-t / .95) + .1 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t / .3)
    if freq * 5.9 < 6000: x += .16 * np.sin(2 * np.pi * 5.9 * freq * t) * np.exp(-t / .06)
    return x * M.env(n, .002, .25)


def kalimba_song(i):
    """Kalimba ostinato on the chord, a kalimba tune above it, a warm pad and a sine bass. No drums. 84-98 bpm."""
    r = np.random.default_rng(6000 + i); key = int(r.choice([60, 62, 57, 64, 59, 55, 65, 61])); bpm = r.uniform(84, 98); beat = 60 / bpm; bars, pa, pb = CL.plan(r, True)
    n = int(len(bars) * 4 * beat * SR) + SR * 3; out = np.zeros(n + SR * 5); padb = np.zeros(n + SR * 5)
    OST = [[0, 2, 1, 3, 2, 1, 3, 2], [0, None, 2, 1, None, 3, 2, 1], [0, 1, 2, None, 3, 2, 1, None], [2, 0, None, 1, 3, None, 2, 1]]; ost = OST[i % 4]
    rh = [[0, 1.5, 3], [.5, 2, 2.5], [0, 1, 2, 3], [1.5, 3], [0, 2.5], [1, 2, 3.5]]; tA = CL.tune(r, key + 12, pa, CL.phrase(r, rh, rest=.3), 4, 72, 88); tB = CL.tune(r, key + 12, pb, CL.phrase(r, rh, rest=.35), 4, 74, 90)
    for k, (sec, d) in enumerate(bars):
        t = k * 4 * beat; tones = CL.voice(CL.chord(key, d, True), 60, 72); pd = CL.voice(CL.chord(key, d), 52, 64); b = CL.low(CL.deg(key, d), 38)
        if sec == 'end': [A(out, .2 * kalimba(f(x), 3), t + .04 * q) for q, x in enumerate(tones[:3])]; A(padb, .3 * M.pad([f(x) for x in pd], 5, 700), t); break
        A(padb, .3 * M.pad([f(x) for x in pd], 4 * beat * 1.15, 700), t - .2)
        nb = int(beat * 3.2 * SR); tt = np.arange(nb) / SR; bs = np.sin(2 * np.pi * f(b) * tt) * M.env(nb, .02, .5, d=1.4)
        if sec != 'intro': A(out, .2 * bs, t); A(out, .14 * bs, t + 2.5 * beat)
        for q, p in enumerate(ost):
            if p is None or (sec in ('A', 'B') and r.random() < .15): continue
            A(out, (.15 if sec in ('A', 'B') else .2) * r.uniform(.7, 1) * kalimba(f(tones[p % len(tones)]), 1.6), t + q * beat / 2 + r.uniform(-.008, .008))
    t0 = 0.0; seen = 0
    for sec in CL.FORM:
        nbars = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(out, .3 * r.uniform(.8, 1) * kalimba(f(note), 2.0), t0 + bt * beat)
        t0 += nbars * 4 * beat
    return CL.finish(M.reverb(out[:n], 2.0, .22, width=.2) + M.reverb(padb[:n], 2.6, .2, width=.25), n)   # sparse plucks: a narrower room keeps both ears level


def harp(freq, dur, r):
    """Concert harp: a plucked string built from its partials (each dies faster than the one below), slightly stretched like a real
    string, with a short bright attack. Additive, so it is cheap; nothing above 5.5 kHz."""
    n = int(dur * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for k in range(1, 9):
        fk = freq * k * (1 + .0003 * k * k)
        if fk > 5500: break
        x += (1 / k ** 1.3) * np.sin(2 * np.pi * fk * t + r.uniform(0, .3)) * np.exp(-t * (.55 + .42 * k ** 1.1))
    return x * M.env(n, .003, .3) * .8


def cello(freq, dur):
    n = int(dur * SR); t = np.arange(n) / SR; v = 1 + .004 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / .8)
    ph = 2 * np.pi * freq * np.cumsum(v) / SR; x = np.sin(ph) + .45 * np.sin(2 * ph) + .2 * np.sin(3 * ph) + .08 * np.sin(4 * ph); return M.lp(x, 1400, 2) * M.env(n, .5, .9)


def harp_song(i):
    """Harp arpeggios rising through each chord, a harp tune above, a slow string pad and a cello root. 58-70 bpm."""
    r = np.random.default_rng(7000 + i); key = int(r.choice([62, 57, 64, 60, 55, 65, 59, 63])); waltz = i % 2 == 1; beats = 3 if waltz else 4; bpm = r.uniform(60, 70) if waltz else r.uniform(58, 66); beat = 60 / bpm
    bars, pa, pb = CL.plan(r, True); n = int(len(bars) * beats * beat * SR) + SR * 4; out = np.zeros(n + SR * 6); padb = np.zeros(n + SR * 6); step = beat / 2; hz = lambda: r.uniform(-.007, .007)
    rh = [[0, 2], [0, 1.5], [0, 1, 2], [1, 2], [0], [.5, 2]] if waltz else [[0, 2], [0, 1.5, 3], [0, 2, 3], [1, 3], [0], [.5, 2.5]]
    tA = CL.tune(r, key + 12, pa, CL.phrase(r, rh, rest=.3), beats, 74, 91); tB = CL.tune(r, key + 12, pb, CL.phrase(r, rh, rest=.35), beats, 76, 93)
    for k, (sec, d) in enumerate(bars):
        t = k * beats * beat; ch = CL.chord(key, d, True); b = CL.low(CL.deg(key, d), 36); pd = CL.voice(CL.chord(key, d), 55, 67)
        arp = sorted(CL.voice(ch, 48, 60)) + sorted(CL.voice(ch, 60, 72)); arp = arp[:beats * 2]
        if sec == 'end': [A(out, .22 * harp(f(x), 5, r), t + .06 * q) for q, x in enumerate(arp[:6])]; A(padb, .25 * cello(f(b), 5), t); break
        A(padb, .24 * M.pad([f(x) for x in pd], beats * beat * 1.2, 900), t - .3); A(padb, .16 * cello(f(b), beats * beat * 1.05), t)
        for q, x in enumerate(arp if sec in ('intro', 'outro') or k % 2 == 0 else arp[::-1]):
            A(out, (.13 if sec in ('A', 'B') else .17) * r.uniform(.75, 1) * harp(f(x), 2.6, r), t + q * step + hz())
    t0 = 0.0; seen = 0
    for sec in CL.FORM:
        nbars = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(out, .3 * r.uniform(.8, 1) * harp(f(note), 3.0, r), t0 + bt * beat + hz())
        t0 += nbars * beats * beat
    return CL.finish(M.reverb(out[:n], 3.0, .3, width=.25) + M.reverb(padb[:n], 2.8, .26, width=.25) * .85, n)   # width .25: at .45 the plucks read up to 2.75 dB between ears, at .25 under 1.7


def rhodes_w(freq, dur, r):
    """Rhodes with a slow tape wobble (a few cents), for the lo-fi palette."""
    n = int(dur * SR); t = np.arange(n) / SR; v = 1 + .0016 * np.sin(2 * np.pi * .55 * t + r.uniform(0, 6.3)); ph = 2 * np.pi * freq * np.cumsum(v) / SR
    x = (np.sin(ph) + .3 * np.sin(2 * ph) * np.exp(-t / .4) + .1 * np.sin(3.01 * ph) * np.exp(-t / .15)) * (1 + .12 * np.sin(2 * np.pi * 4.2 * t)); return x * M.env(n, .006, .3, d=1.8)


def lofi_song(i):
    """Lo-fi: wobbly rhodes 7ths, a round bass, a soft kick, a rim on 2 and 4, very soft swung hats. 68-80 bpm. Drums stay in the centre."""
    r = np.random.default_rng(8000 + i); key = int(r.choice([58, 60, 63, 65, 56, 61, 62, 55])); bpm = r.uniform(68, 80); beat = 60 / bpm; swv = r.uniform(.6, .66); sw = lambda bb: (int(bb) + (swv if bb % 1 else 0)) * beat
    bars, pa, pb = CL.plan(r, True); n = int(len(bars) * 4 * beat * SR) + SR * 3; out = np.zeros(n + SR * 5); dr = np.zeros(n + SR * 5)
    hits = [[(0, 2.2), (2.5, 1.4)], [(0, 1.6), (1.5, 1.2), (3, .9)], [(.5, 1.8), (2.5, 1.6)]][i % 3]; leadk = i % 2
    lead = (lambda fr, ln: .32 * CM.nylon(fr, ln, r)) if leadk == 0 else (lambda fr, ln: .18 * CL.vibes(fr, ln))
    rh = [[1, 1.5, 2.5], [.5, 2, 3], [0, 1.5], [2, 3, 3.5], [.5, 2.5], [1, 2]]; tA = CL.tune(r, key, pa, CL.phrase(r, rh, rest=.35), 4, 64, 82); tB = CL.tune(r, key, pb, CL.phrase(r, rh, rest=.4), 4, 66, 84)
    kk = M.lp(M.kick(1.0), 2500, 2)
    for k, (sec, d) in enumerate(bars):
        t = k * 4 * beat; tones = CL.voice(CL.chord(key, d, True), 52, 64); b = CL.low(CL.deg(key, d), 36)
        if sec == 'end': [A(out, .15 * rhodes_w(f(x), 5, r), t + .02 * q) for q, x in enumerate(tones)]; A(out, .2 * CM.bass(f(b), 3), t); break
        for hit, ln in hits:
            for q, x in enumerate(tones): A(out, .14 * rhodes_w(f(x), ln * beat, r), t + sw(hit) + q * .008)
        A(out, .22 * CM.bass(f(b), beat * 1.8), t); A(out, .16 * CM.bass(f(b + 7 if b + 7 < 48 else b), beat * 1.2), t + sw(2.5))
        if sec != 'intro':
            A(dr, .2 * kk, t); A(dr, .14 * kk, t + sw(2.5)) if r.random() < .7 else None
            for bt in (1, 3):
                m = int(.12 * SR); tt = np.arange(m) / SR; rim = (np.sin(2 * np.pi * 410 * tt) * np.exp(-tt / .02) + .5 * M.lp(M.hp(r.standard_normal(m), 1200, 2), 4500, 2) * np.exp(-tt / .035)); A(dr, .07 * rim, t + bt * beat)
            for bt in (0, .5, 1, 1.5, 2, 2.5, 3, 3.5):
                A(dr, .012 * (1.3 if bt % 1 == 0 else .8) * CM.brush(.06, r), t + sw(bt))
    t0 = 0.0; seen = 0
    for sec in CL.FORM:
        nbars = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .15: continue
                A(out, r.uniform(.8, 1) * lead(f(note), ln * beat * 1.3), t0 + sw(bt))
        t0 += nbars * 4 * beat
    mix = M.reverb(M.lp(out[:n], 4200, 2), 1.6, .2) + M.reverb(M.lp(dr[:n], 6000, 2), .6, .08)
    return CL.finish(mix, n)


def chip_song(i):
    import music_long as ML
    return ML.song(i % 24).astype(np.float32) * .62


def flute(freq, dur, r):
    """Wooden flute: a soft-edged sine with a little 2nd and 3rd harmonic, a slow breathy swell (no noise, so no hiss), and a gentle vibrato
    that only comes in once the note has settled. Every partial under 6 kHz."""
    n = int(dur * SR); t = np.arange(n) / SR; vib = 1 + .0055 * np.sin(2 * np.pi * r.uniform(4.8, 5.4) * t + r.uniform(0, 6.3)) * np.clip((t - .22) / .45, 0, 1)
    ph = 2 * np.pi * freq * np.cumsum(vib) / SR; x = np.sin(ph) + .2 * np.sin(2 * ph) * np.exp(-t / 1.2) + .07 * np.sin(3 * ph) * np.exp(-t / .6)
    if freq * 4 < 6000: x += .025 * np.sin(4 * ph) * np.exp(-t / .3)
    sw = 1 + .12 * np.clip(t / max(.3, dur * .5), 0, 1)        # a slight swell through the note
    return x * sw * M.env(n, .07, .22) * .8


def folk_song(i):
    """Autumn folk: fingerpicked nylon guitar, a wooden flute singing the tune, a round upright bass on the downbeats. No drums. 70-84 bpm."""
    r = np.random.default_rng(9000 + i); key = int(r.choice([55, 57, 50, 52, 59, 53, 62, 60])); bpm = r.uniform(70, 84); beat = 60 / bpm; bars, pa, pb = CL.plan(r)
    n = int(len(bars) * 4 * beat * SR) + SR * 3; out = np.zeros(n + SR * 5); fl = np.zeros(n + SR * 5)
    pats = [[0, 1, 2, 1, 0, 2, 1, 2], [0, 2, 1, 2, 0, 1, 2, 1], [0, 1, 2, 0, 1, 2, 1, 0], [0, 2, 1, 0, 2, 1, 2, 1]]; pat = pats[i % 4]; hz = lambda: r.uniform(-.007, .007)
    rh = [[0, 2], [0, 3], [0, 1.5, 3], [1, 2.5], [0], [2, 3]]; tA = CL.tune(r, key + 12, pa, CL.phrase(r, rh, rest=.3), 4, 72, 88); tB = CL.tune(r, key + 12, pb, CL.phrase(r, rh, rest=.35), 4, 74, 89)
    for k, (sec, d) in enumerate(bars):
        t = k * 4 * beat; tones = CL.voice(CL.chord(key, d), 55, 67); b = CL.low(CL.deg(key, d), 36)
        if sec == 'end': A(out, .4 * CM.bass(f(b), 4), t); [A(out, .26 * CM.nylon(f(x), 5, r), t + .04 * (q + 1)) for q, x in enumerate(tones)]; break
        if sec != 'intro': A(out, .17 * CM.bass(f(b), beat * 1.8), t + hz()); A(out, .11 * CM.bass(f(b + 7 if b + 7 < 48 else b - 5), beat * 1.4), t + 2 * beat + hz())
        for q, p in enumerate(pat):
            if sec in ('A', 'B') and r.random() < .15: continue
            A(out, (.46 if q else .54) * r.uniform(.75, 1) * CM.nylon(f(tones[p]), beat * 1.6, r), t + q * beat / 2 + hz())
    t0 = 0.0; seen = 0
    for sec in CL.FORM:
        nb = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(fl, .13 * r.uniform(.85, 1) * flute(f(note), max(.5, ln * beat * 1.05), r), t0 + bt * beat + hz())
        t0 += nb * 4 * beat
    return CL.finish(M.reverb(M.lp(out[:n], 2800, 2), r.uniform(1.8, 2.3), .22, width=.25) + M.reverb(fl[:n], 2.4, .26, width=.15), n)   # narrow rooms: headphone rule


PALETTES = {'felt': CL.starter_song, 'trio': CL.main_song, 'musicbox': CL.dessert_song, 'guitar': guitar_song, 'night': night_song, 'chip': chip_song,
            'kalimba': kalimba_song, 'harp': harp_song, 'lofi': lofi_song, 'folk': folk_song}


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
