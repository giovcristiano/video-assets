#!/usr/bin/env bash
# After parts 9 and 3: wait for the Commons retry batch, install whatever photos arrived, rebuild the remaining parts
# with them (each part's photo fallbacks are chosen at build time), then render, mix, mux and check them one at a time.
cd /home/claude/palantir
while pgrep -f "render_parts.sh 9 3" > /dev/null; do sleep 10; done
while pgrep -f "scratchpad/retry.sh" > /dev/null || pgrep -f "commons_batch_slow.sh" > /dev/null; do sleep 10; done
python3 h1/install_photos.py
for n in 6 1 2 5 7 8; do
  H1_VOICE=vincent python3 h1/build.py $n > rm/out/rsf/build$n.log 2>&1 || { echo "BUILD FAILED part $n"; tail -5 rm/out/rsf/build$n.log; exit 1; }
  echo "built part $n: $(grep -c . rm/out/rsf/build$n.log) log lines"
done
bash h1/render_parts.sh 6 1 2 5 7 8
