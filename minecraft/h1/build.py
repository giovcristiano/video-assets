"""The Entire Story of Minecraft: scene specs for every part.   H1_VOICE=vincent python3 h1/build.py [part ...]
Part 1 = cold open + chapter 1, parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent); before the
narration exists, NV_FAST=1 python3 h1/build.py builds the same scenes on estimated line lengths (tts/durs.json) for stills.
On screen: Mojang's own screenshots, key art and trailer footage (keys in h1/pools.json), free-licence photographs (credits in h1/photos.json),
and the film's own Minecraft devices (rm/src/mc.jsx). No character or mob is drawn; nobody is named on a card without a photograph."""
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT, D as DUR
from bk import *
PO = json.load(open(f'{ROOT}/h1/pools.json')) if os.path.exists(f'{ROOT}/h1/pools.json') else {}
NOFILL = {'g_d25_01', 'g_d25_03', 'g_live_05', 'g_tricky_01', 'g_earth_01', 'g_edu_01'}   # a collage, two key arts with logos, a Star Wars pack promo, a square tile: never a background or filler
def pool(*gs, skip=()): return [k for g in gs for k in PO.get(g, []) if k not in skip and k not in NOFILL and PHOTOS.get(k, {}).get('lum', 99) >= 70 and PHOTOS.get(k, {}).get('dark', 0) <= .22]   # nothing dark behind a menu
# Mojang's pictures by era (h1/pick.py groups them by the article they came from); the Commons photographs are named in the scenes
ERAS = {1: ['early', 'live', 'anniv'], 2: ['early', 'end', 'anniv'], 3: ['early', 'end', 'nether', 'anniv'], 4: ['end', 'early', 'bedrock', 'live'], 5: ['console', 'end', 'bedrock', 'aquatic'],
        6: ['aquatic', 'village', 'console', 'live'], 7: ['bedrock', 'edu', 'aquatic', 'village', 'earth', 'anniv'], 8: ['caves', 'wild', 'trails', 'tricky', 'dungeons', 'legends', 'd25', 'nether'], 9: ['d26', 'd25', 'tricky', 'park', 'dungeons', 'live']}
def mix(*gs):
    """the era's pictures and the wider set of Mojang's game pictures taken in turn, so a chapter cycles through many before any comes back"""
    L = [pool(g) for g in gs]; out = []
    for i in range(max(map(len, L))):
        for l in L:
            if i < len(l) and l[i] not in out: out.append(l[i])
    return out
POOL = {n: mix(*g, 'net') for n, g in ERAS.items()}
for n in POOL: POOL[n] = POOL[n][(n * 7) % len(POOL[n]):] + POOL[n][:(n * 7) % len(POOL[n])]   # each chapter starts at a different place in the set
ALLP = [k for g in PO for k in PO[g]]
for n in POOL:
    if len(POOL[n]) < 6: POOL[n] += [k for k in pool(*[g for g in PO if g not in ('people', 'places')]) if k not in POOL[n]]   # few official pictures of the early years exist: then any game picture (never a person)
ERA = {'n': 1, 'i': {k: 0 for k in POOL}}
# ---- real moving footage (h1/clips.py): which sources each chapter draws on, in order; a clip is not shown twice until its source has run out
CJ = json.load(open(f'{ROOT}/h1/clips.json')) if os.path.exists(f'{ROOT}/h1/clips.json') else {'clips': {}, 'pools': {}}
CL, VP = CJ['clips'], {k: [c for c in v if os.path.exists(f'{ROOT}/rm/public/a/vid/{c}.mp4')] for k, v in CJ['pools'].items()}
VERA = {1: ['alpha', 'xbox360'], 2: ['alpha', 'xbox360'], 3: ['alpha', 'xbox360'], 4: ['alpha', 'pe', 'xbox360'], 5: ['xbox360', 'pe', 'aquatic'], 6: ['aquatic', 'village', 'bedrock'], 7: ['bedrock', 'village', 'aquatic', 'earth'], 8: ['caves1', 'caves2', 'wild', 'trails', 'tricky', 'dungeons', 'legends', 'vibrant'], 9: ['tiny', 'chaos', 'mounts', 'copper', 'garden', 'vibrant']}
VI = {}; VUSE = []
def nclip(srcs=None):
    srcs = [s for s in (srcs or VERA[ERA['n']]) if VP.get(s)]
    if not srcs: return None
    for s_ in srcs:
        if VI.get(s_, 0) < len(VP[s_]): VI[s_] = VI.get(s_, 0) + 1; return VP[s_][VI[s_] - 1]
    for s_ in srcs: VI[s_] = 0
    return nclip(srcs)
def vseq(total, kind, srcs=None, t0=0., **lab):
    """clips laid end to end to cover `total` seconds of a scene: [zvid, ...] or None when there is no footage"""
    els = []; t = 0.
    if total < .1: return []
    while t < total - .05:
        c = nclip(srcs)
        if c is None: return None
        L = min(CL[c]['dur'] - .2, total - t)
        if total - t - L < 1.6 and total - t > L: L = (total - t) / 2 if (total - t) / 2 <= CL[c]['dur'] - .2 else L      # no stub of a clip at the end
        els.append(Z('zvid', src=c, at=round(t0 + t, 2), len=round(L, 2), **(lab if not els else {}))); VUSE.append((ERA['n'], kind, c, round(L, 2))); t += L
    return els
GAME = ('g_',)          # Mojang's own pictures of the game: these give way to moving footage when there is any
VREPL = {}
def refs(o, cues, acc):
    """every cue time a device refers to (['key', offset] anywhere inside it), with the time its typing or rolling takes"""
    if isinstance(o, dict):
        for k_, v in o.items():
            if k_ in ('at', 'bad', 'runAt', 'footAt', 'subAt', 'signAt', 'done', 'dealAt', 'labelAt', 'splashAt', 'versionAt') and isinstance(v, (list, tuple)) and len(v) == 2 and isinstance(v[0], str) and v[0] in cues: acc.append(cues[v[0]] + v[1] + (o.get('type') or 0) + (o.get('dur') or 0))
            else: refs(v, cues, acc)
    elif isinstance(o, (list, tuple)):
        for v in o: refs(v, cues, acc)
def fill(spec, bs):
    """second pass, with the scene's real length and cue times: lay real moving footage under (or instead of) what the first pass put there.
    A device scene opens and closes on footage alone when there are three seconds or more before its first cue or after its last one has been read."""
    m = spec['_v']; d = bs['dur']; cues = bs['cues']; ERA['n'] = m['era']; pr = spec['props']
    if m['mode'] == 'P':
        v = vseq(d, m['kind'], m['vsrc'], **m['lab'])
        if v:
            pr['els'] = v; lb = 1 if m['kind'] == 'labelled' else 0
            VREPL[(m['era'], 'labelled')] = VREPL.get((m['era'], 'labelled'), 0) + lb; VREPL[(m['era'], 'alone')] = VREPL.get((m['era'], 'alone'), 0) + m['n'] - lb
        return
    dev = pr['els'][0]; a = dev.get('at', 0); a = max(0., cues.get(a[0], 0) + a[1]) if isinstance(a, (list, tuple)) else float(a); o = float(dev.get('out', d))
    acc = []; refs(dev, cues, acc); last = max(acc) if acc else None
    if m['solo'] and last is not None and d - (last + 2.6) >= 3.0: o = round(last + 2.6, 2); dev['out'] = o
    lead = a - .1 if a >= 3.1 else 0.; tail = d - o if d - o >= 3.0 else 0.; o2 = o if tail else d
    v1 = vseq(lead, 'alone', m['vsrc']); v2 = vseq(o2 - lead, 'behind', m['vsrc'], t0=lead); v3 = vseq(d - o2, 'alone', m['vsrc'], t0=o2) if tail else []
    if v1 is None or v2 is None or v3 is None: return
    pr.pop('bg', None); pr['els'] = v1 + v2 + v3 + pr['els']; VREPL[(m['era'], 'behind')] = VREPL.get((m['era'], 'behind'), 0) + 1
FILL = {n: 3.0 for n in range(1, 10)}        # seconds per full-frame picture in the chapters that have fewer picture scenes
STAT = {}
def era(n): ERA['n'] = n; return []
def nxt():
    """the next real picture of the chapter's era, so no two scenes in a row sit on the same one"""
    e = ERA['n']; ok = [x for x in POOL[e] if have(x)] or [x for x in ALLP if have(x)] or ['c_gamlastan']; x = ok[ERA['i'][e] % len(ok)]; ERA['i'][e] += 1; return x
def count(kind, src): STAT.setdefault((ERA['n'], kind), []).append(src)
def bars(src): return False
def org(src): return {}
def first_at(k, dev):
    R = lambda v: isinstance(v, (list, tuple))
    for key in ('items', 'rows', 'lines', 'msgs', 'lamps', 'layers', 'pins', 'give'):
        v = dev.get(key)
        if v and isinstance(v[0], dict) and R(v[0].get('at')): return [v[0]['at'][0], v[0]['at'][1] - .7]
    return None
OWN = ('mc_load', 'mc_world', 'mc_dig', 'mc_days')       # these draw their own world (the dirt wall, the island, the column, the sky) over or instead of a picture
def D(sn, vo, k, cues=None, pre=.25, post=.6, gaps=None, bg=None, more=(), b=.92, tail=1.15, **dev):
    """one Minecraft device for the scene, over a real picture of the game; the device leaves a moment before the cut, so the picture is seen alone"""
    own = False; tail = 0 if k == 'mc_load' else tail; vsrc = dev.pop('vsrc', None)
    if not own:
        bg = bg if (bg and have(bg)) else None; still = (bg is not None and not bg.startswith(GAME)) or dev.pop('keep', False)      # a named photograph stays; a game frame gives way to moving footage
        bg = bg or nxt()
    if 'at' not in dev and first_at(k, dev): dev['at'] = first_at(k, dev)          # the menu opens just before its first line is spoken; until then the picture is alone
    dev.setdefault('at', 0)
    if not own and tail:
        end = pre + sum(DUR.get(l, 3.) for l in vo) + sum((gaps[i] if gaps and i < len(gaps) else .3) for i in range(len(vo) - 1)) + post
        dev['out'] = round(end - .05, 2); post += tail
    if not own: count('behind', bg)
    sc = B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=None if own else BG(bg, b=b if not tail else 1.0, sat=1.0, zoom=([1.12, 1.17] if bars(bg) else [1.0, 1.06]), **org(bg)), els=[Z(k, **dev)] + list(more))
    if not own and not still: sc['_v'] = dict(mode='D', vsrc=vsrc, era=ERA['n'], solo=not more)       # second pass: moving footage instead of the still (h1/build.py fill)
    return sc
