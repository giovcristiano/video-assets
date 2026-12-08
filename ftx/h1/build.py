"""The FTX film, as scene specs (the grammar of the earlier films: h1/bk.py, rm/src/rst.jsx, ed.jsx, oad.jsx) plus FTX's own devices (rm/src/ftd.jsx):
ticker, sheet, wd (withdrawals), post, chat, bars, pipe (where the money went), liq (the liquidation line), cal, mark.
Real material: the Justice Department's two press releases (captures, h1/caps_spec.json), headlines; place photographs (h1/photos.json).
No photographs of people, no FTX logo (no official open file): names in type. Posts are set in an original card with the text as the sources give it.
  H1_VOICE=vincent python3 h1/build.py 1 2 ... 10"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
from bk import _shift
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

NEV = 9999
def CAL(lit, evs=None, month='November 2022', at=.2, **kw):
    """the nine days as tiles: `lit` = {day number: time it lights}; the rest stay dark"""
    days = [('Wed', 2), ('Thu', 3), ('Fri', 4), ('Sat', 5), ('Sun', 6), ('Mon', 7), ('Tue', 8), ('Wed', 9), ('Thu', 10), ('Fri', 11)]; evs = evs or {}
    return Z('cal', month=month, at=at, items=[dict(d=d, n=str(n), ev=evs.get(n, ''), at=lit.get(n, NEV), **({'tone': 'red'} if n == 11 and 11 in lit else {})) for d, n in days], **kw)
def QW(text, name, role, photo, at, pos='50% 22%', note='', s=56, qs=46, **kw):
    """a quote with the speaker's photograph beside it"""
    return Z('zwho', name=name, role=role, photo=photo, pw=360, ph=440, pos=pos, note=note, at=at, s=s, tw=1000, quote=text, quoteAt=_shift(at, .5), qs=qs, **kw)
SBF = dict(who='Sam Bankman-Fried', role='chief executive, FTX', init='SB', photo='fx_sbf', pos='45% 30%')

P1 = [
 # ---- cold open
 B('co1', ['co01', 'co02'], pre=.6, enter='fade', gaps=[.4], cues={'d': '11th', 'b': ('co02', 'bankruptcy')}, bg=BGP('nyc_skyline', b=.26, zoom=[1.12, 1.0]),
   els=[Z('zdate', top='Friday', text='11 November 2022', at=['d', -.4], s=150, out=['b', -1.6]),
        OBJ('Court filing', 'FTX: Chapter 11 bankruptcy', [('Filed', '11 November 2022', ['b', -.6]), ('Court', 'U.S. Bankruptcy Court, Delaware', ['b', .1])], at=['b', -1.3], icon='scale')]),
 B('co2', ['co03', 'co04'], gaps=[.4], cues={'v': '$32 billion', 'a': ('co04', '29'), 'f': ('co04', '$22 billion')},
   els=[Z('znum', to=32, pre='$', unit='B', at=['v', -.8], dur=1.0, s=300, sub='what investors valued FTX at, January 2022', subAt=['v', .3], out=['a', -.9]),
        Z('zwho', name='Sam Bankman-Fried', top='Founder, aged 29', role='fortune, according to Forbes: [[more than $22 billion]]', roleAt=['f', -.3], photo='fx_sbf', pw=420, ph=440, pos='45% 30%', note='2021 · Cointelegraph, CC BY 3.0', at=['a', -.7], s=76)]),
 B('co3', ['co05', 'co06'], gaps=[.6], post=.7, cues={'f': 'FTX is fine', 'n': ('co06', 'not fine')}, flat=True,
   els=[Z('post', **SBF, date='7 November 2022', at=['f', -1.6], lines=[dict(text='FTX is fine. Assets are fine.', at=['f', -.2], s=76)], src='public post, as reported by AP and Blockworks', **{'del': ['n', -.1]})]),
 B('co4', ['co07', 'co08'], gaps=[.4], cues={'j': 'John Ray', 'e': 'Enron', 'n': ('co08', 'Never')},
   els=[Z('zwho', name='John J. Ray III', top='New chief executive', role='helped guide Enron through its bankruptcy', roleAt=['e', -.2], photo='fx_ray', pw=440, ph=500, pos='45% 25%', note='House hearing, December 2022 · U.S. House of Representatives', at=['j', -.5], s=80, out=['n', -.8]),
        Q('"Never in my career have I seen such a complete failure of corporate controls..."', 'John J. Ray III, declaration to the bankruptcy court, 17 November 2022', at=['n', -.5], s=66)]),
 B('co5', ['co09'], post=.7, cues={'e': '$8 billion'},
   els=[Z('znum', to=8, pre='$', unit='B', at=['e', -.8], dur=1.1, s=320, sub='of customer money, missing', subAt=['e', .4])]),
 B('co6', ['co10', 'co11'], pre=.3, gaps=[.5], post=.8, cues={'x': 'FTX', 'b': ('co11', 'built'), 'n': ('co11', 'nine days'), 'm': ('co11', 'money')}, flat=True,
   els=[Z('mark', at=['x', -.9], sub='the story', out=['b', -.7]),
        Z('zlist', at=['b', -.5], w=1000, items=[dict(text='how it was built', at=['b', -.2]), dict(text='how it fell apart in nine days', at=['n', -.6]), dict(text='where the money went', at=['m', -.6])])]),
 CH(1, 'The Trader', 'Who was [[Sam Bankman-Fried]]?', 'wallst', b=.5, what='Wall Street, New York'),
 B('p1a', ['p1_01', 'p1_02'], gaps=[.4], cues={'y': '2014', 'j': 'Jane Street', 't': ('p1_02', 'Three years')}, bg=BGP('wallst', b=.22, zoom=[1.06, 1.14]),
   els=[Z('zdate', text='2014', at=['y', -.3], s=170, out=['j', -.5]),
        OBJ('First job', 'Jane Street', [('What it is', 'a Wall Street trading firm', ['j', .5]), ('He stayed', 'three years', ['t', -.2])], at=['j', -.4], icon='building')]),
 B('p1b', ['p1_03', 'p1_04', 'p1_05'], gaps=[.35, .35], cues={'y': '2017', 'g': 'Gary Wang', 'a': ('p1_04', 'Alameda'), 'f': ('p1_05', 'fund')},
   els=[Z('graph', at=['y', -.4], nodes=[N('s', 'Sam Bankman-Fried', 960, 340, ['y', -.4], init='SB', photo='fx_sbf', pos='45% 30%', sub='with Gary Wang, a software engineer from Google'),
          N('a', 'Alameda Research', 960, 760, ['a', -.3], tone='gold', big=True, sub='a crypto trading fund, 2017')],
          edges=[E('s', 'a', ['a', .1])])]),
 B('p1c', ['p1_06', 'p1_07', 'p1_08'], gaps=[.4, .35], cues={'s': 'somewhere', 'm': ('p1_07', 'May 2019'), 'x': ('p1_08', 'FTX')},
   els=[Z('pipe', nodes=[dict(id='a', label='Alameda Research', sub='trading firm', x=560, y=540, at=.1, tone='gold'), dict(id='q', label='?', sub='somewhere to trade', x=1360, y=540, at=['s', -.3], w=300, s=60)],
          links=[dict(a='a', b='q', at=['s', .2], dash=True, tone='dim')], out=['m', -.6]),
        Z('zdate', text='May 2019', at=['m', -.4], s=150, out=['x', -.7]),
        Z('mark', at=['x', -.5], sub='an exchange, founded by Bankman-Fried and Wang')]),
 B('p1d', ['p1_09', 'p1_10'], gaps=[.45], post=.8, cues={'o': 'one man', 'e': 'exchange', 't': 'trading firm', 'c': ('p1_10', 'close')},
   els=[Z('pipe', nodes=[dict(id='s', label='Sam Bankman-Fried', sub='behind both', x=960, y=250, at=['o', -.3], w=420), dict(id='x', label='FTX', sub="the exchange: customers' money", x=520, y=700, at=['e', -.3], tone='blue', w=460),
          dict(id='a', label='Alameda Research', sub='the trading firm', x=1400, y=700, at=['t', -.3], tone='gold', w=420)],
          links=[dict(a='s', b='x', at=['e', .1], tone='dim'), dict(a='s', b='a', at=['t', .1], tone='dim'), dict(a='x', b='a', at=['c', -.6], dash=True, tone='red', label='how close?')])]),
 END(),
]

