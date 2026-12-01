"""New soundtrack for NomicsTube films (Nov 2026): original ElevenLabs music beds under Trevor, real soft foley on screen events.
The picture is never touched: the mix is muxed onto the finished master with -c:v copy.

  voice   : the film's narration stem, exactly as in the approved mix (mono float32, film length)
  music   : one bed per chapter (consecutive chapters on the same bed play on without a break), equal-power crossfades in the
            chapter breaths, bass and voice-presence band trimmed, levelled in LUFS so the bed sits BED_LU under the voice
            while he talks and rises SWELL_DB in pauses (hold, slow release, so short pauses don't pump)
  effects : soft one-shots (tap, roll, thud, paper, marker, low hit on the title), thinned and varied so nothing repeats
            mechanically, each kind levelled in LU under the voice
  master  : one fixed gain to TARGET_LUFS integrated, then a look-ahead peak limiter; never dynamic normalisation
"""
import os, json, subprocess, math
import numpy as np, soundfile as sf
import pyloudnorm as pyln
from scipy import signal, ndimage

SR = 48000
MUSIC = '/tmp/nteco/music'
BED_LU = 25.5         # bed under the voice while he talks: 16 in the first new mix, 23 after "50% quieter" (the four films of 25 Nov), 21 from film five ("about 15% louder ... almost too quiet now"), 25.5 from film six (26 Nov 2026: "Music is also slightly too high, make it 40% quieter": 40% less amplitude is 4.4 dB)
SWELL_DB = 4.0        # extra in pauses (with hold and a slow release, so the breaths between sentences barely move it)
LONG_DB = 3.0         # and more again in long clear stretches (title card, chapter breaths, the end): from 0.8 s clear of speech
TARGET_LUFS = -16.0
CEIL = 10 ** (-2.0 / 20)   # sample ceiling; true peak lands about -1.5 dBTP after AAC
# effects, LU under the voice (measured as the loudest 400 ms of the one-shot)
FX_LU = dict(tap=21.0, soft=24.0, roll=21.0, run=22.0, thud=18.0, paper=17.0, marker=17.0, hit=13.0)
meter = pyln.Meter(SR)


def load(p, ch=2):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'], capture_output=True, check=True)
    x = np.frombuffer(r.stdout, np.float32)
    return x.reshape(-1, ch).copy() if ch > 1 else x.copy()


KW = [(np.array([1.53512485958697, -2.69169618940638, 1.19839281085285]), np.array([1.0, -1.69065929318241, 0.73248077421585])),
      (np.array([1.0, -2.0, 1.0]), np.array([1.0, -1.99004745483398, 0.99007225036621]))]


def lufs(x, mask=None, pre=()):
    """BS.1770 integrated loudness (48 kHz), worked through in 30 s pieces so a whole film fits in memory. mask (one bool a
    sample) keeps only the 400 ms blocks that lie wholly inside it; pre adds filters ahead of the K-weighting."""
    x = np.asarray(x)
    if x.ndim == 1:
        x = x[:, None]
    nch = x.shape[1]
    filt = list(pre) + KW
    zi = [[signal.lfilter_zi(b, a) * 0.0 for (b, a) in filt] for _ in range(nch)]
    step = SR // 10
    ms = []
    CH = 30 * SR
    for o in range(0, len(x), CH):
        q = x[o:o + CH].astype(np.float64)
        e = np.zeros(len(q))
        for c in range(nch):
            y = q[:, c]
            for i, (b, a) in enumerate(filt):
                y, zi[c][i] = signal.lfilter(b, a, y, zi=zi[c][i])
            e += y * y
        ms.append(e)
    e = np.concatenate(ms) if ms else np.zeros(0)
    nst = len(e) // step
    if nst < 4:
        return -70.0
    st = e[:nst * step].reshape(nst, step).mean(1)
    blk = (st[:-3] + st[1:-2] + st[2:-1] + st[3:]) / 4
    if mask is not None:
        mk = np.asarray(mask)[:nst * step].reshape(nst, step).all(1)
        ok = mk[:-3] & mk[1:-2] & mk[2:-1] & mk[3:]
        blk = blk[ok]
    L = -0.691 + 10 * np.log10(blk + 1e-15)
    blk = blk[L > -70]
    if len(blk) == 0:
        return -70.0
    rel = -0.691 + 10 * np.log10(blk.mean()) - 10
    blk = blk[-0.691 + 10 * np.log10(blk) > rel]
    return float(-0.691 + 10 * np.log10(blk.mean()))


