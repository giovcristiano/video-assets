#!/usr/bin/env bash
# join rendered parts into one preview with a single loudness:  h1/join.sh [1 2 3 4]
set -e; cd "$(dirname "$0")/../rm/out/h1"; PARTS="${@:-1 2 3 4}"; rm -f half.txt wavs.txt
for n in $PARTS; do
  rm -f p$n.txt; for f in p$n/c*.mp4; do echo "file '$f'" >> p$n.txt; echo "file '$f'" >> half.txt; done
  ffmpeg -v error -y -f concat -safe 0 -i p$n.txt -c copy p${n}_video.mp4
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 p${n}_video.mp4)
  ffmpeg -v error -y -i ../../../h1/out/h1_p$n.wav -af "apad=whole_dur=$d" -t $d -ar 48000 -ac 2 p${n}_a.wav     # sound cut to the exact picture length, so parts never drift
  echo "file 'p${n}_a.wav'" >> wavs.txt; echo "part $n: $d s"
done
ffmpeg -v error -y -f concat -safe 0 -i half.txt -c copy half_video.mp4
ffmpeg -v error -y -f concat -safe 0 -i wavs.txt -c copy half.wav
I=$(ffmpeg -hide_banner -i half.wav -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.loads(t[t.rindex('{'):t.rindex('}')+1])['input_i'])")
G=$(python3 -c "print(round(-15.5-($I),2))")
ffmpeg -v error -y -i half_video.mp4 -i half.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.89:attack=3:release=60:level=disabled" -c:a aac -b:a 192k -movflags +faststart FirstHalf.tmp.mp4 && mv FirstHalf.tmp.mp4 FirstHalf.mp4
echo "FirstHalf.mp4: loudness in $I LUFS, gain $G dB, $(ffprobe -v error -show_entries format=duration -of csv=p=0 FirstHalf.mp4) s, $(du -h FirstHalf.mp4 | cut -f1)"
