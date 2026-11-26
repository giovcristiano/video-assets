"""The Red Bull film, as scene specs (the grammar of the earlier films: h1/bk.py, rm/src/rst.jsx, ed.jsx, oad.jsx, ftd.jsx) plus Red Bull's own devices (rm/src/rbd.jsx):
alt (the altitude scale of the jump), split (who owns what), cans (cans sold), tag (two prices on one shelf).
People: only photographs Gio sent (h1/photos.json). Mateschitz, Chaleo Yoovidhya, Mark Mateschitz and Vorayuth Yoovidhya have no free photograph: their names are set in type, with no slot left for a face.
Logos: official marks from Simple Icons (rm/src/brandlogos.json): redbull, youtube, ford, f1, ferrari. Nothing redrawn.
  H1_VOICE=vincent python3 h1/build.py 1 2 ... 10"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
from polish import polish
import pplan

def Q(text, by, at=.25, s=60, **kw): return Z('zwords', text=text, by=by, at=at, s=s, wt=400, **kw)
def W(text, at=.25, s=78, **kw): return Z('zwords', text=text, at=at, s=s, **kw)
def BGP(src, **kw): return BG(src, **kw) if have(src) else None
def END(): return S('end', hold=1.2, enter='fade', comp='rs_black')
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
def PH(src): return src if have(src) else None
def WHO(name, photo, alt_role, **kw):
    """a photo card when Gio's photograph is in; otherwise the name and role in type (no empty frame)"""
    if have(photo): return Z('zwho', name=name, photo=photo, **kw)
    return Z('zwords', text=name, at=kw.get('at', .25), s=96, top=kw.get('top') or alt_role)
DM = 'Dietrich Mateschitz, Bloomberg Businessweek, 2011'
MARKS = [dict(km=11, label='airliners cruise about here')]

P1 = [
 # ---- cold open
 B('co1', ['co01', 'co02'], pre=.6, enter='fade', gaps=[.45], post=.4, cues={'d': '14th', 'm': ('co02', 'man'), 'f': ('co02', '128,100')}, flat=True,
   els=[Z('zdate', top='Sunday', text='14 October 2012', at=['d', -.4], s=150, out=['m', -.6]),
        Z('alt', at=['m', -.3], rise=['m', -.1], topAt=['f', .2], unit='ft', top=39.045, topText='128,100', marks=MARKS, title='ROSWELL, NEW MEXICO', note='height of the jump: 128,100 feet (YouTube, 14 October 2012)')]),
 B('co2', ['co03'], post=.5, cues={'v': '8 million', 'y': 'YouTube'},
   els=[Z('graph', at=['v', -1.2], nodes=[N('y', 'YouTube', 960, 300, ['v', -1.2], logo='youtube', tone='red', big=True)], edges=[], out=['v', -.9]),
        Z('znum', to=8, unit='M', at=['v', -.7], dur=1.0, s=320, cap='live streams on YouTube, at the same moment', capAt=['v', -1.0], sub='"more than 8 million concurrent livestreams": YouTube, 14 October 2012', subAt=['v', .5])]),
 B('co3', ['co04', 'co05'], gaps=[.5], post=.5, cues={'j': 'jumped', 'f': ('co05', 'fell'), 's': ('co05', 'sound')}, flat=True,
   els=[Z('alt', at=.05, rise=-9, topAt=-5, jump=['j', -.15], land=['s', 1.0], marks=MARKS, clock=259, speed='faster than sound', speedAt=['s', -.9], title='ROSWELL, NEW MEXICO')]),
 B('co4', ['co06', 'co07'], gaps=[.5], post=.6, cues={'a': 'space agency', 'd': 'soft drink', 'c': ('co07', 'co-founder'), 't': ('co07', 'taste')},
   els=[Z('zlist', at=['a', -.9], w=1100, s=54, items=[dict(text='paid for by a space agency', tone='dim', strike=True, at=['a', -.6]), dict(text='paid for by a soft drink', at=['d', -.5])], out=['c', -1.3]),
        Q('"Taste is of [[no importance whatsoever]]"', DM, at=['t', -1.0], s=74)]),
 B('co5', ['co08', 'co09'], pre=.3, gaps=[.5], post=.8, cues={'x': 'Red Bull', 't': ('co09', 'tonic'), 's': ('co09', 'salesman'), 'a': ('co09', 'advertising')}, flat=True,
   els=[Z('graph', at=['x', -.9], nodes=[N('rb', 'Red Bull', 960, 500, ['x', -.9], logo='redbull', tone='blue', big=True, sub='the story')], edges=[], out=['t', -.9]),
        Z('zlist', at=['t', -.7], w=1150, items=[dict(text='a tonic for Thai labourers', at=['t', -.4]), dict(text='an Austrian salesman', at=['s', -.9]), dict(text='the most ambitious advertising ever built around a can', at=['a', -1.6])])]),
 CH(1, 'The Tonic', 'Where did Red Bull [[really]] come from?', PH('rb_cans'), b=.4, what='Red Bull cans'),
 B('p1a', ['p1_01', 'p1_02'], gaps=[.45], cues={'a': 'Austria', 't': 'Thailand', 'y': ('p1_02', '1970s'), 'c': ('p1_02', 'Chaleo'), 'e': ('p1_02', 'energy tonic')}, bg=BGP('rb_bkknight', b=.2, zoom=[1.04, 1.1], at=['t', -.6]),
   els=[Z('zlist', at=['a', -.9], w=900, s=64, items=[dict(text='Austria', tone='dim', strike=True, at=['a', -.5]), dict(text='Thailand', at=['t', -.4])], out=['y', -.9]),
        OBJ('Founder', 'Chaleo Yoovidhya', [('When', 'the 1970s', ['y', -.3]), ('Where', 'Thailand', ['c', -.2]), ('What he made', 'an energy tonic', ['e', -.5])], at=['y', -.7], icon='doc')]),
 B('p1b', ['p1_03', 'p1_04'], gaps=[.45], post=.4, cues={'m': 'modest', 'h': 'hands', 'f': ('p1_04', 'fatigue'), 'l': ('p1_04', 'labourers')},
   els=[W('born into\n[[modest circumstances]]', at=['m', -.9], s=84, out=['h', -1.6]),
        W('a drink for people who\n[[worked with their hands]]', at=['h', -1.3], s=80, out=['f', -1.0]),
        Q('"to combat [[fatigue]] amongst labourers"', 'how The Nation (Thailand) describes its purpose, July 2025', at=['f', -.7], s=70)]),
 B('p1c', ['p1_05', 'p1_06', 'p1_07'], gaps=[.5, .5], post=.5, cues={'k': 'Krating', 'r': ('p1_06', 'red bull'), 't': ('p1_07', 'Thai drink')}, flat=True,
   els=[W('[[Krating Daeng]]', at=['k', -.4], s=150, top='the name on the bottle', out=['r', -1.3]),
        Z('pipe', nodes=[dict(id='k', label='Krating Daeng', sub='Thai', x=560, y=520, at=['r', -1.0], w=440), dict(id='r', label='"red bull"', sub='in English', x=1360, y=520, at=['r', -.3], tone='blue', w=440)],
          links=[dict(a='k', b='r', at=['r', -.6], tone='blue')], out=['t', -.6]),
        W('a Thai drink,\nfor [[Thai workers]]', at=['t', -.3], s=92)]),
 B('p1d', ['p1_08'], post=.9, cues={'y': '1982', 'a': 'Austrian', 'd': 'drank'}, bg=BGP('rb_bkknight', b=.22, zoom=[1.1, 1.02]),
   els=[Z('zdate', text='1982', at=['y', -.4], s=220, sub='an Austrian on a business trip', subAt=['a', -.4])]),
 END(),
]

P2 = [
 CH(2, 'The Jet Lag', 'What does a toothpaste salesman do at [[38]]?', PH('rb_vienna'), b=.4, what='Vienna University of Economics and Business'),
 B('p2a', ['p2_01', 'p2_02'], gaps=[.45], cues={'n': 'Dietrich', 'b': ('p2_02', '1944'), 's': ('p2_02', 'Styria')},
   els=[W('[[Dietrich Mateschitz]]', at=['n', -.4], s=120, out=['b', -1.0]),
        OBJ('Person', 'Dietrich Mateschitz', [('Born', '1944', ['b', -.3]), ('Where', 'a small town in Styria, Austria', ['s', -1.2])], at=['b', -.7], icon='doc')]),
 B('p2b', ['p2_03', 'p2_04', 'p2_05'], gaps=[.4, .5], post=.4, cues={'d': '10 years', 'v': 'Vienna', 'm': ('p2_04', 'another 10'), 'b': ('p2_04', 'Blendax'), 'a': ('p2_05', '38')}, flat=True, bg=BGP('rb_vienna', b=.17, zoom=[1.04, 1.1], out=['a', -.9]),
   els=[Z('bars', title='the first twenty years', at=['d', -.9], lw=560, items=[dict(label='a business degree, Vienna', v=10, s='10 years', at=['d', -.5]), dict(label='marketing at Blendax', sub='a German toothpaste company', v=10, s='10 years', at=['m', -.5])], out=['a', -.8]),
        Z('znum', to=38, at=['a', -.5], dur=.8, s=340, sub='years old, and tired of it', subAt=['a', .3])]),
 B('p2c', ['p2_06'], post=.7, cues={'g': 'gray airplanes', 's': 'gray suits', 'f': 'gray faces'}, bg=BGP('rb_hq', b=.14, zoom=[1.04, 1.1]),
   els=[Q('"All I could see was the same [[gray airplanes]], the same [[gray suits]], the same [[gray faces]]"', DM, at=['g', -1.6], s=66)]),
 B('p2d', ['p2_07', 'p2_08', 'p2_09'], gaps=[.45, .5], post=.5, cues={'t': 'Thailand', 'k': 'Krating', 'j': ('p2_08', 'jet lag'), 'i': ('p2_09', 'idea'), 'b': ('p2_09', 'bubbles'), 'w': ('p2_09', 'West')}, bg=BGP('rb_bkknight', b=.18, zoom=[1.04, 1.1], out=['i', -.8]),
   els=[OBJ('Business trip', 'Thailand, 1982', [('He tried', 'Krating Daeng', ['k', -.3]), ('The result', 'it cured his jet lag', ['j', -.6], dict(tone='green'))], at=['t', -.6], icon='doc', foot='as told by Bloomberg Businessweek, 2011', out=['i', -.7]),
        Z('pipe', nodes=[dict(id='a', label='Take the drink', x=400, y=520, at=['i', .5], w=380), dict(id='b', label='Add bubbles', x=960, y=520, at=['b', -.4], tone='blue', w=380), dict(id='c', label='Sell it to the West', x=1520, y=520, at=['w', -.9], w=380)],
          links=[dict(a='a', b='b', at=['b', -.6], tone='dim'), dict(a='b', b='c', at=['w', -1.1], tone='blue')])]),
 B('p2e', ['p2_10', 'p2_11'], gaps=[.45], post=.4, cues={'y': '1984', 'o': 'offer', 'm': ('p2_11', '$500,000')},
   els=[Z('zdate', text='1984', at=['y', -.4], s=190, sub='an offer to Chaleo Yoovidhya', subAt=['o', -.5], out=['m', -1.2]),
        Z('znum', to=500, pre='$', unit='K', at=['m', -.8], dur=.9, s=300, cap='from each of the two men', capAt=['m', -1.1])]),
 B('p2f', ['p2_12', 'p2_13'], gaps=[.5], post=.9, cues={'a': '49%', 'l': 'last 2%', 'r': ('p2_13', 'Red Bull')}, flat=True,
   els=[Z('split', at=['a', -.9], title='the new company, 1984', parts=[dict(pct=49, label='Dietrich Mateschitz', at=['a', -.5]), dict(pct=49, label='Chaleo Yoovidhya', tone='can', at=['a', .3]), dict(pct=2, label="Chaleo's son", tone='silver', at=['l', -.3])],
          note='as reported by Bloomberg Businessweek and The Nation', out=['r', -1.0]),
        Z('graph', at=['r', -.7], nodes=[N('rb', 'Red Bull', 960, 500, ['r', -.7], logo='redbull', tone='blue', big=True, sub='founded 1984')], edges=[])]),
 END(),
]

P3 = [
 CH(3, 'The Can', 'Why charge [[double]] for a soft drink?', PH('rb_cans'), b=.38, what='Red Bull cans'),
 B('p3a', ['p3_01', 'p3_02'], gaps=[.45], post=.3, cues={'t': 'three years', 'y': ('p3_02', '1984'), 'f': ('p3_02', 'formula'), 'p': ('p3_02', 'packaging'), 'm': ('p3_02', 'marketing')},
   els=[Z('count', n=3, at=['t', -.9], dur=1.4, label='years', from_='1984: the company', to='1987: the launch', out=['f', -.9]),
        Z('zlist', at=['f', -.7], w=900, s=56, items=[dict(text='the formula', at=['f', -.4]), dict(text='the packaging', at=['p', -.4]), dict(text='the marketing', at=['m', -.4])], foot="by the company's own account")]),
 B('p3b', ['p3_03', 'p3_04', 'p3_05'], gaps=[.45, .55], post=.9, cues={'k': 'Kastner', 'd': '50 designs', 's': ('p3_04', 'slogan'), 'h': ('p3_04', '3 in the morning'), 'w': ('p3_05', 'wings')}, flat=True,
   els=[OBJ('Agency', 'Johannes Kastner', [('Designs made', 'about 50', ['d', -.4]), ('Over', 'a year and a half', ['d', .8])], at=['k', -.9], icon='doc', foot='Bloomberg Businessweek, 2011', out=['s', -.7]),
        Z('zdate', text='3:00 a.m.', at=['h', -.6], s=170, sub='when the slogan arrived, as Bloomberg reported it', out=['w', -1.6]),
        W('[[“Red Bull gives you wings”]]', at=['w', -1.2], s=110)]),
 B('p3c', ['p3_06', 'p3_07', 'p3_08'], gaps=[.45, .5], post=.5, cues={'d': '1st', 'a': 'Austria', 'p': ('p3_07', '$2'), 'o': ('p3_07', 'other'), 'x': ('p3_08', 'deliberate')}, bg=BGP('rb_fuschl', b=.2, zoom=[1.04, 1.1], out=['p', -1.3]),
   els=[Z('zdate', top='Wednesday', text='1 April 1987', at=['d', -.4], s=150, sub='on sale in Austria', subAt=['a', -.5], out=['p', -1.2]),
        Z('tag', at=['p', -.9], items=[dict(label='other soft drinks', price='far less', tone='dim', at=['o', -.6]), dict(label='Red Bull, 1987', price='about $2', big=True, tone='blue', at=['p', -.6])], note='prices as described by Bloomberg Businessweek')]),
 B('p3d', ['p3_09'], post=.7, cues={'f': '15 percent', 'm': 'merely'},
   els=[Q('"If we\'d only had a [[15 percent]] price premium, we\'d merely be a [[premium brand among soft drinks]]"', DM, at=['f', -1.6], s=62)]),
 B('p3e', ['p3_10', 'p3_11', 'p3_12'], gaps=[.5, .5], post=1.0, cues={'b': 'best', 'n': 'new kind', 'f': ('p3_11', 'flavour'), 't': ('p3_12', 'Taste')}, flat=True,
   els=[Z('zlist', at=['b', -.8], w=1100, s=56, items=[dict(text='the best soft drink', tone='dim', strike=True, at=['b', -.5]), dict(text='a new kind of drink, with its own price', at=['n', -.5])], out=['f', -1.0]),
        Q('"Taste is of [[no importance whatsoever]]"', DM, at=['t', -.5], s=84)]),
 END(),
]

P4 = [
 CH(4, 'The Rumour', 'What if the bad press was [[the plan]]?', PH('rb_ibiza'), b=.42, what='the port of Ibiza'),
 B('p4a', ['p4_01', 'p4_02'], gaps=[.45], post=.3, cues={'s': 'strange', 't': 'talk', 'y': ('p4_02', '1990s'), 'i': ('p4_02', 'Ibiza')}, bg=BGP('rb_ibiza', b=.22, zoom=[1.04, 1.1], at=['y', -.8]),
   els=[W('it needed people to\n[[talk about it]]', at=['t', -1.2], s=88, out=['y', -.9]),
        Z('zdate', text='early 1990s', at=['y', -.5], s=150, sub='a rumour goes around Ibiza', subAt=['i', -.6])]),
 B('p4b', ['p4_03', 'p4_04'], gaps=[.5], post=.5, cues={'t': 'taurine', 'b': 'bull', 'l': ('p4_04', 'let')},
   els=[W('taurine comes from\n[[bull testicles]]', at=['t', -.6], s=92, top='the rumour, Ibiza, early 1990s', by='a rumour: not a fact', byAt=['b', .9], out=['l', -1.3]),
        W('the company\n[[let it run]]', at=['l', -.8], s=100, by='as reported by Bloomberg Businessweek, 2011')]),
 B('p4c', ['p4_05', 'p4_06'], gaps=[.45], post=.6, cues={'d': 'dangerous', 'l': 'low interest'},
   els=[Q('"The most dangerous thing for a branded product is [[low interest]]"', DM, at=['d', -1.2], s=70)]),
 B('p4d', ['p4_07', 'p4_08'], gaps=[.5], post=.8, cues={'a': 'asked', 'y': ('p4_08', 'Yes'), 's': ('p4_08', 'strategy')}, flat=True,
   els=[W('was the controversy\n[[deliberate]]?', at=['a', -.6], s=84, top='the question', out=['y', -.7]),
        Q('"Yes. We expected it. It was a part of [[the strategy from the beginning]]"', DM, at=['y', -.4], s=70)]),
 B('p4e', ['p4_09', 'p4_10', 'p4_11'], gaps=[.45, .45], post=.4, cues={'r': 'Regulators', 'f': ('p4_10', 'France'), 'y': ('p4_10', '12 years'), 's': ('p4_11', 'safety')},
   els=[W('[[regulators]]\nwere less amused', at=['r', -.4], s=88, out=['f', -.8]),
        Z('count', n=12, at=['y', -1.3], dur=1.6, label='years', from_='France: original recipe not allowed', to='July 2008', out=['s', -1.5]),
        Q('"the [[safety of use]] was not guaranteed"', "France's food safety agency, as quoted by Reuters, July 2008", at=['s', -1.1], s=70)]),
 B('p4f', ['p4_12', 'p4_13', 'p4_14'], gaps=[.45, .5], post=.9, cues={'c': 'caffeine', 't': 'taurine', 'j': ('p4_13', 'July'), 'e': ('p4_13', 'European'), 'p': ('p4_13', 'proof'), 'w': ('p4_14', 'warnings'), 'o': ('p4_14', 'original')}, flat=True,
   els=[OBJ('In France', 'the version on sale', [('Caffeine', 'yes', ['c', -.4], dict(tone='green')), ('Taurine', 'none', ['t', -.5], dict(tone='red'))], at=['c', -1.1], icon='doc', out=['j', -.9]),
        OBJ('July 2008', 'the ban ends', [('The rule', 'a product sold in other EU states cannot be blocked', ['e', -.4]), ('Unless', 'a health risk is proven', ['p', -.6]), ('Red Bull agreed to', 'print warnings on the can', ['w', -.9]),
          ('Result', 'the original goes on sale', ['o', -.6], dict(tone='green'))], at=['j', -.6], icon='scale', w=1500, foot='Reuters, 16 July 2008')]),
 END(),
]

P5 = [
 CH(5, 'The Teams', 'Why does a drink own [[racing teams]]?', PH('rb_rb19'), b=.42, what='a Red Bull Formula One car, 2023'),
 B('p5a', ['p5_01', 'p5_02'], gaps=[.5], post=.4, cues={'s': 'stopped', 'p': ('p5_02', 'sponsor'), 'b': ('p5_02', 'bought')}, bg=BGP('rb_flugtag', b=.2, zoom=[1.04, 1.1]),
   els=[Z('zlist', at=['p', -.9], w=900, s=64, items=[dict(text='sponsor sport', tone='dim', strike=True, at=['p', -.5]), dict(text='buy it', at=['b', -.4])])]),
 B('p5b', ['p5_03', 'p5_04'], gaps=[.5], post=.5, cues={'n': 'November', 'j': 'Jaguar', 'f': 'Ford', 'p': ('p5_04', 'published'), 'd': ('p5_04', '$1')}, bg=BGP('rb_jaguar', b=.2, zoom=[1.03, 1.1]),
   els=[Z('graph', at=['n', -.6], nodes=[N('f', 'Ford', 520, 500, ['f', -.6], logo='ford', sub='seller'), N('j', 'Jaguar Racing', 960, 500, ['j', -.4], sub='Formula One team', big=True), N('r', 'Red Bull', 1400, 500, ['n', -.3], logo='redbull', tone='blue', sub='buyer, November 2004')],
          edges=[E('f', 'j', ['j', -.2]), E('j', 'r', ['f', .2], tone='blue')], out=['p', -.9]),
        Z('znum', to=1, pre='$', at=['d', -.9], dur=.5, s=360, cap='the reported price', capAt=['d', -1.2], sub='never published: reported as nominal', subAt=['d', .2])]),
 B('p5c', ['p5_05', 'p5_06'], gaps=[.5], post=.4, cues={'m': 'Minardi', 's': ('p5_06', 'Salzburg'), 'g': ('p5_06', 'Germany'), 'l': ('p5_06', 'Leipzig'), 'b': ('p5_06', 'Bundesliga')}, bg=BGP('rb_leipzig', b=.16, zoom=[1.04, 1.1], at=['s', -.8]),
   els=[Z('zlist', at=['m', -1.2], w=1250, s=46, title='bought', items=[dict(text='2004: Jaguar Racing, Formula One', at=['m', -1.2]), dict(text='2005: Minardi, a second Formula One team', at=['m', -.5]), dict(text='2005: a football club in Salzburg', at=['s', -.6]),
          dict(text='2009: a small club in Germany, now RB Leipzig', at=['g', -.6]), dict(text='2016: RB Leipzig reaches the Bundesliga', at=['b', -.8], tone='blue')])]),
 B('p5d', ['p5_07', 'p5_08'], gaps=[.5], post=.4, cues={'a': '500 athletes', 's': '97 sports', 'c': ('p5_08', '$200 million')}, bg=BGP('rb_airrace', b=.2, zoom=[1.04, 1.1], out=['c', -1.4]),
   els=[Z('towers', title='Red Bull, 2011', at=['a', -.9], items=[dict(label='athletes backed', v=500, s='500+', at=['a', -.5]), dict(label='sports', v=97, at=['s', -.5])], out=['c', -1.3]),
        Z('znum', to=200, pre='$', unit='M', at=['c', -.9], dur=1.0, s=300, cap='a year, for the two racing teams', capAt=['c', -1.2], sub='Bloomberg Businessweek, 2011', subAt=['c', .4])]),
 B('p5e', ['p5_09', 'p5_10'], gaps=[.5], post=.6, cues={'a': 'admitted', 'f': ('p5_10', 'financial'), 'v': ('p5_10', 'value terms')}, bg=BGP('rb_rb9', b=.16, zoom=[1.04, 1.1]),
   els=[Q('"In literal financial terms, our sports teams are [[not yet profitable]], but [[in value terms, they are]]"', DM, at=['f', -1.2], s=62)]),
 B('p5f', ['p5_11'], post=.4, cues={'t': 'track', 's': '6 constructors'}, bg=BGP('rb_vettelcar', b=.15, zoom=[1.03, 1.1]),
   els=[Z('znum', to=6, at=['s', -.6], dur=.7, s=380, cap="constructors' championships: Red Bull Racing", capAt=['s', -.9], sub='as listed by Formula 1, November 2026', subAt=['s', .4])]),
 B('p5g', ['p5_12', 'p5_13'], gaps=[.5], post=.9, cues={'v': 'Vettel', 'm': 'Max', 'c': ('p5_13', 'can')}, flat=True,
   els=[Z('zpair', at=['v', -.7], size=330, gap=190, items=[dict(name='Sebastian Vettel', role='4 world titles, 2010 to 2013', photo='rb_vettel', pos='50% 25%', at=['v', -.4]), dict(name='Max Verstappen', role='4 in a row, 2021 to 2024', photo='rb_verstappen', pos='50% 50%', at=['m', -.3])], out=['c', -2.2])
        if have('rb_verstappen') else
        Z('zwho', name='Sebastian Vettel', role='4 world titles in Red Bull cars, 2010 to 2013', photo='rb_vettel', pw=380, ph=460, pos='50% 30%', note='Ryan Bayona · CC BY 2.0', at=['v', -.6], s=72, tw=940, out=['m', -.6]),
        *([] if have('rb_verstappen') else [W('Max Verstappen:\n[[4 in a row]]', at=['m', -.3], s=96, by='2021 to 2024', out=['c', -2.2])]),
        W('every one, in a car\n[[painted like a can]]', at=['c', -1.9], s=90)]),
 END(),
]

