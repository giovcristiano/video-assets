#!/usr/bin/env bash
# the filtered music beds the mixer reads, from the raw ElevenLabs takes: high-pass 70 Hz, bass shelf down, treble shelf up.   bash h1/beds.sh
cd "$(dirname "$0")/.." && for k in fb_main fb_rise fb_tense fb_soft; do ffmpeg -v error -y -i music/raw/${k}_raw.mp3 -af "highpass=f=70,bass=g=-5:f=110,treble=g=2.5:f=6000" -b:a 192k music/$k.mp3; done; ls -la music/*.mp3
