#!/usr/bin/env bash
# stills of every scene (two frames each: 45% and 88% through) for the parts given, in parallel; then contact sheets rm/out/st/sheet_<part>_<k>.jpg
cd "$(dirname "$0")/../rm"; export PATH=/opt/nvm/versions/node/v20.20.2/bin:$PATH; export TMPDIR=/workspace/tg/ab/w/tmp; mkdir -p $TMPDIR; mkdir -p out/st
for n in "$@"; do rm -f out/st/RSP${n}_*.jpeg out/st/sheet_${n}_*.jpg
  T=$(python3 -c "
import json;d=json.load(open('src/rs_p$n.json'))
print(' '.join(f\"{s['start']+s['dur']*q:.1f}\" for s in d['scenes'] for q in (.45,.88)))")
  (SCALE=0.4 node stills.mjs RSP$n $T > out/st/log_$n.txt 2>&1; ls out/st/RSP${n}_*.jpeg | split -l 24 - out/st/lst_${n}_; k=0; for l in out/st/lst_${n}_*; do k=$((k+1)); ffmpeg -v error -y -f image2pipe -framerate 1 -i <(cat $(cat $l)) -vf "tile=4x6" -frames:v 1 -q:v 5 out/st/sheet_${n}_$k.jpg; rm $l; done; echo done $n) &
done; wait; ls out/st/sheet_*; grep -l "Error" out/st/log_*.txt
