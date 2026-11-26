# halfmix.py STEMDIR OUT.wav : voice + 0.5 x music bed, two-pass loudnorm to -14 LUFS / -1.5 dBTP, 1.5 s fade-out, 48 kHz 24-bit
import sys, json, re, subprocess, numpy as np, soundfile as sf
d, out = sys.argv[1], sys.argv[2]
v, sr = sf.read(d + "/vocals.wav"); b, _ = sf.read(d + "/no_vocals.wav"); n = min(len(v), len(b)); v, b = v[:n], b[:n]
blk = int(sr * .05); m = n // blk; ve = np.sqrt((v[:m*blk]**2).reshape(m, -1).mean(1)); be = np.sqrt((b[:m*blk]**2).reshape(m, -1).mean(1)); sp = ve > np.percentile(ve, 60)
print("dur %.2f voice over bed: old %.1f dB, new %.1f dB" % (n/sr, 20*np.log10(ve[sp].mean()/be[sp].mean()), 20*np.log10(ve[sp].mean()/(.5*be[sp].mean()))))
raw = out.replace(".wav", "_raw.wav"); sf.write(raw, v + .5 * b, sr, subtype="FLOAT")
r = subprocess.run(["ffmpeg","-nostdin","-i",raw,"-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"], capture_output=True, text=True).stderr
j = json.loads(re.findall(r"\{[^{}]*\}", r)[-1])
f = "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true" % (j["input_i"], j["input_tp"], j["input_lra"], j["input_thresh"], j["target_offset"])
subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",raw,"-af",f+",afade=t=out:st=%.2f:d=1.5" % (n/sr-1.5),"-ar","48000","-c:a","pcm_s24le",out], check=True)
