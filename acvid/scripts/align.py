#!/usr/bin/env python3
"""Sentence timings for a narration clip from its known text + the pauses in the audio (no transcript needed).
usage: align.py <clip> [first_gap]   reads audio/vo_<clip>.mp3 + audio/txt/<clip>.txt -> audio/tl_<clip>.json, audio/words_<clip>.json"""
import json, re, subprocess, sys
import numpy as np
ROOT = "/home/claude/acvid"; SR = 16000; HOP = 160; LEAD = 0.4; TAIL = 0.7

def sentences(text):
    text = re.sub(r"\b([A-Z])\.(?=[A-Z]\.)", r"\1", text); text = re.sub(r"\b([A-Z]{2,})\.(?=\s+[a-z0-9])", r"\1", text)
    out = []
    for para in [p.strip() for p in text.split("\n\n") if p.strip()]:
        ss = [s.strip() for s in re.split(r'(?<=[.?!])["”]?\s+(?=["“A-Z])', para.replace("\n", " ")) if s.strip()]
        for k, s in enumerate(ss): out.append({"text": s, "para": k == len(ss) - 1})
    return out

def weight(s):
    return len(re.findall(r"[A-Za-z0-9]", s)) + 5.0 * len(re.findall(r"[,;:]", s)) + 2.0

def analyse(path):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype=np.float32).astype(np.float64)
    n = len(a) // HOP; rms = np.sqrt(np.mean(a[: n * HOP].reshape(n, HOP) ** 2, axis=1) + 1e-12)
    rms = np.convolve(rms, np.ones(3) / 3, mode="same")
    thr = max(np.percentile(rms, 95) * 10 ** (-30 / 20), 1e-4)
    quiet = rms < thr; sil = []; i = 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            if (j - i) * HOP / SR >= 0.09: sil.append((i * HOP / SR, j * HOP / SR))
            i = j
        else: i += 1
    return a, rms, sil, len(a) / SR

def align(clip, first_gap=None, text=None, audio=None):
    S = sentences(text or open(f"{ROOT}/audio/txt/{clip}.txt").read())
    a, rms, sil, dur = analyse(audio or f"{ROOT}/audio/vo_{clip}.mp3")
    t0 = sil[0][1] if sil and sil[0][0] < 0.02 else 0.0
    t1 = sil[-1][0] if sil and sil[-1][1] > dur - 0.02 else dur
    mid = [s for s in sil if s[0] > t0 + 0.2 and s[1] < t1 - 0.2]
    L = np.array([weight(s["text"]) for s in S]); N, M = len(S), len(mid)
    inner = sum(e - b for b, e in mid)
    rate = (t1 - t0 - inner * 0.55) / L.sum()
    for _ in range(3):
        INF = 1e18; C = np.full((N, M + 1), INF); P = np.zeros((N, M + 1), dtype=int)
        def seg(j, s_prev, s_cur):          # sentence j spoken between silence s_prev (index, -1 = start) and s_cur (M = end)
            b = t0 if s_prev < 0 else mid[s_prev][1]; e = t1 if s_cur == M else mid[s_cur][0]
            d = e - b
            if d <= 0.15: return INF
            inside = sum(min(mid[k][1] - mid[k][0], 9) for k in range(s_prev + 1, s_cur))
            c = ((d - inside * 0.6) - rate * L[j]) ** 2 / (0.02 * L[j] + 0.25)
            if s_cur < M:
                sd = mid[s_cur][1] - mid[s_cur][0]
                c -= (2.2 if S[j]["para"] else 1.2) * min(sd, 0.9) ; c += 0.0 if sd > 0.16 else 1.5
            return c
        for s in range(M + 1): C[0][s] = seg(0, -1, s) if (N > 1 and s < M) or (N == 1 and s == M) else INF
        for j in range(1, N):
            rng = [M] if j == N - 1 else range(j, M)
            for s in rng:
                best, arg = INF, -1
                for q in range(j - 1, s if s < M else M):
                    if C[j - 1][q] >= INF: continue
                    v = C[j - 1][q] + seg(j, q, s)
                    if v < best: best, arg = v, q
                C[j][s], P[j][s] = best, arg
        idx = [M]; 
        for j in range(N - 1, 0, -1): idx.append(P[j][idx[-1]])
        idx = idx[::-1]          # idx[j] = silence closing sentence j
        sp = sum((t1 if idx[j] == M else mid[idx[j]][0]) - (t0 if j == 0 else mid[idx[j - 1]][1]) for j in range(N))
        ins = sum(mid[k][1] - mid[k][0] for j in range(N) for k in range((idx[j - 1] + 1) if j else 0, idx[j] if idx[j] < M else M))
        rate = (sp - ins * 0.6) / L.sum()
    cuts, shift, out = [], 0.0, []
    for j in range(N):
        b = t0 if j == 0 else mid[idx[j - 1]][1]; e = t1 if idx[j] == M else mid[idx[j]][0]
        inner_s = [(round(mid[k][0] - b, 3), round(mid[k][1] - b, 3)) for k in range((idx[j - 1] + 1) if j else 0, idx[j] if idx[j] < M else M)]
        out.append({"i": j, "text": S[j]["text"], "para": S[j]["para"], "a": round(LEAD + b + shift, 3), "b": round(LEAD + e + shift, 3), "raw": [round(b, 3), round(e, 3)], "sil": inner_s})
        if idx[j] < M:
            sb, se = mid[idx[j]]; nat = se - sb
            gap = min(max(1.15 - nat, 0.3), 0.8) if S[j]["para"] else min(max(0.5 - nat, 0.0), 0.22)
            if j == 0 and first_gap is not None: gap = first_gap
            if nat < 0.15: gap = 0.0   # only add pauses inside a real silence of 150 ms or more
            if gap > 0.02:
                i0, i1 = int(sb * SR / HOP), int(se * SR / HOP); k = i0 + int(np.argmin(rms[i0:i1])) if i1 > i0 else i0
                k = min(max(k, i0 + 2), max(i0 + 2, i1 - 3)); cuts.append([round(k * HOP / SR, 3), round(gap, 3)]); shift += gap
    D = np.ceil((out[-1]["b"] + TAIL) * 30) / 30
    return {"clip": clip, "dur": round(float(D), 4), "lead": LEAD, "speech": round(dur, 3), "added": round(shift, 2), "sent": out, "cuts": cuts}

if __name__ == "__main__":
    clip = sys.argv[1]; fg = float(sys.argv[2]) if len(sys.argv) > 2 else None
    T = align(clip, fg)
    json.dump(T, open(f"{ROOT}/audio/tl_{clip}.json", "w"), indent=0)
    json.dump({"cuts": T["cuts"], "lead": T["lead"]}, open(f"{ROOT}/audio/words_{clip}.json", "w"))
    print(f"{clip}: {len(T['sent'])} sentences, speech {T['speech']}s + {T['added']}s pauses -> segment {T['dur']}s")
    for s in T["sent"]: print(f"  {s['i']:2d} {s['a']:7.2f}-{s['b']:7.2f} {'¶' if s['para'] else ' '} {s['text'][:74]}")
