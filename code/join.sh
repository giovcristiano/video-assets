#!/bin/bash
# join.sh <dir> <name> : concat existing segs with mix.wav, then preview
cd $1
(cd seg && ls seg_*.mp4 | grep -v tmp | sort) | sed "s/^/file '/;s/$/'/" > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -i mix.wav -map 0:v -map 1:a -c:v copy \
  -af "volume=1.0dB,alimiter=limit=0.70:level=false:attack=3:release=50" -c:a aac -b:a 256k -ar 48000 -movflags +faststart -shortest $2.mp4
ffmpeg -nostats -i $2.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E "I:|Peak:"
ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $2.mp4
/root/unexatlas/preview.sh $2.mp4 preview.mp4
echo JOINED
