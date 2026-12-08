"""Copy the working tree's sources into the repo mirror (video-assets/nvidia): h1/ (not h1/out), rm/src, rm/*.mjs|sh|json, the descriptions.
Left out on purpose: renders, node_modules, the narration audio (tts/), public assets (they are in the repo's asset packs already).  python3 h1/mirror.py"""
import os, shutil, filecmp, glob
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DST = '/home/claude/video-assets/nvidia'; n = c = 0
files = [f for f in glob.glob(SRC + '/h1/*') if os.path.isfile(f)] + glob.glob(SRC + '/rm/src/*') + [f for f in glob.glob(SRC + '/rm/*') if os.path.isfile(f)] + glob.glob(SRC + '/DESCRIPTION*')
for s in files:
    if s.endswith(('.wav', '.mp4', '.pyc', '.tmp', '.jpg', '.png')) or 'package-lock' in s: continue
    d = os.path.join(DST, os.path.relpath(s, SRC)); n += 1
    if os.path.exists(d) and filecmp.cmp(s, d, shallow=False): continue
    os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy2(s, d); c += 1; print('  ', os.path.relpath(s, SRC))
print(f'{n} files in the mirror, {c} copied')
