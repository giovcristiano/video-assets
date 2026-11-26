# prep_paint.py PLANDIR : sheet0-2.json -> paint_job0-3.json (only non-reuse entries)
import json, re, sys
P = sys.argv[1]; sh = [e for k in range(3) for e in json.load(open(f'{P}/sheet{k}.json'))]
paint = [e for e in sh if not e.get('reuse')]
NIGHT = "limited deep night palette of indigo, violet and teal with warm amber light"; DAWN = "limited palette of indigo and violet turning to warm amber and rose"
def pr(e):
    pal = DAWN if e.get('dawn') else NIGHT
    light = "mostly dark with a soft warm sunrise glow, nothing harsh" if e.get('dawn') else "dark overall, " + re.sub(r'^dark overall[,;]?\s*', '', e['light'].strip(), flags=re.I).rstrip('.')
    return f"Painted 16-bit pixel art scene, detailed hand-placed pixels, rich dithered shading, {pal}, in the style of a classic 1990s adventure game background. Scene: {e['scene'].rstrip('.')}. Composition: wide 16:9, {e['composition'].rstrip('.')}. Light: {light}. No text, no letters, no logos, no watermark, no border, no UI, no blur, no photorealism."
assert len({e['name'] for e in paint}) == len(paint), 'duplicate names'
names = {e['name'] for e in sh}; bad = [e['reuse'] for e in sh if e.get('reuse') and e['reuse'] not in names]; assert not bad, bad
for k in range(4): json.dump([{'name': e['name'], 'prompt': pr(e)} for e in paint[k::4]], open(f'{P}/paint_job{k}.json', 'w'), indent=1)
print(len(sh), 'scenes', len(paint), 'to paint')
