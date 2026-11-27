"""The Entire Story of Terraria: scene specs for every part.   H1_VOICE=vincent python3 h1/build.py [part ...]
Part 1 = cold open + chapter 1, parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: Re-Logic's own screenshots and trailer frames (rm/public/a/photos/s_*, t1*_*, art), free-licence photographs (credits in h1/photos.json),
and the film's own Terraria devices (rm/src/tr.jsx). No character, boss or NPC is drawn; nobody is named on screen without a photograph."""
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT, D as DUR
from bk import *
import re
VM = json.load(open(f'{ROOT}/h1/vidmeta.json')) if os.path.exists(f'{ROOT}/h1/vidmeta.json') else {}     # footage on the box: id -> [width, height, seconds]
LU = json.load(open(f'{ROOT}/h1/luma.json')) if os.path.exists(f'{ROOT}/h1/luma.json') else {}           # mean brightness of every still (0..255)
NCLIP = {'n': 0, 's': 0.}
VL = json.load(open(f'{ROOT}/h1/vluma.json')) if os.path.exists(f'{ROOT}/h1/vluma.json') else {}       # footage brightness, two values a second (0..255)
def vlum(vid, a, need=6.):
    m = VL.get(vid) or []; x = m[int(a * 2):int((a + need) * 2)]; return (sum(x) / len(x), min(x)) if x else (99, 99)
def vref(name, need=6.):
    """a trailer still's own moving footage: u13_043 was frame 43 of the 1.3 trailer sampled every 2 s (t = 85 s); t13_057 every 3 s.
    v3: None (keep the still) when that stretch of the trailer is dark or cuts to black: a moving shot only where it is a bright one"""
    m = re.match(r'([ut])(12|13|14|145)_(\d+)$', name or '')
    if not m or 't' + m.group(2) not in VM: return None
    v = 't' + m.group(2), (int(m.group(3)) - .5) * (2 if m.group(1) == 'u' else 3)
    if not any(a - .5 <= v[1] <= b + .5 for a, b in SEG.get(v[0], [])): return None      # only inside a clean stretch (no caption, logo or menu burnt in)
    mean, lo = vlum(v[0], vfrom(v[0], v[1], need=need), need)
    return v if mean >= 60 and lo >= 18 else None
# clean stretches of each trailer (seconds): bright play with no title card, logo or caption burnt in. Read off the 2 s sheets (vs/*.jpg on the box).
# v3 (28 Nov): bright daytime stretches only, re-read off the new box's sheets and per-second brightness (h1/vluma.json); dropped the night caves and the logo menus
SEG = {'t12': [(2, 12), (22, 26), (28, 31), (76, 80), (104, 108)], 't13': [(6, 11.5), (20, 24), (73, 78), (84, 88), (165.5, 169.5), (172.5, 176)],
       't14': [(24, 27), (32, 41.5), (76, 82)], 't145': [(0, 4), (12, 16), (38, 45.5), (48.5, 50.5), (66, 68.5)],
       'tmod': [(0, 6), (82, 90)], 'y_lol1': [(0, 14)], 'y_vita': [(14, 20)], 'pp': [(30, 36)], 'pal': [(28, 36), (50, 56), (64, 72)], 'dst': [(14, 20), (32, 38)]}
EV = {1: ['t12', 't13'], 2: ['t13', 'y_vita', 't12'], 3: ['t14'], 4: ['t145', 'y_lol1', 't14']}
CL = {}
def clip(need, e=None):
    """the next clean stretch of footage for this chapter's era that is long enough: (video, start second)"""
    e = e or ERA['n']; segs = [(v, a, b) for v in EV[e] if v in VM for a, b in SEG[v]]
    if not segs: return None
    fit = [x for x in segs if x[2] - x[1] >= need] or sorted(segs, key=lambda x: x[1] - x[2])[:4]
    i = CL.get(e, 0); CL[e] = i + 1; v, a, b = fit[i % len(fit)]; slack = max(0., (b - a) - need)
    return v, round(a + ((i // len(fit)) % 3) * slack / 2, 2)
def vfrom(vid, t0, lead=1.0, need=6.):
    """where to start a clip so that second t0 of the video is on screen and the clip stays inside a clean stretch when it can"""
    for a, b in SEG.get(vid, []):
        if a - .5 <= t0 <= b + .5: return round(max(a, min(t0 - lead, b - need)), 2)
    return round(max(0., min(t0 - lead, VM[vid][2] - need - .5)), 2)
def vbg(vid, start, **kw): NCLIP['n'] += 1; return dict(src='art', cap='', vid={'src': vid, 'from': start}, **kw)
def BGV(name, need=6., **kw):
    """a backdrop: real moving footage where there is some ('v:id@seconds', or a trailer still's own moment), else the still picture"""
    if isinstance(name, str) and name.startswith('v:'):
        vid, t0 = name[2:].split('@')
        if vid in VM and VM[vid][0] >= 1400 and VM[vid][0] / VM[vid][1] > 1.6: return vbg(vid, float(t0), **kw)
        c = clip(need); return vbg(c[0], c[1], **kw) if c else BG(nxt(), **kw)
    v = vref(name)
    return vbg(v[0], vfrom(v[0], v[1], need=need), **kw) if v else BG(name, **kw)
def FT(sn, vo, ref, label=None, sub=None, fallback='art', cues=None, post=.7, pre=.2, gaps=None, back='art', **kw):
    """real footage for the whole scene ('id@seconds'): full frame when HD, inside a monitor frame at its own size when smaller"""
    vid, t0 = ref.split('@')
    if vid not in VM: return P(sn, vo, fallback, label=label, sub=sub, cues=cues, post=post, pre=pre, gaps=gaps, **kw)
    NCLIP['n'] += 1; w, h = VM[vid][:2]
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[Z('zvid', src=vid, at=0, vw=w, vh=h, back=back, label=label, sub=sub, **{'from': float(t0)}, **{k: v for k, v in kw.items() if k in ('labAt', 'subAt', 'ls', 'lx', 'ly')})])
POOL = {1: ['u12_004', 'u13_004', 'u12_006', 'u13_084', 'u12_012', 'u13_085', 'u12_013', 'u13_087', 'u12_039', 'u13_058', 'u12_040', 'u13_043', 'u13_010', 't13_003', 'u13_012', 't12_008', 'u13_083', 't13_029', 't12_009', 't13_033'],
        2: ['u13_005', 'u13_007', 'u13_008', 'u13_011', 'u13_037', 'u13_038', 'u13_039', 'u13_044', 'u13_045', 'u13_054', 'u13_055', 'u13_064', 'u13_066', 'u13_067', 'u13_068', 'u13_069', 'u13_072', 'u13_074'],
        3: ['u14_006', 'u14_010', 'u14_011', 'u14_013', 'u14_018', 'u14_019', 'u14_020', 'u14_021', 'u14_023', 'u14_024', 'u14_025', 'u14_030', 'u14_031', 'u14_035', 'u14_036', 'u14_039', 'u14_040', 's_13', 's_15', 's_19'],
        4: ['u145_001', 'u145_002', 'u145_005', 'u145_006', 'u145_007', 'u145_008', 'u145_013', 'u145_017', 'u145_018', 'u145_019', 'u145_020', 'u145_021', 'u145_022', 'u145_023', 'u145_025', 'u145_028', 'u145_030', 'u145_033', 'u145_034', 'u145_038', 'u145_039', 's_12', 's_14', 's_17', 's_18', 'tmod_01', 'tmod_02', 'tmod_06', 'tmod_07']}
ERA = {'n': 1, 'i': {1: 0, 2: 0, 3: 0, 4: 0}}
def era(n): ERA['n'] = n; return []
def nxt():
    """the next real picture of the chapter's era (Re-Logic's own frames), so no two devices in a row sit on the same one"""
    e = ERA['n']; ok = [x for x in POOL[e] if have(x) and LU.get(x, 99) >= 52] or ['art']; x = ok[ERA['i'][e] % len(ok)]; ERA['i'][e] += 1; return x
DRAWN = ('tr_dig', 'tr_mine')            # these draw the tile world themselves
def D(sn, vo, k, cues=None, pre=.25, post=.9, gaps=None, bg=None, **dev):
    """one Terraria device for the whole scene, over a real picture of the game unless it draws the world itself"""
    auto = bg is None and k not in DRAWN
    if bg or auto: dev['clear'] = True
    tot = sum(DUR.get(l, 3.) for l in vo) + .3 * (len(vo) - 1); p0 = pre if not isinstance(pre, str) else .25; whole = p0 + tot + post
    if auto:                                # footage behind the device, a new clip about every five seconds
        n = max(1, math.ceil(whole / 5.6)); piece = whole / n; bg = []
        for j in range(n):
            NCLIP['k'] = NCLIP.get('k', 0) + 1     # Gio, 28 Nov: keep the mix. Every third backdrop piece stays one of Re-Logic's own stills
            c = None if NCLIP['k'] % 3 == 0 else clip(piece + .5); g = vbg(c[0], c[1], b=.95, sat=1.0) if c else BG(nxt(), b=.95, sat=1.0, zoom=[1.0, 1.06])
            if j: g['at'] = round(j * piece - .3, 2)
            if j < n - 1: g['out'] = round((j + 1) * piece - .25, 2)
            bg.append(g)
    elif isinstance(bg, str): bg = BGV(bg, need=whole, b=.95, sat=1.0, zoom=[1.0, 1.08])
    elif isinstance(bg, list) and all(isinstance(x, str) for x in bg):   # [real photo, 'v:footage']: the photograph first, the footage for the second half
        mid = round(whole * .5, 2); a = BGV(bg[0], need=mid, b=.95, sat=1.0, zoom=[1.0, 1.06]); a['out'] = mid - .25
        b2 = BGV(bg[1], need=whole - mid + .5, b=.95, sat=1.0, zoom=[1.04, 1.0]); b2['at'] = mid - .3; bg = [a, b2]
    dev.setdefault('at', 0)
    if isinstance(pre, str): dev['pre'] = pre; pre = .25
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=bg, els=[Z(k, **dev)])
def P(sn, vo, src, label=None, sub=None, cues=None, post=.7, pre=.2, gaps=None, **kw):
    """one real picture filling the frame"""
    v = None if kw.pop('still', False) else vref(src)
    if v:                                   # the still came from a trailer: play that moment of the trailer instead
        NCLIP['n'] += 1
        need = sum(DUR.get(l, 3.) for l in ([vo] if isinstance(vo, str) else vo)) + pre + post + .5
        return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[Z('zvid', src=v[0], at=0, vw=VM[v[0]][0], vh=VM[v[0]][1], label=label, sub=sub, **{'from': vfrom(v[0], v[1], need=need)}, **{k: x for k, x in kw.items() if k in ('labAt', 'subAt', 'ls', 'lx', 'ly')})])
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[ph(src, 0, label=label, sub=sub, b=kw.pop('b', 1.0), sat=1.0, vig=kw.pop('vig', .4), **kw)])
def CP(n, title, q, photo):
    v = vref(photo)
    if v: NCLIP['n'] += 1
    return CH(n, title, q, photo=photo, **({'vid': {'src': v[0], 'from': vfrom(v[0], v[1], need=8.)}} if v else {}))