P6 = [
 CH(6, 'The Jump', 'How far would you go for [[one advert]]?', PH('rb_stratos1'), b=.42, what='Red Bull Stratos, on display at Hangar-7, Salzburg'),
 B('p6a', ['p6_01', 'p6_02'], gaps=[.5], post=.4, cues={'y': '2012', 'f': ('p6_02', 'Felix'), 's': ('p6_02', '1996')},
   els=[Z('zdate', text='2012', at=['y', -.4], s=220, sub='the idea reaches its limit', out=['f', -.9]),
        WHO('Felix Baumgartner', 'rb_baumgartner', 'Austrian skydiver', role='Austrian skydiver', pw=380, ph=460, pos='50% 22%', note='Internationale Sportnacht Davos · CC BY-SA 2.0', at=['f', -.6], s=76, tw=900, quote='with Red Bull since 1996', quoteAt=['s', -.9], qs=44)]),
 B('p6b', ['p6_03', 'p6_04'], gaps=[.5], post=.4, cues={'s': 'Stratos', 'y': '5 years', 'b': ('p6_04', 'balloon'), 'o': ('p6_04', 'step off')}, bg=BGP('rb_stratos2', b=.18, zoom=[1.04, 1.1]),
   els=[OBJ('Mission', 'Red Bull Stratos', [('Preparation', '5 years', ['y', -.4]), ('The way up', 'a helium balloon, to the edge of space', ['b', -.4]), ('The way down', 'step off', ['o', -.4], dict(tone='blue'))], at=['s', -.7], icon='doc')]),
 B('p6c', ['p6_05', 'p6_06', 'p6_07', 'p6_08'], gaps=[.5, .45, .5], post=.6, cues={'d': '14th', 'r': 'rose', 'k': '39 kilometres', 'f': ('p6_06', 'fell'), 's': ('p6_06', '1,300'), 'b': ('p6_07', 'sound barrier'), 'l': ('p6_08', 'landed')}, flat=True,
   els=[Z('alt', at=['d', -.6], rise=['r', -.6], topAt=['k', .3], jump=['f', -.2], land=['l', .5], marks=MARKS, clock=259, speed='1,300+ km/h', speedAt=['s', -.7], title='ROSWELL, NEW MEXICO · 14 OCTOBER 2012',
          note='about 39 km and 4 minutes 19 seconds of freefall: Red Bull · the first to break the sound barrier without an engine: Red Bull')]),
 B('p6d', ['p6_09', 'p6_10'], gaps=[.5], post=.9, cues={'v': '8 million', 'h': ('p6_10', 'two hours'), 'n': ('p6_10', 'name')}, bg=BGP('rb_stratos1', b=.18, zoom=[1.04, 1.1], at=['h', -1.0]),
   els=[Z('znum', to=8, unit='M', at=['v', -.8], dur=1.0, s=320, cap='streams at the same moment', capAt=['v', -1.1], sub='YouTube, 14 October 2012', subAt=['v', .4], out=['h', -1.0]),
        W('Red Bull [[Stratos]]', at=['n', -1.6], s=120, top='about two hours, live', by='a mission with an energy drink in its name')]),
 END(),
]

P7 = [
 CH(7, 'The Wings', 'Can you sue over a [[slogan]]?', PH('rb_courtny'), b=.42, what='the federal courthouse, Manhattan'),
 B('p7a', ['p7_01', 'p7_02'], gaps=[.5], post=.4, cues={'c': 'court', 'n': ('p7_02', 'New York'), 'm': ('p7_02', 'misleading')}, bg=BGP('rb_courtny', b=.2, zoom=[1.04, 1.1]),
   els=[OBJ('Lawsuit', 'a class action against Red Bull', [('Court', 'federal court, Southern District of New York', ['n', -.5]), ('Accusation', 'misleading its customers', ['m', -.5], dict(tone='red'))], at=['c', -.9], icon='scale', w=1500, foot='as reported by NBC News, October 2014')]),
 B('p7b', ['p7_03', 'p7_04', 'p7_05'], gaps=[.5, .45], post=.5, cues={'w': 'wings', 'c': ('p7_04', 'caffeine'), 'k': ('p7_05', 'coffee'), 'p': ('p7_05', 'performance')}, flat=True,
   els=[W('sued because the drink\n[[did not give him wings]]', at=['w', -2.4], s=84, top='the version that went around the world', out=['c', -1.0]),
        Z('zlist', at=['c', -.7], w=1300, s=48, title='the core of the complaint', items=[dict(text='caffeine', at=['c', -.4], tone='blue'), dict(text='no more effective than a cup of coffee', at=['k', -1.2]), dict(text='despite adverts promising more performance and concentration', at=['p', -1.4])])]),
 B('p7c', ['p7_06', 'p7_07', 'p7_08'], gaps=[.5, .5], post=.5, cues={'m': '$13 million', 'a': ('p7_07', 'America'), 't': ('p7_07', '$10'), 'f': ('p7_07', '$15'), 'r': ('p7_08', 'receipt')},
   els=[Z('znum', to=13, pre='$', unit='M', at=['m', -.8], dur=1.0, s=320, cap='the settlement, 2014', capAt=['m', -1.1], out=['a', -.8]),
        OBJ('Settlement', 'who could claim', [('Who', 'anyone in the U.S. who bought a can since 2002', ['a', -.3]), ('Cash', '$10', ['t', -.4], dict(tone='green')), ('Or products', '$15 of Red Bull', ['f', -.4]), ('Receipt', 'not needed', ['r', -.5])], at=['a', -.6], icon='scale', w=1500)]),
 B('p7d', ['p7_09', 'p7_10'], gaps=[.5], post=.9, cues={'s': 'settled', 'c': 'cost', 't': ('p7_10', 'truthful')}, flat=True,
   els=[Q('"avoid the [[cost and distraction]] of litigation"', 'why Red Bull said it settled (NBC News)', at=['c', -1.3], s=66, out=['t', -1.6]),
        Q('"always been [[truthful and accurate]]"', 'what Red Bull said of its marketing (NBC News)', at=['t', -1.2], s=74)]),
 END(),
]

P8 = [
 CH(8, 'The Heir', 'What is a [[famous name]] worth in court?', PH('rb_bkknight'), b=.4, what='Bangkok at night'),
 B('p8a', ['p8_01'], post=.4, cues={'f': 'family', 'y': '2012', 'r': 'another reason'},
   els=[Z('split', at=['f', -1.6], title='Red Bull, as reported in 2023', parts=[dict(pct=49, label='the Mateschitz side', tone='dim', at=['f', -1.2]), dict(pct=51, label='the Yoovidhya family', sub='Thailand', at=['f', -.5])], note='Fortune, November 2023', out=['y', -.9]),
        Z('zdate', text='2012', at=['y', -.5], s=200, sub='the family name is in the news for another reason', subAt=['r', -.8])]),
 B('p8b', ['p8_02', 'p8_03'], gaps=[.5], post=.4, cues={'d': '3rd', 'b': 'Bangkok', 'f': 'Ferrari', 'o': 'officer died', 'v': ('p8_03', 'Vorayuth'), 'a': ('p8_03', '27'), 'g': ('p8_03', 'grandson')}, flat=True, bg=BGP('rb_bkknight', b=.16, zoom=[1.04, 1.1]),
   els=[OBJ('Bangkok', '3 September 2012', [('What happened', 'a Ferrari hit a police officer on a motorcycle', ['f', -.3]), ('The officer', 'died', ['o', -.2], dict(tone='red')), ('The driver', 'Vorayuth Yoovidhya, 27', ['v', -.3]),
          ('Family', 'a grandson of Chaleo Yoovidhya', ['g', -.5])], at=['d', -.6], icon='scale', w=1500, foot='NPR, July 2020')]),
 B('p8c', ['p8_04', 'p8_05', 'p8_06'], gaps=[.45, .45], post=.4, cues={'c': 'chauffeur', 'w': 'wheel', 'b': ('p8_05', 'bail'), 'm': ('p8_06', 'missed'), 'l': ('p8_06', '2017')},
   els=[Z('zlist', at=['c', -1.6], w=1350, s=46, title='what followed, as reported by NPR', items=[dict(text='first account: his chauffeur was driving', at=['c', -1.2], tone='dim'), dict(text='then: he admitted he was at the wheel', at=['w', -1.2]),
          dict(text='charged, and released on bail', at=['b', -.9]), dict(text='missed his court dates', at=['m', -.5]), dict(text='2017: left the country', at=['l', -.5], tone='red')])]),
 B('p8d', ['p8_07', 'p8_08'], gaps=[.5], post=.4, cues={'j': 'July 2020', 'd': 'dropped', 'o': ('p8_08', 'outcry'), 'n': ('p8_08', 'new charges')},
   els=[        Z('zlist', at=['j', -.6], w=1200, s=54, title='2020', items=[dict(text='July: the Thai authorities drop every charge', at=['d', -.8], tone='red'), dict(text='a public outcry', at=['o', -.5]), dict(text='August: new charges are filed', at=['n', -.5])])]),
 B('p8e', ['p8_09'], post=.5, cues={'a': 'April 2025', 's': 'sentenced', 'r': 'speed', 'p': 'appeal'}, flat=True,
   els=[OBJ('Bangkok', 'April 2025', [('Court', "Thailand's court for corruption cases", ['s', -.9]), ('Sentenced', 'two former prosecutors: three years and two years', ['s', .2], dict(tone='red')),
          ('For', "altering statements to lower the car's recorded speed", ['r', -1.6]), ('Status', 'the case went to appeal', ['p', -.8])], at=['a', -.6], icon='scale', w=1560, foot='The Nation, via The Star, 22 April 2025')]),
 B('p8f', ['p8_10', 'p8_11', 'p8_12'], gaps=[.5, .55], post=1.0, cues={'t': 'trial', 'f': 'fugitive', 'e': ('p8_11', 'expires'), 'd': ('p8_11', '3rd'), 'c': ('p8_12', 'company'), 'n': ('p8_12', 'family name')}, flat=True,
   els=[Z('zlist', at=['t', -1.2], w=1100, s=54, items=[dict(text='has not stood trial', at=['t', -.9]), dict(text='April 2025: still a fugitive', at=['f', -.9], tone='red')], out=['e', -1.6]),
        Z('zdate', top='the last charge expires', text='3 September 2027', at=['d', -.6], s=140, out=['c', -1.6]),
        W('the case is against him,\n[[not the company]]', at=['c', -1.2], s=84)]),
 END(),
]

P9 = [
 CH(9, 'After', 'Who owns Red Bull [[now]]?', PH('rb_hq'), b=.42, what='Red Bull headquarters, Fuschl am See, Austria'),
 B('p9a', ['p9_01', 'p9_02'], gaps=[.5], post=.4, cues={'d': '22nd', 'a': '78', 'g': ('p9_02', 'Grand Prix'), 'n': ('p9_02', 'next day'), 'c': ('p9_02', 'championship')}, bg=BGP('rb_hangar2', b=.18, zoom=[1.04, 1.1], at=['g', -1.5]),
   els=[Z('zdate', top='Dietrich Mateschitz, 1944 to 2022', text='22 October 2022', at=['d', -.5], s=140, sub='aged 78', subAt=['a', -.3], out=['g', -1.4]),
        Z('zlist', at=['g', -1.1], w=1300, s=48, items=[dict(text='Saturday: announced at the United States Grand Prix', at=['g', -.9]), dict(text="Sunday: his team wins the constructors' championship", at=['n', -.4], tone='blue')])]),
 B('p9b', ['p9_03', 'p9_04', 'p9_05'], gaps=[.5, .5], post=.5, cues={'p': '49%', 'm': 'Mark', 'j': ('p9_04', 'job'), 'q': ('p9_04', 'concentrate'), 'd': ('p9_05', '$615 million')}, flat=True,
   els=[OBJ('Heir', 'Mark Mateschitz', [('Inherited', '49% of Red Bull', ['p', -.3]), ('Age', '30', ['m', .9]), ('His job at the company', 'given up', ['j', -.4])], at=['p', -.7], icon='doc', out=['q', -1.3]),
        Q('"I will concentrate on my role as a [[shareholder]]"', 'Mark Mateschitz, November 2022 (Fortune)', at=['q', -1.0], s=70, out=['d', -1.4]),
        Z('znum', to=615, pre='$', unit='M', at=['d', -.9], dur=1.1, s=300, cap='his dividend the year after', capAt=['d', -1.2], sub='€582 million: Fortune, November 2023', subAt=['d', .5])]),
 B('p9c', ['p9_06', 'p9_07'], gaps=[.5], post=.7, cues={'n': 'never', 'm': ('p9_07', 'money'), 'f': ('p9_07', 'fun')}, bg=BGP('rb_hq', b=.15, zoom=[1.04, 1.1]),
   els=[W('never sold shares\n[[to the public]]', at=['n', -.6], s=84, out=['m', -1.5]),
        Q('"It\'s not a question of money. It\'s a question of [[fun]]."', DM, at=['m', -1.1], s=74)]),
 B('p9d', ['p9_08', 'p9_09', 'p9_10'], gaps=[.5, .5], post=.6, cues={'a': '4.2 billion', 'b': ('p9_09', '14 billion'), 'c': ('p9_09', '178'), 't': ('p9_10', '12 billion')}, flat=True,
   els=[Z('cans', at=['a', -1.3], n=14, each=1, a=dict(v=4.2, s='4.2', label='2010', at=['a', -.9]), b=dict(v=13.97, s='13.97', label='2025: in 178 countries', at=['b', -1.3]), note='one can = one billion cans · 2010: Bloomberg Businessweek · 2025: Red Bull', out=['t', -1.5]),
        Z('znum', to=12.2, dec=1, pre='€', unit='B', at=['t', -1.1], dur=1.1, s=300, cap='turnover, 2025', capAt=['t', -1.4], sub='€12.196 billion: Red Bull', subAt=['t', .4])]),
 B('p9e', ['p9_11', 'p9_12'], gaps=[.5], post=.4, cues={'t': 'tonic', 'c': ('p9_12', 'can'), 'p': ('p9_12', 'price'), 'm': ('p9_12', 'teams'), 'j': ('p9_12', 'jump'), 's': ('p9_12', 'toothpaste')}, bg=BGP('rb_cans', b=.16, zoom=[1.04, 1.1], at=['c', -.3]),
   els=[Z('pipe', nodes=[dict(id='t', label='a tonic for labourers', sub='Thailand, 1970s', x=430, y=540, at=['t', -.8], w=460), dict(id='r', label='Red Bull', sub='Austria, 1987', x=1380, y=540, at=['c', -1.0], tone='blue', w=400)],
          links=[dict(a='t', b='r', at=['c', -.6], tone='blue')], out=['c', -.2]),
        Z('zlist', at=['c', -.1], w=900, s=56, title='added later', items=[dict(text='the can', at=['c', -.1]), dict(text='the price', at=['p', -.3]), dict(text='the teams', at=['m', -.3]), dict(text='the jump', at=['j', -.3])], foot='by a man who used to sell toothpaste', footAt=['s', -1.2])]),
 B('p9f', ['p9_13', 'p9_14'], gaps=[.7], post=1.4, cues={'t': 'taste', 'h': ('p9_14', 'heard')}, flat=True,
   els=[W('he never claimed that\n[[taste]] was the point', at=['t', -1.3], s=84, out=['h', -1.4]), W('he made sure you had\n[[heard of it]]', at=['h', -1.0], s=100)]),
 END(),
]

P10 = [
 B('r1', ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'], pre=.6, enter='fade', gaps=[.35, .35, .35, .4, .4],
   cues={'a': 'tonic', 'b': ('r2', 'salesman'), 'c': ('r3', 'can'), 'd': ('r4', 'rumour'), 'e': ('r5', 'racing'), 'f': ('r6', '14 billion')},
   els=[Z('zlist', at=['a', -.7], w=1200, s=42, items=[dict(text='a Thai tonic for labourers', at=['a', -.5]), dict(text='an Austrian salesman with jet lag', at=['b', -.8]), dict(text='a small can at a high price', at=['c', -.6]),
          dict(text='a rumour the company let run', at=['d', -.4]), dict(text='two racing teams, and a man falling from the edge of space', at=['e', -.6]), dict(text='nearly 14 billion cans a year', at=['f', -.8], tone='blue')])]),
 B('r2', ['r7'], pre=.5, post=1.4, cues={'h': 'half', 's': 'story'}, flat=True,
   els=[W('the drink was half of the product.', at=['h', -1.4], s=80, dy=-90), W('[[the other half was the story]]', at=['s', -1.6], s=96, dy=70)]),
 B('outro', ['out01', 'out02'], pre=.6, gaps=[.6], post=2.5, enter='fade', flat=True, cues={'tm': 'Tycoon Media', 'sub': 'subscribe'},
   els=[Z('zwords', text='Tycoon Media', at=['tm', -.3], s=104, by='subscribe, and tell me which company to break down next', byAt=['sub', -.2])]),
 S('end', hold=1.5, enter='fade', comp='rs_black'),
]

# =====================================================================================================================
# THE LONG CUT (26 Nov): 13 chapters. Old scenes are reused by name; new scenes (n...) carry the new lines (x...).
_OLD = {}
for _P in (P1, P2, P3, P4, P5, P6, P7, P8, P9, P10):
    _k = 0
    for _s in _P:
        _nm = _s['name']
        if _nm == 'end': continue
        assert _nm not in _OLD or _nm.startswith('part'), _nm
        _OLD[_nm] = _s
def O(*names): return [_OLD[n] for n in names]
def CARD(old, n, title=None, q=None, photo=None, what=''):
    if old:
        s = dict(_OLD[f'part{old}']); s['props'] = dict(s['props']); s['props']['n'] = n; s['name'] = f'part{n}'; return s
    return CH(n, title, q, PH(photo), b=.4, what=what)
def ZW(text, **kw): return Z('zwords', text=text, **kw)
BB = 'Bloomberg Businessweek, 2011'; SC = 'South China Morning Post'; WSC = 'When Saturday Comes'; GWR = 'Guinness World Records'

_p5d = _OLD['p5d']
P5D1 = B('p5d', ['p5_07'], post=.4, cues={'a': '500 athletes', 's': '97 sports'},
   els=[Z('towers', title='Red Bull, 2011', at=['a', -.9], items=[dict(label='athletes backed', v=500, s='500+', at=['a', -.5]), dict(label='sports', v=97, at=['s', -.5])])])
P5D2 = B('p5d2', ['p5_08'], post=.4, cues={'c': '$200 million'},
   els=[Z('znum', to=200, pre='$', unit='M', at=['c', -.9], dur=1.0, s=300, cap='a year, for the two racing teams', capAt=['c', -1.2], sub='Bloomberg Businessweek, 2011', subAt=['c', .4])])
P6CA = B('p6c', ['p6_05'], post=.5, cues={'d': '14th', 'r': 'rose', 'k': '39 kilometres'}, flat=True,
   els=[Z('alt', at=['d', -.6], rise=['r', -.6], topAt=['k', .3], marks=MARKS, title='ROSWELL, NEW MEXICO · 14 OCTOBER 2012', note='about 39 km: Red Bull')])
P6CB = B('p6c2', ['p6_06'], post=.3, cues={'f': 'fell', 's': '1,300'}, flat=True,
   els=[Z('alt', at=.05, rise=-9, topAt=-5, jump=['f', -.2], land=60, marks=MARKS, clock=259, speed='1,300+ km/h', speedAt=['s', -.7], title='ROSWELL, NEW MEXICO · 14 OCTOBER 2012')])
P6CC = B('p6c3', ['p6_07', 'p6_08'], gaps=[.5], post=.6, cues={'b': 'sound barrier', 'l': ('p6_08', 'landed')}, flat=True,
   els=[Z('alt', at=.05, rise=-40, topAt=-36, jump=-14, land=['l', .5], marks=MARKS, clock=259, speed='1,300+ km/h', speedAt=-10, title='ROSWELL, NEW MEXICO · 14 OCTOBER 2012',
          note='4 minutes 19 seconds of freefall · the first to break the sound barrier without an engine: Red Bull')])

N = {}
def NB(name, *a, **kw): N[name] = B(name, *a, **kw); return N[name]
# ---- chapter 1
NB('n1a', ['x1_01', 'x1_02', 'x1_08'], gaps=[.45, .45], post=.4, cues={'h': 'Hainan', 'd': 'ducks', 'y': ('x1_02', '1950s'), 'c': ('x1_02', 'company'), 'e': ('x1_08', 'eleven')},
   els=[OBJ('Early life', 'Chaleo Yoovidhya', [('Parents', 'poor immigrants from Hainan, China', ['h', -.3]), ('Their work', 'raising ducks', ['d', -.3]), ('The 1950s', 'moves to Bangkok to sell medicine', ['y', -.3]),
          ('Then', 'starts a small drug company of his own', ['c', -.8])], at=['h', -1.2], icon='doc', w=1400, foot=SC, out=['e', -.9]),
        Z('znum', to=11, at=['e', -.5], dur=.8, s=320, sub='children', subAt=['e', .2])])
