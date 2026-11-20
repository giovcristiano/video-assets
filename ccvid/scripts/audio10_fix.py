#!/usr/bin/env python3
"""Soundtrack for the whole video, 0:00-17:05 (intro + chapters 1-8 + outro): narration, looped and ducked music, typing, soft interface sounds."""
import json, math, re, subprocess, sys
import numpy as np

ROOT = "/home/claude/ccvid"
SR = 48000
INTRO, CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8, OUT = 58.2, 106.0, 127.6, 133.6, 116.1, 111.4, 102.2, 120.2, 104.7, 45.6
DUR = INTRO + CH1 + CH2 + CH3 + CH4 + CH5 + CH6 + CH7 + CH8 + OUT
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

# chapters recorded in one breath get short pauses put back in at section breaks (cut points found at the quietest instant)
def vo_gapped(fname, words_json, at0):
    J = json.load(open(f"{ROOT}/audio/{words_json}"))
    v = dec(f"{ROOT}/audio/{fname}", 1, VOCHAIN)
    vi, _ = lufs(v)
    v = v * db(-17.0 - vi)
    cuts = [0.0] + [c for c, g in J["cuts"]] + [len(v) / SR]
    gaps = [0.0] + [g for c, g in J["cuts"]]
    f = int(.012 * SR)
    shift = 0.0
    for i in range(len(cuts) - 1):
        shift += gaps[i]
        seg = v[int(cuts[i] * SR): int(cuts[i + 1] * SR)].copy()
        seg[:f] *= np.linspace(0, 1, f)
        seg[-f:] *= np.linspace(1, 0, f)
        put(seg, at0 + J["lead"] + cuts[i] + shift)
    end = at0 + J["lead"] + len(v) / SR + shift
    spans.append((at0 + J["lead"], end))
    print("narration %s: %.1f LUFS in -> -17, %.2f-%.2fs with %.1fs of pauses added" % (fname, vi, at0 + J["lead"], end, shift))


vo_gapped("vo_ch2.mp3", "words_ch2.json", INTRO + CH1)
vo_gapped("vo_ch3.mp3", "words_ch3.json", INTRO + CH1 + CH2)
vo_gapped("vo_ch4.mp3", "words_ch4.json", INTRO + CH1 + CH2 + CH3)
vo_gapped("vo_ch5.mp3", "words_ch5.json", INTRO + CH1 + CH2 + CH3 + CH4)
vo_gapped("vo_ch6.mp3", "words_ch6.json", INTRO + CH1 + CH2 + CH3 + CH4 + CH5)
vo_gapped("vo_ch7.mp3", "words_ch7.json", INTRO + CH1 + CH2 + CH3 + CH4 + CH5 + CH6)
vo_gapped("vo_ch8.mp3", "words_ch8.json", INTRO + CH1 + CH2 + CH3 + CH4 + CH5 + CH6 + CH7)
vo_gapped("vo_outro.mp3", "words_outro.json", INTRO + CH1 + CH2 + CH3 + CH4 + CH5 + CH6 + CH7 + CH8)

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
env = (OPEN + (DUCK - OPEN) * duck) * sstep(t, 0, .25) * (1 - sstep(t, DUR - 3.4, DUR - .1))
mix += bed * env[:, None]
print("music: %.1f LUFS in" % mi)

