"""Chapters 2 to 11 and the outro of the Rockstar film, as scene specs (the same grammar as build.py's cold open and chapter 1).
Real material first: captures of the sources (h1/caps_spec5.json), Rockstar's own game art and screenshots (rockstargames.com),
Gio's portraits (p_*), Commons photos. The film's own devices: cash, stars, chase, rlogo, the maps (UK and North Atlantic),
and the GTA screens in rsd2.jsx: mission (passed / failed), busted, phone, wheel, stats."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S
from bk import *
_Z = Z
def Z(k, **kw):
    if 'from_' in kw: kw['from'] = kw.pop('from_')
    return _Z(k, **kw)

def P(key): return f'p_{key}' if have(f'p_{key}') else None
def SHOT(name): return os.path.exists(f'{ROOT}/rm/public/a/shots/{name}.png')
def Q(text, by, at=.25, s=60, **kw): return Z('zwords', text=text, by=by, at=at, s=s, wt=400, **kw)
def WHO(name, key, role=None, at=.2, **kw): return Z('zwho', **{**dict(name=name, role=role, photo=P(key), at=at), **kw})
def COVER(src, name, role, at=.1, **kw):
    cr = PHOTOS.get(src, {}).get('credit', '')
    return Z('zwho', **{**dict(photo=src, pw=430, ph=531, pos='50% 50%', name=name, role=role, at=at, note=cr.replace('Image: ', ''), s=66), **kw})
def CAP(name, at, cap, marks=(), w=1400, alt=None, **kw):
    """a capture if it was taken; otherwise the given fallback element (never an empty frame)"""
    return zc(name, at, marks=marks, w=w, cap=cap, **kw) if SHOT(name) else alt
def END(): return S('end', hold=1.0, enter='fade', comp='rs_black')
LOGO = rlogo_path()
ATL = lambda keys, pins=(), routes=(), **kw: dict(world=True, keys=keys, pins=list(pins), routes=list(routes), **kw)

# ---------------------------------------------------------------- 2. Outrage
P2 = [
 CH(2, 'Outrage', 'What happens when a [[publicist]] is hired to make people [[angry]]?', 'lords_chamber' if have('lords_chamber') else 'gta1_street', b=.5,
    what='The House of Lords chamber' if have('lords_chamber') else 'Grand Theft Auto, 1997'),
 B('clifford', ['p2_01'], post=.4, cues={'mc': 'Max Clifford'},
   els=[WHO('Max Clifford', 'clifford', 'publicist, hired by BMG for the launch', at=['mc', -.4], nameAt=['mc', -.2])]),
 B('outcry', ['p2_02', 'p2_03'], gaps=[.25], post=.5, cues={'prog': 'programmers', 'des': 'designed', 'mps': 'MPs'},
   els=[Z('zwords', top='Mike Dailly, DMA programmer', text='"Max Clifford was the real genius here... He designed all the outcry, which pretty much guaranteed [[MPs]] would get involved."', at=['prog', -.3], type=4.2, typeAt=['des', -.5], s=60, wt=400,
          by='in Grand Thieves & Tomb Raiders, Magnus Anderson and Rebecca Levene (2012)')]),
 B('leverage', ['p2_04', 'p2_05'], gaps=[.35], post=.45, cues={'dj': 'David Jones', 'und': 'I understand', 'every': 'every word'},
   els=[WHO('David Jones', 'jones', 'founder, DMA Design', at=['dj', -.4], quote='Clifford: "I understand exactly what you\'re facing. Here\'s how we\'ll basically just [[leverage]] it."', quoteAt=['und', -.1], qs=44, tw=980, pw=380, ph=470)]),
 B('wanted', ['p2_06', 'p2_07', 'p2_08', 'p2_09', 'p2_10', 'p2_11', 'p2_12'], gaps=[.3, .35, .4, .45, .3, .4], post=.6, flat=True,
   cues={'small': 'small stories', 'scrape': 'car scrape', 'thou': 'thousands', 'plant': 'plant story', 'big': 'big headlines', 'mail': 'Daily Mail', 'now': 'News of the World'},
   els=[Z('stars', at=['small', -.3], ats=[['small', .2], ['scrape', 0], ['thou', 0], ['mail', 0], ['now', 0]], size=110, gap=24, dy=-330),
        Z('zwords', text="a driving ban\n(it was a minor scrape)", at=['scrape', -.2], s=58, out=['thou', -.4], dy=80),
        Z('zwords', text="thousands of copies stolen from a warehouse\n(a planted story)", at=['thou', -.2], s=54, out=['plant', -.3], dy=80),
        Z('zwords', text='"Nice little plant story there."', by='David Jones', at=['plant', -.2], s=60, out=['big', -.2], dy=80),
        Z('zwords', top='Daily Mail, 1997', text='CRIMINAL COMPUTER GAME THAT GLORIFIES HIT AND RUN THUGS', at=['mail', -.1], s=58, wt=600, out=['now', -.35], dy=90),
        Z('zwords', top='News of the World, 1997', text='BAN CRIMINAL VIDEO GAME', at=['now', -.1], s=84, wt=600, dy=90,
          by='headlines as quoted in Grand Thieves & Tomb Raiders (2012)')]),
 B('parl', ['p2_13'], post=.4, flat=True, cues={'months': 'months before', 'parl': 'Parliament'},
   **(dict(els=[ph('lords_chamber', 0, label='The House of Lords', labAt=['parl', -.2], zoom=[1.02, 1.1])]) if have('lords_chamber') else
      dict(map={'keys': [[0, 1040, 640, .75], [['parl', -.2], 1169, 885, 2.3]], 'pins': [{'p': 'london', 'at': ['parl', -.1], 'label': 'Parliament', 'sub': 'Westminster, London'}]}))),
 B('lords', ['p2_14', 'p2_15', 'p2_16'], gaps=[.35, .3], post=.45, cues={'may': '20th of May', 'campbell': 'Lord Campbell', 'thefts': 'thefts of cars', 'child': 'children'},
   els=[Z('zdate', top='Tuesday', text='20 May [[1997]]', at=['may', -.2], s=128, out=['campbell', -.45]),
        CAP('hansard_q', ['campbell', -.3], 'Hansard, House of Lords, 20 May 1997', marks=[('thefts', ['thefts', -.2]), ('kids', ['child', -.4])], w=1400,
            alt=Q('"Is it true, as reported, that that game includes thefts of cars, joyriding, hit-and-run accidents..."', 'Lord Campbell of Croy, House of Lords, 20 May 1997', at=['campbell', -.2]))]),
 B('bbfc', ['p2_17', 'p2_18'], gaps=[.3], post=.45, cues={'ans': 'answer', 'sent': 'sent', 'law': 'against the law'},
   els=[CAP('hansard_a', .05, 'Hansard, House of Lords, 20 May 1997', marks=[('sub', ['sent', -.2]), ('unl', ['law', -.6])], w=1400,
            alt=Q('"Grand Theft Auto has not yet been submitted to the BBFC for classification."', 'Lord Williams of Mostyn, for the government', at=.2))]),
 B('cert', ['p2_19', 'p2_20'], gaps=[.3], post=.4, cues={'unp': 'unprecedented', 'eight': 'an 18'},
   els=[Q('"unprecedented"', 'the British Board of Film Classification, on the game\'s subject matter', at=['unp', -.3], s=72, out=['eight', -.5]),
        Z('znum', text='18', at=['eight', -.25], s=300, sub='its certificate in Britain: adults only', subAt=['eight', .4])]),
 B('brazil', ['p2_21'], post=.5, flat=True, cues={'br': 'Brazil', 'ban': 'banned'},
   els=[ph('gta1_chase', 0, b=.85, zoom=[1.0, 1.06]), Z('busted', word='Banned', at=['ban', -.25], sub='Brazil', subAt=['ban', .3])]),
 B('nov97', ['p2_23'], post=.35, cues={'nov': 'November', 'head': 'headlines'},
   els=[ph('gta1_street', 0, b=.75, zoom=[1.0, 1.07]), Z('zdate', text='November 1997', at=['nov', -.3], s=120, sub='on sale in Britain', subAt=['nov', .3])]),
 B('xmas', ['p2_24', 'p2_25'], gaps=[.3], post=.45, cues={'half': 'half a million', 'world': 'Around the world'},
   els=[Z('cash', cur='', to=500000, at=['half', -.4], dur=1.3, s=200, cap='that Christmas, in Britain alone', capAt=['half', -.5], sub='copies', deltas=3, out=['world', -.4]),
        Z('cash', cur='+', to=1000000, at=['world', -.2], dur=1.0, s=200, cap='around the world', capAt=['world', -.3], sub='copies more', deltas=3)]),
 B('usa', ['p2_22'], post=.45, cues={'am': 'America', 'cancel': 'cancel', 'anyway': 'anyway'},
   els=[ph('gta1_busted', 0, b=.8, zoom=[1.0, 1.06], label='Grand Theft Auto', sub='released in North America, 1998', labAt=['anyway', -.2])]),
 B('avebury', ['p2_26', 'p2_27'], gaps=[.35], post=4.2, cues={'jan': 'January 1998', 'av': 'Lord Avebury', 'son': 'son'},
   bg=BG('lords_chamber', b=.3) if have('lords_chamber') else None,
   els=[Z('zdate', text='January 1998', at=['jan', -.2], s=120, out=['av', -.4]),
        Q('"My Lords, is the Minister aware . . . that my twelve-year-old son, who has played the demonstration copy, assures me that he is not motivated to go out and [[steal cars]]?"', 'Lord Avebury, House of Lords, January 1998', at=['son', -.3], s=54)]),
 B('dma', ['p2_29', 'p2_30'], gaps=[.35], post=.45, cues={'dma': 'At DMA', 'nev': 'We never'},
   els=[ph('dundee_va3', 0, b=.5, zoom=[1.02, 1.08], out=['nev', -.5]),
        Q('"We never believed that it would actually cause that much trouble."', 'Keith Hamilton, DMA programmer', at=['nev', -.3], s=62)]),
 B('dailly', ['p2_31', 'p2_31b'], gaps=[.35], post=.45, cues={'md': 'Mike Dailly', 'idiots': 'idiots', 'murder': 'murder simulator'},
   els=[Q('"We tended to think of the politicians as idiots."', 'Mike Dailly, who built the game\'s engine', at=['md', -.2], s=62, out=['murder', -.6]),
        Q('"Calling it a murder simulator just showed how ignorant they were, and we knew it."', 'Mike Dailly', at=['murder', -.4], s=58)]),
 B('marketing', ['p2_32'], post=.7, cues={'dj': 'David Jones', 'bmg': 'It was BMG'},
   els=[WHO('David Jones', 'jones', 'on BMG', at=['dj', -.3], quote='"...the way that they treat that in the music industry was that you embrace it. You make that part of the [[marketing]]."', quoteAt=['bmg', -.2], qs=44, tw=980, pw=380, ph=470)]),
 B('sold', ['p2_33'], post=1.0, cues={'worked': 'It worked', 'four': 'four months', 'sold': 'sold'},
   els=[Z('zdate', top='four months after the launch', text='March [[1998]]', at=['four', -.2], s=128, sub='BMG sells its games business', subAt=['sold', -.1])]),
 END(),
]

# ---------------------------------------------------------------- 3. New York
P3 = [
 CH(3, 'New York', 'How much is the studio that made [[Grand Theft Auto]] worth?', 'nyc_skyline' if have('nyc_skyline') else 'rstar_art', b=.5,
    what='New York' if have('nyc_skyline') else 'Rockstar Games'),
 B('t2', ['p3_01', 'p3_02'], gaps=[.3], post=.4, flat=True, cues={'buyer': 'Take-Two', 'ny': 'New York', 'mar': 'March 1998', 'bmg': 'BMG Interactive'},
   map=ATL([[0, 1394, 425, 1.6], [['ny', -.6], 1110, 470, .95]],
           pins=[{'p': 'london', 'at': 0, 'label': 'BMG Interactive', 'sub': 'London', 'side': 'left'}, {'p': 'newyork', 'at': ['ny', -.2], 'label': 'Take-Two Interactive', 'sub': 'New York', 'side': 'left'}],
           routes=[{'a': 'london', 'b': 'newyork', 'at': ['mar', -.2], 'd': 1.8, 'bend': .16}])),
 B('shares', ['p3_03', 'p3_04'], gaps=[.3], post=.4, cues={'cash': 'in cash', 'sh': 'in shares', 'rights': 'rights'},
   els=[Z('cash', cur='', to=1850000, at=['sh', -.1], dur=1.4, s=190, cap='not cash: shares', capAt=['cash', -.2], sub='Series A preferred shares, for BMG Interactive', deltas=3, out=['rights', -.45]),
        ph('gta1_busted', ['rights', -.35], b=.85, zoom=[1.0, 1.05], label='Grand Theft Auto', sub='the rights came with the deal', labAt=['rights', -.1])]),
 B('sold98', ['p3_05'], post=.4, cues={'n': '630,000'},
   els=[Z('znum', to=630000, at=['n', -.35], dur=1.1, s=280, sub='copies sold for Take-Two, year to October 1998', subAt=['n', .5])]),
 B('move', ['p3_06', 'p3_07'], gaps=[.3], post=.6, flat=True, cues={'people': 'people', 'sam': 'Sam Houser', 'ldn': 'London', 'ny': 'New York'},
   map=ATL([[0, 1120, 480, 1.0], [['people', .5], 1090, 480, 1.08]],
           pins=[{'p': 'london', 'at': .1, 'label': 'London'}, {'p': 'newyork', 'at': ['people', .9], 'label': 'New York', 'side': 'left'}],
           routes=[{'a': 'london', 'b': 'newyork', 'at': ['people', -.3], 'd': 1.5, 'bend': .18}]),
   els=[Z('zveil', at=['sam', -.4], o=.88),
        Z('zpair', at=['sam', -.2], size=300, items=[dict(name='Sam Houser', at=['sam', -.1], photo=P('sam_young')), dict(name='Dan Houser', at=['sam', .7], photo=P('dan'))])]),
 B('founders', ['p3_08'], post=.4, flat=True, cues={'three': 'three other', 'td': 'Terry Donovan', 'jk': 'Jamie King', 'gf': 'Gary Foreman', 'label': 'new label'},
   els=[Z('zpair', at=.1, size=190, gap=26, s=36, items=[dict(name='Sam Houser', at=.1, photo=P('sam_young')), dict(name='Dan Houser', at=.25, photo=P('dan')),
        dict(name='Terry Donovan', at=['td', -.2], photo=P('donovan')), dict(name='Jamie King', at=['jk', -.2]), dict(name='Gary Foreman', at=['gf', -.2])])]),
 B('label', ['p3_09'], post=.9, flat=True, cues={'rs': 'Rockstar Games'},
   els=[ph('rstar_art', 0, b=.9, zoom=[1.0, 1.06], label='Rockstar Games', sub='a new label inside Take-Two, New York, 1998', labAt=['rs', -.1])]),
 B('youth', ['p3_10', 'p3_11'], gaps=[.3], post=.45, cues={'ar': 'annual report', 'yo': 'youth market', 'mus': 'music'},
   els=[Z('zwords', top="Take-Two's annual report, 1999", text='Rockstar Games: its "console publishing label",\naimed at "the [[youth market]]"', at=['ar', -.2], s=60, wt=400, out=['mus', -.4]),
        Z('zlist', title='marketed alongside, to the same young audience', at=['mus', -.3], items=[dict(text='music', at=['mus', -.1]), dict(text='magazines', at=['mus', .35]), dict(text='sport', at=['mus', .8])], w=820)]),
 B('dmaown', ['p3_12', 'p3_13'], gaps=[.3], post=.4, flat=True, cues={'sc': 'Scotland', 'inf': 'Infogrames'},
   map={'keys': [[0, 1050, 560, .62], [['sc', .2], 975, 330, 2.0]], 'pins': [{'p': 'dundee', 'at': ['sc', .1], 'label': 'DMA Design', 'sub': 'owned by Infogrames (France), 1999', 'subAt': ['inf', -.1]}]}),
 B('bought', ['p3_14'], post=.35, cues={'sep': 'September 1999'},
   els=[Z('zdate', text='September [[1999]]', at=['sep', -.2], s=128, sub='Take-Two buys DMA Design', subAt=['sep', .5])]),
 B('pound', ['p3_15', 'p3_16', 'p3_17'], gaps=[.6, .35], post=.5, cues={'ar': 'annual report', 'one': 'One pound', 'debt': 'debt'},
   els=[CAP('k1999_pound', .05, "Take-Two Interactive, annual report (10-K) for 1999", marks=[('pound', ['one', -.05]), ('debt', ['debt', -.4])], w=1500,
            alt=Q('"...for (pound)1.00 and assumed approximately $12,300,000 of indebtedness."', "Take-Two's annual report, 1999", at=.2))]),
 B('pound2', ['p3_18'], post=.8, cues={'gta': 'Grand Theft Auto', 'pd': 'a pound'},
   els=[Z('cash', cur='£', from_=0, to=1, dec=2, at=['pd', -.5], dur=.7, s=220, cap='the studio behind Grand Theft Auto', capAt=.1, sub="plus about $12.3 million of DMA's debt", deltas=1)]),
 B('gta2', ['p3_19'], post=.4, cues={'gta2': 'Grand Theft Auto 2', 'mil': 'a million'},
   els=[COVER('gta2_cover', 'Grand Theft Auto 2', 'more than 1 million shipped\nby the end of October 1999', at=['gta2', -.4], roleAt=['mil', -.2])]),
 B('topdown', ['p3_20'], post=.35, flat=True, cues={'above': 'above'},
   els=[ph('gta2_shot', 0, b=.95, zoom=[1.0, 1.08], label='Grand Theft Auto 2', sub='still seen from above', labAt=['above', -.2])]),
 B('to3d', ['p3_21', 'p3_22'], gaps=[.35], post=.6, cues={'ag': 'Aaron Garbut', 'sam': 'Sam Houser', 'ps2': 'PlayStation 2'},
   els=[Q('Sam Houser "was always keen to see the Grand Theft Auto series move to [[3D]]"', 'Aaron Garbut, Rockstar North, to GamesRadar+', at=['ag', -.2], s=60, out=['ps2', -.5]),
        ph('gta3_shot4', ['ps2', -.35], b=.85, zoom=[1.0, 1.07], label='PlayStation 2', labAt=['ps2', 0])]),
 END(),
]

# ---------------------------------------------------------------- 4. Liberty City
P4 = [
 CH(4, 'Liberty City', 'What does a [[crime game]] do after [[9/11]]?', 'gta3_shot2', b=.5, what='Grand Theft Auto III'),
 B('city', ['p4_01'], post=.4, flat=True, cues={'city': 'whole city', 'stream': 'streamed'},
   els=[ph('gta3_shot3', 0, b=.92, zoom=[1.0, 1.1])]),
 B('liberty', ['p4_02', 'p4_02b'], gaps=[.35], post=.45, flat=True, cues={'lc': 'Liberty City', 'page': 'own page', 'began': 'began'},
   els=[ph('gta3_shot1', 0, b=.9, zoom=[1.02, 1.1], label='Liberty City', labAt=['lc', -.1], out=['page', -.4]),
        Q('"Welcome to Liberty City. Where it all began."', "Rockstar Games' page for Grand Theft Auto III", at=['page', -.3], s=66)]),
 B('due', ['p4_03'], post=.35, cues={'sep': 'September 2001'},
   els=[COVER('gta3_cover', 'Grand Theft Auto III', 'due on PlayStation 2:\nSeptember 2001', at=.1, roleAt=['sep', -.3])]),
 B('nine11', ['p4_04'], pre=.3, post=1.2, enter='fade', flat=True, cues={'el': '11th'},
   els=[Z('zdate', text='11 September 2001', at=['el', -.3], s=110)]),
 B('nyoffice', ['p4_05'], post=.4, flat=True, cues={'ny': 'New York', 'mon': 'Monday'},
   map=ATL([[0, 900, 540, 1.6], [['mon', 0], 845, 545, 2.4]], pins=[{'p': 'newyork', 'at': ['ny', -.1], 'label': "Take-Two's office, New York", 'sub': 'closed until Monday 17 September', 'subAt': ['mon', -.1], 'side': 'left'}])),
 B('delay', ['p4_06', 'p4_07'], gaps=[.3], post=.45, cues={'oct': 'October', 'inapp': 'inappropriate'},
   els=[Z('zdate', top='Grand Theft Auto III, new date', text='second half of October', at=['oct', -.4], s=96, out=['inapp', -.7]),
        Q('"...we believe it is appropriate to change certain content in our games."', 'Paul Eibeler, president of Take-Two, September 2001', at=['inapp', -.4], s=58)]),
 B('onepc', ['p4_08', 'p4_09'], gaps=[.35], post=.45, cues={'pc': 'one percent', 'mission': 'One mission', 'cars': 'A few cars'},
   els=[CAP('kotaku_911', .05, 'Kotaku, 5 January 2012', w=1500, out=['mission', -.45], alt=Z('znum', text='1%', at=['pc', -.3], s=280)),
        Z('zlist', title='what Rockstar says changed', at=['mission', -.3], items=[dict(text='one mission that referenced terrorists: removed', at=['mission', 0]), dict(text='a few cars', at=['cars', 0]), dict(text='a few pedestrian lines', at=['cars', .9]), dict(text='some radio', at=['cars', 1.6])], w=1100, s=40)]),
 B('cover', ['p4_10', 'p4_11'], gaps=[.35], post=.5, cues={'box': 'the box', 'raw': 'too raw', 'sig': 'signature'},
   els=[COVER('gta3_cover', 'Grand Theft Auto III', 'the North American cover, 2001,\nin what became Rockstar\'s signature style', at=['box', -.3], quote='Rockstar on the European cover: "too raw after 9/11"', quoteAt=['raw', -.2], qs=38, tw=1100, roleAt=['sig', -.3])]),
 B('out3', ['p4_12'], post=.4, cues={'oct': '22nd of October'},
   bg=BG('gta3_shot2', b=.32), els=[Z('zdate', text='22 October [[2001]]', at=['oct', -.3], s=128, sub='Grand Theft Auto III comes out', subAt=['oct', .6])]),
 B('eight', ['p4_13'], post=.35, cues={'eight': 'eight million'},
   els=[Z('znum', to=8, unit='M', at=['eight', -.3], dur=1.0, s=300, sub='copies in just over a year', subAt=['eight', .6])]),
 B('thirty', ['p4_14'], post=.35, cues={'thirty': '30 percent'},
   els=[Z('znum', to=30, unit='%', at=['thirty', -.35], dur=1.0, s=300, sub="of Take-Two's sales, fiscal 2002, from that one game", subAt=['thirty', .5])]),
 B('sales02', ['p4_15'], post=.4, cues={'jump': 'jumped', 'n': '794'},
   els=[Z('cash', from_=448801000, to=793976000, at=['jump', -.1], dur=1.8, s=180, cap="Take-Two's net sales, fiscal 2002", capAt=.1, sub='up 77%', subAt=['n', .3], deltas=3)]),
 B('north', ['p4_16'], post=.4, flat=True, cues={'name': 'new name', 'rn': 'Rockstar North'},
   map={'keys': [[0, 970, 345, 1.8], [['rn', 0], 962, 372, 2.5]], 'pins': [{'p': 'dundee', 'at': -2, 'label': 'DMA Design', 'quiet': True}, {'p': 'edinburgh', 'at': ['name', -.1], 'label': 'Rockstar North', 'sub': 'formerly DMA Design, Edinburgh', 'labAt': ['rn', -.2]}]}),
 B('vc', ['p4_17', 'p4_18'], gaps=[.3], post=.4, cues={'slow': 'slow down', 'vc': 'Vice City'},
   els=[COVER('vc_cover', 'Grand Theft Auto:\nVice City', '29 October 2002', at=['vc', -.4])]),
 B('eighties', ['p4_19'], post=.45, flat=True, cues={'wel': 'Welcome', 'pastel': 'pastel'},
   els=[ph('vc_shot1', 0, b=.85, zoom=[1.0, 1.08], label='"Welcome to the 1980s."', sub="Rockstar Games' page for Vice City", labAt=['wel', -.2])]),
 B('vc76', ['p4_20'], post=.4, cues={'two': 'two days', 'n': '7.6'},
   els=[Z('znum', to=7.6, dec=1, unit='%', at=['n', -.4], dur=1.0, s=300, cap='released two days before the year ended', capAt=['two', -.2], sub="of Take-Two's fiscal 2002 sales", subAt=['n', .5])]),
 B('sa', ['p4_21'], post=.35, cues={'sa': 'San Andreas'},
   els=[COVER('sa_cover', 'Grand Theft Auto:\nSan Andreas', 'October 2004', at=['sa', -.4])]),
 B('cj', ['p4_22'], post=.4, flat=True, cues={'cj': 'Carl Johnson', 'city': 'city'},
   els=[ph('sa_shot2', 0, b=.85, zoom=[1.0, 1.08], label='Carl Johnson', sub='San Andreas, 2004', labAt=['cj', -.1])]),
 B('sa7', ['p4_23'], post=.35, cues={'na': 'North America', 'n': 'seven million'},
   els=[Z('znum', to=7, unit='M+', at=['n', -.35], dur=1.0, s=300, cap='in North America alone', capAt=['na', -.2], sub='copies by December 2005', subAt=['n', .5])]),
 B('gta38', ['p4_24'], post=.45, cues={'n': '38 percent'},
   els=[Z('znum', to=38, unit='%', at=['n', -.35], dur=1.0, s=300, sub="of Take-Two's revenue, fiscal 2005: Grand Theft Auto", subAt=['n', .5])]),
 B('hidden', ['p4_25'], post=1.0, flat=True, cues={'sum': 'summer', 'hid': 'hidden'},
   els=[ph('sa_shot3', 0, b=.7, zoom=[1.02, 1.14]), Z('zveil', at=['hid', -.2], o=.6, d=1.0)]),
 END(),
]

# ---------------------------------------------------------------- 5. Hot Coffee
WHO5 = [dict(name='hackers', role="Rockstar's answer,\n13 July 2005"), dict(name='on the disc', role="the ESRB's finding,\n20 July 2005")]
P5 = [
 CH(5, 'Hot Coffee', 'Who put the [[hidden scenes]] on the [[disc]]?', 'sa_shot1', b=.5, what='Grand Theft Auto: San Andreas'),
 B('mod', ['p5_01', 'p5_02'], gaps=[.3], post=.4, flat=True, cues={'pc': 'PC version', 'hc': 'Hot Coffee', 'sex': 'sex mini-game'},
   els=[ph('sa_shot3', 0, b=.55, zoom=[1.0, 1.06], label='"Hot Coffee"', sub='a program for the PC version, posted online', labAt=['hc', -.2], out=['sex', -.4]),
        Z('zwords', text='a sex mini-game,\nnormally unreachable', at=['sex', -.2], s=66)]),
 B('consoles', ['p5_03'], post=.4, cues={'ps2': 'PlayStation 2', 'mod': 'modified console', 'cheat': 'cheat codes'},
   els=[Z('zlist', title='on PlayStation 2 and Xbox, it took', at=['ps2', -.2], items=[dict(text='a modified console or an add-on', at=['mod', -.1]), dict(text='special software', at=['mod', 1.0]), dict(text='cheat codes', at=['cheat', -.1])], w=1000, s=42)]),
 B('who', ['p5_04'], pre=.2, post=.7, flat=True, cues={'who': 'who'},
   els=[Z('wheel', at=.05, items=WHO5, sel=[], size=250)]),
 B('hackers', ['p5_05', 'p5_06', 'p5_07'], gaps=[.35, .3], post=.45, flat=True, cues={'jul': '13th of July', 'det': 'determined', 'apart': 'apart'},
   els=[Z('wheel', at=-1, items=WHO5, sel=[[['jul', -.2], 0]], size=250, out=['det', -.6]),
        CAP('gd_hackers', ['det', -.5], 'Game Developer, 13 July 2005', w=1500, out=['apart', -.4], alt=None),
        Q('"...the work of a determined group of hackers who have gone to significant trouble to alter scenes in the official version of the game."', 'Rockstar Games, 13 July 2005', at=['apart', -.3], s=50)]),
 B('esrb', ['p5_08', 'p5_09', 'p5_10'], gaps=[.35, .45], post=.5, cues={'week': 'One week', 'found': 'found', 'unlock': 'unlocked'},
   els=[Z('wheel', at=-1, items=WHO5, sel=[[-1, 0], [['week', .2], 1]], size=250, out=['found', -.6]),
        CAP('esrb_para', ['found', -.5], 'ESRB, 20 July 2005', marks=[('disc', ['found', .2])], w=1280,
            alt=Q('"...sexually explicit material exists in a fully rendered, unmodified form on the final discs"', 'ESRB, 20 July 2005', at=['found', -.3]))]),
 B('vance', ['p5_11'], post=.45, cues={'pres': 'president', 'und': 'undermined'},
   els=[Q('"...the credibility and utility of the initial ESRB rating has been seriously undermined."', 'Patricia Vance, president of the ESRB, 20 July 2005', at=['pres', -.2], s=56)]),
 B('ao', ['p5_12'], post=.6, flat=True, cues={'rev': 'revoked', 'adults': 'Adults Only'},
   els=[ph('sa_shot2', 0, b=.8, zoom=[1.0, 1.06]), Z('busted', word='Adults Only', at=['adults', -.3], sub='the M for Mature rating revoked, 20 July 2005', subAt=['adults', .4])]),
 B('shelves', ['p5_13', 'p5_14'], gaps=[.35], post=.4, cues={'ret': 'retailers', 'stop': 'stop selling', 'new': 'new version', 'patch': 'patch'},
   els=[Z('zlist', title='after 20 July 2005', at=['ret', -.3], items=[dict(text='pulled by many big US retailers', at=['ret', 0]), dict(text='sales stopped', at=['stop', -.1]), dict(text='a new version, without the hidden content', at=['new', -.1]), dict(text='a patch for PC players', at=['patch', -.2])], w=1120, s=42)]),
 B('returns', ['p5_15'], post=.45, cues={'ret': 'returns', 'n': '24.5'},
   els=[Z('cash', to=24500000, at=['ret', -.1], dur=1.6, s=190, neg=True, cap='the cost of the returns', capAt=.1, sub='Take-Two', deltas=3)]),
 B('lawyers', ['p5_16', 'p5_17'], gaps=[.3], post=.4, cues={'law': 'lawyers', 'class': 'class actions', 'la': 'Los Angeles', 'ftc': 'Federal Trade Commission'},
   els=[Z('stars', at=['law', -.2], ats=[['class', 0], ['la', 0], ['ftc', 0]], n=3, size=120, dy=-250),
        Z('zlist', at=['class', -.2], items=[dict(text='class actions, from July 2005', at=['class', 0]), dict(text='the Los Angeles City Attorney, January 2006', at=['la', 0]), dict(text='a Federal Trade Commission inquiry', at=['ftc', 0])], w=1120, s=42, dy=120)]),
 B('ftc', ['p5_18'], post=.4, flat=True, cues={'ftc': 'FTC', 'hid': 'hidden'},
   els=[ph('ftc_apex', 0, b=.7, zoom=[1.0, 1.06], label='Federal Trade Commission', sub='its headquarters, Washington', labAt=['ftc', 0]) if have('ftc_apex') else Q('advertised the Mature rating without disclosing what was on the disc', 'the FTC\'s complaint, paraphrased', at=.2)]),
 B('settle06', ['p5_19', 'p5_20'], gaps=[.3], post=.4, cues={'jun': 'June 2006', 'fine': 'no fine', 'rev': 'reviewed'},
   els=[Z('zdate', text='June [[2006]]', at=['jun', -.2], s=120, sub='settled with the FTC: no fine', subAt=['fine', -.2], out=['rev', -.5]),
        Z('zwords', text='every part of a game reviewed\nbefore it goes to the ratings board', at=['rev', -.4], s=56)]),
 B('parnes', ['p5_21'], post=.5, cues={'lp': 'Lydia Parnes', 'par': 'Parents'},
   els=[CAP('ftc_2006', .05, 'Federal Trade Commission, 8 June 2006', marks=[('parents', ['par', -.1])], w=1400,
            alt=Q('"Parents have the right to rely on the accuracy of the entertainment rating system."', 'Lydia Parnes, FTC', at=.2))]),
 B('class', ['p5_22', 'p5_23'], gaps=[.3], post=.45, cues={'next': 'next year', 'off': 'offended', 'n': '35'},
   els=[CAP('engadget_35', .05, 'Engadget, 8 November 2007', w=1500, out=['off', -.3], alt=None),
        Z('cash', to=35, at=['n', -.6], dur=.8, s=220, cap='"offended and upset"?', capAt=['off', -.2], sub='with proof of purchase', deltas=1)]),
 B('cost', ['p5_24'], post=.6, flat=True, cues={'out': 'outrage', 'money': 'real money'},
   els=[Z('stars', at=.1, ats=[.2, .35, .5, .65, .8], size=150)]),
 B('thompson', ['p5_24k'], post=.4, cues={'jt': 'Jack Thompson'},
   els=[WHO('Jack Thompson', 'thompson', 'Florida lawyer, campaigner\nagainst violent video games', at=['jt', -.4], pw=320, ph=470, note='AP / Jason Getz')]),
 B('bully', ['p5_24l'], post=.4, cues={'bully': 'Bully', 'fail': 'failed'},
   els=[COVER('bully_cover', 'Bully', "Rockstar, 2006\nThompson's bid to block it in Florida: failed", at=['bully', -.4], roleAt=['fail', -.4])]),
 B('t2sues', ['p5_24m', 'p5_24n'], gaps=[.35], post=.45, cues={'mh': 'Manhunt 2', 'sued': 'sued', 'apr': 'April 2007', 'crit': 'criticise'},
   els=[CAP('jurist_thompson', .05, 'JURIST, 20 April 2007', w=1500, out=['apr', -.4], alt=Z('zwords', text='Take-Two sues first', at=.2, s=70, out=['apr', -.4])),
        Z('zlist', title='the settlement, April 2007', at=['apr', -.2], items=[dict(text='no suing, or threatening to sue, over the games', at=['apr', .5]), dict(text='he keeps the right to criticise them', at=['crit', -.4])], w=1150, s=42)]),
 B('disbar', ['p5_24o'], post=.5, cues={'sep': 'September 2008', 'utter': 'utter'},
   els=[ph('fl_supreme', 0, b=.55, zoom=[1.0, 1.06], label='Florida Supreme Court', sub='disbarred permanently, September 2008', labAt=['sep', 0], out=['utter', -.5]) if have('fl_supreme') else CAP('aba_thompson', .05, 'ABA Journal, 25 September 2008', w=1500, out=['utter', -.5], alt=None),
        Q('"utter disregard to the administration of justice"', "the referee's report, 2008", at=['utter', -.4], s=64)]),
 B('censors', ['p5_24b', 'p5_24c', 'p5_24d'], gaps=[.35, .3], post=.4, flat=True, cues={'brit': 'Britain', 'jun': 'June 2007', 'mh': 'Manhunt 2', 'cert': 'certificate'},
   map={'keys': [[0, 1040, 640, .75], [['brit', .2], 1169, 885, 2.0]], 'pins': [{'p': 'london', 'at': ['brit', .1], 'label': 'British Board of Film Classification', 'sub': 'London'}]},
   els=[Z('zveil', at=['jun', -.6], o=.9), COVER('mh2_cover', 'Manhunt 2', 'refused classification in Britain,\nJune 2007', at=['jun', -.4], roleAt=['mh', -.1])]),
 B('bleak', ['p5_24e'], post=.45, cues={'rare': 'rare action', 'bleak': 'bleakness'},
   els=[CAP('bbfc_mh2', .05, 'British Board of Film Classification, case study: Manhunt 2', marks=[('bleak', ['bleak', -.2])], w=1400,
            alt=Q('"...unremitting bleakness and callousness of tone"', 'BBFC, June 2007', at=.2))]),
 B('appeal', ['p5_24f', 'p5_24g', 'p5_24h', 'p5_24i'], gaps=[.35, .3, .3], post=.45, cues={'again': 'Rejected again', 'won': 'won', 'hc': 'High Court', 'heard': 'heard again'},
   els=[Z('zlist', title='Manhunt 2 against the BBFC', at=.1, items=[dict(text='October 2007: cut version rejected again', at=['again', -.4]), dict(text='December 2007: appeal won, 4 votes to 3', at=['won', -.2]),
        dict(text='the High Court: that decision quashed', at=['hc', -.1]), dict(text='March 2008: appeal won again, 4 to 3', at=['heard', 0])], w=1180, s=42)]),
 B('mh18', ['p5_24j'], post=.5, cues={'mar': 'March 2008'},
   els=[Z('znum', text='18', at=['mar', -.2], s=300, sub='Manhunt 2, March 2008: "very strong bloody and sadistic violence"', subAt=['mar', .5])]),
 B('scandal', ['p5_25'], post=1.0, flat=True, cues={'own': 'scandal'},
   els=[ph('nyc_skyline', 0, b=.45, zoom=[1.02, 1.1], label='New York', labAt=['own', -.4]) if have('nyc_skyline') else Z('stars', at=.1, size=120)]),
 END(),
]

# ---------------------------------------------------------------- 6. The Takeover
P6 = [
 CH(6, 'The Takeover', 'Who wants to [[buy]] the company that owns [[Rockstar]]?', 'iv_shot1', b=.5, what='Grand Theft Auto IV'),
 B('brant', ['p6_01', 'p6_02'], gaps=[.35], post=.45, cues={'rb': 'Ryan Brant', 'fel': 'felony', 'fals': 'Falsifying'},
   els=[Z('zwho', name='Ryan Brant', role="Take-Two's former chairman and chief executive", at=['rb', -.4], out=['fals', -.5]),
        Z('zwords', top='February 2007, guilty plea', text='falsifying business records', at=['fals', -.3], s=70)]),
 B('backdate', ['p6_03'], post=.45, cues={'sec': 'SEC', 'picked': 'picked', 'low': 'low'},
   els=[CAP('sec_brant', .05, 'US Securities and Exchange Commission, 14 February 2007', marks=[('picked', ['picked', -.3])], w=1400,
            alt=Q('"...looked back and picked grant dates"', 'the SEC, 2007', at=.2))]),
 B('pay', ['p6_04'], post=.4, cues={'pay': 'pay', 'barred': 'barred'},
   els=[Z('cash', to=6261606, at=['pay', -.1], dur=1.6, s=180, neg=True, cap='paid to settle with the SEC', capAt=.1, sub='and barred for life from running a public company', subAt=['barred', -.2], deltas=3)]),
 B('restate', ['p6_05'], post=.4, cues={'rest': 'restate'},
   els=[Z('znum', to=42.1, dec=1, pre='$', unit='M', at=['rest', -.2], dur=1.0, s=260, sub='of extra expenses, restated (1997 to April 2005)', subAt=['rest', .6])]),
 B('board', ['p6_06', 'p6_07'], gaps=[.3], post=.45, cues={'mar': 'March 2007', 'rev': 'revolted', 'sz': 'Strauss Zelnick'},
   els=[CAP('cnbc_board', .05, 'CNBC, 29 March 2007', w=1500, out=['sz', -.5], alt=Z('zdate', text='March [[2007]]', at=['mar', -.2], sub='shareholders vote in a new board', out=['sz', -.5])),
        WHO('Strauss Zelnick', 'zelnick', 'chairman of Take-Two, from March 2007', at=['sz', -.4], pw=420, ph=470)]),
 B('someone', ['p6_08'], post=.4, flat=True, cues={'buy': 'buy'},
   els=[Z('stars', at=.2, ats=[['buy', -.2], ['buy', .1], ['buy', .4]], n=3, size=140)]),
 B('ea', ['p6_09'], post=.4, cues={'ea': 'Electronic Arts', 'bn': '$2 billion'},
   bg=BG('ea_hq', b=.32, what='Electronic Arts, Redwood City, 2011') if have('ea_hq') else None,
   els=[Z('cash', to=2000000000, at=['ea', .1], dur=2.0, s=170, cap="Electronic Arts' offer, February 2008", capAt=.1, sub='$26 a share', deltas=4)]),
 B('hostile', ['p6_10', 'p6_11'], gaps=[.3], post=.45, flat=True, cues={'no': 'said no', 'hos': 'hostile', 'share': 'shareholders'},
   map=ATL([[0, 660, 560, 1.2], [['hos', .2], 660, 560, 1.35]], pins=[{'p': 'redwood', 'at': .1, 'label': 'Electronic Arts', 'sub': 'Redwood City, California', 'side': 'left'}, {'p': 'newyork', 'at': .4, 'label': 'Take-Two', 'sub': 'New York'}],
           routes=[{'a': 'redwood', 'b': 'newyork', 'at': ['hos', -.1], 'd': 1.6, 'bend': -.2}])),
 B('inadequate', ['p6_12', 'p6_13'], gaps=[.35], post=.45, cues={'zel': 'Zelnick', 'inad': 'inadequate', 'pay': 'pay package', 'n': '25.74'},
   els=[WHO('Strauss Zelnick', 'zelnick', 'Take-Two', at=['zel', -.3], quote='"inadequate"', quoteAt=['inad', -.3], pw=380, ph=430, out=['pay', -.5]),
        Z('cash', from_=26, to=25.74, dec=2, at=['n', -.9], dur=1.0, s=210, cap="EA's offer per share, after Take-Two's new pay package", capAt=['pay', -.2], deltas=1)]),
 B('iv', ['p6_14', 'p6_15'], gaps=[.3], post=.4, cues={'iv': 'Grand Theft Auto IV', 'apr': '29th of April'},
   els=[COVER('iv_cover', 'Grand Theft Auto IV', '29 April 2008', at=['iv', -.4], roleAt=['apr', -.2])]),
 B('day1iv', ['p6_16'], post=.35, cues={'d1': 'Day one', 'n': '310'},
   els=[Z('cash', to=310000000, at=['d1', .1], dur=1.6, s=180, cap='day one', capAt=.1, sub='3.6 million copies', subAt=['n', .2], deltas=3)]),
 B('wk1iv', ['p6_17'], post=.35, cues={'w1': 'Week one', 'n': '500'},
   els=[Z('cash', from_=310000000, to=500000000, at=['w1', .1], dur=1.6, s=180, cap='week one', capAt=.1, sub='about 6 million copies', subAt=['n', .2], deltas=3)]),
 B('largest', ['p6_18'], post=.45, cues={'zel': 'Zelnick', 'larg': 'largest launch'},
   els=[WHO('Strauss Zelnick', 'zelnick', 'Take-Two, May 2008', at=['zel', -.3], quote='"...the largest launch in the history of interactive entertainment"', quoteAt=['larg', -.3], pw=380, ph=430)]),
 B('gaveup', ['p6_19', 'p6_20'], gaps=[.35], post=.7, flat=True, cues={'sep': 'September 2008', 'stat': 'statement', 'term': 'terminated'},
   els=[ph('iv_shot1', 0, b=.6, zoom=[1.0, 1.06]),
        Z('mission', fail=True, at=['sep', -.1], sub="Electronic Arts' bid for Take-Two, September 2008", out=['stat', -.3]),
        CAP('gd_ea', ['stat', -.2], 'Game Developer, 15 September 2008', w=1500, alt=Q('"EA has decided not to make a proposal to acquire Take-Two..."', 'Electronic Arts, September 2008', at=['stat', -.1]))]),
 B('stayed', ['p6_21'], post=1.0, flat=True, cues={'rs': 'Rockstar'},
   els=[Z('rlogo', at=['rs', -.3], path=LOGO, size=300)]),
 END(),
]

# ---------------------------------------------------------------- 7. A Billion Dollars
P7 = [
 CH(7, 'A Billion Dollars', 'How fast can a game make [[a billion dollars]]?', 'v_city1', b=.5, what='Los Santos, Grand Theft Auto V'),
 B('reveal', ['p7_01'], post=.35, cues={'nov': 'November 2012'},
   els=[CAP('gi_gtav', .05, 'Game Informer, 12 November 2012', w=1500, alt=Z('zdate', text='November 2012', at=['nov', -.2]))]),
 B('three', ['p7_02', 'p7_03'], gaps=[.3], post=.5, flat=True, cues={'three': 'three main', 'mi': 'Michael', 'fr': 'Franklin', 'tr': 'Trevor', 'sw': 'switch'},
   els=[Z('wheel', at=['three', -.2], items=[dict(name='Franklin', photo='v_franklin', pos='50% 40%'), dict(name='Michael', photo='v_michael', pos='50% 40%'), dict(name='Trevor', photo='v_trevor', pos='50% 40%')],
          sel=[[['mi', -.05], 1], [['fr', -.05], 0], [['tr', -.05], 2], [['sw', .1], 1], [['sw', .7], 0]], size=260, cap="Grand Theft Auto V's three leads · Image: Rockstar Games", capAt=.5)]),
 B('ls', ['p7_04'], post=.4, flat=True, cues={'ls': 'Los Santos'},
   els=[ph('v_city2', 0, b=.95, zoom=[1.0, 1.08], label='Los Santos', labAt=['ls', -.2])]),
 B('v13', ['p7_05'], post=.35, cues={'sep': 'September 2013'},
   els=[COVER('v_cover', 'Grand Theft Auto V', 'September 2013', at=['sep', -.4], ph=430)]),
 B('day1v', ['p7_06', 'p7_07'], gaps=[.3], post=.4, cues={'first': 'first day', 'n': '800', 'big': 'biggest'},
   els=[Z('cash', to=800000000, at=['first', -.1], dur=1.8, s=180, cap='day one, worldwide', capAt=.1, sub="the biggest first day in Take-Two's history", subAt=['big', -.1], deltas=4)]),
 B('billion', ['p7_08', 'p7_09'], gaps=[.35], post=.7, flat=True, cues={'three': 'Three days', 'bn': 'billion', 'tt': 'Take-Two said', 'fast': 'faster'},
   els=[ph('v_city1', 0, b=.7, zoom=[1.0, 1.08]),
        Z('mission', at=['bn', -.15], sub='$1,000,000,000 in three days', out=['tt', -.3]),
        CAP('engadget_1b', ['tt', -.2], 'Engadget, 20 September 2013', w=1500, alt=Q('"...the fastest that any entertainment property... has reached this significant milestone"', 'Take-Two, 20 September 2013', at=['tt', -.1]))]),
 B('pheno', ['p7_10'], post=.4, cues={'sz': 'Strauss Zelnick', 'cul': 'cultural'},
   els=[WHO('Strauss Zelnick', 'zelnick', 'Take-Two', at=['sz', -.3], quote='"Grand Theft Auto is a cultural phenomenon"', quoteAt=['cul', -.5], pw=380, ph=430)]),
 B('online', ['p7_11', 'p7_12'], gaps=[.3], post=.4, cues={'kept': 'kept going', 'n': '2025', 'online': 'online world'},
   els=[COVER('v_online', 'Grand Theft Auto Online', "with GTA V, among the largest contributors\nto Take-Two's net bookings, fiscal 2025", at=['n', -.3], roleAt=['online', -.2], ph=430)]),
 B('v235', ['p7_13'], post=.45, cues={'n': '235'},
   els=[Z('znum', to=235, unit='M', at=['n', -.4], dur=1.1, s=300, sub='nearly 235 million copies of Grand Theft Auto V, by November 2026', subAt=['n', .5])]),
 B('rdr2', ['p7_14', 'p7_15', 'p7_16'], gaps=[.3, .3], post=.5, cues={'west': 'western', 'three': 'first three days', 'tt': 'Take-Two called'},
   els=[ph('rdr2_logo', 0, fit='contain', back='#000', b=1, zoom=[1.0, 1.04], out=['three', -.4]),
        Z('cash', to=725000000, at=['three', -.1], dur=1.6, s=180, cap='first three days', capAt=['three', -.2], sub='"the single-biggest opening weekend in the history of entertainment"', subAt=['tt', .2], deltas=3)]),
 B('interview', ['p7_17'], post=1.0, flat=True, cues={'int': 'interview'},
   els=[Z('zwho', name='Dan Houser', photo=P('dan'), role='co-founder, Rockstar Games', at=['int', -.3], pw=380, ph=430)]),
 END(),
]

# ---------------------------------------------------------------- 8. 100-Hour Weeks
P8 = [
 CH(8, '100-Hour Weeks', 'What does it [[cost]] to make the [[biggest games]] in the world?', 'v_heli', b=.45, what='Grand Theft Auto V'),
 B('vulture', ['p8_01', 'p8_02'], gaps=[.35], post=.45, cues={'oct': 'October 2018', 'vul': 'Vulture', 'hund': '100-hour'},
   els=[WHO('Dan Houser', 'dan', 'to Vulture, October 2018', at=['oct', -.2], pw=380, ph=430, out=['hund', -.6]),
        Z('znum', to=100, unit=' hours', at=['hund', -.4], dur=1.0, s=260, sub='a week, several times in 2018: what he suggested', subAt=['hund', .6])]),
 B('clarify', ['p8_03', 'p8_04', 'p8_05', 'p8_06'], gaps=[.3, .3, .35], post=.5, cues={'days': 'Within days', 'sen': 'senior writing', 'three': 'Three weeks', 'ask': "don't ask"},
   els=[WHO('Dan Houser', 'dan_mic', 'clarifying, to Kotaku, days later', at=['days', -.3], pw=380, ph=430, out=['sen', -.45]),
        Z('zwords', top='Dan Houser, to Kotaku', text='the senior writing team: four people, including him', at=['sen', -.3], s=56, out=['three', -.4]),
        Q('"Three weeks, not years."', 'Dan Houser', at=['three', -.3], s=84, out=['ask', -.5]),
        Q('"...we don\'t ask or expect anyone to work anything like this."', 'Dan Houser', at=['ask', -.4], s=62)]),
 B('kotaku', ['p8_07'], post=.9, cues={'kot': 'Kotaku', 'n': '77'},
   els=[Z('znum', to=77, at=['n', -.4], dur=.9, s=280, cap='Kotaku spoke to', capAt=['kot', -.2], sub='34 current and 43 former Rockstar staff\n(and 12 more that Rockstar put forward)', subAt=['n', .5], out=['n', 1.4]),
        CAP('kotaku_crunch', ['n', 1.85], 'Kotaku, 23 October 2018', w=1500, alt=None)]),
 B('hours', ['p8_08', 'p8_09', 'p8_10'], gaps=[.3, .35], post=.45, cues={'none': 'None of them', 'many': 'many described', 'sev': 'Several said', 'oth': 'Others said'},
   els=[Z('zlist', title='what they told Kotaku', at=['none', -.2], items=[dict(text='100-hour weeks: none', at=['none', .2]), dict(text='55 to 60 hours, for months or years', at=['many', 0]), dict(text='overtime mandatory, said several', at=['sev', 0]), dict(text='voluntary, but expected, said others', at=['oth', 0])], w=1050, s=44)]),
 B('lincoln', ['p8_11'], post=.4, cues={'lin': 'Rockstar Lincoln', 'aug': 'August 2017'},
   els=[Z('zdate', top='one tester, Rockstar Lincoln', text='since August [[2017]]', at=['lin', -.2], s=110, sub='mandatory overtime, the department', subAt=['aug', .3])]),
 B('stats', ['p8_12'], post=.5, flat=True, cues={'own': 'own numbers', 'av': 'average weeks'},
   els=[Z('stats', at=['own', -.2], title="Rockstar's own figures, 2018 · average week", rows=[dict(label='January to March', value='42.4 hours', at=['av', 0]), dict(label='April to June', value='45.5 hours', at=['av', .6]), dict(label='July to September', value='45.8 hours', at=['av', 1.2])], src='as reported by Kotaku, 23 October 2018')]),
 B('reply', ['p8_13', 'p8_14', 'p8_15'], gaps=[.3, .35], post=.45, cues={'exag': 'exaggerated', 'impr': 'improved', 'lin': 'Lincoln', 'cred': 'credited'},
   els=[Z('zlist', title="Rockstar's answer, and what some staff said", at=['exag', -.3], items=[dict(text='some of the stories: exaggerated', at=['exag', 0]), dict(text='some staff: the easiest crunch yet', at=['impr', -.1]), dict(text='Lincoln: overtime no longer mandatory', at=['lin', 0]), dict(text="former staff: listed on Rockstar's website", at=['cred', -.3])], w=1150, s=42)]),
 B('benzies', ['p8_16', 'p8_17'], gaps=[.35], post=.4, cues={'gone': 'long gone', 'lb': 'Leslie Benzies'},
   bg=BG('rn_hq', b=.3, what='Rockstar North, Edinburgh, 2023') if have('rn_hq') else None,
   els=[WHO('Leslie Benzies', 'benzies', 'president of Rockstar North', at=['lb', -.4], pw=420, ph=470)]),
 B('sued', ['p8_18'], post=.4, cues={'apr': 'April 2016', 'n': '150'},
   els=[Z('cash', to=150000000, at=['n', -.6], dur=1.4, s=180, cap='claimed in unpaid royalties', capAt=['apr', -.2], sub='his lawsuit, April 2016', deltas=3)]),
 B('claims', ['p8_19', 'p8_20', 'p8_21'], gaps=[.3, .35], post=.5, flat=True, cues={'comp': 'complaint', 'sab': 'sabbatical', 'away': 'while he was away', 'asked': 'asked', 'sam': 'Sam thinks'},
   els=[Z('wheel', at=['comp', -.2], items=[dict(name='Sam Houser', photo=P('sam')), dict(name='Leslie Benzies', photo=P('benzies')), dict(name='Dan Houser', photo=P('dan_mic'))],
          sel=[[['comp', 0], 1], [['away', .1], 0], [['away', .6], 2], [['asked', -.1], 1], [['sam', -.05], 0]], size=230,
          cap='"Sam thinks you\'ve had enough." · what Benzies says he was told, in his complaint', capAt=['sam', -.1])]),
 B('rsreply', ['p8_22', 'p8_23'], gaps=[.35], post=.45, cues={'merit': 'without merit', 'cond': 'conduct issues', 'back': 'sued him back'},
   els=[Q('"...entirely without merit" · "...significant performance and conduct issues"', 'Rockstar Games, April 2016', at=['merit', -.4], s=54, out=['back', -.4]),
        Z('zwords', text='Take-Two and Rockstar counter-sue', at=['back', -.3], s=62)]),
 B('court', ['p8_24'], post=.45, cues={'n': '2018', 'part': 'part of his claim'},
   els=[Z('zlist', title='New York Supreme Court, April 2018', at=['n', -.2], items=[dict(text='the 2009 profit-sharing claim: dismissed', at=['part', -.1]), dict(text='the rest of the case: allowed to go on', at=['part', 1.2])], w=1150, s=42)]),
 B('danleaves', ['p8_25', 'p8_26'], gaps=[.35], post=.45, cues={'feb': 'February 2020', 'dh': 'Dan Houser', 'last': 'last day'},
   els=[CAP('gematsu_dan', .05, 'Gematsu, 4 February 2020', w=1500, out=['dh', -.3], alt=None),
        WHO('Dan Houser', 'dan_now', "last day at Rockstar: 11 March 2020", at=['dh', -.2], roleAt=['last', -.2], pw=420, ph=430)]),
 B('onlysam', ['p8_27'], post=.5, flat=True, cues={'two': 'two brothers', 'sam': 'only Sam'},
   els=[Z('wheel', at=['two', -.3], items=[dict(name='Sam Houser', photo=P('sam_mic')), dict(name='Dan Houser', photo=P('dan_now'))], sel=[[['sam', -.1], 0]], size=280)]),
 B('stolen2', ['p8_28'], post=1.1, flat=True, cues={'stolen': 'stolen'},
   els=[ph('vi_media', 0, b=.55, zoom=[1.02, 1.12])]),
 END(),
]

# ---------------------------------------------------------------- 9. Room M15
P9 = [
 CH(9, 'Room M15', 'How does a [[teenager]] steal the [[biggest game]] in the world?', 'vi_trailer2', b=.45, what='Grand Theft Auto VI'),
 B('lapsus', ['p9_01', 'p9_02', 'p9_03', 'p9_04', 'p9_04b'], gaps=[.35, .3, .3, .35], post=.45,
   cues={'lap': 'Lapsus$', 'uber': 'Uber listed', 'ms': 'Microsoft', 'hit': 'hit itself', 'linked': 'linked', 'rs': 'Rockstar Games', 'loss': 'loss'},
   els=[CAP('uber_para', .05, 'Uber, security update, September 2022', marks=[('list', ['ms', -.2]), ('rs', ['rs', -.1])], w=1400, out=['loss', -.5],
            alt=Z('zlist', title="Lapsus$, in 2022 (Uber's list)", at=['ms', -.3], items=[dict(text=x, at=['ms', .35 * i]) for i, x in enumerate(['Microsoft', 'Cisco', 'Samsung', 'Nvidia', 'Okta'])], w=760, out=['loss', -.5])),
        Z('cash', to=2800000, at=['loss', -.1], dur=1.2, s=190, neg=True, cap="Uber's estimate of its loss", capAt=['loss', -.2], deltas=2)]),
 B('teen', ['p9_05', 'p9_06', 'p9_07'], gaps=[.3, .35], post=.45, cues={'brit': 'British teenager', 'bail': 'bail', 'feb': 'February 2022', 'tb': 'terabyte'},
   els=[CAP('ij_bloomberg', .05, 'Bloomberg, via Insurance Journal, 25 August 2023', marks=[('nv', ['bail', .2])], w=1420, out=['feb', -.4], alt=None),
        Z('zdate', text='February [[2022]]', at=['feb', -.3], s=110, sub='Nvidia: a terabyte stolen, then a ransom demand', subAt=['tb', -.1])]),
 B('hotel', ['p9_08', 'p9_09'], gaps=[.35], post=.45, flat=True, cues={'exp': 'exposed', 'hotel': 'budget hotel', 'm15': 'M15', 'bic': 'Bicester'},
   map={'keys': [[0, 1000, 640, .62], [['hotel', 0], 1099, 847, 2.2], [['m15', 0], 1099, 847, 3.4]], 'pins': [{'p': 'bicester', 'at': ['hotel', .1], 'label': 'Travelodge, Bicester', 'sub': 'room M15', 'subAt': ['m15', -.1]}]}),
 B('in', ['p9_10', 'p9_11', 'p9_12'], gaps=[.3, .35, .3], post=.45, cues={'sep': '16th of September', 'pret': 'pretending', 'lost': 'lost', 'cont': 'contractor'},
   els=[Z('zdate', top='Friday', text='16 September [[2022]]', at=['sep', -.2], s=120, out=['pret', -.5]),
        Z('zlist', title='how he got in, as reported from the trial', at=['pret', -.3], items=[dict(text='posing as a worker who had "lost" a password', at=['lost', -.3]), dict(text="a contractor's account", at=['cont', -.2])], w=1150, s=42)]),
 B('took', ['p9_13'], post=.4, cues={'vid': 'videos', 'des': 'design documents', 'src': 'source code'},
   els=[Z('zlist', title='Saturday 17 September: downloaded', at=['vid', -.3], items=[dict(text='videos', at=['vid', -.1]), dict(text='design documents', at=['des', -.1]), dict(text='source code', at=['src', -.1])], w=800, s=46)]),
 B('posted', ['p9_14'], post=.45, cues={'n': '90 videos', 'forum': 'fan forum'},
   els=[CAP('ts_90', .05, 'TechSpot, 18 September 2022', marks=[('n', ['n', -.1])], w=1500, alt=None)]),
 B('slack', ['p9_15'], post=.45, cues={'slack': 'Slack', 'src': 'source code', 'cont': 'contacted'},
   els=[Z('zwords', top="on Rockstar's own Slack, as reported from the trial", text='release the source code,\nunless Rockstar got in touch', at=['slack', -.2], s=64, by='paraphrased, not his words')]),
 B('cutoff', ['p9_16', 'p9_17'], gaps=[.35], post=.45, flat=True, cues={'nine': '19th', 'fbi': 'FBI', 'conf': 'confirmed'},
   els=[Z('zdate', top='Monday', text='19 September [[2022]]', at=['nine', -.3], s=110, sub='his access cut off; the FBI told', subAt=['fbi', -.2], out=['conf', -.5]),
        Q('"...a network intrusion..." · "...early development footage for the next Grand Theft Auto..."', 'Rockstar Games, statement, 19 September 2022', at=['conf', -.3], s=56)]),
 B('arrest', ['p9_18', 'p9_19'], gaps=[.35], post=.7, flat=True, cues={'pm': '9 p.m.', 'wait': 'waiting', 'arr': 'arrested', 'bed': 'bed covers'},
   map={'keys': [[0, 1099, 847, 3.4], [6, 1099, 847, 3.9]], 'pins': [{'p': 'bicester', 'at': -2, 'label': 'Travelodge, Bicester', 'sub': 'room M15', 'labAt': -2}]},
   els=[Z('busted', at=['arr', -.1], sub='22 September 2022, 9 p.m. · his iPhone was under the bed covers', subAt=['bed', -.4])]),
 B('spoil', ['p9_20', 'p9_21'], gaps=[.35], post=.45, cues={'trial': 'trial', 'spoil': 'spoil', 'n15': '1.5', 'n2': '2 million'},
   els=[Z('zwho', name='Daniel Emerson', role="Take-Two's chief legal officer, giving evidence", at=['trial', -.1], quote='"...would spoil our marketing"', quoteAt=['spoil', -.3], qs=60, out=['n15', -.6]),
        Z('zlist', title="what the leak cost Take-Two, by its own evidence", at=['n15', -.3], items=[dict(text='legal and communications firms: over $1.5 million', at=['n15', -.1]), dict(text='outside vendors: over $2 million', at=['n2', -.2])], w=1150, s=44)]),
 B('jury', ['p9_22', 'p9_23'], gaps=[.35], post=.45, cues={'unfit': 'unfit', 'aug': 'August 2023', 'had': 'he had'},
   els=[Z('zwords', text='unfit to stand trial', at=['unfit', -.3], s=70, out=['aug', -.4]),
        Z('zdate', top='after a seven-week trial', text='August [[2023]]', at=['aug', -.2], s=120, sub='the jury found that he had done it', subAt=['had', -.2])]),
 B('hospital', ['p9_24', 'p9_25'], gaps=[.35], post=.6, cues={'dec': 'December', 'tri': 'tribunal', 'assess': 'assessment'},
   els=[CAP('reg_sentence', .05, 'The Register, 21 December 2023', w=1500, out=['assess', -.4], alt=None),
        Q('"...continued to express the intent to return to cybercrime as soon as possible."', 'a mental health assessment, quoted at his sentencing', at=['assess', -.3], s=56)]),
 B('fifteen', ['p9_26'], post=1.0, flat=True, cues={'fif': 'Fifteen months', 'show': 'show the game'},
   els=[ph('vi_trailer1', 0, b=.6, zoom=[1.02, 1.12])]),
 END(),
]

# ---------------------------------------------------------------- 10. Slipping
P10 = [
 CH(10, 'Slipping', 'Why does [[Grand Theft Auto VI]] keep [[slipping]]?', 'vi_leonida', b=.45, what='Grand Theft Auto VI'),
 B('set', ['p10_01', 'p10_02'], gaps=[.3], post=.45, cues={'dec': '5th of December', 'leak': 'leaked'},
   els=[Z('zdate', top='set for 9 a.m., New York', text='5 December [[2023]]', at=['dec', -.3], s=120, sub='it leaked the night before', subAt=['leak', -.2])]),
 B('post', ['p10_03'], post=.6, flat=True, cues={'early': 'early', 'post': 'post'},
   els=[Z('phone', at=['early', -.3], text='Our trailer has leaked so please watch the real thing on YouTube:', typeAt=['post', .1], date='4 December 2023', src='Rockstar Games on X, 4 December 2023', logo=LOGO)]),
 B('leonida', ['p10_04', 'p10_05'], gaps=[.3], post=.45, flat=True, cues={'leo': 'Leonida', 'vc': 'Vice City', 'year': '2025'},
   els=[ph('vi_leonida', 0, b=.9, zoom=[1.0, 1.08], label='Leonida', sub='"Vice City, USA."', labAt=['leo', -.2], out=['year', -.4]),
        CAP('gd_2025', ['year', -.3], 'Game Developer, 5 December 2023', w=1500, alt=Z('zdate', text='2025', at=['year', -.2], s=200))]),
 B('views', ['p10_06', 'p10_07'], gaps=[.35], post=.5, cues={'n': '90 million', 'gwr': 'Guinness'},
   els=[Z('cash', cur='', to=90421491, at=['n', -.6], dur=1.8, s=180, cap='YouTube views in 24 hours', capAt=.1, deltas=4, out=['gwr', -.4]),
        CAP('gwr_trailer', ['gwr', -.2], 'Guinness World Records, 6 December 2023', w=1500, alt=Q('most viewed YouTube video in 24 hours (non-music)', 'Guinness World Records', at=['gwr', -.1]))]),
 B('slip1', ['p10_08', 'p10_09', 'p10_10'], gaps=[.35, .35], post=.45, cues={'slip': 'slipped', 'may2': '2nd of May', 'may26': '26th of May', 'sorry': 'very sorry'},
   els=[ph('vi_leonida', 0, b=.5, zoom=[1.04, 1.0], out=['may2', -.4]),
        Z('mission', fail=True, at=['slip', -.15], sub='Grand Theft Auto VI, in 2025', out=['may2', -.4]),
        Z('zdate', top='2 May 2025: the new date', text='26 May [[2026]]', at=['may26', -.3], s=120, out=['sorry', -.5]),
        Q('"We are very sorry that this is later than you expected."', 'Rockstar Games, 2 May 2025', at=['sorry', -.3], s=62)]),
 B('trailer2', ['p10_11', 'p10_12'], gaps=[.3], post=2.2, cues={'four': 'Four days', 'n': '475', 'big': 'biggest'},
   els=[ph('vi_trailer2', 0, b=.55, zoom=[1.0, 1.06], out=['n', -.7]),
        Z('cash', cur='', to=475000000, at=['n', -.6], dur=1.6, s=170, cap="views across every platform (Rockstar's figure)", capAt=['n', -.6], sub='"the biggest video launch of all time"', subAt=['big', -.2], deltas=3, out=['E_p10_12', .1]),
        CAP('pcg_475', ['E_p10_12', .2], 'PC Gamer, 9 May 2025', w=1300, alt=None)]),
 B('slip2', ['p10_13', 'p10_14'], gaps=[.35], post=.5, cues={'nov': 'November 2025', 'n19': '19th of November', 'extra': 'extra months'},
   els=[CAP('engadget_nov', .05, 'Engadget, November 2025', w=1500, out=['n19', -.4], alt=None),
        Z('zdate', top='the new date', text='19 November [[2026]]', at=['n19', -.3], s=120, out=['extra', -.4]),
        Q('"These extra months will allow us to finish the game with the level of polish you have come to expect and deserve."', 'Rockstar Games, November 2025', at=['extra', -.3], s=52)]),
 B('fired', ['p10_15', 'p10_16'], gaps=[.35], post=.4, cues={'week': 'same week', 'oct': 'end of October', 'fired': 'fired'},
   els=[Z('zdate', text='late October [[2025]]', at=['oct', -.3], s=110, sub='Rockstar fires a group of its staff', subAt=['fired', -.1])]),
 B('union', ['p10_17', 'p10_18'], gaps=[.35], post=.45, cues={'iwgb': 'IWGB', 'n': '30', 'chat': 'union chat', 'braz': 'brazen'},
   els=[CAP('vgc_fired', .05, 'VGC, 6 November 2025', w=1500, out=['braz', -.5], alt=None),
        Q('"...a brazen act of illegal union busting"', 'the IWGB union', at=['braz', -.3], s=66)]),
 B('rsside', ['p10_19', 'p10_20', 'p10_21'], gaps=[.35, .35], post=.45, cues={'conf': 'confidential', 'noway': 'in no way', 'gross': 'gross misconduct'},
   els=[Q('"...distributing and discussing confidential information in a public forum"', 'Rockstar Games', at=['conf', -.5], s=56, out=['noway', -.5]),
        Q('"This was in no way related to people\'s right to join a union..."', 'Rockstar Games', at=['noway', -.3], s=56, out=['gross', -.5]),
        Q('"...for gross misconduct, and no other reason."', 'a Take-Two spokesperson', at=['gross', -.3], s=62)]),
 B('protest', ['p10_22', 'p10_23'], gaps=[.35], post=.5, cues={'nov': '6th of November', 'reg': 'The Register', 'game': 'game-related'},
   els=[CAP('reg_protest', .05, 'The Register, 6 November 2025', w=1500, out=['reg', -.4], alt=Z('zdate', text='6 November 2025', at=.2, sub="protest outside Take-Two's London offices", out=['reg', -.4])),
        Z('zwords', top='the union\'s side, from a source', text='the chat backed up and given to the union\'s barrister:\nnothing game-related in it', at=['reg', -.2], s=50)]),
 B('yearlater', ['p10_24'], post=1.0, flat=True, cues={'came': 'came out'},
   els=[ph('vi_launch', 0, b=.6, zoom=[1.02, 1.1])]),
 END(),
]

# ---------------------------------------------------------------- 11. Day One
P11 = [
 CH(11, 'Day One', 'How big is the [[biggest launch]] in history?', 'vi_launch', b=.45, what='Grand Theft Auto VI'),
 B('sale', ['p11_01', 'p11_02'], gaps=[.3], post=.45, cues={'thu': 'Thursday', 'nz': 'New Zealand'},
   els=[Z('zdate', top='Thursday', text='19 November [[2026]]', at=['thu', -.2], s=128, sub='on sale from midnight in New Zealand', subAt=['nz', -.2])]),
 B('pre', ['p11_03'], post=.4, cues={'n': '32.5'},
   els=[CAP('t2_units', .05, 'Take-Two Interactive, 20 November 2026', marks=[('units', ['n', -.1])], w=1300, alt=Z('znum', to=32.5, dec=1, unit='M', at=['n', -.3]))]),
 B('d1', ['p11_04', 'p11_05'], gaps=[.3], post=.5, cues={'day': 'day one', 'n': '3.79', 'rec': 'new record'},
   els=[Z('cash', to=3790000000, at=['day', .1], dur=2.2, s=170, cap='day one, worldwide retail sales (company estimate)', capAt=.1, deltas=4, out=['rec', -.4]),
        CAP('t2_record', ['rec', -.3], 'Take-Two Interactive, 20 November 2026', marks=[('rec', ['rec', 0])], w=1600, alt=None)]),
 B('meta', ['p11_06'], post=.4, cues={'n': '99'},
   els=[Z('znum', to=99, at=['n', -.3], dur=.9, s=300, sub='on Metacritic', subAt=['n', .4])]),
 B('samq', ['p11_07'], post=.5, cues={'sh': 'Sam Houser', 'grat': 'gratitude'},
   els=[WHO('Sam Houser', 'sam_mic', 'founder, Rockstar Games', at=['sh', -.3], quote='"It is with immense gratitude that we enter a new chapter of Rockstar Games..."', quoteAt=['grat', -.6], qs=46, pw=380, ph=480)]),
 B('stats11', ['p11_08', 'p11_09'], gaps=[.35], post=.6, flat=True, cues={'series': 'as a series', 'n480': '480', 'rdr': 'Red Dead'},
   els=[Z('stats', at=['series', -.4], title='Rockstar Games, November 2026 · copies sold', rows=[dict(label='Grand Theft Auto, all games', value='nearly 480 million', at=['n480', -.2]),
        dict(label='Grand Theft Auto V', value='nearly 235 million', at=['n480', .9]), dict(label='Red Dead Redemption, all games', value='nearly 118 million', at=['rdr', 0]),
        dict(label='Grand Theft Auto VI, before launch', value='32.5 million', at=['rdr', 1.0])], src='Take-Two Interactive, 20 November 2026')]),
 B('reprise', ['p11_10', 'p11_11'], gaps=[.35], post=.45, flat=True, cues={'dun': 'Dundee', 'pol': 'policeman', 'turn': 'turned it around'},
   els=[Z('chase', at=.05, flipAt=['turn', .1], full=True)]),
 B('notor', ['p11_12', 'p11_13'], gaps=[.3], post=.45, cues={'pub': 'publicist', 'lab': 'label', 'huge': 'huge'},
   els=[WHO('Max Clifford', 'clifford', 'the publicist', at=['pub', -.4], pw=340, ph=430, out=['lab', -.4]),
        ph('rstar_art', ['lab', -.3], b=.85, zoom=[1.0, 1.06], label='Rockstar Games', sub='New York', labAt=['lab', 0])]),
 B('along', ['p11_14'], post=.5, cues={'hid': 'hidden scenes', 'host': 'hostile takeover', 'hund': '100-hour', 'law': 'lawsuit', 'stol': 'stolen game', 'two': 'two delays', 'union': 'union'},
   els=[Z('zlist', title='along the way', at=['hid', -.4], items=[dict(text='hidden scenes on a disc', at=['hid', -.1]), dict(text='a hostile takeover', at=['host', -.1]), dict(text='100-hour weeks', at=['hund', -.1]), dict(text='a lawsuit', at=['law', -.1]),
        dict(text='a stolen game', at=['stol', -.1]), dict(text='two delays', at=['two', -.1]), dict(text='a fight with a union', at=['union', -.2])], w=900, s=40)]),
 B('biggest', ['p11_15'], post=.8, flat=True, cues={'count': "count", 'big': 'biggest launch'},
   els=[ph('vi_poster', 0, b=.6, zoom=[1.0, 1.08]), Z('mission', at=['big', -.2], sub="the biggest launch in entertainment history, by Take-Two's count")]),
 B('criminal', ['p11_16'], pre=.3, post=2.2, flat=True, cues={'thirty': 'thirty years', 'play': 'You play'},
   els=[Z('chase', at=.05, flipAt=['play', -.3], full=True)]),
 END(),
]

# ---------------------------------------------------------------- 12. Outro
P12 = [
 B('outro', ['out01', 'out02'], pre=.6, gaps=[.6], post=2.5, enter='fade', flat=True, cues={'tm': 'Tycoon Media', 'sub': 'subscribe', 'next': 'next'},
   els=[Z('stars', at=['tm', .1], n=5, size=84, gap=26, dy=-250),
        Z('zwords', text='Tycoon Media', at=['tm', -.3], s=104, by='subscribe, and tell me which company to break down next', byAt=['sub', -.2])]),
 S('end', hold=1.5, enter='fade', comp='rs_black'),
]

PARTS_REST = {2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9, 10: P10, 11: P11, 12: P12}

def polish(scenes, built):
    """Second pass, with the real cue times of the first build (built = that build's JSON): every element's at/out becomes seconds and
    1. an element that arrives while another is still fading out makes the other leave 0.45 s earlier;
    2. a scene that would open on an empty stage (nothing for 0.9 s, no map, no photo behind, not a fade from black) brings its first
       element in at 0.25 s (a counter rolls longer so it still lands on its word);
    3. an empty stretch of more than 0.9 s in the middle keeps the previous element on screen until the next one comes;
    4. the last element stays to the end instead of leaving early.
    The sounds are worked out again from the new times."""
    for sc, b in zip(scenes, built['scenes']):
        if sc.get('comp') != 't' or b['name'] != sc['name']: continue
        P = sc['props']; els = P.get('els', []); c = b['cues']; dur = b['dur']
        def res(v, d):
            if v is None: return d
            if isinstance(v, (int, float)): return max(0., float(v))
            if isinstance(v, str): return c.get(v, d)
            return max(0., c.get(v[0], d) + float(v[1]))
        for e in els: e['_a'] = res(e.get('at'), 0.); e['_o'] = res(e.get('out'), None) if e.get('out') is not None else None
        con = sorted([e for e in els if e['k'] != 'zveil'], key=lambda e: e['_a'])
        for e in con:                                                                                        # 1
            if e['_o'] is None: continue
            for n in con:
                if n is not e and n['_a'] >= e['_a'] and e['_o'] - .05 <= n['_a'] < e['_o'] + .45 and n['_a'] - .45 > e['_a'] + .6: e['_o'] = n['_a'] - .45
        if con and not (P.get('map') or P.get('bg')) and b.get('enter') != 'fade' and con[0]['_a'] > .9:   # 2
            e = con[0]; old = e['_a']; e['_a'] = .25
            if e['k'] in ('cash', 'znum') and e.get('to') is not None: e['dur'] = round(min(4.0, e.get('dur', 2.2 if e['k'] == 'cash' else 1.2) + old - .25), 2)
        last = None; lend = 0.
        for e in con:                                                                                        # 3
            if last is not None and last['_o'] is not None and e['_a'] - lend > .9: last['_o'] = e['_a'] - .45; lend = last['_o'] + .35
            end = e['_o'] + .35 if e['_o'] is not None else dur
            if end >= lend: last, lend = e, end
        if last is not None and last['_o'] is not None and dur - lend > .9: last['_o'] = None              # 4
        for e in els:
            e['at'] = round(e.pop('_a'), 3); o = e.pop('_o')
            if o is None: e.pop('out', None)
            else: e['out'] = round(o, 3)
        sc['snd'] = auto_snd(els, P.get('map'))
