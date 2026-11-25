"""Chapter 4: choosing the route. The searches shown are real runs of Dijkstra and A* on the real street graph."""
from gmlib import *
import bisect
Q = Cues('c4'); DUR = Q.end + 0.6; a = Q.at
M = StreetMap()
T = dict(find=a('Now it has to find'), computer=a('To a computer'), graph=a('It is a graph'), dot=a('Every intersection'), line=a('every stretch'), cost=a('And the cost is'), time=a('It is time'),
         notpub=a('Google has not published'), classic=a('But the classic'), dijk=a('Edsger'), start=a('Start at your location'), look=a('Look at every road'), spreads=a('The search spreads'),
         touches=a('touches your destination'), works=a('That works'), smarter=a('Smarter versions'), shortcuts=a('prepare shortcuts'), rules=a('Then come Google'), quality=a('road quality'),
         prefers=a('And it prefers'), quote=a('driving down a highway'))
A = M.nearest(700, 1180, True); B = M.nearest(2380, 420, True); PA, PB = M.POS[A], M.POS[B]
DIST, PREV, ORDER = M.search(A, None)                      # full Dijkstra from A (distance)
D2, P2, O2 = M.search(A, B); PATH = M.path(P2, A, B)       # Dijkstra stopped at B
D3, P3, O3 = M.search(A, B, astar=True)                    # A* to B
RT_TIME = M.route(A, B, True)
MID = M.nearest(1300, 380, True); ALT = M.route(A, MID) + M.route(MID, B)[1:]
JSET = set(M.JUNC); NJ2 = sum(1 for n in O2 if n in JSET); NJ3 = sum(1 for n in O3 if n in JSET)
def edges(dist, limit=None):
    out = []
    for w in M.ways:
        for i in range(len(w['ids']) - 1):
            u, v = w['ids'][i], w['ids'][i + 1]
            if u in dist and v in dist and (limit is None or (u in limit and v in limit)): out.append((max(dist[u], dist[v]), w['xy'][i], w['xy'][i + 1]))
    out.sort(key=lambda e: e[0]); return out
E_ALL = edges(DIST); E_D = edges(D2, set(O2)); E_A = edges(D3, set(O3)); DB = DIST[B]
def draw_edges(c, E, R, width, color, alpha=None):
    n = bisect.bisect_right([e[0] for e in E], R) if not hasattr(E, 'keys_') else 0
    path = skia.Path()
    for d, p, q in E[:n]: path.moveTo(*p); path.lineTo(*q)
    c.drawPath(path, stroke(color, width, alpha)); return n
KEYS = {id(E_ALL): [e[0] for e in E_ALL], id(E_D): [e[0] for e in E_D], id(E_A): [e[0] for e in E_A]}
def draw_edges(c, E, R, width, color, alpha=None):
    n = bisect.bisect_right(KEYS[id(E)], R); path = skia.Path()
    for d, p, q in E[:n]: path.moveTo(*p); path.lineTo(*q)
    c.drawPath(path, stroke(color, width, alpha)); return n
JD = sorted(DIST[n] for n in M.JUNC if n in DIST)
CX, CY, Z0 = 1540, 800, .655

def s_find(c, t, u):
    M.view(c, CX, CY, Z0)
    for i, r in enumerate([ALT, PATH, RT_TIME]): line(c, r, 16, MUTE2, io_cubic(pr(u, 1.2 + i * .7, 1.5)), .9)
    bluedot(c, *PA, pr(u, .2, .4), t, s=2.2); pin(c, *PB, pr(u, .6, .5), RED, 2.2); M.end(c)
    pill(c, 'which way?', W / 2, 930, 46, INK, PAPER, pop(u, 2.0)); caption(c, 'Map data © OpenStreetMap contributors', 1)

