#!/bin/bash
# Hamšík rebuild: fetch inputs on the Mac (720p draft). Safe to re-run; skips existing files.
set -u
D=${D:-~/Desktop/Football/hamsik-rebuild}; mkdir -p "$D/vo" "$D/clips"; cd "$D"
# narration (already paid for, no new cost)
dl(){ [ -s "vo/$1.mp3" ] || curl -fL --retry 4 -o "vo/$1.mp3" "$2"; }
dl part1 'https://elevenlabsusercontent.com/database/workspace/d1bd6aade94a40948dc60c669cd65ab5/content_generation/ior2XOZcwVzo46Pu0lLx/mlgl55uLCW9n7xQm3hV4/content.mp3?Expires=1796274000&KeyName=assets-cdn-key-1&Signature=I7jSFb0qAFBcpWBO89FzFrO6lGM='
dl part2 'https://elevenlabsusercontent.com/database/workspace/d1bd6aade94a40948dc60c669cd65ab5/content_generation/KafqT44dYnumZTqv2XiI/TX0YMKfpRUvWsreRC8jW/content.mp3?Expires=1796274000&KeyName=assets-cdn-key-1&Signature=tFTjDzI3DhZNrtm9d0RWOzrItNs='
dl part3 'https://elevenlabsusercontent.com/database/workspace/d1bd6aade94a40948dc60c669cd65ab5/content_generation/jlr6H1dk0oebpQOKTZSc/Epzv1mSo4PDYbzzrZs9F/content.mp3?Expires=1796274000&KeyName=assets-cdn-key-1&Signature=GEQnKPRxhpSf5y5-pIDQjI1y7zo='
dl part4 'https://elevenlabsusercontent.com/database/workspace/d1bd6aade94a40948dc60c669cd65ab5/content_generation/2P5ak6OAfP4nKZEifr5l/aOzbNm4AbLPORIZai7fU/content.mp3?Expires=1796274000&KeyName=assets-cdn-key-1&Signature=59_Y8PDE5ctvKb7Ouih215dOOsE='
dl part5 'https://elevenlabsusercontent.com/database/workspace/d1bd6aade94a40948dc60c669cd65ab5/content_generation/ybuo5nKRGKjYFzH2qBw6/rJu27SP3afeP12QRxXww/content.mp3?Expires=1796274000&KeyName=assets-cdn-key-1&Signature=_Qm1CPLhmkIzPSfks4y1IXIHuds='
# footage, 720p, English audio
while read k id; do
  ls clips/$k.* >/dev/null 2>&1 && continue
  ${YTDLP:-.venv/bin/yt-dlp} -q --no-playlist -f 'bv*[height<=720][ext=mp4]+ba[ext=m4a][language^=en]/bv*[height<=720][ext=mp4]+ba[ext=m4a]/b[height<=720]' \
    --merge-output-format mp4 -o "clips/$k.%(ext)s" "https://www.youtube.com/watch?v=$id" || echo "FAIL $k $id"
done <<'IDS'
sam17 a9FjcYbYavk
sam17e w8ipgDH-TY4
tor17 oLccXbYnZvg
cro17 h3B03R2tYEI
crog LZVvY0ryVGc
bol17 ZaDulkqBPtA
cop12 sUWj2HL7SP4
svk10 mjkoviB3Pec
svk10e yA6MhBiD7yI
trab22 qWJfxdSXkiU
sfz25 vqJaa8Oaj78
ret19 LGjsslcD2A4
best 3BnD7HUMY0A
marek st1_PCyu604
five f5hMfn_bX4E
g116 iyVtiLOCf1Q
g115 9yItLMELH6s
bol4 qbw-KoPvV3A
bol70 2nFFNg4RWBI
bol74 6hDLqCM3YiQ
g100 TzmSnmcGha0
chi17 moKNVEOLwaE
cag17 SH9kTR4iWOo
tor18 _EnQU16T3Oc
nap25 9Szi19tLe5w
IDS
ls -la vo clips; du -sh "$D"
