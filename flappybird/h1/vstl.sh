#!/usr/bin/env bash
# Stills of every footage window (0.2 s after it starts, and its middle) and of the Dong Nguyen cards, as sheets rm/out/vst/sheet_<part>.jpg
cd "$(dirname "$0")/../rm"; . /opt/nvm/nvm.sh; export TMPDIR=/dev/shm/tg/flappy/tmp; mkdir -p $TMPDIR out/st out/vst; rm -f out/vst/*
python3 - > out/vst/times.txt <<'PY'
import json
T0 = 0; rows = json.load(open('../h1/footage_windows.json')); out = {}
for n in range(1, 9):
    d = json.load(open(f'src/rs_p{n}.json'))
    for r in rows:
        if r[0] == n: out.setdefault(n, []).extend([round(r[3] - T0 + .2, 2), round(r[3] - T0 + r[4] / 2, 2)])
    for s in d['scenes']:
        if any(e.get('k') == 'zwho' for e in s['props'].get('els', [])): out.setdefault(n, []).append(round(s['start'] + 1.6, 2))
    T0 += round(d['total'] * 30) / 30
for n, ts in out.items(): print(n, ' '.join(map(str, sorted(ts))))
PY
while read n ts; do (rm -f out/st/RSP${n}_*.jpeg; SCALE=0.3 node stills.mjs RSP$n $ts > out/vst/log_$n.txt 2>&1; ffmpeg -v error -y -f image2pipe -framerate 1 -i <(cat out/st/RSP${n}_*.jpeg) -vf "tile=6x6" -frames:v 1 -q:v 5 out/vst/sheet_$n.jpg; echo part $n) & done < out/vst/times.txt; wait; ls out/vst
