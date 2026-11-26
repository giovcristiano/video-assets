#!/bin/sh
# restore.sh : run from the kit folder. Copies the projects to /home/claude (the scripts use those paths), reinstalls fonts, re-links shared assets.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; DEST=/home/claude; mkdir -p "$DEST"
for d in ccvid gptvid appvid clvid gmvid agvid mdvid lcvid acvid flvid hwvid abvid aiskit tools thumbs channel-docs; do mkdir -p "$DEST/$d"; cp -a "$HERE/$d/." "$DEST/$d/"; done
(cd "$DEST/ccvid/assets" && npm ci --no-audit --no-fund)
for p in gptvid appvid; do [ -e "$DEST/$p/assets" ] || ln -s ../ccvid/assets "$DEST/$p/assets"; done
for p in clvid gmvid agvid mdvid lcvid acvid flvid hwvid abvid; do mkdir -p "$DEST/$p/assets"; [ -e "$DEST/$p/assets/node_modules" ] || ln -s ../../ccvid/assets/node_modules "$DEST/$p/assets/node_modules"; done
for p in mdvid lcvid acvid flvid hwvid abvid; do [ -e "$DEST/$p/assets/fonts" ] || ln -s ../../agvid/assets/fonts "$DEST/$p/assets/fonts"; done
# video 9 records the real Claude Code UI in this demo project (see acvid/scripts/recA.py)
mkdir -p /home/gio/my-first-app && cp -a "$HERE/acvid/demo-project/." /home/gio/my-first-app/
for p in ccvid gptvid appvid clvid gmvid agvid mdvid lcvid acvid flvid hwvid abvid; do mkdir -p "$DEST/$p/scenes" "$DEST/$p/frames" "$DEST/$p/out"; done
chmod +x "$DEST"/tools/*.sh "$DEST"/tools/*.py 2>/dev/null || true
python3 -c "import playwright, PIL, numpy; print('python parts ok')" || echo "Install first: pip install playwright pillow numpy --break-system-packages"
python3 -c "import tiktoken, pymupdf" 2>/dev/null && echo "tiktoken + pymupdf ok" || echo "For videos 11 and 12: pip install tiktoken pymupdf --break-system-packages"
[ -x /usr/bin/google-chrome ] && echo "chrome ok" || echo "Google Chrome is missing at /usr/bin/google-chrome"
fc-list | grep -qi "Inter Display" && echo "Inter font ok" || echo "Install the Inter font (thumbnails use Inter Display Black)"
echo "Restored to $DEST. Read PLAYBOOK.md, then the STATE.md of the video closest to the one you are making."
