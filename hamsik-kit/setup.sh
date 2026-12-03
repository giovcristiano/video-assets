#!/bin/bash
# One-time setup on the Mac: a private Python 3.12 environment in .venv with everything the pipeline needs
# (yt-dlp + deno for YouTube, numpy/Pillow/scipy for the engine, faster-whisper for word timings). Nothing system-wide.
set -e; cd "$(dirname "$0")"
if [ ! -x .venv/bin/python ]; then
  python3 -m venv .boot && .boot/bin/pip install -q -U pip uv
  .boot/bin/uv venv --python 3.12 .venv
fi
.boot/bin/uv pip install --python .venv/bin/python -q -U "yt-dlp[default]" deno numpy pillow scipy faster-whisper
.venv/bin/python -c "import numpy, PIL, scipy, faster_whisper; print('python ok')"
.venv/bin/yt-dlp --version; .venv/bin/deno --version | head -1
ls "/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf" && echo "fonts ok"
