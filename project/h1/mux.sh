#!/usr/bin/env bash
# join the rendered chunks of a part and add its mix at a fixed loudness:  h1/mux.sh <n> [dir]   (dir: h1 = 720p previews, h1f = 1080p/30 masters)
set -e; n=$1; D=${2:-h1}; cd "$(dirname "$0")/../rm/out/$D"; rm -f p$n.txt; for f in p$n/c*.mp4; do echo "file '$f'" >> p$n.txt; done
ffmpeg -v error -y -f concat -safe 0 -i p$n.txt -c copy p${n}_video.mp4
W=../../../h1/out/h1_p$n.wav
I=$(ffmpeg -hide_banner -i $W -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python3 -c "print(round(-15.5-($I),2))")
ffmpeg -v error -y -i p${n}_video.mp4 -i $W -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled" -c:a aac -b:a 192k -shortest -movflags +faststart Part$n.tmp.mp4 && mv Part$n.tmp.mp4 Part$n.mp4
echo "Part$n: loudness in $I LUFS, gain $G dB, $(ffprobe -v error -show_entries format=duration -of csv=p=0 Part$n.mp4)s, $(du -h Part$n.mp4 | cut -f1)"
