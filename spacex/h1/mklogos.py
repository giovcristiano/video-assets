"""The film's company marks.  python3 h1/mklogos.py  writes rm/src/logos.json (read by rm/src/sxd3.jsx, Logo).
Two sources, both real files, nothing drawn here:
  png  captured from the header of the company's own site (h1/logos.json has the page and the date; files in rm/public/a/logos)
  svg  the Simple Icons pack (CC0; files in rm/public/svg). A symbol gets the company's name set beside it in the film's own typeface.
Names with no entry fall back to a plain name tile."""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
png = json.load(open(f'{R}/h1/logos.json')) if os.path.exists(f'{R}/h1/logos.json') else {}
out = {k: dict(kind='png', w=v['w'], h=v['h'], bg=v['bg'], **v.get('tune', {})) for k, v in png.items()}
SVG = {  # name: (file, colour, word beside the symbol or None when the file is already a wordmark, glyph size, tile colour)
 'spacex': ('si-spacexword', '#ffffff', None, .34, '#000000'), 'spacexmark': ('si-spacex', '#ffffff', None, .5, '#000000'), 'nasa': ('si-nasa', '#0b3d91', None, .62, None), 'boeing': ('si-boeing', '#1d439c', 'Boeing', .56, None), 'paypal': ('si-paypal', '#003087', 'PayPal', .58, None),
 'tesla': ('si-tesla', '#cc0000', 'Tesla', .58, None), 'x': ('si-x', '#ffffff', None, .5, '#000000'), 'facebook': ('si-facebook', '#0866ff', 'Facebook', .58, None), 'meta': ('si-meta', '#0467df', 'Meta', .6, None),
 'google': ('google', '#4285f4', 'Google', .52, None), 'goldman': ('si-goldmansachs', '#7399c6', 'Goldman Sachs', .6, None), 'cbs': ('si-cbs', '#111111', 'CBS News', .56, None), 'united': ('si-unitedairlines', '#002244', 'United', .58, None),
 'intel': ('si-intel', '#0071c5', None, .8, None), 'cursor': ('si-cursor', '#111111', 'Cursor', .58, None), 'ebay': ('si-ebay', '#111111', None, .8, None), 'wapo': ('si-thewashingtonpost', '#111111', 'The Washington Post', .56, None),
 'anthropic': ('anthropic', '#191919', 'Anthropic', .5, None), 'openai': ('openai', '#111111', 'OpenAI', .58, None), 'amazon': ('amazon', '#111111', 'Amazon', .56, None), 'microsoft': ('microsoft', '#5e5e5e', 'Microsoft', .46, None), 'apple': ('apple', '#111111', 'Apple', .56, None)}
for k, (f, c, wd, g, bg) in SVG.items():
    if os.path.exists(f'{R}/rm/public/svg/{f}.svg'): out.setdefault(k, dict(kind='svg', file=f, c=c, word=wd, f=g, **({'bg': bg} if bg else {})))
json.dump(out, open(f'{R}/rm/src/logos.json', 'w'), indent=1); print(len(out), 'marks:', ' '.join(sorted(out)))
