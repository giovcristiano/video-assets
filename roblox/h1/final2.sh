#!/usr/bin/env bash
# The footage version of the Roblox film. Picture only is rendered; the sound is the delivered film's own audio track, copied bit for bit (keep/v1_audio.m4a, taken from
# The_Entire_Story_of_Roblox_1080p.mp4 with -c:a copy), because narration, music and every timing are unchanged.     PAR=6 CONC=8 bash h1/final2.sh
# Chunks that already exist are kept: delete rm/out/full/p<n>/cNN.mp4 to re-render them.
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; date
. /opt/nvm/nvm.sh 2>/dev/null; . /workspace/tg/venv/bin/activate 2>/dev/null
export GL=${GL:-angle-egl} RB_BUNDLE=${RB_BUNDLE:-$R/bundle} TMPDIR=$R/tmp;   # angle-egl uses the box GPUs: 7x faster than swangle, same pixels (checked 27 Nov)
 mkdir -p $TMPDIR rm/out/full
OUTF=$R/${OUT:-The_Entire_Story_of_Roblox_v2_1080p.mp4}; PARTS=${PARTS:-1 2 3 4 5 6 7 8 9}
cd rm; [ -n "$NOBUNDLE" ] || node render_par.mjs bundle > out/full/bundle.log 2>&1 || { echo "BUNDLE FAILED"; tail -5 out/full/bundle.log; exit 1; }
for pass in 1 2 3 4; do for n in $PARTS; do
  NCH=$(python -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))"); mkdir -p out/full/p$n
  for i in $(seq 0 $((NCH-1))); do f=out/full/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    CONC=${CONC:-6} timeout 1500 node render_par.mjs chunk RSP$n out/full/p$n $i 600 > out/full/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-4} ]; do sleep 1; done; done; done; wait; done
cd out/full; rm -f l.txt; OK=1
for n in $PARTS; do NCH=$(python -c "import json,math;print(math.ceil(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30/600))"); [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done; done
[ $OK = 1 ] || exit 1
[ -n "$NOMASTER" ] && { echo RENDERED; exit 0; }
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
ffmpeg -v error -y -i v.mp4 -i $R/keep/v1_audio.m4a -map 0:v -map 1:a -c:v libx264 -preset medium -crf ${CRF:-20} -pix_fmt yuv420p -g 60 -threads 32 -c:a copy -movflags +faststart $OUTF || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUTF)s, $(du -h $OUTF | cut -f1), frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $OUTF)"
date; echo FILMDONE
