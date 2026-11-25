#!/bin/bash
# Videos 1-5 with the soft chords and bass (music_long.SOFT_CB, Gio approved the 10-minute pizza test 25 Nov 2026 16:48).
set -eo pipefail
cd /home/claude/earn
for k in burger cart cocoa ramen pizza; do
  src=$(ls out_full/earnd-*-v5.mp4 | python3 -c "import sys, hourly as H; t=H.S.SCENES['$k']['title']; print([l.strip() for l in sys.stdin if t in l][0])")
  echo "$k <- $src"; nice python3 hourly.py remux $k $src v6
done
echo ALL DONE
