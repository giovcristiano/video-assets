"""Copy the working tree into the repo mirror (video-assets/spacex), leaving out what is rebuilt or too big: node_modules, renders, caches, per-line audio, wavs, mp4s.  python3 h1/mirror.py"""
import os, shutil, filecmp
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DST = '/home/claude/video-assets/spacex'; n = c = 0
SKIPD = {'node_modules', 'out', '__pycache__', 'lines', '.git'}
for root, dirs, files in os.walk(SRC):
    dirs[:] = [d for d in dirs if d not in SKIPD and not os.path.islink(os.path.join(root, d))]
    for f in files:
        if f.endswith(('.wav', '.mp4', '.pyc', '.tmp', '.onnx', '.bin')): continue     # .onnx/.bin: the local stand-in voice model (311 MB), re-downloadable
        s = os.path.join(root, f); d = os.path.join(DST, os.path.relpath(s, SRC)); n += 1
        if os.path.exists(d) and filecmp.cmp(s, d, shallow=False): continue
        os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy2(s, d); c += 1
print(f'{n} files in the mirror, {c} copied')
