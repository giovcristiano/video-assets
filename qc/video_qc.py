"""Picture and sound checks on a finished Sleep Sci-Fi master.
python3 video_qc.py <video_dir> <master.mp4>        (STAGES=container,seams,black,contact,sound to pick stages)
1. container: duration, streams, video packet count and timestamps (no gaps, no repeats)
2. seams: the concat list's files meet without a jump (last frame of each file against the first frame of the
   next, compared with the ordinary frame-to-frame change inside the files)
3. black: blackdetect over the head and the last tail (only the fade in and the fade out may be black)
4. contact sheet: one frame from the middle of every scene run, taken from the master itself
5. sound: loudness (integrated, true peak, LRA), the loudest short-term moments, and the level of the quiet
   music after the narration compared with the narration
Each stage saves into qc/video_qc.json as it finishes."""
import sys, os, json, subprocess, re
import numpy as np, cv2

vdir, master = sys.argv[1], sys.argv[2]
qdir = os.path.join(vdir, "qc"); os.makedirs(qdir, exist_ok=True)
STAGES = os.environ.get("STAGES", "container,seams,black,contact,sound").split(",")
out_json = os.path.join(qdir, "video_qc.json")
rep = json.load(open(out_json)) if os.path.exists(out_json) else {}
rep["master"] = os.path.basename(master)


def save():
    json.dump(rep, open(out_json, "w"), indent=1)


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


fmt = json.loads(run(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", master]).stdout)
dur = float(fmt["format"]["duration"])

# 1 ---------------------------------------------------------------- container
if "container" in STAGES:
    v = next(s for s in fmt["streams"] if s["codec_type"] == "video"); a = next(s for s in fmt["streams"] if s["codec_type"] == "audio")
    c = {"duration": dur, "size": int(fmt["format"]["size"]), "video": f"{v['codec_name']} {v['width']}x{v['height']} {v['r_frame_rate']} {v.get('pix_fmt')}",
         "audio": f"{a['codec_name']} {a['sample_rate']} Hz {a['channels']} ch {int(a.get('bit_rate', 0)) // 1000} kb/s",
         "video_duration": float(v.get("duration", 0)), "audio_duration": float(a.get("duration", 0))}
    pk = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "packet=pts_time", "-of", "csv=p=0", master]).stdout.split()
    pts = np.sort(np.array([float(x.strip(",")) for x in pk if x.strip(",") not in ("", "N/A")]))
    st = np.diff(pts)
    c.update({"video_packets": len(pts), "expected_frames": int(round(dur * 30)), "pts_step_min": float(st.min()), "pts_step_max": float(st.max()),
              "pts_repeats": int((st <= 0).sum()), "pts_gaps_over_1_frame": int((st > 1.5 / 30).sum())})
    rep["container"] = c; save()
    print("container", json.dumps(c), flush=True)