P2 = [
 CH(2, 'The Exchange', 'How does an exchange get to [[$32 billion]] in three years?', None),
 B('p2a', ['p2_01', 'p2_02', 'p2_03'], gaps=[.35, .5], cues={'b': 'buy', 't': ('p2_02', 'token'), 'r': ('p2_03', 'Remember')},
   els=[OBJ('Exchange', 'FTX', [('What people did there', 'buy, sell and bet on cryptocurrencies', ['b', -.2]), ('Its own token', 'FTT', ['t', .3], dict(tone='blue', mono=True))], at=.2, icon='coin',
            chip=dict(text='remember this one', tone='gold', at=['r', -.1]))]),
 B('p2b', ['p2_04', 'p2_05'], gaps=[.4], cues={'h': 'Hong Kong', 'b': 'Bahamas', 'm': ('p2_05', 'money')},
   els=[Z('pipe', nodes=[dict(id='h', label='Hong Kong', sub='where Alameda was based', x=520, y=540, at=['h', -.3], w=420), dict(id='b', label='The Bahamas', sub="FTX's new home", x=1400, y=540, at=['b', -.4], tone='blue', w=420)],
          links=[dict(a='h', b='b', at=['b', -.1], tone='blue', bend=-120)])]),
 B('p2c', ['p2_06', 'p2_07', 'p2_08', 'p2_08b'], gaps=[.35, .35, .4], cues={'a': '$18 billion', 'b': ('p2_07', '$25 billion'), 'c': ('p2_08', '$32 billion'), 'u': ('p2_08b', '$8 billion')},
   els=[Z('spark', at=['a', -1.6], title='what investors said FTX was worth', w=1300, pts=[dict(x='Jul 2021', v=18, s='$18B', at=['a', -.2]), dict(x='Oct 2021', v=25, s='$25B', at=['b', -.1]), dict(x='Jan 2022', v=32, s='$32B', at=['c', -.1])],
          note='funding rounds, as reported by Reuters'),
        W('and FTX US, separately: [[$8 billion]]', at=['u', -.9], s=50, dy=440)]),
 B('p2d', ['p2_09'], cues={'f': '$14 billion'},
   els=[Z('znum', to=14, pre='$', unit='B', at=['f', -.7], dur=1.0, s=300, sub='traded on FTX on an average day (CNBC, January 2022)', subAt=['f', .4])]),
 B('p2e', ['p2_10', 'p2_11'], gaps=[.4], cues={'f': 'falling', 'w': ('p2_11', 'winter')},
   els=[W('crypto prices: [[already falling]]', at=['f', -.9], s=80, out=['w', -1.9]),
        Q('"I think we\'re not entering a long term crypto winter."', 'Sam Bankman-Fried, to CNBC, January 2022', at=['w', -1.6], s=70)]),
 B('p2f', ['p2_12', 'p2_12b'], gaps=[.4], cues={'a': '$1.8 billion', 'b': ('p2_12b', '$1.1 billion')},
   els=[Z('bars', title='raised from investors (SEC)', at=.2, max=2.0, items=[dict(label='in all', v=1.8, s='more than $1.8B', at=['a', -.5]), dict(label='from about 90 U.S. investors', v=1.1, s='about $1.1B', tone='gold', at=['b', -.5])])]),
 B('p2g', ['p2_13', 'p2_14'], gaps=[.45], post=.8, cues={'s': 'shown', 'v': ('p2_14', 'veneer')},
   els=[W('what investors were shown:\n[[fast-growing, well-run]]', at=['s', -.3], s=72, out=['v', -2.6]),
        Q('"...that veneer wasn\'t just thin, it was fraudulent"', 'Gurbir Grewal, SEC enforcement director, 13 December 2022', at=['v', -2.2], s=70)]),
 END(),
]

