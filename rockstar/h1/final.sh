#!/usr/bin/env bash
# join the twelve 1080p parts into one file without re-encoding, then report length, size and loudness:  bash h1/final.sh [out.mp4]
set -e; cd "$(dirname "$0")/../rm/out/rsf"; OUT=${1:-/home/claude/rockstar/Rockstar_full_1080p.mp4}; rm -f all.txt
for n in 1 2 3 4 5 6 7 8 9 10 11 12; do [ -f Part$n.mp4 ] || { echo "Part$n.mp4 missing"; exit 1; }; echo "file 'Part$n.mp4'" >> all.txt; done
ffmpeg -v error -y -f concat -safe 0 -i all.txt -c copy -movflags +faststart "$OUT.tmp.mp4" && mv "$OUT.tmp.mp4" "$OUT"
S=0; for n in 1 2 3 4 5 6 7 8 9 10 11 12; do d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 Part$n.mp4); S=$(python3 -c "print($S+$d)"); done
echo "joined: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s (parts sum $S s), $(du -h "$OUT" | cut -f1)"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
