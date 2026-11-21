#!/usr/bin/env python3
"""Write the Design-canvas files that show the 30 thumbnails (each artboard = one uploaded 1280x720 image)."""
import json, hashlib, os
B = {"cc": "89f42aef369381dc3d7bd6de6111c06c 6110bb3db77e5ca3f6c502700a50faa4 c9ad80e1cf9d9b93b19fdcb5d746f8b5 c3f9a70d5fb43001bd48fd58ae22916a d94ada768ac2a421170315bdaa56ba2a ff430bfb55e531c5229e3bce6bffd9ae 8f027af9c467a20f46b39f54926dc7a3 64392661528c51deaa5869aac025ec4f 2f4b8e0d78dc8cfde92475e546e30d19 ee144b4509a0ba81222b133b4bc7b23c".split(),
     "gp": "42106af36aff1d98a50b52a3af8f415e 25d368d3d7b971fb7d5782a0b7eb7e34 cd7ed615b6384a3374fa2b736bc03000 1cc4d436c4ad0ff46d53f0c686a1983c 2ca2d46e6a4a8d75b2f5980d93338337 b9a5c96b87144fe1b4a776ed94b3152c a314080e5c3d258c52e71c1a39742eb7 94307d4fcd57ad9a2fa6cd1662327115 eea791d826a35cc2c1c79285d785e41b 2349ff7f6aa4fc1e40eb1fa6caf79ee7".split(),
     "ap": "f0e576cfb225fe50978b194a75b1f04a 4701d5404db540ecf18125cbdb321aa1 c6ea40eae21f68b25762d76e10efcae9 6e5257eeebc48c30908acf8feb53381f c8782b49743cac2a68cc6b0a6af073b4 ccc9dd0d722c2b06bfbd694d956c359a d035e10c9aece421ecc1c16203fbc488 a62cfd16b05e5191eb89e4b1d1523128 98cbe84994dacd958bf495d1300e82d7 3ec4acecf933fb99f8f26b96c6b4ab5f".split()}
NAMES = {"cc": ("A", "Claude Code tutorial", ["Zero to pro", "Full course", "One key, 4 modes", "Make it remember", "Why it gets dumb", "One command", "Which plan?", "Plan first", "Build a team", "Stop copy pasting"]),
         "gp": ("B", "GPT-6.2 Explained", ["It scored 100%", "Still not #1", "6.6x cheaper", "7 days, 56% slower", "Astra or Sol?", "Why testers hate it", "It hides problems", "Worth it?", "Who wins?", "4 red flags"]),
         "ap": ("C", "Build Your First App With AI", ["No code, real app", "Your first app", "Type this, get this", "Stop saying fix it", "Reload, all gone", "Send the link", "Build one today", "Zero code", "Ask, test, fix, repeat", "Can't code? Perfect"])}
TPL = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{{margin:0}}
</style>
</helmet>
<div style="width: 1280px; height: 720px; box-sizing: border-box; overflow: hidden; background: #000000">
<img src="/_blob/{blob}" alt="{alt}" style="display: block; width: 1280px; height: 720px">
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":720}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
"""
boards, order, notes, MAP = {}, [], {}, {}
for g, pre in enumerate(("cc", "gp", "ap")):
    L, vid, names = NAMES[pre]; base = g * 2060
    notes["t" + L] = {"x": 0, "y": base - 300, "text": f"{L} · {vid} · pick by number", "kind": "title1", "maxW": 6720}
    for i in range(10):
        code = f"{L}{i+1}"; path = "Main.dc.html" if (g == 0 and i == 0) else f"{code}.dc.html"; title = f"{code} · {names[i]}"
        open(f"canvas/project/{path}", "w").write(TPL.format(title=title, blob=B[pre][i], alt=f"Thumbnail option {code} for {vid}: {names[i]}"))
        boards[path] = {"x": (i % 5) * 1360, "y": base + (i // 5) * 840, "w": 1280, "h": 720, "title": title}; order.append(path); MAP[code] = (f"{pre}{i+1}", names[i])
json.dump({"v": 3, "createdOnFiles": {"v": 1, "at": "2026-11-20T11:58:00Z"}, "title": "Thumbnail options: Claude Code, GPT-6.2, First App", "launch": {"view": "canvas"}, "pages": [], "boards": boards, "order": order, "notes": notes, "designSystems": []}, open("canvas/project/canvas.json", "w"))
json.dump(MAP, open("names.json", "w"), indent=1)
for k, want in (("cc1", "41de8811"), ("gp2", "ca66727b"), ("gp7", "08315905"), ("ap10", "9be0de75")): print(k, hashlib.sha256(open(f"out/{k}.jpg", "rb").read()).hexdigest()[:8] == want)
print(len(boards), "artboards")
