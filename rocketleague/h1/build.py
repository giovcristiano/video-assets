"""The Entire Story of Rocket League: scene specs.   H1_VOICE=vincent python3 h1/build.py 1 2 3 4 5 6 7 8 9
Part 1 = cold open + chapter 1; parts 2 to 9 = chapters 2 to 9. Every duration and cue comes from Vincent's own take (tts/ev/vincent).
On screen: the film's own Rocket League devices (rm/src/rlw.jsx, rlu.jsx), Psyonix/Epic's store art and screenshots (k_*), free-licence photographs
(credits in h1/photos.json). No licensed car or branded character is drawn; nobody is named on a card without a photograph."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
import bk
from bk import *
OFF = 'Rocket League · Psyonix / Epic Games'
for k in ('k_art1', 'k_art3', 'k_c0', 'k_g1', 'k_g2', 'k_g3', 'k_g4', 'k_g5', 'k_g6', 'k_g7'): bk.PHOTOS[k] = dict(what='', credit=OFF)
BL, OR, GOLD, RED, GRN = '#1c8cff', '#ff8a1c', '#ffd23c', '#ff4055', '#39e58c'
_B = B
def B(name, vo, **kw): kw['post'] = kw.get('post', .45) + .42; return _B(name, vo, **kw)   # air: the film runs to about twenty minutes and every device gets time to be read
def pick(*ks): return next((k for k in ks if have(k)), ks[-1])
def PH(src, at=0, label=None, sub=None, **kw): kw.setdefault('zoom', [1.03, 1.1]); kw.setdefault('b', .92); kw.setdefault('vig', .4); return ph(src, at, label=label, sub=sub, **kw)
def HUD(**kw): return Z('rl_hud', at=kw.pop('at', 0), **kw)
def D(k, **kw): return Z('rl_' + k, at=kw.pop('at', 0), **kw)
def C(icon, label, c='rare', **kw): return dict(icon=icon, label=label, c=c, **kw)
# ---- real footage (v2). V(source, seconds into it) is a muted clip; h1/cut.py cuts every clip the scenes ask for into rm/public/v/ (30 fps, a keyframe every 15 frames)
from footage import SRC
def V(src, ss, at=0, label=None, sub=None, **kw):
    assert src in SRC, src
    return dict(k='zvid', vsrc=src, ss=ss, at=at, **({'label': label} if label else {}), **({'sub': sub} if sub else {}), **({'frame': SRC[src]['frame'], 'w': SRC[src].get('w', 1280), 'h': SRC[src].get('h', 720)} if SRC[src].get('frame') and 'frame' not in kw else {}), **kw)
def HV(src, ss, **kw): return HUD(bgv=dict(vsrc=src, ss=ss), **kw)
LONG = 'Supersonic Acrobatic Rocket-Powered Battle-Cars'
PLAT = lambda **o: [dict(label='PlayStation 4', icon='pad', c=BL, **o.get('ps', {})), dict(label='Xbox One', icon='pad', c=GRN, **o.get('xb', {})), dict(label='Nintendo\nSwitch', icon='pad', c=RED, **o.get('sw', {}))]

COLD = [
 B('free', ['co01'], pre=.8, post=.5, flat=True, enter='fade', cues={'free': 'became free'},
   els=[D('store', store='Every platform', title='Rocket League', by='Psyonix · 23 September 2020', prices=[{'at': .5, 'text': 'Paid game', 'c': '#2b3a66'}, {'at': ['free', -.1], 'text': 'Free to play', 'c': '#12a561'}], rows=[{'k': 'Age of the game', 'v': 'Five years', 'at': 2.2}])]),
 B('million', ['co02'], post=.6, flat=True, cues={'m': 'more than one million'},
   els=[D('goal', hitAt=['m', -.15], pre0='One day later', top='Playing at the same moment', to=1000000, plus='+', dur=1.2, sub='24 September 2020')]),
 B('cost', ['co03'], post=.5, flat=True, cues={'two': 'two years', 'less': 'less than'},
   els=[HUD(bg='k_g5', b=.55, credit=OFF, sb={'l': {'name': 'Built in', 'v': '2 years', 'at': ['two', -.2]}, 'r': {'name': 'Budget', 'v': 'Under $2M', 'at': ['less', -.1]}, 'clock': {'text': '2015'}, 'vs': 56},
        big={'at': ['less', -.2], 'text': 'Under $2M', 'top': 'What it cost to make', 's': 200})]),
 B('pitch', ['co04'], post=.6, flat=True, cues={'twice': 'twice', 'no': 'Nobody'},
   els=[D('board', top='The pitch', l={'name': 'To publishers', 'col': 'Answer', 'rows': [{'name': 'The first game, 2008', 'v': 'No', 'at': ['twice', -1.0]}, {'name': 'The sequel, 2011', 'v': 'No', 'at': ['twice', -.2]}]}, foot='Nobody wanted it', footAt=['no', -.1])]),
 B('first', ['co05'], post=.5, flat=True, cues={'other': 'other people'},
   els=[PH(pick('ps3', 'ps4'), 0, label='The first version, 2008', sub='It sold poorly', zoom=[1.0, 1.06], out=['other', -.3]),
        D('board', at=['other', -.25], top='Back to contract work', l={'name': 'The studio', 'col': 'Working on', 'rows': [{'name': 'Its own game', 'v': 'Shelved', 'at': ['other', -.1]}, {'name': 'Other people’s games', 'v': 'Full time', 'at': ['other', .4], 'hot': True}]})]),
 B('fifty', ['co05b'], post=.5, flat=True, cues={'m': 'more than fifty', 'es': 'an esport'},
   els=[D('crowd', top='The sequel', to=50000000, div=1e6, unit='M', plus='+', per=250000, n=200, cols=40, runAt=['m', -.3], dur=1.6, sub='players', subAt=['m', 1.3], note='One seat, 250,000 players', out=['es', -.25]),
        PH('rlcs2', ['es', -.3], label='An esport', sub='with millions of dollars in prizes', labAt=['es', 0], pos='50% 30%')]),
 B('name', ['co06'], post=.9, flat=True, cues={'w': 'the worst'},
   els=[D('jumbo', lines=[{'text': 'Its original title', 's': 54, 'at': .3, 'it': False, 'c': '#cfdcff'}, {'text': '“The worst game name\nof all time”', 's': 104, 'type': 2.0, 'at': ['w', -.2]}], sub='One of its own designers, 2016', subAt=['w', 2.3])]),
 B('title', ['co07'], pre=.4, post=.9, flat=True, enter='fade', cues={'story': 'entire story'},
   els=[PH('k_art1', 0, label='The entire story', labAt=['story', -.1], zoom=[1.02, 1.1], b=1.0, sat=1.0)]),
 B('dream', ['co08'], post=.9, flat=True, cues={'man': 'a man', 'imp': 'an impossible'},
   els=[D('term', badge='HOME COMPUTER · 1983', lines=[{'text': '> MAKE GAMES FOR A LIVING', 'at': ['man', .2], 'type': 1.6}, {'text': 'THAT IS AN IMPOSSIBLE DREAM.', 'at': ['imp', -.1], 'c': '#ffe680'}])]),
]
P1 = [
 CH(1, 'The Mod', 'Who adds cars to a shooter?'),
 B('char', ['p1_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'y': '1983', 'ch': 'changing', 'ta': 'text adventure'},
   els=[PH('charlotte', 0, label='Charlotte, North Carolina', sub='Where the founder of Psyonix grew up', out=['y', -.5]),
        D('term', at=['y', -.45], badge='HOME COMPUTER · 1983', lines=[{'text': 'YOU ARE STANDING IN A FOREST.', 'at': ['y', -.1]}, {'text': '> EDIT THE DIALOGUE', 'at': ['ch', -.3], 'type': 1.1}, {'text': 'YOU ARE STANDING IN MY FOREST NOW.', 'at': ['ta', .3], 'c': '#ffe680'}], cap='1983 · age eight · illustration', capAt=['y', .4])]),
 B('nine5', ['p1_02'], post=.5, flat=True, cues={'y': '1995', 'web': 'web hosting', 'sec': 'a second firm'},
   els=[D('pass', top='Before the games', items=[{'top': '1983', 'label': 'First code', 'icon': 'pc', 'at': 0}, {'top': '1995', 'label': 'Leaves college', 'icon': 'flag', 'at': ['y', -.1]}, {'top': '1995', 'label': 'A web hosting\ncompany', 'icon': 'pc', 'at': ['web', -.2]},
        {'top': 'Later', 'label': 'Internet\nsoftware', 'icon': 'pc', 'at': ['sec', -.1]}, {'top': '2000', 'label': '', 'icon': 'ball', 'at': 99}])]),
 B('sat', ['p1_03', 'p1_03b'], gaps=[.4], post=.5, flat=True, cues={'spare': 'spare time', 'veh': 'added vehicles', 'bet': 'bet heavily', 'f': 'fierce'},
   els=[PH('satbeach', 0, label='Satellite Beach, Florida', sub='Where he ran both companies', out=['spare', -.3]),
        D('menu', at=['spare', -.25], top='In his spare time', items=[{'label': 'Modify a video game', 'at': ['spare', .5]}, {'label': 'Add vehicles', 'at': ['veh', -.2], 'selAt': ['veh', .2]}, {'label': 'Day job: the internet', 'v': 'Fierce competition', 'vc': RED, 'at': ['bet', -.1], 's': 46}])]),
 B('psy', ['p1_04', 'p1_04b'], gaps=[.4], post=.6, flat=True, cues={'y': '2000', 'n': 'Psyonix', 'psi': 'psionics'},
   els=[D('jumbo', lines=[{'text': '2000', 's': 100, 'at': ['y', -.2]}, {'text': 'Psyonix', 's': 200, 'type': .9, 'at': ['n', -.2], 'c': GOLD}, {'text': 'from “psionics”: the powers of the human mind', 's': 46, 'at': ['psi', -.2], 'it': False, 'c': '#cfdcff'}], sub='A game studio, started by a web team', subAt=['n', 1.2])]),
 B('early', ['p1_05', 'p1_06'], gaps=[.4], post=.6, flat=True, cues={'p': 'Proteus', 'ab': 'abandoned', 'v': 'vampire hunter', 'sh': 'shelved'},
   els=[D('menu', top='The first projects', car='orange', items=[{'label': 'Proteus', 'v': 'Car combat', 'at': ['p', -.3], 'strikeAt': ['ab', -.1]}, {'label': 'Vampire Hunter', 'v': 'Action', 'at': ['v', -.6], 'strikeAt': ['sh', -.1]}], foot='Both cancelled', footAt=['sh', .5])]),
 B('mod', ['p1_07', 'p1_07b'], gaps=[.4], post=.6, flat=True, cues={'veh': 'added vehicles', 'ut': 'Unreal Tournament', 'weeks': 'a few weeks'},
   els=[D('shoot', feed=[{'text': 'Unreal Tournament 2003', 'at': ['ut', -.1]}, {'text': '> add vehicles', 'at': ['veh', -.2], 'c': '#7dff7d', 'type': .7}, {'text': 'A few weeks of work', 'at': ['weeks', -.2]}], carAt=['veh', .3], label='VehicleMOD', sub='The experiment that replaced the vampire game', labelAt=['weeks', .8])]),
 B('call', ['p1_08'], post=.5, flat=True, cues={'dec': 'December', 'ph': 'phoned'},
   els=[PH('epic_03', 0, label='Epic Games', sub='North Carolina · photographed January 2003', out=['ph', -.3]),
        PH('rein', ['ph', -.3], label='Mark Rein', sub='Epic Games, who made the call · photo from 2010', labAt=['ph', -.1], pos='50% 30%')]),
 B('told', ['p1_09'], post=.6, flat=True, cues={'veh': 'the vehicles'},
   els=[D('shoot', carAt=0, stop=200, feed=[{'text': '[Epic] How is the vampire game going?', 'at': .15, 'c': '#ffb060'}, {'text': '[Psyonix] Let us show you the vehicles instead.', 'at': ['veh', -.6], 'c': '#7dff7d', 'type': 1.2}], ly=9999)]),
 B('gdc', ['p1_10'], post=.5, flat=True, cues={'demo': 'a demo', 'then': 'Then it asked'},
   els=[D('pass', top='Epic wants to see more', items=[{'top': 'December 2002', 'label': 'The phone call', 'icon': 'phone', 'at': 0}, {'top': 'March 2003', 'label': 'A demo at the Game\nDevelopers Conference', 'icon': 'pc', 'at': ['demo', -.1], 'ls': 28}, {'top': 'Next', 'label': 'How fast can\nit move?', 'icon': 'boost', 'at': ['then', .2]}])]),
 B('crunch', ['p1_11'], post=.6, flat=True, cues={'three': 'three weeks', 'cr': 'crunch', 'sh': 'showed', 'sig': 'signed'},
   els=[D('kick', top='Three weeks of crunch', n=2, solo=True, items=[{'label': 'Week 1', 's': 200, 'at': ['three', -.2]}, {'label': 'Week 2', 's': 200, 'at': ['three', .5]}, {'label': 'Week 3', 's': 200, 'at': ['cr', .3]}, {'label': 'Signed', 's': 240, 'at': ['sig', -.1], 'glow': OR, 'sub': 'by Epic, on the spot'}], goAt=['sig', -.1])]),
 B('ons', ['p1_12'], post=.6, flat=True, cues={'o': 'Onslaught', 'off': 'official mode'},
   els=[D('shoot', carAt=.2, feed=[{'text': 'VehicleMOD', 'at': .2}, {'text': '> now an official mode', 'at': ['off', -.2], 'c': '#7dff7d'}], label='ONSLAUGHT', sub='Unreal Tournament 2004', labelAt=['o', -.15])]),
 B('ral', ['p1_13'], post=.5, flat=True, cues={'r': 'Raleigh', 'paid': 'Epic paid'},
   els=[PH('raleigh', 0, label='Raleigh, North Carolina', sub='2003 · Epic paid for the move', labAt=['r', -.2])]),
 B('drive', ['p1_14'], post=.9, flat=True, cues={'gave': 'gave up', 'now': 'now a company'},
   els=[D('menu', top='Psyonix', boost=True, items=[{'label': 'Web hosting', 'at': .2, 'strikeAt': ['gave', .4]}, {'label': 'Making things drive', 'at': ['now', -.2], 'selAt': ['now', .5]}])]),
]
P2 = [
 CH(2, 'Battle-Cars', 'What happens when you add a ball?'),
 B('team', ['p2_01', 'p2_02'], pre=.4, gaps=[.4], post=.6, flat=True, enter='fade', cues={'int': 'interns', 'g': 'Gears of War', 'u': 'Unreal Tournament 3'},
   els=[D('board', top='Raleigh, from 2003', l={'name': 'Psyonix', 'col': 'Staff', 'rows': [{'name': 'The founder', 'v': '1', 'at': .4}, {'name': 'Interns from nearby universities', 'v': 'The rest', 'at': ['int', -.2]}]},
          r={'name': 'Contract work for Epic', 'col': 'Role', 'rows': [{'name': 'Gears of War', 'v': 'Helping', 'at': ['g', -.2]}, {'name': 'Unreal Tournament 3', 'v': 'Helping', 'at': ['u', -.2]}]})]),
 B('track', ['p2_03'], post=.5, flat=True, cues={'y': '2006', 'ta': 'Track Addict', 'cl': 'racing the clock'},
   els=[HUD(ball=False, cars=[0, 2], sb={'l': {'name': 'A game of its own', 'v': '2006', 'at': ['y', -.2]}, 'clock': {'from': 75, 'to': 68, 'at': ['cl', -.5], 'dur': 4, 'sub': 'Time trial'}, 'w': 420}, big={'at': ['ta', -.2], 'text': 'Track Addict', 's': 170, 'top': 'Cars on platform courses', 'y': 330})]),
 B('ms', ['p2_04'], post=.5, flat=True, cues={'ms': 'Microsoft'},
   els=[D('store', era='ps3', store='Planned for Xbox', title='Track Addict', by='Psyonix · in development', prices=[{'at': ['ms', 0], 'text': 'Publisher: Microsoft', 's': 56, 'c': '#107c10'}])]),
 B('ball', ['p2_05', 'p2_06'], gaps=[.5], post=.7, flat=True, cues={'drop': 'dropped', 'enj': 'enjoyed', 're': 'rebuilt'},
   els=[D('kick', top='A test level', dropAt=['drop', .2], goAt=['enj', .2], items=[{'label': 'A ball', 's': 190, 'at': ['drop', .9], 'sub': 'dropped into a level full of cars'}, {'label': 'The whole game', 's': 150, 'at': ['re', -.1], 'glow': OR, 'sub': 'rebuilt around it'}])]),
 B('part', ['p2_07'], post=.5, flat=True, cues={'ch': 'change of direction', 'p': 'parted'},
   els=[D('menu', top='Track Addict', items=[{'label': 'Publisher: Microsoft', 'at': .2, 'strikeAt': ['p', -.1]}, {'label': 'New direction: the ball', 'at': ['ch', -.3], 'selAt': ['ch', .3]}], foot='The two companies parted ways', footAt=['p', .3])]),
 B('rocket', ['p2_08'], post=.5, flat=True, cues={'sp': 'speed boost', 'fly': 'fly off'},
   els=[D('gauge', top='The rocket', steps=[{'to': 100, 'at': ['sp', -.3], 'dur': 1.2}], label='Boost', sub='With the physics engine, the cars could fly', subAt=['fly', -.3])]),
 B('rules', ['p2_08b'], post=.6, flat=True, cues={'big': 'far bigger', 'five': 'five minutes', 'jump': 'second jump', 'air': 'mid-air', 'climb': 'climb'},
   els=[D('zero', sb={'l': {'name': 'Blue', 'v': '0'}, 'r': {'name': 'Orange', 'v': '0'}, 'clock': {'from': 300, 'to': 294, 'at': ['five', -.2], 'dur': 6}},
          pts=[{'at': ['jump', -.5], 'x': 620, 'h': 0, 'arc': 0}, {'at': ['air', .1], 'x': 900, 'h': 300, 'arc': 120}, {'at': ['climb', .8], 'x': 1350, 'h': 260, 'c': 'o'}, {'at': ['climb', 2.6], 'x': 1650, 'h': 150}],
          lines=[{'text': 'The ball is far bigger than the cars', 'at': ['big', -.1], 's': 56, 'up': False, 'out': ['five', -.3]}, {'text': 'A match lasts five minutes', 'at': ['five', -.2], 's': 56, 'up': False, 'out': ['jump', -.4]}, {'text': 'A second jump, in mid-air', 'at': ['jump', -.2], 's': 56, 'up': False}])]),
 B('soccer', ['p2_09'], post=.6, flat=True, cues={'s': 'soccer', 'none': 'None of them'},
   els=[D('jumbo', lines=[{'text': 'The pitch to publishers', 's': 48, 'at': .2, 'it': False, 'c': '#cfdcff'}, {'text': '“Soccer, but with\nrocket-powered cars”', 's': 100, 'type': 1.8, 'at': ['s', -.2]}, {'text': 'Publishers interested: 0', 's': 66, 'at': ['none', -.1], 'c': RED}])]),
 B('ps3', ['p2_10', 'p2_10b'], gaps=[.4], post=.5, flat=True, cues={'alone': 'published it alone', 'oct': 'October 2008', 'mk': 'almost no marketing', 'eu': 'Europe'},
   els=[PH(pick('ps3', 'ps4'), 0, label='PlayStation 3', sub='Published by the studio itself', labAt=['alone', .2], zoom=[1.0, 1.06], out=['oct', .9]),
        D('patch', at=['oct', .95], head='Release', ver='PlayStation Network', lines=[{'tag': 'NEW', 'text': 'North America', 'v': 'October 2008', 'at': ['oct', 1.1]}, {'text': 'Marketing', 'v': 'Almost none', 'vc': RED, 'at': ['mk', -.1]}, {'tag': 'NEW', 'text': 'Europe', 'v': 'February 2009', 'at': ['eu', -.1]}])]),
 B('long', ['p2_11', 'p2_12'], gaps=[.5], post=.8, flat=True, cues={'long': 'unusually long', 'ss': 'Supersonic'},
   els=[D('store', era='ps3', store='PlayStation Network', tabs=['New releases'], title=LONG, clip=960, type=2.6, titleAt=['ss', -.1], by='A long name, to get attention', byAt=['long', -.2], banner={'at': ['ss', 2.7], 'text': LONG, 's': 42, 'c': '#1c3f8f'})]),
 B('two', ['p2_13', 'p2_13b'], gaps=[.4], post=.5, flat=True, cues={'two': 'two million', 'mix': 'mixed', 'cut': 'cut the price', 'not': 'not considered'},
   els=[D('store', era='ps3', store='PlayStation Network', title='Battle-Cars', by='Psyonix · 2008', prices=[{'at': .3, 'text': 'Full price'}, {'at': ['cut', -.2], 'text': 'Price cut', 'c': '#b01226'}],
          rows=[{'k': 'Downloads', 'to': 2, 'unit': 'M+', 'at': ['two', -.3], 'dur': .8}, {'k': 'Reviews', 'v': 'Mixed', 'at': ['mix', -.2]}], banner={'at': ['not', -.1], 'text': 'Not considered a success'})]),
 B('even', ['p2_14'], post=.9, flat=True, cues={'even': 'broke even', 'back': 'went back'},
   els=[HUD(sb={'l': {'name': 'Money in', 'v': '='}, 'r': {'name': 'Money out', 'v': '='}, 'clock': {'text': '2009'}}, big={'at': ['even', -.2], 'text': 'Broke even', 's': 200, 'top': 'Battle-Cars'}, chat=[{'name': 'Psyonix', 'text': 'Back to contract work', 'at': ['back', -.2], 's': 50}])]),
]
P3 = [
 CH(3, 'The Sequel', 'Who pays for a game nobody wants?'),
 B('sd', ['p3_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'sd': 'San Diego'},
   els=[PH(pick('sandiego', 'k_g4'), 0, label='San Diego', sub='December 2009', labAt=['sd', -.3])]),
 B('fifty', ['p3_02'], post=.5, flat=True, cues={'f': 'fifty', 'b': 'Bulletstorm', 'h': 'Homefront', 'm': 'Mass Effect 3', 'x': 'XCOM'},
   els=[D('board', top='About fifty employees', topAt=0, l={'name': 'Other companies’ games', 'col': 'Psyonix', 'rows': [{'name': 'Bulletstorm', 'v': 'Contract', 'at': ['b', -.15]}, {'name': 'Homefront', 'v': 'Contract', 'at': ['h', -.15]}, {'name': 'Mass Effect 3', 'v': 'Contract', 'at': ['m', -.15]}, {'name': 'XCOM: Enemy Unknown', 'v': 'Contract', 'at': ['x', -.15]}]})]),
 B('hand', ['p3_03'], post=.6, flat=True, cues={'h': 'a handful', 'fan': 'small fan base'},
   els=[D('crowd', top='Fifty employees', to=50, per=1, n=50, cols=10, cap=45, runAt=.3, dur=1.2, text='A handful', s=170, sub='kept on a sequel to Battle-Cars', subAt=['h', .3], banner={'at': ['fan', -.2], 'text': 'A small fan base would not let go', 'c': '#1c3f8f'}, note='Illustration: one seat, one employee')]),
 B('mar11', ['p3_04'], post=.5, flat=True, cues={'c': 'confirmed', 'pub': 'a publisher', 'money': 'the money'},
   els=[D('patch', head='The sequel', date='March 2011', lines=[{'tag': 'NEW', 'text': 'Confirmed: in development', 'at': ['c', -.1]}, {'text': 'A publisher', 'v': 'Not found', 'vc': RED, 'at': ['pub', -.2]}, {'text': 'Money to publish it alone', 'v': 'Not found', 'vc': RED, 'at': ['money', -.2]}])]),
 B('ea', ['p3_05'], post=.6, flat=True, cues={'ea': 'Electronic Arts', 'f': 'failed'},
   els=[D('jumbo', lines=[{'text': 'The pitch, 2011', 's': 50, 'at': .2, 'it': False, 'c': '#cfdcff'}, {'text': 'Electronic Arts', 's': 120, 'at': ['ea', -.5]}, {'text': 'Declined', 's': 130, 'at': ['f', -.1], 'c': RED}])]),
 B('arc', ['p3_02b'], post=.5, flat=True, cues={'arc': 'ARC Squadron'},
   els=[D('store', store='Mobile', title='ARC Squadron', by='Psyonix · 2012', titleAt=['arc', -.3], type=.7, prices=[{'at': .9, 'text': 'A mobile shooter', 's': 60, 'c': '#2b3a66'}], rows=[{'k': 'A game of its own', 'v': 'Yes', 'at': ['arc', -.2]}])]),
 B('dev', ['p3_06'], post=.5, flat=True, cues={'y': '2013', 'paid': 'paid for it'},
   els=[D('kick', top='Full development', items=[{'label': '2013', 'at': ['y', -.2]}], goAt=['y', .6], sub='Paid for by the contract jobs', subAt=['paid', -.6])]),
 B('hard', ['p3_07'], post=.5, flat=True, cues={'hc': 'too hardcore', 'cr': 'crushed', 'slow': 'slowed'},
   els=[D('gauge', top='The pace of the game', steps=[{'to': 100, 'at': ['hc', -.3], 'dur': .8, 'text': 'Hardcore', 'label': 'Battle-Cars'}, {'to': 62, 'at': ['slow', -.5], 'dur': 1.0, 'text': 'Slower', 'label': 'The sequel'}], sub='New players were crushed by skilled ones', subAt=['cr', -.4])]),
 B('fps', ['p3_08'], post=.5, flat=True, cues={'a': 'thirty', 'b': 'sixty'},
   els=[D('gauge', top='Frames a second', col='blue', max=60, steps=[{'to': 30, 'at': ['a', -.3], 'dur': .5}, {'to': 60, 'at': ['b', -.3], 'dur': .8}], label='FPS')]),
 B('season', ['p3_08b'], post=.5, flat=True, cues={'few': 'very few', 'sp': 'single-player season', 'real': 'real opponents'},
   els=[D('menu', top='The sequel’s menu', sub='In Battle-Cars, very few players had gone online', subAt=['few', -.2], y=330, items=[{'label': 'Season', 'v': 'Single player', 'at': ['sp', -.3], 'selAt': ['sp', .2]}, {'label': 'Play online', 'v': 'Real opponents', 'at': ['real', -.5]}])]),
 B('tried', ['p3_09', 'p3_10'], gaps=[.4], post=.7, flat=True, cues={'p': 'power-ups', 'g': 'grittier', 'o': 'open world', 'out': 'threw all', 'core': 'its core'},
   els=[D('menu', top='What the team tried', car='orange', items=[{'label': 'Power-ups', 'at': ['p', -.2], 'strikeAt': ['out', 0]}, {'label': 'A grittier look', 'at': ['g', -.3], 'strikeAt': ['out', .2]}, {'label': 'An open world', 'at': ['o', -.3], 'strikeAt': ['out', .4]}, {'label': 'The core game', 'v': 'Kept', 'at': ['core', -.6], 'selAt': ['core', -.2]}])]),
 B('scale', ['p3_10b'], post=.5, flat=True, cues={'scale': 'scale', 'full': 'full-sized'},
   els=[PH('k_g2', 0, label='Scale', sub='Full-sized cars, not radio-controlled toys', labAt=['scale', -.2], b=1.0, sat=1.0)]),
 B('serv', ['p3_11'], post=.5, flat=True, cues={'host': 'hosting', 'ded': 'dedicated servers'},
   els=[PH('servers', 0, label='Dedicated servers', sub='Battle-Cars had relied on players hosting matches', labAt=['ded', -.3], b=.8)]),
 B('f2p', ['p3_12'], post=.5, flat=True, cues={'free': 'free to play', 'rem': 'removed them', 'sold': 'It would be sold'},
   els=[D('store', store='The plan', title='The sequel', by='Psyonix', prices=[{'at': ['free', -.2], 'text': 'Free to play', 'c': '#12a561', 'note': 'Systems built'}, {'at': ['rem', -.1], 'text': 'Paid game', 'c': '#1c5fd0', 'note': 'Cosmetic extras only'}])]),
 B('short', ['p3_13'], post=.5, flat=True, cues={'short': 'shorter name', 'fit': 'fit in'},
   els=[D('store', store='Digital store', tabs=['Games'], title=LONG, clip=640, ts=64, by='Psyonix', banner={'at': ['fit', -.3], 'text': 'The title does not fit'})]),
 B('davis', ['p3_13b'], post=.7, flat=True, cues={'cd': 'Corey Davis', 'w': 'The worst'}, bg=BG('k_g4', b=.14, what=''),
   els=[Z('zwho', name='Corey Davis', role='Design director, Psyonix · photo: Official GDC, March 2016', at=.1, photo='corey', pos='62% 30%', pw=560, ph=640, tw=860, nameAt=['cd', -.2], quote='“The worst game name of all time.”', quoteAt=['w', -.2], qs=60)]),
 B('rl', ['p3_14'], post=1.0, flat=True, cues={'feb': 'February 2014', 'rl': 'Rocket League'},
   els=[D('jumbo', lines=[{'text': 'Supersonic Acrobatic\nRocket-Powered Battle-Cars', 's': 78, 'at': .2, 'strikeAt': ['rl', -.5]}, {'text': 'Rocket League', 's': 170, 'at': ['rl', -.2], 'c': GOLD}], sub='Announced February 2014', subAt=['rl', .6])]),
]
P4 = [
 CH(4, 'Kickoff', 'What if you give it away?'),
 B('date', ['p4_01', 'p4_01b'], pre=.4, gaps=[.4], post=.5, flat=True, enter='fade', cues={'nov': 'November 2014', 'miss': 'missed', 'mm': 'matchmaking', 'sv': 'servers', 'fr': 'frame rate', 'ab': 'alpha and beta'},
   els=[D('patch', head='Release date', lines=[{'text': 'Planned for', 's': 40, 'w': 600, 'at': .2}, {'text': 'November 2014', 's': 60, 'at': ['nov', -.3], 'strikeAt': ['miss', -.1]}, {'tag': 'CHANGED', 'text': 'Matchmaking', 'at': ['mm', -.2]}, {'tag': 'CHANGED', 'text': 'Servers', 'at': ['sv', -.2]}, {'tag': 'CHANGED', 'text': 'Frame rate', 'at': ['fr', -.3]}, {'tag': 'NEW', 'text': 'Alpha and beta tests with players', 'at': ['ab', -.3]}])]),
 B('mkt', ['p4_02'], post=.5, flat=True, cues={'no': 'nothing', 'copies': 'early copies', 'clips': 'clips'},
   els=[HUD(bg='k_g6', b=.5, credit=OFF, sb={'l': {'name': 'Traditional marketing', 'v': '$0', 'at': ['no', -.1]}, 'clock': {'text': '2015'}, 'w': 520}, chat=[{'name': 'Psyonix', 'text': 'Early copies to YouTube and Twitch streamers', 'at': ['copies', -.2], 's': 46}, {'name': 'Players', 'text': 'The clips travel', 'c': OR, 'at': ['clips', -.2], 's': 46}], chatW=1300)]),
 B('launch', ['p4_03'], pre=1.7, post=.5, flat=True, cues={'l': 'launched', 'ps': 'PlayStation 4'},
   els=[D('kick', top='7 July 2015', items=[{'label': '3', 'at': .15}, {'label': '2', 'at': .7}, {'label': '1', 'at': 1.25}, {'label': 'GO!', 'at': ['l', -.05], 'glow': OR}], goAt=['l', -.05], sub='PlayStation 4 and Windows', subAt=['ps', -.2])]),
 B('quiet', ['p4_03b'], post=.5, flat=True, cues={'q': 'quiet'},
   els=[PH('ps4', 0, label='July 2015', sub='A quiet month. The big releases were due in November', labAt=['q', -.3], zoom=[1.0, 1.06])]),
 B('plus', ['p4_04'], post=.6, flat=True, cues={'sub': 'subscribers', 'free': 'it was free'},
   els=[D('store', store='PlayStation Store', title='Rocket League', by='Psyonix · July 2015', prices=[{'at': .3, 'text': 'Paid game', 'c': '#2b3a66'}, {'at': ['free', -.15], 'text': 'Free', 'c': '#12a561', 'note': 'for PlayStation Plus\nsubscribers'}])]),
 B('week', ['p4_05'], post=.5, flat=True, cues={'n': '183,000', 'sv': 'The servers'},
   els=[D('crowd', top='The first week', to=183000, per=1000, n=183, cols=31, runAt=['n', -.4], dur=1.6, plus='+', sub='people had played', subAt=['n', 1.3], banner={'at': ['sv', -.1], 'text': 'Servers full'}, note='One seat, a thousand players')]),
 B('net', ['p4_06'], post=.5, flat=True, cues={'re': 'rewrote', 'live': 'live'},
   els=[D('patch', head='Hotfix', date='July 2015', lines=[{'tag': 'CHANGED', 'text': 'Network code rewritten', 'at': ['re', -.1], 'type': 1.0}], bar={'at': ['re', .6], 'dur': 2.2, 'label': 'Deploying while the game is live', 'done': 'Live'}, minH=230)]),
 B('conc', ['p4_06b'], post=.5, flat=True, cues={'n': '120,000'},
   els=[D('goal', side='blue', hitAt=['n', -.15], pre0='11 July 2015', top='Playing at the same time', pre='About ', s=190, to=120000, dur=1.0, sub='11 July 2015')]),
 B('five', ['p4_07'], post=.5, flat=True, cues={'n': 'more than 5 million'},
   els=[HUD(bg='gamescom', b=.42, credit='Gamescom, August 2015 · ' + bk.PHOTOS.get('gamescom', {}).get('credit', ''), sb={'l': {'name': 'Rocket League', 'v': 'July 2015'}, 'clock': {'text': '2015'}, 'w': 420}, big={'at': ['n', -.5], 'runAt': ['n', -.2], 'to': 5, 'unit': 'M+', 'dur': .9, 'top': 'By the end of July', 'sub': 'downloads'})]),
 B('six', ['p4_08'], post=.6, flat=True, cues={'n': '6 million', 'best': 'the best decision'},
   els=[HUD(sb={'l': {'name': 'From the giveaway', 'to': 6, 'unit': 'M', 'at': ['n', -.3], 'dur': .8}, 'clock': {'text': 'Est.'}, 'w': 520}, chat=[{'name': 'Design director', 'text': '“The best decision” they had ever made', 'at': ['best', -.2], 's': 50}], chatW=1300, gauge={'at': ['n', -.3], 'to': 100, 'label': 'Word of mouth', 'dur': 3})]),
 B('steam', ['p4_09'], post=.5, flat=True, cues={'told': 'told the people', 'n': 'one million copies'},
   els=[D('store', store='Steam', title='Rocket League', by='Psyonix · summer 2015', prices=[{'at': .3, 'text': 'Paid game', 'c': '#1c5fd0'}], rows=[{'k': 'Copies sold by August', 'to': 1, 'unit': 'M', 'at': ['n', -.2], 'dur': .5, 'kw': 440}, {'k': 'Who sold it', 'v': 'The people who got it free', 'at': ['told', -.2], 's': 44, 'kw': 440}])]),
 B('gross', ['p4_10'], post=.5, flat=True, cues={'n': 'more than 50'},
   els=[D('goal', hitAt=['n', -.1], pre0='By the end of 2015', top='Grossed', pre='$', to=50, unit='M+', dur=.9, sub='by the end of 2015')]),
 B('award', ['p4_11'], post=.5, flat=True, cues={'tga': 'The Game Awards', 'ind': 'Best Independent', 'sp': 'Best Sports'},
   els=[D('drop', top='The Game Awards · December 2015', per=2, cw=420, ch=470, items=[C('trophy', 'Best Independent\nGame', 'exotic', at=['ind', -.2]), C('trophy', 'Best Sports or\nRacing Game', 'exotic', at=['sp', -.2])])]),
 B('bafta', ['p4_11b'], post=.5, flat=True, cues={'three': 'three BAFTA', 'm': 'for multiplayer', 's': 'for sports', 'f': 'for family'},
   els=[PH('psy_gdc', 0, label='Psyonix on stage', sub='Game Developers Choice Awards, March 2016', pos='50% 40%', out=['three', .4]),
        D('drop', at=['three', .45], top='BAFTA Games Awards · 2016', per=3, cw=380, ch=440, items=[C('trophy', 'Multiplayer', 'exotic', at=['m', -.2]), C('trophy', 'Sports', 'exotic', at=['s', -.2]), C('trophy', 'Family', 'exotic', at=['f', -.2])])]),
 B('upd', ['p4_11c'], post=.5, flat=True, cues={'free': 'Free updates', 'h': 'hockey', 'b': 'basketball'},
   els=[D('patch', head='Free updates', date='2015 to 2016', lines=[{'tag': 'NEW', 'text': 'A hockey mode, on ice', 'at': ['h', -.3]}, {'tag': 'NEW', 'text': 'Basketball', 'at': ['b', -.3]}], bar={'at': .4, 'dur': 4, 'label': 'Updating', 'done': 'Up to date'})]),
 B('year', ['p4_12'], post=.5, flat=True, cues={'n': '110 million', 'x': 'multiplied'},
   els=[HUD(sb={'l': {'name': 'Cost to make', 'v': 'Under $2M'}, 'r': {'name': 'First year', 'to': 110, 'pre': '$', 'unit': 'M', 'at': ['n', -.3], 'dur': 1.0}, 'clock': {'text': '1 yr'}, 'vs': 54}, big={'at': ['x', -.7], 'runAt': ['x', -.3], 'to': 100, 'unit': 'x', 'dur': 1.0, 'top': 'Psyonix’s profits', 'sub': 'multiplied by a hundred', 'glow': OR})]),
 B('seventy', ['p4_12b'], post=.5, flat=True, cues={'n': 'seventy', 'fl': 'two floors'},
   els=[D('crowd', top='December 2016', to=70, per=1, n=70, cols=14, runAt=.5, dur=2.0, sub='people at Psyonix', subAt=['n', .5], banner={'at': ['fl', -.2], 'text': 'Two floors of a San Diego tower', 'c': '#1c3f8f'}, note='One seat, one employee')]),
 B('under', ['p4_13'], post=1.0, flat=True, cues={'n': 'under 2 million'},
   els=[D('goal', side='blue', hitAt=['n', -.2], top='What the game cost to make', text='Under $2M', s=220)]),
]
P5 = [
 CH(5, 'Cross-Play', 'Why can’t everyone play together?'),
 B('wall', ['p5_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'wall': 'a wall'},
   els=[PH('k_g7', 0, label='A wall', sub='that had nothing to do with cars', labAt=['wall', -.1], b=1.0, sat=1.0)]),
 B('xbox', ['p5_02'], post=.5, flat=True, cues={'x': 'Xbox One', 'but': 'But Xbox'},
   els=[PH('xone', 0, label='Xbox One', sub='17 February 2016', labAt=['x', -.2], zoom=[1.0, 1.06], out=['but', -.3]),
        D('queue', at=['but', -.25], top='Who can share a match', hubTop='Windows', hub0='PC', items=PLAT(ps={'linkAt': ['but', .1], 'onSub': 'Plays with PC'}, xb={'blockAt': ['but', .5], 'sub': 'Xbox players only'})[:2], status=[{'text': 'Xbox players could only play each other', 'at': ['but', .6], 'c': '#b01226'}])]),
 B('one', ['p5_03'], post=.5, flat=True, cues={'one': 'one player base', 'every': 'Every platform'},
   els=[D('queue', top='What Psyonix wanted', hubTop='The goal', hub0='One\nmatch', hubS=50, items=PLAT(ps={'linkAt': ['every', -.1]}, xb={'linkAt': ['every', .2]}, sw={'linkAt': ['every', .5]}) + [{'label': 'Windows', 'icon': 'pc', 'linkAt': ['every', .8]}], status=[{'text': 'One player base', 'at': ['one', -.1]}])]),
 B('msft', ['p5_04'], post=.5, flat=True, cues={'mar': 'March 2016', 'first': 'the first game', 'may': 'By May'},
   els=[D('queue', top='March to May 2016', hubTop='Windows', hub0='PC', items=PLAT(ps={'linkAt': 0, 'onSub': 'Plays with PC'}, xb={'linkAt': ['may', .3], 'sub': 'Xbox Live opens up', 'onSub': 'Plays with PC'})[:2], status=[{'text': 'The first game in Microsoft’s cross-network programme', 'at': ['first', -.2], 's': 40}, {'text': 'Xbox and Windows share a pitch', 'at': ['may', .3], 'c': '#0d7d49'}])]),
 B('sony', ['p5_05'], post=.6, flat=True, cues={'s': 'Sony'},
   els=[PH('sie', 0, label='That left Sony', sub='Sony Interactive Entertainment, California', labAt=['s', -.4], b=1.0)]),
 B('hours', ['p5_06'], post=.5, flat=True, cues={'tech': 'technical work', 'few': 'a few hours', 'yes': 'Sony saying yes'},
   els=[D('patch', head='Cross-play: PlayStation and Xbox', hs=44, date='2016', lines=[{'text': 'Technical work', 'v': 'Finished', 'vc': GRN, 'at': ['tech', -.2]}, {'text': 'Time to switch it on', 'v': 'A few hours', 'at': ['few', -.3]}, {'text': 'Sony’s approval', 'v': 'Waiting', 'vc': RED, 'at': ['yes', -.3]}], foot='A Psyonix vice president, to IGN, July 2016', footAt=1.2)]),
 B('noyes', ['p5_07', 'p5_07b'], gaps=[.6], post=.6, flat=True, cues={'no': 'did not say yes', 'com': 'a commercial discussion'},
   els=[D('jumbo', lines=[{'text': 'Sony did not say yes', 's': 120, 'at': ['no', -.6]}, {'text': '“a commercial discussion between ourselves\nand other stakeholders”', 's': 50, 'at': ['com', -.3], 'it': False, 'c': '#cfdcff', 'type': 2.4}], sub='A PlayStation executive, 2017', subAt=['com', 2.4])]),
 B('nin', ['p5_08', 'p5_09'], gaps=[.4], post=.6, flat=True, cues={'sw': 'Nintendo Switch', 'day': 'on the day', 'ms': 'about a month', 'daily': 'almost daily'},
   els=[PH('switch', 0, label='Nintendo Switch', sub='14 November 2017', labAt=['sw', -.2], zoom=[1.0, 1.06], out=['day', -.5]),
        D('board', at=['day', -.45], top='Asked to allow cross-play', l={'name': 'Platform holder', 'col': 'Answer', 'rows': [{'name': 'Nintendo', 'v': 'The same day', 'at': ['day', -.2], 'hot': True}, {'name': 'Microsoft', 'v': 'About a month', 'at': ['ms', -.3]}, {'name': 'Sony', 'v': 'Asked almost daily', 'vs': 40, 'at': ['daily', -.4]}]})]),
 B('most', ['p5_09b'], post=.5, flat=True, cues={'own': 'its own numbers', 'most': 'most downloaded'},
   els=[D('store', store='PlayStation Store', title='Rocket League', by='According to Sony', byAt=['own', -.2], rows=[{'k': 'Most downloaded game of 2016', 'v': 'No. 1', 'at': ['most', -.2], 'kw': 560, 's': 90, 'c': GOLD}])]),
 B('grow', ['p5_10'], post=.5, flat=True, cues={'a': '25 million', 'b': '40 million', 'c': '50 million'},
   els=[D('ranks', top='Players', sx=520, rise=90, vs=110, ls=36, sc=1.12, cy=930, items=[{'label': 'January 2017', 'v': '25M', 'at': ['a', -.2]}, {'label': 'Start of 2018', 'v': '40M', 'at': ['b', -.2], 'c': '#3d8bff'}, {'label': 'September 2018', 'v': '50M', 'at': ['c', -.2], 'c': GOLD}])]),
 B('daily', ['p5_10b'], post=.5, flat=True, cues={'n': '1.1 million'},
   els=[D('crowd', top='An average day, early 2017', to=1100000, div=1e6, dec=1, unit='M', per=10000, n=110, cols=22, runAt=.5, dur=1.8, sub='people played', subAt=['n', .8], note='One seat, 10,000 players')]),
 B('fort', ['p5_11'], post=.5, flat=True, cues={'f': 'Fortnite', 'ch': 'changed its position'},
   els=[PH(pick('fortnite', 'k_g3'), 0, label='September 2018', sub='Under pressure over Fortnite, Sony changes its position', labAt=['f', -.4])] if have('fortnite') else
       [D('jumbo', lines=[{'text': 'September 2018', 's': 70, 'at': .2}, {'text': 'Pressure over Fortnite', 's': 110, 'at': ['f', -.3]}, {'text': 'Sony changes its position', 's': 80, 'at': ['ch', -.3], 'c': GRN}])]),
 B('all', ['p5_12'], post=.5, flat=True, cues={'feb': 'February 2019', 'ps': 'PlayStation', 'xb': 'Xbox', 'sw': 'Switch', 'pc': 'PC players'},
   els=[D('queue', top='February 2019', hubTop='One match', hub0='3 v 3', items=PLAT(ps={'linkAt': ['ps', -.1]}, xb={'linkAt': ['xb', -.1]}, sw={'linkAt': ['sw', -.1]}) + [{'label': 'Windows', 'icon': 'pc', 'linkAt': ['pc', -.1]}], status=[{'text': 'Searching for players', 'at': .3}, {'text': 'Match found: every platform', 'at': ['pc', .5], 'c': '#0d7d49'}])]),
 B('three', ['p5_13'], post=1.0, flat=True, cues={'t': 'three years'},
   els=[D('goal', side='blue', hitAt=['t', -.2], top='From the Xbox launch to full cross-play', ts=46, text='3 years', s=260)]),
]
PRIZE = lambda n, c: [dict(label=l, v=v, at=a, **({'c': col} if col else {})) for (l, v, col), a in zip([('Season 1', '$55,000', None), ('Season 2', '$125,000', None), ('Season 3', '$300,000', None), ('Season 6', '$1M', GOLD), ('2020', 'Cancelled', '#8d95a8'), ('2021 season', '$6M', '#ffffff')][:n], c)]
P6 = [
 CH(6, 'The Series', 'Can a car game fill an arena?'),
 B('watch', ['p6_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'g': 'Two goals', 'b': 'one ball', 'f': 'five minutes'},
   els=[HUD(dim=.1, sb={'l': {'name': 'Blue', 'v': '0'}, 'r': {'name': 'Orange', 'v': '0'}, 'clock': {'from': 300, 'to': 293, 'at': ['f', -.2], 'dur': 7}}, chat=[{'text': 'Two goals', 'at': ['g', -.2], 's': 76}, {'text': 'One ball', 'at': ['b', -.2], 's': 76}, {'text': 'Five minutes on the clock', 'at': ['f', -.2], 's': 76}], chatW=1400)]),
 B('rlcs', ['p6_02'], post=.5, flat=True, cues={'tw': 'Twitch', 'mar': 'March 2016', 'rlcs': 'the Rocket League Championship'},
   els=[D('jumbo', lines=[{'text': 'Watched on Twitch', 's': 50, 'at': .2, 'it': False, 'c': '#cfdcff'}, {'text': 'March 2016', 's': 70, 'at': ['mar', -.2]}, {'text': 'Rocket League\nChampionship Series', 's': 112, 'at': ['rlcs', -.2], 'c': GOLD, 'type': 1.6}], sub='A professional league, announced by Psyonix', subAt=['rlcs', 1.6], out=None)]),
 B('s1', ['p6_03'], post=.5, flat=True, cues={'n': '55,000', 'ib': 'iBUYPOWER'},
   els=[PH('rlcs1', 0, zoom=[1.03, 1.1], b=.45, pos='50% 30%', what='RLCS Season 8 Oceanic Championship finals, 2019'),
        D('board', bg=False, top='Season 1 · 2016', l={'name': 'Champions', 'col': 'Prize pool', 'rows': [{'name': 'iBUYPOWER Cosmic', 'to': 55000, 'pre': '$', 'at': ['n', -.3], 'dur': .9, 'tag': 'Winners', 's': 50, 'vs': 64}]}, y=420)]),
 B('s23', ['p6_04'], post=.5, flat=True, cues={'a': '125,000', 'b': '300,000'},
   els=[D('ranks', top='The prize pool', sx=520, rise=90, vs=84, ls=36, sc=1.12, cy=930, items=PRIZE(3, [.2, ['a', -.2], ['b', -.2]]))]),
 B('xg', ['p6_05', 'p6_05b'], gaps=[.4], post=.5, flat=True, cues={'x': 'Summer X Games', 'e': 'ESPN3', 'nbc': 'NBC Sports', 'n': '100,000'},
   els=[D('jumbo', lines=[{'text': 'July 2017', 's': 60, 'at': .2}, {'text': 'Summer X Games', 's': 120, 'at': ['x', -.2]}, {'text': 'Final streamed on ESPN3', 's': 56, 'at': ['e', -.3], 'it': False, 'c': '#cfdcff'}, {'text': 'NBC Sports tournament · $100,000', 's': 64, 'at': ['nbc', -.2], 'c': GOLD}])]),
 B('lon', ['p6_06'], post=.5, flat=True, cues={'cb': 'Copper Box'},
   els=[PH('copper', 0, label='Copper Box Arena, London', sub='June 2018 · the season five world championship · photographed 2022', labAt=['cb', -.3])]),
 B('gf', ['p6_07'], post=.5, flat=True, cues={'d': 'Dignitas', 'nrg': 'NRG', 'g7': 'seventh game'},
   els=[HUD(dim=.2, sb={'l': {'name': 'NRG', 'v': '3', 'at': ['nrg', -.1]}, 'r': {'name': 'Dignitas', 'v': '3', 'at': ['d', -.1]}, 'clock': {'text': 'Final', 's': 44, 'sub': 'Games won'}}, big={'at': ['g7', -.4], 'text': 'Game 7', 's': 240, 'top': 'The grand final'})]),
 B('late', ['p6_08'], post=.5, flat=True, cues={'sc': 'Dignitas scored', 'ti': 'the title'},
   els=[D('goal', hitAt=['sc', .2], pre0='The last seconds', top='In the last seconds', text='Dignitas', s=230, sub='It looked like the title', subAt=['ti', -.5])]),
 B('rule', ['p6_09'], post=.6, flat=True, cues={'z': 'reaches zero', 'g': 'touches the ground', 'ends': 'It ends'},
   els=[D('zero', sb={'l': {'name': 'Blue', 'v': ''}, 'r': {'name': 'Orange', 'v': ''}, 'clock': {'from': 4, 'to': 0, 'at': ['z', -3.6], 'dur': 3.6, 'zsub': 'Ball still in play'}},
          pts=[{'at': .1, 'x': 520, 'h': 180}, {'at': 1.5, 'x': 900, 'h': 300, 'c': 'o'}, {'at': 3.0, 'x': 1300, 'h': 260}, {'at': 4.5, 'x': 820, 'h': 320, 'c': 'o'}, {'at': 6.0, 'x': 1150, 'h': 280}, {'at': 7.5, 'x': 700, 'h': 300, 'c': 'o'}, {'at': 9.0, 'x': 1200, 'h': 260}, {'at': 10.5, 'x': 900, 'h': 240}],
          lines=[{'text': 'The match does not end at zero', 'at': ['z', 0], 's': 64, 'up': False, 'out': ['ends', -.2]}, {'text': 'It ends when the ball touches the ground', 'at': ['ends', 0], 's': 64, 'up': False}])]),
 B('zero', ['p6_10'], post=.6, flat=True, cues={'up': 'stayed up', 'exp': 'time had expired', 'net': 'in the net'},
   els=[D('zero', sb={'l': {'name': 'NRG', 'v': ''}, 'r': {'name': 'Dignitas', 'v': ''}, 'clock': {'text': '0:00', 'hot': True, 'sub': 'Ball still in play'}},
          pts=[{'at': .1, 'x': 420, 'h': 220, 'c': 'o'}, {'at': 1.4, 'x': 760, 'h': 320}, {'at': ['exp', -.6], 'x': 1050, 'h': 300, 'c': 'o'}, {'at': ['net', -1.0], 'x': 1380, 'h': 330}, {'at': ['net', -.1], 'x': 1790, 'h': 130, 'goal': 'blue', 'arc': 60}],
          lines=[{'text': 'The ball stayed up', 'at': ['up', -.2], 's': 64, 'up': False, 'out': ['exp', -.4]}, {'text': 'After time had expired', 'at': ['exp', -.2], 's': 64, 'up': False, 'out': ['net', -.2]}, {'text': 'NRG score', 'at': ['net', 0], 's': 150}])]),
 B('ot', ['p6_11'], post=.5, flat=True, cues={'ot': 'Overtime', 'won': 'Dignitas won', 'n': '100,000'},
   els=[D('board', top='Overtime', ts=90, l={'name': 'NRG', 'col': 'Runners-up', 'rows': [{'name': 'Forced overtime at 0:00', 'v': '', 'at': .4}]}, r={'name': 'Dignitas', 'col': 'World champions', 'rows': [{'name': 'Won it in overtime', 'v': '', 'at': ['won', -.1]}, {'name': 'First prize', 'to': 100000, 'pre': '$', 'at': ['n', -.3], 'dur': .8, 'hot': True}]})]),
 B('replay', ['p6_12'], post=.6, flat=True, cues={'z': 'zero seconds', 're': 'replay'},
   els=[D('zero', replay=.2, sb={'l': {'name': 'NRG', 'v': ''}, 'r': {'name': 'Dignitas', 'v': ''}, 'clock': {'text': '0:00', 'hot': True}},
          pts=[{'at': .1, 'x': 760, 'h': 320}, {'at': 1.2, 'x': 1050, 'h': 300, 'c': 'o'}, {'at': 2.3, 'x': 1380, 'h': 330}, {'at': 3.2, 'x': 1790, 'h': 130, 'goal': 'blue', 'arc': 60}], lines=[{'text': 'The goal at zero seconds', 'at': ['z', -.6], 's': 76, 'up': False}])]),
 B('s6', ['p6_13'], post=.5, flat=True, cues={'n': '1 million'},
   els=[D('ranks', top='The prize pool', sx=440, rise=80, vs=74, ls=34, items=PRIZE(4, [0, 0, 0, ['n', -.3]]), sub='September 2018', subAt=.3)]),
 B('madrid', ['p6_13b'], post=.5, flat=True, cues={'m': 'Madrid', 'won': 'won the world championship'},
   els=[HUD(dim=.3, sb={'l': {'name': 'NRG', 'v': 'World champions', 'at': ['won', -.2]}, 'clock': {'text': '2019', 'sub': 'December'}, 'w': 560, 'vs': 50}, big={'at': ['m', -.2], 'text': 'Madrid', 's': 220, 'top': 'December 2019', 'sub': 'The title they had missed by one overtime', 'subAt': ['won', .6]})]),
 B('six', ['p6_14'], post=1.0, flat=True, cues={'can': 'cancelled', 'n': '6 million'},
   els=[D('ranks', top='The prize pool', sx=370, rise=62, vs=58, ls=30, items=PRIZE(6, [0, 0, 0, 0, ['can', -.2], ['n', -.3]]))]),
]
P7 = [
 CH(7, 'Crates', 'What is inside the box?'),
 B('money', ['p7_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'s': 'somewhere'},
   els=[PH('rlcs3', 0, label='The prize money', sub='had to come from somewhere', labAt=.3, pos='50% 30%', what='RLCS Season 8 Oceanic Championship finals, 2019')]),
 B('looks', ['p7_02'], post=.5, flat=True, cues={'pro': 'promised', 'bet': 'make you better', 'diff': 'different to look at'},
   els=[D('menu', top='The garage', sub='What you can buy', subAt=['pro', -.2], y=290, pad=14, s=46, vs=38, gap=14, items=[{'label': 'Car body', 'v': 'Looks only', 'at': .5}, {'label': 'Decal', 'v': 'Looks only', 'at': .8}, {'label': 'Wheels', 'v': 'Looks only', 'at': 1.1}, {'label': 'Rocket boost', 'v': 'Looks only', 'at': 1.4}, {'label': 'Speed and power', 'v': 'Not for sale', 'vc': RED, 'at': ['bet', -.3], 'selAt': ['bet', .3]}])]),
 B('rarity', ['p7_03'], post=.5, flat=True, cues={'j': 'June 2016', 'r': 'rarity', 'd': 'began to drop'},
   els=[D('drop', top='June 2016 · item drops', items=[C('decal', 'Rare', 'rare', at=['d', -.1]), C('wheel', 'Very rare', 'veryrare', at=['d', .3]), C('boost', 'Import', 'import', at=['d', .7]), C('wheel', 'Exotic', 'exotic', at=['d', 1.1]), C('decal', 'Black market', 'black', at=['d', 1.5])], foot='Graded by rarity', footAt=['r', -.2])]),
 B('crate', ['p7_04', 'p7_05'], gaps=[.5], post=.9, flat=True, cues={'cr': 'crates', 'lock': 'A locked box', 'key': 'a key', 'rand': 'random'},
   els=[D('crate', top='September 2016\nCrates', notes=[{'text': 'A locked box, earned by playing', 'at': ['lock', -.1]}, {'text': 'To open it, you buy a key', 'at': ['key', -.5]}], keyAt=['key', -.4], openAt=['rand', -1.6], spin=1.9,
          items=[C('decal', 'Decal', 'rare', top='Rare'), C('wheel', 'Wheels', 'veryrare', top='Very rare'), C('boost', 'Boost', 'import', top='Import'), C('wheel', 'Wheels', 'exotic', top='Exotic')], pick=1, sub='What was inside was random', subAt=['rand', .1])]),
 B('rules', ['p7_05b'], post=.5, flat=True, cues={'off': 'switch crate drops off', 'sold': 'could not be sold', 'skin': 'skin gambling'},
   els=[D('patch', head='Crate rules', date='2016', lines=[{'text': 'Crate drops', 'v': 'Can be switched off', 'at': ['off', -.2]}, {'tag': 'REMOVED', 'text': 'Selling items for money outside the game', 's': 40, 'at': ['sold', -.3]}, {'tag': 'REMOVED', 'text': 'Skin gambling', 'at': ['skin', -.3]}])]),
 B('trade', ['p7_06'], post=.6, flat=True, cues={'tr': 'trade items', 'eco': 'An economy', 'pw': 'painted wheels', 'rd': 'rare decals'},
   els=[D('trade', top='September 2016 · player trading', l=[C('wheel', 'Painted\nwheels', 'exotic', at=['pw', -.3])], r=[C('decal', 'Rare\ndecal', 'rare', at=['rd', -.3]), C('key', 'Keys', 'common', at=['rd', .1])], acceptAt=['rd', .15], sub='An economy grew up around them', subAt=['eco', -.1])]),
 B('fund', ['p7_07'], post=.5, flat=True, cues={'es': 'support esports', 'n': 'More than 1 million'},
   els=[D('goal', hitAt=['n', -.1], pre0='Where the crate money went', top='From crates and cosmetics, in the first year', ts=44, pre='$', to=1, unit='M+', dur=.5, sub='into competitions')]),
 B('seventy', ['p7_08'], post=.5, flat=True, cues={'c': '10.5 million', 'n': '70 percent'},
   els=[D('gauge', top='By March 2017', steps=[{'to': 70, 'at': ['n', -.3], 'dur': 1.0}], unit='%', label='Bought extras', sub='10.5 million copies sold by then', subAt=['c', -.2])]),
 B('lic', ['p7_08b'], post=.5, flat=True, cues={'l': 'Licensed cars'},
   els=[PH('k_art3', 0, label='Licensed cars', sub='Sold as paid extras', labAt=['l', -.1], b=1.0, sat=1.0)]),
 B('pass', ['p7_09'], post=.5, flat=True, cues={'rp': 'Rocket Pass', 't': 'Tiers', 'paid': 'paid track'},
   els=[D('pass', top='September 2018 · Rocket Pass', lanes=['Free', 'Premium'], sub='Rewards unlocked by playing', subAt=['t', -.2], y=330, items=[{'top': 'Free', 'label': 'Decal', 'icon': 'decal', 'at': ['rp', -.2]}, {'top': 'Free', 'label': 'Wheels', 'icon': 'wheel', 'at': ['t', -.2]}, {'top': 'Free', 'label': 'Boost', 'icon': 'boost', 'at': ['t', .5]}, {'top': 'Premium', 'label': 'Topper', 'icon': 'hat', 'c': 'exotic', 'at': ['paid', -.5]}, {'top': 'Premium', 'label': 'Car body', 'icon': 'car', 'c': 'exotic', 'at': ['paid', .3]}])]),
 B('gov', ['p7_10'], post=.6, flat=True, cues={'gov': 'governments', 'lb': 'loot boxes'},
   els=[D('crate', top='Loot boxes', ts=110, cx=1380, notes=[{'text': 'Governments had started to look hard', 'at': ['gov', -.1], 's': 54}], keyAt=99, openAt=99)]),
 B('bp', ['p7_11'], post=.5, flat=True, cues={'dec': 'December 2019', 'bp': 'blueprints', 'which': 'exactly which item', 'cost': 'what it would cost'},
   els=[D('bp', top='December 2019\nCrates are removed', head='Blueprint', notes=[{'text': 'Shows exactly which item it builds', 'at': ['which', -.3]}, {'text': 'And what it will cost', 'at': ['cost', -.3]}])]),
 B('sums', ['p7_12'], post=.5, flat=True, cues={'sums': 'did the sums', 'more': 'cost more'},
   els=[HUD(dim=.3, sb={'l': {'name': 'Opening crates', 'v': 'Cheaper', 'at': ['more', .4]}, 'r': {'name': 'Building blueprints', 'v': 'Dearer', 'at': ['more', -.2]}, 'clock': {'text': 'vs'}, 'w': 560, 'vs': 54}, chat=[{'name': 'Players', 'text': 'did the sums', 'at': ['sums', -.3], 's': 60}], big={'at': ['more', -.2], 'text': 'It cost more', 's': 190, 'glow': RED})]),
 B('half', ['p7_13'], post=1.0, flat=True, cues={'week': 'Within a week', 'half': 'in half', 'ref': 'refunded'},
   els=[D('bp', top='One week later', head='Blueprint', to=100, unit='%', costLabel='Price to build', costAt=.4, halfAt=['half', -.3], cutText='Cut in half. The difference refunded')]),
]
P8 = [
 CH(8, 'Epic', 'What does a new owner change?'),
 B('sold', ['p8_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'d': '1st of May', 'sold': 'was sold'},
   els=[D('jumbo', lines=[{'text': '1 May 2019', 's': 90, 'at': ['d', -.2]}, {'text': 'Psyonix is sold', 's': 160, 'at': ['sold', -.3], 'c': GOLD}])]),
 B('epic', ['p8_02'], post=.5, flat=True, cues={'e': 'Epic Games', 'hired': 'had hired', 'six': 'sixteen years'},
   els=[PH('epic_hq', 0, label='Epic Games', sub='Cary, North Carolina', labAt=['e', -.2], out=['hired', -.3]),
        D('pass', at=['hired', -.25], top='Sixteen years', tw=470, items=[{'top': '2003', 'label': 'Epic hires the studio\nto build Onslaught', 'icon': 'car', 'at': ['hired', 0], 'ls': 28}, {'top': '2019', 'label': 'Epic buys the studio', 'icon': 'coin', 'c': 'exotic', 'at': ['six', -.4], 'ls': 28}])]),
 B('emp', ['p8_03'], post=.5, flat=True, cues={'p': 'not disclosed', 'n': '132'},
   els=[D('crowd', top='Price: not disclosed', to=132, per=1, n=132, cols=22, runAt=['n', -1.2], dur=1.6, sub='employees at Psyonix', subAt=['n', .5], note='One seat, one employee')]),
 B('yacht', ['p8_03b'], post=.5, flat=True, cues={'y': 'a superyacht', 'n': '56 metres'},
   els=[HUD(bg='satbeach', b=.5, credit=bk.PHOTOS.get('satbeach', {}).get('credit', ''), big={'at': ['y', -.3], 'runAt': ['n', -.4], 'to': 56, 'unit': ' m', 'dur': .8, 'top': 'A superyacht', 'sub': 'bought by the founder with his share', 'y': 330})]),
 B('rev', ['p8_04'], post=.5, flat=True, cues={'store': 'its own store', 'steam': 'On Steam', 'ang': 'angry reviews'},
   els=[D('store', store='Steam', title='Rocket League', by='Now owned by the maker of a rival store', byAt=['store', -.2], prices=[{'at': .3, 'text': 'Paid game', 'c': '#1c5fd0'}], rows=[{'k': 'Recent reviews', 'v': 'A wave of angry reviews', 'c': RED, 's': 50, 'at': ['ang', -.6]}], banner={'at': ['ang', .3], 'text': 'Review bombing after the sale'})]),
 B('mac', ['p8_05'], post=.5, flat=True, cues={'j': 'January 2020', 'm': 'Mac and Linux', 'on': 'end online support'},
   els=[D('patch', head='Announcement', date='January 2020', lines=[{'tag': 'REMOVED', 'text': 'Online play on Mac', 'v': 'By March 2020', 'at': ['on', -.2]}, {'tag': 'REMOVED', 'text': 'Online play on Linux', 'v': 'By March 2020', 'at': ['m', .1]}])]),
 B('f2p', ['p8_06'], post=.5, flat=True, cues={'d': '23rd of September', 'free': 'free to play'},
   els=[D('kick', top='23 September 2020', items=[{'label': 'Free to play', 's': 210, 'at': ['free', -.2], 'glow': GRN, 'sub': 'on every platform'}], goAt=['free', -.1])]),
 B('pc', ['p8_07'], post=.5, flat=True, cues={'egs': 'Epic Games Store', 'own': 'already owned', 'new': 'Nobody new'},
   els=[D('board', top='On PC', l={'name': 'Epic Games Store', 'col': '', 'rows': [{'name': 'New players', 'v': 'Download here', 'at': ['egs', -.2]}]}, r={'name': 'Steam', 'col': '', 'rows': [{'name': 'People who already owned it', 'v': 'Can keep playing', 'vs': 40, 'at': ['own', -.2]}, {'name': 'New players', 'v': 'Not available', 'vs': 40, 'at': ['new', -.2], 'hot': True}]})]),
 B('subs', ['p8_07b'], post=.5, flat=True, cues={'no': 'no longer', 'sub': 'paid subscription'},
   els=[D('menu', top='Playing online on console', car='orange', items=[{'label': 'Paid subscription', 'v': 'Required', 'at': .3, 'strikeAt': ['no', .2]}, {'label': 'Free to play', 'v': 'No subscription needed', 'vs': 32, 'at': ['sub', -.2], 'selAt': ['sub', .3]}])]),
 B('ssl', ['p8_08'], post=.6, flat=True, cues={'top': 'new top step', 'gc': 'Grand Champion', 'ssl': 'Supersonic Legend'},
   els=[D('ranks', top='The ranked ladder', items=[{'label': 'Bronze', 'at': .3}, {'label': 'Silver', 'at': .5}, {'label': 'Gold', 'at': .7}, {'label': 'Platinum', 'at': .9}, {'label': 'Diamond', 'at': 1.1}, {'label': 'Champion', 'at': 1.3}, {'label': 'Grand\nChampion', 'at': ['gc', -.2]}, {'label': 'Supersonic\nLegend', 'at': ['ssl', -.2], 'v': 'New', 'ghost': True}])]),
 B('mil', ['p8_09'], post=.5, flat=True, cues={'n': 'more than 1 million'},
   els=[D('crowd', top='24 September 2020', to=1000000, per=5000, n=200, cols=40, runAt=['n', -.3], dur=1.2, plus='+', s=190, sub='people playing at once', subAt=['n', 1.0], note='One seat, 5,000 players')]),
 B('side', ['p8_10'], post=.5, flat=True, cues={'nov': 'November 2021', 'ss': 'Rocket League Sideswipe'},
   els=[D('drop', top='November 2021', per=1, cw=520, ch=590, items=[C('phone', 'Rocket League\nSideswipe', 'rare', sub='A mobile spin-off', at=.5)])]),
 B('ann', ['p8_11'], post=.5, flat=True, cues={'oct': 'October 2023', 'tr': 'player-to-player trading'},
   els=[D('trade', top='October 2023', l=[C('wheel', 'Wheels', 'exotic', at=.4), C('decal', 'Decal', 'rare', at=.6)], r=[C('boost', 'Boost', 'import', at=.8)], sub='Announced: player to player trading will be removed', subAt=['tr', -.3])]),
 B('why', ['p8_12'], post=.5, flat=True, cues={'app': 'approach to cosmetics', 'not': 'not tradable'},
   els=[D('patch', head='The reason given', lines=[{'text': 'Epic’s approach to cosmetics', 'at': ['app', -.4]}, {'tag': 'REMOVED', 'text': 'Tradable items', 'at': ['not', -.3]}], foot='In Epic’s games, items are not tradable', footAt=['not', .3])]),
 B('pet', ['p8_13'], post=.5, flat=True, cues={'p': 'petition', 'n': '10,000'},
   els=[D('crowd', top='A petition against the change', to=10000, per=50, n=200, cols=40, runAt=['n', -.5], dur=1.0, pre='Nearly ', s=170, sub='signatures', subAt=['n', .5], note='One seat, fifty signatures')]),
 B('off', ['p8_14'], post=.7, flat=True, cues={'d': '5th of December', 'off': 'switched off'},
   els=[D('trade', top='Player to player trading', l=[C('wheel', 'Wheels', 'exotic', at=0), C('decal', 'Decal', 'rare', at=0)], r=[C('boost', 'Boost', 'import', at=0)], offAt=['off', -.2], offText='5 December 2023\nTrading removed', offS=96)]),
 B('race', ['p8_15'], post=.5, flat=True, cues={'three': 'Three days later', 'rr': 'Rocket Racing', 'fn': 'inside Fortnite', 'cross': 'cross between'},
   els=[D('queue', top='8 December 2023', hubTop='One garage', hub0='Cars', items=[{'label': 'Rocket\nLeague', 'icon': 'ball', 'c': BL, 'linkAt': ['cross', -.3], 'onSub': 'Cars shared'}, {'label': 'Rocket\nRacing', 'icon': 'flag', 'c': OR, 'at': ['rr', -.2], 'sub': 'Made by Psyonix\ninside Fortnite', 'linkAt': ['cross', 0], 'onSub': 'Cars shared'}], status=[{'text': 'A racing game, launched by Epic inside Fortnite', 'at': ['fn', -.3], 's': 40}])]),
 B('blast', ['p8_15b'], post=1.0, flat=True, cues={'y': '2024', 'b': 'BLAST'},
   els=[D('board', top='The championship series', l={'name': 'Run by', 'col': '', 'rows': [{'name': '2016 to 2023', 'v': 'Psyonix', 'at': .4}, {'name': 'From 2024', 'v': 'BLAST', 'at': ['b', -.2], 'hot': True}]})]),
]
P9 = [
 CH(9, 'Overtime', 'What happens after eleven years?'),
 B('eu', ['p9_01'], pre=.4, post=.5, flat=True, enter='fade', cues={'eu': 'Europe or North America'},
   els=[D('board', top='The world title', l={'name': 'Europe and North America', 'col': 'World titles', 'rows': [{'name': 'Every season to 2025', 'v': 'All of them', 'at': ['eu', -.3]}]}, r={'name': 'Every other region', 'col': '', 'rows': [{'name': 'To 2025', 'v': '0', 'at': ['eu', .6]}]})]),
 B('falc', ['p9_02'], post=.5, flat=True, cues={'tf': 'Team Falcons', 'maj': 'two Majors', 'first': 'first international title'},
   els=[D('goal', side='blue', hitAt=['maj', -.3], pre0='2025 · the Middle East', top='Major winners, 2025', text='Team Falcons', s=180, sub='The Middle East’s first international title', subAt=['first', -.3])]),
 B('lyon', ['p9_03', 'p9_03b'], gaps=[.4], post=.5, flat=True, cues={'ly': 'in Lyon', 'lost': 'four games to one', 'fans': 'nearly 10,000', 'na': 'North American'},
   els=[PH('parcol', 0, label='Lyon, September 2025', sub='The world championship · stadium at Décines, beside the arena', labAt=['ly', -.2], out=['lost', -.5]),
        HUD(at=['lost', -.45], dim=.25, sb={'l': {'name': 'NRG', 'to': 4, 'at': ['lost', -.2], 'dur': .5}, 'r': {'name': 'Team Falcons', 'to': 1, 'at': ['lost', .3], 'dur': .3}, 'clock': {'text': 'Final', 's': 44, 'sub': 'Games'}, 'w': 440},
            big={'at': ['fans', -.5], 'runAt': ['fans', -.2], 'to': 10000, 'pre': 'Nearly ', 'dur': .8, 's': 170, 'top': 'In the arena', 'sub': 'fans'}, chat=[{'name': 'NRG', 'text': 'First North American world title since 2019', 'at': ['na', -.6], 's': 44}], chatW=1300)]),
 B('rr', ['p9_04', 'p9_05', 'p9_05b'], gaps=[.4, .4], post=.6, flat=True, cues={'mar': 'March 2026', 'shut': 'shut down', 'cars': 'The cars'},
   els=[D('patch', head='Rocket Racing', lines=[{'tag': 'NEW', 'text': 'Launched inside Fortnite', 'v': '8 December 2023', 'at': .3}, {'tag': 'CHANGED', 'text': 'To be discontinued', 'v': 'March 2026', 'at': ['mar', -.2]}, {'tag': 'REMOVED', 'text': 'Shut down', 'v': '1 October 2026', 'at': ['shut', -.2]}, {'text': 'Cars players bought there', 'v': 'Kept', 'vc': GRN, 'at': ['cars', -.1]}])]),
 B('paris', ['p9_06'], post=.5, flat=True, cues={'may': 'May 2026', 'kc': 'Karmine Corp', 'home': 'home crowd'},
   els=[D('bracket', top='Paris Major · May 2026 · grand final', cols=[['Karmine Corp', 'Twisted Minds'], ['Karmine Corp']], ats=[['may', -.2], ['kc', .6]], bh=90, fs=44, cw=600, sub='Won in front of a home crowd', subAt=['home', -.3])]),
 B('ue6', ['p9_07'], post=.5, flat=True, cues={'tr': 'a trailer', 'rl': 'Rocket League', 'ue': 'Unreal Engine 6'},
   els=[D('jumbo', lines=[{'text': 'Paris Major · May 2026 · a trailer', 's': 46, 'at': .2, 'it': False, 'c': '#cfdcff'}, {'text': 'Rocket League', 's': 120, 'at': ['rl', -.2]}, {'text': 'Unreal Engine 6', 's': 150, 'at': ['ue', -.3], 'c': GOLD, 'type': .9}])]),
 B('ue3', ['p9_08'], post=.5, flat=True, cues={'ue3': 'Unreal Engine 3', 'no': 'No release date'},
   els=[D('patch', head='Engine update', lines=[{'text': 'Unreal Engine 3', 'v': 'Since 2015', 'at': ['ue3', -.2]}, {'tag': 'NEW', 'text': 'Unreal Engine 6', 'v': 'Announced May 2026', 'at': ['ue3', 1.4]}, {'text': 'Release date', 'v': 'Not given', 'vc': RED, 'at': ['no', -.2]}], bar={'at': ['no', .2], 'dur': .1, 'to': 0, 'label': 'Download not available yet'})]),
 B('eleven', ['p9_08b'], post=.5, flat=True, cues={'el': 'Eleven years', 'old': 'old engine', 'job': 'the job ahead'},
   els=[D('pass', top='Eleven years on one engine', items=[{'top': '2015', 'label': 'Launch', 'icon': 'ball', 'at': 0}, {'top': '2016', 'label': 'Crates', 'icon': 'key', 'at': .9}, {'top': '2018', 'label': 'Rocket Pass', 'icon': 'trophy', 'at': 1.8}, {'top': '2020', 'label': 'Free to play', 'icon': 'coin', 'at': 2.7}, {'top': '2023', 'label': 'Trading ends', 'icon': 'lock', 'at': 3.6}, {'top': '2026', 'label': 'A new engine\nannounced', 'icon': 'boost', 'c': 'exotic', 'at': ['job', -1.0]}])]),
 B('wc', ['p9_09'], post=.5, flat=True, cues={'j': 'June 2026', 'c': 'their countries', 'lb': 'leaderboard'},
   els=[D('board', top='June 2026 · the summer of the World Cup', ts=50, l={'name': 'A live global leaderboard', 'col': '', 'rows': [{'name': 'Pick a country', 'v': '', 'at': ['c', -.6]}, {'name': 'Win online matches', 'v': '', 'at': ['c', 0]}, {'name': 'Your country climbs', 'v': 'Live', 'at': ['lb', -.3], 'hot': True}]})]),
 B('fw', ['p9_10'], post=.5, flat=True, cues={'d': '20th of September', 'fw': 'Fort Worth', 'back': 'were back'},
   els=[PH('fortworth', 0, label='Fort Worth, Texas', sub='20 September 2026 · the world championship final', labAt=['fw', -.3])]),
 B('sweep', ['p9_11'], post=.5, flat=True, cues={'b': 'beat', 'n': 'four games to nil'},
   els=[HUD(dim=.2, sb={'l': {'name': 'Team Falcons', 'to': 4, 'at': ['n', -.3], 'dur': .8}, 'r': {'name': 'Spacestation', 'v': '0', 'at': ['n', .3]}, 'clock': {'text': 'Final', 's': 44, 'sub': 'Games'}, 'w': 480}, big={'at': ['n', .4], 'text': '4 : 0', 's': 280, 'top': 'World championship final, 2026'})]),
 B('firstw', ['p9_12'], post=.6, flat=True, cues={'first': 'first world title', 'out': 'outside Europe'},
   els=[D('goal', side='blue', hitAt=['first', -.2], top='World champions', text='Team Falcons', s=190, sub='The first from outside Europe and North America', subAt=['out', -.3])]),
 B('prize', ['p9_13'], post=.6, flat=True, cues={'a': '300,000', 'b': '1.2 million'},
   els=[D('board', top='World championship 2026', l={'name': 'Prize money', 'col': '', 'rows': [{'name': 'First prize', 'to': 300000, 'pre': '$', 'at': ['a', -.3], 'dur': .9, 'hot': True, 'vs': 70}, {'name': 'The whole pool', 'v': '$1.2 million', 'at': ['b', -.3]}]})]),
 B('began', ['p9_14'], pre=.5, post=.5, flat=True, cues={'drop': 'dropped a ball'},
   els=[D('kick', dropAt=['drop', .1], goAt=99, n=2, items=[{'label': 'A ball', 's': 200, 'at': ['drop', .8], 'sub': 'in a level full of cars'}])]),
 B('pass2', ['p9_15'], post=.5, flat=True, cues={'pub': 'Publishers passed', 'even': 'broke even'},
   els=[D('store', era='ps3', store='PlayStation Network', title=LONG, clip=960, by='Publishers passed on it', byAt=['pub', -.1], prices=[{'at': ['even', -.3], 'text': 'Barely broke even', 's': 60, 'c': '#b01226'}])]),
 B('rich', ['p9_16'], post=.5, flat=True, cues={'given': 'given away', 'x': 'a hundred times'},
   els=[D('goal', hitAt=['x', -.2], pre0='The second was given away', top='It made its studio', to=100, unit='x', dur=.8, sub='richer')]),
 B('same', ['p9_17'], post=.5, flat=True, cues={'g': 'Two goals', 'b': 'One ball', 'f': 'Five minutes'},
   els=[D('kick', top='The rules have not changed', items=[{'label': 'Two goals', 's': 190, 'at': ['g', -.15]}, {'label': 'One ball', 's': 190, 'at': ['b', -.15]}, {'label': 'Five minutes', 's': 190, 'at': ['f', -.15], 'glow': OR}], goAt=['f', .9])]),
 B('ground', ['p9_18'], post=1.2, flat=True, cues={'not': 'not over', 'g': 'hits the ground'},
   els=[D('zero', sb={'l': {'name': 'Blue', 'v': ''}, 'r': {'name': 'Orange', 'v': ''}, 'clock': {'text': '0:00', 'hot': True, 'sub': 'Ball still in play'}},
          pts=[{'at': .1, 'x': 560, 'h': 220}, {'at': 1.3, 'x': 900, 'h': 320, 'c': 'o'}, {'at': 2.5, 'x': 1250, 'h': 280}, {'at': 3.7, 'x': 880, 'h': 330, 'c': 'o'}, {'at': 4.9, 'x': 1200, 'h': 300}, {'at': 6.4, 'x': 960, 'h': 320}],
          lines=[{'text': 'The match is not over', 'at': ['not', -.4], 's': 84, 'up': False, 'y': 160}, {'text': 'until the ball hits the ground', 'at': ['g', -.9], 's': 64, 'up': False, 'y': 270}])]),
 B('subs', ['p9_19'], pre=.3, post=1.6, flat=True, enter='fade', cues={'sub': 'subscribe'},
   els=[PH('k_c0', 0, label='Which game next?', sub='Subscribe to TropicGames, and tell us', labAt=['sub', -.3], zoom=[1.02, 1.1], b=.8, sat=1.0)]),
]
PARTS = {1: COLD + P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9}
if not os.environ.get('V1'):
    import v2; v2.apply(PARTS, V, PH)
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json') and f != 'rs_p99.json'), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    print('film', round(t0, 1), 's', f'{int(t0 // 60)}:{int(t0 % 60):02d}')
def footage_pass():
    """give every clip its file name and length, write the cut list (h1/cuts.json), the record of sources (h1/clips.json) and the count per chapter"""
    cuts = {}; clips = []; per = {}
    def res(c, v, d=0.):
        return d if v is None else float(v) if isinstance(v, (int, float)) else c.get(v[0], 0) + v[1] if isinstance(v, (list, tuple)) else c.get(v, 0)
    T0 = 0.
    for n in range(1, 10):
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p))
        for sc in d['scenes']:
            for e in (sc.get('props') or {}).get('els', []):
                tgt = e if e['k'] == 'zvid' else e.get('bgv') if isinstance(e.get('bgv'), dict) else None
                if tgt is None: continue
                at = res(sc['cues'], e.get('at')); end = res(sc['cues'], e['out']) + .4 if e.get('out') is not None else sc['dur'] + .45; need = round(end - at + .35, 2)
                if tgt.get('sync'): tgt['ss'] = round(max(0., tgt['sync'][1] - (res(sc['cues'], tgt['sync'][0]) - at)), 2)
                src = tgt['vsrc']; cid = f"{src.replace('-', '_')}_{int(round(tgt['ss'] * 10)):05d}"; cuts[cid] = dict(src=src, ss=tgt['ss'], len=max(need, cuts.get(cid, {}).get('len', 0)), frame=SRC[src].get('frame'))
                shown = round(min(end - .4, sc['dur']) - at, 2); per.setdefault(n, []).append(shown)
                clips.append(dict(clip=cid, part=n, scene=sc['name'], film_time=round(T0 + sc['start'] + at, 1), shown=shown, source_start=tgt['ss'], **{k: SRC[src][k] for k in ('title', 'channel', 'url', 'licence')}))
                if e['k'] == 'zvid': e['src'] = cid; e['credit'] = e.get('credit', SRC[src].get('credit', ''))
                else: e['bgv'] = cid; e['bg'] = 'video'
        json.dump(d, open(p, 'w'), indent=1); T0 += round(d['total'] * 30) / 30
    for n in range(1, 10):   # a second run finds the names already set: read them back
        pass
    json.dump(cuts, open(f'{ROOT}/h1/cuts.json', 'w'), indent=1); json.dump(clips, open(f'{ROOT}/h1/clips.json', 'w'), indent=1)
    for n in sorted(per): print(f'part {n}: {len(per[n])} clips, {sum(per[n]):.0f} s of footage')
    print('footage', len(clips), 'clips', round(sum(sum(v) for v in per.values())), 's =', round(sum(sum(v) for v in per.values()) / 60, 2), 'min')
if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(PARTS[int(a)], f'rs_p{a}', quiet=bool(os.environ.get('QUIET')))
    parts_js()
    if len(sys.argv) == 10: footage_pass()
