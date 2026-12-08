#!/usr/bin/env bash
# render the given parts in 600-frame chunks at 1440p (chunks that exist are kept):  bash h1/render.sh 1 4 5
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R/rm"; export TMPDIR=/dev/shm/tg/fnaf/tmp BUNDLE=/dev/shm/tg/fnaf/bundle; mkdir -p $TMPDIR out/full
[ -n "$NOBUNDLE" ] || node render_par.mjs bundle > out/full/bundle.log 2>&1 || { echo BUNDLE FAILED; exit 1; }
for n in "$@"; do NCH=$(python3 -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))")
  for i in $(seq 0 $((NCH-1))); do f=out/full/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    for try in 1 2; do CONC=${CONC:-4} node render_par.mjs chunk RSP$n out/full/p$n $i 600 2>&1 | grep -E "^chunk|Error" | tail -2; [ -f $f ] && break; done; done; echo "PART $n DONE $(date)"; done
echo RENDERDONE
