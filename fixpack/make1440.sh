#!/bin/bash
# usage: make1440.sh <film> <in.mp4> <out.mp4>
# film: terraria coc clashroyale fortnite amongus angry stardew rocket roblox flappy
# Applies the 01-12 fixes to the original 1080p film, then upscales to 2560x1440 (lanczos). Audio copied.
set -e
P="$(cd "$(dirname "$0")" && pwd)"; film=$1; IN=$2; OUT=$3
UP="scale=2560:1440:flags=lanczos,format=yuv420p"
ENC=(-c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a copy -movflags +faststart)
L(){ echo -loop 1 -framerate 30 -t 1300 -i "$P/$1"; }
case $film in
terraria)
 ov(){ echo "[$1:v]format=rgba,fade=t=in:st=$2:d=0.35:alpha=1,fade=t=out:st=$(python3 -c "print($3-0.3)"):d=0.3:alpha=1[o$1]"; }
 FC="$(ov 1 62.6 66.75);$(ov 2 99.2 106.45);$(ov 3 100.7 106.45);$(ov 4 103.5 106.45);$(ov 5 107.8 110.5);[0:v][o1]overlay=enable='between(t,62.6,66.75)'[v1];[v1][o2]overlay=enable='between(t,99.2,106.45)'[v2];[v2][o3]overlay=enable='between(t,100.7,106.45)'[v3];[v3][o4]overlay=enable='between(t,103.5,106.45)'[v4];[v4][o5]overlay=enable='between(t,107.8,110.5)',$UP[v]"
 ffmpeg -v error -stats -y -i "$IN" $(L spinks.png) $(L code.png) $(L art.png) $(L music.png) $(L whitney.png) -filter_complex "$FC" -map "[v]" -map 0:a "${ENC[@]}" -shortest "$OUT";;
coc)
 ffmpeg -v error -stats -y -i "$IN" -i "$P/coc_cta_new.mp4" -filter_complex "[0:v]trim=end_frame=34870,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS,fps=30[b];[a][b]concat=n=2:v=1:a=0,$UP[v]" -map "[v]" -map 0:a "${ENC[@]}" "$OUT";;
clashroyale)
 ffmpeg -v error -stats -y -i "$IN" $(L cr_scrim.png) $(L cr_text.png) -filter_complex "[1:v]format=rgba,fade=t=in:st=1158.8:d=0.5:alpha=1[s];[2:v]format=rgba,fade=t=in:st=1159.3:d=0.5:alpha=1[x];[0:v][s]overlay=enable='gte(t,1158.8)'[a];[a][x]overlay=enable='gte(t,1159.3)',$UP[v]" -map "[v]" -map 0:a "${ENC[@]}" -shortest "$OUT";;
fortnite)
 ffmpeg -v error -stats -y -i "$IN" $(L fn_takel.png) -filter_complex "[1:v]format=rgba,fade=t=in:st=509.0:d=0.35:alpha=1,fade=t=out:st=512.45:d=0.3:alpha=1[o];[0:v][o]overlay=enable='between(t,509.0,512.75)',$UP[v]" -map "[v]" -map 0:a "${ENC[@]}" -shortest "$OUT";;
amongus|angry)
 if [ $film = amongus ]; then C=au_feb17.mp4; A=33128; B=33389; else C=ab_pic.mp4; A=5547; B=5638; fi
 ffmpeg -v error -stats -y -i "$IN" -i "$P/$C" -filter_complex "[0:v]trim=end_frame=$A,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS,fps=30,format=yuv420p[b];[0:v]trim=start_frame=$B,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0,$UP[v]" -map "[v]" -map 0:a "${ENC[@]}" "$OUT";;
stardew|rocket|roblox|flappy)
 ffmpeg -v error -stats -y -i "$IN" -vf "$UP" -map 0:v -map 0:a "${ENC[@]}" "$OUT";;
*) echo "unknown film $film"; exit 1;;
esac
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames:format=duration -of compact "$OUT"