def biquad(kind, f0, gain_db=0.0, q=0.707):
    A_ = 10 ** (gain_db / 40); w = 2 * math.pi * f0 / SR; cw, sw = math.cos(w), math.sin(w); al = sw / (2 * q)
    if kind == 'hp':
        b = [(1 + cw) / 2, -(1 + cw), (1 + cw) / 2]; a = [1 + al, -2 * cw, 1 - al]
    elif kind == 'peak':
        b = [1 + al * A_, -2 * cw, 1 - al * A_]; a = [1 + al / A_, -2 * cw, 1 - al / A_]
    elif kind == 'lowshelf':
        s = 2 * math.sqrt(A_) * al
        b = [A_ * ((A_ + 1) - (A_ - 1) * cw + s), 2 * A_ * ((A_ - 1) - (A_ + 1) * cw), A_ * ((A_ + 1) - (A_ - 1) * cw - s)]
        a = [(A_ + 1) + (A_ - 1) * cw + s, -2 * ((A_ - 1) + (A_ + 1) * cw), (A_ + 1) + (A_ - 1) * cw - s]
    b, a = np.array(b) / a[0], np.array(a) / a[0]
    return b, a


def bed_eq(x):
    """clear room for the voice: rumble out, bass a little lower, a gentle dip where speech is understood"""
    for f in (biquad('hp', 35, q=0.7), biquad('lowshelf', 120, -4.0, 0.7), biquad('peak', 2500, -3.0, 0.9)):
        x = signal.lfilter(*f, x, axis=0)
    return x.astype(np.float32)


