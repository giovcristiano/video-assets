#!/bin/bash
# usage: run.sh <dir> <outname> [chunks]   -> renders seg/*, joins with mix.wav into <outname>.mp4
cd $1 && . /root/unexatlas/venv/bin/activate
N=${3:-96}
export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
for pass in 1 2 3; do
  seq 0 $((N-1)) | xargs -P $N -I{} python render.py chunk {} $N 2> render_err.log
  miss=0; for i in $(seq 0 $((N-1))); do f=$(printf "seg/seg_%03d.mp4" $i); [ -f $f ] || miss=1; done
  [ $miss = 0 ] && break
done
(cd seg && ls seg_*.mp4 | sort) | sed "s/^/file '/;s/$/'/" > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -i mix.wav -map 0:v -map 1:a -c:v copy \
  -af "volume=1.0dB,alimiter=limit=0.70:level=false:attack=3:release=50" -c:a aac -b:a 256k -ar 48000 -movflags +faststart -shortest $2.mp4
echo DONE $(date)
