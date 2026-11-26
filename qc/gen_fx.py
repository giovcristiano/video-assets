"""Draft a video's fx.json from its stills.tsv prompts and the stills themselves (added 27 Nov 2026).
   python3 qc/gen_fx.py <video dir> <stills dir>      -> writes <video dir>/fx.json (hand-edit afterwards if a scene needs it)
Rules, by the prompt's framing line:
  dark starry space        -> stars twinkle everywhere; gentle Boil on nebula colour and warm-bright areas
  night views (sky above)  -> stars twinkle above the horizon only; water below it shimmers (wave) and moon paths glitter
  dark water (under the sea) -> no stars; slow marine snow falling, or rising bubbles where sunlight reaches
  dim wall (interiors)     -> no stars; warm light breathes gently
Very bright stills are dimmed a little so the video stays sleep-dark. Canvas coordinates are 640x360."""
import sys, os, json, cv2, numpy as np

vdir, sdir = sys.argv[1], sys.argv[2]
out = {}
for line in open(os.path.join(vdir, "stills.tsv")):
    name, prompt = line.rstrip("\n").split("\t")[:2]
    p = os.path.join(sdir, name + ".png")
    if not os.path.exists(p):
        print("missing", name); continue
    im = cv2.resize(cv2.imread(p), (640, 360), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    lum = im.mean(-1)
    c = {}
    mean = float(lum.mean())
    if mean > 0.42:
        c["dim"] = round(max(0.80, 0.42 / mean), 2)
    pl = prompt.lower().split(" wide 16:9")[0].split("like a scene from a retro adventure game. ")[-1]
    pl = pl.split(" the left third of the frame")[0] + " | " + prompt.lower().split("the left third of the frame is ")[-1][:40]
    night = pl.startswith("night-time view")
    if "dark starry space" in pl:
        c["neb"] = 0.08; c["warm"] = 0.10
    elif night or "dark sky" in pl:
        # horizon: strongest rise in row brightness between y=60 and y=280 (sky above is darker and smoother)
        row = cv2.GaussianBlur(lum.mean(1).reshape(-1, 1), (1, 0), 6).ravel()
        tex = np.abs(np.diff(lum, axis=1)).mean(1)
        tex = cv2.GaussianBlur(tex.reshape(-1, 1), (1, 0), 6).ravel()
        score = np.diff(row)[60:280] + 0.5 * np.diff(tex)[60:280]
        hz = int(60 + np.argmax(score))
        hz = min(max(hz, 90), 250)
        c["sky"] = [[0, 0, 640, hz]]
        # the Moon or Sun in the sky: keep it from twinkling, give it a slow glow
        top = lum[:hz]
        if top.max() > 0.85 and any(w in pl for w in ("moon", "sun", "star shining", "new star", "glowing point")):
            y, x = np.unravel_index(np.argmax(cv2.GaussianBlur(top, (0, 0), 3)), top.shape)
            col = im[max(0, y - 2):y + 3, max(0, x - 2):x + 3].reshape(-1, 3).mean(0)[::-1]
            col = col / max(col.max(), 1e-3)
            c["nosky"] = [[int(x) - 22, int(y) - 22, int(x) + 22, int(y) + 22]]
            c["glow"] = [[int(x), int(y), 18, 18, round(float(col[0]), 2), round(float(col[1]), 2), round(float(col[2]), 2), 0.04, 0.03, 0.5]]
        if any(w in pl for w in ("sea", "lake", "river", "water", "bay", "pool", "stream", "ocean", "shore", "lagoon", "swamp")):
            c["wave"] = [[0, hz + 4, 640, 360, 0.05]]
            c["glitter"] = [[0, hz + 4, 640, 360]]
        if any(w in pl for w in ("campfire", "lit window", "lamp", "warm lit")):
            c["warm"] = 0.06
    elif "dark water" in pl:
        c["sky"] = []
        if any(w in pl for w in ("rays of light", "sunlit", "light from above", "shaft of light", "sunbeams", "sunlight")):
            c["bubbles"] = 22
        else:
            c["snow"] = 70
        if any(w in pl for w in ("glow", "biolum", "lantern", "glowing")):
            c["neb"] = 0.05
    elif "dim wall" in pl:
        c["sky"] = []
        c["warm"] = 0.07
    out[name] = c
json.dump(out, open(os.path.join(vdir, "fx.json"), "w"), indent=0)
print(len(out), "scenes ->", os.path.join(vdir, "fx.json"))
