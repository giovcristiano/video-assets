#!/usr/bin/env bash
# The whole Terraria film: mix every part, render every part in chunks, join, master, check.   PAR=4 CONC=6 bash h1/final.sh
# Chunks that already exist are kept: delete rm/out/full/p<n> to re-render a part.
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; date
. /opt/nvm/nvm.sh 2>/dev/null; . ${VENV:-/workspace/tg/venv}/bin/activate 2>/dev/null; export VIDEO_ASSETS=${VIDEO_ASSETS:-$R}
OUTF=$R/${OUT:-The_Entire_Story_of_Terraria_1080p.mp4}; PARTS=${PARTS:-1 2 3 4 5 6 7 8 9}; mkdir -p rm/out/full
export NODE_OPTIONS="${NODE_OPTIONS:-} --dns-result-order=ipv4first"; export H1_VOICE=vincent; export BUNDLE=${BUNDLE:-$R/tmp/bundle} TMPDIR=${TMPDIR:-$R/tmp}; mkdir -p $R/tmp   # the box's root disk is full: bundle and temp files on the RAM disk
for n in $PARTS; do H1_TLDIR=$R/h1/audio_tl python h1/mixn.py $n > rm/out/full/mix$n.log 2>&1; tail -1 rm/out/full/mix$n.log; done
cd rm; node render_par.mjs bundle > out/full/bundle.log 2>&1 || { echo "BUNDLE FAILED"; tail -5 out/full/bundle.log; exit 1; }
for pass in 1 2 3; do for n in $PARTS; do
  NCH=$(python -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))"); mkdir -p out/full/p$n
  for i in $(seq 0 $((NCH-1))); do f=out/full/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    CONC=${CONC:-6} node render_par.mjs chunk RSP$n out/full/p$n $i 600 > out/full/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-4} ]; do sleep 1; done; done; done; wait; done
cd out/full; rm -f l.txt a.txt; OK=1
for n in $PARTS; do NCH=$(python -c "import json,math;print(math.ceil(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30/600))"); [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done; echo "file '$R/h1/out/rs_p$n.wav'" >> a.txt; done
[ $OK = 1 ] || exit 1
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
# each part's sound is exactly as long as its picture: trim or pad every wav to its frame count, then join
rm -f aw.txt; for n in $PARTS; do F=$(python -c "import json;print(round(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30))"); D=$(python -c "print($F/30)"); ffmpeg -v error -y -i $R/h1/out/rs_p$n.wav -af "apad" -t $D -ar 48000 w$n.wav; echo "file 'w$n.wav'" >> aw.txt; done
ffmpeg -v error -y -f concat -safe 0 -i aw.txt -c copy a.wav || exit 1
I=$(ffmpeg -hide_banner -i a.wav -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python -c "print(round(-15.5-($I),2))"); T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 v.mp4); FO=$(python -c "print(round($T-1.0,2))")
ffmpeg -v error -y -i v.mp4 -i a.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf ${CRF:-20} -pix_fmt yuv420p -g 60 -threads ${THR:-16} -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled,afade=t=out:st=${FO}:d=1.0" -c:a aac -b:a 192k -shortest -movflags +faststart $OUTF || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUTF)s, $(du -h $OUTF | cut -f1), gain $G dB, frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $OUTF), decode errors $(ffmpeg -v error -i $OUTF -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i $OUTF -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"'
python - <<PY
import json
t=0
for n in "$PARTS".split():
    d=json.load(open("$R/rm/src/rs_p%s.json" % n)); print("part", n, "starts %d:%02d" % (t//60, t%60), d["scenes"][0]["props"].get("title", "cold open")); t+=round(d["total"]*30)/30
PY
date; echo FILMDONE
