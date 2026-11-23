"""Soundtrack for the full film. The first three minutes are built by the same code, in the same order, as the approved cut;
part three (Trevor takes 3-7, music, soft effects) is added after it."""
import sys, json, math
import numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, '/home/claude/eco/engine')
import audio as A
import audio_t2 as T2

ROOT, SR = A.ROOT, A.SR
M3 = json.load(open(f'{ROOT}/vo3/marks3.json'))
DUR = M3['END']['cue']
NS = int(DUR * SR) + SR
A.NS = NS; A.DUR = DUR
T2.NS = NS                      # T2.DUR stays 180: its own sections and tail are unchanged
rng2 = np.random.default_rng(11)


def C(k, d=0.0): return M3[k]['cue'] + d
def S_(k, i, d=0.0): return M3[k]['sent'][i] + d
def E_(k, d=0.0): return M3[k]['cue'] + M3[k]['len'] + d


def db(a): return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)


def voice3():
    v = np.zeros(NS)
    ids = [k for k in M3 if k != 'END']
    target = 10 ** (-21 / 20)
    rep = []
    for take in (3, 4, 5, 6, 7):
        x = T2.load(f'{ROOT}/vo3/trevor/trevor_part{take}.mp3')
        nz = x[np.abs(x) > 1e-4]
        g = target / np.sqrt(np.mean(nz ** 2))
        rep.append((take, round(db(nz), 1)))
        for k in ids:
            m = M3[k]
            if m['take'] != take:
                continue
            a = max(int((m['src0'] - 0.06) * SR), 0)
            b = min(int((m['src1'] + 0.16) * SR), len(x))
            seg = x[a:b] * g
            thr = 0.06 * np.max(np.abs(seg))
            on = int(np.argmax(np.abs(seg) > thr))
            f = int(0.01 * SR)
            seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
            s = max(int(m['cue'] * SR) - on, 0)
            v[s:s + len(seg)] += seg
    print('take levels before matching (dBFS):', rep)
    return v


