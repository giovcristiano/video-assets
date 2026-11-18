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
mkdir -p "$R/tts/ev"; cp -a "$W"/tts/ev/takes.json "$R/tts/ev/" 2>/dev/null || true   # voice audition: the measured takes, per-voice timing, and the joined takes once Gio has supplied them
for d in "$W"/tts/ev/v*/; do v=$(basename "$d"); mkdir -p "$R/tts/ev/$v"; cp -a "$d"*.json "$R/tts/ev/$v/" 2>/dev/null || true; done
[ -f "$W/tts/ev/ALL_VOICES.mp3" ] && cp -a "$W/tts/ev/ALL_VOICES.mp3" "$R/tts/ev/"
cp -a "$W"/tts/ev/el_text.json "$R/tts/ev/" 2>/dev/null || true; mkdir -p "$R/tts/ev/vincent"; cp -a "$W"/tts/ev/vincent/*.json "$R/tts/ev/vincent/" 2>/dev/null || true
cp -a "$W"/tts/ev/vincent/VINCENT_*.mp3 "$R/tts/ev/vincent/" 2>/dev/null || true; mkdir -p "$R/rm/src/kokoro_tl"; cp -a "$W"/rm/src/kokoro_tl/. "$R/rm/src/kokoro_tl/"
echo synced to "$R"
