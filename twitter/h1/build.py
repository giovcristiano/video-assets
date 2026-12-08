"""The Twitter to X film, as scene specs (the grammar of the earlier films: h1/bk.py, rm/src/rst.jsx, ed.jsx, oad.jsx, ftd.jsx) plus one device of its own (rm/src/twd.jsx: crowd).
Posts are set as post cards with the words exactly as the sources quote them (facts.md); they are not captures of the posts.
People: only photographs Gio sent (Musk, Agrawal 2005, Taylor, McCormick, Yaccarino). Places and things: Wikimedia Commons, licences in h1/photos.json.
Logos: official marks from Simple Icons (x, tesla, spacex). No Twitter bird is drawn: the real sign appears only in photographs of the building.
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
def POST(lines, at, date, who='Elon Musk', role='post', photo='tw_musk', src='words as quoted in the sources: not a capture of the post', **kw):
    return Z('post', at=at, who=who, role=role, date=date, photo=photo, pos='50% 22%', lines=lines, src=src, **kw)
MUSKC = 'U.S. Air Force Academy · public domain'

P1 = [
 B('co1', ['co01', 'co02'], pre=.6, enter='fade', gaps=[.45], post=.4, cues={'d': '26th', 'm': ('co02', 'man'), 's': ('co02', 'sink')}, bg=BGP('tw_hq', b=.3, zoom=[1.1, 1.0], at=['m', -.5]),
   els=[Z('zdate', top='Wednesday', text='26 October 2022', at=['d', -.4], s=150, out=['m', -.6]),
        W('carrying [[a sink]]', at=['s', -.9], s=110, top="Twitter's headquarters, San Francisco")]),
 B('co2', ['co03'], post=.5, cues={'p': 'posted', 'e': 'Entering', 'l': 'Let'}, flat=True,
   els=[POST([dict(text='Entering Twitter HQ', at=['e', -.2]), dict(text='let that sink in!', at=['l', -.2])], ['p', -.6], '26 Oct 2022')]),
 B('co3', ['co04', 'co05'], gaps=[.5], post=.5, cues={'o': 'owned', 'v': '$44 billion', 'h': ('co05', 'himself'), 'c': ('co05', 'court')},
   els=[Z('znum', to=44, pre='$', unit='B', at=['v', -.8], dur=1.0, s=340, cap='the price of Twitter, 27 October 2022', capAt=['o', -.4], out=['h', -1.6]),
        Z('zlist', at=['h', -1.3], w=1150, s=52, items=[dict(text='a price he had offered himself', at=['h', -1.0]), dict(text='then a summer in court, trying not to pay it', at=['c', -1.6], tone='blue')])]),
 B('co4', ['co06', 'co07'], pre=.3, gaps=[.6], post=.9, cues={'g': 'gone', 't': ('co07', 'Twitter'), 'x': ('co07', 'X')}, bg=BGP('tw_hq_bare', b=.26, zoom=[1.02, 1.1]),
   els=[W('[[Twitter]]', at=['g', -1.6], s=150, top='within a year, the name was gone', out=['t', -.6]),
        Z('graph', at=['x', -.5], nodes=[N('x', 'X', 960, 480, ['x', -.5], logo='x', big=True, sub='how Twitter became it')], edges=[])]),
 CH(1, 'The Stake', 'How do you become Twitter\'s [[largest shareholder]]?', PH('tw_sign'), b=.42, what="the sign on Twitter's headquarters, San Francisco"),
 B('p1a', ['p1_01', 'p1_02'], gaps=[.45], post=.4, cues={'d': '4th', 'm': 'Elon', 'p': ('p1_02', '9%'), 'l': ('p1_02', 'largest')},
   els=[Z('zwho', name='Elon Musk', top='4 April 2022', role='reveals a stake he had built quietly', photo='tw_musk', pw=380, ph=460, pos='50% 22%', note=MUSKC, at=['d', -.5], s=76, tw=900, out=['p', -1.0]),
        Z('znum', to=9, unit='%', at=['p', -.6], dur=.8, s=340, cap='of Twitter: about', capAt=['p', -.9], sub='its largest shareholder', subAt=['l', -.5])]),
 B('p1b', ['p1_03', 'p1_04', 'p1_05'], gaps=[.45, .5], post=.5, cues={'s': 'seat', 'a': ('p1_04', 'Parag'), 'q': ('p1_05', 'passionate'), 'c': ('p1_05', 'critic')},
   els=[W('a seat on\n[[the board]]', at=['s', -1.0], s=96, top='the same day', out=['a', -1.0]),
        Z('zwho', name='Parag Agrawal', role='chief executive of Twitter', photo='tw_agrawal', pw=360, ph=460, pos='50% 22%', note='photograph from 2005 · icpcnews · CC BY 2.0', at=['a', -.6], s=72, tw=980,
          quote='"both a [[passionate believer]] and [[intense critic]] of the service"', quoteAt=['q', -.9], qs=46)]),
 B('p1c', ['p1_06', 'p1_07'], gaps=[.55], post=.9, cues={'f': 'Five', 't': 'turned', 'b': ('p1_07', 'board member'), 'y': ('p1_07', 'buyer')},
   els=[Z('count', n=5, at=['f', -.5], dur=1.2, label='days', from_='4 April: offered a seat', to='9 April: turns it down', out=['b', -.8]),
        Z('zlist', at=['b', -.5], w=1150, s=52, items=[dict(text='a board member has duties to the company', at=['b', -.3]), dict(text='a buyer does not', at=['y', -.6], tone='blue')])]),
 END(),
]

P2 = [
 CH(2, 'The Offer', 'What is a [[town square]] worth?', PH('tw_hq'), b=.42, what="Twitter's headquarters, San Francisco"),
 B('p2a', ['p2_01', 'p2_02'], gaps=[.45], post=.4, cues={'d': '13th', 't': 'Bret', 'p': ('p2_02', '$54.20')},
   els=[Z('zwho', name='Bret Taylor', top='13 April 2022: a letter to', role="chair of Twitter's board", photo='tw_taylor', pw=380, ph=460, pos='50% 22%', note='TechCrunch · CC BY 2.0', at=['d', -.5], s=76, tw=900, out=['p', -1.2]),
        Z('znum', to=54.20, dec=2, pre='$', at=['p', -.8], dur=1.0, s=320, cap='for every share', capAt=['p', -1.1])]),
 B('p2b', ['p2_03', 'p2_03b'], gaps=[.5], post=.6, cues={'b': 'best', 'x': ('p2_03b', 'extraordinary'), 'u': ('p2_03b', 'unlock')}, flat=True,
   els=[Q('"This is my [[best and final offer]]."', "Elon Musk, letter to Twitter's board, 13 April 2022", at=['b', -.5], s=78, out=['x', -1.2]),
        Q('"Twitter has [[extraordinary potential]]. I will unlock it."', 'the same letter', at=['x', -.8], s=68)]),
 B('p2c', ['p2_04', 'p2_05', 'p2_06'], gaps=[.45, .5], post=.5, cues={'y': 'yes', 't': ('p2_05', '$44 billion'), 'p': ('p2_06', '38%')}, bg=BGP('tw_wallst', b=.16, zoom=[1.04, 1.1]),
   els=[Z('zdate', text='25 April 2022', at=['y', -1.4], s=150, sub='Twitter says yes', subAt=['y', -.3], out=['t', -1.2]),
        Z('znum', to=44, pre='$', unit='B', at=['t', -.8], dur=1.0, s=320, cap='in cash', capAt=['t', .5], out=['p', -1.3]),
        Z('bars', title='price per share', at=['p', -1.0], lw=560, items=[dict(label='1 April: before anyone knew', v=39.3, s='the market price', tone='dim', at=['p', -.8]), dict(label="Musk's offer", v=54.2, s='$54.20: 38% more', at=['p', -.3])], note="38% premium: Twitter's announcement, 25 April 2022")]),
 B('p2d', ['p2_07'], post=.5, cues={'d': '$25.5 billion', 'e': '$21 billion'}, flat=True,
   els=[Z('split', at=['d', -1.2], title='how he would pay', parts=[dict(pct=55, label='debt and margin loans', sub='$25.5 billion', tone='dim', at=['d', -.7]), dict(pct=45, label='equity', sub='about $21 billion', at=['e', -.8])], note="Twitter's announcement, 25 April 2022 (shares of the $46.5 billion committed, rounded)")]),
 B('p2e', ['p2_08', 'p2_09', 'p2_10'], gaps=[.45, .5], post=.6, cues={'w': 'why', 'f': ('p2_09', 'Free'), 't': ('p2_10', 'town square')},
   els=[Z('zwho', name='Elon Musk', top="in Twitter's announcement", role='25 April 2022', photo='tw_musk2', pw=380, ph=460, pos='50% 25%', note='Ministério das Comunicações · CC BY 2.0', at=['w', -1.2], s=72, tw=1000,
          quote='"[[Free speech]] is the bedrock of a functioning democracy"', quoteAt=['f', -.4], qs=48, out=['t', -1.5]),
        Q('"the digital [[town square]]"', "what he called Twitter, in the same announcement", at=['t', -1.1], s=92)]),
 B('p2f', ['p2_11'], post=.9, cues={'s': 'signed', 'p': 'pay'}, flat=True,
   els=[Z('zlist', at=['s', -.8], w=900, s=60, items=[dict(text='the contract: signed', at=['s', -.5]), dict(text='all that was left: to pay', at=['p', -1.0], tone='blue')])]),
 END(),
]

P3 = [
 CH(3, 'On Hold', 'Can you [[walk away]] from a signed deal?', PH('tw_market'), b=.4, what='Market Street, San Francisco'),
 B('p3a', ['p3_01', 'p3_02'], gaps=[.45], post=.4, cues={'e': 'Eighteen', 'h': ('p3_02', 'temporarily')}, flat=True,
   els=[Z('count', n=18, at=['e', -.4], dur=1.3, label='days', from_='25 April: signed', to='13 May: a new post', out=['h', -1.4]),
        Q('"[[temporarily on hold]]"', 'Elon Musk, post of 13 May 2022, on the deal', at=['h', -.8], s=104)]),
 B('p3b', ['p3_03', 'p3_04'], gaps=[.5], post=.5, cues={'s': 'spam', 'c': ('p3_04', 'committed')}, flat=True,
   els=[W('how many accounts were\n[[spam, or fake]]?', at=['s', -1.6], s=84, top='what he said he wanted to know', out=['c', -1.4]),
        POST([dict(text='Still committed to acquisition', at=['c', -.6])], ['c', -1.1], '13 May 2022')]),
 B('p3c', ['p3_05', 'p3_06'], gaps=[.5], post=.6, cues={'a': 'Agrawal', 'l': 'long', 'e': ('p3_06', 'emoji'), 'c': ('p3_06', 'compliment')},
   els=[Z('zwho', name='Parag Agrawal', top='16 May 2022', role='publishes how Twitter counts spam', photo='tw_agrawal', pw=360, ph=460, pos='50% 22%', note='photograph from 2005 · icpcnews · CC BY 2.0', at=['a', -.7], s=72, tw=900, out=['e', -1.6]),
        W('one emoji', at=['e', -1.2], s=120, top="Musk's reply", by='it was not a compliment', byAt=['c', -.9])]),
 B('p3d', ['p3_06b', 'p3_06c'], gaps=[.5], post=.5, cues={'m': 'market', 't': ('p3_06c', 'Tesla'), 'h': ('p3_06c', '$100 billion')}, bg=BGP('tw_tesla', b=.18, zoom=[1.04, 1.1], at=['t', -.8]),
   els=[W('the market\n[[had fallen]]', at=['m', -.9], s=96, top="what Twitter later told a court had changed", out=['t', -.8]),
        Z('graph', at=['t', -.5], nodes=[N('t', 'Tesla', 960, 300, ['t', -.5], logo='tesla', big=True, sub="Musk's stake")], edges=[], out=['h', -1.3]),
        Z('znum', to=100, pre='$', unit='B', at=['h', -.9], dur=1.0, s=300, cap="lost from the value of his Tesla stake since its peak: more than", capAt=['h', -1.2], sub="Twitter's complaint, 12 July 2022", subAt=['h', .5])]),
 B('p3e', ['p3_07', 'p3_08', 'p3_09'], gaps=[.45, .5], post=.9, cues={'d': '8th', 'f': ('p3_08', 'false'), 'e': ('p3_09', 'ending')}, flat=True,
   els=[Z('zdate', text='8 July 2022', at=['d', -.4], s=160, sub="a letter from Musk's lawyers", out=['f', -1.2]),
        Q('"[[false and misleading]] representations"', "what the letter accused Twitter of (NPR)", at=['f', -.8], s=74, out=['e', -1.4]),
        W('he was\n[[ending the agreement]]', at=['e', -1.0], s=100)]),
 END(),
]

P4 = [
 CH(4, 'The Lawsuit', 'What happens when the company [[sues the buyer]]?', PH('tw_court'), b=.42, what='the courthouse in Wilmington, Delaware'),
 B('p4a', ['p4_01', 'p4_02'], gaps=[.45], post=.4, cues={'f': 'Four', 's': 'sued', 'd': ('p4_02', 'Delaware'), 'c': ('p4_02', 'contracts')}, bg=BGP('tw_wilmington', b=.2, zoom=[1.04, 1.1], at=['d', -.7]),
   els=[Z('zdate', text='12 July 2022', at=['f', -.4], s=160, sub='Twitter sues Elon Musk', subAt=['s', -.4], out=['d', -.8]),
        OBJ('Court', "Delaware's Court of Chancery", [('Where', 'Wilmington, Delaware', ['d', -.2]), ('What it decides', 'disputes over contracts like this one', ['c', -.9])], at=['d', -.5], icon='scale', w=1400)]),
 B('p4b', ['p4_03', 'p4_04', 'p4_05'], gaps=[.45, .45], post=.6, cues={'r': 'refuses', 'h': ('p4_04', 'hypocrisy'), 'b': ('p4_05', 'bad faith')}, flat=True,
   els=[Z('doc', at=.15, head='COMPLAINT', meta='Twitter, Inc. v. Elon R. Musk · 12 July 2022', foot="words of the complaint, set in type: not a capture of the page",
          lines=[dict(text='“Musk refuses to honor his obligations to Twitter and its stockholders”', at=['r', -.6], hl='refuses to honor his obligations', hlAt=['r', .6], s=46),
                 dict(text='“Musk’s exit strategy is a model of hypocrisy.”', at=['h', -1.6], hl='a model of hypocrisy', hlAt=['h', -.2], s=46),
                 dict(text='“Musk’s strategy is also a model of bad faith.”', at=['b', -.8], hl='a model of bad faith', hlAt=['b', .1], s=46)])]),
 B('p4c', ['p4_06', 'p4_07'], gaps=[.5], post=.5, cues={'o': 'order', 'm': ('p4_07', 'Musk'), 'f': ('p4_07', 'fake')},
   els=[W('an order making him\n[[buy the company]]', at=['o', -.6], s=92, top='what Twitter asked the court for', out=['m', -.6]),
        Z('zlist', at=['m', -.3], w=1200, s=50, title='29 July 2022', items=[dict(text='Musk sues back', at=['m', -.1]), dict(text='his claim: Twitter misled him about fake accounts', at=['f', -1.4])])]),
 B('p4d', ['p4_08', 'p4_09'], gaps=[.5], post=.4, cues={'s': 'September', 'v': 'voted', 't': ('p4_09', '17th')},
   els=[W('shareholders vote\n[[to accept his money]]', at=['v', -1.0], s=88, top='13 September 2022', out=['t', -1.6]),
        Z('zwho', name='Chancellor Kathaleen McCormick', top='the judge', role='trial set for 17 October 2022', photo='tw_mccormick', pw=380, ph=480, pos='50% 22%', note='Eric Crossan · CC BY-SA 4.0', at=['t', -1.3], s=62, tw=980)]),
 B('p4e', ['p4_10', 'p4_11'], gaps=[.5], post=.9, cues={'n': 'never', 'a': 'after all', 'j': ('p4_11', 'judge'), 'd': ('p4_11', '28th')}, flat=True,
   els=[Z('cal', at=.15, month='October 2022', items=[dict(d='Mon', n='3', ev='Musk: will buy after all', at=['a', -1.4]), dict(d='Mon', n='17', ev='trial: never held', at=['n', -.2]), dict(d='Fri', n='28', ev="the judge's deadline", at=['d', -.5])])]),
 END(),
]

P5 = [
 CH(5, 'The Keys', 'What do you do on [[day one]]?', PH('tw_sign'), b=.4, what="the sign on Twitter's headquarters, San Francisco"),
 B('p5a', ['p5_01', 'p5_02'], gaps=[.45], post=.4, cues={'s': 'spare', 'd': ('p5_02', '27th'), 'b': ('p5_02', 'belonged')}, bg=BGP('tw_hq', b=.24, zoom=[1.03, 1.1]),
   els=[Z('zdate', top='Thursday', text='27 October 2022', at=['d', -.5], s=150, sub='Twitter belongs to Elon Musk', subAt=['b', -.5])]),
 B('p5b', ['p5_03'], post=.5, cues={'c': 'chief executive', 'f': 'financial', 'g': 'general counsel', 'l': 'legal', 'x': 'fired'},
   els=[Z('zlist', at=['c', -.6], w=1250, s=46, title='fired that day', items=[dict(text='Parag Agrawal, chief executive', at=['c', -.3]), dict(text='Ned Segal, chief financial officer', at=['f', -.5]), dict(text='Sean Edgett, general counsel', at=['g', -.3]),
          dict(text='Vijaya Gadde, head of legal and policy', at=['l', -.6])], foot='Axios, 28 October 2022')]),
 B('p5c', ['p5_04', 'p5_05', 'p5_06'], gaps=[.5, .5], post=.5, cues={'f': 'first', 'b': ('p5_05', 'bird'), 't': ('p5_06', 'Chief')}, flat=True,
   els=[POST([dict(text='the bird is freed', at=['b', -.3])], ['f', -.6], '27 Oct 2022', out=['t', -1.6]),
        W('[[“Chief Twit”]]', at=['t', -1.0], s=130, top='his new profile')]),
 B('p5d', ['p5_07', 'p5_08'], gaps=[.5], post=.9, cues={'a': 'advertisers', 'h': 'hellscape', 'g': ('p5_08', 'General')}, bg=BGP('tw_gm', b=.2, zoom=[1.04, 1.1], at=['g', -.8]),
   els=[Q('a "[[free-for-all hellscape]]"', 'what he told advertisers Twitter could not become, 27 October 2022', at=['h', -1.2], s=84, out=['g', -.8]),
        OBJ('Advertiser', 'General Motors', [('28 October 2022', 'pauses its advertising on Twitter', ['g', .2], dict(tone='red'))], at=['g', -.5], icon='doc', w=1400, foot='Bloomberg')]),
 END(),
]

P6 = [
 CH(6, 'The Cuts', 'How many people does Twitter [[need]]?', PH('tw_cubicle'), b=.4, what='empty office cubicles (not Twitter\'s)'),
 B('p6a', ['p6_01', 'p6_02'], gaps=[.45], post=.6, cues={'e': '7,500', 'w': ('p6_02', 'week'), 'c': ('p6_02', '3,700')}, flat=True,
   els=[Z('crowd', at=['e', -1.0], cutAt=['c', -.8], cut=3700, cutLabel='about 3,700 cut, a week after the deal closed', note='one dot = 50 people · CBS News, Bloomberg')]),
 B('p6b', ['p6_03', 'p6_04'], gaps=[.45], post=.5, cues={'r': 'reason', 'n': ('p6_04', 'no choice'), 'm': ('p6_04', '$4 million')}, flat=True,
   els=[POST([dict(text="Regarding Twitter's reduction in force,", at=['r', -.3], s=44), dict(text='unfortunately there is no choice when the', at=['n', -1.0], s=44), dict(text='company is losing over $4M/day.', at=['m', -1.2], s=44)], ['r', -.9], '4 Nov 2022')]),
 B('p6c', ['p6_05', 'p6_04b'], gaps=[.5], post=.5, cues={'b': 'blue check', 's': 'sign', 'k': ('p6_04b', 'Stephen'), 'e': ('p6_04b', '$8')}, flat=True,
   els=[W('the [[blue check mark]]', at=['b', -.6], s=110, by='a sign that an account was who it claimed to be', byAt=['s', -.3], out=['k', -.9]),
        POST([dict(text='How about $8?', at=['e', -.4])], ['k', -.5], '31 Oct 2022', role='reply to the author Stephen King')]),
 B('p6d', ['p6_06', 'p6_07'], gaps=[.5], post=.4, cues={'d': '9th', 'p': '$8', 'i': ('p6_07', 'impersonators')},
   els=[Z('tag', at=['d', -.6], items=[dict(kicker='THE BLUE CHECK', label='on sale: 9 November 2022', price='$8', sub='a month', big=True, tone='blue', at=['p', -.6])], out=['i', -1.4]),
        W('quickly bought by\n[[impersonators]]', at=['i', -1.0], s=96, by='Bloomberg')]),
 B('p6e', ['p6_08', 'p6_07b'], gaps=[.5], post=.5, cues={'b': 'bankruptcy', 'a': ('p6_07b', 'Advertisers'), 'g': ('p6_07b', 'General'), 'm': ('p6_07b', "Macy's"), 'c': ('p6_07b', 'Chipotle')}, bg=BGP('tw_macys', b=.18, zoom=[1.04, 1.1], at=['a', -.6]),
   els=[W('[[bankruptcy]]\nwas possible', at=['b', -1.0], s=100, top='10 November 2022: what Musk told staff, Bloomberg reported', out=['a', -.7]),
        Z('zlist', at=['a', -.4], w=1000, s=54, title='advertising paused, as listed by Bloomberg', items=[dict(text='General Motors', at=['g', -.2]), dict(text="Macy's", at=['m', -.2]), dict(text='Chipotle', at=['c', -.2])])]),
 B('p6f', ['p6_09', 'p6_10'], gaps=[.5], post=.4, cues={'f': 'form', 's': 'Stay', 'l': 'leave', 'h': ('p6_10', 'Hundreds')}, flat=True,
   els=[OBJ('Form', '16 November 2022', [('Stay', 'for "long hours at high intensity"', ['s', -.2]), ('Or leave', "with three months' pay", ['l', -.3])], at=['f', -.8], icon='doc', w=1400, out=['h', -.9]),
        W('[[hundreds]] left', at=['h', -.5], s=130)]),
 B('p6g', ['p6_11'], post=.9, cues={'j': 'joke', 'q': 'small fortune', 'l': 'large'}, flat=True,
   els=[POST([dict(text='How do you make a small fortune in social media?', at=['q', -1.4], s=44), dict(text='Start out with a large one.', at=['l', -1.2], s=44)], ['j', -1.2], '17 Nov 2022')]),
 END(),
]

P7 = [
 CH(7, 'The X', 'Why delete a [[famous name]]?', PH('tw_hq_bare'), b=.4, what='the headquarters with its sign blank'),
 B('p7a', ['p7_01', 'p7_02'], gaps=[.45], post=.5, cues={'j': 'July', 'b': 'bird', 'x': ('p7_02', 'X')}, flat=True,
   els=[Z('zdate', text='July 2023', at=['j', -.4], s=170, sub='the bird goes too', subAt=['b', -.4], out=['x', -1.6]),
        Z('pipe', nodes=[dict(id='t', label='Twitter', x=560, y=520, at=['x', -1.3], w=380, tone='dim'), dict(id='x', label='X', x=1360, y=520, at=['x', -.3], tone='blue', w=300)], links=[dict(a='t', b='x', at=['x', -.7], tone='blue')])]),
 B('p7b', ['p7_03', 'p7_04'], gaps=[.5], post=.6, cues={'e': 'everything', 'l': ('p7_04', 'Linda'), 'f': ('p7_04', 'future')},
   els=[Q('an "[[everything app]]"', "Musk's phrase for the idea", at=['e', -.8], s=96, out=['l', -1.3]),
        Z('zwho', name='Linda Yaccarino', role='chief executive of X: July 2023', photo='tw_yaccarino', pw=380, ph=460, pos='40% 25%', note='UK Home Office · CC BY 2.0', at=['l', -.9], s=70, tw=980,
          quote='"the future state of [[unlimited interactivity]]"', quoteAt=['f', -.6], qs=48)]),
 B('p7c', ['p7_05', 'p7_06'], gaps=[.5], post=.5, cues={'a': 'advertisers', 'n': ('p7_06', 'November'), 'd': ('p7_06', 'Disney'), 'p': ('p7_06', 'Apple'), 's': ('p7_06', 'suspended')}, bg=BGP('tw_disney', b=.2, zoom=[1.04, 1.1], at=['d', -.7], out=['p', -.5]),
   els=[W('the advertisers were\n[[less sure]]', at=['a', -.5], s=92, out=['n', -.7]),
        Z('zlist', at=['n', -.4], w=1100, s=54, title='November 2023: campaigns suspended', items=[dict(text='Disney', at=['d', -.2]), dict(text='Apple', at=['p', -.2]), dict(text='over posts Musk himself had promoted', at=['s', .5], tone='dim')], foot='CNBC, 29 November 2023')]),
 B('p7d', ['p7_07', 'p7_08', 'p7_09'], gaps=[.5, .55], post=.7, cues={'s': 'stage', 'b': 'blackmail', 't': ('p7_08', 'two words'), 'y': ('p7_08', 'yourself'), 'd': ('p7_09', 'advertise')}, bg=BGP('tw_nyc', b=.2, zoom=[1.06, 1.14]),
   els=[Q('"If somebody\'s gonna try to [[blackmail]] me with advertising"', 'Elon Musk, DealBook Summit, New York, 29 November 2023 (CNBC)', at=['b', -1.4], s=62, out=['t', -1.0]),
        Q('"Go [[f*** yourself]]."', 'the same answer', at=['y', -.9], s=110, out=['d', -1.2]),
        Q('"[[Don\'t advertise.]]"', 'and then', at=['d', -.7], s=110)]),
 B('p7e', ['p7_10'], post=.9, cues={'f': 'foolish', 'a': 'apologised'}, flat=True,
   els=[Q('"one of the [[most foolish]]" things he had done on the platform', 'how he described one of his own posts, in the same interview: he apologised for it (CNBC)', at=['f', -1.8], s=60)]),
 END(),
]

P8 = [
 CH(8, 'The Merger', 'Who owns X [[now]]?', PH('tw_spacex'), b=.4, what="SpaceX's Starship site, Texas"),
 B('p8a', ['p8_01', 'p8_02', 'p8_03'], gaps=[.45, .5], post=.5, cues={'d': '28th', 'b': 'both sides', 'x': ('p8_02', 'xAI'), 'a': ('p8_02', 'acquired'), 's': ('p8_03', 'shares')}, bg=BGP('tw_dcenter', b=.16, zoom=[1.04, 1.1], at=['x', -.8]),
   els=[Z('zdate', text='28 March 2025', at=['d', -.4], s=150, sub='one more deal, with Musk on both sides', subAt=['b', -.6], out=['x', -.9]),
        Z('graph', at=['x', -.6], nodes=[N('a', 'xAI', 560, 500, ['x', -.6], sub="Musk's AI company", big=True), N('x', 'X', 1360, 500, ['a', -.2], logo='x', big=True, sub='the former Twitter')], edges=[E('a', 'x', ['a', .2], tone='blue', label='acquires, paid in shares')])]),
 B('p8b', ['p8_04', 'p8_05'], gaps=[.55], post=.7, cues={'v': '$33 billion', 'p': ('p8_05', '$44 billion')}, flat=True,
   els=[Z('bars', title='what X was worth', at=['v', -1.2], lw=560, items=[dict(label='what he paid, October 2022', v=44, s='$44B', tone='dim', at=['p', -.8]), dict(label='his own figure, March 2025', sub='"$45B less $12B debt"', v=33, s='$33B', tone='red', at=['v', -.7])], note="Musk's post, 28 March 2025 (TechCrunch)")]),
 B('p8c', ['p8_06', 'p8_06b', 'p8_06c'], gaps=[.45, .5], post=.5, cues={'l': 'Linda', 'o': ('p8_06b', 'opportunity'), 'h': ('p8_06c', 'half')},
   els=[Z('zwho', name='Linda Yaccarino', top='9 July 2025', role='steps down as chief executive', photo='tw_yaccarino', pw=380, ph=460, pos='40% 25%', note='UK Home Office · CC BY 2.0', at=['l', -.9], s=70, tw=980,
          quote='"the [[opportunity of a lifetime]]"', quoteAt=['o', -.8], qs=50, out=['h', -2.4]),
        Z('bars', title="X's advertising revenue", at=['h', -2.0], lw=480, items=[dict(label='2021', v=100, s='', tone='dim', at=['h', -1.8]), dict(label='2025, forecast', v=50, s='about half', tone='red', at=['h', -.5])], note='a forecast by eMarketer, as reported by Axios, July 2025')]),
 B('p8d', ['p8_07', 'p8_08', 'p8_09'], gaps=[.5, .55], post=.9, cues={'f': 'February', 's': 'SpaceX', 'x': 'X came', 't': ('p8_08', '$1.25 trillion'), 'r': ('p8_09', 'rocket')}, bg=BGP('tw_falcon', b=.18, zoom=[1.04, 1.1]),
   els=[Z('graph', at=['f', -.5], nodes=[N('s', 'SpaceX', 480, 500, ['s', -.4], logo='spacex', big=True), N('a', 'xAI', 960, 500, ['s', .5], big=True), N('x', 'X', 1440, 500, ['x', -.4], logo='x', big=True)],
          edges=[E('s', 'a', ['s', .8], tone='blue', label='acquires, February 2026'), E('a', 'x', ['x', -.1], label='owns')], out=['t', -1.2]),
        Z('znum', to=1.25, dec=2, pre='$', unit='T', at=['t', -.8], dur=1.0, s=300, cap='the combined company, as reported', capAt=['t', -1.1], sub='The Guardian, 3 February 2026', subAt=['t', .5], out=['r', -1.6]),
        W('the town square:\n[[a division of a rocket company]]', at=['r', -1.3], s=80)]),
 END(),
]

P9 = [
 CH(9, 'The Bill', 'What did it all [[cost]]?', PH('tw_sec'), b=.4, what="the SEC's headquarters, Washington, D.C."),
 B('p9a', ['p9_01', 'p9_02'], gaps=[.5], post=.4, cues={'o': 'open', 'j': ('p9_02', 'January'), 's': ('p9_02', 'sued')},
   els=[W('one piece was still open:\n[[the very first one]]', at=['o', -.9], s=84, out=['j', -.7]),
        OBJ('Lawsuit', 'SEC v. Musk', [('Filed', 'January 2025', ['j', -.2]), ('About', 'how he built his Twitter stake in 2022', ['s', .4])], at=['j', -.5], icon='scale', w=1400)]),
 B('p9b', ['p9_03', 'p9_03b', 'p9_04'], gaps=[.45, .5], post=.5, cues={'l': 'late', 'b': ('p9_03b', '$500 million'), 'v': ('p9_04', '$150 million')}, flat=True,
   els=[Z('zlist', at=['l', -1.2], w=1350, s=48, title='what the SEC alleged', items=[dict(text='he told the market too late that he was buying', at=['l', -.9]), dict(text='about $500 million of shares bought after the deadline', at=['b', -.9])], foot='allegations: Fortune, July 2026', out=['v', -1.3]),
        Z('znum', to=150, pre='$', unit='M', at=['v', -.9], dur=1.0, s=300, cap='what the delay saved him, the SEC said: about', capAt=['v', -1.2])]),
 B('p9c', ['p9_05', 'p9_06'], gaps=[.5], post=.5, cues={'m': 'May', 'p': '$1.5 million', 'd': ('p9_06', 'dropped')}, flat=True,
   els=[Z('bars', title='the SEC, and the settlement', at=['m', -.5], lw=620, items=[dict(label='what the SEC first asked him to give up', sub='dropped before the settlement', v=150, s='$150M', tone='dim', at=['m', -.2]), dict(label='the penalty, paid by a trust of his', sub='May 2026', v=1.5, s='$1.5M', at=['p', -.8])], note='Fortune, 9 July 2026')]),
 B('p9d', ['p9_07', 'p9_08', 'p9_09'], gaps=[.5, .6], post=1.0, cues={'j': 'judge', 'm': 'misgivings', 'r': ('p9_08', 'red flags'), 's': ('p9_09', 'signed')}, bg=BGP('tw_dc', b=.2, zoom=[1.04, 1.1]),
   els=[Q('"[[serious misgivings]]"', 'the federal judge who approved the settlement, July 2026 (Fortune)', at=['m', -1.0], s=92, out=['r', -1.3]),
        Q('"[[red flags]]"', 'the same ruling', at=['r', -.9], s=110, out=['s', -1.1]),
        W('but she [[signed]]', at=['s', -.7], s=110)]),
 END(),
]

P10 = [
 B('r1', ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'], pre=.6, enter='fade', gaps=[.35, .35, .35, .35, .4],
   cues={'a': 'stake', 'b': ('r2', 'offer'), 'c': ('r3', 'court'), 'd': ('r4', 'staff'), 'e': ('r5', 'name'), 'f': ('r6', 'twice')},
   els=[Z('zlist', at=['a', -.6], w=1200, s=42, items=[dict(text='a stake built quietly', at=['a', -.4]), dict(text='an offer he called his best and final', at=['b', -.5]), dict(text='a summer in court, trying to take it back', at=['c', -.9]),
          dict(text='about half the staff, cut in a single week', at=['d', -.9]), dict(text='a famous name, deleted', at=['e', -.7]), dict(text='a company sold twice more, each time to another of his own', at=['f', -1.3], tone='blue')])]),
 B('r2', ['r7'], pre=.5, post=1.4, cues={'p': '$44 billion', 'l': 'let'}, flat=True,
   els=[W('he paid $44 billion for a bird.', at=['p', -1.0], s=84, dy=-90), W('[[then he let it go]]', at=['l', -.9], s=104, dy=70)]),
 B('outro', ['out01', 'out02'], pre=.6, gaps=[.6], post=2.5, enter='fade', flat=True, cues={'tm': 'Tycoon Media', 'sub': 'subscribe'},
   els=[Z('zwords', text='Tycoon Media', at=['tm', -.3], s=104, by='subscribe, and tell me which company to break down next', byAt=['sub', -.2])]),
 S('end', hold=1.5, enter='fade', comp='rs_black'),
]

# =====================================================================================================================
# THE LONG CUT (26 Nov): 13 chapters. Old scenes are reused by name; new scenes (s...) carry the new lines (a..., b...).
_OLD = {}
for _P in (P1, P2, P3, P4, P5, P6, P7, P8, P9, P10):
    for _s in _P:
        if _s['name'] != 'end': _OLD[_s['name']] = _s
def CARD(old, n, title=None, q=None, photo=None, what=''):
    if old:
        s = dict(_OLD[f'part{old}']); s['props'] = dict(s['props']); s['props']['n'] = n; s['name'] = f'part{n}'; return s
    return CH(n, title, q, PH(photo), b=.4, what=what)
def ZW(text, **kw): return Z('zwords', text=text, **kw)
TXF = 'words quoted from the texts filed in court (NPR, Fortune): set in type, not a capture'
def TX(rows, at, sub=None, foot=TXF, **kw): return Z('texts', at=at, sub=sub, rows=rows, foot=foot, **kw)
AGC = 'photograph from 2005 · icpcnews · CC BY 2.0'; TRC = 'official portrait, January 2025 · The White House · public domain'
N = {}
def NB(name, *a, **kw): N[name] = B(name, *a, **kw); return N[name]
# ---- chapter 1, The Side Project
NB('s1a', ['a1_01', 'a1_02', 'a1_03'], gaps=[.5, .45], post=.4, cues={'m': 'March 2006', 's': 'side project', 'o': ('a1_02', 'Odeo'), 'd': ('a1_02', 'Dorsey'), 'p': ('a1_03', '164 South Park')},
   els=[Z('zdate', text='March 2006', at=['m', -.9], s=150, sub='a side project', subAt=['s', -.4], out=['o', -2.0]),
        OBJ('Founded inside', 'Odeo, a podcasting company', [('The four', 'Jack Dorsey, Noah Glass, Biz Stone, Evan Williams', ['d', -.4]), ('First office', '164 South Park, San Francisco', ['p', -.6])], at=['o', -1.6], icon='doc', w=1500, foot='CNBC, 2022 · CBS News, 2024')])
NB('s1b', ['a1_04'], post=.6, cues={'f': 'first message', 'j': 'just'}, flat=True,
   els=[POST([dict(text='just setting up my twttr', at=['j', -.2])], ['f', -1.0], 'March 2006', who='Jack Dorsey', role='the first post', photo=None)])
NB('s1c', ['a1_05'], post=.4, cues={'y': '2007', 's': 'South by Southwest'},
   els=[Z('zdate', text='2007', at=['y', -.4], s=200, sub='South by Southwest: the crowd takes it up', subAt=['s', -.5])])
NB('s1d', ['a1_06', 'a1_07'], gaps=[.5], post=.4, cues={'c': 'calm', 'o': 'October 2008', 'f': 'fired', 'w': ('a1_07', 'Williams'), 'k': ('a1_07', 'Costolo')},
   els=[Z('zlist', at=['c', -1.2], w=1400, s=48, title='chief executives', items=[dict(text='2006: Jack Dorsey', at=['c', -.6]), dict(text='October 2008: Dorsey is out', at=['o', -.4]), dict(text='by one account, fired by the board', at=['f', -1.0], tone='dim'),
          dict(text='2008: Evan Williams', at=['w', -.5]), dict(text='2010: Dick Costolo', at=['k', -.6])], foot='CNBC, 2022')])
NB('s1e', ['a1_08', 'a1_09', 'a1_10'], gaps=[.5, .5], post=.5, cues={'o': 'Oprah', 'a': 'astronaut', 's': ('a1_09', 'Arab Spring'), 'h': ('a1_10', 'Whitney'), 'm': ('a1_10', '55 minutes')},
   els=[Z('zlist', at=['o', -2.0], w=1200, s=52, title='it kept growing', items=[dict(text="2009: on Oprah Winfrey's show", at=['o', -1.0]), dict(text='2010: a post from orbit', at=['a', -.5]), dict(text='2011: the Arab Spring', at=['s', -1.0])], out=['h', -1.6]),
        Z('znum', to=55, at=['m', -.6], dur=.9, s=320, cap="minutes ahead of the Associated Press: the news of Whitney Houston's death", capAt=['h', -.6], sub='Pew Research, as cited by CNBC', subAt=['m', .8])])
NB('s1f', ['a1_11', 'b1_03'], gaps=[.5], post=.4, cues={'u': '200 million', 'o': ('b1_03', 'Obama'), 'v': ('b1_03', '25 million')},
   els=[Z('znum', to=200, unit='M', at=['u', -.7], dur=1.0, s=300, cap='active users by 2012', capAt=['u', -1.0], out=['o', -1.4]),
        Z('znum', to=25, unit='M', at=['v', -.7], dur=.9, s=300, cap="views of Barack Obama's victory post, November 2012", capAt=['o', -.6], sub='about · CNBC', subAt=['v', .7])])
NB('s1g', ['a1_12', 'a1_13'], gaps=[.5], post=.4, cues={'d': '7th', 'n': 'New York Stock Exchange', 'r': ('a1_13', '$17'), 'p': ('a1_13', '$26')},
   els=[Z('zdate', top='Thursday', text='7 November 2013', at=['d', -.5], s=150, sub='Twitter goes public', subAt=['n', -1.0], out=['r', -2.2]),
        Z('tag', at=['r', -1.8], items=[dict(label='first talked about', price='$17 to $20', tone='dim', at=['r', -.5]), dict(label='the price', price='$26', big=True, tone='blue', at=['p', -.5])], note='TechCrunch, 7 November 2013')])
NB('s1h', ['a1_14', 'a1_15', 'b1_01'], gaps=[.5, .5], post=.4, cues={'f': '$45.10', 'v': ('a1_15', '$32 billion'), 'r': ('b1_01', '$1.8 billion')},
   els=[Z('bars', title='per share, 7 November 2013', at=['f', -1.6], lw=420, items=[dict(label='priced at', v=26, s='$26', tone='dim', at=['f', -1.3]), dict(label='first trade', v=45.1, s='$45.10', at=['f', -.4])], out=['v', -1.6]),
        Z('znum', to=32, pre='$', unit='B', at=['v', -.8], dur=.9, s=300, cap="almost: the company's value at the first trade", capAt=['v', -1.1], sub='$31.8 billion: TechCrunch', subAt=['v', .6], out=['r', -1.4]),
        Z('znum', to=1.8, dec=1, pre='$', unit='B', at=['r', -.7], dur=.9, s=300, cap='raised that day, about', capAt=['r', -1.0])])
NB('s1i', ['a1_16'], post=.9, cues={'u': '230 million', 'l': '$134 million'},
   els=[Z('zlist', at=['u', -1.4], w=1300, s=52, items=[dict(text='more than 230 million monthly users', at=['u', -.9]), dict(text='a loss of $134 million in nine months', at=['l', -1.2], tone='red')], foot='TechCrunch, 7 November 2013')])
# ---- chapter 2, The Problem
NB('s2a', ['a2_01'], post=.4, cues={'p': 'price', 'g': 'growth', 's': 'shares', 'a': 'analysts'},
   els=[Z('zlist', at=['p', -.3], w=1100, s=54, title='within a year', items=[dict(text='user growth: slowing', at=['g', -.6]), dict(text='the shares: falling', at=['s', -.5]), dict(text='analysts: cutting their ratings', at=['a', -.5])], foot='CNBC, 2022')])
NB('s2b', ['a2_02', 'a2_03'], gaps=[.5], post=.4, cues={'y': '2015', 'q': 'Square', 's': ('a2_03', 'Salesforce'), 'n': ('a2_03', 'Nothing')},
   els=[Z('zlist', at=['y', -.5], w=1200, s=52, title='2015', items=[dict(text='Jack Dorsey returns as chief executive', at=['y', -.2]), dict(text='while still running Square', at=['q', -1.2])], out=['s', -2.6]),
        ZW('a sale? [[Salesforce]] is named', at=['s', -2.0], s=78, top='2016: rumours', by='nothing came of it', byAt=['n', -.3])])
NB('s2c', ['a2_04', 'a2_05', 'b2_02'], gaps=[.5, .5], post=.4, cues={'i': 'influence', 't': ('a2_05', 'Trump'), 'd': ('b2_02', '2019')},
   els=[W('instead of profit:\n[[influence]]', at=['i', -1.6], s=88, out=['t', -2.4]),
        Z('zwho', name='Donald Trump', top='2017, according to Twitter', role='the most tweeted-about leader in the world', photo='tw_trump', pw=380, ph=460, pos='50% 20%', note=TRC, at=['t', -1.6], s=76, tw=1000, quote='2019: Jack Dorsey meets him in person', quoteAt=['d', -.4], qs=40)])
NB('s2d', ['a2_06'], post=.4, cues={'y': '2018', 's': 'Senate', 'r': 'Russian'},
   els=[OBJ('2018', 'a Senate committee', [('Called', 'Jack Dorsey', ['s', -1.4]), ('About', 'Russian interference in the 2016 election', ['r', -.4])], at=['y', -.5], icon='scale', w=1400, foot='CNBC, 2022')])
NB('s2e', ['a2_07', 'a2_08'], gaps=[.5], post=.4, cues={'y': '2020', 'b': 'Biden', 'z': 'Bezos', 'm': 'Elon', 'k': ('a2_08', 'Zatko')},
   els=[Z('zlist', at=['y', -.5], w=1300, s=50, title='2020: one attack, more than a dozen famous accounts', items=[dict(text='Joe Biden', at=['b', -.5]), dict(text='Jeff Bezos', at=['z', -.5]), dict(text='Elon Musk', at=['m', -.3], tone='blue')], out=['k', -3.2]),
        ZW('Peiter Zatko', at=['k', -1.4], s=110, top='the new head of security', by='he comes back into this story later')])
NB('s2f', ['a2_09'], post=.5, cues={'j': 'January 2021', 'b': 'banned'},
   els=[Z('zdate', text='January 2021', at=['j', -.8], s=150, sub='Twitter bans the President of the United States, permanently', subAt=['b', -.8])])
NB('s2g', ['a2_10', 'a2_11'], gaps=[.5], post=.9, cues={'d': 'second time', 'a': 'Agrawal', 'n': ('a2_11', 'new name')},
   els=[W('Dorsey steps down,\n[[for the second time]]', at=['d', -2.4], s=80, out=['a', -3.0]),
        Z('zwho', name='Parag Agrawal', top='chief executive, from late 2021', role='until then the chief technology officer', photo='tw_agrawal', pw=360, ph=460, pos='50% 22%', note=AGC, at=['a', -2.4], s=72, tw=980, out=['n', -1.8]),
        W('a new name on the\n[[shareholder list]]', at=['n', -1.4], s=84)])
# ---- chapter 3, The Stake
NB('s3a', ['a3_01', 'a3_02'], gaps=[.5], post=.4, cues={'l': 'loudest', 'c': 'cost', 'y': ('a3_02', 'August 2018'), 'p': ('a3_02', '$420'), 'f': ('a3_02', 'funding')},
   els=[W('his posts had\nalready [[cost him]]', at=['c', -1.6], s=88, out=['y', -.9]),
        OBJ('August 2018', 'a post about Tesla', [('What he wrote', 'he could take Tesla private at $420 a share', ['p', -1.6]), ('And', 'the funding was secured', ['f', -.8])], at=['y', -.5], icon='doc', w=1450, foot='as described by the SEC')])
NB('s3b', ['a3_03', 'a3_04'], gaps=[.5], post=.4, cues={'b': 'basis', 'j': '6%', 't': ('a3_04', '$20 million'), 'c': ('a3_04', 'chairman')},
   els=[Z('zlist', at=['b', -2.2], w=1450, s=46, title='the SEC', items=[dict(text='no adequate basis for the statement', at=['b', -1.4]), dict(text="Tesla's shares up more than 6% that day", at=['j', -1.0]), dict(text='Musk and Tesla: $20 million each, without admitting or denying', at=['t', -.8]),
          dict(text="and he gives up the chairman's seat", at=['c', -1.2], tone='red')], foot='SEC, September 2018')])
NB('s3c', ['b3_01', 'b3_02'], gaps=[.5], post=.4, cues={'d': '31st', 'f': '5%', 'm': ('b3_02', '26th'), 'r': ('b3_02', 'rival platform')},
   els=[Z('zdate', text='31 January 2022', at=['d', -.9], s=130, sub='he starts buying Twitter shares, a little almost every day', out=['f', -1.4]),
        Z('znum', to=5, unit='%', at=['f', -.7], dur=.8, s=320, cap='of Twitter, by the middle of March', capAt=['f', -1.0], out=['m', -1.0]),
        W('26 March: he talks of building\na [[rival platform]]', at=['m', -.6], s=70, top='AP')])
NB('s3d', ['b3_03'], post=.4, cues={'s': '73.5 million', 'v': '$3 billion'},
   els=[Z('znum', to=3, pre='$', unit='B', at=['v', -.8], dur=.9, s=300, cap='the value of his 73.5 million shares, about', capAt=['s', -.6], sub='AP', subAt=['v', .6])])
NB('s3e', ['b3_04'], post=.4, cues={'c': 'condition', 'p': '14.9%'},
   els=[Z('znum', to=14.9, dec=1, unit='%', at=['p', -.8], dur=.9, s=300, cap='the most he could own, if he took the seat', capAt=['c', -.3])])
NB('s3f', ['a3_05', 'a3_06'], gaps=[.5], post=.4, cues={'m': 'messages', 'd': ('a3_06', 'Dorsey'), 't': ('a3_06', 'tried'), 'r': ('a3_06', 'refused')},
   els=[W('his private messages,\n[[filed in court]]', at=['m', -1.0], s=84, out=['d', -1.4]),
        Z('zlist', at=['d', -1.0], w=1300, s=50, title='Jack Dorsey, late March 2022', items=[dict(text='had tried before to get Musk onto the board', at=['t', -.8]), dict(text='the board had refused', at=['r', -1.0], tone='red')], foot='Fortune, September 2022')])
NB('s3g', ['a3_07'], post=.5, cues={'h': "couldn't be happier", 'e': 'emotional'}, flat=True,
   els=[TX([dict(who='Jack Dorsey', text="couldn't be happier", at=['h', -.3]), dict(text='Got very emotional when I learned it was finally possible.', at=['e', -1.0], s=36)], ['h', -2.4], sub='April 2022 · Jack Dorsey to Elon Musk')])
NB('s3h', ['a3_08', 'a3_09'], gaps=[.5], post=.5, cues={'t': 'Treat', 'd': ('a3_09', 'dying'), 'r': ('a3_09', 'responsibility')}, flat=True,
   els=[TX([dict(who='Parag Agrawal', text='Treat me like an engineer instead of a CEO', at=['t', -.2]), dict(who='after Musk asks in public whether Twitter is dying', text="It's my responsibility to tell you that it's not helping me make Twitter better in the current context.", at=['r', -.6], s=34)],
           ['t', -2.0], sub='April 2022 · Parag Agrawal to Elon Musk')])
NB('s3i', ['a3_10'], post=.5, cues={'d': '9th', 'j': "Jack's"}, flat=True,
   els=[W('9 April: what he wants\nmeans taking Twitter [[private]]', at=['d', -.5], s=70, out=['j', -1.8]),
        TX([dict(who='Elon Musk', side='r', text="This is Jack's opinion too.", at=['j', -.5])], ['j', -1.4], sub='9 April 2022 · Elon Musk to Parag Agrawal and Bret Taylor')])
NB('s3j', ['a3_11'], post=.9, cues={'n': 'Döpfner', 'w': 'Why', 'r': 'run it'}, flat=True,
   els=[TX([dict(who='Mathias Döpfner', text="Why don't you buy Twitter", at=['w', -.3]), dict(text='run it for you', at=['r', -.4])], ['n', -1.6], sub='Mathias Döpfner, media executive, to Elon Musk')])
# ---- chapter 4, The Offer
NB('s4a', ['b4_01', 'b4_02'], gaps=[.5], post=.4, cues={'d': '15th', 'p': 'poison pill', 's': ('b4_02', '$46.5 billion'), 'n': ('b4_02', 'negotiate')},
   els=[Z('zdate', text='15 April 2022', at=['d', -.5], s=140, sub='the board adopts a "poison pill", unanimously', subAt=['p', -.8], out=['s', -2.4]),
        Z('znum', to=46.5, dec=1, pre='$', unit='B', at=['s', -.9], dur=1.0, s=280, cap='of financing, lined up six days later', capAt=['s', -1.2], sub='the board begins to negotiate', subAt=['n', -.5])])
NB('s4b', ['b4_03', 'b4_04'], gaps=[.5], post=.4, cues={'t': '$8.5 billion', 'c': ('b4_04', '$7 billion')},
   els=[Z('znum', to=8.5, dec=1, pre='$', unit='B', at=['t', -.9], dur=1.0, s=280, cap='of Tesla shares sold, four days after signing', capAt=['t', -1.2], out=['c', -2.0]),
        Z('znum', to=7, pre='$', unit='B', at=['c', -.8], dur=.9, s=300, cap='more than: commitments from other investors, by early May', capAt=['c', -1.1], sub='AP', subAt=['c', .6])])
NB('s4c', ['a4_01', 'a4_02', 'a4_03'], gaps=[.5, .5], post=.4, cues={'m': 'money', 'e': ('a4_02', 'Ellison'), 'o': ('a4_03', 'Of course'), 'w': ('a4_03', 'whatever')},
   els=[W('how the [[money]] was found', at=['m', -1.6], s=84, out=['e', -2.2]),
        Z('zwho', name='Larry Ellison', top='20 April 2022: Musk asks', role='the co-founder of Oracle', photo='tw_ellison', pw=420, ph=440, pos='55% 30%', note='at the White House · The White House · public domain', at=['e', -1.6], s=76, tw=900, out=['o', -2.6]),
        TX([dict(who='Larry Ellison', text='of course', at=['o', -.2]), dict(text='whatever you recommend', at=['w', -.4])], ['o', -2.2], sub='20 April 2022 · about an hour later')])
NB('s4d', ['a4_04'], post=.5, cues={'t': '$2 billion', 'r': 'rather', 'b': '1 billion'}, flat=True,
   els=[TX([dict(who='Elon Musk', side='r', text="I'd rather have you than anyone else.", at=['r', -.4])], ['t', -.9], sub='Elon Musk to Larry Ellison',
           foot='Musk suggested $2 billion or more; Bloomberg reported that Ellison settled on $1 billion')])
NB('s4e', ['a4_05', 'b4_05'], gaps=[.5], post=.5, cues={'h': 'Hoffman', 'd': 'doable', 'f': ('b4_05', 'friend')}, flat=True,
   els=[TX([dict(who='Reid Hoffman, on $2 billion', text='probably doable', at=['d', -.4]), dict(who='Elon Musk', side='r', text="you're a friend, so just letting you know you'd get priority.", at=['f', -.8], s=36)], ['h', -.9], sub='April 2022 · Reid Hoffman and Elon Musk')])
NB('s4f', ['a4_06'], post=.5, cues={'b': 'Bankman-Fried', 'f': '$5 billion', 'd': 'dislike', 'l': 'laborious'},
   els=[OBJ('25 April 2022', 'a message from a banker', [('The offer', 'Sam Bankman-Fried: up to $5 billion', ['f', -.8]), ("Musk's reaction", 'a dislike', ['d', -.4], dict(tone='red')),
          ('He would meet only if', 'he did not "have to have a laborious blockchain debate"', ['l', -1.6])], at=['b', -2.8], icon='doc', w=1550, foot='Fortune, September 2022')])
NB('s4g', ['a4_07', 'a4_08', 'b4_06'], gaps=[.5, .5], post=.5, cues={'g': 'Gotham', 'l': ('a4_08', 'liberate'), 'p': ('b4_06', 'party')}, flat=True,
   els=[TX([dict(who='the founder of a games company', text='the hero Gotham needs', at=['g', -.8]), dict(who='Joe Rogan', text='Are you going to liberate Twitter from the censorship happy mob?', at=['l', -1.4], s=36),
            dict(who='Joe Rogan, if the deal went through', text='throw a hell of a party', at=['p', -1.2])], ['g', -2.6], sub='April 2022 · to Elon Musk')])
NB('s4h', ['a4_09'], post=.5, cues={'i': 'investor', 'b': 'beloved'}, flat=True,
   els=[TX([dict(who='Elon Musk', side='r', text='I will be universally beloved, since it is so easy to please everyone on Twitter.', at=['b', -1.4], s=38)], ['i', -1.2], sub='Elon Musk to an investor')])
NB('s4i', ['a4_10', 'a4_11'], gaps=[.5], post=.6, cues={'w': 'whatever it takes', 'h': 'humanity', 'c': ('a4_11', 'clear')}, flat=True,
   els=[TX([dict(who='Jack Dorsey', text='do whatever it takes', at=['w', -.5]), dict(text='too critical to humanity', at=['h', -1.0]),
            dict(who='after a video call between Musk and Agrawal', text="At least it became clear that you can't work together. That was clarifying.", at=['c', -1.4], s=34)], ['w', -2.0], sub='late April 2022 · Jack Dorsey to Elon Musk')])
NB('s4j', ['b4_07'], post=.5, cues={'d': '10th', 't': 'Trump', 'm': 'morally'},
   els=[Z('zdate', text='10 May 2022', at=['d', -.5], s=140, sub='he says he would reverse the ban on Donald Trump', subAt=['t', -1.6], out=['m', -1.8]),
        Q('"morally bad decision"', 'Elon Musk, on the ban (AP)', at=['m', -1.2], s=88)])
# ---- chapter 5, On Hold
NB('s5a', ['b5_01', 'b5_02'], gaps=[.5], post=.4, cues={'t': 'Twitter', 's': 'Tesla', 'f': ('b5_02', '5%')},
   els=[Z('zlist', at=['t', -.3], w=1000, s=56, title='13 May 2022: the day of the post', items=[dict(text="Twitter's shares: down", at=['t', .2], tone='red'), dict(text="Tesla's shares: up", at=['s', -.2], tone='blue')], foot='AP', out=['f', -2.6]),
        Z('znum', to=5, unit='%', at=['f', -.9], dur=.8, s=320, cap="fewer than: Twitter's long-standing estimate of fake accounts", capAt=['f', -1.3], sub='NBC News', subAt=['f', .6])])
NB('s5b', ['a5_01', 'a5_02', 'a5_03'], gaps=[.5, .6], post=.5, cues={'d': '8th', 'u': 'Ukraine', 'w': ('a5_02', 'sense'), 'h': ('a5_03', 'hold')}, flat=True,
   els=[Z('zdate', text='8 May 2022', at=['d', -.6], s=140, top='a text read out in court', sub='to his banker: slow down, because of the war in Ukraine', subAt=['u', -2.2], out=['w', -1.6]),
        TX([dict(who='Elon Musk', side='r', text="It won't make sense to buy Twitter if we're heading into World War 3.", at=['w', -.8], s=38)], ['w', -1.2], sub='8 May 2022 · Elon Musk to his banker', foot='read out in court, September 2022 (NPR)', out=['h', -1.4]),
        W('five days later: "on hold".\n[[No mention of the war]]', at=['h', -1.0], s=70)])
NB('s5c', ['a5_04'], post=.5, cues={'p': 'Purging'}, flat=True,
   els=[TX([dict(who='Elon Musk', side='r', text='Purging fake users will make the numbers look terrible.', at=['p', -.4], s=38)], ['p', -1.6], sub='Elon Musk, in another message')])
NB('s5d', ['b5_03'], post=.4, cues={'j': 'June', 'w': 'withholding'},
   els=[ZW('June: he threatens\nto [[end the agreement]]', at=['j', -.3], s=76, by='accusing Twitter of withholding data', byAt=['w', -.8])])
# ---- chapter 6, The Lawsuit
NB('s6a', ['a6_01'], post=.4, cues={'z': 'Zatko', 'f': 'fired'},
   els=[ZW('Peiter Zatko', at=['z', -.8], s=110, top='August 2022: a new name in the case', by='the security chief hired after the hack, and fired that January', byAt=['f', -2.6])])
NB('s6b', ['a6_02', 'b6_01'], gaps=[.5], post=.4, cues={'p': '84-page', 'l': 'lax', 's': 'settlement', 'f': ('b6_01', '$150 million')},
   els=[OBJ('Whistleblower complaint', '84 pages', [('It said', "Twitter's security was lax", ['l', -.8]), ('And', 'the company had broken a settlement with regulators', ['s', -1.6]),
          ('Already fined that May', '$150 million, over that same settlement', ['f', -1.0], dict(tone='red'))], at=['p', -1.2], icon='scale', w=1500, foot='NPR, September 2022')])
NB('s6c', ['a6_03'], post=.4, cues={'h': 'half', 'f': 'FBI'},
   els=[Z('zlist', at=['h', -1.6], w=1500, s=44, title='among its claims', items=[dict(text="about half of Twitter's employees could reach users' personal data", at=['h', -.8]), dict(text='the FBI had warned of an agent of Chinese intelligence on the payroll', at=['f', -.8])],
          foot='claims in the complaint, as reported by NPR')])
NB('s6d', ['a6_04', 'b6_03'], gaps=[.5], post=.5, cues={'q': 'misleading', 'c': ('b6_03', 'competency')},
   els=[Q('"Twitter leadership is [[misleading]] the public, lawmakers, regulators and even its own board of directors."', 'Peiter Zatko, to the Senate Judiciary Committee, September 2022', at=['q', -2.0], s=56, out=['c', -3.0]),
        Q('"lacked the competency to understand the [[scope of the problem]]"', "Peiter Zatko, on Twitter's executives (NPR)", at=['c', -2.0], s=60)])
NB('s6e', ['a6_05', 'a6_06'], gaps=[.5], post=.4, cues={'d': 'disgruntled', 'r': 'riddled', 'm': ('a6_06', 'added')},
   els=[Q('"disgruntled former employee"', 'Twitter, on Peiter Zatko', at=['d', -1.2], s=84, out=['r', -1.6]),
        Q('"riddled with [[inconsistencies and inaccuracies]]"', 'Twitter, on his claims', at=['r', -1.0], s=68, out=['m', -1.4]),
        W('Musk adds the claims\nto [[his case]]', at=['m', -1.0], s=84)])
NB('s6f', ['b6_02'], post=.4, cues={'o': 'October', 'w': 'win'},
   els=[W('the markets expected\n[[Twitter to win]]', at=['o', -.4], s=84, top='by October (NBC News)')])
# ---- chapter 7, The Keys
NB('s7a', ['b7_01'], post=.5, cues={'n': '75%', 'r': 'rumors'},
   els=[Z('znum', to=75, unit='%', at=['n', -.9], dur=.9, s=320, cap='of the staff: the cut he had told investors he planned', capAt=['n', -1.3], sub='reported by The Washington Post, a week before the takeover', subAt=['n', .7], out=['r', -2.6]),
        Q('"rumors"', "Twitter's general counsel, on such reports (NBC News)", at=['r', -.6], s=120)])
# ---- chapter 8, The Cuts
NB('s8a', ['b8_01'], post=.4, cues={'m': 'misinformation'},
   els=[W('among those laid off:\nthe people who worked\nagainst [[misinformation]]', at=['m', -2.2], s=68, top='NBC News')])
NB('s8b', ['b8_02'], post=.4, cues={'e': 'engineer', 't': '20 others', 'c': 'criticised'},
   els=[Z('zlist', at=['e', -1.6], w=1300, s=50, title='days later', items=[dict(text='an engineer: fired', at=['e', -.5]), dict(text='then up to 20 others', at=['t', -.8]), dict(text='some had criticised him on internal channels', at=['c', -1.6])], foot='NBC News')])
NB('s8c', ['b8_03'], post=.5, cues={'j': 'just like'},
   els=[Q('"just like the celebrities, companies, and politicians you already follow"', 'how Twitter described the paid blue check mark (Fortune)', at=['j', -1.0], s=60)])
NB('s8d', ['a8_01', 'a8_02'], gaps=[.5], post=.5, cues={'l': 'Eli Lilly', 'i': 'excited', 'm': ('a8_02', 'misleading')}, flat=True,
   els=[POST([dict(text='We are excited to announce insulin is free now.', at=['i', -.3], s=44)], ['l', -1.6], 'Nov 2022', who='an account using the name Eli Lilly', role='with a paid check mark: a fake', photo=None, out=['m', -2.6]),
        Q('"served a [[misleading message]] from a fake Lilly account"', 'the real Eli Lilly, apologising (Fortune)', at=['m', -1.8], s=64)])
NB('s8e', ['a8_03'], post=.4, cues={'s': 'shares', 'c': 'not clear'},
   els=[ZW("Lilly's shares [[fell sharply]]", at=['s', -.4], s=84, by='how much of that was the post: not clear (Fortune)', byAt=['c', -1.2])])
NB('s8f', ['a8_04', 'a8_05'], gaps=[.5], post=.5, cues={'l': 'Lockheed', 'n': 'Nintendo', 'j': 'LeBron', 't': ('a8_05', 'Two days')},
   els=[Z('zlist', at=['l', -2.0], w=1450, s=46, title='other fakes with a paid check mark', items=[dict(text='"Lockheed Martin": said it was halting some weapons sales', at=['l', -.8]), dict(text='"Nintendo"', at=['n', -.4]), dict(text='"LeBron James"', at=['j', -1.0])], foot='Fortune, November 2022', out=['t', -.9]),
        Z('count', n=2, at=['t', -.5], dur=.9, label='days', from_='on sale', to='switched off')])
# ---- chapter 9, The Polls
NB('s9a', ['a9_01'], post=.4, cues={'p': 'clear process', 'c': 'council'},
   els=[Z('zlist', at=['p', -3.4], w=1500, s=44, title='what he had said', items=[dict(text='nobody banned returns until there is a "clear process for doing so"', at=['p', -2.4]), dict(text='and a council with "widely diverse viewpoints"', at=['c', -.9])], foot='Al Jazeera, November 2022')])
NB('s9c', ['a9_02', 'a9_03'], gaps=[.6], post=.5, cues={'d': '19th', 't': 'Trump', 'v': '15 million', 'y': '51.8%', 's': ('a9_03', 'spoken'), 'r': ('a9_03', 'reinstated')},
   els=[Z('zdate', text='19 November 2022', at=['d', -.5], s=130, sub='a poll: should Donald Trump be let back?', subAt=['t', -1.4], out=['v', -1.6]),
        Z('bars', title='more than 15 million votes', at=['v', -1.2], lw=300, items=[dict(label='yes', v=51.8, s='51.8%', at=['y', -.6]), dict(label='no', v=48.2, s='48.2%', tone='dim', at=['y', .5])], out=['s', -2.2]),
        POST([dict(text='The people have spoken.', at=['s', -1.0]), dict(text='Trump will be reinstated.', at=['r', -.9])], ['s', -1.6], '19 Nov 2022')])
NB('s9d', ['a9_04', 'b9_06'], gaps=[.5], post=.4, cues={'t': 'Trump', 'r': 'reason', 'i': ('b9_06', 'incredible'), 'p': ('b9_06', 'phenomenally')},
   els=[Z('zwho', name='Donald Trump', top='the same day', role='by then with a platform of his own', photo='tw_trump', pw=380, ph=460, pos='50% 20%', note=TRC, at=['t', -.2], s=76, tw=1000, quote='"I don\'t see any reason for it."', quoteAt=['r', -1.6], qs=46, out=['i', -2.6]),
        Z('zlist', at=['i', -2.2], w=1250, s=50, title='Trump, that day', items=[dict(text="Twitter's problems: \"incredible\"", at=['i', -1.2]), dict(text='his own platform: doing "phenomenally well"', at=['p', -1.6])], foot='Al Jazeera')])
NB('s9b', ['b9_01', 'b9_02'], gaps=[.5], post=.4, cues={'k': 'Kathy Griffin', 'n': 'profile name', 'r': ('b9_02', 'racist'), 'm': ('b9_02', 'misinformation')},
   els=[Z('zlist', at=['k', -3.0], w=1500, s=44, title='also let back', items=[dict(text='Kathy Griffin, banned days earlier for renaming her profile "Elon Musk"', at=['k', -.6]), dict(text='accounts banned for racist posts', at=['r', -1.0]),
          dict(text='or for spreading misinformation', at=['m', -1.2])], foot='Al Jazeera · AP')])
NB('s9e', ['b9_03', 'b9_08'], gaps=[.5], post=.4, cues={'c': 'contractors', 'd': 'dissolved', 'v': ('b9_08', 'Covid')},
   els=[Z('zlist', at=['c', -1.4], w=1500, s=44, title='the rules, and the people who enforced them', items=[dict(text='contract content moderators: cut', at=['c', -.6]), dict(text='the trust and safety council: dissolved', at=['d', -.5]),
          dict(text='the rules on Covid-19 misinformation: no longer enforced', at=['v', -2.4])], foot='AP, December 2022')])
NB('s9f', ['a9_05', 'a9_06'], gaps=[.5], post=.4, cues={'w': 'what really happened', 'l': ('a9_06', 'laptop'), 'r': ('a9_06', 'reach'), 'b': ('a9_06', 'ban Trump')},
   els=[Q('"what really happened"', "Elon Musk, on why he opened Twitter's internal files to a group of writers (CBS News)", at=['w', -1.6], s=84, out=['l', -4.6]),
        Z('zlist', at=['l', -4.2], w=1500, s=44, title='the Twitter Files, December 2022', items=[dict(text="how Twitter limited a 2020 newspaper story about Hunter Biden's laptop", at=['l', -3.4]), dict(text='how it reduced the reach of some accounts', at=['r', -1.2]),
          dict(text='how it decided to ban Trump', at=['b', -1.2])], foot='CBS News, December 2022')])
NB('s9g', ['a9_07', 'b9_07'], gaps=[.5], post=.5, cues={'e': 'evidence', 'p': ('b9_07', 'both parties'), 'f': ('b9_07', 'First Amendment'), 'c': ('b9_07', 'requests, not orders')},
   els=[Q('"There\'s no evidence, that I\'ve seen, of any [[government involvement]] in the laptop story."', 'Matt Taibbi, one of the writers', at=['e', -1.0], s=58, out=['p', -3.4]),
        Z('zlist', at=['p', -3.0], w=1550, s=42, items=[dict(text='Taibbi: requests to take posts down came from both parties', at=['p', -2.4]), dict(text='Musk: "If this isn\'t a violation of the Constitution\'s First Amendment, what is?"', at=['f', -3.2]),
          dict(text='CBS News: the files showed requests, not orders', at=['c', -1.4], tone='blue')], foot='CBS News, December 2022')])
NB('s9h', ['a9_08'], post=.5, cues={'n': 'no ill intent', 's': 'sloppy'},
   els=[Q('"no ill intent or hidden agendas"', 'Jack Dorsey, on what the files showed', at=['n', -.8], s=72, out=['s', -2.2]),
        Q('"sloppy, anecdotal, devoid of context, and, well, [[old news]]"', 'The Atlantic', at=['s', -.8], s=64)])
NB('s9i', ['a9_09', 'a9_10', 'a9_11'], gaps=[.5, .5], post=.4, cues={'j': 'jet', 't': ('a9_10', 'New York Times'), 'w': ('a9_10', 'Washington Post'), 'x': ('a9_10', 'CNN'), 'c': ('a9_11', 'assassination')},
   els=[W('an account that tracked\nhis [[private jet]]: banned', at=['j', -3.0], s=74, top='December 2022', out=['t', -3.2]),
        Z('zlist', at=['t', -2.8], w=1100, s=52, title='then suspended: journalists from', items=[dict(text='The New York Times', at=['t', -.4]), dict(text='The Washington Post', at=['w', -.4]), dict(text='CNN', at=['x', -.3])], out=['c', -2.8]),
        Q('"basically [[assassination coordinates]]"', 'Elon Musk, on what they had shared (AP)', at=['c', -1.6], s=72)])
NB('s9j', ['b9_05'], post=.5, cues={'r': 'reporter', 's': 'suspended', 'w': 'warning'},
   els=[Z('zlist', at=['r', -1.2], w=1350, s=48, items=[dict(text='a Washington Post reporter asks Musk for an interview', at=['r', -.6]), dict(text='her account is suspended', at=['s', -.4], tone='red')], out=['w', -2.8]),
        Q('"no warning, process or explanation"', "the Post's executive editor, on the suspension (AP)", at=['w', -1.0], s=68)])
NB('s9k', ['a9_12', 'b9_04'], gaps=[.5], post=.4, cues={'f': 'Facebook', 'h': 'hours', 'g': ('b9_04', 'Graham'), 's': ('b9_04', 'last straw'), 'u': ('b9_04', 'suspended')},
   els=[Z('zlist', at=['f', -3.2], w=1200, s=50, title='that weekend: links banned to rival platforms', items=[dict(text='Facebook, Instagram, Mastodon', at=['f', -.5]), dict(text='withdrawn within hours', at=['h', -.8], tone='blue')], out=['g', -2.0]),
        ZW('"last straw"', at=['s', -1.0], s=110, top='Paul Graham, investor, to a million and a half followers', by='his account was suspended', byAt=['u', -.7])])
NB('s9l', ['a9_13', 'a9_14'], gaps=[.5], post=.4, cues={'v': 'vote', 's': ('a9_14', 'step down'), 'a': ('a9_14', 'abide')},
   els=[W('no more major changes\n[[without a vote]]', at=['v', -2.6], s=76, out=['s', -1.8]),
        ZW('should he [[step down]]\nas head of Twitter?', at=['s', -1.4], s=80, by='he said he would abide by the result', byAt=['a', -.8])])
NB('s9m', ['a9_15'], post=.6, cues={'v': '17.5 million', 'g': '57.5%'},
   els=[Z('bars', title='about 17.5 million votes', at=['v', -.9], lw=300, items=[dict(label='step down', v=57.5, s='57.5%', at=['g', -.6]), dict(label='stay', v=42.5, s='42.5%', tone='dim', at=['g', .6])], note='AP, 19 December 2022')])
NB('s9n', ['a9_16', 'a9_17'], gaps=[.5], post=.6, cues={'p': 'pain', 'b': 'bankruptcy', 'n': ('a9_17', 'No one'), 'u': ('a9_17', 'successor')}, flat=True,
   els=[Q('"must like [[pain]] a lot"', 'Elon Musk, on whoever takes the job (AP)', at=['p', -1.6], s=84, out=['b', -3.0]),
        Q('"has been in the [[fast lane to bankruptcy]]"', 'Elon Musk, on Twitter (AP)', at=['b', -2.4], s=66, out=['n', -.8]),
        POST([dict(text='No one wants the job who can actually keep Twitter alive.', at=['n', -.1], s=42), dict(text='There is no successor.', at=['u', -1.0])], ['n', -.4], 'Dec 2022')])
NB('s9o', ['b9_09', 'b9_10'], gaps=[.5], post=.4, cues={'d': 'Delaware', 'p': 'pay', 'n': 'never', 'e': 'engineer', 'w': ('b9_10', 'week'), 'm': ('b9_10', 'second month')},
   els=[OBJ('November 2022', 'a Delaware courtroom', [('The case', 'his pay at Tesla', ['p', -.5]), ('His testimony', 'he never meant to be chief executive there either', ['n', -.6]), ('How he sees himself', 'as an engineer', ['e', -.6])],
            at=['d', -1.6], icon='scale', w=1450, foot='AP', out=['w', -3.2]),
        Z('zlist', at=['w', -2.8], w=1200, s=50, title='the restructuring of Twitter', items=[dict(text='promised: about a week', at=['w', -.6]), dict(text='by then: well into its second month', at=['m', -1.2], tone='red')])])
NB('s9p', ['a9_18', 'a9_19'], gaps=[.5], post=.9, cues={'j': 'January', 'b': ('a9_19', '$100,000'), 'n': ('a9_19', '$40,000'), 'e': ('a9_19', '$13,500')},
   els=[W('in January,\nthe [[furniture]] went', at=['j', -.3], s=88, out=['b', -3.0]),
        Z('zlist', at=['b', -2.6], w=1250, s=52, title='more than 600 lots', items=[dict(text='a statue of the blue bird: $100,000', at=['b', -1.0], tone='blue'), dict(text='a neon bird: $40,000', at=['n', -.6]),
          dict(text='an espresso machine: $13,500', at=['e', -1.0], tone='dim')], foot='The Washington Times, January 2023')])
# ---- chapter 10, The X
NB('s10a', ['a10_01', 'a10_02'], gaps=[.5], post=.4, cues={'y': 'Yaccarino', 'p': ('a10_02', '60%')},
   els=[Z('zwho', name='Linda Yaccarino', top='June 2023: chief executive', role='an advertising executive from NBC', photo='tw_yaccarino', pw=380, ph=460, pos='50% 25%', note='UK Home Office · CC BY 2.0', at=['y', -.9], s=76, tw=950, out=['p', -3.4]),
        Z('znum', to=60, unit='%', at=['p', -.9], dur=.9, s=320, cap='almost: the fall in American advertising revenue that April, year on year', capAt=['p', -2.6], sub='The New York Times, as cited by the Columbia Journalism Review', subAt=['p', .7])])
NB('s10b', ['a10_03', 'a10_04'], gaps=[.5], post=.4, cues={'d': '1st', 'w': '600 posts', 'f': 'feed', 'e': ('a10_04', 'emergency'), 'p': ('a10_04', 'pillaging')},
   els=[Z('zdate', text='1 July 2023', at=['d', -.5], s=150, out=['w', -2.2]),
        Z('znum', to=600, at=['w', -.9], dur=.9, s=320, cap='posts a day, for accounts without a paid check mark', capAt=['w', -1.8], sub='after that, the feed stopped', subAt=['f', -.4], out=['e', -2.6]),
        Z('zlist', at=['e', -2.2], w=1200, s=54, title='Elon Musk called it', items=[dict(text='a "temporary emergency measure"', at=['e', -1.2]), dict(text='against "data pillaging"', at=['p', -1.0])], foot='Columbia Journalism Review, July 2023')])
NB('s10c', ['b10_01'], post=.4, cues={'r': '800', 'b': 'bots', 'm': 'minimal'},
   els=[Z('zlist', at=['r', -2.4], w=1500, s=44, title='later', items=[dict(text='raised to 800 posts, and 8,000 for paying accounts', at=['r', -1.4]), dict(text='needed to "detect and eliminate bots and other bad actors"', at=['b', -2.2]),
          dict(text='the effect on advertising: "minimal"', at=['m', -1.6])], foot="Twitter's statement")])
NB('s10d', ['a10_05'], post=.5, cues={'t': 'Threads', 'z': '2 million'},
   els=[ZW('Threads', at=['t', -.9], s=140, top='5 July 2023: Meta launches a rival', by='2 million sign-ups in under two hours, said Mark Zuckerberg', byAt=['z', -1.4])])
NB('s10e', ['b10_02', 'a10_06'], gaps=[.5], post=.4, cues={'p': 'permit', 'v': 'pavement', 'x': ('a10_06', 'flashing'), 'c': ('a10_06', '24 complaints'), 'i': ('a10_06', 'Inspectors')},
   els=[Z('zlist', at=['p', -4.2], w=1300, s=48, title='the old sign', items=[dict(text='taken down without a permit', at=['p', -1.2]), dict(text='and without closing the pavement below', at=['v', -1.4])], foot='NPR, July 2023', out=['c', -1.7]),
        Z('znum', to=24, at=['c', -.8], dur=.8, s=320, cap='complaints to the city about the giant flashing X on the roof', capAt=['c', -1.0], sub='inspectors were turned away at the door, twice', subAt=['i', -.4])])
NB('s10f', ['b10_03', 'a10_07'], gaps=[.5], post=.5, cues={'l': 'laughing', 'd': ('a10_07', 'days')},
   els=[W('his reply:\na [[laughing emoji]]', at=['l', -1.6], s=88, out=['d', -1.2]),
        W('within days,\nthe sign [[came down]]', at=['d', -.8], s=88)])
NB('s10g', ['b10_04', 'b10_05'], gaps=[.5], post=.4, cues={'p': 'profit', 'f': ('b10_05', 'Fidelity'), 'm': ('b10_05', '71.5%')},
   els=[W('a profit in [[2024]]', at=['p', -1.6], s=96, top='Linda Yaccarino, September 2023', out=['f', -3.4]),
        Z('znum', to=71.5, dec=1, unit='%', at=['m', -1.0], dur=1.0, s=300, cap="Fidelity's markdown of its own shares in X, by the end of 2023", capAt=['f', -.6], sub='TechCrunch, January 2024', subAt=['m', .7])])
NB('s10h', ['b10_06'], post=.5, cues={'i': 'IBM', 'c': 'Comcast', 'n': '$75 million', 'f': 'Financial Times'},
   els=[Z('zlist', at=['i', -2.2], w=900, s=56, title='also paused', items=[dict(text='IBM', at=['i', -.3]), dict(text='Comcast', at=['c', -.3])], out=['n', -3.0]),
        Z('bars', title='the cost to X of the pause', at=['n', -2.6], lw=620, items=[dict(label='The New York Times estimate', v=75, s='$75M', at=['n', -.8]), dict(label="X's own figure, to the Financial Times", v=12, s='$10M to $12M', tone='dim', at=['f', -.4])], note='TechCrunch, January 2024')])
# ---- chapter 11, The Fallout
NB('s11a', ['a11_01', 'a11_02'], gaps=[.6], post=.4, cues={'b': 'bills', 'z': ('a11_02', 'Brazil'), 'k': ('a11_02', 'block'), 'l': ('a11_02', 'legal representative'), 'n': ('a11_02', 'neither')},
   els=[W('the [[bills]] kept arriving', at=['b', -.6], s=92, out=['z', -.9]),
        OBJ('Brazil', 'a Supreme Court judge orders X to', [('One', 'block dozens of accounts', ['k', -.4]), ('Two', 'name a legal representative in the country', ['l', -1.4]), ('X', 'did neither', ['n', -.6], dict(tone='red'))], at=['z', -.5], icon='scale', w=1450,
            foot='Fortune / AFP, October 2024')])
NB('s11b', ['a11_03', 'a11_04'], gaps=[.5], post=.5, cues={'a': 'August 2024', 'u': '22 million', 'e': ('a11_04', 'evil dictator'), 'i': ('a11_04', 'intimidated')},
   els=[Z('zdate', text='the end of August 2024', at=['a', -1.4], s=104, sub='X is blocked across Brazil', out=['u', -1.4]),
        Z('znum', to=22, unit='M', at=['u', -.8], dur=.8, s=320, cap='users in Brazil', capAt=['u', -1.0], out=['e', -1.6]),
        Q('"evil dictator"', 'Elon Musk, on the judge', at=['e', -.6], s=100, out=['i', -4.4]),
        Q('"be intimidated by individuals, companies or digital platforms that believe themselves to be [[above the law]]"', "Brazil's president, on what the state would not do (Fortune / AFP)", at=['i', -1.8], s=52)])
NB('s11c', ['b11_01', 'a11_05'], gaps=[.5], post=.4, cues={'s': 'September', 'i': 'inadvertent', 'd': 'dark', 'e': ('a11_05', 'every'), 'f': ('a11_05', '$5 million'), 'o': ('a11_05', 'switched')},
   els=[Z('zlist', at=['s', -1.6], w=1350, s=48, items=[dict(text='mid-September: X briefly back online in Brazil', at=['s', -.8]), dict(text='the company: "inadvertent"', at=['i', -.6]), dict(text='more fines threatened: dark again', at=['d', -1.4], tone='red')], out=['e', -2.6]),
        Z('zlist', at=['e', -2.2], w=1200, s=50, title='a little over a month after the block', items=[dict(text='every demand met', at=['e', -.6]), dict(text='about $5 million in fines paid', at=['f', -1.0]), dict(text='switched back on', at=['o', -.6], tone='blue')], foot='Fortune / AFP')])
NB('s11d', ['a11_06', 'b11_02'], gaps=[.5], post=.4, cues={'t': 'Texas', 'f': 'final straw', 'g': ('b11_02', 'gangs')},
   els=[W('leaving California\nfor [[Texas]]', at=['t', -3.4], s=88, top='July 2024', out=['f', -1.8]),
        Q('"This is the [[final straw]]."', 'Elon Musk, on a new California law on schools (CBS News)', at=['f', -1.2], s=84, out=['g', -3.4]),
        Q('"gangs of violent drug addicts"', 'Elon Musk, on the streets around the headquarters', at=['g', -.9], s=72)])
NB('s11e', ['a11_07'], post=.6, cues={'d': '13th', 'c': 'closed'},
   els=[Z('zdate', top='Friday', text='13 September 2024', at=['d', -1.0], s=140, sub='the San Francisco headquarters closes', subAt=['c', -1.6])])
NB('s11f', ['b11_03', 'b11_04', 'b11_09'], gaps=[.5, .5], post=.5, cues={'a': 'August 2024', 's': 'sued', 'w': 'withhold', 'n': ('b11_04', 'nice'), 'r': ('b11_04', 'war'), 'm': ('b11_09', 'monopolize')}, flat=True,
   els=[OBJ('August 2024', 'X sues', [('Who', 'a group of advertisers, and their trade body', ['s', .6]), ('The claim', 'they conspired to "collectively withhold billions of dollars"', ['w', -1.8])], at=['a', -.6], icon='scale', w=1500, foot='Fortune', out=['n', -2.2]),
        POST([dict(text='We tried being nice for 2 years and got nothing but empty words.', at=['n', -1.2], s=42), dict(text='Now, it is war.', at=['r', -.9])], ['n', -1.8], 'Aug 2024', out=['m', -4.4]),
        Q('"No small group should be able to [[monopolize what gets monetized]]."', 'Linda Yaccarino, chief executive of X', at=['m', -3.2], s=60)])
NB('s11g', ['b11_05'], post=.4, cues={'t': 'Two days', 's': 'two full-time', 'a': 'afford'},
   els=[Z('zlist', at=['t', -.3], w=1400, s=48, title='two days later: the advertising initiative closes', items=[dict(text='two full-time staff', at=['s', -.8]), dict(text='it could not afford the fight', at=['a', -1.2])], foot='Fortune, August 2024')])
NB('s11h', ['a11_08', 'b11_06'], gaps=[.5], post=.4, cues={'m': '$128 million', 'd': 'denied', 'p': 'performance', 'y': ('b11_06', 'salary')},
   els=[Z('znum', to=128, pre='$', unit='M', at=['m', -1.0], dur=1.0, s=280, cap='severance claimed by the four executives fired on the first night', capAt=['m', -3.0], out=['d', -1.6]),
        Z('zlist', at=['d', -1.2], w=1350, s=48, items=[dict(text='Musk and X: denied wrongdoing', at=['d', -.5]), dict(text='and said they were fired over their performance', at=['p', -1.8]), dict(text="the four: each owed a year's salary, plus stock", at=['y', -1.6], tone='blue')], foot='Fox Business, October 2025')])
NB('s11i', ['a11_09', 'a11_10'], gaps=[.5], post=.4, cues={'o': 'October 2025', 't': 'terms', 'e': ('a11_10', 'earlier'), 's': ('a11_10', '$500 million')},
   els=[Z('zlist', at=['o', -.8], w=1300, s=50, items=[dict(text="October 2025: the executives' case is settled", at=['o', -.4]), dict(text='the terms: not made public', at=['t', -.5], tone='dim')], out=['e', -1.6]),
        Z('znum', to=500, pre='$', unit='M', at=['s', -1.0], dur=1.0, s=280, cap='claimed by laid-off staff: a settlement agreed two months earlier', capAt=['e', -.9], sub='Fox Business, October 2025', subAt=['s', .7])])
NB('s11j', ['a11_11', 'a11_12', 'b11_08'], gaps=[.5, .5], post=.4, cues={'t': '$13 billion', 'y': ('a11_12', 'two years'), 'n': ('a11_12', '98 cents'), 'c': ('b11_08', 'closeness'), 'r': ('b11_08', 'revenue')},
   els=[Z('znum', to=13, pre='$', unit='B', at=['t', -1.0], dur=1.0, s=300, cap='lent by Morgan Stanley and six other banks for the purchase', capAt=['t', -2.6], out=['y', -3.4]),
        Z('zlist', at=['y', -3.0], w=1450, s=46, title='what happened to the loans', items=[dict(text="on the banks' own books for nearly two years (Reuters)", at=['y', -2.0]), dict(text='the last sold in April 2025, at 98 cents on the dollar', at=['n', -2.2])], out=['c', -3.6]),
        Z('zlist', at=['c', -3.2], w=1450, s=46, title="what changed the buyers' minds, according to Reuters", items=[dict(text="Musk's closeness to President Trump", at=['c', -.9]), dict(text="hopes that X's revenue would recover", at=['r', -1.6])])])
NB('s11k', ['a11_13', 'a11_14'], gaps=[.5], post=.5, cues={'e': '120 million euros', 'f': 'first decision', 'k': ('a11_14', 'blue checkmark')},
   els=[Z('znum', to=120, pre='€', unit='M', at=['e', -1.0], dur=1.0, s=280, cap='fine from the European Commission, December 2025', capAt=['e', -2.4], sub='the first decision of its kind under the Digital Services Act', subAt=['f', -.8], out=['k', -4.2]),
        Q('"X\'s use of the \'blue checkmark\' for \'verified accounts\' [[deceives users]]."', 'the European Commission, December 2025', at=['k', -2.4], s=58)])
NB('s11l', ['b11_07', 'a11_15'], gaps=[.6], post=1.0, cues={'l': 'library', 'r': 'researchers', 'i': ('a11_15', 'idea')},
   els=[Z('zlist', at=['l', -2.8], w=1300, s=48, title='its other two findings', items=[dict(text='the library of adverts: not transparent', at=['l', -.8]), dict(text='researchers: kept away from public data', at=['r', -1.2])], foot='European Commission', out=['i', -1.8]),
        W('the [[$8]] idea,\nthree years on', at=['i', -1.2], s=100)])

# ---- 26 Nov, third pass: Twitter's own animations (rm/src/twd2.jsx) in place of lists and number cards. Gio: "more SPECIFIC animations TO the company itself".
_S2E = N['s2e']['props']['els'][1]
NB('s2e', ['a2_07', 'a2_08'], gaps=[.5], post=.4, cues={'y': '2020', 'b': 'Biden', 'z': 'Bezos', 'm': 'Elon', 'k': ('a2_08', 'Zatko')},
   els=[Z('accounts', at=['y', -.5], title='2020: one attack, more than a dozen famous accounts', items=[dict(name='Joe Biden', at=['y', -.2], state=dict(text='taken over', at=['b', -.3])), dict(name='Jeff Bezos', at=['y', 0], state=dict(text='taken over', at=['z', -.3])),
          dict(name='Elon Musk', at=['y', .2], state=dict(text='taken over', at=['m', -.2]))], out=['k', -3.2], sfx=[('tick', ['b', -.3]), ('tick', ['z', -.3]), ('tick', ['m', -.2])]), _S2E])
NB('s2f', ['a2_09'], post=.5, cues={'j': 'January 2021', 'b': 'banned'},
   els=[Z('accounts', at=['j', -.9], title='January 2021', cols=1, w=900, items=[dict(name='Donald Trump', s=64, sub='the President of the United States', at=['j', -.6], state=dict(text='permanently suspended', at=['b', -.5]))], sfx=[('stamp', ['b', -.45])])])
NB('s8f', ['a8_04', 'a8_05'], gaps=[.5], post=.5, cues={'l': 'Lockheed', 'n': 'Nintendo', 'j': 'LeBron', 't': ('a8_05', 'Two days')},
   els=[Z('accounts', at=['l', -2.0], title='other fakes with a paid check mark', items=[dict(name='"Lockheed Martin"', check=True, sub='said it was halting some weapons sales', at=['l', -.8], state=dict(text='fake', at=['l', .3]), off=['t', -.2]),
          dict(name='"Nintendo"', check=True, sub=' ', at=['n', -.4], state=dict(text='fake', at=['n', .4]), off=['t', -.2]), dict(name='"LeBron James"', check=True, sub=' ', at=['j', -1.0], state=dict(text='fake', at=['j', -.1]), off=['t', -.2])],
          foot=dict(text='two days after it went on sale, the $8 check mark is switched off', at=['t', -.4]), note='Fortune, November 2022', sfx=[('tick', ['l', .3]), ('tick', ['n', .4]), ('tick', ['j', -.1]), ('thud', ['t', -.2])])])
NB('s9b', ['b9_01', 'b9_02'], gaps=[.5], post=.4, cues={'k': 'Kathy Griffin', 'n': 'profile name', 'r': ('b9_02', 'racist'), 'm': ('b9_02', 'misinformation')},
   els=[Z('accounts', at=['k', -3.0], title='also let back', w=560, items=[dict(name='Kathy Griffin', sub='banned days earlier for renaming her profile "Elon Musk"', at=['k', -.6], state=dict(text='let back', tone='green', at=['k', .5])),
          dict(name='accounts banned for racist posts', s=32, sub=' ', at=['r', -1.0], state=dict(text='let back', tone='green', at=['r', -.1])), dict(name='accounts banned for spreading misinformation', s=32, at=['m', -1.2], state=dict(text='let back', tone='green', at=['m', -.2]))],
          note='Al Jazeera · AP', sfx=[('pop', ['k', .5]), ('pop', ['r', -.1]), ('pop', ['m', -.2])])])
_S9C = N['s9c']['props']['els']
NB('s9c', ['a9_02', 'a9_03'], gaps=[.6], post=.5, cues={'d': '19th', 't': 'Trump', 'v': '15 million', 'y': '51.8%', 's': ('a9_03', 'spoken'), 'r': ('a9_03', 'reinstated')},
   els=[Z('poll', at=['d', -.6], date='19 Nov 2022', q='Should Donald Trump be let back?', opts=[dict(label='Yes', pct=51.8, win=True), dict(label='No', pct=48.2)], votes=dict(to=15, unit=' million', label='votes', pre='more than '), count=['v', -.5], dur=2.0, final=['y', .7],
          out=['s', -2.2], sfx=[('ui', ['d', -.6]), ('tick', ['v', -.5]), ('land', ['y', .7])]), _S9C[2]])
_S9I = N['s9i']['props']['els']
NB('s9i', ['a9_09', 'a9_10', 'a9_11'], gaps=[.5, .5], post=.4, cues={'j': 'jet', 't': ('a9_10', 'New York Times'), 'w': ('a9_10', 'Washington Post'), 'x': ('a9_10', 'CNN'), 'c': ('a9_11', 'assassination')},
   els=[_S9I[0], Z('accounts', at=['t', -2.8], title='then suspended: journalists who had covered it', items=[dict(name='The New York Times', sub='a reporter', at=['t', -2.2], state=dict(text='suspended', at=['t', -.3])), dict(name='The Washington Post', sub='a reporter', at=['t', -2.0], state=dict(text='suspended', at=['w', -.3])),
          dict(name='CNN', sub='a reporter', at=['t', -1.8], state=dict(text='suspended', at=['x', -.2]))], out=['c', -2.8], sfx=[('tick', ['t', -.3]), ('tick', ['w', -.3]), ('tick', ['x', -.2])]), _S9I[2]])
_S9K = N['s9k']['props']['els'][0]
NB('s9k', ['a9_12', 'b9_04'], gaps=[.5], post=.4, cues={'f': 'Facebook', 'h': 'hours', 'g': ('b9_04', 'Graham'), 's': ('b9_04', 'last straw'), 'u': ('b9_04', 'suspended')},
   els=[_S9K, Z('accounts', at=['g', -1.6], cols=1, w=900, title='the investor', big=dict(text='the ban on links: the "last straw"', at=['s', -1.0]), items=[dict(name='Paul Graham', s=60, sub='a million and a half followers', at=['g', -.6], state=dict(text='suspended', at=['u', -.6]))], sfx=[('stamp', ['u', -.55])])])
_S9L = N['s9l']['props']['els'][0]
NB('s9l', ['a9_13', 'a9_14'], gaps=[.5], post=.4, cues={'v': 'vote', 's': ('a9_14', 'step down'), 'a': ('a9_14', 'abide')},
   els=[_S9L, Z('poll', at=['s', -1.6], q='Should he step down as head of Twitter?', opts=[dict(label='Yes', pct=0), dict(label='No', pct=0)], count=9999, note='he said he would abide by the result', sfx=[('ui', ['s', -1.6])])])
NB('s9m', ['a9_15'], post=.6, cues={'v': '17.5 million', 'g': '57.5%'},
   els=[Z('poll', at=.05, date='Dec 2022', q='Should he step down as head of Twitter?', opts=[dict(label='Yes', pct=57.5, win=True), dict(label='No', pct=42.5)], votes=dict(to=17.5, dec=1, unit=' million', label='votes', pre='about '), count=['v', -.6], dur=2.0, final=['g', .8],
          note='AP, 19 December 2022 · an original card, not a capture of the poll', sfx=[('tick', ['v', -.6]), ('land', ['g', .8])])])
_S10B = N['s10b']['props']['els']
NB('s10b', ['a10_03', 'a10_04'], gaps=[.5], post=.4, cues={'d': '1st', 'w': '600 posts', 'f': 'feed', 'e': ('a10_04', 'emergency'), 'p': ('a10_04', 'pillaging')},
   els=[_S10B[0], Z('feed', at=['w', -2.0], limit=600, hit=['f', -.1], label='posts read today, without a paid check mark', out=['e', -2.6], sfx=[('thud', ['f', -.1])]), _S10B[2]])
NB('s10e', ['b10_02', 'a10_06'], gaps=[.5], post=.4, cues={'p': 'permit', 'v': 'pavement', 'x': ('a10_06', 'flashing'), 'c': ('a10_06', '24 complaints'), 'i': ('a10_06', 'Inspectors')}, flat=True,
   els=[Z('sign', at=['p', -4.4], title='the old sign', drop=['p', -3.4], gap=.42, kept=2, rows=[dict(text='taken down without a permit', at=['p', -1.2]), dict(text='and without closing the pavement below', at=['v', -1.4])], note='NPR, July 2023', out=['x', -1.2],
          sfx=[('thud', ['p', -3.4 + .6 + i * .42]) for i in range(5)]),
        Z('sign', at=['x', -.9], x=['x', -.5], title='on the roof', counter=dict(to=24, at=['c', -.8], label='complaints to the city'), rows=[dict(text='inspectors turned away at the door, twice', at=['i', -.4])], sfx=[('swell', ['x', -.6])])])
_S10F = N['s10f']['props']['els'][0]
NB('s10f', ['b10_03', 'a10_07'], gaps=[.5], post=.5, cues={'l': 'laughing', 'd': ('a10_07', 'days')}, flat=True,
   els=[_S10F, Z('sign', at=['d', -1.2], x=-5, down=['d', -.5], rows=[dict(text='within days, the sign came down', big=True, s=56, at=['d', -.3])], sfx=[('whoosh1', ['d', -.5]), ('thud', ['d', .6])])])
_S11B = N['s11b']['props']['els']
NB('s11b', ['a11_03', 'a11_04'], gaps=[.5], post=.5, cues={'a': 'August 2024', 'k': 'blocked', 'u': '22 million', 'e': ('a11_04', 'evil dictator'), 'i': ('a11_04', 'intimidated')}, flat=True,
   els=[Z('blackout', at=['a', -1.6], title='the end of August 2024', off=['k', -.2], state=['X: online', 'X: blocked'], big=dict(to=22, unit='M', at=['u', -.8], label='users in Brazil'), out=['e', -1.6], sfx=[('thud', ['k', -.2])]), _S11B[2], _S11B[3]])
_S11C = N['s11c']['props']['els'][0]
NB('s11c', ['b11_01', 'a11_05'], gaps=[.5], post=.4, cues={'s': 'September', 'i': 'inadvertent', 'd': 'dark', 'e': ('a11_05', 'every'), 'f': ('a11_05', '$5 million'), 'o': ('a11_05', 'switched')}, flat=True,
   els=[_S11C, Z('blackout', at=['e', -2.2], startOff=True, on=['o', -.3], state=['X: back on', 'X: blocked'], title='a little over a month after the block',
          rows=[dict(text='every demand met', at=['e', -.6]), dict(text='about $5 million in fines paid', at=['f', -1.0]), dict(text='switched back on', at=['o', -.5], tone='blue')], note='Fortune / AFP', sfx=[('shimmer', ['o', -.3])])])
_S9J = N['s9j']['props']['els'][1]
NB('s9j', ['b9_05'], post=.5, cues={'r': 'reporter', 's': 'suspended', 'w': 'warning'},
   els=[Z('accounts', at=['r', -1.2], cols=1, w=980, items=[dict(name='a reporter, The Washington Post', s=46, sub='asked Elon Musk for an interview', at=['r', -.6], state=dict(text='suspended', at=['s', -.4]))], out=['w', -2.8], sfx=[('stamp', ['s', -.35])]), _S9J])

NB('s8c', ['b8_03'], post=.5, cues={'j': 'just like'},
   els=[Z('badge', at=['j', -1.8], text='"just like the celebrities, companies, and politicians you already follow"', textAt=['j', -1.0], by='how Twitter described the paid blue check mark (Fortune)', sfx=[('pop', ['j', -1.7])])])

# =====================================================================================================================
# 26 Nov, FOURTH PASS: no list cards. Gio, on the "among its claims" card: "this square with text ... just lazy, change it to animations specific to twitter
# or something else". Every former zlist becomes the thing itself happening (rm/src/twd3.jsx), a bright photograph with its label, or a number alone.
# The scenes keep their lines, gaps, cues and the time of their first element, so every scene starts and ends exactly where it did: the mixes stay valid.
def TK(*ats): return [('tick', a) for a in ats]
NB('s6c', ['a6_03'], post=.4, cues={'h': 'half', 'f': 'FBI'},
   els=[Z('access', at=['h', -1.6], half=['h', -.8], agent=['f', -.8], note="claims in the whistleblower's complaint, as reported by NPR · the dots are an illustration", sfx=TK(['h', -.8], ['f', -.8]))])
NB('s8b', ['b8_02'], post=.4, cues={'e': 'engineer', 't': '20 others', 'c': 'criticised'},
   els=[Z('staff', at=['e', -1.6], one=['e', -.5], more=['t', -.8], spoke=['c', -1.6], note='NBC News · one dot is one person; the size of the team is an illustration', sfx=TK(['e', -.5], ['t', -.8], ['c', -1.6]))])
NB('p6e', ['p6_08', 'p6_07b'], gaps=[.5], post=.5, cues={'b': 'bankruptcy', 'a': ('p6_07b', 'Advertisers'), 'g': ('p6_07b', 'General'), 'm': ('p6_07b', "Macy's"), 'c': ('p6_07b', 'Chipotle')},
   els=[W('[[bankruptcy]]\nwas possible', at=['b', -1.0], s=100, top='10 November 2022: what Musk told staff, Bloomberg reported', out=['a', -.7]),
        Z('adfeed', at=['a', -.4], title='advertising in the feed, November 2022', ads=[dict(name='General Motors', at=['g', -.2]), dict(name="Macy's", at=['m', -.2]), dict(name='Chipotle', at=['c', -.2])],
          note='paused, as listed by Bloomberg · an illustration of a feed, not a capture', sfx=TK(['g', -.2], ['m', -.2], ['c', -.2]))])
_S9K2 = N['s9k']['props']['els'][1]
NB('s9k', ['a9_12', 'b9_04'], gaps=[.5], post=.4, cues={'f': 'Facebook', 'ig': 'Instagram', 'ma': 'Mastodon', 'h': 'hours', 'g': ('b9_04', 'Graham'), 's': ('b9_04', 'last straw'), 'u': ('b9_04', 'suspended')},
   els=[Z('links', at=['f', -3.2], title='that weekend, a new rule: no links to rival platforms', items=[dict(text='a link to Facebook', at=['f', -.5]), dict(text='a link to Instagram', at=['ig', -.4]), dict(text='a link to Mastodon', at=['ma', -.4])],
          back=['h', -.8], out=['g', -2.0], sfx=TK(['f', -.5], ['h', -.8])), _S9K2])
NB('s9f', ['a9_05', 'a9_06'], gaps=[.5], post=.4, cues={'w': 'what really happened', 'l': ('a9_06', 'laptop'), 'r': ('a9_06', 'reach'), 'b': ('a9_06', 'ban Trump')},
   els=[Q('"what really happened"', "Elon Musk, on why he opened Twitter's internal files to a group of writers (CBS News)", at=['w', -1.6], s=84, out=['l', -4.6]),
        Z('thread', at=['l', -4.2], title='The Twitter Files', sub='published in instalments, December 2022', rows=[dict(text="how Twitter limited a 2020 newspaper story about Hunter Biden's laptop", at=['l', -3.4]),
          dict(text='how it reduced the reach of some accounts', at=['r', -1.2]), dict(text='how it decided to ban Trump', at=['b', -1.2])], note='CBS News, December 2022 · what the instalments covered, not the posts themselves',
          sfx=TK(['l', -3.4], ['r', -1.2], ['b', -1.2]))])
NB('s9g', ['a9_07', 'b9_07'], gaps=[.5], post=.5, cues={'e': 'evidence', 'p': ('b9_07', 'both parties'), 'f': ('b9_07', 'First Amendment'), 'c': ('b9_07', 'requests, not orders')},
   els=[Q('"There\'s no evidence, that I\'ve seen, of any [[government involvement]] in the laptop story."', 'Matt Taibbi, one of the writers', at=['e', -1.0], s=58, out=['p', -3.4]),
        Z('thread', at=['p', -3.0], s=44, w=1500, rows=[dict(who='Matt Taibbi (paraphrased)', text='requests to take posts down came from both parties', at=['p', -2.4]),
          dict(who='Elon Musk', text='"If this isn\'t a violation of the Constitution\'s First Amendment, what is?"', at=['f', -3.2]),
          dict(context=True, who='context: CBS News', text='the files showed requests, not orders', at=['c', -1.4], tone='blue')], note='CBS News, December 2022', sfx=TK(['p', -2.4], ['f', -3.2], ['c', -1.4]))])
NB('s10c', ['b10_01'], post=.4, cues={'r': '800', 'k': '8,000', 'b': 'bots', 'm': 'minimal'},
   els=[Z('limits', at=['r', -2.4], title='posts an account could read in a day, once the limits were raised', rows=[{'label': 'without a paid check mark', 'from': 600, 'to': 800, 'fromLabel': '600 at first', 'at': ['r', -1.4], 'bc': '#8e8e8e'},
          {'label': 'paying accounts', 'check': True, 'to': 8000, 'at': ['k', -.7], 'tone': 'blue'}], quotes=[dict(k='Twitter said they were needed to', text='"detect and eliminate bots and other bad actors"', at=['b', -2.2]),
          dict(k='and that the effect on advertising was', text='"minimal"', at=['m', -1.6])], note="Twitter's statement, July 2023", sfx=TK(['r', -1.4], ['b', -2.2], ['m', -1.6]))])
_S11C2 = N['s11c']['props']['els'][1]
NB('s11c', ['b11_01', 'a11_05'], gaps=[.5], post=.4, cues={'s': 'September', 'i': 'inadvertent', 'd': 'dark', 'e': ('a11_05', 'every'), 'f': ('a11_05', '$5 million'), 'o': ('a11_05', 'switched')}, flat=True,
   els=[Z('blackseq', at=['s', -1.6], lit0=0, seq=[dict(at=['s', -.8], lit=1), dict(at=['d', -1.4], lit=0)], state=['X: back online', 'X: blocked'], title='mid-September 2024',
          rows=[dict(text='briefly back online', at=['s', -.8]), dict(text='the company: "inadvertent"', at=['i', -.6]), dict(text='more fines threatened: dark again', at=['d', -1.4], tone='red')], out=['e', -2.6],
          sfx=TK(['s', -.8], ['i', -.6], ['d', -1.4])), _S11C2])
NB('s1e', ['a1_08', 'a1_09', 'a1_10'], gaps=[.5, .5], post=.5, cues={'o': 'Oprah', 'a': 'astronaut', 's': ('a1_09', 'Arab Spring'), 'h': ('a1_10', 'Whitney'), 'm': ('a1_10', '55 minutes')},
   els=[Z('zdate', text='2009', at=['o', -2.0], s=200, sub="Evan Williams, a guest on Oprah Winfrey's show", subAt=['o', -1.0], out=['a', -.9]),
        ph('tw_iss', at=['a', -.5], label='2010: a post from orbit', out=['s', -.4]), ph('tw_cairo', at=['s', -1.0], label='2011: the Arab Spring', out=['h', -1.6]),
        Z('znum', to=55, at=['m', -.6], dur=.9, s=320, cap="minutes ahead of the Associated Press: the news of Whitney Houston's death", capAt=['h', -.6], sub='Pew Research, as cited by CNBC', subAt=['m', .8])])
NB('r1', ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'], pre=.6, enter='fade', gaps=[.35, .35, .35, .35, .4],
   cues={'a': 'stake', 'b': ('r2', 'offer'), 'c': ('r3', 'court'), 'd': ('r4', 'staff'), 'e': ('r5', 'name'), 'f': ('r6', 'twice')},
   els=[ph('tw_phone', at=['a', -.6], label='a stake built quietly', labAt=['a', -.4]), ph('tw_laptop', at=['b', -.8], label='an offer he called his best and final', labAt=['b', -.5]),
        ph('tw_court', at=['c', -1.2], label='a summer in court, trying to take it back', labAt=['c', -.9]), ph('tw_cubicle', at=['d', -1.2], label='about half the staff, cut in a single week', labAt=['d', -.9]),
        ph('tw_hq_bare', at=['e', -1.0], label='a famous name, deleted', labAt=['e', -.7]), ph('tw_fh', at=['f', -1.6], label='a company sold twice more,\neach time to another of his own', labAt=['f', -1.3])])
NB('p5b', ['p5_03'], post=.5, cues={'c': 'chief executive', 'f': 'financial', 'g': 'general counsel', 'l': 'legal', 'x': 'fired'},
   els=[Z('accounts', at=['c', -.6], title='27 October 2022: the first night', cols=2, w=720, items=[dict(name='Parag Agrawal', sub='chief executive', at=['c', -.3], state=dict(text='fired', at=['x', -.3])),
          dict(name='Ned Segal', sub='chief financial officer', at=['f', -.5], state=dict(text='fired', at=['x', -.15])), dict(name='Sean Edgett', sub='general counsel', at=['g', -.3], state=dict(text='fired', at=['x', 0])),
          dict(name='Vijaya Gadde', sub='head of legal and policy', at=['l', -.6], state=dict(text='fired', at=['x', .15]))], note='Axios, 28 October 2022', sfx=TK(['c', -.3], ['f', -.5], ['g', -.3], ['l', -.6]))])
NB('s1d', ['a1_06', 'a1_07'], gaps=[.5], post=.4, cues={'c': 'calm', 'o': 'October 2008', 'f': 'fired', 'w': ('a1_07', 'Williams'), 'k': ('a1_07', 'Costolo'), 't': ('a1_07', 'Two years')},
   els=[Z('accounts', at=['c', -1.2], title='chief executive of Twitter', items=[dict(name='Jack Dorsey', sub='from 2006', at=['c', -.6], state=dict(text='out, October 2008', at=['o', -.4]), state2=dict(text='by one account, fired by the board', at=['f', -1.0])),
          dict(name='Evan Williams', sub='from 2008', at=['w', -.5], state=dict(text='steps aside, 2010', tone='dim', at=['t', -.2])), dict(name='Dick Costolo', sub='from 2010', at=['k', -.6])], note='CNBC, 2022',
          sfx=TK(['c', -.6], ['o', -.4], ['f', -1.0], ['w', -.5], ['k', -.6]))])

# ---- fourth pass, continued: the rest of the list cards
def PL(src, lines, at=0, over=None, **kw):
    """a real photograph, bright and full frame, with its label lines at the lower left"""
    P = PHOTOS.get(src, {}); cr = ' · '.join(x for x in (P.get('what', ''), P.get('credit', '')) if x)
    return dict(k='plines', src=src, at=at, lines=lines, credit=cr, **({'over': over} if over else {}), **kw)
NB('s1e', ['a1_08', 'a1_09', 'a1_10'], gaps=[.5, .5], post=.5, cues={'o': 'Oprah', 'a': 'astronaut', 's': ('a1_09', 'Arab Spring'), 'h': ('a1_10', 'Whitney'), 'm': ('a1_10', '55 minutes')},
   els=[Z('zdate', text='2009', at=['o', -2.0], s=200, sub="Evan Williams, a guest on Oprah Winfrey's show", subAt=['o', -1.0], out=['a', -.9]),
        ph('tw_iss', at=['a', -.5], label='2010: a post from orbit', out=['s', -.4]), ph('tw_cairo', at=['s', -1.0], label='2011: the Arab Spring', out=['h', -1.6]),
        Z('znum', to=55, at=['m', -.6], dur=.9, s=320, cap="minutes ahead of the Associated Press: the news of Whitney Houston's death", sub='Pew Research, as cited by CNBC', subAt=['m', .8])])
NB('s1d', ['a1_06', 'a1_07'], gaps=[.5], post=.4, cues={'c': 'calm', 'o': 'October 2008', 'f': 'fired', 'w': ('a1_07', 'Williams'), 'k': ('a1_07', 'Costolo'), 't': ('a1_07', 'Two years')},
   els=[Z('seat', at=['c', -1.2], holders=[dict(name='Jack Dorsey', y='2006', at=['c', -.6], out=dict(text='out, October 2008', at=['o', -.4]), out2=dict(text='out, October 2008: by one account, fired by the board', at=['f', -1.0])),
          dict(name='Evan Williams', y='2008', at=['w', -.5], out=dict(text='two years later, he steps aside too', tone='sub', at=['t', -.2])), dict(name='Dick Costolo', y='2010', at=['k', -.6])], note='CNBC, 2022',
          sfx=TK(['c', -.6], ['o', -.4], ['f', -1.0], ['w', -.5], ['k', -.6]))])
NB('s9f', ['a9_05', 'a9_06'], gaps=[.5], post=.4, cues={'w': 'what really happened', 'l': ('a9_06', 'laptop'), 'r': ('a9_06', 'reach'), 'b': ('a9_06', 'ban Trump')},
   els=[Q('"what really happened"', "Elon Musk, on why he opened Twitter's internal files to a group of writers (CBS News)", at=['w', -1.6], s=84, out=['l', -4.6]),
        Z('tfiles', at=['l', -4.2], sub='published in instalments, December 2022', steps=[dict(kind='link', label="a link to a newspaper's story, 2020", state='limited', text="how Twitter limited a 2020 newspaper story about Hunter Biden's laptop", at=['l', -3.4]),
          dict(kind='reach', label='reach', state='turned down', text='how it reduced the reach of some accounts', at=['r', -1.2]),
          dict(kind='ban', name='Donald Trump', label='the President of the United States, January 2021', state='permanently suspended', text='how it decided to ban Trump', at=['b', -1.2])],
          note='CBS News, December 2022 · illustrations of what the instalments covered, not captures', sfx=TK(['l', -3.4], ['r', -1.2], ['b', -1.2]))])
NB('co3', ['co04', 'co05'], gaps=[.5], post=.5, cues={'o': 'owned', 'v': '$44 billion', 'h': ('co05', 'himself'), 'c': ('co05', 'court')},
   els=[Z('znum', to=44, pre='$', unit='B', at=['v', -.8], dur=1.0, s=340, cap='the price of Twitter, 27 October 2022', capAt=['o', -.4], out=['h', -1.6]),
        PL('tw_court', [dict(text='a price he had offered himself', at=['h', -1.0]), dict(text='then a summer in court, trying not to pay it', at=['c', -1.6], tone='text')], at=['h', -1.3], sfx=TK(['h', -1.0], ['c', -1.6]))])
NB('s1i', ['a1_16'], post=.9, cues={'u': '230 million', 'l': '$134 million'},
   els=[Z('znum', to=230, unit='M', at=['u', -1.4], dur=1.1, s=320, cap='monthly users: more than', sub='TechCrunch, 7 November 2013', out=['l', -1.6]),
        Z('znum', to=134, pre='$', unit='M', at=['l', -1.2], dur=1.0, s=320, cap='lost in the first nine months of that year')])
NB('s2a', ['a2_01'], post=.4, cues={'p': 'price', 'g': 'growth', 's': 'shares', 'a': 'analysts'},
   els=[PL('tw_wallst', [dict(text='user growth: slowing', at=['g', -.6]), dict(text='the shares: falling', at=['s', -.5]), dict(text='analysts: cutting their ratings', at=['a', -.5])], at=['p', -.3], over='within a year · CNBC, 2022',
           sfx=TK(['g', -.6], ['s', -.5], ['a', -.5]))])
NB('s2b', ['a2_02', 'a2_03'], gaps=[.5], post=.4, cues={'y': '2015', 'q': 'Square', 's': ('a2_03', 'Salesforce'), 'n': ('a2_03', 'Nothing')},
   els=[Z('seat', at=['y', -.5], holders=[dict(name='Jack Dorsey', y='2015', at=['y', -.2])], second=dict(title='chief executive of Square, at the same time', name='Jack Dorsey', y='', at=['q', -1.2]), out=['s', -2.6], sfx=TK(['y', -.2], ['q', -1.2])),
        PL('tw_salesforce', [dict(text='a sale? Salesforce is named as a suitor', at=['s', -.9]), dict(text='nothing came of it', at=['n', -.3], s=40)], at=['s', -2.0], over='2016: rumours')])
NB('s3b', ['a3_03', 'a3_04'], gaps=[.5], post=.4, cues={'b': 'basis', 'j': '6%', 't': ('a3_04', '$20 million'), 'c': ('a3_04', 'chairman')},
   els=[ZW('no adequate basis\nfor saying so', at=['b', -2.2], s=92, top='what the SEC said, September 2018', textAt=['b', -1.4], out=['j', -1.4]),
        Z('znum', to=6, unit='%', at=['j', -1.0], dur=.8, s=320, cap="Tesla's shares that day: up more than", out=['t', -1.3]),
        Z('znum', to=20, pre='$', unit='M', at=['t', -.8], dur=.9, s=320, cap='paid by Musk, and again by Tesla', sub='without admitting or denying the claims', out=['c', -1.7]),
        Z('seat', at=['c', -1.3], title='chairman of Tesla', holders=[dict(name='Elon Musk', y='', at=['c', -1.3], out=dict(text='he gives up the seat', at=['c', -.3], gone=True))], sfx=TK(['c', -1.2]))])
NB('p1c', ['p1_06', 'p1_07'], gaps=[.55], post=.9, cues={'f': 'Five', 't': 'turned', 'b': ('p1_07', 'board member'), 'y': ('p1_07', 'buyer')},
   els=[Z('count', n=5, at=['f', -.5], dur=1.2, label='days', from_='4 April: offered a seat', to='9 April: turns it down', out=['b', -.8]),
        ZW('a board member has [[duties]]\nto the company', at=['b', -.5], s=88, out=['y', -.9]), ZW('a buyer [[does not]]', at=['y', -.6], s=120)])
NB('s3f', ['a3_05', 'a3_06'], gaps=[.5], post=.4, cues={'m': 'messages', 'd': ('a3_06', 'Dorsey'), 't': ('a3_06', 'tried'), 'r': ('a3_06', 'refused')},
   els=[W('his private messages,\n[[filed in court]]', at=['m', -1.0], s=84, out=['d', -1.4]),
        PL('tw_court', [dict(text='he had tried before to get Musk onto the board', at=['t', -.8]), dict(text='the board had refused', at=['r', -1.0], tone='text')], at=['d', -1.0], over='Jack Dorsey to Musk, late March 2022 · paraphrased from the texts (Fortune)',
           sfx=TK(['t', -.8], ['r', -1.0]))])
NB('p2f', ['p2_11'], post=.9, cues={'s': 'signed', 'p': 'pay'}, flat=True,
   els=[ZW('the contract: [[signed]]', at=['s', -.8], s=120, out=['p', -1.3]), ZW('all that was left: [[to pay]]', at=['p', -1.0], s=120)])
NB('s5a', ['b5_01', 'b5_02'], gaps=[.5], post=.4, cues={'t': 'Twitter', 's': 'Tesla', 'f': ('b5_02', '5%')},
   els=[Z('diverge', at=['t', -.3], title='13 May 2022: the day of the post', a=dict(label="Twitter's shares", sub='down', at=['t', .2]), b=dict(label="Tesla's shares", sub='up', at=['s', -.2]),
          note='AP · direction only: an illustration, not the prices', out=['f', -2.6], sfx=TK(['t', .2], ['s', -.2])),
        Z('znum', to=5, unit='%', at=['f', -.9], dur=.8, s=320, cap="fewer than: Twitter's long-standing estimate of fake accounts", capAt=['f', -1.3], sub='NBC News', subAt=['f', .6])])
NB('p4c', ['p4_06', 'p4_07'], gaps=[.5], post=.5, cues={'o': 'order', 'm': ('p4_07', 'Musk'), 'f': ('p4_07', 'fake')},
   els=[W('an order making him\n[[buy the company]]', at=['o', -.6], s=92, top='what Twitter asked the court for', out=['m', -.6]),
        ZW('[[Musk sues back]]', at=['m', -.3], s=120, top='29 July 2022', by='his claim: Twitter misled him about fake accounts', byAt=['f', -1.4])])
NB('s9a', ['a9_01'], post=.4, cues={'p': 'clear process', 'c': 'council'},
   els=[PL('tw_hq', [dict(text='no one banned comes back until there is', at=['p', -2.4], s=46), dict(text='a "clear process for doing so"', at=['p', -.6], tone='text', s=64), dict(text='and a council with "widely diverse viewpoints"', at=['c', -.9], tone='text', s=64)],
           at=['p', -3.4], over='what Musk had said · Al Jazeera, November 2022', sfx=TK(['p', -2.4], ['c', -.9]))])
NB('s9d', ['a9_04', 'b9_06'], gaps=[.5], post=.4, cues={'t': 'Trump', 'r': 'reason', 'i': ('b9_06', 'incredible'), 'p': ('b9_06', 'phenomenally')},
   els=[Z('zwho', name='Donald Trump', top='the same day', role='by then with a platform of his own', photo='tw_trump', pw=380, ph=460, pos='50% 20%', note=TRC, at=['t', -.2], s=76, tw=1000, quote='"I don\'t see any reason for it."', quoteAt=['r', -1.6], qs=46, out=['i', -2.6]),
        PL('tw_capitol', [dict(text='Twitter\'s problems: "incredible"', at=['i', -1.2], s=60), dict(text='his own platform: doing "phenomenally well"', at=['p', -1.6], s=60)], at=['i', -2.2], over='Trump, that day · Al Jazeera', sfx=TK(['i', -1.2], ['p', -1.6]))])
NB('s9e', ['b9_03', 'b9_08'], gaps=[.5], post=.4, cues={'c': 'contractors', 'd': 'dissolved', 'v': ('b9_08', 'Covid')},
   els=[Z('accounts', at=['c', -1.4], title='the rules, and the people who enforced them', cols=3, w=570, items=[dict(name='contract content moderators', s=34, sub=' ', at=['c', -1.2], state=dict(text='cut', at=['c', -.3])),
          dict(name='the trust and safety council', s=34, sub=' ', at=['d', -1.8], state=dict(text='dissolved', at=['d', -.3])), dict(name='the rules on Covid-19 misinformation', s=34, sub=' ', at=['v', -2.4], state=dict(text='no longer enforced', at=['v', -.4]))],
          note='AP, December 2022', sfx=TK(['c', -.6], ['d', -.5], ['v', -2.4]))])
_S9O = N['s9o']['props']['els'][0]
NB('s9o', ['b9_09', 'b9_10'], gaps=[.5], post=.4, cues={'d': 'Delaware', 'p': 'pay', 'n': 'never', 'e': 'engineer', 'w': ('b9_10', 'week'), 'm': ('b9_10', 'second month')},
   els=[_S9O, PL('tw_tesla', [dict(text='promised: about a week', at=['w', -.6], s=64), dict(text='by then: well into its second month', at=['m', -1.2], tone='text', s=64)], at=['w', -2.8], over='the restructuring of Twitter', sfx=TK(['w', -.6], ['m', -1.2]))])
NB('s9p', ['a9_18', 'a9_19'], gaps=[.5], post=.9, cues={'j': 'January', 'b': ('a9_19', '$100,000'), 'n': ('a9_19', '$40,000'), 'e': ('a9_19', '$13,500')},
   els=[W('in January,\nthe [[furniture]] went', at=['j', -.3], s=88, out=['b', -3.0]),
        Z('znum', to=100000, pre='$', at=['b', -2.6], dur=2.2, s=300, cap='one of more than 600 lots: a statue of the blue bird', out=['n', -1.0]),
        Z('znum', to=40000, pre='$', at=['n', -.6], dur=.7, s=300, cap='a neon bird', out=['e', -1.4]),
        Z('znum', to=13500, pre='$', at=['e', -1.0], dur=.8, s=300, cap='an espresso machine', sub='The Washington Times, January 2023')])
_S10B2 = N['s10b']['props']['els']
NB('s10b', ['a10_03', 'a10_04'], gaps=[.5], post=.4, cues={'d': '1st', 'w': '600 posts', 'f': 'feed', 'e': ('a10_04', 'emergency'), 'p': ('a10_04', 'pillaging')},
   els=[_S10B2[0], _S10B2[1], PL('tw_phone', [dict(text='a "temporary emergency measure"', at=['e', -1.2], s=64), dict(text='against "data pillaging"', at=['p', -1.0], tone='text', s=64)], at=['e', -2.2], over='Elon Musk called it · Columbia Journalism Review, July 2023', b=.8,
           sfx=TK(['e', -1.2], ['p', -1.0]))])
NB('p7c', ['p7_05', 'p7_06'], gaps=[.5], post=.5, cues={'a': 'advertisers', 'n': ('p7_06', 'November'), 'd': ('p7_06', 'Disney'), 'p': ('p7_06', 'Apple'), 's': ('p7_06', 'suspended')},
   els=[W('the advertisers were\n[[less sure]]', at=['a', -.5], s=92, out=['n', -.7]),
        PL('tw_disney', [dict(text='Disney: campaign suspended', at=['d', -.2], s=64)], at=['n', -.4], over='November 2023 · CNBC', out=['p', -.2], sfx=TK(['d', -.2])),
        PL('tw_apple', [dict(text='Apple: campaign suspended', at=['p', -.2], s=64), dict(text='over posts Musk himself had promoted', at=['s', .5], s=42)], at=['p', -.5], sfx=TK(['p', -.2], ['s', .5]))])
_S10H = N['s10h']['props']['els'][1]
NB('s10h', ['b10_06'], post=.5, cues={'i': 'IBM', 'c': 'Comcast', 'n': '$75 million', 'f': 'Financial Times'},
   els=[PL('tw_comcast', [dict(text='IBM', at=['i', -.3], s=72), dict(text='Comcast', at=['c', -.3], s=72)], at=['i', -2.2], over='also paused', out=['n', -3.0], sfx=TK(['i', -.3], ['c', -.3])), _S10H])
NB('s11g', ['b11_05'], post=.4, cues={'t': 'Two days', 's': 'two full-time', 'a': 'afford'},
   els=[PL('tw_tsq2', [dict(text='two days later, the advertising initiative\nat the centre of the case says it is closing', at=['t', -.1], s=50)], at=['t', -.3], out=['s', -1.2]),
        Z('znum', to=2, at=['s', -.8], dur=.4, s=360, cap='its full-time staff', sub='it could not afford the fight · Fortune, August 2024', subAt=['a', -1.2], sfx=TK(['s', -.8], ['a', -1.2]))])
NB('s11h', ['a11_08', 'b11_06'], gaps=[.5], post=.4, cues={'m': '$128 million', 'd': 'denied', 'p': 'performance', 'y': ('b11_06', 'salary')},
   els=[Z('znum', to=128, pre='$', unit='M', at=['m', -1.0], dur=1.0, s=280, cap='severance claimed by the four executives fired on the first night', capAt=['m', -3.0], out=['d', -1.6]),
        Z('thread', at=['d', -1.2], s=48, w=1400, rows=[dict(who='Musk and X', text='denied wrongdoing, and said they were fired over their performance', at=['d', -.5]),
          dict(who='the four executives', text="each owed a year's salary, plus stock", at=['y', -1.6], tone='blue')], note='Fox Business, October 2025 · paraphrased', sfx=TK(['d', -.5], ['p', -1.8], ['y', -1.6]))])
NB('s11i', ['a11_09', 'a11_10'], gaps=[.5], post=.4, cues={'o': 'October 2025', 't': 'terms', 'e': ('a11_10', 'earlier'), 's': ('a11_10', '$500 million')},
   els=[PL('tw_civic', [dict(text="October 2025: the executives' case is settled", at=['o', -.4], s=60), dict(text='the terms were not made public', at=['t', -.5], s=44)], at=['o', -.8], out=['e', -1.6], sfx=TK(['o', -.4], ['t', -.5])),
        Z('znum', to=500, pre='$', unit='M', at=['s', -1.0], dur=1.0, s=280, cap='claimed by laid-off staff: a settlement agreed two months earlier', capAt=['e', -.9], sub='Fox Business, October 2025', subAt=['s', .7])])
NB('s11j', ['a11_11', 'a11_12', 'b11_08'], gaps=[.5, .5], post=.4, cues={'t': '$13 billion', 'y': ('a11_12', 'two years'), 'n': ('a11_12', '98 cents'), 'c': ('b11_08', 'closeness'), 'r': ('b11_08', 'revenue')},
   els=[Z('znum', to=13, pre='$', unit='B', at=['t', -1.0], dur=1.0, s=300, cap='lent by Morgan Stanley and six other banks for the purchase', capAt=['t', -2.6], out=['y', -3.4]),
        PL('tw_msny', [dict(text="on the banks' own books for nearly two years", at=['y', -2.0], s=60)], at=['y', -3.0], over='what happened to the loans · Reuters', out=['n', -2.6], sfx=TK(['y', -2.0])),
        Z('znum', text='98[[¢]]', at=['n', -2.2], s=340, cap='on the dollar: what the last of it sold for, April 2025', out=['c', -3.6], sfx=TK(['n', -2.2])),
        PL('tw_wallst', [dict(text="Musk's closeness to President Trump", at=['c', -.9], s=60), dict(text="hopes that X's revenue would recover", at=['r', -1.6], s=60)], at=['c', -3.2], over="what changed the buyers' minds, according to Reuters", sfx=TK(['c', -.9], ['r', -1.6]))])
NB('s11l', ['b11_07', 'a11_15'], gaps=[.6], post=1.0, cues={'l': 'library', 'r': 'researchers', 'i': ('a11_15', 'idea')},
   els=[PL('tw_berlay', [dict(text='the library of adverts: not transparent', at=['l', -.8], s=60), dict(text='researchers: kept away from public data', at=['r', -1.2], s=60)], at=['l', -2.8], over="the European Commission's other two findings", out=['i', -1.8],
           sfx=TK(['l', -.8], ['r', -1.2])), W('the [[$8]] idea,\nthree years on', at=['i', -1.2], s=100)])
NB('p9b', ['p9_03', 'p9_03b', 'p9_04'], gaps=[.45, .5], post=.5, cues={'l': 'late', 'b': ('p9_03b', '$500 million'), 'v': ('p9_04', '$150 million')}, flat=True,
   els=[PL('tw_sec', [dict(text='he told the market too late that he was buying', at=['l', -.9], s=60)], at=['l', -1.2], over='what the SEC alleged · Fortune, July 2026', out=['b', -1.3], sfx=TK(['l', -.9])),
        Z('znum', to=500, pre='$', unit='M', at=['b', -.9], dur=.9, s=300, cap='of shares bought after the deadline had passed: about', out=['v', -1.3]),
        Z('znum', to=150, pre='$', unit='M', at=['v', -.9], dur=1.0, s=300, cap='what the delay saved him, the SEC said: about', capAt=['v', -1.2])])

# ---- fourth pass, third part: the key/value cards and price tags are text squares too (obj, tag). They go the same way.
NB('co3', ['co04', 'co05'], gaps=[.5], post=.5, cues={'o': 'owned', 'v': '$44 billion', 'h': ('co05', 'himself'), 'c': ('co05', 'court')},
   els=[Z('znum', to=44, pre='$', unit='B', at=['v', -.8], dur=1.0, s=340, cap='the price of Twitter, 27 October 2022', capAt=['o', -.4], out=['h', -1.6]),
        PL('tw_wilmington', [dict(text='a price he had offered himself', at=['h', -1.0], s=60), dict(text='then a summer in court, trying not to pay it', at=['c', -1.6], tone='text', s=60)], at=['h', -1.3])])
NB('s9e', ['b9_03', 'b9_08'], gaps=[.5], post=.4, cues={'c': 'contractors', 'd': 'dissolved', 'v': ('b9_08', 'Covid')},
   els=[Z('guard', at=['c', -1.4], a=dict(label='contract content moderators', state='cut', show=['c', -1.2], at=['c', -.3]), b=dict(label='the trust and safety council', state='dissolved', show=['c', -1.0], at=['d', -.4]),
          d=dict(label='the rules on Covid-19 misinformation', state='no longer enforced', show=['c', -.8], at=['v', -.6]), note='AP, December 2022 · illustrations, not to scale')])
NB('s11h', ['a11_08', 'b11_06'], gaps=[.5], post=.4, cues={'m': '$128 million', 'd': 'denied', 'p': 'performance', 'y': ('b11_06', 'salary')},
   els=[Z('znum', to=128, pre='$', unit='M', at=['m', -1.0], dur=1.0, s=280, cap='severance claimed by the four executives fired on the first night', capAt=['m', -3.0], out=['d', -1.6]),
        Z('thread', at=['d', -1.2], s=58, w=1500, rows=[dict(who='Musk and X', text='denied wrongdoing, and said they were fired over their performance', at=['d', -.5]),
          dict(who='the four executives', text="each owed a year's salary, plus stock", at=['y', -1.6], tone='blue')], note='Fox Business, October 2025 · paraphrased')])
NB('s1a', ['a1_01', 'a1_02', 'a1_03'], gaps=[.5, .45], post=.4, cues={'m': 'March 2006', 's': 'side project', 'o': ('a1_02', 'Odeo'), 'd': ('a1_02', 'Dorsey'), 'p': ('a1_03', '164 South Park')},
   els=[Z('zdate', text='March 2006', at=['m', -.9], s=150, sub='a side project', subAt=['s', -.4], out=['o', -2.0]),
        PL('tw_southpark', [dict(text='inside Odeo, a podcasting company', at=['o', -.6], s=62), dict(text='Jack Dorsey, Noah Glass, Biz Stone, Evan Williams', at=['d', -.4], s=46), dict(text='the first office: 164 South Park, San Francisco', at=['p', -.6], s=46)], at=['o', -1.6], over='CNBC, 2022 · CBS News, 2024')])
NB('s2d', ['a2_06'], post=.4, cues={'y': '2018', 's': 'Senate', 'r': 'Russian'},
   els=[PL('tw_senate', [dict(text='Jack Dorsey, before a Senate committee', at=['s', -1.4], s=62), dict(text='answering for Russian interference in the 2016 election', at=['r', -.4], s=46)], at=['y', -.5], over='2018 · CNBC')])
NB('s3a', ['a3_01', 'a3_02'], gaps=[.5], post=.4, cues={'l': 'loudest', 'c': 'cost', 'y': ('a3_02', 'August 2018'), 'p': ('a3_02', '$420'), 'f': ('a3_02', 'funding')},
   els=[W('his posts had\nalready [[cost him]]', at=['c', -1.6], s=88, out=['y', -.9]),
        Z('znum', to=420, pre='$', at=['y', -.5], dur=2.4, s=340, cap='August 2018: he wrote that he could take Tesla private at', sub='a share, and that the funding was secured · as described by the SEC', subAt=['f', -.8])])
NB('s4f', ['a4_06'], post=.5, cues={'b': 'Bankman-Fried', 'f': '$5 billion', 'd': 'dislike', 'l': 'laborious'},
   els=[TX([dict(who='a banker, passing on word (paraphrased)', text='Sam Bankman-Fried is ready to provide up to $5 billion', side='l', at=['f', -.8]), dict(who="Musk's reaction", text='a dislike', side='r', at=['d', -.4], s=36),
            dict(who='he would meet, he wrote, only if he did not', text='"have to have a laborious blockchain debate"', side='r', at=['l', -1.6])], ['b', -2.8], sub='25 April 2022', foot='Fortune, September 2022 · the quoted words are from the texts filed in court')])
NB('p4a', ['p4_01', 'p4_02'], gaps=[.45], post=.4, cues={'f': 'Four', 's': 'sued', 'd': ('p4_02', 'Delaware'), 'c': ('p4_02', 'contracts')},
   els=[Z('zdate', text='12 July 2022', at=['f', -.4], s=160, sub='Twitter sues Elon Musk', subAt=['s', -.4], out=['d', -.8]),
        PL('tw_court', [dict(text="Delaware's Court of Chancery", at=['d', -.2], s=66), dict(text='where disputes over contracts like this one are decided', at=['c', -.9], s=46)], at=['d', -.5], over='Wilmington, Delaware')])
NB('s6b', ['a6_02', 'b6_01'], gaps=[.5], post=.4, cues={'p': '84-page', 'l': 'lax', 's': 'settlement', 'f': ('b6_01', '$150 million')},
   els=[Z('znum', to=84, at=['p', -1.2], dur=.8, s=340, cap="pages: the whistleblower's complaint", out=['l', -1.3]),
        PL('tw_ftc', [dict(text="Twitter's security was lax", at=['l', -.8], s=62), dict(text='and it had broken a settlement with regulators', at=['s', -1.6], s=62)], at=['l', -1.0], over='what the complaint said · NPR, September 2022', out=['f', -1.5]),
        Z('znum', to=150, pre='$', unit='M', at=['f', -1.0], dur=.9, s=320, cap='already fined that May, over that same settlement')])
_P5D = _OLD['p5d']['props']['els'][0]
NB('p5d', ['p5_07', 'p5_08'], gaps=[.5], post=.9, cues={'a': 'advertisers', 'h': 'hellscape', 'g': ('p5_08', 'General')},
   els=[_P5D, PL('tw_gm', [dict(text='General Motors pauses its advertising on Twitter', at=['g', .2], s=62)], at=['g', -.5], over='28 October 2022 · Bloomberg')])
NB('p6f', ['p6_09', 'p6_10'], gaps=[.5], post=.4, cues={'f': 'form', 's': 'Stay', 'l': 'leave', 'h': ('p6_10', 'Hundreds')}, flat=True,
   els=[PL('tw_cubicle', [dict(text='stay, for "long hours at high intensity"', at=['s', -.2], s=62), dict(text="or leave, with three months' pay", at=['l', -.3], s=62)], at=['f', -.8], over='16 November 2022: a form for everyone still there', out=['h', -.9], b=.8),
        W('[[hundreds]] left', at=['h', -.5], s=130)])
NB('s9o', ['b9_09', 'b9_10'], gaps=[.5], post=.4, cues={'d': 'Delaware', 'p': 'pay', 'n': 'never', 'e': 'engineer', 'w': ('b9_10', 'week'), 'm': ('b9_10', 'second month')},
   els=[PL('tw_court', [dict(text='a case about his pay at Tesla', at=['p', -.5], s=62), dict(text='he never meant to be chief executive there either', at=['n', -.6], s=46), dict(text='he preferred to see himself as an engineer', at=['e', -.6], s=46)], at=['d', -1.6],
           over='November 2022, a Delaware courtroom · AP', out=['w', -3.2]),
        PL('tw_tesla', [dict(text='promised: about a week', at=['w', -.6], s=64), dict(text='by then: well into its second month', at=['m', -1.2], tone='text', s=64)], at=['w', -2.8], over='the restructuring of Twitter')])
_S11A = N['s11a']['props']['els'][0]
NB('s11a', ['a11_01', 'a11_02'], gaps=[.6], post=.4, cues={'b': 'bills', 'z': ('a11_02', 'Brazil'), 'k': ('a11_02', 'block'), 'l': ('a11_02', 'legal representative'), 'n': ('a11_02', 'neither')},
   els=[_S11A, PL('tw_stf', [dict(text='block dozens of accounts', at=['k', -.4], s=62), dict(text='name a legal representative in the country', at=['l', -1.4], s=62), dict(text='X did neither', at=['n', -.6], s=62, tone='text')], at=['z', -.5],
                  over='Brazil: a Supreme Court judge orders X to · Fortune / AFP, October 2024')])
_S11F = N['s11f']['props']['els']
NB('s11f', ['b11_03', 'b11_04', 'b11_09'], gaps=[.5, .5], post=.5, cues={'a': 'August 2024', 's': 'sued', 'w': 'withhold', 'n': ('b11_04', 'nice'), 'r': ('b11_04', 'war'), 'm': ('b11_09', 'monopolize')}, flat=True,
   els=[PL('tw_unilever', [dict(text='X sues a group of advertisers, and their trade body', at=['s', .6], s=58), dict(text='it said they conspired to "collectively withhold billions of dollars"', at=['w', -1.8], s=46)], at=['a', -.6], over='August 2024 · Fortune', out=['n', -2.2]),
        _S11F[1], _S11F[2]])
_P9A = _OLD['p9a']['props']['els'][0]
NB('p9a', ['p9_01', 'p9_02'], gaps=[.5], post=.4, cues={'o': 'open', 'j': ('p9_02', 'January'), 's': ('p9_02', 'sued')},
   els=[_P9A, PL('tw_sec', [dict(text='the SEC sues Elon Musk', at=['j', -.2], s=66), dict(text='over how he built his Twitter stake in 2022', at=['s', .4], s=46)], at=['j', -.5], over='January 2025')])
NB('s1g', ['a1_12', 'a1_13'], gaps=[.5], post=.4, cues={'d': '7th', 'n': 'New York Stock Exchange', 'r': ('a1_13', '$17'), 'p': ('a1_13', '$26')},
   els=[Z('zdate', top='Thursday', text='7 November 2013', at=['d', -.5], s=150, sub='Twitter goes public', subAt=['n', -1.0], out=['r', -2.2]),
        Z('bars', title='price per share', at=['r', -1.8], lw=560, items=[dict(label='what the bankers first talked about', v=20, s='$17 to $20', tone='dim', at=['r', -.5]), dict(label='what they settled on', v=26, s='$26', at=['p', -.5])], note='TechCrunch, 7 November 2013')])
NB('p6d', ['p6_06', 'p6_07'], gaps=[.5], post=.4, cues={'d': '9th', 'p': '$8', 'i': ('p6_07', 'impersonators')},
   els=[Z('badge', at=['d', -.6], kicker='the blue check mark: on sale, 9 November 2022', text='$8 a month', textAt=['p', -.6], out=['i', -1.4]),
        W('quickly bought by\n[[impersonators]]', at=['i', -1.0], s=96, by='Bloomberg')])


def G(*names): return [N[n] if n in N else _OLD[n] for n in names]
P1 = G('co1', 'co2', 'co3', 'co4') + [CARD(0, 1, 'The Side Project', 'Who thought [[this]] was a business?', 'tw_southpark', 'South Park, San Francisco')] + G('s1a', 's1b', 's1c', 's1d', 's1e', 's1f', 's1g', 's1h', 's1i') + [END()]
P2 = [CARD(0, 2, 'The Problem', 'Why could Twitter never [[make it pay]]?', 'tw_wallst', 'the New York Stock Exchange')] + G('s2a', 's2b', 's2c', 's2d', 's2e', 's2f', 's2g') + [END()]
P3 = [CARD(1, 3)] + G('s3a', 's3b', 's3c', 'p1a', 's3d', 'p1b', 's3e', 'p1c', 's3f', 's3g', 's3h', 's3i', 's3j') + [END()]
P4 = [CARD(2, 4)] + G('p2a', 'p2b', 's4a', 'p2c', 'p2d', 's4b', 's4c', 's4d', 's4e', 's4f', 's4g', 's4h', 's4i', 'p2e', 's4j', 'p2f') + [END()]
P5 = [CARD(3, 5)] + G('p3a', 'p3b', 's5a', 's5b', 's5c', 'p3c', 'p3d', 's5d', 'p3e') + [END()]
P6 = [CARD(4, 6)] + G('p4a', 'p4b', 'p4c', 's6a', 's6b', 's6c', 's6d', 's6e', 'p4d', 's6f', 'p4e') + [END()]
P7 = [CARD(5, 7)] + G('s7a', 'p5a', 'p5b', 'p5c', 'p5d') + [END()]
P8 = [CARD(6, 8)] + G('p6a', 's8a', 'p6b', 's8b', 'p6c', 's8c', 'p6d', 's8d', 's8e', 's8f', 'p6e', 'p6f', 'p6g') + [END()]
P9 = [CARD(0, 9, 'The Polls', 'Who decides what Twitter [[allows]]?', 'tw_whitehouse', 'The White House')] + G('s9a', 's9c', 's9d', 's9b', 's9e', 's9f', 's9g', 's9h', 's9i', 's9j', 's9k', 's9l', 's9m', 's9n', 's9o', 's9p') + [END()]
P10 = [CARD(7, 10)] + G('s10a', 's10b', 's10c', 's10d', 'p7a', 's10e', 's10f', 'p7b', 's10g', 'p7c', 's10h', 'p7d', 'p7e') + [END()]
P11 = [CARD(0, 11, 'The Fallout', 'What does it cost to do it [[this way]]?', 'tw_stf', "Brazil's Supreme Federal Court, Brasília")] + G('s11a', 's11b', 's11c', 's11d', 's11e', 's11f', 's11g', 's11h', 's11i', 's11j', 's11k', 's11l') + [END()]
P12 = [CARD(8, 12)] + G('p8a', 'p8b', 'p8c', 'p8d') + [END()]
P13 = [CARD(9, 13)] + G('p9a', 'p9b', 'p9c', 'p9d') + [END()]
P14 = G('r1', 'r2', 'outro') + [S('end', hold=1.5, enter='fade', comp='rs_black')]

def _p(d): return {k: [(('tw_' + x) if isinstance(x, str) else ('tw_' + x[0], x[1])) for x in v] for k, v in d.items()}
PLAN = _p({
 'co1': ['hq', 'sink'], 'co2': ['sign'], 'co3': ['sfsky'], 'co4': ['hq_bare'],
 'p1a': ['phone'], 'p1b': ['hq'], 'p1c': ['market'],
 'p2a': ['laptop'], 'p2b': ['gg'], 'p2c': ['wallst'], 'p2d': ['nyc'], 'p2e': ['civic'],
 'p3a': ['laptop'], 'p3b': ['server'], 'p3c': ['market'], 'p3d': ['tesla', 'frem', 'giga', 'models', 'cyber'], 'p3e': ['hq'],
 'p4a': ['wilmington', 'court'], 'p4b': ['rodney'], 'p4c': ['gavel'], 'p4d': ['court'],
 'p5a': ['sign'], 'p5b': ['cubicle'], 'p5c': ['sfsky'], 'p5d': ['gm', 'tsq2'],
 'p6b': ['cubicle'], 'p6c': ['phone'], 'p6d': ['laptop'], 'p6e': ['macys', 'chipotle'], 'p6f': ['cubicle'], 'p6g': ['market'],
 'p7a': ['hq_bare'], 'p7b': ['cafe'], 'p7c': ['disney', 'apple', 'appst'], 'p7d': ['nyc', 'lincoln', 'colcirc'], 'p7e': ['nytb'],
 'p8a': ['dcenter', 'memphis', 'server'], 'p8b': ['hq_bare'], 'p8c': ['tsq2'], 'p8d': ['falcon', 'spacex', 'starship', 'hawthorne', 'merlin'],
 'p9a': ['sec', 'dc'], 'p9b': ['wallst'], 'p9c': ['sec'], 'p9d': ['dc', 'gavel'],
 's1a': ['southpark', 'odeo'], 's1b': ['phone'], 's1c': ['sxsw'], 's1d': ['hq'], 's1e': ['iss', 'cairo'], 's1f': ['whitehouse'], 's1g': ['wallst'], 's1h': ['nyc'], 's1i': ['phone'],
 's2a': ['wallst'], 's2b': ['salesforce'], 's2c': ['whitehouse'], 's2d': ['senate', 'capitol'], 's2e': ['server'], 's2f': ['capitol'], 's2g': ['hq'],
 's3a': ['tesla'], 's3b': ['sec'], 's3c': ['laptop'], 's3d': ['wallst'], 's3e': ['hq'], 's3f': ['court'], 's3g': ['phone'], 's3h': ['hq'], 's3i': ['market'], 's3j': ['nyc'],
 's4a': ['nyhq'], 's4b': ['frem', 'giga'], 's4c': ['oracle'], 's4d': ['sfsky'], 's4e': ['gg'], 's4f': ['msny'], 's4g': ['riot'], 's4h': ['phone'], 's4i': ['hq'], 's4j': ['whitehouse'],
 's5a': ['wallst', 'laptop'], 's5b': ['ukraine'], 's5c': ['server'], 's5d': ['hq'],
 's6a': ['server'], 's6b': ['ftc'], 's6c': ['fbi'], 's6d': ['senate'], 's6e': ['hq'], 's6f': ['wilmington'], 's7a': ['wapo'],
 's8a': ['cubicle'], 's8b': ['hq'], 's8c': ['phone'], 's8d': ['lilly', 'insulin'], 's8e': ['wallst'], 's8f': ['nintendo', ('bball', ['j', -1.0]), ('phone', ['t', -.6])],
 's9a': ['hq'], 's9c': ['whitehouse'], 's9d': ['capitol'], 's9b': ['phone'], 's9e': ['cubicle'], 's9f': ['laptop'], 's9g': ['capitol'], 's9h': ['nyc'], 's9i': ['nytb', 'wapo', 'cnn'], 's9j': ['wapo'], 's9k': ['market'],
 's9l': ['hq'], 's9m': ['sfsky'], 's9n': ['hq'], 's9o': ['court', 'tesla'], 's9p': ['nyhq', 'bird'],
 's10a': ['30rock', 'tsq2'], 's10b': ['phone'], 's10c': ['server'], 's10d': ['sfsky'], 's10e': ['hq_bare'], 's10f': ['hq_bare'], 's10g': ['wallst'], 's10h': ['comcast', 'ft'],
 's11a': ['stf'], 's11b': ['brasilia'], 's11c': ['stf'], 's11d': ['txcap', 'austin'], 's11e': ['hq_bare'], 's11f': ['unilever', 'cvs'], 's11g': ['tsq2'], 's11h': ['hq'], 's11i': ['civic'], 's11j': ['msny', 'wallst'], 's11k': ['berlay'], 's11l': ['berlay', 'phone'],
 'r1': ['phone', ('laptop', ['b', -.8]), ('court', ['c', -1.2]), ('cubicle', ['d', -1.2]), ('hq_bare', ['e', -1.0]), ('fh', ['f', -1.6])], 'r2': ['sign'],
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
