"""Soundtrack of the Hampton Inn film: Trevor on top (-21 dBFS, take by take), the house piano bed about 15 dB under,
soft sounds on screen events (taken from the scene list by htl_events.py). Built chapter by chapter so memory stays small.
Writes htl/out/htl_mix.wav (48 kHz stereo, exactly the film's length)."""
import sys, json, math, os
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/claude/eco/engine')
import audio as A
import audio_t2 as T2
from htl_script import S
import htl_events

ROOT, SR = A.ROOT, A.SR
M = json.load(open(f'{ROOT}/htl/vo/marks.json'))
END = M['END']['cue']
N = int(round(END * SR))
IDS = [k for k, _ in S]
rng = np.random.default_rng(41)
P1 = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
P2 = [[53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64]]
P3 = [[50, 53, 57], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
P4 = [[57, 60, 64], [52, 55, 59], [53, 57, 60], [55, 59, 62]]
PROG = dict(a=(P1, 0), b=(P2, 0), c=(P3, 0), d=(P4, 0), q=(P2, 1), e=(P1, 0), f=(P3, 1), g=(P2, 0), h=(P4, 0), i=(P1, 1), j=(P3, 1), k=(P1, 0), l=(P2, 1), m=(P4, 0), n=(P2, 0), o=(P3, 1), p=(P4, 1), v=(P1, 1))


def C(k, d=0.0): return M[k]['cue'] + d
def E_(k, d=0.0): return M[k]['cue'] + M[k]['len'] + d
def db(a): return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)


def voice():
    v = np.zeros(N, np.float32)
    target = 10 ** (-21 / 20)
    rep = []
    for take in sorted(set(M[k]['take'] for k in IDS)):
        x = T2.load(f'{ROOT}/htl/trevor/htl_trevor_part{take}.mp3')
        nz = x[np.abs(x) > 1e-4]
        g = target / np.sqrt(np.mean(nz ** 2))
        rep.append((take, round(db(nz), 1)))
        for k in IDS:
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
            s = max(int(m['cue'] * SR) - on, 0)
            e = min(s + len(seg), N)
            v[s:e] += seg[:e - s]
    print('take levels before matching (dBFS):', rep)
    return v


def noise(d, f0, f1, shape='hump'):
    n = int(d * SR)
    x = A.bp(rng.standard_normal(n), f0, f1)
    t = np.linspace(0, 1, n)
    return x * (np.sin(np.pi * t) ** 1.5 if shape == 'hump' else np.exp(-t * 6))


