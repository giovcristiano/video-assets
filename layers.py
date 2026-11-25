"""Layer-by-layer listening test (Gio, 25 Nov 2026: "start with DEAD silence and send me one version EACH where you add ONE thing,
I'll tell you the number where it goes from good to bad"). Pizza video: pool song 20, 30 s where every part plays, every layer at
exactly its level in the video. Writes samples/layers/NN-plus-<thing>.mp3."""
import sys, subprocess, numpy as np
import music as M, music_long as ML, amb2, hourly as H, hour
from audio3 import soft_tone, env
SR = M.SR; A, B = 28.0, 58.0; OUT = 'samples/layers'


def chip(i, parts, echo, bars=64):
    """music_long.song with a switch for each part (same notes, same seeds)."""
    key, bpm, prog, lead = ML.KEYS[i % len(ML.KEYS)], ML.BPMS[i % len(ML.BPMS)], ML.PROGS[(i * 3) % len(ML.PROGS)], ML.LEADS[i % 3]
    r = np.random.default_rng(100 + i); beat = 60 / bpm; bar = 4 * beat; e8 = beat / 2
    n = int((bars * bar + 5) * SR); out = np.zeros(n); dr = np.zeros(n); scale = [0, 2, 4, 7, 9, 12, 14, 16]
    motif = lambda: [int(r.integers(0, len(scale))) if r.random() < .66 else None for _ in range(16)]
    mA, mB = motif(), motif(); updown = i % 2 == 0; soft_drums = i % 3 == 1
    for b in range(bars):
        sec = ML.SECS[min(len(ML.SECS) - 1, b * len(ML.SECS) // bars)]; t = b * bar; ch = prog[b % len(prog)]; root = key + ch[0]
        for iv in ch:
            nn = int(bar * .98 * SR); x = (.032 if sec == 'break' else .045) * soft_tone(M.mtof(key - 12 + iv), bar * .98, 'pulse') * M.env(nn, .2, .4)
            if 'chords' in parts: M.add(out, x, t)
        if sec not in ('intro', 'break') or (sec == 'intro' and b >= 2):
            for k in (0, 2):
                nn = int(beat * 1.8 * SR); x = .16 * soft_tone(M.mtof(root - 12), beat * 1.8, 'tri') * env(nn, .01, .6)
                if 'bass' in parts: M.add(out, x, t + k * beat)
        if not (sec == 'outro' and b >= bars - 2):
            order = [0, 1, 2, 0, 1, 2, 1, 0] if updown else [0, 1, 2, 1, 0, 1, 2, 1]
            for k in range(8):
                iv = ch[order[k]] + (12 if k >= 4 else 0); nn = int(e8 * 1.5 * SR); x = .035 * soft_tone(M.mtof(key + iv), e8 * 1.5, 'bell') * env(nn, .004, .25)
                if 'bells' in parts: M.add(out, x, t + k * e8)
        if sec in ('A', 'A2', 'B'):
            m = mB if sec == 'B' else mA
            for k in range(8):
                idx = m[(b % 2) * 8 + k]
                if idx is None or (b % 4 == 3 and k > 5): continue
                note = key + 12 + scale[(idx + (1 if (sec == 'A2' and b % 4 == 2) else 0)) % len(scale)]; nn = int(e8 * 1.7 * SR)
                x = .075 * soft_tone(M.mtof(note), e8 * 1.7, lead) * env(nn, .01, .4)
                if 'lead' in parts: M.add(out, x, t + k * e8)
            for k in range(4):
                if k in (0, 2) and 'kick' in parts: M.add(dr, M.kick(.33), t + k * beat)
                if k in (1, 3) and 'snare' in parts: M.add(dr, M.snare(.06 if soft_drums else .12), t + k * beat)
                if 'hat' in parts: M.add(dr, M.hat(.05), t + k * beat + beat / 2)
        elif sec == 'break':
            nn = int(beat * 3 * SR); x = .06 * soft_tone(M.mtof(key + 12 + ch[2 if b % 2 else 1]), beat * 3, 'bell') * env(nn, .01, .9)
            if 'bells' in parts: M.add(out, x, t + beat * (b % 2))
    out = M.lp(out, 3600); mus = M.reverb(out, 2.2, .3) if echo else np.stack([(1 - .3 * .7) * out] * 2, 1)
    return mus + np.stack([M.lp(dr, 4000)] * 2, 1) * .55


ALL = ['chords', 'bass', 'bells', 'lead', 'kick', 'snare', 'hat']
a, b = int(A * SR), int(B * SR); n = b - a


def save(i, name, x):
    x = np.asarray(x, np.float32).copy(); f = int(.3 * SR); x[:f] *= np.linspace(0, 1, f)[:, None]; x[-f:] *= np.linspace(1, 0, f)[:, None]
    hour.write_wav(f'{OUT}/tmp.wav', x)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{OUT}/tmp.wav', '-c:a', 'libmp3lame', '-b:a', '192k', f'{OUT}/{i:02d}-{name}.mp3'], check=True); print(i, name, flush=True)


if __name__ == '__main__':
    full = chip(20, ALL, True); g = 10 ** (-15.7 / 20) / np.sqrt((full ** 2).mean()) * .62   # the master gain the real song gets, times the pool gain in the hour
    mus = lambda parts, echo: chip(20, parts, echo)[a:b] * g

    def fire_parts(N, seed=16, level=.015, roar=.85, crackle=.55, pops=.12):
        """amb2.fire split into its parts, drawing the same random numbers, scaled exactly as in the full fire."""
        from amb2 import slow, events, kern, sparse, _place, nrm, bp, lp, hp, _centre_lows, PANS
        rng = np.random.default_rng(seed); crs = np.zeros((N, 2)); pps = np.zeros((N, 2)); breath = 1 + slow(N, .1, rng, .3); pans = PANS['fire']; q = 1.0 / len(pans)
        for th in pans:
            inten = np.clip(np.exp(1.5 * slow(N, .5, rng)) / np.e ** 1.5 * 1.6, 0, 1)
            cr = events(N, rng, [(1400, 1.6, 26 * crackle * q, .75, 1.0), (2500, 1.0, 34 * crackle * q, .75, .9), (4200, .6, 26 * crackle * q, .8, .7), (850, 3.2, 9 * crackle * q, .7, 1.0)], inten)
            k1, k2 = kern(2800, 2.2, rng), kern(360, 20, rng, 1.0); kk = 3.2 * k2; kk[:len(k1)] += 2.6 * k1; big = fftconvolve(sparse(N, pops * q, rng, .4), kk, 'same')
            _place(crs, cr, th); _place(pps, big, th)
        z = np.sqrt(((crs + pps) ** 2).mean()); crs /= z; pps /= z
        bb = np.cumsum(rng.standard_normal(N)); bb = bp(bb - lp(bb, 20, 1), 45, 330, 2); flut = 1 + .55 * nrm(lp(rng.standard_normal(N), 8, 2)) * .5 + .3 * slow(N, 1.2, rng)
        ro = nrm(bb * np.clip(flut, .2, 2.2)) * roar; hs = nrm(hp(rng.standard_normal(N), 5200, 2)) * (1 + slow(N, .8, rng, .5)) * .035
        full = _centre_lows((crs + pps + (ro + hs)[:, None]) * breath[:, None]); f = level / np.sqrt((full ** 2).mean()); thr = level * 16
        def mixp(c, p, r, h): return thr * np.tanh(_centre_lows((c * crs + p * pps + (r * ro + h * hs)[:, None]) * breath[:, None]) * f / thr)
        return mixp
    from scipy.signal import fftconvolve
    mixp = fire_parts(int(70 * SR))
    def bed(r, h, c, p, room):
        x = mixp(c, p, r, h)
        if room: amb2.FAR_DARK = False; x = amb2.far(x.astype(np.float32))
        return x[int(5 * SR):int(5 * SR) + n] * H.FIRE_GAIN
    save(1, 'dead-silence', np.zeros((n, 2)))
    for k, (name, upto) in enumerate([('soft-chords', 1), ('bass', 2), ('twinkly-bell-arpeggio', 3), ('melody', 4), ('kick-drum', 5), ('snare', 6), ('hi-hat', 7)]):
        save(k + 2, 'plus-' + name, mus(ALL[:upto], False))
    m = mus(ALL, True); save(9, 'plus-echo-on-the-music', m)
    save(10, 'plus-fire-low-roar', m + bed(1, 0, 0, 0, False))
    save(11, 'plus-fire-faint-high-hiss', m + bed(1, 1, 0, 0, False))
    save(12, 'plus-fire-crackles', m + bed(1, 1, 1, 0, False))
    save(13, 'plus-fire-pops', m + bed(1, 1, 1, 1, False))
    save(14, 'plus-fire-room-as-in-the-video-now', m + bed(1, 1, 1, 1, True))
