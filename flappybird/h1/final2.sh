#!/usr/bin/env bash
# Flappy Bird v2 (footage version): render every part in chunks, join, and put the v1 master's sound back on unchanged (stream copy).
#   PAR=3 CONC=6 OUT=rm/out/The_Entire_Story_of_Flappy_Bird_v2_1080p.mp4 bash h1/final2.sh
# The sound is the v1 master's AAC track (v1_audio.m4a, sha256 47efebb7...), copied, never re-encoded: narration, music, effects and timings are those of v1.
# Chunks that already exist are kept: delete rm/out/v2/p<n> (or one chunk) to re-render it.
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; date
. /opt/nvm/nvm.sh; export TMPDIR=/dev/shm/tg/flappy/tmp; mkdir -p $TMPDIR; source /workspace/tg/venv/bin/activate 2>/dev/null
OUTF=$R/${OUT:-rm/out/The_Entire_Story_of_Flappy_Bird_v2_1080p.mp4}; PARTS="1 2 3 4 5 6 7 8"; D=rm/out/v2; mkdir -p $D
cd rm; [ -n "$NOBUNDLE" ] || { node render_par.mjs bundle > out/v2/bundle.log 2>&1 || { echo "BUNDLE FAILED"; tail -5 out/v2/bundle.log; exit 1; }; }
for pass in 1 2 3; do for n in $PARTS; do
  NCH=$(python -c "import json,math;print(math.ceil(round(json.load(open('src/rs_p$n.json'))['total']*30)/600))"); mkdir -p out/v2/p$n
  for i in $(seq 0 $((NCH-1))); do f=out/v2/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    CONC=${CONC:-6} node render_par.mjs chunk RSP$n out/v2/p$n $i 600 > out/v2/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-3} ]; do sleep 1; done; done; done; wait; done
cd out/v2; rm -f l.txt; OK=1
for n in $PARTS; do NCH=$(python -c "import json,math;print(math.ceil(round(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30)/600))"); [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done; done
[ $OK = 1 ] || exit 1
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
echo "joined frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 v.mp4) (v1: 28817)"
# master: x264 medium crf 20 (about 450 to 600 MB), sound copied from v1
ffmpeg -v error -y -i v.mp4 -i $R/v1_audio.m4a -map 0:v -map 1:a -c:v libx264 -preset medium -crf ${CRF:-20} -pix_fmt yuv420p -c:a copy -movflags +faststart $OUTF || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUTF)s, $(du -h $OUTF | cut -f1), frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $OUTF)"
echo "audio md5 v2 $(ffmpeg -v error -i $OUTF -map 0:a -c copy -f md5 - ) v1 $(ffmpeg -v error -i $R/v1_audio.m4a -map 0:a -c copy -f md5 -)"
date; echo FILMDONE
