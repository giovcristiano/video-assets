#!/usr/bin/env bash
# Look at a downloaded source before choosing clips: 30 frames evenly spread (or from A to B seconds), each stamped with its time, as one 6x5 sheet.
#   bash h1/srcsheet.sh <key> [A B]  -> rm/out/src/<key>.jpg
cd "$(dirname "$0")/.."; mkdir -p rm/out/src; k=$1; f=ytsrc/$k.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); A=${2:-0}; B=${3:-$D}; WH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x $f)
ST=$(python3 -c "print(max(.5,($B-$A)/30))")
ffmpeg -v error -y -skip_frame nokey -ss $A -t $(python3 -c "print($B-$A)") -i $f -vf "fps=1/$ST,scale=320:180:force_original_aspect_ratio=decrease,pad=320:180:(ow-iw)/2:(oh-ih)/2,drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='%{pts\:hms\:$A}':fontcolor=yellow:fontsize=18:x=4:y=4:box=1:boxcolor=black@0.7,tile=6x5" -frames:v 1 -q:v 5 rm/out/src/$k.jpg && echo "$k $WH ${D}s step $ST"
