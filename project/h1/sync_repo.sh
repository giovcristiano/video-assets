#!/usr/bin/env bash
# mirror the working project into the repo clone (no renders, no node_modules):  bash h1/sync_repo.sh
set -e; W="$(cd "$(dirname "$0")/.." && pwd)"; R="${REPO:-$W/../video-assets}/project"
mkdir -p "$R/h1" "$R/rm/src" "$R/rm/public/svg" "$R/tts/lines" "$R/v6" "$R/script30"
cp -a "$W"/rm/src/. "$R/rm/src/"; cp -a "$W"/rm/public/svg/. "$R/rm/public/svg/"; cp -a "$W"/rm/*.mjs "$W"/rm/*.sh "$R/rm/"
for f in "$W"/h1/*.py "$W"/h1/*.sh "$W"/h1/*.md "$W"/h1/*.json; do [ -f "$f" ] && cp -a "$f" "$R/h1/"; done
mkdir -p "$R/h1/vo"; cp -a "$W"/h1/vo/. "$R/h1/vo/"
cp -a "$W"/tts/vo.json "$W"/tts/durs.json "$W"/tts/gen.py "$R/tts/"; cp -a "$W"/tts/lines/. "$R/tts/lines/"
cp -a "$W"/v6/cues.json "$R/v6/"; cp -a "$W"/script30/. "$R/script30/"
mkdir -p "$R/rm/public/a/shots" "$R/rm/public/a/photos"; cp -a "$W"/rm/public/a/shots/. "$R/rm/public/a/shots/"; cp -a "$W"/rm/public/*.woff2 "$R/rm/public/"; [ -f "$W/rm/public/a/photos/daniela.jpg" ] && cp -a "$W/rm/public/a/photos/daniela.jpg" "$R/rm/public/a/photos/"
echo synced to "$R"
