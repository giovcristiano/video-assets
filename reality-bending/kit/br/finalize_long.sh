#!/bin/bash
set -e
cd /home/claude/br
ls chunks/chunk_0[0-3][0-9].mp4 | sort | sed "s|^|file '/home/claude/br/|; s|$|'|" > concat.txt
n=$(wc -l < concat.txt); echo "chunks: $n"; [ "$n" = 32 ] || { echo "missing chunks"; exit 1; }
ffmpeg -y -loglevel error -f concat -safe 0 -i concat.txt -c copy video_long.mp4
J=$(ffmpeg -hide_banner -nostats -i mix_long.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
MI=$(echo "$J" | python3 -c "import json,sys; d=json.load(sys.stdin); print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -y -loglevel error -i mix_long.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:$MI:linear=true,aresample=48000" -c:a pcm_s16le final_long.wav
OUT="How_You_Can_Bend_Reality_No_Seriously.mp4"
ffmpeg -y -loglevel error -i video_long.mp4 -i final_long.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of default=nw=1 "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep "I:"
