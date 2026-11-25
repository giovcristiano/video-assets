#!/bin/bash
cd /home/claude/build/r3
for p in "$@"; do [ -f out/$p.mp4 ] || python3 shot.py render $p out/$p.mp4 >> out/log_$p.txt 2>&1; done
