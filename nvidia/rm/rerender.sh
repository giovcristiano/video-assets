#!/usr/bin/env bash
# Third pass: re-mix the given parts, re-render only the chunks listed for them in h1/replan.json, mux.   bash rm/rerender.sh 1 2 3
cd "$(dirname "$0")/.."
while pgrep -f "node render_full.mjs" > /dev/null; do sleep 5; done
for n in "$@"; do
  H1_VOICE=vincent python3 h1/mix.py $n > h1/out/mix_$n.log 2>&1 || { echo "MIX FAILED $n"; tail -3 h1/out/mix_$n.log; exit 1; }
  rm -f h1/out/nv_p${n}_vo.wav h1/out/nv_p${n}_music.wav h1/out/nv_p${n}_sfx.wav
  for c in $(python3 -c "import json;print(' '.join('%02d'%c for c in json.load(open('h1/replan.json'))['$n']))"); do rm -f rm/out/nvf/p$n/c$c.mp4; done
  (cd rm && node render_full.mjs NVP$n 1 out/nvf/p$n 600 >> out/nvf/p$n.log 2>&1) || { echo "RENDER FAILED part $n"; tail -5 rm/out/nvf/p$n.log; exit 1; }
  bash h1/mux.sh $n nvf || { echo "MUX FAILED part $n"; exit 1; }
  rm -f rm/out/nvf/p${n}_video.mp4
done
echo "DONE $@"
