"""Three short original pieces with different instruments, one per course: felt piano waltz, rhodes trio, music box lullaby."""
import numpy as np
from scipy.signal import lfilter
import music as M

SR = M.SR
f = M.mtof
A = lambda buf, sig, start: M.add(buf, sig, max(0.0, start))


def norm(st, db=-21.0):
    st = np.asarray(st, np.float64); return (st / (np.sqrt((st ** 2).mean()) + 1e-12) * 10 ** (db / 20)).astype(np.float32)


def felt(freq, dur, vel=1.0):   # soft felt piano: piano partials with the top rolled off
    x = M.piano(freq, dur); return M.lp(x, 1500 + 900 * vel, 2) * vel


def bass(freq, dur):            # upright bass: plucked, round
    n = int(dur * SR); t = np.arange(n) / SR; x = (np.sin(2 * np.pi * freq * t) + .45 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t / .25) + .15 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t / .12)); return x * M.env(n, .006, .12, d=.55)


def nylon(freq, dur, r):        # nylon guitar, Karplus-Strong
    n = int(dur * SR); N = max(2, int(round(SR / freq))); ex = np.zeros(n); ex[:N] = M.lp(r.uniform(-1, 1, N + 64), 2600, 2)[64:]; a = np.zeros(N + 2); a[0] = 1; a[N] = -.4975; a[N + 1] = -.4975
    return lfilter([1], a, ex) * M.env(n, .002, .15)


def mbox(freq, dur):            # music box comb: a bright tine with fast-dying overtones
    n = int(dur * SR); t = np.arange(n) / SR; x = np.sin(2 * np.pi * freq * t) * np.exp(-t / .9) + .32 * np.sin(2 * np.pi * 2.76 * freq * t) * np.exp(-t / .22) + .12 * np.sin(2 * np.pi * 5.4 * freq * t) * np.exp(-t / .08); return x * M.env(n, .0015, .2)


def brush(dur, r, g=1.0):       # a brush stroke on a snare head
    n = int(dur * SR); t = np.arange(n) / SR; x = M.hp(M.lp(r.standard_normal(n), 5200, 2), 1400, 2) * np.sin(np.pi * np.minimum(1, t / dur)) ** 1.5; return x * g


def starter(dur, seed=1):
    """Felt piano alone, slow waltz in F."""
    r = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n + SR * 4); beat = 60 / 66; bar = 3 * beat
    ch = [(41, (57, 60, 64)), (45, (55, 60, 64)), (46, (57, 62, 65)), (48, (55, 60, 64)), (50, (57, 60, 65)), (46, (57, 62, 65)), (43, (58, 62, 65)), (48, (58, 64, 67))]
    mel = [[(0, 69), (1.5, 72), (2, 69)], [(0, 67), (2, 64)], [(0, 65), (1, 69), (2, 74)], [(0, 72), (2, 67)], [(0, 69), (1.5, 65), (2, 62)], [(0, 65), (1, 62), (2, 65)], [(0, 67), (1, 70), (2, 74)], [(0, 72), (1.5, 70), (2, 67)]]
    t = 0.0; i = 0
    while t < dur:
        b, tones = ch[i % 8]; hz = lambda: r.uniform(-.008, .008); A(out, .5 * felt(f(b), bar * 1.1, .8), t + hz())
        A(out, .22 * felt(f(tones[0]), beat * 1.6, .6), t + beat + hz()); A(out, .2 * felt(f(tones[1]), beat * 1.6, .6), t + beat + hz() + .012); A(out, .2 * felt(f(tones[2]), beat * 1.4, .6), t + 2 * beat + hz()); A(out, .18 * felt(f(tones[1]), beat * 1.2, .5), t + 2 * beat + hz() + .014)
        if (i // 8) % 2 == 0 or i % 2 == 0:
            for bt, note in mel[i % 8]: A(out, .42 * r.uniform(.8, 1) * felt(f(note), beat * 2.2, 1.0), t + bt * beat + hz())
        t += bar; i += 1
    return norm(M.reverb(out[:n], 3.2, .34))


def main(dur, seed=2):
    """Rhodes, upright bass, brushes and a little nylon guitar. Swung, in D minor."""
    r = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n + SR * 4); dr = np.zeros(n + SR * 4); beat = 60 / 80; bar = 4 * beat; sw = lambda b: (int(b) + (.64 if b % 1 else 0)) * beat
    ch = [(38, (53, 57, 60, 64)), (43, (53, 59, 64)), (36, (52, 55, 59, 62)), (45, (55, 60, 64)), (41, (52, 57, 60)), (46, (50, 53, 57, 62)), (40, (50, 55, 58)), (45, (55, 61, 64))]
    mel = {0: [(1, 69), (1.5, 72), (2.5, 74), (3.5, 69)], 2: [(.5, 67), (1.5, 64), (3, 67)], 4: [(1, 69), (2, 72), (2.5, 69), (3.5, 65)], 6: [(.5, 67), (2, 70), (3, 69)]}
    t = 0.0; i = 0
    while t < dur:
        b, tones = ch[i % 8]; nb = ch[(i + 1) % 8][0]
        for hit, ln, g in ((0, 1.9, 1.0), (1.5, 1.6, .7), (3, .9, .5)):
            for k, note in enumerate(tones): A(out, .17 * g * M.rhodes(f(note), ln * beat), t + sw(hit) + k * .006)
        A(out, .2 * bass(f(b), beat * 1.7), t); A(out, .16 * bass(f(b + 7), beat * 1.4), t + 2 * beat); A(out, .13 * bass(f(nb + (1 if nb < b else -1)), beat * .6), t + sw(3.5))
        for bt in (1, 3): A(dr, .085 * brush(.34, r), t + bt * beat - .05)
        for bt in (0, .5, 1, 1.5, 2, 2.5, 3, 3.5): A(dr, .024 * (1.4 if bt % 1 == 0 else .9) * brush(.07, r), t + sw(bt))
        A(dr, .1 * M.kick(.5), t); A(dr, .07 * M.kick(.4), t + sw(2.5))
        if i % 8 in mel and i >= 2:
            for bt, note in mel[i % 8]: A(out, .34 * nylon(f(note), beat * 2.2, r), t + sw(bt))
        t += bar; i += 1
    return norm(M.reverb(out[:n], 1.8, .2) + M.reverb(dr[:n], .7, .1))


