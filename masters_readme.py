"""Writes the README of the earnd-masters branch from the mp4 files in the current folder (run inside a checkout of that branch)."""
import hashlib, os, glob, subprocess
CUR = [('1', 'Burger by the window', 'earnd-1-burger-by-the-window-v3.mp4'), ('2', 'The chef at his cart', 'earnd-2-the-chef-at-his-cart-v3.mp4'), ('3', 'Hot chocolate in the cabin', 'earnd-3-hot-chocolate-in-the-cabin-v3.mp4'),
       ('4', 'Ramen in the alley', 'earnd-4-ramen-in-the-alley-v3.mp4'), ('5', 'Pizza from the oven', 'earnd-5-pizza-from-the-oven-v3.mp4'), ('6', 'Three-course dinner (3 x 50 min work + 10 min break)', 'earnd-three-course-dinner-v2.mp4')]
RAW = 'https://github.com/giovcristiano/video-assets/raw/refs/heads/earnd-masters/'
def sha(f):
    h = hashlib.sha256()
    with open(f, 'rb') as fh:
        for b in iter(lambda: fh.read(1 << 22), b''): h.update(b)
    return h.hexdigest()
def length(f):
    s = int(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)); return f'{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}'
out = ['# earnd: masters', '', 'Finished videos for the earnd channel (study timers with the chef). Video files are stored with Git LFS. All are 1920x1080, 30 fps.', '',
       '## Upload these (current versions)', '', 'Rain and fire sit under the music (24 Nov 2026: "make the rain slightly quieter, the music should be the main focus"). Log in to GitHub, then open the link.', '',
       '| # | Video | File | Length | Size | Download |', '| --- | --- | --- | --- | --- | --- |']
shas = []
for n, name, f in CUR:
    if not os.path.exists(f): continue
    sz = os.path.getsize(f); shas.append((f, sha(f), sz)); out.append(f'| {n} | {name} | `{f}` | {length(f)} | {sz / 1e6:.0f} MB | [raw]({RAW}{f}) |')
old = sorted(set(glob.glob('*.mp4')) - {f for _, _, f in CUR})
if old: out += ['', '## Earlier versions (louder rain and fire; kept until the new ones are approved)', ''] + [f'- `{f}`' for f in old]
out += ['', '## sha256', ''] + [f'- `{f}`: `{s}` ({sz:,} bytes)' for f, s, sz in shas] + ['', 'The engine, stills, prompts, skill and upload kit are on the branch `earnd-kit`. The upload kit page: https://claude.ai/artifact/LeXxnpNF6RWgBwtjtFVMtc', '']
open('README.md', 'w').write('\n'.join(out)); print('\n'.join(f'{f} {s[:12]} {sz}' for f, s, sz in shas))
