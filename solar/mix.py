"""Mix Theo's narration with the pad: pad about 16 dB under the voice, about -18 LUFS overall,
true peaks under -2 dBTP. Writes solar/audio/mix.m4a (AAC 192k, 48 kHz stereo)."""
import json, os, re, subprocess
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
A = os.path.join(HERE, "audio")
DUR = float(os.environ.get("DUR", "10800"))


def active_rms(path, gate_db=-40, block=48000 * 60):
    acc, n = 0.0, 0
    with sf.SoundFile(path) as f:
        while True:
            x = f.read(block, dtype="float32", always_2d=True)
            if not len(x):
                break
            m = x.mean(1)
            hop = f.samplerate // 100
            k = len(m) // hop
            fr = m[:k * hop].reshape(k, hop)
            r = np.sqrt((fr ** 2).mean(1) + 1e-12)
            keep = 20 * np.log10(r) > gate_db
            acc += float((fr[keep] ** 2).sum()); n += int(keep.sum()) * hop
    return 10 * np.log10(acc / max(n, 1) + 1e-12)


def main():
    v = active_rms(os.path.join(A, "vo.wav"))
    p = active_rms(os.path.join(A, "pad.wav"), gate_db=-70)
    pad_gain = (v - 16.0) - p
    print(f"voice active rms {v:.1f} dB, pad rms {p:.1f} dB -> pad gain {pad_gain:+.1f} dB")
    fc = (f"[0:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,apad=whole_dur={DUR}[v];"
          f"[1:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume={pad_gain:.2f}dB[p];"
          f"[v][p]amix=inputs=2:normalize=0:duration=longest,atrim=0:{DUR}")
    ins = ["-i", os.path.join(A, "vo.wav"), "-i", os.path.join(A, "pad.wav")]
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats"] + ins + ["-filter_complex", fc + ",ebur128=peak=true[m]", "-map", "[m]", "-f", "null", "-"],
                       capture_output=True, text=True)
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)[-1]); TP = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)[-1])
    gain = -18.0 - I
    print(f"premix I {I:.1f} LUFS, true peak {TP:.1f} dBTP -> gain {gain:+.1f} dB")
    out = os.path.join(A, "mix.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error"] + ins + ["-filter_complex",
                    fc + f",volume={gain:.2f}dB,alimiter=limit=0.70:attack=5:release=80:level=false[m]", "-map", "[m]",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", out], check=True)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True)
    I2 = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)[-1]); TP2 = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)[-1])
    LRA = float(re.findall(r"LRA:\s+(-?[\d.]+) LU", r.stderr)[-1])
    print(f"final I {I2:.1f} LUFS, true peak {TP2:.1f} dBTP, LRA {LRA:.1f} LU")
    json.dump({"voice_rms": v, "pad_rms": p, "pad_gain": pad_gain, "I": I2, "TP": TP2, "LRA": LRA},
              open(os.path.join(A, "mix_levels.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