P3 = [
 CH(3, 'The Brand', 'How do you make people [[trust]] a crypto exchange?', None),
 B('p3a', ['p3_01', 'p3_02'], gaps=[.45], cues={'t': 'Trust', 'b': ('p3_02', 'bought')},
   els=[W('money is one thing.\n[[trust]] is another', at=['t', -.9], s=84, out=['b', -.5]), W('so FTX [[bought it]]', at=['b', -.3], s=96)]),
 B('p3b', ['p3_03', 'p3_04', 'p3_05'], gaps=[.35, .35], cues={'m': 'Mercedes', 'a': ('p3_04', 'arena'), 'd': ('p3_04', '$135 million'), 's': ('p3_05', 'Super Bowl')}, bg=BGP('fx_mercedes', b=.36, zoom=[1.03, 1.1], out=['a', -.6]),
   els=[Z('zlist', title='where the FTX name went', at=['m', -.6], w=1350, items=[dict(text='the Mercedes Formula 1 cars', at=['m', -.2]), dict(text="the Miami Heat's arena: 19 years, $135 million", at=['d', -.9]),
          dict(text='a Super Bowl commercial with Larry David, February 2022', at=['s', -.6])])]),
 B('p3c', ['p3_06'], cues={'p': '$40 million'},
   els=[Z('znum', to=40, pre='$', unit='M', at=['p', -.6], dur=.9, s=300, sub='the waterfront penthouse in the Bahamas that served as its base (Fortune)', subAt=['p', .4])]),
 B('p3d', ['p3_07', 'p3_08', 'p3_08b'], gaps=[.4, .4], cues={'r': 'rescuer', 'b': ('p3_08', 'BlockFi'), 'm': ('p3_08', '$240 million'), 'v': ('p3_08b', 'Voyager'), 'l': ('p3_08b', 'low-ball')},
   els=[Z('pipe', nodes=[dict(id='x', label='FTX', sub='the rescuer, 2022', x=960, y=300, at=['r', -.6], tone='blue', w=380), dict(id='b', label='BlockFi', sub='lender', x=520, y=760, at=['b', -.3], w=360),
          dict(id='v', label='Voyager', sub='lender', x=1400, y=760, at=['v', -.3], w=360)],
          links=[dict(a='x', b='b', at=['m', -.8], tone='green', label='option to buy: up to $240M'), dict(a='x', b='v', at=['l', -.5], dash=True, tone='dim', label='"a low-ball bid"')])]),
 B('p3e', ['p3_08c', 'p3_08d'], gaps=[.45], cues={'w': 'warning', 'a': ('p3_08d', 'August'), 'f': ('p3_08d', 'false'), 'g': ('p3_08d', 'government-insured')},
   els=[OBJ("A U.S. bank regulator's order", 'August 2022', [('FTX was told to stop', '"false and misleading" claims', ['f', -.3], dict(tone='red')), ('About', 'its funds being government-insured', ['g', -.5])], at=['w', -.4], icon='shield',
            chip=dict(text='warning sign', tone='gold', at=['w', .2]))]),
 B('p3f', ['p3_09', 'p3_10'], gaps=[.5], post=.8, cues={'s': 'safe pair', 'i': ('p3_10', 'Inside')},
   els=[W('to the outside world:\n[[the safe pair of hands]]', at=['s', -.8], s=76, out=['i', -.4]), W('inside: [[something else]]', at=['i', -.2], s=96)]),
 END(),
]

P4 = [
 CH(4, 'The Back Door', "Where did the [[customers' money]] go?", None),
 B('p4a', ['p4_01'], cues={'c': 'Customers', 'x': 'FTX'},
   els=[Z('pipe', nodes=[dict(id='c', label='Customers', sub='deposits', x=480, y=540, at=['c', -.3], w=380), dict(id='x', label='FTX', sub='the exchange', x=1440, y=540, at=['x', -.4], tone='blue', w=380)],
          links=[dict(a='c', b='x', at=['x', -.1], tone='green', label='money to trade with')])]),
 B('p4b', ['p4_02'], cues={'m': 'misappropriated'},
   els=[CAP('doj_sent_para', .15, 'justice.gov, 28 March 2024', marks=[('m', ['m', -.2])], w=1560,
            alt=Q('"...misappropriated billions of dollars of customer funds deposited with FTX"', "U.S. Attorney's Office, 28 March 2024", at=['m', -.6]))]),
 B('p4c', ['p4_03', 'p4_04'], gaps=[.4], cues={'a': 'Alameda', 'l': ('p4_04', 'line of credit'), 'f': ('p4_04', 'funded')},
   els=[Z('pipe', nodes=[dict(id='c', label='Customers', sub='deposits', x=360, y=330, at=.1, w=340), dict(id='x', label='FTX', sub='the exchange', x=960, y=330, at=.1, tone='blue', w=340),
          dict(id='a', label='Alameda Research', sub='the trading firm', x=1500, y=760, at=['a', -.4], tone='gold', w=420)],
          links=[dict(a='c', b='x', at=.2, tone='green'), dict(a='x', b='a', at=['a', -.1], tone='red', bend=120, label='the back door', ly=20)]),
        W('a virtually unlimited [[line of credit]]\nfunded by FTX\'s customers (the SEC\'s allegation)', at=['l', -.9], s=44, dy=-350)]),
 B('p4d', ['p4_05', 'p4_06', 'p4_07'], gaps=[.4, .4], cues={'p': 'privilege', 'b': ('p4_06', 'went bad'), 's': ('p4_06', 'sold out'), 'e': ('p4_07', 'exemption')},
   els=[Z('liq', at=['p', -.3], fall=['b', -.9], hit=['s', -.1], **{'pass': ['e', -1.9]},
          src='John Ray: "the secret exemption of Alameda from certain aspects of FTX.com\'s auto-liquidation protocol"')]),
 B('p4e', ['p4_08'], cues={'v': 'venture', 'r': 'real estate', 'p': 'political'},
   els=[Z('pipe', nodes=[dict(id='a', label="customers' money", sub="the SEC's allegation", x=420, y=540, at=.1, tone='red', w=420), dict(id='v', label='venture investments', x=1420, y=250, at=['v', -.3], w=460),
          dict(id='r', label='lavish real estate', x=1420, y=540, at=['r', -.3], w=460), dict(id='p', label='political donations', x=1420, y=830, at=['p', -.3], w=460)],
          links=[dict(a='a', b='v', at=['v', -.1], tone='red'), dict(a='a', b='r', at=['r', -.1], tone='red'), dict(a='a', b='p', at=['p', -.1], tone='red')])]),
 B('p4f', ['p4_09', 'p4_10', 'p4_11', 'p4_12'], gaps=[.35, .4, .35], cues={'c': 'Caroline', 's': ('p4_11', 'systems'), 'd': ('p4_12', 'directed')},
   els=[OBJ('Witness', 'Caroline Ellison', [('Role', 'chief executive, Alameda Research', ['c', .5]), ('In court', 'pleaded guilty, testified for the prosecution', ['c', 1.4])], at=['c', -.4], icon='scale', out=['s', -1.6]),
        Q('"He was the one who set up the systems that allowed Alameda to take the money..."', 'Caroline Ellison, testimony, October 2023 (NPR)', at=['s', -1.3], s=62, out=['d', -1.5]),
        Q('"...and he was the one who directed us to take customer money to repay our loans."', 'Caroline Ellison, testimony, October 2023 (NPR)', at=['d', -1.2], s=62)]),
 B('p4g', ['p4_13', 'p4_14'], gaps=[.45], cues={'l': 'lender', 's': 'seven', 'd': ('p4_14', 'dread')},
   els=[Z('cal', month="one lender asks for Alameda's balance sheet", at=['l', -.5], w=1500, items=[dict(d='version', n=str(i + 1), ev='', at=['s', -.5 + .16 * i]) for i in range(7)], out=['d', -1.5]),
        Q('"I was in a state of dread."', 'Caroline Ellison, testimony (NPR)', at=['d', -1.2], s=84)]),
 B('p4h', ['p4_15', 'p4_16'], gaps=[.6], post=.9, cues={'n': 'nobody', 's': ('p4_16', 'somebody')},
   els=[W('three years.\n[[nobody outside saw the balance sheet]]', at=['n', -.9], s=70, out=['s', -.5]), W('then [[somebody did]]', at=['s', -.3], s=100)]),
 END(),
]

