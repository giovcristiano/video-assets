#!/bin/bash
# keyframe-aligned patches for the on-screen corrections (film seconds; each start/end is a keyframe of the original piece)
cd /home/claude/eco/engine
OUT=/home/claude/eco/cfa/seg/patch
LOG=/home/claude/eco/cfa/seg/render.log
while pgrep -f "cfa.py render 9[0-9]0 \|cfa.py render 1080 " >/dev/null; do sleep 15; done
NAMES=(c06 e07b f05 g08 j12)
A=(147.1 397.5 503.0333333333 586.3333333333 889.0)
B=(157.2 410.0 510.5 597.6333333333 907.0)
for i in 0 1 2 3 4; do
  if [ $((i % 2)) -eq "$1" ] && [ ! -f $OUT/${NAMES[$i]}.mp4 ]; then
    python3 cfa.py render ${A[$i]} ${B[$i]} $OUT/${NAMES[$i]}.mp4 2>/dev/null && echo "$(date +%H:%M:%S) patch ${NAMES[$i]} done" >> $LOG
  fi
done
echo "$(date +%H:%M:%S) patch worker $1 finished" >> $LOG
