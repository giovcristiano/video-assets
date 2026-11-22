#!/bin/bash
# Puts the reality-bending kit where its scripts expect it (they use absolute paths under /home/claude).
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p /home/claude/build /home/claude/neon /home/claude/fonts /home/claude/br /home/claude/mw /home/claude/hl /home/claude/sim /home/claude/v5 /home/claude/thumbs
cp -rn "$HERE/build/." /home/claude/build/
cp -n "$HERE/fonts/"* /home/claude/fonts/
cp -rn "$HERE/br/." /home/claude/br/
cp -rn "$HERE/mw/." /home/claude/mw/
cp -rn "$HERE/hl/." /home/claude/hl/
cp -rn "$HERE/sim/." /home/claude/sim/
cp -rn "$HERE/v5/." /home/claude/v5/
cp -rn "$HERE/thumbs/." /home/claude/thumbs/
cp -rn "$HERE/neon/." /home/claude/neon/ && chmod +x /home/claude/neon/*.sh
pip install playwright pocketsphinx soundfile scipy numpy pillow --break-system-packages -q
echo "restored. Chrome is expected at /usr/bin/google-chrome (the render scripts launch it through Playwright)."
