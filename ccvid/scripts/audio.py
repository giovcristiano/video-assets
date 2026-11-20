#!/usr/bin/env python3
"""Build the 60 s soundtrack: narration + ducked music + typing + soft interface sounds."""
import json, math, re, subprocess, sys
import numpy as np

ROOT = "/home/claude/ccvid"
SR, DUR = 48000, 60.0
N = int(SR * DUR)
VO_AT = 0.5                      # narration starts half a second in
rng = np.random.default_rng(7)


def dec(path, ch, af=None):
    cmd = ["ffmpeg", "-v", "error", "-i", path]
    if af:
        cmd += ["-af", af]
    cmd += ["-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"]
    a = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32).astype(np.float64)
    return a.reshape(-1, ch) if ch > 1 else a


def lufs(x):
    """Integrated loudness and true peak of a (n,2) or (n,) float array."""
    ch = 1 if x.ndim == 1 else x.shape[1]
    p = subprocess.run(["ffmpeg", "-v", "info", "-nostats", "-f", "f32le", "-ar", str(SR), "-ac", str(ch), "-i", "-",
                        "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                       input=x.astype(np.float32).tobytes(), capture_output=True)
    j = json.loads(re.search(r"\{[^{}]*\}", p.stderr.decode(), re.S).group(0))
    return float(j["input_i"]), float(j["input_tp"])


def db(g):
    return 10 ** (g / 20)


def sstep(t, a, b):
    u = np.clip((t - a) / (b - a), 0, 1)
    return u * u * (3 - 2 * u)


mix = np.zeros((N, 2))


def put(sig, at, gain=1.0, pan=0.0):
    """Add a mono signal at time `at` (seconds). pan -1..1."""
    i = int(round(at * SR))
    if i >= N:
        return
    sig = sig[: N - i]
    l, r = math.cos((pan + 1) * math.pi / 4), math.sin((pan + 1) * math.pi / 4)
    mix[i:i + len(sig), 0] += sig * gain * l * math.sqrt(2)
    mix[i:i + len(sig), 1] += sig * gain * r * math.sqrt(2)


# ---------------------------------------------------------------- narration
vo = dec(f"{ROOT}/audio/vo_a.mp3", 1,
         "highpass=f=70,acompressor=threshold=-21dB:ratio=2.6:attack=5:release=140:makeup=1,alimiter=limit=0.6:level=false")
vi, vtp = lufs(vo)
vo *= db(-17.0 - vi)
put(vo, VO_AT)
print("narration: %.1f LUFS in, set to -17" % vi)

# ---------------------------------------------------------------- music, ducked under the voice
mu = dec(f"{ROOT}/audio/music.mp3", 2)[:N]
mi, _ = lufs(mu)
t = np.arange(len(mu)) / SR
OPEN, DUCK = db(-21.5 - mi), db(-30.0 - mi)
env = OPEN * sstep(t, 0, .25)
env = env + (DUCK - OPEN) * sstep(t, .2, .75)            # down as the voice comes in
env = env + (OPEN - DUCK) * sstep(t, 56.6, 57.6)          # back up for the tail
env = env * (1 - sstep(t, 58.7, 60.0))
mix[:len(mu)] += mu * env[:, None]
print("music: %.1f LUFS in, ducked to -30, open at -21.5" % mi)

# ---------------------------------------------------------------- typing (recorded keyboard)
ty = dec(f"{ROOT}/audio/type3.mp3", 1)
TYPE = [(0.25, 0.80), (2.75, 4.55), (11.30, 12.40), (33.30, 34.55), (37.70, 38.65), (54.60, 55.35), (55.82, 56.45), (57.95, 59.40)]
OFFS = [0.4, 2.1, 4.6, 1.3, 5.6, 3.2, 6.4, 0.9]
for (a, b), o in zip(TYPE, OFFS):
    n = int((b - a + 0.06) * SR)
    seg = ty[int(o * SR): int(o * SR) + n].copy()
    f = int(.012 * SR)
    seg[:f] *= np.linspace(0, 1, f)
    seg[-f:] *= np.linspace(1, 0, f)
    put(seg, a, gain=0.85)


# ---------------------------------------------------------------- small synthesised interface sounds
def tone(f0, f1, dur, decay, amp, noise=0.0):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    f = np.linspace(f0, f1, n)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / decay)
    if noise:
        s += noise * rng.standard_normal(n) * np.exp(-tt / (decay * .4))
    a = int(.0015 * SR)
    s[:a] *= np.linspace(0, 1, a)
    return s * amp * 1.3


def tick(f=1700, amp=.045):
    return tone(f, f * .96, .035, .006, amp, noise=.25)


def pop(f=470, amp=.06):
    return tone(f, f * .72, .11, .03, amp)


def chime(f=880, amp=.035):
    return tone(f, f, .32, .09, amp) + np.pad(tone(f * 1.5, f * 1.5, .26, .08, amp * .8), (int(.06 * SR), 0))[: int(.32 * SR)]


def blip_bad(amp=.04):
    return tone(207, 185, .2, .07, amp) + tone(196, 174, .2, .07, amp * .8)


def thock(amp=.085):
    return tone(170, 110, .09, .022, amp, noise=.12)


def whoosh(dur=.7, amp=.028, lo=250, hi=2600):
    n = int(dur * SR)
    X = np.fft.rfft(rng.standard_normal(n))
    fr = np.fft.rfftfreq(n, 1 / SR)
    shape = np.exp(-0.5 * ((np.log(np.maximum(fr, 1)) - math.log(math.sqrt(lo * hi))) / .75) ** 2)
    s = np.fft.irfft(X * shape, n)
    s /= np.abs(s).max()
    return s * np.hanning(n) ** 1.5 * amp * 1.2


# scene 1 : tool lines, results, enter key
for a in (4.95, 5.75, 6.05, 6.62, 7.40, 7.72):
    put(tick(), a)
put(thock(), 4.70)
put(pop(), 5.86, pan=.35)
put(chime(880), 7.02)
put(chime(990), 8.02)
# scene 2
put(thock(), 12.50)
put(pop(520, .04), 12.52, pan=-.4)
for a in (16.60, 16.86, 17.12, 17.90, 19.00, 19.42):
    put(tick(), a, pan=.35)
put(blip_bad(), 18.50, pan=.35)
put(chime(880), 20.20, pan=.35)
put(chime(1175, .03), 20.47, pan=.35)
# scene 3 : month ticks, then the count-up
eio_inv = lambda y: (y / 4) ** (1 / 3) if y < .5 else 1 - ((2 - 2 * y) ** (1 / 3)) / 2
for i in range(1, 18):
    put(tick(900 + i * 14, .03), 25.95 + 1.8 * eio_inv(i / 17), pan=-.5 + i / 17)
for k in range(1, 26):
    p = 1 - (1 - k / 25) ** (1 / 3)
    put(tick(1300 + k * 26, .034), 27.35 + 1.5 * p, pan=.3)
put(chime(660, .03), 28.87, pan=.3)
put(pop(430, .04), 22.32, pan=-.4)
# scene 4 : cards, tiles, sessions, ticks on the checks
for i in range(4):
    put(pop(400 + i * 40, .04), 31.07 + i * .12, pan=(-.4, .4, -.4, .4)[i])
for i, a in enumerate((42.26, 43.14, 44.14, 44.86, 45.82, 46.42)):
    put(pop(440 + (i % 3) * 45, .055), a - .02, pan=(-.35, 0, .35)[i % 3])
for i in range(4):
    put(pop(520, .03), 48.1 + i * .1, pan=(-.3, .3)[i % 2])
for i in range(4):
    put(chime(784 + i * 98, .03), 51.52 + i * .22, pan=(-.4, .4, -.4, .4)[i])
# scene 5
put(thock(), 57.17)
# camera moves and scene changes
for a, d, g in ((10.5, .7, 1), (20.8, .7, 1), (30.7, .7, 1), (0.85, 1.5, .7), (25.4, 1.9, .8), (32.0, .8, .8), (35.15, .75, .8),
                (39.05, .75, .8), (47.3, .75, .8), (50.5, .85, .8), (53.6, .95, 1.2), (57.15, .8, .8), (8.4, 1.2, .5)):
    put(whoosh(d, .026 * g), a)

# ---------------------------------------------------------------- master
i0, tp0 = lufs(mix)
mix *= db(-15.0 - i0)
peak = np.abs(mix).max()
out = subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                      "-af", "alimiter=limit=0.89:attack=3:release=60:level=false", "-c:a", "pcm_s24le", f"{ROOT}/out/mix.wav"],
                     input=mix.astype(np.float32).tobytes())
fin = dec(f"{ROOT}/out/mix.wav", 2)
print("mix: %.1f LUFS, peak %.2f before limiting -> final %.1f LUFS, true peak %.1f dBTP, %.2fs" % (i0, peak, *lufs(fin), len(fin) / SR))