# ---------------------------------------------------------------- typing (recorded keyboard)
ty = dec(f"{ROOT}/audio/type3.mp3", 1)
TYPE = [(0.25, 0.80), (2.75, 4.55), (11.30, 12.40), (33.30, 34.55), (37.70, 38.65), (54.60, 55.35), (55.82, 56.45)]
TYPE += [(INTRO + a0, INTRO + b0) for a0, b0 in ((27.44, 28.05), (34.64, 35.40), (61.80, 63.90), (67.10, 69.90), (71.60, 72.35), (101.30, 102.00), (102.50, 103.50))]
TYPE += [(INTRO + CH1 + a0, INTRO + CH1 + b0) for a0, b0 in ((21.4, 24.75), (95.2, 96.6), (122.05, 122.7), (123.0, 123.9))]
TYPE += [(INTRO + CH1 + CH2 + a0, INTRO + CH1 + CH2 + b0) for a0, b0 in ((53.5, 54.5), (128.06, 128.75), (129.3, 130.05))]
TYPE += [(INTRO + CH1 + CH2 + CH3 + a0, INTRO + CH1 + CH2 + CH3 + b0) for a0, b0 in ((38.5, 39.3), (39.95, 40.4), (41.05, 42.7), (87.75, 88.45), (110.26, 110.95), (111.6, 112.3))]
B5 = INTRO + CH1 + CH2 + CH3 + CH4
TYPE += [(B5 + a0, B5 + b0) for a0, b0 in ((10.9, 11.9), (56.1, 56.9), (76.7, 77.6), (79.56, 82.3), (84.7, 85.3), (86.5, 88.3), (105.64, 106.35), (107.3, 107.9))]
B6 = B5 + CH5
TYPE += [(B6 + a0, B6 + b0) for a0, b0 in ((9.6, 10.8), (28.9, 29.6), (76.4, 77.3), (97.68, 98.3), (98.5, 99.4))]
B7 = B6 + CH6
TYPE += [(B7 + a0, B7 + b0) for a0, b0 in ((17.6, 19.4), (25.8, 26.4), (56.9, 57.5), (73.2, 75.9), (88.2, 89.0), (114.28, 114.9), (115.1, 116.0))]
B8 = B7 + CH7
TYPE += [(B8 + a0, B8 + b0) for a0, b0 in ((46.8, 48.6), (49.25, 50.3), (59.8, 60.4), (101.9, 102.8))]
B9 = B8 + CH8
TYPE += [(B9 + 39.3, B9 + 40.0)]
OFFS = [0.4, 2.1, 4.6, 1.3, 5.6, 3.2, 6.4, 0.9, 2.6, 4.0, 0.2, 5.0, 3.6, 1.8, 1.0, 3.0, 5.2, 2.3, 0.7, 4.3, 2.9, 1.5, 3.9, 0.3, 5.4, 2.0, 4.8, 1.1, 3.4, 5.9, 0.6, 2.7, 4.4, 1.9, 3.7, 0.8, 3.1, 5.5, 2.2, 4.1, 0.4, 3.3, 5.1, 0.9, 2.6, 4.4, 1.7, 1.2, 3.6, 0.6, 4.8, 2.9]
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

# ================================================================ chapter 2
def c2(tt):
    return INTRO + CH1 + tt
for a0 in (4.3, 8.4, 15.46, 35.7, 43.5, 46.5, 47.9, 48.9, 52.1, 54.0, 56.5, 57.8, 59.2, 62.8, 65.9, 76.1, 77.5, 81.3, 82.6, 83.7, 84.9,
           102.0, 103.6, 104.7, 106.5, 107.8, 108.9, 110.4, 114.4, 117.1, 119.9):
    put(tick(), c2(a0))
for a0 in (27.3, 28.3, 30.7, 32.9, 87.25, 88.6, 89.6, 99.05, 99.7):
    put(tick(1300, .03), c2(a0), pan=-.2)                                 # lines appearing in a session
for a0 in (12.3, 13.0, 26.02, 91.02, 96.9):
    put(thock(), c2(a0))
for a0, f0 in ((1.24, 400), (13.36, 440), (29.7, 470), (30.27, 540), (32.27, 580), (33.92, 440), (51.5, 440), (96.97, 500), (116.72, 440), (121.57, 520)):
    put(pop(f0, .045), c2(a0))
