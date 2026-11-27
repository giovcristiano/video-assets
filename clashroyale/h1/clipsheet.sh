#!/bin/bash
# Check sheet of the cut clips: one row per clip, a frame each second, the clip's name on the row.   bash h1/clipsheet.sh   -> /dev/shm/tg/royale/vs/clips_N.jpg (22 rows each)
cd /dev/shm/tg/royale; rm -rf vs/cr; mkdir -p vs/cr
for k in $(python3 -c "
import sys; sys.path.insert(0,'/workspace/tg/royale/h1'); import footage; print(' '.join(footage.CLIPS))"); do
  ( ffmpeg -v error -y -i vid/$k.mp4 -vf "fps=1:start_time=0.4,scale=240:135,tile=8x1,pad=1920:135,drawtext=text=$k:fontcolor=yellow:fontsize=20:borderw=2:x=4:y=4" -frames:v 1 vs/cr/$k.png ) &
done; wait
i=0; n=0; L=""; for k in $(python3 -c "
import sys; sys.path.insert(0,'/workspace/tg/royale/h1'); import footage; print(' '.join(footage.CLIPS))"); do L="$L -i vs/cr/$k.png"; i=$((i+1))
  if [ $i = 22 ]; then ffmpeg -v error -y $L -filter_complex vstack=$i -q:v 5 vs/clips_$n.jpg; n=$((n+1)); i=0; L=""; fi; done
[ $i -gt 1 ] && ffmpeg -v error -y $L -filter_complex vstack=$i -q:v 5 vs/clips_$n.jpg; ls vs/clips_*.jpg
