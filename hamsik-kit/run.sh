#!/bin/bash
# Mac version of the render script. Usage: bash run.sh NAME [CHUNKS] [PARALLEL]
# Renders every chunk (PARALLEL at a time), re-runs failed ones, joins, mixes the sound, writes NAME.mp4 and a phone preview.
cd "$(dirname "$0")" || exit 1
NAME=${1:-video}; N=${2:-40}; PAR=${3:-8}
PY=${PY:-.venv/bin/python}
export RES=${RES:-1280x720} X264T=${X264T:-2}
mkdir -p seg log
$PY -P engine.py mix mix.wav > log/mix.log 2>&1 &
MIXPID=$!
for pass in 1 2 3; do
  todo=(); for i in $(seq 0 $((N-1))); do f=$(printf "seg/seg_%03d.mp4" $i); [ -s "$f" ] || todo+=($i); done
  [ ${#todo[@]} -eq 0 ] && break
  echo "pass $pass: ${#todo[@]} chunks"
  printf "%s\n" "${todo[@]}" | xargs -P $PAR -I{} sh -c "$PY -P engine.py chunk {} $N > log/c{}.log 2>&1"
done
wait $MIXPID
ls seg/seg_*.mp4 | sort | sed "s/^seg\//file '/; s/$/'/" > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy video_only.mp4
ffmpeg -v error -y -i video_only.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.85:level=false:attack=3:release=50" -c:a aac -b:a 192k -movflags +faststart "$NAME.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$NAME.mp4"); echo "duration $D"
# phone preview under 30 MB
KB=$(python3 -c "print(max(90, int(28*8*1024/float('$D') - 70)))")
ffmpeg -v error -y -i "$NAME.mp4" -vf scale=960:540 -c:v libx264 -preset slow -b:v ${KB}k -maxrate $((KB*2))k -bufsize $((KB*4))k -c:a aac -b:a 64k -ac 1 -movflags +faststart "$NAME (phone).mp4"
ls -la "$NAME.mp4" "$NAME (phone).mp4"; echo ALL_DONE
