#!/usr/bin/env python3
"""edit_clip.py <proj> <clip> <new text file> a:b [a:b ...]
Removes raw time ranges from the ORIGINAL narration (kept in audio/pre_dec1/), writes audio/vo_<clip>.wav (lossless),
the new script text, and re-runs the project's align.py on the edited audio -> tl_<clip>.json + words_<clip>.json."""
import sys, os, json, shutil, subprocess, importlib.util
import numpy as np
proj, clip, txtf = sys.argv[1:4]; drops = [tuple(map(float, d.split(":"))) for d in sys.argv[4:]]
R = f"/home/claude/{proj}"; B = f"{R}/audio/pre_dec1"; os.makedirs(B, exist_ok=True)
for f in [f"vo_{clip}.mp3", f"tl_{clip}.json", f"words_{clip}.json", f"txt/{clip}.txt", "pages.json", f"cues_{clip}.json"]:
    src, dst = f"{R}/audio/{f}", f"{B}/{f.replace('txt/', 'txt_')}"
    if os.path.exists(src) and not os.path.exists(dst): shutil.copy2(src, dst)
orig = f"{B}/vo_{clip}.mp3"
sr = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=sample_rate", "-of", "csv=p=0", orig], capture_output=True, text=True).stdout.strip())
a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", orig, "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype=np.float32).copy()
dur = len(a) / sr; F = int(0.010 * sr); keep = []; pos = 0
for d0, d1 in sorted(drops):
    d1 = min(d1, dur); keep.append((int(pos * sr), int(d0 * sr))); pos = d1
if pos < dur - 1e-3: keep.append((int(pos * sr), len(a)))
parts = []
for k, (i0, i1) in enumerate(keep):
    s = a[i0:i1].copy()
    if k > 0: s[:F] *= np.linspace(0, 1, F)
    if k < len(keep) - 1 or i1 < len(a): s[-F:] *= np.linspace(1, 0, F)
    parts.append(s)
out = np.concatenate(parts)
wav = f"{R}/audio/vo_{clip}.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-c:a", "pcm_f32le", wav], input=out.tobytes(), check=True)
new = open(txtf).read(); open(f"{R}/audio/txt/{clip}.txt", "w").write(new)
spec = importlib.util.spec_from_file_location("al", f"{R}/scripts/align.py"); al = importlib.util.module_from_spec(spec); spec.loader.exec_module(al)
old = json.load(open(f"{B}/tl_{clip}.json"))
fg = None
T = al.align(clip, fg, text=new, audio=wav)
json.dump(T, open(f"{R}/audio/tl_{clip}.json", "w"), indent=0)
json.dump({"cuts": T["cuts"], "lead": T["lead"]}, open(f"{R}/audio/words_{clip}.json", "w"))
print(f"{proj} {clip}: {dur:.2f}s -> {len(out)/sr:.2f}s; page {old['dur']} -> {T['dur']} s")
os_ = {s["text"]: s for s in old["sent"]}
for s in T["sent"]:
    o = os_.get(s["text"]); d = f"  (was {o['a']:.2f}-{o['b']:.2f})" if o else "  (CHANGED)"
    print(f"  {s['i']:2d} {s['a']:7.2f}-{s['b']:7.2f} {s['text'][:70]}{d}")
