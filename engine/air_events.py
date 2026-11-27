"""Sound cues for the airline film: (kind, t, extra), sorted by time. Built from the scene list's own SFX list."""
import sys
sys.path.insert(0, '/tmp/nteco/engine')
import air
EV = sorted(air.SFX, key=lambda e: e[1])
if __name__ == '__main__':
    from collections import Counter
    print(len(EV), 'cues,', round(len(EV) / (air.DUR / 60), 1), 'a minute', dict(Counter(e[0] for e in EV)))