P5 = [
 CH(5, 'Nine Days', 'How fast can [[$32 billion]] disappear?', None),
 B('p5a', ['p5_01', 'p5_02'], gaps=[.4], cues={'d': '2nd', 'c': ('p5_02', 'CoinDesk')},
   els=[CAL({2: ['d', -.3]}, {2: 'a report'}, at=.2, out=['c', -.5]),
        OBJ('News report', 'CoinDesk, 2 November 2022', [('Based on', 'a private document it had reviewed', ['c', 1.2]), ('About', "Alameda Research's balance sheet", ['c', 2.0])], at=['c', -.3], icon='doc')]),
 B('p5b', ['p5_03', 'p5_04', 'p5_05', 'p5_06'], gaps=[.35, .35, .45], cues={'t': '$14.6 billion', 'f': ('p5_04', 'FTT'), 's': ('p5_05', '$6 billion'), 'r': ('p5_06', 'rested')},
   els=[Z('sheet', title='Alameda Research: assets, 30 June 2022', total=dict(v=14.6, s='$14.6B'), at=['t', -1.2], rest='everything else',
          parts=[dict(label='unlocked FTT', v=3.66, s='$3.66B', tone='blue', at=['f', -.2]), dict(label='FTT collateral', v=2.16, s='$2.16B', tone='gold', at=['s', -.6])],
          note='as reported by CoinDesk. FTT: the token issued by FTX, its sister company')]),
 B('p5c', ['p5_07', 'p5_08', 'p5_09'], gaps=[.4, .4], cues={'d': '6th', 'z': ('p5_08', 'Changpeng'), 'l': ('p5_09', 'liquidate')},
   els=[CAL({2: 0, 3: 0, 4: 0, 5: 0, 6: ['d', -.3]}, {2: 'a report', 6: 'Binance'}, at=.05, out=['z', -.5]),
        Z('post', who='Changpeng Zhao', role='chief executive, Binance', init='CZ', photo='fx_cz', pos='50% 22%', date='6 November 2022', at=['z', -.3], lines=[dict(text='"...we have decided to liquidate any remaining FTT on our books."', at=['l', -2.4], s=52)],
          src='public post, as reported by Quartz and Blockworks')]),
 B('p5d', ['p5_10', 'p5_10b', 'p5_10c'], gaps=[.35, .4], cues={'m': '23 million', 'i': ('p5_10b', 'investor'), 'o': ('p5_10c', '$22'), 'n': ('p5_10c', 'declined')},
   els=[Z('znum', to=23, unit='M', at=['m', -.6], dur=.9, s=280, sub='FTT tokens held by Binance (Quartz)', subAt=['m', .4], out=['i', -1.2]),
        Z('pipe', nodes=[dict(id='b', label='Binance', sub='once an investor in FTX', x=480, y=420, at=['i', -.9], w=420), dict(id='x', label='FTX', sub='paid it out partly in FTT', x=1440, y=420, at=['i', -.2], tone='blue', w=420)],
          links=[dict(a='x', b='b', at=['i', .4], tone='blue', label='FTT', bend=-110)], out=['o', -1.3]),
        OBJ('Offer', 'Alameda, to Binance', [('Price', '$22 a token', ['o', -.2], dict(mono=True)), ('Answer', 'declined', ['n', -.2], dict(tone='red'))], at=['o', -1.0], icon='coin')]),
 B('p5e', ['p5_11', 'p5_12'], gaps=[.5], cues={'p': 'pulling', 'd': ('p5_12', '7th')},
   els=[W('customers start [[pulling their money out]]', at=['p', -.6], s=70, out=['d', -.6]),
        CAL({2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: ['d', -.2]}, {2: 'a report', 6: 'Binance', 7: 'the answer'}, at=['d', -.5])]),
 B('p5f', ['p5_13', 'p5_14', 'p5_15', 'p5_16'], gaps=[.35, .35, .5], post=.6, cues={'a': 'FTX is fine', 'b': ('p5_14', 'enough'), 'c': ('p5_15', 'invest'), 'x': ('p5_16', 'deleted')}, flat=True,
   els=[Z('post', **SBF, date='7 November 2022', at=.1, lines=[dict(text='FTX is fine. Assets are fine.', at=['a', -.1], s=58), dict(text='FTX has enough to cover all client holdings.', at=['b', -.4], s=50),
          dict(text="We don't invest in client assets...", at=['c', -.5], s=50)], src='public posts, as reported by Quartz and Blockworks', **{'del': ['x', -.2]})]),
 B('p5g', ['p5_17', 'p5_18'], gaps=[.45], post=.7, cues={'h': '72 hours', 'p': ('p5_18', 'paused')},
   els=[Z('wd', to=6, at=.15, dur=2.8, label='withdrawn in 72 hours', src='Blockworks', pause=['p', -.1])]),
 B('p5h', ['p5_19', 'p5_20'], gaps=[.45], cues={'b': 'Binance', 'l': 'letter of intent', 'h': ('p5_20', 'best of hands')},
   els=[Z('pipe', nodes=[dict(id='b', label='Binance', sub='non-binding', x=420, y=540, at=['b', -.3], tone='gold', w=380), dict(id='x', label='FTX', sub='8 November 2022', x=1500, y=540, at=.1, tone='blue', w=380)],
          links=[dict(a='b', b='x', at=['l', -.4], tone='gold', label='letter of intent to buy')], out=['h', -1.6]),
        Z('post', **SBF, date='8 November 2022', at=['h', -1.3], lines=[dict(text='"We are in the best of hands."', at=['h', -.9], s=64)], src='public post, as reported by Quartz')]),
 B('p5i', ['p5_21'], post=.7, cues={'s': '$17', 'l': '$4.23'},
   els=[Z('ticker', pair='FTT / USD', at=.15, w=1400, h=440, pts=[dict(v=17, at=.4, s0='nearly $17', x='start of 8 November'), dict(v=4.23, at=['l', .2], s='$4.23', x='low of the day')], src='CoinGecko, via Blockworks')]),
 B('p5j', ['p5_22', 'p5_23', 'p5_24'], gaps=[.4, .4], cues={'d': '9th', 'w': 'walked away', 'm': ('p5_23', 'mishandled'), 'b': ('p5_24', 'beyond')},
   els=[Z('pipe', nodes=[dict(id='b', label='Binance', x=480, y=540, at=.1, tone='gold', w=380), dict(id='x', label='FTX', sub='9 November 2022', x=1440, y=540, at=.1, tone='blue', w=380)],
          links=[dict(a='b', b='x', at=.1, tone='gold', label='letter of intent', until=['w', -.2])], out=['m', -2.0]),
        Q('"...the latest news reports regarding mishandled customer funds"', 'Binance, 9 November 2022', at=['m', -1.7], s=62, out=['b', -1.2]),
        Q('"The issues are beyond our control or ability to help."', 'Binance, 9 November 2022', at=['b', -.9], s=66)]),
 B('p5k', ['p5_25', 'p5_26'], gaps=[.45], cues={'d': '10th', 'r': '$9.4 billion', 's': ('p5_26', 'failed')},
   els=[Z('znum', to=9.4, dec=1, pre='$', unit='B', at=['r', -.8], dur=1.0, s=280, sub='the rescue he was looking for, as reported by Reuters', subAt=['r', .3], out=['s', -1.4]),
        Z('post', **SBF, date='10 November 2022', at=['s', -1.1], lines=[dict(text='"I clearly failed in that. I\'m sorry."', at=['s', -.7], s=64)], src='public post, as reported by Blockworks')]),
 B('p5l', ['p5_27', 'p5_28', 'p5_29', 'p5_30'], gaps=[.4, .4, .6], post=1.0, cues={'d': '11th', 'f': ('p5_28', 'FTX'), 'a': ('p5_28', 'Alameda'), 'n': ('p5_28', '130'), 'r': ('p5_29', 'resigned'), 'e': ('p5_30', 'nine days')},
   els=[OBJ('Chapter 11 bankruptcy', '11 November 2022', [('Filed by', 'FTX', ['f', -.1]), ('And', 'Alameda Research', ['a', -.1]), ('And', 'about 130 affiliated companies', ['n', -.2]), ('Chief executive', 'resigned', ['r', -.2], dict(tone='red'))], at=['d', -.5], icon='scale', out=['e', -1.9]),
        CAL({2: ['e', -1.6], 3: ['e', -1.45], 4: ['e', -1.3], 5: ['e', -1.15], 6: ['e', -1.0], 7: ['e', -.85], 8: ['e', -.7], 9: ['e', -.55], 10: ['e', -.4], 11: ['e', -.2]},
            {2: 'a report', 6: 'Binance sells', 7: '"fine"', 8: 'paused', 9: 'Binance walks', 10: '"sorry"', 11: 'bankrupt'}, at=['e', -1.8])]),
 END(),
]

