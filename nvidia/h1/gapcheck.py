"""list stretches with no music under the narration:  python3 h1/gapcheck.py 5 6 7 8"""
import sys, json, numpy as np, soundfile as sf
for n in sys.argv[1:]:
    m, sr = sf.read(f'h1/out/h1_p{n}_music.wav'); v, _ = sf.read(f'h1/out/h1_p{n}_vo.wav'); TL = json.load(open(f'rm/src/h1_p{n}.json'))
    w = sr // 2; k = len(m) // w
    r = lambda x: 20 * np.log10(np.sqrt((x[:k * w].reshape(k, w, -1) ** 2).mean((1, 2))) + 1e-9)
    mr, vr = r(m), r(v); quiet = mr < -48; out = []; i = 0
    while i < k:
        if quiet[i]:
            j = i
            while j < k and quiet[j]: j += 1
            if (j - i) * .5 >= 4: out.append((i * .5, j * .5))
            i = j
        else: i += 1
    def scene(t): return next((s['name'] for s in TL['scenes'] if s['start'] <= t < s['start'] + s['dur']), '?')
    talk = vr > -40; mus = mr[talk & ~quiet].mean() if (talk & ~quiet).any() else 0
    print(f'P{n}: vo {vr[talk].mean():.1f} dB, music under vo {mus:.1f} dB, no-music stretches:', [(a, b, scene(a), scene(b - .5)) for a, b in out])
