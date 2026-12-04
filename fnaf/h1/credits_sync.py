"""after `python h1/fp.py verify`: copy the re-read Commons credits into h1/photos.json without reinstalling anything.   python h1/credits_sync.py"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); C = json.load(open(f'{R}/h1/commons_credits.json')); P = json.load(open(f'{R}/h1/photos.json')); n = 0
for k, c in C.items():
    if k in P:
        ch = P[k].get('credit') != c['credit']; n += ch; P[k].update(credit=c['credit'], src=c['url'], title=c['title'], licence=c['licence'], artist=c['artist'])
        if ch: print('changed', k, '->', c['credit'])
json.dump(P, open(f'{R}/h1/photos.json', 'w'), indent=1); print('commons credits', len(C), 'changed', n, 'in photos.json without a credit entry:', [k for k in P if P[k].get('group') == 'commons' and k not in C])
