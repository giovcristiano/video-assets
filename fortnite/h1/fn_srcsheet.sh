#!/bin/bash
# contact sheet of every source, a frame every 2 s with its time burnt in:  bash h1/fn_srcsheet.sh  -> rm/out/src/<key>_NN.jpg
cd "$(dirname "$0")/.."; mkdir -p rm/out/src
for f in src/*.mp4; do k=$(basename $f .mp4); [ -f rm/out/src/${k}_01.jpg ] && continue; [ -f src/$k.ok ] || continue
  ffmpeg -v error -y -i $f -vf "fps=1/2,scale=384:216,drawtext=text='%{pts\:gmtime\:0\:%M\\\\\:%S}':x=6:y=6:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=8x6" -q:v 5 rm/out/src/${k}_%02d.jpg; done; ls rm/out/src | wc -l
