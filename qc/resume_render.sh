#!/bin/bash
# Resume a render whose loops are finished: pad, tails, head, mix, join, checks (same steps as make_video.sh render).
set -e
D=$1; DUR=$2; OUT=$3; W=${4:-32}
cd /home/claude/sleep
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1
[ -f "$D/fx.json" ] && export FXCFG=/home/claude/sleep/$D/fx.json
export DUR LOOPDIR=/home/claude/sleep/$D/loops
(python3 $D/pad.py $DUR > $D/pad.log 2>&1) &
PADPID=$!
(cd $D && rm -rf segs && for k in $(seq 0 $((W-1))); do (python3 build.py tails:$k:$W > /home/claude/tails_${D}_$k.log 2>&1) & done; python3 build.py head > /home/claude/head_$D.log 2>&1; wait)
wait $PADPID
cd $D
python3 build.py list
OPENBLAS_NUM_THREADS=4 python3 mix.py
ffmpeg -y -loglevel error -f concat -safe 0 -i concat.txt -i audio/mix.m4a -map 0:v -map 1:a -c copy -movflags +faststart $OUT
cd ..
export OPENBLAS_NUM_THREADS=4 OMP_NUM_THREADS=4
(cd $D && PYTHONPATH=. python3 ../qc/content_check.py /home/claude/sleep/$D > /home/claude/cc_$D.log 2>&1) &
(HEADS=1 PYTHONPATH=$D python3 qc/boundary_check.py $D > /home/claude/bc_$D.log 2>&1) &
(python3 qc/video_qc.py $D $D/$OUT > /home/claude/vq_$D.log 2>&1) &
(cd $D && python3 kit.py > /home/claude/kit_$D.log 2>&1) &
wait
echo "== words";   grep -E "^total" /home/claude/cc_$D.log
echo "== cuts";    tail -1 /home/claude/bc_$D.log
echo "== video";   grep -E "^(container|black|sound)" /home/claude/vq_$D.log | cut -c1-420
echo "== kit";     head -8 /home/claude/kit_$D.log
