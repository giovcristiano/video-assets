#!/usr/bin/env python3
"""Add the 15 profile pictures to the canvas index as a fourth group (round artboards, 800x800)."""
import json
B = "7bf08619fe7a79d07078b0bedbb456ce dc88775a40e95026b59015ee45f00b5f c6e3dc6bb0f5aa8021cf840a76251b31 c1c4a11291b71d71f54fbb368d0e0ec3 cdc79841629fde4aebafbd4c8916d830 99d0da96ac353475263d1966f07aa64b 849388d2d21296da5f164d9c888ec6ca 6b96852219b4b5f8ae4697228646753f b2b87edfc49f2973d8a841943ec04351 03403509328bfd5ecae410837ca136aa 727f77ed32b9c6cf81438e0c15453520 f2c8fba2f58756b62639447659b2c080 330a5ff9d211bb87dd630075c7a5ffaa 4165586ea836152e2121b03527bd4e33 1ea1900953bbc52ce898d0b3a97f61cb".split()
N = ["Paper boat", "AI on a hull", "Pointer sail", "AI container", "Taped box", "S wake", "Stamp", "Pixel boat", "Braces boat", "Ship command", "Ship key", "Cargo ship", "Anchor", "AS monogram", "Sun boat"]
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
<div style="width: 800px; height: 800px; box-sizing: border-box; overflow: hidden; background: #000000">
<img src="/_blob/{blob}" alt="{alt}" style="display: block; width: 800px; height: 800px">
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":800,"height":800}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
"""
idx = json.load(open("canvas/project/canvas.json")); base = 6180
idx["notes"]["tP"] = {"x": 0, "y": base - 300, "text": "P · Profile pictures for TheAIShipper · pick by number", "kind": "title1", "maxW": 4320}
for i in range(15):
    path = f"P{i+1}.dc.html"; title = f"P{i+1} · {N[i]}"
    open(f"canvas/project/{path}", "w").write(TPL.format(title=title, blob=B[i], alt=f"Profile picture option P{i+1} for TheAIShipper: {N[i]}"))
    idx["boards"][path] = {"x": (i % 5) * 880, "y": base + (i // 5) * 920, "w": 800, "h": 800, "title": title, "radius": 400}
    if path not in idx["order"]: idx["order"].append(path)
json.dump(idx, open("canvas/project/canvas.json", "w")); print(len(idx["boards"]), "artboards")
