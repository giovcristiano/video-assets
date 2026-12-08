"""The film's company marks.  python3 h1/mklogos.py  writes rm/src/logos.json (read by rm/src/nvy.jsx, Logo).
Two sources, both real files, nothing drawn here:
  png  captured from the header of the company's own site (h1/logos.json has the page and the date; files in rm/public/a/logos)
  svg  the icon pack already used for the Anthropic film (Simple Icons, CC0; files in rm/public/svg). A symbol gets the company's name set beside it in the film's own typeface.
Names with no entry (xAI, Enron, LSI Logic...) fall back to a plain name tile."""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
png = json.load(open(f'{R}/h1/logos.json'))
out = {k: dict(kind='png', w=v['w'], h=v['h'], bg=v['bg']) for k, v in png.items()}
out['fortune'] = dict(kind='png', w=400, h=112, bg='#f8f8f8')
TUNE = {'tsmc': dict(f=.82, pad=.16), 'megaspeed': dict(f=.8, pad=.2), 'wsj': dict(f=.44, max=6.5), 'culper': dict(f=.62, max=4.2), 'oregonstate': dict(f=.74), 'dennys': dict(f=.74), 'stanford': dict(f=.46), 'softbank': dict(f=.58), 'fortune': dict(f=.5)}
for k, v in TUNE.items(): out[k].update(v)
SVG = {  # name: (file, colour, word beside the symbol or None when the file is already a wordmark, glyph size)
 'nvidia': ('nvidia', '#76b900', 'Nvidia', .6), 'openai': ('openai', '#111111', 'OpenAI', .58), 'microsoft': ('microsoft', '#5e5e5e', 'Microsoft', .46), 'amazon': ('amazon', '#111111', 'Amazon', .56),
 'google': ('google', '#4285f4', 'Google', .52), 'alphabet': ('google', '#4285f4', 'Alphabet', .52), 'meta': ('si-meta', '#0467df', 'Meta', .6), 'amd': ('si-amd', '#111111', None, .92), 'broadcom': ('si-broadcom', '#e31837', 'Broadcom', .56),
 'sega': ('si-sega', '#0089cf', 'Sega', .56), 'intel': ('si-intel', '#0071c5', None, .8), 'arm': ('si-arm', '#0091bd', None, .8), 'deepseek': ('si-deepseek', '#5786fe', 'DeepSeek', .62), 'anthropic': ('anthropic', '#191919', 'Anthropic', .5),
 'nyt': ('si-newyorktimes', '#111111', 'The New York Times', .6), 'sony': ('si-sony', '#111111', None, .9), 'apple': ('apple', '#111111', 'Apple', .56)}
for k, (f, c, wd, g) in SVG.items(): out[k] = dict(kind='svg', file=f, c=c, word=wd, f=g)
json.dump(out, open(f'{R}/rm/src/logos.json', 'w'), indent=1); print(len(out), 'marks:', ' '.join(sorted(out)))