def chapter(letter, t_a, t_b, quiet):
    """music and effects of one chapter, in a buffer that starts at t_a - 1"""
    ids = [k for k in IDS if k[0] == letter]
    off = t_a - 1.0
    ns = int((t_b - t_a + 12.0) * SR)
    A.NS = ns
    tr = A.Track()
    beat = 60 / 66
    bar = beat * 4
    prog, hi = PROG[letter]
    s0, s1 = (0.3 if letter == 'a' else C(ids[0], -0.5)), E_(ids[-1], 0.6)
    pat = [(0, 0, -12), (1, 1, 0), (2, 2, 0), (3, 1, 0), (2.5, 0, 12)]
    t, k = s0, 0
    while t < s1 - 0.5:
        ch = prog[k % 4]
        for n in ch:
            tr.add(A.tone(A.midi(n - 12), bar * 1.1, 'pad'), t - off, 0.06)
        tr.add(A.tone(A.midi(ch[0] - 24), bar * 0.95, 'bass'), t - off, 0.22)
        for (b, idx, octv) in pat:
            tt_ = t + b * beat
            if tt_ < s1 - 0.3 and not (b == 2.5 and k % 2 == 0):
                tr.add(A.lp(A.tone(A.midi(ch[idx] + octv), 2.4, 'piano'), 2200), tt_ - off, 0.17 * (0.85 + 0.3 * rng.random()), pan=0.25 * math.sin(k + b))
        if hi and k % 2 == 1:
            tr.add(A.lp(A.tone(A.midi(ch[2] + 12), 2.6, 'piano'), 2600), t + 1.5 * beat - off, 0.09, pan=-0.2)
        t += bar
        k += 1
    # the chord that closes the chapter; the title chord after the cold open; the last chord of the film
    chords = [(E_(ids[-1], 0.5), 0.5, 1 if letter == 'v' else 0)]
    chords += [(e[1], 0.9, 1) for e in htl_events.EV if e[0] == 'title' and t_a <= e[1] < t_b]
    for th, g, top in chords:
        for n in (45, 52, 57, 60, 64) + ((69, 72) if top else ()):
            tr.add(A.lp(A.tone(A.midi(n), 4.2 if top else 3.2, 'piano'), 1800), th - off + 0.012 * (n - 45), 0.2 * g)
        for n in (45, 52, 57):
            tr.add(A.tone(A.midi(n), 4.4 if top else 3.4, 'pad'), th - off, 0.07 * g)
    A.reverb(tr, 0.3, 1.6)
    tt_ = np.arange(ns) / SR + off
    env = np.zeros(ns)
    for w0, w1 in [(s0, s1)] + [(th - 0.05, th + (6.5 if top else 3.4)) for th, g, top in chords]:
        env = np.maximum(env, np.clip((tt_ - w0) / 0.5, 0, 1) * np.clip((w1 + 0.5 - tt_) / 0.9, 0, 1))
    for q0, q1 in quiet:
        env[(tt_ > q0) & (tt_ < q1)] = 0
    mL, mR = (tr.L * env).astype(np.float32), (tr.R * env).astype(np.float32)

    f = A.Track()

    def land(t, g=0.16):
        f.add(A.tone(92, 0.5, 'bass') + 0.4 * A.lp(A.tone(A.midi(69), 0.5, 'piano'), 1500), t - off, g)

    def lift(t, note=76, g=0.05):
        f.add(A.lp(A.tone(A.midi(note), 0.5, 'pluck'), 2400), t - off, g)

    for kind, t, x in htl_events.EV:
        if not (t_a <= t < t_b):
            continue
        if kind == 'roll':
            d = x - t
            n = max(int(d / 0.045), 3)
            for i in range(n):
                u = i / max(n - 1, 1)
                f.add(A.lp(A.tone(1500 + 300 * rng.random(), 0.04, 'x'), 3000), t - off + d * (1 - (1 - u) ** 1.8), 0.032 * (0.6 + 0.4 * rng.random()), pan=0.2 * math.sin(i))
            land(x)
        elif kind == 'land':
            land(t, 0.13)
        elif kind == 'marker':
            f.add(noise(0.8, 1800, 5200), t - off, 0.05, pan=-0.15)
        elif kind == 'paper':
            f.add(noise(0.32, 500, 3200, 'decay'), t - off, 0.06)
            f.add(noise(0.12, 2500, 6000, 'decay'), t - off + 0.05, 0.03)
        elif kind == 'lift':
            lift(t, x or 72)
        elif kind == 'soft':
            lift(t, x or 64, 0.03)
        elif kind == 'run':
            for i in range(int(x)):
                lift(t + 0.07 * i, 62 + (i % 7), 0.022)
    A.reverb(f, 0.12, 0.7)
    return off, mL, mR, f.L.astype(np.float32), f.R.astype(np.float32)


