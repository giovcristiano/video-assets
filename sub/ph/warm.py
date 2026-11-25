"""Builds cloud-browser addresses that make Wikimedia render 1920 px thumbnails of the files in a list, so that the workspace
(which Wikimedia answers with HTTP 429) can then download them from the cache with dl.py.
usage: python3 warm.py list.tsv [names...]   -> warm0.url, warm1.url, ... (each under 4,096 characters; open each in the cloud browser)
list.tsv: name TAB Commons file title (without "File:"). With names, only those lines."""
import sys, urllib.parse
items = [l.rstrip('\n').split('\t') for l in open(sys.argv[1]) if l.strip()]
if len(sys.argv) > 2:
    items = [x for x in items if x[0] in sys.argv[2:]]
base = "https://commons.wikimedia.org/w/index.php?title=Special:ExpandTemplates&useskin=apioutput&wpInput="
urls, cur = [], ''
for n, t in items:
    part = urllib.parse.quote(f'<p style=height:3px;overflow:hidden>[[File:{t}|1920px]]</p>', safe='')
    if len(base) + len(cur) + len(part) > 4000:
        urls.append(base + cur); cur = ''
    cur += part
if cur:
    urls.append(base + cur)
for i, u in enumerate(urls):
    open(f'warm{i}.url', 'w').write(u)
    print(f'warm{i}.url', len(u))
