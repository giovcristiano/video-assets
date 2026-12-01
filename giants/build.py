"""Assemble the two-hour Black Holes video from the 24-second scene loops.

Scene k is on screen from the dissolve centred at its cut C_k to the dissolve centred at C_k+1.
Its loop phase starts at S_k = C_k + XF/2 (the end of the dissolve into it). Between S_k and the
next dissolve the body is whole loops (ffmpeg copies them); the remainder plus the dissolve is a
'tail' rendered here. The head (fade in and title card) and the last tail (fade out) are rendered
here too. Everything is on the 1/15 s grid, so every file is a whole number of 30 fps frames."""
import json, math, os, subprocess, sys
import numpy as np
sys.path.insert(0, "/home/claude/sleep/px")
import pxlong as L

HERE = os.path.dirname(os.path.abspath(__file__))
LOOPS = os.path.join(HERE, "loops")
SEGS = os.path.join(HERE, "segs")
DUR = float(os.environ.get("DUR", "180"))
XF = 1.6
HEAD = 6.0
TITLE = ""   # no title card (Gio, 26 Nov 2026): the video opens on the scene and "Welcome to Sleep Sci-Fi"
T_IN, T_OUT = 0.9, 4.5
FADE_IN = float(os.environ.get("FADE_IN", "0"))   # was 1.2 s from black; Rachel, 1 Dec 2026: start on the scene at 0:00


def g15(t):
    return round(t * 15) / 15


def scene_runs():
    tl = json.load(open(os.path.join(HERE, "timeline.json")))
    S, segs = tl["sentences"], tl["segments"]
    first = {}
    last_end = {}
    for s in S:
        first.setdefault(s["seg"], s["start"])
        last_end[s["seg"]] = s["end"]
    runs = [(segs[0]["scene"], 0.0)]
    chapters = [(segs[0]["chapter"], 0.0)]
    for g in range(1, len(segs)):
        cut = g15((last_end[g - 1] + first[g]) / 2)
        if segs[g]["scene"] != segs[g - 1]["scene"]:
            runs.append((segs[g]["scene"], cut))
        if segs[g]["chapter"] != segs[g - 1]["chapter"]:
            chapters.append((segs[g]["chapter"], cut if segs[g]["scene"] != segs[g - 1]["scene"] else g15(first[g] - 1.0)))
    return runs, chapters, tl


def cta_window(tl):
    """The subscribe animation plays over the sentence that asks viewers to subscribe (the CTA only)."""
    for s in tl["sentences"]:
        if "subscribe" in s["text"].lower():
            return g15(s["start"] - 0.6), g15(s["end"] + 2.4)
    return None


CTA = None


def plan():
    global CTA
    runs, chapters, tl = scene_runs()
    w = cta_window(tl)
    if w and CTA is None:
        CTA = (w[0], L.CTA(w[1] - w[0]))
    items = []   # (kind, name or params)
    K = len(runs)
    S = [HEAD] + [runs[k][1] + XF / 2 for k in range(1, K)]
    items.append(("head", 0.0, HEAD))
    for k in range(K):
        end_body = (runs[k + 1][1] - XF / 2) if k + 1 < K else DUR - 3.0
        n = int(max(0, math.floor((end_body - S[k]) / L.P + 1e-9)))
        for i in range(n):
            t0 = S[k] + i * L.P
            if CTA and t0 < CTA[0] + CTA[1].W and t0 + L.P > CTA[0]:
                items.append(("ov", k, round(t0, 4), round(t0 + L.P, 4)))   # a loop under the animation: render it
            else:
                items.append(("loop", runs[k][0]))
        t_a = S[k] + n * L.P
        t_b = S[k + 1] if k + 1 < K else DUR
        items.append(("tail", k, round(t_a, 4), round(t_b, 4)))
    return runs, S, items, chapters, tl


def compose(scenes, runs, S, k, t, tl_, ta_):
    f = _compose(scenes, runs, S, k, t, tl_, ta_)
    if CTA:
        f = CTA[1].apply(f, t - CTA[0])
    return f


