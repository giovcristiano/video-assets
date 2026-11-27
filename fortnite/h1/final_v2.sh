#!/usr/bin/env bash
# Picture rework (v2): render every part in chunks and join it to the soundtrack of the delivered film, untouched.
# The narration, music, mix and every scene time are the ones delivered on 27 Nov 2026; only the picture changed, so the old audio stream is copied in as it is.
#   AUDIO=/path/v1_audio.m4a PAR=10 CONC=8 bash h1/final_v2.sh        (chunks that exist are kept: delete rm/out/v2/p<n>/cNN.mp4 to redo one)
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; date
. /opt/nvm/nvm.sh 2>/dev/null; source /workspace/tg/venv/bin/activate 2>/dev/null
OUTF=${OUT:-$R/rm/out/The_Entire_Story_of_Fortnite_v2_1080p.mp4}; PARTS=${PARTS:-1 2 3 4 5 6 7 8 9}; AUDIO=${AUDIO:-/dev/shm/tg/fortnite/v1_audio.m4a}; mkdir -p rm/out/v2
[ -z "$NOBUILD" ] && { H1_VOICE=vincent python h1/build.py 1 2 3 4 5 6 7 8 9 | tail -2; }
cd rm; [ -z "$NOBUNDLE" ] && { node render_par.mjs bundle > out/v2/bundle.log 2>&1 || { echo "BUNDLE FAILED"; tail -5 out/v2/bundle.log; exit 1; }; }
for pass in 1 2 3; do for n in $PARTS; do
  NCH=$(python -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))"); mkdir -p out/v2/p$n
  for i in $(seq 0 $((NCH-1))); do f=out/v2/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    CONC=${CONC:-8} node render_par.mjs chunk RSP$n out/v2/p$n $i 600 > out/v2/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-8} ]; do sleep 1; done; done; done; wait; done
cd out/v2; rm -f l.txt; OK=1
for n in $PARTS; do NCH=$(python -c "import json,math;print(math.ceil(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30/600))"); [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done; done
[ $OK = 1 ] || exit 1
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
ffmpeg -v error -y -i v.mp4 -i "$AUDIO" -map 0:v -map 1:a -c copy -shortest -movflags +faststart "$OUTF" || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUTF")s, $(du -h "$OUTF" | cut -f1), frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$OUTF"), audio $(ffprobe -v error -select_streams a -show_entries stream=duration -of csv=p=0 "$OUTF")s, decode errors $(ffmpeg -v error -i "$OUTF" -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -nostats -i "$OUTF" -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"'
date; echo FILMDONE
