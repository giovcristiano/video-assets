"""footage.json from the downloaded clips (clips/<key>.mp4): the channel's standard crop (hides score bugs and logos)."""
import json, os, subprocess
F = {}
for fn in sorted(os.listdir("clips")):
    k, ext = os.path.splitext(fn)
    if ext not in (".mp4", ".mkv", ".webm"): continue
    w, h = map(int, subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", "clips/" + fn],
                                   capture_output=True, text=True).stdout.strip().split(",")[:2])
    if k == "five": cw, xy = w * .72, (w * .08, h * .04)
    elif k in ("sfz25", "ret19"): cw, xy = w * .9, (w * .05, h * .05)
    else: cw, xy = w * .833, (w * .078, h * .139)
    F[k] = dict(file=os.path.abspath("clips/" + fn), start=0, xy=[round(xy[0]), round(xy[1])], cw=round(cw), w=w, h=h)
F["cop12a"] = dict(F["cop12"], start=50)           # cup-final sound for the second goal, 182 s into the source
F["bed"] = dict(file=F["sam17"]["file"], start=0, bed=[60.0])
json.dump(F, open("footage.json", "w"), indent=1); print(len(F), "sources")
