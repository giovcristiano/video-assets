"""Fetch every footage source listed in h1/footage.py into src/ (picture only, up to 1080p). Runs on the render machine.
   . /opt/nvm/nvm.sh; . /workspace/tg/venv/bin/activate; python h1/fetch_src.py [jobs=4]
YouTube sources come through yt-dlp (node as the JS runtime); a section 'a-b' (seconds) downloads only that stretch of a long broadcast (stream copy, as in the first fetch).
Sources with an 'ia' key are direct Internet Archive files."""
import os, sys, subprocess, shutil, concurrent.futures as cf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, R + '/h1')
from footage import SRC
os.makedirs(f'{R}/src', exist_ok=True); NODE = shutil.which('node')
def one(item):
    key, s = item; f = f"{R}/src/{s['file']}"
    if os.path.exists(f) and os.path.getsize(f) > 100000: return key, 'have'
    if s.get('ia'):
        r = subprocess.run(['curl', '-sSL', '--retry', '3', '-o', f + '.part', s['ia']], capture_output=True, text=True)
    else:
        sec = s['file'][12:-4] if s['file'][11:12] == '_' else None
        cmd = ['yt-dlp', '-q', '--no-warnings', '--js-runtimes', f'node:{NODE}', '-f', 'bv*[height<=1080]', '-S', 'res:1080,+br', '-o', f + '.part.%(ext)s']
        if sec: cmd += ['--download-sections', f'*{sec}']   # same selection and stream-copy cut as the first fetch, so the offsets in v2.py still land
        r = subprocess.run(cmd + ['--', s['url']], capture_output=True, text=True)
        got = [x for x in os.listdir(f'{R}/src') if x.startswith(os.path.basename(f) + '.part.')]
        if got: os.replace(f"{R}/src/{got[0]}", f + '.part')
    if r.returncode or not os.path.exists(f + '.part'): return key, 'FAILED ' + (r.stderr or '')[-300:]
    os.replace(f + '.part', f)
    wh = subprocess.check_output(['ffprobe', '-v', '0', '-select_streams', 'v', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0', f]).decode().split()
    return key, 'ok ' + ' '.join(wh)
uniq = {}
for k, s in SRC.items(): uniq.setdefault(s['file'], (k, s))
with cf.ThreadPoolExecutor(int(sys.argv[1]) if len(sys.argv) > 1 else 4) as ex:
    for k, st in ex.map(one, uniq.values()): print(k, st, flush=True)
