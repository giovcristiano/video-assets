#!/bin/bash
# Renders the gas station film in restart-safe 60 s pieces, eight at a time (a finished piece is skipped).
# usage: PY=/path/to/python bash gas_render.sh     (about 35 minutes on a 10-core Mac)
cd /home/claude/eco/engine
SEG=/home/claude/eco/gas/seg; PY=${PY:-python3}
mkdir -p $SEG
B=(0 60 120 180 240 300 360 420 480 540 600 660 720 780 840 900 960 1020 1046.9)
for i in 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17; do
  [ -f $SEG/p$i.mp4 ] || echo "$i ${B[$i]} ${B[$((i+1))]}"
done | xargs -P 8 -L 1 bash -c '$PY gas.py render $1 $2 '$SEG'/p$0.mp4 2>/dev/null && echo "$(date +%H:%M:%S) p$0 done" >> '$SEG'/render.log'
echo "$(date +%H:%M:%S) finished" >> $SEG/render.log
