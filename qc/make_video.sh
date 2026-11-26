#!/bin/bash
# Run a Sleep Sci-Fi video on the render box in two stages (added 27 Nov 2026).
#   bash qc/make_video.sh <dir> align  [GAP_SENT GAP_SEG GAP_CHAP]   -> word timings + narration layout; prints where narration ends
#   bash qc/make_video.sh <dir> render <DUR seconds> <master.mp4> [workers]
#                                                                   -> loops, pad, tails, mix, join, every check, upload-kit text
# Thread caps: the box is shared with other jobs near the container's process limit.
# Start long runs through a launcher file (nohup bash go.sh), and never check them with pgrep -f over ssh (it matches itself).
set -e
D=$1; STAGE=$2
cd /home/claude/sleep
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1
[ -f "$D/fx.json" ] && export FXCFG=/home/claude/sleep/$D/fx.json
mkdir -p $D/qc $D/loops $D/audio
if [ "$STAGE" = align ]; then
  OPENBLAS_NUM_THREADS=4 OMP_NUM_THREADS=4 python3 qc/asr_words.py $D 2>&1 | tail -3
  (cd $D && GAP_SENT=${3:-2.6} GAP_SEG=${4:-4.6} GAP_CHAP=${5:-7.0} python3 narr.py 2>&1 | grep -E "narration ends|matched" | tail -3)
  exit 0
fi
DUR=$3; OUT=$4; W=${5:-16}
export DUR LOOPDIR=/home/claude/sleep/$D/loops
(python3 $D/pad.py $DUR > $D/pad.log 2>&1) &
PADPID=$!
N=($(python3 -c "
import json;d=json.load(open('$D/script.json'));s=[]
[s.append(g['scene']) for g in d['segments'] if g['scene'] not in s];print(' '.join(s))"))
for k in $(seq 0 $((W-1))); do L=(); for ((i=k;i<${#N[@]};i+=W)); do L+=(${N[$i]}); done
  [ ${#L[@]} -gt 0 ] && (python3 px/pxlong.py loop ${L[@]} > /home/claude/loop_$k.log 2>&1) & done
wait $(jobs -p | grep -v "^$PADPID$") 2>/dev/null || true
(cd $D && rm -rf segs && for k in $(seq 0 $((W-1))); do (python3 build.py tails:$k:$W > /home/claude/tails_$k.log 2>&1) & done; python3 build.py head > /home/claude/head.log 2>&1; wait)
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
echo "== kit";     cat /home/claude/kit_$D.log | head -8
