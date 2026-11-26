#!/bin/bash
# runs render jobs listed in queue.txt one at a time ("page [nframes] [audio]" per line); stops on a line "END"
Q=/home/claude/five/queue.txt; n=0
while true; do
  L=$(sed -n "$((n+1))p" $Q)
  if [ -z "$L" ]; then sleep 5; continue; fi
  [ "$L" = "END" ] && break
  while pgrep -f "shot.py render" > /dev/null; do sleep 5; done
  /home/claude/five/run2.sh $L; n=$((n+1))
done
