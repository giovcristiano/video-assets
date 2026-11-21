# build_kit.py : rebuilds the upload kit page.
#   1. python3 content.py      checks every field against YouTube's limits and writes data.json
#   2. python3 build_kit.py    writes index.html (template.html with data.json inside)
# Publish index.html with the folders t/ (640x360 thumbnail previews), k/ (4K thumbnails) and brand/ beside it,
# then declare the page's "downloads" capability so the Save buttons work.
import json
d = open('data.json').read().replace('</', '<\\/')
s = open('template.html').read()
open('index.html', 'w').write(s.replace('__DATA__', d))
print('wrote index.html')
