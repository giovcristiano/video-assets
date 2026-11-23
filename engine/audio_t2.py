"""Full-film soundtrack (3 min), Tycoon-style: Trevor on top, quiet piano bed ~15 dB under, soft sounds tied to screen events.
usage: audio_t2.py trevor_part1.mp3 trevor_part2.mp3"""
import sys, json, math
import numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, '/home/claude/eco/engine')
import audio as A

ROOT, SR = A.ROOT, A.SR
DUR = 180.0
A.DUR = DUR
A.NS = int(DUR * SR) + SR
NS = A.NS
MK = json.load(open(f'{ROOT}/vo3/marks.json'))
MK = {k: v for k, v in MK.items() if isinstance(v, dict) and 'part' in v}
rng = np.random.default_rng(5)


def load(path):
    import subprocess
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def voice(paths):
    v = np.zeros(NS)
    rep = []
    allk = list(MK)
    for part in (1, 2):
        x = load(paths[part - 1])
        w = int(0.02 * SR)
        env = np.sqrt(signal.fftconvolve(x ** 2, np.ones(w) / w, 'same') + 1e-12)
        seq = [k for k in MK if MK[k]['part'] == part]
        cuts = [max(0.0, MK[seq[0]]['src0'] - 0.06)]
        for a, b in zip(seq[:-1], seq[1:]):
            lo, hi = MK[a]['src1'] - 0.12, MK[b]['src0'] + 0.1
            i0, i1 = int(max(lo, 0) * SR), int(min(hi, len(x) / SR) * SR)
            cuts.append((i0 + int(np.argmin(env[i0:i1]))) / SR if i1 > i0 + 10 else (lo + hi) / 2)
        cuts.append(min(len(x) / SR, MK[seq[-1]]['src1'] + 0.6))
        for n, k in enumerate(seq):
            seg = x[int(cuts[n] * SR):int(cuts[n + 1] * SR)].copy()
            thr = 0.06 * np.max(np.abs(seg))
            on = int(np.argmax(np.abs(seg) > thr))
            f = int(0.008 * SR)
            seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
            s = max(int(MK[k]['cue'] * SR) - on, 0)
            e = min(s + len(seg), NS)
            v[s:e] += seg[:e - s]
            # where does the audible part of this line end, against the next cue?
            idx = np.where(np.abs(seg) > thr)[0]
            end_t = (s + idx[-1]) / SR
            gi = allk.index(k)
            nxt = MK[allk[gi + 1]]['cue'] if gi + 1 < len(allk) else DUR
            rep.append((k, round(nxt - end_t, 2)))
    tight = [r for r in rep if r[1] < 0.05]
    print('lines', len(rep), '| lines running into the next cue:', tight, '| last word ends', round(DUR - rep[-1][1], 2))
    return v


def music():
    tr = A.Track()
    beat = 60 / 66
    bar = beat * 4
    P1 = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]       # Am F C G
    P2 = [[53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64]]       # F C G Am
    P3 = [[50, 53, 57], [53, 57, 60], [48, 52, 55], [55, 59, 62]]       # Dm F C G
    secs = [(0.3, 13.2, P1, 0), (15.2, 44.9, P1, 0), (47.95, 65.1, P1, 0),
            (70.3, 101.0, P2, 0), (103.0, 116.8, P1, 0), (117.1, 126.2, P2, 0),
            (128.9, 147.5, P3, 0), (147.85, 156.3, P1, 0), (159.0, 168.0, P2, 1), (168.4, 177.5, P1, 1)]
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
                    tr.add(A.lp(A.tone(A.midi(ch[idx] + octv), 2.4, 'piano'), 2200), tt_, 0.17 * (0.85 + 0.3 * rng.random()), pan=0.25 * math.sin(k + b))
            if hi and k % 2 == 1:
                tr.add(A.lp(A.tone(A.midi(ch[2] + 12), 2.6, 'piano'), 2600), t + 1.5 * beat, 0.09, pan=-0.2)
            t += bar
            k += 1
    for th, g in ((45.5, 1.0), (65.5, 0.9), (156.69, 1.0)):
        for n in (45, 52, 57, 60, 64):
            tr.add(A.lp(A.tone(A.midi(n), 3.2, 'piano'), 1800), th + 0.012 * (n - 45), 0.2 * g)
        for n in (45, 52, 57):
            tr.add(A.tone(A.midi(n), 3.4, 'pad'), th, 0.07 * g)
    # last chord, left to ring
    for n in (45, 52, 57, 60, 64, 69):
        tr.add(A.lp(A.tone(A.midi(n), 4.5, 'piano'), 1800), 175.9 + 0.02 * (n - 45), 0.2)
    A.reverb(tr, 0.3, 1.6)
    env = np.zeros(NS)
    tt_ = np.arange(NS) / SR
    for s0, s1 in [(a, b) for a, b, _, _ in secs] + [(45.45, 47.9), (65.4, 70.3), (156.65, 159.0), (175.8, DUR)]:
        env = np.maximum(env, np.clip((tt_ - s0) / 0.5, 0, 1) * np.clip((s1 + 0.5 - tt_) / 0.9, 0, 1))
    for a, b in ((45.0, 45.45), (156.25, 156.65)):          # cut dead before the two biggest lines
        env[(tt_ > a) & (tt_ < b)] = 0
    tr.L *= env; tr.R *= env
    return tr