def _compose(scenes, runs, S, k, t, tl_, ta_):
    """Frame at absolute time t, inside tail k (or the head when k is None)."""
    if k is None:
        f = scenes[runs[0][0]].frame(t - HEAD)
        if tl_ is not None and T_IN <= t <= T_OUT:
            q = min(1, (t - T_IN) / 0.5, (T_OUT - t) / 0.5)
            m = (L.BAYER < q) & (ta_ > 0)
            f = np.where(m[..., None], f * (1 - ta_[..., None]) + tl_ * ta_[..., None], f)
        q = min(1.0, t / FADE_IN) if FADE_IN > 0 else 1.0   # default 0: open straight on the scene (1 Dec 2026)
        if q < 1:
            f = np.where((L.BAYER < q)[..., None], f, 0)
        return f
    f = scenes[runs[k][0]].frame(t - S[k])
    if k + 1 < len(runs):
        C = runs[k + 1][1]
        if t >= C - XF / 2:
            q = (t - (C - XF / 2)) / XF
            nxt = scenes[runs[k + 1][0]].frame(t - S[k + 1])
            f = np.where((L.BAYER < q)[..., None], nxt, f)
    else:
        q = min(1.0, (DUR - t) / 3.0)
        if q < 1:
            f = np.where((L.BAYER < q)[..., None], f, 0)
    return f


def render_piece(out, t0, t1, fn):
    n = int(round((t1 - t0) * 15))
    tmp = out[:-4] + ".part.mp4"
    p = L.encoder(tmp, n)
    for i in range(n):
        p.stdin.write(L.to8(fn(t0 + i / 15)).tobytes())
    p.stdin.close()
    if p.wait() != 0:
        raise SystemExit("encode failed " + out)
    os.replace(tmp, out)


def main(which):
    os.makedirs(SEGS, exist_ok=True)
    runs, S, items, chapters, tl = plan()
    scenes = {}

    def sc(n):
        if n not in scenes:
            scenes[n] = L.Scene(n)
        return scenes[n]
    tails = [it for it in items if it[0] in ("tail", "ov")]
    todo = []
    if which in ("all", "head"):
        todo.append(("head",))
    if which.startswith("tails"):
        part, nparts = (int(x) for x in which.split(":")[1:]) if ":" in which else (0, 1)
        todo += [("tail", it) for j, it in enumerate(tails) if j % nparts == part]
    elif which == "all":
        todo += [("tail", it) for it in tails]
    for job in todo:
        if job[0] == "head":
            out = os.path.join(SEGS, "head.mp4")
            if os.path.exists(out):
                continue
            for n in {runs[0][0]}:
                sc(n)
            tl_, ta_ = L.title_layer(TITLE) if TITLE else (None, None)
            render_piece(out, 0.0, HEAD, lambda t: compose(scenes, runs, S, None, t, tl_, ta_))
        else:
            kind, k, a, b = job[1]
            out = os.path.join(SEGS, f"tail{k:03d}.mp4" if kind == "tail" else f"ov{k:03d}_{a:09.3f}.mp4")
            if os.path.exists(out):
                continue
            sc(runs[k][0])
            if k + 1 < len(runs):
                sc(runs[k + 1][0])
            render_piece(out, a, b, lambda t, k=k: compose(scenes, runs, S, k, t, None, None))
        print("done", job[0], job[1][1] if len(job) > 1 else "", flush=True)


def write_list():
    runs, S, items, chapters, tl = plan()
    with open(os.path.join(HERE, "concat.txt"), "w") as f:
        for it in items:
            if it[0] == "head":
                f.write(f"file '{SEGS}/head.mp4'\n")
            elif it[0] == "loop":
                f.write(f"file '{LOOPS}/{it[1]}.mp4'\n")
            elif it[0] == "ov":
                f.write(f"file '{SEGS}/ov{it[1]:03d}_{it[2]:09.3f}.mp4'\n")
            else:
                f.write(f"file '{SEGS}/tail{it[1]:03d}.mp4'\n")
    total = HEAD + sum(L.P for it in items if it[0] == "loop") + sum(it[3] - it[2] for it in items if it[0] in ("tail", "ov"))
    print("items", len(items), "loops", sum(1 for it in items if it[0] == "loop"), "tails", sum(1 for it in items if it[0] == "tail"), "total", total)
    json.dump({"runs": runs, "S": S, "chapters": chapters, "DUR": DUR}, open(os.path.join(HERE, "scenes.json"), "w"), indent=1)


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "list":
        write_list()
    elif cmd == "plan":
        runs, S, items, chapters, tl = plan()
        for (n, c), s in zip(runs, S):
            print(f"{c:9.2f}  {n}")
        for c, t in chapters:
            print(f"chapter {t:9.2f} {c}")
    else:
        main(cmd)
