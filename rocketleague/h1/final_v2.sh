#!/usr/bin/env bash
# Version 2 (real footage): render every part in chunks, join, and lay version 1's own sound under it untouched (stream copy from v1_master.mp4).
#   PAR=8 CONC=8 bash h1/final_v2.sh        delete rm/out/full/p<n> to re-render a part
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; date -u
. /opt/nvm/nvm.sh 2>/dev/null; . /workspace/tg/venv/bin/activate 2>/dev/null
export TMPDIR=$R/tmp; mkdir -p $TMPDIR rm/out/full; OUTF=$R/rm/out/The_Entire_Story_of_Rocket_League_v2_1080p.mp4; PARTS="1 2 3 4 5 6 7 8 9"
cd rm; node render_par.mjs bundle > out/full/bundle.log 2>&1 || { echo "BUNDLE FAILED"; tail -5 out/full/bundle.log; exit 1; }
for pass in 1 2 3 4; do for n in $PARTS; do
  NCH=$(python -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))"); mkdir -p out/full/p$n
  for i in $(seq 0 $((NCH-1))); do f=out/full/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    CONC=${CONC:-8} node render_par.mjs chunk RSP$n out/full/p$n $i 600 > out/full/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-8} ]; do sleep 1; done; done; done; wait; done
cd out/full; rm -f l.txt; OK=1
for n in $PARTS; do NCH=$(python -c "import json,math;print(math.ceil(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30/600))"); [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done; done
[ $OK = 1 ] || exit 1
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
# the master: x264 medium, crf 22 (about 560 MB); sound = version 1's AAC track, copied
ffmpeg -v error -y -i v.mp4 -i $R/v1_audio.m4a -map 0:v -map 1:a -c:v libx264 -preset medium -crf ${CRF:-22} -pix_fmt yuv420p -g 60 -c:a copy -shortest -movflags +faststart $OUTF || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUTF)s, $(du -h $OUTF | cut -f1), frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $OUTF)"
date -u; echo FILMDONE
