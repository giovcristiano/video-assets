#!/usr/bin/env bash
# v3 (footage): render every part in chunks on the RAM disk, join, add the delivered soundtrack unchanged, then encode the master (x264 medium crf 20) and the 720p preview.
#   PAR=10 CONC=6 bash h1/final_v3.sh     (chunks that exist are kept: delete rm/out/v3/p<n>/cNN.mp4 to redo one)
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; date
. /opt/nvm/nvm.sh 2>/dev/null; source /workspace/tg/venv/bin/activate 2>/dev/null
PARTS=${PARTS:-1 2 3 4 5 6 7 8 9}; AUDIO=${AUDIO:-$R/v1_audio.aac}; export RB_BUNDLE=${RB_BUNDLE:-$R/tmp/bundle}; mkdir -p rm/out/v3
[ -z "$NOBUILD" ] && { H1_VOICE=vincent python h1/build.py 1 2 3 4 5 6 7 8 9 | tail -2; }
cd rm; [ -z "$NOBUNDLE" ] && { node render_par.mjs bundle > out/v3/bundle.log 2>&1 || { echo "BUNDLE FAILED"; tail -5 out/v3/bundle.log; exit 1; }; }
for pass in 1 2 3 4; do for n in $PARTS; do
  NCH=$(python -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))"); mkdir -p out/v3/p$n
  for i in $(seq 0 $((NCH-1))); do f=out/v3/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    CONC=${CONC:-6} node render_par.mjs chunk RSP$n out/v3/p$n $i 600 > out/v3/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-10} ]; do sleep 1; done; done; done; wait; done
cd out/v3; rm -f l.txt; OK=1
for n in $PARTS; do NCH=$(python -c "import json,math;print(math.ceil(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30/600))"); [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done; done
[ $OK = 1 ] || exit 1
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
F=$R/The_Entire_Story_of_Fortnite_v3_1080p.mp4
ffmpeg -v error -y -i v.mp4 -i "$AUDIO" -map 0:v -map 1:a -c:v libx264 -preset medium -crf ${CRF:-20} -pix_fmt yuv420p -c:a copy -bsf:a aac_adtstoasc -shortest -movflags +faststart "$F" || exit 1
ffmpeg -v error -y -i "$F" -vf scale=1280:720 -c:v libx264 -preset slow -b:v 135k -maxrate 220k -bufsize 600k -c:a aac -ac 1 -ar 48000 -b:a 48k -movflags +faststart $R/Fortnite_v3_preview.mp4
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")s, $(du -h "$F" | cut -f1), frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$F"), decode errors $(ffmpeg -v error -i "$F" -f null - 2>&1 | wc -l), preview $(du -h $R/Fortnite_v3_preview.mp4 | cut -f1) errors $(ffmpeg -v error -i $R/Fortnite_v3_preview.mp4 -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -nostats -i "$F" -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"'
ffmpeg -hide_banner -nostats -i "$F" -vf "blackdetect=d=0.3:pix_th=0.06" -an -f null - 2>&1 | grep -o "black_start.*" > $R/black.txt; wc -l < $R/black.txt
mkdir -p $R/rm/out/k; rm -f $R/rm/out/k/*.jpg; ffmpeg -v error -y -i "$F" -vf "fps=1/5,scale=480:270,tile=6x7" -q:v 5 $R/rm/out/k/k_%02d.jpg
sha256sum "$F" $R/Fortnite_v3_preview.mp4; ls -l "$F" $R/Fortnite_v3_preview.mp4 | awk '{print $5}'; date; echo FILMDONE
