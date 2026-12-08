#!/usr/bin/env bash
# Join the rendered chunks, give every part its own mix (trimmed or padded to its frame count), master to -15.5 LUFS, encode.
#   bash h1/finish.sh            (chunks in rm/out/full/p<n>, mixes in h1/out/rs_p<n>.wav or pack/mix/rs_p<n>.flac)
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R/rm/out/full" || exit 1; PY=${PY:-python3}
OUTF=${OUTF:-$R/rm/out/The_Entire_Story_of_Five_Nights_at_Freddys_1440p.mp4}; PARTS="1 2 3 4 5 6 7 8 9"; rm -f l.txt aw.txt; OK=1
for n in $PARTS; do NCH=$($PY -c "import json,math;print(math.ceil(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30/600))")
  [ $(ls p$n/c*.mp4 2>/dev/null | wc -l) = $NCH ] || { echo "PART $n INCOMPLETE"; OK=0; }
  for f in p$n/c*.mp4; do echo "file '$f'" >> l.txt; done
  W=$R/h1/out/rs_p$n.wav; [ -f $W ] || W=$R/pack/mix/rs_p$n.flac
  D=$($PY -c "import json;print(round(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30)/30)")
  ffmpeg -v error -y -i $W -af apad -t $D -ar 48000 -ac 2 w$n.wav; echo "file 'w$n.wav'" >> aw.txt; done
[ $OK = 1 ] || exit 1
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy v.mp4 || exit 1
ffmpeg -v error -y -f concat -safe 0 -i aw.txt -c copy a.wav || exit 1
I=$(ffmpeg -hide_banner -i a.wav -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | $PY -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$($PY -c "print(round(-15.5-($I),2))"); T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 v.mp4); FO=$($PY -c "print(round($T-1.0,2))")
ffmpeg -v error -y -i v.mp4 -i a.wav -map 0:v -map 1:a -c:v libx264 -crf ${CRF:-22} -preset ${PRESET:-medium} -pix_fmt yuv420p -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled,afade=t=out:st=${FO}:d=1.0" -c:a aac -b:a 192k -shortest -movflags +faststart $OUTF || exit 1
echo "film: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUTF)s, $(du -h $OUTF | cut -f1), $(stat -c %s $OUTF) bytes, gain $G dB, $(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 $OUTF)"
echo FILMDONE