# junction-to-junction stretches near the camera, with real lengths and speed classes
GC = (1500, 760)
def stretches():
    out = []; seen = set()
    for u in M.JUNC:
        if math.dist(M.POS[u], GC) > 420: continue
        for v, d, sp in M.G[u]:
            pts = [M.POS[u], M.POS[v]]; L = d; prev = u; cur = v
            while cur not in JSET and len(M.G[cur]) == 2:
                nx = [x for x in M.G[cur] if x[0] != prev][0]; prev, cur = cur, nx[0]; pts.append(M.POS[cur]); L += nx[1]
            key = tuple(sorted((u, cur)))
            if key in seen or L < 70 or L > 420: continue
            seen.add(key); out.append((pts, L * M.MX, sp))
    out.sort(key=lambda s: math.dist(along(s[0], .5), GC)); pick = []
    for s in out:
        m = along(s[0], .5)
        if all(math.dist(m, along(p[0], .5)) > 150 for p in pick) and abs(m[0] - GC[0]) < 400 and abs(m[1] - GC[1]) < 160: pick.append(s)
        if len(pick) == 7: break
    return pick
ST = stretches()
def s_graph(c, t, u):
    z = lerp(Z0, 1.9, io_cubic(pr(u, 0, 2.6))); cx, cy = lerp(CX, GC[0], io_cubic(pr(u, 0, 2.6))), lerp(CY, GC[1], io_cubic(pr(u, 0, 2.6)))
    ug = t - T['graph']; fade = 1 - .78 * pr(ug, -.2, 1.0)
    M.view(c, cx, cy, z, alpha=fade)
    kd = pr(t - T['line'], -.2, 1.2)
    if pr(ug, 0, .6) > 0:
        path = skia.Path()
        for w in M.ways:
            if abs(w['xy'][0][0] - cx) < 900 and abs(w['xy'][0][1] - cy) < 600:
                path.moveTo(*w['xy'][0]); [path.lineTo(*p) for p in w['xy'][1:]]
        c.drawPath(path, stroke(INK, 5, pr(ug, 0, .6)))
    kn = pr(t - T['dot'], -.2, .9)
    if kn > 0:
        for i, n in enumerate(M.JUNC):
            p = M.POS[n]
            if abs(p[0] - cx) < 620 and abs(p[1] - cy) < 360:
                k = pop(kn * 1.6, (math.dist(p, (cx, cy)) / 700), .3)
                if k > 0: circ(c, p[0], p[1], 11 * k, PAPER); circ(c, p[0], p[1], 8 * k, ACC)
    M.end(c)
    def scr(p): return (W / 2 + (p[0] - cx) * z, H / 2 + (p[1] - cy) * z)
    uc = t - T['cost']; ut = t - T['time']
    for i, (pts, metres, sp) in enumerate(ST):
        k = pop(t - T['line'], .8 + i * .12, .35)
        if k <= 0: continue
        x, y = scr(along(pts, .5)); sw = pr(ut, -.3 + i * .06, .3)
        if sw < 1: pill(c, f'{metres:.0f} m', x, y, 30, PAPER, INK, k * (1 - sw))
        if sw > 0: pill(c, f'{metres / sp:.0f} s', x, y, 32, ACC, PAPER, out_back(sw))
    lab = 'a graph'
    if t > T['dot']: lab = 'intersection = dot'
    if t > T['line']: lab = 'road = line with a cost'
    if t > T['cost'] + 1.2: lab = 'cost = distance?'
    if ut > -.3: lab = 'cost = time'
    pill(c, lab, W / 2, 960, 46, ACC if ut > -.3 else INK, PAPER, pop(ug, .2) if ug > 0 else 0)
    caption(c, 'Times are illustrative (length ÷ a typical speed)  ·  Map data © OpenStreetMap contributors', pr(t - T['line'], 1.0, .4))

