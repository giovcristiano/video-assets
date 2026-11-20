#!/usr/bin/env python3
"""Soundtrack for the whole video, 0:00-17:05 (intro + chapters 1-8 + outro): narration, looped and ducked music, typing, soft interface sounds."""
import json, math, re, subprocess, sys
import numpy as np

ROOT = "/home/claude/gptvid"
SR = 48000
INTRO = 0.0
PG = json.load(open(ROOT + "/audio/pages.json"))
DUR = round(PG[-1]["off"] + PG[-1]["dur"], 4)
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
VO = []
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


vo_gapped("vo_s1.mp3", "words_s1.json", 0.0)
for pg in PG:
    for sg in pg["segs"]:
        vo_gapped(f"vo_{sg['clip']}.mp3", f"words_{sg['clip']}.json", pg["off"] + sg["off"])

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
env = (OPEN + (DUCK - OPEN) * duck) * sstep(t, 0, .25) * (1 - sstep(t, DUR - 2.4, DUR - .05))
mix += bed * env[:, None]
print("music: %.1f LUFS in" % mi)

# ---------------------------------------------------------------- typing (recorded keyboard)
ty = dec(f"{ROOT}/audio/type3.mp3", 1)
TYPE = [(50.2, 50.8), (51.0, 52.3)]
OFFS = [0.4, 2.1]
for pg in PG:
    for kind, t0, p in json.load(open(f"{ROOT}/audio/cues_{pg['page']}.json"))["cues"]:
        if kind == "type":
            TYPE.append((pg["off"] + t0, pg["off"] + p)); OFFS.append((0.4 + 1.7 * len(OFFS)) % max(1.0, len(ty) / SR - 3.0))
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


# cues of the opening (hook + first lines of chapter 1)
for a0 in (1.0, 5.2, 12.9, 18.05, 19.9, 22.5, 26.0, 30.2, 47.3, 54.0, 60.0, 65.95):
    put(tick(), a0)
for k in range(20):                      # the score counting up
    put(tick(1500 + 22 * k, .02), 15.55 + k * .1)
for a0, f0 in ((17.72, 440), (29.32, 440), (29.87, 470), (31.12, 520), (33.52, 420), (36.72, 450), (39.92, 480), (43.32, 510), (49.94, 520), (57.92, 440), (59.52, 470), (64.72, 440), (65.52, 470)):
    put(pop(f0, .045), a0)
put(chime(880, .028), 50.1)
for a0, d0, g0 in ((0.0, .6, 1), (10.15, .6, 1), (14.55, .6, 1), (18.95, .6, 1), (28.85, .6, 1), (32.95, .6, 1), (49.65, .6, 1), (53.15, .6, 1), (57.35, .6, 1), (4.7, .8, .6), (64.1, .7, .6)):
    put(whoosh(d0, .026 * g0), a0)

# cues exported by the chapter pages (scripts/cues.py), placed at each page's global offset
PAGES = json.load(open(f"{ROOT}/audio/pages.json"))
for pg in PAGES:
    C = json.load(open(f"{ROOT}/audio/cues_{pg['page']}.json")); g = pg["off"]
    put(whoosh(.6, .024), g - .25)
    for kind, t0, p in C["cues"]:
        at = g + t0
        if at < 0 or at > DUR - .5: continue
        if kind == "tick": put(tick(1640 + 55 * (int(p) % 5), .04), at)
        elif kind == "pop": put(pop(430 + 28 * (int(p) % 4), .042), at)
        elif kind == "whoosh": put(whoosh(.6, .024), at)
        elif kind == "chime": put(chime(880, .026), at)
        elif kind == "count":
            n = int(min(26, max(4, p / .1)))
            for k in range(n): put(tick(1500 + 20 * k, .018), at + k * (p / n))

# ---------------------------------------------------------------- master
i0, tp0 = lufs(mix)
mix *= db(-15.0 - i0)
peak = np.abs(mix).max()
out = subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                      "-af", "alimiter=limit=0.89:attack=3:release=60:level=false", "-c:a", "pcm_s24le", f"{ROOT}/out/mix_full.wav"],
                     input=mix.astype(np.float32).tobytes())
fin = dec(f"{ROOT}/out/mix_full.wav", 2)
print("mix: %.1f LUFS, peak %.2f before limiting -> final %.1f LUFS, true peak %.1f dBTP, %.2fs" % (i0, peak, *lufs(fin), len(fin) / SR))
