"""Resolve picks (key|regular expression) against the search results (found*.txt) into a list for h1/fp.py.  python3 h1/pick.py picks.txt found1.txt found2.txt > list.txt"""
import sys, re
T = []
for f in sys.argv[2:]:
    for l in open(f):
        if '| File:' in l: T.append(l.strip().split(' | ', 2)[2])
for l in open(sys.argv[1]):
    l = l.strip()
    if not l or l.startswith('#'): continue
    k, rx = l.split('|', 1)
    if rx.startswith('File:') and rx.lower().endswith(('.jpg', '.jpeg')): print(f'{k}|{rx}'); continue
    m = next((t for t in T if re.search(rx, t)), None)
    print(f'{k}|{m}' if m else f'# NOT FOUND {k} {rx}')
