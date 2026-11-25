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

def _p(d): return {k: [(('rb_' + x) if isinstance(x, str) else ('rb_' + x[0], x[1])) for x in v] for k, v in d.items()}
PLAN = _p({
 'co2': ['ythq'], 'co4': ['earth'], 'co5': ['cans', 'bkkday'],
 'p1a': ['bkknight', 'bkkwork'], 'p1b': ['bkkst', 'bkkwork'], 'p1d': ['bkkday'],
 'p2a': ['mur'], 'p2b': ['vienna', 'blendax'], 'p2c': ['fuschl'], 'p2d': ['sukhumvit', 'chao'], 'p2f': ['hq'],
 'p3a': ['fuschlsee'], 'p3b': ['salzcity'], 'p3c': ['shelf'], 'p3d': ['cans'], 'p3e': ['truck'],
 'p4a': ['ibiza', 'ibtown'], 'p4b': ['ibclub'], 'p4c': ['cliff'], 'p4d': ['shelf'], 'p4e': ['paris'], 'p4f': ['ecj'],
 'p5a': ['flugtag', 'airrace'], 'p5b': ['jaguar', 'rb1'], 'p5c': ['minardi', 'salzburg', 'leipzig'], 'p5d': ['xf', 'tororosso', 'at'], 'p5e': ['rb9', 'mk'], 'p5f': ['vettelcar', 'rb7'],
 'p6a': ['hangar'], 'p6b': ['stratos2', 'balloon2'], 'p6d': ['roswell', 'stratos1'],
 'p7a': ['courtny'], 'p7b': ['coffee'], 'p7c': ['nyrb'], 'p7d': ['cans'],
 'p8a': ['chao'], 'p8b': ['bkknight', 'ferrari'], 'p8c': ['thpolice'], 'p8d': ['sukhumvit'], 'p8f': ['bkknight'],
 'p9a': ['hangar2', 'cota'], 'p9b': ['hq', 'ring'], 'p9c': ['h7in', 'flybulls'], 'p9e': ['bkkst', 'rb18'], 'p9f': ['vetcar10'],
 'r1': ['chao', ('mur', ['b', -1.1]), ('cans', ['c', -.9]), ('ibtown', ['d', -.7]), ('stratos1', ['e', -.9]), ('shelf', ['f', -1.1])], 'r2': ['hq'],
})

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
        pplan.apply(PARTS[n], json.load(open(f'{ROOT}/rm/src/rs_p{n}.json')), PLAN); build(PARTS[n], f'rs_p{n}', quiet=True)
        polish(PARTS[n], json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))); build(PARTS[n], f'rs_p{n}', quiet=True)
    parts_js()
