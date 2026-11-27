"""Sound cues for the NFL film: the scene list keeps them beside the scenes (nfl.SFX)."""
import sys
sys.path.insert(0, '/tmp/nteco/engine')
import nfl
EV = sorted(nfl.SFX, key=lambda e: e[1])
