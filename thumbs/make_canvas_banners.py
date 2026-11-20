#!/usr/bin/env python3
"""Add the 10 banners to the canvas index as a fifth group (2560x1440 artboards)."""
import json
B = "55ce6a2e542f24e3d7920a1994970a3b d64aa4b86271c349877a24f934bbeb6b 4e91d88e6334cdec56263f56939e6951 75e3b8d642b256a52bafb683b7f2a33d f1b0469b00cef0d357072a63bc64d30b 1f469fa6207be5ce87826cf172ec7715 48f8d3406318c7a7eddf3f0182f47686 488706b1f3e89db549cdc0cdb39d6325 8af0c716cd4cf3932f877de08becfa36 866fed008aeb5370729067175dfac51f".split()
N = ["Night sea", "Centred", "Terminal", "Fleet", "Coral", "Light", "Three tags", "Big name", "Sunrise", "Minimal"]
TPL = open("make_canvas_avatars.py").read().split('TPL = """')[1].split('"""')[0].replace("800px", "W_PX").replace('"width":800,"height":800', '"width":2560,"height":1440')
TPL = TPL.replace("width: W_PX; height: W_PX; box-sizing", "width: 2560px; height: 1440px; box-sizing").replace("display: block; width: W_PX; height: W_PX", "display: block; width: 2560px; height: 1440px")
assert "W_PX" not in TPL
idx = json.load(open("canvas/project/canvas.json")); base = 9320
idx["notes"]["tN"] = {"x": 0, "y": base - 300, "text": "N · Channel banners for TheAIShipper · pick by number", "kind": "title1", "maxW": 5200}
for i in range(10):
    path = f"N{i+1}.dc.html"; title = f"N{i+1} · {N[i]}"
    open(f"canvas/project/{path}", "w").write(TPL.format(title=title, blob=B[i], alt=f"Banner option N{i+1} for TheAIShipper: {N[i]}"))
    idx["boards"][path] = {"x": (i % 2) * 2640, "y": base + (i // 2) * 1560, "w": 2560, "h": 1440, "title": title}
    if path not in idx["order"]: idx["order"].append(path)
json.dump(idx, open("canvas/project/canvas.json", "w")); print(len(idx["boards"]), "artboards"); print(open("canvas/project/N1.dc.html").read()[330:560])
