"""Soundtrack for the 20-minute cut.
The approved mix (out/t3_mix_trevor.wav) is kept sample for sample up to 590.0 s, and its ending (the verdict) is moved,
untouched, to the new end. Only the nine new chapters are built here (Trevor takes 8-16, music, soft effects), in a
window that starts at OFF seconds, then joined to the approved audio with two short crossfades inside ringing chords."""
import sys, json, math
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/claude/eco/engine')
import audio as A
import audio_t2 as T2
from script4 import S4

ROOT, SR = A.ROOT, A.SR
M = json.load(open(f'{ROOT}/vo4/marks4.json'))
SHIFT = M['_shift']['cue']                 # how far the verdict moved
END = M['END']['cue']
OFF = 560.0
OLD = f'{ROOT}/out/t3_mix_trevor.wav'
rng4 = np.random.default_rng(23)


def C(k, d=0.0): return M[k]['cue'] + d - OFF
def S_(k, i, d=0.0): return M[k]['sent'][i] + d - OFF
def E_(k, d=0.0): return M[k]['cue'] + M[k]['len'] + d - OFF
def db(a): return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)


def music_gain():
    """the gain the approved mix gave its music: found from the first three minutes' music, as before"""
    A.NS = T2.NS = int(180 * SR) + SR
    m1 = T2.music()
    act = np.abs(m1.L) > 1e-5
    return 10 ** ((-36 - db(m1.L[act])) / 20)


def voice4(NS):
    v = np.zeros(NS)
    ids = [k for k, _ in S4]
    target = 10 ** (-21 / 20)
    rep = []
    for take in range(8, 17):
        x = T2.load(f'{ROOT}/vo4/trevor/trevor_part{take}.mp3')
        nz = x[np.abs(x) > 1e-4]
        g = target / np.sqrt(np.mean(nz ** 2))
        rep.append((take, round(db(nz), 1)))
        for k in ids:
            m = M[k]
            if m['take'] != take:
                continue
            a = max(int((m['src0'] - 0.06) * SR), 0)
            b = min(int((m['src1'] + 0.16) * SR), len(x))
            seg = x[a:b] * g
            thr = 0.06 * np.max(np.abs(seg))
            on = int(np.argmax(np.abs(seg) > thr))
            f = int(0.01 * SR)
            seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
            s = max(int((m['cue'] - OFF) * SR) - on, 0)
            v[s:s + len(seg)] += seg
    print('take levels before matching (dBFS):', rep)
    return v