put(chime(784, .022), c2(30.2)); put(chime(880, .022), c2(32.2)); put(chime(990, .032), c2(72.7)); put(chime(784, .022), c2(98.6)); put(chime(880, .028), c2(121.07))
put(blip_bad(.028), c2(88.4)); put(blip_bad(.035), c2(91.1), pan=-.3)
for a0, d0, g0 in ((-.05, .6, 1), (26.05, .6, 1), (39.95, .6, 1), (50.65, .6, 1), (73.35, .6, 1), (86.75, .6, 1), (100.25, .6, 1), (112.15, .6, 1), (120.65, .6, 1),
                   (3.6, .7, .6), (7.8, .7, .6), (10.9, .7, .6), (13.15, .8, .8), (15.0, .8, .6), (37.3, .7, 1), (44.5, .9, .7), (70.45, 1.2, .7), (79.0, 1.5, .7),
                   (89.2, .7, .7), (93.2, .8, .7), (101.0, .7, .6), (105.5, .8, .7), (118.3, 1.3, .7), (121.45, .6, .6)):
    put(whoosh(d0, .026 * g0), c2(max(a0, 0)))

# ================================================================ chapter 3
def c3(tt):
    return INTRO + CH1 + CH2 + tt
for a0 in (2.64, 13.38, 41.72, 44.2, 46.7, 48.2, 49.35, 56.8, 61.0, 68.2, 72.4, 78.1, 81.42, 82.66, 83.82, 87.3, 92.3, 96.7, 104.1, 108.1, 116.02, 121.2):
    put(tick(), c3(a0))
for a0 in (9.3, 18.72, 24.4, 29.52, 67.8, 121.12):
    put(tick(1100, .055), c3(a0)); put(chime(660, .016), c3(a0 + .02))    # the mode line changes
for a0 in (8.64, 9.2, 18.45, 18.62, 24.14, 24.3, 29.26, 29.42, 56.2, 67.2, 67.62, 78.3, 78.72, 116.1, 116.3, 118.05, 118.5, 120.9, 121.08):
    put(thock(.06), c3(a0))
for a0 in (55.1, 65.7):
    put(thock(), c3(a0))
for a0, f0 in ((7.72, 400), (11.32, 440), (58.92, 440), (86.62, 440), (90.42, 470), (95.52, 500), (127.22, 520)):
    put(pop(f0, .045), c3(a0))
put(chime(880, .028), c3(124.97))
for a0, d0, g0 in ((0.0, .6, 1), (40.85, .6, 1), (52.75, .6, 1), (69.65, .6, 1), (84.65, .6, 1), (100.65, .6, 1), (114.25, .6, 1), (124.15, .6, 1),
                   (7.7, .8, .6), (11.0, .9, .7), (33.2, 1.3, .6), (56.0, .6, .6), (65.4, .6, .6), (67.5, .6, .5), (76.6, 1.3, .7), (80.7, .7, .6),
                   (103.0, .9, .6), (107.6, .7, .5), (126.9, .6, .6)):
    put(whoosh(d0, .026 * g0), c3(a0))

# ================================================================ chapter 4
def c4(tt):
    return INTRO + CH1 + CH2 + CH3 + tt
for a0 in (5.3, 7.6, 8.5, 10.5, 11.2, 11.55, 11.9, 13.6, 17.84, 20.08, 29.0, 36.5, 40.6, 43.1, 49.44, 51.3, 53.9, 56.3, 57.0, 57.72, 58.7, 61.7, 65.7,
           72.5, 77.94, 78.3, 78.6, 85.8, 88.55, 89.5, 92.75, 93.0, 93.55, 100.5):
    put(tick(), c4(a0))
for a0 in (84.52, 85.12, 85.72):
    put(tick(1100, .055), c4(a0)); put(chime(660, .016), c4(a0 + .02))
for a0 in (84.3, 84.5, 84.95, 85.1, 85.55, 85.7):
    put(thock(.06), c4(a0))
put(thock(), c4(40.5))
put(pop(440, .045), c4(92.22)); put(pop(520, .045), c4(109.87)); put(chime(880, .028), c4(110.0))
for i in range(7):
    put(pop(360 + i * 34, .04), c4(104.57 + i * .52), pan=(-.15, .15)[i % 2])