P6 = [
 CH(6, 'The Cleanup', 'What was left [[inside]] FTX?', None),
 B('p6a', ['p6_01', 'p6_02', 'p6_03'], gaps=[.4, .45], cues={'j': 'John Ray', 'y': '40 years', 's': ('p6_02', 'Six days'), 'n': ('p6_03', 'Never')},
   els=[Z('zwho', name='John J. Ray III', top='New chief executive', role='about 40 years with failed companies', roleAt=['y', -.2], photo='fx_ray', pw=440, ph=500, pos='45% 25%', note='House hearing, December 2022 · U.S. House of Representatives', at=['j', -.4], s=80, out=['n', -.8]),
        Q('"Never in my career have I seen such a complete failure of corporate controls..."', 'John J. Ray III, declaration to the bankruptcy court', at=['n', -.5], s=66)]),
 B('p6b', ['p6_04'], cues={'v': '$32 billion', 'n': 'no accounting'},
   els=[OBJ('Company', 'FTX', [('Once valued at', '$32 billion', ['v', -.3]), ('Accounting department', 'none', ['n', -.1], dict(tone='red'))], at=.15, icon='building')]),
 B('p6c', ['p6_05', 'p6_06'], gaps=[.4], post=.6, cues={'c': 'chat', 'e': ('p6_06', 'emojis')},
   els=[Z('chat', title='payments', at=['c', -.9], rows=[dict(text='payment request', at=['c', -.3], ok=['c', .9], emoji='thumb'), dict(text='payment request', at=['c', 1.5], ok=['e', -1.6]), dict(text='payment request', at=['e', -.9], ok=['e', -.1], emoji='thumb')],
          cap='an illustration. John Ray: "...approved disbursements by responding with personalized emojis"')]),
 B('p6d', ['p6_07', 'p6_08'], gaps=[.45], cues={'h': 'homes', 'f': ('p6_08', 'fraction')},
   els=[Q('"...to purchase homes and other personal items for employees and advisors"', 'John J. Ray III, on what company money had been used for', at=['h', -1.3], s=62, out=['f', -2.2]),
        Q('"The Debtors have located and secured only a fraction of the digital assets..."', 'John J. Ray III, declaration to the bankruptcy court', at=['f', -1.9], s=62)]),
 B('p6e', ['p6_08b', 'p6_08c'], gaps=[.45], cues={'t': 'trust', 'a': ('p6_08c', 'appropriate')},
   els=[W('the numbers? [[not trusted either]]', at=['t', -.6], s=70, out=['a', -.9]),
        Q('"I do not believe it appropriate for stakeholders or the Court to rely on the audited financial statements..."', 'John J. Ray III, declaration to the bankruptcy court', at=['a', -.6], s=58)]),
 B('p6f', ['p6_09', 'p6_10'], gaps=[.4], cues={'u': 'unauthorized', 'e': ('p6_10', '$473 million')},
   els=[OBJ('12 November 2022', 'the day after the bankruptcy', [('FTX said it had found', 'unauthorized transactions', ['u', -.2], dict(tone='red'))], at=.15, icon='flag', out=['e', -1.4], dy=-10),
        Z('bars', title='what analysts estimated had flowed out (Reuters)', at=['e', -1.1], max=800, lw=300, items=[dict(label='estimate', v0=473, v=659, s='$473M to $659M', tone='red', at=['e', -.6])])]),
 B('p6g', ['p6_11', 'p6_12'], gaps=[.45], post=.9, cues={'m': 'million', 'h': ('p6_12', '$8 billion')},
   els=[Z('znum', text='1M+', at=['m', -.6], s=260, sub='creditors, FTX told the court it could have', subAt=['m', .2], out=['h', -1.5]),
        Z('znum', to=8, pre='$', unit='B', at=['h', -1.0], dur=1.0, s=320, sub='the hole in customer deposits', subAt=['h', .3])]),
 END(),
]

