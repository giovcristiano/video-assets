"""The Entire Story of Stardew Valley: scene specs for every part.   H1_VOICE=vincent python3 h1/build.py [part ...]
Part 1 = cold open + chapter 1, parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: ConcernedApe's own screenshots, trailer frames and blog pictures (keys in h1/pools.json), free-licence photographs (credits in h1/photos.json),
captures of his own blog posts (rm/public/a/shots), and the film's own Stardew devices (rm/src/sd.jsx). No character is drawn; nobody is named on a card without a photograph."""
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT, D as DUR
from bk import *
PO = json.load(open(f'{ROOT}/h1/pools.json'))
def pool(*gs, skip=()): return [k for g in gs for k in PO.get(g, []) if k not in skip and PHOTOS.get(k, {}).get('lum', 99) >= 78 and PHOTOS.get(k, {}).get('dark', 0) <= .18]   # nothing dark behind a menu or between scenes
DARK = {'ss_04', 'yan_192', 'b201221_01', 'b191126_02', 'b191126_10', 'tr0_056', 'tr0_057', 'tr0_058', 'ycon_033', 'ycon_034', 'ss_01', 'ss_03', 'ss_07', 'ss_09', 'pk_nightmarket', 'ss_08', 'ss_14'}     # night scenes: fine alone, too dark behind a menu
POOL = {1: pool('tr', 'ss', skip=DARK), 2: pool('e2012', 'e2013', skip={'yan_009', 'yan_010'}) + pool('tr', skip=DARK)[:14], 3: pool('e2013', 'e2014', 'y14', 'b13', 'b14', 'e2015', 'b15'), 4: pool('tr', 'ss', 'e2016', skip=DARK)[10:],
        5: pool('ycon', 'y11', 'e11', 'b16', skip=DARK), 6: pool('ymp', 'pk', 'emp', 'b18', skip=DARK), 7: pool('ss', 'pk', 'ycon', skip=DARK), 8: pool('e14', 'e15', 'e16', 'b19', 'b20', 'y11', skip=DARK), 9: pool('e16', 'eten', 'pk', 'ss', 'e15', skip=DARK)}
ERA = {'n': 1, 'i': {k: 0 for k in POOL}}
# ---- real moving footage (h1/clips.py): which sources each chapter draws on, in order; a clip is not shown twice until its source has run out
CJ = json.load(open(f'{ROOT}/h1/clips.json')) if os.path.exists(f'{ROOT}/h1/clips.json') else {'clips': {}, 'pools': {}}
CL, VP = CJ['clips'], {k: [c for c in v if os.path.exists(f'{ROOT}/rm/public/a/vid/{c}.mp4')] for k, v in CJ['pools'].items()}
VERA = {1: ['tr', 'ycon'], 2: ['a12', 'tr'], 3: ['a13', 'a14', 'y14', 'a15'], 4: ['tr', 'ycon'], 5: ['ycon', 'y11', 'tr'], 6: ['ymp', 'y11'], 7: ['y11', 'ycon', 'tr'], 8: ['alate', 'ymp', 'y11'], 9: ['alate', 'ycon', 'tr']}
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
GAME = ('tr0_', 'yan_', 'ss_', 'pk_', 'y11_', 'ymp_', 'ycon_', 'y14_')
VREPL = {}
def refs(o, cues, acc):
    """every cue time a device refers to (['key', offset] anywhere inside it), with the time its typing or rolling takes"""
    if isinstance(o, dict):
        for k_, v in o.items():
            if k_ in ('at', 'bad', 'runAt', 'footAt', 'subAt', 'signAt', 'done') and isinstance(v, (list, tuple)) and len(v) == 2 and isinstance(v[0], str) and v[0] in cues: acc.append(cues[v[0]] + v[1] + (o.get('type') or 0) + (o.get('dur') or 0))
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
FILL = {2: 2.6, 3: 2.6, 4: 2.6, 6: 2.6, 7: 2.6}        # seconds per full-frame picture in the chapters that have fewer picture scenes
STAT = {}
def era(n): ERA['n'] = n; return []
def nxt():
    """the next real picture of the chapter's era, so no two scenes in a row sit on the same one"""
    e = ERA['n']; ok = [x for x in POOL[e] if have(x)] or ['pk_farm_day']; x = ok[ERA['i'][e] % len(ok)]; ERA['i'][e] += 1; return x
def count(kind, src): STAT.setdefault((ERA['n'], kind), []).append(src)
def bars(src): return src.startswith('yan_') and 50 <= int(src[4:]) <= 99        # the 2013 footage in the anniversary video sits between black bars
def org(src): return {'org': '50% 0%'} if bars(src) else {'org': '0% 100%'} if src.startswith('yan_') else {}       # the anniversary video's own year caption sits in the lower left: keep it whole
def first_at(k, dev):
    R = lambda v: isinstance(v, (list, tuple))
    if k == 'sd_hud':
        tm, g = dev.get('time'), dev.get('gold') or {}
        if isinstance(tm, dict) and R(tm.get('at')): return [tm['at'][0], tm['at'][1] - .5]
        return [g['at'][0], g['at'][1] - .8] if R(g.get('at')) else None
    if k == 'sd_fish': return [dev['runAt'][0], dev['runAt'][1] - .8] if R(dev.get('runAt')) else None
    if k == 'sd_inv' and isinstance(dev.get('fill'), dict): f = dev['fill'].get('at'); return [f[0], f[1] - .8] if R(f) else None
    if k in ('sd_rows', 'sd_inv', 'sd_toast', 'sd_talk', 'sd_letter', 'sd_bundle'):
        v = dev.get('rows') or dev.get('items') or dev.get('lines') or []
        if k == 'sd_bundle' and not all(R(i.get('at')) for i in v): return None
        return [v[0]['at'][0], v[0]['at'][1] - .7] if v and R(v[0].get('at')) else None
    return None
