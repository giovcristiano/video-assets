#!/bin/bash
# Joins the rendered pieces of the gas station film and adds the sound. No re-encode.
set -e
SEG=/home/claude/eco/gas/seg; OUT=/home/claude/eco/gas/out
NAME=The-Economics-of-Owning-a-Gas-Station_1080p.mp4
for i in 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17; do [ -f $SEG/p$i.mp4 ] || { echo "missing p$i"; exit 1; }; echo "file '$SEG/p$i.mp4'"; done > $SEG/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $SEG/list.txt -c copy $OUT/gas_video.mp4
ffmpeg -v error -y -i $OUT/gas_video.mp4 -i $OUT/gas_mix2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart $OUT/$NAME
ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets,r_frame_rate,width,height,codec_name -show_entries format=duration,size -of default=nw=1 $OUT/$NAME
