"""The Entire Story of Roblox: scene specs. Sample = cold open + the opening of chapter 1.   H1_VOICE=vincent python3 h1/build.py 1
Every duration and cue comes from Vincent's own take (tts/ev/vincent). On screen: Roblox's press-kit images, archived pages, free-licence photographs,
type, and the film's own devices (rm/src/rbd.jsx). No avatar is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
KR99 = 'Knowledge Revolution, management page, archived February 1999'
_d = CAPS['kr_david']['hl']; DCROP = _d['grad2'][0][1] + 2 * (_d['grad2'][0][1] - _d['grad'][0][1]) - 3   # the card ends cleanly under its third line of text
COLD = [
 B('online', ['co01'], pre=.9, post=.5, enter='fade', flat=True, cues={'more': 'more than', 'same': 'at the same'}, bg=BG('k_players_on_roblox', b=.2, what='Roblox'),
   els=[Z('zveil', o=.5, at=0, d=.01), Z('rb_online', at=.2, top='23 August 2025', to=45000000, runAt=['more', -.1], dur=1.8, plus='+', sub='people inside Roblox at the same moment', subAt=['same', -.3], note='One stud, one million people')]),
 B('brain', ['co02'], post=.6, cues={'single': 'a single game', 'four': 'four months', 'young': 'young developers', 'n': '25 million'},
   els=[Z('rb_props', at=.15, w=1340, title='Properties · Experience', rows=[{'k': 'Name', 'v': 'Steal a Brainrot', 'type': .9, 'at': ['single', 0]}, {'k': 'BuiltIn', 'v': '4 months', 'at': ['four', -.1]},
        {'k': 'Creators', 'v': 'A group of young developers', 'at': ['young', -.3]}, {'k': 'PeakPlayers', 'to': 25000000, 'at': ['n', -.25], 'big': True}], sub='Autumn 2025 · the most players any Roblox game has held at once', subAt=['n', 1.2])]),
 B('year', ['co03', 'co04'], gaps=[.4], post=.6, cues={'h': '123.9', 'earn': 'earned more'},
   els=[Z('rb_board', at=.15, head=['Roblox', '2025'], rows=[{'name': 'People a day, on average', 'to': 127, 'unit': 'M', 'at': .5, 'dur': 1.0, 's': 84, 'c': '#3fa34d'}, {'name': 'Hours spent', 'to': 123.9, 'dec': 1, 'unit': 'B', 'at': ['h', -.2], 'dur': 1.4, 'hot': True}, {'name': 'Hours a day, each', 'to': 2.7, 'dec': 1, 'at': ['h', 2.2], 'dur': .8, 's': 84, 'c': '#f2c230'}], out=['L_co04', -.15]),
        Z('rb_cash', at=['L_co04', -.05], top='Earned by the people who make the games · 2025', to=1503.1, dec=1, unit='M', runAt=['earn', -.3], dur=1.6, pressAt=['earn', 2.0], done='Paid out')]),
 B('users', ['co05'], post=.6, flat=True, cues={'its': 'Its users'},
   els=[ph('k_millions_of_roblox_experienc', 0, label='Roblox did not make these games', labAt=.25, zoom=[1.3, 1.42], b=1.0, sat=1.0, vig=.35, out=['its', -.1]),
        ph('k_environment_creation_in_robl', ['its', -.15], label='Its users did', sub='Roblox Studio, the tool they build with', labAt=['its', 0], zoom=[1.3, 1.42], b=1.0, sat=1.0, vig=.35)]),
 B('duty', ['co06'], post=.5, cues={'aug': 'in August', 'duty': 'server duty'},
   els=[Z('zdate', top='Nineteen years earlier', text='August [[2006]]', at=.15, s=150, out=['duty', -.6]),
        zc('crossroads', ['duty', -.55], w=1160, cap='Roblox in August 2006 · Roblox blog, 20 August 2007')]),
 B('mail', ['co07'], pre=.3, post=1.3, cues={'new': 'A new record'},
   els=[Z('rb_mail', at=.0, head=['From: David', 'To: the team', '11 August 2006'], text='5 people in-game, a new record!', s=64, typeAt=.3, type=2.3, dotsAt=['new', 1.0], sub='in the game')]),
 B('title', ['co08'], pre=.5, post=1.0, flat=True, enter='fade', cues={'story': 'entire story'},
   els=[ph('k_roblox_brand_horizontal_expe', 0, label='The entire story', labAt=['story', -.1], zoom=[1.02, 1.1], b=1.0, sat=1.0, vig=.4)]),
 B('tease', ['co09'], post=.9, flat=True, els=[Z('rb_lab', at=.05, mode='tease', title='A physics class')]),
]
P1 = [
 CH(1, 'The Physics Lab', 'Why were the students [[crashing the cars]]?', log=['Loading story', 'Stanford, California, 1985']),
 B('stan', ['p1_01'], pre=.4, post=.6, flat=True, enter='fade', cues={'david': 'David', 'grad': 'graduates'},
   els=[ph('stanford', 0, label='Stanford University', sub='1985', zoom=[1.03, 1.1], out=['david', .7]),
        zc('kr_david', ['david', .6], marks=[('name', ['david', .9]), ('grad', ['grad', .1]), ('grad2', ['grad', .7])], w=1500, crop=DCROP, cap=KR99)]),
 B('apple', ['p1_02'], post=.5, flat=True, cues={'ap': 'Apple'}, els=[ph('apple2', 0, label='An Apple II', sub='Minnesota, as a teenager', labAt=['ap', -.5], zoom=[1.03, 1.12])]),
 B('kr', ['p1_03'], post=.6, cues={'f': 'founded', 'kr': 'Knowledge'},
   els=[Z('zdate', text='[[1989]]', at=.1, s=230, out=['f', .1]), zc('kr_home', ['f', .15], w=960, cap='krev.com, archived November 1996')]),
 B('ip', ['p1_04'], post=.5, els=[zc('ip_shots', .05, w=1100, push=1.05, cap='Interactive Physics · Design Simulation Technologies')]),
 B('draw', ['p1_05'], post=1.3, flat=True, cues={'ci': 'circles', 'bl': 'blocks', 'ro': 'ropes', 'sp': 'springs', 'gr': 'gravity', 'go': 'watch'},
   els=[Z('rb_lab', at=.05, mode='draw', circle=['ci', -.2], block=['bl', -.2], rope=['ro', -.2], spring=['sp', -.2], grav=['gr', -.25], go=['go', -.1], title='Physics lab')]),
 B('mag', ['p1_06'], post=.5, flat=True, cues={'cor': 'Cornell', 'flew': 'flew'}, els=[ph('mac', 0, label='1990', sub='A physics graduate reads about it in MacUser magazine', labAt=['cor', -.4], zoom=[1.02, 1.1])]),
 B('erik', ['p1_07'], post=.6, cues={'erik': 'Erik', 'emp': 'employee', 'run': 'run its'},
   els=[zc('kr_erik', .05, marks=[('name', ['erik', -.05]), ('cornell', ['erik', 1.0]), ('emp', ['emp', -.1]), ('arch', ['run', -.1])], w=1500, cap=KR99)]),
 B('millions', ['p1_08'], post=.5, flat=True, cues={'m': 'millions'}, els=[Z('rb_tiles', at=.05, growAt=['m', -.4], label='[[Millions]] of students', sub='David Baszucki, writing in 2013', labAt=['m', .4])]),
 B('chaos', ['p1_09', 'p1_10'], gaps=[.4], post=1.0, flat=True, cues={'not': 'were not', 'car': 'car crashes', 'fall': 'buildings'},
   els=[Z('rb_lab', at=.05, mode='chaos', lesson='The lesson', crash=['car', -.75], run=.75, fall=['fall', -.25], title='Physics lab')]),
 B('fun', ['p1_11'], post=.9, cues={'seemed': 'seemed'},
   els=[Z('zwords', text='“The fun seemed to be in [[building your own experiment]].”', at=.15, s=76, w=1300, by='David Baszucki to TechCrunch, 2019', byAt=['seemed', 1.4])]),
 B('sale', ['p1_12'], post=.7, cues={'dec': 'December', 'mac': 'MacNeal', 'about': 'about 19.2'},
   els=[zc('msc_news', .05, marks=[('date', ['dec', 0]), ('h1', ['mac', -.1]), ('h2', ['mac', .5])], w=880, cap='interactivephysics.com, archived January 1999', out=['about', -.25]),
        Z('znum', to=19.2, dec=1, pre='$', unit='M', at=['about', -.05], dur=1.1, s=270, cap='About', sub='in cash · MSC annual report for 1998', subAt=['about', 1.6])]),
 B('left', ['p1_13'], post=.7, cues={'both': 'both took', 'left': 'both of them left'},
   els=[Z('rb_left', at=.1, title='MacNeal-Schwendler', col='1999', rows=[{'name': 'David Baszucki', 'v': 'Senior role'}, {'name': 'Erik Cassel', 'v': 'Senior role'}], leaveAt=['left', .35])]),
 B('idea', ['p1_14', 'p1_15'], gaps=[.45], post=1.2, flat=True, cues={'ult': 'ultimate', 'build': 'build,', 'share': 'share', 'play': 'and play'},
   els=[Z('zwords', text='The [[ultimate idea]]\nfor an online toy', at=.15, top='What they talked about next', s=96, out=['L_p1_15', -.2]),
        Z('rb_bricks', at=['L_p1_15', -.1], text='“a 3D world that was completely physically simulated,\nwhere users could build, share and play.”', typeAt=['L_p1_15', .05], type=4.4, s=52, by='David Baszucki, 2013', byAt=['play', 1.0],
          items=[{'label': 'Build', 'at': ['build', -.32]}, {'label': 'Share', 'at': ['share', -.32]}, {'label': 'Play', 'at': ['play', -.05]}])]),
 B('menlo', ['p1_16'], post=.6, flat=True, cues={'inc': 'incorporated', 'small': 'small office'},
   els=[Z('zdate', top='Roblox is incorporated', text='[[2004]]', at=.1, s=230, out=['small', -.6]), ph('menlo', ['small', -.55], label='Menlo Park, California', sub='A small office', labAt=['small', -.2], zoom=[1.03, 1.1])]),
 B('url', ['p1_17', 'p1_18', 'p1_19'], gaps=[.35, .55], post=.9, cues={'three': 'three web', 'go': 'Go Blocks', 'dy': 'Dyna Blocks', 'rb': 'And Roblox', 'kept': 'They kept'},
   els=[Z('rb_url', at=.1, items=[{'url': 'goblocks.com', 'at': ['go', -.15], 'type': .8}, {'url': 'dynablocks.com', 'at': ['dy', -.15], 'type': .8}, {'url': 'roblox.com', 'at': ['rb', .1], 'type': .7}], keepAt=['kept', .2],
          blank='An empty page', sub='As archived in July and August 2004', subAt=['three', 0])]),
 B('two', ['p1_20'], pre=.2, post=1.2, cues={'two': 'two years', 'des': 'Designing', 'talk': 'talking', 'code': 'coding'},
   els=[Z('rb_days', at=.1, title='Two years. [[Two people.]]', fillAt=['two', -.3], per=.085, words=[{'s': 'Designing', 'at': ['des', -.1]}, {'s': 'Talking', 'at': ['talk', -.1]}, {'s': 'Coding', 'at': ['code', -.1]}])]),
 B('site', [], hold=4.6, post=.4, flat=True, els=[zc('rbx2005', .1, marks=[('toy', 1.0)], w=1120, push=1.02, cap='roblox.com, archived 24 June 2005')]),
]
PARTS = {1: COLD + P1}
def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(PARTS[int(a)], f'rs_p{a}')
    parts_js()
