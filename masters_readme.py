"""Writes the README of the earnd-masters branch (run inside a checkout of that branch; a light checkout with LFS pointers is fine).
Files that are LFS pointers are read from the pointer (oid, size); real files are hashed."""
import hashlib, os, glob, re

CUR = [('1', 'Burger by the window', 'earnd-1-burger-by-the-window-v4.mp4', '1:00:35'), ('2', 'The chef at his cart', 'earnd-2-the-chef-at-his-cart-v4.mp4', '1:00:36'),
       ('3', 'Hot chocolate in the cabin', 'earnd-3-hot-chocolate-in-the-cabin-v4.mp4', '1:00:35'), ('4', 'Ramen in the alley', 'earnd-4-ramen-in-the-alley-v4.mp4', '1:00:33'),
       ('5', 'Pizza from the oven', 'earnd-5-pizza-from-the-oven-v4.mp4', '1:00:36'), ('6', 'Three-course dinner (3 x 50 min work + 10 min break)', 'earnd-three-course-dinner-v3.mp4', '3:00:39'),
       ('7', 'Apple pie on the windowsill', 'earnd-7-apple-pie-on-the-windowsill.mp4', '1:00:34'), ('8', 'Fish and chips on the pier', 'earnd-8-fish-and-chips-on-the-pier.mp4', '1:00:36'),
       ('9', 'The night train (3 hours, 50/10 breaks)', 'earnd-9-the-night-train-3-hours.mp4', '3:00:36'), ('10', 'Campfire under the stars (5 hours, 50/10 breaks)', 'earnd-10-campfire-under-the-stars-5-hours-v2.mp4', '5:00:57'),
       ('11', 'The library at night (7 hours, 50/10 breaks)', 'earnd-11-the-library-at-night-7-hours.mp4', '7:01:17')]
RAW = 'https://github.com/giovcristiano/video-assets/raw/refs/heads/earnd-masters/'


def ident(f):
    with open(f, 'rb') as fh: head = fh.read(200)
    if head.startswith(b'version https://git-lfs'):
        t = open(f).read(); return re.search(r'sha256:([0-9a-f]+)', t).group(1), int(re.search(r'size (\d+)', t).group(1))
    h = hashlib.sha256()
    with open(f, 'rb') as fh:
        for b in iter(lambda: fh.read(1 << 22), b''): h.update(b)
    return h.hexdigest(), os.path.getsize(f)


out = ['# earnd: masters', '', 'Finished videos for the earnd channel (study timers with the chef). Video files are stored with Git LFS. All are 1920x1080, 30 fps.', '',
       '## Upload these (current versions)', '', 'All have the headphone mix: clean music, rain and fire soft and in the background. Log in to GitHub, then open the link.', '',
       '| # | Video | File | Length | Size | Download |', '| --- | --- | --- | --- | --- | --- |']
shas = []
for n, name, f, ln in CUR:
    if not os.path.exists(f): continue
    s, sz = ident(f); shas.append((f, s, sz)); out.append(f'| {n} | {name} | `{f}` | {ln} | {sz / 1e6:.0f} MB | [raw]({RAW}{f}) |')
old = sorted(set(glob.glob('*.mp4')) - {c[2] for c in CUR})
if old: out += ['', '## Earlier versions (old sound, do not upload)', ''] + [f'- `{f}`' for f in old]
out += ['', '## sha256', ''] + [f'- `{f}`: `{s}` ({sz:,} bytes)' for f, s, sz in shas] + ['', 'The engine, stills, prompts, skill and upload kit are on the branch `earnd-kit`. The upload kit page: https://claude.ai/artifact/LeXxnpNF6RWgBwtjtFVMtc', '']
open('README.md', 'w').write('\n'.join(out)); print('\n'.join(f'{f} {s[:12]} {sz}' for f, s, sz in shas))
