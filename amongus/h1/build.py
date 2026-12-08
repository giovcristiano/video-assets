"""The Entire Story of Among Us: scene specs. Sample = cold open + the opening of chapter 1.   H1_VOICE=vincent python3 h1/build.py 1
Every duration and cue comes from Vincent's own take (tts/ev/vincent: lines cut and word times from the forced alignment).
What is on screen: Innersloth's own footage and screenshots (press kit), captures of real pages, free-licence photographs, type. No character is drawn."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
KIT = 'Innersloth press kit'
COLD = [
 B('mau', ['co01'], pre=.9, post=.55, enter='fade', flat=True, cues={'al': 'almost', 'same': 'the same'},
   els=[clip('cafe', 0, 20, dim=['al', .34], zoom=[1.0, 1.06]),
        zc('kit_500', ['al', -.35], marks=[('mau', ['al', .05])], w=1700, top=48, crop=190, push=1.05, cap='innersloth.com, Among Us press kit')]),
 B('aoc', ['co02'], post=.5, cues={'live': 'played it live', 'n': '435,000'},
   bg=BG('discussion', b=.12, zoom=[1.1, 1.0], what='Among Us'),
   els=[Z('zveil', o=.5, at=0, d=.01), Z('znum', to=435000, at=['n', -.15], dur=1.1, s=250, cap='More than', capAt=['live', .2], sub='watching a member of the US Congress play · Twitch, 20 October 2020', subAt=['n', 1.0])]),
 B('three', ['co03'], post=.85, cues={'three': 'three'},
   els=[zc('kit_three', 0, marks=[('three', ['three', -.1])], w=1700, top=50, crop=78, push=1.05, cap='innersloth.com, Among Us press kit')]),
 B('old', ['co04'], post=.5, flat=True, cues={'two': 'two years'},
   els=[clip('walk', 0, 0, label='More than two years old', labAt=['two', -.2])]),
 B('launch', ['co05'], post=.5, cues={'words': 'In the words', 'not': 'did not'},
   els=[Z('zdate', top='Release day', text='15 June [[2018]]', at=.2, s=150, out=['words', -.2]),
        Z('zwords', text='“didn’t release [[super well]]”', at=['words', .1], textAt=['not', -.1], s=96, top='The launch, in its programmer’s words', by='Forest Willard to Kotaku, September 2020', byAt=['not', .9])]),
 B('savings', ['co06'], post=.45, flat=True, els=[clip('walk', 0, 130, label='Kept alive on its makers’ savings', labAt=.5)]),
 B('quit', ['co07'], post=.8, els=[Z('zwords', text='“We tried to quit and should have quit [[several times]].”', at=.15, type=3.2, typeAt=.2, s=80, w=1300, by='Forest Willard to Kotaku, September 2020')]),
 B('july', ['co08'], post=.6, cues={'mid': 'in the middle', 'one': 'one streamer'},
   els=[Z('zdate', top='Twitch', text='Mid-July [[2020]]', at=['mid', -.2], s=150, out=['one', -.25]),
        zc('kotaku_rise', ['one', -.05], marks=[('rise', ['one', .5]), ('twitch', ['one', .95])], w=1740, top=40, crop=310, cap='Kotaku, 8 September 2020')]),
 B('title', ['co09'], pre=.5, post=1.0, flat=True, enter='fade', cues={'story': 'entire story'},
   els=[ph('keyart', 0, label='The entire story', labAt=['story', -.1], zoom=[1.02, 1.1], b=1.0, sat=1.0, vig=.4)]),
 B('recipe', ['co10'], post=.9, flat=True, cues={'horror': 'a horror', 'ship': 'and a spaceship'},
   els=[ph('accuse', 0, label='A party game', labAt=.3, zoom=[1.03, 1.1], pos='50% 30%', out=['horror', -.05]),
        Z('zeject', at=['horror', -.15], text='A horror film', type=.55, s=84, out=['ship', -.05]),
        clip('report', ['ship', -.15], 28, label='A spaceship with a killer on board', labAt=['ship', .5])]),
]
P1 = [
 CH(1, 'Three People', 'Who put the [[Impostor]] among us?'),
 B('wa', ['p1_01'], pre=.4, post=.5, flat=True, enter='fade', els=[ph('seattle', 0, label='Washington State', sub='The north-west corner of the United States', zoom=[1.03, 1.12], org='60% 40%')]),
 B('founders', ['p1_02'], post=.5, cues={'forest': 'Forest', 'marcus': 'Marcus', 'code': 'wrote the code', 'drew': 'drew'},
   els=[ph('isloth', 0, label='Innersloth', sub='Founded in 2015', fit='contain', back='#07080f', zoom=[1.0, 1.04], b=1.0, sat=1.0, vig=.3, what='Innersloth logo', out=['forest', -.3]),
        Z('zpair', at=['forest', -.1], size=420, top=110, s=72, gap=110, items=[{'name': 'Forest Willard', 'role': 'Wrote the code · photo: GDC 2026', 'at': ['forest', -.1], 'photo': 'p_willard', 'pos': '38% 20%'}, {'name': 'Marcus Bromander', 'role': 'Drew and designed the games', 'at': ['marcus', -.1], 'photo': 'p_bromander', 'pos': '50% 20%'}])]),
 B('amy', ['p1_03'], post=.5, cues={'amy': 'Amy'}, els=[Z('zwho', name='Amy Liu', role='Artist', top='The third', at=['amy', -.35], photo='p_liu', pos='50% 30%', pw=440, ph=440)]),
 B('idea', ['p1_04', 'p1_05', 'p1_06', 'p1_07'], post=1.3, gaps=[.35, .3, .4], flat=True,
   cues={'party': 'party game', 'drew': 'Everyone drew', 'card': 'drew a card', 'house': 'a house', 'neck': 'drawing a finger', 'mixed': 'He mixed', 'thing': 'The Thing'},
   els=[zc('nin_idea', 0, marks=[('head', .45)], w=1500, top=30, crop=215, cap='Nintendo, 12 January 2021', out=['L_p1_05', -.1]),
        ph('werewolf', ['L_p1_05', -.05], label='A party game like Mafia', labAt=['party', -.2], zoom=[1.03, 1.1], pos='50% 40%', out=['drew', -.1]),
        zc('nin_idea', ['drew', -.1], marks=[('mafia', ['drew', .15]), ('card', ['card', .0]), ('house', ['house', -.05]), ('neck', ['neck', -.05]), ('thing', ['thing', -.05])], w=1780, top=722, crop=282, push=1.06,
           cap='Forest Willard, Nintendo, 12 January 2021', out=['thing', .85]),
        ph('southpole', ['thing', .8], label='The Thing', sub='The 1982 film', zoom=[1.04, 1.12])]),
 B('start', ['p1_08'], post=.5, cues={'st': 'started', 'ph': 'phones'},
   els=[Z('ztask', at=.15, top='Development begins', title='November [[2017]]', n=7, fills=[['st', 0]], left='Nov 2017', sub='A game for phones', subAt=['ph', -.4])]),
 B('space', ['p1_09'], post=.5, flat=True, cues={'space': 'into space', 'tasks': 'gave the crew'},
   els=[clip('walk', 0, 235, label='Out of the house, into space', labAt=['space', -.5], out=['tasks', -.05]),
        ph('skeldtask', ['tasks', -.15], label='Tasks', zoom=[1.02, 1.08], b=1.0, sat=1.0, vig=.4)]),
 B('crisis', ['p1_10'], post=.7, flat=True, cues={'crisis': 'always in crisis', 'they': 'They found', 'stress': 'too stressful'},
   els=[clip('alarm', 0, 40, label='A ship always in crisis', sub='Footage: the finished game’s alarm', labAt=['crisis', -.6], out=['they', -.05]),
        Z('zeject', at=['they', -.15], text='“Always in crisis” was ejected.', type=1.1, sub='[[Too stressful]]', subAt=['stress', 0])]),
 B('out', ['p1_11'], post=.5, flat=True, cues={'seven': 'Seven', 'outc': 'it was out', 'map': 'one map', 'local': 'local play'},
   els=[Z('ztask', at=.1, top='Seven months of development', title='June [[2018]]', n=7, fills=[0] + [['seven', .12 * i] for i in range(6)], left='Nov 2017', right='June 2018', rightAt=['outc', -.1], out=['map', -.1]),
        clip('walk', ['map', -.1], 310, label='One map', sub='Local play only', labAt=['map', .1])]),
 B('online', ['p1_12'], post=.6, flat=True, cues={'one': 'one thing', 'way': 'a way'},
   els=[ph('lobby', 0, label='The players wanted one thing:\n[[a way to play online]]', labAt=['one', -.1], ls=54, zoom=[1.02, 1.09], b=.42, sat=1.0, vig=.5, ly=150)]),
 B('built', ['p1_13', 'p1_14'], pre=.5, gaps=[.5], post=.7, cues={'built': 'built it', 'online': 'Online play', 'sep': 'September'},
   els=[zc('nin_online', 0, marks=[('fb', .35), ('add', ['built', -.1]), ('sep', ['sep', -.25])], w=1700, top=0, crop=258, push=1.05, cap='Forest Willard, Nintendo, 12 January 2021')]),
 B('buggy', ['p1_15'], post=.9, flat=True, cues={'hb': 'horribly', 'srv': 'with server'},
   els=[clip('dead', 0, 0, dim=['hb', .22]),
        Z('zwords', text='“horribly [[buggy]]”', at=['hb', -.15], s=120, by='Forest Willard on the months after launch · Nintendo, January 2021', byAt=['srv', -.2])]),
 B('alone', ['p1_16'], post=.6, cues={'few': 'a few thousand', 'he': 'And he'},
   bg=BG('voting', b=.14, zoom=[1.08, 1.0], what='Among Us'),
   els=[Z('zveil', o=.5, at=0, d=.01), Z('znum', text='A few [[thousand]]', at=['few', -.15], s=190, sub='players, and one programmer running every server', subAt=['he', -.1])]),
 B('steam', ['p1_17'], post=1.1, cues={'steam': 'Steam'},
   els=[zc('steam', .1, marks=[('rel', ['steam', -.1])], w=1040, top=40, push=1.06, cap='Steam store page for Among Us')]),
 B('alive', ['p1_18'], post=.5, cues={'en': 'enough players', 'clock': 'around the clock'},
   els=[Z('ztask', at=.1, top='Players online', title='December [[2018]]', n=24, w=1320, fills=[['en', .07 * i] for i in range(24)], left='Midnight', right='Midnight', sub='Enough to keep the game alive around the clock', subAt=['clock', -.3])]),
 B('goodenough', ['p1_19'], post=1.3, els=[Z('zwords', text='“good enough”', at=.1, s=120, by='Forest Willard to Kotaku, September 2020', byAt=.9)]),
 B('updates', ['p1_20'], pre=.4, post=.6, flat=True, cues={'up': 'Updates'},
   els=[clip('polus', 0, 0, label='Updates, as often as once a week', sub='Footage: a later map', labAt=['up', -.1])]),
 B('korea', ['p1_21'], post=.9, flat=True, cues={'korea': 'Someone in Korea'},
   els=[ph('seoul_night', 0, label='Korea', sub='Marcus Bromander: “It was found by someone in Korea.”', labAt=['korea', -.1], zoom=[1.03, 1.12], b=1.05)]),
 B('brazil', ['p1_22'], post=.9, flat=True, cues={'y19': '2019', 'br': 'Brazil'},
   els=[ph('rio', 0, label='Brazil, mid-2019', sub='A YouTuber plays it, and the fans follow', labAt=['y19', -.3], zoom=[1.03, 1.12])]),
 B('slow', ['p1_23'], post=.8, flat=True, cues={'slow': 'Slowly'},
   els=[clip('vote', 0, 108, label='Growing. [[Slowly.]]', labAt=.3)]),
 B('complete', ['p1_24'], post=3.4, flat=True, cues={'jan': 'January', 'comp': 'complete', 'stop': 'and stopped'},
   els=[zc('kit_three', 0, marks=[('complete', ['jan', .05])], w=1700, top=172, crop=165, push=1.05, cap='innersloth.com, Among Us press kit', out=['stop', -.1]),
        Z('zeject', at=['stop', -.15], text='Among Us was complete.', type=.9, s=72, sub='[[January 2020]]')]),
]
PARTS = {1: COLD + P1}
from build_rest import PARTS_REST
PARTS.update(PARTS_REST)

def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')

if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]: build(PARTS[int(a)], f'rs_p{a}')
    parts_js()
