"""Sound cues for the casino film: (kind, t, extra), in time order. Built from the scene list (cas.py appends to SFX)."""
import sys
sys.path.insert(0, '/tmp/nteco/engine')
import cas
EV = sorted(cas.SFX, key=lambda e: e[1])
if __name__ == '__main__':
    from collections import Counter
    print(len(EV), 'cues,', round(len(EV) / cas.DUR * 60, 1), 'a minute', dict(Counter(e[0] for e in EV)))
