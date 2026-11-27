#!/bin/bash
# Contact sheet of a source video: one frame every STEP seconds, time burnt in.   bash h1/vsheet.sh <file> <out.jpg> [step=2] [cols=8] [w=320] [start=0] [length=all]
f=$1; o=$2; st=${3:-2}; c=${4:-8}; w=${5:-320}; ss=${6:-0}
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); d=$(python3 -c "print(min($d-$ss, ${7:-99999}))"); n=$(python3 -c "import math;print(max(1,math.ceil($d/$st)))"); r=$(python3 -c "import math;print(math.ceil($n/$c))")
ffmpeg -v error -y -ss $ss -t $d -i "$f" -vf "fps=1/$st:start_time=0,scale=$w:-2,drawtext=text='%{eif\:t+$ss\:d}':fontcolor=yellow:fontsize=22:borderw=2:x=4:y=4,tile=${c}x${r}" -frames:v 1 -q:v 4 "$o"
