"""merge photo credits fetched on another machine into h1/photos.json:  python h1/fn_merge.py other.json"""
import json, sys, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); p = f'{R}/h1/photos.json'; a = json.load(open(p)) if os.path.exists(p) else {}
for f in sys.argv[1:]: a.update({k: v for k, v in json.load(open(f)).items() if k not in a})
json.dump(a, open(p, 'w'), indent=1); print(len(a), 'credits')
