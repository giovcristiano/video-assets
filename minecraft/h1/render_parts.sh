#!/usr/bin/env bash
# Render, mix, mux and verify the given parts one after another (one render at a time) into rm/out/rsf, dropping each part's chunks
# once its muxed file checks out.      bash h1/render_parts.sh 1 2 3 ...
cd "$(dirname "$0")/.."
while pgrep -f "node render_full.mjs" > /dev/null; do sleep 5; done
for n in "$@"; do
  F=$(python3 -c "import json;d=json.load(open('rm/src/rs_p$n.json'));print(round(d['total']*30))")
  if [ -f rm/out/rsf/Part$n.mp4 ]; then echo "part $n: already muxed, skipping"; continue; fi
  mkdir -p rm/out/rsf
  (cd rm && H1_VOICE=vincent node render_full.mjs RSP$n 1 out/rsf/p$n 600 > out/rsf/p$n.log 2>&1) || { echo "RENDER FAILED part $n"; tail -5 rm/out/rsf/p$n.log | cut -c1-300; exit 1; }
  pkill -f chrome-headless-shell 2>/dev/null; sleep 2; echo "   part $n rendered $(date +%H:%M); mem: $(free -m | awk 'NR==2{print $3" MB used, "$7" MB available"}')"
  if [ "$n" = "1" ]; then H1_VOICE=vincent H1_NOSTEMS=1 python3 h1/mix1.py > rm/out/rsf/mix$n.log 2>&1; else H1_VOICE=vincent H1_NOSTEMS=1 python3 h1/mix_rest.py $n > rm/out/rsf/mix$n.log 2>&1; fi || { echo "MIX FAILED part $n"; tail -5 rm/out/rsf/mix$n.log; exit 1; }
  bash h1/mux.sh $n || { echo "MUX FAILED part $n"; exit 1; }
  G=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 rm/out/rsf/Part$n.mp4 | tr -dc '0-9')
  E=$(ffmpeg -v error -i rm/out/rsf/Part$n.mp4 -f null - 2>&1 | wc -l)
  echo "part $n: frames $G (timeline $F), decode errors $E"
  if [ "$E" = "0" ] && [ $((G - F)) -ge -2 ] && [ $((G - F)) -le 2 ]; then rm -rf rm/out/rsf/p$n rm/out/rsf/p${n}_video.mp4 rm/out/rsf/p$n.txt; else echo "CHECK part $n before going on"; exit 1; fi
done
echo "DONE $@"; df -h /home/claude | tail -1
