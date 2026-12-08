"""The Entire Story of Angry Birds: scene specs.   H1_VOICE=vincent python3 h1/build.py 1 2 ... 10
Part 1 = cold open + chapter 1; parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: the film's own devices (rm/src/abw.jsx: the game's world and screens, no bird or pig drawn) and free-licence photographs (credits in h1/photos.json)."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
def W(k, **kw): return Z('ab_' + k, **kw)
def P(src, at=0, alt=None, **kw):
    """a photograph if it is in the film and wide enough for the full frame, else nothing (the scene's device carries it)"""
    return [ph(src, at, **kw)] if have(src) else (alt or [])
def who(key, name, role, at=.1, **kw): return Z('zwho', name=name, role=role, at=at, photo=key, **kw)
GOLD, RED = '#ffd23e', '#ff8a7a'
COLD = [
 B('hof', ['co01'], pre=.8, post=.5, enter='fade', flat=True, cues={'mus': 'a museum', 'put': 'put a mobile', 'hall': 'World Video'},
   els=P('strong', 0, label='7 May 2026', sub='The Strong National Museum of Play, Rochester, New York', labAt=.5, subAt=['mus', -.2], zoom=[1.03, 1.1], out=['put', -.1]) +
       [W('stars', at=['put', -.15] if have('strong') else 0, over='7 May 2026 · Rochester, New York', title='Hall of Fame', starAts=[['hall', -.1], ['hall', .35], ['hall', .8]], sub='World Video Game Hall of Fame', subAt=['hall', 0])]),
 B('how', ['co02'], post=.9, flat=True, cues={'pull': 'pull back', 'go': 'let go', 'wood': 'wood', 'glass': 'glass', 'stone': 'stone', 'falls': 'falls'},
   els=[W('tower', levels=[{'label': 'Stone', 'mat': 's', 'pm': 's'}, {'label': 'Glass', 'mat': 'g', 'pm': 'g'}, {'label': 'Wood', 'mat': 'w', 'pm': 'w'}], shots=[{'at': ['go', .1], 'lvl': 0, 'fly': 1.6, 'h': 380, 'pop': '+5,000'}])]),
 B('five', ['co03'], post=.6, flat=True, cues={'count': 'count', 'five': '5 billion'},
   els=[W('pile', n=50, cols=10, bs=64, at=['count', -.4], per=.045, mood='day', head='Downloaded', headAt=.2, sub='One block, 100 million downloads', subAt=['five', .9],
          score={'label': 'Downloads', 'from': 0, 'to': 5, 'unit': 'B+', 'at': ['count', -.4], 'runAt': ['count', -.3], 'dur': 2.3})]),
 B('more', ['co04'], post=.6, flat=True, cues={'toy': 'toy line', 'park': 'theme park', 'toon': 'cartoon', 'film': 'a film', 'n': '352'},
   els=[W('map', title='More than a game', cols=4, bw=300, bh=230, top=330, items=[{'n': '1', 'label': 'Toy line', 'at': ['toy', -.1], 'stars': 3, 'lbs': 40}, {'n': '2', 'label': 'Theme park', 'at': ['park', -.1], 'stars': 3, 'lbs': 40},
          {'n': '3', 'label': 'Cartoon', 'at': ['toon', -.1], 'stars': 3, 'lbs': 40}, {'n': '$352M', 's': 62, 'label': 'Film, at the box office', 'at': ['film', -.1], 'hot': True, 'hotAt': ['n', -.1], 'stars': 3, 'lbs': 40}])]),
 B('fall', ['co05'], post=.8, flat=True, cues={'val': 'valued', 'b': 'a billion', 'five': 'Five months', 'half': 'almost half'},
   els=[W('arc', mood='dusk', head='The company behind it', headAt=.2, pts=[{'x': .22, 'y': .78, 'label': 'About $1B', 'sub': 'Valuation, September 2017', 'at': ['b', 0]}, {'x': .5, 'y': .86, 'label': 'Five months later', 's': 44, 'at': ['five', .1]}],
          crash={'x': .86, 'at': ['half', .5], 'label': 'Almost half, gone', 'sub': 'Within hours, 22 February 2018'})]),
 B('gone', ['co06'], post=.7, flat=True, cues={'y': '2023', 'off': 'off Google', 'name': 'another name'},
   els=[W('store', mood='night', store='Google Play', query='angry birds', typeAt=.2, head='2023', rows=[{'title': 'Rovio Classics: Angry Birds', 'sub': 'The original game', 'price': '$0.99', 'ours': True, 'at': .9, 'goneAt': ['off', .2], 'ts': 19}],
          lines=[{'text': 'Taken off Google Play', 'at': ['off', .5]}, {'text': 'Renamed on the iPhone', 'at': ['name', -.1], 'c': GOLD}])]),
 B('g52', ['co07'], post=.9, flat=True, cues={'n': '52nd', 'acc': 'account', 'one': 'only one'},
   els=[W('pile', n=51, cols=13, bs=64, at=.15, per=.03, gold={'at': ['n', -.1], 'label': '52'}, head='Game number 52', headAt=['n', 0], sub='Money for only one', subAt=['one', -.3],
          score={'label': 'Games made', 'from': 0, 'at': .15, 'steps': [{'at': .15, 'to': 51, 'dur': 1.5}, {'at': ['n', 0], 'to': 52, 'dur': .3}]})]),
 B('title', ['co08'], pre=.4, post=1.0, flat=True, enter='fade', cues={'story': 'entire story'},
   els=[W('tower', levels=[], head='The Entire Story of\nAngry Birds', headS=130, hy=250, headAt=['story', -.2], shots=[{'at': ['story', .5], 'lvl': 0, 'fly': 1.5, 'h': 520}], x=2300)]),
 B('tease', ['co09'], post=.9, flat=True, cues={'fin': 'Finland', 'party': 'a party'},
   els=P('assembly', 0, label='Helsinki, Finland', sub='A party for programmers', labAt=['fin', -.2], subAt=['party', -.1], zoom=[1.04, 1.14])),
]
P1 = [
 CH(1, 'Fifty-One Games', 'How do you make 51 games without a hit?'),
 B('tkk', ['p1_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'three': 'Three students', 'comp': 'competition'},
   els=P('tkk', 0, label='Helsinki University of Technology', sub='2003 · three students enter a mobile game competition', labAt=['three', -.3], zoom=[1.03, 1.12])),
 B('asm', ['p1_02'], post=.5, flat=True, cues={'asm': 'Assembly', 'sp': 'sponsored'},
   els=P('assembly', 0, label='Assembly', sub='The contest was sponsored by Nokia and Hewlett-Packard', labAt=['asm', -.2], subAt=['sp', -.2], zoom=[1.16, 1.05], pos='30% 50%')),
 B('win', ['p1_03'], post=.7, flat=True, cues={'nik': 'Niklas', 'win': 'win it', 'king': 'King of'}, bg=BG('assembly', b=.22, what='Assembly, 2002'),
   els=[who('p_niklas', 'Niklas Hed', 'One of the three winners of the competition', pos='50% 20%', pw=420, ph=540, tw=820, out=['win', .1]),
        W('stars', at=['win', .15], over='Mobile game competition, 2003', title='King of the Cabbage World', starAts=[['king', .2], ['king', .55], ['king', .9]], sub='The winning game', subAt=['king', 1.2])]),
 B('relude', ['p1_04', 'p1_05'], gaps=[.35], post=.6, flat=True, cues={'call': 'call it', 'sold': 'is sold', 'ren': 'renamed'},
   els=[W('tower', head='Relude', headAt=['call', .3], sub='The company the three of them start', subAt=['call', .9], levels=[{'label': 'King of the Cabbage World', 'mat': 'w', 'at': .3, 'ls': 34}, {'label': 'Renamed: Mole War', 'mat': 'gold', 'at': ['ren', -.1]}], lw=640,
          pops=[{'at': ['sold', 0], 'x': 1290, 'y': 420, 'text': 'Sold to another studio', 's': 50}])]),
 B('rovio', ['p1_06', 'p1_07'], gaps=[.4], post=.7, flat=True, cues={'jan': 'January 2005', 'bec': 'becomes', 'word': 'Finnish word', 'pyre': 'a pyre', 'bon': 'bonfire'},
   els=[W('tower', mood='dusk', head='January 2005', headAt=['jan', -.1], levels=[{'label': 'Relude', 'mat': 'w', 'slot': 0}, {'label': 'Rovio Mobile', 'mat': 'gold', 'slot': 0, 'at': ['bec', 1.1]}], shots=[{'at': ['bec', -.6], 'lvl': 0, 'fly': .8}], out=['word', -.2])] +
       P('bonfire', ['word', -.25], alt=[W('tag', at=['word', -.2], mood='dusk', prices=[{'text': 'Rovio', 'at': ['word', 0], 's': 150, 'sub': 'Finnish: a pyre, a bonfire'}])], label='Rovio', sub='A Finnish word. It means a pyre, a bonfire.', labAt=['word', 0], subAt=['pyre', -.2], zoom=[1.03, 1.12])),
 B('g51', ['p1_08', 'p1_09', 'p1_10'], gaps=[.35, .5], post=.7, flat=True, cues={'four': 'four years', 'some': 'Some for', 'n': '51', 'none': 'None of'},
   els=[W('pile', n=51, cols=13, bs=64, at=['four', .2], per=.14, head='2005 to 2009', headAt=.2, sub='No household name', subAt=['none', .3],
          score={'label': 'Games made', 'from': 0, 'at': ['four', .2], 'steps': [{'at': ['four', .2], 'to': 51, 'dur': 7.3}]})]),
 B('ceo', ['p1_11'], post=.6, flat=True, cues={'mik': 'Mikael'}, bg=BG('helsinki', b=.3),
   els=[who('p_mikael', 'Mikael Hed', 'Chief executive of Rovio from 2009', at=['mik', -.6], pw=330, ph=330, tw=860)]),
 B('store', ['p1_12', 'p1_12b', 'p1_13'], gaps=[.35, .45], post=.7, flat=True, cues={'out': 'world outside', 'app': 'App Store', 'one': 'one year after', 'touch': 'One touch', 'shop': 'one shop', 'chart': 'sales chart', 'climb': 'could climb'},
   els=P('iphone', 0, label='2008', sub='Apple opens the App Store', labAt=['app', -.6], zoom=[1.03, 1.1], out=['touch', -.2]) +
       [W('chart', at=['touch', -.15] if have('iphone') else 0, country='The App Store', head='One chart', name='A small studio', from_=22, to=3, climbAt=['chart', .2], dur=2.6, lines=[{'text': 'One touch screen', 'at': ['touch', 0]}, {'text': 'One shop', 'at': ['shop', 0]}])]),
 B('march', ['p1_14'], post=.5, flat=True, cues={'mar': 'March 2009', 'work': 'starts work'},
   els=[W('map', title='2009', sub='Rovio starts work on a new game for the iPhone', cols=5, bw=220, bh=170, top=270, items=[{'n': m, 's': 58, 'at': ['work', -.4 + i * .16] if i >= 2 else .3 + i * .15, 'lock': i < 2, 'hot': i == 2, 'stars': 0 if i >= 2 else None} for i, m in enumerate(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'])])]),
 B('ten', ['p1_15'], post=.6, flat=True, cues={'ten': 'About ten', 'four': 'Four or five', 'stay': 'stay'},
   els=[W('pile', n=10, cols=10, bs=112, cx=1130, at=['ten', -.2], per=.09, mats=['w'], knockOut={'at': ['four', .1], 'keep': 5}, head='About ten people', headAt=['ten', 0], sub='Four or five stay to the end', subAt=['four', .3])]),
 B('one', ['p1_16'], post=1.0, flat=True, cues={'des': 'designer', 'only': 'only one'},
   els=[W('tag', mood='dusk', prices=[{'text': '1 game', 'at': ['only', -.1], 's': 150, 'sub': 'left in the budget'}], head='Funds for only one game', headAt=['only', .5], sub='By its designer’s account', subAt=['only', 1.1])]),
]
PARTS = {1: COLD + P1}
try:
    from build_rest import PARTS_REST; PARTS.update(PARTS_REST)
except ImportError: pass
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
# a held photograph closes each chapter (no narration): a breath before the next card
END = {1: ('iphone2', 'The iPhone', 'The screen the next game is built for'), 2: ('helsinki', 'Helsinki', 'December 2009'), 3: ('iphone', '2010', 'Number one on the iPhone'), 4: ('hq', 'Rovio Entertainment', 'Espoo, Finland'),
       5: ('abland3', 'Angry Birds Land', 'Särkänniemi, Finland'), 6: ('tampere', 'Tampere, Finland', ''), 7: ('keil2', 'Keilaniemi, Espoo', 'Where Rovio has its offices'), 9: ('strong2', 'The Strong National Museum of Play', 'Rochester, New York')}
from ins import INS
from insv import INSV
INS = {**INS, **INSV}
from bk import _shift
NPH = [0]
def _ph(key, at, label, sub, i, **kw):
    z = [[1.03, 1.11], [1.12, 1.04], [1.05, 1.13]][i % 3]; return ph(key, at, **({'label': label} if label else {}), **({'sub': sub} if sub else {}), zoom=z, labAt=_shift(at, .35), **kw)
def cut_in(sc):
    """the real pictures of h1/ins.py, cut into this scene"""
    rows = INS.get(sc['name']); els = list(sc['props']['els']); snd = list(sc['snd'])
    if not rows: return sc
    def add(kind, key, *a):
        if not have(key): print('  no picture', key, 'for', sc['name']); return
        NPH[0] += 1
        if kind == 'lead': out, lab, sub = a; els.append(_ph(key, 0, lab, sub, NPH[0], fade=.12, out=out))
        elif kind == 'tail': at, lab, sub = a; els.append(_ph(key, at, lab, sub, NPH[0])); snd.append(('paper', _shift(at, -.2)))
        elif kind == 'mid': at, out, lab, sub = a; els.append(_ph(key, at, lab, sub, NPH[0], out=out)); snd.append(('paper', _shift(at, -.2)))
    def vadd(kind, key, start, *a):
        if key not in SRCI: print('  no footage', key, 'for', sc['name']); return
        i = SRCI[key]; h = min(1080, i['h']); w = round(i['w'] * h / i['h']); nm = f"{sc['name']}_{len([e for e in els if e['k'] == 'zvid'])}_{key}"; base = dict(k='zvid', src=nm, w=w, h=h, _key=key, _start=start)
        if kind == 'vlead': out, lab, sub = a; els.append(dict(base, at=0, fade=.1, out=out, **({'label': lab} if lab else {}), **({'sub': sub} if sub else {})))
        elif kind == 'vtail': at, lab, sub = a; els.append(dict(base, at=at, **({'label': lab} if lab else {}), **({'sub': sub} if sub else {})))
        elif kind == 'vmid': at, out, lab, sub = a; els.append(dict(base, at=at, out=out, **({'label': lab} if lab else {}), **({'sub': sub} if sub else {})))
    for r in rows:
        if r[0] == 'only':
            if all(have(x[1]) for x in r[1]): els = []; snd = []
            for x in r[1]: add(*x)
        elif r[0] == 'vonly':
            if all((x[1] in SRCI) if x[0].startswith('v') else have(x[1]) for x in r[1]): els = []; snd = []
            for x in r[1]: (vadd if x[0].startswith('v') else add)(*x)
        elif r[0].startswith('v'): vadd(*r)
        else: add(*r)
    return dict(sc, props=dict(sc['props'], els=els), snd=snd)
SRCI = json.load(open(f'{ROOT}/h1/srcinfo.json')) if os.path.exists(f'{ROOT}/h1/srcinfo.json') else {}
def clip_needs():
    """every footage element of every built part -> h1/clipneeds.json (what h1/cut.py cuts), and a count per part"""
    needs = []; per = {}
    for f in sorted(os.listdir(f'{ROOT}/rm/src')):
        if not (f.startswith('rs_p') and f.endswith('.json')): continue
        d = json.load(open(f'{ROOT}/rm/src/{f}')); n = f[4:-5]
        for sc in d['scenes']:
            cu = sc['cues']; R = lambda v, dflt: dflt if v is None else (v if isinstance(v, (int, float)) else cu[v[0]] + v[1])
            vs = [e for e in (sc.get('props') or {}).get('els', []) if e.get('k') == 'zvid']
            for j, e in enumerate(vs):
                a = R(e.get('at'), 0); b = R(e.get('out'), None); nxt = [R(x.get('at'), 0) for x in vs[j + 1:] if x.get('out') is None and e.get('out') is None]
                end = (b + .4) if b is not None else (min(nxt) + .5 if nxt else sc['dur'] + .45); dur = round(max(1.2, end - a) + .35, 2)
                assert e['_start'] + dur <= SRCI[e['_key']]['dur'] + .05, ('clip runs past its source', sc['name'], e['_key'], e['_start'], dur)
                needs.append(dict(name=e['src'], src=e['_key'], start=e['_start'], dur=dur, part=n, scene=sc['name'])); per.setdefault(n, [0, 0.]); per[n][0] += 1; per[n][1] += min(dur, end - a)
    json.dump(needs, open(f'{ROOT}/h1/clipneeds.json', 'w'), indent=1)
    print('footage:', len(needs), 'clips,', round(sum(v[1] for v in per.values())), 's on screen |', ' '.join(f'p{k}: {v[0]} / {v[1]:.0f}s' for k, v in sorted(per.items())))
def finish(n, scenes):
    out = []
    for sc in scenes:
        if sc['comp'] == 't': sc = cut_in(dict(sc, post=sc['post'] + .3))
        out.append(sc)
    k, lab, sub = END.get(n, ('', '', ''))
    if k and have(k) and n != 9: out.append(B(f'end{n}', [], hold=3.4, post=.4, flat=True, els=[ph(k, 0, label=lab, **({'sub': sub} if sub else {}), labAt=.5, zoom=[1.03, 1.1])]))
    return out
if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(finish(int(a), PARTS[int(a)]), f'rs_p{a}', quiet=os.environ.get('QUIET') is not None)
    clip_needs()
    parts_js()
