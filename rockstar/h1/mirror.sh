#!/usr/bin/env bash
# mirror the Rockstar film's sources (not media) into the private repo: /home/claude/video-assets/rockstar
S=/home/claude/rockstar; D=/home/claude/video-assets/rockstar
mkdir -p $D/h1 $D/rm/src $D/script $D/tts/ev/vincent $D/rm/public/a/shots
cp $S/h1/*.py $S/h1/*.js $S/h1/*.sh $S/h1/*.json $S/h1/*.txt $D/h1/ 2>/dev/null
cp $S/rm/src/*.jsx $S/rm/src/*.js $S/rm/src/*.json $D/rm/src/ 2>/dev/null
cp $S/rm/*.mjs $S/rm/package.json $D/rm/
cp $S/script/* $D/script/; cp $S/tts/vo.json $D/tts/; cp $S/tts/ev/el_text.json $D/tts/ev/
cp $S/tts/ev/vincent/*.json $D/tts/ev/vincent/
cp $S/rm/public/a/shots/*.png $D/rm/public/a/shots/
echo "mirrored $(find $D -type f | wc -l) files"
