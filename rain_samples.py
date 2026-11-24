"""Rain ideas for Gio to judge on headphones, and a before/after. Each rain file: 10 s of the rain alone (turned up), then the music comes in at the real mix."""
import os, subprocess
import numpy as np
import hour, amb2, music as M, music_long as ML, hpcheck
SR = M.SR; SEC = 32; N = SEC * SR; os.makedirs('samples', exist_ok=True)


def mp3(name, x):
    x = np.asarray(x, np.float32); f = int(.8 * SR); x[:f] *= np.linspace(0, 1, f, dtype=np.float32)[:, None]; x[-2 * f:] *= np.linspace(1, 0, 2 * f, dtype=np.float32)[:, None]
    hour.write_wav('samples/tmp.wav', x); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'samples/tmp.wav', '-c:a', 'libmp3lame', '-b:a', '256k', f'samples/{name}.mp3'], check=True); hpcheck.report(x.astype(np.float64), name)


song = ML.song(0) * .62; tune = song[30 * SR:30 * SR + N]
BEDS = {'rain-A-soft-and-distant': lambda n: amb2.far(amb2.rain(n, 11, 'window', .016), 3000, .5, .9) * .42,
        'rain-B-steady-shower': lambda n: amb2.shower(n, 11, .016) * .42,
        'rain-C-slow-drips': lambda n: amb2.dripping(n, 11, .016) * .5}
if __name__ == '__main__':
    t = np.arange(N) / SR; up = np.clip((t - 10) / 2, 0, 1)[:, None]   # 0 = rain alone, 1 = real mix
    for name, fn in BEDS.items(): mp3(name, fn(N) * (4.0 - 3.0 * up) + tune * up)
    # before / after: the same 28 seconds of the burger video. First the current file (old music, old rain), a pause, then the new music with rain A.
    old = hpcheck.load('out_full/earnd-1-burger-by-the-window-v3.mp4', 30, 28).astype(np.float32); m = 28 * SR; new = song[30 * SR:30 * SR + m] + BEDS['rain-A-soft-and-distant'](m)
    f = int(.6 * SR); r = np.linspace(0, 1, f, dtype=np.float32)[:, None]
    for x in (old, new): x[:f] *= r; x[-f:] *= r[::-1]
    mp3('before-then-after', np.concatenate([old, np.zeros((2 * SR, 2), np.float32), new, np.zeros((SR, 2), np.float32)]))