put(blip_bad(.02), c4(107.95))
for a0, d0, g0 in ((0.0, .6, 1), (12.85, .6, 1), (38.05, .6, 1), (42.75, .6, 1), (46.85, .6, 1), (69.05, .6, 1), (81.05, .6, 1), (86.55, .6, 1), (89.05, .6, 1),
                   (98.05, .6, 1), (103.85, .6, 1), (109.55, .6, 1), (4.5, .7, .6), (7.3, .6, .5), (10.1, .7, .5), (16.3, .7, .6), (28.1, .8, .6), (35.1, .8, .6),
                   (50.7, .6, .5), (53.2, .7, .5), (55.8, .6, .5), (60.6, .8, .6), (64.9, .8, .6), (76.1, .8, .6), (91.9, .7, .5), (98.9, .8, .6)):
    put(whoosh(d0, .026 * g0), c4(a0))

# ================================================================ chapter 5
def c5(tt):
    return B5 + tt
for a0 in (1.0, 5.5, 18.1, 20.9, 21.7, 24.2, 28.4, 29.9, 31.4, 36.2, 46.0, 57.5, 60.3, 65.7, 70.7, 77.8, 85.6, 94.0, 98.8, 99.7):
    put(tick(), c5(a0))
for a0 in (12.25, 64.0):
    put(thock(), c5(a0))
put(pop(440, .045), c5(12.47)); put(pop(400, .04), c5(64.05)); put(pop(520, .045), c5(105.34)); put(chime(880, .028), c5(105.5))
for a0, d0, g0 in ((0.0, .6, 1), (10.15, .6, 1), (25.75, .6, 1), (40.65, .6, 1), (51.65, .6, 1), (64.55, .6, 1), (73.05, .6, 1), (89.95, .6, 1), (98.05, .6, 1), (105.05, .6, 1),
                   (12.7, .8, .7), (15.0, .8, .6), (29.4, .8, .6), (45.4, .8, .6), (55.6, 1.2, .6), (69.8, .8, .6), (93.4, .8, .6)):
    put(whoosh(d0, .026 * g0), c5(a0))

# ================================================================ chapter 6
def c6(tt):
    return B6 + tt
for a0 in (0.9, 4.5, 5.5, 11.7, 19.2, 22.95, 24.15, 30.0, 37.5, 41.6, 43.3, 46.2, 51.9, 52.7, 54.1, 58.9, 62.3, 65.2, 68.3, 72.8, 77.9, 80.5, 83.4, 87.4, 91.5):
    put(tick(), c6(a0))
for a0 in (11.0, 77.5):
    put(thock(), c6(a0))
for a0, f0 in ((11.05, 420), (45.72, 440), (67.62, 440), (77.72, 420), (97.34, 520)):
    put(pop(f0, .045), c6(a0))
put(chime(880, .028), c6(97.5))
for a0, d0, g0 in ((0.0, .6, 1), (7.35, .6, 1), (26.15, .6, 1), (34.05, .6, 1), (49.65, .6, 1), (56.75, .6, 1), (73.95, .6, 1), (82.75, .6, 1), (97.05, .6, 1),
                   (3.6, .8, .6), (18.9, .7, .6), (22.6, .6, .5), (23.9, .6, .5), (36.6, .7, .6), (41.2, .7, .6), (51.4, .7, .6), (58.5, .7, .5), (64.6, .7, .5), (84.4, .7, .5)):
    put(whoosh(d0, .026 * g0), c6(a0))

# ================================================================ chapter 7
def c7(tt):
    return B7 + tt
for a0 in (.7, 1.3, 1.9, 2.5, 4.6, 6.1, 11.0, 12.5, 16.0, 20.0, 20.8, 26.6, 28.0, 33.0, 36.9, 38.3, 39.6, 46.8, 49.0, 52.6, 54.6, 58.3, 61.9, 64.7, 66.2, 69.9, 76.5, 78.9,
           84.0, 84.9, 85.6, 86.6, 89.9, 90.25, 90.6, 91.3, 91.7, 93.0, 97.9, 100.1, 102.5, 104.9):
    put(tick(), c7(a0))
for a0 in (19.6, 24.28, 57.75, 76.1, 89.3, 91.1):
    put(thock(), c7(a0))
