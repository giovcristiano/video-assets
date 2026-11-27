#!/usr/bin/env bash
# third machine: everything under /workspace/tg/royale/w
cd /workspace/tg/royale; . venv/bin/activate; . /opt/nvm/nvm.sh 2>/dev/null
export CR_TMP=/workspace/tg/royale/w VIDEO_ASSETS=/workspace/tg/royale/w/va H1_VOICE=vincent FK_TMP=/workspace/tg/royale/w/fk DST=/workspace/tg/royale/w/src VENV=/workspace/tg/royale/venv
mkdir -p dl_photos $FK_TMP
echo "== footage (background)"; ( sh h1/footage_box.sh > w/foot.log 2>&1 ) &
echo "== fan kit"; python h1/fk.py getf h1/fk_list.txt | grep -E "MISSING|FAILED"; ls rm/public/a/sp | wc -l; python h1/arena_blur.py
echo "== sfx"; python h1/sfx_get.py
echo "== music"; for n in cr_main cr_tense cr_soft cr_rise; do [ -s music/$n.mp3 ] || ffmpeg -v error -y -i music/raw/$n.mp3 -af "highpass=f=70,bass=g=-5:f=110,treble=g=2.5:f=6000" -c:a libmp3lame -b:a 256k music/$n.mp3; done
echo "== narration"; python script/script.py | tail -n 1; A=""; for k in 01 02 03 04 05 06 07 08 09 10 11 12; do A="$A tts/ev/vincent/src/k$k.mp3=k$k"; done; python h1/vv_build.py vincent $A | tail -n 2
echo "== commons"; python h1/cfix.py | grep -v " True "; python h1/cfix.py | tail -3; python h1/install_photos.py $(ls dl_photos | sed 's/\.jpg$//') | tail -n 1
for k in $(cut -d'|' -f1 h1/commons_list.txt); do [ -s rm/public/a/photos/$k.jpg ] || echo "STILL MISSING $k"; done
wait; echo "== footage"; grep -v "^ok" w/foot.log; ls w/src | wc -l
python h1/clips.py | tail -2
sh h1/mkbuild.sh; python h1/build.py | grep -E "film total|asset check|MISSING|footage:|PROBLEM"
echo SETUPDONE