P1 = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
P2 = [[53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64]]
P3 = [[50, 53, 57], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
P4 = [[57, 60, 64], [52, 55, 59], [53, 57, 60], [55, 59, 62]]


def music3():
    tr = A.Track()
    beat = 60 / 66
    bar = beat * 4
    secs = [(178.0, C('y11', -0.4), P3, 0), (C('y11', -0.4), C('y19', -0.5), P3, 1),
            (C('z01', -0.6), C('z12', -0.3), P1, 0), (C('z12', -0.3), E_('z16', 0.5), P2, 0),
            (C('r01', -0.5), E_('r06', 0.6), P3, 0),
            (C('w01', -0.5), E_('w08', 0.6), P2, 1),
            (C('a01', -0.5), S_('a13', 1, -0.45), P4, 0),
            (C('b01', -0.5), C('b08', -0.45), P3, 0), (C('b09', -0.3), C('b11', -0.45), P3, 0), (C('b12', -0.3), E_('b17', 0.6), P2, 1),
            (C('c01', -0.5), E_('c09', 0.6), P4, 1),
            (C('d01', -0.5), C('d11', -0.5), P1, 1)]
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
                    tr.add(A.lp(A.tone(A.midi(ch[idx] + octv), 2.4, 'piano'), 2200), tt_, 0.17 * (0.85 + 0.3 * rng2.random()), pan=0.25 * math.sin(k + b))
            if hi and k % 2 == 1:
                tr.add(A.lp(A.tone(A.midi(ch[2] + 12), 2.6, 'piano'), 2600), t + 1.5 * beat, 0.09, pan=-0.2)
            t += bar
            k += 1
    chords = [(E_('y19', 0.25), 0.9, 0), (S_('a13', 1, 0.05), 0.9, 0), (E_('b08', 0.3), 0.6, 0), (E_('b11', 0.3), 0.6, 0), (E_('d11', 0.3), 1.0, 1), (E_('d11', 2.6), 0.6, 1),
              (E_('z16', 0.5), 0.5, 0), (E_('r06', 0.5), 0.5, 0), (E_('w08', 0.5), 0.5, 0), (E_('b17', 0.5), 0.5, 0), (E_('c09', 0.5), 0.5, 0)]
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
    for cut in (C('y19', -0.45), S_('a13', 1, -0.4), C('b08', -0.4), C('b11', -0.4), C('d11', -0.45)):   # cut dead before the biggest lines
        env[(tt_ > cut) & (tt_ < cut + 0.42)] = 0
    for a, b in ((C('b08', 0.0), E_('b08', 0.2)), (C('b11', 0.0), E_('b11', 0.2)), (C('d11', -0.05), E_('d11', 0.25))):  # the quotes and the last line stand alone
        env[(tt_ > a) & (tt_ < b)] = 0
    tr.L *= env; tr.R *= env
    return tr


def noise(d, f0, f1, shape='hump'):
    n = int(d * SR)
    x = A.bp(rng2.standard_normal(n), f0, f1)
    t = np.linspace(0, 1, n)
    return x * (np.sin(np.pi * t) ** 1.5 if shape == 'hump' else np.exp(-t * 6))


def sfx3():
    f = A.Track()

    def land(t, g=0.16):
        f.add(A.tone(92, 0.5, 'bass') + 0.4 * A.lp(A.tone(A.midi(69), 0.5, 'piano'), 1500), t, g)

    def roll(t0, t1, g=0.032):
        d = t1 - t0
        n = max(int(d / 0.045), 3)
        for i in range(n):
            u = i / max(n - 1, 1)
            f.add(A.lp(A.tone(1500 + 300 * rng2.random(), 0.04, 'x'), 3000), t0 + d * (1 - (1 - u) ** 1.8), g * (0.6 + 0.4 * rng2.random()), pan=0.2 * math.sin(i))
        land(t1)

    def marker(t, d=0.8, g=0.05):
        f.add(noise(d, 1800, 5200), t, g, pan=-0.15)

    def paper(t, g=0.06):
        f.add(noise(0.32, 500, 3200, 'decay'), t, g)
        f.add(noise(0.12, 2500, 6000, 'decay'), t + 0.05, g * 0.5)

    def lift(t, note=76, g=0.05):
        f.add(A.lp(A.tone(A.midi(note), 0.5, 'pluck'), 2400), t, g)

    rolls = [(C('y04', 1.0), S_('y04', 1, 1.2)), (S_('y07', 1, 0.0), S_('y07', 1, 0.9)), (C('y09', 0.6), C('y09', 1.5)), (C('y17', 1.7), C('y17', 2.8)),
             (C('z02', 0.5), C('z02', 2.2)), (C('z04', 1.6), C('z04', 3.0)), (S_('z04', 1, 1.3), S_('z04', 1, 2.3)), (C('z06', 0.6), C('z06', 1.6)),
             (C('z15', 1.8), C('z15', 2.9)), (C('r02', 3.7), C('r02', 5.2)), (C('r03', 0.3), C('r03', 1.2)), (C('w03', 2.0), C('w03', 3.0)),
             (C('w06b', 1.1), C('w06b', 2.3)), (C('a03', 0.6), C('a03', 1.4)), (S_('a04', 1, 1.0), S_('a04', 1, 1.8)), (S_('a13', 1, 0.3), S_('a13', 1, 0.9)),
             (C('b04', 1.3), C('b04', 2.2)), (C('b04', 2.9), C('b04', 3.8)), (C('b06', 1.1), C('b06', 1.9)), (C('b12', 3.7), C('b12', 4.2)),
             (C('b15', 1.9), C('b15', 2.9)), (C('c06', 0.2), C('c06', 1.5)), (C('c08', 2.4), C('c08', 3.6)), (C('d03', 0.05), C('d03', 0.9)),
             (S_('d03', 1, 0.3), S_('d03', 1, 1.0)), (C('d09', 1.9), C('d09', 3.0))]
    for a, b in rolls:
        roll(a, b)
    for t in (S_('y11', 1, 0.0), S_('w06', 1, 0.6), S_('b14', 1, 0.35), C('c04', 0.0)):
        land(t, 0.13)
    marker(S_('r05', 1, 1.2)); marker(C('b08', 0.3)); marker(C('b11', 1.6)); paper(C('z12', -0.2)); marker(C('z14', 0.5))
    # drawings
    for t, n in ((S_('y13', 1, 0.5), 69), (C('z05', 2.4), 69), (S_('z05', 1, 0.9), 72), (C('d05', 0.6), 69), (C('d05', 1.0), 72), (C('z03', 1.0), 74), (C('z03b', 0.4), 71)):
        lift(t, n)
    for k in range(3):
        lift(C('z08', 2.2) + 0.08 * k, 72 + 2 * k, 0.04)
    for k in range(14):
        lift(C('z09', 1.6) + 0.07 * k, 67 + k, 0.028)
    for i, n in ((1, 72), (2, 74), (3, 76)):
        lift(S_('a07', i, 0.0), n)
    for i, t in enumerate([C('c02', -0.2), S_('c02', 0, 0.75), S_('c02', 1, 0.2), S_('c02', 1, 0.3), S_('c02', 1, 0.4), S_('c02', 2, 0.15), S_('c02', 2, 0.25), S_('c02', 2, 0.35), S_('c02', 2, 0.45)]):
        lift(t, 64 + (i % 4) * 3, 0.035)
    lift(C('d07', -0.2), 64, 0.04)
    for n in range(8):
        lift(C('d08', 0.35) + 0.05 * n, 64 + (n % 4) * 3, 0.03)
    A.reverb(f, 0.12, 0.7)
    return f


def build():
    # ---- the first three minutes, exactly as before
    v1 = T2.voice([f'{ROOT}/vo3/trevor/trevor_part1.mp3', f'{ROOT}/vo3/trevor/trevor_part2.mp3'])
    nz = v1[np.abs(v1) > 1e-4]
    v1 = v1 * (10 ** (-21 / 20) / np.sqrt(np.mean(nz ** 2)))
    m1, f1 = T2.music(), T2.sfx()
    act = np.abs(m1.L) > 1e-5
    mg = 10 ** ((-36 - db(m1.L[act])) / 20)
    # ---- part three
    v3 = voice3()
    m3, f3 = music3(), sfx3()
    v = np.tanh((v1 + v3) * 1.4) / 1.4
    mL, mR = (m1.L + m3.L) * mg, (m1.R + m3.R) * mg
    env = A.lp(np.abs(v), 5)
    env = np.clip(env / (np.max(env) + 1e-9) * 3, 0, 1)
    duck = 1 - 0.25 * env
    L = v + mL * duck + f1.L + f3.L
    R = v + mR * duck + f1.R + f3.R
    x = np.stack([L, R], 1)[:int(DUR * SR)]
    fo = int(1.8 * SR)
    x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    x = np.clip(x, -0.97, 0.97)
    out = f'{ROOT}/out/t3_mix_trevor.wav'
    sf.write(out, x, SR)
    print(out, 'peak', round(float(np.max(np.abs(x))), 2), 'len', round(len(x) / SR, 2))


if __name__ == '__main__':
    build()
