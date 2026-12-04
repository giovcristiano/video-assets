#!/bin/bash
# Everything a fresh render box needs, in order, after the project has been copied to /workspace/tg/stardew (over a copy of the shared template with
# node_modules) and h1/yt_mac.sh has put the trailer files in /dev/shm/tg/stardew/dl/yt.   bash h1/box_setup.sh   (about 25 minutes, most of it the slow Commons fetch)
# No logins or tokens are used. Bulky things live on the RAM disk; the project folder on the small root disk holds code, pictures and links.
set -x
cd /workspace/tg/stardew || exit 1; . /workspace/tg/venv/bin/activate; . /opt/nvm/nvm.sh
T=/dev/shm/tg/stardew; mkdir -p $T/out $T/tmp $T/dl/yt/f $T/mix $T/cs
rm -rf rm/out h1/out; ln -sfn $T/out rm/out; ln -sfn $T/mix h1/out
export VIDEO_ASSETS=$T
python h1/sfx_get.py                                           # sound effects (Mixkit) -> $T/assets/sfx
python script/script.py                                        # tts/vo.json and the chunk texts (the takes are in tts/ev/vincent/src)
python h1/vv_build.py vincent $(for i in 01 02 03 04 05 06 07 08 09 10 11 12; do echo tts/ev/vincent/src/k$i.mp3=k$i; done) | tail -3     # cut the lines, word times
python h1/fetch_official.py steam press trailer blog           # Steam screenshots, press kit, launch trailer frames, blog pictures
grep -v '^#' h1/yt_list.txt | while IFS='|' read -r id key per; do id=$(echo $id); key=$(echo $key); per=$(echo $per); [ -z "$id" ] && continue
  [ -f $T/dl/yt/y_$id.mp4 ] && ffmpeg -v error -y -i $T/dl/yt/y_$id.mp4 -vf fps=1/$per -q:v 2 $T/dl/yt/f/${key}_%03d.jpg; done
ls $T/dl/yt/f | wc -l                                          # about 480 frames
python h1/fp.py                                                # Commons photographs, slowly (one process only)
python h1/pick.py                                              # -> rm/public/a/photos, h1/photos.json, h1/pools.json
ls rm/public/a/shots/*.png > /dev/null 2>&1 || python h1/cap2.py   # page captures are in the repo; recapture only if missing
H1_VOICE=vincent python h1/build.py | tail -12                 # timelines and the picture count
echo SETUPDONE