NB('n1b', ['x1_03', 'x1_09'], gaps=[.5], post=.4, cues={'b': 'amber', 's': 'sweet', 'n': 'no bubbles', 'j': ('x1_09', 'Japan'), 'y': ('x1_09', '1962'), 't': ('x1_09', 'Thailand')},
   els=[Z('zlist', at=['b', -1.0], w=1000, s=54, title='the original', items=[dict(text='a small amber glass bottle', at=['b', -.6]), dict(text='sweet', at=['s', -.3]), dict(text='no bubbles', at=['n', -.3])], out=['j', -.9]),
        OBJ('Earlier still', 'Lipovitan D', [('Where', 'Japan', ['j', -.2]), ('On sale since', '1962', ['y', -.3]), ('And', 'it had reached Thailand first', ['t', -.6])], at=['j', -.6], icon='doc', foot=SC)])
NB('n1c', ['x1_04', 'x1_05', 'x1_06'], gaps=[.45, .45], post=.4, cues={'p': '10 baht', 't': 'trucks', 'b': 'building sites', 'l': ('x1_05', 'label'), 'x': ('x1_06', 'boxing')},
   els=[W('about [[10 baht]]\na bottle', at=['p', -.9], s=92, out=['t', -.6]),
        Z('zlist', at=['t', -.4], w=1000, s=54, title='who bought it', items=[dict(text='drivers of trucks, taxis and tuk-tuks', at=['t', -.2]), dict(text='workers on building sites', at=['b', -.6])], out=['l', -.9]),
        W('two wild bulls,\n[[a yellow sun]]', at=['l', -.5], s=88, top='the label', out=['x', -1.6]),
        W('the drink of\n[[Thai boxing]]', at=['x', -1.2], s=92)])
NB('n1d', ['x1_07'], post=.6, cues={'n': 'not very popular'},
   els=[Q('"At first it was [[not very popular]], actually."', 'Saravoot Yoovidhya, chief executive of T.C. Pharmaceutical, 2015 (South China Morning Post)', at=['n', -1.2], s=70)])
# ---- chapter 2
NB('n2a', ['x2_01', 'x2_02'], gaps=[.45], post=.4, cues={'t': 'teachers', 's': ('x2_02', 'ski instructor'), 'g': ('x2_02', '28')},
   els=[Z('zlist', at=['t', -1.0], w=1100, s=54, items=[dict(text='both parents: teachers', at=['t', -.7]), dict(text='paid his way as a ski instructor', at=['s', -.5]), dict(text='graduated at 28', at=['g', -.4])], foot=BB)])
NB('n2b', ['x2_03'], post=.5, cues={'h': 'Hong Kong', 'j': 'Japan', 't': 'tonics'},
   els=[W('Hong Kong', at=['h', -.4], s=130, top='something he read in', out=['j', -1.8]),
        OBJ('What he read', "Japan's biggest corporate taxpayer", [('That year', 'a company that made tonics just like it', ['t', -.9])], at=['j', -1.5], icon='doc', w=1400, foot='as told by ' + BB)])
NB('n2c', ['x2_05'], post=.6, cues={'s': 'silent partner', 'a': 'Austrian'},
   els=[Z('zlist', at=['s', -1.4], w=1250, s=52, title='the partners', items=[dict(text='Chaleo Yoovidhya: the silent partner, in Thailand', at=['s', -1.0]), dict(text='Dietrich Mateschitz: the selling', at=['a', -1.2], tone='blue')])])
# ---- chapter 3
NB('n3a', ['x3_01'], post=.4, cues={'t': 'three years', 'l': 'licence'},
   els=[W('three years waiting\nfor a [[licence]]', at=['t', -1.2], s=86, top='one account: Knowledge at Wharton, 2004')])
NB('n3b', ['x3_02', 'x3_03', 'x3_04', 'x3_05'], gaps=[.5, .5, .6], post=.6, cues={'b': 'Britain', 'f': ('x3_03', 'failed'), 'h': ('x3_04', 'half'), 'l': ('x3_05', 'launched')},
   els=[W('tested on consumers\nin [[Britain]]', at=['b', -1.6], s=84, out=['f', -1.9]),
        Q('"No other new product has ever [[failed this convincingly]]."', 'a market research report, as quoted by ' + BB, at=['f', -1.6], s=68, out=['h', -1.2]),
        W('[[half]] disliked the flavour', at=['h', -.8], s=84, top='another survey (Knowledge at Wharton, 2004)', out=['l', -.7]),
        W('he launched it [[anyway]]', at=['l', -.3], s=104)])
NB('n3c', ['x3_07', 'x3_08'], gaps=[.5], post=.5, cues={'e': 'efficiency', 'n': ('x3_08', 'endurance'), 'c': ('x3_08', 'concentration'), 'r': ('x3_08', 'reaction')},
   els=[Q('"It\'s an [[efficiency product]]."', DM, at=['e', -1.0], s=84, out=['n', -1.3]),
        Z('zlist', at=['n', -1.0], w=900, s=58, title='what he said it improved', items=[dict(text='endurance', at=['n', -.3]), dict(text='concentration', at=['c', -.3]), dict(text='reaction time', at=['r', -.3])], foot=DM)])
NB('n3d', ['x3_09', 'x3_06'], gaps=[.5], post=.5, cues={'m': '80 milligrams', 'c': 'cup of coffee', 'y': ('x3_06', 'first year'), 'n': ('x3_06', 'million')},
   els=[Z('bars', title='caffeine', at=['m', -.9], lw=520, items=[dict(label='a can of Red Bull', v=80, s='80 mg', at=['m', -.5]), dict(label='a cup of coffee', v=80, s='about the same', at=['c', -.6])], out=['y', -.9]),
        Z('znum', to=1, unit='M', at=['n', -.6], dur=.8, s=320, cap='cans sold in the first year, about', capAt=['y', -.5], sub='International Directory of Company Histories', subAt=['n', .5])])
NB('n3e', ['x3_10'], post=.9, cues={'m': 'no existing market', 'c': 'create'},
   els=[Q('"There is [[no existing market]] for Red Bull, but Red Bull [[will create it]]."', 'Dietrich Mateschitz, Forbes, 2005', at=['m', -1.6], s=66)])
# ---- chapter 4, The Spread
NB('n4a', ['x4_01', 'x4_02'], gaps=[.5], post=.4, cues={'f': 'five years', 'y': ('x4_02', '1992'), 'h': ('x4_02', 'Hungary'), 's': ('x4_02', 'Slovenia')},
   els=[Z('count', n=5, at=['f', -.9], dur=1.3, label='years', from_='1987: Austria only', to='1992', out=['y', -.8]),
        Z('zlist', at=['y', -.5], w=900, s=60, title='1992: the first borders', items=[dict(text='Hungary', at=['h', -.3]), dict(text='Slovenia', at=['s', -.3])])])
NB('n4b', ['x4_03', 'x4_04'], gaps=[.5], post=.4, cues={'m': 'March', 'g': 'Germany', 'q': 'quarter', 'b': ('x4_04', 'Britain'), 'u': ('x4_04', '1997'), 'c': ('x4_04', 'California')},
   els=[Z('zdate', text='March 1994', at=['m', -.5], s=150, sub='Germany', subAt=['g', -.4], out=['q', -1.4]),
        Z('znum', to=25, unit='%', at=['q', -.9], dur=1.0, s=300, cap="of Germany's sports drink market, by June", capAt=['q', -1.2], sub='Associated Press, 1994', subAt=['q', .5], out=['b', -.8]),
        Z('zlist', at=['b', -.5], w=1200, s=52, title='next', items=[dict(text='1994: Britain', at=['b', -.3]), dict(text='1997: the United States', at=['u', -.4]), dict(text='California, Oregon, Texas, Colorado', at=['c', -.4], tone='dim')])])
NB('n4c', ['x4_05', 'x4_06'], gaps=[.5], post=.4, cues={'o': '8.3 ounces', 'p': '$2', 'm': ('x4_06', 'method'), 'a': ('x4_06', 'advertising')},
   els=[Z('tag', at=['o', -.8], items=[dict(label='the can', price='8.3 oz', tone='dim', at=['o', -.5]), dict(label='the price', price='$2', big=True, tone='blue', at=['p', -.5])], out=['m', -.8]),
        W('it did not look like\n[[advertising]]', at=['m', -.4], s=88)])
NB('n4d', ['x4_07', 'x4_08', 'x4_09'], gaps=[.45, .5], post=.5, cues={'s': 'Students', 'p': 'parties', 'c': ('x4_08', 'silver cars'), 'f': ('x4_08', 'free one'), 'e': ('x4_09', 'consumer educators')},
   els=[Z('zlist', at=['s', .3], w=1300, s=48, title='the method', items=[dict(text='free cases for students', at=['s', .5]), dict(text='who were encouraged to throw parties', at=['p', -.7]), dict(text='silver cars with a giant can on the back', at=['c', -.5]),
          dict(text='a free can for anyone who needed energy', at=['f', -1.4])], foot='Fast Company, 2001', out=['e', -1.2]),
        W('[[consumer educators]]', at=['e', -.8], s=96, top='what Red Bull called them')])
NB('n4e', ['x4_19', 'x4_20'], gaps=[.5], post=.5, cues={'c': 'Cliff diving', 's': 'Skateboarding', 'q': ('x4_20', 'community')},
   els=[Z('zlist', at=['c', -1.0], w=1000, s=56, title='the events', items=[dict(text='cliff diving, Hawaii', at=['c', -.3]), dict(text='skateboarding, San Francisco', at=['s', -.3])], out=['q', -2.4]),
        Q('"to support a [[community of athletes]] and to bring [[credibility]] to the sports they compete in"', 'a Red Bull spokesman, Fast Company, 2001', at=['q', -2.0], s=58)])
NB('n4f', ['x4_10', 'x4_11'], gaps=[.5], post=.6, cues={'b': 'billboards', 's': 'Super Bowl', 'c': 'cartoons', 'k': ('x4_11', 'Cool')},
   els=[Z('zlist', at=['b', -1.2], w=1100, s=54, items=[dict(text='billboards', tone='dim', strike=True, at=['b', -.3]), dict(text='Super Bowl adverts', tone='dim', strike=True, at=['s', -.4]), dict(text='simple cartoons on television', at=['c', -.8])], out=['k', -1.0]),
        Q('"Cool college students have become Red Bull\'s [[best ambassadors]] because they carry the most [[credibility]]."', 'a brand consultant, quoted by Fast Company, 2001', at=['k', -.6], s=58)])
NB('n4g', ['x4_12', 'x4_13', 'x4_14'], gaps=[.5, .45], post=.6, cues={'v': 'vodka', 'c': ('x4_13', 'critics'), 't': ('x4_14', 'beginning')},
   els=[W('Red Bull [[and vodka]]', at=['v', -1.0], s=96, top='in bars', out=['c', -.9]),
        W('even its [[critics]] helped', at=['c', -.5], s=90, out=['t', -1.0]),
        Q('"In the beginning, the high-school [[teachers who were against]] the product were at least as important as the [[students who were for]] it."', DM, at=['t', -.7], s=56)])
NB('n4h', ['x4_15', 'x4_16', 'x4_21'], gaps=[.5, .5], post=.5, cues={'a': '300 million', 'b': '50 countries', 'i': ('x4_16', 'Imitators'), 'w': ('x4_16', 'Whoop Ass'), 'd': ('x4_16', 'Red Devil'), 'n': ('x4_21', 'None')},
   els=[Z('znum', to=300, unit='M', at=['a', -.8], dur=1.0, s=300, cap='cans sold in 1998', capAt=['a', -1.1], sub='in more than 50 countries by the end of 1999', subAt=['b', -.6], out=['i', -.7]),
        Z('zlist', at=['i', -.3], w=900, s=58, title='imitators, by the dozen', items=[dict(text='Whoop Ass', at=['w', -.3]), dict(text='Red Devil', at=['d', -.3])], out=['n', -.6]),
        W('none of them\n[[got close]]', at=['n', -.2], s=92)])
NB('n4i', ['x4_17', 'x4_18'], gaps=[.5], post=.9, cues={'n': 'one and a half billion', 'u': ('x4_18', '2011'), 'b': ('x4_18', 'billion')},
   els=[Z('znum', to=1.5, dec=1, unit='B', at=['n', -.8], dur=1.0, s=300, cap='cans a year, expected for 2004', capAt=['n', -1.1], sub='Knowledge at Wharton, 2004', subAt=['n', .8], out=['u', -.8]),
        W('more than [[a billion]] a year\nin the United States alone', at=['u', -.4], s=76, top='by 2011')])
# ---- chapter 5 additions
NB('n5a', ['x5_01'], post=.4, cues={'f': 'France', 'd': 'Denmark'},
   els=[Z('zlist', at=['f', -.4], w=1000, s=56, title='kept off the shelves', items=[dict(text='France: 12 years', at=['f', -.2]), dict(text='Denmark: for a time', at=['d', -.4])], foot=BB)])
NB('n5b', ['x5_02', 'x5_03'], gaps=[.5], post=.4, cues={'y': '2001', 's': 'Sweden', 't': 'three people', 'm': ('x5_03', 'alcohol'), 'e': ('x5_03', 'exercise')},
   els=[OBJ('Sweden', '2001', [('Who', 'the national food agency', ['s', -.2]), ('Why', 'reports that at least three people had died after drinking it', ['t', -.8]), ('Its warning', 'do not mix it with alcohol', ['m', -.9]),
          ('And', 'do not drink it after exercise', ['e', -.9])], at=['y', -.7], icon='scale', w=1500, foot='FoodNavigator, citing The Times, July 2001')])
NB('n5c', ['x5_04'], post=.5, cues={'b': 'Britain', 's': 'as safe'},
   els=[W('the same reports,\nread in [[Britain]]', at=['b', -.3], s=84, out=['s', -1.5]),
        Q('"[[as safe as any other drinks]] for adults to consume in moderation"', 'the UK Food Standards Agency, July 2001', at=['s', -1.2], s=64)])
NB('n5d', ['x5_05', 'x5_06', 'x5_07'], gaps=[.5, .6], post=.9, cues={'b': 'Bloomberg', 'n': 'no connection', 'm': ('x5_06', 'meters'), 'h': ('x5_07', 'headline')},
   els=[W('ten years on,\n[[Bloomberg]] looked again', at=['b', -1.2], s=80, out=['n', -2.0]),
        W('investigators found\n[[no connection]] to Red Bull', at=['n', -1.7], s=80, top=BB, out=['m', -1.8]),
        Q('"We have [[meters and meters]] of scientific evidence and support."', DM, at=['m', -1.5], s=64, out=['h', -.9]),
        W('every headline\n[[carried the name]]', at=['h', -.5], s=92)])
# ---- chapter 6, The Teams
NB('n6a', ['x6_01', 'x6_02'], gaps=[.5], post=.4, cues={'a': 'ambassador', 'b': 'Berger', 's': ('x6_02', 'Sauber'), 'o': ('x6_02', 'sold')},
   els=[ZW('Gerhard Berger', at=['b', -1.0], s=110, top='its first sporting ambassador', by='an Austrian racing driver', out=['s', -2.0]),
        OBJ('Formula One', 'Sauber', [("Red Bull's stake", 'most of the team, for a time', ['s', -.9]), ('Then', 'sold', ['o', -.3])], at=['s', -1.7], icon='doc', foot='60%, according to Motor Sport Magazine, 2026')])
NB('n6b', ['x6_03', 'x6_04'], gaps=[.5], post=.4, cues={'f': 'five seasons', 'p': '9 points', 'a': ('x6_04', '31'), 'h': ('x6_04', 'Horner')},
   els=[W('Ford wanted [[out]]', at=['f', -1.2], s=96, top='after five seasons of Jaguar', out=['p', -1.2]),
        Z('znum', to=9, at=['p', -.6], dur=.7, s=320, cap="Jaguar's points in its last season", capAt=['p', -.9], out=['a', -1.0]),
        OBJ('In charge', 'Christian Horner', [('Age', '31', ['a', -.2]), ('Appointed by', 'Dietrich Mateschitz', ['h', -1.2])], at=['a', -.7], icon='doc', foot='Motor Sport Magazine, 2026')])
NB('n6c', ['x6_05', 'x6_06'], gaps=[.5], post=.4, cues={'a': 'Australia', 'f': 'fourth', 't': ('x6_06', 'two races'), 'j': ('x6_06', 'Jaguar')},
   els=[OBJ('First race', 'Australia, 2005', [('The two cars', 'fourth and seventh', ['f', -.3])], at=['a', -.9], icon='doc', out=['t', -.9]),
        W('after [[two races]]:\nmore points than Jaguar\nin a whole season', at=['t', -.6], s=72, top='formula1.com')])
NB('n6d', ['x6_07', 'x6_08'], gaps=[.5], post=.4, cues={'n': 'Newey', 'g': 'greatest', 'y': ('x6_08', '2007'), 's': ('x6_08', 'seven races')},
   els=[ZW('Adrian Newey', at=['n', -.8], s=110, top='signed for 2006', by='widely considered one of the greatest designers in the sport', byAt=['g', -.9], out=['y', -1.6]),
        Z('znum', to=7, at=['s', -1.2], dur=.8, s=320, cap='races in a row with a car that failed to finish', capAt=['y', -.4], sub='the start of 2007: formula1.com', subAt=['s', .4])])
NB('n6e', ['x6_09'], post=.5, cues={'c': 'China', 'v': 'Vettel', 'p': 'pole', 'w': 'victory'},
   els=[Z('zdate', text='China, 2009', at=['c', -.5], s=140, out=['v', -.5]),
        Z('zlist', at=['v', -.2], w=1100, s=56, title='Sebastian Vettel', items=[dict(text="the team's first pole position", at=['p', -.9]), dict(text="the team's first victory", at=['w', -.9], tone='blue')])])
NB('n6f', ['x6_10', 'x6_11', 'x6_26'], gaps=[.5, .5], post=.5, cues={'y': '2010', 't': 'Turkey', 'r': 'refused', 'b': 'both world', 'a': ('x6_11', 'three more'), 'w': ('x6_26', '11 wins'), 'p': ('x6_26', '15 pole'), 's': ('x6_26', 'three races')},
   els=[OBJ('2010', 'Turkey', [('What happened', 'its two drivers collided', ['t', -1.0]), ('Team orders', 'refused', ['r', -.3]), ('The season', 'both world championships', ['b', -.6], dict(tone='green'))], at=['y', -.5], icon='doc', out=['a', -1.2]),
        Z('znum', to=4, at=['a', -.8], dur=.8, s=320, cap='title doubles in a row, 2010 to 2013', capAt=['a', -1.0], out=['w', -1.4]),
        Z('zlist', at=['w', -1.1], w=1100, s=54, title='2011', items=[dict(text='11 wins', at=['w', -.3]), dict(text='15 pole positions', at=['p', -.3]), dict(text='both titles with three races to spare', at=['s', -.8])], foot='formula1.com')])
NB('n6g', ['x6_27', 'x6_28'], gaps=[.5], post=.4, cues={'u': 'United States', 'c': 'contracts', 's': 'spoken', 'f': ('x6_28', 'four football'), 'n': ('x6_28', 'NASCAR'), 'o': ('x6_28', 'Formula One')},
   els=[Z('zlist', at=['u', -1.4], w=1150, s=52, title='the athletes', items=[dict(text='about 100 in the United States', at=['u', -1.0]), dict(text='no written contracts', at=['c', -.8]), dict(text='spoken agreements of support', at=['s', -.3])], foot=BB, out=['f', -1.2]),
        Z('zlist', at=['f', -.9], w=1000, s=54, title='owned by 2011', items=[dict(text='four football teams', at=['f', -.3]), dict(text='a NASCAR team', at=['n', -.3]), dict(text='two Formula One teams', at=['o', -.9])])])
NB('n6h', ['x6_12', 'x6_13', 'x6_29'], gaps=[.5, .5], post=.4, cues={'y': '2014', 'e': 'engine', 'm': 'Mercedes', 'f': 'Ferrari', 'v': ('x6_13', 'Verstappen'), 'd': ('x6_13', 'debut'), 'h': ('x6_29', 'Honda'), 'w': ('x6_29', 'four races')},
   els=[Z('zlist', at=['y', -.5], w=1000, s=54, title='2014', items=[dict(text='a weaker engine', at=['e', -.6]), dict(text='behind Mercedes', at=['m', -.5]), dict(text='Vettel leaves for Ferrari', at=['f', -.7])], out=['v', -2.0]),
        ZW('Max Verstappen', at=['v', -1.0], s=110, top='promoted in 2016', by='he won on his debut', byAt=['d', -.6], out=['h', -1.6]),
        Z('zlist', at=['h', -1.2], w=1000, s=54, title='2019', items=[dict(text='Honda engines', at=['h', -.3]), dict(text='four wins for Verstappen', at=['w', -.4])])])
NB('n6i', ['x6_14', 'x6_15'], gaps=[.5], post=.4, cues={'y': '2021', 't': 'title', 'a': ('x6_15', '15 races'), 'f': ('x6_15', '$7 million'), 'c': ('x6_15', 'budget cap')},
   els=[Z('zdate', text='2021', at=['y', -.4], s=200, sub="the drivers' title: the team's first in 8 years", subAt=['t', -.4], out=['a', -1.6]),
        Z('znum', to=15, at=['a', -.7], dur=.9, s=300, cap='wins for Verstappen in 2022: a record', capAt=['a', -1.0], out=['f', -1.2]),
        Z('znum', to=7, pre='$', unit='M', at=['f', -.7], dur=.9, s=300, cap='fine, for breaking the 2021 budget cap', capAt=['f', -1.0], sub='formula1.com', subAt=['c', .3])])
NB('n6j', ['x6_16'], post=.6, cues={'y': '2023', 'w': '21', 'r': '22 races'},
   els=[Z('bars', title='2023', at=['y', -.5], lw=420, items=[dict(label='races held', v=22, s='22', at=['y', -.2]), dict(label='won by Red Bull', v=21, s='21', at=['w', -.4])])])