class Bed:
    """one music track, levelled to -14 LUFS, with a seamless loop point in case a film needs more than the track holds"""

    def __init__(self, path):
        self.name = os.path.basename(path).rsplit('.', 1)[0]
        x = bed_eq(load(path))
        x *= 10 ** ((-14.0 - lufs(x)) / 20)
        self.x = x
        # where the outro fade starts: last 1 s window within 6 dB of the track's median level
        w = SR
        lv = np.array([10 * np.log10(np.mean(x[i:i + w] ** 2) + 1e-12) for i in range(0, len(x) - w, w // 2)])
        med = np.median(lv)
        ok = np.where(lv > med - 6)[0]
        self.end = (ok[-1] * w // 2 + w) / SR if len(ok) else len(x) / SR
        self.loop = None

    def find_loop(self):
        """jump from late in the track back to early, where the sound matches best (spectral shape over 3 s), then
        refine to the sample by waveform correlation; crossfade 1.5 s"""
        x = self.x.mean(1)
        hop, nfft = 960, 4096
        f, t, Z = signal.stft(x, SR, nperseg=nfft, noverlap=nfft - hop, boundary=None)
        edges = np.geomspace(40, 12000, 25)
        B = np.stack([np.abs(Z[(f >= edges[i]) & (f < edges[i + 1])]).mean(0) for i in range(24)], 1)
        B = np.log(B + 1e-6)
        fps = SR / hop
        L = len(B)
        win = int(3 * fps)
        e_lo, e_hi = int((self.end - 45) * fps), int((self.end - 6) * fps)
        s_lo, s_hi = int(8 * fps), int(min(60, self.end * 0.35) * fps)
        best = (1e9, 0, 0)
        for d in range(max(e_lo - s_hi, int(20 * fps)), e_hi - s_lo):      # a loop of at least 20 s
            es = np.arange(max(e_lo, s_lo + d), min(e_hi, s_hi + d))
            if len(es) == 0 or es[0] - win < 0:
                continue
            diff = np.abs(B[es[0] - win:es[-1] + 1] - B[es[0] - win - d:es[-1] + 1 - d]).mean(1)
            cs = np.concatenate([[0], np.cumsum(diff)])
            sc = (cs[win:] - cs[:-win])[:len(es)] / win
            i = int(np.argmin(sc))
            if sc[i] < best[0]:
                best = (sc[i], es[i], es[i] - d)
        e, s = int(best[1] * hop), int(best[2] * hop)
        # refine by waveform correlation of the next 2 s, within +-25 ms
        r = int(0.025 * SR)
        a = x[e:e + 2 * SR]
        cands = [(np.dot(a, x[s + k:s + k + len(a)]), k) for k in range(-r, r + 1, 8)]
        k = max(cands)[1]
        if best[0] >= 1e9 or e - (s + k) < 10 * SR:
            raise RuntimeError(f'{self.name}: no usable loop point')
        self.loop = (e, s + k)
        return best[0], e / SR, (s + k) / SR

    def play(self, pos, dur):
        """dur seconds from position pos (seconds), looping when needed; returns (audio, new position)"""
        n = int(round(dur * SR))
        out = np.zeros((n, 2), np.float32)
        p, o = int(round(pos * SR)), 0
        xf = int(1.5 * SR)
        stop = int(self.end * SR) - int(0.5 * SR)
        if getattr(self, 'to_end', False):          # the finale plays into its own fade
            stop = len(self.x)
        while o < n:
            need = n - o
            if p + need <= stop:
                out[o:n] = self.x[p:p + need]
                p += need
                break
            if self.loop is None:
                self.find_loop()
            e, s = self.loop
            if p >= e:
                p = s
                continue
            take = min(e - p, need)
            out[o:o + take] = self.x[p:p + take]
            o += take; p += take
            if o >= n:
                break
            m = min(xf, n - o)
            g = np.linspace(0, 1, xf)[:m, None]
            out[o:o + m] = self.x[e:e + m] * np.cos(g * np.pi / 2) + self.x[s:s + m] * np.sin(g * np.pi / 2)
            o += m; p = s + m
        return out, p / SR


def duck_curve(v, n):
    """0 while he talks, 1 in clear pauses, at 100 points a second: 120 ms look-ahead, 300 ms hold, 80 ms down, 800 ms up"""
    blk = SR // 100
    nb = n // blk + 1
    vv = np.zeros(nb * blk, np.float32); vv[:min(len(v), n)] = v[:n]
    rms = np.sqrt((vv.reshape(nb, blk) ** 2).mean(1))
    act = (20 * np.log10(rms + 1e-9) > -42).astype(float)
    act = ndimage.maximum_filter1d(act, 31, origin=15, mode='constant')   # hold 300 ms after he stops
    act = np.concatenate([act[12:], np.zeros(12)])                       # and go down 120 ms before he starts
    out = np.empty(nb); y = 1.0
    ad, au = 1 - math.exp(-1 / 8), 1 - math.exp(-1 / 80)
    for i in range(nb):
        tgt = 1.0 - act[i]
        y += (tgt - y) * (ad if tgt < y else au)
        out[i] = y
    # distance to the nearest speech, both ways, for the long-gap lift (it comes down 0.8 s before he speaks again)
    raw = (20 * np.log10(rms + 1e-9) > -42)
    idx = np.where(raw)[0]
    pos = np.arange(nb)
    if len(idx):
        j = np.clip(np.searchsorted(idx, pos), 0, len(idx) - 1)
        dist = np.minimum(np.abs(idx[j] - pos), np.abs(idx[np.maximum(j - 1, 0)] - pos)) / 100
    else:
        dist = np.full(nb, 99.0)
    long_ = np.clip((dist - 0.8) / 1.0, 0, 1)
    return out, long_


def limiter(x, look=0.004, rel=0.06):
    """look-ahead peak limiter, in place, in 30 s pieces (each with 0.5 s either side, so the joins are exact): the gain is
    never above what the loudest sample needs, with smooth ramps in and out"""
    La = int(look * SR) * 2 + 1
    Lr = int(rel * SR)
    CH, MG = 30 * SR, SR // 2
    gmin = 1.0
    n = len(x)
    gains = []
    for o in range(0, n, CH):
        a, b = max(o - MG, 0), min(o + CH + MG, n)
        peak = np.abs(x[a:b]).max(1)
        g = np.minimum(1.0, CEIL / np.maximum(peak, 1e-9))
        g = ndimage.minimum_filter1d(g, La * 2 + 1)
        g = ndimage.uniform_filter1d(g, La)
        g2 = ndimage.uniform_filter1d(ndimage.minimum_filter1d(g, Lr * 2 + 1), Lr)
        g = np.minimum(g, g2)[o - a:o - a + min(CH, n - o)]
        gains.append(g.astype(np.float32))
        gmin = min(gmin, float(g.min()))
    for i, o in enumerate(range(0, n, CH)):
        x[o:o + len(gains[i])] *= gains[i][:, None]
    return x, float(20 * np.log10(gmin))


def fx_bank():
    bank = {}
    for k, f in dict(tap='tap', soft='tap', roll='roll', run='roll', thud='thud', paper='paper', marker='marker', hit='hit').items():
        x = load(f'{MUSIC}/sfx/{f}.mp3')
        if f == 'hit':
            x = signal.lfilter(*biquad('hp', 38, q=0.7), x, axis=0).astype(np.float32)
        # loudest 400 ms
        w = int(0.4 * SR)
        xs = np.concatenate([x, np.zeros((w, 2), np.float32)])
        mx = max(meter.integrated_loudness(xs[i:i + w].astype(np.float64)) if np.abs(xs[i:i + w]).max() > 1e-5 else -99
                 for i in range(0, max(len(x) - w // 2, 1), w // 4))
        # where the sound 'lands' (its loudest 20 ms), so the sound is placed with that instant on the cue
        e = np.abs(x).max(1)
        land = int(np.argmax(ndimage.uniform_filter1d(e, int(0.02 * SR))))
        bank[k] = (x, mx, land)
    return bank


# Typing and number ticks (1 Dec 2026, Rachel: typing and number-tick sound effects, Tycoon Media style).
# Keystrokes are cut from one ElevenLabs Sound Effects take (music/sfx/typing_raw.mp3 -> keys.npy, 32 keys), the tick from
# another (tick_raw.mp3 -> tick.npy). A word or line appearing ('soft') types a short burst; a quotation or headline card
# ('paper') types a longer one; a counting number ('roll', t -> x) ticks along its own ease-out (1-(1-u)^3), fast at first
# and slowing as it settles, with a slightly firmer last tick on the landing. The picture is not touched.
TYPING = True
KEY_LU = 15.0      # a typing burst, loudest 400 ms, LU under the voice
TICK_LU = 15.0     # a run of ticks, loudest 400 ms, LU under the voice


def _bank_level(y):
    w = int(0.4 * SR)
    ys = np.concatenate([y, np.zeros((w, 2), np.float32)])
    return max(meter.integrated_loudness(ys[i:i + w].astype(np.float64)) if np.abs(ys[i:i + w]).max() > 1e-5 else -99
               for i in range(0, max(len(y) - w // 2, 1), w // 8))


def type_ticks(EV, n, voice_lufs, t0=0.0, seed=7):
    rng = np.random.default_rng(seed + 101)
    keys = np.load(f'{MUSIC}/sfx/keys.npy')
    tick = np.load(f'{MUSIC}/sfx/tick.npy')
    out = np.zeros((n, 2), np.float32)

    def burst_times(t, k):
        ts, x = [], t
        for _ in range(k):
            ts.append(x); x += rng.uniform(0.055, 0.095)
        return ts

    def tick_times(ta, tb):
        d = tb - ta
        N = int(np.clip(round(d * 16), 6, 30))
        ts = [ta + (1 - (1 - j / N) ** (1 / 3)) * d for j in range(N + 1)]
        keep = [ts[0]]
        for x in ts[1:]:
            if x - keep[-1] >= 0.045:
                keep.append(x)
        if tb - keep[-1] > 1e-3:
            keep.append(tb)
        return keep

    def place(buf, s, y, g, pan):
        y = np.stack([y * g * math.cos((pan + 1) * math.pi / 4) * math.sqrt(2), y * g * math.sin((pan + 1) * math.pi / 4) * math.sqrt(2)], 1)
        a, b = max(s, 0), min(s + len(y), len(buf))
        if b > a:
            buf[a:b] += y[a - s:b - s]
    # calibrate: a reference burst of 7 keys and a reference run of ticks over 1 s, each set to its LU under the voice
    ref = np.zeros((int(1.2 * SR), 2), np.float32)
    for j, x in enumerate(np.arange(7) * 0.075):
        place(ref, int(x * SR), keys[j % len(keys)], 1.0, 0.0)
    gk = 10 ** ((voice_lufs - KEY_LU - _bank_level(ref)) / 20)
    ref = np.zeros((int(1.4 * SR), 2), np.float32)
    for x in tick_times(0.0, 1.0):
        place(ref, int(x * SR), tick, 1.0, 0.0)
    gt = 10 ** ((voice_lufs - TICK_LU - _bank_level(ref)) / 20)

    def pitch(y, r):
        m = int(len(y) / r)
        return np.interp(np.arange(m) * r, np.arange(len(y)), y).astype(np.float32)

    busy_until = -9.0
    nk = nt = 0
    for kind, t, x in sorted(EV, key=lambda e: e[1]):
        if kind in ('soft', 'paper'):
            k = int(rng.integers(5, 9)) if kind == 'soft' else int(rng.integers(10, 14))
            tt = t + (0.1 if kind == 'paper' else 0.0)
            if tt < busy_until - 0.15:          # still typing the last one: don't pile a second burst on it
                continue
            ts = burst_times(tt, k)
            busy_until = ts[-1] + 0.08
            pan = rng.uniform(-0.15, 0.15)
            for j, s in enumerate(ts):
                y = pitch(keys[int(rng.integers(len(keys)))], rng.uniform(0.95, 1.05))
                g = gk * 10 ** (rng.uniform(-2.0, 1.0) / 20) * (0.8 if j == len(ts) - 1 else 1.0)
                place(out, int(round((s - t0) * SR)), y, g, pan + rng.uniform(-0.05, 0.05))
                nk += 1
        elif kind == 'roll' and x is not None and x - t >= 0.3:
            ts = tick_times(t, x)
            for j, s in enumerate(ts):
                last = j == len(ts) - 1
                y = pitch(tick, rng.uniform(0.97, 1.03) * (0.92 if last else 1.0))
                g = gt * 10 ** ((rng.uniform(-1.0, 0.5) + (3.0 if last else 0.0)) / 20)
                place(out, int(round((s - t0) * SR)), y, g, 0.0)
                nt += 1
    print('typing keys', nk, 'ticks', nt)
    return out


def effects(EV, n, voice_lufs, t0=0.0, seed=7):
    """effects stem (n samples from t0). EV: (kind, t, extra) with kinds roll (extra = end), land, marker, paper, lift, soft,
    run, title"""
    rng = np.random.default_rng(seed)
    bank = fx_bank()
    out = np.zeros((n, 2), np.float32)
    last = dict(tap=-9.0, roll=-9.0, thud=-9.0)
    used = dict()
    plan = []
    for kind, t, x in sorted(EV, key=lambda e: e[1]):
        if kind == 'roll':
            plan.append(('roll', x, 'roll'))          # the roll lands with the number
        elif kind == 'land':
            plan.append(('thud', t, 'thud'))
        elif kind == 'lift':
            plan.append(('tap', t, 'tap'))
        elif kind == 'soft':
            plan.append(('soft', t, 'tap'))
        elif kind == 'run':
            plan.append(('run', t + 0.07 * max(int(x or 1) - 1, 0), 'roll'))
        elif kind in ('paper', 'marker'):
            plan.append((kind, t, kind))
        elif kind == 'title':
            plan.append(('hit', t, 'hit'))
    if TYPING:
        out += type_ticks(EV, n, voice_lufs, t0, seed)
        # the typing replaces the soft tap on words, the ticks replace the roll on counting numbers (they land with it)
        plan = [p for p in plan if p[0] not in ('soft', 'roll')]
    for k, t, grp in sorted(plan, key=lambda p: p[1]):
        gap = {'tap': 0.30, 'roll': 0.45, 'thud': 0.6}.get(grp, 0.0)
        if grp in last and t - last[grp] < gap:
            continue
        if grp in last:
            last[grp] = t
        x, mx, land = bank[k]
        g_db = voice_lufs - FX_LU[k] - mx + rng.uniform(-1.5, 1.5)
        if k in ('tap', 'soft', 'thud', 'roll', 'run'):
            r = rng.uniform(0.94, 1.06)                # a little pitch and speed variation
            m = int(len(x) / r)
            y = np.stack([np.interp(np.arange(m) * r, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1).astype(np.float32)
            ld = int(land / r)
        else:
            y, ld = x, land
        pan = rng.uniform(-0.2, 0.2) if k in ('tap', 'soft') else 0.0
        y = y * (10 ** (g_db / 20))
        y[:, 0] *= math.cos((pan + 1) * math.pi / 4) * math.sqrt(2); y[:, 1] *= math.sin((pan + 1) * math.pi / 4) * math.sqrt(2)
        s = int(round((t - t0) * SR)) - ld
        a, b = max(s, 0), min(s + len(y), n)
        if b > a:
            out[a:b] += y[a - s:b - s]
            used[k] = used.get(k, 0) + 1
    return out, used


def music(segs, n, t0=0.0, beds=None, log=None):
    """segs: (start, end, bed, pos or None, 0, xf) in film seconds, contiguous. Each boundary gets an equal-power crossfade
    over start +- xf. Each bed keeps its own play position, so a bed that comes back carries on where it left off."""
    out = np.zeros((n, 2), np.float32)
    cursor = {}
    for i, (a, b, name, pos, _, xa) in enumerate(segs):
        xb = segs[i + 1][5] if i + 1 < len(segs) else 0.0
        fa, fb = a - xa, b + xb
        if fa >= t0 + n / SR:
            break
        p0 = pos if pos is not None else cursor.get(name, 0.0)
        y, p1 = beds[name].play(p0, fb - fa)
        cursor[name] = p1
        if log is not None:
            log.append((round(a, 2), round(b, 2), name, round(p0, 1), round(p1, 1), beds[name].loop and tuple(round(q / SR, 2) for q in beds[name].loop)))
        tt = np.arange(len(y)) / SR + fa
        g = np.ones(len(y))
        if xa > 0:
            g *= np.where(tt < a + xa, np.sin(np.clip((tt - (a - xa)) / (2 * xa), 0, 1) * np.pi / 2), 1.0)
        if xb > 0:
            g *= np.where(tt > b - xb, np.cos(np.clip((tt - (b - xb)) / (2 * xb), 0, 1) * np.pi / 2), 1.0)
        y = y * g[:, None].astype(np.float32)
        s = int(round((fa - t0) * SR))
        lo, hi = max(s, 0), min(s + len(y), n)
        if hi > lo:
            out[lo:hi] += y[lo - s:hi - s]
    return out


def plan_segments(chapters, trackmap, M, END, start_pos=None):
    """chapters: [(letter, first_id, last_id)] in film order. Consecutive chapters on one bed merge. A boundary sits in the
    breath between the last line of one chapter and the first of the next; the crossfade fills that breath (at least 1.2 s)."""
    start_pos = start_pos or {}
    segs = []
    for i, (L, f, l) in enumerate(chapters):
        name = trackmap[L]
        if segs and segs[-1][2] == name:
            segs[-1][1] = None
            continue
        if i == 0:
            a, xf = 0.0, 0.0
        else:
            pe = M[chapters[i - 1][2]]['cue'] + M[chapters[i - 1][2]]['len']
            nc = M[f]['cue']
            a = (pe + nc) / 2
            xf = max((nc - pe) / 2 - 0.1, 0.6)
        if segs:
            segs[-1][1] = a
        segs.append([a, None, name, start_pos.get(L), 0, xf])
    segs[-1][1] = END
    return [tuple(s) for s in segs]


def mix(v, EV, segs, beds, quiet, END, out_wav, t_up=None, t0=0.0, t1=None, fade_out=1.6, report=True):
    """v: voice stem (mono, film length). quiet: [(q0, q1)] music cut dead. t_up: after this the bed rises fully for the
    ending. Writes the master mix (48 kHz, stereo, 24-bit) for film time t0..t1."""
    t1 = END if t1 is None else t1
    n = int(round((t1 - t0) * SR))
    N = int(round(END * SR))
    a0 = int(round(t0 * SR))
    vv = np.zeros(n, np.float32)
    vv[:max(min(n, len(v) - a0), 0)] = v[a0:a0 + n]
    vl = lufs(v[:N])
    log = []
    mus = music(segs, n, t0, beds, log)
    ml = lufs(mus)
    mg = 10 ** ((vl - BED_LU - ml) / 20)            # the bed level: BED_LU under the voice
    d, lg = duck_curve(vv, n)
    tt100 = (np.arange(len(d)) + 0.5) / 100 + t0
    t1k = np.arange(n // 48 + 2) / 1000 + t0
    sw = np.interp(t1k, tt100, d)
    lgs = np.interp(t1k, tt100, lg)
    if t_up is not None:
        up = np.clip((t1k - t_up) / 0.8, 0, 1)
        sw, lgs = np.maximum(sw, up), np.maximum(lgs, up)
    g1k = mg * 10 ** ((SWELL_DB * sw + LONG_DB * lgs) / 20)
    for q0, q1 in quiet:   # music stops dead, comes back quickly
        w = (t1k > q0 - 0.04) & (t1k < q1 + 0.35)
        g1k[w] *= np.clip(np.maximum((q0 - t1k[w]) / 0.04, (t1k[w] - q1) / 0.35), 0, 1)
    talk = np.interp(t1k, tt100, d) < 0.15
    CH = 30 * SR
    for o in range(0, n, CH):
        tt = np.arange(o, min(o + CH, n)) / SR + t0
        mus[o:o + len(tt)] *= np.interp(tt, t1k, g1k).astype(np.float32)[:, None]
    vb = np.repeat(talk, 48)[:n]
    if len(vb) < n:
        vb = np.concatenate([vb, np.zeros(n - len(vb), bool)])
    if report:
        m_talk, m_gap = lufs(mus, vb), lufs(mus, ~vb)
        hp = [biquad('hp', 300, q=0.7)]
        ph_v, ph_m = lufs(vv, vb, hp), lufs(mus, vb, hp)
    fx, used = effects(EV, n, vl, t0)
    x = mus
    x += fx
    del fx
    x += vv[:, None]
    if t1 >= END - 1e-6:
        fo = int(fade_out * SR)
        x[-fo:] *= (np.linspace(1, 0, fo) ** 1.5).astype(np.float32)[:, None]
    # one fixed gain to the target loudness (measured on the whole film), then the limiter
    gl = TARGET_LUFS - lufs(x)
    x *= np.float32(10 ** (gl / 20))
    x, gr = limiter(x)
    sf.write(out_wav, x, SR, subtype='PCM_24')
    if report:
        print(f'{out_wav}: voice {vl:.1f} LUFS | bed while talking {m_talk:.1f} ({m_talk - vl:+.1f}), in pauses {m_gap:.1f} '
              f'({m_gap - vl:+.1f}) | phone-speaker check (above 300 Hz) bed {ph_m - ph_v:+.1f} under voice | master gain '
              f'{gl:+.1f} dB, limiter max {gr:.1f} dB | effects {used}')
        for r in log:
            print('  bed', r)
    return out_wav


def render(tag, v, EV, chapters, MM, END, trackmap, quiet, t_up, out, t1=None):
    """one film: plan the beds over its chapters, place the finale so its own ending lands on the last frame, mix"""
    segs = plan_segments(chapters, trackmap, MM, END)
    tl = END if t1 is None else t1
    need = sorted({s[2] for s in segs if s[0] - s[5] < tl})
    beds = {n: Bed(f'{MUSIC}/{tag}/{n}.mp3') for n in need}
    last = segs[-1]
    if last[2] in beds:
        a, b, nm, p, z, xa = last
        bd = beds[nm]
        bd.to_end = True
        segs[-1] = (a, b, nm, min(max(bd.end + 1.0 - (b - a) - xa, 0.0), len(bd.x) / SR - (b - a) - xa), z, xa)
    return mix(v, EV, segs, beds, quiet, END, out, t_up=t_up, t1=t1)
