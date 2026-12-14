#!/bin/bash
# Rebuild a re-scored 1440: current release video + new ElevenLabs soundtrack (stream copy, no re-encode)
# usage: mux.sh <video.mp4> <soundtrack.m4a> <out.mp4>
ffmpeg -v error -y -i "$1" -i "$2" -map 0:v -map 1:a -c copy -movflags +faststart "$3"
