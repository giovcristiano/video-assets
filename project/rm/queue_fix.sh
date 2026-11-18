#!/usr/bin/env bash
# after everything else: re-render the chunks of Parts 5 and 6 whose scenes were improved
cd "$(dirname "$0")"
while pgrep -f "[q]ueue9.sh" >/dev/null || pgrep -f "[q]ueue8b.sh" >/dev/null || pgrep -f "[r]ender_full.mjs" >/dev/null; do sleep 4; done
rm -f out/h1/p5/c02.mp4; node render_full.mjs H1P5p 1 out/h1/p5 300 > out/h1/p5b.log 2>&1
rm -f out/h1/p6/c03.mp4 out/h1/p6/c05.mp4 out/h1/p6/c06.mp4; node render_full.mjs H1P6p 1 out/h1/p6 300 > out/h1/p6b.log 2>&1
echo FIXDONE > out/h1/fix.log
