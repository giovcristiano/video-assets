"""The WeWork film, as scene specs (the grammar of the earlier films: h1/bk.py, rm/src/rst.jsx, ed.jsx, oad.jsx, ftd.jsx) plus WeWork's own devices (rm/src/wwd.jsx):
floor (a rented floor filling with desks and members, and emptying), lease (15 years against one month), votes (1 against 20), towers (locations as a skyline),
doc (lines of the filing set on a page: text from sec.gov, set in type, labelled as such; sec.gov would not serve a capture here), count (the 47 days).
No photographs of people, no WeWork logo (no official open file): names in type. Place photographs: h1/photos.json.
  H1_VOICE=vincent python3 h1/build.py 1 2 ... 10"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
from polish import polish

def SHOT(name): return os.path.exists(f'{ROOT}/rm/public/a/shots/{name}.png')
def CAP(name, at, cap, marks=(), w=1400, alt=None, **kw):
    """a capture if it was taken; otherwise the given fallback element (never an empty frame)"""
    return zc(name, at, marks=marks, w=w, cap=cap, **kw) if SHOT(name) else alt
def Q(text, by, at=.25, s=60, **kw): return Z('zwords', text=text, by=by, at=at, s=s, wt=400, **kw)
def W(text, at=.25, s=78, **kw): return Z('zwords', text=text, at=at, s=s, **kw)
def BGP(src, **kw): return BG(src, **kw) if have(src) else None
def END(): return S('end', hold=1.2, enter='fade', comp='rs_black')
LOGO = plogo_path()
def OBJ(type_, title, rows, at=.2, icon='doc', chip=None, **kw):
    R = []
    for r in rows:
        k, v = r[0], r[1]; a = r[2] if len(r) > 2 else None; x = r[3] if len(r) > 3 else {}
        R.append(dict(k=k, v=v, **({'at': a} if a is not None else {}), **x))
    return Z('obj', type=type_, title=title, icon=icon, at=at, rows=R, **({'chip': chip} if chip else {}), **kw)
_Z = Z
def Z(k, **kw):
    if 'from_' in kw: kw['from'] = kw.pop('from_')
    return _Z(k, **kw)
def N(id, label, x, y, at, **kw): return dict(id=id, label=label, x=x, y=y, at=at, **kw)
def E(a, b, at, **kw): return dict(a=a, b=b, at=at, **kw)

S1 = 'The We Company · Form S-1 · 14 August 2019'
FOOT = 'words of the filing (sec.gov), set in type: not a capture of the page'
def DOC(lines, at=.2, head='FORM S-1', foot=FOOT, **kw): return Z('doc', at=at, head=head, meta='The We Company · 14 August 2019', lines=lines, foot=foot, **kw)

P1 = [
 # ---- cold open
 B('co1', ['co01', 'co02'], pre=.6, enter='fade', gaps=[.4], cues={'d': '14th', 'f': ('co02', 'filed'), 'p': ('co02', 'public')}, bg=BGP('nyc_skyline', b=.24, zoom=[1.12, 1.0]),
   els=[Z('zdate', top='Wednesday', text='14 August 2019', at=['d', -.4], s=150, out=['f', -1.5]),
        OBJ('Filing', 'The We Company: Form S-1', [('What it does', 'rents out desks', ['f', -1.0]), ('Filed', '14 August 2019', ['f', -.1]), ('Why', 'to sell its shares to the public', ['p', -.9])], at=['f', -1.3], icon='doc')]),
 B('co2', ['co03'], post=.5, cues={'v': '$47 billion'},
   els=[Z('znum', to=47, pre='$', unit='B', at=['v', -.8], dur=1.0, s=320, sub='what its biggest investor, SoftBank, valued it at: January 2019', subAt=['v', .3])]),
 B('co3', ['co04', 'co05'], gaps=[.5], post=.6, cues={'m': 'mission', 'o': 'Our mission', 'e': 'elevate', 'l': ('co05', 'lost'), 'n': ('co05', '$1.9 billion')}, flat=True,
   els=[DOC([dict(text='“Our mission is to elevate the world’s consciousness.”', at=['o', -.2], hl='elevate the world’s consciousness', hlAt=['e', .9], s=58)], at=['m', -.9], out=['l', -.9]),
        Z('znum', to=1.9, dec=1, pre='$', unit='B', at=['n', -.8], dur=1.0, s=300, cap='net loss, 2018', capAt=['n', -1.1], sub='from the same filing', subAt=['n', .5])]),
 B('co4', ['co06', 'co07'], gaps=[.45], cues={'d': 'Forty-seven', 'f': ('co07', 'founder'), 'c': ('co07', 'chief executive')},
   els=[Z('count', n=47, at=['d', -.5], dur=1.9, **{'from': '14 August: filed', 'to': '30 September: called off'}, out=['f', -.7]),
        W('the founder:\n[[no longer chief executive]]', at=['f', -.4], s=88)]),
 B('co5', ['co08'], post=.7, cues={'t': 'took over', 'v': 'less than $8 billion'},
   els=[Z('bars', title='what SoftBank valued the company at', at=.2, items=[dict(label='January 2019', v=47, s='$47B', at=.5), dict(label='October 2019', sub='when it took the company over', v=8, s='under $8B', tone='red', at=['v', -.6])])]),
 B('co6', ['co09', 'co10'], pre=.3, gaps=[.5], post=.8, cues={'x': 'WeWork', 'b': ('co10', 'built'), 'p': ('co10', 'promised'), 'w': ('co10', 'worth')}, flat=True,
   els=[Z('mark', at=['x', -.9], sub='the story', out=['b', -.9]),
        Z('zlist', at=['b', -.7], w=1000, items=[dict(text='what it built', at=['b', -.4]), dict(text='what it promised', at=['p', -.5]), dict(text='what it was really worth', at=['w', -1.0])])]),
 CH(1, 'The Desk', 'How do you make money [[renting out desks]]?', 'ww_entrance', b=.45, what='a WeWork entrance, Manhattan, 2019'),
 B('p1a', ['p1_01', 'p1_02'], gaps=[.4], cues={'y': '2010', 'a': ('p1_02', 'Adam'), 'm': ('p1_02', 'Miguel')},
   els=[Z('zdate', text='2010', at=['y', -.4], s=190, sub='New York', out=['a', -1.0]),
        Z('zphoto', src='ww_neumann', at=['a', -.7], pos='55% 30%', b=.8, zoom=[1.02, 1.09], over='co-founder', label='Adam Neumann', sub='with Miguel McKelvey: WeWork, New York, 2010', subAt=['m', -.2], credit='Adam Neumann, TechCrunch Disrupt NY, May 2015 · TechCrunch · CC BY 2.0')]),
 B('p1b', ['p1_03', 'p1_04'], gaps=[.4], post=1.3, cues={'r': ('p1_04', 'Rent'), 'f': ('p1_04', 'Fit'), 'd': ('p1_04', 'one desk')},
   els=[Z('floor', at=['r', -.5], fit=['f', -.2], fill=['d', -.5], to=.86, label='one floor of an office building', sub='leased whole, rented out desk by desk', counter=True)]),
 B('p1c', ['p1_05', 'p1_05b'], gaps=[.45], cues={'s': 'space', 'l': ('p1_05b', 'landlord'), 'm': ('p1_05b', 'members')}, bg=BGP('ww_kitchen', b=.17, zoom=[1.04, 1.12]),
   els=[W('[[“space-as-a-service”]]', at=['s', -.5], s=104, top="the company's name for it", out=['l', -.8]),
        Z('pipe', nodes=[dict(id='l', label='Landlord', sub='owns the building', x=380, y=540, at=['l', -.5], w=360), dict(id='w', label='WeWork', sub='leases the floor, fits it out', x=960, y=540, at=['l', .3], tone='blue', w=440),
          dict(id='m', label='“Members”', sub='rent a desk', x=1540, y=540, at=['m', -.4], w=360)],
          links=[dict(a='l', b='w', at=['l', .6], tone='dim'), dict(a='w', b='m', at=['m', -.1], tone='blue')])]),
 B('p1d', ['p1_06', 'p1_07', 'p1_08', 'p1_09'], gaps=[.4, .35, .5], post=.5, cues={'c': 'catch', 'y': ('p1_07', '15 years'), 'm': ('p1_08', 'one month')},
   els=[Z('lease', at=['c', -.4], a=['y', -1.4], b=['m', -1.2], src="both figures: the company's own filing, August 2019 (U.S. leases, initial term)")]),
 B('p1e', ['p1_10'], post=.5, cues={'g': 'good times', 'b': 'bad times', 'l': 'bill'},
   els=[W('in good times, that gap is\n[[a business]]', at=['g', -.3], s=84, out=['b', -.5]), W('in bad times, it is\n[[a bill]]', at=['b', -.3], s=96)]),
 B('p1f', ['p1_11', 'p1_11b'], gaps=[.45], post=.8, cues={'y': '2018', 'l': '200 locations', 'm': 'members', 'v': ('p1_11b', '$20 billion'), 'x': ('p1_11b', 'losing')}, bg=BGP('ww_vancouver', b=.2, zoom=[1.03, 1.1]),
   els=[OBJ('Company', 'WeWork, 2018', [('Locations', '200', ['l', -.3]), ('Members', 'more than 200,000', ['m', -1.2]), ('Valued at', 'around $20 billion', ['v', -.5], dict(tone='green')),
          ('Profit', 'none: still losing money', ['x', -.6], dict(tone='red'))], at=['y', -.6], icon='building')]),
 END(),
]

P2 = [
 CH(2, 'The Car Ride', 'What would you do with [[$4.2 billion]]?', None),
 B('p2a', ['p2_01', 'p2_02', 'p2_03'], gaps=[.4, .4], cues={'y': 'late 2016', 'b': ('p2_02', 'board'), 'r': ('p2_03', 'Raise'), 's': ('p2_03', 'Slow down'), 't': ('p2_03', 'Turn')},
   els=[Z('zdate', text='late 2016', at=['y', -.4], s=160, out=['b', -1.4]),
        Z('zlist', title="the board's plan, by Adam Neumann's account", at=['b', -1.1], w=1050, items=[dict(text='raise $300 to $400 million', at=['r', -.2]), dict(text='slow down', at=['s', -.2]), dict(text='turn a profit', at=['t', -.2])])]),
 B('p2b', ['p2_04', 'p2_05'], gaps=[.45], post=.5, cues={'c': 'car', 'm': 'Masayoshi', 'f': 'SoftBank', 'o': ('p2_05', '$4.2 billion')},
   els=[Z('graph', nodes=[N('a', 'Adam Neumann', 560, 500, ['c', -1.6], init='AN', sub='WeWork', photo='ww_neumann2', pos='50% 30%'), N('m', 'Masayoshi Son', 1360, 500, ['m', -.3], init='MS', sub='founder of SoftBank', photo='ww_son', pos='50% 25%')],
          edges=[E('a', 'm', ['f', .2])], out=['o', -1.3]),
        Z('znum', to=4.2, dec=1, pre='$', unit='B', at=['o', -.8], dur=1.0, s=310, sub="offered during the ride, by Neumann's account", subAt=['o', .4])]),
 B('p2c', ['p2_06', 'p2_06b', 'p2_06c'], gaps=[.4, .45], post=.5, cues={'i': 'iPad', 'b': ('p2_06b', '36 blocks'), 'l': ('p2_06c', 'lost')},
   els=[W('signed [[on an iPad]]', at=['i', -.9], s=100, top="by Neumann's account", out=['b', -1.6]),
        Z('count', n=36, label='blocks', at=['b', -1.3], dur=1.8, **{'from': 'the car', 'to': 'his office'}, note="Neumann's own account, 2026", out=['l', -1.3]),
        W('on that walk, he says,\nhe lost his sense of\n[[what the company was for]]', at=['l', -1.0], s=76)]),
 B('p2d', ['p2_07', 'p2_08'], gaps=[.45], cues={'a': '$4.4 billion', 'v': ('p2_08', '$20 billion')},
   els=[Z('znum', to=4.4, dec=1, pre='$', unit='B', at=['a', -.8], dur=1.0, s=300, sub='the SoftBank investment, announced in 2017', subAt=['a', .4], out=['v', -1.3]),
        Z('znum', to=20, pre='$', unit='B', at=['v', -.8], dur=.9, s=300, cap='it valued WeWork at around', capAt=['v', -1.1])]),
 B('p2e', ['p2_09', 'p2_10', 'p2_11'], gaps=[.6, .5], post=1.0, cues={'t': 'Ten years', 's': ('p2_10', 'suddenly'), 'f': ('p2_11', 'forgot')}, flat=True,
   els=[W('ten years later', at=['t', -.3], s=70, out=['s', -.6]),
        Q('"It suddenly became\nabout the money."', 'Adam Neumann, The Diary of a CEO, 2026 (via Fortune)', at=['s', -.4], s=84, out=['f', -.5]),
        Q('"I forgot what we were all about."', 'Adam Neumann, The Diary of a CEO, 2026 (via Fortune)', at=['f', -.3], s=80)]),
 END(),
]

P3 = [
 CH(3, 'The We Company', 'How does a landlord become worth [[$47 billion]]?', 'ww_sf', b=.42, what='a WeWork in San Francisco, 2015'),
 B('p3a', ['p3_01'], post=.9, cues={'g': 'grew', 'l': 'leases'},
   els=[Z('floor', at=.15, fit=.5, fill=['g', -.3], to=.93, cols=20, rows=8, label="SoftBank's money, turned into floors", sub='more leases, more desks', counter=True)]),
 B('p3b', ['p3_02', 'p3_03'], gaps=[.45], post=.6, cues={'y': '2017', 'r': '$886 million', 'n': ('p3_03', '$933 million')},
   els=[Z('bars', title='WeWork, 2016 to 2017', at=['y', -.5], lw=380, items=[dict(label='Revenue, 2016', v=436, s='$436M', tone='dim', at=['y', -.1]), dict(label='Revenue, 2017', v=886, s='$886M', tone='green', at=['r', -.7]),
          dict(label='Net loss, 2017', v=933, s='$933M', tone='red', at=['n', -.7])], note='figures from its 2018 bond documents, as reported by Axios')]),
 B('p3c', ['p3_04', 'p3_05'], gaps=[.45], cues={'b': '$700 million', 'n': 'new number', 'c': ('p3_05', 'community')},
   els=[OBJ('Bond sale', 'WeWork, 2018', [('Borrowed', '$700 million', ['b', -.3]), ('From', 'bond investors', ['b', .9])], at=['b', -1.8], icon='doc', out=['c', -1.3]),
        W('[[“community adjusted EBITDA”]]', at=['c', -.6], s=88, top='the new number')]),
 B('p3d', ['p3_06', 'p3_06b', 'p3_06c'], gaps=[.45, .5], post=.6, cues={'i': 'income', 'c': 'costs', 'l': 'little else', 'k': ('p3_06b', 'kinder'), 'n': ('p3_06b', '$933 million'), 's': ('p3_06c', 'sold')},
   els=[Z('zlist', title='community adjusted EBITDA', at=['i', -1.2], w=1250, items=[dict(text='in: the income of buildings already open', at=['i', -.3]), dict(text='in: the costs of running those buildings', at=['c', -.3]),
          dict(text='out: almost everything else', at=['l', -.4])], out=['k', -1.0]),
        Z('znum', to=933, pre='$', unit='M', at=['n', -.8], dur=.9, s=280, cap='the number it was kinder than: net loss, 2017', capAt=['n', -1.1], out=['s', -.9]),
        W('the bonds [[sold anyway]]', at=['s', -.6], s=100)]),
 B('p3e', ['p3_07', 'p3_07b'], gaps=[.5], post=.5, cues={'j': 'January 2019', 't': '$2 billion', 'v': '$47 billion', 'l': ('p3_07b', 'less'), 'd': ('p3_07b', '$20 billion')},
   els=[Z('spark', title='what SoftBank valued WeWork at', at=['j', -.5], unit='B', pts=[dict(v=20, s='$20B', x='2017', at=['j', -.1]), dict(v=47, s='$47B', x='January 2019', at=['v', -.3])],
          note='January 2019: SoftBank invests another $2 billion', out=['l', -.8]),
        Z('bars', title='SoftBank and WeWork, January 2019', at=['l', -.5], lw=520, items=[dict(label='the deal it had discussed', sub='to buy out the other investors (Fortune)', v=20, s='$20B', tone='dim', at=['d', -.8]),
          dict(label='what it invested', v=2, s='$2B', at=['l', -.2])])]),
 B('p3f', ['p3_08', 'p3_09', 'p3_10'], gaps=[.45, .4], post=.5, cues={'n': 'changed its name', 'w': 'The We Company', 'o': ('p3_09', 'offices'), 'l': ('p3_09', 'WeLive'), 'g': ('p3_10', 'WeGrow')},
   els=[Z('mark', name='WeWork', at=.15, s=220, out=['w', -.7]),
        Z('mark', name='The We Company', at=['w', -.4], s=170, sub='the new name, January 2019', out=['o', -1.6]),
        Z('pipe', nodes=[dict(id='c', label='The We Company', x=960, y=260, at=['o', -1.3], w=460), dict(id='w', label='WeWork', sub='offices', x=420, y=740, at=['o', -.9], tone='blue', w=340),
          dict(id='l', label='WeLive', sub='apartments', x=960, y=740, at=['l', -.3], tone='blue', w=340), dict(id='g', label='WeGrow', sub='includes an elementary school', x=1500, y=740, at=['g', -.3], tone='gold', w=440)],
          links=[dict(a='c', b='w', at=['o', -.5], tone='dim'), dict(a='c', b='l', at=['l', 0], tone='dim'), dict(a='c', b='g', at=['g', 0], tone='dim')])]),
 B('p3g', ['p3_11', 'p3_12'], gaps=[.6], post=.8, cues={'s': 'school', 'v': '$47 billion', 'n': ('p3_12', 'next step'), 'p': ('p3_12', 'public')},
   els=[Z('znum', to=47, pre='$', unit='B', at=['v', -.8], dur=1.0, s=310, cap='an office landlord with a school, valued at', capAt=['s', -1.0], out=['n', -.6]),
        W('next: sell that story\n[[to the public]]', at=['n', -.3], s=90)]),
 END(),
]

P4 = [
 CH(4, 'The Filing', 'What happens when you have to [[open the books]]?', 'wallst', b=.5, what='Wall Street, New York'),
 B('p4a', ['p4_01', 'p4_02'], gaps=[.45], cues={'o': 'open its books', 'd': ('p4_02', '14th')}, bg=BGP('wallst', b=.2, zoom=[1.05, 1.13]),
   els=[W('to sell shares to the public,\na company has to\n[[open its books]]', at=.25, s=78, out=['d', -1.6]),
        OBJ('Filing', 'Form S-1', [('Company', 'The We Company', ['d', -1.0]), ('Filed', '14 August 2019', ['d', -.1])], at=['d', -1.3], icon='doc')]),
 B('p4b', ['p4_03', 'p4_04', 'p4_04b'], gaps=[.45, .6], post=.6, cues={'d': 'dedication', 'w': ('p4_04', 'dedicate'), 'e': ('p4_04', 'energy'), 'p': ('p4_04b', 'Philosophically'), 'c': ('p4_04b', 'comfort')}, flat=True,
   els=[DOC([dict(text='WE DEDICATE THIS TO THE ENERGY OF WE- GREATER THAN ANY ONE OF US BUT INSIDE EACH OF US.', at=['w', -.3], hl='THE ENERGY OF WE', hlAt=['e', .5], s=42),
             dict(text='“Philosophically, we believe in bringing comfort and happiness to the workplace.”', at=['p', -.3], hl='comfort and happiness', hlAt=['c', .7], s=42)], at=['d', -1.0], w=1440)]),
 B('p4c', ['p4_05', 'p4_06'], gaps=[.5], post=.5, cues={'s': 'size', 'l': '528', 'c': '111', 'n': '29', 'm': ('p4_06', '527,000')},
   els=[Z('towers', title='The We Company, 30 June 2019', at=['s', -.6], items=[dict(label='locations', v=528, at=['l', -.5]), dict(label='cities', v=111, at=['c', -.5]), dict(label='countries', v=29, at=['n', -.5])], out=['m', -1.0]),
        Z('znum', to=527000, at=['m', -.7], dur=1.2, s=260, sub='memberships', subAt=['m', .9])]),
 B('p4d', ['p4_06b', 'p4_06c'], gaps=[.5], cues={'n': 'new', 's': '70%', 'r': ('p4_06c', 'Revenue'), 'b': ('p4_06c', '$1.8 billion')},
   els=[Z('znum', to=70, unit='%', at=['s', -.7], dur=.9, s=300, cap='most of it was new', capAt=['n', -.8], sub='of its locations had been open two years or less (Bloomberg)', subAt=['s', .4], out=['r', -.6]),
        Z('znum', to=1.8, dec=1, pre='$', unit='B', at=['b', -.8], dur=.9, s=300, cap='revenue, 2018', capAt=['b', -1.1], sub='more than doubled in a year', subAt=['b', .4])]),
 B('p4e', ['p4_07', 'p4_08', 'p4_09'], gaps=[.5, .45], post=.6, cues={'l': 'losses', 'a': ('p4_08', '$400 million'), 'b': ('p4_08', '$900 million'), 'c': ('p4_08', '$1.9 billion'), 'd': ('p4_09', '$900 million')},
   els=[Z('bars', title='net loss, from the filing', at=['l', -.5], lw=400, items=[dict(label='2016', v=.4, s='$0.4B', tone='red', at=['a', -.5]), dict(label='2017', v=.9, s='$0.9B', tone='red', at=['b', -.5]),
          dict(label='2018', v=1.9, s='$1.9B', tone='red', at=['c', -.5]), dict(label='2019', sub='first six months only', v=.9, s='$0.9B', tone='red', at=['d', -.6])])]),
 B('p4f', ['p4_10'], post=.7, cues={'w': 'warned', 'u': 'unable'}, flat=True,
   els=[DOC([dict(text='“…may be unable to achieve profitability at a company level…”', at=['w', .2], hl='unable to achieve profitability', hlAt=['u', .9], s=52)], at=['w', -.9], head='FORM S-1 · RISK FACTORS')]),
 B('p4g', ['p4_11', 'p4_12', 'p4_13'], gaps=[.5, .55], post=.6, cues={'p': 'promises', 'n': ('p4_12', '$47.2 billion'), 'a': ('p4_13', 'Almost'), 'w': ('p4_13', 'worth')},
   els=[Z('znum', to=47.2, dec=1, pre='$', unit='B', at=['n', -.8], dur=1.1, s=300, cap='promised to its landlords', capAt=['p', -.6], sub='future lease payments, as of 30 June 2019', subAt=['n', .6], out=['a', -.7]),
        Z('bars', title='two numbers from 2019', at=['a', -.4], lw=560, items=[dict(label='owed to landlords', sub='future lease payments', v=47.2, s='$47.2B', tone='red', at=['a', -.1]),
          dict(label='what SoftBank said it was worth', v=47, s='$47B', at=['w', -1.6])])]),
 B('p4h', ['p4_14'], pre=.3, post=1.6, cues={'o': 'owed', 'f': 'full'},
   els=[Z('floor', at=.1, fit=.15, fill=.3, to=.88, empty=['f', -.2], toEmpty=.22, label='the rent is owed either way', sub='the lease payment does not change', counter=True)]),
 END(),
]

P5 = [
 CH(5, 'The Founder', 'Who was [[really in charge]]?', None),
 B('p5a', ['p5_01', 'p5_02'], gaps=[.45], post=.6, cues={'c': 'in charge', 's': ('p5_02', 'shares'), 't': ('p5_02', 'twenty')},
   els=[Z('zphoto', src='ww_neumann', at=.15, pos='55% 30%', b=.75, zoom=[1.08, 1.02], over='chief executive and co-founder', label='Adam Neumann', credit='Adam Neumann, TechCrunch Disrupt NY, May 2015 · TechCrunch · CC BY 2.0', out=['s', -1.3]),
        Z('votes', at=['s', -1.0], a=['s', -.6], b=['t', -.3], src='the filing: his classes of stock “have twenty votes per share”')]),
 B('p5b', ['p5_03'], post=.6, cues={'f': 'filing', 'c': 'control'}, flat=True,
   els=[DOC([dict(text='“…will have the ability to control the outcome of matters submitted to our stockholders for approval.”', at=['f', .2], hl='control the outcome', hlAt=['c', .8], s=46)], at=['f', -.8])]),
 B('p5c', ['p5_03b'], post=.6, cues={'p': 'pledged', 't': 'ten years', 'f': 'failed', 'h': 'half'},
   els=[OBJ('A pledge in the filing', 'Adam Neumann and his wife', [('Pledged', '$1 billion to charity', ['p', -.2]), ('Deadline', 'within ten years', ['t', -.4]),
          ('If they fail', 'they lose half of their voting rights', ['h', -.6], dict(tone='red'))], at=['p', -1.4], icon='doc')]),
 B('p5d', ['p5_04', 'p5_05'], gaps=[.5], post=.6, cues={'l': 'leases', 's': 'significant', 'r': ('p5_05', 'renting'), 'o': ('p5_05', 'owned')},
   els=[Z('pipe', nodes=[dict(id='n', label='Adam Neumann', sub='chief executive', x=960, y=250, at=.2, w=420), dict(id='w', label='WeWork', sub='the tenant', x=460, y=740, at=['l', -.9], tone='blue', w=360),
          dict(id='b', label='Some of its buildings', sub='the landlords', x=1460, y=740, at=['l', -.2], w=440)],
          links=[dict(a='n', b='w', at=['l', -.5], tone='dim', label='runs'), dict(a='w', b='b', at=['l', .3], tone='blue', label='pays rent'),
                 dict(a='n', b='b', at=['s', -.4], tone='red', label='“a significant ownership interest”')])]),
 B('p5e', ['p5_06', 'p5_07'], gaps=[.45], post=.5, cues={'a': '$362 million', 'b': ('p5_07', '$500 million')},
   els=[Z('bars', title='money lent to Adam Neumann (Fortune, from the filing)', at=.3, lw=520, items=[dict(label='a loan from the company', sub='April 2019', v=362, s='$362M', at=['a', -.7]),
          dict(label='a credit line from banks', sub='secured by his shares', v=500, s='$500M', tone='gold', at=['b', -.7])])]),
 B('p5f', ['p5_08', 'p5_09'], gaps=[.45], post=.5, cues={'n': 'name', 't': ('p5_09', 'trademarked'), 's': ('p5_09', 'sold'), 'm': ('p5_09', '$6 million')},
   els=[W('[[“We”]]', at=['n', -.3], s=260, out=['t', -.2]),
        OBJ('Trademark', '“We”', [('Held by', 'Adam Neumann', ['t', .4]), ('Sold to', 'his own company', ['s', -.3]), ('For', 'about $6 million', ['m', -.6], dict(tone='green'))], at=['t', 0], icon='doc')]),
 B('p5g', ['p5_09b', 'p5_10', 'p5_11'], gaps=[.5, .5], post=.9, cues={'n': 'NPR', 'c': 'conflicts', 'i': ('p5_10', 'numbers'), 'f': ('p5_10', 'founder'), 'e': ('p5_11', 'either')}, flat=True,
   els=[Q('he “was involved in a number of [[conflicts of interest]]”', 'NPR, 24 September 2019', at=['n', .5], s=70, out=['i', -1.5]),
        Z('zlist', title='what investors now had', at=['i', -1.2], w=900, items=[dict(text='the numbers', at=['i', -.4]), dict(text='the founder', at=['f', -.4])], out=['e', -1.1]),
        W('they did not like [[either]]', at=['e', -.8], s=100)]),
 END(),
]

P6 = [
 CH(6, 'Forty-Seven Days', 'How fast can [[$47 billion]] disappear?', None),
 B('p6a', ['p6_01', 'p6_02', 'p6_03'], gaps=[.45, .45], post=.7, cues={'j': '$47 billion', 's': ('p6_02', 'less than $20 billion'), 't': ('p6_03', '$10 billion')},
   els=[Z('spark', title='what WeWork was said to be worth, 2019', at=.2, tone='red', pts=[dict(v=47, s='$47B', x='January: SoftBank', at=['j', -.3]), dict(v=20, s='under $20B', x='September: reported', at=['s', -.3]),
          dict(v=10, s='as low as $10B', x='late September: reported', at=['t', -.3])], note='reports: NPR, CNBC')]),
 B('p6b', ['p6_04', 'p6_05'], gaps=[.5], post=.5, cues={'d': '24th', 's': 'stepped down', 'q': ('p6_05', 'scrutiny')},
   els=[Z('zdate', text='24 September 2019', at=['d', -.4], s=130, sub='Adam Neumann steps down as chief executive', subAt=['s', -.5], out=['q', -.7]),
        Q('"The scrutiny directed toward me has become a significant distraction"', 'Adam Neumann, statement, 24 September 2019', at=['q', -.4], s=66)]),
 B('p6c', ['p6_06'], post=.5, cues={'t': 'Two executives', 'n': 'Neumann'},
   els=[W('two executives took over as\n[[co-chief executives]]', at=['t', -.3], s=84, out=['n', -.7]),
        Z('zwho', name='Adam Neumann', top='24 September 2019', role='stayed on as [[non-executive chairman]]', photo='ww_neumann2', pw=380, ph=460, pos='50% 30%', note="Prime Minister's Office, India · GODL-India", at=['n', -.4], s=76)]),
 B('p6d', ['p6_07', 'p6_08'], gaps=[.5], post=.6, cues={'s': 'Six days', 'q': ('p6_08', 'decided'), 'f': ('p6_08', 'fundamentals')}, flat=True,
   els=[Z('zdate', top='six days later', text='30 September 2019', at=['s', -.4], s=130, out=['q', -1.0]),
        Q('"We have decided to postpone our IPO to focus on our core business, the fundamentals of which remain strong."', "the company's statement, 30 September 2019", at=['q', -.7], s=60)]),
 B('p6e', ['p6_09'], post=.8, cues={'f': 'filing', 'd': 'forty-seven'},
   els=[Z('count', n=47, at=['f', -.9], dur=2.0, **{'from': '14 August: the filing', 'to': '30 September: the retreat'})]),
 B('p6f', ['p6_10', 'p6_11'], gaps=[.55], post=.9, cues={'m': 'money', 'r': ('p6_11', 'rescue')},
   els=[W('no offering,\n[[no new money]]', at=['m', -1.0], s=90, out=['r', -.9]), W('it needed [[a rescue]]', at=['r', -.6], s=104)]),
 END(),
]

P7 = [
 CH(7, 'The Rescue', 'Who rescues a company [[nobody wants to buy]]?', None),
 B('p7a', ['p7_01', 'p7_02'], gaps=[.45], post=.5, cues={'i': 'investor', 'd': ('p7_02', '23rd'), 'n': ('p7_02', '$9.5 billion')},
   els=[W('the rescuer: [[SoftBank]]', at=['i', -.9], s=96, top='the investor who had set the price', out=['d', -.8]),
        Z('zdate', text='23 October 2019', at=['d', -.5], s=130, out=['n', -1.3]),
        Z('znum', to=9.5, dec=1, pre='$', unit='B', at=['n', -.8], dur=1.0, s=310, sub='the rescue package from SoftBank (Bloomberg)', subAt=['n', .4])]),
 B('p7b', ['p7_03', 'p7_04'], gaps=[.45], post=.5, cues={'e': '80%', 'v': ('p7_04', 'less than $8 billion')},
   els=[Z('znum', to=80, unit='%', at=['e', -.7], dur=.9, s=280, sub='of the company would belong to SoftBank', subAt=['e', .3], bar=dict(frac=.8, label='SoftBank', rest='everyone else'), out=['v', -1.2]),
        Z('znum', to=8, pre='under $', unit='B', at=['v', -.6], dur=.8, s=230, cap='the deal valued WeWork at', capAt=['v', -.9])]),
 B('p7c', ['p7_05'], post=.7, cues={'n': 'nine months', 'g': '$39 billion'},
   els=[Z('bars', title='WeWork on paper, 2019', at=.2, lw=400, items=[dict(label='January', v=47, s='$47B', at=.4), dict(label='October', v=8, s='under $8B', tone='red', at=['n', -.2]),
          dict(label='gone', v=47, v0=8, s='about $39B', tone='dim', at=['g', -.6])])]),
 B('p7d', ['p7_06', 'p7_06b'], gaps=[.55], post=.6, cues={'s': 'Since', 'u': ('p7_06b', 'not unusual')}, flat=True, bg=BGP('ww_son08', b=.3, zoom=[1.04, 1.12]),
   els=[Q('"Since the vision remains unchanged, SoftBank has decided to double down on the company"', 'Masayoshi Son, 23 October 2019', at=['s', -.5], s=62, out=['u', -1.0]),
        Q('"It is not unusual for the world\'s leading technology disruptors to experience growth challenges"', 'Masayoshi Son, 23 October 2019', at=['u', -.7], s=60)]),
 B('p7e', ['p7_07', 'p7_08', 'p7_09', 'p7_10', 'p7_10b'], gaps=[.45, .4, .4, .5], post=.7,
   cues={'l': 'left the board', 'e': 'empty-handed', 's': ('p7_08', '$1 billion'), 'c': ('p7_09', '$185 million'), 'r': ('p7_10', '$500 million'), 't': ('p7_10b', '$1.7 billion')},
   els=[W('Neumann [[left the board]]', at=['l', -.9], s=92, out=['e', -.2]),
        Z('bars', title="Adam Neumann's exit (Bloomberg)", at=['e', .1], lw=520, items=[dict(label='shares he could sell to SoftBank', v=1000, s='nearly $1B', tone='green', at=['s', -.8]),
          dict(label='a consulting fee', v=185, s='about $185M', tone='green', at=['c', -.8]), dict(label='a line of credit', v=500, s='$500M', tone='gold', at=['r', -.7])], out=['t', -1.7]),
        Z('znum', to=1.7, dec=1, pre='$', unit='B', at=['t', -.8], dur=.9, s=300, cap='the package was reported to be worth up to', capAt=['t', -1.1])]),
 B('p7f', ['p7_11'], pre=.3, post=1.5, cues={'f': 'fire'},
   els=[Z('floor', at=.1, fit=.15, fill=.25, to=.9, empty=['f', -.3], toEmpty=.5, label='the same month', sub='WeWork was expected to fire thousands of employees (Bloomberg)')]),
 END(),
]

P8 = [
 CH(8, 'Second Try', 'Can WeWork be [[turned around]]?', 'ww_vancouver', b=.42, what='a WeWork in Vancouver'),
 B('p8a', ['p8_01', 'p8_02'], gaps=[.5], post=.5, cues={'n': 'Sandeep', 'q': ('p8_02', 'amazing')}, flat=True,
   els=[Z('zwho', name='Sandeep Mathrani', top='New chief executive', role='to CNBC, October 2021', roleAt=['q', -1.3], photo='ww_mathrani', pw=380, ph=480, pos='50% 28%', note='CC BY-SA 4.0', at=['n', -.6], s=72, tw=1020,
          quote='"WeWork is an amazing brand and if someone gives you a super brand to turn around, you\'re going to have to say yes"', quoteAt=['q', -1.1], qs=44)]),
 B('p8b', ['p8_03', 'p8_04', 'p8_05'], gaps=[.45, .45], post=.5, cues={'d': 'October 2021', 'k': 'stock market', 'm': ('p8_04', 'merger'), 's': ('p8_04', 'shell'), 'v': ('p8_05', '$9 billion')},
   els=[Z('zdate', text='October 2021', at=['d', -.4], s=150, sub='two years after the first attempt', out=['m', -1.8]),
        Z('pipe', nodes=[dict(id='w', label='WeWork', x=440, y=320, at=['m', -1.5], tone='blue', w=340), dict(id='b', label='BowX', sub='a shell company, already listed', x=440, y=760, at=['s', -.5], w=460),
          dict(id='m', label='WeWork, listed', sub='valued at about $9 billion', x=1400, y=540, at=['v', -.6], tone='green', w=480)],
          links=[dict(a='w', b='m', at=['m', -.3], tone='dim', label='merger'), dict(a='b', b='m', at=['s', 0], tone='dim')])]),
 B('p8c', ['p8_06', 'p8_06b'], gaps=[.5], post=.5, cues={'p': '13%', 'n': ('p8_06b', 'Neumann'), 'q': ('p8_06b', 'always')}, flat=True,
   els=[Z('znum', to=13.49, dec=2, pre='+', unit='%', at=['p', -.9], dur=.9, s=280, sub='the shares on their first day (CNBC)', subAt=['p', .3], out=['n', -.5]),
        Q('"This has always been about the team and about what we did together…"', 'Adam Neumann, at the debut, October 2021 (CNBC)', at=['q', -.9], s=64)]),
 B('p8d', ['p8_07', 'p8_08'], gaps=[.5], post=.6, cues={'l': 'leases', 'y': ('p8_08', '2023'), 's': ('p8_08', '777')}, bg=BGP('ww_entrance', b=.3, zoom=[1.03, 1.1], out=['y', -1.4]),
   els=[W('but the leases\n[[had not gone anywhere]]', at=.25, s=86, out=['y', -1.3]),
        Z('towers', title='WeWork locations', at=['y', -1.0], max=777, items=[dict(label='2018', v=200, at=['y', -.8], tone='dim'), dict(label='June 2019', v=528, at=['y', -.3], tone='dim'), dict(label='June 2023', v=777, at=['s', -.6])],
          note='in 39 countries by June 2023')]),
 B('p8e', ['p8_08b'], post=.6, cues={'m': 'March 2023', 'c': '$1.5 billion', 'n': 'not enough'},
   els=[Z('znum', to=1.5, dec=1, pre='$', unit='B', at=['c', -.8], dur=.9, s=290, cap='debt cut in a deal with its lenders, March 2023', capAt=['m', -.4], out=['n', -.7]),
        W('it was [[not enough]]', at=['n', -.4], s=104)]),
 B('p8f', ['p8_09', 'p8_10', 'p8_10b'], gaps=[.5, .4], post=.7, cues={'d': '6th', 'b': 'bankruptcy', 'o': ('p8_10', '$19 billion'), 'a': ('p8_10b', '$15 billion')},
   els=[OBJ('Court filing', 'WeWork: Chapter 11 bankruptcy', [('Filed', '6 November 2023', ['d', -.2]), ('Court', 'U.S. Bankruptcy Court, New Jersey', ['b', -.3])], at=['d', -.9], icon='scale', out=['o', -1.6]),
        Z('bars', title='listed in the bankruptcy filing (Bloomberg)', at=['o', -1.3], lw=380, items=[dict(label='Debts', v=19, s='nearly $19B', tone='red', at=['o', -.7]), dict(label='Assets', v=15, s='$15B', at=['a', -.6])])]),
 B('p8g', ['p8_11', 'p8_12', 'p8_13'], gaps=[.5, .45], post=.9, cues={'t': 'Tolley', 'q': 'time', 'o': ('p8_12', 'outside'), 'c': ('p8_13', 'challenging')}, flat=True,
   els=[Q('"Now is the time for us to pull the future forward by aggressively addressing [[our legacy leases]]"', 'David Tolley, chief executive, November 2023', at=['t', -.6], s=60, out=['o', -1.0]),
        Q('"…to watch from the sidelines since 2019 as WeWork has [[failed to take advantage of a product]]…"', 'Adam Neumann, statement, November 2023 (AP)', at=['c', -1.2], s=60)]),
 END(),
]

P9 = [
 CH(9, 'After', 'What is [[left]] of WeWork?', 'ww_kitchen', b=.42, what='a WeWork kitchen, New York'),
 B('p9a', ['p9_01', 'p9_02', 'p9_02b'], gaps=[.45, .4], post=.5, cues={'d': 'June 2024', 's': ('p9_02', '$4 billion'), 'r': ('p9_02b', '$400 million')},
   els=[Z('zdate', text='June 2024', at=['d', -.5], s=160, sub='WeWork comes out of bankruptcy', out=['s', -1.6]),
        Z('zlist', title='what the bankruptcy did', at=['s', -1.3], w=1150, items=[dict(text='more than $4 billion of debt, gone', at=['s', -.6]), dict(text='$400 million of new money, raised', at=['r', -.6])])]),
 B('p9b', ['p9_03', 'p9_04'], gaps=[.5], post=.7, cues={'h': 'half', 'w': '170', 's': ('p9_04', '600')},
   els=[Z('bars', title='future lease obligations', at=.2, lw=420, items=[dict(label='before bankruptcy', v=2, s='', tone='red', at=.5), dict(label='after', v=1, s='cut in half', at=['h', -.5])], out=['w', -1.6]),
        Z('towers', title='WeWork locations', at=['w', -1.3], max=777, items=[dict(label='June 2023', v=777, at=['w', -1.1], tone='dim'), dict(label='June 2024', v=600, s='about 600', at=['s', -.6])], note='170 locations given up in bankruptcy')]),
 B('p9c', ['p9_05', 'p9_05b'], gaps=[.45], post=.5, cues={'p': 'private', 'y': 'Yardi', 'f': ('p9_05b', 'fourth')},
   els=[OBJ('Company', 'WeWork, June 2024', [('Status', 'a private company again', ['p', -.3]), ('Majority owner', 'Yardi, a property software firm', ['y', -.5]),
          ('Chief executive', 'John Santora: the fourth permanent one in five years', ['f', -.8])], at=.25, icon='building', w=1400)]),
 B('p9d', ['p9_06', 'p9_07'], gaps=[.5], post=.7, cues={'b': '$650 million', 'd': 'dropped', 'v': ('p9_07', '$47 billion')},
   els=[Z('bars', title='two prices for the same company', at=.3, lw=540, items=[dict(label="Neumann's bid, 2024", sub='to buy WeWork back: he dropped it (Quartz)', v=.65, s='$650M', at=['b', -.8]),
          dict(label='the valuation of January 2019', v=47, s='$47B', tone='dim', at=['v', -.8])])]),
 B('p9e', ['p9_08', 'p9_09', 'p9_10', 'p9_10b'], gaps=[.4, .45, .5], post=.6, cues={'n': 'new company', 'f': ('p9_09', 'Flow'), 'a': ('p9_09', 'apartment'), 'm': ('p9_10', '$350 million'), 'q': ('p9_10b', 'understand')}, flat=True,
   els=[OBJ('New company', 'Flow', [('Founder', 'Adam Neumann', ['f', .3]), ('What it does', 'owns and runs apartment buildings', ['a', -.6]),
          ('Investor', 'Andreessen Horowitz: $350 million, 2022', ['m', -.9], dict(tone='green'))], at=['f', -.5], icon='building', out=['q', -1.6]),
        Z('zwho', name='Marc Andreessen', role='Andreessen Horowitz: August 2022', photo='ww_andreessen', pw=380, ph=460, pos='50% 22%', note='JD Lasica · CC BY 2.0', at=['q', -1.2], s=64, tw=940, quote='"We understand how difficult it is to build something like this"', quoteAt=['q', -.7], qs=46)]),
 B('p9f', ['p9_11', 'p9_12', 'p9_13'], gaps=[.6, .7], post=1.4, cues={'y': '2026', 'q': ('p9_12', 'taking'), 's': ('p9_13', 'same thing'), 'e': ('p9_13', 'seven years')}, flat=True,
   els=[Z('zdate', text='2026', at=['y', -.4], s=170, sub='Adam Neumann, on what went wrong', out=['q', -.8]),
        Q('"We were taking [[long-term commitments]] against [[short-term commitments]]"', 'Adam Neumann, The Diary of a CEO, 2026 (via Fortune)', at=['q', -.5], s=66, out=['s', -1.2]),
        Z('lease', at=['s', -.9], a=['s', -.5], b=['s', .9], src="the company's own filing, August 2019: seven years earlier")]),
 END(),
]

P10 = [
 B('r1', ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'], pre=.6, enter='fade', gaps=[.35, .35, .35, .4, .35, .35, .4],
   cues={'a': 'rented a floor', 'b': ('r2', 'billions'), 'c': ('r3', '$47 billion'), 'd': ('r4', 'numbers'), 'e': ('r5', 'Forty-seven'), 'f': ('r6', '$8 billion'), 'g': ('r7', 'bankrupt'), 'h': ('r8', 'desks')},
   els=[Z('zlist', at=['a', -.6], w=1200, s=40, items=[dict(text='one floor, rented again desk by desk', at=['a', -.3]), dict(text='billions, offered in the back of a car', at=['b', -.6]), dict(text='a valuation of $47 billion', at=['c', -.8]),
          dict(text='the numbers, and the founder', at=['d', -.8]), dict(text='47 days: offering off, founder out', at=['e', -.3]), dict(text='bought at less than $8 billion', at=['f', -1.2]),
          dict(text='bankrupt anyway, under its leases', at=['g', -.4]), dict(text='about 600 locations, still open', at=['h', -.3])])]),
 B('r2', ['r9'], pre=.5, post=1.4, cues={'b': 'business', 'p': 'price'}, flat=True,
   els=[W('the business was real.', at=['b', -.5], s=96, dy=-90), W('[[the price never was]]', at=['p', -.4], s=110, dy=70)]),
 B('outro', ['out01', 'out02'], pre=.6, gaps=[.6], post=2.5, enter='fade', flat=True, cues={'tm': 'Tycoon Media', 'sub': 'subscribe'},
   els=[Z('zwords', text='Tycoon Media', at=['tm', -.3], s=104, by='subscribe, and tell me which company to break down next', byAt=['sub', -.2])]),
 S('end', hold=1.5, enter='fade', comp='rs_black'),
]

PARTS = {1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9, 10: P10}

def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    print(f'total {t0:.1f}s = {t0 / 60:.2f} min over {len(have_)} parts')

if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]:
        n = int(a); build(PARTS[n], f'rs_p{n}', quiet=True)
        polish(PARTS[n], json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))); build(PARTS[n], f'rs_p{n}', quiet=True)
    parts_js()