def P(sn, vo, pics=None, label=None, sub=None, cues=None, pre=.2, post=.45, gaps=None, n=None, per=3.3, li=0, fill=True, **kw):
    """real pictures filling the frame, one after another, nothing on top unless a label is given (and then only on one of them)"""
    tot = pre + sum(DUR.get(l, 3.) for l in vo) + .3 * (len(vo) - 1) + post
    still = kw.pop('still', False); vsrc = kw.pop('vsrc', None)
    if not still and (pics is None or all(p.startswith(GAME) for p in pics)):          # pictures of the game give way to footage of the game
        vmeta = dict(mode='P', vsrc=vsrc, era=ERA['n'], lab=(dict(label=label, **({'sub': sub} if sub else {})) if label else {}))
    else: vmeta = None
    if pics is None: pics = [nxt() for _ in range(n or max(1, round(tot / per)))]
    pics = [p for p in pics if have(p)] or [nxt()]
    while fill and len(pics) < round(tot / FILL.get(ERA['n'], 3.3)): pics.append(nxt())          # a long line keeps cutting to new real pictures of the chapter's era
    sg = tot / len(pics); els = []; li = min(li, len(pics) - 1)
    for i, p in enumerate(pics):
        lab = dict(label=label, **({'sub': sub} if sub else {})) if (label and i == li) else {}
        count('labelled' if lab else 'alone', p)
        els.append(ph(p, round(i * sg, 2), b=1.0, sat=1.0, vig=.22, fade=.3, len=sg + .4, zoom=([1.12, 1.16] if bars(p) else [1.0, 1.05] if p.startswith('p_') else [1.02, 1.09] if i % 2 == 0 else [1.09, 1.02]), **org(p), **lab, **kw))
    sc = B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=els)
    if vmeta: vmeta.update(n=len(pics), kind='labelled' if label else 'alone'); sc['_v'] = vmeta
    return sc
def cap(sn, vo, name, cues=None, post=.6, pre=.25, gaps=None, w=1500, bg=None, maxh=900, **kw):
    """a real page capture on its card, over a real picture of the game; the card is cut to what fits the frame, from the top of the post"""
    from PIL import Image
    bg = bg or nxt(); count('behind', bg); count('capture', name); f = f'{ROOT}/rm/public/a/shots/{name}.png'
    if os.path.exists(f): iw, ih = Image.open(f).size; kw.setdefault('crop', min(ih - kw.get('top', 0), int(maxh * iw / w)))
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=BG(bg, b=.6, sat=.95), els=[zc(name, .08, w=w, **kw)])
RED = '#ff5555'; YEL = '#ffff55'; GRN = '#55ff55'; AQU = '#55ffff'; GLD = '#ffaa00'
CHS = ['The Commodore', 'Cave Game', 'Alpha', 'MineCon', 'Everywhere', 'My Sanity', "Microsoft's Minecraft", 'The Biggest Game Ever', 'Still Building']
YRS = ['1979 to 2009', '2009', '2010', '2011', '2012 to 2014', '2014', '2014 to 2019', '2020 to 2025', '2026']
def CP(n, q, photo): photo = photo if have(photo) else nxt(); count('behind', photo); return CH(n, CHS[n - 1], q, photo=photo, all=CHS, years=YRS)
NOTCH = ['p_notch_gdc11', 'p_notch_gdc16', 'p_notch_gdc16b']
def who(sn, vo, photo, name, role, cues=None, **kw):
    """a person the narrator names, on a real photograph, named with what they are"""
    alt = kw.pop('alt', None); photo = photo if have(photo) else (alt if alt and have(alt) else None)
    if photo is None: return P(sn, vo, cues=cues, **kw)          # no photo of them: nobody is named on screen, the game's own pictures run instead
    return P(sn, vo, [photo], label=name, sub=role, still=True, pos=kw.pop('pos', '50% 25%'), cues=cues, **kw)

