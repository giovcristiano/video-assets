#!/bin/sh
cd /home/claude/flvid/scripts
for p in s1 c1 c2 c3 c4 c5 c6 c7 c8 c9 c10 c11 c12 c13; do
  echo "== $p $(date +%T)"; python3 chunks.py $p 3
done
echo "ALL DONE $(date +%T)"
