#!/usr/bin/env bash
# Every cut clip as three frames (start, middle, end), labelled, eight clips to a sheet: rm/out/csheet/cs_<n>.jpg
cd "$(dirname "$0")/../rm/public/a/vid"; O=../../../out/csheet; mkdir -p $O; rm -f $O/*.jpg $O/f_*
for f in $(ls *.mp4); do k=${f%.mp4}; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
  for q in 0.1 0.5 0.85; do t=$(python3 -c "print(round($D*$q,2))"); ffmpeg -v error -y -ss $t -i $f -frames:v 1 -vf "scale=300:300:force_original_aspect_ratio=decrease,pad=300:300:(ow-iw)/2:(oh-ih)/2,drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='$k $t':fontcolor=yellow:fontsize=16:x=4:y=4:box=1:boxcolor=black@0.7" $O/f_${k}_$q.png; done; done
ls $O/f_*.png | split -l 24 - $O/lst_; n=0; for l in $O/lst_*; do n=$((n+1)); ffmpeg -v error -y -f image2pipe -framerate 1 -i <(cat $(cat $l)) -vf tile=6x4 -frames:v 1 -q:v 4 $O/cs_$n.jpg; done; rm -f $O/lst_* $O/f_*; ls $O