def D(sn, vo, k, cues=None, pre=.25, post=.6, gaps=None, bg=None, more=(), b=.92, tail=1.15, **dev):
    """one Stardew device for the scene, over a real picture of the game (the farm draws itself); the device leaves a moment before the cut, so the picture is seen alone"""
    own = k == 'sd_farm'; vsrc = dev.pop('vsrc', None)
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
    if not still and (pics is None or all(p.startswith(GAME + ('yhc_', 'ybg_')) for p in pics)):          # pictures of the game give way to footage of the game
        vmeta = dict(mode='P', vsrc=vsrc, era=ERA['n'], lab=(dict(label=label, **({'sub': sub} if sub else {})) if label else {}))
    else: vmeta = None
    if pics is None: pics = [nxt() for _ in range(n or max(1, round(tot / per)))]
    pics = [p for p in pics if have(p)] or [nxt()]
    while fill and len(pics) < round(tot / FILL.get(ERA['n'], 3.3)): pics.append(nxt())          # a long line keeps cutting to new real pictures of the chapter's era
    sg = tot / len(pics); els = []; li = min(li, len(pics) - 1)
    for i, p in enumerate(pics):
        lab = dict(label=label, **({'sub': sub} if sub else {})) if (label and i == li) else {}
        count('labelled' if lab else 'alone', p)
        els.append(ph(p, round(i * sg, 2), b=1.0, sat=1.0, vig=.22, fade=.3, len=sg + .4, zoom=([1.12, 1.16] if bars(p) else [1.0, 1.05] if p.startswith('yan_') else [1.02, 1.09] if i % 2 == 0 else [1.09, 1.02]), **org(p), **lab, **kw))
    sc = B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, els=els)
    if vmeta: vmeta.update(n=len(pics), kind='labelled' if label else 'alone'); sc['_v'] = vmeta
    return sc
def cap(sn, vo, name, cues=None, post=.6, pre=.25, gaps=None, w=1500, bg=None, maxh=900, **kw):
    """a real page capture on its card, over a real picture of the game; the card is cut to what fits the frame, from the top of the post"""
    from PIL import Image
    bg = bg or nxt(); count('behind', bg); count('capture', name); f = f'{ROOT}/rm/public/a/shots/{name}.png'
    if os.path.exists(f): iw, ih = Image.open(f).size; kw.setdefault('crop', min(ih - kw.get('top', 0), int(maxh * iw / w)))
    return B(sn, vo, pre=pre, post=post, gaps=gaps, flat=True, cues=cues, bg=BG(bg, b=.6, sat=.95), els=[zc(name, .08, w=w, **kw)])
BAR = [('p_barone4', 70, 44, 2.3), ('p_baronec1', 60, 33, 2.6)]; QN = [0]     # where he stands in each Hackfort photograph, and how far to push in
def Q(sn, vo, lines, cues=None, post=.7, **kw):
    """a quote from Eric Barone in the dialogue box, his photograph (Treefort Music Fest, CC BY 2.0) in the portrait panel"""
    ph_ = next((p for p in BAR[QN[0] % len(BAR):] + BAR if have(p[0])), None); QN[0] += 1
    return D(sn, vo, 'sd_talk', cues=cues, post=post, lines=lines, **({'photo': ph_[0], 'px': ph_[1], 'py': ph_[2], 'pz': ph_[3], 'name': 'Eric Barone', 'role': 'ConcernedApe'} if ph_ else {}), **kw)
CHS = ['The Usher', 'A Better Harvest Moon', 'Greenlight', 'February', 'Everywhere', 'Together', 'On His Own', 'Free Updates', 'Ten Years']
YRS = ['1987 to 2011', '2011 to 2012', '2012 to 2015', '2016', '2016 to 2019', '2017 to 2018', '2018 to 2022', '2019 to 2024', '2025 to 2026']
def CP(n, q, photo): count('behind', photo); return CH(n, CHS[n - 1], q, photo=photo, all=CHS, years=YRS)
RED = '#e0352b'

