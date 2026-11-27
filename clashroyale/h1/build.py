"""The Entire Story of Clash Royale: scene specs for the whole film.   H1_VOICE=vincent python3 h1/build.py [parts]
Part 0 is the cold open, parts 1 to 9 the chapters. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: real pictures first, full frame with nothing on top (free-licence photographs from Wikimedia Commons; Supercell's fan-kit key art, loading screens and
illustrations), and between them the film's Clash Royale devices (rm/src/royale.jsx), built from the game's own art. No character is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
import bk
from bk import ph, Z, CH
_PART = 0
COUNT = {}          # part -> [clean full-frame pictures, captioned full-frame pictures, pictures behind a device]
KEYS = set()
def L(lid, off=0.): return ('L_' + lid, off)
def E(lid, off=0.): return ('E_' + lid, off)
MISSING = set()
def P(src, at=0, out=None, **kw):
    if not os.path.exists(f'{ROOT}/rm/public/a/photos/{src}.jpg'): MISSING.add(src); src = 'ka_evergreen'
    kw.setdefault('fade', .01 if at == 0 else .35)      # the scene's first picture is simply there; a later one dissolves over what was on screen
    e = ph(src, at, **kw)
    if out is not None: e['out'] = out
    return e
def B(name, vo, els=(), cues=None, **kw):
    kw.setdefault('post', .85); kw.setdefault('flat', True)
    if kw.get('gaps') is None and len(vo) > 1: kw['gaps'] = [.6] * (len(vo) - 1)
    cnt = COUNT.setdefault(_PART, [0, 0, 0]); els = list(els); under = False
    for i, e in enumerate(els):
        if e.get('k') == 'zphoto':
            KEYS.add(e['src']); over = any(x.get('k') == 'cr_emote' and not x.get('bg') for x in els[i + 1:i + 2])
            cnt[2 if over else 1 if e.get('label') else 0] += 1
    return bk.B(name, vo, els=els, cues=cues, **kw)
def report():
    a = sum(v[0] for v in COUNT.values()); b = sum(v[1] for v in COUNT.values()); d = sum(v[2] for v in COUNT.values())
    print('real pictures, full frame: %d with nothing on top, %d with a caption, %d behind an emote bubble; %d in all, %d different' % (a, b, d, a + b + d, len(KEYS)))
    if MISSING: print('MISSING PHOTOS (placeholder used):', sorted(MISSING))
    print('per part:', {k: v for k, v in sorted(COUNT.items())})
KN = dict(k='s_c_knight', cost=3, rar='c'); AR_ = dict(k='s_c_archer', cost=3, rar='c'); GI = dict(k='s_c_giant', cost=5, rar='r'); MU = dict(k='s_c_musk', cost=4, rar='r'); PR = dict(k='s_c_prince', cost=5, rar='e'); HOG = dict(k='s_c_hog', cost=4, rar='r')
PK = dict(k='s_c_pekka', cost=7, rar='e'); MK = dict(k='s_c_mk', cost=7, rar='l'); PRI = dict(k='s_c_princess', cost=3, rar='l'); WIZ = dict(k='s_c_wizard', cost=5, rar='r'); GOB = dict(k='s_c_goblin', cost=2, rar='c'); BOM = dict(k='s_c_bomber', cost=2, rar='c')
MIN = dict(k='s_c_minions', cost=3, rar='c'); MP = dict(k='s_c_minipekka', cost=4, rar='r'); ICE = dict(k='s_c_icewiz', cost=3, rar='l'); EW = dict(k='s_c_ewiz', cost=4, rar='l')
HAND = [KN, AR_, GI, MU]
def ARENA(**kw):
    kw.setdefault('at', 0); kw.setdefault('hand', HAND); kw.setdefault('next', PR)
    return Z('cr_arena', **kw)
# ---------------------------------------------------------------- cold open
_PART = 0
COLD = [
 B('july', ['co01'], pre=.3, cues={'nine': 'nine years', 'made': 'made about', 'n': '77 million', 'm': 'single month'},
   els=[P('ka_evergreen', 0, zoom=[1.02, 1.1]),
        Z('cr_chest', at=['made', -.5], title='July 2025', one={'k': 's_ch_legend', 'at': ['made', -.4], 'shakeAt': ['made', -.2], 'openAt': ['n', -.15], 'items': [{'pre': '$', 'to': 77, 'unit': 'M', 'dur': .9, 'c': 'gold', 's': 150, 'top': 'A mobile game, nine years old', 'sub': 'In a single month', 'w': 700}]})]),
 B('more', ['co02'], cues={'more': 'more than', 'bs': 'Brawl Stars', 'put': 'put together'},
   els=[Z('cr_vs', at=0, foundAt=.2, title='July 2025', left={'name': 'Clash Royale', 'sp': 's_logo', 'sw': 330, 'val': '$77M', 'at': .7}, right={'name': 'Brawl Stars +\nClash of Clans', 'ns': 58, 'sub': 'Put together', 'sp': 's_ch_crate', 'sw': 200, 'at': ['bs', -.2]}, win='l', winAt=['put', -.1])]),
 B('low', ['co03'], cues={'two': 'two years', 'low': 'lowest point', 'n': '8.3 million'},
   els=[P('ls_shock', 0, pos='50% 62%', zoom=[1.08, 1.0]),
        ARENA(at=['low', -.6], dim=.35, hud=False, tw={'bk': {'hp': 'February 2023', 'frac': 1, 'hitAt': ['low', -.2], 'hitTo': .07, 'hitDur': 2.2}, 'bl': {'fallAt': ['low', -.4], 'hp': False}, 'br': {'fallAt': ['low', 0], 'hp': False}},
              banner=[{'text': '$8.3M', 'sub': 'In a month. The lowest point of its life', 'at': ['n', -.2], 'out': 99, 's': 190, 'ss': 50, 'y': 250, 'c': '#ff9a8a'}])]),
 B('revolt', ['co04'], cues={'rev': 'revolted', 'up': 'update after'},
   els=[P('ls_treasure', 0, pos='50% 70%', b=.6),
        Z('cr_emote', at=.1, veil=.25, items=[{'k': 's_em_grr', 'x': 180, 'y': 180, 'at': ['rev', -.3], 's': 300}, {'k': 's_em_down', 'x': 1180, 'y': 120, 'at': ['rev', .1], 's': 300, 'right': True}, {'k': 's_em_nope', 'x': 640, 'y': 560, 'at': ['up', -.2], 's': 300}, {'k': 's_em_cry', 'x': 1300, 'y': 600, 'at': ['up', .3], 's': 260, 'right': True}])]),
 B('killed', ['co05'], cues={'one': 'one year', 'stage': 'on a stage', 'say': 'we killed'},
   els=[P('koeln', 0, zoom=[1.04, 1.1]),
        Z('cr_result', at=['say', -.5], win=False, title='Defeat', top='Its own design lead, on a stage, August 2026', who='"We killed Clash Royale"', subAt=['say', -.1])]),
 B('match', ['co06'], cues={'three': 'three minutes', 'tw': 'three towers', 'el': 'pink elixir'},
   els=[ARENA(at=0, zoom=[1.0, 1.07], towersAt=['tw', -.5], clock={'from': 180, 'at': ['three', -.3], 'show': ['three', -.5]}, elixir={'at': .2, 'start': 3, 'show': ['el', -1.2]}, names=['Opponent', 'You'],
              drops=[dict(KN, u=.3, v=.72, at=['el', -.2], to=[.2, .3], walk=5), dict(MU, u=.7, v=.75, at=['el', .9], to=[.776, .32], walk=5)])]),
 B('title', ['co07'], post=.9, cues={'e': 'entire story'},
   els=[P('ls_b10', 0, pos='50% 34%', zoom=[1.1, 1.0], label='The Entire Story of Clash Royale', labAt=['e', -.2], ls=84)]),
 B('boss', ['co08'], post=1.0, cues={'idea': 'an idea', 'never': 'never work'},
   els=[P('hq2', 0, zoom=[1.03, 1.1]),
        Z('cr_emote', at=['never', -.5], items=[{'k': 's_em_nope', 'x': 520, 'y': 330, 's': 300, 'text': '"This will never work"', 'ts': 56, 'at': ['never', -.4]}])]),
]
# ---------------------------------------------------------------- 1: This Will Never Work
_PART = 1
P1 = [
 CH(1, 'This Will\nNever Work', 'How do you bring back an idea\nthe boss already killed?', sp='s_a_training', tone='blue'),
 B('summ', ['p1_01'], pre=.4, enter='fade', cues={'hel': 'Helsinki', 'bef': 'Before Clash', 'proto': 'prototype', 'sum': 'The Summoners'},
   els=[P('helsinki', 0, zoom=[1.02, 1.09]), P('bridge', ['bef', -.2]),
        Z('cr_card', at=['proto', -.4], card='s_c_wizard', rar='e', name='The Summoners', kind='A prototype at Supercell', cap='Before 2012', stats=[{'label': 'Built', 'text': 'Before Clash of Clans existed', 'icon': 'trophy', 's': 44, 'at': ['proto', 0]}, {'label': 'Kind of game', 'text': 'Unknown outside the company', 'icon': 'drop', 's': 44, 'at': ['sum', .3]}])]),
 B('duel', ['p1_02'], cues={'duel': 'duel', 'two': 'Two players', 'live': 'live'},
   els=[Z('cr_vs', at=0, search='Searching for an opponent', foundAt=['two', -.2], title='A duel in real time', left={'name': 'Player one', 'sp': 's_tk_b', 'sw': 230}, right={'name': 'Player two', 'sp': 's_tk_r', 'sw': 230}, foot='Live, against each other', footAt=['live', -.3])]),
 B('bafta', ['p1_03'], cues={'not': 'did not survive', 'bafta': 'BAFTA', 'ilkka': 'Ilkka'},
   els=[P('ls_bone', 0, pos='50% 40%'), P('hqclarion', ['bafta', -.9]), P('p_paananen', ['ilkka', -.3], pos='50% 22%', label='Ilkka Paananen', sub='Chief executive of Supercell', labAt=['ilkka', 0])]),
 B('quote', ['p1_04'], cues={'some': 'somebody', 'me': 'probably me', 'never': 'will never work', 'leave': 'leave it'},
   els=[P('p_paananen11', 0, pos='50% 28%', b=.55),
        Z('cr_emote', at=.2, veil=.2, items=[{'k': 's_em_nope', 'x': 150, 'y': 250, 's': 280, 'name': 'Ilkka Paananen, BAFTA lecture', 'text': '"Somebody, probably me, said:\nthis real time PvP will never work,\nso let\'s just leave it."', 'typed': 5.2, 'ts': 54, 'tw': 1100, 'at': ['some', -.3]}])]),
 B('coc', ['p1_05'], cues={'left': 'left it', 'built': 'built Clash', 'away': 'away'},
   els=[P('ka_forbidden', 0), P('ka_tower5', ['built', -.2], zoom=[1.08, 1.0])]),
 B('rich', ['p1_06'], cues={'rich': 'rich', 'three': 'three games', 'n': '2.3 billion'},
   els=[P('hq4', 0), Z('cr_chest', at=['three', -.5], title='Supercell, 2015', slots=[{'k': 's_ch_wood', 'name': 'Hay Day', 'time': 'Game 1', 'at': ['three', -.3]}, {'k': 's_ch_gold', 'name': 'Clash of Clans', 'time': 'Game 2', 'at': ['three', -.1]}, {'k': 's_ch_silver', 'name': 'Boom Beach', 'time': 'Game 3', 'at': ['three', .1]}],
        big={'at': ['n', -.3], 'pre': '$', 'to': 2.3, 'dec': 1, 'unit': 'B', 's': 150, 'y': 800, 'top': None, 'sub': None})]),
 B('habit', ['p1_07'], cues={'small': 'Small teams', 'killed': 'gets killed'},
   els=[P('hq5', 0), P('hqlock', ['small', .6]), P('champagne', ['killed', -1.4])]),
 B('smash', ['p1_08'], cues={'sl': 'Smash Land', 'test': 'tested', 'can': 'cancelled', 'moved': 'moved on'},
   els=[Z('cr_result', at=0, win=False, title='Smash Land', top='A Supercell game, 2015', who='Tested, and cancelled', subAt=['test', -.2], rows=[{'label': 'Some of its team', 'text': 'Moved on to the next idea', 's': 40, 'at': ['moved', -.4]}])]),
 B('old', ['p1_09'], cues={'old': 'old one', 'duel': 'duel', 'clash': 'characters from Clash'},
   els=[P('ka_group6', 0, zoom=[1.1, 1.02]), P('ka_king47', ['clash', -.6])]),
 B('phone', ['p1_10'], cues={'ipad': 'iPad', 'phone': 'a phone', 'up': 'upright', 'one': 'one hand'},
   els=[P('ipadevent', 0), P('iphone6s', ['phone', -.5]),
        Z('cr_phone', at=['up', -.5], src='ls_orig', pos='50% 50%', title='Made for a phone', sub='Held upright, in one hand', subAt=['one', -.4], bar={'at': ['up', -.2]})]),
 B('team', ['p1_11'], cues={'small': 'small', 'conf': 'conference', 'n': '16 people'},
   els=[P('gdc', 0), Z('cr_board', at=['conf', -.2], title='The Clash Royale team', top='As told to a conference, March 2017', w=1100, rows=[{'icon': 'trophy', 'name': 'Told by one of its designers', 'sub': 'A year after launch', 'at': ['conf', .1]}, {'icon': 'crown', 'name': 'People on the team', 'val': '16', 'vs': 80, 'at': ['n', -.3], 'hl': ['n', 0]}])]),
 B('know', ['p1_12'], post=.9, cues={'duel': 'a duel', 'deck': 'deck of cards', 'king': 'a king', 'play': 'play it'},
   els=[Z('cr_deck', at=0, title='What they had', cols=4, w=210, cards=[dict(KN, at=['duel', -.2]), dict(AR_, at=['duel', 0]), dict(GI, at=['deck', -.3]), dict(MU, at=['deck', -.15]), dict(PR, at=['deck', 0]), dict(BOM, at=['deck', .15]), dict(GOB, at=['deck', .3]), dict(k='s_c_king', rar='ch', at=['king', -.2], glowAt=['king', 0])], foot='Would anyone play it?', footAt=['play', -.8])]),
]
# ---------------------------------------------------------------- 2: Three Minutes
_PART = 2
P2 = [
 CH(2, 'Three Minutes', 'What is the game, and why\ndid it spread so fast?', sp='s_a_goblin', tone='green'),
 B('whole', ['p2_01', 'p2_02'], pre=.4, enter='fade', cues={'whole': 'whole game', 'two': 'Two players', 'three': 'three towers', 'pr': 'princesses', 'king': 'the king'},
   els=[P('ls_classic', 0, pos='50% 42%', zoom=[1.1, 1.02]),
        ARENA(at=['two', -.3], hand=None, next=None, towersAt=['three', -.3], names=['Opponent', 'You'], tw={'bl': {'label': 'Princess', 'labAt': ['pr', -.2]}, 'br': {'label': 'Princess', 'labAt': ['pr', 0]}, 'bk': {'label': 'King', 'labAt': ['king', -.1], 'ly': -10}})]),
 B('deck', ['p2_03'], cues={'eight': 'eight cards', 'four': 'Four'},
   els=[Z('cr_deck', at=0, title='Battle Deck', cols=4, w=200, cards=[dict(c_, lvl='Level 1', at=['eight', -.5 + i * .1], **({'glowAt': ['four', -.2 + i * .1]} if i < 4 else {'dimAt': ['four', -.1]})) for i, c_ in enumerate([KN, AR_, GI, MU, PR, BOM, GOB, MP])], foot='Four in your hand at any time', footAt=['four', -.3])]),
 B('elixir', ['p2_04'], cues={'cost': 'costs elixir', 'fills': 'fills by itself', 'ten': 'ten'},
   els=[ARENA(at=0, zoom=[1.04, 1.08], shift=[0, -60], elixir={'at': ['fills', -1.6], 'start': 0, 'rate': .52, 'show': .1}, hand=[KN, AR_, GI, MU], tips=[{'text': 'Every card costs elixir', 'x': 960, 'y': 690, 'at': ['cost', -.6], 'out': ['fills', -.2]}, {'text': 'Maximum: 10', 'x': 1330, 'y': 930, 'at': ['ten', -.2], 'w': 400}])]),
 B('drop', ['p2_05'], cues={'drop': 'Drop a card', 'troop': 'a troop', 'b': 'a building', 's': 'a spell', 'steer': 'cannot steer'},
   els=[ARENA(at=0, elixir={'at': 0, 'start': 9, 'spend': [{'at': ['drop', .5], 'n': 5}, {'at': ['b', .1], 'n': 4}]}, hand=[dict(GI, useAt=['drop', .5], then=PR), AR_, dict(k='s_c_tesla', cost=4, rar='c', useAt=['b', .1], then=KN), MU],
              drops=[dict(GI, u=.2, v=.62, at=['drop', .5], to=[.2, .26], walk=7, label='Troop', labAt=['troop', -.1]), dict(k='s_c_tesla', u=.62, v=.68, at=['b', .1], label='Building', labAt=['b', .9])],
              tips=[{'text': 'After that, you cannot steer it', 'x': 960, 'y': 110, 'at': ['steer', -.6], 'tail': None, 'w': 700}])]),
 B('crown', ['p2_06'], cues={'knock': 'Knock down', 'crown': 'a crown', 'king': "king's tower", 'all': 'all three'},
   els=[ARENA(at=0, hand=None, next=None, crowns={'r': [], 'b': [['crown', -.2], ['all', -.1], ['all', .1]]}, tw={'rl': {'frac': .25, 'hitAt': ['knock', -.3], 'hitTo': 0, 'hitDur': .9, 'fallAt': ['crown', -.5]}, 'rk': {'frac': .5, 'hitAt': ['king', -.4], 'hitTo': 0, 'hitDur': 1.2, 'fallAt': ['all', -.3]}, 'rr': {'fallAt': ['all', -.1]}},
              drops=[dict(HOG, side='b', u=.2, v=.3, at=-3, to=[.2, .24], walk=1), dict(GI, side='b', u=.45, v=.3, at=-3, to=[.5, .15], walk=3)],
              banner=[{'text': 'Three crowns', 'at': ['all', .2], 'out': 99, 's': 120}])]),
 B('clock', ['p2_07', 'p2_08'], cues={'three': 'three minutes', 'final': 'final minute', 'twice': 'twice as fast', 'level': 'level at the end', 'over': 'overtime', 'next': 'next tower'},
   els=[ARENA(at=0, zoom=[1.0, 1.06], clock={'from': 64, 'at': 0, 'speed': 1}, elixir={'at': 0, 'start': 2, 'x2At': ['final', .6]}, hand=HAND, crowns={'r': [-1], 'b': [-1]}, tw={'rl': {'fallAt': -5, 'hp': False}, 'br': {'fallAt': -5, 'hp': False}},
              banner=[{'text': 'x2 Elixir', 'at': ['final', .5], 'out': ['level', -.4], 'c': '#ff8df5'}, {'text': 'Overtime!', 'sub': 'The next tower to fall decides it', 'at': ['over', -.2], 'out': 99, 'ss': 46}])]),
 B('troph', ['p2_09'], cues={'win': 'Win', 'tr': 'trophies', 'ar': 'arenas'},
   els=[Z('cr_road', at=0, title='Trophy Road', f0=0, go=[{'at': ['tr', -.2], 'i': 1}, {'at': ['ar', -.4], 'i': 3, 'd': 1.8}], stops=[{'sp': 's_a_goblin', 'label': 'Goblin Stadium', 'ls': 40}, {'sp': 's_a_bone', 'label': 'Bone Pit', 'ls': 40}, {'sp': 's_a_spell', 'label': 'Spell Valley', 'ls': 40}, {'sp': 's_a_royal', 'label': 'Royal Arena', 'ls': 40}, {'sp': 's_a_frozen', 'label': 'Frozen Peak', 'ls': 40}, {'sp': 's_a_legend', 'label': 'Legendary Arena', 'ls': 40}])]),
 B('chest', ['p2_10', 'p2_11'], cues={'chest': 'a chest', 'biz': 'the business', 'silver': 'silver chest', 'three': 'three hours', 'gold': 'golden one', 'eight': 'eight', 'four': 'four slots'},
   els=[P('ls_heist', 0, pos='50% 46%', zoom=[1.1, 1.02]),
        Z('cr_chest', at=['silver', -.5], title='Chest slots', slots=[{'k': 's_ch_silver', 'name': 'Silver Chest', 'time': '3h 00m', 'secs': 10800, 'run': ['three', .3], 'speed': 40, 'at': ['silver', -.3]}, {'k': 's_ch_gold', 'name': 'Golden Chest', 'time': '8h 00m', 'at': ['gold', -.2]}, {'at': 99}, {'at': 99}], foot='Only four slots', footAt=['four', -.4])]),
 B('gems', ['p2_12'], cues={'held': 'held cards', 'str': 'stronger', 'gems': 'Gems', 'real': 'real money', 'skip': 'skipped'},
   els=[Z('cr_chest', at=0, title='Chest slots', slots=[{'k': 's_ch_silver', 'name': 'Silver Chest', 'time': '2h 41m', 'at': -1, 'openAt': ['skip', .2]}, {'k': 's_ch_gold', 'name': 'Golden Chest', 'time': '8h 00m', 'at': -1}, {'k': 's_ch_giant', 'name': 'Giant Chest', 'time': '12h 00m', 'at': -1}, {'k': 's_ch_magic', 'name': 'Magical Chest', 'time': '12h 00m', 'at': -1}],
        gem={'at': ['gems', -.3], 'text': 'Open now', 'pressAt': ['skip', 0]}, foot='Gems cost real money', footAt=['real', -.3])]),
 B('soft', ['p2_13', 'p2_13b', 'p2_14'], cues={'d': '4th of January', 'nine': 'nine countries', 'ca': 'Canada', 'au': 'Australia', 'fi': 'Finland', 'and': 'Android', 'n': '42 cards'},
   els=[P('iphone6s2', 0), 
        Z('cr_phone', at=['d', -.3], src='ls_orig', title='4 January 2016', sub='A test, in nine countries', subAt=['nine', -.3], chips=[{'text': 'Canada', 'at': ['ca', -.2]}, {'text': 'Australia', 'at': ['au', -.2]}, {'text': 'Finland', 'at': ['fi', -.3]}, {'text': 'Android: 16 February', 'at': ['and', -.2], 'c': 'green'}, {'text': '42 cards', 'at': ['n', -.3], 'c': 'gold'}])]),
 B('world', ['p2_15'], cues={'short': 'short', 'eight': 'eight weeks', 'd': '2nd of March', 'ww': 'worldwide'},
   els=[P('ka_bday4', 0, zoom=[1.1, 1.0]),
        Z('cr_result', at=['d', -.4], title='2 March 2016', top='About eight weeks after the test began', who='Released worldwide', subAt=['ww', -.5], crowns=[['ww', -.3], ['ww', -.1], ['ww', .1]])]),
 B('leg', ['p2_16'], cues={'six': 'six more', 'new': 'new kind', 'leg': 'legendary'},
   els=[Z('cr_deck', at=0, title='Added at launch', cols=3, w=250, cards=[dict(k='s_c_minipekka', rar='r', cost=4, at=.2, name='One of six new cards'), dict(PRI, at=['six', .3], glowAt=['leg', 0], name='Princess'), dict(ICE, at=['six', .5], glowAt=['leg', .1], name='Ice Wizard')], foot='A new kind of card: the legendary', footAt=['new', -.2])]),
 B('top', ['p2_17'], cues={'rel': 'At release', 'dl': 'most downloaded', 'top': 'top earning', 'us': 'American'},
   els=[P('phones5', 0), Z('cr_board', at=['dl', -.4], title='App Store, United States', top='At release, March 2016', w=1200, rows=[{'rank': 1, 'sp': 's_logo', 'name': 'Most downloaded app', 'sub': 'Clash Royale', 'at': ['dl', -.2], 'hl': ['dl', 0]}, {'rank': 1, 'sp': 's_logo', 'name': 'Top earning app', 'sub': 'Clash Royale', 'at': ['top', -.2], 'hl': ['top', 0]}])]),
 B('ten', ['p2_18'], post=.9, cues={'lead': 'game lead', 'ten': 'last ten', 'seven': 'seven', 'two': 'two more', 'one': 'Only one'},
   els=[P('hq3', 0), Z('cr_elixir', at=['ten', -.5], title="Supercell's last ten games", marks=[{'from': 0, 'to': 6, 'at': ['seven', 0], 'kind': 'x'}, {'from': 7, 'to': 8, 'at': ['two', 0], 'kind': 'x'}, {'from': 9, 'to': 9, 'at': ['one', 0], 'kind': 'gold'}],
        labels=[{'from': 0, 'to': 6, 'at': ['seven', .5], 'text': 'Killed as prototypes', 's': 44}, {'from': 7, 'to': 8, 'at': ['two', .5], 'text': 'Killed\nafter testing', 's': 38}, {'from': 9, 'to': 9, 'at': ['one', .5], 'text': 'Released', 's': 44, 'c': '#ffe98a'}])]),
]
# ---------------------------------------------------------------- 3: A Billion Dollars
_PART = 3
P3 = [
 CH(3, 'A Billion Dollars', 'How much can a three minute\ngame earn in a year?', sp='s_a_royal', tone='gold'),
 B('est', ['p3_01'], pre=.4, enter='fade', cues={'pub': 'does not publish', 'est': 'estimates', 'am': 'AppMagic', 'st': 'Sensor Tower'},
   els=[P('hq', 0), P('statue2', ['est', -.3]),
        Z('cr_board', at=['am', -.5], title='Where the numbers come from', top='Estimates of player spending, not company accounts', w=1100, rows=[{'icon': 'coin', 'name': 'AppMagic', 'sub': 'Analyst firm', 'at': ['am', -.2]}, {'icon': 'coin', 'name': 'Sensor Tower', 'sub': 'Analyst firm', 'at': ['st', -.2]}])]),
 B('march', ['p3_02', 'p3_03'], cues={'m': 'March 2016', 'n': '151 million', 'apr': 'April', 'n2': '99 million'},
   els=[P('ka_gems', 0, zoom=[1.08, 1.0]),
        Z('cr_chest', at=['n', -1.0], title='Player spending, 2016', one={'k': 's_ch_giant', 'open': 's_ch_gianto', 'at': ['n', -.9], 'shakeAt': ['n', -.7], 'openAt': ['n', -.15], 'y': 150, 'w': 380, 'items': [{'top': 'March, its first month', 'pre': '$', 'to': 151, 'unit': 'M', 'c': 'gold', 's': 120, 'dur': .9}, {'top': 'April', 'pre': '$', 'to': 99, 'unit': 'M', 's': 120, 'dur': .8, 'at': ['n2', -.2]}]})]),
 B('billion', ['p3_04', 'p3_05'], cues={'st': 'Sensor Tower', 'n': '1 billion', 'yr': 'less than a year', 'el': 'eleven months', 'five': 'five times'},
   els=[Z('cr_towers', at=0, title='Gross revenue, first eleven months', top='Sensor Tower estimate', H=440, bw=200, items=[{'label': 'Clash of Clans', 'sub': 'Its own first 11 months', 'frac': .2, 'val': '', 'c': 'grey', 'at': ['el', .3]}, {'label': 'Clash Royale', 'sub': 'Over $1 billion in under a year', 'frac': 1, 'val': 'About 5x', 'c': 'gold', 'at': ['five', -.3], 'hl': ['five', 0], 'dur': 1.3}],
          big={'at': ['n', -.3], 'text': '$1B', 's': 200, 'y': 330, 'sub': 'In less than a year', 'out': ['el', -.2], 'x': 1500})]),
 B('tencent', ['p3_06', 'p3_07'], cues={'d': '21st of June', 'tc': 'Tencent', 'p': '84.3 percent', 'price': '8.6 billion', 'four': 'four games', 'v': '10.2 billion'},
   els=[P('shenzhen', 0), P('tencent', ['tc', -.3]),
        Z('cr_shop', at=['p', -.6], title='21 June 2016', top='Three months after the launch', iw=520, ih=600, items=[{'name': 'Share of Supercell', 'big': '84.3%', 'bs': 120, 'qty': 'Up to. Buyer: Tencent', 'price': '$8.6B', 'at': ['p', -.4], 'pressAt': ['price', .7], 'sold': 'Agreed'}], foot='Whole company, four games: about $10.2B', footAt=['v', -.8])]),
 B('awards', ['p3_08', 'p3_09'], cues={'gp': 'Google Play', 'as': 'App Store', 'bafta': 'BAFTA', 'aud': 'audience'},
   els=[P('gplaybooth', 0),
        Z('cr_result', at=['gp', -.5], title='Awards', crowns=[['gp', 0], ['as', -.2], ['bafta', -.1]], labels=[{'text': 'Google Play Awards', 'sub': 'Best game, 2016', 's': 36}, {'text': 'App Store', 'sub': 'Game of the year, 2016', 's': 36}, {'text': 'BAFTA', 'sub': 'Audience award, 2017', 's': 36}])]),
 B('y2016', ['p3_10', 'p3_10b'], cues={'n': '862 million', 'own': 'own revenue', 'b': '2.3 billion', 'same': 'the same', 'half': 'about half', 'not': 'had not existed'},
   els=[P('ka_rock', 0, zoom=[1.1, 1.0]),
        Z('cr_elixir', at=['own', -.5], title='Supercell revenue, 2016: $2.3 billion', tone='gold', bar={'at': ['half', -.3], 'frac': .5, 'c': 'gold', 'label': 'About half: Clash Royale (outside estimates)', 'rest': 'Everything else'}, foot='A game that had not existed a year earlier', footAt=['not', -.6],
          big={'at': ['n', -.3], 'pre': '$', 'to': 862, 'unit': 'M', 's': 190, 'y': 330, 'top': 'Clash Royale, 2016', 'out': ['own', -.4]})]),
 B('y2017', ['p3_11', 'p3_12', 'p3_13'], cues={'n': '940 million', 'best': 'best year', 'dec': 'December 2017', 'n2': '80 million', 'seven': 'seven years'},
   els=[P('ka_bday6', 0, zoom=[1.1, 1.0]),
        Z('cr_towers', at=['n', -.6], title='Player spending by year', top='AppMagic estimates', H=430, bw=180, items=[{'label': '2016', 'frac': .917, 'pre': '$', 'to': 862, 'unit': 'M', 'at': ['n', -.5]}, {'label': '2017', 'sub': 'Still the best year', 'frac': 1, 'pre': '$', 'to': 940, 'unit': 'M', 'c': 'gold', 'at': ['n', -.2], 'hl': ['best', -.2]}]),
        P('ls_xmas', L('p3_12', -.2), pos='50% 40%', zoom=[1.02, 1.1]),
        Z('cr_chest', at=['n2', -.9], title='December 2017', one={'k': 's_ch_magic', 'at': ['n2', -.8], 'shakeAt': ['n2', -.6], 'openAt': ['n2', -.15], 'w': 360, 'y': 170, 'items': [{'pre': '$', 'to': 80, 'unit': 'M', 'c': 'purple', 's': 130, 'dur': .7, 'top': 'In one month', 'sub': 'Not matched for more than seven years', 'w': 760}]})]),
 B('sport', ['p3_14'], post=.9, cues={'money': 'money came in', 'else': 'something else', 'sport': 'A sport'},
   els=[P('crl', 0, zoom=[1.02, 1.1], what='Clash Royale League World Finals stage, 2024'), P('twitchcon', ['sport', -.4], what='TwitchCon, 2016')]),
]
# ---------------------------------------------------------------- 4: The Crown
_PART = 4
P4 = [
 CH(4, 'The Crown', 'Can a phone game\nbecome a sport?', sp='s_a_legend', tone='gold'),
 B('hel', ['p4_01'], pre=.4, enter='fade', cues={'small': 'small', 'd': '16th of April', 'six': 'six weeks', 'hel': 'Helsinki'},
   els=[P('helsinki2', 0), P('jatkasaari', ['six', -.2]), P('hq', ['hel', -.9])]),
 B('prize', ['p4_02'], cues={'n': 'About 200', 'pool': '15,000', 'fin': 'Finnish', 'won': '10,000'},
   els=[Z('cr_board', at=0, title='Helsinki, 16 April 2016', w=1150, rows=[{'icon': 'crown', 'name': 'Top players', 'val': 'About 200', 'at': ['n', -.2]}, {'icon': 'coin', 'name': 'Prize pool', 'val': '€15,000', 'at': ['pool', -.5]}, {'icon': 'trophy', 'name': 'The winner, a Finnish player', 'val': '€10,000', 'at': ['fin', -.2], 'hl': ['won', -.2]}])]),
 B('open', ['p4_03', 'p4_04'], cues={'big': 'bigger', 'wc': 'world championship', 'any': 'anybody', 'inside': 'inside the game', 'n': '27.4 million'},
   els=[P('players', 0), P('players2', ['any', -.3]),
        ARENA(at=L('p4_04', -.5), hand=None, next=None, hud=False, zoom=[1.02, 1.1], drops=[dict(c_, side='b', u=.12 + .11 * i, v=.95, at=L('p4_04', -.4 + i * .12), dep=.5, to=[.12 + .11 * i, .56 + (i % 3) * .06], walk=3) for i, c_ in enumerate([KN, AR_, GI, MU, PR, GOB, BOM, MP])],
              banner=[{'text': '27.4M', 'sub': 'people entered', 'at': ['n', -.2], 'out': 99, 's': 210, 'ss': 64, 'y': 230}])]),
 B('london', ['p4_05'], cues={'six': 'Sixteen', 'd': '3rd of December', 'cb': 'Copper Box', 'op': 'Olympic Park'},
   els=[P('olympicpark', 0), P('copperbox', ['d', -.2]), P('copperbox_in', ['cb', -.1]), P('copperbox2', ['op', -.4])]),
 B('winner', ['p4_06'], cues={'w': 'winner', 'six': 'sixteen years', 'mx': 'Mexico', 'n': '150,000'},
   els=[P('mexico', 0),
        Z('cr_result', at=['mx', -.4], title='World Champion', top='London, 3 December 2017', crowns=[['mx', -.1], ['mx', .15], ['n', -.3]], who='16 years old, from Mexico', subAt=['mx', -.1], rows=[{'icon': 'coin', 'label': 'Prize', 'pre': '$', 'to': 150000, 'at': ['n', -.3], 'dur': 1.0}])]),
 B('crl', ['p4_07'], cues={'crl': 'Clash Royale League', 'not': 'Not single', 'teams': 'Teams'},
   els=[P('crl', 0, zoom=[1.0, 1.06], what='Clash Royale League World Finals stage, 2024', label='The Clash Royale League', sub='Launched in 2018', labAt=['crl', -.3]), P('crl23', ['teams', -.5], what='Clash Royale League World Finals, 2023')]),
 B('qual', ['p4_08'], cues={'n': '25 million', 'few': 'Fewer than 7,000'},
   els=[Z('cr_board', at=0, title='Qualifying, inside the game', top='Clash Royale League, 2018', w=1250, rows=[{'icon': 'crown', 'name': 'Players who tried', 'val': 'More than 25M', 'at': ['n', -.4]}, {'icon': 'trophy', 'name': 'Got through', 'val': 'Fewer than 7,000', 'at': ['few', -.3], 'hl': ['few', 0]}])]),
 B('clubs', ['p4_09', 'p4_10'], cues={'f': 'Fnatic', 'tl': 'Team Liquid', 'c9': 'Cloud9', 't': '100 Thieves', 'forty': 'Forty', 'five': 'five regions'},
   els=[P('fnatic', 0),
        Z('cr_board', at=['f', -.4], title='Clubs that signed up', w=1100, rh=96, rows=[{'sp': 's_lg5', 'name': 'Fnatic', 'at': ['f', -.2]}, {'sp': 's_lg4', 'name': 'Team Liquid', 'at': ['tl', -.2]}, {'sp': 's_lg6', 'name': 'Cloud9', 'at': ['c9', -.2]}, {'sp': 's_lg7', 'name': '100 Thieves', 'at': ['t', -.2]}], foot='40 professional teams, 5 regions', footAt=['forty', -.2])]),
 B('tokyo', ['p4_11'], cues={'tok': 'Tokyo', 'd': '1st of December', 'pool': '1 million', 'nova': 'Nova'},
   els=[P('tokyo', 0), P('makuhari', ['d', -.3]),
        Z('cr_result', at=['pool', -.6], title='World Finals 2018', top='Tokyo, 1 December 2018', crowns=[['nova', -.2], ['nova', 0], ['nova', .2]], who='Nova Esports, from China', subAt=['nova', -.2], rows=[{'icon': 'coin', 'label': 'Prize pool', 'text': '$1 million', 'at': ['pool', -.3]}])]),
 B('la', ['p4_12'], cues={'la': 'Los Angeles', 'tl': 'Team Liquid'},
   els=[P('la', 0), P('shrine', ['la', -.7], what='The Shrine Auditorium, Los Angeles'), Z('cr_board', at=['tl', -.15], title='World champions', w=1100, rows=[{'sp': 's_kl1', 'name': 'Nova Esports', 'sub': 'Tokyo', 'val': '2018', 'at': ['tl', -.1]}, {'sp': 's_kl5', 'name': 'Team Liquid', 'sub': 'Los Angeles', 'val': '2019', 'at': ['tl', .15], 'hl': ['tl', .4]}])]),
 B('shrink', ['p4_13'], cues={'fut': 'future', 'but': 'But the game', 'shr': 'shrinking'},
   els=[P('makuhari3', 0, what='Makuhari Messe, where the first world final was held'), ARENA(at=['but', -.3], hand=None, next=None, hud=False, dim=.25, tw={'bk': {'hp': 'The game', 'frac': 1, 'hitAt': ['but', 0], 'hitTo': .35, 'hitDur': 3}, 'bl': {'hp': False}, 'br': {'hp': False}}, tips=[{'text': 'Already shrinking', 'x': 960, 'y': 250, 'at': ['shr', -.5], 'tail': None}])]),
 B('single', ['p4_14'], cues={'y': '2021', 'drop': 'dropped', 'back': 'single players'},
   els=[Z('cr_vs', at=0, foundAt=.2, title='2021: the league drops its teams', left={'name': 'One player', 'sp': 's_tk_b', 'sw': 230}, right={'name': 'One player', 'sp': 's_tk_r', 'sw': 230}, foot='Back to single players', footAt=['back', -.4])]),
 B('light', ['p4_15'], post=.9, cues={'y': '2022', 'hel': 'Helsinki', 'teen': 'teenager', 'eg': 'Egypt', 'name': 'Mohamed Light', 'rem': 'Remember'},
   els=[P('messukeskus', 0), P('cairo', ['eg', -.6]), P('p_light', ['name', -.3], what='Mohamed Light after the 2024 final', label='Mohamed Light', sub='World champion, Helsinki, 2022', labAt=['name', 0])]),
]
# ---------------------------------------------------------------- 5: The Grind
_PART = 5
P5 = [
 CH(5, 'The Grind', 'Why did the money\nkeep falling?', sp='s_a_miner', tone='dark'),
 B('fall', ['p5_01', 'p5_02'], pre=.4, enter='fade', cues={'after': 'After 2017', 'fall': 'started to fall', 'kept': 'kept falling', 'name': 'a name', 'grind': 'The grind'},
   els=[P('ka_miner', 0),
        ARENA(at=['fall', -.5], hand=None, next=None, hud=False, dim=.2, tw={'bk': {'hp': 'Player spending', 'frac': 1, 'hitAt': ['fall', -.2], 'hitTo': .3, 'hitDur': 4.5}, 'bl': {'hp': False, 'fallAt': ['kept', 0]}, 'br': {'hp': False}}, tips=[{'text': 'After 2017', 'x': 960, 'y': 250, 'at': ['fall', -.4], 'out': L('p5_02', 0), 'tail': None}],
              banner=[{'text': 'The grind', 'at': ['grind', -.2], 'out': 99, 's': 170, 'y': 240}])]),
 B('level', ['p5_03', 'p5_04'], cues={'lvl': 'a level', 'ten': '10 percent', 'raise': 'raise a level', 'copies': 'copies', 'gold': 'gold', 'more': 'costs more'},
   els=[Z('cr_card', at=0, card='s_c_knight', rar='c', cost=3, name='Knight', kind='Common', lvl=1, cap='Every card has a level', capAt=.2, lvls=[{'at': ['lvl', .2], 'lvl': 2}, {'at': ['ten', -.2], 'lvl': 3}, {'at': ['raise', .1], 'lvl': 4}, {'at': ['more', -.2], 'lvl': 5}, {'at': ['more', .5], 'lvl': 6}],
          stats=[{'label': 'Each level', 'text': 'About 10% stronger', 'icon': 'trophy', 'at': ['ten', -.3]}, {'label': 'To upgrade, you need', 'text': 'Copies of the card', 'sp': 's_wild', 'at': ['copies', -.2]}, {'label': 'And', 'text': 'Gold', 'icon': 'coin', 'at': ['gold', -.2]}], btn={'text': 'Upgrade', 'at': ['more', -.6], 'pressAt': ['more', -.2], 'note': 'Each level costs more'})]),
 B('hard', ['p5_05'], cues={'years': 'years', 'money': 'money', 'hits': 'hits harder'},
   els=[ARENA(at=0, hand=None, next=None, hud=False, zoom=[1.05, 1.1], drops=[dict(KN, side='b', u=.2, v=.74, at=-1, to=[.2, .56], walk=3.2, label='Level 9', out=['hits', .5]), dict(KN, side='r', u=.2, v=.26, at=-1, to=[.2, .47], walk=3.2, label='Level 13')],
              tips=[{'text': 'Years, or money', 'x': 1250, 'y': 330, 'at': ['years', -.3], 'tail': None, 'w': 480}], banner=[{'text': 'Hits harder', 'at': ['hits', .5], 'out': 99, 's': 110, 'y': 120, 'c': '#ff9a8a'}])]),
 B('meta', ['p5_06'], cues={'new': 'new card', 'weak': 'weak one', 'tr': 'trophies', 'stop': 'stopped trying'},
   els=[P('ka_skarmy', 0), Z('cr_deck', at=['new', .1], title='Your deck', cols=4, w=200, cards=[dict(c_, at=['new', .2 + i * .05], **({'tag': 'New', 'tagAt': ['new', -.2], 'dimAt': ['weak', -.2]} if i == 7 else {'glowAt': ['weak', .2]})) for i, c_ in enumerate([KN, AR_, GI, MU, PR, BOM, GOB, WIZ])], foot='So people stopped trying', footAt=['stop', -.5])]),
 B('balance', ['p5_06b'], cues={'reb': 'rebalanced', 'month': 'once a month', 'used': 'was used', 'won': 'it won', 'stop': 'did not stop'},
   els=[P('ka_chef', 0), Z('cr_board', at=['month', -.5], title='Balance changes', top='About once a month', w=1250, rows=[{'sp': 's_c_knight', 'name': 'How often each card is used', 'at': ['used', -.6]}, {'sp': 's_crown', 'name': 'How often it wins', 'at': ['won', -.5]}], foot='It did not stop the slide', footAt=['stop', -.3])]),
 B('adds', ['p5_07', 'p5_08'], cues={'add': 'adding things', 'cw': 'Clan Wars', 'july': 'July 2019', 'seasons': 'monthly seasons', 'pass': 'Pass Royale', 'n': '35 tiers'},
   els=[P('ka_heal', 0),
        Z('cr_road', at=['cw', -.6], title='Supercell kept adding things', f0=0, go=[{'at': ['july', -.2], 'i': 1}], stops=[{'sp': 's_lg8', 'w': 300, 'label': 'Clan Wars', 'sub': 'April 2018'}, {'sp': 's_goldpass', 'w': 280, 'label': 'Pass Royale', 'sub': 'July 2019, with monthly seasons'}, {'sp': 's_cw2', 'w': 280, 'label': 'Clan Wars 2', 'sub': '2020'}]),
        Z('cr_pass', at=['pass', .5], title='Pass Royale', top='July 2019', lanes=[{'name': 'Pass', 'sp': 's_goldpass', 'c': 'gold', 'items': [{'sp': 's_ch_gold'}, {'icon': 'coin'}, {'sp': 's_wild'}, {'icon': 'gem'}, {'sp': 's_ch_light'}, {'icon': 'coin'}, {'sp': 's_em_laugh'}, {'sp': 's_ch_legend'}, {'icon': 'coin'}]}], count={'at': ['n', -.4], 'to': 35, 'dur': 1.0, 'label': 'tiers of rewards', 'y': 760})]),
 B('trend', ['p5_09'], cues={'lift': 'lifted', 'start': 'start of each season', 'down': 'stayed down'},
   els=[P('ka_bm', 0), Z('cr_towers', at=['start', -.9], title='Revenue, season by season', top='The shape described by one analysis, not exact figures', H=400, bw=110, items=[{'label': 'Season', 'val': 'Pass', 'frac': f, 'c': 'gold' if i % 2 == 0 else 'grey', 'at': ['start', -.7 + i * .18], 'vs': 30, 'ls': 30} if i % 2 == 0 else {'label': '', 'val': '', 'frac': f, 'c': 'grey', 'at': ['start', -.7 + i * .18]} for i, f in enumerate([.9, .6, .8, .5, .7, .42, .6, .34])], foot='The trend stayed down', footAt=['down', -.4])]),
 B('cw2', ['p5_10'], cues={'y': '2020', 'cw': 'Clan Wars 2', 'muted': 'muted'},
   els=[P('ls_cw2', 0, pos='50% 45%'), Z('cr_result', at=['muted', -1.4], win=False, title='Clan Wars 2', top='2020', who='Response in revenue: "muted"', sub='One analysis', subAt=['muted', -.2])]),
 B('three', ['p5_11'], cues={'july': 'July 2020', 'n': '3 billion', 'dl': '469 million'},
   els=[P('s7b', 0), Z('cr_chest', at=['n', -1.7], title='July 2020, Sensor Tower estimate', one={'k': 's_ch_champ', 'at': ['n', -1.6], 'shakeAt': ['n', -1.3], 'openAt': ['n', -.2], 'w': 380, 'y': 170, 'items': [{'top': 'Lifetime spending', 'text': 'Over $3B', 'c': 'gold', 's': 110}, {'top': 'Downloads', 'text': 'About 469M', 's': 110, 'at': ['dl', -.3]}]})]),
 B('rank', ['p5_12'], cues={'one': 'number one', 'june': 'that June', 'n': 'number 63'},
   els=[P('phones5', 0), Z('cr_board', at=['one', -.3], title='Top earning mobile games', top='June 2020', w=1200, rows=[{'rank': 1, 'sp': 's_logo', 'name': 'Where it once was', 'at': ['one', -.1], 'dimAt': ['june', 0]}, {'rank': '...', 'name': '', 'at': ['june', -.2]}, {'rank': 63, 'sp': 's_logo', 'name': 'Clash Royale', 'at': ['n', -.3], 'hl': ['n', 0]}])]),
 B('low21', ['p5_13'], cues={'low': 'lowest revenue', 'gd': 'game director', 'cm': 'community manager'},
   els=[P('bridge2', 0),
        Z('cr_chat', at=['gd', -.9], clan='The Clash Royale team', info='Around the start of 2021', badge='s_lg3', msgs=[{'kind': 'sys', 'c': '#b02a20', 'text': 'Revenue: the lowest it had ever been', 'at': ['gd', -.8]}, {'kind': 'sys', 'c': '#b02a20', 'text': 'The game director has left', 'at': ['gd', .3]}, {'kind': 'sys', 'c': '#b02a20', 'text': 'The main community manager has left', 'at': ['cm', -.2]}])]),
 B('recover', ['p5_14'], post=.9, cues={'rec': 'recovery', 'ar': 'New arenas', 'mi': 'Magic items', 'oct': 'October', 'big': 'biggest change'},
   els=[Z('cr_road', at=0, title='2021: a small recovery', f0=0, go=[{'at': ['mi', -.2], 'i': 1}, {'at': ['oct', -.2], 'i': 2}], stops=[{'sp': 's_a_serenity', 'label': 'New arenas'}, {'sp': 's_wild', 'w': 250, 'label': 'Magic items'}, {'card': 's_c_gk', 'rar': 'ch', 'label': 'October', 'sub': 'The biggest change yet', 'subAt': ['big', -.3]}])]),
]
# ---------------------------------------------------------------- 6: Level 14
_PART = 6
P6 = [
 CH(6, 'Level 14', 'What happens when you move\nthe finish line?', sp='s_a_kitchen', tone='purple'),
 B('max', ['p6_01', 'p6_02'], pre=.4, enter='fade', cues={'five': 'five years', 'n': 'was 13', 'reach': 'reached it', 'd': '21st of October', 'l14': 'level 14'},
   els=[P('ka_tower1', 0), Z('cr_card', at=['n', -1.3], card='s_c_knight', rar='c', cost=3, name='Knight', kind='Common', lvl=13, lvls=[{'at': ['l14', -.1], 'lvl': 14}], cap='The highest level', stats=[{'label': '2016 to 2021', 'text': 'Level 13', 'icon': 'trophy', 'at': ['n', -.3]}, {'label': 'Plenty of players', 'text': 'Had reached it', 'sp': 's_crown', 'at': ['reach', -.5]}, {'label': 'Announced 21 October 2021', 'text': 'Level 14', 'sp': 's_wild', 'at': ['l14', -.2]}])]),
 B('slash', ['p6_03'], cues={'just': 'Just before', 'sr': 'Slash Royale', 'half': 'half price', 'spent': 'spent their gold', 'tr': 'tricked'},
   els=[P('ka_snowball', 0), Z('cr_shop', at=['sr', -.5], title='Slash Royale', top='An event, just before the announcement', iw=480, ih=580, items=[{'name': 'Upgrades', 'card': 's_c_knight', 'rar': 'c', 'big': 'Half price', 'bs': 72, 'price': 'Upgrade', 'at': ['sr', -.2], 'pressAt': ['spent', -.1], 'sold': 'Gold spent', 'tag': 'Half off', 'tagAt': ['half', -.2]}], foot='Then came a level that needed more', footAt=['tr', -.4])]),
 B('boycott', ['p6_04'], cues={'boy': 'boycott', 'one': 'one-star', 'both': 'both app stores'},
   els=[P('iphone6s', 0, b=.6), Z('cr_emote', at=.1, veil=.3, items=[{'k': 's_em_grr', 'x': 140, 'y': 160, 's': 280, 'text': 'Boycott', 'ts': 70, 'at': ['boy', -.3]}, {'k': 's_em_down', 'x': 900, 'y': 520, 's': 280, 'text': 'One star.\nOn both app stores', 'ts': 54, 'at': ['one', -.3], 'right': False}])]),
 B('sorry', ['p6_05'], cues={'next': 'next day', 'ap': 'apologised', 'mis': 'unintentional mistake', 'comp': 'compensation'},
   els=[P('hq2', 0), Z('cr_chat', at=['ap', -.9], clan='Clash Royale', info='22 October 2021', badge='s_lg4', msgs=[{'name': 'Community manager', 'role': 'Supercell', 'sp': 's_em_cry', 'text': 'An apology', 'at': ['ap', -.3]}, {'kind': 'sys', 'c': '#3b5f8f', 'text': 'Supercell: "an unintentional mistake"', 'at': ['mis', -.4]}, {'kind': 'sys', 'text': 'Compensation offered', 'at': ['comp', -.3]}])]),
 B('champ', ['p6_06'], cues={'any': 'anyway', 'ch': 'the champion', 'xmas': 'Christmas', 'slid': 'slid again'},
   els=[P('ls_champions', 0, pos='50% 38%'),
        Z('cr_deck', at=['ch', -.5], title='A new kind of card: the champion', cols=2, w=300, cards=[dict(k='s_c_gk', rar='ch', cost=4, at=['ch', -.3], name='Golden Knight'), dict(k='s_c_sk', rar='ch', cost=4, at=['ch', -.1], name='Skeleton King')], foot='Revenue peaked at Christmas. Then it slid again', footAt=['xmas', -.4])]),
 B('three22', ['p6_07'], cues={'own': 'own leads', 'y': '2022', 'three': 'only three'},
   els=[P('ka_pancakes', 0), Z('cr_elixir', at=['y', -.6], title='Truly new content in all of 2022', n=3, marks=[{'from': 0, 'to': 2, 'at': ['three', -.2], 'kind': 'gold', 'per': .25}], labels=[{'from': 0, 'to': 2, 'at': ['three', .6], 'text': 'Three pieces', 's': 60}], foot="As the game's own leads later admitted", footAt=['three', .9])]),
 B('feb23', ['p6_08'], cues={'feb': 'February 2023', 'n': '8.3 million'},
   els=[ARENA(at=0, hand=None, next=None, hud=False, dim=.35, tw={'bk': {'hp': 'Monthly spending', 'frac': .4, 'hitAt': .3, 'hitTo': .07, 'hitDur': 2.4}, 'bl': {'fallAt': -5, 'hp': False}, 'br': {'fallAt': -5, 'hp': False}}, banner=[{'text': '$8.3M', 'sub': 'February 2023', 'at': ['n', -.3], 'out': 99, 's': 190, 'ss': 60, 'y': 250, 'c': '#ff9a8a'}])]),
 B('losers', ['p6_09', 'p6_10'], cues={'next': 'next month', 'name': 'unusual name', 'ufl': 'An Update for Losers', 'took': 'took away'},
   els=[P('ls_books', 0, pos='50% 40%'),
        Z('cr_result', at=['ufl', -.4], win=False, title='An Update for Losers', top='March 2023', who='What players noticed', sub='was what it took away', subAt=['took', -1.2])]),
 B('2v2', ['p6_11'], cues={'two': 'two-versus-two', 'cr': 'crowns', 'ch': 'chests'},
   els=[P('ka_king47', 0), Z('cr_board', at=['cr', -1.2], title='Two versus two', top='Rewards, after the update', w=1150, rows=[{'icon': 'crown', 'name': 'Crowns', 'at': ['cr', -1.0], 'strike': ['cr', -.2], 'val': 'Gone', 'valAt': ['cr', 0], 'vc': '#b02a20'}, {'sp': 's_ch_silver', 'name': 'Chests', 'at': ['cr', -.8], 'strike': ['ch', -.2], 'val': 'Gone', 'valAt': ['ch', 0], 'vc': '#b02a20'}])]),
 B('pass3', ['p6_12'], cues={'split': 'three tiers', 'free': 'free', 'gold': 'gold', 'dia': 'diamond', 'rem': 'Rewards were removed', 'up': 'price went up', 'n': '11.99'},
   els=[P('ka_gems', 0), Z('cr_pass', at=['split', -.2], title='Pass Royale, March 2023', n=8, lanes=[{'name': 'Free', 'c': 'free', 'at': ['free', -.2], 'items': [{'icon': 'coin'}, {'sp': 's_ch_wood'}, {'icon': 'coin'}, {'sp': 's_wild'}], 'removed': [1, 3, 5, 6], 'removeAt': ['rem', -.2]},
        {'name': 'Gold', 'sp': 's_goldpass', 'c': 'gold', 'at': ['gold', -.2], 'items': [{'sp': 's_ch_gold'}, {'icon': 'coin'}, {'sp': 's_wild'}, {'icon': 'gem'}], 'removed': [2, 5], 'removeAt': ['rem', 0]},
        {'name': 'Diamond', 'sp': 's_diapass', 'c': 'diamond', 'at': ['dia', -.2], 'items': [{'sp': 's_ch_legend'}, {'icon': 'gem'}, {'sp': 's_em_laugh'}, {'sp': 's_ch_light'}], 'price': '$11.99', 'note': 'Price up', 'noteAt': ['up', -.2]}])]),
 B('less', ['p6_13'], cues={'pay': 'paying more', 'days': 'Within days', 'disc': 'under discussion'},
   els=[P('ls_pekka', 0, pos='50% 35%', b=.6), Z('cr_emote', at=.1, veil=.3, items=[{'k': 's_em_beg', 'x': 130, 'y': 150, 's': 270, 'name': 'Players', 'text': '"Paying more for less"', 'ts': 56, 'at': ['pay', -.4]}, {'k': 's_em_sweat', 'x': 700, 'y': 560, 's': 270, 'name': 'Supercell, within days', 'text': 'Changes are under discussion', 'ts': 48, 'at': ['days', -.2]}])]),
 B('next', ['p6_14'], post=.9, cues={'seven': 'seven years', 'low': 'lowest point', 'angry': 'angry', 'add': 'add something', 'pow': 'more powerful'},
   els=[P('ls_bone', 0, pos='50% 55%'), P('ls_evo', ['add', -.4], pos='50% 36%', zoom=[1.12, 1.0])]),
]
# ---------------------------------------------------------------- 7: Evolution
_PART = 7
P7 = [
 CH(7, 'Evolution', 'Can a new power fix\nan old problem?', sp='s_a_electro', tone='purple'),
 B('evo', ['p7_01', 'p7_02'], pre=.4, enter='fade', cues={'d': '19th of June', 'ce': 'Card Evolution', 'old': 'old card', 'new': 'new power', 'play': 'Play it', 'back': 'comes back'},
   els=[P('ls_evo2', 0, pos='50% 36%'),
        Z('cr_card', at=['old', -.6], card='s_c_knight', rar='c', cost=3, name='Card Evolution', kind='19 June 2023', tone='purple', swap=[{'at': ['back', -.1], 'k': 's_e_knight', 'rar': 'evo'}], stats=[{'label': 'An evolved card', 'text': 'An old card, a new power', 'sp': 's_evologo', 'at': ['new', -.4]}, {'label': 'In a match', 'text': 'Play it enough times', 'icon': 'drop', 'at': ['play', -.2]}, {'label': 'Then', 'text': 'It comes back stronger', 'sp': 's_crown', 'at': ['back', -.2]}])]),
 B('l15', ['p7_03', 'p7_04'], cues={'cap': 'level cap', 'n': 'to 15', 'elite': 'elite level', 'cur': 'new currency', 'ewc': 'elite wild cards', 'p2w': 'pay to win'},
   els=[Z('cr_card', at=0, card='s_c_knight', rar='c', cost=3, name='Knight', kind='Common', lvl=14, lvls=[{'at': ['n', -.1], 'lvl': 15}], cap='The same update', stats=[{'label': 'The level cap, raised again', 'text': 'Level 15: the elite level', 'icon': 'trophy', 'at': ['n', -.2]}, {'label': 'To reach it, a new currency', 'text': 'Elite wild cards', 'sp': 's_wild', 'at': ['cur', -.2]}], note='Players called the whole thing pay to win', noteAt=['p2w', -1.2])]),
 B('rates', ['p7_05'], cues={'two': 'two weeks', 'back': 'backlash', 'ch': 'changed'},
   els=[P('ls_shock', 0, pos='50% 30%', b=.6), Z('cr_emote', at=.1, veil=.3, items=[{'k': 's_em_grr', 'x': 170, 'y': 170, 's': 260, 'at': .2}, {'k': 's_em_sweat', 'x': 620, 'y': 500, 's': 270, 'name': 'Supercell, within two weeks', 'text': 'Exchange rates changed', 'ts': 54, 'at': ['ch', -.9]}])]),
 B('double', ['p7_06'], cues={'sec': 'second story', 'est': 'estimate', 'dbl': 'doubled', 'a': '250,000', 'b': '500,000'},
   els=[P('ka_exe', 0),
        Z('cr_towers', at=['est', -.4], title='Daily revenue', top="One analyst's estimate", H=430, bw=220, items=[{'label': 'Before evolutions', 'val': '$250,000', 'frac': .5, 'c': 'grey', 'at': ['est', -.2]}, {'label': 'After', 'val': '$500,000', 'frac': 1, 'c': 'gold', 'at': ['b', -.4], 'hl': ['b', 0], 'dur': 1.2}])]),
 B('viral', ['p7_07', 'p7_08'], cues={'exc': 'exciting again', 'viral': 'viral spikes', 'sped': 'sped up', 'three': 'three new', 'month': 'one a month', 'sev': 'several'},
   els=[P('ka_archer', 0), P('ka_ram', ['viral', -.6]), P('ka_gbarrel', ['sped', -.5]),
        Z('cr_road', at=['three', -.5], title='The team sped up', tone='purple', f0=0, go=[{'at': ['month', -.2], 'i': 1}, {'at': ['sev', -.2], 'i': 2}], stops=[{'card': 's_e_skel', 'rar': 'evo', 'label': '2022', 'sub': 'Three new things in a year'}, {'card': 's_e_fire', 'rar': 'evo', 'label': 'Then', 'sub': 'One a month'}, {'card': 's_e_rgiant', 'rar': 'evo', 'label': 'And then', 'sub': 'Several a month'}])]),
 B('pc', ['p7_09'], cues={'oct': 'October 2023', 'pc': 'PC'},
   els=[P('pcsetup', 0), P('gplaybooth', ['pc', .3], label='October 2023', sub='On PC, through Google Play Games', labAt=['pc', .5])]),
 B('lucky', ['p7_09b'], cues={'mar': 'March 2024', 'ld': 'lucky drops', 'daily': 'daily play'},
   els=[Z('cr_chest', at=0, title='March 2024: lucky drops', slots=[{'k': 's_ld1', 'name': 'Lucky drop', 'time': 'Daily play', 'at': ['ld', -.3], 'openAt': ['daily', -.2], 'done': 'A random reward'}, {'k': 's_ld3', 'name': 'Lucky drop', 'time': 'Daily play', 'at': ['ld', -.1], 'openAt': ['daily', 0], 'done': 'A random reward'}])]),
 B('gqj', ['p7_10'], cues={'not': 'Not everything', 'june': 'June 2024', 'gqj': 'Goblin Queen', 'dip': 'a dip'},
   els=[P('ka_gqj_day', 0), P('ka_gqj_night', ['dip', -1.2], label="Goblin Queen's Journey, June 2024", sub='Followed by a dip in monthly players', labAt=['dip', -.8], ls=56)]),
 B('mk', ['p7_11', 'p7_12'], cues={'pat': 'pattern', 'sep': 'September 2024', 'mk': 'Mega Knight', 'free': 'for free', 'week': 'in a week', 'ret': 'returning players'},
   els=[P('ka_mk', 0, zoom=[1.0, 1.08]),
        Z('cr_shop', at=['mk', .5], title='September 2024', iw=500, ih=600, items=[{'name': 'Mega Knight Evolution', 'ns': 36, 'card': 's_e_mk', 'rar': 'evo', 'qty': 'Earned in a week', 'price': 'Free', 'at': ['mk', .6], 'pressAt': ['free', 0], 'sold': 'Free', 'c': 'purple'}], foot='More returning players stayed', footAt=['ret', -.6])]),
 B('hel24', ['p7_13', 'p7_14'], post=.9, cues={'y': '2024', 'home': 'at home', 'peak': 'peak audience', 'n': '140,000', 'five': 'five times'},
   els=[P('messukeskus2', 0), P('crl', ['home', .5], zoom=[1.0, 1.07], what='Clash Royale League World Finals, Helsinki, 2024'),
        Z('cr_towers', at=['n', -.6], title='World final: peak audience', H=430, bw=220, items=[{'label': '2024', 'sub': 'Helsinki', 'val': 'About 140,000', 'frac': .2, 'at': ['n', -.4]}, {'label': 'One year later', 'val': 'Almost 5x', 'frac': 1, 'c': 'gold', 'at': ['five', -.4], 'hl': ['five', 0], 'dur': 1.2}])]),
]
# ---------------------------------------------------------------- 8: The Comeback
_PART = 8
P8 = [
 CH(8, 'The Comeback', 'What brings players back\nafter nine years?', sp='s_a_fest', tone='pink'),
 B('song', ['p8_01', 'p8_02'], pre=.4, enter='fade', cues={'love': 'love song', 'feb': 'February 2025', 'val': "Valentine's", 'mb': 'Michael Bolton', 'left': 'had left', 'back': 'come back'},
   els=[P('roses', 0), P('roses2', ['val', -.3]), P('p_bolton', ['mb', -.2], pos='50% 25%', what='Michael Bolton, 2022', label='Michael Bolton', sub='February 2025: a love song for the players who had left', labAt=['mb', 0], subAt=['left', -.6])]),
 B('gift', ['p8_03', 'p8_04'], cues={'gift': 'a gift', 'free': 'free evolution', 'barb': 'Barbarians', 'chief': 'chief executive', 'start': 'start of the explosion'},
   els=[P('ls_val', 0, pos='50% 40%'), Z('cr_shop', at=['free', -.4], title="Valentine's Day 2025", tone='pink', iw=500, ih=600, items=[{'name': 'Barbarians Evolution', 'ns': 36, 'card': 's_e_barb', 'rar': 'evo', 'qty': 'A gift', 'price': 'Free', 'at': ['free', -.3], 'pressAt': ['barb', .3], 'sold': 'Free', 'c': 'pink'}], foot="Supercell's chief executive: the start of the explosion", footAt=['start', -.8])]),
 B('timers', ['p8_05'], cues={'took': 'took things away', 'spring': 'spring of 2025', 'rem': 'removed', 'nine': 'nine years', 'four': 'four lucky drops'},
   els=[P('hourglass', 0),
        Z('cr_chest', at=['spring', -.4], title='Spring 2025: the chest timers', slots=[{'k': 's_ch_silver', 'name': 'Silver Chest', 'time': '3h 00m', 'at': -1, 'openAt': ['rem', -.2], 'done': 'No timer'}, {'k': 's_ch_gold', 'name': 'Golden Chest', 'time': '8h 00m', 'at': -1, 'openAt': ['rem', -.05], 'done': 'No timer'}, {'k': 's_ch_giant', 'name': 'Giant Chest', 'time': '12h 00m', 'at': -1, 'openAt': ['rem', .1], 'done': 'No timer'}, {'k': 's_ch_magic', 'name': 'Magical Chest', 'time': '12h 00m', 'at': -1, 'openAt': ['rem', .25], 'done': 'No timer'}], foot='Removed, after nine years', footAt=['nine', -.3]),
        Z('cr_chest', at=['four', -.6], title='In their place', slots=[{'k': k_, 'name': 'Lucky drop', 'time': 'Every day', 'at': ['four', -.4 + i * .12]} for i, k_ in enumerate(['s_ld1', 's_ld2', 's_ld3', 's_ld4'])], foot='Four lucky drops a day', footAt=['four', .2])]),
 B('shopgone', ['p8_06'], cues={'shop': 'season shop', 'aim': 'stated aim', 'bar': 'every barrier', 'rew': 'a reward'},
   els=[Z('cr_shop', at=0, title='The season shop', iw=480, ih=560, items=[{'name': 'Season Shop', 'sp': 's_shop', 'sw': 260, 'price': 'Removed', 'bc': 'red', 'at': .2, 'strikeAt': ['shop', .5]}], foot='Stated aim: no barrier between a player and a reward', footAt=['aim', -.3])]),
 B('stream', ['p8_07', 'p8_08'], cues={'apr': 'late April', 'tw': 'Twitch', 'j': 'Jynxzi', 'shoot': 'shooting game', 'joke': 'as a joke', 'n': '40,000', 'other': 'Other big'},
   els=[P('twitchbooth', 0), dict(Z('zveil', at=['j', -.5], o=.62), out=['shoot', -.2]), dict(Z('zwho', at=['j', -.4], photo='p_jynxzi', pw=380, ph=477, pos='50% 30%', name='Jynxzi', role='Streamer on Twitch', note='Photo supplied to the channel'), out=['shoot', -.2]),
        P('r6', ['shoot', -.2], what='Rainbow Six Siege at Gamescom, 2019'),
        Z('cr_board', at=['joke', -.6], title='Twitch, from late April 2025', w=1300, rows=[{'sp': 's_em_phone', 'name': 'Jynxzi, famous for a shooting game', 'sub': 'Begins playing Clash Royale. By one account, as a joke', 's': 40, 'at': ['joke', -.4]}, {'sp': 's_em_cheer', 'name': 'Viewers at a time', 'val': 'About 40,000', 'at': ['n', -.4], 'hl': ['n', 0]}, {'sp': 's_em_clap', 'name': 'Other big streamers', 'val': 'Followed', 'at': ['other', -.2]}])]),
 B('may', ['p8_09'], cues={'may': 'In May', 'p': '66 percent', 'n': '40 million'},
   els=[Z('cr_chest', at=0, title='May 2025', one={'k': 's_ld4', 'at': .1, 'shakeAt': .3, 'openAt': ['p', -.3], 'w': 380, 'y': 170, 'items': [{'top': 'In one month', 'text': 'Up 66%', 's': 110, 'c': 'purple'}, {'top': 'Player spending', 'text': 'About $40M', 's': 110, 'c': 'gold', 'at': ['n', -.4]}]})]),
 B('merge', ['p8_10'], cues={'june': 'end of June', 'mode': 'new mode', 'mt': 'Merge Tactics', 'cm': 'Clash Mini'},
   els=[P('ka_merge2', 0), P('ka_merge', ['mt', -.3], zoom=[1.0, 1.08]), P('ka_riders', ['cm', -1.2])]),
 B('july', ['p8_11'], cues={'july': 'July', 'n': '77 million', 'up': '251 percent', 'share': '45 percent', 'all': "all of Supercell"},
   els=[Z('cr_chest', at=0, title='July 2025', one={'k': 's_ch_legend', 'at': .05, 'shakeAt': .1, 'openAt': ['n', -.3], 'w': 380, 'y': 170, 'items': [{'top': 'Player spending', 'pre': '$', 'to': 77, 'unit': 'M', 'dur': .8, 's': 120, 'c': 'gold'}, {'top': 'On a year earlier', 'text': 'Up 251%', 's': 110, 'c': 'purple', 'at': ['up', -.4]}]}),
        Z('cr_elixir', at=['share', -.6], title="Everything players spent on Supercell's games", bar={'at': ['share', -.3], 'frac': .45, 'label': 'Clash Royale: 45%', 'rest': 'All the other games'})]),
 B('dl', ['p8_12'], cues={'six': 'six months', 'a': '500,000', 'b': '3 million'},
   els=[P('players2', 0), Z('cr_towers', at=['a', -.7], title='Downloads per month', H=430, bw=220, items=[{'label': 'Before', 'val': 'About 500,000', 'frac': .167, 'c': 'grey', 'at': ['a', -.65]}, {'label': 'Six months later', 'val': 'About 3 million', 'frac': 1, 'c': 'gold', 'at': ['b', -.4], 'hl': ['b', 0], 'dur': 1.2}])]),
 B('sept', ['p8_13'], cues={'sep': 'September 2025', 'n': '98 million', 'third': 'third best', 'two': 'first two'},
   els=[Z('cr_board', at=0, title="The best months in the game's history", top='AppMagic, latest estimate', w=1250, rows=[{'rank': 1, 'sp': 's_ch_legend', 'name': 'March 2016', 'sub': 'Its first month', 'at': .3}, {'rank': 2, 'sp': 's_ch_gold', 'name': 'April 2016', 'sub': 'Its second', 'at': .5}, {'rank': 3, 'sp': 's_ch_silver', 'name': 'September 2025', 'val': 'About $98M', 'at': ['sep', -.2], 'hl': ['third', -.2]}])]),
 B('year', ['p8_14', 'p8_14b'], cues={'n': '647 million', 'up': '149 percent', 'best': 'best year since', 'half': 'more than half', 'top': 'top earner', 'eight': 'eight years'},
   els=[Z('cr_towers', at=0, title='Player spending by year', top='AppMagic estimates', H=420, bw=180, items=[{'label': '2016', 'val': '$862M', 'frac': .917, 'c': 'grey', 'at': .2}, {'label': '2017', 'val': '$940M', 'frac': 1, 'c': 'grey', 'at': .35}, {'label': '2025', 'sub': 'Up 149%', 'pre': '$', 'to': 647, 'unit': 'M', 'frac': .688, 'c': 'gold', 'at': ['n', -.5], 'hl': ['n', 0], 'dur': 1.1}], foot='Its best year since 2017', footAt=['best', -.3]),
        Z('cr_elixir', at=['half', -.7], tone='gold', title="Supercell's monthly revenue, autumn 2025", bar={'at': ['half', -.4], 'frac': .55, 'c': 'gold', 'label': 'Clash Royale: more than half', 'rest': 'All the other games'}, foot='The top earner again, after eight years', footAt=['top', -.3])]),
 B('new', ['p8_15'], cues={'new': 'new players', 'n': '500 percent'},
   els=[P('ls_boot', 0, pos='50% 40%'), Z('cr_result', at=['new', -.3], title='New players', top='Supercell, on 2025', crowns=[['n', -.5], ['n', -.3], ['n', -.1]], who='Up almost 500%', subAt=['n', -.3])]),
 B('atl', ['p8_16', 'p8_17'], cues={'aut': 'autumn', 'atl': 'Atlanta', 'n': '698,000', 'ch': 'champion', 'third': 'third time', 'eg': 'Egyptian'},
   els=[P('atlanta', 0), P('gwcc', ['atl', -.2], what='Georgia World Congress Center, Atlanta'),
        Z('cr_result', at=['ch', -.5], title='World Finals 2025', top='Atlanta. Peak audience: about 698,000', crowns=[['third', -.4], ['third', -.2], ['third', 0]], who='Mohamed Light', sub='Champion for the third time', subAt=['third', -.3])]),
 B('explode', ['p8_18'], post=.9, cues={'tenth': 'tenth year', 'hold': 'hold on', 'exp': 'exploded'},
   els=[P('p_paananen', 0, pos='50% 22%', b=.6), Z('cr_emote', at=.1, veil=.15, items=[{'k': 's_em_yeah', 'x': 150, 'y': 420, 's': 250, 'name': 'Ilkka Paananen, February 2026', 'text': '"A game approaching its tenth year\ndidn\'t just hold on. It exploded."', 'ts': 50, 'tw': 1100, 'typed': 3.6, 'at': ['tenth', -.6]}])]),
]
# ---------------------------------------------------------------- 9: We Killed Clash Royale
_PART = 9
HEROES = [dict(k='s_h_knight', rar='hero', cost=3), dict(k='s_h_giant', rar='hero', cost=5), dict(k='s_h_musk', rar='hero', cost=4), dict(k='s_h_minipekka', rar='hero', cost=4), dict(k='s_h_wizard', rar='hero', cost=5), dict(k='s_h_goblin', rar='hero', cost=2)]
P9 = [
 CH(9, 'We Killed\nClash Royale', 'How do you break\na comeback?', sp='s_a_spooky', tone='red'),
 B('top', ['p9_01'], pre=.4, enter='fade', cues={'top': 'at the top', 'hurt': 'hurt the game'},
   els=[P('ka_crown', 0, pos='50% 45%'), P('ka_ultima', ['hurt', -1.6])]),
 B('l16', ['p9_02'], cues={'nov': 'November 2025', 'n': 'level 16', 'dec': 'December', 'h': 'Heroes', 'old': 'old cards'},
   els=[Z('cr_card', at=0, card='s_c_knight', rar='c', cost=3, name='Knight', kind='Common', tone='red', lvl=15, lvls=[{'at': ['n', -.1], 'lvl': 16}], swap=[{'at': ['h', -.1], 'k': 's_h_knight', 'rar': 'hero'}], stats=[{'label': 'November 2025', 'text': 'Card level 16', 'icon': 'trophy', 'at': ['n', -.2]}, {'label': 'December 2025', 'text': 'Heroes', 'sp': 's_crown', 'at': ['h', -.2]}, {'label': 'What a Hero is', 'text': 'A powerful new version\nof an old card', 's': 40, 'icon': 'drop', 'at': ['old', -1.0]}])]),
 B('villains', ['p9_03', 'p9_04'], cues={'exp': 'as expected', 'vil': 'villains', 'when': 'could not tell', 'p2w': 'paying to win'},
   els=[Z('cr_deck', at=0, title='Heroes', tone='red', cols=3, w=210, cards=[dict(c_, at=.15 + i * .08, **({'tag': '?', 'tagAt': ['when', -.2 + i * .08]})) for i, c_ in enumerate(HEROES)], sub='In the designers\' words: "quickly turned into villains"', subAt=['vil', -1.4], foot='It looked, once again, like paying to win', footAt=['p2w', -1.4])]),
 B('jan', ['p9_05'], cues={'jan': 'January 2026', 'p': '49 percent', 'n': '37 million'},
   els=[ARENA(at=0, hand=None, next=None, hud=False, dim=.3, tw={'bk': {'hp': 'Player spending', 'frac': 1, 'hitAt': ['p', -.4], 'hitTo': .51, 'hitDur': 1.4}, 'bl': {'hp': False}, 'br': {'hp': False}}, banner=[{'text': 'Down 49%', 'sub': 'In a single month, January 2026', 'at': ['p', -.3], 'out': ['n', -.5], 's': 150, 'ss': 50, 'y': 230, 'c': '#ff9a8a'}, {'text': '$37M', 'sub': 'January 2026', 'at': ['n', -.4], 'out': 99, 's': 190, 'ss': 56, 'y': 230}])]),
 B('letter', ['p9_06', 'p9_07'], cues={'d': '10th of February', 'ip': 'Ilkka', 'hist': 'historic year', 'dec': 'declining', 'team': 'credited the team', 'str': 'the streamers'},
   els=[P('hq5', 0), P('p_paananen11', ['ip', -.2], pos='50% 28%', label='Ilkka Paananen', sub='10 February 2026: his yearly letter', labAt=['ip', 0]),
        Z('cr_board', at=['hist', -.5], title='The letter', top='10 February 2026', w=1300, rows=[{'icon': 'crown', 'name': 'A historic year for Clash Royale', 'at': ['hist', -.3]}, {'icon': 'trophy', 'name': 'Now declining from its peak', 'c': 'red', 'at': ['dec', -.3]}, {'sp': 's_em_clap', 'name': 'Credit: the team', 'at': ['team', -.2]}, {'sp': 's_em_phone', 'name': 'Credit: the streamers', 'at': ['str', -.6], 'strike': ['str', 0], 'val': 'None', 'valAt': ['str', .2], 'vc': '#b02a20'}])]),
 B('spit', ['p9_08'], cues={'j': 'Jynxzi', 'spit': 'biggest spit', 'mb': 'MrBeast', 'only': 'only started'},
   els=[P('twitchbooth2', 0, b=.55), Z('cr_emote', at=.1, veil=.3, out=['mb', -.3], items=[{'k': 's_em_scream', 'x': 150, 'y': 330, 's': 270, 'name': 'Jynxzi', 'text': '"Probably the biggest spit in the face\nI\'ve ever seen"', 'ts': 52, 'tw': 1100, 'at': ['spit', -.5]}]),
        P('p_mrbeast', ['mb', -.3], what='MrBeast, 2022', label='MrBeast', sub='"I only started playing again because of you"', labAt=['mb', 0], subAt=['only', -.4])]),
 B('sorry', ['p9_09'], cues={'two': 'Two days', 'ap': 'apology', 'mis': 'my mistake', 'no': 'No one'},
   els=[P('p_paananen', 0, pos='50% 22%', b=.6), Z('cr_emote', at=.1, veil=.15, items=[{'k': 's_em_cry', 'x': 150, 'y': 420, 's': 250, 'name': 'Ilkka Paananen, 12 February 2026', 'text': '"That was my mistake.\nNo one else\'s."', 'ts': 60, 'tw': 900, 'typed': 2.4, 'at': ['mis', -.5]}])]),
 B('ten', ['p9_10', 'p9_11'], cues={'d': '2nd of March', 'ten': 'turned ten', 'n': '4.9 billion', 'us': 'United States', 'p': '38 percent'},
   els=[P('ls_b10', 0, pos='50% 30%', zoom=[1.0, 1.1]),
        Z('cr_chest', at=['n', -1.3], title='2 March 2026: ten years old', one={'k': 's_ch_legend', 'at': ['n', -1.2], 'shakeAt': ['n', -1.0], 'openAt': ['n', -.3], 'w': 380, 'y': 170, 'items': [{'top': 'Lifetime spending, AppMagic estimate', 'text': 'Over $4.9B', 's': 110, 'c': 'gold', 'w': 640}, {'top': 'From the United States', 'text': '38%', 's': 110, 'at': ['p', -.3]}]})]),
 B('chaos', ['p9_12'], cues={'mid': 'mid-March', 'ans': 'biggest complaints', 'chaos': 'Chaos', 'most': 'most played'},
   els=[P('ka_hunter', 0), P('ls_chaos', ['chaos', -.6], pos='50% 38%', label='Chaos mode, March 2026', sub='One of the most played temporary modes the game has had', labAt=['chaos', -.2], ls=56)]),
 B('promise', ['p9_13'], cues={'june': 'In June', 'pr': 'a promise', 'no': 'No more', 'six': 'Sixteen'},
   els=[Z('cr_road', at=0, title='The level cap', f0=0, travel=.7, go=[{'at': ['pr', -.4], 'i': 1}, {'at': ['pr', .3], 'i': 2}, {'at': ['no', -.3], 'i': 3}], stops=[{'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 13', 'label': '2016'}, {'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 14', 'label': '2021'}, {'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 15', 'label': '2023'}, {'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 16', 'label': '2025', 'sub': 'The last', 'subAt': ['six', -.2]}], foot='June 2026: no more card levels', footAt=['no', -.3])]),
 B('cologne', ['p9_14', 'p9_15'], cues={'aug': 'August', 'conf': 'conference', 'col': 'Cologne', 'lead': 'design lead', 'end': 'At the end', 'kill': 'we killed', 'q': 'His question', 'how': 'how did we'},
   els=[P('cologne', 0), P('koeln2', ['conf', -.3]), P('devcom', ['lead', -.4]),
        Z('cr_result', at=['end', -.5], win=False, title='Defeat', top="The game's design lead, August 2026", who='"At the end of last year,\nwe killed Clash Royale"', subAt=['end', -.2], rows=[{'label': 'His question to the room', 'text': '"How did we misjudge this so badly?"', 's': 42, 'at': ['how', -.4]}])]),
 B('trust', ['p9_16'], cues={'trust': 'about trust', 'build': 'a while to build', 'break': 'easy to break'},
   els=[P('devcom3', 0), Z('cr_elixir', at=['trust', -.5], title='Trust', tone='dark', bar={'at': ['trust', -.2], 'frac': .62, 'dur': 3.6, 'label': 'It takes a while to build'}, foot='And it is really easy to break', footAt=['break', -.6])]),
 B('shanghai', ['p9_17'], cues={'die': 'did not die', 'nov': 'November 2026', 'sh': 'Shanghai', 'won': 'won again', 'four': 'fourth title', 'n': '200,000'},
   els=[P('shanghai', 0), P('shanghai2', ['sh', -.2]),
        Z('cr_result', at=['won', -.5], title='World Finals 2026', top='Shanghai, November 2026', crowns=[['won', -.2], ['four', -.3], ['four', -.1]], who='Mohamed Light', sub='Champion again: a fourth title', subAt=['four', -.3], rows=[{'icon': 'coin', 'label': 'Prize', 'pre': '$', 'to': 200000, 'at': ['n', -.4], 'dur': .9}])]),
 B('s89', ['p9_18'], cues={'new': 'new season', 'n': 'eighty-ninth'},
   els=[P('ls_comp', 0, pos='50% 34%', zoom=[1.1, 1.0], label='A new season', sub='The 89th', labAt=['new', -.2], subAt=['n', -.2])]),
 B('still', ['p9_19'], cues={'ten': 'Ten years', 'three': 'three minutes', 'tw': 'still three', 'el': 'stops at ten'},
   els=[ARENA(at=0, zoom=[1.0, 1.07], clock={'from': 180, 'at': 0}, elixir={'at': 0, 'start': 6.5, 'rate': .9}, names=['Opponent', 'You'], tips=[{'text': 'Still three minutes', 'x': 1560, 'y': 200, 'at': ['three', -.4], 'tail': 'up', 'w': 460, 'out': ['tw', -.3]}, {'text': 'Still three towers', 'x': 960, 'y': 380, 'at': ['tw', -.3], 'w': 460, 'out': ['el', -.5]}, {'text': 'Elixir still stops at 10', 'x': 1050, 'y': 900, 'at': ['el', -.4], 'w': 520}])]),
 B('around', ['p9_20'], cues={'ar': 'around the match', 'wait': 'wait for', 'pay': 'pay for', 'climb': 'How far'},
   els=[P('ls_classic', 0, pos='50% 60%'),
        Z('cr_chest', at=['wait', -.5], title='What you wait for', slots=[{'k': 's_ch_silver', 'name': 'Silver Chest', 'time': '3h 00m', 'at': -1}, {'k': 's_ch_gold', 'name': 'Golden Chest', 'time': '8h 00m', 'at': -1}, {'k': 's_ld3', 'name': 'Lucky drop', 'time': 'No timer', 'at': -1}, {'k': 's_ld4', 'name': 'Lucky drop', 'time': 'No timer', 'at': -1}]),
        Z('cr_pass', at=['pay', -.5], title='What you pay for', n=8, lanes=[{'name': 'Free', 'c': 'free', 'at': -1, 'fillAt': -2, 'items': [{'icon': 'coin'}, {'sp': 's_ch_wood'}]}, {'name': 'Gold', 'sp': 's_goldpass', 'c': 'gold', 'at': -1, 'fillAt': -2, 'items': [{'sp': 's_ch_gold'}, {'icon': 'gem'}]}, {'name': 'Diamond', 'sp': 's_diapass', 'c': 'diamond', 'at': -1, 'fillAt': -2, 'items': [{'sp': 's_ch_legend'}, {'sp': 's_ch_light'}]}]),
        Z('cr_road', at=['climb', -.4], title='How far there is to climb', f0=0, travel=1.6, go=[{'at': ['climb', -.2], 'i': 3}], stops=[{'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 13', 'label': '2016'}, {'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 14', 'label': '2021'}, {'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 15', 'label': '2023'}, {'card': 's_c_knight', 'rar': 'c', 'lvl': 'Level 16', 'label': '2025'}])]),
 B('left', ['p9_21'], cues={'longer': 'climb longer', 'left': 'players left', 'gave': 'gave something away', 'back': 'came back'},
   els=[Z('cr_chat', at=0, clan='The players', info='2016 to 2026', badge='s_lg6', w=1200, msgs=[{'kind': 'sys', 'c': '#b02a20', 'text': 'Level 14: players left', 'at': ['longer', -.3]}, {'kind': 'sys', 'c': '#b02a20', 'text': 'Level 15, level 16: players left', 'at': ['left', -.2]}, {'kind': 'sys', 'text': 'A free evolution: they came back', 'at': ['gave', -.2]}, {'kind': 'sys', 'text': 'No more chest timers: they came back', 'at': ['back', -.3]}])]),
 B('five', ['p9_22'], cues={'proto': 'prototype', 'never': 'never work', 'n': '5 billion'},
   els=[P('ka_evergreen', 0, zoom=[1.1, 1.02]),
        Z('cr_chest', at=['never', .4], title='The prototype that would never work', one={'k': 's_ch_legend', 'at': ['never', .5], 'shakeAt': ['never', .7], 'openAt': ['n', -.3], 'w': 400, 'y': 170, 'items': [{'top': 'Taken in, so far', 'text': 'Close to $5B', 's': 130, 'c': 'gold', 'w': 700}]})]),
 B('cta', ['p9_23'], pre=.4, post=4.2, cues={'sub': 'subscribe', 'w': 'which one'},
   els=[P('ls_b9', 0, pos='50% 40%', label='TropicGames', sub='Subscribe, and tell us which game is next', labAt=['sub', -.4], subAt=['w', -.6], zoom=[1.02, 1.1], vig=.45, ly=210),
        Z('zwords', at=1.5, text='', by="This material is unofficial and is not endorsed by Supercell. For more information see Supercell's Fan Content Policy: www.supercell.com/fan-content-policy", dy=470, byAt=1.5)]),
]
PARTS = {0: COLD, 1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
import footage; footage.apply(PARTS)
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    print('film total %.1f s = %d:%02d' % (t0, t0 // 60, t0 % 60))
def check_assets():
    """every picture a scene names must exist; full-frame photographs must be at least 1400 px wide"""
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None; bad = []
    def walk(o):
        if isinstance(o, dict):
            if o.get('k') == 'zphoto' or (o.get('k') in ('cr_phone', 'cr_arena') and (o.get('src') or o.get('arena'))) or o.get('k') == 'zwho':
                s = o.get('src') or o.get('arena') or o.get('photo'); f = f'{ROOT}/rm/public/a/photos/{s}.jpg'
                if not os.path.exists(f): bad.append(('missing photo', s))
                elif os.path.getsize(f) < 20000: bad.append(('broken photo', s))
                elif Image.open(f).size[0] < (1400 if o.get('k') == 'zphoto' else 380): bad.append(('narrow', s, Image.open(f).size))
            for kk in ('sp', 'card', 'badge', 'open'):
                if isinstance(o.get(kk), str) and not os.path.exists(f"{ROOT}/rm/public/a/sp/{o[kk]}.png"): bad.append(('missing sprite', o[kk]))
            if isinstance(o.get('k'), str) and o['k'].startswith('s_') and not os.path.exists(f"{ROOT}/rm/public/a/sp/{o['k']}.png"): bad.append(('missing sprite', o['k']))
            for v in o.values(): walk(v)
        elif isinstance(o, (list, tuple)):
            for v in o: walk(v)
    for n, sc in PARTS.items():
        for s in sc:
            walk(s['props']); b = s['props'].get('bg')
            for g in ([b] if isinstance(b, dict) else b or []):
                if not os.path.exists(f"{ROOT}/rm/public/a/photos/{g['src']}.jpg"): bad.append(('missing bg', g['src']))
            if s['comp'] == 'cr_chapter' and not os.path.exists(f"{ROOT}/rm/public/a/sp/{s['props'].get('sp', 's_a_royal')}.png"): bad.append(('missing chapter sprite', s['props'].get('sp')))
    print('asset check:', bad or 'ok')
if __name__ == '__main__':
    args = [int(a) for a in sys.argv[1:]] or sorted(PARTS)
    if len(PARTS) == 10 and len(args) == 10:
        used = [l for n in sorted(PARTS) for s in PARTS[n] for l in s['vo']]; allv = [l for _, l, _ in json.load(open(f'{ROOT}/tts/vo.json'))]
        assert used == allv, ('lines out of order or missing', [l for l in allv if l not in used], [l for l in used if used.count(l) > 1], next(((a, b) for a, b in zip(used, allv) if a != b), None))
    for a in args: build(PARTS[a], f'rs_p{a}', quiet=bool(os.environ.get('QUIET')))
    parts_js(); check_assets(); report(); footage.report()