for a0, f0 in ((19.82, 420), (27.52, 440), (42.02, 440), (43.92, 460), (46.32, 440), (58.02, 420), (69.52, 440), (76.22, 420), (89.62, 420), (110.42, 480), (110.72, 500), (111.02, 520), (113.94, 520)):
    put(pop(f0, .045), c7(a0))
put(chime(880, .028), c7(114.1))
for a0, d0, g0 in ((0.0, .6, 1), (17.15, .6, 1), (23.35, .6, 1), (31.15, .6, 1), (37.65, .6, 1), (51.95, .6, 1), (56.35, .6, 1), (60.05, .6, 1), (65.55, .6, 1), (72.75, .6, 1), (78.35, .6, 1),
                   (81.05, .6, 1), (87.75, .6, 1), (92.25, .6, 1), (96.95, .6, 1), (106.95, .6, 1), (113.65, .6, 1),
                   (3.7, .8, .6), (9.3, .9, .6), (32.0, .8, .5), (38.2, .7, .5), (52.4, .7, .5), (60.8, .7, .5), (66.2, .7, .5), (81.8, .7, .5), (92.7, .6, .5), (110.1, .9, .7)):
    put(whoosh(d0, .026 * g0), c7(a0))

# ================================================================ chapter 8
def c8(tt):
    return B8 + tt
for a0 in (10.7, 13.5, 17.9, 21.3, 26.8, 30.6, 33.3, 41.9, 44.9, 51.2, 53.0, 54.4, 55.8, 57.2, 60.7, 62.5, 64.3, 65.5, 70.6, 72.8, 74.5, 79.3, 82.3, 84.45, 86.25, 88.2, 89.6, 97.7):
    put(tick(), c8(a0))
for a0 in (48.95, 50.45, 59.2):
    put(thock(), c8(a0))
for a0, f0 in ((6.07, 440), (6.42, 470), (17.52, 440), (50.57, 420), (93.1, 440), (94.2, 470), (100.44, 520)):
    put(pop(f0, .045), c8(a0))
put(chime(880, .028), c8(100.85))
for a0, d0, g0 in ((0.0, .6, 1), (7.75, .6, 1), (24.75, .6, 1), (37.75, .6, 1), (46.35, .6, 1), (48.85, .6, 1), (58.25, .6, 1), (61.95, .6, 1), (67.75, .6, 1), (77.75, .6, 1), (91.75, .6, 1), (97.05, .6, 1), (100.15, .6, 1),
                   (5.9, .9, .7), (26.0, .7, .5), (39.2, .7, .5), (63.0, .6, .5), (69.2, .7, .5), (75.0, .9, .7), (79.0, .8, .5)):
    put(whoosh(d0, .026 * g0), c8(a0))

# ================================================================ outro
def c9(tt):
    return B9 + tt
for a0 in (4.05, 7.35, 9.25, 12.25, 14.45, 20.7, 21.4, 22.1, 23.5, 28.5, 30.8, 35.1):
    put(tick(), c9(a0))
put(thock(), c9(40.3))
for a0, f0 in ((3.72, 400), (7.02, 430), (8.92, 460), (11.92, 490), (14.12, 520), (40.34, 420)):
    put(pop(f0, .045), c9(a0))
put(chime(880, .022), c9(0.6))
for a0, d0, g0 in ((0.0, .6, 1), (20.05, .6, 1), (25.95, .6, 1), (30.15, .6, 1), (36.55, .6, 1), (32.6, 1.2, .5)):
    put(whoosh(d0, .026 * g0), c9(a0))

# ---------------------------------------------------------------- master
i0, tp0 = lufs(mix)
mix *= db(-15.0 - i0)
peak = np.abs(mix).max()
out = subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                      "-af", "alimiter=limit=0.89:attack=3:release=60:level=false", "-c:a", "pcm_s24le", f"{ROOT}/out/mix10_rebuilt.wav"],
                     input=mix.astype(np.float32).tobytes())
fin = dec(f"{ROOT}/out/mix10_rebuilt.wav", 2)
print("mix: %.1f LUFS, peak %.2f before limiting -> final %.1f LUFS, true peak %.1f dBTP, %.2fs" % (i0, peak, *lufs(fin), len(fin) / SR))
