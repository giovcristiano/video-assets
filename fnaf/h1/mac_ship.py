#!/usr/bin/env python3
"""Run on Rachel's Mac. Streams the FNAF render pack (fnaf/rm, fnaf/h1, fnaf/pack from the thread branch) as a tar to stdout,
fetching each file with the Mac's own gh login, so nothing big lands on the Mac's disk and no login goes to the box:
    python3 mac_ship.py | ssh -i ~/.ssh/nt_vast -o IdentitiesOnly=yes -p 17033 root@24.222.4.18 'mkdir -p /root/fnaf && tar x -C /root/fnaf'
"""
import io, json, subprocess, sys, tarfile, time
REPO, REF = 'giovcristiano/video-assets', 'claude/project-thread-xnonhu'
KEEP = ('fnaf/rm/', 'fnaf/h1/', 'fnaf/pack/')
def gh(path, raw=False):
    for t in range(5):
        r = subprocess.run(['gh', 'api'] + (['-H', 'Accept: application/vnd.github.raw'] if raw else []) + [path], capture_output=True)
        if r.returncode == 0: return r.stdout
        time.sleep(3 * (t + 1))
    sys.exit('failed: ' + path + ' ' + r.stderr.decode()[:300])
sha = json.loads(gh(f'repos/{REPO}/commits/{REF}'))['commit']['tree']['sha']
tree = json.loads(gh(f'repos/{REPO}/git/trees/{sha}?recursive=1'))
files = [e for e in tree['tree'] if e['type'] == 'blob' and e['path'].startswith(KEEP)]
sys.stderr.write(f"{len(files)} files, {sum(e['size'] for e in files) / 1e6:.0f} MB, truncated={tree.get('truncated')}\n")
out = tarfile.open(fileobj=sys.stdout.buffer, mode='w|')
for i, e in enumerate(files):
    data = gh(f"repos/{REPO}/git/blobs/{e['sha']}", raw=True)
    ti = tarfile.TarInfo(e['path'][len('fnaf/'):]); ti.size = len(data); ti.mode = 0o755 if e['mode'] == '100755' else 0o644
    out.addfile(ti, io.BytesIO(data))
    if i % 50 == 0: sys.stderr.write(f'{i}/{len(files)}\n')
out.close(); sys.stderr.write('SHIPPED\n')