COLD = era(1) + [
 D('deal', ['co01'], 'mc_trade', cues={'f': 'fifteenth', 'p': 'two and a half'}, title='Trade', bg='c_msft_aerial', keep=True, b=1.0, give=[{'icon': 'money', 'n': '2.5B', 'label': '$2.5 billion', 'at': ['p', -.2]}], get={'icon': 'chest', 'label': 'Mojang, Stockholm'}, dealAt=['p', 1.4], foot='15 September 2014: Microsoft agrees to buy', footAt=['f', 0]),
 D('blocks', ['co02'], 'mc_world', cues={'g': 'one game', 'b': 'about blocks'}, at=['b', -.4], dur=2.6, n=5, label='One game', sub='A game about blocks', subAt=['b', .2]),
 D('side', ['co03'], 'mc_debug', cues={'s': 'side project', 'o': 'one programmer', 'd': 'day job'}, title='Minecraft, May 2009', lines=[{'k': 'Started as', 'v': 'a side project', 'at': ['s', -.2]}, {'k': 'Team', 'v': '1 programmer', 'at': ['o', -.2]}, {'k': 'Hours', 'v': 'his spare time', 'at': ['o', 1.0]}, {'k': 'Day job', 'v': 'still had one', 'vc': YEL, 'at': ['d', -.3]}]),
 D('forum', ['co04'], 'mc_chat', cues={'p': 'posted', 't': 'to see'}, msgs=[{'t': 'Posted on a forum for independent developers', 'c': YEL, 'at': ['p', -.2]}, {'t': 'To see what they thought', 'at': ['t', -.1]}], bar='/feedback please'),
 P('nolonger', ['co05'], [NOTCH[0]], still=True, pos='50% 22%'),
 D('sanity', ['co06'], 'mc_sign', cues={'m': 'money', 's': 'sanity'}, lines=[{'t': '"It\'s not about', 'at': ['m', -.9]}, {'t': 'the money.', 'at': ['m', -.2]}, {'t': 'It\'s about', 'at': ['s', -.7]}, {'t': 'my sanity."', 'at': ['s', -.2], 'c': '#7a0000'}], x=560, y=190),
 D('sold', ['co07'], 'mc_xp', cues={'f': 'four hundred', 'n': 'No video game'}, at=['f', -.4], dur=2.0, to=425, unit='M', label='Copies sold, September 2026', sub='The best-selling video game ever', subAt=['n', 0]),
 D('credits', ['co08'], 'mc_book', cues={'o': 'exactly once', 'e': 'end of the credits'}, head='The end credits', lines=[{'t': '...', 'at': .4, 'type': .3}, {'t': 'His name: once.', 'at': ['o', -.4], 'type': .8, 'c': '#7a0000'}, {'t': 'At the very end.', 'at': ['e', -.3], 'type': .8}], page='Page 1 of 1'),
 B('title', ['co09'], pre=.5, post=1.4, flat=True, cues={}, bg=BG(nxt(), b=.75, sat=1.0), els=[Z('mc_title', title='MINECRAFT', sub='The Entire Story', splash='Unofficial!', splashAt=1.0, buttons=[], version='A Tropic Games documentary', versionAt=.6)]),
 P('boy', ['co10'], ['c_edsbyn1', 'c_c128'], post=1.0, still=True),
]
P1 = era(1) + [
 CP(1, 'How does a side project become the biggest game ever?', 'c_gamlastan'),
 D('born', ['p1_01'], 'mc_debug', cues={'s': 'Stockholm', 'f': 'first of June'}, bg='c_gamlastan', keep=True, b=1.0, title='Markus Persson', lines=[{'k': 'Born', 'v': '1 June 1979', 'at': ['f', -.3]}, {'k': 'Place', 'v': 'Stockholm, Sweden', 'at': ['s', -.2]}]),
 P('edsbyn', ['p1_02'], ['c_edsbyn1', 'c_edsbyn2'], label='Edsbyn, Sweden', sub='Home until he was seven', li=1, still=True),
 D('c128', ['p1_03'], 'mc_hotbar', cues={'n': 'nerd', 'm': 'modem', 'c': 'Commodore'}, bg='c_c128', keep=True, b=1.0, items=[{'icon': 'person', 'label': 'His father: "a really big nerd"', 'at': ['n', -.3]}, {'icon': 'hammer', 'label': 'Built his own modem', 'at': ['m', -.2]}, {'icon': 'pc', 'label': 'The family Commodore 128', 'c': YEL, 'at': ['c', -.2]}]),
 D('first', ['p1_04'], 'mc_toast', cues={'s': 'at seven', 'e': 'At eight', 't': 'text adventure'}, bg='c_c128', keep=True, b=.9, items=[{'icon': 'book', 'title': 'Age 7', 't': 'Started programming', 'at': ['s', -.4]}, {'icon': 'quill', 'title': 'Age 8', 't': 'His first game: a text adventure', 'at': ['e', -.1]}]),
 P('divorce', ['p1_05'], ['c_edsbyn2'], still=True),
 D('school', ['p1_06'], 'mc_rows', cues={'f': 'fifteen', 'g': 'graphic design', 'h': 'high school'}, title='At fifteen', rows=[{'icon': 'pad', 'label': 'He wanted to make games', 'at': ['f', -.1]}, {'icon': 'quill', 'label': 'His teachers said: graphic design', 'at': ['g', -.5]}, {'icon': 'cross', 'label': 'Never finished high school', 'c': '#a00000', 'at': ['h', -.6]}]),
 D('wurm', ['p1_07'], 'mc_sign', cues={'w': 'web designer', 'o': 'Wurm Online', 'm': 'Mojang Specifications'}, lines=[{'t': 'Wurm Online', 'at': ['o', -.2]}, {'t': 'released through', 'at': ['m', -1.0]}, {'t': 'Mojang', 'at': ['m', -.1], 'c': '#7a0000'}, {'t': 'Specifications', 'at': ['m', .3]}]),
 D('name', ['p1_08', 'p1_08b'], 'mc_craft', cues={'l': 'late 2007', 'k': 'kept the name', 'g': 'gadget'}, title='Kept: the name', items=[{'icon': 'quill', 'label': 'Mojang', 'slot': 4, 'at': ['k', -.2]}], res={'icon': 'key', 'label': 'mojäng', 'sub': 'Swedish for "gadget"', 'at': ['g', .1]}),
 D('king', ['p1_09', 'p1_09b'], 'mc_stack', cues={'k': 'King', 'f': 'Flash', 't': 'twenty-five', 'l': 'He left'}, title='Midasplayer (King), 2004 to 2009', icon='pc', n=27, per=1, at=['t', -.3], dur=2.2, total='25 to 30 browser games', totalAt=['t', 1.6]),
 D('tig', ['p1_10'], 'mc_chat', cues={'g': 'games of his own', 'c': 'competitions', 't': 'TIGSource'}, msgs=[{'t': 'Games of his own', 'at': ['g', -.2]}, {'t': 'Game design competitions', 'at': ['c', -.4]}, {'t': 'TIGSource: a forum for independent developers', 'c': YEL, 'at': ['t', -.2]}]),
 D('ruby', ['p1_11'], 'mc_world', cues={'r': 'RubyDung', 'd': 'Dwarf Fortress', 'a': 'seen from above'}, at=['r', -.2], dur=3.2, n=4, s=80, tree=False, label='RubyDung', sub='Base building, seen from above', subAt=['a', -.2]),
 D('fps', ['p1_12'], 'mc_hearts', cues={'f': 'first person', 'p': 'too pixelated'}, from_=10, to=0, at=['p', -.3], dur=1.4, label='A first person view?', lines=[{'t': 'Like Dungeon Keeper', 'at': ['f', .4]}, {'t': '"Too pixelated." Dropped.', 'c': RED, 'at': ['p', .2]}]),
 D('infini', ['p1_13', 'p1_14'], 'mc_dig', cues={'i': 'Infiniminer', 'b': 'made of blocks', 'd': 'dug through', 'w': 'built with'}, title='Infiniminer, 2009', layers=[{'tex': 'grass', 'label': 'A game made of blocks', 'at': ['b', -.2]}, {'tex': 'dirt', 'label': 'Players dug through them', 'at': ['d', -.2]}, {'tex': 'stone', 'label': 'And built with them', 'at': ['w', -.2]}]),
 D('pieces', ['p1_15'], 'mc_craft', cues={'f': 'first person view', 'b': 'blocky look', 'o': 'one block'}, title='What he took from it', items=[{'icon': 'compass', 'label': 'First person view', 'slot': 3, 'at': ['f', -.2]}, {'icon': 'stone', 'label': 'The blocky look', 'slot': 4, 'at': ['b', -.2]}, {'icon': 'hammer', 'label': 'Building, block by block', 'slot': 5, 'at': ['o', -.4]}], res={'icon': 'grass', 'label': 'A new game', 'at': ['o', .8]}),
 D('jalbum', ['p1_16'], 'mc_load', cues={'j': 'jAlbum', 's': 'something new'}, title='A day job at jAlbum', bar={'at': ['s', -.6], 'dur': 1.8, 'txt': 'At home:', 'to': .15}, lines=[{'t': 'March 2009', 'at': ['j', -.4]}, {'t': 'Something new', 'c': YEL, 'at': ['s', -.1]}]),
]
P2 = era(2) + [
 CP(2, 'What did the first version even look like?', NOTCH[0]),
 D('cave', ['p2_01'], 'mc_title', cues={'c': 'Cave Game'}, title='CAVE GAME', buttons=[], splash='May 2009', splashAt=['c', 0], version='The first version', versionAt=.4, s=170),
 D('grass', ['p2_02'], 'mc_hotbar', cues={'g': 'grass', 'c': 'cobblestone', 'p': 'place', 'r': 'remove', 'a': 'That was all'}, items=[{'icon': 'grass', 'label': 'Grass', 'at': ['g', -.1]}, {'icon': 'cobble', 'label': 'Cobblestone', 'at': ['c', -.1]}], label='Place. Remove.', sub='That was all', labelAt=['p', -.2]),
 D('yt', ['p2_03'], 'mc_cmd', cues={'t': 'thirteenth', 'c': 'Cave game tech test'}, cmd='Upload: "Cave game tech test"', at=['t', -.2], lines=[{'t': '13 May 2009: posted to YouTube', 'c': YEL, 'at': ['c', .4]}]),
 D('post', ['p2_04'], 'mc_servers', cues={'s': 'seventeenth', 'b': 'web browser'}, title='TIGSource forums', rows=[{'icon': 'grass', 'name': 'Minecraft (0.0.11a)', 'motd': 'Playable in your web browser', 'players': 'New thread', 'at': ['s', -.2]}, {'icon': 'globe', 'name': '17 May 2009', 'motd': 'Posted by Notch', 'mc': YEL, 'players': 'Java applet', 'at': ['b', -.6]}]),
 D('inspo', ['p2_05'], 'mc_book', cues={'i': 'Infiniminer', 'd': 'Dwarf Fortress way'}, head='His first post', lines=[{'t': '"The main inspiration for this game is Infiniminer,', 'at': ['i', -1.4], 'type': 2.0}, {'t': 'but it\'s going to move in a more Dwarf Fortress way."', 'at': ['d', -1.6], 'type': 2.0}], sign='Notch, 17 May 2009', signAt=['d', 1.0]),
 D('replies', ['p2_06'], 'mc_debug', cues={'f': 'first reply', 't': 'twenty-four', 'p': 'four pages'}, title='The thread', lines=[{'k': 'First reply', 'v': '7 min 57 s', 'at': ['f', -.1]}, {'k': 'Comments, first 24 hours', 'to': 4, 'unit': ' pages', 'at': ['p', -.6], 'dur': 1.0}], right=[{'k': 'Status', 'v': 'Busy', 'vc': GRN, 'at': ['t', .2]}]),
 D('health', ['p2_07'], 'mc_hotbar', cues={'h': 'health bar', 'e': 'need to eat'}, items=[{'icon': 'apple', 'label': 'Food', 'at': ['e', -.2]}, {'icon': 'bread', 'label': 'Food', 'at': ['e', .3]}], hearts={'from': 2, 'to': 10, 'at': ['h', -.3], 'dur': 1.4}, label='"You have a health bar"', sub='"and need to eat in order to keep healthy"', labelAt=['h', -.4]),
 D('rename', ['p2_08'], 'mc_craft', cues={'c': 'Cave Game became', 'o': 'Order of the Stone', 's': 'simply'}, title='Renamed by the forum', items=[{'icon': 'cobble', 'label': 'Cave Game', 'slot': 3, 'at': ['c', -.2]}, {'icon': 'book', 'label': 'Order of the Stone', 'slot': 5, 'at': ['o', -.3]}], res={'icon': 'grass', 'label': 'Minecraft', 'at': ['s', .3]}),
 P('classic', ['p2_09']),
 D('c418', ['p2_10'], 'mc_hotbar', cues={'m': 'multiplayer', 's': 'survival mode', 'q': 'quiet', 'd': 'Daniel'}, bg='p_c418', keep=True, b=.95, items=[{'icon': 'globe', 'label': 'Multiplayer', 'at': ['m', -.1]}, {'icon': 'sword', 'label': 'Survival, with monsters', 'at': ['s', -.1]}, {'icon': 'disc', 'label': 'Music by C418 (Daniel Rosenfeld)', 'c': YEL, 'at': ['d', -.2]}]),
 D('indev', ['p2_11', 'p2_12'], 'mc_craft', cues={'p': 'paying players', 'i': 'Indev', 'c': 'crafting', 't': 'tools', 'f': 'farming', 'd': 'day and night'}, title='Indev, December 2009', items=[{'icon': 'table_top', 'label': 'Crafting', 'slot': 0, 'at': ['c', -.1]}, {'icon': 'pick', 'label': 'Tools', 'slot': 1, 'at': ['t', -.1]}, {'icon': 'bread', 'label': 'Farming', 'slot': 3, 'at': ['f', -.1]}, {'icon': 'clock', 'label': 'Day and night', 'slot': 4, 'at': ['d', -.2]}], res={'icon': 'chest', 'label': 'Paying players first', 'at': ['i', .4]}),
 P('paintings', ['p2_12b'], label='Paintings by Kristoffer Zetterstrand', sub='Added in Indev', ls=52),
 D('infdev', ['p2_13'], 'mc_days', cues={'f': 'February', 'n': 'never end'}, at=['f', -.2], dur=3.6, from_=1, to=9, label='Infdev, February 2010', sub='Worlds that never end', subAt=['n', -.3]),
 P('small', ['p2_14'], post=1.0),
 D('earlybuy', ['p2_15'], 'mc_trade', cues={'p': 'pay for it', 'f': 'every future version'}, title='Minecraft, June 2009', give=[{'icon': 'gold', 'label': 'Pay once', 'at': ['p', -.2]}], get={'icon': 'chest', 'label': 'Every future version, free'}, dealAt=['f', .2]),
 D('firstmonth', ['p2_16'], 'mc_debug', cues={'p': 'thousand people had paid', 't': 'twenty thousand'}, title='Less than a month later', lines=[{'k': 'Paid', 'to': 1000, 'unit': '+', 'at': ['p', -.6]}, {'k': 'Signed up to play', 'to': 20000, 'vc': YEL, 'at': ['t', -.3]}]),
 D('hundredk', ['p2_17'], 'mc_xp', cues={'h': 'hundred thousand'}, at=['h', -.6], dur=1.6, to=100000, unit='+', label='Playing, January 2010 (Mojang)'),
 P('filming', ['p2_18'], post=.6),
]
P3 = era(3) + [
 CP(3, 'Would anyone pay for an unfinished game?', NOTCH[1]),
 D('alpha', ['p3_01'], 'mc_title', cues={'t': 'thirtieth', 'a': 'Alpha'}, buttons=[], splash='30 June 2010', splashAt=['t', -.1], version='Minecraft Alpha', versionAt=['a', -.2], s=180),
 D('price', ['p3_02'], 'mc_trade', cues={'t': 'ten euros', 'w': 'own website', 'n': 'no store'}, title='Buy Minecraft', give=[{'icon': 'gold', 'n': '10', 'label': 'About €10', 'at': ['t', -.2]}], get={'icon': 'grass', 'label': 'The game'}, dealAt=['w', -.2], foot='Sold from his own website: no store took a cut', footAt=['n', -.3]),
 D('updates', ['p3_02b', 'p3_02c'], 'mc_redstone', cues={'o': 'Updates came', 'r': 'redstone', 'd': 'open doors', 'l': 'lamps'}, title='Redstone', lamps=[{'t': 'A signal', 'sub': 'block to block', 'at': ['r', .2]}, {'t': 'Open doors', 'at': ['d', -.2]}, {'t': 'Turn on lamps', 'at': ['l', -.2]}]),
 D('computers', ['p3_02d'], 'mc_redstone', cues={'w': 'wire', 'c': 'computers'}, lamps=[{'t': 'Players wired it', 'at': ['w', -.1]}, {'t': 'into logic', 'at': ['w', .7]}, {'t': 'into working computers', 'c': YEL, 'at': ['c', -.2]}]),
 D('fridays', ['p3_02e'], 'mc_toast', cues={'f': 'Fridays', 'm': 'minecarts', 'd': 'dungeons', 'n': 'new places'}, items=[{'icon': 'chest', 'title': 'Friday update', 't': 'Minecarts', 'at': ['m', -.2]}, {'icon': 'sword', 'title': 'Friday update', 't': 'Dungeons', 'at': ['d', -.2]}, {'icon': 'map', 'title': 'Friday update', 't': 'New places to explore', 'at': ['n', -.2]}]),
 D('salary', ['p3_03'], 'mc_xp', cues={'m': 'money from sales', 'o': 'overtook', 'l': 'left his day job'}, from_=0, to=100, at=['m', -.3], dur=2.0, unit='%', label='Sales against his salary', sub='He left his day job', subAt=['l', -.4]),
 D('paypal', ['p3_04'], 'mc_dead', cues={'s': 'So many', 'f': 'froze'}, at=['f', -.3], title='Account frozen', sub='PayPal suspected fraud', buttons=[]),
 who('valve', ['p3_05'], 'p_newell', 'Gabe Newell', 'Valve, Bellevue, Washington: offered him a job', cues={}),
 D('no', ['p3_06'], 'mc_toast', cues={'t': 'turned it down'}, big=True, items=[{'icon': 'cross', 'title': 'Job offer', 'tc': RED, 't': 'Declined', 'at': ['t', -.2]}]),
 D('porser', ['p3_07', 'p3_08'], 'mc_chat', cues={'c': 'called', 'q': 'quit his job', 's': 'seventeenth'}, msgs=[{'t': 'A call to a former colleague from King', 'at': ['c', -.1]}, {'t': 'He quit his job to join', 'at': ['q', -.2]}, {'t': '17 September 2010: Mojang is incorporated', 'c': YEL, 'at': ['s', -.2]}]),
 D('manneh', ['p3_09'], 'mc_hotbar', cues={'m': 'manager', 'c': 'chief executive'}, items=[{'icon': 'person', 'label': 'Founder', 'at': .3}, {'icon': 'person', 'label': 'Co-founder, from King', 'at': .6}, {'icon': 'crown', 'label': 'Chief executive, from jAlbum', 'c': YEL, 'at': ['c', -.4]}]),
 D('nether', ['p3_10'], 'mc_map', cues={'h': 'Halloween', 'd': 'deserts', 's': 'snowy', 'n': 'Nether'}, title='Halloween Update, 30 Oct 2010', pins=[{'x': .25, 'y': .3, 't': 'Deserts', 'at': ['d', -.1]}, {'x': .6, 'y': .25, 't': 'Snowy tundra', 'at': ['s', -.1]}, {'x': .45, 'y': .7, 't': 'The Nether', 'c': '#ff3010', 'at': ['n', -.1]}]),
 who('jeb', ['p3_11'], 'p_jeb_mc12', 'Jens Bergensten', '"Jeb". Hired by Mojang, November 2010'),
 D('beta', ['p3_12'], 'mc_trade', cues={'t': 'twentieth', 'b': 'Beta', 'p': 'price went up', 'f': 'fourteen euros'}, title='Beta, 20 December 2010', give=[{'icon': 'gold', 'n': '10', 'label': 'Before: €10', 'at': ['b', -.2]}, {'icon': 'gold', 'n': '15', 'label': 'Now: €14.75', 'at': ['f', -.3]}], get={'icon': 'grass', 'label': 'Minecraft Beta'}, dealAt=['f', .8]),
 D('million', ['p3_13'], 'mc_xp', cues={'j': 'January', 'o': 'one million'}, at=['o', -.5], dur=1.4, to=1, unit='M', label='Sold, January 2011'),
 P('unfinished', ['p3_14'], post=1.0),
 D('firstnight', ['p3_15', 'p3_16'], 'mc_servers', cues={'v': 'making videos', 't': 'twenty-ninth', 'h': 'How to Survive'}, title='YouTube, 2010', rows=[{'icon': 'film', 'name': 'How to Survive Your First Night', 'motd': 'Uploaded 29 July 2010', 'mc': YEL, 'players': 'Episode 1', 'at': ['h', -.3]}]),
 D('guinness', ['p3_17'], 'mc_debug', cues={'g': 'Guinness', 's': 'seven seasons', 'e': 'eighty-nine'}, title='Guinness World Records: first Minecraft series on YouTube', lines=[{'k': 'Seasons', 'to': 7, 'at': ['s', -.3]}, {'k': 'Episodes', 'to': 89, 'vc': YEL, 'at': ['e', -.4]}]),
 D('yogs', ['p3_18'], 'mc_chat', cues={'o': 'Others followed', 'y': 'Yogscast', 's': 'Shadow of'}, msgs=[{'t': 'Others followed within days', 'at': ['o', -.1]}, {'t': 'The Yogscast (Britain): Shadow of Israphel, 2010', 'c': YEL, 'at': ['y', -.1]}], bar='/subscribe'),
 P('ads', ['p3_19'], post=.8),
 D('herobrine', ['p3_20'], 'mc_chat', cues={'s': 'spread online', 'w': 'blank white eyes'}, msgs=[{'t': 'A story spreads online, 2010', 'at': ['s', -.2]}, {'t': 'A figure with blank white eyes', 'c': YEL, 'at': ['w', -.3]}]),
 P('neverin', ['p3_21']),
 D('removed', ['p3_22'], 'mc_book', cues={'p': 'played along', 'r': 'Removed Herobrine'}, head='Update notes', lines=[{'t': '...', 'at': .4, 'type': .3}, {'t': 'Removed Herobrine.', 'at': ['r', -.4], 'type': .8, 'c': '#7a0000'}], page='A running joke'),
 D('villains', ['p3_23'], 'mc_rows', cues={'g': 'Guinness', 'n': 'number forty-six'}, title='Guinness World Records, 2013', rows=[{'icon': 'book', 'label': 'Poll: top 50 video game villains', 'at': ['g', -.2]}, {'icon': 'sword', 'label': 'No. 46: Herobrine', 'c': YEL, 'at': ['n', -.3]}]),
]
P4 = era(4) + [
 CP(4, 'When is a game ever finished?', 'g_live_03'),
 D('igf', ['p4_00a', 'p4_00b'], 'mc_toast', cues={'m': 'March 2011', 's': 'Seumas McNally', 'a': 'audience award', 'b': 'still in Beta'}, big=True, items=[{'icon': 'star', 'title': 'IGF 2011, San Francisco', 't': 'Seumas McNally Grand Prize', 'at': ['s', -.3]}, {'icon': 'star', 'title': 'IGF 2011', 't': 'Audience Award', 'at': ['a', -.2]}]),
 D('tenm', ['p4_00c'], 'mc_xp', cues={'t': 'ten million'}, at=['t', -.5], dur=1.6, to=10, unit='M', label='Registered to play, July 2011 (Mojang)'),
 D('valpha', ['p4_00d'], 'mc_toast', cues={'d': 'Daniel Rosenfeld', 'v': 'Volume Alpha'}, bg='p_c418', keep=True, b=.95, items=[{'icon': 'disc', 'title': 'C418, March 2011', 't': 'Minecraft: Volume Alpha', 'at': ['v', -.3]}]),
 D('bydesign', ['p4_00e'], 'mc_sign', cues={'s': 'synthesizers', 'r': 'repetitive by design'}, lines=[{'t': '"A lot of the music', 'at': ['s', .6]}, {'t': 'I make is', 'at': ['r', -.9]}, {'t': 'repetitive', 'at': ['r', -.2], 'c': '#7a0000'}, {'t': 'by design."', 'at': ['r', .4]}]),
 D('engine', ['p4_00f'], 'mc_debug', cues={'s': 'sound effects', 't': 'trial and error', 'c': 'crash'}, title='The sound', lines=[{'k': 'Sound effects', 'v': 'his too', 'at': ['s', -.2]}, {'k': 'Method', 'v': 'trial and error', 'at': ['t', -.2]}, {'k': 'Two songs at once', 'v': 'crash', 'vc': RED, 'at': ['c', -.3]}]),
 D('vbeta', ['p4_00g'], 'mc_toast', cues={'v': 'Volume Beta', 'k': 'kept the rights'}, items=[{'icon': 'disc', 'title': 'November 2013', 't': 'Minecraft: Volume Beta', 'at': ['v', -.3]}, {'icon': 'key', 'title': 'The rights', 't': 'He kept both albums', 'at': ['k', -.2]}]),
 P('third', ['p4_00h']),
 P('raine', ['p4_00i']),
 D('scrolls', ['p4_01', 'p4_02'], 'mc_book', cues={'s': 'Scrolls', 't': 'trademark', 'z': 'ZeniMax', 'c': 'cease and desist'}, head='August 2011', lines=[{'t': 'Mojang\'s second game: Scrolls', 'at': ['s', -.2], 'type': 1.0}, {'t': 'A trademark application...', 'at': ['t', -.2], 'type': .9}, {'t': 'CEASE AND DESIST', 'c': '#8a0000', 's': 60, 'at': ['c', -.2], 'type': .6}, {'t': 'from the owner of The Elder Scrolls', 'at': ['c', 1.1], 'type': 1.2}], sign='The dispute ran for months', signAt=99),
 D('settle', ['p4_02b'], 'mc_trade', cues={'s': 'settled', 'z': 'ZeniMax took', 'l': 'keep the name'}, title='March 2012: settled', give=[{'icon': 'book', 'label': 'The trademark, to ZeniMax', 'at': ['z', -.2]}], get={'icon': 'key', 'label': 'Mojang keeps the name for Scrolls'}, dealAt=['l', -.1]),
 D('pocket', ['p4_03'], 'mc_hotbar', cues={'a': 'August', 'x': 'Xperia', 'o': 'other Android', 'i': 'iPhone'}, items=[{'icon': 'phone', 'label': 'Xperia Play, August 2011', 'at': ['x', -.2]}, {'icon': 'phone', 'label': 'Other Android phones', 'at': ['o', -.2]}, {'icon': 'phone', 'label': 'iPhone, November 2011', 'c': YEL, 'at': ['i', -.2]}], label='Pocket Edition', labelAt=['a', -.2]),
 D('adventure', ['p4_04', 'p4_04b'], 'mc_hotbar', cues={'h': 'hunger', 's': 'sprinting', 'c': 'creative', 'b': 'beds', 'w': 'wolves', 'm': 'maps', 'p': 'pistons'}, items=[{'icon': 'bread', 'label': 'Hunger', 'at': ['h', -.1]}, {'icon': 'compass', 'label': 'Sprinting', 'at': ['s', -.1]}, {'icon': 'star', 'label': 'Creative mode', 'at': ['c', -.1]}, {'icon': 'bed', 'label': 'Beds', 'at': ['b', -.1]}, {'icon': 'bone', 'label': 'Tame wolves', 'at': ['w', -.1]}, {'icon': 'map', 'label': 'Maps', 'at': ['m', -.1]}, {'icon': 'planks', 'label': 'Pistons', 'at': ['p', -.1]}], xp={'from': 0, 'to': 1, 'at': ['h', -.3], 'dur': 8}),
 D('lego', ['p4_04c'], 'mc_craft', cues={'l': 'Lego', 'b': 'Brickcraft', 'p': 'pulled out', 'c': 'cancelled'}, title='Brickcraft', items=[{'icon': 'grass', 'label': 'Minecraft', 'slot': 3, 'at': ['l', -.3]}, {'icon': 'brick', 'label': 'Lego bricks', 'slot': 5, 'at': ['l', .3]}], res={'icon': 'cross', 'label': 'Cancelled', 'c': RED, 'at': ['c', -.2]}),
 D('four', ['p4_05'], 'mc_xp', cues={'s': 'seventh', 'f': 'four million'}, at=['f', -.6], dur=1.6, to=4, unit='M', label='Copies sold by 7 November 2011'),
 D('minecon', ['p4_06'], 'mc_servers', cues={'c': 'convention', 'm': 'Mandalay', 'a': 'All four thousand'}, bg='c_mandalay', keep=True, b=.85, title='MineCon 2011', rows=[{'icon': 'gold_ore', 'name': 'MineCon, Las Vegas', 'motd': 'Mandalay Bay hotel, 18 to 19 November', 'mc': YEL, 'to': 4500, 'of': '4500', 'at': ['a', -.4], 'dur': 1.4}]),
 D('onepointoh', ['p4_07'], 'mc_title', cues={'e': 'eighteenth', 'f': 'full version', 'o': 'one point oh'}, buttons=[], hot=0, splash='Released on stage!', splashAt=['f', 0], version='Minecraft 1.0', versionAt=['o', -.2], s=180, bg='c_vegas'),
 D('theend', ['p4_07b'], 'mc_book', cues={'e': 'the End', 'd': 'dragon', 'p': 'poem'}, head='Minecraft 1.0 had an ending', lines=[{'t': 'A dimension: the End', 'at': ['e', -.1], 'type': .8}, {'t': 'A dragon to defeat', 'at': ['d', -.3], 'type': .7}, {'t': 'A poem of about 1,500 words,', 'at': ['p', -.3], 'type': 1.0}, {'t': 'by Julian Gough', 'at': ['p', 2.0], 'type': .6}]),
 D('handover', ['p4_08'], 'mc_trade', cues={'t': 'Two weeks', 'f': 'first of December', 'h': 'handed'}, title='1 December 2011', give=[{'icon': 'key', 'label': 'Creative control', 'at': ['h', -.4]}], get={'icon': 'person', 'label': 'Jens Bergensten'}, dealAt=['h', .6], bg='p_jeb_mc12', keep=True, b=.9),
 D('space', ['p4_09'], 'mc_load', cues={'s': 'space game', 'a': 'abandoned'}, title='A space game of his own', bar={'at': ['s', 0], 'dur': 2.0, 'to': .4, 'txt': 'Building', 'pct': True}, lines=[{'t': 'Abandoned around 2013', 'c': RED, 'at': ['a', -.2]}]),
 D('tenc', ['p4_09b'], 'mc_title', cues={'a': 'April 2012', 't': 'ten to the C'}, title='0x10c', sub='A space sandbox', buttons=[], splash='Revealed April 2012', splashAt=['a', -.1], version='Pronounced ten to the C', versionAt=['t', -.2], s=170),
 P('depend', ['p4_10'], post=1.0),
 D('bukkit', ['p4_11'], 'mc_servers', cues={'h': 'hired the team', 'b': 'Bukkit'}, title='Hired by Mojang', rows=[{'icon': 'hammer', 'name': 'The Bukkit team', 'motd': 'Software to run your own Minecraft servers', 'mc': YEL, 'players': 'Joined', 'at': ['b', -.2]}]),
]
P5 = era(5) + [
 CP(5, 'How big can a company of twenty-five people get?', 'c_ps3'),
 D('x360', ['p5_01'], 'mc_toast', cues={'n': 'ninth of May', 'x': 'Xbox', 's': 'Scotland'}, bg='c_x360', keep=True, b=1.0, items=[{'icon': 'pad', 'title': '9 May 2012', 't': 'Minecraft: Xbox 360 Edition', 'at': ['n', -.2]}, {'icon': 'hammer', 'title': 'Rebuilt by', 't': '4J Studios, Scotland', 'at': ['s', -.4]}]),
 D('record', ['p5_02', 'p5_03'], 'mc_servers', cues={'m': 'money back', 'r': 'record', 'f': 'four hundred thousand', 'w': 'Within a week'}, title='Xbox Live, May 2012', rows=[{'icon': 'pad', 'name': 'Playing at once', 'motd': 'An Xbox Live record', 'mc': YEL, 'to': 400000, 'at': ['f', -.5], 'dur': 1.4}, {'icon': 'gold', 'name': 'Sold in the first week', 'motd': 'Profitable on day one', 'players': '1,000,000', 'at': ['w', -.1]}]),
 D('dec12', ['p5_04'], 'mc_debug', cues={'x': 'Xbox version alone', 'w': 'as a whole'}, title='December 2012', lines=[{'k': 'Xbox 360 Edition', 'to': 4.48, 'dec': 2, 'unit': 'M sold', 'at': ['x', -.2]}, {'k': 'All of Minecraft', 'to': 17.5, 'dec': 1, 'unit': 'M sold', 'vc': YEL, 'at': ['w', -.2]}]),
 D('staff', ['p5_05', 'p5_06'], 'mc_stack', cues={'t': 'tiny', 'n': 'twenty-five', 'r': 'two hundred and thirty-seven'}, title='Mojang, November 2012', icon='person', n=25, per=1, at=['n', -.6], dur=1.6, total='$237.7 million in revenue (2012)', totalAt=['r', -.4]),
 D('profit', ['p5_07'], 'mc_furnace', cues={'r': 'three hundred and thirty', 'p': 'hundred and twenty-nine'}, title='2013', input={'icon': 'gold', 'label': 'Revenue: $330 million'}, output={'icon': 'money', 'label': 'Profit: $129 million'}, runAt=['r', -.2], dur=2.2),
 D('time', ['p5_08'], 'mc_toast', cues={'t': 'Time magazine', 'h': 'hundred most'}, bg='p_jeb_mc12', keep=True, b=.95, items=[{'icon': 'star', 'title': 'Time 100, 2013', 't': 'Persson and Bergensten', 'at': ['t', -.2]}]),
 D('ps', ['p5_09'], 'mc_hotbar', cues={'t': 'three version', 'f': 'four version'}, bg='c_ps4', keep=True, b=1.0, items=[{'icon': 'pad', 'label': 'PlayStation 3: December 2013', 'at': ['t', -.4]}, {'icon': 'pad', 'label': 'PlayStation 4: September 2014', 'c': YEL, 'at': ['f', -.4]}]),
 D('bbb', ['p5_09b', 'p5_09c'], 'mc_book', cues={'b': 'beyond games', 's': 'September 2012', 'n': 'United Nations', 'k': 'Block by Block'}, head='September 2012', lines=[{'t': 'Block by Block', 'c': '#1a4a8a', 'at': ['k', -.3], 'type': .7}, {'t': 'Mojang and the United Nations', 'at': ['n', -.4], 'type': 1.0}]),
 D('design', ['p5_09d'], 'mc_craft', cues={'h': 'UN-Habitat', 'p': 'poor neighbourhoods', 'm': 'in Minecraft', 'r': 'built for real'}, title='Block by Block, with UN-Habitat', items=[{'icon': 'person', 'label': 'People who live there', 'slot': 3, 'at': ['p', -.2]}, {'icon': 'grass', 'label': 'Designed in Minecraft', 'slot': 5, 'at': ['m', -.3]}], res={'icon': 'door', 'label': 'Built for real', 'at': ['r', -.2]}),
 D('kibera', ['p5_09e'], 'mc_map', cues={'m': 'Mojang paid', 't': 'three hundred', 'k': 'Kibera'}, title='Block by Block: 300 public spaces by 2016', pins=[{'x': .45, 'y': .5, 't': 'First pilot: Kibera, Nairobi', 'c': '#2bd42b', 'at': ['k', -.2]}]),
 D('legoset', ['p5_09f'], 'mc_toast', cues={'l': 'Lego released'}, big=True, items=[{'icon': 'brick', 'title': '2012', 't': 'The first official Lego Minecraft set', 'at': ['l', -.1]}]),
 P('taxes', ['p5_10'], ['c_gamlastan2'], label='One of the biggest taxpayers in Sweden', still=True),
 P('ostermalm', ['p5_11'], ['c_ostermalm'], label='Östermalm, Stockholm', sub='"Where the rich people live"', still=True),
 P('fame', ['p5_12'], [NOTCH[0]], still=True, pos='50% 22%'),
 D('eula', ['p5_13', 'p5_14'], 'mc_chat', cues={'e': 'enforcing', 'r': 'Rules that', 'f': 'furious', 'a': 'anger'}, msgs=[{'t': '[Mojang] We will enforce the licence agreement', 'c': YEL, 'at': ['e', -.2]}, {'t': 'In place for three years', 'c': '#aaaaaa', 'at': ['r', 0]}, {'who': 'player', 't': 'This is ridiculous', 'at': ['f', -.3]}, {'who': 'player', 't': 'Thanks for nothing', 'at': ['f', .5]}, {'who': 'player', 't': 'This is on you, Notch', 'c': RED, 'at': ['a', -.2]}]),
]
P6 = era(6) + [
 CP(6, 'What would you do with two and a half billion dollars?', NOTCH[0]),
 D('tweet', ['p6_01', 'p6_02'], 'mc_chat', cues={'a': 'Anyone want', 'g': 'Getting hate'}, msgs=[{'who': 'notch', 't': 'Anyone want to buy my share of Mojang', 'at': ['a', -.1]}, {'who': 'notch', 't': 'so I can move on with my life?', 'at': ['a', 1.6]}, {'who': 'notch', 't': 'Getting hate for trying to do the right thing is not my gig.', 'c': YEL, 'at': ['g', -.1]}], bar='', s=44),
 D('share', ['p6_03'], 'mc_stack', cues={'j': 'joke', 's': 'seventy-one'}, title='His share of Mojang', icon='gold', n=19, per=None, at=['s', -.5], dur=1.6, total='71 percent', totalAt=['s', .9]),
 D('call', ['p6_04', 'p6_05'], 'mc_servers', cues={'m': 'Microsoft executive', 'a': 'Activision', 'e': 'Electronic Arts'}, title='Interested', rows=[{'icon': 'globe', 'name': 'Microsoft', 'motd': '"Is he serious?"', 'mc': YEL, 'players': 'Calling', 'at': ['m', -.3]}, {'icon': 'globe', 'name': 'Activision Blizzard', 'motd': 'Also asking', 'players': 'Calling', 'at': ['a', -.1]}, {'icon': 'globe', 'name': 'Electronic Arts', 'motd': 'Also asking', 'players': 'Calling', 'at': ['e', -.1]}]),
 D('lego2', ['p6_05b'], 'mc_trade', cues={'l': 'Lego', 'm': 'more than two billion', 's': 'stepped back'}, title='Lego\'s offer?', give=[{'icon': 'brick', 'label': 'Lego', 'at': ['l', -.1]}], get={'icon': 'cross', 'label': 'Stepped back'}, dealAt=['s', -.2], foot='Microsoft offered more than $2 billion', footAt=['m', -.2]),
 D('announce', ['p6_06'], 'mc_trade', cues={'f': 'fifteenth', 'm': 'Microsoft would buy', 'b': 'two and a half'}, title='15 September 2014', bg='c_msft92', keep=True, b=.9, give=[{'icon': 'money', 'n': '2.5B', 'label': '$2.5 billion', 'at': ['b', -.3]}], get={'icon': 'grass', 'label': 'Mojang and Minecraft'}, dealAt=['b', 1.2]),
 D('leave', ['p6_07'], 'mc_hotbar', cues={'a': 'All three', 'l': 'would leave'}, items=[{'icon': 'door', 'label': 'The founder: leaving', 'at': ['a', .2]}, {'icon': 'door', 'label': 'His co-founder: leaving', 'at': ['a', .8]}, {'icon': 'door', 'label': 'The chief executive: leaving', 'c': YEL, 'at': ['l', -.3]}]),
 D('downloads', ['p6_08'], 'mc_debug', cues={'h': 'one hundred million', 'x': 'Xbox three sixty', 't': 'two billion'}, title='Microsoft, 15 September 2014', lines=[{'k': 'Downloads on PC alone', 'to': 100, 'unit': ' million+', 'at': ['h', -.4]}, {'k': 'Hours played on Xbox 360 (two years)', 'to': 2, 'unit': ' billion+', 'vc': YEL, 'at': ['t', -.4], 'dur': 1.0}]),
 who('nadella', ['p6_09'], 'p_nadella', 'Satya Nadella', '"It is an open world platform"', pos='50% 20%'),
 who('spencer', ['p6_10'], 'p_spencer', 'Phil Spencer', 'Head of Xbox: every platform, including PlayStation', pos='50% 20%'),
 D('post2', ['p6_11', 'p6_12'], 'mc_book', cues={'r': 'real game developer', 'f': 'because it\'s fun'}, head='notch.net, September 2014', lines=[{'t': '"I don\'t see myself as a', 'at': ['r', -1.0], 'type': 1.0}, {'t': 'real game developer.', 'at': ['r', -.1], 'type': .8}, {'t': 'I make games because it\'s fun."', 'at': ['f', -1.2], 'type': 1.2}]),
 D('nerd', ['p6_13'], 'mc_book', cues={'e': 'entrepreneur', 'c': 'C E O', 'n': 'nerdy'}, head='notch.net, September 2014', page='Page 2 of 3', lines=[{'t': '"I\'m not an entrepreneur.', 'at': ['e', -.6], 'type': .9}, {'t': 'I\'m not a CEO.', 'at': ['c', -.5], 'type': .6}, {'t': 'I\'m a nerdy computer programmer who likes to have opinions on Twitter."', 'at': ['n', -.4], 'type': 2.6}]),
 D('sanity2', ['p6_14'], 'mc_sign', cues={'m': 'money', 's': 'sanity'}, bg=NOTCH[1], keep=True, b=.75, lines=[{'t': '"It\'s not about', 'at': ['m', -.9]}, {'t': 'the money.', 'at': ['m', -.2]}, {'t': 'It\'s about', 'at': ['s', -.7]}, {'t': 'my sanity."', 'at': ['s', -.2], 'c': '#7a0000'}], x=1250, y=150, w=620, s=50),
 D('belongs', ['p6_15'], 'mc_book', cues={'m': 'Microsoft now', 'b': 'much bigger sense', 'a': 'all of you'}, head='notch.net, September 2014', page='Page 3 of 3', lines=[{'t': '"In one sense, it belongs to Microsoft now.', 'at': ['m', -1.4], 'type': 1.6}, {'t': 'In a much bigger sense,', 'at': ['b', -.4], 'type': .9}, {'t': 'it\'s belonged to all of you for a long time."', 'at': ['a', -1.0], 'type': 1.6}], sign='Notch', signAt=['a', 1.4]),
 D('done', ['p6_16', 'p6_17'], 'mc_rows', cues={'d': 'deal was done', 'p': 'one point eight', 'o': 'three hundred', 'm': 'a hundred million'}, title='November 2014: the deal is done', rows=[{'icon': 'gold', 'label': 'The founder (71%)', 'v': '$1.8 billion', 'c': '#1a6a00', 'at': ['p', -.4]}, {'icon': 'gold', 'label': 'His co-founder', 'v': '$300 million', 'at': ['o', -.3]}, {'icon': 'gold', 'label': 'The chief executive', 'v': '$100 million', 'at': ['m', -.3]}]),
 D('beverly', ['p6_18'], 'mc_trade', cues={'d': 'December', 's': 'seventy million', 'r': 'record', 'b': 'Beyoncé'}, title='December 2014', bg='c_beverly', keep=True, b=.95, give=[{'icon': 'money', 'n': '70M', 'label': '$70 million', 'at': ['s', -.3]}], get={'icon': 'door', 'label': 'A house in Beverly Hills'}, dealAt=['s', .9], foot='A Beverly Hills record at the time. Reportedly outbid Beyoncé and Jay-Z', footAt=['b', -.6]),
]
P7 = era(7) + [
 CP(7, 'What happens to an indie game inside Microsoft?', 'g_edu_02'),
 P('jeb2', ['p7_01', 'p7_02']),
 D('story', ['p7_03'], 'mc_book', cues={'m': 'more Minecraft', 'o': 'October 2015', 't': 'Telltale'}, head='October 2015', lines=[{'t': 'Minecraft: Story Mode', 'at': ['t', -.2], 'type': .8}, {'t': 'by Telltale Games', 'at': ['t', .8], 'type': .7}, {'t': 'A story told in episodes', 'at': ['t', 2.4], 'type': .9}]),
 D('hundred', ['p7_04'], 'mc_xp', cues={'j': 'June 2016', 'o': 'one hundred million'}, at=['o', -.6], dur=1.6, from_=17, to=100, unit='M', label='Copies sold, June 2016'),
 D('holo', ['p7_04b'], 'mc_toast', cues={'e': 'E3', 'h': 'HoloLens'}, big=True, items=[{'icon': 'star', 'title': 'E3, June 2015', 't': 'Minecraft on HoloLens', 'at': ['h', -.3]}]),
 D('london', ['p7_04c'], 'mc_servers', cues={'l': 'London', 't': 'Ten thousand', 'g': 'Guinness'}, title='MineCon 2015', rows=[{'icon': 'gold_ore', 'name': 'MineCon 2015, London', 'motd': 'Largest convention for a single video game (Guinness)', 'mc': YEL, 'to': 10000, 'of': '10000', 'at': ['t', -.4], 'dur': 1.3}]),
 D('edu2', ['p7_04d'], 'mc_trade', cues={'j': 'January 2016', 'b': 'bought MinecraftEdu', 's': 'seven thousand'}, title='January 2016', give=[{'icon': 'money', 'label': 'Microsoft', 'at': ['b', -.3]}], get={'icon': 'book', 'label': 'MinecraftEdu'}, dealAt=['b', .8], foot='Already in 7,000+ classrooms, in 40+ countries', footAt=['s', -.4]),
 D('edu', ['p7_05'], 'mc_load', cues={'n': 'November 2016', 'c': 'classrooms'}, title='Minecraft: Education Edition', bg='g_edu_02', bar={'at': ['n', -.2], 'dur': 2.4, 'txt': 'Opening classrooms', 'pct': True}, lines=[{'t': 'November 2016', 'at': ['n', .2]}]),
 D('china', ['p7_05b'], 'mc_xp', cues={'c': 'China', 'n': 'NetEase', 's': 'seven hundred million'}, at=['s', -.6], dur=1.8, to=700, unit='M', label='China Edition: registered accounts', sub='Free to play, run by NetEase (September 2023)', subAt=['n', 0]),
 D('live', ['p7_06'], 'mc_servers', cues={'l': 'last time', 'b': 'livestream', 'm': 'Minecraft Live'}, title='MineCon', bg='c_minecon15', keep=True, b=.85, rows=[{'icon': 'gold_ore', 'name': 'MineCon 2016', 'motd': 'The last one in person', 'players': 'Closed', 'bars': 0, 'at': ['l', -.3]}, {'icon': 'globe', 'name': 'Minecraft Live', 'motd': 'A livestream instead', 'mc': YEL, 'players': 'Online', 'at': ['m', -.2]}]),
 D('bedrock', ['p7_07'], 'mc_craft', cues={'b': 'Better Together', 'p': 'phone', 'w': 'Windows ten', 'x': 'Xbox One', 'e': 'Bedrock', 'f': 'finally play'}, title='Better Together, 20 September 2017', items=[{'icon': 'phone', 'label': 'Phones', 'slot': 0, 'at': ['p', -.1]}, {'icon': 'pc', 'label': 'Windows 10', 'slot': 4, 'at': ['w', -.1]}, {'icon': 'pad', 'label': 'Xbox One', 'slot': 8, 'at': ['x', -.1]}], res={'icon': 'bedrock', 'label': 'Bedrock Edition', 'sub': 'Play together, across devices', 'at': ['e', -.1]}),
 D('java', ['p7_08'], 'mc_title', cues={'j': 'Java Edition', 't': 'two Minecrafts'}, title='MINECRAFT', sub='Java Edition', buttons=['Java Edition', 'Bedrock Edition'], hot=0, splash='Two Minecrafts!', splashAt=['t', -.2], s=170),
 D('market', ['p7_08b'], 'mc_debug', cues={'m': 'Marketplace', 'o': 'one point seven', 'f': 'five hundred million'}, title='Minecraft Marketplace (2017)', lines=[{'k': 'Downloads by 2022', 'to': 1.7, 'dec': 1, 'unit': ' billion', 'at': ['o', -.4]}, {'k': 'Sales by 2022', 'pre': '$', 'to': 500, 'unit': ' million', 'vc': YEL, 'at': ['f', -.4]}]),
 D('mario', ['p7_08c'], 'mc_toast', cues={'s': 'Super Mario'}, big=True, items=[{'icon': 'star', 'title': 'Wii U Edition, 2016', 't': 'Super Mario pack', 'at': ['s', -.2]}]),
 D('controversy', ['p7_09'], 'mc_hearts', cues={'s': 'since 2016', 'c': 'controversy'}, from_=10, to=3, at=['s', -.2], dur=3.4, label='From 2016: public controversy', dy=380, lines=[{'t': 'Posts about feminism, race and transgender people', 'at': ['s', .6]}], bg=NOTCH[0], keep=True, b=.55),
 D('aquatic', ['p7_09b'], 'mc_hotbar', cues={'u': 'Update Aquatic', 'c': 'coral', 't': 'turtles', 'd': 'dolphins', 's': 'shipwrecks'}, items=[{'icon': 'water', 'label': 'Coral', 'at': ['c', -.1]}, {'icon': 'water', 'label': 'Turtles', 'at': ['t', -.1]}, {'icon': 'water', 'label': 'Dolphins', 'at': ['d', -.1]}, {'icon': 'planks', 'label': 'Shipwrecks', 'at': ['s', -.1]}], label='Update Aquatic, 2018', labelAt=['u', -.2]),
 D('copies18', ['p7_09c'], 'mc_debug', cues={'h': 'hundred and forty-four', 's': 'seventy-four'}, title='January 2018 (Mojang)', lines=[{'k': 'Copies sold', 'to': 144, 'unit': ' million', 'at': ['h', -.5]}, {'k': 'Players a month', 'to': 74, 'unit': ' million', 'vc': YEL, 'at': ['s', -.5]}]),
 D('pillage', ['p7_09d'], 'mc_map', cues={'v': 'Village and Pillage', 'r': 'raiders'}, title='Village and Pillage, 2019', pins=[{'x': .4, 'y': .45, 't': 'Rebuilt villages', 'at': ['v', .6]}, {'x': .6, 'y': .6, 't': 'Raiders', 'c': '#e02020', 'at': ['r', -.2]}]),
 D('removed', ['p7_10'], 'mc_book', cues={'r': 'removed mentions', 'e': 'end credits'}, head='2019', lines=[{'t': 'Mentions of his name: removed.', 'at': ['r', -.2], 'type': 1.0, 'c': '#7a0000'}, {'t': 'All except one,', 'at': ['e', -1.2], 'type': .6}, {'t': 'in the end credits.', 'at': ['e', -.2], 'type': .7}]),
 D('ten', ['p7_11'], 'mc_xp', cues={'t': 'turned ten', 's': 'one hundred and seventy-six', 'b': 'best-selling'}, at=['s', -.6], dur=1.6, from_=100, to=176, unit='M', label='Copies sold, May 2019 (ten years)', sub='The best-selling video game of all time', subAt=['b', -.2]),
 D('notinvited', ['p7_12'], 'mc_chat', cues={'n': 'not invited'}, msgs=[{'t': 'Minecraft: 10th anniversary', 'c': YEL, 'at': .3}, {'t': 'Persson was not invited', 'c': RED, 'at': ['n', -.4]}]),
 D('earth', ['p7_13'], 'mc_map', cues={'e': 'Minecraft Earth', 'r': 'real world'}, title='Minecraft Earth, announced May 2019', pins=[{'x': .3, 'y': .35, 't': 'Blocks', 'at': ['e', .2]}, {'x': .62, 'y': .55, 't': 'in the real world', 'at': ['r', -.3]}, {'x': .45, 'y': .75, 't': 'through your phone', 'at': ['r', .4]}]),
]
P8 = era(8) + [
 CP(8, 'How do you grow the biggest game ever made?', 'c_mclive26'),
 D('two', ['p8_01'], 'mc_debug', cues={'e': 'eleventh', 't': 'two hundred million', 'p': 'a month'}, title='May 2020, the 11th birthday', lines=[{'k': 'Copies sold', 'to': 200, 'unit': ' million', 'at': ['t', -.6]}, {'k': 'Players a month', 'to': 126, 'unit': ' million', 'vc': YEL, 'at': ['p', -1.2]}]),
 D('studios', ['p8_01b'], 'mc_title', cues={'s': 'Mojang Studios'}, title='MOJANG STUDIOS', sub='The new name, 17 May 2020', buttons=[], splash='Several studios!', splashAt=['s', .4], s=150),
 D('rtx', ['p8_01c'], 'mc_hotbar', cues={'n': 'Nvidia', 'r': 'ray tracing', 'l': 'real light', 'f': 'reflections'}, items=[{'icon': 'torch', 'label': 'Real light', 'at': ['l', -.1]}, {'icon': 'water', 'label': 'Reflections', 'at': ['f', -.1]}], label='Ray tracing, April 2020', sub='A test version, with Nvidia', labelAt=['r', -.3]),
 D('library', ['p8_01d'], 'mc_title', cues={'m': 'March 2020', 'r': 'Reporters', 'u': 'Uncensored Library'}, title='THE UNCENSORED LIBRARY', buttons=[], splash='March 2020', splashAt=['m', 0], version='Reporters Without Borders', versionAt=['r', -.2], s=120),
 D('banned', ['p8_01e'], 'mc_rows', cues={'b': 'blocked', 'e': 'Egypt', 'v': 'Vietnam'}, title='Banned journalism', rows=[{'icon': 'cross', 'label': 'Where news sites are blocked', 'c': '#a00000', 'at': ['b', -.3]}, {'icon': 'book', 'label': 'Egypt, Mexico, Russia', 'at': ['e', -.2]}, {'icon': 'book', 'label': 'Saudi Arabia, Vietnam', 'at': ['v', -1.0]}]),
 P('writers', ['p8_01f']),
 D('built', ['p8_01g'], 'mc_xp', cues={'t': 'two hundred and fifty', 'f': 'twenty-four'}, at=['t', -.5], dur=1.6, to=250, unit='h', label='Hours to build it', sub='An international team of 24'),
 D('dungeons', ['p8_02'], 'mc_toast', cues={'s': 'same month', 'd': 'Minecraft Dungeons'}, big=True, items=[{'icon': 'sword', 'title': 'May 2020', 't': 'Minecraft Dungeons', 'at': ['d', -.2]}]),
 D('nether2', ['p8_02b'], 'mc_dig', cues={'j': 'June 2020', 'b': 'new biomes', 't': 'ten years'}, title='The Nether', layers=[{'tex': 'netherrack', 'label': 'The Nether, 2010', 'at': .3}, {'tex': 'netherrack', 'label': 'Nether Update, 2020', 'sub': 'New biomes, new creatures', 'c': YEL, 'at': ['b', -.4]}]),
 D('mau', ['p8_03'], 'mc_xp', cues={'a': 'April 2021', 'o': 'one hundred and forty'}, at=['o', -.6], dur=1.6, from_=126, to=140, unit='M', label='Monthly players, April 2021'),
 D('split', ['p8_03b'], 'mc_rows', cues={'s': 'split it in two', 'j': 'in June', 'n': 'in November'}, title='Caves and Cliffs, 2021: one update, two parts', rows=[{'icon': 'pick', 'label': 'Part one', 'v': 'June 2021', 'at': ['j', -.2]}, {'icon': 'pick', 'label': 'Part two', 'v': 'November 2021', 'at': ['n', -.2]}]),
 D('crunch', ['p8_03c'], 'mc_book', cues={'c': 'avoid crunch', 'p': 'pandemic'}, head='Mojang, 2021: why', lines=[{'t': 'To avoid crunch.', 'at': ['c', -.4], 'type': .7}, {'t': 'The pandemic made working together harder.', 'at': ['p', -.3], 'type': 1.4}]),
 D('earthend', ['p8_04'], 'mc_dead', cues={'d': 'did not last', 's': 'shut down', 'f': 'free copy'}, at=['s', -.3], title='Minecraft Earth', sub='Shut down, 30 June 2021', subAt=['s', 1.4], buttons=['Free copy of Minecraft for buyers']),
 P('pandemic', ['p8_04b'], post=.6),
 D('trillion', ['p8_05'], 'mc_servers', cues={'l': 'late 2021', 't': 'one trillion'}, title='YouTube', rows=[{'icon': 'film', 'name': 'Minecraft videos', 'motd': 'Views, late 2021', 'mc': YEL, 'players': '1,000,000,000,000', 'at': ['t', -.4]}]),
 D('trillion2', ['p8_05b'], 'mc_xp', cues={'o': 'one and a half'}, at=['o', -.5], dur=1.6, from_=1, to=1.5, dec=1, unit=' trillion', label='Minecraft views on YouTube, 2024'),
 D('hypixel', ['p8_05c'], 'mc_servers', cues={'h': 'Hypixel', 't': 'thirty-nine million', 'a': 'About half'}, title='Server list', rows=[{'icon': 'grass', 'name': 'Hypixel', 'motd': 'Different players, all time (2025)', 'mc': YEL, 'players': '38.7 million', 'at': ['t', -.6]}, {'icon': 'globe', 'name': 'About half', 'motd': 'of everyone who bought Java Edition (its estimate)', 'players': '', 'at': ['a', -.1]}]),
 D('hytale', ['p8_05d', 'p8_05e'], 'mc_rows', cues={'h': 'Hytale', 'r': 'Riot Games', 'c': 'cancelled it', 'b': 'bought it back', 'e': 'early access'}, title='Hytale', rows=[{'icon': 'cross', 'label': 'Cancelled by Riot Games', 'v': 'June 2025', 'c': '#a00000', 'at': ['c', -.2]}, {'icon': 'key', 'label': 'Bought back by its founder', 'v': 'November 2025', 'at': ['b', -.3]}, {'icon': 'check', 'label': 'Early access', 'v': 'January 2026', 'c': '#1a6a00', 'at': ['e', -.2]}]),
 D('legends', ['p8_06'], 'mc_hearts', cues={'a': 'April 2023', 'l': 'Legends', 's': 'stopped receiving'}, from_=10, to=0, at=['s', -.2], dur=2.0, label='Minecraft Legends', lines=[{'t': 'Out in April 2023', 'at': ['a', 0]}, {'t': 'Last update: January 2024', 'c': RED, 'at': ['s', .4]}]),
 D('three', ['p8_07'], 'mc_xp', cues={'o': 'October 2023', 't': 'three hundred million'}, at=['t', -.6], dur=1.6, from_=200, to=300, unit='M', label='Copies sold, October 2023'),
 D('mobvote', ['p8_07b', 'p8_07c'], 'mc_rows', cues={'s': 'Since 2017', 'l': 'left out', 'c': 'a crab', 'a': 'an armadillo', 'p': 'a penguin'}, title='Mob vote, October 2023', rows=[{'icon': 'heart', 'label': 'Crab', 'at': ['c', -.1]}, {'icon': 'heart', 'label': 'Armadillo', 'at': ['a', -.1]}, {'icon': 'heart', 'label': 'Penguin', 'at': ['p', -.1]}]),
 D('petition', ['p8_07d'], 'mc_xp', cues={'s': 'sixth of October', 't': 'three hundred thousand', 'f': 'five hundred and thirty'}, at=['t', -.6], dur=3.4, to=530000, unit='+', label='Signatures to end the mob vote', sub='Petition opened 6 October 2023', subAt=['s', -.1]),
 D('retired', ['p8_07e'], 'mc_dead', cues={'r': 'retired'}, at=['r', -.3], title='Mob vote', sub='Retired, September 2024', buttons=[]),
 D('drops', ['p8_08'], 'mc_days', cues={'o': 'one big update', 's': 'smaller game drops', 'y': 'several times'}, at=['s', -.3], dur=3.4, from_=1, to=4, label='One big update a year...', sub='...or game drops, several times a year', subAt=['s', .2]),
 D('vibrant', ['p8_09'], 'mc_hotbar', cues={'v': 'Vibrant Visuals', 'd': 'Dynamic shadows', 'r': 'reflections', 'f': 'fog', 'e': 'expensive'}, items=[{'icon': 'torch', 'label': 'Dynamic shadows', 'at': ['d', -.1]}, {'icon': 'water', 'label': 'Reflections', 'at': ['r', -.1]}, {'icon': 'potion', 'label': 'Fog', 'at': ['f', -.1]}], label='Vibrant Visuals, 2025', sub='No expensive graphics card needed', labelAt=['v', -.2]),
 D('chase', ['p8_09b'], 'mc_toast', cues={'c': 'Chase the Skies'}, big=True, items=[{'icon': 'star', 'title': 'June 2025', 't': 'Vibrant Visuals arrive with Chase the Skies', 'at': ['c', -.3]}]),
 D('film', ['p8_10', 'p8_11'], 'mc_xp', cues={'f': 'a film', 't': 'three hundred and thirteen', 'r': 'record'}, at=['t', -.6], dur=1.6, to=313, cur='$', unit='M', label='A Minecraft Movie: first week, worldwide', sub='A record for a video game adaptation', subAt=['r', -.2]),
 P('stars', ['p8_11b'], ['p_momoa'], label='Jason Momoa', sub='A Minecraft Movie, 2025', li=0, still=True, pos='50% 22%'),
 D('critics', ['p8_12', 'p8_13'], 'mc_hearts', cues={'f': 'forty-seven', 'n': 'nine hundred'}, from_=10, to=4.7, at=['f', -.4], dur=1.6, label='Critics who liked it: 47%', lines=[{'t': 'Worldwide box office: $961 million', 'c': YEL, 'at': ['n', -.4]}]),
 D('sequel', ['p8_14'], 'mc_days', cues={'s': 'sequel', 't': 'twenty-third'}, at=['s', -.2], dur=2.2, from_=1, to=23, label='The sequel: 23 July 2027'),
]
P9 = era(9) + [
 CP(9, 'Is Minecraft ever going to be finished?', 'c_mclive26'),
 D('drops26', ['p9_01'], 'mc_toast', cues={'t': 'Tiny Takeover', 'c': 'Chaos Cubed'}, items=[{'icon': 'cake', 'title': 'Game drop, March 2026', 't': 'Tiny Takeover', 'at': ['t', -.2]}, {'icon': 'potion', 'title': 'Game drop, June 2026', 't': 'Chaos Cubed', 'at': ['c', -.2]}]),
 D('park', ['p9_02'], 'mc_map', cues={'m': 'Merlin', 'w': 'Minecraft World', 'c': 'Chessington', 'o': 'opening in 2027'}, bg='c_chessington', keep=True, b=.8, title='Minecraft World', pins=[{'x': .55, 'y': .45, 't': 'Chessington World of Adventures', 'at': ['c', -.2]}, {'x': .4, 'y': .65, 't': 'Opening 2027', 'c': '#2bd42b', 'at': ['o', -.2]}]),
 D('squared', ['p9_03'], 'mc_title', cues={'r': 'Rotterdam', 's': 'Squared'}, title='MOVIE SQUARED', sub='A Minecraft Movie Squared: the sequel', buttons=[], splash='TwitchCon, May 2026', splashAt=['r', -.2], s=150, bg='c_mclive26'),
 D('sift', ['p9_04', 'p9_04b'], 'mc_dig', cues={'s': 'The Sift', 'f': 'fourteen years', 'c': 'coming in 2027', 'd': 'Deep Freeze'}, title='Minecraft Live, 26 September 2026', layers=[{'tex': 'grass', 'label': 'The Overworld', 'at': .3}, {'tex': 'netherrack', 'label': 'The Nether, 2010', 'at': ['s', -.6]}, {'tex': 'obsidian', 'label': 'The End, 2011', 'at': ['s', -.2]}, {'tex': 'sand', 'label': 'The Sift, 2027', 'sub': 'The first new dimension in 14+ years', 'c': YEL, 'at': ['f', -.4]}, {'tex': 'water', 'label': 'Next drop: Deep Freeze', 'at': ['d', -.2]}]),
 D('dungeons2', ['p9_05'], 'mc_toast', cues={'d': 'Dungeons Two', 't': 'three days later'}, big=True, items=[{'icon': 'sword', 'title': '29 September 2026', 't': 'Minecraft Dungeons II', 'at': ['d', -.2]}]),
 D('fourtwofive', ['p9_06', 'p9_07'], 'mc_debug', cues={'f': 'four hundred and twenty-five', 't': 'three hundred thousand', 'e': 'every single day'}, title='September 2026', lines=[{'k': 'Copies sold', 'to': 425, 'unit': ' million+', 'at': ['f', -.6]}, {'k': 'New players, every day', 'to': 300000, 'unit': '+', 'vc': YEL, 'at': ['t', -.6]}]),
 P('jebnow', ['p9_08']),
 D('xbox', ['p9_08b', 'p9_08c'], 'mc_rows', cues={'j': 'July 2026', 'x': 'Xbox division', 'o': 'that October', 'c': 'chief executive'}, title='Mojang Studios, 2026', rows=[{'icon': 'pad', 'label': 'Reports directly to the Xbox division', 'v': 'July', 'at': ['x', -.4]}, {'icon': 'crown', 'label': 'A new chief executive, from Reddit', 'v': 'October', 'at': ['c', -.2]}]),
 P('notchnow', ['p9_09', 'p9_10'], [NOTCH[1]], label='Markus Persson', sub='A billionaire, with a studio of his own', li=0, still=True, pos='50% 22%'),
 D('poll', ['p9_10b'], 'mc_chat', cues={'j': 'January 2025', 'w': 'whether he should', 'm': 'Most of them'}, msgs=[{'who': 'notch', 't': 'Should I make a spiritual successor to Minecraft?', 'at': ['w', -.1]}, {'t': 'Poll on X, January 2025: most said yes', 'c': YEL, 'at': ['m', -.1]}], bar=''),
 D('levers', ['p9_10c'], 'mc_book', cues={'d': 'Days later', 's': 'sad nostalgia', 'l': 'Levers and Chests'}, head='Days later', lines=[{'t': 'Successors are "always kinda sad nostalgia dumps."', 'at': ['s', -1.6], 'type': 1.6}, {'t': 'Instead: Levers and Chests, a dungeon game', 'c': '#7a0000', 'at': ['l', -.5], 'type': 1.2}]),
 D('abandon', ['p9_11'], 'mc_book', cues={'b': 'Back in 2014', 'a': 'abandon it'}, head='notch.net, 2014', lines=[{'t': '"If I ever accidentally make something that seems to gain traction,', 'at': ['b', 1.2], 'type': 2.6}, {'t': 'I\'ll probably abandon it immediately."', 'at': ['a', -1.4], 'type': 1.4}]),
 D('began', ['p9_12'], 'mc_hotbar', cues={'g': 'grass', 'c': 'cobblestone', 'b': 'browser window'}, items=[{'icon': 'grass', 'label': 'Grass', 'at': ['g', -.1]}, {'icon': 'cobble', 'label': 'Cobblestone', 'at': ['c', -.1]}], label='17 May 2009', sub='In a browser window', labelAt=['b', -.3]),
 D('seventeen', ['p9_13'], 'mc_xp', cues={'s': 'Seventeen years', 'b': 'best-selling'}, at=['s', -.2], dur=2.2, to=425, unit='M', label='Seventeen years later', sub='The best-selling video game ever made', subAt=['b', -.2]),
 D('building', ['p9_14'], 'mc_world', cues={'s': 'still being built', 'o': 'One block'}, at=['s', -.3], dur=4.4, n=6, s=64, label='Still being built', sub='One block at a time', subAt=['o', -.1], post=1.2),
 P('subscribe', ['p9_15'], None, label='Subscribe to Tropic Games', sub='Which game should we tell next?', post=1.6),
]
PARTS = {1: COLD + P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
if __name__ == '__main__':
    shots_json(); todo = [int(a) for a in sys.argv[1:]] or list(PARTS)
    for n in todo:
        first = build(PARTS[n], f'rs_p{n}', quiet=True)
        for spec, bs in zip(PARTS[n], first):
            if '_v' in spec: fill(spec, bs)
        for spec in PARTS[n]: spec.pop('_v', None)
        build(PARTS[n], f'rs_p{n}', quiet=True)
    have_ = [n for n in PARTS if os.path.exists(f'{ROOT}/rm/src/rs_p{n}.json')]
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    # what the film shows: real pictures alone, with a label, behind a device or a capture card
    tot = {}; rows = []
    for n in sorted(PARTS):
        r = {k: len(STAT.get((n, k), [])) - VREPL.get((n, k), 0) for k in ('alone', 'labelled', 'behind', 'capture')}; rows.append((n, r))
        for k, v in r.items(): tot[k] = tot.get(k, 0) + v
        print('part', n, r)
    vs = {}
    for n, kind, c, L in VUSE: vs.setdefault(n, {}).setdefault(kind, []).append(L)
    for n in sorted(vs): print('footage part', n, {k: (len(v), round(sum(v), 1)) for k, v in vs[n].items()})
    al = [L for n, kind, c, L in VUSE if kind in ('alone', 'labelled')]; bh = [L for n, kind, c, L in VUSE if kind == 'behind']
    print('footage full frame: %d clips, %.1f s (%.2f min) | behind devices: %d clips, %.1f s | different clips used %d' % (len(al), sum(al), sum(al) / 60, len(bh), sum(bh), len({c for _, _, c, _ in VUSE})))
    json.dump(dict(per_part={n: {k: [len(v), round(sum(v), 1)] for k, v in vs[n].items()} for n in vs}, full_frame=[len(al), round(sum(al), 1)], behind=[len(bh), round(sum(bh), 1)], used=sorted({c for _, _, c, _ in VUSE})), open(f'{ROOT}/h1/footage_count.json', 'w'), indent=1)
    print('still pictures: total', tot, '| full frame', tot['alone'] + tot['labelled'])
    json.dump(dict(parts={n: r for n, r in rows}, total=tot, full_frame=tot['alone'] + tot['labelled']), open(f'{ROOT}/h1/picture_count.json', 'w'), indent=1)
