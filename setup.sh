#!/bin/bash
# Run once after cloning this branch to /home/claude/eco
set -e
cd /home/claude/eco
mkdir -p frames seg out models photos
pip install --break-system-packages skia-python numpy scipy soundfile pillow kokoro-onnx fonttools brotli >/dev/null
python3 engine/tools/photos_to_png.py
# local voice used only to estimate line lengths for timing (engine/align3.py)
[ -f models/kokoro-v1.0.onnx ] || curl -L -o models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
[ -f models/voices-v1.0.bin ] || curl -L -o models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
echo ready
