#!/bin/bash
# Copy Sleep Sci-Fi release masters into iCloud Drive one at a time and check each by sha256 against the masters README.
D="$HOME/Library/Mobile Documents/com~apple~CloudDocs/Sleep Sci-Fi masters"; mkdir -p "$D"
R=/Users/giovanni/SleepSciFiWork/masters/README.md
while read TAG F; do
  SHA=$(grep "\`$F\` (GitHub Release asset)" $R | sed 's/.*: `\([0-9a-f]*\)`.*/\1/')
  if [ -f "$D/$F" ] && [ "$(shasum -a 256 "$D/$F" | cut -d' ' -f1)" = "$SHA" ]; then echo "ALREADY $F"; continue; fi
  gh release download $TAG --repo giovcristiano/video-assets --pattern "$F" --dir "$D" --clobber || { echo "DLFAIL $F"; continue; }
  L=$(shasum -a 256 "$D/$F" | cut -d' ' -f1)
  [ "$L" = "$SHA" ] && echo "OK $F $L" || echo "MISMATCH $F $L"
done <<L
sleep-scifi-5-ocean sleep-scifi-5-a-journey-to-the-bottom-of-the-ocean-1h27.mp4
sleep-scifi-6-moons sleep-scifi-6-the-moons-of-the-solar-system-1h37.mp4
sleep-scifi-7-stars sleep-scifi-7-the-life-of-a-star-1h45.mp4
sleep-scifi-8-deep-time sleep-scifi-8-deep-time-the-story-of-the-earth-1h48.mp4
sleep-scifi-9-mars sleep-scifi-9-mars-the-red-planet-1h29.mp4
sleep-scifi-10-comets sleep-scifi-10-comets-and-asteroids-1h35.mp4
sleep-scifi-11-giants sleep-scifi-11-the-giant-planets-1h41.mp4
L
df -h ~ | tail -1
