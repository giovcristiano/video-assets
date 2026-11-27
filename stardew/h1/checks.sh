#!/usr/bin/env bash
# Checks on the finished film: counts, decode errors, loudness, black frames, a 720p preview, contact sheets (one frame every 5 s).   bash h1/checks.sh
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R" || exit 1; . /workspace/tg/venv/bin/activate 2>/dev/null
F=${FILM:-rm/out/The_Entire_Story_of_Stardew_Valley_1080p.mp4}; O=rm/out/chk; mkdir -p $O/f
echo "duration $(ffprobe -v error -show_entries format=duration -of csv=p=0 $F) frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets,width,height,r_frame_rate -of csv=p=0 $F) size $(du -h $F | cut -f1)"
echo "decode errors $(ffmpeg -v error -i $F -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i $F -af loudnorm=I=-16:TP=-1:LRA=20:print_format=json -f null - 2>&1 | grep -E '"input_i"|"input_tp"'
echo "black:"; ffmpeg -hide_banner -i $F -vf blackdetect=d=0.4:pix_th=0.06 -an -f null - 2>&1 | grep blackdetect | sed 's/.*black_start/black_start/'
ffmpeg -v error -y -i $F -vf scale=1280:720 -c:v libx264 -preset medium -b:v 165k -maxrate 260k -bufsize 600k -c:a aac -ac 1 -ar 48000 -b:a 32k -movflags +faststart ${PREV:-rm/out/Stardew_Valley_full_preview.mp4}; ls -la ${PREV:-rm/out/Stardew_Valley_full_preview.mp4}
ffmpeg -v error -y -i $F -vf "fps=1/5,scale=384:216" -q:v 4 $O/f/%04d.jpg
python - <<'PY'
import glob
from PIL import Image, ImageDraw
fs = sorted(glob.glob('rm/out/chk/f/*.jpg')); C = 6
for k in range(0, len(fs), 36):
    pg = fs[k:k + 36]; im = Image.new('RGB', (384 * C, 216 * ((len(pg) + C - 1) // C))); d = ImageDraw.Draw(im)
    for j, f in enumerate(pg):
        x, y = (j % C) * 384, (j // C) * 216; im.paste(Image.open(f), (x, y)); t = (k + j) * 5; d.rectangle([x, y, x + 46, y + 13], fill=(0, 0, 0)); d.text((x + 3, y + 1), '%d:%02d' % (t // 60, t % 60), fill=(255, 220, 60))
    im.save('rm/out/chk/cs_%02d.jpg' % (k // 36), quality=80)
print(len(fs), 'frames on sheets')
PY
sha256sum $F ${PREV:-rm/out/Stardew_Valley_full_preview.mp4}
