#!/bin/bash
# Renders the gas station sample in restart-safe 20 s pieces, eight at a time (a finished piece is skipped).
cd /home/claude/eco/engine
SEG=/home/claude/eco/gas/seg; PY=${PY:-python3}
B=(0 20 40 60 80 100 120 140 160 180 194.1)
for i in 0 1 2 3 4 5 6 7 8 9; do
  [ -f $SEG/p$i.mp4 ] || echo "$i ${B[$i]} ${B[$((i+1))]}"
done | xargs -P 8 -L 1 bash -c '$PY gas.py render $1 $2 '$SEG'/p$0.mp4 2>/dev/null && echo "$(date +%H:%M:%S) p$0 done" >> '$SEG'/render.log' 
echo "$(date +%H:%M:%S) finished" >> $SEG/render.log
