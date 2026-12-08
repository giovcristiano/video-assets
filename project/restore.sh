#!/usr/bin/env bash
# Rebuild the working tree at /home/claude/anthropic_v2 from this repo.
# Scripts use absolute paths, so clone the repo to /home/claude/video-assets (or symlink it there) first.
set -e
REPO="$(cd "$(dirname "$0")/.." && pwd)"; DEST=${DEST:-/home/claude/anthropic_v2}
mkdir -p "$DEST"; cp -a "$REPO/project/." "$DEST/"
python3 - "$REPO" "$DEST" <<'PY'
import json, sys, os, shutil
repo, dest = sys.argv[1:3]; m = json.load(open(f'{dest}/public_manifest.json'))
for rel, src in m['dup'].items():
    d = f'{dest}/rm/public/{rel}'; os.makedirs(os.path.dirname(d), exist_ok=True)
    if not os.path.exists(d): shutil.copy(f'{repo}/{src}', d)
print('restored', len(m['dup']), 'shared assets into rm/public')
PY
cd "$DEST/rm" && npm ci
pip install --break-system-packages kokoro-onnx==0.6.1 soundfile librosa scipy matplotlib rembg pytesseract
cd "$DEST/tts" && for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -f $f ] || curl -L -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
echo "ready: $DEST"