# 2 ---------------------------------------------------------------- seams
def grab(args):
    raw = subprocess.run(["ffmpeg", "-v", "error"] + args + ["-vf", "scale=320:180:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, 180, 320, 3).astype(np.float32)


files = [l.split("'")[1] for l in open(os.path.join(vdir, "concat.txt")) if l.startswith("file")]
if "seams" in STAGES:
    # Pictures move in 1/15 s steps (each step shown for two frames) and the effects update at different rates,
    # so all of them change together every 30 steps (2 s) and at every loop start. A seam is judged against the
    # largest step-to-step change in the last second of the file before it and the first second of the file after it.
    def steps(frames):
        return [float(np.abs(frames[i + 2] - frames[i]).mean()) for i in range(0, len(frames) - 2, 2)]
    cache = {}
    for f in dict.fromkeys(files):
        h = grab(["-i", f, "-frames:v", "32"])
        t = grab(["-sseof", "-1.07", "-i", f])[-32:]
        cache[f] = (h[0].copy(), t[-1].copy(), max(steps(h)), max(steps(t)))   # copies: a view would keep every decoded frame alive
        del h, t
    rows = []
    for i in range(len(files) - 1):
        a_, b_ = cache[files[i]], cache[files[i + 1]]
        d = float(np.abs(b_[0] - a_[1]).mean())
        ref = max(a_[3], b_[2], 0.05)
        rows.append((d / ref, d, ref, i, os.path.basename(files[i]), os.path.basename(files[i + 1])))
    rows.sort(reverse=True)
    rep["seams"] = {"count": len(rows), "unique_files": len(cache), "max_ratio": round(rows[0][0], 2),
                    "over_1.5x_the_largest_nearby_step": sum(1 for r in rows if r[0] > 1.5),
                    "worst": [{"ratio": round(r[0], 2), "seam_diff": round(r[1], 3), "largest_nearby_step": round(r[2], 3), "at_item": r[3], "from": r[4], "to": r[5]} for r in rows[:8]]}
    save()
    print("seams", json.dumps(rep["seams"]), flush=True)

# 3 ---------------------------------------------------------------- black
if "black" in STAGES:
    blk = {}
    for f in (files[0], files[-1]):
        r = run(["ffmpeg", "-hide_banner", "-i", f, "-vf", "blackdetect=d=0.2:pix_th=0.06", "-an", "-f", "null", "-"])
        blk[os.path.basename(f)] = [(float(a), float(b)) for a, b in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", r.stderr)]
    rep["black"] = blk; save()
    print("black", blk, flush=True)

# 4 ---------------------------------------------------------------- contact sheet from the master
if "contact" in STAGES:
    sc = json.load(open(os.path.join(vdir, "scenes.json")))
    runs = sc["runs"]; D = sc["DUR"]
    mids = [((runs[k][1] + (runs[k + 1][1] if k + 1 < len(runs) else D)) / 2, runs[k][0]) for k in range(len(runs))]
    thumbs = []
    for t, n in mids:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", master, "-frames:v", "1", "-vf", "scale=320:180:flags=area",
                              "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True).stdout
        im = np.frombuffer(raw, np.uint8).reshape(180, 320, 3).copy() if len(raw) == 320 * 180 * 3 else np.zeros((180, 320, 3), np.uint8)
        cv2.putText(im, f"{int(t) // 3600}:{int(t) // 60 % 60:02d}:{int(t) % 60:02d} {n}", (4, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255), 1, cv2.LINE_AA)
        thumbs.append(im)
    while len(thumbs) % 5:
        thumbs.append(np.zeros_like(thumbs[0]))
    rows = [np.hstack(thumbs[i:i + 5]) for i in range(0, len(thumbs), 5)]
    sheets = []
    for j in range(0, len(rows), 6):
        p = os.path.join(qdir, f"contact_{j // 6 + 1}.jpg")
        cv2.imwrite(p, np.vstack(rows[j:j + 6]), [cv2.IMWRITE_JPEG_QUALITY, 88]); sheets.append(p)
    rep["contact"] = sheets; save()
    print("contact sheets", sheets, flush=True)

# 5 ---------------------------------------------------------------- sound
if "sound" in STAGES:
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", master, "-map", "0:a", "-af", "ebur128=peak=true:framelog=info", "-f", "null", "-"])
    summ = r.stderr[r.stderr.rfind("Summary:"):]
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", summ)[0]); TP = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", summ)[-1])
    LRA = float(re.findall(r"LRA:\s+(-?[\d.]+) LU", summ)[0])
    fl = re.findall(r"t:\s*([\d.]+)\s+TARGET:.*?M:\s*(-?[\d.]+|-inf)\s+S:\s*(-?[\d.]+|-inf)", r.stderr)
    t = np.array([float(x[0]) for x in fl]); M = np.array([float(x[1]) for x in fl]); S = np.array([float(x[2]) for x in fl])
    tl = json.load(open(os.path.join(vdir, "timeline.json")))
    end = tl["end"]
    narr = (t > 10) & (t < end); tail = (t > end + 10) & (t < dur - 10)
    loud = np.argsort(np.where(np.isfinite(S), S, -200))[-5:][::-1]
    rep["sound"] = {"integrated_LUFS": I, "true_peak_dBTP": TP, "LRA": LRA, "frames": len(t),
                    "short_term_max": float(S[loud[0]]), "short_term_max_at_s": [round(float(t[i]), 1) for i in loud],
                    "momentary_max": float(M[np.isfinite(M)].max()),
                    "narration_short_term_median": float(np.median(S[narr])),
                    "narration_short_term_p95": float(np.percentile(S[narr], 95)),
                    "music_after_narration_short_term_median": float(np.median(S[tail])) if tail.any() else None,
                    "music_after_narration_short_term_max": float(S[tail].max()) if tail.any() else None}
    save()
    print("sound", json.dumps(rep["sound"]), flush=True)
