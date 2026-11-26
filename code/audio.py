"""Original score + mix for the sample: dark ambient pad in D minor, sparse low piano-like notes,
soft sub impacts on the title line and number cards; ducked under the narration; -14 LUFS."""
import json, numpy as np, scipy.io.wavfile as w, scipy.signal as ss
import pyloudnorm as pyln

SR = 48000
TL = json.load(open("timeline.json")); DUR = TL["dur"]
N = int(DUR * SR)
t = np.arange(N) / SR
rng = np.random.default_rng(3)

def note(f): return 440.0 * 2 ** ((f - 69) / 12)

# --- pad: detuned saws through a slow low-pass, chords change every ~12 s
CH = [[38, 45, 50, 53], [34, 41, 46, 50], [36, 43, 48, 52], [33, 40, 45, 49]]   # Dm, Bb, C, A
pad = np.zeros(N)
seg = 12.0
for k in range(int(DUR // seg) + 2):
    a0 = int(max(0, (k * seg - 2) * SR)); a1 = int(min(N, ((k + 1) * seg + 2) * SR))
    if a0 >= N: break
    tt = t[a0:a1]
    env = np.clip(np.minimum((tt - k * seg + 2) / 3, ((k + 1) * seg + 2 - tt) / 3), 0, 1)
    x = np.zeros(a1 - a0)
    for m in CH[k % 4]:
        for det in (-0.12, 0.0, 0.11):
            f = note(m + det)
            ph = rng.random()
            x += 2 * ((tt * f + ph) % 1.0) - 1
    pad[a0:a1] += x * env
b, a = ss.butter(2, 520 / (SR / 2))
pad = ss.lfilter(b, a, pad)
pad *= 0.75 + 0.25 * np.sin(2 * np.pi * t / 9.0)

# --- sparse low "piano" notes (sine + harmonics, exp decay)
pn = np.zeros(N)
scale = [50, 53, 55, 57, 60, 62, 45]
tn = 3.0
while tn < DUR - 4:
    m = scale[rng.integers(len(scale))]
    i0 = int(tn * SR); L = int(5 * SR); i1 = min(N, i0 + L)
    tt = np.arange(i1 - i0) / SR
    f = note(m)
    x = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt) + 0.12 * np.sin(6 * np.pi * f * tt))
    pn[i0:i1] += x * np.exp(-tt / 1.6) * (1 - np.exp(-tt / 0.01))
    tn += rng.choice([3.2, 4.0, 4.8, 6.4])
# simple reverb: a few decaying taps
rev = np.zeros(N)
for d, g in ((0.11, .5), (0.23, .38), (0.37, .28), (0.53, .2), (0.79, .13), (1.1, .08)):
    k = int(d * SR); rev[k:] += pn[:-k] * g
pn = pn + rev

# --- sub impacts: end of the title line, each number card
imp = np.zeros(N)
hits = [s["v1"] + 0.15 for s in TL["shots"] if s["sid"] == "h10"] + \
       [s["v0"] - 0.1 for s in TL["shots"] if s["sid"] in ("a01", "b01")]
for h in hits:
    i0 = int(h * SR); tt = np.arange(int(3.5 * SR)) / SR
    f = 55 * np.exp(-tt / 0.6) + 32
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.9)
    i1 = min(N, i0 + len(x)); imp[i0:i1] += x[:i1 - i0]

def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
music = pad / rms(pad) * 0.10 + pn / rms(pn) * 0.05
b, a = ss.butter(2, 60 / (SR / 2), "high"); music = ss.lfilter(b, a, music)

# --- voice
sr, v = w.read("vo/voice.wav"); v = v.astype(np.float64) / 32768
if sr != SR: v = ss.resample_poly(v, SR, sr)
v = np.pad(v, (0, max(0, N - len(v))))[:N]
# duck music under speech (envelope follower)
env = np.abs(v); env = ss.lfilter([1 - 0.9995], [1, -0.9995], env)
duck = 1 - 0.55 * np.clip(env / (np.percentile(env, 90) + 1e-9), 0, 1)
music = music * duck

meter = pyln.Meter(SR)
lv = meter.integrated_loudness(v)
lm = meter.integrated_loudness(music)
music *= 10 ** (((lv - 27) - lm) / 20)          # music ~27 LU under the voice
imp *= 10 ** (((lv - 20) - meter.integrated_loudness(imp + 1e-9 * rng.normal(size=N))) / 20) * 0.5
mix = v + music + imp
# fade tail
fo = int(2.2 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
L = meter.integrated_loudness(mix)
mix *= 10 ** ((-14 - L) / 20)
pk = np.max(np.abs(mix))
if pk > 0.89:  # soft limit peaks
    mix = np.tanh(mix / 0.89) * 0.89
print("voice LUFS", round(lv, 1), "music rel", round(meter.integrated_loudness(music) - lv, 1),
      "mix", round(meter.integrated_loudness(mix), 1), "peak dBFS", round(20 * np.log10(np.max(np.abs(mix))), 1))
w.write("mix.wav", SR, (np.clip(mix, -1, 1) * 32767).astype(np.int16))
