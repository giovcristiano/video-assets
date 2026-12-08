R=$(cd "$(dirname "$0")/.." && pwd); cd $R; mkdir -p src rm/public/a/vid vs; . ${VENV:-/workspace/tg/venv}/bin/activate
python - <<'PY'
import json, subprocess, concurrent.futures as cf, os
W = {'t11': (105600, 'Terraria 1.1 Trailer'), 't12': (105600, 'Terraria 1.2 Trailer'), 't13': (105600, 'Terraria 1.3 Trailer'), 't14': (105600, "Terraria: Journey's End Trailer"),
     't145': (105600, 'Terraria: Bigger & Boulder Trailer'), 'tmod': (1281930, 'tModLoader Official Steam Trailer'), 'pp': (264140, '2023 Gameplay Trailer'),
     'dc': (588650, 'Dead Cells - Accolade Trailer'), 'pal': (1623730, 'Tides of Terraria Update Gameplay Trailer')}
L = {}
for k, (app, nm) in W.items():
    m = next(x for x in json.load(open(f'src/movies_{app}.json')) if x['name'] == nm); L[k] = (m['dash_h264'], nm, app)
json.dump(L, open('src/steam.json', 'w'), indent=1)
def go(k):
    out = f'rm/public/a/vid/{k}.mp4'
    if os.path.exists(out): return k, 'have'
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', L[k][0], '-an', '-vf', 'fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out + '.tmp.mp4'], capture_output=True, text=True)
    if r.returncode == 0: os.rename(out + '.tmp.mp4', out)
    return k, r.returncode, r.stderr[-300:]
with cf.ThreadPoolExecutor(9) as ex:
    for x in ex.map(go, L): print(x, flush=True)
PY
mkdir -p src/yt; for id in w7uOhFTrrq0 i5ObeTJ7jow U1HpkvoMXnw RCXk_ZCgxJI Hpq5i80Fqr4 cWBYtNyjLJk n4HozHe2N88 x36mO4qjBDc HhJ3cDzCoac U5RzzMKgV9Q ntLW9b25egk ZB6ROhWYkMg K1N_V5c06uU 9DwRYw2g9Sc 5ybulMdPLKY A_kmohIc-b4 dFcVrcCUcF0; do
  test -s src/yt_$id.mp4 && continue
  yt-dlp -q --no-warnings -f "bv*[height<=1080][vcodec^=avc1]/bv*[height<=1080]" --remux-video mp4 -o "src/yt/$id.%(ext)s" --print-to-file "%(id)s|%(upload_date)s|%(channel)s|%(license)s|%(duration)s|%(width)sx%(height)s|%(title)s" src/yt_meta.txt -- "$id" && mv src/yt/$id.mp4 src/yt_$id.mp4 && echo "ok $id" || echo "FAIL $id"
done
echo FETCHDONE
