"""Motion map: where does each scene move, and how much?
Left: the still. Right: the still in grey with the per-pixel motion range (max - min luminance over 12 sample times) in red.
Also prints per-scene: share of pixels that move > 2/255, the 99.9th percentile range, and the loop diff."""
import sys, numpy as np, cv2
sys.path.insert(0, "/home/claude/sleep/px")
import pxlong as P

out = sys.argv[1]; names = sys.argv[2:]
rows = []
for n in names:
    sc = P.Scene(n)
    ts = np.linspace(0, 24, 12, endpoint=False) + 0.37
    fr = np.stack([sc.frame(t).mean(-1) for t in ts])
    rng = fr.max(0) - fr.min(0)
    mov = (rng > 2 / 255).mean()
    p999 = float(np.percentile(rng, 99.9))
    ld = P.check_loop(n)
    print(f"{n:16s} moving {mov*100:5.1f}%  p99.9 range {p999:.3f}  max {rng.max():.3f}  loop diff {ld:.2e}  fx {len(sc.fx)}  stars {len(sc.tw.ys)}", flush=True)
    base = P.to8(sc.img)
    grey = cv2.cvtColor(cv2.cvtColor(base, cv2.COLOR_RGB2GRAY), cv2.COLOR_GRAY2RGB) // 2
    heat = np.clip(rng / 0.15, 0, 1)
    ov = grey.astype(np.float32); ov[..., 0] += heat * 255; ov[..., 1] += heat * 60
    pair = np.hstack([base, np.clip(ov, 0, 255).astype(np.uint8)])
    cv2.putText(pair, n, (6, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (255, 255, 255), 1, cv2.LINE_AA)
    rows.append(pair)
for i in range(0, len(rows), 6):
    cv2.imwrite(f"{out}_{i//6+1}.png", np.vstack(rows[i:i + 6])[..., ::-1])