def dessert(dur, seed=3):
    """Music box over a warm pad, very slow, in A."""
    r = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n + SR * 6); padb = np.zeros(n + SR * 6); beat = 60 / 58; bar = 4 * beat
    ch = [(33, (57, 61, 64, 68), (76, 81, 85, 80)), (30, (57, 61, 64), (73, 78, 81, 76)), (38, (57, 62, 66), (74, 78, 81, 85)), (40, (56, 59, 64), (71, 76, 80, 83)), (33, (57, 61, 64, 68), (76, 81, 85, 80)), (37, (56, 59, 64), (71, 76, 80, 73)), (38, (57, 62, 66), (74, 78, 81, 85)), (40, (57, 59, 64), (71, 76, 81, 83))]
    pat = [0, 1, 2, 1, 3, 1, 0, None]; t = 0.0; i = 0
    while t < dur:
        b, pd, tn = ch[i % 8]; A(padb, .5 * M.pad([f(x) for x in pd], bar * 1.25, 850), t - .4 if t > .4 else t); nb = int(bar * 1.05 * SR); tt = np.arange(nb) / SR; A(out, .13 * np.sin(2 * np.pi * f(b + 12) * tt) * M.env(nb, .08, .8), t)
        for k, p in enumerate(pat):
            if p is None or (i % 4 == 3 and k in (5, 6)): continue
            A(out, .3 * r.uniform(.75, 1) * mbox(f(tn[p]), 1.8), t + k * beat / 2 + r.uniform(-.006, .006))
        t += bar; i += 1
    return norm(M.reverb(out[:n], 3.6, .4) + M.reverb(padb[:n], 2.5, .25) * .9)


if __name__ == '__main__':
    for nm, fn in (('starter', starter), ('main', main), ('dessert', dessert)):
        x = fn(24.0); m = x.mean(1); sp = np.abs(np.fft.rfft(m[:SR * 16] * np.hanning(SR * 16))) ** 2; fr = np.fft.rfftfreq(SR * 16, 1 / SR); e = np.array([sp[(fr >= a) & (fr < b)].sum() for a, b in ((20, 150), (150, 500), (500, 2000), (2000, 6000), (6000, 16000))]); print(nm, x.shape, 'peak', round(float(np.abs(x).max()), 3), 'bands dB', np.round(10 * np.log10(e / e.sum()), 1))
