#!/usr/bin/env bash
# wait for the running render to finish, then render Part 8
cd "$(dirname "$0")"
while pgrep -f "[r]ender_full.mjs" >/dev/null; do sleep 4; done
node render_full.mjs H1P8p 1 out/h1/p8 300 > out/h1/p8.log 2>&1
