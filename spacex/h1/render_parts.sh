#!/usr/bin/env bash
# Render, mux and verify the given parts one after another (one render at a time), dropping each part's chunks once its muxed file checks out.
#   bash h1/render_parts.sh 1 2 3 4
cd "$(dirname "$0")/.."
for n in "$@"; do
  F=$(python3 -c "import json;d=json.load(open('rm/src/sx_p$n.json'));print(round(d['total']*30))")
  if [ -f rm/out/sxf/Part$n.mp4 ]; then echo "part $n: already muxed, skipping"; continue; fi
  mkdir -p rm/out/sxf
  (cd rm && node render_full.mjs SXP$n 1 out/sxf/p$n 600 > out/sxf/p$n.log 2>&1) || { echo "RENDER FAILED part $n"; tail -5 rm/out/sxf/p$n.log | cut -c1-300; exit 1; }
  pkill -f chrome-headless-shell 2>/dev/null; sleep 2; echo "   part $n rendered; mem: $(free -m | awk 'NR==2{print $3" MB used, "$7" MB available"}'), browsers left: $(pgrep -fc chrome-headless-shell)"   # both restarts on 20 Nov came in the fifth part of one run: leftovers are cleared after every part now
  bash h1/mux.sh $n sxf || { echo "MUX FAILED part $n"; exit 1; }
  G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 rm/out/sxf/Part$n.mp4 | tr -dc '0-9')
  E=$(ffmpeg -v error -i rm/out/sxf/Part$n.mp4 -f null - 2>&1 | wc -l)
  echo "part $n: frames $G (timeline $F), decode errors $E"
  if [ "$E" = "0" ] && [ $((G - F)) -ge -2 ] && [ $((G - F)) -le 2 ]; then rm -rf rm/out/sxf/p$n rm/out/sxf/p${n}_video.mp4 rm/out/sxf/p$n.txt; else echo "CHECK part $n before going on"; exit 1; fi
done
echo "DONE $@"; df -h /home/claude | tail -1
