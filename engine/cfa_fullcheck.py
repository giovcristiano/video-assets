"""Frame-by-frame proof that the joined film is the pieces and patches it should be.
python3 cfa_fullcheck.py md5 <file...>   cache per-frame md5s of each file (decoded, video only)
python3 cfa_fullcheck.py film <film.mp4>   compare every frame of the film with the expected source frame"""
import subprocess, sys, os
SEG = '/home/claude/eco/cfa/seg'
MD = f'{SEG}/md5'
# (source file under seg/, first frame, count) in film order
PLAN = [('p0', 0, 1402), ('fix_p0', 0, 371), ('p0', 1773, 1827),
        ('p1', 0, 813), ('patch/c06', 0, 303), ('p1', 1116, 2209), ('fix_p1', 0, 208), ('p1', 3533, 67),
        ('p2', 0, 3600),
        ('p3', 0, 1125), ('patch/e07b', 0, 375), ('p3', 1500, 2100),
        ('p4', 0, 691), ('patch/f05', 0, 224), ('p4', 915, 2275), ('patch/g08', 0, 339), ('p4', 3529, 71),
        ('p5', 0, 3600), ('p6', 0, 3600),
        ('p7', 0, 1470), ('patch/j12', 0, 540), ('p7', 2010, 1590),
        ('p8', 0, 3600), ('p9', 0, 3129)]

def md5s(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-map', '0:v', '-f', 'framemd5', '-'], capture_output=True, text=True)
    assert r.returncode == 0, r.stderr
    return [l.split(',')[-1].strip() for l in r.stdout.splitlines() if l and not l.startswith('#')], r.stderr

def cached(name):
    f = f'{MD}/{name.replace("/", "_")}.txt'
    if not os.path.exists(f):
        h, err = md5s(f'{SEG}/{name}.mp4')
        open(f, 'w').write('\n'.join(h))
    return open(f).read().split('\n')

if __name__ == '__main__':
    if sys.argv[1] == 'md5':
        for n in sys.argv[2:]:
            print(n, len(cached(n)))
    else:
        film, err = md5s(sys.argv[2])
        print('film frames', len(film), 'decoder messages', len(err.strip().splitlines()) if err.strip() else 0)
        k, bad, kinds = 0, 0, {}
        for name, a, n in PLAN:
            src = cached(name)
            assert len(src) >= a + n, (name, len(src), a, n)
            miss = [i for i in range(n) if film[k + i] != src[a + i]]
            bad += len(miss)
            print(f'{name:12s} film {k:5d}-{k + n - 1:5d}  {"OK" if not miss else f"{len(miss)} differ, first at film frame {k + miss[0]}"}')
            k += n
        print('frames checked', k, 'of', len(film), '| differing', bad)
        sys.exit(0 if bad == 0 and k == len(film) else 1)
