"""Original procedural focus music for the style tests. Everything is synthesised from scratch."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
rng = np.random.default_rng(7)


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'low', fs=SR, output='sos'), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'high', fs=SR, output='sos'), x)


def env(n, a=0.01, r=0.3, d=None):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    if d is not None:
        e *= np.exp(-t / d)
    rel = int(r * SR)
    if rel and rel < n:
        e[-rel:] *= np.linspace(1, 0, rel)
    return e


def add(buf, sig, start):
    i = int(start * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i]


def rhodes(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = (np.sin(2*np.pi*f*t) + 0.35*np.sin(2*np.pi*2*f*t)*np.exp(-t/0.4)
         + 0.12*np.sin(2*np.pi*3.01*f*t)*np.exp(-t/0.15))
    s *= (1 + 0.15*np.sin(2*np.pi*4.5*t))
    return s * env(n, 0.005, 0.25, d=1.6)


def piano(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.zeros(n)
    for k, (amp, dec) in enumerate([(1, 2.2), (.45, 1.4), (.25, .9), (.12, .5), (.06, .3)], 1):
        s += amp * np.sin(2*np.pi*f*k*(1+0.0004*k*k)*t) * np.exp(-t/dec)
    return s * env(n, 0.003, 0.3)


def saw(f, n, ph=0.0, top=4000.0):
    """Band-limited sawtooth (sum of sines up to `top` Hz): no aliasing grit, no DC. One cycle is built as a table and read with a
    phase counter, so the cost no longer grows with the number of harmonics (same sound as summing them directly)."""
    K = max(1, int(min(top, SR * .45) // f)); L = 4096; c = np.arange(L) / L; tab = np.zeros(L + 1)
    for k in range(1, K + 1): tab[:L] += np.sin(2 * np.pi * k * c) / k * (1 if k % 2 else -1)
    tab[L] = tab[0]; p = ((f * np.arange(n) / SR + ph) % 1.0) * L; i0 = p.astype(np.int64); fr = p - i0
    return (tab[i0] * (1 - fr) + tab[i0 + 1] * fr) * 2 / np.pi


def pad(freqs, dur, bright=1200):
    n = int(dur * SR); s = np.zeros(n)
    for f in freqs:
        for det in (-0.12, 0.0, 0.11): s += saw(f * (1 + det / 100), n, rng.random(), 3 * bright)
    s = lp(s / (3*len(freqs)), bright, 2)
    return s * env(n, 1.5, 1.5)


def square(f, dur, duty=0.5):
    n = int(dur * SR); t = np.arange(n) / SR
    return np.where((f*t) % 1 < duty, 1.0, -1.0)


def tri(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    return 2*np.abs(2*((f*t) % 1)-1)-1


def kick(gain=1.0):
    n = int(0.35*SR); t = np.arange(n)/SR
    f = 50 + 90*np.exp(-t/0.03)
    return gain*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/0.12)


def snare(gain=0.5):
    n = int(0.25*SR); t = np.arange(n)/SR
    nz = hp(rng.standard_normal(n), 1200)
    return gain*(nz*np.exp(-t/0.06)*0.6 + np.sin(2*np.pi*190*t)*np.exp(-t/0.05)*0.4)


def hat(gain=0.15):
    n = int(0.06*SR); t = np.arange(n)/SR
    return gain*hp(rng.standard_normal(n), 7000)*np.exp(-t/0.015)


DARK_ROOM = True   # False rebuilds the reverb every video before 25 Nov 2026 used (bright tail; see reverb)
DAMP = 1800


def reverb(x, t60=2.5, mix=0.3, width=0.45, pre=0.018):
    """Headphone-safe room. The old version gave each ear its own unrelated noise tail, so every note landed at a different
    level in each ear (up to 9 dB apart) and the bass went out of step between the ears. Now: the bass stays dry and centred
    (the send is high-passed at 180 Hz), both ears share one tail, and only a smaller second tail (`width`) differs between them.
    The wet share is 0.7 x mix, after an 18 ms pre-delay so the note itself stays clear."""
    n = int(t60 * SR); t = np.arange(n) / SR; send = hp(x, 180); d = int(pre * SR); k = int(.004 * SR); m = mix * .7

    def tail(seed):
        r = np.random.default_rng(seed); nz = r.standard_normal(n)
        if DARK_ROOM:   # 25 Nov 2026: highs die ~7x faster than lows, like a real room. The old tail kept everything up to 4.5 kHz for
            # the full t60, so every bright note attack became a 2-3 s hiss: Gio heard it as "static the whole time" on headphones.
            old = nz * np.exp(-6.9 * t / t60); old[:k] *= np.linspace(0, 1, k); old = lp(old, 4500); old /= np.sqrt(np.sum(old ** 2))
            ir = lp(nz, DAMP, 4) * np.exp(-6.9 * t / t60) + .4 * hp(lp(nz, 4000, 4), DAMP) * np.exp(-6.9 * t / (t60 * .14)); ir[:k] *= np.linspace(0, 1, k)
            ir *= np.sqrt(np.sum(lp(old, DAMP) ** 2) / np.sum(lp(ir, DAMP) ** 2))   # the warm part of the room stays exactly as loud as before
        else: ir = nz * np.exp(-6.9 * t / t60); ir[:k] *= np.linspace(0, 1, k); ir = lp(ir, 4500); ir /= np.sqrt(np.sum(ir ** 2))
        return np.concatenate([np.zeros(d), fftconvolve(send, ir)[: len(x) - d]])
    if DARK_ROOM: width *= .5   # without the old hiss filling both ears equally, the same width read 2-3.6 dB between ears; half the width reads 1-1.9
    c, sd = tail(1), tail(2); g = 1 / np.sqrt(1 + width ** 2)
    if DARK_ROOM: sd = hp(sd, 300, 4)   # the part that differs between the ears has no lows: bass stays identical left and right
    return np.stack([(1 - m) * x + m * g * (c + width * sd), (1 - m) * x + m * g * (c - width * sd)], 1)


def crackle(n, density=6, gain=0.04):
    s = np.zeros(n)
    idx = rng.integers(0, n, int(density*n/SR))
    s[idx] = rng.standard_normal(len(idx))
    s = lp(hp(s, 800), 6000)
    hiss = lp(rng.standard_normal(n), 4000) * 0.15
    return gain * (s*3 + hiss)


def brown(n):
    w = rng.standard_normal(n)
    b = np.cumsum(w)
    b = hp(b, 20)
    return b / np.max(np.abs(b))


def soft_limit(x, knee=0.8):
    """Leaves everything under the knee untouched and rounds off only the rare peak above it (the old tanh bent the whole mix)."""
    a = np.abs(x); return np.where(a <= knee, x, np.sign(x) * (knee + (1 - knee) * np.tanh((a - knee) / (1 - knee))))


def master(st, fade_in=1.5, fade_out=1.0, level=0.7, rms_db=None):
    """Fades and level only. No saturation: the old tanh on the whole mix added grit to every chord."""
    if st.ndim == 1:
        st = np.stack([st, st], 1)
    n = len(st)
    e = np.ones(n)
    fi = int(fade_in*SR); fo = int(fade_out*SR)
    e[:fi] = np.linspace(0, 1, fi)
    e[-fo:] = np.linspace(1, 0, fo)
    st = st * e[:, None]; st = st - st.mean(0)
    if rms_db is not None: return soft_limit(st / (np.sqrt((st ** 2).mean()) + 1e-12) * 10 ** (rms_db / 20), .85)
    return st / np.max(np.abs(st)) * level


# ---------------- tracks ----------------

def lofi(dur):
    n = int(dur*SR); m = np.zeros(n); d = np.zeros(n)
    bpm = 76; beat = 60/bpm; bar = beat*4
    chords = [[62, 65, 69, 72, 76], [55, 65, 69, 71, 76], [60, 64, 67, 71, 74], [57, 60, 64, 67, 71]]
    bass = [38, 43, 36, 45]
    t = 0.0; i = 0
    while t < dur:
        ch = chords[i % 4]
        for k, note in enumerate(ch):
            add(m, 0.16*rhodes(mtof(note), bar*0.95), t + 0.012*k)
        add(m, 0.10*rhodes(mtof(ch[2]+12), beat*1.2), t + beat*2.5)
        b = tri(mtof(bass[i % 4]), bar*0.9) * env(int(bar*0.9*SR), 0.01, 0.2)
        add(m, 0.35*lp(b, 400), t)
        for bt in range(4):
            sw = 0.06 if bt % 2 else 0
            if bt in (0, 2):
                add(d, kick(0.8), t+bt*beat)
            if bt in (1, 3):
                add(d, snare(0.35), t+bt*beat)
            add(d, hat(0.1), t+bt*beat)
            add(d, hat(0.06), t+bt*beat+beat/2+sw)
        t += bar; i += 1
    m = lp(m, 2600)
    mix = reverb(m, 2.0, 0.25) + np.stack([lp(d, 3500)]*2, 1)*0.8
    mix += np.stack([crackle(n)]*2, 1)
    return master(mix)


def piano_ambient(dur):
    n = int(dur*SR); m = np.zeros(n); p = np.zeros(n)
    beat = 1.0
    prog = [[48, 55, 59, 64, 67], [52, 55, 59, 62, 67], [53, 57, 60, 64, 69], [55, 59, 62, 64, 71]]
    t = 0.0; i = 0
    melody = [76, 74, 72, 71, 72, 74, 76, 79]
    while t < dur:
        ch = prog[i % 4]
        add(p, 0.5*pad([mtof(x) for x in ch[1:4]], 4.4, 900), t)
        for k, note in enumerate(ch + [ch[2]+12]):
            add(m, 0.22*piano(mtof(note), 3.0), t + k*beat*0.5)
        if i % 2 == 1:
            add(m, 0.18*piano(mtof(melody[(i//2) % 8]), 3.0), t + 2.5)
        t += 4.0; i += 1
    mix = reverb(m + p, 3.5, 0.45)
    return master(mix, 2.0)


def deep_brown(dur):
    n = int(dur*SR); t = np.arange(n)/SR
    b = lp(brown(n), 500) * 0.8
    drone = (np.sin(2*np.pi*55*t) + 0.5*np.sin(2*np.pi*82.41*t) + 0.25*np.sin(2*np.pi*110.3*t))
    drone *= 0.18*(0.7 + 0.3*np.sin(2*np.pi*t/12))
    tones = np.zeros(n)
    for s, note in [(6, 69), (18, 72), (30, 67), (40, 69)]:
        if s < dur:
            add(tones, 0.06*piano(mtof(note), 5.0), s)
    mix = reverb(b + drone + tones, 4.0, 0.35)
    return master(mix, 2.5, level=0.6)


def synth_arp(dur):
    n = int(dur*SR); m = np.zeros(n); d = np.zeros(n); p = np.zeros(n)
    bpm = 88; beat = 60/bpm; bar = beat*4; six = beat/4
    prog = [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]]
    t = 0.0; i = 0
    while t < dur:
        ch = prog[i % 4]
        add(p, 0.35*pad([mtof(x) for x in ch[:3]], bar*1.05, 1500), t)
        pattern = [0, 1, 2, 3, 2, 1, 2, 3] * 2
        for k, idx in enumerate(pattern):
            f = mtof(ch[idx] + 12)
            nn = int(six*0.9*SR); tt = np.arange(nn)/SR
            saw = 2*((f*tt) % 1)-1
            add(m, 0.12*saw*env(nn, 0.003, 0.05, d=0.12), t + k*six)
        add(d, kick(0.5), t); add(d, kick(0.5), t+2*beat)
        for bt in range(8):
            add(d, hat(0.05), t+bt*beat/2+beat/4)
        t += bar; i += 1
    m = lp(m, 1800)
    mix = reverb(m + p, 2.8, 0.35) + np.stack([lp(d, 3000)]*2, 1)*0.7
    return master(mix)


def chip(dur):
    n = int(dur*SR); m = np.zeros(n)
    bpm = 84; beat = 60/bpm; bar = beat*4; e8 = beat/2
    prog = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
    bass = [48, 45, 41, 43]
    mel = [[72, None, 76, 74, 72, None, 67, None], [69, None, 72, None, 76, 74, 72, None],
           [69, None, 65, None, 69, 72, None, None], [71, None, 74, 72, 71, None, 67, None]]
    t = 0.0; i = 0
    while t < dur:
        ch = prog[i % 4]
        for k in range(8):
            f = mtof(ch[k % 3] + 12)
            nn = int(e8*0.8*SR)
            add(m, 0.05*square(f, e8*0.8, 0.25)*env(nn, 0.002, 0.05, d=0.1), t+k*e8)
            note = mel[i % 4][k]
            if note:
                nn2 = int(e8*1.6*SR)
                add(m, 0.07*square(mtof(note), e8*1.6, 0.5)*env(nn2, 0.005, 0.1, d=0.35), t+k*e8)
        for k in range(4):
            nn = int(beat*0.9*SR)
            add(m, 0.18*tri(mtof(bass[i % 4]), beat*0.9)*env(nn, 0.002, 0.05), t+k*beat)
        t += bar; i += 1
    m = lp(m, 3200)
    return master(reverb(m, 1.2, 0.2), level=0.6)


TRACKS = {'lofi': lofi, 'piano': piano_ambient, 'brown': deep_brown, 'arp': synth_arp, 'chip': chip}


def render(name, dur, path):
    import wave
    st = TRACKS[name](dur)
    pcm = (st * 32767).astype(np.int16)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())


if __name__ == '__main__':
    import sys
    dur = float(sys.argv[2])
    render(sys.argv[1], dur, sys.argv[3])
