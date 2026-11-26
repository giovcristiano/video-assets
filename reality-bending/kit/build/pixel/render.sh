#!/bin/bash
# render.sh PAGE NFRAMES AUDIO.wav OUTDIR : two halves in parallel, exact join, audio, plus a 1080p copy. 2560x1440, 30 fps, CRF 10.
set -e; cd "$(dirname "$0")"; p=$1; N=$2; A=$3; O=$4; H=$(( (N+1)/2 )); mkdir -p $O
NF=$H F0=0 CRF=10 python3 pxshot.py render $p $O/${p}_a.mp4 > $O/${p}_a.log 2>&1 &
NF=$((N-H)) F0=$H CRF=10 python3 pxshot.py render $p $O/${p}_b.mp4 > $O/${p}_b.log 2>&1 &
wait; [ -f $O/${p}_a.mp4 ] && [ -f $O/${p}_b.mp4 ] || { echo "render failed, see $O/${p}_a.log"; exit 1; }
printf "file '${p}_a.mp4'\nfile '${p}_b.mp4'\n" > $O/${p}.txt
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $O/${p}.txt -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 384k -ar 48000 -movflags +faststart -shortest $O/${p}_MASTER_1440p.mp4 && rm $O/${p}_a.mp4 $O/${p}_b.mp4
ffmpeg -nostdin -v error -y -i $O/${p}_MASTER_1440p.mp4 -vf scale=1920:1080:flags=neighbor -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $O/${p}_1080p.mp4; echo "done $O/${p}_MASTER_1440p.mp4"
