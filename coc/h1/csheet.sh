#!/bin/bash
# Contact sheets of a finished film: one frame every 5 seconds (from 2.5 s), the time burnt in, 6 x 6 per sheet.   bash h1/csheet.sh <film.mp4> <out_prefix>
f=$1; o=$2
ffmpeg -v error -y -i "$f" -vf "fps=1/5:start_time=2.5,scale=320:-2,drawtext=text='%{pts\:hms}':fontcolor=yellow:fontsize=16:borderw=2:x=4:y=4,tile=6x6" -q:v 4 "${o}_%02d.jpg"
ls ${o}_*.jpg | wc -l