def s_dijk(c, t, u):
    backdrop(c, t); ud = t - T['classic']
    pill(c, 'Google has not published its exact method', W / 2, 250, 46, INK, PAPER, pop(u, .2))
    k = pr(ud, 0, .7)
    if k > 0:    # a library index card for the 1959 paper
        e = spring(k); c.save(); c.translate(W / 2, 640 + (1 - e) * 800); c.rotate(-2 + (1 - e) * 8)
        rrect(c, -560 + 18, -220 + 18, 1120, 440, 18, SHADOW); rrect(c, -560, -220, 1120, 440, 18, 0xFFFFFBF0); rrect(c, -560, -220, 1120, 70, 18, ACC); rrect(c, -560, -170, 1120, 20, 0, ACC)
        text(c, 'THE CLASSIC ANSWER', -520, -185, 30, PAPER, 'm', 700, 'l')
        lines = [('A Note on Two Problems', 62, 'd', 800, INK), ('in Connexion with Graphs', 62, 'd', 800, INK), ('E. W. Dijkstra', 44, 'd', 600, ACC), ('Numerische Mathematik 1, pp. 269–271, 1959', 30, 'm', 500, 0xFF5F6368)]
        y = -95; un = t - T['dijk']
        for i, (s, sz, fam, wt, col) in enumerate(lines):
            st = [.5, 1.0, max(1.6, un + ud - ud) if False else 1.7, 2.4][i]; n = int(len(s) * pr(ud, st, .6)); text(c, s[:n], -520, y, sz, col, fam, wt, 'l'); y += sz * 1.3 + (14 if i == 1 else 0)
        for j in range(9): rrect(c, 380, -110 + j * 34, 130, 4, 2, MUTE)
        c.restore()
    pill(c, 'shortest path, 1950s', W / 2, 960, 40, ACC, PAPER, pop(t - T['dijk'], 1.2))

def s_search(c, t, u):         # the real search, spreading from the blue dot until it reaches the pin
    M.view(c, CX, CY, Z0, alpha=.55)
    span = T['touches'] + .9 - T['look']; R = DB * clamp(io_cubic(pr(t, T['look'], span)) * 1.0) if t > T['look'] else 0
    R = max(R, 260 * out_cubic(pr(u, .3, 1.6)))
    draw_edges(c, E_ALL, R, 9, ACC)
    fr = [e for e in E_ALL[max(0, bisect.bisect_right(KEYS[id(E_ALL)], R) - 46):bisect.bisect_right(KEYS[id(E_ALL)], R)]]
    for d, p, q in fr: circ(c, q[0], q[1], 9, PAPER); circ(c, q[0], q[1], 6, ACC)
    done = pr(t, T['touches'] + .9, 1.2)
    if done > 0: line(c, PATH, 34, PAPER, io_cubic(done)); line(c, PATH, 20, INK, io_cubic(done))
    bluedot(c, *PA, 1, t, s=2.2); pin(c, *PB, 1, RED, 2.2 * (1 + .25 * math.sin(pr(t, T['touches'] + .8, .5) * math.pi))); M.end(c)
    n = bisect.bisect_right(JD, R)
    c.save(); c.translate(330, 150); rrect(c, -250 + 12, -90 + 12, 500, 180, 36, SHADOW); rrect(c, -250, -90, 500, 180, 36, PAPER)
    text(c, 'intersections checked', -210, -44, 30, 0xFF5F6368, 'd', 500, 'l'); text(c, f'{n:,}', -210, 28, 84, INK, 'm', 700, 'l'); c.restore()
    lab = 'start at your location' if t < T['look'] else ('always step to the nearest unvisited dot' if t < T['spreads'] else ('spreads out like water' if done <= 0 else 'shortest path found'))
    pill(c, lab, W / 2, 960, 44, ACC if done > 0 else INK, PAPER, 1); caption(c, 'Real Dijkstra run on OpenStreetMap data', 1)

