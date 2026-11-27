"""Device test reel: one scene per Rocket League device, no narration.   H1_VOICE=vincent python3 h1/build_test.py  ->  rm/src/rs_p99.json (delete it before the film render)"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
def T(name, *els, hold=6.0): return B(name, [], hold=hold, post=0, flat=True, els=list(els))
TEST = [
 CH(3, 'The Sequel Nobody Wanted', 'Who pays for a game no publisher will touch?', hold=6.0),
 T('kick', Z('rl_kick', at=0, top='Full development', items=[{'label': '2013', 'at': .5}, {'label': '2014', 'at': 1.5}, {'label': '2015', 'at': 2.5}, {'label': 'GO!', 'at': 3.5, 'glow': '#ff8a1c'}], goAt=3.5, sub='Two years of work')),
 T('hud', Z('rl_hud', at=0, sb={'l': {'name': 'Budget', 'to': 2, 'pre': '$', 'unit': 'M', 'at': .5}, 'r': {'name': 'First year', 'to': 110, 'pre': '$', 'unit': 'M', 'at': 1.5}, 'clock': {'from': 300, 'to': 0, 'at': .5, 'dur': 5}},
     chat=[{'name': 'Design director', 'text': 'The best decision we ever made', 'at': 1}], big={'at': 2, 'to': 100, 'unit': 'x', 'top': 'Profits multiplied by', 'sub': 'within one year'}, gauge={'at': 1, 'to': 70, 'label': 'Boost'})),
 T('goal', Z('rl_goal', at=0, hitAt=2.2, top='Playing at the same moment', to=1000000, plus='+', sub='24 September 2020')),
 T('gauge', Z('rl_gauge', at=0, top='Frames per second', steps=[{'to': 30, 'at': .4}, {'to': 60, 'at': 2.4}], max=60, sub='Battle-Cars ran at 30', **{'from': 0})),
 T('ranks', Z('rl_ranks', at=0, top='The ranked ladder', items=[{'label': 'Bronze'}, {'label': 'Silver'}, {'label': 'Gold'}, {'label': 'Platinum'}, {'label': 'Diamond'}, {'label': 'Champion'}, {'label': 'Grand\nChampion'}, {'label': 'Supersonic\nLegend', 'at': 3.5, 'v': 'New'}])),
 T('zero', Z('rl_zero', at=0, sb={'l': {'name': 'NRG', 'v': '2'}, 'r': {'name': 'Dignitas', 'v': '3'}, 'clock': {'from': 4, 'to': 0, 'at': 0, 'dur': 2.5, 'zsub': 'Ball still in play'}},
     pts=[{'at': .2, 'x': 400, 'h': 30}, {'at': 1.6, 'x': 800, 'h': 260, 'c': 'o'}, {'at': 3.0, 'x': 1200, 'h': 300}, {'at': 4.4, 'x': 1700, 'h': 120, 'goal': 'orange'}], lines=[{'text': '0:00', 'at': 2.6, 's': 200}])),
 T('crowd', Z('rl_crowd', at=0, top='First week', to=183000, per=1000, n=183, cols=31, sub='people had played', cap=120000, banner={'at': 3, 'text': 'Servers full'})),
 T('jumbo', Z('rl_jumbo', at=0, lines=[{'text': 'Supersonic Acrobatic\nRocket-Powered Battle-Cars', 's': 84, 'type': 2.2, 'at': .4, 'strikeAt': 3.6}, {'text': 'Rocket League', 's': 150, 'at': 4.2, 'c': '#ffd23c'}], sub='Announced February 2014')),
 T('shoot', Z('rl_shoot', at=0, feed=[{'text': 'December 2002', 'at': .4}, {'text': '> VehicleMOD loaded', 'at': 1.2, 'c': '#7dff7d'}], label='ONSLAUGHT', sub='Unreal Tournament 2004', labelAt=3.2)),
 T('crate', Z('rl_crate', at=0, top='September 2016\nCrates', notes=[{'text': 'Earned by playing', 'at': .8}, {'text': 'Opened with a key you buy', 'at': 1.5}], keyAt=1.2, openAt=2.2, spin=2.0,
     items=[{'label': 'Decal', 'icon': 'decal', 'c': 'rare', 'top': 'Rare'}, {'label': 'Wheels', 'icon': 'wheel', 'c': 'veryrare', 'top': 'Very rare'}, {'label': 'Boost', 'icon': 'boost', 'c': 'import', 'top': 'Import'}, {'label': 'Wheels', 'icon': 'wheel', 'c': 'exotic', 'top': 'Exotic'}], pick=1, sub='What was inside was random')),
 T('bp', Z('rl_bp', at=0, top='December 2019\nCrates are removed', notes=[{'text': 'The item is shown before you pay', 'at': 1}], to=2000, costAt=1.6, halfAt=3.6, cutText='Prices cut in half within a week')),
 T('trade', Z('rl_trade', at=0, top='Player to player trading', l=[{'label': 'Wheels', 'icon': 'wheel', 'c': 'exotic'}, {'label': 'Decal', 'icon': 'decal', 'c': 'rare'}], r=[{'label': 'Boost', 'icon': 'boost', 'c': 'import'}], acceptAt=1.6, offAt=3.6, offText='5 December 2023\nTrading removed')),
 T('pass', Z('rl_pass', at=0, top='Rocket Pass', lanes=['Free', 'Premium'], items=[{'top': '2016', 'label': 'Item drops', 'icon': 'decal', 'at': .3}, {'top': '2016', 'label': 'Crates and keys', 'icon': 'key', 'at': 1.4}, {'top': '2018', 'label': 'Rocket Pass', 'icon': 'trophy', 'at': 2.6}, {'top': '2019', 'label': 'Blueprints', 'icon': 'wheel', 'at': 3.8}, {'top': '2023', 'label': 'Trading ends', 'icon': 'lock'}])),
 T('bracket', Z('rl_bracket', at=0, top='World Championship 2026', cols=[['Team Falcons', 'Team A', 'Team B', 'Spacestation'], ['Team Falcons', 'Spacestation'], ['Team Falcons']], ats=[.3, 1.6, 3.0], prize={'k': 'First prize', 'to': 300, 'pre': '$', 'unit': 'K', 'at': 3.6})),
 T('board', Z('rl_board', at=0, top='Contract work', l={'name': 'For Epic', 'col': 'Role', 'rows': [{'name': 'Gears of War', 'v': 'Support', 'at': .5}, {'name': 'Unreal Tournament 3', 'v': 'Support', 'at': 1.2}]}, r={'name': 'Own game', 'col': '', 'rows': [{'name': 'Track Addict', 'v': '2006', 'at': 2.4, 'tag': 'New'}]})),
 T('menu', Z('rl_menu', at=0, top='What the team tried', items=[{'label': 'Power-ups', 'at': .4, 'strikeAt': 3}, {'label': 'A grittier look', 'at': 1.0, 'strikeAt': 3.2}, {'label': 'An open world', 'at': 1.6, 'strikeAt': 3.4}, {'label': 'The core game', 'at': 4, 'selAt': 4.3, 'v': 'Kept'}])),
 T('queue', Z('rl_queue', at=0, top='Who can share a match', items=[{'label': 'PlayStation 4', 'icon': 'pad', 'blockAt': 2.5, 'sub': 'Waiting on Sony'}, {'label': 'Xbox One', 'icon': 'pad', 'linkAt': 1.5, 'c': '#39e58c'}, {'label': 'Windows', 'icon': 'pc', 'linkAt': 1.0}, {'label': 'Switch', 'icon': 'pad', 'linkAt': 2.0, 'c': '#ff4055'}], status=[{'text': 'Searching for players', 'at': .5}, {'text': 'Sony did not say yes', 'at': 3, 'c': '#b01226'}])),
 T('drop', Z('rl_drop', at=0, top='Graded by rarity', items=[{'label': 'Rare', 'c': 'rare', 'icon': 'decal'}, {'label': 'Very rare', 'c': 'veryrare', 'icon': 'wheel'}, {'label': 'Import', 'c': 'import', 'icon': 'boost'}, {'label': 'Exotic', 'c': 'exotic', 'icon': 'wheel'}, {'label': 'Black market', 'c': 'black', 'icon': 'decal'}], foot='June 2016')),
 T('term', Z('rl_term', at=0, lines=[{'text': 'YOU ARE IN A DARK CAVE.', 'at': .4}, {'text': '> EDIT DIALOGUE', 'at': 1.2, 'type': 1.0}, {'text': 'YOU ARE IN DAVE\'S CAVE.', 'at': 3.0, 'c': '#ffe680'}], cap='1983 · age eight')),
 T('store', Z('rl_store', at=0, era='ps3', store='PlayStation Network', title='Supersonic Acrobatic Rocket-Powered Battle-Cars', clip=1000, type=2.0, by='Psyonix · October 2008', prices=[{'at': 2.4, 'text': '$14.99'}], rows=[{'k': 'Downloads', 'to': 2000000, 'at': 3, 'plus': '+'}, {'k': 'Reviews', 'v': 'Mixed', 'at': 4}])),
 T('patch', Z('rl_patch', at=0, head='Free updates', ver='v1.xx', date='2015 to 2016', lines=[{'tag': 'NEW', 'text': 'Hockey on ice', 'at': .6}, {'tag': 'NEW', 'text': 'Basketball', 'at': 1.4}, {'tag': 'REMOVED', 'text': 'Mac and Linux online play', 'at': 2.2, 'v': 'March 2020'}], bar={'at': 3, 'dur': 2, 'label': 'Updating', 'done': 'Up to date'})),
]
if __name__ == '__main__':
    shots_json(); build(TEST, 'rs_p99')
    open(f'{ROOT}/rm/src/parts.js', 'w').write("import p99 from './rs_p99.json';\nexport const PARTS = {'99': p99};\n")