def cap(sn, vo, name, capt, bg=None, cues=None, post=.9, pre=.25, gaps=None, w=1560, **kw):
    """a real page capture on its card, over a real picture of the game"""
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=BGV(bg or nxt(), need=8., b=.5, sat=.9), els=[zc(name, .1, w=w, cap=capt, **kw)])
def DV(sn, vo, ref, k, cues=None, pre=.25, post=.9, gaps=None, back='art', **dev):
    """a device over one named piece of footage ('id@seconds'); a clip smaller than HD plays at its own size in a monitor frame behind the device"""
    vid, t0 = ref.split('@')
    if vid not in VM: return D(sn, vo, k, cues=cues, pre=pre, post=post, gaps=gaps, **dev)
    NCLIP['n'] += 1; dev.setdefault('at', 0)
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=[Z('zvid', src=vid, at=0, vw=VM[vid][0], vh=VM[vid][1], back=back, **{'from': float(t0)}), Z(k, clear=True, **dev)])
def vph(src, at=0, label=None, sub=None, out=None, **kw):
    """inside a hand-built scene: the trailer moment as footage if the still came from a trailer, else the still"""
    v = vref(src)
    if not v: return ph(src, at, label=label, sub=sub, b=1.0, sat=1.0, vig=.4, **({'out': out} if out is not None else {}), **kw)
    NCLIP['n'] += 1; a0 = 0.
    return Z('zvid', src=v[0], at=at, vw=VM[v[0]][0], vh=VM[v[0]][1], label=label, sub=sub, **({'out': out} if out is not None else {}), **{'from': vfrom(v[0], v[1])})
def pic(*names):
    """the first of these pictures that was fetched (Commons is rate limited)"""
    for n in names:
        if have(n): return n
    return names[-1]
RED, YEL, GRN = 'red', 'yel', 'green'
V = ['1.1', '1.2', '1.3', '1.4']