def half(c, t, x, E, O, n, title, R, big=0.0):
    w = 930; M.view(c, CX, CY, w / 3000 * 1.02, x, 150, w, 700, r=36, alpha=.55)
    if big > 0:
        path = skia.Path()
        for wy in M.ways:
            if wy['wd'] > 16: path.moveTo(*wy['xy'][0]); [path.lineTo(*p) for p in wy['xy'][1:]]
        c.drawPath(path, stroke(INK, 26, big))
    draw_edges(c, E, R, 11, ACC)
    line(c, PATH, 26, INK, pr(R, DB * .98, DB * .1)); bluedot(c, *PA, 1, t, s=3.2); pin(c, *PB, 1, RED, 3.2); M.end(c)
    pill(c, title, x + w / 2, 110, 38, INK, PAPER, 1)
    cnt = int(n * clamp(R / DB)); number(c, f'{cnt:,}', '', x + w / 2 - 150, 930, 80, 1); text(c, 'intersections checked', x + w / 2 - 30, 936, 32, 0xFF5F6368, 'd', 500, 'l')
def s_compare(c, t, u):
    backdrop(c, t); us = t - T['smarter']; uh = t - T['shortcuts']
    R1 = DB * 1.02; R2 = DB * 1.02 * io_cubic(pr(us, .2, 2.4))
    half(c, t, 20, E_D, O2, NJ2, 'Dijkstra: searches every direction', R1)
    if us > -.2:
        k = spring(pr(us, -.2, .7)); c.save(); c.translate((1 - k) * 1000, 0); half(c, t, 970, E_A, O3, NJ3, 'A*: leans toward the goal', R2, pr(uh, 0, .6) * .85); c.restore()
        pill(c, 'highway shortcuts prepared in advance', 970 + 465, 790, 32, INK, PAPER, pop(uh, .5))
    else: pill(c, 'wasted effort', 1440, 500, 60, RED, PAPER, pop(u, 1.4), rot=-4)
    caption(c, 'Both are real runs on the same street graph  ·  © OpenStreetMap contributors', 1, x=60, y=1030)

def s_rules(c, t, u):
    backdrop(c, t); uq = t - T['quality']; up = t - T['prefers']; uo = t - T['quote']
    pill(c, 'then Google adds its own rules', W / 2, 96, 42, INK, PAPER, pop(u, .2) * (1 - pr(up, -.2, .3)))
    if up < -.1:
        photo_card(c, 'gravel', 480, 520, 700, 520, pr(uq, -.6, .7), -3, u, enter='left', back=INK)
        pill(c, 'paved?  gravel?  dirt?  mud?', 480, 860, 38, ACC, PAPER, pop(uq, 1.6))
        source_card(c, 'traffic101_quality', 1380, 480, 860, pr(uq, .4, .7), pr(uq, 1.2, 1.6), 1.5, maxh=420)
    else:
        photo_card(c, 'i280_aerial', 470, 500, 720, 520, pr(up, 0, .7), 2, t - T['prefers'], enter='left', back=ACC)
        pill(c, 'big, direct roads', 470, 840, 40, INK, PAPER, pop(up, .7))
        source_card(c, 'traffic101_highway', 1380, 500, 900, pr(up, .6, .7), pr(uo, .0, 3.6), -1.5, maxh=520)

SCENES = [(CARD, s_find), (T['computer'] - .2, s_graph), (T['notpub'] - .2, s_dijk), (T['start'] - .2, s_search), (T['works'] + .9, s_compare), (T['rules'] - .2, s_rules)]
def frame(c, t):
    if t < CARD:
        chapter_card(c, t, 4, 'how does it choose the route?'); circle_open(c, pr(t, 0, .5)); return
    i = max(j for j, (s, _) in enumerate(SCENES) if t >= s); s0, fn = SCENES[i]; fn(c, t, t - s0)
    circle_wipe(c, pr(t, DUR - .5, .45))

if __name__ == '__main__':
    print('junctions checked: dijkstra', NJ2, 'a*', NJ3, 'of', len(M.JUNC), '| path m', round(plen(PATH) * M.MX))
    main(frame, DUR, 'ch4')