# ---- chapter 7, The Fall
NB('n6k', ['x6_17', 'x6_18'], gaps=[.6], post=.4, cues={'a': 'apart', 'y': ('x6_18', '2024'), 'e': ('x6_18', 'employee'), 'h': ('x6_18', 'harassment'), 'c': ('x6_18', 'cleared')},
   els=[W('then it started\nto [[come apart]]', at=['a', -1.0], s=92, out=['y', -1.0]),
        OBJ('Early 2024', 'Christian Horner', [('Accused by', 'a female employee', ['e', -.6]), ('Of', 'sexual harassment and controlling behaviour', ['h', -.8]), ("Red Bull's parent company", 'cleared him, twice', ['c', -.4], dict(tone='green'))],
            at=['y', -.7], icon='scale', w=1500, foot='Al Jazeera, July 2025')])
NB('n6l', ['x6_19', 'x6_20', 'x6_21'], gaps=[.5, .5], post=.4, cues={'f': 'father', 'c': 'go on', 'n': ('x6_20', 'Newey'), 't': ('x6_21', 'title'), 'h': ('x6_21', 'third')},
   els=[W("Verstappen's father,\n[[in public]]", at=['f', -.8], s=84, out=['c', -1.4]),
        Q('"It can\'t go on the way it is. [[It will explode.]]"', 'Jos Verstappen, to the Daily Mail, March 2024', at=['c', -1.1], s=70, out=['n', -1.0]),
        Z('zlist', at=['n', -.7], w=1150, s=52, title='2024', items=[dict(text='Adrian Newey leaves for Aston Martin', at=['n', -.4]), dict(text='Verstappen: champion again', at=['t', -1.0]), dict(text='the team: third', at=['h', -.6], tone='red')])])
NB('n6m', ['x6_22', 'x6_23'], gaps=[.6], post=.5, cues={'d': '9th', 'h': 'Horner', 'r': 'No reason', 'q': ('x6_23', 'Sometimes')},
   els=[Z('zdate', top='Wednesday', text='9 July 2025', at=['d', -.4], s=150, sub='Christian Horner is removed, after 20 years', subAt=['h', -1.0], out=['r', -.6]),
        W('[[no reason]] given in public', at=['r', -.2], s=84, out=['q', -.9]),
        Q('"Sometimes you just need a change to [[shake things up]]."', 'Oliver Mintzlaff, Red Bull, to De Telegraaf (reported by RACER, December 2025)', at=['q', -.5], s=64)])
NB('n6n', ['x6_25', 'x6_24'], gaps=[.6], post=.9, cues={'s': 'six', 'k': 'keep', 'a': ('x6_24', '20th'), 't': ('x6_24', '14 world titles'), 'r': ('x6_24', '130')},
   els=[Z('zlist', at=['s', -1.4], w=1200, s=52, title='2025', items=[dict(text='Verstappen wins six of the last nine races', at=['s', -1.0]), dict(text='and loses his title', at=['k', -1.4], tone='red')], out=['a', -1.2]),
        OBJ('The team bought for a reported $1', 'after 20 years', [('World titles', '14', ['t', -.4], dict(tone='green')), ('Race wins', '130', ['r', -.3], dict(tone='green'))], at=['a', -.9], icon='doc', w=1300, foot='Motor Sport Magazine, January 2026')])
# ---- chapter 8, The Clubs
NB('n7a', ['x7_01', 'x7_02'], gaps=[.5], post=.4, cues={'h': 'harder', 'v': ('x7_02', 'violet'), 'y': ('x7_02', '1933')},
   els=[W('football was\n[[harder to buy]]', at=['h', -1.2], s=92, out=['v', -1.8]),
        ZW('violet and white', at=['v', -.8], s=110, top='the colours of SV Austria Salzburg', by='since 1933', byAt=['y', -.4])])
NB('n7b', ['x7_03', 'x7_20'], gaps=[.5], post=.4, cues={'a': 'April', 'n': 'Red Bull Salzburg', 'b': ('x7_20', '30 million'), 'k': ('x7_20', 'Beckenbauer'), 'f': ('x7_20', 'favourite')}, flat=True,
   els=[Z('pipe', nodes=[dict(id='k', label='SV Austria Salzburg', sub='violet and white', x=540, y=520, at=['a', -.5], w=520), dict(id='r', label='Red Bull Salzburg', sub='red, white and blue', x=1380, y=520, at=['n', -.3], tone='blue', w=520)],
          links=[dict(a='k', b='r', at=['n', -.7], tone='blue')], out=['b', -1.4]),
        Z('zlist', at=['b', -1.1], w=1200, s=52, title='April 2005: the new owner', items=[dict(text='a budget of €30 million', at=['b', -.5]), dict(text='Franz Beckenbauer as adviser', at=['k', -.5]), dict(text='from relegation fight to title favourite', at=['f', -2.2])], foot=WSC + ', 2005')])
NB('n7c', ['x7_04', 'x7_05', 'x7_06'], gaps=[.5, .5], post=.6, cues={'n': 'new club', 'q': 'no tradition', 'k': ('x7_05', 'kindergarten'), 'v': ('x7_06', 'red bull')},
   els=[W('"founded in [[2005]]"', at=['n', -.8], s=96, top='how club officials presented it', out=['q', -1.4]),
        Q('"There is [[no tradition, no history, no archive]]."', 'club officials, as quoted by ' + WSC + ', 2006', at=['q', -1.1], s=66, out=['k', -1.6]),
        Q('"kindergarten stuff"', 'Dietrich Mateschitz, on the protests (' + WSC + ', 2005)', at=['k', -1.0], s=96, out=['v', -1.4]),
        Q('"The red bull [[can\'t be violet]], or else we couldn\'t call it Red Bull."', 'Dietrich Mateschitz (' + WSC + ', 2005)', at=['v', -1.0], s=64)])
NB('n7d', ['x7_21', 'x7_22'], gaps=[.5], post=.4, cues={'r': 'refused entry', 'd': 'drums', 'g': ('x7_22', 'glasses')},
   els=[Z('zlist', at=['r', -3.2], w=1350, s=48, title='at the stadium', items=[dict(text='fans in violet and white: refused entry at a friendly', at=['r', -2.6]), dict(text='drums, flags and banners: banned', at=['d', -.4]),
          dict(text='the one concession: cardboard glasses with violet lenses', at=['g', -1.6])], foot=WSC + ', 2005')])
NB('n7e', ['x7_07', 'x7_08'], gaps=[.6], post=.5, cues={'d': '18th', 'f': '1,500', 'o': ('x7_08', 'own club'), 's': ('x7_08', 'seventh tier'), 'w': ('x7_08', '6-0')},
   els=[Z('zdate', text='18 September 2005', at=['d', -.4], s=130, out=['f', -1.1]),
        Z('znum', to=1500, at=['f', -.7], dur=1.0, s=300, cap='fans walk out of a home match, and do not come back', capAt=['f', -1.0], out=['o', -1.2]),
        Z('zlist', at=['o', -.9], w=1250, s=50, title='SV Austria Salzburg, founded again by its fans', items=[dict(text='the old name, the old colours', at=['o', -.3]), dict(text='starting in the seventh tier', at=['s', -.6]), dict(text='first match: won 6-0', at=['w', -.5], tone='blue')], foot=WSC + ', 2006')])
NB('n7f', ['x7_10'], post=.5, cues={'m': 'MetroStars', 'p': '$100 million'},
   els=[W('New York MetroStars', at=['m', -1.0], s=96, top='bought, and renamed', out=['p', -1.3]),
        Z('znum', to=100, pre='$', unit='M', at=['p', -.9], dur=.9, s=300, cap='more than', capAt=['p', -1.1], sub='the price, according to ' + WSC + ', 2006', subAt=['p', .5])])
NB('n7g', ['x7_11'], post=.5, cues={'g': 'Germany', 's': 'sponsor', 'f': '50 plus 1', 'm': 'majority'},
   els=[Z('zlist', at=['g', -.4], w=1350, s=50, title='Germany: two rules', items=[dict(text="no sponsor's name in the name of a club", at=['s', -.8]), dict(text='"50+1": the members hold the majority of the votes', at=['f', -.8])])])
NB('n7h', ['x7_12', 'x7_13', 'x7_14'], gaps=[.5, .5], post=.5, cues={'l': 'Leipzig', 'p': 'Protests', 'm': ('x7_13', 'instead'), 'w': ('x7_14', 'weed killer')},
   els=[Z('zlist', at=['l', -1.6], w=1350, s=48, title='the way in', items=[dict(text='first target: a club in Leipzig', at=['l', -1.2]), dict(text='protests end the bid', at=['p', -.2], tone='red'), dict(text='instead: SSV Markranstädt, a small lower-league club', at=['m', -1.6]),
          dict(text='someone spreads weed killer across its pitch', at=['w', -.9], tone='red')], foot='These Football Times, 2015')])
NB('n7i', ['x7_15', 'x7_23'], gaps=[.5], post=.4, cues={'r': 'RasenBallsport', 'b': 'RB', 's': ('x7_23', 'stadium'), 'a': ('x7_23', 'Red Bull Arena')}, flat=True,
   els=[Z('pipe', nodes=[dict(id='k', label='RasenBallsport Leipzig', sub='"lawn ball sports"', x=540, y=520, at=['r', -.5], w=560), dict(id='r', label='RB Leipzig', sub='what everyone called it', x=1380, y=520, at=['b', -.4], tone='blue', w=440)],
          links=[dict(a='k', b='r', at=['b', -.8], tone='blue')], out=['s', -1.8]),
        W('Red Bull Arena', at=['a', -.8], s=110, top='the stadium rebuilt for the 2006 World Cup, renamed')])
NB('n7j', ['x7_16', 'x7_17'], gaps=[.5], post=.5, cues={'e': '11 voting', 'f': '800 euros', 'd': ('x7_17', '100,000')},
   els=[Z('towers', title='voting members', at=['e', -.9], items=[dict(label='RB Leipzig, 2015', v=11, s='11', at=['e', -.5]), dict(label='Borussia Dortmund', v=100000, s='100,000+', at=['d', -.6])])])
NB('n7k', ['x7_18', 'x7_19'], gaps=[.5], post=.9, cues={'b': 'boycotted', 's': 'stretching', 'n': 'Not breaking', 'p': ('x7_19', 'three times')},
   els=[Z('zlist', at=['b', -1.0], w=1100, s=54, items=[dict(text='rival fans boycott matches', at=['b', -.6]), dict(text='stretching the rules', at=['s', -.4]), dict(text='not breaking them', at=['n', -.2], tone='blue')], foot='These Football Times, 2015', out=['p', -1.6]),
        Z('znum', to=3, at=['p', -.7], dur=.7, s=320, cap='promotions in its first five years', capAt=['p', -1.0])])
# ---- chapter 9, The Jump
NB('n8a', ['x8_01', 'x8_02', 'x8_03'], gaps=[.5, .5], post=.4, cues={'s': '16', 'a': 'army', 'p': ('x8_02', 'Petronas'), 'c': ('x8_02', 'Christ'), 'e': ('x8_03', 'Channel')},
   els=[Z('zlist', at=['s', -2.2], w=1350, s=48, title='Felix Baumgartner, before Stratos', items=[dict(text='first parachute jump at 16', at=['s', -1.8]), dict(text='parachutist in the Austrian army', at=['a', -1.2]), dict(text='1999: the Petronas Towers, Kuala Lumpur', at=['p', -.8]),
          dict(text='1999: Christ the Redeemer, Rio', at=['c', -1.2]), dict(text='2003: across the English Channel, with a carbon wing', at=['e', -1.4])], foot='Al Jazeera, July 2025')])
NB('n8b', ['x8_04', 'x8_05', 'x8_06'], gaps=[.5, .5], post=.4, cues={'b': '$20 million', 'r': ('x8_05', '1960'), 'k': ('x8_05', 'Kittinger'), 'a': ('x8_06', '84')},
   els=[Z('znum', to=20, pre='$', unit='M', at=['b', -.8], dur=.9, s=300, cap='the budget, according to Guinness World Records', capAt=['b', -1.1], out=['r', -2.2]),
        OBJ('The record', 'Joe Kittinger', [('Set in', '1960', ['r', -.3]), ('Who', 'an American colonel', ['k', -1.4]), ('In 2012', "aged 84: the voice in Baumgartner's ear", ['a', -.3])], at=['r', -1.9], icon='doc', w=1400, foot=GWR)])
NB('n8c', ['x8_18', 'x8_07'], gaps=[.5], post=.4, cues={'c': 'Fifteen cameras', 'f': 'five more', 'h': ('x8_07', '30 million'), 'l': ('x8_07', 'largest')},
   els=[Z('zlist', at=['c', .2], w=1000, s=54, title='on board', items=[dict(text='15 cameras on the capsule', at=['c', .4]), dict(text='5 more on his suit', at=['f', -.3])], out=['h', -2.2]),
        Z('znum', to=30, unit='M', at=['h', -.8], dur=1.0, s=300, cap='cubic feet of helium, fully inflated', capAt=['h', -1.1], sub='the largest balloon ever to carry a person: Guinness World Records', subAt=['l', -.5])])
NB('n8d', ['x8_19'], post=.5, cues={'d': 'history', 'y': '1947', 'c': 'Chuck Yeager'},
   els=[Z('zdate', top='the same day, 65 years earlier', text='14 October 1947', at=['y', -1.6], s=140, sub='Chuck Yeager: the first pilot to break the sound barrier', subAt=['c', -.3])])
NB('n8e', ['x8_08', 'x8_20', 'x8_09'], gaps=[.5, .6], post=.7, cues={'t': 'two hours', 'v': 'visor', 'm': ('x8_20', 'minus 70'), 'h': ('x8_09', 'going home')},
   els=[Z('zlist', at=['t', -1.4], w=1100, s=54, title='the climb', items=[dict(text='about two hours', at=['t', -.7]), dict(text='his visor begins to fog', at=['v', -.6]), dict(text='outside: about minus 70 degrees', at=['m', -2.2])], foot=GWR + ' · FAI', out=['h', -3.4]),
        Q('"I\'m going [[home]] now."', 'Felix Baumgartner, before stepping off (Guinness World Records)', at=['h', -.9], s=96)])
NB('n8f', ['x8_10', 'x8_11', 'x8_21'], gaps=[.5, .5], post=.5, cues={'s': 'spin', 'b': 'brutal', 't': ('x8_11', '30 seconds'), 'z': ('x8_21', 'busy')},
   els=[W('then he began\nto [[spin]]', at=['s', -1.2], s=92, out=['b', -1.6]),
        Q('"really [[brutal]] at times"', 'Felix Baumgartner (Guinness World Records)', at=['b', -1.2], s=84, out=['t', -2.2]),
        Z('znum', to=30, at=['t', -.6], dur=.9, s=320, cap='seconds faster than sound', capAt=['t', -.9], sub='FAI', subAt=['t', .6], out=['z', -2.6]),
        Q('"I was so busy just trying to [[stabilize myself]]."', 'Felix Baumgartner, on not hearing the sonic boom (Guinness World Records)', at=['z', -.9], s=62)])
NB('n8g', ['x8_22'], post=.5, cues={'h': 'higher', 's': 'servers'},
   els=[W("more people wanted to watch\nthan YouTube's [[servers]] could carry", at=['h', -1.6], s=68, top=GWR)])
NB('n8h', ['x8_16', 'x8_17'], gaps=[.6], post=.5, cues={'d': 'danger', 't': 'three athletes', 'q': ('x8_17', 'almost')},
   els=[W('the danger\nwas [[real]]', at=['d', -.5], s=96, out=['t', -1.6]),
        Z('znum', to=3, at=['t', -.6], dur=.7, s=320, cap='Red Bull athletes killed in accidents', capAt=['t', -1.0], sub='as counted by Bloomberg Businessweek in 2011', subAt=['t', .8], out=['q', -1.8]),
        Q('"There are almost no sports within which [[mortal accidents]] are not a reality."', DM, at=['q', -1.2], s=60)])
NB('n8i', ['x8_12', 'x8_13', 'x8_14'], gaps=[.5, .6], post=.6, cues={'t': 'Two years', 'e': 'Eustace', 'k': '41 kilometres', 'p': ('x8_13', 'himself'), 's': ('x8_13', 'spotlight'), 'r': ('x8_14', 'record'), 'a': ('x8_14', 'audience')},
   els=[OBJ('October 2014', 'Alan Eustace', [('Who', 'a Google executive', ['e', -.9]), ('Jumped from', 'above 41 kilometres: higher than Baumgartner', ['k', -.8]), ('Paid for by', 'himself', ['p', -.3]), ('Publicity', 'kept out of the spotlight', ['s', -.9])],
            at=['t', .3], icon='doc', w=1450, foot='Smithsonian National Air and Space Museum · ' + GWR, out=['r', -1.0]),
        Z('zlist', at=['r', -.7], w=900, s=64, title='the point of Stratos', items=[dict(text='the record', tone='dim', strike=True, at=['r', -.3]), dict(text='the audience', at=['a', -.4])])])
NB('n8j', ['x8_15', 'x8_23'], gaps=[.7], post=1.0, cues={'d': '17th', 'i': 'Italy', 'w': ('x8_23', 'wind')}, enter='fade',
   els=[Z('zdate', top='Felix Baumgartner', text='17 July 2025', at=['d', -.6], s=140, sub='a paragliding accident in Italy. He was 56.', subAt=['i', -1.2], out=['w', -3.0]),
        Q('"Too much wind."', 'his last post, about two hours before the crash (Al Jazeera)', at=['w', -.9], s=96)])
# ---- chapter 11, The Yeti
NB('n10a', ['x10_01', 'x10_02'], gaps=[.5], post=.4, cues={'a': 'attention', 'i': ('x10_02', 'interviews'), 'y': ('x10_02', 'Yeti')},
   els=[W('he sold [[attention]],\nand avoided it', at=['a', -1.4], s=88, out=['i', -.9]),
        ZW('"The Yeti"', at=['y', -.6], s=130, top="his staff's nickname for him", by='he rarely gave interviews')])
NB('n10b', ['x10_03'], post=.4, cues={'f': 'Fuschl', 'p': '1,500'},
   els=[OBJ('Headquarters', 'Fuschl am See, Austria', [('Population', 'about 1,500', ['p', -.3])], at=['f', -1.0], icon='doc', foot=BB)])
NB('n10c', ['x10_04', 'x10_05'], gaps=[.5], post=.5, cues={'h': 'hangar', 'b': 'Flying Bulls', 'c': 'Corsair', 'r': ('x10_05', 'restaurant'), 'q': ('x10_05', "wouldn't")},
   els=[Z('zlist', at=['h', -1.6], w=1200, s=50, title='Hangar-7, Salzburg', items=[dict(text='a glass hangar', at=['h', -.6]), dict(text='the Flying Bulls: his vintage aircraft', at=['b', -.6]), dict(text='among them, a Corsair from 1945', at=['c', -.6]),
          dict(text='bars, and a restaurant', at=['r', -.9])], out=['q', -1.4]),
        Q('"It wouldn\'t be Red Bull if it didn\'t [[start harmless and end up as a catastrophe]]."', 'on one of the bars · ' + DM, at=['q', -1.1], s=58)])
NB('n10d', ['x10_06', 'x10_18'], gaps=[.5], post=.4, cues={'y': '2003', 'a': '3,000 acres', 'p': '$10 million', 'f': ('x10_18', 'Forbes'), 'm': ('x10_18', '$1 million')},
   els=[OBJ('Bought in 2003', 'an island in Fiji', [('Size', '3,000 acres', ['a', -.3]), ('Reported price', '$10 million', ['p', -.5]), ('Previous owner', 'Malcolm Forbes, the publisher', ['f', -.9]), ('What he paid in 1972', '$1 million', ['m', -.5])],
            at=['y', -.6], icon='doc', w=1400, foot=BB)])
NB('n10e', ['x10_16', 'x10_07', 'x10_08', 'x10_17'], gaps=[.5, .5, .5], post=.5, cues={'s': '70', 'h': 'horses', 'p': 'planes', 'm': 'motorcycles', 'e': ('x10_07', 'society'), 'q': ('x10_07', 'senseless'), 'f': ('x10_08', 'believe'), 'w': ('x10_17', 'married'), 'o': ('x10_17', 'just')},
   els=[Z('zlist', at=['s', -1.2], w=1000, s=54, title='at nearly 70', items=[dict(text='rode horses', at=['h', -.5]), dict(text='flew planes', at=['p', -.4]), dict(text='raced off-road motorcycles', at=['m', -1.0])], out=['e', -1.4]),
        Q('"It\'s the most [[senseless]] use of time."', 'on society events · ' + DM, at=['e', -.8], s=70, out=['f', -1.3]),
        Q('"I don\'t believe in [[50 friends]]. I believe in a smaller number."', DM, at=['f', -1.0], s=66, out=['w', -2.4]),
        Q('"It\'s just that I\'m not [[old and wise enough]] to be married yet."', DM, at=['o', -.9], s=62)])
NB('n10f', ['x10_09', 'x10_10', 'x10_11'], gaps=[.5, .5], post=.5, cues={'y': '2007', 'm': 'Media House', 'f': ('x10_10', 'films'), 't': ('x10_10', 'television'), 'g': ('x10_10', 'magazine'), 'c': ('x10_10', '1.2 million'), 'l': ('x10_11', 'line extension')},
   els=[Z('zdate', text='2007', at=['y', -.4], s=200, sub='the Red Bull Media House', subAt=['m', -.6], out=['f', -1.2]),
        Z('zlist', at=['f', -.9], w=1300, s=50, title='what it made', items=[dict(text='films', at=['f', -.3]), dict(text='television', at=['t', -.3]), dict(text='a magazine', at=['g', -.4]), dict(text='1.2 million copies in American Sunday papers, May 2011', at=['c', -.9])], out=['l', -2.4]),
        Q('"our most important [[line extension]] so far"', DM, at=['l', -1.8], s=70)])
NB('n10g', ['x10_12', 'x10_19', 'x10_13'], gaps=[.5, .5], post=.5, cues={'r': '$5 billion', 'e': '7,758', 's': ('x10_19', '2,605'), 'c': ('x10_13', 'Coca-Cola'), 'n': ('x10_13', 'Nothing')},
   els=[Z('znum', to=5, pre='$', unit='B', at=['r', -.9], dur=.9, s=300, cap='revenue in 2010: more than', capAt=['r', -1.2], sub='$5.175 billion: ' + BB, subAt=['r', .5], out=['e', -1.3]),
        Z('towers', title='employees', at=['e', -1.0], items=[dict(label='2010', v=7758, s='7,758', at=['e', -.6]), dict(label='2004', v=2605, s='2,605', at=['s', -.6])], out=['c', -1.4]),
        ZW('Coca-Cola: an offer, [[reported]]', at=['c', -1.0], s=76, by='nothing came of it', byAt=['n', -.3])])
