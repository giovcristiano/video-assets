"""The Entire Story of Fortnite: scene specs.   H1_VOICE=vincent python3 h1/build.py 1 2 3 4 5 6 7 8 9
Part 1 = cold open + chapter 1, parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: free-licence photographs (h1/photos.json), type, and the film's own devices (rm/src/fnw.jsx): the island map, the storm, the bus, the lobby,
the battle pass, the item shop, built walls, the in-match screen. No character or skin is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
def P(src, at=0, label=None, sub=None, **kw):
    """a real photograph, full frame, if it is installed; otherwise nothing (the scene's device carries the beat)"""
    kw.setdefault('zoom', [1.03, 1.1]); kw.setdefault('b', .95); kw.setdefault('sat', 1.0); kw.setdefault('vig', .35)
    return [ph(src, at, label=label, sub=sub, **kw)] if have(src) else []
def bgp(src, alt='sky'): return src if have(src) else alt
def HOLD(name, src, label, sub=None, hold=4.2, **kw):
    """a breath: one real photograph, full frame, no narration"""
    return B(name, [], hold=hold, post=.3, flat=True, els=P(src, 0, label=label, sub=sub, labAt=.5, **kw)) if have(src) else None
PAD = .4            # air added after every scene, and 8.2 s chapter cards: the film is counted to 20 minutes
YEARS = lambda upto: [x for x in [{'label': '1991', 'sub': 'Potomac, Maryland'}, {'label': '1998', 'sub': 'Unreal'}, {'label': '1999', 'sub': 'Cary, North Carolina'}, {'label': '2011', 'sub': 'A game jam', 'hot': True}] if int(x['label']) <= upto]
COLD = [
 B('night', ['co01'], pre=.9, post=.6, enter='fade', flat=True, cues={'n': '15.3 million', 'same': 'at the same'},
   els=[Z('fn_event', at=0, mode='stage', top='1 December 2020', to=15.3, dec=1, unit='M', runAt=['n', -.3], dur=1.6, s=300, hy=170, sub='people inside one video game at the same moment', subAt=['same', -.4])]),
 B('once', ['co02'], post=.7, flat=True, cues={'once': 'happen once'},
   els=[Z('fn_event', at=0, mode='rocket', goAt=['once', -.2], top='Live', text='One time only', bigAt=['once', 1.9], s=130, hy=470, sub='Never shown again', subAt=['once', 2.6])]),
 B('bythen', ['co03'], post=.7, flat=True, cues={'reg': '350 million', 'nine': 'nine billion'},
   els=[Z('fn_hud', at=0, bg=bgp('e3booth'), b=.42, top='By then', hy=150, credit='Fortnite at E3 2018 · Sergey Galyonkin · CC BY-SA 2.0' if have('e3booth') else None,
          mats=[{'k': 'wood', 'to': 350, 'unit': 'M+', 'at': ['reg', -.3], 'label': 'Registered players', 's': 150, 'is': 130}, {'k': 'metal', 'pre': '$', 'to': 9, 'unit': 'B+', 'at': ['nine', -.3], 'label': 'Brought in', 's': 150, 'is': 130}])]),
 B('built', ['co04'], post=.7, flat=True, cues={'two': 'two months', 'six': 'almost six'},
   els=[Z('fn_bars', at=0, top='How long each took to build', title='Two months. Six years.', rows=[{'label': 'The mode they were all playing', 'text': 'About 2 months', 'v': .03, 'at': ['two', -.3], 'c': '#ffe93b'}, {'label': 'The game it was added to', 'text': 'Almost 6 years', 'v': 1, 'at': ['six', -.4], 'c': '#39b8ff', 'dur': 1.6}])]),
 B('later', ['co05'], post=.8, flat=True, cues={'lay': 'lay off', 'spend': 'spending'},
   els=[Z('fn_map', at=0, top='March 2026', text='1,000+', bigAt=['lay', -.2], s=230, sub='people laid off', subAt=['lay', .5], note='“Spending significantly more than we’re making”', noteAt=['spend', -.2], storm={'at': .4, 'dur': 7.5, 'from': 1.5, 'to': .16, 'x': .2, 'y': -.1})]),
 B('title', ['co06'], pre=.5, post=1.1, flat=True, enter='fade', cues={'story': 'entire story'},
   els=P('e3front', 0, label='The entire story of Fortnite', labAt=['story', -.2]) or [Z('fn_victory', at=0, top='The entire story of', text='Fortnite', s=320)]),
 B('tease', ['co07'], post=1.0, flat=True, cues={'fort': 'building a fort', 'night': 'surviving'},
   els=[Z('fn_build', at=0, title='A different game', sub='Build a fort. Survive the night.', subAt=['night', -.2], items=[{'label': '', 'n': 3, 'text': '', 'at': ['fort', -.5], 'mat': 'wood'}, {'label': '', 'n': 4, 'text': '', 'at': ['fort', -.1], 'mat': 'brick'}, {'label': '', 'n': 4, 'text': '', 'at': ['fort', .3], 'mat': 'brick'}, {'label': '', 'n': 3, 'text': '', 'at': ['fort', .7], 'mat': 'wood'}], p=130, gap=150)]),
]
P1 = [
 CH(1, 'The Game Jam', 'What was Fortnite supposed to be?'),
 B('potomac', ['p1_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'tim': 'Tim Sweeney'},
   els=[Z('fn_bus', at=0, title='Epic Games', items=YEARS(1991), s=170, out=['tim', -.3])] + P('sweeney08', ['tim', -.35], label='Tim Sweeney', sub='Photographed in 2008', labAt=['tim', -.1], pos='50% 25%')),
 B('kid', ['p1_01b'], post=.6, flat=True, cues={'mow': 'lawnmower', 'kart': 'go-kart', 'games': 'writing games'},
   els=[Z('fn_pass', at=0, bg=bgp('sweeney16'), b=.3, title='Before Epic', sub='Tim Sweeney', credit='Tim Sweeney at GDC 2016 · Official GDC · CC BY 2.0' if have('sweeney16') else None,
          tiers=[{'label': 'A lawnmower', 'sub': 'Taken apart', 'at': ['mow', -.2], 'rar': 'u'}, {'label': 'A go-kart', 'sub': 'Built himself', 'at': ['kart', -.2], 'rar': 'r'}, {'label': 'Games', 'sub': 'Written at night and at weekends', 'at': ['games', -.1], 'rar': 'e'}], w=460, s=84)]),
 B('zzt', ['p1_02'], post=.6, flat=True, cues={'zzt': 'ZZT', 'share': 'shareware'},
   els=[Z('fn_dos', at=0, title='ZZT', titleAt=['zzt', -.2], lines=[{'text': 'A game grown out of a text editor', 'at': ['zzt', .9]}, {'text': 'Sold as shareware, 1991', 'at': ['share', -.5]}])]),
 B('unreal', ['p1_03'], post=.6, flat=True, cues={'mega': 'Epic MegaGames', 'un': 'Unreal', 'eng': 'the engine'},
   els=[Z('fn_shop', at=0, title='Epic MegaGames', sub='Later just Epic Games', coin=False, w=560, h=440,
          items=[{'name': 'Unreal', 'sub': 'A shooter, 1998', 'price': 'The game', 'rar': 'r', 'at': ['un', -.2]}, {'name': 'Unreal Engine', 'sub': 'The technology built for it', 'price': 'A business of its own', 'rar': 'l', 'at': ['eng', -.2], 'tag': 'Licensed'}])]),
 B('cliff', ['p1_03b'], post=.6, flat=True, cues={'cliff': 'Cliff'},
   els=P('sweeney_cliff', 0, label='Tim Sweeney and Cliff Bleszinski', sub='Photographed in 2007', labAt=['cliff', -.2]) or [Z('fn_lobby', at=0, title='An early hire', sub='Seventeen years old')]),
 B('cary', ['p1_04'], post=.6, flat=True, cues={'cary': 'Cary', 'gears': 'Gears of War'},
   els=[Z('fn_bus', at=0, title='Epic Games', items=YEARS(1999), out=['cary', .9])] + P('epichq03', ['cary', .8], label='Cary, North Carolina', sub='Epic’s headquarters, photographed in 2003', out=['gears', -.3]) + P('epichq', ['gears', -.35], label='Epic Games, Cary', sub='Where Gears of War was made', labAt=['gears', -.1])),
 B('jam', ['p1_05'], post=.6, flat=True, cues={'y': '2011', 'jam': 'game jam'},
   els=[Z('fn_bus', at=0, title='Epic Games', items=[dict(x, at=a) for x, a in zip(YEARS(2011), (.3, .9, 1.5, ['jam', -.3]))])]),
 B('mix', ['p1_06'], post=.7, flat=True, cues={'mc': 'building of', 'l4d': 'monsters'},
   els=[Z('fn_build', at=0, title='One idea, two things', items=[{'label': 'The building', 'sub': 'of Minecraft', 'n': 4, 'text': 'Build', 'at': ['mc', -.3], 'mat': 'wood'}, {'label': 'The monsters', 'sub': 'of Left 4 Dead', 'n': 4, 'text': 'Defend', 'at': ['l4d', -.3], 'mat': 'metal'}], p=120, gap=620)]),
 B('vga', ['p1_07'], post=.6, flat=True, cues={'dec': 'December 2011', 'cliff': 'Cliff'},
   els=[Z('fn_victory', at=0, top='December 2011', text='The reveal', s=230, sub='Spike Video Game Awards', subAt=['dec', 1.2], out=['cliff', -.3])] + P('cliff_mustard', ['cliff', -.35], label='Cliff Bleszinski and Donald Mustard', sub='Photographed in 2009', labAt=['cliff', -.1])),
 B('quote', ['p1_08', 'p1_09'], gaps=[.4], post=.9, flat=True,
   els=[Z('fn_tip', at=0, bg=bgp('gc17'), b=.5, top='Something different and fun', text='“A world where you explore, you scavenge, you build, and ultimately, you survive.”', typeAt=['L_p1_09', 0], type=5.0, by='Cliff Bleszinski, December 2011', credit='Fortnite at Gamescom 2017 · Sergey Galyonkin · CC BY-SA 2.0' if have('gc17') else None)]),
 B('name', ['p1_10'], post=.8, flat=True, els=[Z('fn_victory', at=0, top='The game was called', text='Fortnite', s=340)]),
 B('weeks', ['p1_11'], post=.8, flat=True, cues={'three': 'three weeks', 'before': 'Before we'},
   els=[Z('zwho', name='Donald Mustard', role='Creative lead · photographed in 2026', at=.1, photo='mustard26', pos='50% 25%', pw=460, ph=500, tw=900, quote='“Three weeks after we came up with the idea, [[before we even made the game]].”', quoteAt=['three', -.3], qs=54)] if have('mustard26') else
       [Z('fn_tip', at=0, top='The trailer came three weeks after the idea', text='“Before we even made the game.”', typeAt=['before', 0], type=1.6)], bg=BG('e3area', b=.22, what='Fortnite at E3 2018') if have('e3area') else None),
 B('six', ['p1_12'], post=.7, flat=True,
   els=[Z('fn_pass', at=0, title='Almost six years', sub='From the trailer to the day it went on sale', tiers=[{'n': y, 'label': str(y), 'at': .5 + i * .42, 'rar': 'c' if i < 6 else 'm', 'sub': 'Trailer' if i == 0 else ('On sale' if i == 6 else None)} for i, y in enumerate(range(2011, 2018))], s=70, h=260)]),
 B('why', ['p1_13'], post=1.0, flat=True, cues={'pub': 'public', 'part': 'partners'},
   els=[Z('fn_lobby', at=0, top='Why reveal it so early?', title='Looking for\na squad', s=130, slots=[{'label': 'Public interest', 'sub': 'Does anybody want this?', 'at': ['pub', -.3]}, {'label': 'Publishing partners', 'sub': 'Who will release it?', 'at': ['part', -.3]}, {'label': '', 'at': 99}, {'label': '', 'at': 99}], btn='Ready', mode='Fortnite · 2011')]),
]
P2 = [
 CH(2, 'Six Years', 'Why did it take so long?'),
 B('engine', ['p2_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'ue4': 'Unreal Engine 4', 'tools': 'tools'},
   els=[Z('fn_bars', at=0, bg=bgp('ue_booth'), b=.3, top='Problem one', title='The engine', credit='Unreal Engine booth, GDC 2017 · Official GDC · CC BY 2.0' if have('ue_booth') else None,
          rows=[{'label': 'Unreal Engine 4', 'text': 'Unfinished', 'v': .45, 'at': ['ue4', -.2], 'c': '#39b8ff'}, {'label': 'Fortnite, the first game built on it', 'text': 'Waiting', 'v': .2, 'at': ['tools', -.6], 'c': '#62dc3c'}])]),
 B('late', ['p2_02'], post=.7, flat=True, cues={'jul': 'July 2012', 'not': 'It did not'},
   els=[Z('fn_lobby', at=0, top='July 2012', title='Coming 2013', news='The first game on Unreal Engine 4. A PC exclusive.', newsTop='Announced', price='2013', priceSub='Planned release', flipAt=['not', 0], flipC='#ff5a5a', price2='Not in 2013', priceSub2='It did not', btn='Play', mode='Fortnite')]),
 B('biz', ['p2_03'], post=.6, flat=True, cues={'box': 'in a box', 'free': 'free'},
   els=[Z('fn_shop', at=0, title='Problem two', sub='The business was changing', coin=False, w=600, h=430, items=[{'name': 'A game in a box', 'sub': 'Sold once', 'price': 'The old way', 'rar': 'c', 'at': ['box', -.6], 'outAt': ['free', -.3]}, {'name': 'A free game', 'sub': 'Updated for years', 'price': 'The new way', 'rar': 'm', 'at': ['free', -.3]}])]),
 B('tencent', ['p2_04', 'p2_04b'], gaps=[.4], post=.7, flat=True, cues={'ten': 'Tencent', 'paid': '330 million', 'forty': 'forty percent', 'four': 'Epic 4.0'},
   els=P('tencent', 0, label='Tencent', sub='Shenzhen, China', labAt=['ten', -.2], out=['paid', -.4], pos='50% 40%') + [Z('fn_shop', at=['paid', -.4], title='June 2012', sub='Tencent buys into Epic', coin=False, w=600, h=440,
          items=[{'name': '$330M', 'sub': 'Paid by Tencent', 'price': 'The price', 'rar': 'l', 'at': ['paid', -.2]}, {'name': 'About 40%', 'sub': 'Of Epic Games', 'price': 'The stake', 'rar': 'e', 'at': ['forty', -.2]}], note='Tim Sweeney called it “Epic 4.0”: the fourth version of the company', noteAt=['four', -.2])]),
 B('left', ['p2_05', 'p2_06'], gaps=[.4], post=.7, flat=True, cues={'left': 'People left', 'cliff': 'Cliff', 'prod': 'senior producer', 'cancel': 'cancelled'},
   els=[Z('fn_hud', at=0, bg=bgp('epichq'), b=.35, credit='Epic Games office, 2016 · Sergey Galyonkin · CC BY-SA 2.0' if have('epichq') else None, count={'from': 100, 'to': 96, 'at': .2, 'runAt': ['left', .1], 'dur': 5, 'label': 'Remaining'},
          feed=[{'who': 'Cliff Bleszinski', 'text': 'left the match. He was leading the design.', 'at': ['cliff', -.1]}, {'who': 'A senior producer', 'text': 'left the match.', 'at': ['prod', -.1]}, {'text': '“If I had stayed, I would probably have cancelled Fortnite.”', 'at': ['cancel', -1.6], 'hot': True}], feedW=1300, feedS=44, feedY=260)]),
 B('systems', ['p2_07'], post=.6, flat=True, cues={'loot': 'loot', 'hero': 'heroes', 'prog': 'progression', 'rpg': 'role-playing'},
   els=[Z('fn_hud', at=0, top='To keep players for years', hy=110, slots=[{'label': 'Loot', 'at': ['loot', -.2], 'rar': 'u'}, {'label': 'Heroes', 'at': ['hero', -.2], 'rar': 'r'}, {'label': 'Deep\nprogression', 'at': ['prog', -.2], 'rar': 'e', 's': 48}, {'label': 'New\ndesigners', 'sub': 'From online role-playing games', 'at': ['rpg', -1.2], 'rar': 'l', 's': 48}], slotW=380, slotH=300, slotY=330)]),
 B('mini', ['p2_07b'], post=.6, flat=True, cues={'wall': 'placing a wall', 'went': 'That went'},
   els=[Z('fn_build', at=0, title='Thrown out', sub='A mini-game before every wall was built', items=[{'label': 'Mini-game', 'sub': 'Then the wall', 'n': 3, 'text': 'Slow', 'at': ['wall', -.2], 'mat': 'wood', 'per': .7}, {'label': 'No mini-game', 'sub': 'Just the wall', 'n': 3, 'text': 'Instant', 'at': ['went', -.2], 'mat': 'wood', 'per': .08}], p=130, gap=640)]),
 B('poland', ['p2_07c', 'p2_08'], gaps=[.4], post=.6, flat=True, cues={'pcf': 'People Can Fly', 'n': 'ninety'},
   els=[Z('fn_lobby', at=0, top='The squad', title='About 90\ndevelopers', titleAt=['n', -.3], s=140, sub='By March 2014', subAt=['n', .4], slots=[{'label': 'Epic Games', 'sub': 'Several studios', 'at': .3}, {'label': 'People Can Fly', 'sub': 'Poland', 'at': ['pcf', -.2]}, {'label': '', 'at': 99}, {'label': '', 'at': 99}], btn='Ready', mode='In development')]),
 B('paragon', ['p2_09'], post=.6, flat=True, cues={'first': 'first free-to-play', 'par': 'Paragon'},
   els=[Z('fn_shop', at=0, title='Epic’s attention', sub='Its first free-to-play game', coin=False, w=600, h=430, items=[{'name': 'Paragon', 'sub': 'An arena game, launched 2016', 'price': 'Free to play', 'rar': 'e', 'at': ['par', -.2], 'tag': 'First'}, {'name': 'Fortnite', 'sub': 'Still in development', 'price': 'Not yet', 'rar': 'c', 'at': ['first', .2]}])]),
 B('sale', ['p2_10'], post=.6, flat=True, cues={'d': '25th of July', 'paid': 'paid early access'},
   els=[Z('fn_lobby', at=0, bg=bgp('gc17b'), b=.4, top='25 July 2017', title='Fortnite', s=230, sub='On sale at last', price='Paid', priceSub='Early access', priceAt=['paid', -.2], btn='Play', mode='Save the World', credit='Fortnite at Gamescom 2017 · Sergey Galyonkin · CC BY-SA 2.0' if have('gc17b') else None)]),
 B('four', ['p2_11'], post=.6, flat=True, cues={'four': 'Four players', 'storm': 'A storm', 'fort': 'A fort', 'z': 'zombie-like'},
   els=[Z('fn_map', at=0, top='Save the World', text='Four players', bigAt=['four', -.1], s=130, sub='A storm. A fort to build.', subAt=['storm', -.1], note='Zombie-like creatures to hold it against', noteAt=['z', -.2], storm={'at': ['storm', -.2], 'dur': 4, 'from': 1.5, 'to': .5}, pins=[{'x': -.1, 'y': .05, 'at': ['fort', -.1], 'label': 'The fort'}])]),
 B('million', ['p2_12'], post=.7, flat=True, cues={'m': 'more than a million'},
   els=[Z('fn_victory', at=0, top='By August 2017', to=1, unit='M+', runAt=['m', -.2], dur=1.0, s=330, sub='players')]),
 B('spring', ['p2_13'], post=1.0, flat=True, cues={'spring': 'that spring'},
   els=P('gc17', 0, label='A solid start', sub='Fortnite at Gamescom, August 2017', zoom=[1.08, 1.0]) or [Z('fn_hud', at=0, top='A solid start', text='But')]),
]
P3 = [
 CH(3, 'Two Months', 'How do you build a hit in eight weeks?'),
 B('pubg', ['p3_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'mar': 'March 2017', 'hun': 'A hundred players', 'one': 'One survives'},
   els=[Z('fn_map', at=0, seed=8, top='March 2017', text='Battle royale', s=120, sub='PlayerUnknown’s Battlegrounds reaches early access', count={'from': 100, 'to': 1, 'at': ['hun', -.2], 'runAt': ['hun', .5], 'dur': 3.4, 'label': 'Players left'}, storm={'at': ['hun', .3], 'dur': 4.2, 'from': 1.5, 'to': .05, 'x': -.3, 'y': .2})]),
 B('loved', ['p3_02'], post=.6, flat=True, cues={'eng': 'own engine', 'loved': 'loved it'},
   els=[Z('fn_bars', at=0, bg=bgp('ue_booth'), b=.3, top='Battlegrounds', title='Made with Unreal Engine', ts=90, rows=[{'label': 'The engine', 'text': 'Epic’s own', 'v': 1, 'at': ['eng', -.2], 'c': '#39b8ff'}, {'label': 'At Epic', 'text': 'They loved it', 'v': 1, 'at': ['loved', -.2], 'c': '#62dc3c'}])]),
 B('ride', ['p3_03', 'p3_04'], gaps=[.4], post=.8, flat=True, cues={'ride': 'three-hour', 'dis': 'Disney', 'page': 'one-page', 'bus': 'school bus', 'bb': 'Battle Bus'},
   els=[Z('fn_map', at=0, wide=True, seed=6, top='The middle of 2017', text='A three-hour car ride', bigAt=['ride', -.3], s=100, bus={'at': .3, 'endAt': ['bb', 2.2], 'stops': [{'label': 'Four executives', 'sub': 'Going to meet Disney', 'at': ['dis', -.6], 'f': .14, 's': 50, 'below': True}, {'label': 'A one-page design', 'sub': 'A battle royale mode', 'at': ['page', -.2], 'f': .5, 's': 50, 'below': True}, {'label': 'A school bus', 'sub': 'It became the Battle Bus', 'at': ['bus', -.2], 'f': .84, 's': 50, 'below': True}]})]),
 B('work', ['p3_05'], post=.6, flat=True, cues={'jul': 'in July', 'ut': 'Unreal Tournament', 'two': 'two months'},
   els=[Z('fn_build', at=0, title='Summer 2017', sub='With help from the Unreal Tournament team', subAt=['ut', -.2], items=[{'label': 'July', 'sub': 'Work begins', 'n': 1, 'text': '', 'at': ['jul', -.2]}, {'label': 'August', 'n': 2, 'text': '', 'at': ['ut', .2]}, {'label': 'September', 'sub': 'Released', 'n': 3, 'text': 'About 2 months', 'at': ['two', -.4], 'vs': 76}], p=110, gap=440)]),
 B('rule', ['p3_06', 'p3_07'], gaps=[.4], post=.7, flat=True, cues={'exist': 'already existed', 'walls': 'walls and ramps', 'zone': 'safe zone'},
   els=[Z('fn_hud', at=0, top='The rule', text='Use what exists', s=130, hy=120, mats=[{'k': 'wood', 'text': 'Walls', 'at': ['walls', -.3], 'label': 'Kept'}, {'k': 'brick', 'text': 'Ramps', 'at': ['walls', .1], 'label': 'Kept'}, {'k': 'metal', 'text': 'Floors', 'at': ['walls', .5], 'label': 'Kept'}],
          bars=[{'label': 'What will players do with them?', 'text': 'Nobody knew', 'v': .5, 'at': ['zone', -1.2], 'c': '#8a3ff0'}], barW=900)]),
 B('map', ['p3_07b', 'p3_08'], gaps=[.4], post=.7, flat=True, cues={'sm': 'smoother', 'tr': 'traps', 'we': 'simpler weapons', 'tw': 'twenty-five'},
   els=[Z('fn_map', at=0, seed=4, top='The new mode', text='One island', s=130, pins=[{'x': -.3, 'y': .55, 'label': 'A smoother map', 'at': ['sm', -.2]}, {'x': .1, 'y': .1, 'label': 'A few traps', 'at': ['tr', -.2]}, {'x': -.1, 'y': -.4, 'label': 'Simpler weapons', 'at': ['we', -.2]}],
          timer={'label': 'Longest match', 'text': '25:00', 'at': ['tw', -.3]}, storm={'at': ['tw', 0], 'dur': 3, 'from': 1.5, 'to': .6})]),
 B('free', ['p3_09', 'p3_09b'], gaps=[.4], post=.7, flat=True, cues={'paid': 'part of the paid', 'free': 'made it free', 'ref': 'refund'},
   els=[Z('fn_lobby', at=0, top='Two weeks before release', title='Battle Royale', s=170, price='Paid', priceSub='Part of the paid game', priceAt=['paid', -.3], flipAt=['free', -.1], price2='Free', priceSub2='Its own game', news='Bought the paid game just for this mode? A refund was offered.', newsTop='Refunds', newsAt=['ref', -1.5], btn='Play', mode='Fortnite')]),
 B('out', ['p3_10', 'p3_10b'], gaps=[.4], post=.7, flat=True, cues={'d': '26th of September', 'con': 'consoles'},
   els=[Z('fn_victory', at=0, top='26 September 2017', text='Battle Royale', s=220, sub='Free to play', subAt=['d', 1.6], out=['con', -.4])] + P('ps4', ['con', -.45], label='On consoles first', sub='Before Battlegrounds got there', labAt=['con', -.1], zoom=[1.0, 1.06])),
 B('ten', ['p3_11'], post=.7, flat=True, cues={'ten': 'ten million'},
   els=[Z('fn_hud', at=0, bg=bgp('paxbooth'), b=.4, top='Two weeks later', to=10, unit='M+', runAt=['ten', -.3], dur=1.1, s=320, sub='people had played it', credit='Fortnite booth, 2018 · Gage Skidmore · CC BY-SA 2.0' if have('paxbooth') else None)]),
 B('sued', ['p3_12'], post=.7, flat=True, cues={'jan': 'January 2018', 'kor': 'South Korea', 'jun': 'In June'},
   els=[Z('fn_hud', at=0, bg='storm', feed=[{'who': 'January 2018', 'text': 'The makers of Battlegrounds file a copyright lawsuit', 'at': ['jan', -.2]}, {'who': 'Where', 'text': 'South Korea', 'at': ['kor', -.2]}, {'who': 'June 2018', 'text': 'They close it', 'at': ['jun', -.1], 'hot': True}], feedW=1500, feedS=50, feedY=300)]),
 B('point', ['p3_13'], post=1.0, flat=True, cues={'point': 'the point', 'win': 'to win'},
   els=[Z('fn_build', at=0, title='The building', sub='Expert players used it constantly, to win', subAt=['win', -1.6], items=[{'label': '', 'n': h, 'text': '#1' if i == 3 else '', 'at': ['point', -.4 + i * .28], 'mat': ['wood', 'brick', 'metal', 'wood', 'brick', 'metal', 'wood'][i], 'per': .07} for i, h in enumerate((2, 3, 5, 6, 4, 3, 1))], p=96, gap=118)]),
]
P4 = [
 CH(4, 'The Battle Pass', 'How does a free game make billions?'),
 B('shop', ['p4_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'cos': 'cosmetic', 'out': 'outfits', 'da': 'dances', 'gl': 'gliders', 'vb': 'V-Bucks', 'k': 'About a thousand'},
   els=[Z('fn_shop', at=0, title='Item Shop', sub='Nothing here makes you stronger', subAt=['cos', -.2], bal='1,000', w=420, h=400, items=[{'name': 'Outfits', 'price': 'V-Bucks', 'rar': 'e', 'at': ['out', -.2]}, {'name': 'Dances', 'price': 'V-Bucks', 'rar': 'r', 'at': ['da', -.2]}, {'name': 'Gliders', 'price': 'V-Bucks', 'rar': 'u', 'at': ['gl', -.2]}, {'name': '1,000', 'sub': 'V-Bucks', 'price': 'About $10', 'coin': False, 'rar': 'm', 'at': ['k', -.2], 'tag': 'Currency'}])]),
 B('pass', ['p4_02'], post=.7, flat=True, cues={'bp': 'Battle Pass', 'tier': 'tier by tier', 'back': 'earn back'},
   els=[Z('fn_pass', at=0, title='Battle Pass', sub='A track of rewards for each season', subAt=['bp', .6], tiers=[{'label': 'Reward', 'at': ['tier', -.6], 'rar': 'u'}, {'label': 'Reward', 'at': ['tier', -.2], 'rar': 'r'}, {'label': 'V-Bucks', 'at': ['tier', .3], 'rar': 'm'}, {'label': 'Reward', 'at': ['tier', .8], 'rar': 'e'}, {'label': 'V-Bucks', 'at': ['back', -.5], 'rar': 'm'}, {'label': 'Reward', 'at': ['back', 0], 'rar': 'l'}], s=64, h=300, note='Play enough, and it pays for itself', noteAt=['back', .3])]),
 B('ninja', ['p4_03'], post=.6, flat=True, cues={'ninja': 'Ninja', 'peak': 'more than 600,000'},
   els=P('ninja', 0, label='Ninja', sub='Photographed in 2023', labAt=['ninja', -.1], pos='50% 30%', out=['peak', -.5]) + [Z('fn_hud', at=['peak', -.5] if have('ninja') else 0, bg='night', top='March 2018 · one live stream', to=600000, unit='+', runAt=['peak', -.1], dur=1.3, s=280, sub='watching at the same moment', count={'text': 'LIVE', 'at': ['peak', -.4], 'label': 'Watching'})]),
 B('phones', ['p4_04'], post=.6, flat=True, cues={'ph': 'phones', 'sw': 'Nintendo Switch', 'two': 'two million'},
   els=[Z('fn_phone', at=0, phones=[{'store': 'Spring 2018', 'btn': 'Get', 'note': 'Fortnite comes to phones'}], top='Everywhere', text='Phones', s=170, out=['sw', -.4])] + (P('switch', ['sw', -.45], label='Nintendo Switch, June 2018', sub='Two million downloads in a day', labAt=['two', -1.0], zoom=[1.0, 1.06]) or [Z('fn_victory', at=['sw', -.4], top='Nintendo Switch, June 2018', to=2, unit='M', runAt=['two', -.2], sub='downloads in a day')])),
 B('money', ['p4_05'], post=.8, flat=True, cues={'feb': '126 million', 'mar': '223 million', 'apr': '296 million', 'may': '318 million'},
   els=[Z('fn_build', at=0, title='Estimated revenue, 2018', sub='One research firm’s estimate, by month', items=[{'label': 'February', 'n': 5, 'text': '$126M', 'at': ['feb', -.3], 'mat': 'wood'}, {'label': 'March', 'n': 8, 'text': '$223M', 'at': ['mar', -.3], 'mat': 'wood'}, {'label': 'April', 'n': 11, 'text': '$296M', 'at': ['apr', -.3], 'mat': 'brick'}, {'label': 'May', 'n': 12, 'text': '$318M', 'at': ['may', -.3], 'mat': 'metal'}], p=46, gap=400, vs=84)]),
 B('players', ['p4_06'], post=.6, flat=True, cues={'n': '125 million'},
   els=[Z('fn_hud', at=0, bg=bgp('e3play'), b=.38, top='June 2018', to=125, unit='M', runAt=['n', -.3], dur=1.3, s=330, sub='players', credit='Playing Fortnite at E3 2018 · Sergey Galyonkin · CC BY-SA 2.0' if have('e3play') else None)]),
 HOLD('h_e3', 'e3booth', 'E3, Los Angeles, June 2018', 'The Fortnite booth', zoom=[1.12, 1.0]),
 B('tickets', ['p4_06b'], post=.6, flat=True, cues={'a': 'twenty to forty', 'b': 'more than three thousand'},
   els=[Z('fn_bars', at=0, top='Support tickets a day', title='Keeping it running', rows=[{'label': 'Before', 'text': '20 to 40', 'v': .02, 'at': ['a', -.2], 'c': '#39b8ff'}, {'label': 'Now', 'text': '3,000+', 'v': 1, 'at': ['b', -.2], 'c': '#ffe93b', 'dur': 1.5}])]),
 B('dance', ['p4_06c'], post=.6, flat=True, cues={'final': 'final', 'gr': 'Antoine'},
   els=(P('e3burger', 0, label='Out of the game', sub='A Fortnite statue at E3 2018', out=['final', -.3], pos='50% 30%')) + [Z('fn_victory', at=['final', -.3] if have('e3burger') else 0, top='2018 World Cup final', text='A goal, then a dance', s=150, sub='From Fortnite, on football’s biggest stage', subAt=['gr', .6])]),
 HOLD('h_e3b', 'e3area', 'Fortnite at E3, June 2018'),
 B('rocket', ['p4_07'], post=.8, flat=True, cues={'cd': 'a countdown', 'ro': 'a rocket', 'crack': 'a crack', 'once': 'It happened once'},
   els=[Z('fn_event', at=0, mode='rocket', goAt=['ro', -.1], top='June 2018', hy=470, text='Once. Live.', bigAt=['once', -.1], s=130, sub='For whoever was there', subAt=['once', 1.2])]),
 B('way', ['p4_08'], post=.6, flat=True, cues={'par': 'Paragon', 'ut': 'Unreal Tournament'},
   els=[Z('fn_shop', at=0, title='Everything else made way', coin=False, w=560, h=420, items=[{'name': 'Paragon', 'sub': 'Shut down', 'price': 'Closed 2018', 'rar': 'e', 'at': .5, 'outAt': ['par', .5]}, {'name': 'Unreal\nTournament', 's': 70, 'sub': 'Work stopped', 'price': 'Team moved to Fortnite', 'rar': 'r', 'at': .8, 'outAt': ['ut', 1.2]}, {'name': 'Fortnite', 'sub': 'Everyone', 'price': 'All in', 'rar': 'm', 'at': ['ut', 1.6], 'tag': 'Priority'}])]),
 B('invest', ['p4_09'], post=.6, flat=True, cues={'inv': 'one and a quarter', 'val': 'fifteen billion'},
   els=[Z('fn_chest', at=0, top='October 2018 · seven investment firms', pre='$', to=1.25, dec=2, unit='B', openAt=['inv', -.5], dur=1.0, s=280, sub='Epic valued at close to $15B', subAt=['val', -.4])]),
 B('nov', ['p4_10'], post=.6, flat=True, cues={'acc': '200 million', 'rec': '8.3 million'},
   els=[Z('fn_hud', at=0, top='November 2018', hy=130, mats=[{'k': 'wood', 'to': 200, 'unit': 'M', 'at': ['acc', -.3], 'label': 'Accounts', 's': 150, 'is': 120}, {'k': 'metal', 'to': 8.3, 'dec': 1, 'unit': 'M', 'at': ['rec', -.3], 'label': 'Playing at once, a record', 's': 150, 'is': 120}])]),
 B('year', ['p4_11', 'p4_12'], gaps=[.5], post=1.0, flat=True, cues={'rev': '2.4 billion', 'most': 'The most', 'prize': 'hundred million'},
   els=[Z('fn_victory', at=0, top='2018 revenue, one research firm’s estimate', pre='$', to=2.4, dec=1, unit='B', runAt=['rev', -.3], dur=1.3, s=340, sub='The most a free game had made in a year', subAt=['most', -.1], subS=58, note='$100M of it set aside for prize money', noteAt=['prize', -.5])]),
]
P5 = [
 CH(5, 'The Stage', 'What happens when a game becomes a venue?'),
 B('mello', ['p5_01', 'p5_02'], gaps=[.4], pre=.4, post=.7, flat=True, enter='fade', cues={'feb': 'February 2019', 'm': 'Marshmello', 'n': '10.7 million'},
   els=P('marshmello', 0, label='Marshmello', sub='Photographed in 2017', labAt=['m', -.1], out=['L_p5_02', -.4]) + [Z('fn_event', at=['L_p5_02', -.4] if have('marshmello') else 0, mode='stage', top='February 2019 · a concert inside the game', to=10.7, dec=1, unit='M', runAt=['n', -.2], dur=1.1, s=300, hy=170, sub='people attended')]),
 B('gdc', ['p5_02b'], post=.6, flat=True, cues={'n': '250 million'},
   els=[Z('fn_hud', at=0, bg=bgp('sweeney16'), b=.38, top='March 2019', to=250, unit='M', runAt=['n', -.3], dur=1.2, s=320, sub='players, announced by Tim Sweeney', credit='Tim Sweeney at GDC 2016 · Official GDC · CC BY 2.0' if have('sweeney16') else None)]),
 B('cup', ['p5_03'], post=.6, flat=True, cues={'ashe': 'Arthur Ashe', 'q': 'forty million', 'pool': 'thirty million'},
   els=P('ashe', 0, label='Arthur Ashe Stadium, New York', sub='The Fortnite World Cup, July 2019', labAt=['ashe', -.2], out=['q', -.4]) + [Z('fn_board', at=['q', -.4] if have('ashe') else 0, bg=bgp('ashe2'), b=.3, title='Fortnite World Cup', sub='July 2019', rows=[{'name': 'Tried to qualify', 'sub': 'An estimate', 'v': '40M', 'at': ['q', -.2]}, {'name': 'Prize pool', 'v': '$30M', 'at': ['pool', -.2], 'hot': True}], rh=130, vs=90)]),
 B('champ', ['p5_04', 'p5_04b'], gaps=[.5], post=.7, flat=True, cues={'six': 'sixteen-year-old', 'three': 'three million', 'plan': 'another World Cup', 'can': 'cancelled'},
   els=[Z('fn_board', at=0, bg=bgp('ashe2'), b=.3, title='Solo final', sub='28 July 2019', credit='Arthur Ashe Stadium · Richiekim · CC BY-SA 4.0' if have('ashe2') else None, rows=[{'rank': '#1', 'name': 'A sixteen-year-old from Pennsylvania', 'v': '$3M', 'at': ['six', -.2], 'hot': True, 's': 44}, {'rank': '', 'name': 'World Cup 2020', 'sub': 'Planned', 'v': 'Cancelled', 'at': ['plan', -.2], 's': 44}], rh=130, vs=84)]),
 HOLD('h_ashe', 'ashe2', 'Arthur Ashe Stadium, New York'),
 B('end', ['p5_05'], post=.5, flat=True, cues={'d': '13th of October', 'rock': 'Rockets fell', 'hole': 'black hole'},
   els=[Z('fn_map', at=0, seed=3, top='13 October 2019', text='The End', s=200, storm={'at': ['rock', -.2], 'dur': 3.6, 'from': 1.5, 'to': 0.0})]),
 B('hole', ['p5_06'], pre=.2, post=.6, flat=True, cues={'day': 'more than a day', 'dark': 'dark screen'},
   els=[Z('fn_event', at=0, mode='hole', holeAt=.1, text='More than a day', bigAt=['day', -.2], s=120, sub='One of the biggest games in the world could not be played', subAt=['day', .8])]),
 B('ch2', ['p5_07'], post=.7, flat=True, cues={'back': 'it came back', 'new': 'new island', 'ch': 'Chapter 2'},
   els=P('o_ch2comp', 0, label='Chapter 2', sub='15 October 2019 · a new island', labAt=['ch', -.3], zoom=[1.1, 1.02]) or [Z('fn_map', at=0, seed=11, top='15 October 2019', text='Chapter 2', bigAt=['ch', -.2], s=160, sub='A new island', subAt=['new', -.2])]),
 B('travis', ['p5_08', 'p5_09'], gaps=[.4], post=.7, flat=True, cues={'apr': 'April 2020', 'n': '12.3 million', 'ten': 'under ten minutes', 'tot': '27.7 million'},
   els=[Z('fn_event', at=0, mode='stage', top='April 2020 · a concert above the island', to=12.3, dec=1, unit='M', runAt=['n', -.3], dur=1.2, s=300, hy=170, sub='at the first show', subAt=['n', 1.0], out=['ten', -.3]),
        Z('fn_pass', at=['ten', -.3], bg='night', title='Five showings', sub='Each under ten minutes', tiers=[{'label': f'Show {i + 1}', 'at': ['ten', .2 + i * .45], 'rar': 'e'} for i in range(5)], s=60, h=230, y=380, note='27.7M different players across all five', noteAt=['tot', -.3])]),
 B('acc', ['p5_10'], post=.6, flat=True, cues={'n': '350 million'},
   els=[Z('fn_victory', at=0, top='May 2020', to=350, unit='M', runAt=['n', -.3], dur=1.0, s=330, sub='accounts')]),
 B('dec', ['p5_11'], post=.7, flat=True, cues={'d': '1st of December', 'n': '15.3 million'},
   els=[Z('fn_map', at=0, seed=3, top='1 December 2020', to=15.3, dec=1, unit='M', runAt=['n', -.3], dur=1.2, s=230, sub='players at once', subAt=['n', 1.1], note='Still the record', noteAt=['n', 2.0], bus={'at': .3, 'dur': 9, 'p0': [860, 960], 'p1': [1800, 180]}, busS=1.7)]),
 B('place', ['p5_12'], post=1.1, flat=True, cues={'place': 'a place they went'},
   els=P('e3proam', 0, label='A place they went', labAt=['place', -.2], sub='The Fortnite stadium at E3 2018', zoom=[1.08, 1.0]) or [Z('fn_victory', at=0, top='Not only a game', text='A place', s=260)]),
]
P6 = [
 CH(6, 'Thirty Percent', 'Who gets a cut?'),
 B('cut', ['p6_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'ap': 'Apple kept', 'go': 'Google took'},
   els=[Z('fn_bars', at=0, top='Every purchase of V-Bucks on a phone', title='The cut', rows=[{'label': 'iPhone · App Store', 'text': 'Apple keeps 30%', 'v': .7, 'v2': .3, 'at': .5, 'at2': ['ap', -.2], 'c': '#39b8ff', 'c2': '#ff5a5a'}, {'label': 'Android · Google Play', 'text': 'Google takes 30%', 'v': .7, 'v2': .3, 'at': 1.0, 'at2': ['go', -.2], 'c': '#62dc3c', 'c2': '#ff5a5a'}])]),
 B('update', ['p6_02'], post=.7, flat=True, cues={'d': '13th of August', 'second': 'second way', 'cheap': 'twenty percent'},
   els=[Z('fn_phone', at=0, mode='pay', item='1,000 V-Bucks', opts=[{'name': 'App Store', 'price': '$9.99', 'at': .6}, {'name': 'Epic direct payment', 'price': '$7.99', 'sub': 'New', 'c': '#ffe93b', 'at': ['second', -.2]}], sel=1, selAt=['cheap', -.2], top='13 August 2020', text='20% cheaper', bigAt=['cheap', -.2], s=170, sub='Straight to Epic', subAt=['cheap', .5])]),
 B('gone', ['p6_03'], post=.7, flat=True, cues={'ap': 'Apple removed', 'go': 'Google removed'},
   els=[Z('fn_phone', at=0, tone='storm', phones=[{'store': 'App Store', 'goneAt': ['ap', .2], 'goneText': 'Removed', 'at': .1}, {'store': 'Google Play', 'goneAt': ['go', .2], 'goneText': 'Removed', 'at': .3}], top='Within hours', text='Removed', bigAt=['ap', .2], s=150, sub='From both stores', subAt=['go', .4])]),
 HOLD('h_apple', 'applepark', 'Apple Park, Cupertino'),
 B('ready', ['p6_04'], post=.7, flat=True, cues={'sued': 'sued the same day', 'video': 'a video', 'name': 'Nineteen Eighty-Fortnite'},
   els=[Z('fn_hud', at=0, bg='storm', top='13 August 2020', hy=100, feed=[{'who': 'Epic Games', 'text': 'sued Apple', 'at': ['sued', -.2]}, {'who': 'Epic Games', 'text': 'sued Google', 'at': ['sued', .3]}, {'who': 'Epic Games', 'text': 'released a parody of Apple’s 1984 advert', 'at': ['video', -.2]}, {'text': '“Nineteen Eighty-Fortnite”', 'at': ['name', -.2], 'hot': True}], feedW=1500, feedS=52, feedY=300)]),
 B('judge', ['p6_04b', 'p6_05'], gaps=[.5], post=.7, flat=True, cues={'eleven': 'Eleven days', 'not': 'did not order', 'trial': 'three weeks', 'judge': 'Judge Yvonne', 'jury': 'no jury'},
   els=(P('oakland', 0, label='The federal court in Oakland, California', sub='24 August 2020: Epic keeps its developer tools. The game stays out.', labAt=['eleven', .2], out=['L_p6_05', -.3]) or [Z('fn_hud', at=0, bg='storm', top='24 August 2020', text='Still removed', s=160, out=['L_p6_05', -.3])]) +
       ([Z('zwho', name='Judge Yvonne Gonzalez Rogers', role='US District Court, Northern District of California · official portrait', at=['L_p6_05', -.25], photo='judge', pos='50% 20%', pw=420, ph=540, tw=860, quote='May 2021. Three weeks of trial. [[No jury.]]', quoteAt=['trial', -.2], qs=54)] if have('judge') else [Z('fn_victory', at=['L_p6_05', -.25], bg='storm', top='May 2021', text='Three weeks', sub='No jury')]), bg=BG('oakland', b=.2, what='Oakland Federal Building') if have('oakland') else None),
 B('ruling', ['p6_06', 'p6_07'], gaps=[.5], post=.8, flat=True, cues={'ten': 'Of ten counts', 'nine': 'won nine', 'pay': '3.6 million', 'one': 'one count', 'stop': 'no longer stop'},
   els=[Z('fn_bars', at=0, bg='storm', top='September 2021 · the ruling', title='Ten counts', rows=[{'label': 'Won by Apple', 'text': '9', 'segs': 10, 'n': 9, 'at': ['nine', -.6], 'c': '#aab3bd', 'c2': '#ffe93b'}, {'label': 'Epic ordered to pay Apple', 'text': '$3.6M', 'v': .12, 'at': ['pay', -.3], 'c': '#ff5a5a'}], note='The one Epic won: apps may point customers to other ways to pay', noteAt=['stop', -1.2])]),
 B('appeal', ['p6_08', 'p6_09'], gaps=[.5], post=.7, flat=True, cues={'sc': 'Supreme Court', 'goo': 'Against Google', 'all': 'all eleven'},
   els=P('scotus', 0, label='January 2024', sub='The Supreme Court declines to hear either side', labAt=['sc', -.3], out=['goo', -.3]) + [Z('fn_bars', at=['goo', -.3] if have('scotus') else 0, bg=bgp('google', 'storm'), b=.3, top='December 2023 · Epic v. Google · a jury', title='Eleven counts', credit='Google campus · Austin McKinley · CC BY 3.0' if have('google') else None, rows=[{'label': 'Found for Epic', 'text': '11 of 11', 'segs': 11, 'n': 11, 'at': ['all', -.6], 'c': '#62dc3c'}])]),
 B('contempt', ['p6_10', 'p6_10b'], gaps=[.5], post=.7, flat=True, cues={'apr': 'April 2025', 'will': 'willfully', 'may': '9th of May', 'week': 'A week later', 'ok': 'approved it'},
   els=[Z('fn_hud', at=0, bg=bgp('applepark', 'storm'), b=.32, credit='Apple Park · Daniel L. Lu · CC BY-SA 4.0' if have('applepark') else None, feed=[{'who': 'April 2025', 'text': 'The judge finds Apple willfully failed to comply', 'at': ['apr', -.2], 'hot': True}, {'who': '9 May', 'text': 'Epic sends Fortnite back to Apple', 'at': ['may', -.2]}, {'who': 'A week later', 'text': 'Still waiting', 'at': ['week', -.2]}, {'who': '19 May', 'text': 'The court asks Apple to explain. Apple approves it.', 'at': ['ok', -.6]}], feedW=1500, feedS=48, feedY=230)]),
 B('back', ['p6_11'], post=1.1, flat=True, cues={'d': '20th of May', 'ret': 'returned', 'days': '1,741'},
   els=[Z('fn_phone', at=0, phones=[{'store': 'App Store · United States', 'goneAt': .05, 'goneText': 'Not available', 'backAt': ['ret', -.1], 'btn': 'Get', 'at': .05}], top='20 May 2025', to=1741, runAt=['days', -.8], dur=1.6, s=260, bigAt=['days', -.9], sub='days gone', subAt=['days', .9])]),
]
P7 = [
 CH(7, 'Zero Build', 'What if you took the building out?'),
 B('china', ['p7_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'nov': 'November 2021', 'cn': 'Chinese version', 'shut': 'shut down'},
   els=[Z('fn_lobby', at=0, bg=bgp('tencent'), b=.3, top='November 2021', title='Fortnite in China', s=140, sub='Run with Tencent. Never out of beta.', subAt=['cn', .3], price='Beta', priceAt=['cn', .6], flipAt=['shut', -.1], flipC='#ff5a5a', price2='Shut down', btn='Play', mode='China', credit='Tencent headquarters, Shenzhen · Chainwit. · CC BY 4.0' if have('tencent') else None)]),
 B('ue5', ['p7_02'], post=.6, flat=True, cues={'ch': 'Chapter 3', 'ue': 'Unreal Engine 5'},
   els=P('o_c3flip', 0, label='Chapter 3', sub='December 2021 · now on Unreal Engine 5', labAt=['ch', -.2], zoom=[1.1, 1.02]) or [Z('fn_map', at=0, seed=14, top='December 2021', text='Chapter 3', s=160, sub='Now on Unreal Engine 5', subAt=['ue', -.3])]),
 B('nobuild', ['p7_03'], post=.6, flat=True, cues={'mar': 'March 2022', 'took': 'took away', 'week': 'first week', 'no': 'nobody could build'},
   els=[Z('fn_hud', at=0, top='March 2022', text='No building', bigAt=['no', -.3], s=200, hy=120, sub='For the first week of a new season', subAt=['week', -.2], matY=620, mats=[{'k': 'wood', 'text': '0', 'at': ['took', -.2], 'label': 'Wood', 's': 130, 'is': 150}, {'k': 'brick', 'text': '0', 'at': ['took', .1], 'label': 'Brick', 's': 130, 'is': 150}, {'k': 'metal', 'text': '0', 'at': ['took', .4], 'label': 'Metal', 's': 130, 'is': 150}])]),
 B('shield', ['p7_04', 'p7_05'], gaps=[.4], post=.7, flat=True, cues={'over': 'overshield', 'ref': 'refilled', 'zb': 'Zero Build', 'perm': 'permanent'},
   els=[Z('fn_hud', at=0, top='In place of walls', text='Zero Build', bigAt=['zb', -.2], s=210, hy=140, sub='Within weeks, a permanent choice', subAt=['perm', -.4], bars=[{'label': 'Overshield', 'text': 'Refills by itself', 'v': 1, 'at': ['over', -.2], 'c': '#b47bff', 'dur': 2.2}, {'label': 'Shield', 'text': '100', 'v': 1, 'at': .4, 'c': '#39b8ff'}, {'label': 'Health', 'text': '100', 'v': 1, 'at': .6, 'c': '#62dc3c'}], barW=1100)]),
 B('ukraine', ['p7_06'], post=.7, flat=True, cues={'two': 'two weeks', 'gave': 'gave away', 'n': '144 million'},
   els=[Z('fn_chest', at=0, top='20 March to 3 April 2022 · humanitarian relief for Ukraine', pre='$', to=144, unit='M', openAt=['n', -.6], dur=1.2, s=290, rar='r', sub='Everything Fortnite earned in two weeks, with Xbox', subAt=['n', .9])]),
 B('lego', ['p7_07'], post=.6, flat=True, cues={'each': 'each invested', 'val': '31.5 billion'},
   els=[Z('fn_shop', at=0, title='April 2022', sub='Two new investors', coin=False, w=520, h=430, items=[{'name': '$1B', 'sub': 'Sony', 'price': 'Invested', 'rar': 'r', 'at': ['each', -.6]}, {'name': '$1B', 'sub': 'The family company behind Lego', 'price': 'Invested', 'rar': 'l', 'at': ['each', -.2]}, {'name': '$31.5B', 'sub': 'Epic Games', 'price': 'Valuation', 'rar': 'm', 'at': ['val', -.3], 'tag': 'Now worth'}])]),
 B('bill', ['p7_08'], post=.6, flat=True, cues={'dec': 'December 2022', 'ftc': 'Federal Trade Commission'},
   els=P('ftc', 0, label='Federal Trade Commission', sub='Washington, December 2022', labAt=['ftc', -.2]) or P('ftc2', 0, label='Federal Trade Commission', sub='Washington, December 2022', labAt=['ftc', -.2]) or [Z('fn_victory', at=0, bg='storm', top='December 2022', text='Two settlements', s=170)]),
 B('fines', ['p7_09', 'p7_09b', 'p7_10'], gaps=[.4, .4], post=.6, flat=True, cues={'a': '275 million', 'har': 'harassment', 'b': '245 million'},
   els=[Z('fn_shop', at=0, bg=bgp('ftc2', 'storm'), b=.28, title='The bill', sub='Two settlements with the FTC', coin=False, w=760, h=500, ss=38, credit='Federal Trade Commission Building · Carol M. Highsmith · public domain' if have('ftc2') else None,
          items=[{'name': '$275M', 'sub': 'Children’s privacy: personal data collected without a parent’s consent', 'price': 'Penalty', 'rar': 'x', 'at': ['a', -.3]}, {'name': '$245M', 'sub': 'Designs that led players into purchases they did not mean to make', 'price': 'Refunds', 'rar': 'l', 'at': ['b', -.3]}], note='The agency also said children and teenagers had been exposed to harassment', noteAt=['har', -1.4])]),
 B('total', ['p7_11'], post=1.1, flat=True, cues={'n': '520 million', 'largest': 'the largest'},
   els=[Z('fn_victory', at=0, bg='storm', rays=.5, top='In total', pre='$', to=520, unit='M', runAt=['n', -.3], dur=1.3, s=340, sub='A record penalty for the FTC', subAt=['largest', -.2], note='The largest it had obtained for breaking one of its rules', noteAt=['largest', .8])]),
]
P8 = [
 CH(8, "Everyone's Island", 'What if the players made the games?'),
 B('creative', ['p8_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'dec': 'December 2018', 'cr': 'Creative', 'isl': 'private island', 'pc': 'pieces'},
   els=P('o_creative20', 0, label='Creative', sub='December 2018 · a private island, and the pieces of the game to build with', labAt=['cr', -.2], zoom=[1.02, 1.1]) or [Z('fn_map', at=0, seed=21, R=330, top='December 2018', text='Creative', s=210, sub='A private island', subAt=['isl', -.2], note='And the pieces of the game to build with', noteAt=['pc', -.3], pins=[{'x': -.3, 'y': -.2, 'at': ['pc', -.1]}, {'x': .3, 'y': .1, 'at': ['pc', .2]}, {'x': -.05, 'y': .4, 'at': ['pc', .5]}])]),
 B('uefn', ['p8_02', 'p8_02b'], gaps=[.4], post=.6, flat=True, cues={'mar': 'March 2023', 'ed': 'Unreal Editor', 'tools': 'professional tools', 'verse': 'Verse'},
   els=[Z('fn_dos', at=0, mode='editor', title='Unreal Editor for Fortnite', titleAt=['ed', -.3], top='March 2023', lines=[{'text': 'Epic’s own professional tools, in players’ hands', 'at': ['tools', -.3]}, {'text': 'verse: its own programming language', 'at': ['verse', -1.0]}])]),
 B('pool', ['p8_03'], post=.7, flat=True, cues={'pay': 'paying', 'forty': 'forty percent', 'share': 'shared out', 'own': 'own islands'},
   els=[Z('fn_bars', at=0, top='Paying the people who make islands', title='The pool', rows=[{'label': 'Fortnite’s net revenue', 'text': '40% into the pool', 'v': .6, 'v2': .4, 'at': .5, 'at2': ['forty', -.3], 'c': '#39b8ff', 'c2': '#ffe93b'}], note='Shared out by how much each island is played. Epic’s own islands included.', noteAt=['share', -.3])]),
 B('layoff', ['p8_04'], post=.6, flat=True, cues={'sep': 'That September', 'n': 'more than 800', 'rein': 'rein in'},
   els=[Z('fn_hud', at=0, bg=bgp('epichq', 'storm'), b=.3, top='September 2023', text='800+', bigAt=['n', -.2], s=280, sub='people laid off', subAt=['n', .5], note='Sweeney: needed to rein in spending', noteAt=['rein', -.6], hy=200)]),
 HOLD('h_epic', 'epichq', 'Epic Games, Cary, North Carolina', 'Photographed in 2016'),
 B('og', ['p8_05', 'p8_06'], gaps=[.5], post=.7, flat=True, cues={'nov': 'November 2023', 'map': 'original map', 'n': 'more than 44 million'},
   els=[Z('fn_map', at=0, seed=3, top='November 2023', text='The original map', bigAt=['map', -.4], s=120, sub='Brought back', subAt=['map', .3], out=['L_p8_06', -.3]), Z('fn_victory', at=['L_p8_06', -.3], top='One day in November 2023', to=44, unit='M+', runAt=['n', -.2], dur=1.2, s=330, sub='people played')]),
 B('three', ['p8_07', 'p8_08'], gaps=[.5], post=.7, flat=True, cues={'three': 'three new games', 'lego': 'survival game', 'race': 'racing game', 'music': 'music game', 'n': '2.4 million'},
   els=[Z('fn_lobby', at=0, top='December 2023', title='Three new games\nin three days', s=110, tabs=['Battle Royale', 'Lego', 'Racing', 'Music'], slots=[{'label': 'A survival game', 'sub': 'Made with Lego', 'at': ['lego', -.2], 'c': '#ffe93b'}, {'label': 'A racing game', 'sub': 'From the makers of Rocket League', 'at': ['race', -.2], 'c': '#58c0ff'}, {'label': 'A music game', 'sub': 'From the studio behind Rock Band', 'at': ['music', -.2], 'c': '#c77bff'}], news='Lego Fortnite alone: 2.4M players at once', newsTop='At launch', newsAt=['n', -.6], btn='Play', mode='Inside Fortnite')]),
 B('disney', ['p8_09'], post=.6, flat=True, cues={'feb': 'February 2024', 'n': 'one and a half billion', 'uni': 'universe'},
   els=P('disney', 0, label='Disney', sub='February 2024', labAt=['feb', .2], out=['n', -.5]) + [Z('fn_chest', at=['n', -.5] if have('disney') else 0, top='February 2024 · Disney invests', pre='$', to=1.5, dec=1, unit='B', openAt=['n', -.3], dur=1.0, s=300, rar='e', sub='And plans a universe of its own, connected to Fortnite', subAt=['uni', -.6])]),
 B('finale', ['p8_10'], post=.7, flat=True, cues={'d': '30th of November', 'n': 'More than 14 million', 'only': 'Only the night'},
   els=[Z('fn_event', at=0, mode='stage', top='30 November 2024 · a concert closes a season', to=14, unit='M+', runAt=['n', -.2], dur=1.1, s=300, hy=170, sub='in the game for it', subAt=['n', 1.0], note='Only 1 December 2020 had been bigger', noteAt=['only', -.2])]),
 B('share', ['p8_11'], post=1.1, flat=True, cues={'forty': 'forty percent', 'isl': 'islands made'},
   els=[Z('fn_bars', at=0, top='By 2026 · Epic’s estimate', title='Time played in Fortnite', rows=[{'label': 'On islands made by its players', 'text': 'About 40%', 'v': .4, 'at': ['forty', -.3], 'c': '#ffe93b', 'dur': 1.6}, {'label': 'Everything else', 'text': 'About 60%', 'v': .6, 'at': ['isl', -.2], 'c': '#39b8ff'}])]),
]
P9 = [
 CH(9, 'The Storm', 'What stays inside the circle?'),
 B('same', ['p9_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'sea': 'New seasons', 'ip': 'return to the iPhone', 'bl': 'Blitz Royale', 'tt': 'thirty-two', 'five': 'five minutes'},
   els=[Z('fn_pass', at=0, title='2025', sub='From the outside, more of the same', tiers=[{'label': 'New seasons', 'at': ['sea', -.2], 'rar': 'u'}, {'label': 'Back on the iPhone', 'sub': 'May', 'at': ['ip', -.2], 'rar': 'r'}, {'label': 'Blitz Royale', 'sub': '32 players · a small map · about 5 minutes', 'at': ['bl', -.2], 'rar': 'e'}], w=500, s=70)]),
 B('zero', ['p9_02'], post=.6, flat=True, cues={'d': '29th of November', 'n': 'ten and a half million', 'ch': 'Chapter 7'},
   els=[Z('fn_event', at=0, mode='stage', top='29 November 2025 · Zero Hour', to=10.5, dec=1, unit='M', runAt=['n', -.3], dur=1.2, s=300, hy=170, sub='players. Then Chapter 7 began.', subAt=['ch', -.4])]),
 B('fewer', ['p9_03'], post=.7, flat=True, cues={'few': 'fewer people'},
   els=[Z('fn_map', at=0, seed=17, top='Between the peaks', text='Fewer people\nwere playing', bigAt=['few', -.3], s=120, storm={'at': .2, 'dur': 3.4, 'from': 1.5, 'to': .5, 'x': -.2})]),
 B('play', ['p9_04'], post=.6, flat=True, cues={'dec': 'In December', 'us': 'United States', 'd': '19th of March', 'ww': 'worldwide'},
   els=[Z('fn_phone', at=0, phones=[{'store': 'Google Play · United States', 'goneAt': .05, 'backAt': ['us', -.3], 'at': .05, 'note': 'December 2025'}, {'store': 'Google Play · Worldwide', 'goneAt': .05, 'backAt': ['ww', -.3], 'at': .2, 'note': '19 March 2026', 'noteAt': ['d', -.2]}], top='After a settlement with Google', text='Back', bigAt=['us', -.3], s=220)]),
 B('price', ['p9_05'], post=.6, flat=True, cues={'same': 'same day', 'raise': 'raised the price', 'cost': 'cost of running'},
   els=[Z('fn_shop', at=0, title='Item Shop', sub='19 March 2026', coin=True, w=820, h=470, s=130, ss=44, items=[{'name': 'V-Bucks', 'sub': 'The price goes up', 'price': 'Raised', 'rar': 'm', 'at': ['raise', -.3], 'tag': 'Price change'}], note='Epic said the cost of running Fortnite had gone up', noteAt=['cost', -.6])]),
 B('memo', ['p9_06', 'p9_07'], gaps=[.6], post=.8, flat=True, cues={'five': 'Five days later'},
   els=[Z('fn_tip', at=0, bg=bgp('sweeney16', 'storm'), b=.32, top='24 March 2026 · Tim Sweeney, to his staff', text='“The downturn in Fortnite engagement that started in 2025 means we’re spending significantly more than we’re making, and we have to make major cuts to keep the company funded.”', typeAt=['L_p9_07', 0], type=8.6, s=74, mh=360, credit='Tim Sweeney at GDC 2016 · Official GDC · CC BY 2.0' if have('sweeney16') else None)]),
 B('sorry', ['p9_07b'], post=.6, flat=True, cues={'sorry': 'sorry', 'last': 'last round'},
   els=[Z('fn_tip', at=0, bg=bgp('epichq', 'storm'), b=.32, top='The same letter', text='“I’m sorry we’re here again.”', typeAt=['sorry', -.6], type=1.6, s=110, by='After the last round, in 2023, he had not expected another', byAt=['last', -.3])]),
 B('jobs', ['p9_08'], post=.6, flat=True, cues={'k': 'More than a thousand', 'four': 'four thousand'},
   els=[Z('fn_map', at=0, seed=3, top='Epic Games', text='1,000+', bigAt=['k', -.1], s=230, sub='jobs lost', subAt=['k', .7], count={'from': 5000, 'to': 4000, 'at': .2, 'runAt': ['k', 0], 'dur': 3.2, 'label': 'Staff remaining, about'}, storm={'at': .3, 'dur': 4.5, 'from': 1.5, 'to': .45})]),
 B('sever', ['p9_08b'], post=.6, flat=True, cues={'pay': 'four months', 'sav': '500 million', 'ai': 'none of it'},
   els=[Z('fn_hud', at=0, bg='storm', top='From the letter', hy=110, slots=[{'label': '4 months', 'sub': 'Of pay, at least, for those who left', 'at': ['pay', -.3], 'rar': 'r'}, {'label': '$500M+', 'sub': 'Other savings found', 'at': ['sav', -.3], 'rar': 'm'}, {'label': 'Not AI', 'sub': 'None of it, he said', 'at': ['ai', -.2], 'rar': 'e'}], slotW=500, slotH=320, slotY=330, s=84)]),
 B('modes', ['p9_09'], post=.6, flat=True, cues={'cut': 'were cut', 'bal': 'Ballistic', 'rr': 'Rocket Racing'},
   els=[Z('fn_shop', at=0, title='The newest modes', sub='Cut in 2026', coin=False, w=600, h=430, items=[{'name': 'Ballistic', 'sub': 'The tactical shooter', 'price': 'Removed in April', 'rar': 'x', 'at': .5, 'outAt': ['bal', .6]}, {'name': 'Rocket Racing', 'sub': 'The racing game', 'price': 'Removed in October', 'rar': 'r', 'at': .8, 'outAt': ['rr', .5]}])]),
 B('stw', ['p9_10'], post=.7, flat=True, cues={'stw': 'Save the World', 'free': 'made free', 'nine': 'Almost nine'},
   els=[Z('fn_lobby', at=0, top='The game Fortnite was supposed to be', title='Save the World', s=170, price='Paid', priceSub='Since July 2017', priceAt=['stw', .2], flipAt=['free', -.1], price2='Free', priceSub2='April 2026', sub='Almost nine years after it went on sale', subAt=['nine', -.2], btn='Play', mode='Save the World')]),
 B('court', ['p9_11'], post=.6, flat=True, cues={'sc': 'Supreme Court'},
   els=P('scotus', 0, label='Apple v. Epic Games', sub='The Supreme Court has agreed to hear Apple’s appeal over the contempt finding', labAt=['sc', -.3], zoom=[1.1, 1.02]) or [Z('fn_victory', at=0, bg='storm', top='Not over', text='Apple v. Epic', s=200)]),
 B('now', ['p9_12'], post=.6, flat=True, cues={'ch': 'seventh chapter', 'se': 'forty-second'},
   els=[Z('fn_hud', at=0, top='November 2026', hy=130, mats=[{'k': 'wood', 'text': '7', 'at': ['ch', -.3], 'label': 'Chapters', 's': 190, 'is': 120}, {'k': 'brick', 'text': '42', 'at': ['se', -.3], 'label': 'Seasons', 's': 190, 'is': 120}])]),
 B('recap', ['p9_13', 'p9_14', 'p9_15'], gaps=[.45, .45], post=.6, flat=True, cues={'jam': 'game jam', 'side': 'side mode', 'big': 'biggest game', 'con': 'concert stage', 'crt': 'court case', 'tool': 'toolbox'},
   els=[Z('fn_map', at=0, wide=True, seed=3, hy=40, bus={'at': .2, 'endAt': ['tool', 2.0], 'stops': [{'label': 'A game jam idea', 'at': ['jam', -.2], 'f': .1, 's': 40}, {'label': 'A side mode', 'sub': 'Made in two months', 'at': ['side', -.2], 'f': .26, 's': 40, 'below': True}, {'label': 'The biggest game', 'at': ['big', -.2], 'f': .42, 's': 40}, {'label': 'A concert stage', 'at': ['con', -.2], 'f': .58, 's': 40, 'below': True}, {'label': 'A court case', 'at': ['crt', -.2], 'f': .74, 's': 40}, {'label': 'A toolbox', 'at': ['tool', -.2], 'f': .9, 's': 40, 'below': True}]})]),
 B('circle', ['p9_16', 'p9_17'], gaps=[.7], post=1.2, flat=True, cues={'storm': 'storm closes', 'small': 'gets smaller', 'one': 'one player', 'what': 'what stays'},
   els=[Z('fn_map', at=0, seed=3, top='Every match ends the same way', text='What stays\ninside the circle?', bigAt=['L_p9_17', .1], s=110, count={'from': 100, 'to': 1, 'at': .3, 'runAt': ['storm', -.2], 'dur': 6.0, 'label': 'Players left'}, storm={'at': ['storm', -.3], 'dur': 9.5, 'from': 1.5, 'to': .07, 'x': .25, 'y': .1})]),
 B('subs', ['p9_18'], post=1.6, flat=True, cues={'sub': 'subscribe'},
   els=[Z('fn_lobby', at=0, top='TropicGames', title='The entire story\nof another game?', s=120, my=150, sub='Subscribe, and tell us which one', subAt=['sub', -.2], btn='Subscribe', pressAt=['sub', .3], mode='Next match', newsTop='Notice', newsS=31, newsW=1320, newsAt=.6, news='Portions of the materials used are trademarks and/or copyrighted works of Epic Games, Inc. All rights reserved by Epic. This material is not official and is not endorsed by Epic.')]),
]
PARTS = {1: COLD + P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n'); print('film total %.1f s = %d:%02d' % (t0, t0 // 60, t0 % 60))
if __name__ == '__main__':
    if os.path.isdir(f'{ROOT}/rm/public/a/shots'): shots_json()
    elif not os.path.exists(f'{ROOT}/rm/src/shots.json') or not open(f'{ROOT}/rm/src/shots.json').read().strip(): open(f'{ROOT}/rm/src/shots.json', 'w').write('{}')
    from cuts import CUTS, CAP
    CLIPS = json.load(open(f'{ROOT}/h1/clips.json')) if os.path.exists(f'{ROOT}/h1/clips.json') else {}
    used = []
    for a in sys.argv[1:]:
        sc = [s for s in PARTS[int(a)] if s]
        for s_ in sc:
            if s_['comp'] == 't': s_['post'] += PAD
            else: s_['hold'] = 8.2
        out = build(sc, f'rs_p{a}', quiet=True)
        # real pictures cut into the scenes (h1/cuts.py): each takes the longest stretch of its scene in which no cue lands, so no number or label is covered as it arrives.
        # Nothing here changes a duration: the narration, the music plan and every scene time stay as recorded.
        for s_, o in zip(sc, out):
            if s_['comp'] != 't': continue
            allk = CUTS.get(s_['name'], []); dur = o['dur']
            # "b:clip": footage behind the scene's first device that otherwise plays over the drawn island (the device and its numbers stay on top)
            O3 = ('fn_hud', 'fn_lobby', 'fn_shop', 'fn_pass', 'fn_bars', 'fn_board', 'fn_victory', 'fn_tip', 'fn_phone')
            bk_ = [k[2:] for k in allk if k[:2] == 'b:' and k[2:] in CLIPS and CLIPS[k[2:]].get('mode', 'full') == 'full' and os.path.exists(f"{ROOT}/rm/public/a/vid/{k[2:]}.mp4")]
            if bk_:
                rv = lambda x, d: d if x is None else (x if isinstance(x, (int, float)) else o['cues'].get(x[0], d) + (x[1] if len(x) > 1 else 0))
                el = next((e for e in s_['props']['els'] if e.get('k') in O3 and (e.get('bg') in (None, 'sky', 'night'))), None)
                if el is None: print('no device for b: in', s_['name'])
                else:
                    t_ = max(0., rv(el.get('at'), 0.)); end = min(dur, rv(el.get('out'), dur)); el['vbg'] = []
                    for k in bk_:
                        ln = min(CLIPS[k]['dur'] - .1, end - t_)
                        if ln < 2.0: break
                        el['vbg'].append(dict(src=k, at=round(t_, 2), len=round(ln, 2))); used.append((a, s_['name'], 'b:' + k, round(ln, 1))); t_ += ln
            vids = [k[2:] for k in allk if k[:2] in ('v:', 'V:') and k[2:] in CLIPS and os.path.exists(f"{ROOT}/rm/public/a/vid/{k[2:]}.mp4")]; full = [k[2:] for k in allk if k[:2] == 'V:' and k[2:] in vids]
            pics = [k for k in allk if ':' not in k and have(k)]
            def vel(k, lo, ln, last):
                c_ = CLIPS[k]; e = dict(k='fn_vid', src=k, at=round(lo, 2), len=round(ln, 2), mode=c_.get('mode', 'full'), label=c_.get('label'), sub=c_.get('sub'), pos=c_.get('pos'))
                if not last: e['out'] = round(lo + ln - .35, 2)
                s_['props']['els'].append(e); s_['snd'].append(('whoosh1', max(0., round(lo - .1, 2)))); used.append((a, s_['name'], 'v:' + k, round(ln, 1)))
            if full:                                  # footage carries the whole scene (one clip after another); the device underneath is not seen
                t_ = 0.
                for i, k in enumerate(full):
                    ln = min(CLIPS[k]['dur'] - .1, dur - t_) if i == len(full) - 1 else min(CLIPS[k]['dur'] - .1, (dur - t_) / (len(full) - i))
                    if ln < 1.5: break
                    vel(k, t_, ln, t_ + ln >= dur - .2); t_ += ln - .35
                if t_ >= dur - .6: continue
                vids = []; pics = pics if dur - t_ > 2.2 else []; base = t_
            else: base = 0.
            cs = sorted(v for k, v in o['cues'].items() if not k.startswith(('L_', 'E_')) and v > base); wins = []; prev = None
            for c_ in cs + [None]:
                lo = base if prev is None else prev + 1.05; hi = (dur if c_ is None else c_ - .25)
                if hi - lo >= 1.85: wins.append((lo, hi, prev is None, c_ is None))
                prev = c_
            if not cs: wins = [(max(base, dur * .5), dur, False, True)] if dur - base > 7 else [(base, dur, True, True)]
            wins = sorted(wins, key=lambda w: w[0] - w[1])
            for k in vids:                             # footage takes the longest free stretches first
                w = next((w for w in wins if w[1] - w[0] >= 2.3), None)
                if not w: break
                wins.remove(w); lo, hi, first, last = w; ln = min(hi - lo, CLIPS[k]['dur'] - .1, 9.)
                if hi - lo > ln: lo = lo if first else hi - ln
                vel(k, lo, ln, last and lo + ln >= dur - .1)
            for (lo, hi, first, last), k in zip(sorted(wins[:len(pics)]), pics):
                if hi - lo > 4.4 and not (first and last): lo, hi = (lo, lo + 4.4) if first else (hi - 4.4, hi)
                lab, sub = CAP.get(k, (None, None)); e = ph(k, round(lo, 2), label=lab, sub=sub, labAt=round(lo + .5, 2), zoom=[1.03, 1.1] if len(used) % 2 else [1.1, 1.03], b=.97, sat=1.0, vig=.3, fade=.45, len=round(hi - lo + .4, 2))
                if not last: e['out'] = round(hi - .35, 2)
                s_['props']['els'].append(e); s_['snd'].append(('paper', max(0., round(lo - .2, 2)))); used.append((a, s_['name'], k, round(hi - lo, 1)))
        build(sc, f'rs_p{a}', quiet=True)
    json.dump(used, open(f'{ROOT}/h1/cuts_used.json', 'w')); vv = [u for u in used if u[2][:2] in ('v:', 'b:')]; print('picture cutaways placed:', len(used) - len(vv), '| footage clips:', len(vv), 'seconds: %.0f' % sum(u[3] for u in vv), '| behind devices:', sum(1 for u in vv if u[2][:2] == 'b:'), '%.0f s' % sum(u[3] for u in vv if u[2][:2] == 'b:'), {p_: round(sum(u[3] for u in vv if u[0] == p_)) for p_ in sorted({u[0] for u in vv})})
    parts_js()