P7 = [
 CH(7, 'The Trial', 'Was it a [[mistake]], or a [[crime]]?', 'fx_court', pos='50% 30%', b=.45, what='The federal courthouse at 500 Pearl Street, New York'),
 B('p7a', ['p7_01', 'p7_02'], gaps=[.45], cues={'t': 'talking', 'f': ('p7_02', 'fraud')}, bg=BGP('nyt', b=.2, zoom=[1.05, 1.13]),
   els=[W('he [[kept talking]]', at=['t', -.5], s=90, out=['f', -3.6]),
        Q('"...didn\'t ever try to commit fraud"', 'Sam Bankman-Fried, New York Times DealBook Summit, 30 November 2022 (Reuters)', at=['f', -3.2], s=74)]),
 B('p7b', ['p7_03', 'p7_04'], gaps=[.4], cues={'d': '12th', 'b': 'Bahamas', 'c': ('p7_04', 'Congress')},
   els=[OBJ('Arrest', '12 December 2022', [('Where', 'the Bahamas', ['b', -.2]), ('Due the next day', 'to testify before Congress', ['c', -.6])], at=['d', -.5], icon='flag')]),
 B('p7c', ['p7_05'], cues={'h': 'house of cards'},
   els=[Q('"We allege that Sam Bankman-Fried built a house of cards on a foundation of deception..."', 'Gary Gensler, chair of the SEC, 13 December 2022', at=['h', -2.2], s=64)]),
 B('p7d', ['p7_06', 'p7_07'], gaps=[.4], cues={'b': '$250 million', 'r': ('p7_07', 'revoked')},
   els=[Z('znum', to=250, pre='$', unit='M', at=['b', -.7], dur=1.0, s=290, sub='bail, December 2022', subAt=['b', .3], out=['r', -1.6]),
        W('August 2023: bail [[revoked]]', at=['r', -1.3], s=90)]),
 B('p7e', ['p7_08', 'p7_09'], gaps=[.4], cues={'o': 'October', 'k': 'Kaplan', 'c': ('p7_09', 'colleagues'), 'e': ('p7_09', 'Ellison')}, bg=BGP('nyc_skyline', b=.2, zoom=[1.1, 1.02]),
   els=[OBJ('Trial', 'United States v. Samuel Bankman-Fried', [('Began', 'October 2023, New York', ['o', -.2]), ('Judge', 'Lewis A. Kaplan', ['k', -.2]), ('Against him', 'his closest colleagues', ['c', -.2]), ('Cooperating', 'Caroline Ellison, who had pleaded guilty', ['e', -.2])], at=.15, icon='scale', w=1360)]),
 B('p7f', ['p7_10'], cues={'d': 'defrauded'},
   els=[Q('"FTX defrauded all of its customers."', 'Adam Yedidia, former FTX developer, testimony', at=['d', -.9], s=78)]),
 B('p7g', ['p7_11', 'p7_12'], gaps=[.4], cues={'t': 'three days', 'v': ('p7_12', 'villain')},
   els=[W('three days on the stand:\n[[never committed fraud]], he said', at=['t', -.8], s=66, out=['v', -2.6]),
        Q('"...some sort of villain, some sort of monster"', 'Mark Cohen, defence lawyer, on how prosecutors portrayed him (AP)', at=['v', -2.2], s=70)]),
 B('p7h', ['p7_13', 'p7_13b'], gaps=[.4], cues={'c': 'caught up', 'p': ('p7_13b', 'piggy bank')},
   els=[Q('"His crimes caught up to him. His crimes have been exposed."', 'Danielle Sassoon, prosecutor (AP)', at=['c', -1.0], s=68, out=['p', -2.4]),
        W('customer accounts:\nhis [["personal piggy bank"]]', at=['p', -2.0], s=78, by='Danielle Sassoon, to the jury (AP)')]),
 B('p7i', ['p7_14', 'p7_15'], gaps=[.6], post=.8, cues={'h': 'five hours', 'g': ('p7_15', 'Guilty'), 's': ('p7_15', 'seven')},
   els=[Z('znum', text='< 5 hours', at=['h', -.6], s=230, sub='the jury deliberated', subAt=['h', -.4], out=['g', -.5]),
        Z('cal', month='the verdict, 2 November 2023', at=['g', -.3], w=1500, items=[dict(d='count', n=str(i + 1), ev='guilty', tone='red', at=['g', -.1 + .14 * i]) for i in range(7)])]),
 B('p7j', ['p7_16', 'p7_16b', 'p7_17'], gaps=[.4, .5], post=.8, cues={'l': 'lying', 'g': ('p7_16b', 'above the law'), 'i': ('p7_17', 'innocence')},
   els=[CAP('doj_conv_q', .15, 'justice.gov, 2 November 2023', marks=[('l', ['l', -.2])], w=1560, out=['g', -2.6],
            alt=Q('"This case has always been about lying, cheating, and stealing..."', 'Damian Williams, U.S. Attorney', at=['l', -.9], out=['g', -2.6])),
        QW('"Sam Bankman-Fried thought that he was above the law."', 'Merrick Garland', 'Attorney General', 'fx_garland', ['g', -2.3], note='U.S. Department of Justice', out=['i', -1.5]),
        Q('"...maintains his innocence"', 'his lawyers, after the verdict (Axios)', at=['i', -1.2], s=84)]),
 END(),
]

