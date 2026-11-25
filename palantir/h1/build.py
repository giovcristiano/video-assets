"""The Palantir film, as scene specs (the grammar of the Rockstar film: h1/bk.py, rm/src/rst.jsx, ed.jsx, pld.jsx).
Real material first: captures of the sources (h1/caps_spec.json), Commons photos of the places (h1/photos.json), the official Palantir mark (Simple Icons).
The film's own devices (pld.jsx): graph (links between things, the way Gotham is known for), obj (an object card filled in row by row), spark (one value over time), plogo.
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
def PH(src, at=0, **kw): return [ph(src, at, **kw)] if have(src) else []
def BGP(src, **kw): return BG(src, **kw) if have(src) else None
def END(): return S('end', hold=1.2, enter='fade', comp='rs_black')
LOGO = plogo_path()
def OBJ(type_, title, rows, at=.2, icon='cube', chip=None, **kw):
    R = []
    for r in rows:
        k, v = r[0], r[1]; a = r[2] if len(r) > 2 else None; x = r[3] if len(r) > 3 else {}
        R.append(dict(k=k, v=v, **({'at': a} if a is not None else {}), **x))
    return Z('obj', type=type_, title=title, icon=icon, at=at, rows=R, **({'chip': chip} if chip else {}), **kw)
_Z = Z
def Z(k, **kw):
    if 'from_' in kw: kw['from'] = kw.pop('from_')
    return _Z(k, **kw)
MV = [dict(x='Sep 2020', v=18, s='$18B'), dict(x='Dec 2022', v=13.35, s='$13B'), dict(x='Dec 2024', v=172.29, s='$172B'), dict(x='Dec 2025', v=423.66, s='$424B')]

P1 = [
 # ---- cold open
 B('co1', ['co01'], pre=.5, enter='fade', cues={'y': '2016', 'sued': 'sued'}, bg=BGP('pentagon' if have('pentagon') else 'pentagon2', b=.32, zoom=[1.12, 1.0]),
   els=[Z('zdate', text='2016', at=['y', -.2], s=150, out=['sued', -.3]),
        OBJ('Case', 'Palantir USG, Inc. v. United States', [('Court', 'U.S. Court of Federal Claims', ['sued', .3]), ('Case number', '16-784C', ['sued', .6], {'mono': True}), ('Plaintiff', 'Palantir', ['sued', .9])], at=['sued', -.1], icon='manual')]),
 B('co2', ['co02', 'co03'], cues={'law': '1994', 'chk': ('co03', 'checked'), 'mkt': ('co03', 'market')},
   els=[Z('zdate', top='a law from', text='1994', at=['law', -.2], s=170, out=['chk', -.6]),
        Z('graph', at=['chk', -.4], nodes=[dict(id='a', label='US Army', icon='shield', x=640, y=500, at=['chk', -.4]), dict(id='m', label='Software already on the market', icon='cube', x=1280, y=500, at=['mkt', -.3])],
          edges=[dict(a='a', b='m', at=['mkt', .3], label='never properly checked (Palantir)', tone='red', dash=True)])]),
 B('co3', ['co04'], cues={'d': '$3 billion'},
   els=[Z('znum', to=3, pre='$', unit='B', at=['d', -.4], dur=1.0, s=300, sub="what the Army spent building its own, over more than a decade", subAt=['d', .5])]),
 B('co4', ['co05'], cues={'j': 'judge', 'q': 'arbitrary'}, bg=BGP('court', b=.36),
   els=[Q('"...the Army acted in an arbitrary and capricious manner"', 'U.S. Court of Federal Claims, opinion filed 3 November 2016', at=['q', -.6], s=64)]),
 B('co5', ['co06'], cues={'n': 'Nine years', 'd': '$10 billion'},
   els=[CAP('army_ea', ['n', -.2], 'army.mil, 31 July 2025', w=1300, crop=600, out=['d', -.5], alt=Z('zdate', text='2025', at=['n', -.2], s=150, out=['d', -.5])),
        Z('znum', to=10, pre='$', unit='B', at=['d', -.4], dur=1.0, s=300, sub='the ceiling of the Army\'s agreement with Palantir', subAt=['d', .5])]),
 B('co6', ['co07', 'co08'], gaps=[.4], cues={'nov': 'November 2026', 'first': ('co08', 'first time'), 'bus': ('co08', 'businesses')},
   els=[CAP('fv_q3', ['nov', -.3], 'Palantir Q3 2026 results (Business Wire via Finviz), 2 November 2026', w=1400, out=['first', -.4], alt=Z('zdate', text='November 2026', at=['nov', -.3], s=130, out=['first', -.4])),
        OBJ('Quarter', 'Palantir, July to September 2026', [('US commercial revenue', '$984M', ['bus', -.2], {'tone': 'green'}), ('US government revenue', '$953M', ['bus', .5])], at=['first', -.2], icon='timeline-line-chart')]),
 B('co7', ['co09', 'co10'], cues={'lotr': 'Lord of the Rings', 'st': ('co10', 'seeing stone')},
   els=[CAP('qz_names', ['lotr', -.6], 'Quartz', marks=[('lotr', ['lotr', -.1])], w=1300, out=['st', -.6], alt=W('The Lord of the Rings', at=['lotr', -.4], out=['st', -.6])),
        W('palantír\n[[a seeing stone]]', at=['st', -.5], s=120)]),
 B('co8', ['co11'], pre=.4, post=.6, cues={'p': 'Palantir'}, flat=True,
   els=[Z('plogo', d=LOGO, at=['p', -.6], s=220)]),
 B('co9', ['co12'], cues={'spies': 'spies', 'army': 'sued', 'val': 'hundreds'},
   els=[Z('zlist', at=['spies', -.3], w=900, items=[dict(text='Built for spies', at=['spies', -.2]), dict(text='Sued the Army', at=['army', -.1]), dict(text='Valued at hundreds of billions', at=['val', -.1])])]),
 CH(1, 'Seeing Stones', 'What does a [[fraud filter]] have to do with [[spies]]?', 'sv' if have('sv') else 'stanford', b=.5, what='Silicon Valley'),
 # ---- 1. Seeing Stones
 B('p1a', ['p1_01'], cues={'y': '2003'}, bg=BGP('sv', b=.5, zoom=[1.0, 1.08]),
   els=[Z('zdate', top='Silicon Valley', text='2003', at=['y', -.3], s=160)]),
 B('p1b', ['p1_02', 'p1_03', 'p1_04'], gaps=[.35, .35], cues={'t': 'Peter Thiel', 'pp': ('p1_02', 'PayPal'), 'fr': ('p1_03', 'fraud'), 'new': ('p1_04', 'new company')},
   els=[Z('graph', at=['t', -.3], nodes=[dict(id='t', label='Peter Thiel', sub='co-founder', icon='person', photo='pl_thiel', big=True, x=330, y=420, at=['t', -.3]), dict(id='p', label='PayPal', icon='bank-account', x=760, y=660, at=['pp', -.2]),
          dict(id='f', label='Fraud-catching software', icon='shield', x=1190, y=420, at=['fr', -.2]), dict(id='n', label='A new company', icon='eye-open', x=1600, y=660, at=['new', -.2], tone='blue', big=True)],
          edges=[dict(a='t', b='p', at=['pp', .1]), dict(a='p', b='f', at=['fr', .2]), dict(a='f', b='n', at=['new', .1], tone='blue')])]),
 B('p1c', ['p1_05'], cues={'ic': 'intelligence'},
   els=[Q('"We were founded in 2003 and started building software for the intelligence community in the United States."', 'Palantir, Form S-1, August 2020', at=['ic', -.9], s=58)]),
 B('p1d', ['p1_06'], cues={'jl': 'Joe Lonsdale', 'sc': 'Stephen Cohen', 'ng': 'Nathan Gettings'},
   els=[Z('zlist', title='co-founders', at=['jl', -.6], w=1000, items=[dict(text='Joe Lonsdale · Stanford computer science', at=['jl', -.1]), dict(text='Stephen Cohen · Stanford computer science', at=['sc', -.1]),
          dict(text='Nathan Gettings · PayPal engineer', at=['ng', -.1])])]),
 B('p1e', ['p1_07', 'p1_08'], cues={'ak': 'Alex Karp', 'hv': ('p1_08', 'Haverford')}, bg=BGP('stanford', b=.34),
   els=[Z('zwho', name='Alex Karp', role="Peter Thiel's classmate at Stanford", photo='pl_karp', pw=400, ph=500, pos='50% 30%', note='Davos, 2026 · Presidencia de la República del Ecuador', at=['ak', -.3], s=84, out=['hv', -.4]),
        CAP('prh_karp', ['hv', -.3], 'Penguin Random House, author page', marks=[('phd', ['hv', 1.0])], w=1400, alt=Z('zlist', at=['hv', -.3], items=[dict(text='Haverford College'), dict(text='Stanford Law School')]))]),
 B('p1f', ['p1_09'], cues={'g': 'Germany', 'd': 'doctorate'},
   els=[OBJ('Degree', 'Doctorate in social theory', [('University', 'Goethe University', ['d', .4]), ('City', 'Frankfurt, Germany', ['d', .9])], at=['g', -.3], icon='manual')]),
 B('p1g', ['p1_10', 'p1_11'], cues={'l': 'London', 'y': ('p1_11', '2004')},
   els=[OBJ('Company', 'Caedmon Group', [('City', 'London', ['l', .3]), ('Invested for', 'wealthy clients', ['l', 1.6])], at=['l', -.3], icon='office', out=['y', -.5]),
        Z('zdate', top='chief executive of Palantir', text='2004', at=['y', -.3], s=150)]),
 B('p1h', ['p1_12', 'p1_13', 'p1_14'], gaps=[.4, .4], cues={'t': 'Tolkien', 'ss': ('p1_13', 'seeing stones'), 'dg': ('p1_14', 'danger')},
   els=[W('J. R. R. Tolkien', at=['t', -.3], s=96, out=['ss', -.6]),
        Q('"palantírs are seeing-stones that help users communicate with others, as well as see past or far-away events"', 'Quartz, on the name', at=['ss', -.4], s=56, out=['dg', -.8]),
        W('used carelessly,\none puts the world [[in danger]]', at=['dg', -.6], s=84)]),
 B('p1i', ['p1_15', 'p1_16', 'p1_17', 'p1_18'], gaps=[.35, .3, .4], cues={'iq': ('p1_16', 'In-Q-Tel'), 'm': ('p1_17', '$2 million'), 'cia': ('p1_18', 'CIA')}, bg=BGP('cia', b=.4),
   els=[OBJ('Investor', 'In-Q-Tel', [('What it is', "the CIA's venture capital arm", ['iq', .6])], at=['iq', -.3], icon='bank-account', out=['m', -.5]),
        Z('znum', to=2, pre='$', unit='M', at=['m', -.3], dur=.9, s=300, sub="In-Q-Tel's early investment", subAt=['m', .4], out=['cia', -.4]),
        W('the CIA:\none of its [[signature clients]]', at=['cia', -.2], s=80)]),
 B('p1j', ['p1_19'], cues={'ed': 'early days'},
   els=[Q('"Our early days with the U.S. intelligence community informed our development approach."', 'Palantir, Form S-1, August 2020', at=['ed', -.7], s=60)]),
 B('p1k', ['p1_20', 'p1_21'], gaps=[.4], cues={'g': 'Gotham', 'w': ('p1_21', 'eight words'), 'q': ('p1_21', 'target')},
   els=[OBJ('Platform', 'Gotham', [('Made for', 'governments', ['g', .5])], at=['g', -.3], icon='layers', out=['w', -.2]),
        Q('"...to target terrorists and to keep soldiers safe."', 'Alex Karp, letter to investors, Form S-1, 2020', at=['q', -.5], s=66)]),
 B('p1l', ['p1_22'], post=.9, cues={'h': 'headline'},
   els=[W('its first big headline\nwas [[not one it wanted]]', at=['h', -.6], s=78)]),
 END(),
]

P2 = [
 CH(2, 'The Leak', 'What was in the [[stolen emails]]?', 'nyt' if have('nyt') else None, b=.45),
 B('p2a', ['p2_01', 'p2_02'], gaps=[.4], cues={'f': 'February 2011', 'hb': ('p2_02', 'HBGary'), 'an': ('p2_02', 'Anonymous')},
   els=[Z('zdate', text='February 2011', at=['f', -.2], s=130, out=['hb', -.4]),
        OBJ('Company', 'HBGary Federal', [('Business', 'security firm', ['hb', .8]), ('Its claim', 'it had penetrated Anonymous', ['an', -.2], {'tone': 'red'})], at=['hb', -.3], icon='office')]),
 B('p2b', ['p2_03'], cues={'ft': 'Financial Times', 'n': 'real names'},
   els=[Q('"...including many of their real names"', "HBGary Federal's chief executive, to the Financial Times, on Anonymous's leaders", at=['n', -.9], s=70)]),
 B('p2c', ['p2_04', 'p2_05', 'p2_06'], gaps=[.4, .4], cues={'sb': 'struck back', 'em': ('p2_05', 'emails'), 'pub': ('p2_06', 'published')},
   els=[CAP('iw_hbgary', ['sb', -.3], 'InfoWorld, 15 February 2011', marks=[('stolen', ['em', -.2])], w=1400, out=['pub', -.5], alt=W('Anonymous [[struck back]]', at=['sb', -.3])),
        CAP('npr_hbgary', ['pub', -.3], 'NPR, 16 February 2011', w=1400, alt=W('published', at=['pub', -.3]))]),
 B('p2d', ['p2_07'], cues={'t': 'WikiLeaks Threat'},
   els=[W('"The WikiLeaks Threat"', at=['t', -.6], s=96, top='a presentation among the leaked files')]),
 B('p2e', ['p2_08', 'p2_09'], gaps=[.3], cues={'boa': 'Bank of America', 'three': 'three companies', 'hb': ('p2_09', 'HBGary'), 'be': ('p2_09', 'Berico'), 'pl': ('p2_09', 'Palantir')},
   els=[Z('graph', at=['boa', -.3], nodes=[dict(id='b', label='Bank of America', sub='the presentation was for', icon='bank-account', x=960, y=330, at=['boa', -.3], big=True),
          dict(id='h', label='HBGary Federal', icon='office', x=500, y=720, at=['hb', -.2]), dict(id='r', label='Berico Technologies', icon='office', x=960, y=760, at=['be', -.2]), dict(id='p', label='Palantir', icon='eye-open', x=1420, y=720, at=['pl', -.2], tone='blue')],
          edges=[dict(a='h', b='b', at=['hb', .2]), dict(a='r', b='b', at=['be', .2]), dict(a='p', b='b', at=['pl', .2], tone='blue')])]),
 B('p2f', ['p2_10', 'p2_11'], gaps=[.35], cues={'u': 'undermine', 'gg': ('p2_11', 'Glenn Greenwald')},
   els=[Z('zlist', title='what the plan described', at=['u', -.4], w=1000, items=[dict(text='ways to undermine WikiLeaks', at=['u', -.2]), dict(text='pressuring the journalist Glenn Greenwald to stop supporting it', at=['gg', -.3])])]),
 B('p2g', ['p2_12', 'p2_13'], gaps=[.4], cues={'cut': 'cut its ties', 'st': ('p2_13', 'statement')},
   els=[OBJ('Company', 'HBGary Federal', [('Relationship', 'Palantir', ['cut', -.2])], at=['cut', -.5], icon='office', chip=dict(text='Ties cut', tone='red', at=['cut', .4]))]),
 B('p2h', ['p2_14'], cues={'q': 'free speech'},
   els=[Q('"The right to free speech and the right to privacy are critical to a flourishing democracy."', 'Alex Karp, February 2011', at=['q', -.8], s=62)]),
 B('p2i', ['p2_15'], cues={'q': 'apologize'},
   els=[Q('"I want to publicly apologize to progressive organizations in general, and Mr. Greenwald in particular, for any involvement that we may have had in these matters."', 'Alex Karp, February 2011', at=['q', -1.0], s=54)]),
 B('p2j', ['p2_16'], post=.9, cues={'a': 'answer'},
   els=[W('not the last time\nit would have to [[answer]] for its tools', at=['a', -.7], s=76)]),
 END(),
]

P3 = [
 CH(3, 'Palantir v. United States', 'Can a [[software company]] sue the [[US Army]] and win?', 'court' if have('court') else 'court2', b=.5, what='U.S. Court of Federal Claims, Washington'),
 B('p3a', ['p3_01', 'p3_02', 'p3_03', 'p3_04'], gaps=[.3, .35, .35], cues={'sw': 'intelligence software', 'dc': ('p3_02', 'Distributed'), 'dec': ('p3_03', 'decade'), 'b': ('p3_03', '$3 billion'), 'mc': ('p3_04', 'marred')},
   bg=BGP('pentagon2', b=.28),
   els=[OBJ('Program', 'Distributed Common Ground System–Army', [('Built by', 'the US Army', ['dc', 1.2]), ('Time', 'more than a decade', ['dec', -.1]), ('Cost', '$3 billion', ['b', -.1], {'tone': 'gold'})], at=['sw', -.3], icon='satellite', out=['mc', -.5]),
        Q('"marred by controversy"', 'Defense News, 2016', at=['mc', -.3], s=92)]),
 B('p3b', ['p3_05'], cues={'g': 'Gotham', 'c': 'lower cost'},
   els=[Z('graph', at=['g', -.3], nodes=[dict(id='g', label='Gotham', sub="Palantir's platform", icon='layers', x=620, y=500, at=['g', -.3], tone='blue', big=True), dict(id='d', label="The Army's own system", sub='$3 billion so far', icon='satellite', x=1300, y=500, at=['g', .6], big=True)],
          edges=[dict(a='g', b='d', at=['c', -.6], label='same job, much lower cost (Palantir)', tone='blue')])]),
 B('p3c', ['p3_06', 'p3_07'], gaps=[.35], cues={'y': '2015', 'bids': 'bids', 'out': ('p3_07', 'shut out')},
   els=[OBJ('Solicitation', 'W56KGY-16-R-0001', [('For', 'the next version of the system', ['bids', .2]), ('Issued', '23 December 2015', ['y', .3])], at=['y', -.4], icon='clipboard',
            chip=dict(text='shut products like Palantir\'s out (Palantir)', tone='red', at=['out', -.2]))]),
 B('p3d', ['p3_08'], cues={'s': 'sued'},
   els=[OBJ('Case', 'Palantir USG, Inc. v. United States', [('Court', 'U.S. Court of Federal Claims', ['s', .3]), ('Case number', '16-784C', ['s', .7], {'mono': True}), ('Filed', '2016', ['s', 1.1])], at=['s', -.5], icon='manual')]),
 B('p3e', ['p3_09', 'p3_10', 'p3_11'], gaps=[.35, .4], cues={'y': '1994', 'nc': ('p3_10', 'never'), 'ii': ('p3_11', 'illegal')},
   els=[Z('zdate', top='a law from', text='1994', at=['y', -.2], s=160, out=['nc', -.5]),
        W('Did the Army check what was\n[[already on the market]]?', at=['nc', -.3], s=72, by="Palantir's argument", out=['ii', -.6]),
        Q('"illegal and irrational"', "Palantir's lawyers, on the Army's plans (Defense News)", at=['ii', -.4], s=100)]),
 B('p3f', ['p3_12', 'p3_13'], gaps=[.4], cues={'d': '31st of October', 'r': 'ruled', 'op': ('p3_13', 'opinion')},
   els=[CAP('dn_2016', ['d', -.3], 'Defense News, 31 October 2016', marks=[('rules', ['r', -.2])], w=1400, out=['op', -.4], alt=Z('zdate', text='31 October 2016', at=['d', -.3], s=120, out=['op', -.4])),
        Z('zdate', top='the written opinion', text='3 November 2016', at=['op', -.2], s=120)]),
 B('p3g', ['p3_14', 'p3_15', 'p3_16'], gaps=[.45, .4], cues={'q': 'arbitrary', 'f': ('p3_15', 'failed'), 'bar': ('p3_16', 'barred')}, bg=BGP('court', b=.3),
   els=[Q('"...the Army acted in an arbitrary and capricious manner"', 'Judge Marian Blank Horn, U.S. Court of Federal Claims, 3 November 2016', at=['q', -.9], s=62, out=['f', -.9]),
        Q('"The Army must satisfy the requirements of 10 U.S.C. § 2377, which, thus far, the Army has failed to do."', 'the same opinion', at=['f', -.9], s=54, out=['bar', -.5]),
        OBJ('Solicitation', 'W56KGY-16-R-0001', [('Court order', 'no contract award', ['bar', .3], {'tone': 'red'})], at=['bar', -.3], icon='clipboard', chip=dict(text='Enjoined', tone='red', at=['bar', .6]))]),
 B('p3h', ['p3_17'], cues={'q': 'repeatedly'},
   els=[Q('"They didn\'t listen when Palantir repeatedly told them that they could do this on a fixed-price, commercial-item basis."', "Hamish Hume, Palantir's lead lawyer (Defense News)", at=['q', -1.6], s=56)]),
 B('p3i', ['p3_18', 'p3_19', 'p3_20', 'p3_21'], gaps=[.35, .35, .4], cues={'r': ('p3_19', 'Raytheon'), 'p': ('p3_19', 'Palantir'), 'm18': ('p3_19', '2018'), 'hh': ('p3_20', 'head to head'), 'won': ('p3_21', 'won')},
   els=[Z('graph', at=['m18', -.4], nodes=[dict(id='a', label='US Army', sub='March 2018: two companies picked', icon='shield', x=960, y=230, at=['m18', -.4], big=True), dict(id='r', label='Raytheon', icon='office', x=420, y=800, at=['r', -.2]),
          dict(id='p', label='Palantir', icon='eye-open', x=1500, y=800, at=['p', -.2], tone='blue')], edges=[dict(a='a', b='r', at=['r', .2]), dict(a='a', b='p', at=['p', .2]), dict(a='r', b='p', at=['hh', -.2], dash=True, label='head to head')],
          focus=dict(at=['won', -.1], ids=['a', 'p']))]),
 B('p3j', ['p3_22'], cues={'d': '$876 million'},
   els=[CAP('dn_2019', ['d', -1.2], 'Defense News, 29 March 2019', marks=[('won', ['d', -.9])], w=1400, out=['d', .9], alt=None),
        Z('znum', to=876, pre='$', unit='M', at=['d', 1.0], dur=1.0, s=280, sub='over ten years', subAt=['d', 1.6])]),
 B('p3k', ['p3_23'], post=.9, cues={'b': 'building'},
   els=[W("from suing the Army\nto [[building the Army's software]]", at=['b', -.8], s=76)]),
 END(),
]

P4 = [
 CH(4, 'Leaving the Valley', 'Why would a tech company turn its back on [[Silicon Valley]]?', 'denver' if have('denver') else None, b=.5, what='Denver, Colorado'),
 B('p4a', ['p4_01', 'p4_02'], gaps=[.4], cues={'pub': 'public', 'ad': ('p4_02', '1555')}, bg=BGP('denver', b=.38),
   els=[Z('zdate', top='Form S-1', text='August 2020', at=['pub', -.4], s=130, out=['ad', -.4]),
        W('1555 Blake Street\n[[Denver, Colorado]]', at=['ad', -.2], s=96, by='its new address, on the filing')]),
 B('p4b', ['p4_03', 'p4_04', 'p4_05'], gaps=[.35, .35], cues={'l': 'letter', 'sv': ('p4_04', 'Silicon Valley'), 'fw': ('p4_05', 'fewer')},
   els=[Q('"Our company was founded in Silicon Valley."', "Alex Karp's letter, Form S-1, 25 August 2020", at=['sv', -.8], s=70, out=['fw', -1.1]),
        Q('"...we seem to share fewer and fewer of the technology sector\'s values and commitments."', 'the same letter', at=['fw', -.9], s=62)]),
 B('p4c', ['p4_06'], cues={'q': 'chosen sides'},
   els=[Q('"We have chosen sides, and we know that our partners value our commitment."', 'the same letter', at=['q', -.7], s=66)]),
 B('p4d', ['p4_07', 'p4_08', 'p4_09', 'p4_10'], gaps=[.3, .3, .4], cues={'n': 'numbers', 'r': ('p4_08', '$742.6 million'), 'l': ('p4_09', '$579.6 million'), 'c': ('p4_10', '125')},
   els=[OBJ('Filing', 'Form S-1: the numbers', [('2019 revenue', '$742.6M', ['r', -.2]), ('2019 net loss', '−$579.6M', ['l', -.2], {'tone': 'red'}), ('Customers, first half of 2020', '125', ['c', -.2])], at=['n', -.3], icon='document')]),
 B('p4e', ['p4_11', 'p4_12'], gaps=[.4], cues={'k': 'control', 'v': ('p4_12', '49.999999%')},
   els=[Z('znum', text='49.999999%', at=['v', -.4], s=210, sub="the most of the votes the founders' special shares can carry", subAt=['v', .9])]),
 B('p4f', ['p4_13', 'p4_14'], gaps=[.4], cues={'d': '30th of September', 'ny': 'New York Stock Exchange', 'dl': ('p4_14', 'directly')}, bg=BGP('nyse', b=.36),
   els=[Z('zdate', text='30 September 2020', at=['d', -.3], s=120, out=['dl', -.6]),
        W('no IPO:\na [[direct listing]]', at=['dl', -.5], s=92)]),
 B('p4g', ['p4_15', 'p4_16', 'p4_17'], gaps=[.3, .35], cues={'ref': '$7.25', 'ft': ('p4_16', '$10'), 'v': ('p4_17', '$18 billion')},
   els=[Z('znum', from_=0, to=7.25, dec=2, pre='$', at=['ref', -.5], dur=.8, s=260, sub='reference price', subAt=['ref', .3], out=['ft', -.5]),
        Z('znum', from_=7.25, to=10, dec=2, pre='$', at=['ft', -.3], dur=.7, s=260, sub='first trade', subAt=['ft', .3], out=['v', -.5]),
        Z('znum', to=18, pre='$', unit='B', at=['v', -.3], dur=.9, s=280, sub='market value after the first trades', subAt=['v', .4])]),
 B('p4h', ['p4_18', 'p4_19'], gaps=[.4], cues={'e22': '2022', 'less': ('p4_19', 'Less')},
   els=[Z('spark', at=['e22', -1.0], title='market value', w=1100, pts=[dict(MV[0], at=['e22', -.8]), dict(MV[1], at=['e22', .4])], tone='red')]),
 B('p4i', ['p4_20'], post=.9, cues={'w': 'war'},
   els=[W('its software had gone to [[war]]', at=['w', -.7], s=84)]),
 END(),
]

P5 = [
 CH(5, 'The Digital Frontline', 'What does [[software]] do in a [[war]]?', 'kyiv' if have('kyiv') else ('kyiv2' if have('kyiv2') else None), b=.45, what='Kyiv'),
 B('p5a', ['p5_01'], cues={'d': '24th of February'},
   els=[Z('zdate', text='24 February 2022', at=['d', -.3], s=124, sub='Russia invades Ukraine')]),
 B('p5b', ['p5_02', 'p5_03', 'p5_04'], gaps=[.35, .35], cues={'k': 'Kyiv', 'f': ('p5_03', 'first'), 'z': ('p5_04', 'Zelensky'), 'mf': ('p5_04', 'Fedorov')}, bg=BGP('kyiv2', b=.34),
   els=[CAP('dn_2022', ['k', -.3], 'Defense News, 2 June 2022', marks=[('first', ['f', -.1])], w=1400, out=['z', -.6], alt=Z('zdate', text='June 2022', at=['k', -.3], s=130, out=['z', -.6])),
        Z('zlist', title='he met', at=['z', -.4], w=900, items=[dict(text='President Volodymyr Zelensky', at=['z', -.2]), dict(text='Minister Mykhailo Fedorov', at=['mf', -.2])])]),
 B('p5c', ['p5_05'], cues={'q': 'delighted'},
   els=[Q('"...delighted that Palantir is ready to invest in Ukraine and help us in the fight against Russia on the digital frontline."', 'President Zelensky, June 2022 (Defense News)', at=['q', -.9], s=56)]),
 B('p5d', ['p5_06', 'p5_07', 'p5_08', 'p5_09'], gaps=[.35, .4, .4], cues={'o': 'office', 'pa': ('p5_07', 'Palo Alto'), 'q': ('p5_08', 'responsible'), 't': ('p5_09', 'tanks'), 'ar': ('p5_09', 'artillery')},
   els=[W('an office in [[Ukraine]]', at=['o', -.4], s=88, out=['pa', -.3]),
        Q('"...responsible for most of the targeting in Ukraine"', 'Alex Karp, at a Palantir event in Palo Alto, February 2023 (Reuters)', at=['q', -.5], s=66, out=['t', -.6]),
        Z('zlist', title='what the software helps Ukraine target, said a spokesperson', at=['t', -.4], w=900, items=[dict(text='tanks', at=['t', -.1]), dict(text='artillery', at=['ar', -.1])])]),
 B('p5e', ['p5_10', 'p5_11', 'p5_12'], gaps=[.35, .35], cues={'m': 'Maven', 'six': ('p5_11', 'six months'), 'fast': ('p5_12', 'fastest')}, bg=BGP('nato', b=.33),
   els=[OBJ('Acquisition', 'Maven Smart System NATO', [('Buyer', 'NATO, Allied Command Operations', ['m', .6]), ('Finalised', '25 March 2025', ['m', 1.4]), ('Requirement to purchase', 'six months', ['six', -.1], {'tone': 'blue'})], at=['m', -.6], icon='satellite',
            chip=dict(text='among NATO\'s fastest', tone='blue', at=['fast', -.1]))]),
 B('p5f', ['p5_13', 'p5_14', 'p5_15', 'p5_16'], gaps=[.35, .35, .35], cues={'k': 'back in Kyiv', 'fd': ('p5_14', 'Fedorov'), 'ds': ('p5_15', 'deep strikes'), 'bd': ('p5_16', 'battlefield data')},
   els=[CAP('meduza_2026', ['k', -.4], 'Meduza, 12 May 2026', marks=[('deep', ['ds', -.3])], w=1400, out=['bd', -.6], alt=Z('zdate', text='May 2026', at=['k', -.4], s=130, out=['bd', -.6])),
        Z('zlist', title='also on the list', at=['bd', -.4], w=1000, items=[dict(text='real battlefield data, to train AI models', at=['bd', -.1])])]),
 END(),
]

P6 = [
 CH(6, 'AIP', 'What happens when [[spy software]] meets [[AI]]?', 'sv2' if have('sv2') else None, b=.45),
 B('p6a', ['p6_01', 'p6_02', 'p6_03'], gaps=[.3, .4], cues={'y': '2023', 'aip': ('p6_02', 'Artificial'), 'llm': ('p6_03', 'large language')},
   els=[Z('zdate', text='2023', at=['y', -.3], s=150, out=['aip', -.6]),
        OBJ('Platform', 'AIP', [('Full name', 'Artificial Intelligence Platform', ['aip', .2])], at=['aip', -.5], icon='predictive-analysis', out=['llm', -1.2]),
        Q('"...secure connectivity to large language models"', 'Palantir documentation, on AIP', at=['llm', -1.0], s=70)]),
 B('p6b', ['p6_04', 'p6_05', 'p6_06'], gaps=[.35, .4], cues={'m': 'May 2023', 'q': ('p6_05', 'nothing'), 'p': ('p6_06', '21%')},
   els=[Z('zdate', top='the first version goes out', text='May 2023', at=['m', -.5], s=130, out=['q', -.6]),
        Q('"...nothing I\'ve ever seen in 20 years of being involved in Palantir"', 'Alex Karp, on demand for AIP (Fortune, 9 May 2023)', at=['q', -.4], s=62, out=['p', -.5]),
        Z('znum', from_=0, to=21, pre='+', unit='%', at=['p', -.4], dur=.9, s=280, sub='Palantir shares, at their highest that day', subAt=['p', .3])]),
 B('p6c', ['p6_07', 'p6_08', 'p6_09'], gaps=[.35, .35], cues={'bc': 'boot camps', 'tr': ('p6_08', 'tried'), 'pt': ('p6_09', 'Pontiac')},
   els=[CAP('bi_bootcamp', ['bc', -.6], 'Business Insider, 23 April 2024', marks=[('bc', ['bc', -.1])], w=1400, out=['pt', -.6], alt=W('[[boot camps]]', at=['bc', -.3], out=['pt', -.6])),
        W('Pontiac, Michigan:\nrides around [[a racetrack]]', at=['pt', -.3], s=80)]),
 B('p6d', ['p6_10', 'p6_11', 'p6_12'], gaps=[.35, .3], cues={'n': '500', 'rc': ('p6_11', 'rock concert'), 'lm': ('p6_12', 'limiting')},
   els=[Z('znum', text='500+', at=['n', -.4], s=280, sub='boot camps in a year', subAt=['n', .3], out=['rc', -.6]),
        Q('"It\'s like a rock concert."', 'Alex Karp', at=['rc', -.4], s=86, out=['lm', -.3]),
        Q('"We\'re limiting the number of people who can come."', 'Alex Karp (Business Insider)', at=['lm', -.2], s=70)]),
 B('p6e', ['p6_13', 'p6_14'], gaps=[.4], cues={'fy': 'full year', 'ni': '$210 million', 'rv': '$2.23 billion', 'us': ('p6_14', '70%')},
   els=[OBJ('Year', '2023', [('Revenue', '$2.23B', ['rv', -.2]), ('Net income', '$210M', ['ni', -.2], {'tone': 'green'})], at=['fy', -.4], icon='timeline-line-chart', chip=dict(text='first full-year profit', tone='green', at=['ni', .5]), out=['us', -.6]),
        Z('znum', from_=0, to=70, pre='+', unit='%', at=['us', -.4], dur=.9, s=280, sub='US commercial revenue, last quarter of 2023, year on year', subAt=['us', .3])]),
 B('p6f', ['p6_15', 'p6_16'], gaps=[.35], cues={'sp': 'S&P 500', 'aa': ('p6_16', 'American Airlines')}, bg=BGP('nyse_sign', b=.3),
   els=[OBJ('Index change', 'S&P 500', [('Joins', 'Palantir Technologies', ['sp', .3], {'tone': 'blue'}), ('Replaces', 'American Airlines Group', ['aa', -.1]), ('From', '23 September 2024', ['aa', .8])], at=['sp', -.5], icon='trending-up')]),
 B('p6g', ['p6_17', 'p6_18', 'p6_19'], gaps=[.35, .4], cues={'p': '340%', 'b3': ('p6_18', 'three best'), 'v': ('p6_19', '$172 billion')},
   els=[Z('znum', from_=0, to=340, pre='+', unit='%', at=['p', -.6], dur=1.1, s=280, sub='Palantir shares in 2024: up more than 340%, one of the three best in the S&P 500', subAt=['b3', -.4], out=['v', -1.2]),
        Z('spark', at=['v', -1.0], title='market value', w=1300, pts=[dict(MV[0], at=['v', -.9]), dict(MV[1], at=['v', -.5]), dict(MV[2], at=['v', .1])])]),
 END(),
]

P7 = [
 CH(7, 'ImmigrationOS', 'Who decides what [[the data]] is [[used for]]?', 'nyt' if have('nyt') else None, b=.42),
 B('p7a', ['p7_01', 'p7_02'], gaps=[.4], cues={'ice': 'Immigration', 'v': ('p7_02', '$29.9 million'), 'os': ('p7_02', 'ImmigrationOS')},
   els=[OBJ('Contract', 'ImmigrationOS', [('Agency', 'U.S. Immigration and Customs Enforcement', ['ice', .5]), ('Value', '$29.9M', ['v', -.1], {'tone': 'gold'}), ('When', 'April 2025', ['os', .6])], at=['ice', -.3], icon='clipboard')]),
 B('p7b', ['p7_03', 'p7_04', 'p7_05', 'p7_06'], gaps=[.3, .3, .35], cues={'doc': 'documents', 'a': ('p7_04', 'Targeting'), 'b': ('p7_05', 'Real-time'), 'c': ('p7_06', 'identification')},
   els=[Z('zlist', title="from ICE's contract documents", at=['doc', -.2], w=1100, items=[dict(text='"targeting and enforcement prioritization"', at=['a', -.2]), dict(text='"real-time visibility into instances of self-deportation"', at=['b', -.2]),
          dict(text='"immigration lifecycle from identification to removal"', at=['c', -.2])])]),
 B('p7c', ['p7_07'], cues={'nc': 'no competition', 'q': 'only source'},
   els=[Q('"Palantir is the only source that can provide the required capabilities..."', "ICE's justification for not holding a competition (The Register)", at=['q', -.9], s=62)]),
 B('p7d', ['p7_08'], cues={'h': 'headline'},
   els=[CAP('register_ice', ['h', -.3], 'The Register, 21 April 2025', marks=[('eye', ['h', .6])], w=1500, alt=W('an [[all-seeing]] eye', at=['h', -.3]))]),
 B('p7e', ['p7_09', 'p7_10'], gaps=[.4], cues={'tm': 'Ted Mabrey', 'jz': ('p7_10', 'Jaime Zapata')},
   els=[CAP('tc_mabrey', ['tm', -.4], 'TechCrunch, 20 April 2025', marks=[('def', ['tm', .6])], w=1400, out=['jz', -1.4], alt=Z('zwho', name='Ted Mabrey', role="Palantir's global head of commercial", at=['tm', -.3], out=['jz', -1.4])),
        W('after the murder of\nAgent [[Jaime Zapata]]', at=['jz', -1.0], s=84, by='where Palantir\'s work with Homeland Security began, Mabrey said')]),
 B('p7f', ['p7_11'], cues={'q': 'alive'},
   els=[Q('"When people are alive because of what you built, and others are dead because what you built was not yet good enough..."', "Ted Mabrey, Palantir's global head of commercial, April 2025", at=['q', -.7], s=58)]),
 B('p7g', ['p7_12'], cues={'d': '30th of May', 'nyt': 'New York Times', 'm': 'merge data'}, bg=BGP('nyt', b=.34),
   els=[Z('zdate', text='30 May 2025', at=['d', -.4], s=124, out=['m', -.6]),
        W('The New York Times: Palantir and the push to\n[[merge data across federal agencies]]', at=['m', -.6], s=60)]),
 B('p7h', ['p7_13', 'p7_14'], gaps=[.4], cues={'u': 'blatantly', 'n': ('p7_14', 'never')},
   els=[Q('"...blatantly untrue."', 'Palantir, on the New York Times article, June 2025', at=['u', -.5], s=96, out=['n', -.6]),
        Q('"Palantir never collects data to unlawfully surveil Americans"', 'Palantir, June 2025', at=['n', -.4], s=66)]),
 B('p7i', ['p7_15'], post=.9, cues={'cr': 'critics', 'cu': 'customers'},
   els=[Z('zlist', at=['cr', -.3], w=1000, items=[dict(text="its critics: not convinced", at=['cr', -.1]), dict(text='its customers: kept buying', at=['cu', -.1])])]),
 END(),
]

P8 = [
 CH(8, 'Ten Billion', 'How big can a [[software contract]] get?', 'pentagon' if have('pentagon') else ('pentagon2' if have('pentagon2') else None), b=.45, what='The Pentagon'),
 B('p8a', ['p8_01', 'p8_02'], gaps=[.4], cues={'d': '31st of July', 'v': ('p8_02', '$10 billion')},
   els=[CAP('army_ea', ['d', -.4], 'army.mil, 31 July 2025', w=1300, crop=600, out=['v', -.5], alt=Z('zdate', text='31 July 2025', at=['d', -.4], s=124, out=['v', -.5])),
        Z('znum', to=10, pre='$', unit='B', at=['v', -.4], dur=1.0, s=300, sub='up to, over as long as ten years', subAt=['v', .5])]),
 B('p8b', ['p8_03'], cues={'n': '75'},
   els=[Z('znum', text='75 → 1', at=['n', -.4], s=240, sub='separate contracts, folded into one agreement', subAt=['n', .5])]),
 B('p8c', ['p8_04'], cues={'q': 'most it could'},
   els=[Q('"This amount represents the maximum potential value of the contract, not any specific obligations or commitments."', 'U.S. Army, 31 July 2025', at=['q', -1.2], s=56)]),
 B('p8d', ['p8_05'], cues={'g': 'Leo Garciga', 'q': 'pivotal'},
   els=[Q('"...a pivotal step in the Army\'s commitment to modernizing our capabilities"', 'Leo Garciga, the Army\'s chief information officer', at=['q', -.6], s=62)]),
 B('p8e', ['p8_06', 'p8_07'], gaps=[.4], cues={'ny': 'Nine years', 'v': ('p8_07', '$424 billion')},
   els=[W('2016: sued the Army\n2025: [[up to $10 billion]] from it', at=['ny', -.3], s=74, out=['v', -1.4]),
        Z('spark', at=['v', -1.2], title='market value', w=1400, pts=[dict(MV[0], at=['v', -1.1]), dict(MV[1], at=['v', -.8]), dict(MV[2], at=['v', -.5]), dict(MV[3], at=['v', .1])])]),
 B('p8f', ['p8_08', 'p8_09', 'p8_10', 'p8_11'], gaps=[.35, .3, .35], cues={'mb': ('p8_09', 'Michael Burry'), 'nv': ('p8_10', 'Nvidia'), 'pl': ('p8_10', 'Palantir'), 'po': ('p8_11', 'put options')},
   els=[Z('zwho', name='Michael Burry', role='the investor made famous by The Big Short', at=['mb', -.3], s=84, out=['nv', -.5]),
        OBJ('Filing', 'Scion Asset Management', [('Bets against', 'Nvidia', ['nv', -.1]), ('and', 'Palantir', ['pl', -.1], {'tone': 'red'}), ('Put options', 'more than $1 billion', ['po', .2], {'tone': 'gold'})], at=['nv', -.4], icon='trending-down')]),
 B('p8g', ['p8_12', 'p8_13', 'p8_14'], gaps=[.35, .4], cues={'c': 'CNBC', 'q': ('p8_13', 'shorting'), 'cr': ('p8_14', 'crazy')},
   els=[Q('"The two companies he\'s shorting are the ones making all the money, which is super weird."', 'Alex Karp, CNBC, 4 November 2025', at=['q', -.5], s=60, out=['cr', -1.6]),
        W('"bats–t crazy"', at=['cr', -1.2], s=110, by='Karp, on the bet (Fortune)')]),
 B('p8h', ['p8_15'], post=.9, cues={'s': 'same numbers', 'w': 'worth'},
   els=[W('same numbers,\n[[a different price]]', at=['s', -.4], s=90)]),
 END(),
]

P9 = [
 CH(9, 'Sovereign AI', 'Is Palantir worth [[what it costs]]?', 'wallst' if have('wallst') else None, b=.45),
 B('p9a', ['p9_01', 'p9_02'], gaps=[.4], cues={'d': '2nd of November', 'r': ('p9_02', '$2.31 billion'), 'g': ('p9_02', '96%')},
   els=[CAP('fv_q3', ['d', -.4], 'Palantir Q3 2026 results (Business Wire via Finviz), 2 November 2026', marks=[('148', ['d', 1.2])], w=1400, out=['r', -.5], alt=Z('zdate', text='2 November 2026', at=['d', -.4], s=124, out=['r', -.5])),
        Z('znum', to=2.31, dec=2, pre='$', unit='B', at=['r', -.4], dur=1.0, s=280, sub='revenue, July to September 2026: up 96% in a year', subAt=['g', -.3])]),
 B('p9b', ['p9_03', 'p9_04'], gaps=[.35], cues={'b': '$984 million', 'g': ('p9_04', '$953 million')},
   els=[OBJ('Quarter', 'United States, July to September 2026', [('Businesses', '$984M · up 148%', ['b', -.2], {'tone': 'green'}), ('Government', '$953M · up 96%', ['g', -.2])], at=['b', -.6], icon='timeline-line-chart')]),
 B('p9c', ['p9_05'], cues={'q': 'surpassed'}, bg=BGP('pl_davos', b=.3, zoom=[1.02, 1.08], pos='30% 40%'),
   els=[Q('"Our U.S. commercial revenue has surpassed our U.S. government revenue for the first time in our company\'s history."', 'Alex Karp, 2 November 2026', at=['q', -1.4], s=58)]),
 B('p9d', ['p9_06', 'p9_07'], gaps=[.4], cues={'sp': 'spies', 'p': ('p9_07', '$1.13 billion')},
   els=[W('built for spies;\nnow more of its US money from [[businesses]]', at=['sp', -.4], s=70, out=['p', -.6]),
        Z('znum', to=1.13, dec=2, pre='$', unit='B', at=['p', -.4], dur=1.0, s=280, sub='profit in three months', subAt=['p', .5])]),
 B('p9e', ['p9_08'], cues={'r': 'Rule of 40', 'n': '158'},
   els=[Z('znum', from_=0, to=158, at=['n', -.6], dur=.9, s=300, sub='"Rule of 40" score: revenue growth 96% + adjusted operating margin 62%', subAt=['r', -.2])]),
 B('p9f', ['p9_09', 'p9_10'], gaps=[.4], cues={'s': 'Sovereign', 'q': ('p9_10', 'imposing')}, bg=BGP('pl_davos', b=.26, zoom=[1.08, 1.02], pos='30% 40%'),
   els=[W('"the Sovereign AI movement"', at=['s', -.4], s=96, by='Alex Karp, 2 November 2026', out=['q', -.6]),
        Q('"...imposing the most dramatic dichotomy between haves and have nots"', 'Alex Karp', at=['q', -.4], s=64)]),
 B('p9g', ['p9_11', 'p9_12'], gaps=[.35], cues={'g': '$8.53 billion', 'c': ('p9_12', '$10.4 billion')},
   els=[OBJ('Outlook', 'Palantir, 2026', [('Expected revenue', '$8.53B', ['g', -.2], {'tone': 'blue'}), ('Cash and Treasuries', '$10.4B', ['c', -.2])], at=['g', -.8], icon='predictive-analysis')]),
 B('p9h', ['p9_13', 'p9_14'], gaps=[.4], cues={'f': 'fell', 'd': ('p9_14', '20th of November'), 'p': ('p9_14', '31%')},
   els=[CAP('yh_record', ['f', -.4], 'Investing.com via Yahoo Finance, 19 November 2026', marks=[('sink', ['f', .1])], w=1400, out=['d', -.5], alt=W('and yet [[the shares fell]]', at=['f', -.4], out=['d', -.5])),
        Z('znum', from_=0, to=31, pre='−', unit='%', at=['p', -.5], dur=.9, s=280, sub='below the record close, 20 November 2026 ($209.05 → $143.49)', subAt=['p', .4])]),
 B('p9i', ['p9_15'], cues={'h': 'hundred times'},
   els=[Z('znum', text='~100×', at=['h', -.5], s=280, sub='share price ÷ profit per share over the past year, mid-November 2026', subAt=['h', .4])]),
 B('p9j', ['p9_16', 'p9_17'], gaps=[.4], cues={'t': 'median', 'n': ('p9_17', 'no margin')},
   els=[Z('zlist', at=['t', -.4], w=1100, items=[dict(text="analysts' median target: well above the share price", at=['t', -.2]), dict(text='"...a multiple that leaves no margin for a slower quarter"', at=['n', -.6])])]),
 END(),
]

P10 = [
 B('r1', ['p10_01', 'p10_02', 'p10_03', 'p10_04', 'p10_05', 'p10_06', 'p10_07'], pre=.6, enter='fade', gaps=[.35, .3, .3, .35, .35, .35],
   cues={'pp': 'PayPal', 'iq': ('p10_01', '$2 million'), 'ap': ('p10_02', 'apologised'), 'su': ('p10_03', 'sued'), 'dv': ('p10_04', 'Denver'), 'uk': ('p10_05', 'Ukraine'), 'mo': ('p10_06', 'companies'), 'cs': ('p10_07', 'chosen sides')},
   els=[Z('zlist', at=['pp', -.4], w=1100, items=[dict(text='fraud software from PayPal', at=['pp', -.2]), dict(text='$2 million from the CIA\'s venture fund', at=['iq', -.2]), dict(text='an apology to a journalist', at=['ap', -.2]),
          dict(text='sued the US Army, and won', at=['su', -.2]), dict(text='left Silicon Valley for Denver', at=['dv', -.2]), dict(text='Ukraine · NATO · ICE', at=['uk', -.1]), dict(text='more of its US money from companies', at=['mo', -.3]),
          dict(text='"We have chosen sides"', at=['cs', -.2])])]),
 B('r2', ['p10_08', 'p10_09'], gaps=[.5], post=1.2, cues={'cu': 'customers', 'cr': 'critics', 'st': ('p10_09', 'seeing stone')}, flat=True,
   els=[Z('zlist', at=['cu', -.3], w=1000, items=[dict(text='to its customers: the point', at=['cu', -.1]), dict(text='to its critics: the danger', at=['cr', -.1])], out=['st', -.6]),
        Z('plogo', d=LOGO, at=['st', -.4], s=200, sub='it all depends on whose hands it is in')]),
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
