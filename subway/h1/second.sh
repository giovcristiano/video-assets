#!/usr/bin/env bash
# a second chunk runner for the later parts, so the main one (h1/final.sh) finds them done.   PARTS="9 8 7 6" PAR=8 CONC=8 bash h1/second.sh
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R/rm" || exit 1; . /opt/nvm/nvm.sh; . /workspace/tg/venv/bin/activate
for n in ${PARTS:-9 8 7 6}; do NCH=$(python -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))"); mkdir -p out/full/p$n
  for i in $(seq 0 $((NCH-1))); do f=out/full/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue; [ -f $f.tmp.mp4 ] && continue
    CONC=${CONC:-8} node render_par.mjs chunk RSP$n out/full/p$n $i 600 > out/full/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-8} ]; do sleep 1; done; done; done; wait; echo SECONDDONE
