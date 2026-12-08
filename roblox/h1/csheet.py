# frames at start, middle and end of every cut clip -> /tmp/rbx_cs_N.jpg (rows of 8 tiles: 2 clips x 4 frames)
import json, subprocess, os
C = json.load(open('h1/clips.json')); V = 'rm/public/a/vid'; os.makedirs('/tmp/rbxcs', exist_ok=True); tiles = []
for c in C:
    f = f"{V}/{c['clip']}.mp4"; d = c['seconds']
    for j, t in enumerate((0.05, d * .33, d * .66, d - .1)):
        o = f"/tmp/rbxcs/{c['clip']}_{j}.jpg"
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf', f"scale=240:135:force_original_aspect_ratio=decrease,pad=240:136:(ow-iw)/2:0,drawtext=text='{c['clip'][:18]} {t:.1f}':fontcolor=yellow:fontsize=13:borderw=2:x=3:y=3", o]); tiles.append(o)
for k in range(0, len(tiles), 64):
    g = tiles[k:k + 64]; n = len(g)
    subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', x] for x in g), []) + ['-filter_complex', ''.join(f'[{i}:v]' for i in range(n)) + f'xstack=inputs={n}:layout=' + '|'.join(f'{(i % 8) * 240}_{(i // 8) * 136}' for i in range(n)) + ':fill=black', '-q:v', '4', f'/tmp/rbx_cs_{k // 64}.jpg'], check=True)
print('ok', len(tiles))
