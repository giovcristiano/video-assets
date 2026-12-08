"""The Entire Story of Among Us: chapters 2 to 9 (one composition each). Every scene is one real thing: Innersloth's own footage, a real page, a free-licence photograph,
a photograph supplied by Gio, or type. Helpers keep the specs short; nothing here is a template: each scene names its own picture."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bk import *
KIT = 'innersloth.com'
def _bk(kw): return {k: kw.pop(k) for k in ('pre', 'enter', 'gaps') if k in kw}
def F(name, vo, src, frm=0., label=None, sub=None, lab=None, post=.65, cues=None, **kw):
    """footage scene: one clip filling the frame"""
    c = dict(cues or {});
    if isinstance(lab, str): c['lab'] = lab
    la = ['lab', -.15] if isinstance(lab, str) else (lab if lab is not None else .4)
    bk_ = _bk(kw)
    return B(name, vo, post=post, flat=True, cues=c, **bk_, els=[vid(src, 0, frm, **({'label': label, 'labAt': la} if label else {}), **({'sub': sub} if sub else {}), **kw)])
def P(name, vo, src, label=None, sub=None, lab=None, post=.65, cues=None, **kw):
    """photograph scene"""
    c = dict(cues or {})
    if isinstance(lab, str): c['lab'] = lab
    la = ['lab', -.15] if isinstance(lab, str) else (lab if lab is not None else .4)
    bk_ = _bk(kw)
    return B(name, vo, post=post, flat=True, cues=c, **bk_, els=[ph(src, 0, label=label, sub=sub, labAt=la, **kw)])
def N(name, vo, at=None, post=.7, bg=None, cues=None, **kw):
    """a number alone"""
    c = dict(cues or {})
    if isinstance(at, str): c['n'] = at
    a = ['n', -.15] if isinstance(at, str) else (at or .3)
    bk_ = _bk(kw)
    return B(name, vo, post=post, cues=c, **bk_, **({'bg': bg} if bg else {}), els=([Z('zveil', o=.5, at=0, d=.01)] if bg else []) + [Z('znum', at=a, **kw)])
def Q(name, vo, text, by=None, at=.15, post=.8, typ=None, cues=None, **kw):
    """a short verified quote, or a plain statement, in type"""
    c = dict(cues or {})
    if isinstance(at, str): c['q'] = at
    a = ['q', -.1] if isinstance(at, str) else at
    bk_ = _bk(kw)
    return B(name, vo, post=post, cues=c, **bk_, els=[Z('zwords', text=text, at=a, **({'by': by} if by else {}), **({'type': typ, 'typeAt': a} if typ else {}), **kw)])
def D(name, vo, text, top=None, sub=None, at=.2, post=.65, cues=None, **kw):
    c = dict(cues or {})
    if isinstance(at, str): c['d'] = at
    a = ['d', -.2] if isinstance(at, str) else at
    bk_ = _bk(kw)
    return B(name, vo, post=post, cues=c, **bk_, els=[Z('zdate', text=text, at=a, **({'top': top} if top else {}), **({'sub': sub} if sub else {}), **kw)])
def K(name, vo, cap_, marks=(), capline=None, post=.7, cues=None, at=0, **kw):
    """a real page on a paper card; marks = [(highlight key, phrase in the line or seconds)]"""
    c = dict(cues or {}); mk = []
    for i, (key, when) in enumerate(marks):
        if isinstance(when, str): c[f'm{i}'] = when; mk.append((key, [f'm{i}', -.05]))
        else: mk.append((key, when))
    bk_ = _bk(kw)
    return B(name, vo, post=post, cues=c, **bk_, els=[zc(cap_, at, marks=mk, cap=capline, **kw)])
def E(name, vo, text, sub=None, at=.1, post=.7, cues=None, **kw):
    c = dict(cues or {})
    if isinstance(at, str): c['e'] = at
    a = ['e', -.15] if isinstance(at, str) else at
    bk_ = _bk(kw)
    return B(name, vo, post=post, flat=True, cues=c, **bk_, els=[Z('zeject', at=a, text=text, **({'sub': sub} if sub else {}), **kw)])
PAD = 'interview with Anthony Padilla, 2021'

P2 = [
 CH(2, 'The Stream', 'Who pressed the [[button]]?'),
 N('s616', ['p2_01'], 'six hundred', pre=.4, enter='fade', to=616, s=300, cap='Average players on Steam, June 2020', sub='SteamCharts'),
 F('done', ['p2_02'], 'b_p_roll_robot', 6, 'Two years old. Considered done.', lab='considered'),
 F('small', ['p2_02b'], 'b_walking_hammy', 2, 'Small streams, 2019 and 2020', lab='Smaller'),
 B('soda', ['p2_03', 'p2_04'], post=.6, gaps=[.35], cues={'mid': 'in the middle', 'soda': 'Sodapoppin', 'chance': 'Chance'},
   els=[Z('zdate', top='Twitch', text='Mid-July [[2020]]', at=['mid', -.2], s=150, out=['soda', -.3]),
        Z('zwho', photo='p_soda24', name='Sodapoppin', role='Chance Morris · Twitch streamer', roleAt=['chance', -.1], at=['soda', -.2], pos='50% 30%', note='Photo: 2024')]),
 P('willard', ['p2_05'], 'p_willard', 'Forest Willard', 'Photo: GDC 2026', lab=.3, pos='50% 25%', zoom=[1.02, 1.09]),
 P('pluto', ['p2_06'], 'twitch_hq', 'Twitch', 'Someone on the partnerships team, known as Pluto', lab='partnerships', zoom=[1.03, 1.11]),
 B('chain', ['p2_07', 'p2_08'], post=.7, gaps=[.4], cues={'sale': 'Steam sale', 'deal': 'daily deal', 'rec': 'A recommendation', 'str': 'A stream'},
   els=[Z('zlist', at=.2, title='The chain, as Forest Willard worked it out', w=980, s=46, items=[{'text': 'A daily deal on Steam', 'at': ['deal', -.1]}, {'text': 'A Steam sale', 'at': ['sale', -.1]}, {'text': 'Pluto, at Twitch', 'at': ['rec', -.05]}, {'text': 'Sodapoppin goes live', 'at': ['str', -.05]}])]),
 P('pulled', ['p2_09'], 'p_twitchcon18', 'Then xQc, Andy Milonakis and others', 'Photo: streamers at TwitchCon 2018', lab='pulled in', fit='contain', back='#000', zoom=[1.0, 1.05], b=1.0, post=.6),
 F('saw', ['p2_10'], 'b_kill_in_o2', 0, post=.4),
 B('rules1', ['p2_11'], post=.45, flat=True, cues={'jobs': 'small jobs', 'one': 'One or more'},
   els=[vid('b_kill_in_o2', 0, 3.2, label='A crew, with small jobs to do', labAt=['jobs', -.6], out=['one', -.05]),
        ph('rolescreen', ['one', -.15], label='One or more is an [[Impostor]]', zoom=[1.02, 1.08], b=1.0, sat=1.0, vig=.4)]),
 B('rules2', ['p2_12'], post=.45, flat=True, cues={'vote': 'Then they vote', 'air': 'thrown out'},
   els=[vid('b_kill_in_o2', 0, 30.6, out=['vote', -.05]), vid('b_kill_in_o2', ['vote', -.15], 38.2, out=['air', -.05]),
        ph('k_eject', ['air', -.15], zoom=[1.02, 1.1], b=1.0, sat=1.0, vig=.3)]),
 P('notkiller', ['p2_13'], 'k_airshipeject', 'Sometimes it is the killer. Often it is not.', lab=.2, b=1.0, sat=1.0, vig=.4, post=.6),
 P('pandemic', ['p2_14'], 'lockdown', 'The first year of the pandemic', 'Edinburgh, April 2020', lab='pandemic', zoom=[1.03, 1.11]),
 B('climb', ['p2_15'], post=.6, cues={'jun': 'six hundred', 'jul': 'two thousand', 'aug': 'almost nineteen'},
   els=[Z('zline', at=.2, cap='Average players on Steam, 2020 · SteamCharts', w=1100, items=[{'label': '616', 'sub': 'June', 'at': ['jun', -.1]}, {'label': '2,106', 'sub': 'July', 'at': ['jul', -.1]}, {'label': '18,720', 'sub': 'August', 'at': ['aug', -.1]}])]),
 N('aug', ['p2_16'], '18.4', to=18.4, dec=1, unit='M', s=290, cap='Mobile downloads, August 2020', sub='Sensor Tower'),
 N('sep', ['p2_17'], '41.9', to=41.9, dec=1, unit='M', s=290, cap='September 2020', sub='Mobile downloads · Sensor Tower', **{'from': 18.4}),
 N('twitch400', ['p2_18'], '400,000', bg=BG('twitchcon', b=.16, what='TwitchCon 2018'), to=400000, s=240, cap='Nearly', sub='watching on Twitch at once · first weekend of September 2020'),
 N('fifty', ['p2_19'], 'fifty', text='[[50]]×', s=300, cap='Sales from Twitch', sub='against any deal or event the studio had ever run'),
 Q('snowball', ['p2_19b'], '“We’re a slow-growing company. We [[snowball]] our way to the top.”', 'Forest Willard to Kotaku, September 2020', at='slow-growing', typ=2.8, s=78, w=1300),
 E('avalanche', ['p2_19c'], 'This was an avalanche.', at='avalanche', type=.8, s=84, post=.8),
 P('mexico', ['p2_20'], 'mexico', 'Mexico, Brazil, Korea', 'All bigger than the United States, Willard said', lab='Mexico', zoom=[1.03, 1.11]),
 N('m15', ['p2_21'], 'one and a half', to=1.5, dec=1, unit='M', s=290, cap='Playing at the same time', sub='Start of September 2020 · Innersloth'),
 N('m38', ['p2_22'], '3.8', to=3.8, dec=1, unit='M', s=290, cap='Playing at once, over one weekend', sub='Innersloth, via TheGamer, 29 September 2020', **{'from': 1.5}),
 B('m100', ['p2_23'], post=.6, cues={'hund': 'One hundred', 'sixty': 'And sixty'},
   els=[Z('znum', to=100, unit='M', at=['hund', -.15], s=290, cap='Downloads', out=['sixty', -.2]), Z('znum', to=60, unit='M', at=['sixty', .05], s=290, cap='Playing every day', sub='Forest Willard, September 2020', **{'from': 0})]),
 Q('three', ['p2_24'], '60 million players a day.\n[[A team of three.]]', at=.15, textAt=.2, s=92, post=1.2),
]
P3 = [
 CH(3, 'The Sequel', 'Fix the ship, or build a [[new one]]?'),
 F('inside', ['p3_01'], 'b_impostor_kills', 4, pre=.4, enter='fade'),
 B('code', ['p3_02'], post=.5, flat=True, cues={'code': 'Its code', 'out': 'outdated'},
   els=[vid('b_orange_on_airship', 0, 0, label='Made for a few friends in one room', labAt=.4, out=['code', -.1]),
        zc('future_cancel', ['code', -.1], marks=[('code', ['out', -.25])], w=1780, top=164, crop=128, cap='innersloth.com, 23 September 2020')]),
 D('aug20', ['p3_03'], 'Among Us [[2]]', top='Announced, August 2020', at='announced', s=170),
 F('again', ['p3_04'], 'b_p_roll_squig', 12, 'Start again, with new code', lab='Start again'),
 F('crowd', ['p3_05'], 'b_wheatley_on_airship', 5, 'Tens of millions were already playing', lab='tens of'),
 K('question', ['p3_06'], 'future_cancel', [('q', 'When do we stop')], 'innersloth.com, 23 September 2020', w=1780, top=56, crop=128, post=.6),
 D('sep23', ['p3_07'], '23 September [[2020]]', top='One month later', at='23rd', s=140),
 K('cancel', ['p3_08'], 'future_cancel', [('cancel', 'We have decided')], 'innersloth.com, 23 September 2020', w=1780, top=272, crop=128, push=1.06, post=.7),
 K('gdcancel', ['p3_09'], 'gd_cancel', capline='Game Developer, 24 September 2020', w=1600, top=30, crop=228),
 K('hard', ['p3_10'], 'future_cancel', [('hard', 'probably the more')], 'innersloth.com, 23 September 2020', w=1780, top=380, crop=128),
 B('promises', ['p3_11'], post=.6, cues={'a': 'Better servers', 'b': 'Colorblind', 'c': 'A friends', 'd': 'A new map'},
   els=[Z('zlist', at=.15, title='Promised on 23 September 2020', w=900, items=[{'text': 'Better servers', 'at': ['a', -.05]}, {'text': 'Colorblind support', 'at': ['b', -.05]}, {'text': 'Friends and accounts', 'at': ['c', -.05]}, {'text': 'A new map', 'at': ['d', -.05]}])]),
 K('servers', ['p3_12'], 'future_servers', [('srv', 'taking up all')], 'innersloth.com, 23 September 2020', w=1700, top=44, crop=205, push=1.06, post=.7),
 Q('oneprog', ['p3_13'], 'One programmer.\n[[60 million]] players a day.', at=.15, s=96, post=1.3),
]
P4 = [
 CH(4, 'Everyone', 'How big can a [[small game]] get?'),
 P('capitol', ['p4_01'], 'capitol', '20 October 2020', 'A member of Congress goes live on Twitch', lab='a member', pre=.4, enter='fade', zoom=[1.03, 1.11]),
 B('aoc', ['p4_02'], post=.5, cues={'aoc': 'Alexandria', 'who': 'who wanted'},
   els=[Z('zwho', photo='p_aoc', name='Alexandria\nOcasio-Cortez', role='US Representative · official portrait', at=['aoc', -.3], pos='50% 20%', s=70,
          quote='“Anyone want to play Among Us with me on Twitch to get out the vote?”', quoteAt=['who', -.2], qs=40, tw=820)]),
 K('verge', ['p4_03'], 'verge_aoc', capline='The Verge, 20 October 2020', w=1600, crop=268, post=.7),
 P('omar', ['p4_03b'], 'k_talk', 'Joined by Ilhan Omar and some of Twitch’s biggest streamers', lab='joined', ls=50, b=.85, sat=1.0, vig=.5),
 P('firstround', ['p4_03c'], 'kill1', 'First round: [[Impostor]]', 'She and a partner took out about half the field', lab='Impostor', b=.95, sat=1.0, vig=.45),
 D('nine', ['p4_04'], 'January [[2020]]', top='Nine months earlier', sub='The game is declared finished', at=.2, s=140),
 K('hackhead', ['p4_05'], 'eng_hack', capline='Engadget, 23 October 2020', w=1600, crop=305, post=.6),
 F('spam', ['p4_06'], 'b_kill_in_o2', 37.4, 'Spam in every chat', 'From a hacker using the name Eris Loris', lab='spam'),
 N('five', ['p4_07'], 'around five', to=5, unit='M', s=300, cap='By the hacker’s own claim', sub='players reached, across 1.5 million games'),
 Q('superduper', ['p4_08'], '“[[super duper]] aware”', 'Innersloth on the attack · via Engadget, 23 October 2020', at='super duper', s=120),
 P('night', ['p4_09'], 'servers', 'An emergency server update', 'Pushed out in the middle of the night', lab='emergency', zoom=[1.03, 1.11], b=.8),
 F('private', ['p4_10'], 'b_orange_on_airship', 1.5, 'For now: private games with friends', lab='private'),
 Q('scale', ['p4_11'], 'Every problem now arrived\nat the scale of [[millions]].', at='Every problem', s=84, post=.7),
 P('yt', ['p4_12'], 'youtube_hq', '4 billion views on YouTube', 'By October 2020 · Innersloth', lab='four billion', zoom=[1.03, 1.11]),
 K('mau', ['p4_13', 'p4_14'], 'kit_500', [('mau', 'Almost 500'), ('tw', '1.22 billion'), ('tw2', ['m1', .5])], 'innersloth.com, Among Us press kit', w=1700, top=48, crop=190, push=1.06, post=.6),
 B('awards', ['p4_15'], post=.5, cues={'tga': 'The Game Awards', 'a': 'Best Multiplayer', 'b': 'Best Mobile'},
   els=[Z('zlist', at=['tga', -.3], title='The Game Awards, December 2020', w=1000, s=50, items=[{'text': 'Best Multiplayer Game', 'note': 'Among Us', 'at': ['a', -.05]}, {'text': 'Best Mobile Game', 'note': 'Among Us', 'at': ['b', -.05]}])]),
 B('beat', ['p4_16'], post=.6, cues={'a': 'Call of Duty', 'b': 'Valorant', 'c': 'Animal Crossing', 'd': 'Fall Guys'},
   els=[Z('zlist', at=.1, title='Also nominated for Best Multiplayer', w=900, items=[{'text': 'Call of Duty: Warzone', 'at': ['a', -.05]}, {'text': 'Valorant', 'at': ['b', -.05]}, {'text': 'Animal Crossing: New Horizons', 'at': ['c', -.05]}, {'text': 'Fall Guys', 'at': ['d', -.05]}])]),
 F('airship', ['p4_17'], 't_airship_trailer', 15.5, 'The Airship', 'Promised for early 2021', lab='The Airship', post=.5),
 F('tired', ['p4_18'], 'b_toast_hat', 3, 'A handful of very tired people', lab='handful', post=1.2),
]
P5 = [
 CH(5, 'The Cost', 'What does it cost to [[go viral]]?'),
 K('gdcost', ['p5_01'], 'gd_cost', capline='Game Developer, 18 June 2021', w=1640, top=30, crop=228, pre=.4, enter='fade', post=.6),
 B('pressure', ['p5_02'], post=.8, cues={'q': 'The pressure'},
   els=[Z('zwho', name='Amy Liu', role='Artist · ' + PAD, at=.2, photo='p_liu', pos='50% 30%', pw=440, ph=440, quote='“The pressure to get things done quickly was really high.”', quoteAt=['q', -.1], qs=50, tw=1100)]),
 B('consoles', ['p5_03'], post=.45, flat=True, cues={'x': 'Xbox', 'p': 'PlayStation'},
   els=[ph('xbox', 0, label='September to December 2020', sub='Talks with Xbox', labAt=.4, zoom=[1.03, 1.1], out=['p', -.1]), ph('playstation', ['p', -.2], label='and PlayStation', zoom=[1.03, 1.1])]),
 B('three', ['p5_04'], post=.6, cues={'half': 'half a year', 'three': 'three months'},
   els=[Z('ztask', at=.15, top='A console version usually takes six to twelve months', title='The plan: [[three]]', n=12, w=1320, fills=[['three', 0], ['three', .12], ['three', .24]], left='Start', right='12 months')]),
 Q('burnt', ['p5_05'], '“I definitely [[burnt out]].”', 'Amy Liu', at=.1, s=110, post=.8),
 F('alone', ['p5_06'], 'b_loaf_hat', 6, 'The holidays, alone', '“That was definitely the hardest time.”', lab='holidays alone', post=.6),
 B('marcus', ['p5_07'], post=.5, cues={'m': 'Marcus', 'q': 'Every little'},
   els=[Z('zwho', name='Marcus Bromander', role='Co-founder, artist and designer', at=['m', -.3], quote='“Every little thing we do is gonna get looked at and criticized.”', quoteAt=['q', -.1], qs=50, tw=1150, photo='p_bromander', pos='50% 20%')]),
 Q('font', ['p5_08'], '“Bring back the old font!”', 'Players, as Bromander remembered it', at='People demanded', s=96),
 D('early21', ['p5_09'], 'Early [[2021]]', top='The comments', at=.2, s=150),
 Q('done', ['p5_10'], '“I don’t even want to work on this anymore. [[I’m done.]]”', 'Marcus Bromander · ' + PAD, at=.1, typ=2.4, s=80, w=1300, post=1.0),
 F('stayed', ['p5_11'], 'b_p_roll_doggy', 20, 'He stayed. So did the others.', lab=.2, post=.6),
 P('switch', ['p5_12'], 'switch', 'Nintendo Switch', 'Done in three months, with PlayEveryWare', lab='three months', fit='contain', back='#ffffff', zoom=[1.0, 1.05], b=.92),
 B('late', ['p5_13'], post=.5, cues={'jan': 'January', 'feb': 'February'},
   els=[Z('ztask', at=.15, top='The Airship, promised for early 2021', title='Not in January. [[Not in February.]]', s=84, n=3, w=1100, fills=[], left='January', right='March')]),
 D('mar18', ['p5_14'], '18 March [[2021]]', top='Innersloth explains, in public', at='18th', s=140),
 B('why', ['p5_15', 'p5_16', 'p5_17'], post=.5, gaps=[.3, .3], cues={'a': 'many devices', 'b': 'Servers went down', 'c': 'Hackers', 'd': 'Hiring', 'e': 'lawyers'},
   els=[Z('zlist', at=.15, title='Why the map took so long', w=1000, items=[{'text': 'Every device at once', 'at': ['a', -.1]}, {'text': 'Servers going down', 'at': ['b', -.05]}, {'text': 'Hackers', 'at': ['c', -.05]}, {'text': 'Hiring', 'at': ['d', -.05]}, {'text': 'Lawyers, and fake merchandise', 'at': ['e', -.05]}])]),
 K('accounts', ['p5_17b'], 'air_mod', [('prio', 'safety')], 'innersloth.com, 18 March 2021', w=1700, top=58, crop=294, post=.5),
 Q('modsys', ['p5_17c'], 'A proper moderation system is\n[[extremely difficult and time consuming]].', at=.15, top='Innersloth, 18 March 2021 (paraphrased)', s=74),
 K('meetings', ['p5_18'], 'air_meet', [('meet', 'So. Many.')], 'innersloth.com, 18 March 2021', w=1500, top=44, crop=96, push=1.08, post=.8),
 N('fivep', ['p5_19'], 'five people', text='[[5]]', s=320, cap='The team, March 2021', sub='No proper winter holiday'),
 K('abittired', ['p5_20'], 'air_tired', [('tired', 'a bit tired')], 'innersloth.com, 18 March 2021', w=1700, top=58, crop=294, post=.8),
 F('mar31', ['p5_21'], 't_airship_trailer', 30, '31 March 2021', 'The Airship: the biggest map the game had ever had', lab='31st', post=.6),
 E('changed', ['p5_22'], 'Something else had changed.', at=.1, type=.9, s=76, post=1.2),
]

P6 = [
 CH(6, 'The Drop', 'Where did [[everyone]] go?'),
 N('peak', ['p6_01'], '438,524', pre=.4, enter='fade', to=438524, s=230, cap='Peak players on Steam, September 2020', sub='SteamCharts'),
 N('jan21', ['p6_02'], '42,000', to=42007, s=260, cap='Average players on Steam, January 2021', sub='SteamCharts'),
 N('jun21', ['p6_03'], 'under 10,000', to=9608, s=260, cap='Average players on Steam, June 2021', bar={'frac': .054, 'label': 'June 2021', 'rest': 'October 2020 average: 176,454', 'w': 1100}, **{'from': 42007}),
 Q('nine', ['p6_04'], 'On Steam, more than [[9 in 10]] players were gone.', at='more than nine', top='Steam only. Innersloth has not published mobile numbers.', s=80, post=.6),
 F('left', ['p6_05'], 'b_p_roll_squig', 62, 'Gone almost as fast as they came', lab='left almost'),
 P('shape', ['p6_06'], 'cosplay1', 'It had become a [[shape]]', 'A fan costume at Pyrkon, 2022', lab='a shape', pos='50% 30%', zoom=[1.03, 1.1], post=.6),
 K('fake', ['p6_07'], 'air_fake', [('fake', 'merchandise')], 'innersloth.com, 18 March 2021', w=1700, top=58, crop=348),
 P('nugget', ['p6_08'], 'nuggets', 'A McDonald’s chicken nugget', 'Not the one that was sold', lab='chicken nugget', fit='contain', back='#ffffff', zoom=[1.0, 1.05], b=.9),
 B('sold', ['p6_09'], post=.7, cues={'bids': '184 bids', 'sold': 'it sold'},
   els=[zc('pcg_nug', 0, w=1500, top=60, crop=380, cap='PC Gamer, 4 June 2021', out=['sold', -.3]), Z('znum', to=99997, pre='$', at=['sold', -.1], s=250, cap='After 184 bids on eBay', sub='4 June 2021')]),
 P('heads', ['p6_10'], 'cosplay2', 'Fewer players. Still everywhere.', 'GalaxyCon Richmond, 2023', lab='keep its place', pos='50% 25%', zoom=[1.03, 1.1]),
 P('epic', ['p6_11'], 'epic_hq', 'A much bigger company noticed', 'Epic Games', lab='bigger company', zoom=[1.03, 1.11], post=1.2),
]
P7 = [
 CH(7, 'The Impostor', 'Who is the [[Impostor]] now?'),
 P('fortnite', ['p7_01'], 'fortnite_e3', '17 August 2021', 'Fortnite adds a mode called Impostors · photo: Fortnite at E3 2018', lab='Fortnite', pre=.4, enter='fade', zoom=[1.03, 1.11]),
 K('pcgfn', ['p7_02'], 'pcg_fn', capline='PC Gamer, 17 August 2021', w=1500, top=60, crop=380, post=.5),
 B('tran', ['p7_03'], post=.6, cues={'q': 'really, really'},
   els=[Z('zwho', photo='p_tran', name='Victoria Tran', role='Community director, Innersloth', at=.1, pos='78% 30%', note='Photo: GDC 2026', quote='“It would’ve been really, really cool to collab.”', quoteAt=['q', -.6], qs=48, tw=820)]),
 Q('trying', ['p7_04'], '“…been [[actively trying]] to collab with them.”', 'Marcus Bromander, on Twitter, August 2021', at='actively', s=80, w=1300),
 Q('patent', ['p7_05'], '“We didn’t patent the Among Us mechanics. I don’t think that leads to a healthy game industry.”', 'Marcus Bromander, August 2021', at='We didn', typ=3.4, s=70, w=1400),
 Q('tenpct', ['p7_06'], '“Is it really that hard to put [[10% more effort]] into putting your own spin on it though?”', 'Marcus Bromander, August 2021', at=.1, typ=2.8, s=70, w=1400, post=.7),
 Q('tiny', ['p7_07'], '“…just another fun reminder of how [[tiny]] we all really are.”', 'Adriel Wallick, Innersloth, 17 August 2021', at='a reminder', s=74, w=1300),
 P('mafia', ['p7_08'], 'meeting', 'It came from Mafia, a party game nobody owns', lab='Mafia', b=.9, sat=1.0, vig=.45, zoom=[1.02, 1.09]),
 E('credit', ['p7_09'], 'Credit.', at='Credit', type=.4, s=120, post=.9),
 B('patch', ['p7_10'], post=.6, cues={'oct': '12th of October', 'insp': 'the game mode'},
   els=[zc('gr_fn', ['oct', -.4], w=1500, top=50, crop=378, cap='GamesRadar, 12 October 2021', out=['insp', -.3]),
        Z('zwords', text='“the game mode inspired by [[Among Us from Innersloth]]”', at=['insp', -.1], s=72, w=1300, by='Fortnite patch notes, v18.20 · 12 October 2021')]),
 Q('epicsaid', ['p7_11'], '“We never got to talk about how you inspired us.”', 'Epic Games, to Innersloth, 12 October 2021', at='We never', typ=2.2, s=76, w=1300, post=.7),
 K('collab', ['p7_12'], 'fn22', capline='innersloth.com, 9 June 2022', w=1500, post=.5),
 D('back25', ['p7_13'], '[[2025]]', top='Back in the Fortnite shop, by popular demand', at='came back', s=200, post=1.2),
]
P8 = [
 CH(8, 'More', 'What do you add to a [[finished game]]?'),
 F('building', ['p8_01'], 'b_pineapple_jelly', 3, 'It kept building the first game', lab='kept building', pre=.4, enter='fade'),
 B('fifteen', ['p8_02'], post=.5, flat=True, cues={'lob': 'Lobbies'},
   els=[zc('bday3', .1, w=1400, cap='innersloth.com, June 2021', out=['lob', -.1]), vid('t_15playertrailer_e3', ['lob', -.1], 7.6, label='15 players, six new colors', labAt=['lob', .2])]),
 B('roles', ['p8_03'], post=.5, flat=True, cues={'r': 'Roles', 's': 'A Scientist', 'e': 'an Engineer', 'g': 'a Guardian', 'sh': 'a Shapeshifter'},
   els=[ph('k_roles', 0, label='November 2021: roles', labAt=['r', -.1], b=1.0, sat=1.0, vig=.4, out=['s', -.05]), ph('k_scientist', ['s', -.1], label='Scientist', b=1.0, sat=1.0, vig=.4, out=['e', -.05]),
        ph('k_engineer', ['e', -.1], label='Engineer', b=1.0, sat=1.0, vig=.4, out=['g', -.05]), ph('k_guardian', ['g', -.1], label='Guardian Angel', b=1.0, sat=1.0, vig=.4, out=['sh', -.3]),
        ph('k_shapeshifter', ['sh', -.3], label='Shapeshifter', b=1.0, sat=1.0, vig=.4, fit='contain', back='#07080f')]),
 B('xbox', ['p8_04'], post=.5, flat=True, cues={'arr': 'arrived', 'year': 'A year later'},
   els=[zc('consoles', .1, w=1400, cap='innersloth.com, 14 December 2021', out=['year', -.1]), vid('t_playstationannouncement', ['year', -.1], 4, label='A year after the three-month plan', labAt=['year', .2])]),
 D('friends', ['p8_05'], 'March [[2022]]', top='A friends list', sub='Promised in September 2020', at=.2, s=150),
 P('vr', ['p8_06'], 'quest2', 'Among Us VR', '10 November 2022 · made with Schell Games', lab='Among Us VR', zoom=[1.02, 1.08]),
 N('vrprice', ['p8_06b'], '9 dollars', text='$[[9.99]]', s=280, cap='Among Us VR, at launch'),
 N('vr1m', ['p8_07'], 'more than a million', to=1, unit='M', s=320, cap='Among Us VR', sub='copies sold in under ten weeks · Innersloth, January 2023', **{'from': 0}),
 B('hns', ['p8_08'], post=.5, flat=True, cues={'h': 'Hide and Seek'},
   els=[zc('hns', .1, w=1400, cap='innersloth.com, 9 December 2022', out=['h', -.2]), ph('k_hns', ['h', -.2], label='An idea from the community', b=1.0, sat=1.0, vig=.4)]),
 F('fungle', ['p8_09'], 't_the_fungle_launch', 22, 'The Fungle', '24 October 2023 · the fifth map', lab='The Fungle'),
 B('cross', ['p8_10'], post=.5, cues={'a': 'Halo', 'b': 'Scream', 'c': 'Ratchet', 'd': 'Ace Attorney', 'e': 'Stardew'},
   els=[Z('zlist', at=.15, title='Turning up inside Among Us', w=900, items=[{'text': 'Halo', 'note': '2022', 'at': ['a', -.05]}, {'text': 'Scream', 'note': '2022', 'at': ['b', -.05]}, {'text': 'Ratchet & Clank', 'note': '2022', 'at': ['c', -.05]}, {'text': 'Ace Attorney', 'note': '2024', 'at': ['d', -.05]}, {'text': 'Stardew Valley', 'note': '2025', 'at': ['e', -.05]}])]),
 P('wanted', ['p8_11'], 'k_cosmetics', 'Now others wanted in', lab='others wanted', b=.95, sat=1.0, vig=.45),
 F('no2020', ['p8_12'], 'b_eggy_bacon_face', 0, 'None of it brought back 2020', lab=.2, post=.6),
 P('team', ['p8_13'], 'k_team', 'No longer three people in trouble', 'Team portraits from Innersloth’s press kit', lab='no longer', b=.95, sat=1.0, vig=.45, zoom=[1.02, 1.1], post=1.3),
]
P9 = [
 CH(9, 'Independent', 'What do you do with a [[miracle]]?'),
 K('noinv', ['p9_01'], 'outer', [('ind', 'No investors')], 'innersloth.com, 8 June 2024', w=1700, top=58, crop=250, push=1.06, pre=.4, enter='fade', post=.6),
 Q('outersloth', ['p9_02'], '[[Outersloth]]', at='called Outersloth', top='A fund for other small studios, June 2024', s=170),
 K('deals', ['p9_03'], 'outer', [('less', 'the ones it would')], 'innersloth.com, 8 June 2024', w=1700, top=1326, crop=172, push=1.05),
 N('funded', ['p9_04'], 'twenty-four', to=24, s=320, cap='Games funded by Outersloth', sub='From 8 in June 2024 to 24 by March 2026', **{'from': 8}),
 K('rate', ['p9_04b'], 'outer1', [('rate', 'one pitch')], 'innersloth.com, June 2025', w=1700, top=58, crop=132, push=1.05),
 K('salaries', ['p9_04c'], 'outer_sal', [('sal', 'salaries')], 'innersloth.com, June 2025', w=1700, top=58, crop=240, push=1.05, post=.6),
 D('au3d', ['p9_05'], 'May [[2025]]', top='Among Us 3D', sub='A first-person version, on PC', at='In May', s=150),
 Q('noupd', ['p9_06'], '“At this time [[no new updates]] are planned.”', 'Innersloth on Among Us 3D, 19 November 2026', at='no new updates', s=80, w=1300),
 P('paramount', ['p9_07'], 'paramount', '5 June 2026', 'The Among Us animated series arrives on Paramount+', lab='animated series', zoom=[1.03, 1.11]),
 K('cast', ['p9_08', 'p9_08b'], 'show', [('cbs', 'CBS Studios')], 'innersloth.com, 5 June 2026', w=1700, top=360, crop=232, push=1.05, gaps=[.35]),
 K('guessed', ['p9_09'], 'show', [('who', 'Who would')], 'innersloth.com, 5 June 2026', w=1700, top=1475, crop=125, push=1.07, post=.7),
 B('onguard', ['p9_10'], post=.5, cues={'eight': 'turned eight', 'game': 'Among Us Story', 'single': 'Single player'},
   els=[Z('zdate', top='Among Us turns eight', text='June [[2026]]', at=['eight', -.4], s=150, out=['game', -.3]),
        Z('zwords', text='Among Us Story:\n[[On Guard]]', at=['game', -.15], s=110, top='A new game', by='Single player. A murder mystery in the same universe.', byAt=['single', -.1])]),
 B('feb17', ['p9_11'], post=.5, cues={'due': 'It is due', 'k': '100,000'},
   els=[zc('onguard', .1, w=1400, cap='innersloth.com, 8 October 2026', out=['k', -.5]), zc('w100k', ['k', -.4], marks=[('k', ['k', -.05])], w=1700, top=58, crop=132, cap='innersloth.com, 13 November 2026')]),
 N('now', ['p9_12'], 'about five thousand', to=4921, s=300, cap='Average players on Steam, last 30 days', sub='SteamCharts, 26 November 2026'),
 B('ratio', ['p9_13'], post=.6, cues={'a': 'one ninetieth', 'b': 'eight times'},
   els=[Z('znum', text='[[1]]/90', at=['a', -.2], s=280, cap='of its peak', out=['b', -.3]), Z('znum', text='[[8]]×', at=['b', -.1], s=300, cap='what it had in June 2020', sub='616 then, 4,921 now · SteamCharts')]),
 K('orig', ['p9_14'], 'orig', [('mafia', 'the rules of the game')], 'innersloth.com, 15 June 2025', w=1700, top=58, crop=190, push=1.05),
 B('rules', ['p9_15'], post=.6, flat=True, cues={'j': 'Jacks', 'k': 'If you are killed', 'r': 'ragdoll'},
   els=[ph('jacks2', 0, label='Jacks are the Impostors', labAt=['j', -.1], zoom=[1.03, 1.1], out=['k', -.15]), zc('orig', ['k', -.15], marks=[('rag', ['r', -.6])], w=1700, top=2378, crop=176, push=1.06, cap='innersloth.com, 15 June 2025')]),
 D('mar21', ['p9_16'], 'March [[2021]]', top='“We weren’t able to take a proper winter holiday.”', at='In March', s=150),
 K('holiday', ['p9_17'], 'wrap25', [('hol', 'will be on winter')], 'innersloth.com, 12 December 2025', w=1700, top=58, crop=240, push=1.06, post=.8),
 P('ending', ['p9_18'], 'p_tran_willard1', 'That may be the real ending', 'Victoria Tran and Forest Willard of Innersloth, GDC 2026', lab=.2, pos='50% 30%', zoom=[1.02, 1.09], post=.8),
 B('recap', ['p9_19'], post=.6, flat=True, cues={'two': 'For two years', 'then': 'Then, in', 'half': 'almost half'},
   els=[vid('b_p_roll_robot', 0, 30, label='Three people. One room.', labAt=.3, out=['two', -.1]),
        Z('ztask', at=['two', -.1], top='June 2018 to June 2020', title='Two years. [[Almost nobody.]]', s=84, n=24, w=1320, fills=[], left='2018', right='2020', out=['then', -.1]),
        Z('znum', to=500, unit='M', at=['half', -.2], s=300, cap='November 2020', sub='almost half a billion players in a month')]),
 P('kept', ['p9_20'], 'p_tran_willard2', 'They kept the game. They kept the company.', 'GDC 2026', lab='They kept the game', pos='50% 30%', zoom=[1.02, 1.09]),
 F('online', ['p9_21'], 'b_mira_walking_b_roll', 20, 'Among Us is still online', lab=.3, post=.8),
 B('cta', ['p9_22'], post=3.2, cues={'sub': 'Subscribe', 'tell': 'tell us'}, bg=BG('k_polus', b=.3, zoom=[1.08, 1.0], what='Among Us'),
   els=[Z('zveil', o=.35, at=0, d=.01), Z('zwords', text='Subscribe to [[TropicGames]]', at=['sub', -.3], s=110, top='The Entire Story of Among Us', by='Which game’s story should we tell next?', byAt=['tell', -.1])]),
]

# ---- 26 Nov, Gio after the previews: "more SPECIFIC animations TO the company itself... I'm just seeing the usual layouts". The plain lists, numbers and
# quote cards below are swapped for animations only this game has (rm/src/amd.jsx): the wires task, the download task, the keypad, the card reader,
# the meeting vote, ejected players, the sabotage alert, the meeting chat, the fuel can, and the task bar draining.
def swap(part, name, new, drop=()):
    i = next(k for k, sc in enumerate(part) if sc['name'] == name); part[i:i + 1] = new if isinstance(new, list) else [new]
    for d in drop: part[:] = [sc for sc in part if sc['name'] != d]
swap(P2, 'chain', B('chain', ['p2_07', 'p2_08'], post=.8, gaps=[.4], cues={'sale': 'Steam sale', 'deal': 'daily deal', 'rec': 'A recommendation', 'str': 'A stream'},
   els=[Z('zwires', at=.2, top='The chain, as Forest Willard worked it out', items=[{'text': 'A daily deal on Steam', 'at': ['deal', .1]}, {'text': 'A Steam sale', 'at': ['sale', .1]}, {'text': 'Pluto, at Twitch', 'at': ['rec', .25]}, {'text': 'Sodapoppin goes live', 'at': ['str', .25]}])]))
swap(P2, 'aug', B('downloads', ['p2_16', 'p2_17'], post=.8, gaps=[.5], cues={'a': '18.4', 'b': '41.9'},
   els=[Z('zdata', at=.15, to=18.4, dec=1, unit='M', runAt=['a', -.5], cap='Mobile downloads, August 2020', to2=41.9, at2=['b', -.3], cap2='Mobile downloads, September 2020', sub='Sensor Tower', left='App stores', right='Phones')]), drop=('sep',))
swap(P3, 'aug20', B('aug20', ['p3_03'], post=.7, cues={'ann': 'announced'},
   els=[Z('zkeypad', at=.15, top='Announced, August 2020', text='AMONG US 2', typeAt=['ann', .2], type=1.1, sub='A sequel, on new code')]))
swap(P3, 'gdcancel', B('cancelled', ['p3_09'], post=.8,
   els=[Z('zkeypad', at=.1, top='23 September 2020', text='AMONG US 2', typed=True, cancelAt=.7, dead='Cancelled. Everything goes into the first game.')]))
swap(P4, 'five', B('five', ['p4_07'], post=.7, flat=True, cues={'n': 'around five'},
   els=[Z('zalert', at=0, banner='SABOTAGE', to=5, unit='M', numAt=['n', -.2], cap='By the hacker’s own claim', sub='players reached, across 1.5 million games')]))
swap(P4, 'private', B('private', ['p4_10'], post=.7, cues={'hold': 'did not hold', 'priv': 'private games'},
   els=[Z('zswipe', at=.1, top='The emergency update', idle='UPDATING SERVERS', msgs=[{'text': 'DID NOT HOLD. TRY AGAIN.', 'at': ['hold', .5], 'ok': False}], sub='For now: [[private games]] with friends', subAt=['priv', -.1])]))
swap(P4, 'beat', B('beat', ['p4_16'], post=.9, cues={'a': 'Call of Duty', 'b': 'Valorant', 'c': 'Animal Crossing', 'd': 'Fall Guys'},
   els=[Z('zvote', at=.1, top='Best Multiplayer Game · The Game Awards 2020', voteAt=['d', .7], votes=8, sub='Winner: [[Among Us]]',
          rows=[{'text': 'Among Us', 'at': .2, 'win': True}, {'text': 'Call of Duty: Warzone', 'at': ['a', -.05]}, {'text': 'Valorant', 'at': ['b', -.05]}, {'text': 'Animal Crossing: New Horizons', 'at': ['c', -.05]}, {'text': 'Fall Guys', 'at': ['d', -.05]}])]))
swap(P5, 'why', B('why', ['p5_15', 'p5_16', 'p5_17'], post=.6, gaps=[.3, .3], cues={'a': 'many devices', 'b': 'Servers went down', 'c': 'Hackers', 'd': 'Hiring', 'e': 'lawyers'},
   els=[Z('zwires', at=.15, top='Why the map took so long · Innersloth, 18 March 2021', s=38, w=1540, items=[{'text': 'Every device at once', 'at': ['a', .2]}, {'text': 'Servers going down', 'at': ['b', .3]}, {'text': 'Hackers', 'at': ['c', .3]}, {'text': 'Hiring', 'at': ['d', .3]}, {'text': 'Lawyers and fake merch', 'at': ['e', .4]}])]))
swap(P6, 'peak', B('drain', ['p6_01', 'p6_02', 'p6_03'], pre=.4, enter='fade', post=.9, gaps=[.45, .45], cues={'pk': '438,524', 'jan': 'In January', 'jun': 'By June'},
   els=[Z('ztask', at=.15, n=20, w=1360, s=150, title='438,524', top2='Peak players on Steam, September 2020', fills=[0] * 20, drains=[None, ['jun', .5]] + [['jan', .5 + .02 * i] for i in range(18)],
          vals=[{'at': 0, 'text': '438,524', 'top': 'Peak players on Steam, September 2020'}, {'at': ['jan', .5], 'text': '42,007', 'top': 'Average players on Steam, January 2021'}, {'at': ['jun', .5], 'text': '[[9,608]]', 'top': 'Average players on Steam, June 2021'}],
          left='SteamCharts', right='')]), drop=('jan21', 'jun21'))
swap(P6, 'nine', B('nine', ['p6_04'], post=.8, flat=True, cues={'go': 'more than nine'},
   els=[Z('zten', at=0, top='Steam only. Innersloth has not published its mobile numbers.', goAt=['go', -.2], text='On Steam, more than [[9 in 10]] were gone')]))
swap(P7, 'trying', B('thread', ['p7_04', 'p7_05', 'p7_06', 'p7_07'], post=.9, gaps=[.4, .35, .4], cues={'a': 'actively', 'b': 'We didn', 'c': 'Is it really', 'd': 'a reminder'},
   els=[Z('zchat', at=.1, top='Innersloth developers on Twitter, 17 and 18 August 2021', s=36, w=1560, msgs=[
          {'who': 'Marcus Bromander', 'col': 0, 'at': ['a', -.4], 'text': '“…been actively trying to collab with them.”'},
          {'who': 'Marcus Bromander', 'col': 0, 'at': ['b', -.1], 'text': '“We didn’t patent the Among Us mechanics. I don’t think that leads to a healthy game industry.”'},
          {'who': 'Marcus Bromander', 'col': 0, 'at': ['c', -.1], 'text': '“Is it really that hard to put 10% more effort into putting your own spin on it though?”'},
          {'who': 'Adriel Wallick', 'col': 3, 'at': ['d', -.6], 'text': '“…just another fun reminder of how tiny we all really are.”'}])]), drop=('patent', 'tenpct', 'tiny'))
swap(P9, 'funded', B('funded', ['p9_04'], post=.8, cues={'e': 'eight games', 'n': 'twenty-four'},
   els=[Z('zfuel', at=.15, to=24, max=26, runAt=['n', -.6], dur=1.2, cap='Games funded by Outersloth', sub='8 in June 2024\n24 by March 2026', **{'from': 8})]))
swap(P8, 'friends', B('friends', ['p8_05'], post=.8, cues={'f': 'A friends list', 'p': 'one of the promises'},
   els=[Z('zvote', at=.1, top='The promises of 23 September 2020', voteAt=['f', .2], votes=1, w=1180,
          rows=[{'text': 'Better servers', 'at': .2}, {'text': 'Colorblind support', 'at': .3}, {'text': 'A new map', 'at': .4, 'note': 'The Airship, March 2021'}, {'text': 'Friends and accounts', 'at': .5, 'win': True, 'note': 'March 2022'}])]))
for sc in P7:
    if sc['name'] == 'tran': sc['props']['els'][0]['pos'] = '92% 30%'
PARTS_REST = {2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