P1 = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
P2 = [[53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64]]
P3 = [[50, 53, 57], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
P4 = [[57, 60, 64], [52, 55, 59], [53, 57, 60], [55, 59, 62]]


def music4(NS):
    tr = A.Track()
    beat = 60 / 66
    bar = beat * 4
    secs = [(C('e01', -0.5), E_('e11', 0.6), P1, 0),
            (C('f01', -0.5), E_('f12', 0.6), P3, 0),
            (C('g01', -0.5), E_('g12', 0.6), P2, 0),
            (C('h01', -0.5), E_('h11', 0.6), P4, 0),
            (C('i01', -0.5), E_('i15', 0.6), P3, 1),
            (C('j01', -0.5), E_('j11', 0.6), P1, 1),
            (C('k01', -0.5), C('k06', -0.45), P4, 0), (C('k07', -0.3), E_('k12', 0.6), P2, 1),
            (C('l01', -0.5), C('l02', -0.4), P3, 0), (C('l04', -0.3), E_('l11', 0.6), P3, 0),      # no music under the outbreak
            (C('m01', -0.5), E_('m07', 0.6), P4, 1)]
    pat = [(0, 0, -12), (1, 1, 0), (2, 2, 0), (3, 1, 0), (2.5, 0, 12)]
    for s0, s1, prog, hi in secs:
        t, k = s0, 0
        while t < s1 - 0.5:
            ch = prog[k % 4]
            for n in ch:
                tr.add(A.tone(A.midi(n - 12), bar * 1.1, 'pad'), t, 0.06)
            tr.add(A.tone(A.midi(ch[0] - 24), bar * 0.95, 'bass'), t, 0.22)
            for (b, idx, octv) in pat:
                tt_ = t + b * beat
                if tt_ < s1 - 0.3 and not (b == 2.5 and k % 2 == 0):
                    tr.add(A.lp(A.tone(A.midi(ch[idx] + octv), 2.4, 'piano'), 2200), tt_, 0.17 * (0.85 + 0.3 * rng4.random()), pan=0.25 * math.sin(k + b))
            if hi and k % 2 == 1:
                tr.add(A.lp(A.tone(A.midi(ch[2] + 12), 2.6, 'piano'), 2600), t + 1.5 * beat, 0.09, pan=-0.2)
            t += bar
            k += 1
    # the chord that closes each chapter (the first and the last are the ones the approved audio joins on)
    chords = [(E_(k, 0.5), 0.5, 0) for k in ('c09', 'e11', 'f12', 'g12', 'h11', 'i15', 'j11', 'k12', 'l11', 'm07')] + [(E_('k06', 0.3), 0.6, 0)]
    for th, g, top in chords:
        for n in (45, 52, 57, 60, 64) + ((69, 72) if top else ()):
            tr.add(A.lp(A.tone(A.midi(n), 4.2 if top else 3.2, 'piano'), 1800), th + 0.012 * (n - 45), 0.2 * g)
        for n in (45, 52, 57):
            tr.add(A.tone(A.midi(n), 4.4 if top else 3.4, 'pad'), th, 0.07 * g)
    A.reverb(tr, 0.3, 1.6)
    env = np.zeros(NS)
    tt_ = np.arange(NS) / SR
    wins = [(a, b) for a, b, _, _ in secs] + [(th - 0.05, th + (6.5 if top else 3.4)) for th, g, top in chords]
    for s0, s1 in wins:
        env = np.maximum(env, np.clip((tt_ - s0) / 0.5, 0, 1) * np.clip((s1 + 0.5 - tt_) / 0.9, 0, 1))
    cut = C('k06', -0.4)                                   # cut dead before the quote
    env[(tt_ > cut) & (tt_ < cut + 0.42)] = 0
    env[(tt_ > C('k06', 0.0)) & (tt_ < E_('k06', 0.2))] = 0   # the quote stands alone
    tr.L *= env; tr.R *= env
    return tr


def noise(d, f0, f1, shape='hump'):
    n = int(d * SR)
    x = A.bp(rng4.standard_normal(n), f0, f1)
    t = np.linspace(0, 1, n)
    return x * (np.sin(np.pi * t) ** 1.5 if shape == 'hump' else np.exp(-t * 6))


def sfx4():
    f = A.Track()

    def land(t, g=0.16):
        f.add(A.tone(92, 0.5, 'bass') + 0.4 * A.lp(A.tone(A.midi(69), 0.5, 'piano'), 1500), t, g)

    def roll(t0, t1, g=0.032):
        d = t1 - t0
        n = max(int(d / 0.045), 3)
        for i in range(n):
            u = i / max(n - 1, 1)
            f.add(A.lp(A.tone(1500 + 300 * rng4.random(), 0.04, 'x'), 3000), t0 + d * (1 - (1 - u) ** 1.8), g * (0.6 + 0.4 * rng4.random()), pan=0.2 * math.sin(i))
        land(t1)

    def marker(t, d=0.8, g=0.05):
        f.add(noise(d, 1800, 5200), t, g, pan=-0.15)

    def paper(t, g=0.06):
        f.add(noise(0.32, 500, 3200, 'decay'), t, g)
        f.add(noise(0.12, 2500, 6000, 'decay'), t + 0.05, g * 0.5)

    def lift(t, note=76, g=0.05):
        f.add(A.lp(A.tone(A.midi(note), 0.5, 'pluck'), 2400), t, g)

    rolls = [(C('e03', 0.1), C('e03', 0.8)), (C('e03', 2.0), C('e03', 2.9)), (C('e10', 4.5), C('e10', 5.3)), (C('f01', 0.8), C('f01', 1.3)), (C('f07', 1.9), C('f07', 2.9)),
             (C('g04', 0.4), C('g04', 1.1)), (S_('g04', 1, 1.2), S_('g04', 1, 1.8)), (C('g06', 1.1), C('g06', 1.7)), (C('g10', 1.3), C('g10', 2.1)),
             (C('h02', 0.7), C('h02', 1.4)), (C('h05', 4.1), C('h05', 4.8)), (S_('h06', 1, 1.0), S_('h06', 1, 1.7)), (C('h07', 0.3), C('h07', 1.5)), (C('h08', 5.2), C('h08', 6.2)),
             (C('i03', 3.9), C('i03', 4.8)), (C('i04', 0.1), C('i04', 0.8)), (S_('i07', 1, 1.9), S_('i07', 1, 2.7)), (C('i09', 0.15), C('i09', 0.7)), (C('i09', 2.2), C('i09', 3.2)),
             (C('i09', 4.9), C('i09', 5.8)), (C('i11', 1.8), C('i11', 2.3)), (C('i13', 2.0), C('i13', 2.9)),
             (C('j03', 1.5), C('j03', 2.3)), (C('j05', 1.2), C('j05', 1.9)), (S_('j05', 1, 0.3), S_('j05', 1, 0.9)),
             (C('k01b', 4.8), C('k01b', 5.6)), (C('k04', 1.4), C('k04', 2.2)), (S_('k08', 1, 1.1), S_('k08', 1, 1.9)), (S_('k11', 1, 2.5), S_('k11', 1, 3.3)),
             (S_('l05', 1, 1.0), S_('l05', 1, 1.7)), (C('l07', 1.1), C('l07', 1.9)), (S_('l07', 1, 0.1), S_('l07', 1, 0.8))]
    for a, b in rolls:
        roll(a, b)
    for t in (C('f02', 1.2), C('f08', 1.2), C('g09', 0.7), C('h06', 1.7), S_('i12', 1, 1.1), C('j06', 0.3), C('j08', 1.0), C('l04', 1.7), C('l08', 5.3)):
        land(t, 0.13)
    for t in (C('f11', 0.6), C('g08', 1.2), C('i06', 3.5), C('k06', 3.7), C('m03', 1.4)):
        marker(t)
    for t in (C('f04', -0.25), C('f10', -0.25), C('g07', -0.25), C('m02', -0.4)):
        paper(t)
    # rows arriving on the cards
    rows = [S_('f04', 0, 1.0), S_('f04', 1, 0.3), S_('f04', 2, 0.3), S_('f04', 3, 0.4), C('f05', 1.0), C('f10', 0.5), S_('f10', 1, 0.4), S_('f10', 2, 0.8), C('f11', 0.3),
            S_('g07', 1, 0.1), S_('g07', 1, 1.5), S_('g07', 1, 2.4), C('g08', 0.9), C('m02', 0.2), C('m03', 0.4), C('m04', 0.4), C('m05', 0.6)]
    for i, t in enumerate(rows):
        lift(t, 67 + (i % 3) * 2, 0.03)
    # drawings
    for t, n in ((C('e04', 3.6), 74), (C('e06', 0.4), 67), (C('e08', 0.6), 71), (C('e11', 0.4), 69), (C('h11', 0.5), 69), (C('k07', 0.9), 69), (C('k07', 1.3), 72),
                 (C('j09', 0.6), 69), (C('j09', 1.0), 72), (S_('j10', 1, 0.3), 69), (S_('j10', 1, 0.6), 72), (C('k09', 0.5), 74), (S_('k09', 1, 0.2), 71)):
        lift(t, n)
    for k in range(7):
        lift(S_('g11', 1, 0.5) + 0.12 * k, 64 + k, 0.035)
    for k in range(5):
        lift(C('e04', -0.25) + 0.08 * k, 64 + 2 * k, 0.03)
    A.reverb(f, 0.12, 0.7)
    return f


def build():
    mg = music_gain()
    NS = int((E_('m07') + 9.0) * SR)
    A.NS = T2.NS = NS
    v = voice4(NS)
    m, f = music4(NS), sfx4()
    v = np.tanh(v * 1.4) / 1.4
    env = A.lp(np.abs(v), 5)
    env = np.clip(env / (np.max(env) + 1e-9) * 3, 0, 1)
    duck = 1 - 0.25 * env
    new = np.stack([v + m.L * mg * duck + f.L, v + m.R * mg * duck + f.R], 1)
    new = np.clip(new, -0.97, 0.97)
    del m, f, env, duck
    old, sr = sf.read(OLD)
    assert sr == SR
    n_end = int(round(END * SR))
    out = np.zeros((n_end, 2))
    # 1) the approved film, untouched, to 590.0 s; crossfade into the new chapters over 0.3 s (inside the chord after c09)
    j1 = int(590.0 * SR); xf = int(0.3 * SR)
    out[:j1] = old[:j1]
    ramp = np.linspace(0, 1, xf)[:, None]
    o = int(OFF * SR)
    out[j1:j1 + xf] = old[j1:j1 + xf] * (1 - ramp) + new[j1 - o:j1 - o + xf] * ramp
    # 2) the new chapters
    j2 = int(round((M['m07']['cue'] + M['m07']['len'] + 1.3) * SR))
    out[j1 + xf:j2] = new[j1 + xf - o:j2 - o]
    # 3) the approved ending, moved by SHIFT, joined inside the chord after the last new line
    sh = int(round(SHIFT * SR))
    out[j2:j2 + xf] = new[j2 - o:j2 - o + xf] * (1 - ramp) + old[j2 - sh:j2 - sh + xf] * ramp
    tail = old[j2 + xf - sh:]
    k = min(len(tail), n_end - (j2 + xf))
    out[j2 + xf:j2 + xf + k] = tail[:k]
    path = f'{ROOT}/out/t4_mix_trevor.wav'
    sf.write(path, out, SR)
    print(path, 'peak', round(float(np.max(np.abs(out))), 2), 'len', round(len(out) / SR, 3), 'old tail used', k / SR, 'of', len(tail) / SR)
    # checks
    print('identical to approved before 590 s:', bool(np.array_equal(out[:j1], old[:j1])))
    a = out[j2 + xf:j2 + xf + k]; b = old[j2 + xf - sh:j2 + xf - sh + k]
    print('ending identical to approved ending:', bool(np.array_equal(a, b)))


if __name__ == '__main__':
    build()
