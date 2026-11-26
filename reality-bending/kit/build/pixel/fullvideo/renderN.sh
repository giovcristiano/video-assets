#!/bin/bash
# renderN.sh PAGE NFRAMES AUDIO OUTDIR [CHUNKS] [PARALLEL]
# Splits PAGE into CHUNKS equal chunks (frames are a pure function of time, so chunks join exactly) and renders them
# with at most PARALLEL Chrome workers at once (each worker uses ~200 threads; the container caps threads at ~15,600, so keep PARALLEL <= 40).
# Resumable: finished chunks (chunk_XXX.mp4) are skipped; failed chunks are retried up to 3 rounds.
# Then joins, muxes the audio (AAC 384k, 48 kHz) and makes a 1080p nearest-neighbour copy.
cd "$(dirname "$0")"; p=$1; N=$2; A=$3; O=$4; NC=${5:-96}; PAR=${6:-40}; mkdir -p "$O/chunks"
CH=$(( (N + NC - 1) / NC ))
one() { w=$1; F0=$(( w * CH )); NF=$CH; [ $((F0 + NF)) -gt $N ] && NF=$(( N - F0 )); c=$(printf "%s/chunks/chunk_%03d.mp4" "$O" $w)
  [ -f "$c" ] && return 0; rm -f "${c%.mp4}.tmp.mp4"
  PORT=$((9100 + w)) NF=$NF F0=$F0 CRF=10 python3 pxshot.py render $p "$c" > "$O/chunks/log_$w.txt" 2>&1 || echo "chunk $w failed"; }
export -f one; export p N O CH
for round in 1 2 3; do
  todo=$(for ((w=0; w<NC; w++)); do [ $(( w * CH )) -lt $N ] && [ ! -f "$(printf "%s/chunks/chunk_%03d.mp4" "$O" $w)" ] && echo $w; done; true)
  [ -z "$todo" ] && break; echo "round $round: $(echo $todo | wc -w) chunks"
  echo $todo | tr ' ' '\n' | xargs -P $PAR -I{} bash -c 'sleep $(( {} % 8 )); one {}'
done
want=$(for ((w=0; w<NC; w++)); do [ $(( w * CH )) -lt $N ] && echo $w; done | wc -l); have=$(ls "$O"/chunks/ | grep -c '^chunk_...\.mp4$')
echo "chunks: $have of $want"; [ "$have" -eq "$want" ] || { echo "MISSING CHUNKS, not joining"; exit 1; }
ls "$O"/chunks/chunk_???.mp4 | sort | sed "s/^/file '/; s/$/'/" > "$O/$p.txt"
ffmpeg -nostdin -v error -y -f concat -safe 0 -i "$O/$p.txt" -i "$A" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 384k -ar 48000 -movflags +faststart -shortest "$O/${p}_MASTER_1440p.mp4"
ffmpeg -nostdin -v error -y -i "$O/${p}_MASTER_1440p.mp4" -vf scale=1920:1080:flags=neighbor -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$O/${p}_1080p.mp4"
for f in "$O/${p}_MASTER_1440p.mp4" "$O/${p}_1080p.mp4"; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")"; done
