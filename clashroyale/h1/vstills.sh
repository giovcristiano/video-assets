#!/bin/bash
# One still from inside every footage clip of the given parts (1.5 s after it starts), tiled into /dev/shm/tg/royale/vs/vst_p<N>.jpg.   bash h1/vstills.sh 0 1 2
cd "$(dirname "$0")/../rm"; . /opt/nvm/nvm.sh
for n in "$@"; do
  T=$(python3 -c "
import json
d=json.load(open('src/rs_p$n.json'))
print(' '.join([str(round(s['start']+e['at']+${OFF:-1.5},2)) for s in d['scenes'] for e in (s.get('props') or {}).get('els',[]) if e.get('k')=='zvid']+[str(round(s['start']+3.5,2)) for s in d['scenes'] if (s.get('props') or {}).get('vid')]))")
  [ -z "$T" ] && continue
  ( rm -f out/st_v${n}_*.jpeg; RB_STILLS=/dev/shm/tg/royale/bundle-st$n ST_PREFIX=v${n}_ SCALE=.25 node stills.mjs RSP$n $T > /dev/shm/tg/royale/vst$n.log 2>&1
    i=0; rm -rf /dev/shm/tg/royale/vs/s$n; mkdir -p /dev/shm/tg/royale/vs/s$n; for t in $T; do cp out/st_v${n}_$t.jpeg /dev/shm/tg/royale/vs/s$n/$(printf %03d $i).jpg; i=$((i+1)); done
    ffmpeg -v error -y -i /dev/shm/tg/royale/vs/s$n/%03d.jpg -vf "tile=4x$(( (i+3)/4 ))" -frames:v 1 -q:v 4 /dev/shm/tg/royale/vs/vst_p$n.jpg; echo "part $n: $i stills $(tail -1 /dev/shm/tg/royale/vst$n.log | cut -c1-200)" ) &
done; wait
