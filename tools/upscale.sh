#!/bin/sh
# upscale.sh <in.mp4> <out.mp4> : 1080p final -> 2560x1440 (lanczos), audio copied
ffmpeg -v error -y -i "$1" -vf "scale=2560:1440:flags=lanczos+accurate_rnd+full_chroma_int" -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "$2.part.mp4" && mv "$2.part.mp4" "$2" && touch "$2.done"
