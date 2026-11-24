#!/bin/bash
# Renders the 7-Eleven film in restart-safe pieces. usage: sev_render.sh <worker 0|1>   (run two, one per core)
# A piece that already exists is skipped, so after an interruption just start both workers again.
cd /home/claude/eco/engine
SEG=/home/claude/eco/sev/seg
B=(0 120 240 360 480 600 720 840 960 1080 1200 1219.66)
for i in 0 1 2 3 4 5 6 7 8 9 10; do
  if [ $((i % 2)) -eq "$1" ] && [ ! -f $SEG/p$i.mp4 ]; then
    python3 sev.py render ${B[$i]} ${B[$((i+1))]} $SEG/p$i.mp4 2>/dev/null && echo "$(date +%H:%M:%S) p$i done" >> $SEG/render.log
  fi
done
echo "$(date +%H:%M:%S) worker $1 finished" >> $SEG/render.log
