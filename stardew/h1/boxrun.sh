#!/bin/bash
# install the pictures and make the photo sheet (run on the box)
cd /workspace/tg/stardew && . /workspace/tg/venv/bin/activate
pgrep -f "fp.py verify" > /dev/null || (nohup python h1/fp.py verify > /dev/shm/tg/stardew/fpv.log 2>&1 &)
python h1/pick.py | tail -2
python h1/cs.py rm/public/a/photos /dev/shm/tg/stardew/cs/com 8 96 "[cp]_*.jpg" | tail -1
