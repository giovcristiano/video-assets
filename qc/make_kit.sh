#!/bin/bash
# Stage and zip the Sleep Sci-Fi channel kit (scripts, text, stills, brand, upload kit; no renders or audio).
set -e
ST=/tmp/kitstage3; rm -rf $ST; mkdir -p $ST/sleep; S=/home/claude/sleep; D=$ST/sleep
cp $S/SKILL.md $S/PROMPTS.md $S/KIT_README.md $S/requirements.txt $S/tts4.py $S/audio4.py $D/
mkdir -p $D/audio && cp $S/audio/vo4.json $S/audio/vo3.json $D/audio/ 2>/dev/null || true
cp $S/audio/mix3.m4a $S/audio/mix4.m4a $D/audio/ 2>/dev/null || true
mkdir -p $D/px/ai && cp $S/px/pxtest.py $S/px/pxmoon.py $S/px/pxlong.py $S/px/thumbs.py $D/px/ && cp $S/px/ai/*.png $D/px/ai/
for v in solar bh; do
  mkdir -p $D/$v/audio $D/$v/tts $D/$v/qc
  cp $S/$v/*.py $S/$v/*.txt $S/$v/*.json $D/$v/ 2>/dev/null || true
  rm -f $D/$v/still_urls.json $D/$v/tts_urls.json          # signed links: never in the kit
  cp $S/$v/audio/mix_levels.json $D/$v/audio/ 2>/dev/null || true
  cp $S/$v/tts/*.words.json $D/$v/tts/ 2>/dev/null || true
  cp $S/$v/qc/*.json $S/$v/qc/*.txt $S/$v/qc/*.md $S/$v/qc/*.log $S/$v/qc/*.jpg $D/$v/qc/ 2>/dev/null || true
done
mkdir -p $D/qc && cp $S/qc/*.py $S/qc/*.sh $D/qc/
mkdir -p $D/brand/logos2 && cp -r $S/kit_brand/. $D/brand/        # brand.md, banner, profile pictures, watermark, source code
cp "$S/brand/logos2/Sleep Sci-Fi logo 28.png" $D/brand/logos2/
cp -r $S/fonts $D/ && mkdir -p $D/ref2 && cp $S/ref2/STUDY_NOTES.md $D/ref2/
mkdir -p $D/upload_kit && cp -r $S/upload_kit/* $D/upload_kit/
rm -rf $D/brand/__pycache__ $D/*/__pycache__
ls $D/solar | grep -i url && exit 1 || true
cd $ST && rm -f $S/deliver/Sleep_Sci-Fi_channel_kit.zip && zip -qr $S/deliver/Sleep_Sci-Fi_channel_kit.zip sleep
ls -la $S/deliver/Sleep_Sci-Fi_channel_kit.zip; find $D -type f | wc -l
