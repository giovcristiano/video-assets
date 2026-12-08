#!/usr/bin/env bash
# Everything a fresh render box needs before the render, in one go (about 25 minutes, most of it waiting on Wikimedia).
# Expects: this folder at /workspace/tg/royale (copied over /workspace/tg/tpl so rm/node_modules is there), the venv at /workspace/tg/venv, node via nvm.
#   bash h1/box_setup.sh 2>&1 | tee /dev/shm/tg/royale/setup.log
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1
. /opt/nvm/nvm.sh 2>/dev/null; source ${VENV:-/workspace/tg/venv}/bin/activate 2>/dev/null
export VIDEO_ASSETS=${VIDEO_ASSETS:-/dev/shm/tg/royale/va} H1_VOICE=vincent CR_TMP=${CR_TMP:-/dev/shm/tg/royale}
mkdir -p $CR_TMP/out rm/public/a/photos rm/public/a/sp dl_photos; [ -e rm/out ] || ln -s $CR_TMP/out rm/out
echo "== 1 fan kit (303 assets, about 2 minutes)"; python h1/fk.py getf h1/fk_list.txt | grep -E "MISSING|FAILED"; ls rm/public/a/sp | wc -l; ls rm/public/a/photos | wc -l
python h1/arena_blur.py
echo "== 2 sound effects"; python h1/sfx_get.py
echo "== 3 music: filtered copies"; for n in cr_main cr_tense cr_soft cr_rise; do [ -s music/$n.mp3 ] || ffmpeg -v error -y -i music/raw/$n.mp3 -af "highpass=f=70,bass=g=-5:f=110,treble=g=2.5:f=6000" -c:a libmp3lame -b:a 256k music/$n.mp3; done; ls music
echo "== 4 narration: cut the twelve takes into lines and time every word"; python script/script.py | tail -n 1; A=""; for k in 01 02 03 04 05 06 07 08 09 10 11 12; do A="$A tts/ev/vincent/src/k$k.mp3=k$k"; done; python h1/vv_build.py vincent $A | tail -n 2
echo "== 5 Commons photographs (65; slow on purpose)"; bash h1/commons_all.sh
echo "== 6 scenes"; sh h1/mkbuild.sh; python h1/build.py | grep -E "film total|asset check|real pictures|MISSING|per part"
echo "== ready. Next: look at the pictures (python h1/photosheet.py $CR_TMP/ph.jpg commons; for n in 0..9: python h1/picsheet.py n; python h1/sheet.py n), then PAR=8 CONC=8 CRF=20 X264=medium bash h1/final.sh"
