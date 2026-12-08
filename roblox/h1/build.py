"""The Entire Story of Roblox: scene specs. Sample = cold open + the opening of chapter 1.   H1_VOICE=vincent python3 h1/build.py 1
Every duration and cue comes from Vincent's own take (tts/ev/vincent). On screen: Roblox's press-kit images, archived pages, free-licence photographs,
type, and the film's own devices (rm/src/rbd.jsx). No avatar is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
KR99 = 'Knowledge Revolution, management page, archived February 1999'
_d = CAPS['kr_david']['hl']; DCROP = _d['grad2'][0][1] + 2 * (_d['grad2'][0][1] - _d['grad'][0][1]) - 3   # the card ends cleanly under its third line of text
YEARS = [{'label': '1985', 'sub': 'Stanford'}, {'label': '1989', 'sub': 'Knowledge Revolution', 'c': '#f2c230'}, {'label': '1998', 'sub': 'Sold', 'c': '#2f6fd6'}, {'label': '2004', 'sub': 'Roblox', 'c': '#d5342a'}]
COLD = [
 B('online', ['co01'], pre=.9, post=.5, enter='fade', flat=True, cues={'more': 'more than', 'same': 'at the same'},
   els=[Z('rw_stack', at=0, top='23 August 2025', to=45000000, runAt=['more', -.1], dur=2.2, plus='+', sub='people inside Roblox at the same moment', subAt=['same', -.3], note='One brick, one million people')]),
 B('brain', ['co02'], post=.6, flat=True, cues={'single': 'a single game', 'four': 'four months', 'young': 'young developers', 'n': '25 million'}, bg=BG('k_content_discovery_on_roblox_', b=.16, what='Roblox'),
   els=[Z('rb_page', at=.1, title='Steal a Brainrot', titleAt=['single', 0], type=.9, by='a group of young developers', byAt=['young', -.3], to=25000000, numAt=['n', -.25], dur=1.4,
          stats=[{'k': 'Built in', 'v': '4 months', 'at': ['four', -.1]}, {'k': 'Record set', 'v': 'Autumn 2025', 'at': ['n', 1.3]}], sub='The most players one Roblox game has held at once', subAt=['n', 1.5])]),
 B('year', ['co03', 'co04'], gaps=[.4], post=.7, flat=True, cues={'h': '123.9', 'earn': 'earned more'},
   els=[Z('rw_hud', at=0, bg='k_gameplay_on_roblox', b=.6, credit='Roblox · Roblox press kit', board={'title': 'Roblox', 'col': '2025', 'w': 880, 's': 44, 'vs': 64, 'pad': 22,
          'rows': [{'name': 'People a day, on average', 'to': 127, 'unit': 'M', 'at': .5, 'dur': 1.0}, {'name': 'Hours spent', 'to': 123.9, 'dec': 1, 'unit': 'B', 'at': ['h', -.2], 'dur': 1.4, 'hot': True, 's': 84},
                   {'name': 'Hours a day, each', 'to': 2.7, 'dec': 1, 'at': ['h', 2.2], 'dur': .8}]},
          big={'at': ['L_co04', 0], 'runAt': ['earn', -.3], 'to': 1.5, 'dec': 1, 'pre': '+$', 'unit': 'B', 'dur': 1.6, 'top': 'Earned by the people who make the games', 'sub': '$1,503.1 million in 2025', 'y': 470})]),
 B('users', ['co05'], post=.6, flat=True, cues={'its': 'Its users'},
   els=[ph('k_millions_of_roblox_experienc', 0, label='Roblox did not make these games', labAt=.25, zoom=[1.3, 1.42], b=1.0, sat=1.0, vig=.35, out=['its', -.1]),
        ph('k_environment_creation_in_robl', ['its', -.15], label='Its users did', sub='Roblox Studio, the tool they build with', labAt=['its', 0], zoom=[1.3, 1.42], b=1.0, sat=1.0, vig=.35)]),
 B('duty', ['co06'], post=.5, flat=True, cues={'aug': 'in August', 'duty': 'server duty'},
   els=[Z('rw_hud', at=0, bg='world', dim=.22, board={'title': 'Roblox', 'col': 'August 2006', 'w': 900, 's': 46, 'vs': 62, 'pad': 22, 'rows': [{'name': 'Accounts, about', 'to': 1850, 'at': ['aug', .2], 'dur': 1.0}, {'name': 'Multiplayer maps', 'v': '1', 'at': ['aug', 1.6]}]},
          big={'at': .2, 'text': '2006', 'top': 'Nineteen years earlier', 'y': 430, 'c': '#fff', 's': 260})]),
 B('mail', ['co07'], pre=.3, post=1.3, flat=True, cues={'new': 'A new record'},
   els=[Z('rw_hud', at=0, bg='world', dim=.34, bar=False, board={'title': 'In game', 'col': '5', 'w': 520, 's': 38, 'pad': 16, 'rows': [{'name': f'Player {i + 1}', 'at': ['new', .9 + i * .16]} for i in range(5)]}),
        Z('rb_mail6', at=0, left=True, w=1060, dy=60, win='New record', head=[['From:', 'David'], ['To:', 'The team'], ['Sent:', '11 August 2006']], text='5 people in-game,\na new record!', s=84, typeAt=.3, type=2.3)]),
 B('title', ['co08'], pre=.5, post=1.0, flat=True, enter='fade', cues={'story': 'entire story'},
   els=[ph('k_roblox_brand_horizontal_expe', 0, label='The entire story', labAt=['story', -.1], zoom=[1.02, 1.1], b=1.0, sat=1.0, vig=.4)]),
 B('tease', ['co09'], post=.9, flat=True, els=[Z('rb_lab', at=.05, mode='tease', title='Physics lab - [cars]')]),
]
P1 = [
 CH(1, 'The Physics Lab', 'Why were the students crashing the cars?'),
 B('stan', ['p1_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'david': 'David', 'grad': 'graduates'},
   els=[ph('stanford', 0, label='Stanford University', sub='1985', zoom=[1.03, 1.1], out=['david', -.2]),
        ph('p_baszucki18', ['david', -.3], label='David Baszucki', sub='Photo: TechCrunch, 2018', labAt=['david', -.1], zoom=[1.02, 1.08], pos='50% 30%', out=['grad', .5]),
        ph('stanford2', ['grad', .4], zoom=[1.08, 1.02], b=.5),
        zc('kr_david', ['grad', .6], marks=[('name', ['grad', .8]), ('grad', ['grad', 1.1]), ('grad2', ['grad', 1.6])], w=1500, crop=DCROP, cap=KR99)]),
 B('apple', ['p1_02'], post=.5, flat=True, cues={'ap': 'Apple'}, els=[ph('apple2', 0, label='An Apple II', sub='Minnesota, as a teenager', labAt=['ap', -.5], zoom=[1.03, 1.12])]),
 B('kr', ['p1_03'], post=.6, flat=True, cues={'f': 'founded', 'kr': 'Knowledge'},
   els=[Z('rw_obby', at=0, items=YEARS, cur=1, goAt=.25, travel=1.1, out=['kr', -.35]), zc('kr_home', ['kr', -.3], w=960, cap='krev.com, archived November 1996', veil=.6)]),
 B('ip', ['p1_04'], post=.5, flat=True, bg=BG('k_creator_working_on_a_roblox_', b=.0, what=''), els=[zc('ip_shots', .05, w=1100, push=1.05, cap='Interactive Physics · Design Simulation Technologies')]),
 B('draw', ['p1_05'], post=1.3, flat=True, cues={'ci': 'circles', 'bl': 'blocks', 'ro': 'ropes', 'sp': 'springs', 'gr': 'gravity', 'go': 'watch'},
   els=[Z('rb_lab', at=.05, mode='draw', circle=['ci', -.2], block=['bl', -.2], rope=['ro', -.2], spring=['sp', -.2], grav=['gr', -.25], go=['go', -.1], title='Physics lab - [untitled]')]),
 B('mag', ['p1_06'], post=.5, flat=True, cues={'cor': 'Cornell', 'flew': 'flew'}, els=[ph('mac', 0, label='1990', sub='A physics graduate reads about it in MacUser magazine', labAt=['cor', -.4], zoom=[1.02, 1.1])]),
 B('erik', ['p1_07'], post=.6, flat=True, cues={'erik': 'Erik', 'emp': 'employee', 'run': 'run its'}, bg=BG('macse', b=.2, what='', pos='50% 30%'),
   els=[Z('zwho', name='Erik Cassel', role='Later the co-founder of Roblox · photo supplied to the channel', at=.1, photo='p_cassel', pos='50% 22%', pw=380, ph=560, tw=820, out=['emp', -.5]),
        zc('kr_erik', ['emp', -.45], marks=[('name', ['emp', -.3]), ('emp', ['emp', -.05]), ('arch', ['run', -.1])], w=1500, cap=KR99)]),
 B('millions', ['p1_08'], post=.5, flat=True, cues={'m': 'millions'}, els=[Z('rb_tiles', at=.05, growAt=['m', -.4], label='[[Millions]] of students', sub='David Baszucki, writing in 2013', labAt=['m', .4])]),
 B('chaos', ['p1_09', 'p1_10'], gaps=[.4], post=1.0, flat=True, cues={'not': 'were not', 'car': 'car crashes', 'fall': 'buildings'},
   els=[Z('rb_lab', at=.05, mode='chaos', lesson='The lesson', crash=['car', -.75], run=.75, fall=['fall', -.25], title='Physics lab - [lesson 4]')]),
 B('fun', ['p1_11'], post=.9, flat=True, cues={'seemed': 'seemed'}, bg=BG('k_players_on_roblox', b=.2, what='Roblox'),
   els=[Z('zwho', name='David Baszucki', role='To TechCrunch, 2019 · photo: Village Global, 2021', at=.1, photo='p_baszucki21', pos='50% 25%', pw=440, ph=460, tw=900, quote='“The fun seemed to be in [[building your own experiment]].”', quoteAt=.3, qs=56)]),
 B('sale', ['p1_12'], post=.9, flat=True, cues={'dec': 'December', 'mac': 'MacNeal', 'about': 'about 19.2'},
   els=[Z('rw_obby', at=0, items=YEARS, cur=2, goAt=.1, travel=1.0, out=['mac', -.5]),
        zc('msc_news', ['mac', -.45], marks=[('date', ['mac', -.2]), ('h1', ['mac', .1]), ('h2', ['mac', .7])], w=880, cap='interactivephysics.com, archived January 1999', veil=.6, out=['about', -.4]),
        Z('rb_prompt', at=['about', -.35], item='Knowledge Revolution', to=19.2, dec=1, unit='M', runAt=['about', -.05], dur=1.0, note='About, in cash · MSC annual report for 1998', noteAt=['about', 1.2], pressAt=['about', 2.5], done='Sold')]),
 B('left', ['p1_13'], post=.7, flat=True, cues={'both': 'both took', 'left': 'both of them left'},
   els=[Z('rw_hud', at=0, bg='world', dim=.2, pads=[{'x': -230, 'c': '#d5342a', 'at': ['both', -.9], 'outAt': ['left', .35]}, {'x': 230, 'c': '#2f6fd6', 'at': ['both', -.5], 'outAt': ['left', .7]}], board={'title': 'MacNeal-Schwendler', 'col': 'Role', 'w': 1000, 's': 52, 'vs': 38, 'pad': 24, 'rows': [{'name': 'David Baszucki', 'v': 'Senior', 'at': ['both', -.9], 'outAt': ['left', .35]}, {'name': 'Erik Cassel', 'v': 'Senior', 'at': ['both', -.5], 'outAt': ['left', .7]}]},
          chat=[{'text': 'David Baszucki left.', 'at': ['left', .5]}, {'text': 'Erik Cassel left.', 'at': ['left', .85]}], chatW=760, chatS=46)]),
 B('idea', ['p1_14', 'p1_15'], gaps=[.45], post=1.2, flat=True, cues={'ult': 'ultimate', 'build': 'build,', 'share': 'share', 'play': 'and play'},
   els=[Z('rw_words', at=0, head='The ultimate idea\nfor an online toy', headOut=['L_p1_15', -.3], text='“a 3D world that was completely physically simulated,\nwhere users could build, share and play.”', typeAt=['L_p1_15', .05], type=4.4, s=56, by='David Baszucki, 2013', byAt=['play', 1.0],
          items=[{'label': 'Build', 'at': ['build', -.34]}, {'label': 'Share', 'at': ['share', -.34]}, {'label': 'Play', 'at': ['play', -.1]}])]),
 B('menlo', ['p1_16'], post=.6, flat=True, cues={'inc': 'incorporated', 'small': 'small office'},
   els=[Z('rw_obby', at=0, items=YEARS, cur=3, goAt=.15, travel=1.1, out=['small', -.6]), ph('menlo', ['small', -.55], label='Menlo Park, California', sub='A small office', labAt=['small', -.2], zoom=[1.03, 1.1])]),
 B('url', ['p1_17', 'p1_18', 'p1_19'], gaps=[.35, .55], post=.9, flat=True, cues={'three': 'three web', 'go': 'Go Blocks', 'dy': 'Dyna Blocks', 'rb': 'And Roblox', 'kept': 'They kept'}, bg=BG('borrone', b=.28, what='Menlo Park, 2005'),
   els=[Z('rb_ie', at=.1, items=[{'url': 'goblocks.com', 'at': ['go', -.15], 'type': .8}, {'url': 'dynablocks.com', 'at': ['dy', -.15], 'type': .8}, {'url': 'roblox.com', 'at': ['rb', .1], 'type': .7}], keepAt=['kept', .2],
          sub='As archived in July and August 2004', subAt=['three', 0])]),
 B('two', ['p1_20'], pre=.2, post=1.2, flat=True, cues={'two': 'two years', 'des': 'Designing', 'talk': 'talking', 'code': 'coding'},
   els=[Z('rw_wall', at=0, title='Two years. Two people.', fillAt=['two', -.3], per=.085, words=[{'s': 'Designing', 'at': ['des', -.1]}, {'s': 'Talking', 'at': ['talk', -.1]}, {'s': 'Coding', 'at': ['code', -.1]}])]),
 B('site', [], hold=4.6, post=.4, flat=True, els=[zc('rbx2005', .1, marks=[('toy', 1.0)], w=1120, push=1.02, cap='roblox.com, archived 24 June 2005')]),
]
PARTS = {1: COLD + P1}
from build_rest import PARTS_REST
PARTS.update(PARTS_REST)
import footage; footage.apply(PARTS)   # the footage pass: real clips over the same timings (h1/footage.py, then h1/clips.py cuts them)
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(PARTS[int(a)], f'rs_p{a}')
    parts_js()