NB('n10h', ['x10_14', 'x10_15'], gaps=[.6], post=1.0, cues={'c': 'one child', 'q': '19-year-old', 'l': ('x10_15', 'Eleven years'), 'f': ('x10_15', 'family')},
   els=[W('one child,\n[[a son]]', at=['c', -.5], s=96, out=['q', -1.6]),
        Q('"My 19-year-old son will join the company after finishing his studies, [[if he wants to and if the time is right]]."', DM, at=['q', -1.2], s=56, out=['l', -.8]),
        ZW('eleven years later,\n[[the time came]]', at=['l', -.3], s=84, by='but first, the other family', byAt=['f', -1.2])])
# ---- chapter 12 and 13 additions
NB('n11a', ['x11_01'], post=.5, cues={'m': 'March 2012', 'a': '89', 'f': '$5 billion'},
   els=[OBJ('Chaleo Yoovidhya', 'died in March 2012', [('Age', '89', ['a', -.3]), ('His fortune, according to Forbes', '$5 billion', ['f', -.8], dict(tone='green'))], at=['m', -1.4], icon='doc', w=1300, foot='NBC News · Bloomberg')])
NB('n12a', ['x12_01'], post=.6, cues={'c': 'imagine'},
   els=[Q('"Can you imagine me in a [[shareholders\' meeting]]?"', DM, at=['c', -.9], s=72)])
NB('n12b', ['x12_02'], post=.5, cues={'g': 'glass bottle', 'b': 'bubbles', 'l': 'losing ground'},
   els=[Z('zlist', at=['g', -2.0], w=1200, s=52, title='Krating Daeng today', items=[dict(text='still sold in its glass bottle', at=['g', -1.2]), dict(text='still without bubbles', at=['b', -.8]), dict(text='losing ground at home to local rivals', at=['l', -.8])], foot=SC)])

# ---- second pass (y lines) and the scenes that had to be split for them
NB('n4c', ['x4_05'], post=.4, cues={'o': '8.3 ounces', 'p': '$2'},
   els=[Z('tag', at=['o', -.8], items=[dict(label='the can', price='8.3 oz', tone='dim', at=['o', -.5]), dict(label='the price', price='$2', big=True, tone='blue', at=['p', -.5])])])
NB('m4a', ['y4_1'], post=.4, cues={'a': 'anti-Pepsi'},
   els=[Q('"anti-Pepsi statement"', 'a design critic on the small can, Fast Company, 2001', at=['a', -1.6], s=96)])
NB('n4c2', ['x4_06'], post=.4, cues={'m': 'method', 'a': 'advertising'},
   els=[W('it did not look like\n[[advertising]]', at=['m', -.6], s=88)])
NB('m4b', ['y4_2'], post=.5, cues={'s': '70 percent'},
   els=[Z('znum', to=70, unit='%', at=['s', -.8], dur=1.0, s=300, cap='of the world market for energy drinks', capAt=['s', -1.2], sub='early 2000s: International Directory of Company Histories', subAt=['s', .6])])
NB('m6a', ['y6_1'], post=.4, cues={'p': '34 points'},
   els=[Z('znum', to=34, at=['p', -.7], dur=.8, s=320, cap='points in its first season, 2005', capAt=['p', -1.0], sub='Motor Sport Magazine, 2026', subAt=['p', .5])])
NB('m6b', ['y6_2'], post=.5, cues={'y': '2012', 'a': 'advantages', 'b': 'both titles', 't': '2013', 'i': 'India'},
   els=[Z('zlist', at=['y', -.5], w=1300, s=50, title='2012 and 2013', items=[dict(text='a rule change removes a technical advantage', at=['a', -1.6]), dict(text='both titles again', at=['b', -.6]), dict(text='2013: the fourth pair, sealed in India', at=['t', -.3], tone='blue')], foot='formula1.com')])
NB('n6g', ['x6_27'], post=.4, cues={'u': 'United States', 'c': 'contracts', 's': 'spoken'},
   els=[Z('zlist', at=['u', -1.4], w=1150, s=52, title='the athletes', items=[dict(text='about 100 in the United States', at=['u', -1.0]), dict(text='no written contracts', at=['c', -.8]), dict(text='spoken agreements of support', at=['s', -.3])], foot=BB)])
NB('m6c', ['y6_7'], post=.4, cues={'h': 'Henry', 'w': 'White'},
   els=[Z('zlist', at=['h', -1.6], w=1000, s=56, title='among the names', items=[dict(text='Thierry Henry, footballer', at=['h', -1.2]), dict(text='Shaun White, snowboarder', at=['w', -1.2])], foot=BB)])
NB('n6g2', ['x6_28'], post=.4, cues={'f': 'four football', 'n': 'NASCAR', 'o': 'Formula One'},
   els=[Z('zlist', at=['f', -.9], w=1000, s=54, title='owned by 2011', items=[dict(text='four football teams', at=['f', -.3]), dict(text='a NASCAR team', at=['n', -.3]), dict(text='two Formula One teams', at=['o', -.9])])])
NB('n6h', ['x6_12', 'x6_13'], gaps=[.5], post=.4, cues={'y': '2014', 'e': 'engine', 'm': 'Mercedes', 'f': 'Ferrari', 'v': ('x6_13', 'Verstappen'), 'd': ('x6_13', 'debut')},
   els=[Z('zlist', at=['y', -.5], w=1000, s=54, title='2014', items=[dict(text='a weaker engine', at=['e', -.6]), dict(text='behind Mercedes', at=['m', -.5]), dict(text='Vettel leaves for Ferrari', at=['f', -.7])], out=['v', -2.0]),
        ZW('Max Verstappen', at=['v', -1.0], s=110, top='promoted in 2016', by='he won on his debut', byAt=['d', -.6])])
NB('m6d', ['y6_3'], post=.4, cues={'y': '2018', 'c': 'China', 'm': 'Monaco', 't': 'third'},
   els=[Z('zlist', at=['y', -.5], w=1250, s=52, title='2018', items=[dict(text='Daniel Ricciardo wins in China', at=['c', -.6]), dict(text='and in Monaco', at=['m', -.5]), dict(text='the team: third, behind Mercedes and Ferrari', at=['t', -.5])], foot='formula1.com')])
NB('n6h2', ['x6_29'], post=.4, cues={'h': 'Honda', 'w': 'four races'},
   els=[Z('zlist', at=['h', -1.6], w=1000, s=54, title='2019', items=[dict(text='Honda engines', at=['h', -.3]), dict(text='four wins for Verstappen', at=['w', -.4])])])
NB('m6e', ['y6_4'], post=.6, cues={'t': '10', 'n': 'Nobody'},
   els=[Z('znum', to=10, at=['t', -.6], dur=.8, s=320, cap='wins in a row for Verstappen', capAt=['t', -.9], sub='a record: Al Jazeera, 2025', subAt=['n', -.2])])
NB('n6m', ['x6_22'], post=.5, cues={'d': '9th', 'h': 'Horner', 'r': 'No reason'},
   els=[Z('zdate', top='Wednesday', text='9 July 2025', at=['d', -.4], s=150, sub='Christian Horner is removed, after 20 years', subAt=['h', -1.0], out=['r', -.6]),
        W('[[no reason]] given in public', at=['r', -.2], s=84)])
NB('m6f', ['y6_5'], post=.4, cues={'m': 'Mekies', 's': 'sister team'},
   els=[ZW('Laurent Mekies', at=['m', -.8], s=110, top='the replacement', by="from Red Bull's sister team", byAt=['s', -1.0])])
NB('n6m2', ['x6_23'], post=.5, cues={'m': 'Mintzlaff', 'q': 'Sometimes'},
   els=[W('months later,\nRed Bull [[offered one]]', at=['m', -2.2], s=80, out=['q', -.9]),
        Q('"Sometimes you just need a change to [[shake things up]]."', 'Oliver Mintzlaff, Red Bull, to De Telegraaf (reported by RACER, December 2025)', at=['q', -.5], s=64)])
NB('m6g', ['y6_6'], post=.5, cues={'a': 'April', 'q': 'McLaren'},
   els=[W('resigned,\nas early as [[April]]', at=['a', -2.0], s=84, out=['q', -.9]),
        Q('"McLaren are not my rivals right now. I am [[just taking part]] in this world championship."', 'Max Verstappen, 13 April 2025 (Al Jazeera)', at=['q', -.5], s=60)])
NB('m7a', ['y7_1'], post=.4, cues={'u': 'UEFA Cup', 'y': '1994'},
   els=[ZW('UEFA Cup finalists', at=['u', -1.4], s=100, top='SV Austria Salzburg', by='1994', byAt=['y', -.3])])
NB('m7b', ['y7_2', 'y7_3'], gaps=[.5], post=.5, cues={'m': '700', 'c': '900', 'q': ('y7_3', 'anger')},
   els=[Z('zlist', at=['m', -1.8], w=1000, s=56, title="the fans' club, months later", items=[dict(text='700 members', at=['m', -.4]), dict(text='crowds of about 900', at=['c', -.9])], foot=WSC + ', 2006', out=['q', -1.2]),
        Q('"My anger towards them has been replaced almost by [[indifference]]."', "one of the founders of the fans' club (" + WSC + ', 2006)', at=['q', -.8], s=62)])
NB('m7c', ['y7_4', 'y7_5'], gaps=[.5], post=.5, cues={'t': 'Trapattoni', 'b': '40 million', 'a': ('y7_5', 'Austrian'), 'v': ('y7_5', 'Valencia')},
   els=[Z('zlist', at=['t', -2.2], w=1350, s=48, title='Red Bull Salzburg, 2006', items=[dict(text='coaches: Giovanni Trapattoni and Lothar Matthäus', at=['t', -.9]), dict(text='budget: €40 million', at=['b', -.5]), dict(text='a team without a single Austrian in it', at=['a', -1.6]),
          dict(text='lost to Valencia: no Champions League', at=['v', -.7], tone='red')], foot=WSC + ', 2006')])
NB('m7d', ['y7_6'], post=.9, cues={'r': 'Rangnick', 's': 'Salzburg'},
   els=[ZW('Ralf Rangnick', at=['r', -.8], s=110, top='overseeing Leipzig', by='and working for the Salzburg club at the same time', byAt=['s', -.9])])
NB('m8a', ['y8_1'], post=.5, cues={'a': 'air'},
   els=[Q('"The air is where I am [[at home]]."', 'Felix Baumgartner (Guinness World Records)', at=['a', -.9], s=84)])
NB('m8b', ['y8_2'], post=.4, cues={'k': '27 kilos', 'p': 'three parachutes', 'o': 'two bottles'},
   els=[Z('zlist', at=['k', -1.4], w=900, s=56, title='his rig', items=[dict(text='27 kilos', at=['k', -.4]), dict(text='three parachutes', at=['p', -.4]), dict(text='two bottles of oxygen', at=['o', -.4])], foot='FAI')])
NB('m8c', ['y8_3', 'y8_4'], gaps=[.5], post=.5, cues={'n': 'nine minutes', 't': ('y8_4', 'Ten years'), 's': ('y8_4', 'speed'), 'd': ('y8_4', 'distance')},
   els=[Z('znum', to=9, at=['n', -.6], dur=.7, s=320, cap='minutes, from the step to the ground, about', capAt=['n', -1.0], out=['t', -.6]),
        Z('zlist', at=['t', -.2], w=1000, s=56, title='records still standing ten years later', items=[dict(text='the speed', at=['s', -.4]), dict(text='the distance fallen', at=['d', -.5])], foot='FAI, 2022')])
NB('m10a', ['y10_1', 'y10_2', 'y10_3'], gaps=[.5, .5], post=.5, cues={'q': 'everybody', 'a': ('y10_2', 'case'), 'c': ('y10_3', 'country'), 'r': ('y10_3', 'rules')},
   els=[Q('"Doesn\'t everybody want their own [[South Pacific island]]?"', 'Malcolm Forbes, as quoted by ' + BB, at=['q', -.9], s=66, out=['a', -2.0]),
        Q('"Well, in my case, he was right. [[I did.]]"', DM, at=['a', -1.4], s=76, out=['c', -3.0]),
        Q('"The rules would be simple. Nobody tells you what you have to do. [[Only what you don\'t have to do.]]"', 'on a country of his own · ' + DM, at=['r', -.9], s=56)])
NB('m10b', ['y10_4'], post=.4, cues={'f': 'Art of Flight', 'c': 'cinemas'},
   els=[ZW('The Art of Flight', at=['f', -.8], s=100, top='its snowboarding film, 2011', by='on its way to American cinemas', byAt=['c', -1.2])])
NB('n10g', ['x10_12', 'x10_19'], gaps=[.5], post=.4, cues={'r': '$5 billion', 'e': '7,758', 's': ('x10_19', '2,605')},
   els=[Z('znum', to=5, pre='$', unit='B', at=['r', -.9], dur=.9, s=300, cap='revenue in 2010: more than', capAt=['r', -1.2], sub='$5.175 billion: ' + BB, subAt=['r', .5], out=['e', -1.3]),
        Z('towers', title='employees', at=['e', -1.0], items=[dict(label='2010', v=7758, s='7,758', at=['e', -.6]), dict(label='2004', v=2605, s='2,605', at=['s', -.6])])])
NB('m10c', ['y10_5', 'y10_6'], gaps=[.5], post=.4, cues={'r': '$667,000', 'f': ('y10_6', 'richest')},
   els=[Z('znum', to=667, pre='$', unit='K', at=['r', -.8], dur=1.0, s=280, cap='of revenue for every employee, about', capAt=['r', -1.1], sub=BB, subAt=['r', .8], out=['f', -2.6]),
        ZW('the richest man in Austria', at=['f', -1.2], s=84, top='Fast Company, as early as 2001')])
NB('n10g2', ['x10_13'], post=.5, cues={'c': 'Coca-Cola', 'n': 'Nothing'},
   els=[ZW('Coca-Cola: an offer, [[reported]]', at=['c', -1.6], s=76, by='nothing came of it', byAt=['n', -.3])])
NB('m12a', ['y12_1'], post=.5, cues={'a': 'America', 'p': '43 percent'},
   els=[Z('znum', to=43, unit='%', at=['p', -.8], dur=1.0, s=300, cap="of America's energy drink market, in one report", capAt=['p', -1.2], sub=SC, subAt=['p', .6])])

# ---- 26 Nov, third pass: Red Bull's own animations (rm/src/rbd2.jsx) in place of lists and number cards. Gio: "more SPECIFIC animations TO the company itself".
_LIP = N['n1b']['props']['els'][1]
NB('n1b', ['x1_03', 'x1_09'], gaps=[.5], post=.4, cues={'b': 'amber', 's': 'sweet', 'n': 'no bubbles', 'j': ('x1_09', 'Japan'), 'y': ('x1_09', '1962'), 't': ('x1_09', 'Thailand')},
   els=[Z('drink', at=['b', -1.2], title='the original', bottle=dict(label='Krating Daeng', sub='a small amber glass bottle', at=['b', -1.0]), rows=[dict(text='like medicine', at=['b', .9]), dict(text='sweet', at=['s', -.3]), dict(text='no bubbles', at=['n', -.3])],
          out=['j', -.9], sfx=[('ui', ['b', -1.0]), ('tick', ['s', -.3]), ('tick', ['n', -.3])]), _LIP])
_P2D = _OLD['p2d']['props']['els'][0]
NB('p2d', ['p2_07', 'p2_08', 'p2_09'], gaps=[.45, .5], post=.5, cues={'t': 'Thailand', 'k': 'Krating', 'j': ('p2_08', 'jet lag'), 'i': ('p2_09', 'idea'), 'b': ('p2_09', 'bubbles'), 'w': ('p2_09', 'West')},
   els=[_P2D, Z('drink', at=['i', .3], bottle=dict(label='take the drink', at=['i', .5]), can=dict(label='add bubbles', sub='and sell it to the West', at=['b', -.5]), bubbles=['b', .1], arrow=['b', -.7],
          sfx=[('ui', ['i', .5]), ('pop', ['b', -.5]), ('shimmer', ['b', .1])])])
_N3D = N['n3d']['props']['els'][1]
NB('n3d', ['x3_09', 'x3_06'], gaps=[.5], post=.5, cues={'m': '80 milligrams', 'c': 'cup of coffee', 'y': ('x3_06', 'first year'), 'n': ('x3_06', 'million')},
   els=[Z('caff', at=['m', -.9], a=dict(label='a can of Red Bull', at=['m', -.5]), b=dict(label='a cup of coffee', text='about the same', at=['c', -.6]), out=['y', -.9], sfx=[('ui', ['m', -.5]), ('ui', ['c', -.6])]), _N3D])
NB('n4a', ['x4_01', 'x4_02'], gaps=[.5], post=.4, cues={'f': 'five years', 'y': ('x4_02', '1992'), 'h': ('x4_02', 'Hungary'), 's': ('x4_02', 'Slovenia')}, flat=True,
   els=[Z('wmap', at=.15, views=[dict(focus='Austria', k=9)], title='1987 to 1992', big=dict(to=5, at=['f', -.9], dur=1.2, label='years in one country'),
          lit=[dict(n='Austria', at=.5, sub='since 1987', dx=-18, dy=-34), dict(n='Hungary', at=['h', -.3]), dict(n='Slovenia', at=['s', -.3], dx=-18, dy=44)], rows=[dict(k='1992', text='the first borders', at=['y', -.4])],
          sfx=[('pop', ['h', -.3]), ('pop', ['s', -.3])])])
NB('n4b', ['x4_03', 'x4_04'], gaps=[.5], post=.4, cues={'m': 'March', 'g': 'Germany', 'q': 'quarter', 'b': ('x4_04', 'Britain'), 'u': ('x4_04', '1997'), 'c': ('x4_04', 'California')}, flat=True,
   els=[Z('wmap', at=.05, views=[dict(focus='Austria', k=9), dict(focus=[1000, 290], k=6, at=['m', -.6], dur=1.4), dict(focus=[975, 285], k=5, at=['b', -.9], dur=1.2), dict(focus=[640, 330], k=1.6, at=['u', -1.2], dur=1.8)], title='the spread',
          lit=[dict(n='Austria', at=0, label=False), dict(n='Hungary', at=0, label=False), dict(n='Slovenia', at=0, label=False), dict(n='Germany', at=['g', -.4], sub='March 1994', dy=-30),
               dict(n='United Kingdom', label='Britain', sub='1994', at=['b', -.3], dx=-18), dict(n='United States of America', label='United States', sub='1997', at=['u', -.2], dx=-18, dy=-10, s=64)],
          rows=[dict(k='Germany, by June 1994', text='a quarter of the sports drink market', at=['q', -.9]), dict(k='1994', text='Britain', at=['b', -.3]), dict(k='1997: the United States', text='California, Oregon, Texas, Colorado', at=['c', -.4])],
          note='Associated Press, 1994', sfx=[('pop', ['g', -.4]), ('pop', ['b', -.3]), ('whoosh1', ['u', -1.2]), ('pop', ['u', -.2])])])
_N4D = N['n4d']['props']['els'][1]
NB('n4d', ['x4_07', 'x4_08', 'x4_09'], gaps=[.45, .5], post=.5, cues={'s': 'Students', 'p': 'parties', 'c': ('x4_08', 'silver cars'), 'f': ('x4_08', 'free one'), 'e': ('x4_09', 'consumer educators')},
   els=[Z('zlist', at=['s', .3], w=1150, s=50, title='the method', items=[dict(text='free cases for students', at=['s', .5]), dict(text='who were encouraged to throw parties', at=['p', -.7])], foot='Fast Company, 2001', out=['c', -1.7]),
        Z('van', at=['c', -1.4], stop=['c', 1.0], give=['f', -1.8], label='the cars', rows=[dict(text='silver, with a giant can on the back', at=['c', -.3]), dict(text='a free can for anyone who needed energy', at=['f', -1.4])], note='Fast Company, 2001', out=['e', -1.2],
          sfx=[('whoosh1', ['c', -1.4]), ('pop', ['f', -1.8]), ('pop', ['f', -1.25]), ('pop', ['f', -.7])]), _N4D])
NB('n4h', ['x4_15', 'x4_16', 'x4_21'], gaps=[.5, .5], post=.5, cues={'a': '300 million', 'b': '50 countries', 'i': ('x4_16', 'Imitators'), 'w': ('x4_16', 'Whoop Ass'), 'd': ('x4_16', 'Red Devil'), 'n': ('x4_21', 'None')},
   els=[Z('cans', at=['a', -1.0], n=10, each=30, unit='million cans', a=dict(v=300, s='300', label='sold in 1998', at=['a', -.8]), note='in more than 50 countries by the end of 1999', out=['i', -.7]),
        Z('shelf', at=['i', -.3], title='imitators, by the dozen', items=[dict(name='Red Bull', hero=True, at=['i', -.3]), dict(name='Whoop Ass', at=['w', -.3]), dict(name='Red Devil', at=['d', -.3]), dict(name='', at=['d', .5]), dict(name='', at=['d', .7]), dict(name='', at=['d', .9])],
          verdict=dict(text='none of them got close', at=['n', -.2]), sfx=[('pop', ['w', -.3]), ('pop', ['d', -.3]), ('tick', ['d', .5]), ('tick', ['d', .7]), ('tick', ['d', .9])])])
NB('m4b', ['y4_2'], post=.5, cues={'s': '70 percent'},
   els=[Z('canfill', at=['s', -1.1], pct=70, dur=1.3, label='of the world market for energy drinks', sub='early 2000s: International Directory of Company Histories', sfx=[('swell', ['s', -1.0]), ('land', ['s', .5])])])
_N4I = N['n4i']['props']['els'][1]
NB('n4i', ['x4_17', 'x4_18'], gaps=[.5], post=.9, cues={'n': 'one and a half billion', 'u': ('x4_18', '2011'), 'b': ('x4_18', 'billion')},
   els=[Z('cans', at=['n', -1.0], n=15, each=.1, unit='billion cans', a=dict(v=1.5, s='1.5', label='a year, expected for 2004', at=['n', -.8]), note='Knowledge at Wharton, 2004', out=['u', -.8]), _N4I])
NB('n5a', ['x5_01'], post=.4, cues={'f': 'France', 'd': 'Denmark'}, flat=True,
   els=[Z('wmap', at=.1, views=[dict(focus=[985, 285], k=5.5)], title='kept off the shelves', lit=[dict(n='France', tone='red', sub='12 years', at=['f', -.2], dx=-18, dy=30), dict(n='Denmark', tone='red', sub='for a time', at=['d', -.4], dy=-30)], note=BB,
          rows=[], sfx=[('stamp', ['f', -.2]), ('stamp', ['d', -.4])])])
