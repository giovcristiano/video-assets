#!/usr/bin/env bash
# Render, mux and verify the given parts one after another (one render at a time) into rm/out/nvg (the fifth-pass film; the older parts stay in rm/out/nvf),
# dropping each part's chunks once its muxed file checks out.      bash h1/render_parts.sh 1 2 3 4
cd "$(dirname "$0")/.."
while pgrep -f "node render_full.mjs" > /dev/null; do sleep 5; done
for n in "$@"; do
  F=$(python3 -c "import json;d=json.load(open('rm/src/nv_p$n.json'));print(round(d['total']*30))")
  if [ -f rm/out/nvg/Part$n.mp4 ]; then echo "part $n: already muxed, skipping"; continue; fi
  mkdir -p rm/out/nvg
  (cd rm && H1_VOICE=vincent node render_full.mjs NVP$n 1 out/nvg/p$n 600 > out/nvg/p$n.log 2>&1) || { echo "RENDER FAILED part $n"; tail -5 rm/out/nvg/p$n.log | cut -c1-300; exit 1; }
  pkill -f chrome-headless-shell 2>/dev/null; sleep 2; echo "   part $n rendered; mem: $(free -m | awk 'NR==2{print $3" MB used, "$7" MB available"}'), browsers left: $(pgrep -fc chrome-headless-shell)"
  bash h1/mux.sh $n nvg || { echo "MUX FAILED part $n"; exit 1; }
  G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 rm/out/nvg/Part$n.mp4 | tr -dc '0-9')
  E=$(ffmpeg -v error -i rm/out/nvg/Part$n.mp4 -f null - 2>&1 | wc -l)
  echo "part $n: frames $G (timeline $F), decode errors $E"
  if [ "$E" = "0" ] && [ $((G - F)) -ge -2 ] && [ $((G - F)) -le 2 ]; then rm -rf rm/out/nvg/p$n rm/out/nvg/p${n}_video.mp4 rm/out/nvg/p$n.txt; else echo "CHECK part $n before going on"; exit 1; fi
done
echo "DONE $@"; df -h /home/claude | tail -1