COLD = era(1) + [
 D('launch', ['co01'], 'sd_cal', cues={'a': 'twenty-sixth', 'p': 'fourteen dollars'}, pre=.6, month=2, year=2016, marks=[{'d': 26, 'at': ['a', -.2]}], foot='$14.99 on Steam', footAt=['p', -.2], bg='tr0_029'),
 D('alone', ['co02'], 'sd_inv', cues={'c': 'The code', 'a': 'The art', 'm': 'The music', 'd': 'Every line'}, title='Made by one person', cols=8, rowsN=1,
   items=[{'icon': 'code', 'label': 'The code', 'at': ['c', -.1]}, {'icon': 'brush', 'label': 'The art', 'at': ['a', -.1]}, {'icon': 'note', 'label': 'The music', 'at': ['m', -.1]}, {'icon': 'letter', 'label': 'Every line of dialogue', 'at': ['d', -.1]}]),
 P('taught', ['co03'], ['yan_013', 'yan_052']),
 P('took', ['co04'], None, label='Four and a half years', sub="On an usher's wage"),
 D('sick', ['co05'], 'sd_energy', cues={'s': 'sick of it', 'b': 'was bad'}, title='Near the end', runAt=.3, dur=3.6, to=3, lines=[{'t': 'Sick of it', 'icon': 'clock', 'at': ['s', -.2]}, {'t': '"I thought it was bad"', 'icon': 'cross', 'c': RED, 'at': ['b', -.9]}]),
 D('million', ['co06'], 'sd_hud', cues={'m': 'a million'}, day='April 2016', time='2 months', gold={'to': 1000000, 'at': ['m', -.8], 'dur': 1.3}, label='copies sold'),
 D('fifty', ['co07'], 'sd_farm', cues={'t': 'Ten years', 'f': 'fifty'}, title='Copies sold', season='summer', bars=[{'label': 'After two months', 'v': 1, 'txt': '1 million', 'at': .3, 'c': '#f4e3b0'}, {'label': 'After ten years', 'v': 50, 'txt': '50 million', 'at': ['f', -.9], 'dur': 1.6, 'c': '#e8363a'}]),
 P('free', ['co08'], ['yan_188', 'yan_193'], label='Every content update: free', li=1),
 P('still', ['co09'], ['p_barone1'], label='Eric Barone', sub='ConcernedApe', pos='50% 30%'),
 P('title', ['co10'], ['pk_sdv_titleart'], pre=.4, post=.9, still=True),
 P('hunt', ['co11'], ['c_seattle1'], label='It starts with a job hunt', post=.9),
]
P1 = era(1) + [
 CP(1, 'How do you make a game with no job and no team?', 'c_paramount1'),
 P('born', ['p1_01'], ['c_la', 'c_auburn2', 'c_auburn3'], label='Auburn, Washington', li=1, pre=.4),
 D('snes', ['p1_02'], 'sd_inv', cues={'f': 'Final Fantasy', 'c': 'Chrono', 'e': 'EarthBound'}, bg='c_snes', title='Super Nintendo', cols=8, rowsN=1, b=1.0,
   items=[{'icon': 'sword', 'label': 'Final Fantasy', 'at': ['f', -.1]}, {'icon': 'clock', 'label': 'Chrono Trigger', 'at': ['c', -.1]}, {'icon': 'globe', 'label': 'EarthBound', 'at': ['e', -.1]}]),
 D('hm', ['p1_03'], 'sd_sign', cues={'h': 'Harvest Moon', 'j': 'Japanese'}, bg='c_rainier', at=['h', -.3], text='Harvest Moon', sub='A farming game with almost no fighting', subAt=['j', -.2], b=1.0),
 D('liked', ['p1_04'], 'sd_bundle', cues={'f': 'make friends', 'm': 'get married', 's': 'start a family', 'w': 'The world'}, title='What he liked about it', foot='The world felt alive', footAt=['w', -.2],
   items=[{'icon': 'heart', 'label': 'Friends in town', 'at': ['f', -.1]}, {'icon': 'star', 'label': 'A marriage', 'at': ['m', -.1]}, {'icon': 'cabin', 'label': 'A family', 'at': ['s', -.1]}]),
 D('bands', ['p1_05'], 'sd_toast', cues={'b': 'bands', 'g': 'small adventure'}, bg='p_baronec1', b=1.0, items=[{'icon': 'note', 't': 'Played in bands', 'at': ['b', -.3]}, {'icon': 'pc', 't': '2008: a small adventure game', 'sub': 'Made to go with his duo\'s music', 'at': ['g', -.3]}]),
 P('uwt', ['p1_06'], ['c_tacoma', 'c_uwt1'], label='University of Washington Tacoma', sub='Computer science, class of 2011', li=1),
 D('jobs', ['p1_07'], 'sd_rows', cues={'a': 'applied', 'n': 'did not'}, bg='c_seattle2', title='Programming jobs', b=1.0,
   rows=[{'icon': 'letter', 'label': 'Application', 'v': 'No offer', 'c': RED, 'at': ['a', 0]}, {'icon': 'letter', 'label': 'Application', 'v': 'No offer', 'c': RED, 'at': ['a', .7]}, {'icon': 'letter', 'label': 'Application', 'v': 'No offer', 'c': RED, 'at': ['n', 0]}]),
 P('amber', ['p1_08'], ['c_seattle3', 'c_pretzel'], label='They met working at a pretzel shop', li=1),
 P('usher', ['p1_09'], ['c_paramount1', 'c_paramount3', 'c_paramount4'], label='Paramount Theatre, Seattle', sub='Evening usher, part time'),
 P('practise', ['p1_10'], None, label='The plan: learn C#', sub='By building one small game', ls=54),
 D('resume', ['p1_11'], 'sd_letter', cues={'l': 'a line'}, head='Résumé', lines=[{'t': 'Computer science degree, 2011', 'at': .3, 'type': .8}, {'t': 'Languages: C#', 'at': 1.0, 'type': .5}, {'t': 'Projects: one small game', 'at': ['l', -.2], 'type': .9, 'c': RED}]),
 P('knew', ['p1_12'], ['yan_012', 'yan_015'], post=1.0),
]
P2 = era(2) + [
 CP(2, 'What if the series you loved lost its way?', 'yan_011'),
 D('worse', ['p2_01'], 'sd_rows', cues={'f': 'favourite', 'n': 'nothing since'}, title='Harvest Moon, as he saw it', rows=[{'icon': 'star', 'label': 'Back to Nature', 'v': 'His favourite', 'at': ['f', -.2]}, {'icon': 'leaf', 'label': 'Everything since', 'v': 'Never matched it', 'c': RED, 'at': ['n', -.2]}]),
 P('own', ['p2_02']),
 P('sprout', ['p2_03'], ['yan_009', 'yan_010'], pre=.3, post=1.2, fill=False, still=True),
 D('xna', ['p2_04'], 'sd_rows', cues={'x': 'X N A', 'l': 'Xbox Live'}, bg='c_x360', b=1.0, title='How it was built', rows=[{'icon': 'code', 'label': 'XNA', 'sub': 'A free toolkit from Microsoft', 'at': ['x', -.2]}, {'icon': 'pad', 'label': 'Xbox Live Indie Games', 'sub': 'Where he first thought of releasing it', 'at': ['l', -.3]}]),
 D('order', ['p2_05'], 'sd_bundle', cues={'c': 'single character', 'l': 'patch of land', 'r': 'crops', 'a': 'animals', 'o': 'ore'}, title='Built in this order',
   items=[{'icon': 'star', 'label': 'A character', 'at': ['c', -.1]}, {'icon': 'leaf', 'label': 'A patch of land', 'at': ['l', -.1]}, {'icon': 'sprout', 'label': 'Crops', 'at': ['r', -.1]}, {'icon': 'heart', 'label': 'Animals', 'at': ['a', -.1]}, {'icon': 'pick', 'label': 'Ore', 'at': ['o', -.1]}]),
 P('noplan', ['p2_06']),
 D('hand', ['p2_07'], 'sd_inv', cues={'s': 'every sprite', 'm': 'the music'}, title='Made by hand', cols=8, rowsN=1, items=[{'icon': 'brush', 'label': 'Every sprite', 'sub': 'Drawn in Paint.NET', 'at': ['s', -.2]}, {'icon': 'note', 'label': 'All the music', 'sub': 'No formal training', 'at': ['m', -.2]}]),
 D('letter', ['p2_08'], 'sd_letter', cues={'g': 'grandfather', 's': 'Stardew Valley'}, bg='tr0_011', head='The game opens with a letter', lines=[{'t': '"I\'ve enclosed the deed to that place...\nmy pride and joy."', 'at': ['g', -.6], 'type': 2.0}, {'t': '"It\'s located in Stardew Valley,\non the southern coast."', 'at': ['s', -1.6], 'type': 1.8}], sign='Grandpa', signAt=['s', .5]),
 P('arrive', ['p2_09'], ['tr0_012', 'tr0_013']),
 D('seasons', ['p2_10'], 'sd_farm', cues={'p': 'plant seeds', 'w': 'water them', 'd': 'Days pass', 'sp': 'Spring', 'su': 'summer', 'fa': 'fall', 'wi': 'winter', 't': 'Twenty-eight'}, title='A year on the farm', days='28 days', seasons=[{'s': 'spring', 'at': 0}, {'s': 'summer', 'at': ['su', -.1]}, {'s': 'fall', 'at': ['fa', -.1]}, {'s': 'winter', 'at': ['wi', -.1]}],
   bars=[{'label': 'Plant', 'v': 10, 'txt': ' ', 'at': ['p', -.2], 'dur': 2.5, 'c': '#f4e3b0'}, {'label': 'Water', 'v': 10, 'txt': ' ', 'at': ['w', -.2], 'dur': 2.5, 'c': '#f08aa0'}, {'label': 'Wait', 'v': 10, 'txt': ' ', 'at': ['d', -.6], 'dur': 2.5, 'c': '#f08a1c'}], sub='Spring, summer, fall, winter', subAt=['sp', -.2]),
 D('energy', ['p2_11'], 'sd_energy', cues={'e': 'Everything', 'r': 'runs out'}, title='Energy', runAt=.3, dur=4.4, to=0, lines=[{'t': 'Everything you do uses it', 'icon': 'hoe', 'at': ['e', 0]}, {'t': 'When it runs out, the day is over', 'icon': 'clock', 'at': ['r', -.3]}]),
 D('todo', ['p2_12'], 'sd_bundle', cues={'t': 'a town', 'm': 'a mine', 'f': 'fish', 'c': 'community'}, title='Around the valley', items=[{'icon': 'cabin', 'label': 'A town', 'sub': 'to get to know', 'at': ['t', -.1]}, {'icon': 'pick', 'label': 'A mine', 'sub': 'to go down', 'at': ['m', -.1]}, {'icon': 'fish', 'label': 'Fish', 'sub': 'to catch', 'at': ['f', -.1]}, {'icon': 'star', 'label': 'A community centre', 'sub': 'to rebuild', 'ls': 30, 'at': ['c', -.1]}], ss=180),
 D('day', ['p2_13'], 'sd_hud', cues={'d': 'A day', 's': 'seventeen'}, day='One day', time={'from': 6, 'to': 26, 'at': ['d', 0], 'dur': 6.5}, gold={'text': '17 minutes', 'icon': 'clock', 'at': ['s', -.3]}, label='Always time for one more'),
 P('never', ['p2_14'], ['tr0_021', 'tr0_030']),
 B('renamed', ['p2_15'], pre=.25, post=.7, flat=True, cues={'b': 'became'}, bg=BG('yan_014', b=.95, sat=1.0, **org('yan_014')), els=[Z('sd_sign', at=.2, text='Sprout Valley', top='The practice game', out=['b', -.1]), Z('sd_sign', at=['b', .1], text='Stardew Valley', top='The game it grew into')]),
 D('shown', ['p2_16'], 'sd_cal', cues={'s': 'September', 'p': 'public'}, month=9, year=2012, sweep={'from': 1, 'to': 30, 'at': ['s', -.2], 'per': .05}, foot='Shown to the public for the first time', footAt=['p', -.6], post=1.0),
]
P3 = era(3) + [
 CP(3, 'Would anyone vote for a farming game?', 'yan_056'),
 D('gl', ['p3_01'], 'sd_rows', cues={'p': 'pass', 'v': 'voted'}, title='Steam Greenlight', rows=[{'icon': 'pc', 'label': 'A developer posts a game', 'at': ['p', -.4]}, {'icon': 'check', 'label': 'Players vote for the ones they want', 'at': ['v', -.4]}], w=1300),
 P('vote', ['p3_02'], ['yan_016', 'yan_017']),
 P('indiedb', ['p3_03'], ['yan_019', 'yan_020', 'yan_025'], label='Best Upcoming Indie Game', sub='IndieDB, 2012', li=1),
 P('fulltime', ['p3_04'], None, label='The job hunt was over', sub='The game became full time', ls=54),
 cap('chuckle', ['p3_05'], 'c_chuckle'),
 P('unplayed', ['p3_06'], ['c_london', 'yan_058'], label='Chucklefish, London', sub='Signed the game without playing it'),
 D('greenlit', ['p3_07'], 'sd_cal', cues={'s': 'seventeenth'}, month=5, year=2013, marks=[{'d': 17, 'at': ['s', -.2], 'icon': 'check'}], foot='Greenlit', footAt=['s', .8]),
 P('unfinished', ['p3_08'], ['yan_063', 'yan_066'], post=.6),
 D('hours', ['p3_09'], 'sd_hud', cues={'t': 'ten to twelve', 's': 'seven days'}, day='Every day', time={'from': 9, 'to': 23, 'at': ['t', -.4], 'dur': 4.5}, gold={'text': '10 to 12 hours', 'icon': 'clock', 'at': ['t', -.3]}, label='Seven days a week', sub='Then an evening shift at the theatre'),
 P('backup', ['p3_10'], None, label='No version control', sub='Now and then, the whole project was copied to a hard drive', ls=54),
 P('alone2', ['p3_11'], None, label='He never asked another developer for help', sub='He learned from old forum threads and blogs', ls=54),
 D('portraits', ['p3_12'], 'sd_inv', cues={'t': 'at least ten'}, title='Character portraits', cols=10, rowsN=1, fill={'n': 10, 'icon': 'brush', 'at': ['t', -.8], 'dur': 1.8, 'label': 'Redrawn at least 10 times'}),
 Q('pixels', ['p3_13'], [{'t': '"I put in thousands of hours on pixel art\njust to get better at it."', 'at': .3, 'type': 3.2}]),
 D('winter', ['p3_14'], 'sd_inv', cues={'e': 'eight', 'u': 'used one'}, title='Music for one winter festival', cols=8, rowsN=1, fill={'n': 8, 'icon': 'note', 'at': ['e', -.5], 'dur': 1.6, 'label': 'At least 8 pieces written. 1 used.'}),
 D('updates', ['p3_15'], 'sd_inv', cues={'t': 'thirty-two'}, title='Development updates on his website', cols=12, rowsN=3, fill={'n': 32, 'icon': 'letter', 'at': ['t', -1.6], 'dur': 2.2}, y=250),
 D('early', ['p3_16'], 'sd_bundle', cues={'e': 'No early access', 'p': 'No pre-orders', 'a': 'April 2015'}, title='Ways to sell it early', foot='Out when it is feature complete', footAt=['a', .6], ss=190,
   items=[{'icon': 'lock', 'label': 'Early access', 'at': .4, 'bad': ['e', .2]}, {'icon': 'coin', 'label': 'Pre-orders', 'at': .6, 'bad': ['p', .2]}]),
 D('struggle', ['p3_17'], 'sd_energy', cues={'s': 'struggling', 'g': 'giving up'}, title='By 2015', **{'from': 55}, to=6, runAt=.3, dur=4, lines=[{'t': 'Struggling', 'icon': 'clock', 'at': ['s', -.2]}, {'t': 'Talking about giving up', 'icon': 'cross', 'c': RED, 'at': ['g', -.5]}]),
 Q('imagine', ['p3_18'], [{'t': '"Imagine playing the same game, every day,\nfor four and a half years."', 'at': .2, 'type': 3.4}, {'t': '"I was just absolutely sick of it."', 'at': ['s', -.3], 'type': 1.5, 'c': RED}], cues={'s': 'I was just'}),
 Q('bad', ['p3_19'], [{'t': '"I thought it was bad."', 'at': ['b', -.4], 'type': 1.0, 's': 84}], cues={'b': 'In fact'}),
 P('nobody', ['p3_20'], ['yan_123', 'yan_126']),
 D('streamers', ['p3_21'], 'sd_hud', cues={'t': 'three Twitch', 'f': 'five hundred'}, bg='yan_130', day='Before launch', time='3 testers', gold={'to': 500, 'suf': ' hours', 'at': ['f', -.9], 'dur': 1.4, 'icon': 'clock'}, label='Played by each of them', sub='Three Twitch streamers, hunting bugs', note='More than'),
]
P4 = era(4) + [
 CP(4, 'What happens when one person ships a game?', 'tr0_031'),
 cap('release', ['p4_01'], 'c_release', w=1300),
 P('bug', ['p4_02'], None, label='A game-breaking bug, the night before launch', sub='Fixed, very late, in a panic', ls=54),
 cap('steam', ['p4_03'], 'c_launch', w=1000, maxh=960),
 D('weeks', ['p4_04'], 'sd_hud', cues={'n': 'four hundred'}, day='Mar. 11', time='2 weeks', gold={'to': 425000, 'at': ['n', -.7], 'dur': 1.5}, label='copies sold', note='Around'),
 D('months', ['p4_05'], 'sd_farm', cues={'m': 'a million'}, title='Copies sold', season='spring', bars=[{'label': 'Two weeks', 'v': .425, 'txt': '425,000', 'at': .2, 'dur': .8, 'c': '#f4e3b0'}, {'label': 'Two months', 'v': 1, 'txt': '1 million', 'at': ['m', -1.0], 'dur': 1.4, 'c': '#f08aa0'}]),
 D('patches', ['p4_06'], 'sd_rows', cues={'p': 'seven patches', 'i': 'interviews', 's': 'save files'}, title='His first two months', rows=[{'icon': 'bug', 'label': 'Patches released', 'to': 7, 'dur': .6, 'at': ['p', -.3]}, {'icon': 'mic', 'label': 'Interviews given', 'at': ['i', -.3]}, {'icon': 'chest', 'label': 'Broken saves fixed, one at a time', 'at': ['s', -.5]}], w=1300),
 D('meta', ['p4_07'], 'sd_fish', cues={'e': 'eighty-nine'}, to=89, runAt=['e', -1.4], dur=1.5, label='Metacritic, PC version', top='The reviews'),
 P('pirates', ['p4_08'], None),
 P('top24', ['p4_09'], None, label='Top 24 earners on Steam', sub='For the whole of 2016', ls=54),
 D('awards', ['p4_10'], 'sd_toast', cues={'b': 'Breakthrough', 'f': 'Forbes'}, bg='c_pax16', b=1.0, items=[{'icon': 'trophy', 't': 'Breakthrough Award', 'sub': 'Golden Joystick Awards, 2016', 'at': ['b', -.4]}, {'icon': 'star', 't': 'Forbes 30 Under 30', 'sub': 'Games, 2017', 'at': ['f', -.4]}], y=330, x=120, s=52),
 P('wada', ['p4_11'], ['c_pax16'], label='PAX West, Seattle, 2016'),
 D('wada2', ['p4_12'], 'sd_talk', cues={'v': 'very happy', 'f': 'forgotten'}, lines=[{'t': 'The creator of Harvest Moon was "very happy".', 'at': ['v', -.6], 'type': 1.6}, {'t': 'It meant Harvest Moon would not be forgotten.', 'at': ['f', -2.0], 'type': 1.8}]),
 D('desk', ['p4_13'], 'sd_bundle', cues={'c': 'decent computer', 'd': 'big desk'}, title='One year after launch', items=[{'icon': 'pc', 'label': 'A decent computer', 'at': ['c', -.2]}, {'icon': 'chest', 'label': 'A nice big desk', 'at': ['d', -.2]}], ss=190),
 P('wiiu', ['p4_14'], ['c_wiiu', 'c_wiiubox'], fill=False, label='Until then: propped up on a Wii U box', post=1.0),
]
PLAN = [('sprout', 'Content update'), ('cabin', 'Co-op'), ('globe', 'Translations'), ('pc', 'Mac and Linux'), ('pad', 'Consoles')]
P5 = era(5) + [
 CP(5, 'How far can one farm travel?', 'ycon_009'),
 D('plan', ['p5_01'], 'sd_bundle', cues={'u': 'content update', 'c': 'Co-op', 't': 'Translations', 'm': 'Mac', 'o': 'consoles'}, title='The plan, May 2016', items=[{'icon': i, 'label': l, 'at': [k, -.1]} for (i, l), k in zip(PLAN, 'uctmo')]),
 Q('oneperson', ['p5_02'], [{'t': '"I am just one person."', 'at': .2, 'type': 1.0, 's': 72}, {'t': 'Ports and translations: Chucklefish.\nNew content: still him.', 'at': ['c', -.2], 'type': 2.4, 's': 46}], cues={'c': 'So he let'}),
 D('mac', ['p5_03'], 'sd_cal', cues={'t': 'twenty-ninth'}, month=7, year=2016, marks=[{'d': 29, 'at': ['t', -.2]}], foot='Mac and Linux', footAt=.3),
 P('v11', ['p5_04'], ['y11_007', 'y11_009', 'y11_016']),
 P('consoles', ['p5_05'], ['c_ps4', 'c_xone', 'c_xone2'], label='PlayStation 4 and Xbox One', sub='December 2016'),
 P('wiiu2', ['p5_06'], ['c_wiiu2'], label='Wii U: announced, then cancelled'),
 P('switch', ['p5_07'], ['c_switchsdv', 'c_switch1'], label='Nintendo Switch', sub='5 October 2017'),
 P('most', ['p5_08'], None, label='Most downloaded game on Switch, 2017', sub='After launching in October', ls=54),
 D('m35', ['p5_09'], 'sd_hud', cues={'t': 'three and a half'}, day='Dec. 2017', time='All platforms', gold={'to': 3500000, 'at': ['t', -.8], 'dur': 1.4}, label='copies sold', note='More than'),
 P('vita', ['p5_10'], ['c_vita'], label='PlayStation Vita', sub='May 2018'),
 P('ios', ['p5_11'], ['pk_sdv_iphone_08', 'pk_sdv_ipad_01'], label='iPhone and iPad', sub='24 October 2018', still=True, fill=False),
 D('appstore', ['p5_12'], 'sd_hud', cues={'m': 'a million dollars'}, bg='pk_sdv_ipad_01', day='App Store', time='3 weeks', gold={'pre': '$', 'to': 1000000, 'at': ['m', -.9], 'dur': 1.4}, label='in revenue, by one estimate', note='More than'),
 D('android', ['p5_13'], 'sd_cal', cues={'f': 'fourteenth'}, month=3, year=2019, marks=[{'d': 14, 'at': ['f', -.2]}], foot='Android', footAt=.3),
 P('tesla', ['p5_14'], ['c_tesla'], label='Tesla Arcade', sub='December 2019'),
 D('missing', ['p5_15'], 'sd_bundle', cues={'o': 'one promise'}, title='The plan, May 2016', foot='Still missing: co-op', footAt=['o', .3], items=[{'icon': i, 'label': l, 'at': (999 if l == 'Co-op' else 0)} for i, l in PLAN], post=1.0),
]
P6 = era(6) + [
 CP(6, 'Why did multiplayer take so long?', 'pk_mutiplayer_screenshot1'),
 P('mention', ['p6_01']),
 Q('regret', ['p6_02'], [{'t': '"Yes. I think I do regret it."', 'at': .3, 'type': 1.4, 's': 72}]),
 P('netcode', ['p6_03'], None, label='The network code came from Chucklefish', sub="The publisher's only direct part in development", ls=54),
 P('trip', ['p6_04'], ['c_eclipse3', 'c_eclipse1', 'c_canyon2'], label='Oregon, 21 August 2017'),
 D('never', ['p6_05'], 'sd_energy', cues={'n': 'never touch'}, title='August 2017', **{'from': 30}, to=0, runAt=.2, dur=2.6, lines=[{'t': 'He told himself he was done with it', 'icon': 'cross', 'c': RED, 'at': ['n', -.8]}]),
 P('back', ['p6_06']),
 D('slip', ['p6_07'], 'sd_cal', cues={'e': 'end of 2017', 's': 'slipped'}, month=12, year=2017, title='Public test: end of 2017', sweep={'from': 1, 'to': 31, 'at': ['e', -.4], 'per': .05}, foot='Slipped into the new year', footAt=['s', -.2]),
 D('beta', ['p6_08'], 'sd_cal', cues={'t': 'thirtieth'}, month=4, year=2018, marks=[{'d': 30, 'at': ['t', -.2], 'icon': 'bug'}], foot='The beta opens', footAt=.4),
 D('four', ['p6_09'], 'sd_bundle', cues={'f': 'four players', 'v': 'version one'}, title='Version 1.3, 1 August 2018', foot='Up to four players on one farm', footAt=['f', -.3], items=[{'icon': 'cabin', 'label': f'Player {i + 1}', 'at': ['f', -.2 + i * .3]} for i in range(4)]),
 P('switch2', ['p6_10'], ['c_switch2'], label='On the Switch: December 2018'),
 P('wait', ['p6_11'], None, label='2.5 years', sub='From launch to multiplayer'),
 P('second', ['p6_12'], ['pk_farm_evening', 'pk_nightmarket', 'ss_14'], still=True, label='A second game, in secret', sub='His guess: about three years', li=1, fill=False),
 P('charge', ['p6_13'], post=1.0),
]
P7 = era(7) + [
 CP(7, 'Who should publish Stardew Valley?', 'ss_06'),
 cap('selfpub', ['p7_01'], 'c_selfpub', w=1400),
 D('self', ['p7_02'], 'sd_bundle', cues={'p': 'on PC', 'x': 'Xbox', 's': 'PlayStation', 'v': 'Vita'}, title='Self-published, 14 December 2018', zk=1.25, items=[{'icon': 'pc', 'label': 'PC', 'at': ['p', -.1]}, {'icon': 'pad', 'label': 'Xbox', 'at': ['x', -.1]}, {'icon': 'pad', 'label': 'PlayStation 4', 'at': ['s', -.1]}, {'icon': 'pad', 'label': 'Vita', 'at': ['v', -.1]}]),
 Q('novice', ['p7_03'], [{'t': '"When I first released Stardew Valley, I was a\ncomplete novice to the video game industry."', 'at': .2, 'type': 3.6, 's': 50}]),
 Q('ready', ['p7_04'], [{'t': '"But I\'m at a point now where I\'m ready\nto move forward on my own."', 'at': ['b', -.2], 'type': 3.0}], cues={'b': 'But I'}),
 P('dream', ['p7_05'], n=2),
 P('kept', ['p7_06'], ['c_switch1', 'c_iphone'], label='Still with Chucklefish', sub='Nintendo Switch and mobile', fill=False),
 cap('whats', ['p7_07'], 'c_whats', w=1300),
 Q('potential', ['p7_08'], [{'t': '"This world is so full of potential, I could probably\nwork on it for the rest of my life."', 'at': .2, 'type': 4.0, 's': 50}]),
 cap('jobs', ['p7_09'], 'c_jobs'),
 cap('clar', ['p7_10'], 'c_clar', w=1300),
 Q('only', ['p7_11'], [{'t': '"Throughout the 4.5 years of development, I was\nthe only person to work on Stardew Valley."', 'at': .2, 'type': 4.2, 's': 50}]),
 P('oct', ['p7_12'], ['c_switch2', 'c_switchsdv', 'c_joycon'], label='Nintendo Switch', sub='Self-published from 1 October 2019', fill=False),
 D('rest', ['p7_13'], 'sd_bundle', cues={'w': 'wiki', 'i': 'iPhone', 'a': 'Android'}, title='Taken back', items=[{'icon': 'book', 'label': 'Official wiki', 'sub': 'February 2021', 'at': ['w', -.2]}, {'icon': 'phone', 'label': 'iPhone', 'sub': 'October 2021', 'at': ['i', -.2]}, {'icon': 'phone', 'label': 'Android', 'sub': 'March 2022', 'at': ['a', -.2]}], done=['a', 1.2], ss=180),
 P('six', ['p7_14'], n=3, post=1.0),
]
def GOLD(sn, lid, word, to, when, day, bg=None, **kw): return D(sn, [lid], 'sd_hud', cues={'n': word}, bg=bg, day=day, time='Total', gold={'to': to, 'at': ['n', -.8], 'dur': 1.3}, label='copies sold', sub=when, **kw)
P8 = era(8) + [
 CP(8, 'How long can you keep giving a game away?', 'yan_188'),
 cap('v14', ['p8_01'], 'c_14', w=1200),
 P('v14b', ['p8_02'], ['yan_186', 'yan_187', 'yan_181']),
 P('m10', ['p8_03'], None, label='10 million copies', sub='By 2020'),
 cap('v15', ['p8_04'], 'c_15', w=1200),
 P('v15b', ['p8_05'], ['yan_189', 'b201221_01', 'yan_190']),
 P('board', ['p8_06'], ['b210223_01', 'ybg_010', 'b211101_00'], still=True, label='Stardew Valley: The Board Game', sub='February 2021'),
 P('m15', ['p8_07'], None, label='15 million copies', sub='Autumn 2021', ls=54),
 P('hc', ['p8_08'], ['yhc_003', 'yhc_013', 'yhc_016'], label='Haunted Chocolatier', sub='Revealed in October 2021', vsrc=['yhc']),
 P('m20', ['p8_09'], None, label='20 million copies', sub='March 2022', ls=54),
 P('pause', ['p8_10'], None, label='Haunted Chocolatier: paused, April 2023', sub='For one more Stardew Valley update', ls=54, vsrc=['yhc']),
 P('grow', ['p8_11'], ['yan_193', 'yan_194']),
 P('mods', ['p8_12'], None, label='More than 30,000 mods', sub='Made by players'),
 cap('v16', ['p8_13'], 'c_16', w=1200),
 D('peak', ['p8_14'], 'sd_farm', cues={'h': 'one hundred and forty', 'o': 'old record'}, title='Playing at once on Steam', season='summer', bars=[{'label': 'The old record', 'v': 95, 'txt': 'Under 95,000', 'at': ['o', -.3], 'dur': 1.0, 'c': '#f4e3b0', 'vs': 64}, {'label': '19 March 2024', 'v': 140, 'txt': 'Over 140,000', 'at': ['h', -.9], 'dur': 1.5, 'c': '#3b5fd0', 'vs': 64}]),
 P('m30', ['p8_15'], None, label='30 million copies', sub='February 2024', ls=54),
 cap('tour', ['p8_16'], 'c_concert', w=1300),
 cap('cook', ['p8_17'], 'c_cook', w=1040),
 cap('con16', ['p8_18'], 'c_16con'),
 P('m41', ['p8_19'], None, label='41 million copies', sub='December 2024'),
 Q('next', ['p8_20'], [{'t': '"Then I would like to finish\nHaunted Chocolatier next."', 'at': .3, 'type': 2.6}], bg='yhc_005', b=1.0, post=1.0),
]
SALES = [('2016', 1, '1M'), ('2017', 3.5, '3.5M'), ('2020', 10, '10M'), ('2021', 15, '15M'), ('2022', 20, '20M'), ('2024', 41, '41M'), ('2026', 50, '50M')]
P9 = era(9) + [
 CP(9, 'Is it ever finished?', 'yan_223'),
 D('rated', ['p9_01'], 'sd_rows', cues={'h': 'highest rated', 'p': 'Portal'}, title='Highest rated games on Steam, July 2025', rows=[{'icon': 'trophy', 'label': 'Stardew Valley', 'v': 'No. 1', 'at': ['h', -.3]}, {'icon': 'star', 'label': 'Portal 2', 'sub': 'First for 14 years', 'v': 'No. 2', 'at': ['p', -.3]}], foot='As ranked by Steam 250', w=1300),
 P('sos', ['p9_02'], ['c_concert'], label='Symphony of Seasons', sub='A 35-piece orchestra'),
 D('v17', ['p9_03'], 'sd_sign', cues={'v': 'Version one'}, bg='c_seattle2', b=1.0, at=['v', -.5], top='Announced in Seattle, August 2025', text='Version 1.7'),
 Q('happening', ['p9_04'], [{'t': '"No release date, no estimate.\nBut it\'s happening."', 'at': .2, 'type': 2.2, 's': 64}]),
 D('director', ['p9_05'], 'sd_rows', cues={'c': 'creative director', 'a': 'alone'}, title='Who makes what', rows=[{'icon': 'sprout', 'label': 'Stardew Valley 1.7', 'v': 'A small team', 'at': ['c', -.3]}, {'icon': 'choc', 'label': 'Haunted Chocolatier', 'v': 'Him, alone', 'at': ['a', -1.2]}], w=1300),
 D('mono', ['p9_06'], 'sd_hud', cues={'n': 'one hundred and twenty-five'}, day='Dec. 2025', time='Donation', gold={'pre': '$', 'to': 125000, 'at': ['n', -.7], 'dur': 1.3}, label='Given to MonoGame', sub='The free framework the game runs on'),
 P('sw2', ['p9_07'], ['c_sw2b', 'c_sw2c'], label='Nintendo Switch 2 Edition', sub='25 December 2025'),
 D('rumours', ['p9_08'], 'sd_bundle', cues={'a': 'not abandoned', 'f': 'not being folded'}, bg='yhc_014', b=1.0, title='Two rumours, answered', ss=190, items=[{'icon': 'choc', 'label': 'Abandoned', 'at': .4, 'bad': ['a', .1]}, {'icon': 'sprout', 'label': 'Folded into\nStardew Valley', 'at': .6, 'bad': ['f', .2]}]),
 Q('done', ['p9_09'], [{'t': '"The game will come out when it\'s done."', 'at': .2, 'type': 1.8, 's': 62}], bg='yhc_017', b=1.0),
 D('ten', ['p9_10'], 'sd_cal', cues={'t': 'twenty-sixth', 'y': 'Ten years'}, month=2, year=2026, marks=[{'d': 26, 'at': ['t', -.2]}], foot='Ten years since launch', footAt=['y', -.2]),
 P('reveal', ['p9_11'], ['yan_200'], still=True, fill=False),
 P('fifteen', ['p9_12'], None, label='Ten years in public hands', sub='Almost fifteen in the making'),
 D('fiftym', ['p9_13'], 'sd_farm', cues={'f': 'Fifty million'}, title='Copies sold', season='fall', bars=[{'label': y, 'v': v, 'txt': tx, 'at': (.2 + i * .28 if i < 6 else ['f', -.5]), 'dur': (.6 if i < 6 else 1.4), 'vs': 60, 'ls': 34, 'c': '#f08a1c' if i < 6 else '#e8363a'} for i, (y, v, tx) in enumerate(SALES)]),
 P('price', ['p9_14'], None, label='$14.99', sub='Still the price on Steam, November 2026'),
 P('magic', ['p9_15'], ['yan_195', 'yan_196'], label='Magic: The Gathering, July 2026', sub='Three card sets, with new pixel art by Barone', li=1),
 P('redrocks', ['p9_16'], ['c_redrocks1', 'c_redrocks3'], label='Red Rocks, Colorado', sub='"The largest Stardew Valley update ever"', li=1),
 Q('nextyear', ['p9_17'], [{'t': '"It\'ll probably come out sometime next year."', 'at': .2, 'type': 1.8, 's': 60}]),
 cap('hc2', ['p9_18'], 'c_hc', w=1150, bg='yhc_028'),
 P('hired', ['p9_19'], ['c_uwt1']),
 D('took2', ['p9_20'], 'sd_rows', cues={'y': 'four and a half', 'o': 'one person', 'u': 'usher'}, title='What it took', rows=[{'icon': 'clock', 'label': 'Time', 'v': '4.5 years', 'at': ['y', -.2]}, {'icon': 'star', 'label': 'People', 'v': '1', 'at': ['o', -.2]}, {'icon': 'coin', 'label': 'Budget', 'v': "An usher's wage", 'at': ['u', -.4]}]),
 P('touch', ['p9_21'], ['c_brick24a', 'c_brick24b'], label='Pelican Town in LEGO', sub='BrickCon 2024'),
 D('still2', ['p9_22'], 'sd_hud', cues={'f': 'fifty million'}, day='Nov. 2026', time='10 years on', gold={'to': 50000000, 'at': ['f', -.8], 'dur': 1.4}, label='copies sold', sub='And he is still adding to it'),
 D('forever', ['p9_23'], 'sd_letter', cues={'g': 'I will be gone', 'w': 'But this world'}, bg='yan_223', keep=True, b=1.0, head='26 February 2026', lines=[{'t': '"I will be gone some day,', 'at': ['g', -.1], 'type': 1.4}, {'t': 'but this world I\'ve dreamed up\nmay live on forever."', 'at': ['w', -.2], 'type': 2.6}], sign='Ape', signAt=['w', 3.0], post=1.2),
 P('subscribe', ['p9_24'], ['pk_farm_day'], still=True, label='Subscribe to TropicGames', sub='Which game should we tell next?', post=1.6),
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
