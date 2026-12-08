#!/usr/bin/env bash
# Render the whole FNAF film on the rented GPU box, in its own folder, on ONE card (the other is for another film). No logins or tokens.
#   cd /root/fnaf && bash h1/box_fnaf.sh        (expects the project here, as shipped by h1/mac_ship.py)
set -x; R=/root/fnaf; cd $R || exit 1; export PATH=$R/node/bin:$PATH
if ! [ -x $R/node/bin/node ]; then curl -sL https://nodejs.org/dist/v20.18.1/node-v20.18.1-linux-x64.tar.xz | tar xJ && mv node-v20.18.1-linux-x64 node; fi
cd rm && (npm ci --no-audit --no-fund || npm install --no-audit --no-fund) | tail -2
CARD=${CARD:-$(ls /dev/dri/ | grep -m1 -E '^card[0-9]+$' | sed 's/card//')}   # pick the card that is free: CARD=1 for the second one
export DRI_PRIME=$CARD GL=${GL:-vulkan} BUNDLE=$R/bundle TMPDIR=$R/tmp; mkdir -p $TMPDIR out/full; unset CHROME_HS
node render_par.mjs bundle > out/full/bundle.log 2>&1 || { echo BUNDLE FAILED; tail out/full/bundle.log; exit 1; }
for n in 1 2 3 4 5 6 7 8 9; do NCH=$(python3 -c "import json,math;print(math.ceil(json.load(open('src/rs_p$n.json'))['total']*30/600))")
  for i in $(seq 0 $((NCH-1))); do f=out/full/p$n/c$(printf %02d $i).mp4; [ -f $f ] && continue
    CONC=${CONC:-16} node render_par.mjs chunk RSP$n out/full/p$n $i 600 > out/full/p${n}_$i.log 2>&1 &
    while [ $(jobs -rp | wc -l) -ge ${PAR:-3} ]; do sleep 1; done; done; done; wait
cd $R && PRESET=medium bash h1/finish.sh
