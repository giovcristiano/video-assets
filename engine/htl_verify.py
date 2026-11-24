"""Checks on the finished Hampton Inn film.
usage: python3 engine/htl_verify.py <film.mp4> <frame,frame,...>
For each frame n: decode it from the film, draw frames n-1, n, n+1 afresh, put all through the same yuv420p round trip,
and report the mean absolute difference to each. The film's frame should be closest to the fresh frame n, with a small
difference (only x264's loss). Then: frame count, packet timestamps, and decode errors over the whole file."""
import sys, subprocess, json
import numpy as np
sys.path.insert(0, '/home/claude/eco/engine')
import htl as sev
from core import frame, W, H

FILM = sys.argv[1]


def yuv_roundtrip(bgra):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-i', '-', '-vf', 'format=yuv420p,format=rgb24',
                        '-f', 'rawvideo', '-'], input=bgra.tobytes(), capture_output=True)
    return np.frombuffer(p.stdout, np.uint8).reshape(H, W, 3).astype(np.int16)


def film_frame(n):
    t = max(n / 30 - 0.004, 0)
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.4f}', '-i', FILM, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    return np.frombuffer(p.stdout, np.uint8).reshape(H, W, 3).astype(np.int16)


def fresh(n):
    s = frame(sev.draw, n / 30)
    return yuv_roundtrip(s.toarray(colorType=__import__('skia').kBGRA_8888_ColorType))


if __name__ == '__main__':
    frames = [int(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else []
    worst = 0.0
    bad = []
    for n in frames:
        f = film_frame(n)
        d = {k: float(np.mean(np.abs(f - fresh(k)))) for k in (n - 1, n, n + 1) if k >= 0}
        best = min(d, key=d.get)
        worst = max(worst, d[n])
        flag = '' if best == n else '  <-- closest is %d' % best
        if best != n and d[best] < d[n] - 0.05:
            bad.append(n)
        print(n, ' '.join('%d:%.2f' % (k, v) for k, v in sorted(d.items())), flag, flush=True)
    print('worst difference at the right frame: %.2f; frames closer to a neighbour: %s' % (worst, bad))
    nb = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets,nb_frames', '-of', 'json', FILM],
                        capture_output=True, text=True).stdout
    print('video', json.loads(nb)['streams'][0])
    pts = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'packet=pts', '-of', 'csv=p=0', FILM], capture_output=True, text=True).stdout.split()
    pts = sorted(int(x) for x in pts)
    step = pts[1] - pts[0]
    gaps = [i for i in range(1, len(pts)) if pts[i] - pts[i - 1] != step]
    print('packets', len(pts), 'first pts', pts[0], 'step', step, 'irregular steps', len(gaps), gaps[:5])
    err = subprocess.run(['ffmpeg', '-v', 'error', '-i', FILM, '-f', 'null', '-'], capture_output=True, text=True).stderr
    print('decode errors:', len([l for l in err.splitlines() if l.strip()]))
