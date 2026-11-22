#!/bin/bash
cd /home/claude/v5
J=$(ffmpeg -hide_banner -nostats -i mix_v5.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
MI=$(echo "$J" | python3 -c "import json,sys; d=json.load(sys.stdin); print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -y -loglevel error -nostdin -i mix_v5.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:$MI:linear=true,aresample=48000" -c:a pcm_s16le final_v5.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 final_v5.wav
ffmpeg -hide_banner -nostats -i final_v5.wav -af ebur128=peak=true -f null - 2>&1 | grep -A12 Summary | grep -E "I:|Peak:"
echo DONE