_N6B = N['n6b']['props']['els']
NB('n6b', ['x6_03', 'x6_04'], gaps=[.5], post=.4, cues={'f': 'five seasons', 'p': '9 points', 'a': ('x6_04', '31'), 'h': ('x6_04', 'Horner')},
   els=[_N6B[0], Z('lap', at=['p', -1.3], title='Jaguar, 2004', cars=[dict(tone='green', nose='green'), dict(tone='green', nose='green', lag=.31)], stat=dict(to=9, at=['p', -.6], dur=.7, label='points in its last season'), out=['a', -1.0],
          sfx=[('whoosh1', ['p', -1.3])]), _N6B[2]])
_N6C = N['n6c']['props']['els'][1]
NB('n6c', ['x6_05', 'x6_06'], gaps=[.5], post=.4, cues={'a': 'Australia', 'f': 'fourth', 'v': 'seventh', 't': ('x6_06', 'two races'), 'j': ('x6_06', 'Jaguar')},
   els=[Z('lap', at=['a', -1.2], title='Australia, 2005: the first race', order=[dict(pos=i) if i not in (4, 7) else dict(pos=i, hi=True, label='Red Bull', at=['f', -.3] if i == 4 else ['v', -.2]) for i in range(1, 9)], out=['t', -.9],
          sfx=[('whoosh1', ['a', -1.2]), ('pop', ['f', -.3]), ('pop', ['v', -.2])]), _N6C])
NB('m6a', ['y6_1'], post=.4, cues={'p': '34 points'},
   els=[Z('lap', at=.1, title='Red Bull Racing, 2005', stat=dict(from_=9, to=34, at=['p', -.7], dur=.9, label='points in its first season', sub='Motor Sport Magazine, 2026'), speed=.14, sfx=[('land', ['p', .2])])])
_N6F = N['n6f']['props']['els'][0]
NB('n6f', ['x6_10', 'x6_11', 'x6_26'], gaps=[.5, .5], post=.5, cues={'y': '2010', 't': 'Turkey', 'r': 'refused', 'b': 'both world', 'a': ('x6_11', 'three more'), 'w': ('x6_26', '11 wins'), 'p': ('x6_26', '15 pole'), 's': ('x6_26', 'three races')},
   els=[_N6F, Z('cups', at=['a', -1.1], title="both titles, drivers' and constructors', four years in a row", groups=[dict(n=2, label=str(2010 + i), at=['a', -.9 + i * .45]) for i in range(4)], out=['w', -1.4],
          sfx=[('pop', ['a', -.9 + i * .45]) for i in range(4)]),
        Z('races', at=['w', -1.1], title='2011', wins=11, cols=11, winAt=['w', -.7], dur=1.1, big=dict(count=True, label='wins', at=['w', -.7]), rows=[dict(text='15 pole positions', at=['p', -.3]), dict(text='both titles with three races to spare', at=['s', -.8])],
          note='formula1.com', sfx=[('ticks', ['w', -.7])] if False else [('tick', ['w', -.7 + i * .1]) for i in range(11)])])
_N6I = N['n6i']['props']['els']
NB('n6i', ['x6_14', 'x6_15'], gaps=[.5], post=.4, cues={'y': '2021', 't': 'title', 'a': ('x6_15', '15 races'), 'f': ('x6_15', '$7 million'), 'c': ('x6_15', 'budget cap')},
   els=[_N6I[0], Z('races', at=['a', -1.1], title='Max Verstappen, 2022', wins=15, cols=8, winAt=['a', -.7], dur=1.3, big=dict(count=True, label='wins: a record', at=['a', -.7]), out=['f', -1.2], sfx=[('tick', ['a', -.7 + i * .087]) for i in range(15)]), _N6I[2]])
NB('n6j', ['x6_16'], post=.6, cues={'y': '2023', 'w': '21', 'r': '22 races'},
   els=[Z('races', at=['y', -.6], title='2023: every round of the season', n=22, lose=[15], winAt=['w', -.7], dur=1.6, big=dict(count=True, label='of 22 races won', at=['w', -.7]), sfx=[('tick', ['w', -.7 + i * .076]) for i in range(21)])])
NB('m6e', ['y6_4'], post=.6, cues={'t': '10', 'n': 'Nobody'},
   els=[Z('races', at=.05, title='2023', n=22, lose=[15], winAt=-9, big=dict(text='10', label='wins in a row for Max Verstappen', at=['t', -.6]), streak=[5, 14], streakAt=['t', -.5], streakLabel='nobody had done that before (Al Jazeera, 2025)', sfx=[('shimmer', ['t', -.5])])])
NB('p5f', ['p5_11'], post=.4, cues={'t': 'track', 's': '6 constructors'},
   els=[Z('cups', at=['s', -1.1], big=dict(text='6', label="constructors' championships", at=['s', -.7]), groups=[dict(n=6, label='Red Bull Racing', sub='as listed by Formula 1, November 2026', at=['s', -.7], gap=.16)], sfx=[('pop', ['s', -.7 + i * .16]) for i in range(6)])])
_N6N = N['n6n']['props']['els'][0]
NB('n6n', ['x6_25', 'x6_24'], gaps=[.6], post=.9, cues={'s': 'six', 'k': 'keep', 'a': ('x6_24', '20th'), 't': ('x6_24', '14 world titles'), 'r': ('x6_24', '130')},
   els=[_N6N, Z('cups', at=['a', -.9], h=120, title='the team bought for a reported $1, after 20 years', big=dict(text='14', label='world titles', at=['t', -.5]), groups=[dict(n=6, label="constructors'", at=['t', -.4], gap=.1), dict(n=8, label="drivers'", at=['t', .3], gap=.1)],
          foot=dict(text='and 130 race wins', at=['r', -.4]), note='Motor Sport Magazine, January 2026', sfx=[('shimmer', ['t', -.4]), ('land', ['r', -.3])])])
_N7A = N['n7a']['props']['els'][0]
NB('n7a', ['x7_01', 'x7_02'], gaps=[.5], post=.4, cues={'h': 'harder', 'v': ('x7_02', 'violet'), 'y': ('x7_02', '1933')},
   els=[_N7A, Z('kit', at=['v', -1.5], label='SV Austria Salzburg', title='the colours', rows=[dict(text='violet and white', at=['v', -.8], tone='violet', big=True, s=64), dict(text='since 1933', at=['y', -.4])], sfx=[('ui', ['v', -1.5])])])
_N7B = N['n7b']['props']['els'][1]
NB('n7b', ['x7_03', 'x7_20'], gaps=[.5], post=.4, cues={'a': 'April', 'n': 'Red Bull Salzburg', 'v': 'violet became', 'b': ('x7_20', '30 million'), 'k': ('x7_20', 'Beckenbauer'), 'f': ('x7_20', 'favourite')}, flat=True,
   els=[Z('kit', at=['a', -.7], to=['white', 'red', 'blue'], change=['v', .3], label='SV Austria Salzburg', label2='Red Bull Salzburg', nameAt=['n', -.3], title='April 2005',
          rows=[dict(k='the owner', text='Red Bull takes over', at=['a', .4]), dict(k='the name', text='Red Bull Salzburg', at=['n', -.3]), dict(k='the colours', text='red, white and blue', at=['v', .9])], out=['b', -1.4], sfx=[('ui', ['n', -.3]), ('whoosh1', ['v', .3])]), _N7B])
_N7E = N['n7e']['props']['els']
NB('n7e', ['x7_07', 'x7_08'], gaps=[.6], post=.5, cues={'d': '18th', 'f': '1,500', 'o': ('x7_08', 'own club'), 's': ('x7_08', 'seventh tier'), 'w': ('x7_08', '6-0')},
   els=[_N7E[0], _N7E[1], Z('ladder', at=['o', -.9], tiers=7, labels={'1': 'top division'}, marks=[dict(label='Red Bull Salzburg', tone='red', tier=1, at=['o', -.5]), dict(label="the fans' club", tone='violet', tier=7, at=['s', -.6])],
          title='SV Austria Salzburg, founded again by its fans', rows=[dict(text='the old name, the old colours', at=['o', -.3]), dict(text='starting in the seventh tier', at=['s', -.6]), dict(text='first match: won 6-0', at=['w', -.5], tone='blue')],
          note=WSC + ', 2006', sfx=[('pop', ['s', -.6]), ('tick', ['w', -.5])])])
_N7K = N['n7k']['props']['els'][0]
NB('n7k', ['x7_18', 'x7_19'], gaps=[.5], post=.9, cues={'b': 'boycotted', 's': 'stretching', 'n': 'Not breaking', 'p': ('x7_19', 'three times')},
   els=[_N7K, Z('ladder', at=['p', -1.6], tiers=5, numbers=False, marks=[dict(label='RB Leipzig', tier=5, at=['p', -1.3], moves=[dict(to=4, at=['p', -.9]), dict(to=3, at=['p', -.3]), dict(to=2, at=['p', .3])])],
          rows=[dict(text='3 promotions', big=True, s=76, at=['p', -.7]), dict(text='in its first five years', at=['p', .3])], sfx=[('whoosh1', ['p', -.9]), ('whoosh1', ['p', -.3]), ('whoosh1', ['p', .3])])])
NB('n8c', ['x8_18', 'x8_07'], gaps=[.5], post=.4, cues={'c': 'Fifteen cameras', 'f': 'five more', 'h': ('x8_07', '30 million'), 'l': ('x8_07', 'largest')},
   els=[Z('cams', at=['c', .1], a=dict(n=15, label='cameras on the capsule', at=['c', .3]), b=dict(n=5, label='more on his suit', at=['f', -.3]), out=['h', -2.2], sfx=[('camera', ['c', .4]), ('camera', ['c', 1.1]), ('camera', ['f', -.2])]),
        Z('balloon', at=['h', -1.8], fill=['h', -1.2], dur=2.2, to=30, label='cubic feet of helium', sub=dict(text='the largest balloon ever to carry a person: Guinness World Records', at=['l', -.5]), sfx=[('swell', ['h', -1.2])])])
NB('n12b', ['x12_02'], post=.5, cues={'g': 'glass bottle', 'b': 'bubbles', 'l': 'losing ground'},
   els=[Z('drink', at=['g', -2.2], title='Krating Daeng today', bottle=dict(label='the original', sub='Thailand', at=['g', -2.0]), rows=[dict(text='still sold in its glass bottle', at=['g', -1.2]), dict(text='still without bubbles', at=['b', -.8]), dict(text='losing ground at home to local rivals', at=['l', -.8], tone='red')],
          note=SC, sfx=[('ui', ['g', -2.0]), ('tick', ['b', -.8]), ('tick', ['l', -.8])])])

# ---- fourth pass: more of the racing and the jumps drawn instead of listed
NB('n6e', ['x6_09'], post=.5, cues={'c': 'China', 'v': 'Vettel', 'p': 'pole', 'w': 'victory'},
   els=[Z('lap', at=['c', -1.0], title='China, 2009 · Sebastian Vettel', cars=[dict(tone='car')], speed=.15, rows=[dict(text="the team's first pole position", at=['p', -.9]), dict(text="the team's first victory", at=['w', -.9], tone='blue', big=True)],
          sfx=[('whoosh1', ['c', -1.0]), ('tick', ['p', -.9]), ('land', ['w', -.8])])])
_N6H = N['n6h']['props']['els'][1]
NB('n6h', ['x6_12', 'x6_13'], gaps=[.5], post=.4, cues={'y': '2014', 'e': 'engine', 'm': 'Mercedes', 'f': 'Ferrari', 'v': ('x6_13', 'Verstappen'), 'd': ('x6_13', 'debut')},
   els=[Z('lap', at=['y', -.9], title='2014', cars=[dict(tone='silver', nose='silver'), dict(tone='car', lag=.16)], rows=[dict(text='a weaker engine', at=['e', -.6]), dict(text='behind Mercedes', at=['m', -.5]), dict(text='Vettel leaves for Ferrari', at=['f', -.7], tone='red')],
          out=['v', -2.0], sfx=[('whoosh1', ['y', -.9]), ('tick', ['e', -.6]), ('tick', ['m', -.5]), ('tick', ['f', -.7])]), _N6H])
NB('m6d', ['y6_3'], post=.4, cues={'y': '2018', 'c': 'China', 'm': 'Monaco', 't': 'third'},
   els=[Z('lap', at=['y', -.9], title='2018 · Daniel Ricciardo', cars=[dict(tone='car')], rows=[dict(text='a win in China', at=['c', -.6]), dict(text='and in Monaco', at=['m', -.5]), dict(text='the team: third, behind Mercedes and Ferrari', at=['t', -.5], tone='dim')], note='formula1.com',
          sfx=[('pop', ['c', -.6]), ('pop', ['m', -.5]), ('tick', ['t', -.5])])])
NB('n6h2', ['x6_29'], post=.4, cues={'h': 'Honda', 'w': 'four races'},
   els=[Z('races', at=['h', -1.6], title='2019: Honda engines', wins=4, cols=4, winAt=['w', -.6], dur=.8, big=dict(count=True, label='wins for Verstappen', at=['w', -.6]), sfx=[('tick', ['w', -.6 + i * .2]) for i in range(4)])])
NB('m6b', ['y6_2'], post=.5, cues={'y': '2012', 'a': 'advantages', 'b': 'both titles', 't': '2013', 'i': 'India'},
   els=[Z('cups', at=['y', -.6], title='a rule change takes away a technical advantage', groups=[dict(n=2, label='2012', sub='both titles again', at=['b', -.6]), dict(n=2, label='2013', sub='the fourth pair', at=['t', -.3])], foot=dict(text='sealed in India', at=['i', -.4]), note='formula1.com',
          sfx=[('pop', ['b', -.6]), ('pop', ['t', -.3])])])
NB('n8a', ['x8_01', 'x8_02', 'x8_03'], gaps=[.5, .5], post=.4, cues={'s': '16', 'a': 'army', 'p': ('x8_02', 'Petronas'), 'c': ('x8_02', 'Christ'), 'e': ('x8_03', 'Channel')}, flat=True,
   els=[Z('wmap', at=.1, views=[dict(focus=[960, 480], k=1.15)], title='Felix Baumgartner, before Stratos', rows=[dict(text='first parachute jump at 16', at=['s', -1.8]), dict(text='a parachutist in the Austrian army', at=['a', -1.2])],
          lit=[dict(n='Malaysia', label='Kuala Lumpur, 1999', sub='the Petronas Towers', at=['p', -.8], dx=-18, dy=-10), dict(n='Brazil', label='Rio, 1999', sub='Christ the Redeemer', at=['c', -1.2], dx=20),
               dict(n='United Kingdom', label='the English Channel, 2003', sub='in free fall, with a carbon wing', at=['e', -1.4], dx=-18, dy=-44), dict(n='France', label=False, at=['e', -1.4])],
          note='Al Jazeera, July 2025', sfx=[('pop', ['p', -.8]), ('pop', ['c', -1.2]), ('whoosh1', ['e', -1.4])])])

# ---- the two price scenes without the hanging tags (banned in the playbook): the can itself, and a shelf
NB('p3c', ['p3_06', 'p3_07', 'p3_08'], gaps=[.45, .5], post=.5, cues={'d': '1st', 'a': 'Austria', 'p': ('p3_07', '$2'), 'o': ('p3_07', 'other'), 'x': ('p3_08', 'deliberate')},
   els=[_OLD['p3c']['props']['els'][0], Z('shelf', at=['p', -1.1], title='the shelf, 1987', items=[dict(name='Red Bull', hero=True, price='about $2', at=['p', -.7]), dict(name='other soft drinks', price='far less', at=['o', -.6]), dict(name='', at=['o', -.4]), dict(name='', at=['o', -.2])],
          note='prices as described by Bloomberg Businessweek', sfx=[('pop', ['p', -.7]), ('tick', ['o', -.6])])])
NB('n4c', ['x4_05'], post=.4, cues={'o': '8.3 ounces', 'p': '$2'},
   els=[Z('drink', at=['o', -1.0], can=dict(label='the can', at=['o', -.8], h=520), rows=[dict(k='the size', text='8.3 ounces', big=True, s=84, at=['o', -.5]), dict(k='the price', text='$2', big=True, s=130, tone='blue', at=['p', -.5])], sfx=[('ui', ['o', -.8]), ('land', ['p', -.4])])])

# =====================================================================================================================
# 26 Nov, FOURTH PASS: no text cards. Gio, on a list card in the Twitter film: "this square with text ... just lazy, change it to animations specific to
# twitter or something else". Every zlist and every key/value card (obj) becomes a bright photograph with its label lines, a number or a date alone,
# a strike-and-replace in type, or one of the film's own drawings (rm/src/rbd3.jsx). Lines, gaps, cues and each scene's first arrival are unchanged.
def PL(src, lines, at=0, over=None, **kw):
    P = PHOTOS.get(src, {}); cr = ' · '.join(x for x in (P.get('what', ''), P.get('credit', '')) if x)
    return dict(k='plines', src=src, at=at, lines=lines, credit=cr, **({'over': over} if over else {}), **kw)
def keep(e, new):
    new['at'] = e['at']
    if 'out' in e: new['out'] = e['out']
    else: new.pop('out', None)
    return new
def SW(no, yes, at, **kw): return Z('swap', at=at, no=no, yes=yes, **kw)
NB('co4', ['co06', 'co07'], gaps=[.5], post=.6, cues={'a': 'space agency', 'd': 'soft drink', 'c': ('co07', 'co-founder'), 't': ('co07', 'taste')},
   els=[SW([dict(text='paid for by a space agency', at=['a', -.6])], dict(text='paid for by a soft drink', at=['d', -.5]), ['a', -.9], out=['c', -1.3]), Q('"Taste is of [[no importance whatsoever]]"', DM, at=['t', -1.0], s=74)])
_CO5 = _OLD['co5']['props']['els'][0]
NB('co5', ['co08', 'co09'], pre=.3, gaps=[.5], post=.8, cues={'x': 'Red Bull', 't': ('co09', 'tonic'), 's': ('co09', 'salesman'), 'a': ('co09', 'advertising')}, flat=True,
   els=[_CO5, PL('rb_cans', [dict(text='a tonic for Thai labourers', at=['t', -.4], s=58), dict(text='an Austrian salesman', at=['s', -.9], s=58), dict(text='the most ambitious advertising ever built around a can', at=['a', -1.6], s=58)], at=['t', -.7])])
NB('p1a', ['p1_01', 'p1_02'], gaps=[.45], cues={'a': 'Austria', 't': 'Thailand', 'y': ('p1_02', '1970s'), 'c': ('p1_02', 'Chaleo'), 'e': ('p1_02', 'energy tonic')},
   els=[SW([dict(text='Austria', at=['a', -.5])], dict(text='Thailand', at=['t', -.4]), ['a', -.9], s=120, out=['y', -.9]),
        PL('rb_bkknight', [dict(text='the 1970s', at=['y', -.3], s=50), dict(text='Chaleo Yoovidhya, a businessman', at=['c', -.2], s=64), dict(text='develops an energy tonic', at=['e', -.5], s=64)], at=['y', -.7], over='Thailand')])
NB('n1a', ['x1_01', 'x1_02', 'x1_08'], gaps=[.45, .45], post=.4, cues={'h': 'Hainan', 'd': 'ducks', 'y': ('x1_02', '1950s'), 'c': ('x1_02', 'company'), 'e': ('x1_08', 'eleven')},
   els=[PL('rb_chao', [dict(text='his parents: poor immigrants from Hainan, in China', at=['h', -.3], s=52), dict(text='they raised ducks', at=['d', -.3], s=52), dict(text='the 1950s: he moves to Bangkok to sell medicine', at=['y', -.3], s=52),
            dict(text='then a small drug company of his own', at=['c', -.8], s=52)], at=['h', -1.2], over='Chaleo Yoovidhya · ' + SC, out=['e', -.9]),
        Z('znum', to=11, at=['e', -.5], dur=.8, s=320, sub='children', subAt=['e', .2])])
_c = N['n1b']['props']['els']
NB('n1b', ['x1_03', 'x1_09'], gaps=[.5], post=.4, cues={'b': 'amber', 's': 'sweet', 'n': 'no bubbles', 'j': ('x1_09', 'Japan'), 'y': ('x1_09', '1962'), 't': ('x1_09', 'Thailand')},
   els=[_c[0], keep(_c[1], PL('rb_tokyo', [dict(text='Lipovitan D, a tonic from Japan', at=_c[1]['rows'][0]['at'], s=60), dict(text='on sale since 1962', at=_c[1]['rows'][1]['at'], s=60), dict(text='it had reached Thailand first', at=_c[1]['rows'][2]['at'], s=60)],
                                 over='the idea was not new · ' + SC))])
NB('n1c', ['x1_04', 'x1_05', 'x1_06'], gaps=[.45, .45], post=.4, cues={'p': '10 baht', 't': 'trucks', 'b': 'building sites', 'l': ('x1_05', 'label'), 'x': ('x1_06', 'boxing')},
   els=[W('about [[10 baht]]\na bottle', at=['p', -.9], s=92, out=['t', -.6]),
        PL('rb_bkkwork', [dict(text='drivers of trucks, taxis and tuk-tuks', at=['t', -.2], s=58), dict(text='workers on building sites', at=['b', -.6], s=58)], at=['t', -.4], over='who bought it', out=['l', -.9]),
        W('two wild bulls,\n[[a yellow sun]]', at=['l', -.5], s=88, top='the label', out=['x', -1.6]),
        PL('rb_muay', [dict(text='the drink of Thai boxing', at=['x', -.9], s=66)], at=['x', -1.2])])
NB('p2a', ['p2_01', 'p2_02'], gaps=[.45], cues={'n': 'Dietrich', 'b': ('p2_02', '1944'), 's': ('p2_02', 'Styria')},
   els=[W('[[Dietrich Mateschitz]]', at=['n', -.4], s=120, out=['b', -1.0]),
        PL('rb_mur', [dict(text='born in 1944', at=['b', -.3], s=66), dict(text='in a small town in Styria, Austria', at=['s', -1.2], s=52)], at=['b', -.7], over='Dietrich Mateschitz')])
NB('n2a', ['x2_01', 'x2_02'], gaps=[.45], post=.4, cues={'t': 'teachers', 's': ('x2_02', 'ski instructor'), 'g': ('x2_02', '28')},
   els=[PL('rb_alps', [dict(text='both parents: teachers', at=['t', -.7], s=62)], at=['t', -1.0], out=['s', -.9]),
        PL('rb_ski', [dict(text='he paid his way as a ski instructor', at=['s', -.5], s=62), dict(text='and graduated at 28', at=['g', -.4], s=62)], at=['s', -.8], over=BB)])
_c = N['p2d']['props']['els']
NB('p2d', ['p2_07', 'p2_08', 'p2_09'], gaps=[.45, .5], post=.5, cues={'t': 'Thailand', 'k': 'Krating', 'j': ('p2_08', 'jet lag'), 'i': ('p2_09', 'idea'), 'b': ('p2_09', 'bubbles'), 'w': ('p2_09', 'West')},
   els=[keep(_c[0], PL('rb_sukhumvit', [dict(text='he tries Krating Daeng', at=_c[0]['rows'][0]['at'], s=64), dict(text='it cured his jet lag, as Bloomberg told it', at=_c[0]['rows'][1]['at'], s=52)], over='a business trip to Thailand, 1982')), _c[1]])
