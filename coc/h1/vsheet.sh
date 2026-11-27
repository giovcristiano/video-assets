#!/bin/bash
# Contact sheet of a source video: one frame every STEP seconds, the second burnt in.   bash h1/vsheet.sh <file> <out.jpg> [step=3] [cols=12] [w=160]
f=$1; o=$2; st=${3:-3}; c=${4:-12}; w=${5:-160}
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); n=$(python3 -c "import math;print(math.ceil($d/$st))"); r=$(python3 -c "import math;print(math.ceil($n/$c))")
ffmpeg -v error -y -i "$f" -vf "fps=1/$st:start_time=0,scale=$w:-2,drawtext=text='%{eif\:t\:d}':fontcolor=yellow:fontsize=15:borderw=2:x=3:y=3,tile=${c}x${r}" -frames:v 1 -q:v 5 "$o"
