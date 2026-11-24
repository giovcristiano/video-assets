"""Hour-long music for each course: every song is newly generated (own key, tempo, chords, tune) inside that course's palette.
starter = felt piano alone; main = rhodes / bass / brushes with a lead; dessert = music box over pads."""
import numpy as np
import music as M
import course_music as CM

SR = M.SR; f = M.mtof; A = CM.A
MAJ = [0, 2, 4, 5, 7, 9, 11]
PROG_A = [[0, 5, 3, 4], [0, 2, 3, 4], [0, 4, 5, 3], [0, 3, 5, 4], [3, 0, 1, 4], [0, 5, 1, 4], [5, 3, 0, 4]]
PROG_B = [[3, 4, 2, 5], [1, 4, 0, 0], [5, 2, 3, 4], [3, 0, 1, 4]]
FORM = ['intro', 'A', 'A', 'B', 'A', 'B', 'A', 'outro']


def deg(key, d): return key + MAJ[d % 7] + 12 * (d // 7)


def chord(key, d, seventh=False): return [deg(key, d + k) for k in ((0, 2, 4, 6) if seventh else (0, 2, 4))]


def voice(tones, lo, hi): return sorted(lo + (t - lo) % 12 for t in tones if True)


def low(note, lo=36): return lo + (note - lo) % 12


def penta(key, lo, hi): return [n for n in range(lo, hi) if (n - key) % 12 in (0, 2, 4, 7, 9)]


def phrase(r, rhythms, bars=4, rest=.2):
    """A 4-bar tune as (bar, beat, step) with steps on a pentatonic ladder; the caller snaps bar-starts to the chord."""
    ev = []
    for b in range(bars):
        if b and r.random() < rest: continue
        for bt in rhythms[r.integers(len(rhythms))]: ev.append((b, bt, int(r.choice([-2, -1, -1, 0, 1, 1, 2]))))
    return ev


def tune(r, key, chords, ph, beats, lo, hi, vary=0.0):
    """Turn a phrase into notes over 8 bars (the phrase twice, second time resolving). Returns [(time_in_beats, midi, length_in_beats)]."""
    lad = penta(key, lo, hi); j = len(lad) // 2; out = []
    for rep in range(2):
        last_bar = -1
        for b, bt, st in ph:
            bar = rep * 4 + b; pcs = {t % 12 for t in chord(key, chords[bar % len(chords)])}
            if vary and r.random() < vary: st += int(r.choice([-1, 1]))
            j = int(np.clip(j + st, 1, len(lad) - 2))
            if bar != last_bar:   # first note of a bar lands on a chord tone
                j = min(range(len(lad)), key=lambda k: (abs(k - j) + (0 if lad[k] % 12 in pcs else 9)))
            last_bar = bar; out.append([bar * beats + bt, lad[j], 1.0])
        if rep == 1 and out:   # resolve to the tonic or its third
            out[-1][1] = min((n for n in lad if (n - key) % 12 in (0, 4)), key=lambda n: abs(n - out[-1][1]))
    out.sort(key=lambda e: e[0])
    for a, b in zip(out, out[1:]): a[2] = min(2.6, max(.4, b[0] - a[0]))
    if out: out[-1][2] = 2.6
    return out


def plan(r, seventh=False):
    """Bars for a whole song: [(section, chord degrees for the bar)], plus which sections exist."""
    pa = PROG_A[r.integers(len(PROG_A))]; pb = PROG_B[r.integers(len(PROG_B))]; bars = []
    for sec in FORM:
        prog = pb if sec == 'B' else pa; n = 4 if sec in ('intro', 'outro') else 8
        for k in range(n): bars.append((sec, prog[k % 4]))
    bars.append(('end', 0)); return bars, pa, pb


def finish(st, n):
    st = CM.norm(st[:n]); k = int(1.2 * SR); st[:k] *= np.linspace(0, 1, k, dtype=np.float32)[:, None]; k = int(2.5 * SR); st[-k:] *= np.linspace(1, 0, k, dtype=np.float32)[:, None]; return st


def vibes(freq, dur):
    n = int(dur * SR); t = np.arange(n) / SR; x = np.sin(2 * np.pi * freq * t) * np.exp(-t / 1.2) + .22 * np.sin(2 * np.pi * 4 * freq * t) * np.exp(-t / .3); return x * (1 + .22 * np.sin(2 * np.pi * 5.2 * t)) * M.env(n, .003, .2)


# ------------------------------------------------------------------ starter: felt piano alone
def starter_song(i):
    r = np.random.default_rng(1000 + i); key = int(r.choice([60, 65, 62, 67, 58, 63, 55, 57])); ballad = i % 3 == 2; beats = 4 if ballad else 3; bpm = r.uniform(56, 64) if ballad else r.uniform(60, 72); beat = 60 / bpm; bars, pa, pb = plan(r)
    n = int(len(bars) * beats * beat * SR) + SR * 3; out = np.zeros(n + SR * 4); br = r.uniform(.55, 1.0); hz = lambda: r.uniform(-.009, .009)
    rh = [[0, 2], [0, 1.5, 2], [0, 1, 2], [0], [0, 2.5], [1, 2]] if not ballad else [[0, 2], [0, 1.5, 3], [0, 2, 3], [0, 1, 2, 3], [0], [1, 2.5]]
    tA = tune(r, key, pa, phrase(r, rh), beats, 64, 84); tB = tune(r, key, pb, phrase(r, rh, rest=.3), beats, 67, 86); bi = 0; seen = 0
    for k, (sec, d) in enumerate(bars):
        t = k * beats * beat; tones = voice(chord(key, d), 53, 65); b = low(deg(key, d), 38)
        if sec == 'end': A(out, .5 * CM.felt(f(b), 5, .8), t); [A(out, .2 * CM.felt(f(x), 5, .6), t + .02 * q) for q, x in enumerate(tones)]; break
        A(out, .36 * CM.felt(f(b), beats * beat * 1.1, .8), t + hz())
        if ballad:
            for q, x in enumerate([tones[0], tones[1], tones[2], tones[1], tones[0] + 12, tones[1], tones[2]]): A(out, .15 * CM.felt(f(x), beat * 1.4, .55), t + (q + 1) * beat / 2 + hz())
        else:
            A(out, .2 * CM.felt(f(tones[0]), beat * 1.6, .6), t + beat + hz()); A(out, .19 * CM.felt(f(tones[1]), beat * 1.6, .6), t + beat + hz() + .012); A(out, .19 * CM.felt(f(tones[2]), beat * 1.4, .6), t + 2 * beat + hz()); A(out, .17 * CM.felt(f(tones[1]), beat * 1.2, .5), t + 2 * beat + hz() + .014)
    t0 = 0.0
    for sec in FORM:
        nb = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(out, .4 * r.uniform(.8, 1) * CM.felt(f(note), ln * beat * 1.5, br), t0 + bt * beat + hz())
        t0 += nb * beats * beat
    return finish(M.reverb(out[:n], r.uniform(2.8, 3.6), .34, width=.1), n)   # width .1: solo piano is sparse, and at the default .45 its tail sat up to 5 dB louder in one ear (library hour 1)


# ------------------------------------------------------------------ main: rhodes, bass, brushes, a lead
COMP = [[(0, 1.9, 1.0), (1.5, 1.6, .7), (3, .9, .5)], [(0, 1.4, 1.0), (2.5, 1.4, .7)], [(.5, 1.2, .8), (2, 1.8, 1.0), (3.5, .5, .5)]]


def main_song(i):
    r = np.random.default_rng(2000 + i); key = int(r.choice([60, 65, 58, 63, 67, 53, 56, 62])); bpm = r.uniform(74, 88); beat = 60 / bpm; swv = r.uniform(.6, .66); sw = lambda b: (int(b) + (swv if b % 1 else 0)) * beat; bars, pa, pb = plan(r, True)
    n = int(len(bars) * 4 * beat * SR) + SR * 3; out = np.zeros(n + SR * 4); dr = np.zeros(n + SR * 4); comp = COMP[i % 3]; leadk = i % 3
    lead = (lambda fr, ln: .34 * CM.nylon(fr, ln, r)) if leadk == 0 else ((lambda fr, ln: .2 * M.rhodes(fr, ln)) if leadk == 1 else (lambda fr, ln: .2 * vibes(fr, ln)))
    rh = [[1, 1.5, 2.5, 3.5], [.5, 1.5, 3], [1, 2, 2.5, 3.5], [0, 1.5, 2], [2, 3, 3.5], [.5, 2.5]]; tA = tune(r, key, pa, phrase(r, rh, rest=.3), 4, 62, 81); tB = tune(r, key, pb, phrase(r, rh, rest=.35), 4, 65, 84)
    for k, (sec, d) in enumerate(bars):
        t = k * 4 * beat; tones = voice(chord(key, d, True), 52, 64); b = low(deg(key, d), 36); nb = low(deg(key, bars[k + 1][1]), 36) if k + 1 < len(bars) else b
        if sec == 'end': [A(out, .17 * M.rhodes(f(x), 5), t + .02 * q) for q, x in enumerate(tones)]; A(out, .2 * CM.bass(f(b), 3), t); break
        for hit, ln, g in comp:
            for q, x in enumerate(tones): A(out, .16 * g * M.rhodes(f(x), ln * beat), t + sw(hit) + q * .006)
        A(out, .2 * CM.bass(f(b), beat * 1.7), t); A(out, .16 * CM.bass(f(b + (7 if r.random() < .7 else 4)), beat * 1.4), t + 2 * beat); A(out, .13 * CM.bass(f(nb + (1 if nb < b else -1)), beat * .6), t + sw(3.5))
        if sec != 'intro':
            for bt in (1, 3): A(dr, .085 * CM.brush(.34, r), t + bt * beat - .05)
            for bt in (0, .5, 1, 1.5, 2, 2.5, 3, 3.5): A(dr, .024 * (1.4 if bt % 1 == 0 else .9) * CM.brush(.07, r), t + sw(bt))
            A(dr, .1 * M.kick(.5), t); A(dr, .07 * M.kick(.4), t + sw(2.5))
    t0 = 0.0; seen = 0
    for sec in FORM:
        nb = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(out, r.uniform(.8, 1) * lead(f(note), ln * beat * 1.3), t0 + sw(bt))
        t0 += nb * 4 * beat
    return finish(M.reverb(out[:n], 1.8, .2) + M.reverb(dr[:n], .7, .1), n)


# ------------------------------------------------------------------ dessert: music box over pads
PATS = [[0, 1, 2, 1, 3, 1, 0, None], [0, 2, 1, 2, 0, 2, 1, None], [2, 1, 0, 1, 2, None, 1, None], [0, None, 1, 2, None, 1, 0, None]]


def dessert_song(i):
    r = np.random.default_rng(3000 + i); key = int(r.choice([57, 60, 62, 65, 55, 64, 58, 53])); bpm = r.uniform(52, 62); beat = 60 / bpm; bars, pa, pb = plan(r, True); pat = PATS[i % 4]
    n = int(len(bars) * 4 * beat * SR) + SR * 4; out = np.zeros(n + SR * 6); padb = np.zeros(n + SR * 6)
    rh = [[0, 2], [0], [0, 1, 2], [2, 3], [0, 3], [1, 2]]; tA = tune(r, key, pa, phrase(r, rh, rest=.25), 4, 76, 94); tB = tune(r, key, pb, phrase(r, rh, rest=.35), 4, 74, 91)
    for k, (sec, d) in enumerate(bars):
        t = k * 4 * beat; pd = voice(chord(key, d, True), 55, 67); tn = voice(chord(key, d, True), 69, 81); b = low(deg(key, d), 33)
        if sec == 'end': A(padb, .5 * M.pad([f(x) for x in pd], 6, 850), t); A(out, .3 * CM.mbox(f(tn[0] + 12), 3), t); break
        A(padb, .5 * M.pad([f(x) for x in pd], 4 * beat * 1.25, 850), t - .4); nb = int(4 * beat * 1.05 * SR); tt = np.arange(nb) / SR; A(out, .13 * np.sin(2 * np.pi * f(b + 12) * tt) * M.env(nb, .08, .8), t)
        for q, p in enumerate(pat):
            if p is None or (sec in ('A', 'B') and q % 2 == 0 and r.random() < .35): continue
            A(out, (.2 if sec in ('A', 'B') else .3) * r.uniform(.75, 1) * CM.mbox(f(tn[p % len(tn)]), 1.8), t + q * beat / 2 + r.uniform(-.006, .006))
    t0 = 0.0; seen = 0
    for sec in FORM:
        nb = 4 if sec in ('intro', 'outro') else 8
        if sec in ('A', 'B'):
            seen += sec == 'A'
            for bt, note, ln in (tA if sec == 'A' else tB):
                if sec == 'A' and seen > 1 and r.random() < .12: continue
                A(out, .34 * r.uniform(.8, 1) * CM.mbox(f(note), 2.4), t0 + bt * beat)
        t0 += nb * 4 * beat
    return finish(M.reverb(out[:n], 3.6, .4, width=.2) + M.reverb(padb[:n], 2.5, .25, width=.2) * .9, n)   # width .2: at .45 the bells read about 2.6 dB between ears, at .2 about 1.3


SONG = {'starter': starter_song, 'main': main_song, 'dessert': dessert_song}


def fill(mm, kind, a, b, gap=2.0, gain=1.0):
    """Write songs of this course into mm[a:b] (sample indices), one after another, the last one faded at b."""
    pos = a; i = 0; info = []
    while pos < b - 8 * SR:
        s = SONG[kind](i); e = min(b, pos + len(s)); seg = s[:e - pos].copy()
        if e == b: k = min(len(seg), 4 * SR); seg[-k:] *= np.linspace(1, 0, k, dtype=np.float32)[:, None]
        mm[pos:e] += seg * gain; info.append((kind, i, round(len(s) / SR))); pos = e + int(gap * SR); i += 1
    return info


if __name__ == '__main__':
    import time
    for kind in SONG:
        for i in range(3):
            t = time.time(); s = SONG[kind](i); m = s.mean(1); sp = np.abs(np.fft.rfft(m[SR * 20:SR * 36] * np.hanning(SR * 16))) ** 2; fr = np.fft.rfftfreq(SR * 16, 1 / SR); e = np.array([sp[(fr >= a) & (fr < b)].sum() for a, b in ((20, 150), (150, 500), (500, 2000), (2000, 6000))])
            print(kind, i, f'{len(s) / SR:6.1f}s  synth {time.time() - t:4.1f}s  peak {np.abs(s).max():.2f}  bands', np.round(10 * np.log10(e / e.sum()), 1))