COLD = era(1) + [
 D('fifteen', ['co01'], 'tr_hearts', cues={'f': 'fifteen'}, pre=.8, top='16 May 2026', rows=[{'label': 'Terraria', 'n': 15, 'per': 15, 'fill': 15, 'value': 15, 'unit': ' years old', 'at': ['f', -.9], 'dur': 1.6}]),
 D('seventy', ['co02'], 'tr_mine', cues={'n': 'seventy'}, to=70, unit='M', top='Copies sold', runAt=['n', -.5], dur=1.5, sub='Re-Logic, May 2026'),
 D('split', ['co03'], 'tr_ore', cues={'a': 'Thirty-nine', 'b': 'Nineteen', 'c': 'Ten point'}, unit='M', top='70 million copies', max=39.6,
   items=[{'label': 'PC', 'v': 39.6, 'c': 'gold', 'at': ['a', -.2]}, {'label': 'Mobile', 'v': 19.7, 'c': 'silver', 'at': ['b', -.2]}, {'label': 'Console', 'v': 10.7, 'c': 'copper', 'at': ['c', -.2]}]),
 D('reviews', ['co04'], 'tr_hearts', cues={'m': 'more than a million', 'n': 'ninety-seven'}, top='More than 1,000,000 reviews on Steam', night=.2,
   rows=[{'label': 'Recommend it', 'n': 20, 'fill': 19.4, 'value': 97, 'unit': '%', 'at': ['n', -.5], 'dur': 1.5}]),
 D('finished', ['co05', 'co06', 'co07'], 'tr_tip', cues={'a': 'finished', 'b': 'final major', 'c': 'still adding'}, gaps=[.35, .35], name='Terraria', icon='block', night=.6,
   lines=[{'t': '2012: declared finished', 'at': ['a', -.3]}, {'t': '2020: "the final major update"', 'at': ['b', -.4]}, {'t': '2026: still being added to', 'c': GRN, 'at': ['c', -.2]}]),
 P('room', ['co08'], 'indiana2', label='Indiana', sub='One programmer, in his living room', cues={'one': 'one programmer'}, subAt=['one', 0]),
 FT('never', ['co09'], 'y_launch@202', label='It was never supposed to come out when it did', ls=52, fallback='s_12', back='u13_004'),
 P('title', ['co10'], 't14_002', label='The entire story', cues={'s': 'entire story'}, labAt=['s', -.1], pre=.5, post=1.0, zoom=[1.0, 1.06]),
 D('tease', ['co11'], 'tr_craft', cues={'f': 'fan game'}, top='It starts with', ings=[{'icon': 'pad', 'label': 'A fan game\nabout Mario', 'at': ['f', -.2]}], res={'icon': 'block', 'label': '?', 'at': ['f', 1.3]}, post=1.0),
]
P1 = era(1) + [
 CP(1, 'The Living Room', 'Who builds a whole world alone?', 'u12_004'),
 P('indiana', ['p1_01'], 'indiana3', label='New Albany, Indiana', sub='Floyd County, home of Re-Logic', pre=.4),
 D('smbx', ['p1_02', 'p1_03'], 'tr_tip', cues={'a': 'lead developer', 'f': 'fan-made', 't': 'later tested'}, name='Super Mario Bros. X', nc='#ff6b6b', icon='pad', dusk=.5,
   lines=[{'t': 'A fan-made Mario game for the PC', 'at': ['f', -.2]}, {'t': 'Led by the future creator of Terraria', 'at': ['a', .2]}, {'t': 'Some of its team later tested Terraria', 'c': YEL, 'at': ['t', -.3]}]),
 D('start', ['p1_04'], 'tr_create', cues={'j': 'January', 'g': 'a game of his own'}, name='A game of his own', nameAt=['g', -.5], nameDur=1.0, fields=[{'label': 'Started', 'v': 'January 2011', 'at': ['j', -.1]}], sizes=['Small', 'Medium', 'Large']),
 D('xna', ['p1_05'], 'tr_tip', cues={'x': 'X N A', 'h': 'hobbyists'}, name='XNA', icon='gear', nc='#6fd6e8', lines=[{'t': 'A Microsoft toolkit for making games', 'at': ['x', -.6]}, {'t': 'Used by hobbyists for small Xbox games', 'at': ['h', -.2]}]),
 P('living', ['p1_06'], 'u13_011', still=True, label='The office: a living room', sub='Testers, designers and volunteers worked remotely', cues={'r': 'remotely'}, subAt=['r', -.4]),
 D('made', ['p1_07', 'p1_08'], 'tr_craft', cues={'c': 'code', 'a': 'artwork', 'm': 'music'}, top='Crafting',
   ings=[{'icon': 'pc', 'label': 'Code', 'at': ['c', -.2]}, {'icon': 'gem', 'label': 'Artwork', 'at': ['a', -.2]}, {'icon': 'note', 'label': 'Music', 'at': ['m', -.2]}], res={'icon': 'chest', 'label': 'Terraria', 'at': ['m', 2.2]}),
 cap('relogic', ['p1_09'], 'c_relogic', 're-logic.com, November 2026', bg='t13_057'),
 FT('side', ['p1_10'], 'y_launch@4', label='A world seen from the side', sub='Made of small square tiles', cues={'s': 'small square'}, subAt=['s', -.2], fallback='t145_001', back='u13_085'),
 D('random', ['p1_11'], 'tr_maps', cues={'n': 'No two'}, rolls=[['n', -.3], ['n', 1.2]], top='World generation', label='Every world is generated at random', labAt=.5, sub='No two players start in the same place', subAt=['n', 0]),
 D('layers', ['p1_12'], 'tr_dig', cues={'s': 'surface', 'c': 'caves', 'v': 'caverns', 'u': 'underworld'}, W={'cav': 20, 'under': 33}, hold=.6, post=1.3,
   items=[{'label': 'Surface', 'at': ['s', -.1]}, {'label': 'Caves', 'at': ['c', .1]}, {'label': 'Caverns', 'at': ['v', .3]}, {'label': 'Underworld', 'c': '#ff9a4a', 'at': ['u', .4]}]),
 D('craft', ['p1_13'], 'tr_hotbar', cues={'t': 'Tools', 'w': 'weapons', 'a': 'armour', 'h': 'a house'}, top='Everything you dig out can be crafted',
   items=[{'icon': 'pick', 'label': 'Tools', 'at': ['t', -.1]}, {'icon': 'sword', 'label': 'Weapons', 'at': ['w', -.1]}, {'icon': 'shield', 'label': 'Armour', 'at': ['a', -.1]}, {'icon': 'house', 'label': 'A house', 'at': ['h', -.1]}]),
 FT('night', ['p1_14'], 'y_launch@228', label='When night fell, the world came for you', ls=54, fallback='s_14', back='u13_058'),
 B('notch', ['p1_15'], pre=.2, post=.8, flat=True, cues={'m': 'the man who'}, els=[ph('t12_003', 0, label='Compared with Minecraft from the start', ls=52, b=1.0, sat=1.0, vig=.4, out=['m', -.2])] +
   ([Z('zveil', at=['m', -.3], o=.55), ph('t12_003', ['m', -.3], b=.3, sat=.8), Z('zwho', name='Markus Persson', role='Creator of Minecraft\nPhoto: Official GDC, 2011 · CC BY 2.0', at=['m', -.2], photo='p_persson', pos='50% 18%', pw=460, ph=520, tw=820, quote='Tweeted about Terraria early in its development', qs=44)] if have('p_persson')
    else [Z('tr_tip', at=['m', -.2], clear=True, name='Minecraft', icon='block', lines=[{'t': 'Its creator tweeted about Terraria', 'at': ['m', .3]}, {'t': 'Early in development', 'at': ['m', 1.6]}])])),
 B('beta', ['p1_16', 'p1_17'], pre=.2, post=1.4, gaps=[.5], flat=True, cues={'s': 'spring', 'c': 'closed group', 'o': 'got out'},
   bg=BGV('v:t12@2', need=12, b=.85, sat=1.0), els=[Z('tr_chat', at=0, clear=True, lines=[{'t': 'Spring 2011', 'c': YEL, 'at': ['s', -.2]}, {'t': 'A closed group of testers is playing a beta', 'at': ['c', -.2]}], out=['o', -.9]), Z('tr_slain', clear=True, at=['o', -.8], text='The beta got out', s=150)]),
]
P2 = era(1) + [
 CP(2, 'The Leak', 'What do you do when your game escapes?', 'u13_085'),
 D('leak', ['p2_01'], 'tr_tip', cues={'l': 'leaked'}, name='Terraria: closed playtest build', nc='#ff6b6b', icon='chest', night=.8, ns=70, lines=[{'t': 'For testers only', 'at': .5}, {'t': 'Leaked to the public', 'c': RED, 'at': ['l', -.1]}]),
 D('forward', ['p2_02'], 'tr_create', cues={'b': 'brought'}, name='Terraria', nameAt=.3, nameDur=.6, fields=[{'label': 'Release', 'v': 'Brought forward', 'at': ['b', -.1]}], night=.5),
 cap('launch', ['p2_03'], 'c_steam11', 'Steam store page, archived May 2011', bg='t12_002'),
 DV('four', ['p2_04'], 'y_launch@52', 'tr_sky', cues={'f': 'about four'}, days=4, per=.55, dayWord='Month', runAt=['f', -1.2], label='In development for about four months'),
 D('day1', ['p2_05'], 'tr_mine', cues={'n': 'fifty thousand'}, to=50000, top='The first day', runAt=['n', -.6], dur=1.5, sub='copies sold', note='More than', ore='copper', seed=9),
 D('no1', ['p2_06'], 'tr_hotbar', cues={'n': 'number one', 's': 'six days'}, top='Steam top sellers', all=False, foot='Number one for at least its first six days', footAt=['s', -.2],
   items=[{'icon': 'star', 'label': 'No. 1', 'sub': f'Day {i + 1}', 'at': ['n', i * .55]} for i in range(6)]),
 D('nine', ['p2_07'], 'tr_sky', cues={'n': 'nine days', 't': 'two hundred'}, days=9, per=.42, runAt=['n', -.6], to=200000, label='copies sold', sub='Announced by Re-Logic, May 2011'),
 D('ride', ['p2_08'], 'tr_chat', cues={'a': 'It has been', 'b': 'All of your'}, night=.15, sun=.5, veil=.35, post=1.2,
   lines=[{'t': '"It\'s been such an exciting ride here."', 'at': ['a', 0], 'type': 2.2}, {'t': '"All of your suggestions have helped make\nTerraria the game it is today."', 'at': ['b', 0], 'type': 3.4}, {'t': 'Re-Logic, to its players, May 2011', 'c': YEL, 's': 40, 'at': ['b', 3.6], 'type': 0}]),
 D('month', ['p2_09'], 'tr_mine', cues={'n': 'four hundred'}, to=432000, top='After one month', runAt=['n', -.5], dur=1.7, sub='copies sold', ore='silver', seed=12),
 B('guinness', ['p2_10'], pre=.25, post=.9, flat=True, cues={'f': 'fastest'}, bg=BG(nxt(), b=.5, sat=.9), els=[zc('c_guinness', .1, w=1500, top=130, crop=210, dy=-190, cap='guinnessworldrecords.com'), Z('tr_slain', clear=True, veil=0, at=['f', 1.6], text='Terraria', col='#6fe06a', s=150)]),
 D('press', ['p2_11'], 'tr_chat', cues={'w': 'two D'}, bg=pic('pax', 't12_009'), lines=[{'t': '"2D word-of-mouth hit"', 's': 96, 'at': ['w', -.3], 'type': 1.2}, {'t': 'Gamasutra headline, 25 May 2011', 'c': YEL, 's': 40, 'at': ['w', 1.4], 'type': 0}], bottom=380),
 D('scores', ['p2_11b'], 'tr_hearts', cues={'m': 'eighty-three', 'i': 'I G N'}, top='The reviews', per=10, s=74,
   rows=[{'label': 'Metacritic, PC version', 'n': 10, 'fill': 8.3, 'value': 83, 'at': ['m', -.4]}, {'label': 'IGN', 'icon': 'star', 'n': 10, 'fill': 9, 'value': '9 / 10', 'at': ['i', 0]}]),
 FT('best', ['p2_11c'], 'y_launch@178', label='Best indie games of 2011', sub="Gamasutra's end of year list", cues={'l': 'its list'}, labAt=['l', -.4], fallback='t12_010', back='u13_084'),
 D('updates', ['p2_12', 'p2_13', 'p2_14'], 'tr_hotbar', cues={'p': 'potions', 'v': 'version one', 'e': 'new enemies', 'b': 'new bosses', 'c': 'new characters', 'l': 'better lighting', 'r': 'rebuilt'}, gaps=[.35, .35], top='The game kept changing',
   items=[{'icon': 'potion', 'label': 'Potions', 'sub': 'June 2011', 'at': ['p', -.2]}, {'icon': 'book', 'label': 'Version 1.1', 'sub': '1 December 2011', 'at': ['v', -.2]}, {'icon': 'sword', 'label': 'New enemies', 'at': ['e', -.1]}, {'icon': 'heart', 'label': 'New bosses', 'at': ['b', -.1]},
          {'icon': 'house', 'label': 'New characters for your town', 'ls': 70, 'at': ['c', -.1]}, {'icon': 'torch', 'label': 'Better lighting', 'at': ['l', -.1]}, {'icon': 'globe', 'label': 'A rebuilt world generator', 'ls': 70, 'at': ['r', -.1]}]),
 D('wall', ['p2_15'], 'tr_boss', cues={'w': 'Wall of Flesh', 'b': 'Beating', 'h': 'harder'}, name='Wall of Flesh', max=100, **{'from': 100}, unit='%', steps=[{'at': ['b', -.1], 'to': 0, 'dur': 1.3}], top='A new boss, in version 1.1', dead='The whole world gets harder', deadAt=['h', -1.2]),
 P('xmas', ['p2_16'], 's_18', label='December 2011', sub='A Christmas update, with snowmen'),
 D('seven', ['p2_17'], 'tr_hearts', cues={'s': 'seven months'}, top='December 2011', rows=[{'label': 'Terraria is', 'n': 12, 'per': 12, 'fill': 6.5, 'value': 'not yet 7 months old', 'at': ['s', -.8], 'dur': 1.4}], note='One heart, one month'),
 D('stopped', ['p2_18'], 'tr_slain', cues={'s': 'stopped'}, text='Less than three months later,\nit stopped.', s=110, at=.2, post=1.4),
]
P3 = era(1) + [
 CP(3, 'Time to Move On', 'Why stop a game after nine months?', 'u12_039'),
 cap('post', ['p3_01', 'p3_02'], 'c_fellow', 'terrariaonline.com, 21 February 2012, archived', gaps=[.4]),
 cap('moveon', ['p3_03'], 'c_pcg_moveon', 'PC Gamer, February 2012, archived', top=140, crop=440, w=1600, post=1.2),
 D('last', ['p3_04'], 'tr_boss', cues={'o': 'one last', 'a': 'After that'}, name='New content for Terraria', max=100, **{'from': 100}, unit='%', steps=[{'at': ['a', -.2], 'to': 0, 'dur': 1.2}], top='One last patch, to fix bugs', dead='No more content', deadAt=['a', 1.0], post=1.2),
 D('family', ['p3_05'], 'tr_hearts', cues={'f': 'his family', 's': 'a son'}, top='Reason one', rows=[{'label': 'His family', 'n': 4, 'per': 4, 'fill': 4, 's': 130, 'at': ['f', -.3], 'dur': 2.6}], note='A son on the way', noteAt=['s', -.2]),
 D('next', ['p3_06'], 'tr_chat', cues={'i': 'I have learned'}, night=.4, dusk=.5, s=54, post=1.3,
   lines=[{'t': 'Reason two: the next game', 'c': YEL, 'at': .2, 'type': .8}, {'t': '"I have learned a lot from working on Terraria and plan on using what I\'ve learned, building upon it, and moving forward with another, even better project."', 'at': ['i', 0], 'type': 8.5},
          {'t': "Terraria's creator, February 2012", 'c': YEL, 's': 40, 'at': ['i', 9.4], 'type': 0}]),
 D('end', ['p3_07'], 'tr_slain', cues={'e': 'The end of'}, text='The End of Terraria', s=150, col='#fff', at=['e', -.3], lead='A week later, one gaming magazine ran a feature', sub='Headline, CGMagazine, 1 March 2012', veil=.6),
 D('ninem', ['p3_08'], 'tr_hearts', top='February 2012', rows=[{'label': 'Terraria is', 'n': 12, 'per': 12, 'fill': 9, 'value': '9 months old', 'at': .3, 'dur': 1.3}], note='One heart, one month'),
 FT('c505', ['p3_09'], 'y_cont@70', label='September 2012', sub='505 Games announces Terraria for consoles', cues={'s': 'September'}, labAt=['s', -.3], fallback='s_13', back='u13_012'),
 DV('engine', ['p3_10'], 'y_con@24', 'tr_craft', cues={'d': 'Dutch', 'e': 'Engine'}, top='The console ports', ings=[{'icon': 'pc', 'label': 'Terraria\non PC', 'at': .3}, {'icon': 'gear', 'label': 'Engine Software\nNetherlands', 'at': ['d', -.2]}], res={'icon': 'pad', 'label': 'Terraria\non consoles', 'at': ['e', .9]}),
 D('return', ['p3_11'], 'tr_sky', cues={'j': 'January', 't': 'Two days'}, days=2, per=1.0, runAt=['t', -.4], top='January 2013: a hint that he might return', label='An update is confirmed', sub='Two days later', subAt=['t', 0], W={'seed': 6}),
 FT('ask', ['p3_12'], 'y_launch@198', label='He asked the community what they wanted in it', ls=50, fallback='t12_008', back='u13_087'),
 D('first', ['p3_13'], 'tr_dig', top='The first ending: less than a year', sp=8, W={'seed': 5}, post=1.5, items=[{'label': 'Feb 2012', 'sub': 'Development ends', 'at': .5}, {'label': 'Sep 2012', 'sub': 'Consoles announced', 'at': 1.8}, {'label': 'Jan 2013', 'sub': 'Development resumes', 'c': '#6fe06a', 'at': 3.1}]),
]
PLAT = [{'icon': 'pad', 'label': 'PlayStation 3', 'sub': 'March 2013', 'at': .15}, {'icon': 'pad', 'tint': '#4caf3a', 'label': 'Xbox 360', 'sub': 'March 2013', 'at': .2}, {'icon': 'phone', 'label': 'iPhone', 'sub': 'August 2013', 'at': .25}, {'icon': 'phone', 'tint': '#4caf3a', 'label': 'Android', 'sub': 'September 2013', 'at': .3}]
P4 = era(2) + [
 CP(4, 'Everywhere', 'How far can a living-room game travel?', 'u13_037'),
 P('ps3', ['p4_01'], 'ps3', label='PlayStation 3', sub='26 March 2013, North America', cues={'p': 'PlayStation'}, labAt=['p', -.3], b=.92),
 P('x360', ['p4_02'], pic('x360', 't12_026'), label='Xbox 360', sub='27 March 2013, through Xbox Live Arcade', b=.92),
 D('coop', ['p4_03'], 'tr_tip', bg=['x360c', 'v:y_con@46'], cues={'s': 'share one', 'o': 'one sofa'}, name='Console edition', icon='pad', nc='#6fd6e8', lines=[{'t': 'Something the PC game did not have', 'at': .6}, {'t': 'Players share one screen', 'c': YEL, 'at': ['s', -.2]}]),
 D('mobile', ['p4_04'], 'tr_craft', bg='ipad', cues={'f': 'Five Oh', 'c': 'Code Glue', 'm': 'mobile version'}, top='May 2013', ings=[{'icon': 'coin', 'label': '505 Games', 'at': ['f', -.2]}, {'icon': 'gear', 'label': 'Codeglue\nNetherlands', 'at': ['c', -.4]}], res={'icon': 'phone', 'label': 'Terraria\non mobile', 'at': ['c', .7]}),
 D('phones', ['p4_05', 'p4_05b'], 'tr_hotbar', bg='galaxy', cues={'i': 'iPhone', 'a': 'Android', 'w': 'Windows Phone'}, gaps=[.4], top='Mobile', s=170,
   items=[{'icon': 'phone', 'label': 'iPhone', 'sub': '29 August 2013', 'at': ['i', -.2]}, {'icon': 'phone', 'tint': '#4caf3a', 'label': 'Android', 'sub': '13 September 2013', 'at': ['a', -.2]}, {'icon': 'phone', 'tint': '#a05bd6', 'label': 'Windows Phone', 'sub': 'September 2014', 'at': ['w', -.3]}]),
 P('v12', ['p4_06'], 't12_039', label='Version 1.2', sub='October 2013', cues={'v': 'Version one'}, labAt=['v', -.3], zoom=[1.0, 1.05], b=1.0),
 D('two', ['p4_07'], 'tr_create', cues={'s': 'sequel', 't': 'Terraria two'}, name='Terraria 2', nameAt=['t', -.3], nameDur=.7, night=.7, foot='Hinted at in October 2013', post=1.1),
 D('more', ['p4_08'], 'tr_hotbar', bg=['xone', 'v:y_vita@26'], cues={'v': 'Vita', 'p': 'PlayStation 4', 'x': 'Xbox One'}, top='Platforms',
   items=PLAT + [{'icon': 'pad', 'tint': '#4a7dff', 'label': 'PlayStation Vita', 'sub': 'December 2013', 'at': ['v', -.4]}, {'icon': 'pad', 'tint': '#a05bd6', 'label': 'PlayStation 4', 'sub': 'November 2014', 'at': ['p', -.2]}, {'icon': 'pad', 'tint': '#f2c230', 'label': 'Xbox One', 'sub': 'November 2014', 'at': ['x', -.2]}]),
 P('c12', ['p4_08b'], 'ps4', label='2014', sub='Version 1.2 reaches consoles and mobile', b=.92),
 D('japan', ['p4_09'], 'tr_tip', bg=['ps3b', 'v:y_vita@14'], cues={'s': 'Spike'}, name='Japan', icon='flag', nc='#ff6b6b', lines=[{'t': 'Localised by Spike Chunsoft', 'at': ['s', -.2]}]),
 B('nin', ['p4_10'], pre=.2, post=.7, flat=True, cues={'w': 'the Wii', 's': 'in June'},
   els=[ph(pic('n3ds', 'vita'), 0, label='Nintendo 3DS' if have('n3ds') else 'Handhelds', sub='December 2015' if have('n3ds') else 'PlayStation Vita, then Nintendo 3DS', b=.92, sat=1.0, vig=.4, out=['w', -.1])] +
        ([ph('wiiu', ['w', -.2], label='Wii U', sub='June 2016', b=.92, sat=1.0, vig=.4, out=['s', -.1])] if have('wiiu') else []) + [ph('switch', ['s', -.2], label='Nintendo Switch', sub='27 June 2019', b=.92, sat=1.0, vig=.4)]),
 D('mac', ['p4_11'], 'tr_hotbar', bg=pic('deck', nxt()), cues={'m': 'Mac', 'l': 'Linux'}, top='The PC version', s=170, items=[{'icon': 'pc', 'label': 'Windows', 'sub': 'May 2011', 'at': .3}, {'icon': 'pc', 'tint': '#a05bd6', 'label': 'Mac', 'sub': '12 August 2015', 'at': ['m', -.2]}, {'icon': 'pc', 'tint': '#f2c230', 'label': 'Linux', 'sub': '12 August 2015', 'at': ['l', -.2]}]),
 D('fouryr', ['p4_12'], 'tr_dig', cues={'r': 'reached'}, top='From a living room to almost every screen', sp=7, W={'seed': 9}, post=1.4,
   items=[{'label': '2011', 'sub': 'Windows', 'at': .4}, {'label': '2013', 'sub': 'PlayStation 3, Xbox 360, phones, Vita', 'at': 1.7}, {'label': '2014', 'sub': 'PlayStation 4, Xbox One', 'at': 3.0}, {'label': '2015', 'sub': 'Mac, Linux, Nintendo 3DS', 'at': 4.3}]),
 D('piracy', ['p4_13'], 'tr_tip', bg='v:pp@30', cues={'p': 'published', 'x': 'Pixel'}, name='Pixel Piracy', icon='flag', nc='#6fd6e8', over='Re-Logic starts to behave like a studio', lines=[{'t': "Another team's game", 'at': ['p', -.6]}, {'t': 'Published by Re-Logic, 2014', 'c': YEL, 'at': ['x', -.3]}]),
 P('second', ['p4_14'], 's_15', label='Next: a second Terraria', cues={'s': 'A second'}, labAt=['s', -.3], post=1.2),
]
P5 = era(2) + [
 CP(5, 'Otherworld', 'What happens when someone else builds it?', 'u13_064'),
 DV('ow', ['p5_01'], 'y_ow@20', 'tr_create', cues={'f': 'February', 'o': 'Terraria: Otherworld'}, name='Terraria: Otherworld', nameAt=['o', -.3], nameDur=1.1, fields=[{'label': 'Announced', 'v': 'February 2015', 'at': ['f', -.2]}], night=.9),
 DV('spin', ['p5_02'], 'y_ow@42', 'tr_tip', cues={'s': 'spin-off', 'd': 'another dimension', 'p': 'announced for PC'}, name='Terraria: Otherworld', nc='#c79aff', icon='gem', night=.9, ns=74,
   lines=[{'t': 'Not the sequel: a spin-off', 'at': ['s', -.3]}, {'t': 'Another dimension of the same universe', 'at': ['d', -.2]}, {'t': 'Announced for PC', 'at': ['p', -.2]}]),
 DV('engine2', ['p5_03'], 'y_ow@60', 'tr_craft', cues={'e': 'Engine', 'c': 'console ports'}, top='Not built alone', night=.8, ings=[{'icon': 'block', 'label': 'Re-Logic', 'at': .3}, {'icon': 'gear', 'label': 'Engine Software', 'at': ['e', -.2]}], res={'icon': 'gem', 'label': 'Otherworld', 'at': ['e', 1.1]}, note='The studio behind the console ports', noteAt=['c', -.5]),
 P('v13', ['p5_04'], 't13_061', label='Version 1.3', sub='30 June 2015', cues={'v': 'version one'}, labAt=['v', -.6], zoom=[1.0, 1.05], b=1.0),
 D('v13f', ['p5_05'], 'tr_hotbar', cues={'b': 'new biomes', 'e': 'new events', 'x': 'expert', 'i': 'invite'}, top='New in version 1.3', s=150,
   items=[{'icon': 'globe', 'label': 'New biomes', 'at': ['b', -.1]}, {'icon': 'star', 'label': 'New events', 'at': ['e', -.1]}, {'icon': 'sword', 'label': 'Expert mode', 'at': ['x', -.2]}, {'icon': 'heart', 'label': 'Invite friends through Steam', 'ls': 70, 'at': ['i', -.2]}]),
 D('moon', ['p5_06'], 'tr_boss', bg='u14_034', cues={'m': 'Moon Lord'}, name='Moon Lord', max=100, unit='%', steps=[{'at': ['m', -.5], 'to': 100, 'dur': 1.4}], top='A final boss', sub='Added in version 1.3', col='#3fcfb0', post=1.0),
 D('twenty', ['p5_07'], 'tr_mine', cues={'n': 'twenty million'}, to=20, unit='M', top='February 2017', runAt=['n', -.6], dur=1.4, sub='copies sold', note='More than', seed=14),
 D('restart', ['p5_08'], 'tr_boss', cues={'r': 'restarted'}, name='Terraria: Otherworld', max=100, **{'from': 45}, unit='%', steps=[{'at': ['r', -.3], 'to': 0, 'dur': 1.1}], top='2016', sub='Development is restarted', subAt=['r', .3], col='#a05bd6', night=.95),
 D('pipe', ['p5_09'], 'tr_craft', cues={'e': 'Engine', 'p': 'Pipeworks', 't': 'took over'}, top='April 2017', night=.8, ings=[{'icon': 'block', 'label': 'Re-Logic', 'at': .3}, {'icon': 'gear', 'tint': '#e8862a', 'label': 'Pipeworks', 'at': ['p', -.2]}], res={'icon': 'gem', 'label': 'Otherworld', 'at': ['t', 0]}, note='Engine Software is taken off the project', noteAt=['e', .2]),
 P('pipe13', ['p5_09b'], 'xone', label='February 2018', sub='Version 1.3 reaches consoles, by Pipeworks', cues={'f': 'February'}, labAt=['f', -1.2], b=.92),
 cap('cancel', ['p5_10'], 'c_pcg_ow', 'PC Gamer, April 2018, archived', top=280, crop=380, w=1600, post=1.3),
 D('why', ['p5_11'], 'tr_dig', cues={'a': 'announced', 'f': 'far behind', 'q': 'quality'}, top='Terraria: Otherworld', sp=6, night=.8, W={'seed': 12}, post=1.2,
   items=[{'label': '2015', 'sub': 'Announced', 'at': ['a', -.2]}, {'label': '2016', 'sub': 'Restarted', 'at': ['a', 1.2]}, {'label': '2017', 'sub': 'A new studio. Far behind schedule', 'at': ['f', -.1]}, {'label': '2018', 'sub': 'Cancelled: not the quality the team wanted', 'c': '#ff6b6b', 'at': ['q', -.4]}]),
 D('lesson', ['p5_12', 'p5_13'], 'tr_chat', cues={'o': 'Outsourcing', 'n': 'was not', 's': 'own staff'}, gaps=[.4], night=.6, dusk=.3,
   lines=[{'t': 'Outsourcing the core of a game', 'at': ['o', -.1]}, {'t': '"was not the way to go"', 'c': YEL, 's': 84, 'at': ['n', -.1]}, {'t': "From now on: Re-Logic's own staff", 'at': ['s', -.5]}, {'t': 'Re-Logic, April 2018', 'c': YEL, 's': 40, 'at': ['s', 1.4], 'type': 0}]),
 D('pcg', ['p5_13b'], 'tr_hearts', cues={'a': 'seventy-nine', 'b': 'eighty-three'}, top='PC Gamer reviews Terraria twice', per=10, s=74,
   rows=[{'label': '2011', 'n': 10, 'fill': 7.9, 'value': 79, 'at': ['a', -1.6]}, {'label': '2018', 'n': 10, 'fill': 8.3, 'value': 83, 'at': ['b', -.5]}]),
 DV('music', ['p5_14'], 'y_ow@74', 'tr_tip', cues={'m': 'music', 'h': 'hidden'}, name='The Otherworld soundtrack', nc='#c79aff', icon='note', ns=70, night=.5, lines=[{'t': 'Two years later, in 2020', 'at': ['m', -.6]}, {'t': 'Hidden inside Terraria itself', 'c': YEL, 'at': ['h', -.2]}]),
 D('epic', ['p5_15'], 'tr_coins', cues={'e': 'exclusive', 'n': 'never', 'm': 'any amount'}, label='2019: other studios sign exclusive store deals', to=0, hideNum=True, runAt=['e', -.2], dur=1.6, sub="Re-Logic's vice president: never, for any amount of money", subAt=['n', -.3],
   stacks=[{'c': 'copper', 'n': 9}, {'c': 'silver', 'n': 13}, {'c': 'gold', 'n': 17}, {'c': 'plat', 'n': 12}]),
 P('one', ['p5_16'], 't14_012', label='Still only one Terraria', cues={'b': 'biggest day'}, sub='And about to have its biggest day', subAt=['b', -.8], post=1.2),
]
P6 = era(3) + [
 CP(6, "Journey's End", 'What does a final update look like?', 'u14_018'),
 D('thirty', ['p6_01', 'p6_02'], 'tr_mine', cues={'n': 'Thirty point'}, gaps=[.3], to=30.3, dec=1, unit='M', top='1 April 2020', runAt=['n', -.5], dur=1.6, sub='copies sold, on every platform combined', seed=21),
 D('split20', ['p6_03'], 'tr_ore', cues={'a': 'Fourteen', 'b': 'Eight point', 'c': 'Seven point'}, unit='M', top='30.3 million copies', seed=17,
   items=[{'label': 'PC', 'v': 14, 'dec': 0, 'c': 'gold', 'at': ['a', -.2]}, {'label': 'Mobile', 'v': 8.7, 'c': 'silver', 'at': ['b', -.2]}, {'label': 'Console', 'v': 7.6, 'c': 'copper', 'at': ['c', -.2]}]),
 D('nineyr', ['p6_04'], 'tr_hearts', cues={'n': 'turned nine'}, top='16 May 2020', rows=[{'label': 'Terraria', 'n': 9, 'per': 9, 'fill': 9, 'value': 9, 'unit': ' years old', 's': 110, 'at': ['n', -1.2], 'dur': 1.5}]),
 P('je', ['p6_05'], 't14_028', label='Version 1.4', sub="Journey's End, 16 May 2020", cues={'v': 'version one'}, labAt=['v', -.3], zoom=[1.0, 1.05], b=1.0),
 D('fourth', ['p6_06'], 'tr_hotbar', cues={'f': 'fourth', 'l': 'final'}, top='The major updates', s=170, foot='Described as the fourth, and final', footAt=['l', -.3],
   items=[{'icon': 'book', 'label': '1.1', 'sub': '2011', 'at': .2}, {'icon': 'book', 'tint': '#4caf3a', 'label': '1.2', 'sub': '2013', 'at': .5}, {'icon': 'book', 'tint': '#a05bd6', 'label': '1.3', 'sub': '2015', 'at': .8}, {'icon': 'book', 'tint': '#f2c230', 'label': "1.4: Journey's End", 'sub': '2020', 'at': ['f', -.2]}]),
 D('modes', ['p6_07', 'p6_08'], 'tr_create', cues={'m': 'Master mode', 'j': 'Journey mode'}, gaps=[.4], name="Journey's End", nameAt=.3, nameDur=.8, sizes=['Small', 'Medium', 'Large'],
   modes=[{'label': 'Journey', 'at': ['j', -.1]}, {'label': 'Classic', 'on': True}, {'label': 'Expert', 'on': True}, {'label': 'Master', 'at': ['m', -.1]}], foot='Two new ways to play', sun=.5),
 D('tmod', ['p6_09'], 'tr_tip', bg='v:tmod@0', cues={'t': 'the tool', 'o': 'official'}, name='tModLoader', icon='gear', nc='#6fe06a', lines=[{'t': "Runs players' own mods", 'at': ['t', -.2]}, {'t': 'Now official: a free add-on on Steam', 'c': YEL, 'at': ['o', -.3]}]),
 P('lock', ['p6_10'], 't14_027', label='Spring 2020', sub='The players came back', cues={'p': 'people came'}, subAt=['p', -.2]),
 D('peak', ['p6_11', 'p6_12'], 'tr_boss', cues={'n': 'four hundred', 'h': 'highest', 's': 'Six years'}, gaps=[.5], name='Playing at the same moment, on Steam', max=489886, steps=[{'at': ['n', -.4], 'to': 489886, 'dur': 3.0}], big=True, top='16 May 2020', col='#6fe06a',
   sub='The record. Six years later, it still stands.', subAt=['h', -.2], night=.3, post=1.2),
 D('rank', ['p6_13'], 'tr_hotbar', cues={'f': 'fourth most'}, top='Most played games on Steam', s=170, items=[{'icon': 'gem', 'tint': '#9aa0a8', 'label': '1st', 'at': .2}, {'icon': 'gem', 'tint': '#9aa0a8', 'label': '2nd', 'at': .45}, {'icon': 'gem', 'tint': '#9aa0a8', 'label': '3rd', 'at': .7}, {'icon': 'block', 'label': '4th: Terraria', 'sub': 'A nine-year-old game', 'at': ['f', -.2]}]),
 D('t35', ['p6_14'], 'tr_mine', cues={'n': 'thirty-five'}, to=35, unit='M', top='By the end of 2020', runAt=['n', -.5], dur=1.4, sub='copies sold', seed=25),
 D('split21', ['p6_15'], 'tr_ore', cues={'a': 'Seventeen', 'b': 'Nine point', 'c': 'Eight and'}, unit='M', top='35 million copies', seed=23,
   items=[{'label': 'PC', 'v': 17.2, 'c': 'gold', 'at': ['a', -.2]}, {'label': 'Mobile', 'v': 9.3, 'c': 'silver', 'at': ['b', -.2]}, {'label': 'Console', 'v': 8.5, 'c': 'copper', 'at': ['c', -.2]}]),
 D('five', ['p6_16'], 'tr_sky', cues={'n': 'Nearly'}, days=9, per=.36, dayWord='Month', runAt=['n', 0], to=5, **{'from': 5}, pre='Nearly ', unit='M', label='copies, in nine months', s=200),
 P('over', ['p6_17'], 's_19', label='The journey was supposed to be over', cues={'n': 'It was not'}, sub='It was not', subAt=['n', -.1], post=1.3),
]
P7 = era(3) + [
 CP(7, 'A Liability', 'What happens when Google locks you out?', 'u14_030'),
 P('stadia', ['p7_01'], pic('stadia', 'google'), label='Stadia', sub="Google's game streaming service", cues={'s': 'Stadia'}, labAt=['s', -.2], b=.9),
 D('yt', ['p7_02'], 'tr_chat', bg=pic('ythq', 'google2'), cues={'d': 'disabled', 'y': 'YouTube'}, night=.9, lines=[{'t': 'Late January 2021', 'c': YEL, 'at': .2, 'type': .7}, {'t': "Terraria's official YouTube account", 'at': ['y', -.6]}, {'t': 'Disabled', 'c': RED, 's': 100, 'at': ['d', -.2], 'type': .4}]),
 D('locked', ['p7_03', 'p7_04'], 'tr_hotbar', bg='googleplex', cues={'f': 'fifteen years', 'd': 'Google Drive', 't': 'thousands'}, gaps=[.4], top='Locked out of his own Google account', s=180, night=.9,
   items=[{'icon': 'book', 'label': '15 years of email', 'at': ['f', -.2]}, {'icon': 'chest', 'label': 'His files on Google Drive', 'ls': 76, 'at': ['d', -.6]}, {'icon': 'coin', 'label': 'Google Play purchases', 'sub': 'Thousands of dollars', 'ls': 76, 'at': ['t', -.2]}]),
 D('weeks', ['p7_05'], 'tr_sky', cues={'t': 'three weeks'}, days=21, per=.13, runAt=.3, label='Locked out', sub='For about three weeks', subAt=['t', -.2]),
 P('wrote', ['p7_06'], 'google', label='8 February 2021', sub='He writes to Google, in public', cues={'w': 'wrote'}, subAt=['w', -.2], b=.9),
 D('canc', ['p7_07'], 'tr_boss', bg='stadia2', cues={'c': 'cancelled', 'n': 'no longer'}, name='Terraria for Stadia', max=100, **{'from': 100}, unit='%', steps=[{'at': ['c', -.5], 'to': 0, 'dur': .9}], dead='Cancelled', deadAt=['c', .1], sub='No more support for any Google platform', subAt=['n', -.2], night=.95, post=1.0),
 D('liab', ['p7_08'], 'tr_slain', cues={'d': 'Doing'}, text='"Doing business with you\nis a liability."', s=112, col='#fff', at=['d', -.2], lead='He added one more line', sub="Terraria's creator, to Google, 8 February 2021", post=1.4),
 D('restored', ['p7_09'], 'tr_chat', cues={'r': 'reported', 'g': 'Google restored'}, night=.5, dusk=.5, lines=[{'t': 'Reported around the world', 'at': ['r', -.5]}, {'t': 'Google restores the accounts', 'c': GRN, 's': 84, 'at': ['g', -.1]}]),
 D('backon', ['p7_10'], 'tr_boss', bg='stadia', cues={'b': 'back on', 'h': 'hard work'}, name='Terraria for Stadia', max=100, unit='%', steps=[{'at': ['b', -.3], 'to': 100, 'dur': 1.3}], top='Later that month', sub='Back on, with credit to the Stadia team and 505 Games', subAt=['h', -.3], col='#6fe06a', night=.2),
 FT('out', ['p7_11'], 'y_stadia@68', label='18 March 2021', sub='Terraria comes out on Stadia'),
 D('shut', ['p7_12'], 'tr_boss', bg='stadia3', cues={'s': 'shutting down', 'c': 'closed'}, name='Google Stadia', max=100, **{'from': 100}, unit='%', steps=[{'at': ['s', -.3], 'to': 0, 'dur': 1.6}], top='September 2022', dead='Closed, January 2023', deadAt=['c', -.2], night=.95, post=1.2),
 P('outlived', ['p7_13'], 'u14_040', label='Terraria had outlived a platform', post=1.0),
 D('workshop', ['p7_14'], 'tr_hotbar', cues={'w': 'worlds', 'c': 'characters', 't': 'texture'}, top='Steam Workshop, March 2021', s=180, items=[{'icon': 'globe', 'label': 'Worlds', 'at': ['w', -.1]}, {'icon': 'shield', 'label': 'Characters', 'at': ['c', -.1]}, {'icon': 'gem', 'label': 'Texture packs', 'at': ['t', -.1]}]),
 D('starve', ['p7_15'], 'tr_craft', bg='v:y_dst@56', cues={'d': "Don't", 'e': 'Each one'}, top='November 2021', ings=[{'icon': 'block', 'label': 'Terraria', 'at': .3}, {'icon': 'torch', 'label': "Don't Starve\nTogether", 'at': ['d', -.2]}], res={'icon': 'chest', 'label': 'A crossover', 'at': ['d', 1.4]}, note='Each one appears inside the other', noteAt=['e', -.1], post=1.2),
]
P8 = era(4) + [
 CP(8, 'Labor of Love', 'How do you thank a million reviewers?', 'u145_020'),
 cap('awards', ['p8_01'], 'c_awards', 'store.steampowered.com, The Steam Awards 2021'),
 D('lol', ['p8_02', 'p8_03'], 'tr_slain', cues={'l': 'Labor of Love', 'w': 'Terraria won'}, gaps=[.5], text='Labor of Love', col='#ffe14d', s=170, at=['l', -.3], lead='A category for games still getting new content, years on', sub='Winner: Terraria', subAt=['w', -.1], night=.3, veil=.2, post=1.1),
 D('named', ['p8_04'], 'tr_create', bg='v:y_lol1@6', cues={'n': 'named'}, head='New Update', name='Labor of Love', nameAt=['n', -.2], nameDur=.9, foot='Named after the award'),
 D('million', ['p8_05'], 'tr_mine', cues={'n': 'one million'}, to=1000000, top='August 2022', runAt=['n', -.6], dur=1.7, sub='reviews on Steam', s=210, seed=31),
 D('posneg', ['p8_06'], 'tr_hearts', cues={'a': 'Nine hundred', 'b': 'About twenty'}, per=20, s=62, top='One million reviews',
   rows=[{'label': 'Positive', 'n': 20, 'fill': 19.6, 'value': 978000, 'at': ['a', -.2], 'dur': 1.8}, {'label': 'Not positive', 'icon': 'star', 'n': 20, 'fill': .4, 'value': 21000, 'pre': 'About ', 'at': ['b', -.2], 'dur': 1.0}]),
 cap('op', ['p8_07'], 'c_steam', 'Steam store page, November 2026'),
 FT('v144', ['p8_08'], 'y_lol1@0', label='Version 1.4.4: Labor of Love', sub='28 September 2022', cues={'v': 'version one'}, labAt=['v', -.3], fallback='s_17'),
 D('v145a', ['p8_09'], 'tr_chat', cues={'o': 'One point'}, night=.3, lines=[{'t': 'Announced before the end of 2022', 'at': .3}, {'t': 'Version 1.4.5', 'c': YEL, 's': 130, 'at': ['o', -.2], 'type': .6}]),
 P('year', ['p8_10'], 's_14', label='A year later', sub='September 2023'),
 D('fee', ['p8_11'], 'tr_tip', cues={'f': 'new fee', 'e': 'each time'}, name='The Unity Runtime Fee', icon='coin', nc='#ff6b6b', ns=74, night=.8, lines=[{'t': 'Announced September 2023', 'at': ['f', -.6]}, {'t': 'Charged each time a game is installed', 'c': RED, 'at': ['e', -.2]}]),
 D('nounity', ['p8_12'], 'tr_hotbar', cues={'n': 'does not', 'c': 'console', 'm': 'mobile'}, top='Where Terraria uses Unity', s=180, items=[{'icon': 'pc', 'label': 'PC: not at all', 'at': ['n', -.2]}, {'icon': 'pad', 'label': 'Console: a few parts', 'at': ['c', -.2]}, {'icon': 'phone', 'label': 'Mobile: a few parts', 'at': ['m', -.1]}]),
 D('condemn', ['p8_13'], 'tr_chat', cues={'u': 'unequivocally', 'h': 'underhanded'}, night=.85, s=58,
   lines=[{'t': 'Re-Logic: "We unequivocally condemn and reject"', 'at': ['u', -.3]}, {'t': '"the underhanded way they were rolled out"', 'c': YEL, 'at': ['h', -.5]}, {'t': 'Re-Logic statement, September 2023', 'c': YEL, 's': 40, 'at': ['h', 2.2], 'type': 0}]),
 D('gift', ['p8_14'], 'tr_coins', cues={'n': 'one hundred thousand', 'g': 'Godot'}, to=100000, label='Given to each of two open-source engines', runAt=['n', -.4], dur=1.5, sub='Godot and FNA', subAt=['g', -.2]),
 D('monthly', ['p8_15'], 'tr_sky', cues={'t': 'a thousand'}, days=6, per=.5, dayWord='Month', runAt=['t', -.2], label='$1,000 a month, to each', sub='From then on', W={'seed': 4}),
 D('fna', ['p8_16'], 'tr_chat', cues={'n': 'never'}, night=.2, sun=.6, lines=[{'t': '"Never received anything like this\nbefore in my career."', 's': 70, 'at': ['n', -.3], 'type': 2.2}, {'t': 'The developer of FNA', 'c': YEL, 's': 40, 'at': ['n', 2.4], 'type': 0}]),
 D('undeluxe', ['p8_16b'], 'tr_tip', cues={'f': 'first of April', 'j': 'joke'}, name='Terraria Undeluxe Edition', icon='bug', nc='#ff5ea8', ns=72, lines=[{'t': '1 April 2024', 'at': ['f', -.2]}, {'t': 'A joke version on Steam', 'at': ['j', -.2]}]),
 D('first2', ['p8_16c'], 'tr_create', cues={'v': 'version one', 'n': 'nicknamed'}, head='Load World', name='Version 1.1', nameAt=['v', -.2], nameDur=.7, fields=[{'label': 'From', 'v': 'December 2011', 'at': ['v', 1.0]}], foot='May 2024: "the First Final Update"', dusk=.6),
 D('t587', ['p8_17'], 'tr_mine', cues={'n': 'Fifty-eight'}, to=58.7, dec=1, unit='M', top='July 2024', runAt=['n', -.5], dur=1.6, sub='copies sold, in thirteen years', seed=37),
 D('pal', ['p8_19'], 'tr_craft', bg='v:pal@28', cues={'p': 'Pal World', 'c': 'collaboration'}, top='November 2024', ings=[{'icon': 'block', 'label': 'Terraria', 'at': .3}, {'icon': 'gem', 'tint': '#6fd6e8', 'label': 'Palworld', 'at': ['p', -.2]}], res={'icon': 'chest', 'label': 'A collaboration', 'ls': 54, 'at': ['c', -.2]}, post=1.2),
]
P9 = era(4) + [
 CP(9, 'Bigger and Boulder', 'Does Terraria ever end?', 'u145_034'),
 D('three', ['p9_01'], 'tr_sky', cues={'t': 'three years'}, days=3, per=.8, dayWord='Year', runAt=.4, label='Waiting for version 1.4.5', sub='More than three years', subAt=['t', -.3]),
 D('delay', ['p9_02'], 'tr_create', cues={'d': 'December', 'a': 'delayed'}, head='Next Update', name='1.4.5', nameAt=.2, nameDur=.5, fields=[{'label': 'Release', 'v': 'December 2025', 'at': ['d', -.2]}, {'label': 'Status', 'v': 'Delayed again', 'at': ['a', -.2]}], night=.6),
 P('bb', ['p9_03'], 't145_003', label='Version 1.4.5', sub='27 January 2026, on every platform', cues={'v': 'version one'}, labAt=['v', -.3], zoom=[1.0, 1.05], b=1.0),
 D('fifteen2', ['p9_04'], 'tr_dig', cues={'f': 'fifteen years'}, sp=10, W={'seed': 15}, post=1.2, items=[{'label': 'January 2011', 'sub': 'Work begins', 'at': .4}, {'label': 'January 2026', 'sub': 'Version 1.4.5: fifteen years, to the month', 'c': '#ffe14d', 'at': ['f', .4]}]),
 D('items', ['p9_05'], 'tr_inv', cues={'n': 'six hundred'}, to=650, unit='+', label='New items in 1.4.5', runAt=['n', -.5], dur=2.0, top='Inventory'),
 B('sky', ['p9_06'], pre=.2, post=.8, flat=True, cues={'s': 'It added'}, els=[vph('t145_007', 0, label='A rebuilt crafting menu', out=['s', -.1]), vph('t145_014', ['s', -.2], label='A Skyblock world', sub='You start on a small island in the sky')]),
 D('cross', ['p9_07'], 'tr_craft', bg='v:y_dc@32', cues={'d': 'Dead Cells', 'p': 'Pal World'}, top='Content from two other games', ings=[{'icon': 'sword', 'tint': '#e8862a', 'label': 'Dead Cells', 'at': ['d', -.2]}, {'icon': 'gem', 'tint': '#6fd6e8', 'label': 'Palworld', 'at': ['p', -.2]}], res={'icon': 'block', 'label': 'Terraria 1.4.5', 'ls': 54, 'at': ['p', .9]}),
 D('price', ['p9_07b'], 'tr_coins', cues={'n': 'nine dollars'}, to=9.99, dec=2, label='The price on Steam', runAt=['n', -.5], dur=1.0, sub='It had not moved', stacks=[{'c': 'copper', 'n': 9}, {'c': 'silver', 'n': 9}, {'c': 'gold', 'n': 9}]),
 D('fixes', ['p9_08'], 'tr_hotbar', cues={'c': 'combat', 'b': 'balance'}, top='April 2026: already working on', s=180, items=[{'icon': 'sword', 'label': 'Combat fixes', 'at': ['c', -.3]}, {'icon': 'shield', 'label': 'Balance', 'at': ['b', -.2]}]),
 P('anniv', ['p9_09'], 't145_026', label='16 May 2026', sub='The fifteenth anniversary', cues={'s': 'The sixteenth'}, labAt=['s', -.2]),
 D('long', ['p9_10'], 'tr_chat', cues={'f': 'Fifteen'}, night=.1, sun=.5, lines=[{'t': '"Fifteen Years?!\nThat is a long time indeed!"', 's': 84, 'at': ['f', -.2], 'type': 2.4}, {'t': 'Re-Logic, May 2026', 'c': YEL, 's': 40, 'at': ['f', 2.8], 'type': 0}], bottom=330),
 D('seventy2', ['p9_11'], 'tr_mine', cues={'n': 'Seventy'}, to=70, unit='M', top='Copies sold', runAt=['n', -.4], dur=1.4, sub='May 2026', seed=41),
 D('tmod2', ['p9_12'], 'tr_inv', bg='v:tmod@82', cues={'n': 'twelve point'}, to=12.3, dec=1, unit='M', label='tModLoader downloads on Steam', runAt=['n', -.5], dur=1.8, top='Mods'),
 D('hours', ['p9_13'], 'tr_sky', cues={'n': 'one hundred and one'}, days=4, per=.5, runAt=['n', -.6], to=101, unit=' hours', label='Average time played, on PC', sub='101 hours, 18 minutes', s=200),
 D('daily', ['p9_14'], 'tr_boss', cues={'n': 'around four'}, name='people still playing', max=461000, steps=[{'at': ['n', -.3], 'to': 461000, 'dur': 2.2}], big=True, top='Every day, on PC alone, around', col='#6fe06a', night=.2),
 D('ce', ['p9_14b'], 'tr_hotbar', bg='n139', cues={'c': "collector's", 'a': 'art book'}, top='On the way', s=180, items=[{'icon': 'chest', 'label': "A collector's edition", 'sub': 'Fifteenth anniversary', 'at': ['c', -.6]}, {'icon': 'book', 'label': 'An art book', 'at': ['a', -.3]}]),
 D('eleven', ['p9_15'], 'tr_hearts', cues={'e': 'eleven', 'm': 'Most of'}, bg='n082', top='Re-Logic, as of 2025', per=11, s=96, rows=[{'label': 'The studio', 'icon': 'star', 'n': 11, 'fill': 11, 'value': 11, 'unit': ' people', 'at': ['e', -.6], 'dur': 1.4}], note="Most of them hired from the game's own community", noteAt=['m', -.2]),
 B('xplay', ['p9_16'], pre=.25, post=.9, flat=True, bg=BG('n038', b=.8, sat=1.0), cues={'v': 'Version one', 'w': 'with it', 'p': 'PC, console', 'c': 'console and', 'm': 'mobile players', 's': 'same world'},
   els=[Z('tr_craft', clear=True, at=['p', -.5], top='Cross-play', ings=[{'icon': 'pc', 'label': 'PC', 'at': ['p', -.1]}, {'icon': 'pad', 'label': 'Console', 'at': ['c', -.1]}, {'icon': 'phone', 'label': 'Mobile', 'at': ['m', -.1]}], res={'icon': 'globe', 'label': 'The same world', 'ls': 54, 'at': ['s', -.2]}),
        Z('tr_tip', clear=True, at=0, name='Version 1.4.6', icon='book', nc='#ffe14d', lines=[{'t': 'One more announcement: on the way', 'at': ['v', -.2]}, {'t': 'And with it, cross-play', 'c': GRN, 'at': ['w', -.2]}], out=['p', -.6])]),
 D('touch', ['p9_17'], 'tr_chat', cues={'f': 'finishing'}, night=.3, dusk=.7, lines=[{'t': 'Autumn 2026', 'c': YEL, 'at': .2, 'type': .5}, {'t': 'Cross-play: "the finishing touches"', 's': 76, 'at': ['f', -.5]}]),
 D('beyond', ['p9_18', 'p9_19'], 'tr_chat', bg='n037', cues={'t': 'Terraria updates'}, gaps=[.45], night=.15, sun=.45, s=58, post=1.2,
   lines=[{'t': 'This time, nothing is called final', 'at': .3}, {'t': '"Terraria Updates will continue beyond\n1.4.6/Crossplay"', 'c': YEL, 's': 76, 'at': ['t', -.1], 'type': 2.6}, {'t': 'Re-Logic, May 2026', 'c': YEL, 's': 40, 'at': ['t', 3.0], 'type': 0}, {'t': '24 November 2026: cross-play, phase one, is live', 'c': GRN, 'at': ['t', 4.3], 'type': 0}]),
 D('recap', ['p9_20', 'p9_21', 'p9_22'], 'tr_dig', cues={'a': 'released early', 'b': 'declared', 'c': 'final update'}, gaps=[.5, .5], sp=7, W={'seed': 19}, post=1.0,
   items=[{'label': '2011', 'sub': 'Released early, because of a leak', 'at': ['a', -.3]}, {'label': '2012', 'sub': 'Declared finished after nine months', 'at': ['b', -.3]}, {'label': '2020', 'sub': 'A final update on its ninth birthday', 'at': ['c', -.6]}]),
 P('last', ['p9_23'], 'art', label='Fifteen years. Seventy million copies.', sub='And no promise that it will ever end', cues={'s': 'stopped promising'}, subAt=['s', -.3], post=1.2, zoom=[1.0, 1.06], ls=56),
 D('subscribe', ['p9_24'], 'tr_create', cues={'s': 'subscribe', 'w': 'which one'}, name='Which game next?', nameAt=['w', -1.0], nameDur=1.0, foot='Subscribe to TropicGames', post=2.2, dusk=.6),
]
PARTS = {1: COLD + P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
if __name__ == '__main__':
    want = [int(x) for x in sys.argv[1:]] or list(PARTS)
    for n in want: build(PARTS[n], f'rs_p{n}', quiet=True)
    have_ = sorted(int(f[4:-5]) for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json'))
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    try: shots_json()
    except Exception as e: print('shots.json kept as it is:', e)
    tot = sum(json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))['total'] for n in have_); print('film', round(tot, 1), 's', round(tot / 60, 2), 'min', '| footage placements', NCLIP['n'])
