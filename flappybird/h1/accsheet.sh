#!/usr/bin/env bash
# Exact frames of a source (seek per frame, no keyframe shortcut): bash h1/accsheet.sh <key> <A> <B> <step> -> rm/out/src/acc_<key>_<A>.jpg (6 columns)
cd "$(dirname "$0")/.."; k=$1; A=$2; B=$3; ST=$4; T=$(mktemp -d /dev/shm/tg/flappy/acc.XXXX); i=0
for t in $(python3 -c "import numpy as n;print(' '.join(f'{x:.2f}' for x in n.arange($A,$B,$ST)))"); do i=$((i+1)); ffmpeg -v error -y -ss $t -i ytsrc/$k.mp4 -frames:v 1 -vf "scale=320:180:force_original_aspect_ratio=decrease,pad=320:180:(ow-iw)/2:(oh-ih)/2,drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='$k $t':fontcolor=yellow:fontsize=16:x=4:y=4:box=1:boxcolor=black@0.7" $T/$(printf %03d $i).png; done
ffmpeg -v error -y -framerate 1 -i $T/%03d.png -vf "tile=6x$(( (i+5)/6 ))" -frames:v 1 -q:v 4 rm/out/src/acc_${k}_$A.jpg; rm -r $T; echo acc_${k}_$A
