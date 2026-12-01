#!/usr/bin/env python3
"""Rebuild ENV7 (the live narration waveform in video 7, chapter 7, scene D) from the narration as placed on the page.
mode 'old' reproduces the existing data from the original clip (to calibrate), mode 'new' writes the edited one."""
import json, subprocess, sys, re
import numpy as np
mode = sys.argv[1]; R = "/home/claude/mdvid"; SR = 48000
if mode == "old": wav, W = f"{R}/audio/pre_dec1/vo_c7.mp3", json.load(open(f"{R}/audio/pre_dec1/words_c7.json"))
else: wav, W = f"{R}/audio/vo_c7.wav", json.load(open(f"{R}/audio/words_c7.json"))
v = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype=np.float32).astype(float)
cuts = [0.0] + [c for c, g in W["cuts"]] + [len(v) / SR]; gaps = [0.0] + [g for c, g in W["cuts"]]
T = int((W["lead"] + len(v) / SR + sum(gaps) + 2) * SR); trk = np.zeros(T); sh = 0.0
for i in range(len(cuts) - 1):
    sh += gaps[i]; seg = v[int(cuts[i] * SR):int(cuts[i + 1] * SR)]; at = int((W["lead"] + cuts[i] + sh) * SR); trk[at:at + len(seg)] += seg
old = re.search(r"const ENV7=\{t0:([0-9.]+),fps:30,v:\[(.*?)\]\}", open(f"{R}/scripts/pre_dec1/c7.body.js" if mode == "old" else f"{R}/scripts/c7.body.js").read() if False else open(f"{R}/scripts/env_c7.js").read())
t0 = float(old.group(1)); ov = np.array([float(x) for x in old.group(2).split(",")])
n = len(ov) if mode == "old" else int((len(trk) / SR - t0) * 30) + 1
hop = SR // 30; vals = []
for k in range(n):
    a = int((t0 + k / 30) * SR); s = trk[a:a + hop]
    vals.append(float(np.sqrt(np.mean(s ** 2))) if len(s) else 0.0)
vals = np.array(vals)
if mode == "old":
    m = ov > 0; best = None
    for g in np.linspace(0.5, 30, 600):
        for gate in [0, .005, .01, .02, .03, .05]:
            p = np.clip(vals * g, 0, 1); p[p < gate] = 0
            e = np.abs(p - ov).mean()
            if best is None or e < best[0]: best = (e, g, gate)
    print("calibration: mean abs err %.4f gain %.3f gate %.3f; old len %d" % (best + (len(ov),)))
    json.dump({"gain": best[1], "gate": best[2]}, open("/home/claude/fix/env7_cal.json", "w"))
else:
    c = json.load(open("/home/claude/fix/env7_cal.json")); p = np.clip(vals * c["gain"], 0, 1); p[p < c["gate"]] = 0
    while len(p) and p[-1] == 0 and len(p) > 10 and p[-11:].sum() == 0: p = p[:-1]
    p = np.concatenate([p, np.zeros(20)])
    js = "const ENV7={t0:%s,fps:30,v:[%s]};\n" % (t0, ", ".join(str(round(float(x), 3)) for x in p))
    open(f"{R}/scripts/env_c7.js", "w").write(js); print("new ENV7:", len(p), "frames, max", round(float(p.max()), 3))