NB('n2b', ['x2_03'], post=.5, cues={'h': 'Hong Kong', 'j': 'Japan', 't': 'tonics'},
   els=[W('Hong Kong', at=['h', -.4], s=130, top='something he read in', out=['j', -1.8]),
        PL('rb_tokyo', [dict(text="Japan's biggest corporate taxpayer that year:", at=['j', -1.1], s=48), dict(text='a company that made tonics just like it', at=['t', -.9], s=64)], at=['j', -1.5], over='as told by ' + BB)])
NB('n2c', ['x2_05'], post=.6, cues={'s': 'silent partner', 'a': 'Austrian'},
   els=[Z('zpair', at=['s', -1.4], items=[dict(name='Chaleo Yoovidhya', role='the silent partner, in Thailand', at=['s', -1.0]), dict(name='Dietrich Mateschitz', role='[[the selling]]', at=['a', -1.2])])])
_c = _OLD['p3a']['props']['els']
NB('p3a', ['p3_01', 'p3_02'], gaps=[.45], post=.3, cues={'t': 'three years', 'y': ('p3_02', '1984'), 'f': ('p3_02', 'formula'), 'p': ('p3_02', 'packaging'), 'm': ('p3_02', 'marketing')},
   els=[_c[0], PL('rb_fuschlsee', [dict(text='the formula', at=['f', -.4], s=66), dict(text='the packaging', at=['p', -.4], s=66), dict(text='the marketing', at=['m', -.4], s=66)], at=['f', -.7], over="1984 to 1987, by the company's own account: he worked on")])
_c = _OLD['p3b']['props']['els']
NB('p3b', ['p3_03', 'p3_04', 'p3_05'], gaps=[.45, .55], post=.9, cues={'k': 'Kastner', 'd': '50 designs', 's': ('p3_04', 'slogan'), 'h': ('p3_04', '3 in the morning'), 'w': ('p3_05', 'wings')}, flat=True,
   els=[Z('znum', to=50, at=['k', -.9], dur=1.9, s=320, cap="designs from Johannes Kastner's agency: about", sub='over a year and a half · Bloomberg Businessweek, 2011', subAt=['d', .8], out=['s', -.7]), _c[1], _c[2]])
NB('p3e', ['p3_10', 'p3_11', 'p3_12'], gaps=[.5, .5], post=1.0, cues={'b': 'best', 'n': 'new kind', 'f': ('p3_11', 'flavour'), 't': ('p3_12', 'Taste')}, flat=True,
   els=[SW([dict(text='the best soft drink', at=['b', -.5])], dict(text='a new kind of drink,\nwith its own price', at=['n', -.5], s=96), ['b', -.8], out=['f', -1.0]), Q('"Taste is of [[no importance whatsoever]]"', DM, at=['t', -.5], s=84)])
NB('n3c', ['x3_07', 'x3_08'], gaps=[.5], post=.5, cues={'e': 'efficiency', 'n': ('x3_08', 'endurance'), 'c': ('x3_08', 'concentration'), 'r': ('x3_08', 'reaction')},
   els=[Q('"It\'s an [[efficiency product]]."', DM, at=['e', -1.0], s=84, out=['n', -1.3]),
        Z('zline', at=['n', -1.0], cap='what he said it improved', items=[dict(label='endurance', sub='', at=['n', -.3]), dict(label='concentration', sub='', at=['c', -.3]), dict(label='reaction time', sub='', at=['r', -.3])])])
_c = N['n4d']['props']['els']
NB('n4d', ['x4_07', 'x4_08', 'x4_09'], gaps=[.45, .5], post=.5, cues={'s': 'Students', 'p': 'parties', 'c': ('x4_08', 'silver cars'), 'f': ('x4_08', 'free one'), 'e': ('x4_09', 'consumer educators')},
   els=[keep(_c[0], PL('rb_campus', [dict(text='free cases for students', at=['s', .5], s=62), dict(text='who were encouraged to throw parties', at=['p', -.7], s=62)], over='the method · Fast Company, 2001', b=.8)), _c[1], _c[2]])
NB('n4e', ['x4_19', 'x4_20'], gaps=[.5], post=.5, cues={'c': 'Cliff diving', 's': 'Skateboarding', 'q': ('x4_20', 'community')},
   els=[PL('rb_cliff', [dict(text='cliff diving in Hawaii', at=['c', -.3], s=64), dict(text='skateboarding in San Francisco', at=['s', -.3], s=64)], at=['c', -1.0], over='the events it paid for', out=['q', -2.4]),
        Q('"to support a [[community of athletes]] and to bring [[credibility]] to the sports they compete in"', 'a Red Bull spokesman, Fast Company, 2001', at=['q', -2.0], s=58)])
NB('n4f', ['x4_10', 'x4_11'], gaps=[.5], post=.6, cues={'b': 'billboards', 's': 'Super Bowl', 'c': 'cartoons', 'k': ('x4_11', 'Cool')},
   els=[SW([dict(text='billboards', at=['b', -.3]), dict(text='Super Bowl adverts', at=['s', -.4])], dict(text='simple cartoons on television', at=['c', -.8], s=92), ['b', -1.2], out=['k', -1.0]),
        Q('"Cool college students have become Red Bull\'s [[best ambassadors]] because they carry the most [[credibility]]."', 'a brand consultant, quoted by Fast Company, 2001', at=['k', -.6], s=58)])
NB('p4f', ['p4_12', 'p4_13', 'p4_14'], gaps=[.45, .5], post=.9, cues={'c': 'caffeine', 't': 'taurine', 'j': ('p4_13', 'July'), 'e': ('p4_13', 'European'), 'p': ('p4_13', 'proof'), 'w': ('p4_14', 'warnings'), 'o': ('p4_14', 'original')}, flat=True,
   els=[Z('canlab', at=['c', -1.1], title='the version sold in France', rows=[dict(text='caffeine', at=['c', -.4], onText='kept'), dict(text='taurine', at=['t', -.5], off=True, offText='left out')], out=['j', -.9]),
        PL('rb_ecj', [dict(text='a product sold in other EU states cannot be blocked', at=['e', -.4], s=50), dict(text='unless a health risk is proven', at=['p', -.6], s=50), dict(text='Red Bull agrees to print warnings on the can', at=['w', -.9], s=50),
            dict(text='and the original goes on sale', at=['o', -.6], s=50, tone='text')], at=['j', -.6], over='July 2008: the ban ends · Reuters')])
NB('n5b', ['x5_02', 'x5_03'], gaps=[.5], post=.4, cues={'y': '2001', 's': 'Sweden', 't': 'three people', 'm': ('x5_03', 'alcohol'), 'e': ('x5_03', 'exercise')},
   els=[PL('rb_stock', [dict(text="Sweden's food agency opens an investigation", at=['s', -.2], s=58), dict(text='after reports that at least three people had died after drinking it', at=['t', -.8], s=44), dict(text='its warning: do not mix it with alcohol', at=['m', -.9], s=52),
            dict(text='and do not drink it after exercise', at=['e', -.9], s=52)], at=['y', -.7], over='2001 · FoodNavigator, citing The Times')])
NB('p5a', ['p5_01', 'p5_02'], gaps=[.5], post=.4, cues={'s': 'stopped', 'p': ('p5_02', 'sponsor'), 'b': ('p5_02', 'bought')},
   els=[SW([dict(text='sponsor sport', at=['p', -.5])], dict(text='buy it', at=['b', -.4]), ['p', -.9], s=120)])
NB('n6a', ['x6_01', 'x6_02'], gaps=[.5], post=.4, cues={'a': 'ambassador', 'b': 'Berger', 's': ('x6_02', 'Sauber'), 'o': ('x6_02', 'sold')},
   els=[ZW('Gerhard Berger', at=['b', -1.0], s=110, top='its first sporting ambassador', by='an Austrian racing driver', out=['s', -2.0]),
        PL('rb_sauber', [dict(text='most of the Sauber team, for a time', at=['s', -.9], s=62), dict(text='then sold', at=['o', -.3], s=62, tone='text')], at=['s', -1.7], over='Formula One · 60%, according to Motor Sport Magazine, 2026')])
_c = N['n6b']['props']['els']
NB('n6b', ['x6_03', 'x6_04'], gaps=[.5], post=.4, cues={'f': 'five seasons', 'p': '9 points', 'a': ('x6_04', '31'), 'h': ('x6_04', 'Horner')},
   els=[_c[0], _c[1], keep(_c[2], PL('rb_jaguar', [dict(text='a 31-year-old, put in charge by Mateschitz', at=['a', -.3], s=54), dict(text='Christian Horner', at=['h', -.4], s=72, tone='text')], over='Motor Sport Magazine, 2026'))])
NB('p5c', ['p5_05', 'p5_06'], gaps=[.5], post=.4, cues={'m': 'Minardi', 's': ('p5_06', 'Salzburg'), 'g': ('p5_06', 'Germany'), 'l': ('p5_06', 'Leipzig'), 'b': ('p5_06', 'Bundesliga')},
   els=[PL('rb_minardi', [dict(text='2005: Minardi, a second Formula One team', at=['m', -.5], s=58)], at=['m', -1.2], over='bought', out=['s', -.9]),
        PL('rb_salzburg', [dict(text='2005: a football club in Salzburg', at=['s', -.6], s=58)], at=['s', -.8], out=['g', -.9]),
        PL('rb_leipzig', [dict(text='2009: a small club in Germany, now RB Leipzig', at=['g', -.6], s=54), dict(text='2016: it reaches the Bundesliga', at=['b', -.8], s=54, tone='text')], at=['g', -.8])])
_c = N['n6f']['props']['els']
NB('n6f', ['x6_10', 'x6_11', 'x6_26'], gaps=[.5, .5], post=.5, cues={'y': '2010', 't': 'Turkey', 'r': 'refused', 'b': 'both world', 'a': ('x6_11', 'three more'), 'w': ('x6_26', '11 wins'), 'p': ('x6_26', '15 pole'), 's': ('x6_26', 'three races')},
   els=[keep(_c[0], PL('rb_istanbul', [dict(text='its two drivers collide', at=_c[0]['rows'][0]['at'], s=60), dict(text='the team refuses to order either one to give way', at=_c[0]['rows'][1]['at'], s=50), dict(text='it wins both world championships anyway', at=_c[0]['rows'][2]['at'], s=56, tone='text')],
                                 over='Turkey, 2010')), _c[1], _c[2]])
NB('n6g', ['x6_27'], post=.4, cues={'u': 'United States', 'c': 'contracts', 's': 'spoken'},
   els=[Z('znum', to=100, at=['u', -1.4], dur=1.0, s=340, cap='of its athletes were in the United States: about', sub='no written contracts: spoken agreements of support · ' + BB, subAt=['c', -.8])])
NB('m6c', ['y6_7'], post=.4, cues={'h': 'Henry', 'w': 'White'},
   els=[Z('zpair', at=['h', -1.6], items=[dict(name='Thierry Henry', role='footballer', at=['h', -1.2]), dict(name='Shaun White', role='snowboarder', at=['w', -1.2])])])
NB('n6g2', ['x6_28'], post=.4, cues={'f': 'four football', 'n': 'NASCAR', 'o': 'Formula One'},
   els=[Z('owned', at=['f', -.9], title='owned by 2011', groups=[dict(kind='shirt', n=4, label='four football teams', at=['f', -.3]), dict(kind='stock', n=1, label='a NASCAR team', at=['n', -.3]), dict(kind='f1', n=2, label='two Formula One teams', at=['o', -.9])])])
NB('n6k', ['x6_17', 'x6_18'], gaps=[.6], post=.4, cues={'a': 'apart', 'y': ('x6_18', '2024'), 'e': ('x6_18', 'employee'), 'h': ('x6_18', 'harassment'), 'c': ('x6_18', 'cleared')},
   els=[W('then it started\nto [[come apart]]', at=['a', -1.0], s=92, out=['y', -1.0]),
        PL('rb_mk', [dict(text='a female employee accuses Christian Horner', at=['e', -.6], s=54), dict(text='of sexual harassment and controlling behaviour', at=['h', -.8], s=46), dict(text="Red Bull's parent company clears him, twice", at=['c', -.4], s=54, tone='text')],
           at=['y', -.7], over='early 2024 · Al Jazeera, July 2025')])
NB('n6l', ['x6_19', 'x6_20', 'x6_21'], gaps=[.5, .5], post=.4, cues={'f': 'father', 'c': 'go on', 'n': ('x6_20', 'Newey'), 't': ('x6_21', 'title'), 'h': ('x6_21', 'third')},
   els=[W("Verstappen's father,\n[[in public]]", at=['f', -.8], s=84, out=['c', -1.4]),
        Q('"It can\'t go on the way it is. [[It will explode.]]"', 'Jos Verstappen, to the Daily Mail, March 2024', at=['c', -1.1], s=70, out=['n', -1.0]),
        PL('rb_aston', [dict(text='Adrian Newey leaves for Aston Martin', at=['n', -.4], s=58), dict(text='Verstappen: champion again', at=['t', -1.0], s=58), dict(text='the team: third', at=['h', -.6], s=58, tone='text')], at=['n', -.7], over='2024')])
_c = N['n6n']['props']['els']
NB('n6n', ['x6_25', 'x6_24'], gaps=[.6], post=.9, cues={'s': 'six', 'k': 'keep', 'a': ('x6_24', '20th'), 't': ('x6_24', '14 world titles'), 'r': ('x6_24', '130')},
   els=[keep(_c[0], PL('rb_rb9', [dict(text='Verstappen wins six of the last nine races', at=_c[0]['items'][0]['at'], s=58), dict(text='it is not enough to keep his title', at=_c[0]['items'][1]['at'], s=58, tone='text')], over='2025')), _c[1]])
_c = N['n7b']['props']['els']
NB('n7b', ['x7_03', 'x7_20'], gaps=[.5], post=.4, cues={'a': 'April', 'n': 'Red Bull Salzburg', 'v': 'violet became', 'b': ('x7_20', '30 million'), 'k': ('x7_20', 'Beckenbauer'), 'f': ('x7_20', 'favourite')}, flat=True,
   els=[_c[0], keep(_c[1], PL('rb_salzburg', [dict(text='a budget of €30 million', at=_c[1]['items'][0]['at'], s=60), dict(text='Franz Beckenbauer as an adviser', at=_c[1]['items'][1]['at'], s=60), dict(text='from relegation fight to title favourite', at=_c[1]['items'][2]['at'], s=60)],
                                 over='April 2005: the new owner · ' + WSC))])
NB('n7d', ['x7_21', 'x7_22'], gaps=[.5], post=.4, cues={'r': 'refused entry', 'd': 'drums', 'g': ('x7_22', 'glasses')},
   els=[PL('rb_salzstad', [dict(text='fans in violet and white: refused entry at a friendly', at=['r', -2.6], s=52), dict(text='drums, flags and banners: banned', at=['d', -.4], s=52), dict(text='the one concession: cardboard glasses with violet lenses', at=['g', -1.6], s=52)],
           at=['r', -3.2], over='at the stadium · ' + WSC + ', 2005')])
NB('m7b', ['y7_2', 'y7_3'], gaps=[.5], post=.5, cues={'m': '700', 'c': '900', 'q': ('y7_3', 'anger')},
   els=[Z('znum', to=700, at=['m', -1.8], dur=1.5, s=340, cap="members of the fans' own club, within months", sub='crowds of about 900 · ' + WSC + ', 2006', subAt=['c', -.9], out=['q', -1.2]),
        Q('"My anger towards them has been replaced almost by [[indifference]]."', "one of the founders of the fans' club (" + WSC + ', 2006)', at=['q', -.8], s=62)])
NB('m7c', ['y7_4', 'y7_5'], gaps=[.5], post=.5, cues={'t': 'Trapattoni', 'b': '40 million', 'a': ('y7_5', 'Austrian'), 'v': ('y7_5', 'Valencia')},
   els=[PL('rb_salzburg', [dict(text='coaches: Giovanni Trapattoni and Lothar Matthäus', at=['t', -.9], s=52), dict(text='budget: €40 million', at=['b', -.5], s=52), dict(text='a team without a single Austrian in it', at=['a', -1.6], s=52),
            dict(text='lost to Valencia: no Champions League', at=['v', -.7], s=52, tone='text')], at=['t', -2.2], over='Red Bull Salzburg, 2006 · ' + WSC)])
NB('n7g', ['x7_11'], post=.5, cues={'g': 'Germany', 's': 'sponsor', 'f': '50 plus 1', 'm': 'majority'},
   els=[Z('fifty', at=['g', -.4], title='Germany: two rules', one=dict(text="no sponsor's name in the name of a club", at=['s', -.8]), two=dict(text='of the votes stay with the club\'s members: "50+1"', at=['f', -.8]), note='the dots are votes: an illustration')])
NB('n7h', ['x7_12', 'x7_13', 'x7_14'], gaps=[.5, .5], post=.5, cues={'l': 'Leipzig', 'p': 'Protests', 'm': ('x7_13', 'instead'), 'w': ('x7_14', 'weed killer')},
   els=[PL('rb_leipcity', [dict(text='first target: a club in Leipzig', at=['l', -1.2], s=58), dict(text='protests end the bid', at=['p', -.2], s=58, tone='text')], at=['l', -1.6], over='the way in · These Football Times, 2015', out=['m', -1.9]),
        PL('rb_markr', [dict(text='instead: SSV Markranstädt, a small lower-league club', at=['m', -1.6], s=52), dict(text='someone spreads weed killer across its pitch', at=['w', -.9], s=52, tone='text')], at=['m', -1.8])])
_c = N['n7k']['props']['els']
NB('n7k', ['x7_18', 'x7_19'], gaps=[.5], post=.9, cues={'b': 'boycotted', 's': 'stretching', 'n': 'Not breaking', 'p': ('x7_19', 'three times')},
   els=[keep(_c[0], PL('rb_leipzig', [dict(text='rival fans boycott matches', at=_c[0]['items'][0]['at'], s=60), dict(text='stretching the rules', at=_c[0]['items'][1]['at'], s=60), dict(text='not breaking them', at=_c[0]['items'][2]['at'], s=60, tone='text')], over='These Football Times, 2015')), _c[1]])
NB('p6b', ['p6_03', 'p6_04'], gaps=[.5], post=.4, cues={'s': 'Stratos', 'y': '5 years', 'b': ('p6_04', 'balloon'), 'o': ('p6_04', 'step off')},
   els=[PL('rb_stratos2', [dict(text='5 years of preparation', at=['y', -.4], s=62), dict(text='up: a helium balloon, to the edge of space', at=['b', -.4], s=52), dict(text='down: step off', at=['o', -.4], s=62, tone='text')], at=['s', -.7], over='the plan: Red Bull Stratos')])
NB('n8b', ['x8_04', 'x8_05', 'x8_06'], gaps=[.5, .5], post=.4, cues={'b': '$20 million', 'r': ('x8_05', '1960'), 'k': ('x8_05', 'Kittinger'), 'a': ('x8_06', '84')},
   els=[Z('znum', to=20, pre='$', unit='M', at=['b', -.8], dur=.9, s=300, cap='the budget, according to Guinness World Records', capAt=['b', -1.1], out=['r', -2.2]),
        ZW('Joe Kittinger', at=['r', -1.9], s=120, top='the record he was chasing: set in 1960 by an American colonel', textAt=['k', -1.4], by="in 2012, aged 84: the voice in Baumgartner's ear", byAt=['a', -.3])])
NB('m8b', ['y8_2'], post=.4, cues={'k': '27 kilos', 'p': 'three parachutes', 'o': 'two bottles'},
   els=[Z('rig', at=['k', -1.4], title='what he carried', weight=dict(text='27', unit='kg', label='his rig', at=['k', -.4]), chutes=dict(n=3, label='three parachutes', at=['p', -.4]), bottles=dict(n=2, label='two bottles of oxygen', at=['o', -.4]), note='FAI · a drawing, not to scale')])
NB('n8e', ['x8_08', 'x8_20', 'x8_09'], gaps=[.5, .6], post=.7, cues={'t': 'two hours', 'v': 'visor', 'm': ('x8_20', 'minus 70'), 'h': ('x8_09', 'going home')},
   els=[PL('rb_earth', [dict(text='the climb: about two hours', at=['t', -.7], s=58), dict(text='his visor begins to fog', at=['v', -.6], s=58), dict(text='outside: about minus 70 degrees', at=['m', -2.2], s=58)], at=['t', -1.4], over=GWR + ' · FAI', out=['h', -3.4]),
        Q('"I\'m going [[home]] now."', 'Felix Baumgartner, before stepping off (Guinness World Records)', at=['h', -.9], s=96)])
NB('m8c', ['y8_3', 'y8_4'], gaps=[.5], post=.5, cues={'n': 'nine minutes', 't': ('y8_4', 'Ten years'), 's': ('y8_4', 'speed'), 'd': ('y8_4', 'distance')},
   els=[Z('znum', to=9, at=['n', -.6], dur=.7, s=320, cap='minutes, from the step to the ground, about', capAt=['n', -1.0], out=['t', -.6]),
        PL('rb_roswell', [dict(text='the speed', at=['s', -.4], s=70), dict(text='the distance fallen', at=['d', -.5], s=70)], at=['t', -.2], over='two of his records, still standing ten years later · FAI, 2022')])
NB('n8i', ['x8_12', 'x8_13', 'x8_14'], gaps=[.5, .6], post=.6, cues={'t': 'Two years', 'e': 'Eustace', 'k': '41 kilometres', 'p': ('x8_13', 'himself'), 's': ('x8_13', 'spotlight'), 'r': ('x8_14', 'record'), 'a': ('x8_14', 'audience')},
   els=[PL('rb_google', [dict(text='Alan Eustace, a Google executive', at=['e', -.9], s=58), dict(text='jumps from above 41 kilometres: higher than Baumgartner', at=['k', -.8], s=48), dict(text='he paid for it himself', at=['p', -.3], s=54), dict(text='and kept it out of the spotlight', at=['s', -.9], s=54)],
           at=['t', .3], over='October 2014 · Smithsonian National Air and Space Museum · ' + GWR, out=['r', -1.0]),
        SW([dict(text='the record', at=['r', -.3])], dict(text='the audience', at=['a', -.4]), ['r', -.7], top='the point of Stratos', s=110)])
