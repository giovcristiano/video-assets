#!/bin/bash
# Joins the rendered pieces of a film and adds the sound. No re-encode. usage: bash film_join.sh <key> <Output-Name_1080p.mp4>
set -e
K=$1; NAME=$2; SEG=${SEGROOT:-/tmp/nteco}/$K/seg; OUT=/tmp/nteco/$K/out; DEST=${DEST:-$OUT}
while read i a b; do [ -f $SEG/p$i.mp4 ] || { echo "missing p$i"; exit 1; }; echo "file '$SEG/p$i.mp4'"; done < $SEG/plan.txt > $SEG/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $SEG/list.txt -c copy $DEST/${K}_video.mp4
ffmpeg -v error -y -i $DEST/${K}_video.mp4 -i $OUT/${K}_mix2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart $DEST/$NAME
ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets,r_frame_rate,width,height,codec_name -show_entries format=duration,size -of default=nw=1 $DEST/$NAME
