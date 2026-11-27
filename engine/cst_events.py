"""Sound cues for the Costco film: the scene list collects them as it builds."""
import sys
sys.path.insert(0, '/tmp/nteco/engine')
import cst
EV = sorted(cst.SFX, key=lambda e: e[1])
