#!/usr/bin/env bash
# mirror a film's sources (not media) into the private repo: bash tools/mirror_film.sh redbull
F=$1; S=/home/claude/$F; D=/home/claude/video-assets/$F
mkdir -p $D/h1 $D/rm/src $D/script $D/tts/ev/vincent $D/music
cp $S/h1/*.py $S/h1/*.js $S/h1/*.sh $S/h1/*.json $S/h1/*.txt $D/h1/ 2>/dev/null
cp $S/rm/src/*.jsx $S/rm/src/*.js $S/rm/src/*.json $D/rm/src/ 2>/dev/null
cp $S/rm/*.mjs $S/rm/package.json $D/rm/
cp $S/script/* $D/script/; cp $S/tts/vo.json $D/tts/; cp $S/tts/ev/el_text.json $D/tts/ev/
cp $S/tts/ev/vincent/*.json $S/tts/ev/vincent/*.txt $D/tts/ev/vincent/ 2>/dev/null
cp $S/music/*.json $D/music/ 2>/dev/null
mkdir -p /home/claude/video-assets/photos-from-gio/$F; cp /home/claude/gio_photos/$F/licences.md /home/claude/video-assets/photos-from-gio/$F/ 2>/dev/null
echo "mirrored $(find $D -type f | wc -l) files"