def noise(d, f0, f1, shape='hump'):
    n = int(d * SR)
    x = A.bp(rng.standard_normal(n), f0, f1)
    t = np.linspace(0, 1, n)
    return x * (np.sin(np.pi * t) ** 1.5 if shape == 'hump' else np.exp(-t * 6))


def sfx():
    f = A.Track()

    def land(t, g=0.16):
        f.add(A.tone(92, 0.5, 'bass') + 0.4 * A.lp(A.tone(A.midi(69), 0.5, 'piano'), 1500), t, g)

    def roll(t0, d, g=0.035):
        n = int(d / 0.045)
        for i in range(n):
            u = i / max(n - 1, 1)
            f.add(A.lp(A.tone(1500 + 300 * rng.random(), 0.04, 'x'), 3000), t0 + d * (1 - (1 - u) ** 1.8), g * (0.6 + 0.4 * rng.random()), pan=0.2 * math.sin(i))
        land(t0 + d)

    def marker(t, d=0.7, g=0.05):
        f.add(noise(d, 1800, 5200), t, g, pan=-0.15)

    def paper(t, g=0.06):
        f.add(noise(0.32, 500, 3200, 'decay'), t, g)
        f.add(noise(0.12, 2500, 6000, 'decay'), t + 0.05, g * 0.5)

    def lift(t, note=76, g=0.07):
        f.add(A.lp(A.tone(A.midi(note), 0.5, 'pluck'), 2400), t, g)

    # minute one
    for t0, d in ((3.78, 1.05), (16.75, 0.8), (17.85, 0.8), (20.85, 0.95), (56.2, 0.9)):
        roll(t0, d)
    lift(31.3); lift(34.0, 72)
    f.add(noise(0.05, 1500, 5000, 'decay'), 34.85, 0.10)
    marker(49.55); paper(54.0); marker(54.95, 0.75)
    # follow one dollar
    roll(72.95, 0.95)
    for n in range(6):
        lift(77.85 + 0.09 * n, 76 - n, 0.045)
    for n in range(9):
        lift(84.6 + 0.06 * n, 79 - n, 0.035)
    paper(92.5); marker(95.3, 0.8)
    roll(98.0, 1.7, 0.03)
    for n in range(3):
        lift(106.7 + 0.16 * n, 74 - 2 * n, 0.055)
    roll(120.05, 1.85, 0.03)
    land(132.6)
    roll(140.6, 0.8)
    marker(144.75, 0.8)
    f.add(A.lp(A.tone(A.midi(64), 0.4, 'pluck'), 2000), 156.72, 0.05)
    for n in range(8):
        f.add(A.lp(A.tone(A.midi(64 + (n % 4) * 3), 0.3, 'pluck'), 2000), 157.25 + 0.07 * n, 0.03, pan=0.3 * math.sin(n))
    roll(163.6, 0.9)
    A.reverb(f, 0.12, 0.7)
    return f


def build(paths):
    v = voice(paths)
    nz = v[np.abs(v) > 1e-4]
    v = v * (10 ** (-21 / 20) / np.sqrt(np.mean(nz ** 2)))
    v = np.tanh(v * 1.4) / 1.4
    m, f = music(), sfx()
    db = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
    act = np.abs(m.L) > 1e-5
    mg = 10 ** ((-36 - db(m.L[act])) / 20)
    env = A.lp(np.abs(v), 5)
    env = np.clip(env / (np.max(env) + 1e-9) * 3, 0, 1)
    duck = 1 - 0.25 * env
    # the bed comes up a little where nobody is speaking at the very end
    tt_ = np.arange(NS) / SR
    duck = duck * (1 + 0.6 * np.clip((tt_ - 175.6) / 0.6, 0, 1))
    L = v + m.L * mg * duck + f.L
    R = v + m.R * mg * duck + f.R
    x = np.stack([L, R], 1)[:int(DUR * SR)]
    fo = int(1.6 * SR)
    x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    x = np.clip(x, -0.97, 0.97)
    out = f'{ROOT}/out/t2_mix_trevor.wav'
    sf.write(out, x, SR)
    vv = v[np.abs(v) > 1e-4]
    print(out, 'voice', round(db(vv), 1), 'music', round(db(m.L[act] * mg), 1), 'sfx(active)', round(db(f.L[np.abs(f.L) > 1e-5]), 1),
          'peak', round(float(np.max(np.abs(x))), 2), 'len', round(len(x) / SR, 2))
    for a, b, name in ((13.4, 15.0, 'well'), (45.05, 45.45, 'before McDonald\'s'), (156.3, 156.65, 'before nine')):
        print(name, 'music', round(db((m.L * mg)[int(a * SR):int(b * SR)]), 1))


if __name__ == '__main__':
    build(sys.argv[1:3])
