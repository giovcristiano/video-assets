#!/usr/bin/env python3
"""join.py <proj> <outname> [tail_master tail_from_page]
Rebuilds concat_all.txt from the page lists, makes the soundtrack, joins + muxes -> <proj>/out/<outname>_1080p.mp4.
For a project whose filmed pieces were deleted (video 5), pages from tail_from_page on are taken from the old master
(video only, stream copy from the keyframe at that page's old start)."""
import json, subprocess, sys, os
proj, name = sys.argv[1], sys.argv[2]; R = f"/home/claude/{proj}"
P = json.load(open(f"{R}/audio/pages.json")); tot = P[-1]["off"] + P[-1]["dur"]; F = round(tot * 30)
lines = []
if len(sys.argv) > 3:
    master, frm = sys.argv[3], sys.argv[4]
    old = json.load(open(f"{R}/audio/pre_dec1/pages.json")); t_old = next(p["off"] for p in old if p["page"] == frm)
    for p in P:
        if p["page"] == frm: break
        lines += open(f"{R}/concat_{p['page']}.txt").read().splitlines()
    tail = f"{R}/out/tail_from_{frm}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t_old:.6f}", "-i", master, "-map", "0:v", "-c", "copy", tail], check=True)
    lines.append(f"file '{tail}'")
else:
    for p in P: lines += open(f"{R}/concat_{p['page']}.txt").read().splitlines()
lines = [l if l.startswith("file '/") else l.replace("file '", f"file '{R}/") for l in lines if l.strip()]
miss = [l for l in lines if not os.path.exists(l[6:-1])]; assert not miss, miss
open(f"{R}/concat_all.txt", "w").write("\n".join(lines) + "\n")
r = subprocess.run(["python3", f"{R}/scripts/audio_full.py"], capture_output=True, text=True); print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-800:])
assert r.returncode == 0
out = f"{R}/out/{name}_1080p.mp4"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{R}/concat_all.txt", "-i", f"{R}/out/mix_full.m4a", "-map", "0:v", "-map", "1:a", "-c", "copy", "-movflags", "+faststart", out], check=True)
n = int(subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", out], capture_output=True, text=True).stdout.strip())
d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], capture_output=True, text=True).stdout.strip())
print(f"{out}: {n} frames (expected {F}), {d:.2f}s, {os.path.getsize(out)/1e6:.1f} MB", "OK" if n == F else "FRAME COUNT MISMATCH")
