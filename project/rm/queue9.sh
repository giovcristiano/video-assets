#!/usr/bin/env bash
# wait for Part 7 and Part 8 to finish rendering, then render Part 9
cd "$(dirname "$0")"
while pgrep -f "[q]ueue8.sh" >/dev/null || pgrep -f "[r]ender_full.mjs" >/dev/null; do sleep 4; done
node render_full.mjs H1P9p 1 out/h1/p9 300 > out/h1/p9.log 2>&1