P8 = [
 CH(8, 'Twenty-Five Years', 'What is the [[price]] of an $8 billion hole?', 'fx_court', pos='50% 75%', b=.4, what='The federal courthouse at 500 Pearl Street, New York'),
 B('p8a', ['p8_01', 'p8_01b', 'p8_02', 'p8_02b', 'p8_03', 'p8_03b'], gaps=[.4, .35, .35, .4, .35], cues={'d': '28th', 'g': ('p8_01b', '110'), 'p': ('p8_02', '40 to 50'), 'h': ('p8_02b', 'greed'), 'x': ('p8_03', 'six and a half'), 'v': ('p8_03b', 'villain')},
   els=[Z('zdate', top='Sentencing', text='28 March 2024', at=['d', -.4], s=140, out=['g', -1.5]),
        Z('bars', title='years in prison', at=['g', -1.2], max=118, lw=470, items=[dict(label='the guidelines allowed', v=110, s='up to 110', tone='dim', at=['g', -.5]),
          dict(label='prosecutors asked for', sub='"unmatched greed and hubris"', v0=40, v=50, s='40 to 50', tone='red', at=['p', -.4]),
          dict(label='his lawyers asked for', sub='not a "depraved super villain"', v=6.5, s='no more than 6½', tone='green', at=['x', -.5])])]),
 B('p8b', ['p8_04', 'p8_05'], gaps=[.45], cues={'s': 'sorry', 'u': ('p8_05', 'useful')},
   els=[Q('"I\'m sorry about what happened at every stage."', 'Sam Bankman-Fried, at his sentencing', at=['s', -.5], s=70, out=['u', -.9]),
        Q('"My useful life is probably over."', 'Sam Bankman-Fried, at his sentencing', at=['u', -.6], s=84)]),
 B('p8c', ['p8_06', 'p8_07', 'p8_08'], gaps=[.4, .4], cues={'r': 'remorse', 'k': ('p8_07', 'risk'), 't': ('p8_08', 'trivial')},
   els=[QW('"...a word of remorse for the commission of terrible crimes"', 'Judge Lewis A. Kaplan', 'what he said he had never heard', 'fx_kaplan', ['r', -1.4], note='U.S. Courts', out=['k', -1.0]),
        QW('"There is a risk that this man will be in position to do something very bad in the future."', 'Judge Lewis A. Kaplan', 'at the sentencing', 'fx_kaplan', ['k', -.7], note='U.S. Courts', out=['t', -1.2]),
        QW('"And it\'s not a trivial risk at all."', 'Judge Lewis A. Kaplan', 'at the sentencing', 'fx_kaplan', ['t', -.9], note='U.S. Courts', qs=56)]),
 B('p8d', ['p8_09', 'p8_10'], gaps=[.5], post=.7, cues={'y': '25 years', 'f': ('p8_10', '$11 billion')},
   els=[CAP('doj_sent_head', .15, 'justice.gov, 28 March 2024', w=1400, out=['f', -1.6],
            alt=Z('znum', text='25 years', at=['y', -.5], s=230, out=['f', -1.6])),
        Z('znum', to=11, pre='$', unit='B', at=['f', -1.1], dur=1.0, s=300, sub='forfeiture: "over $11 billion" (U.S. Attorney\'s Office)', subAt=['f', .3])]),
 B('p8e', ['p8_10b', 'p8_10c'], gaps=[.4], cues={'c': ('p8_10c', 'Customers'), 'i': ('p8_10c', 'Investors'), 'l': ('p8_10c', 'Lenders')},
   els=[Z('bars', title='what prosecutors said he took', at=.2, max=9.5, lw=420, items=[dict(label='from customers', v=8, s='more than $8B', tone='red', at=['c', -.2]),
          dict(label='from investors in FTX', v=1.7, s='more than $1.7B', tone='gold', at=['i', -.2]), dict(label='from lenders to Alameda', v=1.3, s='more than $1.3B', tone='blue', at=['l', -.2])], note="U.S. Attorney's Office, 28 March 2024")]),
 B('p8f', ['p8_11', 'p8_11b', 'p8_11c'], gaps=[.4, .45], cues={'e': 'Ellison', 'y': ('p8_11b', '110'), 'c': ('p8_11c', 'cooperated')},
   els=[OBJ('Sentencing', 'Caroline Ellison, 24 September 2024', [('Before the same judge', 'Lewis A. Kaplan', ['e', .6]), ('She had faced', 'up to 110 years', ['y', -.4], dict(tone='red'))], at=['e', -.6], icon='scale', out=['c', -1.6]),
        QW('"She cooperated and he denied the whole thing."', 'Judge Lewis A. Kaplan', 'sentencing Caroline Ellison', 'fx_kaplan', ['c', -1.3], note='U.S. Courts', qs=52)]),
 B('p8g', ['p8_12', 'p8_13'], gaps=[.5], cues={'s': 'cooperators', 't': ('p8_13', 'two years')},
   els=[QW('"I\'ve seen a lot of cooperators in 30 years here. I\'ve never seen one quite like Ms. Ellison."', 'Judge Lewis A. Kaplan', 'sentencing Caroline Ellison', 'fx_kaplan', ['s', -1.2], note='U.S. Courts', out=['t', -1.0]),
        Z('znum', text='2 years', at=['t', -.7], s=250, sub="Caroline Ellison's sentence", subAt=['t', -.2])]),
 B('p8h', ['p8_14'], post=.9, cues={'d': 'day'},
   els=[Q('"Not a day goes by when I don\'t think about all the people I hurt."', 'Caroline Ellison, at her sentencing', at=['d', -.6], s=66)]),
 END(),
]

