#!/usr/bin/env bash
# after Part 9: re-render the two Part 8 chunks that hold the "defenders" scene
cd "$(dirname "$0")"
while pgrep -f "[q]ueue9.sh" >/dev/null || pgrep -f "[r]ender_full.mjs" >/dev/null; do sleep 4; done
rm -f out/h1/p8/c06.mp4 out/h1/p8/c07.mp4
node render_full.mjs H1P8p 1 out/h1/p8 300 > out/h1/p8b.log 2>&1
