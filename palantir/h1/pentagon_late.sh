#!/usr/bin/env bash
# One last, polite try for the Pentagon photo (the Commons API rate-limited this machine all night): wait 11 minutes, ask once.
# If it arrives, install it and rebuild whichever of parts 1 and 8 has not started rendering yet, so they pick it up.
cd /home/claude/palantir
sleep 660
python3 h1/commons.py get pentagon2 "File:The Pentagon January 2008.jpg" 2400 || { echo "FAILED pentagon2 again: parts 1 and 8 keep their fallbacks"; exit 0; }
python3 h1/install_photos.py
# let the queue finish its own rebuilds first (it prints "built part 8" when done), so two builds never write one part at once
Q=/tmp/claude-0/-home-claude/1085c603-a156-5917-ab70-5d90b6535478/tasks/bnhb1ubsu.output
while ! grep -q "built part 8" $Q 2>/dev/null; do sleep 5; done
for n in 1 8; do
  if [ -f rm/out/rsf/Part$n.mp4 ] || pgrep -f "render_full.mjs RSP$n " > /dev/null || [ -d rm/out/rsf/p$n ]; then echo "part $n already rendering or done: left as it is"; continue; fi
  H1_VOICE=vincent python3 h1/build.py $n > rm/out/rsf/build$n.log 2>&1 && echo "rebuilt part $n with the Pentagon photo"
done
