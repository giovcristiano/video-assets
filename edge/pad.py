"""A long, slow ambient pad for the whole video, synthesised in code (no samples, no library music).
Chords of soft detuned tones, each about 17 s, a new one every 13 s, wandering through ten warm
voicings in D major; low-passed, through a long convolution reverb. Rendered block by block so a
three-hour pad takes a few minutes. Writes solar/audio/pad.wav (24 kHz stereo)."""
import math, os, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfilt_zi, oaconvolve

SR = 24000
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 10800.0
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "audio", "pad.wav")
rng = np.random.default_rng(41)   # edge of the universe: its own chord order


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


VOIC = [[38, 45, 54, 57, 61, 64],          # D maj9
        [35, 47, 54, 57, 62, 66],          # B m7
        [31, 43, 50, 59, 62, 66, 69],      # G maj9
        [33, 45, 52, 57, 61, 64],          # A
        [38, 45, 50, 57, 61, 64, 69],      # D add9
        [40, 47, 54, 55, 59, 62],          # E m9
        [42, 49, 52, 57, 61, 64],          # F# m7
        [35, 43, 50, 57, 59, 62],          # G/B
        [33, 45, 50, 52, 57, 62, 64],      # A sus
        [31, 38, 50, 54, 57, 62]]          # G 6/9
order = [0]
while len(order) * 13.0 < DUR + 20:
    nxt = int(rng.integers(0, len(VOIC)))
    if nxt != order[-1] and (len(order) < 2 or nxt != order[-2]):
        order.append(nxt)
chords = [(i * 13.0, i * 13.0 + 17.0, VOIC[v]) for i, v in enumerate(order)]
# every voice gets its own fixed detune, phases, pan and slow wobble
voices = {}


def note_params(n, idx):
    key = (n, idx)
    if key not in voices:
        voices[key] = dict(ph=rng.uniform(0, 2 * np.pi, 3), lfo=rng.uniform(0.04, 0.09), lph=rng.uniform(0, 6.28),
                           pan=0.5 + 0.34 * math.sin(idx * 2.1))
    return voices[key]


def render_chord(t0, t1, notes):
    n = int((t1 - t0) * SR)
    t = np.arange(n) / SR
    e = np.clip(t / 5.0, 0, 1) * np.clip((t1 - t0 - t) / 6.0, 0, 1)
    e = np.sin(e * np.pi / 2) ** 2
    out = np.zeros((n, 2), np.float32)
    for i, m in enumerate(notes):
        p = note_params(m, i)
        f0 = midi(m)
        y = np.zeros(n)
        for d, det in enumerate((-3.5, 0.0, 3.2)):
            f = f0 * 2 ** (det / 1200)
            ph = p["ph"][d] + 2 * np.pi * f * t0
            y += np.sin(2 * np.pi * f * t + ph) + 0.16 * np.sin(4 * np.pi * f * t + 1.7 * ph) + 0.05 * np.sin(6 * np.pi * f * t + 0.6 * ph)
        lfo = 0.78 + 0.22 * np.sin(2 * np.pi * p["lfo"] * (t + t0) + p["lph"])
        g = 1.0 if m < 50 else 0.55 if m < 60 else 0.33
        y *= g * e * lfo / 3.0
        out[:, 0] += (y * math.cos(p["pan"] * np.pi / 2)).astype(np.float32)
        out[:, 1] += (y * math.sin(p["pan"] * np.pi / 2)).astype(np.float32)
    return out


def impulse(sec=7.0):
    n = int(sec * SR)
    t = np.arange(n) / SR
    ir = np.zeros((n, 2), np.float32)
    lp = butter(2, 2200, "low", fs=SR, output="sos")
    for ch in range(2):
        nz = rng.standard_normal(n) * np.exp(-t / 1.9)
        nz = sosfilt(lp, nz)
        ir[:, ch] = nz / np.sqrt(np.sum(nz ** 2))
    return ir


def main():
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    N = int(DUR * SR)
    BLOCK = 60 * SR
    ir = impulse()
    lp1 = butter(2, 1500, "low", fs=SR, output="sos")
    lp2 = butter(2, 1100, "low", fs=SR, output="sos")
    z1 = np.zeros((lp1.shape[0], 2, 2)); z2 = np.zeros((lp2.shape[0], 2, 2))
    tail = np.zeros((len(ir) - 1, 2), np.float32)
    ci = 0
    pending = []          # chords that spill into later blocks: (start sample, audio)
    with sf.SoundFile(OUT, "w", SR, 2, subtype="FLOAT") as fo:
        for b0 in range(0, N, BLOCK):
            b1 = min(N, b0 + BLOCK)
            dry = np.zeros((b1 - b0, 2), np.float32)
            while ci < len(chords) and chords[ci][0] * SR < b1:
                t0, t1, notes = chords[ci]
                pending.append((int(t0 * SR), render_chord(t0, t1, notes)))
                ci += 1
            keep = []
            for s0, a in pending:
                lo, hi = max(s0, b0), min(s0 + len(a), b1)
                if hi > lo:
                    dry[lo - b0:hi - b0] += a[lo - s0:hi - s0]
                if s0 + len(a) > b1:
                    keep.append((s0, a))
            pending = keep
            for c in range(2):
                dry[:, c], z1[:, c, :] = sosfilt(lp1, dry[:, c], zi=z1[:, c, :])
            wet = np.stack([oaconvolve(dry[:, c], ir[:, c]) for c in range(2)], 1).astype(np.float32)
            wet[:len(tail)] += tail
            out_wet = wet[:len(dry)]
            tail = wet[len(dry):].copy()
            if len(tail) < len(ir) - 1:
                tail = np.pad(tail, ((0, len(ir) - 1 - len(tail)), (0, 0)))
            out_wet = out_wet.astype(np.float64)
            for c in range(2):
                out_wet[:, c], z2[:, c, :] = sosfilt(lp2, out_wet[:, c], zi=z2[:, c, :])
            y = 0.55 * dry + 0.9 * out_wet
            tt = (np.arange(b0, b1) / SR)[:, None]
            y *= np.clip(tt / 3.0, 0, 1) * np.clip((DUR - tt) / 25.0, 0, 1)
            fo.write(y.astype(np.float32))
            print(f"{b1 / SR / 60:.1f} min", flush=True)


if __name__ == "__main__":
    main()
