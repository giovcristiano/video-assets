#!/bin/bash
# Run once after cloning this branch to /home/claude/eco
set -e
cd /home/claude/eco
mkdir -p frames seg out models photos cfa/seg cfa/out cfa/frames
pip install --break-system-packages skia-python numpy scipy soundfile pillow kokoro-onnx fonttools brotli pyloudnorm >/dev/null
python3 engine/tools/photos_to_png.py
# the 10:40 cut's captions and credits: the 19:18 kit (engine/kit4.py) builds on them
cp docs/base_10min/McDonalds_captions.srt docs/base_10min/McDonalds_photo_credits.txt out/
# local voice used only to estimate line lengths for timing (engine/align3.py)
[ -f models/kokoro-v1.0.onnx ] || curl -L -o models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
[ -f models/voices-v1.0.bin ] || curl -L -o models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
echo ready
