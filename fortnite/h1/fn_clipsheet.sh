#!/bin/bash
# every cut clip on a sheet: three frames each (start, middle, end) with its name:  bash h1/fn_clipsheet.sh [pattern] -> rm/out/src/clips_NN.jpg
cd "$(dirname "$0")/.."; mkdir -p rm/out/cl; rm -f rm/out/cl/*.jpg rm/out/src/clips_*.jpg
for f in rm/public/a/vid/${1:-*}.mp4; do k=$(basename $f .mp4); d=$(ffprobe -v 0 -show_entries format=duration -of csv=p=0 $f)
  ffmpeg -v error -y -i $f -vf "fps=3/$d,scale=320:180,drawtext=text='$k':x=4:y=4:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=3x1" -frames:v 1 -q:v 5 rm/out/cl/$k.jpg; done
ffmpeg -v error -y -pattern_type glob -i "rm/out/cl/*.jpg" -vf "tile=2x13" -q:v 5 rm/out/src/clips_%02d.jpg; ls rm/out/src | grep clips_
