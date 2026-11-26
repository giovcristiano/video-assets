#!/bin/bash
# run2.sh PAGE [NFRAMES] [AUDIO] : renders a page in two halves, joins, adds audio, makes a 1080p copy
cd /home/claude/build/r3; O=/home/claude/five/out2; p=$1; N=${2:-3735}; A=${3:-/home/claude/five/a2.wav}; H=$(( (N+1)/2 ))
[ -f $O/${p}_MASTER_1440p.mp4 ] && exit 0
NF=$H F0=0 CRF=10 python3 shot.py render $p $O/${p}_a.mp4 > $O/${p}_a.log 2>&1 &
NF=$((N-H)) F0=$H CRF=10 python3 shot.py render $p $O/${p}_b.mp4 > $O/${p}_b.log 2>&1 &
wait
if [ -f $O/${p}_a.mp4 ] && [ -f $O/${p}_b.mp4 ]; then
  printf "file '${p}_a.mp4'\nfile '${p}_b.mp4'\n" > $O/${p}.txt
  ffmpeg -nostdin -v error -y -f concat -safe 0 -i $O/${p}.txt -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 384k -ar 48000 -movflags +faststart -shortest $O/${p}_MASTER_1440p.tmp.mp4 && mv $O/${p}_MASTER_1440p.tmp.mp4 $O/${p}_MASTER_1440p.mp4 && rm $O/${p}_a.mp4 $O/${p}_b.mp4
  ffmpeg -nostdin -v error -y -i $O/${p}_MASTER_1440p.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $O/${p}_1080p.tmp.mp4 && mv $O/${p}_1080p.tmp.mp4 $O/${p}_1080p.mp4
  echo "DONE $p" >> $O/status.log
else echo "FAIL $p" >> $O/status.log; fi
