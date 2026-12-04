"""Original 16 x 16 block textures for the Minecraft film's devices (drawn from noise here, not copied from the game):  python h1/tex.py -> rm/public/a/tex/*.png"""
import os, random
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/rm/public/a/tex'; os.makedirs(OUT, exist_ok=True)
def hexc(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def noise(name, pal, seed, weights=None):
    r = random.Random(seed); im = Image.new('RGB', (16, 16)); P = [hexc(c) for c in pal]
    for y in range(16):
        for x in range(16): im.putpixel((x, y), r.choices(P, weights=weights)[0])
    return im
def save(im, name): im.save(f'{OUT}/{name}.png')
G = ['#5d9c3a', '#6aab42', '#4f8a31', '#78b84c', '#5a9637']; DI = ['#8a5c3c', '#79502f', '#9a6a46', '#6b4428', '#85583a']; ST = ['#7f7f7f', '#8c8c8c', '#747474', '#6a6a6a', '#959595']
save(noise('grass_top', G, 1), 'grass_top'); save(noise('dirt', DI, 2), 'dirt'); save(noise('stone', ST, 3, [4, 3, 3, 1, 2]), 'stone')
im = noise('gs', DI, 4); r = random.Random(5)
for x in range(16):
    d = 3 + r.choice([0, 0, 1, 1, 2])
    for y in range(d): im.putpixel((x, y), hexc(r.choice(G)))
save(im, 'grass_side')
def ore(name, spot, seed):
    im = noise(name, ST, seed, [4, 3, 3, 1, 2]); r = random.Random(seed * 7)
    for _ in range(5):
        cx, cy = r.randint(2, 12), r.randint(2, 12)
        for dx, dy in ((0, 0), (1, 0), (0, 1), (1, 1)):
            if r.random() < .85: im.putpixel((cx + dx, cy + dy), hexc(r.choice(spot)))
    return im
save(ore('diamond', ['#5decf5', '#2bc7d2', '#a8fbff'], 6), 'diamond_ore'); save(ore('gold', ['#f5d33a', '#e0a91c', '#fff08a'], 7), 'gold_ore')
save(ore('iron', ['#d8b49a', '#c3936f', '#ecd2bd'], 8), 'iron_ore'); save(ore('coal', ['#262626', '#3a3a3a', '#151515'], 9), 'coal_ore')
save(ore('redstone', ['#e01b1b', '#a80f0f', '#ff5a4a'], 10), 'redstone_ore'); save(ore('emerald', ['#3ee26a', '#16a843', '#9cffb8'], 11), 'emerald_ore')
# planks: four boards with grain
im = Image.new('RGB', (16, 16)); r = random.Random(12); PL = ['#b8935a', '#a8844d', '#c49f64', '#9c7944']
for y in range(16):
    for x in range(16): im.putpixel((x, y), hexc('#6e5430') if y % 4 == 3 else hexc(r.choice(PL)))
    if y % 4 == 3: continue
for b in range(4):
    sx = (b * 7 + 3) % 16; im.putpixel((sx, b * 4 + 1), hexc('#6e5430'))
save(im, 'planks')
im = Image.new('RGB', (16, 16)); r = random.Random(13); LG = ['#6b5232', '#5a4428', '#7a5e3a', '#4c3920']
for y in range(16):
    for x in range(16): im.putpixel((x, y), hexc(LG[(x + r.randint(0, 1)) % 2 * 2 + r.randint(0, 1)]))
save(im, 'log')
save(noise('leaves', ['#3f7d2a', '#2f6620', '#4d9033', '#24521a', '#3a7428'], 14), 'leaves')
save(noise('sand', ['#dbcf8f', '#e3d89c', '#cfc283', '#e9dfaa'], 15), 'sand')
save(noise('water', ['#2f5fd0', '#3a6ee0', '#2852b8', '#4479e8'], 16), 'water')
save(noise('bedrock', ['#555555', '#333333', '#777777', '#222222', '#444444'], 17), 'bedrock')
save(noise('obsidian', ['#1b1028', '#120a1c', '#2a1a3e', '#3b2656'], 18, [4, 4, 2, 1]), 'obsidian')
save(noise('netherrack', ['#7a2e2e', '#6a2424', '#8c3a36', '#5a1c1c', '#9c4a44'], 19), 'netherrack')
im = noise('cobble', ST, 20); r = random.Random(21)
for _ in range(14):
    x, y = r.randint(0, 15), r.randint(0, 15); im.putpixel((x, y), hexc('#4a4a4a'))
save(im, 'cobble')
# crafting-table-like top: planks with a darker border grid (original)
im = Image.open(f'{OUT}/planks.png').copy()
for i in range(16): im.putpixel((i, 0), hexc('#4c3920')); im.putpixel((i, 15), hexc('#4c3920')); im.putpixel((0, i), hexc('#4c3920')); im.putpixel((15, i), hexc('#4c3920')); im.putpixel((i, 8), hexc('#5a4428')); im.putpixel((8, i), hexc('#5a4428'))
save(im, 'table_top')
# glowing lamp
im = noise('lamp', ['#f6d27a', '#e9b44c', '#ffe9a8', '#d89a35'], 22)
for i in range(16): im.putpixel((i, 0), hexc('#5a3a1a')); im.putpixel((i, 15), hexc('#5a3a1a')); im.putpixel((0, i), hexc('#5a3a1a')); im.putpixel((15, i), hexc('#5a3a1a'))
save(im, 'lamp_on')
im = noise('lampoff', ['#6b4a2a', '#5a3c20', '#7a5634', '#4c321a'], 22)
save(im, 'lamp_off')
print(sorted(os.listdir(OUT)))
