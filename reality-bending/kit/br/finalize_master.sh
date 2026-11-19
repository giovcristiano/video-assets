#!/bin/bash
set -e
cd /home/claude/br
ls chunks_master/chunk_0[0-3][0-9].mp4 | sort | sed "s|^|file '/home/claude/br/|; s|$|'|" > concat_master.txt
n=$(wc -l < concat_master.txt); echo "chunks: $n"; [ "$n" = 32 ] || { echo "missing chunks"; exit 1; }
OUT="How_You_Can_Bend_Reality_No_Seriously_MASTER_1440p.mp4"
ffmpeg -y -loglevel error -f concat -safe 0 -i concat_master.txt -i final_long.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 384k -ar 48000 -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,profile,width,height,r_frame_rate,color_space,pix_fmt,bit_rate -of default=nw=1 "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep "I:"