def build():
    v = voice()
    v = (np.tanh(v * 1.4) / 1.4).astype(np.float32)
    mL = np.zeros(N + 13 * SR, np.float32); mR = np.zeros_like(mL); fL = np.zeros_like(mL); fR = np.zeros_like(mL)
    letters = sorted(set(k[0] for k in IDS), key=lambda L: C([k for k in IDS if k[0] == L][0]))
    firsts = [C([k for k in IDS if k[0] == L][0]) for L in letters]
    # music cut dead just before the two lines that carry the film, and under the one quotation
    quiet = [(C('a10', -0.42), C('a10', 0.0)), (M['g10']['sent'][1] - 0.45, E_('g10', 0.25)), (M['j05b']['sent'][1] - 0.45, E_('j05b', 0.25)), (C('v09', -0.42), C('v09', 0.0))]
    for i, L in enumerate(letters):
        t_a = 0.0 if i == 0 else firsts[i] - 2.0
        t_b = firsts[i + 1] - 2.0 if i + 1 < len(letters) else END
        off, a, b, c, d = chapter(L, t_a, t_b, quiet)
        o = int(round(off * SR))
        src0 = max(-o, 0)
        dst0 = max(o, 0)
        n = min(len(a) - src0, len(mL) - dst0)
        mL[dst0:dst0 + n] += a[src0:src0 + n]; mR[dst0:dst0 + n] += b[src0:src0 + n]
        fL[dst0:dst0 + n] += c[src0:src0 + n]; fR[dst0:dst0 + n] += d[src0:src0 + n]
        print('chapter', L, round(t_a, 1), round(t_b, 1), flush=True)
    mL, mR, fL, fR = mL[:N], mR[:N], fL[:N], fR[:N]
    CH = 30 * SR

    def rms_db(x, thr):
        ss, n = 0.0, 0
        for a in range(0, len(x), CH):
            q = x[a:a + CH].astype(np.float64)
            q = q[np.abs(q) > thr]
            ss += float(np.sum(q * q)); n += len(q)
        return 10 * np.log10(ss / max(n, 1) + 1e-18)
    mdb = rms_db(mL, 1e-5)
    mg = 10 ** ((-36 - mdb) / 20)
    # how loud the voice is, at 100 points a second (the bed dips a quarter under speech, as in the approved mix)
    blk = SR // 100
    nb = N // blk
    e100 = np.abs(v[:nb * blk]).reshape(nb, blk).mean(1).astype(np.float64)
    from scipy import signal
    bb, aa = signal.butter(2, 5 / 50)
    e100 = np.maximum(signal.lfilter(bb, aa, e100), 0)
    e100 = np.clip(e100 / (e100.max() + 1e-9) * 3, 0, 1)
    t100 = (np.arange(nb) + 0.5) * blk / SR
    os.makedirs(f'{ROOT}/htl/out', exist_ok=True)
    out = f'{ROOT}/htl/out/htl_mix.wav'
    fo = int(1.6 * SR)
    t_up = E_('v09', 0.4)
    peak = 0.0
    quiet_blocks = []
    with sf.SoundFile(out, 'w', SR, 2, 'PCM_24') as fh:
        for a in range(0, N, CH):
            b = min(a + CH, N)
            tt_ = np.arange(a, b) / SR
            duck = (1 - 0.25 * np.interp(tt_, t100, e100)) * (1 + 0.6 * np.clip((tt_ - t_up) / 0.6, 0, 1))
            L = v[a:b] + mL[a:b] * mg * duck + fL[a:b]
            R = v[a:b] + mR[a:b] * mg * duck + fR[a:b]
            x = np.stack([L, R], 1)
            if b > N - fo:
                g = np.clip((N - np.arange(a, b)) / fo, 0, 1)
                x *= g[:, None]
            x = np.clip(x, -0.97, 0.97)
            peak = max(peak, float(np.max(np.abs(x))))
            fh.write(x.astype(np.float32))
            w = int(0.05 * SR)
            mono = np.abs(x).max(1)
            quiet_blocks.extend((mono[:len(mono) // w * w].reshape(-1, w).max(1) < 10 ** (-60 / 20)).tolist())
    print(out, 'voice', round(rms_db(v, 1e-4), 1), 'music', round(-36.0, 1), '(set)', 'sfx(active)', round(rms_db(fL, 1e-5), 1),
          'peak', round(peak, 2), 'len', round(N / SR, 3), 'film', END)
    for i, Lt in enumerate(letters):
        a, b = int(firsts[i] * SR), int((firsts[i + 1] if i + 1 < len(letters) else END) * SR)
        print(' ', Lt, round(rms_db(v[a:b], 1e-4), 1), end='')
    print()
    runs, s0 = [], None
    for i, z in enumerate(quiet_blocks + [False]):
        if z and s0 is None:
            s0 = i
        if not z and s0 is not None:
            if (i - s0) * 0.05 > 1.5:
                runs.append((round(s0 * 0.05, 1), round((i - s0) * 0.05, 1)))
            s0 = None
    print('silences over 1.5 s (start, length):', runs)


if __name__ == '__main__':
    build()
