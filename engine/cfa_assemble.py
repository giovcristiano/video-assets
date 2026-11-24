"""(-ss must be the keyframe time rounded UP to the microsecond: even +0.001 s makes ffmpeg mark the keyframe as discarded, and the cut starts one frame late.)
Cut the finished pieces around the keyframe-aligned patches, check every cut, write the concat list.
Each cut: (out, source, first frame in source, frame count). Pieces are 120 s; frame n of the film = 3600*piece + local frame."""
import subprocess, hashlib, sys, os, math
import cfa_fullcheck as FC
SEG = '/home/claude/eco/cfa/seg'
FPS = 30

def run(a):
    return subprocess.run(a, capture_output=True, text=True)

def nframes(f):
    r = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f])
    return int(r.stdout.strip())

def frame_md5(f, n):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'select=eq(n\\,{n})', '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], capture_output=True)
    return hashlib.md5(r.stdout).hexdigest()[:12]

def cut(out, src, first, count):
    if os.path.exists(out):
        return
    if first == 0:
        a = ['ffmpeg', '-v', 'error', '-y', '-i', src, '-map', '0:v', '-frames:v', str(count), '-c', 'copy', out]
    else:
        a = ['ffmpeg', '-v', 'error', '-y', '-ss', f'{math.ceil(first / FPS * 1e6) / 1e6:.6f}', '-i', src, '-map', '0:v', '-frames:v', str(count), '-c', 'copy', out]
    r = run(a)
    assert r.returncode == 0, r.stderr

CUTS = [  # (name, piece, first local frame, count)
    ('p1_h', 1, 0, 813), ('p1_m', 1, 1116, 2209),
    ('p3_h', 3, 0, 1125), ('p3_t', 3, 1500, 2100),
    ('p4_h', 4, 0, 691), ('p4_m', 4, 915, 2275), ('p4_t', 4, 3529, 71),
    ('p7_h', 7, 0, 1470), ('p7_t', 7, 2010, 1590),
]
ORDER = ['p0a', 'fix_p0', 'p0c',
         'p1_h', 'patch/c06', 'p1_m', 'fix_p1', 'p1c',
         'p2',
         'p3_h', 'patch/e07b', 'p3_t',
         'p4_h', 'patch/f05', 'p4_m', 'patch/g08', 'p4_t',
         'p5', 'p6',
         'p7_h', 'patch/j12', 'p7_t',
         'p8', 'p9']

if __name__ == '__main__':
    ok = True
    for name, p, first, count in CUTS:
        if len(sys.argv) > 1 and name not in sys.argv[1:]:
            continue
        out, src = f'{SEG}/{name}.mp4', f'{SEG}/p{p}.mp4'
        cut(out, src, first, count)
        n = nframes(out)
        got = FC.md5s(out)[0]
        want = FC.cached(f'p{p}')[first:first + count]
        same = sum(1 for x, y in zip(got, want) if x == y)
        good = n == count and len(got) == count and same == count
        ok &= good
        print(f'{name}: {n}/{count} frames, {same} identical to p{p} frames {first}-{first + count - 1}', 'OK' if good else 'BAD')
    total = 0
    with open(f'{SEG}/concat.txt', 'w') as fh:
        for o in ORDER:
            f = f'{SEG}/{o}.mp4'
            n = nframes(f)
            total += n
            fh.write(f"file '{f}'\n")
    print('total frames', total, 'expected 35529', 'OK' if total == 35529 else 'BAD')
    sys.exit(0 if ok and total == 35529 else 1)