P9 = [
 CH(9, 'The Money', 'Did the customers ever get [[paid back]]?', None),
 B('p9a', ['p9_01', 'p9_02', 'p9_03'], gaps=[.5, .4], cues={'c': 'customers', 't': ('p9_02', 'two years'), 'o': ('p9_03', 'October'), 'a': ('p9_03', 'approved')},
   els=[W('and the [[customers]]?', at=['c', -.5], s=100, out=['t', -1.6]),
        OBJ('Bankruptcy', "John Ray's team", [('Two years', 'tracking down what FTX and Alameda had owned', ['t', -.3]), ('October 2024', 'the court approves the plan', ['a', -.6], dict(tone='green'))], at=['t', -1.3], icon='doc', w=1360)]),
 B('p9b', ['p9_04', 'p9_05', 'p9_06'], gaps=[.4, .4], cues={'m': '$14.7 billion', 'n': ('p9_05', '98%'), 'f': ('p9_05', '$50,000'), 'e': ('p9_06', '118%')},
   els=[OBJ('The plan', 'what creditors get', [('To repay creditors', '$14.7 billion to $16.5 billion', ['m', -.3], dict(mono=True)), ('Paid first', '98% of customers', ['n', -.2]), ('Who they are', 'those with $50,000 or less', ['f', -.3])], at=.15, icon='coin', out=['e', -2.3]),
        Z('bars', title='for those customers', at=['e', -2.0], max=135, lw=470, items=[dict(label='account value, November 2022', v=100, s='100%', tone='dim', at=['e', -1.7]), dict(label='paid back (estimated)', v=118, s='118%', tone='green', at=['e', -.4])], note='Reuters, 8 October 2024')]),
 B('p9c', ['p9_07'], cues={'m': 'model case'},
   els=[Q('"...a model case for how to deal with a very complex Chapter 11 bankruptcy proceeding."', 'Judge John Dorsey, U.S. bankruptcy court', at=['m', -1.6], s=62)]),
 B('p9d', ['p9_08', 'p9_09', 'p9_10', 'p9_11'], gaps=[.4, .4, .5], post=.7, cues={'c': 'catch', 'n': ('p9_09', 'November 2022'), 'r': ('p9_10', '$63,000'), 'b': ('p9_11', 'bitcoin'), 'x': ('p9_11', 'Not')},
   els=[W('the catch: accounts valued at\n[[November 2022]] prices', at=['c', -.3], s=64, out=['r', -3.4]),
        Z('ticker', pair='BTC / USD', at=['r', -3.1], w=1400, h=420, dp=0, pts=[dict(v=16000, at=['r', -2.8], s='$16,000', x='November 2022'), dict(v=63000, at=['r', .2], s='over $63,000', x='October 2024')], src="the objecting customers' lawyer, in court (Reuters)", out=['b', -1.6]),
        W('one bitcoin in.\ndollars back. [[not the bitcoin]]', at=['b', -1.3], s=78)]),
 B('p9e', ['p9_12', 'p9_12b'], gaps=[.4], cues={'d': '3rd', 'f': ('p9_12b', '$1.2 billion')},
   els=[Z('zdate', text='3 January 2025', top='the plan takes effect', at=['d', -.5], s=140, out=['f', -1.5]),
        Z('znum', to=1.2, dec=1, pre='$', unit='B', at=['f', -1.0], dur=.9, s=290, sub='the first round, for the smallest accounts (reported)', subAt=['f', .3])]),
 B('p9f', ['p9_13', 'p9_14', 'p9_14b', 'p9_15'], gaps=[.45, .4, .4], cues={'a': 'appealed', 'd': ('p9_14', '12th'), 'u': ('p9_14', 'unanimously'), 'r': ('p9_14b', 'robust'), 'p': ('p9_15', 'piggy bank')},
   els=[OBJ('Appeal', 'U.S. Court of Appeals, Second Circuit', [('Decided', '12 June 2026', ['d', -.2]), ('By', 'three judges', ['d', 1.0]), ('Result', 'rejected, unanimously', ['u', -.3], dict(tone='red'))], at=['a', -.4], icon='scale', w=1360, out=['r', -1.7]),
        Q('"...conservatively stated, robust"', 'the Second Circuit, on the evidence against him', at=['r', -1.4], s=80, out=['p', -2.2]),
        Q('"...using FTX as his own personal piggy bank"', 'Judge Barrington Parker, Second Circuit', at=['p', -1.9], s=72)]),
 B('p9g', ['p9_16', 'p9_17', 'p9_18'], gaps=[.45, .45], cues={'p': 'pardon', 'a': ('p9_17', 'Absolutely'), 'j': ('p9_18', 'January'), 'n': ('p9_18', 'no plans')}, bg=BGP('whitehouse', b=.22, zoom=[1.04, 1.12]),
   els=[W('one way out: [[a pardon]]', at=['p', -.9], s=90, out=['a', -1.8]),
        Q('"Absolutely."', 'Sam Bankman-Fried, asked whether he wanted one (Fox Business, June 2026)', at=['a', -.4], s=120, out=['j', -.6]),
        W('President Trump, January 2026:\n[[no plans]] to pardon him', at=['j', -.3], s=72, by='as reported by CoinDesk')]),
 B('p9h', ['p9_19', 'p9_20', 'p9_20b', 'p9_21'], gaps=[.4, .45, .55], post=1.0, cues={'s': 'Senate', 'o': 'objection', 'u': ('p9_20', 'under no circumstances'), 'l': ('p9_20b', 'day in court'), 'y': ('p9_21', '2044')},
   els=[OBJ('U.S. Senate', 'a resolution, July 2026', [('Passed', 'without a single objection', ['o', -.5], dict(tone='green')), ('It says he should', '"under no circumstances" receive a pardon', ['u', -.4])], at=['s', -.5], icon='building', w=1360, out=['l', -2.4]),
        Q('"He had his day in court."', 'Senator Cynthia Lummis, a sponsor of the resolution', at=['l', -.9], s=84, out=['y', -2.0]),
        Z('zdate', top='not eligible for release until around', text='2044', at=['y', -1.6], s=200)]),
 END(),
]

P10 = [
 B('r1', ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'], pre=.6, enter='fade', gaps=[.35, .35, .35, .4, .35, .35, .4],
   cues={'t': 'trader', 'v': ('r2', '$32 billion'), 'n': ('r3', 'arena'), 'b': ('r4', 'back door'), 'd': ('r5', 'nine days'), 'y': ('r6', '25 years'), 'm': ('r7', 'dollars back'), 'w': ('r8', 'bought')},
   els=[Z('zlist', at=['t', -.4], w=1200, items=[dict(text='a trading firm, then an exchange', at=['t', -.2]), dict(text='valued at $32 billion', at=['v', -.4]), dict(text='an arena, a racing car, the Super Bowl', at=['n', -.6]),
          dict(text="the customers' money, out through a back door", at=['b', -1.6]), dict(text='one report, then nine days', at=['d', -.4]), dict(text='25 years for its founder', at=['y', -.5]),
          dict(text='dollars back, with interest, for most customers', at=['m', -.9]), dict(text='but not what those dollars would have bought', at=['w', -1.6])])]),
 B('r2', ['r9', 'r10'], gaps=[.7], post=1.3, cues={'f': 'FTX is fine', 's': ('r10', 'Six words'), 'n': ('r10', 'nothing left')}, flat=True,
   els=[Z('post', **SBF, date='7 November 2022', at=.15, lines=[dict(text='FTX is fine. Assets are fine.', at=['f', -.1], s=76)], src='four days before the bankruptcy', **{'del': ['n', -.3]})]),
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
