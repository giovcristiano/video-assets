#!/bin/bash
# several sources on one sheet (a frame every 3 s, time burnt in, one strip per source):  bash h1/fn_combo.sh out.jpg key key ...
cd "$(dirname "$0")/.."; mkdir -p rm/out/src; o=$1; shift; fs=""
for k in "$@"; do ffmpeg -v error -y -i src/$k.mp4 -vf "fps=1/3,scale=250:140,drawtext=text='$k %{pts\:gmtime\:0\:%M\\\\\:%S}':x=4:y=4:fontsize=17:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=8x${ROWS:-5}" -frames:v 1 -q:v 5 rm/out/src/_c_$k.jpg && fs="$fs -i rm/out/src/_c_$k.jpg"; done
n=$#; ffmpeg -v error -y $fs -filter_complex "vstack=inputs=$n" -q:v 5 rm/out/src/$o
