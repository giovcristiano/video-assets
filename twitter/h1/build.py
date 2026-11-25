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
 'r1': ['phone', ('laptop', ['b', -.8]), ('court', ['c', -1.2]), ('cubicle', ['d', -1.2]), ('hq_bare', ['e', -1.0]), ('fh', ['f', -1.6])], 'r2': ['sign'],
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