NB('p7a', ['p7_01', 'p7_02'], gaps=[.5], post=.4, cues={'c': 'court', 'n': ('p7_02', 'New York'), 'm': ('p7_02', 'misleading')},
   els=[PL('rb_courtny', [dict(text='a class action in New York', at=['n', -.5], s=64), dict(text='accusing Red Bull of misleading its customers', at=['m', -.5], s=52)], at=['c', -.9], over='federal court, Southern District of New York · NBC News, October 2014')])
_c = _OLD['p7b']['props']['els']
NB('p7b', ['p7_03', 'p7_04', 'p7_05'], gaps=[.5, .45], post=.5, cues={'w': 'wings', 'c': ('p7_04', 'caffeine'), 'k': ('p7_05', 'coffee'), 'p': ('p7_05', 'performance')}, flat=True,
   els=[_c[0], PL('rb_coffee', [dict(text='the core of the complaint: caffeine', at=['c', -.4], s=60, tone='text'), dict(text='no more effective than a cup of coffee', at=['k', -1.2], s=60), dict(text='despite adverts promising more performance and concentration', at=['p', -1.4], s=46)], at=['c', -.7], b=.8)])
NB('p7c', ['p7_06', 'p7_07', 'p7_08'], gaps=[.5, .5], post=.5, cues={'m': '$13 million', 'a': ('p7_07', 'America'), 't': ('p7_07', '$10'), 'f': ('p7_07', '$15'), 'r': ('p7_08', 'receipt')},
   els=[Z('znum', to=13, pre='$', unit='M', at=['m', -.8], dur=1.0, s=320, cap='the settlement, 2014', capAt=['m', -1.1], out=['a', -.8]),
        Z('znum', to=10, pre='$', at=['a', -.6], dur=2.2, s=340, cap='in cash, for anyone in America who had bought a can since 2002', out=['f', -1.0]),
        Z('znum', to=15, pre='$', at=['f', -.6], dur=.6, s=340, cap='or that much in Red Bull', sub='no receipt needed', subAt=['r', -.5])])
NB('n10b', ['x10_03'], post=.4, cues={'f': 'Fuschl', 'p': '1,500'},
   els=[Z('znum', to=1500, at=['f', -1.0], dur=1.8, s=320, cap='people live in Fuschl, the Austrian village where it has its headquarters: about', sub=BB)])
NB('n10c', ['x10_04', 'x10_05'], gaps=[.5], post=.5, cues={'h': 'hangar', 'b': 'Flying Bulls', 'c': 'Corsair', 'r': ('x10_05', 'restaurant'), 'q': ('x10_05', "wouldn't")},
   els=[PL('rb_hangar2', [dict(text='a glass hangar, near Salzburg', at=['h', -.6], s=62)], at=['h', -1.6], over='Hangar-7', out=['b', -.9]),
        PL('rb_corsair', [dict(text='the Flying Bulls: his vintage aircraft', at=['b', -.6], s=58), dict(text='among them, a Corsair fighter from 1945', at=['c', -.6], s=58)], at=['b', -.8], out=['r', -1.2]),
        PL('rb_h7in', [dict(text='bars, and a restaurant', at=['r', -.9], s=64)], at=['r', -1.1], out=['q', -1.4]),
        Q('"It wouldn\'t be Red Bull if it didn\'t [[start harmless and end up as a catastrophe]]."', 'on one of the bars · ' + DM, at=['q', -1.1], s=58)])
NB('n10d', ['x10_06', 'x10_18'], gaps=[.5], post=.4, cues={'y': '2003', 'a': '3,000 acres', 'p': '$10 million', 'f': ('x10_18', 'Forbes'), 'm': ('x10_18', '$1 million')},
   els=[Z('znum', to=3000, at=['y', -.6], dur=1.8, s=320, cap='acres: the island in Fiji he bought in 2003', out=['p', -1.0]),
        Z('znum', to=10, pre='$', unit='M', at=['p', -.5], dur=.6, s=320, cap='the reported price', out=['f', -1.3]),
        Z('znum', to=1, pre='$', unit='M', at=['f', -.9], dur=1.6, s=320, cap='what its previous owner, the publisher Malcolm Forbes, paid in 1972', sub=BB)])
NB('n10e', ['x10_16', 'x10_07', 'x10_08', 'x10_17'], gaps=[.5, .5, .5], post=.5, cues={'s': '70', 'h': 'horses', 'p': 'planes', 'm': 'motorcycles', 'e': ('x10_07', 'society'), 'q': ('x10_07', 'senseless'), 'f': ('x10_08', 'believe'), 'w': ('x10_17', 'married'), 'o': ('x10_17', 'just')},
   els=[PL('rb_alps', [dict(text='rode horses', at=['h', -.5], s=64), dict(text='flew planes', at=['p', -.4], s=64), dict(text='raced off-road motorcycles', at=['m', -1.0], s=64)], at=['s', -1.2], over='at nearly 70', out=['e', -1.4]),
        Q('"It\'s the most [[senseless]] use of time."', 'on society events · ' + DM, at=['e', -.8], s=70, out=['f', -1.3]),
        Q('"I don\'t believe in [[50 friends]]. I believe in a smaller number."', DM, at=['f', -1.0], s=66, out=['w', -2.4]),
        Q('"It\'s just that I\'m not [[old and wise enough]] to be married yet."', DM, at=['o', -.9], s=62)])
NB('n10f', ['x10_09', 'x10_10', 'x10_11'], gaps=[.5, .5], post=.5, cues={'y': '2007', 'm': 'Media House', 'f': ('x10_10', 'films'), 't': ('x10_10', 'television'), 'g': ('x10_10', 'magazine'), 'c': ('x10_10', '1.2 million'), 'l': ('x10_11', 'line extension')},
   els=[Z('zdate', text='2007', at=['y', -.4], s=200, sub='the Red Bull Media House', subAt=['m', -.6], out=['f', -1.2]),
        PL('rb_mags', [dict(text='films', at=['f', -.3], s=64), dict(text='television', at=['t', -.3], s=64), dict(text='a magazine', at=['g', -.4], s=64), dict(text='1.2 million copies in American Sunday papers, May 2011', at=['c', -.9], s=46)], at=['f', -.9], over='what it made', out=['l', -2.4]),
        Q('"our most important [[line extension]] so far"', DM, at=['l', -1.8], s=70)])
NB('n11a', ['x11_01'], post=.5, cues={'m': 'March 2012', 'a': '89', 'f': '$5 billion'},
   els=[Z('zdate', top='Chaleo Yoovidhya', text='March 2012', at=['m', -1.4], s=150, sub='he dies, aged 89', subAt=['a', -.3], out=['f', -1.5]),
        Z('znum', to=5, pre='$', unit='B', at=['f', -.8], dur=.6, s=320, cap='his fortune, according to Forbes', sub='NBC News · Bloomberg')])
NB('p8b', ['p8_02', 'p8_03'], gaps=[.5], post=.4, cues={'d': '3rd', 'b': 'Bangkok', 'f': 'Ferrari', 'o': 'officer died', 'v': ('p8_03', 'Vorayuth'), 'a': ('p8_03', '27'), 'g': ('p8_03', 'grandson')}, flat=True,
   els=[Z('zdate', top='Bangkok', text='3 September 2012', at=['d', -.6], s=140, out=['f', -.9]),
        PL('rb_ferrari', [dict(text='a Ferrari hits a police officer on a motorcycle', at=['f', -.3], s=56), dict(text='the officer dies', at=['o', -.2], s=56, tone='text')], at=['f', -.7], over='NPR, July 2020', out=['v', -.9]),
        ZW('Vorayuth Yoovidhya', at=['v', -.5], s=104, top='the driver, 27 years old', by='a grandson of Chaleo Yoovidhya', byAt=['g', -.5])])
NB('p8c', ['p8_04', 'p8_05', 'p8_06'], gaps=[.45, .45], post=.4, cues={'c': 'chauffeur', 'w': 'wheel', 'b': ('p8_05', 'bail'), 'm': ('p8_06', 'missed'), 'l': ('p8_06', '2017')},
   els=[PL('rb_thpolice', [dict(text='first, he said his chauffeur had been driving', at=['c', -1.2], s=50), dict(text='then admitted he was at the wheel', at=['w', -1.2], s=50), dict(text='charged, and released on bail', at=['b', -.9], s=50), dict(text='missed his court dates', at=['m', -.5], s=50),
            dict(text='2017: left the country', at=['l', -.5], s=50, tone='text')], at=['c', -1.6], over='what followed, as reported by NPR')])
NB('p8d', ['p8_07', 'p8_08'], gaps=[.5], post=.4, cues={'j': 'July 2020', 'd': 'dropped', 'o': ('p8_08', 'outcry'), 'n': ('p8_08', 'new charges')},
   els=[PL('rb_sukhumvit', [dict(text='July 2020: the Thai authorities drop every charge', at=['d', -.8], s=54), dict(text='a public outcry', at=['o', -.5], s=54), dict(text='August: new charges are filed', at=['n', -.5], s=54, tone='text')], at=['j', -.6])])
NB('p8e', ['p8_09'], post=.5, cues={'a': 'April 2025', 's': 'sentenced', 'r': 'speed', 'p': 'appeal'}, flat=True,
   els=[Z('zdate', top="Bangkok: Thailand's court for corruption cases", text='April 2025', at=['a', -.6], s=150, out=['s', -1.3]),
        ZW('two former prosecutors,\n[[sentenced to prison]]', at=['s', -.9], s=88, top='three years and two years · The Nation, via The Star', by="for altering statements to lower the car's recorded speed · the case went to appeal", byAt=['r', -1.6])])
_c = _OLD['p8f']['props']['els']
NB('p8f', ['p8_10', 'p8_11', 'p8_12'], gaps=[.5, .55], post=1.0, cues={'t': 'trial', 'f': 'fugitive', 'e': ('p8_11', 'expires'), 'd': ('p8_11', '3rd'), 'c': ('p8_12', 'company'), 'n': ('p8_12', 'family name')}, flat=True,
   els=[ZW('he has [[not stood trial]]', at=['t', -1.2], s=100, textAt=['t', -.9], by='April 2025: still a fugitive', byAt=['f', -.9], out=['e', -1.6]), _c[1], _c[2]])
_c = _OLD['p9a']['props']['els']
NB('p9a', ['p9_01', 'p9_02'], gaps=[.5], post=.4, cues={'d': '22nd', 'a': '78', 'g': ('p9_02', 'Grand Prix'), 'n': ('p9_02', 'next day'), 'c': ('p9_02', 'championship')},
   els=[_c[0], PL('rb_cota', [dict(text='Saturday: announced at the United States Grand Prix', at=['g', -.9], s=52), dict(text="Sunday: his team wins the constructors' championship", at=['n', -.4], s=52, tone='text')], at=['g', -1.1])])
_c = _OLD['p9b']['props']['els']
NB('p9b', ['p9_03', 'p9_04', 'p9_05'], gaps=[.5, .5], post=.5, cues={'p': '49%', 'm': 'Mark', 'j': ('p9_04', 'job'), 'q': ('p9_04', 'concentrate'), 'd': ('p9_05', '$615 million')}, flat=True,
   els=[Z('znum', to=49, unit='%', at=['p', -.7], dur=.5, s=340, cap='of Red Bull passes to his son', sub='Mark Mateschitz, aged 30: he gives up his job at the company', subAt=['m', .9], out=['q', -1.3]), _c[1], _c[2]])
_c = _OLD['p9e']['props']['els']
NB('p9e', ['p9_11', 'p9_12'], gaps=[.5], post=.4, cues={'t': 'tonic', 'c': ('p9_12', 'can'), 'p': ('p9_12', 'price'), 'm': ('p9_12', 'teams'), 'j': ('p9_12', 'jump'), 's': ('p9_12', 'toothpaste')},
   els=[_c[0], PL('rb_cans', [dict(text='the can', at=['c', -.1], s=66), dict(text='the price', at=['p', -.3], s=66), dict(text='the teams', at=['m', -.3], s=66), dict(text='the jump', at=['j', -.3], s=66)], at=['c', -.1], over='added later, by a man who used to sell toothpaste')])
NB('r1', ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'], pre=.6, enter='fade', gaps=[.35, .35, .35, .4, .4],
   cues={'a': 'tonic', 'b': ('r2', 'salesman'), 'c': ('r3', 'can'), 'd': ('r4', 'rumour'), 'e': ('r5', 'racing'), 'f': ('r6', '14 billion')},
   els=[ph('rb_chao', at=['a', -.7], label='a Thai tonic for labourers', labAt=['a', -.5]), ph('rb_mur', at=['b', -1.1], label='an Austrian salesman with jet lag', labAt=['b', -.8]), ph('rb_cans', at=['c', -.9], label='a small can at a high price', labAt=['c', -.6]),
        ph('rb_ibtown', at=['d', -.7], label='a rumour the company let run', labAt=['d', -.4]), ph('rb_stratos1', at=['e', -.9], label='two racing teams,\nand a man falling from the edge of space', labAt=['e', -.6]),
        ph('rb_shelf', at=['f', -1.1], label='nearly 14 billion cans a year', labAt=['f', -.8])])

# the cold open and the recap are assembled with O(...), straight from _OLD: hand them the new versions
for _n in ('co4', 'co5', 'r1'): _OLD[_n] = N[_n]

def G(*names): return [N[n] if n in N else _OLD[n] for n in names]
P1 = O('co1', 'co2', 'co3', 'co4', 'co5') + [CARD(1, 1)] + G('p1a', 'n1a', 'p1b', 'p1c', 'n1b', 'n1c', 'n1d', 'p1d') + [END()]
P2 = [CARD(2, 2)] + G('p2a', 'n2a', 'p2b', 'p2c', 'p2d', 'n2b', 'p2e', 'p2f', 'n2c') + [END()]
P3 = [CARD(3, 3)] + G('p3a', 'n3a', 'p3b', 'n3b', 'p3c', 'p3d', 'p3e', 'n3c', 'n3d', 'n3e') + [END()]
P4 = [CARD(0, 4, 'The Spread', 'How do you sell a drink [[nobody asked for]]?', 'rb_budapest', 'Budapest')] + G('n4a', 'n4b', 'n4c', 'm4a', 'n4c2', 'n4d', 'n4e', 'n4f', 'n4g', 'n4h', 'm4b', 'n4i') + [END()]
P5 = [CARD(4, 5)] + G('p4a', 'p4b', 'p4c', 'p4d', 'p4e', 'p4f', 'n5a', 'n5b', 'n5c', 'n5d') + [END()]
P6 = [CARD(5, 6)] + G('p5a', 'n6a', 'p5b', 'n6b', 'n6c', 'm6a', 'p5c', 'n6d', 'n6e', 'n6f', 'm6b') + [P5D1] + G('n6g', 'm6c', 'n6g2') + [P5D2] + G('p5e', 'n6h', 'm6d', 'n6h2', 'n6i', 'n6j', 'm6e', 'p5f', 'p5g') + [END()]
P7 = [CARD(0, 7, 'The Fall', 'What breaks a team that [[cannot lose]]?', 'rb_mk', "Red Bull Racing's factory, Milton Keynes")] + G('n6k', 'n6l', 'n6m', 'm6f', 'n6m2', 'm6g', 'n6n') + [END()]
P8 = [CARD(0, 8, 'The Clubs', "Can you buy a club's [[history]]?", 'rb_salzburg', 'Red Bull Arena, Salzburg')] + G('n7a', 'm7a', 'n7b', 'n7c', 'n7d', 'n7e', 'm7b', 'm7c', 'n7f', 'n7g', 'n7h', 'n7i', 'n7j', 'n7k', 'm7d') + [END()]
P9 = [CARD(6, 9)] + G('p6a', 'n8a', 'p6b', 'n8b', 'm8a', 'n8c', 'm8b') + [P6CA] + G('n8d', 'n8e') + [P6CB] + G('n8f') + [P6CC] + G('m8c', 'p6d', 'n8g', 'n8h', 'n8i', 'n8j') + [END()]
P10 = [CARD(7, 10)] + G('p7a', 'p7b', 'p7c', 'p7d') + [END()]
P11 = [CARD(0, 11, 'The Yeti', 'Who was the man behind [[the can]]?', 'rb_fuschl', 'Fuschl am See, Austria')] + G('n10a', 'n10b', 'n10c', 'n10d', 'm10a', 'n10e', 'n10f', 'm10b', 'n10g', 'm10c', 'n10g2', 'n10h') + [END()]
P12 = [CARD(8, 12)] + G('n11a', 'p8a', 'p8b', 'p8c', 'p8d', 'p8e', 'p8f') + [END()]
P13 = [CARD(9, 13)] + G('p9a', 'p9b', 'p9c', 'n12a', 'p9d', 'n12b', 'm12a', 'p9e', 'p9f') + [END()]
P14 = O('r1', 'r2', 'outro') + [S('end', hold=1.5, enter='fade', comp='rs_black')]

def _p(d): return {k: [(('rb_' + x) if isinstance(x, str) else ('rb_' + x[0], x[1])) for x in v] for k, v in d.items()}
PLAN = _p({
 'co2': ['ythq'], 'co4': ['earth'], 'co5': ['cans', 'bkkday'],
 'p1a': ['bkknight', 'bkkwork'], 'p1b': ['bkkst', 'bkkwork'], 'p1d': ['bkkday'],
 'p2a': ['mur'], 'p2b': ['vienna', 'blendax'], 'p2c': ['fuschl'], 'p2d': ['sukhumvit', 'chao'], 'p2f': ['hq'],
 'p3a': ['fuschlsee'], 'p3b': ['salzcity'], 'p3c': ['shelf'], 'p3d': ['cans'], 'p3e': ['truck'],
 'p4a': ['ibiza', 'ibtown'], 'p4b': ['ibclub'], 'p4c': ['cliff'], 'p4d': ['shelf'], 'p4e': ['paris'], 'p4f': ['ecj'],
 'p5a': ['flugtag', 'airrace'], 'p5b': ['jaguar', 'rb1'], 'p5c': ['minardi', 'salzburg', 'leipzig'], 'p5d': ['airrace'], 'p5e': ['rb9', 'mk'], 'p5f': ['vettelcar', 'rb7'],
 'p6a': ['hangar'], 'p6b': ['stratos2', 'balloon2'], 'p6d': ['roswell', 'stratos1'],
 'p7a': ['courtny'], 'p7b': ['coffee'], 'p7c': ['nyrb'], 'p7d': ['cans'],
 'p8a': ['chao'], 'p8b': ['bkknight', 'ferrari'], 'p8c': ['thpolice'], 'p8d': ['sukhumvit'], 'p8f': ['bkknight'],
 'p9a': ['hangar2', 'cota'], 'p9b': ['hq', 'ring'], 'p9c': ['h7in', 'flybulls'], 'p9e': ['bkkst', 'rb18'], 'p9f': ['vetcar10'],
 'n1a': ['chao'], 'n1b': ['sukhumvit', 'tokyo'], 'n1c': ['bkkwork', 'muay', 'lumpinee'], 'n1d': ['bkkday'],
 'n2a': ['alps', 'ski'], 'n2b': ['hk', 'tokyo'], 'n2c': ['bkknight'],
 'n3a': ['vienna'], 'n3b': ['london'], 'n3c': ['cans'], 'n3d': ['coffee', 'shelf'], 'n3e': ['hq'],
 'n4a': ['budapest', 'ljub'], 'n4b': ['berlin', 'london', 'calif'], 'n4c': ['shelf'], 'n4d': ['campus', 'truck'], 'n4e': ['cliff', 'xf'], 'n4f': ['calif'], 'n4g': ['bar', 'vodka'], 'n4h': ['shelf'], 'n4i': ['cans'],
 'n5a': ['paris'], 'n5b': ['stock'], 'n5c': ['london'], 'n5d': ['mags'],
 'n6a': ['sauber'], 'n6b': ['jaguar'], 'n6c': ['albert', 'rb1'], 'n6d': ['mk'], 'n6e': ['shanghai', 'vetcar10'], 'n6f': ['istanbul', 'rb7', 'rb9'], 'n6g': ['xf'], 'p5d2': ['tororosso'],
 'n6h': ['merc', 'tororosso'], 'n6i': ['rb18', 'monaco'], 'n6j': ['rb19'], 'n6k': ['mk'], 'n6l': ['aston'], 'n6m': ['mk'], 'n6n': ['rb9', 'jaguar'],
 'n7a': ['salzcity', 'salzstad'], 'n7b': ['salzburg'], 'n7c': ['salzstad'], 'n7d': ['salzburg'], 'n7e': ['salzcity'], 'n7f': ['nyrb'], 'n7g': ['dortmund'], 'n7h': ['leipcity', 'markr'], 'n7i': ['leipzig'], 'n7j': ['dortmund'], 'n7k': ['leipzig'],
 'n8a': ['petronas', 'christ'], 'n8b': ['stratos2'], 'n8c': ['stratos1', 'balloon2'], 'n8d': ['x1'], 'n8e': ['earth', 'roswell'], 'n8f': ['balloon2'], 'n8g': ['ythq'], 'n8h': ['airrace'], 'n8i': ['google'], 'n8j': ['italy'],
 'n10a': ['alps'], 'n10b': ['hq', 'fuschlsee'], 'n10c': ['hangar2', 'corsair', 'h7in'], 'n10d': ['flybulls'], 'n10e': ['alps', 'salzcity'], 'n10f': ['mags'], 'n10g': ['hq'], 'n10h': ['fuschl'],
 'm4a': ['cans'], 'n4c2': ['calif'], 'm4b': ['shelf'], 'm6a': ['rb1'], 'm6b': ['rb9'], 'm6c': ['cliff'], 'n6g2': ['nyrb'], 'm6d': ['monaco'], 'n6h2': ['rb18'], 'm6e': ['rb19'], 'm6f': ['at'], 'n6m2': ['hq'], 'm6g': ['rb18'],
 'm7a': ['salzstad'], 'm7b': ['salzcity'], 'm7c': ['salzburg'], 'm7d': ['leipcity'], 'm8a': ['hangar'], 'm8b': ['stratos2'], 'm8c': ['roswell'], 'm10a': ['fuschlsee'], 'm10b': ['alps'], 'm10c': ['hq'], 'n10g2': ['shelf'], 'm12a': ['calif'],
 'n11a': ['bkkday'], 'n12a': ['fuschl'], 'n12b': ['chao'],
 'r1': ['chao', ('mur', ['b', -1.1]), ('cans', ['c', -.9]), ('ibtown', ['d', -.7]), ('stratos1', ['e', -.9]), ('shelf', ['f', -1.1])], 'r2': ['hq'],
})

PARTS = {n + 1: p for n, p in enumerate((P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13, P14))}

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
        pplan.apply(PARTS[n], json.load(open(f'{ROOT}/rm/src/rs_p{n}.json')), PLAN); build(PARTS[n], f'rs_p{n}', quiet=True)
        polish(PARTS[n], json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))); build(PARTS[n], f'rs_p{n}', quiet=True)
    parts_js()
