#!/usr/bin/env python3
"""Soundtrack for 0:00-2:44 (intro + chapter 1): narration, looped and ducked music, typing, soft interface sounds."""
import json, math, re, subprocess, sys
import numpy as np

ROOT = "/home/claude/ccvid"
SR = 48000
INTRO, CH1 = 58.2, 106.0
DUR = INTRO + CH1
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
VOCHAIN = "highpass=f=70,acompressor=threshold=-21dB:ratio=2.6:attack=5:release=140:makeup=1,alimiter=limit=0.6:level=false"
VO = [("vo_a.mp3", 0.5), ("vo_ch1.mp3", INTRO + 0.4)]
spans = []
for f, at in VO:
    v = dec(f"{ROOT}/audio/{f}", 1, VOCHAIN)
    vi, _ = lufs(v)
    put(v * db(-17.0 - vi), at)
    spans.append((at, at + len(v) / SR))
    print("narration %s: %.1f LUFS in -> -17, %.2f-%.2fs" % (f, vi, at, at + len(v) / SR))

# ---------------------------------------------------------------- music: beat-matched loop, ducked under the voice
mu = dec(f"{ROOT}/audio/music.mp3", 2)
mono = mu.mean(axis=1)
hop = SR // 100
envl = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono) - hop, hop)])
on = np.maximum(0, np.diff(envl))
ref = on[100:900]                                   # seconds 1-9
best = max(range(5200, 6200), key=lambda L: float(np.dot(ref, on[100 + L:900 + L]) / (np.linalg.norm(on[100 + L:900 + L]) + 1e-9)))
L, XF = best * hop, int(1.6 * SR)
print("music loop length %.2fs" % (L / SR))
bed = np.zeros((N + L, 2))
fi, fo = np.sin(np.linspace(0, np.pi / 2, XF))[:, None], np.cos(np.linspace(0, np.pi / 2, XF))[:, None]
pos = 0
while pos < N:
    seg = mu[:L + XF].copy()
    seg[-XF:] *= fo
    if pos > 0:
        seg[:XF] *= fi
    bed[pos:pos + len(seg)] += seg[:len(bed) - pos]
    pos += L
bed = bed[:N]
mi, _ = lufs(mu)
t = np.arange(N) / SR
OPEN, DUCK = db(-21.5 - mi), db(-30.0 - mi)
duck = np.zeros(N)
for a0, b0 in spans:
    duck = np.maximum(duck, sstep(t, a0 - .35, a0 + .2) * (1 - sstep(t, b0 - .1, b0 + .9)))
env = (OPEN + (DUCK - OPEN) * duck) * sstep(t, 0, .25) * (1 - sstep(t, DUR - 1.3, DUR))
mix += bed * env[:, None]
print("music: %.1f LUFS in" % mi)

# ---------------------------------------------------------------- typing (recorded keyboard)
ty = dec(f"{ROOT}/audio/type3.mp3", 1)
TYPE = [(0.25, 0.80), (2.75, 4.55), (11.30, 12.40), (33.30, 34.55), (37.70, 38.65), (54.60, 55.35), (55.82, 56.45)]
TYPE += [(INTRO + a0, INTRO + b0) for a0, b0 in ((27.44, 28.05), (34.64, 35.40), (61.80, 63.90), (67.10, 69.90), (71.60, 72.35), (101.30, 102.00), (102.50, 103.50))]
OFFS = [0.4, 2.1, 4.6, 1.3, 5.6, 3.2, 6.4, 0.9, 2.6, 4.0, 0.2, 5.0, 3.6, 1.8]
for (a0, b0), o in zip(TYPE, OFFS):
    n = int((b0 - a0 + 0.06) * SR)
    seg = ty[int(o * SR): int(o * SR) + n].copy()
    f = int(.012 * SR)
    seg[:f] *= np.linspace(0, 1, f)
    seg[-f:] *= np.linspace(1, 0, f)
    put(seg, a0, gain=0.85)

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
# camera moves and scene changes
for a, d, g in ((10.5, .7, 1), (20.8, .7, 1), (30.7, .7, 1), (0.85, 1.5, .7), (25.4, 1.9, .8), (32.0, .8, .8), (35.15, .75, .8),
                (39.05, .75, .8), (47.3, .75, .8), (50.5, .85, .8), (53.6, .95, 1.2), (8.4, 1.2, .5), (57.75, .7, .8)):
    put(whoosh(d, .026 * g), a)


# ================================================================ chapter 1 (times are chapter-local, shifted by INTRO)
def c(tt):
    return INTRO + tt
for a0 in (5.68, 6.64, 7.44, 11.0, 12.7, 14.55, 15.9, 18.24, 18.8, 19.8, 39.9, 43.9, 58.76, 77.28, 91.55, 92.52, 93.56, 93.7):
    put(tick(), c(a0))
put(tick(1100, .06), c(40.6))                                           # mouse click on copy
for a0 in (25.84, 26.4, 28.5, 30.48, 31.2, 35.52, 47.42, 64.2, 70.1, 72.55, 75.25, 80.0):
    put(thock(), c(a0))
for a0, f0 in ((26.95, 470), (31.4, 470), (33.15, 420), (45.95, 520), (56.95, 440), (99.05, 520)):
    put(pop(f0, .05), c(a0))
put(chime(880), c(54.3)); put(chime(784, .025), c(64.45)); put(chime(880, .03), c(98.05))
for k in range(11):
    put(tick(700, .02), c(48.9 + k * .46))                               # the wait
for a0, d0, g0 in ((0.0, .6, 1), (8.0, .7, 1), (22.75, .6, 1), (36.75, .6, 1), (45.0, .7, 1), (56.8, .6, .8), (60.25, .6, 1), (84.75, .6, 1), (97.55, .6, 1),
                   (10.2, .7, .7), (12.5, .7, .7), (17.9, .7, .7), (39.0, .6, .6), (41.7, .8, .7), (66.8, .6, .6), (72.5, .7, .7), (75.3, .7, .7),
                   (88.8, .9, .7), (90.9, .6, .7), (94.6, 1.0, .7), (100.3, .7, .7)):
    put(whoosh(d0, .026 * g0), c(a0))

# ---------------------------------------------------------------- master
i0, tp0 = lufs(mix)
mix *= db(-15.0 - i0)
peak = np.abs(mix).max()
out = subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                      "-af", "alimiter=limit=0.89:attack=3:release=60:level=false", "-c:a", "pcm_s24le", f"{ROOT}/out/mix2.wav"],
                     input=mix.astype(np.float32).tobytes())
fin = dec(f"{ROOT}/out/mix2.wav", 2)
print("mix: %.1f LUFS, peak %.2f before limiting -> final %.1f LUFS, true peak %.1f dBTP, %.2fs" % (i0, peak, *lufs(fin), len(fin) / SR))
