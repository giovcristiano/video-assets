#!/bin/bash
# Renders a film in restart-safe 30 s pieces, N at a time (a finished piece is skipped).
# usage: PY=/path/to/python JOBS=16 bash film_render.sh <key>
K=$1; cd /tmp/nteco/engine
SEG=${SEGROOT:-/tmp/nteco}/$K/seg; PY=${PY:-python3}; JOBS=${JOBS:-8}
mkdir -p $SEG
END=$($PY -c "import json;print(json.load(open('/tmp/nteco/$K/vo/marks.json'))['END']['cue'])")
$PY - "$END" <<'P' > $SEG/plan.txt
import sys
e=float(sys.argv[1]); t=0.0; i=0
while t<e-0.001:
    b=min(t+30.0,e); print(i,t,b); t=b; i+=1
P
export PY K SEG
while read i a b; do [ -f $SEG/p$i.mp4 ] || echo "$i $a $b"; done < $SEG/plan.txt | xargs -P $JOBS -L 1 bash -c '$PY $K.py render $1 $2 $SEG/p$0.mp4 2>$SEG/p$0.err && echo "$(date +%H:%M:%S) p$0 done" >> $SEG/render.log'
echo "$(date +%H:%M:%S) finished $(ls $SEG/p*.mp4 | wc -l) of $(wc -l < $SEG/plan.txt)" >> $SEG/render.log
