#!/usr/bin/env bash
# Render the Pokémon GO film on the GPU server.   cd /root/pogo/pogo && bash h1/server_render.sh
# Needs: this folder (from the repo branch), the official trailers in /root/pogo/pogo_yt, node 20+ on PATH, python3 with numpy, ffmpeg.
# 1) re-cut exactly the vetted clips (h1/clips_recut.py), 2) rebuild the scene timelines (h1/build.py),
# 3) render every part on the GPU in 600-frame chunks, 4) join with the mixed sound (h1/out/rs_p*.flac, made in the cloud) and master.
set -u; R=$(cd "$(dirname "$0")/.." && pwd); cd "$R"; date
export POGO_YT=${POGO_YT:-/root/pogo/pogo_yt} H1_VOICE=vincent BUNDLE=$R/rm/out/bundle TMPDIR=$R/rm/out/tmp; mkdir -p $TMPDIR rm/out/full
python3 h1/clips_recut.py || exit 1
cp rm/src/parts.js /tmp/parts_cloud.js; for n in 1 2 3 4 5 6 7 8 9; do cp rm/src/rs_p$n.json /tmp/rs_p${n}_cloud.json; done
python3 h1/build.py | grep rs_p | sort -u
for n in 1 2 3 4 5 6 7 8 9; do python3 -c "
import json,sys;a=json.load(open('/tmp/rs_p${n}_cloud.json'))['total'];b=json.load(open('rm/src/rs_p$n.json'))['total']
sys.exit(0 if abs(a-b)<.01 else print('LENGTH CHANGED part $n',a,b) or 1)" || exit 1; done
cd rm; [ -d node_modules ] || npm ci --no-audit --no-fund >/dev/null 2>&1 || npm install --no-audit --no-fund >/dev/null 2>&1
node render_par.mjs bundle || exit 1
export GL=${GL:-vulkan} CONC=${CONC:-16}
NG=$(ls /dev/dri/renderD* 2>/dev/null | wc -l); [ $NG -ge 1 ] || NG=1
k=0
for n in 1 2 3 4 5 6 7 8 9; do NCH=$(python3 -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))")
  for i in $(seq 0 $((NCH-1))); do f=out/full/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    DRI_PRIME=$((k % NG)) node render_par.mjs chunk RSP$n out/full/p$n $i 600 > out/full/p${n}_$i.log 2>&1 &
    k=$((k+1)); while [ $(jobs -rp | wc -l) -ge ${PAR:-6} ]; do sleep 1; done; done; done; wait
cd out/full; rm -f l.txt aw.txt; OK=1
for n in 1 2 3 4 5 6 7 8 9; do NCH=$(python3 -c "import json,math;print(math.ceil(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30/600))"); [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done
  F=$(python3 -c "import json;print(round(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30))"); D=$(python3 -c "print($F/30)")
  ffmpeg -v error -y -i $R/h1/out/rs_p$n.flac -af apad -t $D -ar 48000 w$n.wav; echo "file 'w$n.wav'" >> aw.txt; done
[ $OK = 1 ] || exit 1
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
ffmpeg -v error -y -f concat -safe 0 -i aw.txt -c copy a.wav || exit 1
I=$(ffmpeg -hide_banner -i a.wav -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python3 -c "print(round(-15.5-($I),2))"); T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 v.mp4); FO=$(python3 -c "print(round($T-1.0,2))")
OUTF=$R/rm/out/The_Entire_Story_of_Pokemon_GO_1440p.mp4
ffmpeg -v error -y -i v.mp4 -i a.wav -map 0:v -map 1:a -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled,afade=t=out:st=${FO}:d=1.0" -c:a aac -b:a 192k -shortest -movflags +faststart $OUTF || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUTF)s, $(du -h $OUTF | cut -f1), gain $G dB, decode errors $(ffmpeg -v error -i $OUTF -f null - 2>&1 | wc -l)"
mkdir -p $R/rm/out/stills; for t in 30 75 140 200 260 330 400 470 540 610 700 780 860 950 1040 1130 1220 1300 1390 1480 1560 1650 1740 1800; do ffmpeg -v error -y -ss $t -i $OUTF -frames:v 1 -vf scale=1280:-2 $R/rm/out/stills/s_$t.jpg; done; date; echo DONE
