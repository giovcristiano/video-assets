#!/usr/bin/env bash
# stills of a part at given times, joined into contact sheets:  bash h1/sheet.sh <part> <name> t1 t2 ...
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R/rm" || exit 1; . /opt/nvm/nvm.sh 2>/dev/null; . /workspace/tg/venv/bin/activate
export TMPDIR=/workspace/tg/rl/tmp; mkdir -p $TMPDIR; P=$1; N=$2; shift 2; rm -rf out/RSP$P; mkdir -p out/RSP$P; SCALE=${SCALE:-0.5} node stills.mjs RSP$P "$@" 2>&1 | grep -v "^still" | tail -5
python - "$N" "$@" <<PY
import sys; from PIL import Image, ImageDraw
n=sys.argv[1]; ts=sys.argv[2:]; W,H=640,360; per=12
for s in range(0,len(ts),per):
    sub=ts[s:s+per]; sh=Image.new('RGB',(W*3,H*((len(sub)+2)//3)))
    for i,t in enumerate(sub):
        try: im=Image.open(f'out/RSP$P/st_{t}.jpeg').resize((W,H))
        except Exception as e: continue
        ImageDraw.Draw(im).text((8,6),t,fill=(255,255,0)); sh.paste(im,((i%3)*W,(i//3)*H))
    sh.save(f'out/sheet_{n}_{s//per}.jpg',quality=82); print(f'out/sheet_{n}_{s//per}.jpg')
PY
