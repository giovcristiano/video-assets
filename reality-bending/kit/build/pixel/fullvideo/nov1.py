# nov1.py DIR : the V6-V8 pages never show the eleven V1 stills, so stop loading them (their star tables were only used by the V1 scene code)
import sys; p = sys.argv[1] + '/full.html'; h = open(p).read()
a = "NAMES = [...new Set([...REFN, ...NEWN, ...SC.map(s => s.name)])]"; assert h.count(a) == 1; h = h.replace(a, "NAMES = [...new Set([...REFN, ...SC.map(s => s.name)])]")
i = h.index("const ST2 = { v1lake:"); e = "chand: stars('v1pedestal', [270, 0, 370, 60], 70, 36) };"; j = h.index(e, i) + len(e); h = h[:i] + "const ST2 = { ff: [] };" + h[j:]
open(p, 'w').write(h); print('patched', p)
