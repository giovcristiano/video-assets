#!/bin/bash
# finalize_master_sim.sh : joins the 1440p master chunks, makes -14 LUFS audio (two-pass loudnorm), muxes the upload master,
# then makes a 1080p copy from the master for watching in the chat.
set -e
cd /home/claude/sim
ls chunks_master/chunk_0[0-9][0-9].mp4 | sort | sed "s|^|file '/home/claude/sim/|; s|$|'|" > concat_master.txt
n=$(wc -l < concat_master.txt); N=$(python3 -c "import json,math;print(math.ceil(round(json.load(open('/home/claude/sim/layout_sim.json'))['total']*30)/1800))"); [ "$n" = "$N" ] || { echo "missing chunks ($n of $N)"; exit 1; }
ffmpeg -y -loglevel error -f concat -safe 0 -i concat_master.txt -c copy video_master.mp4
if [ ! -f final_sim.wav ]; then
  J=$(ffmpeg -hide_banner -nostats -i mix_sim.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
  MI=$(echo "$J" | python3 -c "import json,sys; d=json.load(sys.stdin); print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
  ffmpeg -y -loglevel error -i mix_sim.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:$MI:linear=true,aresample=48000" -c:a pcm_s16le final_sim.wav
fi
M="You_Might_Be_Living_in_a_Simulation_No_Seriously_MASTER_1440p.mp4"
ffmpeg -y -loglevel error -i video_master.mp4 -i final_sim.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 384k -ar 48000 -shortest -movflags +faststart "$M"
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,nb_frames,color_space -of default=nw=1 "$M"
P="You_Might_Be_Living_in_a_Simulation_No_Seriously.mp4"
ffmpeg -y -loglevel error -i "$M" -map 0:v -map 0:a -vf "scale=1920:1080:flags=lanczos" -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -movflags +faststart "$P"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of default=nw=1 "$P"
ffmpeg -hide_banner -nostats -i "$P" -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep "I:"
