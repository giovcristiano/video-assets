cd /dev/shm/tg/terraria; . /workspace/tg/venv/bin/activate; mkdir -p src rm/public/a/vid vs
python - <<'PY'
import json, subprocess
T = 'https://video.akamai.steamstatic.com/store_trailers/105600'
L = {'t11': (f'{T}/6446/096e6974d2ef94f2c5f55ff6ed6a8e29204e299f/1750498443/dash_h264.mpd', 'Terraria 1.1 Trailer', 105600),
     't12': (f'{T}/13929/974ad9d2d714308f757f9cb4b09e2965cde67aa4/1750498444/dash_h264.mpd', 'Terraria 1.2 Trailer', 105600),
     't13': (f'{T}/38483/f6e095fa12b129c503f70d104eb2e0d2fd106db1/1750498447/dash_h264.mpd', 'Terraria 1.3 Trailer', 105600),
     't14': (f'{T}/284912/418f39cf00388fbdd8efcdc81e05c19c410dfb6d/1750498447/dash_h264.mpd', "Terraria: Journey's End Trailer", 105600),
     't145': (f'{T}/1114648825/03d62ed8c2a353ea17f36caf492d053746655032/1769541214/dash_h264.mpd', 'Terraria: Bigger & Boulder Trailer', 105600)}
for app, tag, want in ((1281930, 'tmod', None), (264140, 'pp', None), (322330, 'dst', None), (588650, 'dc', None), (1623730, 'pal', 'Terraria')):
    try:
        d = json.loads(subprocess.run(['curl', '-s', '-m', '40', f'https://store.steampowered.com/api/appdetails?appids={app}&l=en'], capture_output=True, text=True).stdout)[str(app)]['data']
        ms = d.get('movies', []); m = next((x for x in ms if want and want in x['name']), ms[0]); L[tag] = (m['dash_h264'], d['name'] + ': ' + m['name'], app); print(tag, [x['name'] for x in ms][:8])
    except Exception as e: print(tag, 'failed', e)
json.dump(L, open('src/steam.json', 'w'), indent=1)
PY
python - <<'PY'
import json, subprocess, concurrent.futures as cf
L = json.load(open('src/steam.json'))
def go(k):
    u = L[k][0]
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', u, '-an', '-vf', 'fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'rm/public/a/vid/{k}.mp4'], capture_output=True, text=True)
    p = subprocess.run(['ffprobe', '-v', '0', '-select_streams', 'v', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0', f'rm/public/a/vid/{k}.mp4'], capture_output=True, text=True).stdout.split()
    return k, p, r.stderr[-200:]
with cf.ThreadPoolExecutor(10) as ex:
    for k, p, e in ex.map(go, L): print(k, p, e, flush=True)
PY
for f in rm/public/a/vid/*.mp4; do k=$(basename $f .mp4); ffmpeg -v error -y -i $f -vf "fps=1/2,scale=192:108,tile=10x30" -frames:v 1 -q:v 6 vs/$k.jpg; done; ls -la rm/public/a/vid vs; echo FVDONE
