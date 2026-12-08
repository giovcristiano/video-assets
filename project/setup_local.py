"""One-time setup on your own computer. Run from anywhere:  python project/setup_local.py
Needs: git, Node 18+, Python 3.10+, ffmpeg. Works on macOS, Windows and Linux."""
import json, os, shutil, subprocess, sys, urllib.request
P = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(P)
m = json.load(open(os.path.join(P, 'public_manifest.json'))); n = 0
for rel, src in m['dup'].items():                       # assets stored once in assets/, used by the renderer from rm/public/
    d = os.path.join(P, 'rm', 'public', *rel.split('/')); os.makedirs(os.path.dirname(d), exist_ok=True)
    if not os.path.exists(d): shutil.copy(os.path.join(REPO, *src.split('/')), d); n += 1
print('restored', n, 'shared assets into project/rm/public')
ex = os.path.join(REPO, '.git', 'info', 'exclude')      # keep the restored copies out of git
if os.path.isdir(os.path.dirname(ex)):
    have = open(ex).read() if os.path.exists(ex) else ''
    add = [l for l in ['project/rm/public/' + r for r in m['dup']] if l not in have]
    if add: open(ex, 'a').write('\n' + '\n'.join(add) + '\n')
for f in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):       # AI voice model (about 340 MB, only needed to make narration)
    d = os.path.join(P, 'tts', f)
    if not os.path.exists(d):
        print('downloading', f, '...'); urllib.request.urlretrieve('https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/' + f, d)
win = os.name == 'nt'
subprocess.run('npm ci', cwd=os.path.join(P, 'rm'), shell=True, check=True)
r = subprocess.run([sys.executable, '-m', 'pip', 'install', 'kokoro-onnx==0.6.1', 'soundfile', 'librosa', 'scipy', 'matplotlib', 'numpy'])
if r.returncode: print('\npip failed: create a virtual environment first (python -m venv .venv, activate it) and run this script again.')
print('\nready. try:  cd project/rm  then  node stills.mjs V6 2 20 53   (pictures land in project/rm/out)')
