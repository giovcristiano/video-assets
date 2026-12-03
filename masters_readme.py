"""Writes the README of the earnd-masters branch (run inside a checkout of that branch; a light checkout with LFS pointers is fine).
Files that are LFS pointers are read from the pointer (oid, size); real files are hashed."""
import hashlib, os, glob, re

CUR = [('1', 'Burger by the window', 'earnd-1-burger-by-the-window-v9.mp4', '1:00:41'),
       ('2', 'The chef at his cart', 'earnd-2-the-chef-at-his-cart-v9.mp4', '1:00:42'),
       ('3', 'Hot chocolate in the cabin', 'earnd-3-hot-chocolate-in-the-cabin-v9.mp4', '1:00:42'),
       ('4', 'Ramen in the alley', 'earnd-4-ramen-in-the-alley-v9.mp4', '1:00:40'),
       ('5', 'Pizza from the oven', 'earnd-5-pizza-from-the-oven-v9.mp4', '1:00:42'),
       ('6', 'Three-course dinner (3 x 50 min work + 10 min break)', 'earnd-three-course-dinner-v7.mp4', '3:00:39'),
       ('7', 'Apple pie on the windowsill', 'earnd-7-apple-pie-on-the-windowsill-v5.mp4', '1:00:41'),
       ('8', 'Fish and chips on the pier', 'earnd-8-fish-and-chips-on-the-pier-v5.mp4', '1:00:43'),
       ('9', 'The night train (3 hours, 50/10 breaks)', 'earnd-9-the-night-train-3-hours-v5.mp4', '3:00:36'),
       ('10', 'Campfire under the stars (5 hours, 50/10 breaks)', 'earnd-10-campfire-under-the-stars-5-hours-v6.mp4', '5:00:57'),
       ('11', 'The library at night (7 hours, 50/10 breaks)', 'earnd-11-the-library-at-night-7-hours-v5.mp4', '7:01:17'),
       ('12', 'Cinnamon donuts at the cider farm', 'earnd-12-cinnamon-donuts-at-the-cider-farm-v5.mp4', '1:00:42'),
       ('13', 'Christmas Eve by the tree', 'earnd-13-christmas-eve-by-the-tree-v5.mp4', '1:00:42'),
       ('14', 'Dumplings on the rooftop (2 hours, 50/10 breaks)', 'earnd-14-dumplings-on-the-rooftop-2-hours-v4.mp4', '2:00:27'),
       ('15', 'Pancakes at sunrise (3 hours, 50/10 breaks)', 'earnd-15-pancakes-at-sunrise-3-hours-v4.mp4', '3:00:36'),
       ('16', 'The tea house in spring (4 hours, 50/10 breaks)', 'earnd-16-the-tea-house-in-spring-4-hours-v4.mp4', '4:00:47')]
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
       '## Upload these (current versions)', '', 'All have the headphone mix: clean music, rain and fire soft and in the background, the clean echo without the hiss, and (videos 1-5, from 25 Nov 2026 evening) soft chords and a gentle centred bass. From 2 Dec 2026 every video ends each work block with the character eating the reward (hour videos at the end, long videos and the dinner at every break). From 3 Dec 2026 the channel is about rest: no title card, the chef starts at once, and every line he types is about resting, not working. From 3 Dec 2026 (later) there is no timer on screen and the colours are warmer (saturation 1.35). Log in to GitHub, then open the link.', '',
       '| # | Video | File | Length | Size | Download |', '| --- | --- | --- | --- | --- | --- |']
shas = []
for n, name, f, ln in CUR:
    if isinstance(f, list): f = next((x for x in f if os.path.exists(x)), f[-1])   # newest version present wins (clean echo from 25 Nov 2026)
    if not os.path.exists(f): continue
    s, sz = ident(f); shas.append((f, s, sz)); out.append(f'| {n} | {name} | `{f}` | {ln} | {sz / 1e6:.0f} MB | [raw]({RAW}{f}) |')
old = sorted(set(glob.glob('*.mp4')) - {f for f, _, _ in shas})
if old: out += ['', '## Earlier versions (old sound, do not upload)', ''] + [f'- `{f}`' for f in old]
out += ['', '## sha256', ''] + [f'- `{f}`: `{s}` ({sz:,} bytes)' for f, s, sz in shas] + ['', '## Thumbnails', '', 'Folder `thumbnails/`: 1 to 3 per video, 1920x1080, no text and no timer, just frames from the video (`-1-scene`, `-2-close` on the food, `-3-chef`). `contact.jpg` shows them all.', '', 'The engine, stills, prompts, skill and upload kit are on the branch `earnd-kit`. The upload kit page: https://claude.ai/artifact/LeXxnpNF6RWgBwtjtFVMtc', '']
open('README.md', 'w').write('\n'.join(out)); print('\n'.join(f'{f} {s[:12]} {sz}' for f, s, sz in shas))
