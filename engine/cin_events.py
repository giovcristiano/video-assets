"""Sound cues for the movie theater film: the scene list keeps them itself (cin.SFX), as (kind, t, extra).
usage: import cin_events; cin_events.EV"""
import sys
sys.path.insert(0, '/tmp/nteco/engine')
import cin
EV = sorted(cin.SFX, key=lambda e: e[1])
