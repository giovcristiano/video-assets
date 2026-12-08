#!/usr/bin/env bash
# 1080p / 30 fps masters, one part after another:  bash rm/render_hd.sh 1 2 3     (s = the sample)
# Waits for any render already running (one render at a time on two cores), skips chunks that exist, then muxes each part with its mix.
cd "$(dirname "$0")"
while pgrep -f "node render_full.mjs" > /dev/null; do sleep 5; done
for n in "$@"; do
  mkdir -p out/sxf/p$n
  node render_full.mjs SXP$n 1 out/sxf/p$n 600 >> out/sxf/p$n.log 2>&1 || { echo "RENDER FAILED part $n"; tail -5 out/sxf/p$n.log; exit 1; }
  bash ../h1/mux.sh $n nvf || { echo "MUX FAILED part $n"; exit 1; }
done
echo "DONE $@"
