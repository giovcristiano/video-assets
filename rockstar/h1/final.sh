#!/usr/bin/env bash
# Join the twelve 1080p parts into one file:  bash h1/final.sh [out.mp4]
# Picture: the parts' video streams joined untouched (concat demuxer, -c copy, one encode, nothing re-compressed).
# Sound: rebuilt from the twelve mixes (h1/out/rs_p<n>.wav), each at its part's fixed gain and limiter exactly as h1/mux.sh
# does it, cut to exactly its part's frame count, joined sample-accurately and encoded to AAC ONCE, at 384 kb/s (YouTube's
# recommended stereo rate; at 192 kb/s the native encoder left audible-level coding bursts on a few transients, one at +1.1 dBFS).
# Why (found 22 Nov on the first Rockstar join): joining the parts' AAC tracks with -c copy keeps every part's encoder
# priming, so the narration slid 21-39 ms later at every join, +0.36 s against the picture by the outro.
# VIDEO=<joined.mp4> takes the picture from an already joined file instead of the parts (write OUT elsewhere then).
set -e; R=/home/claude/rockstar; cd "$R/rm/out/rsf"; OUT=${1:-$R/Rockstar_full_1080p.mp4}
if [ -n "$VIDEO" ]; then SRC=$VIDEO; IN=(-i "$VIDEO"); else
  rm -f all.txt; for n in $(seq 1 12); do [ -f Part$n.mp4 ] || { echo "Part$n.mp4 missing"; exit 1; }; echo "file 'Part$n.mp4'" >> all.txt; done
  SRC=Part1.mp4; IN=(-f concat -safe 0 -i all.txt); fi
# ffmpeg starts the output at the input's earliest timestamp; through the concat demuxer that is the first part's AAC priming
# (-0.021333 s), so the picture lands 1024 samples after zero: start the sound the same amount later (measured, not assumed)
VS=$(ffprobe -v error "${IN[@]}" -select_streams v:0 -show_entries stream=start_time -of default=nw=1:nk=1 | head -1)
FS=$(ffprobe -v error "${IN[@]}" -show_entries format=start_time -of default=nw=1:nk=1 | head -1)
D=$(python3 -c "print(max(0, round((($VS) - ($FS)) * 48000)))")
FC=""; LAB=""; k=1
for n in $(seq 1 12); do
  W=$R/h1/out/rs_p$n.wav; F=$(python3 -c "import json;print(round(json.load(open('$R/rm/src/rs_p$n.json'))['total']*30))"); N=$((F * 1600))
  I=$(ffmpeg -hide_banner -i $W -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
  G=$(python3 -c "print(round(-15.5-($I),2))"); echo "part $n: $F frames, gain $G dB"
  IN+=(-i $W); FC+="[$k:a]aresample=48000,volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled,atrim=end_sample=$N,apad=whole_len=$N[a$n];"; LAB+="[a$n]"; k=$((k + 1))
done
FC+="${LAB}concat=n=12:v=0:a=1,adelay=delays=${D}S:all=1[aout]"
echo "sound starts $D samples after zero, with the picture"
ffmpeg -v error -y "${IN[@]}" -filter_complex "$FC" -map 0:v:0 -map "[aout]" -c:v copy -c:a aac -b:a 384k -movflags +faststart "$OUT.tmp.mp4" && mv "$OUT.tmp.mp4" "$OUT"
echo "joined: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s, $(du -h "$OUT" | cut -f1)"
ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,start_time,nb_read_packets -of csv=p=0 "$OUT"
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,start_time,duration -of csv=p=0 "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
