#!/bin/sh
while [ ! -f /home/claude/ccvid/scenes1440/ALL_DONE ]; do sleep 5; done
for p in s1 c1 c2 c3 c4 c5 c6 c7 c8; do python3 /home/claude/tools/chunks1440.py /home/claude/appvid $p 3; done
touch /home/claude/appvid/scenes1440/ALL_DONE
for p in s1 c1 c2 c3 c4 c5 c6 c7; do python3 /home/claude/tools/chunks1440.py /home/claude/gptvid $p 3; done
touch /home/claude/gptvid/scenes1440/ALL_DONE
