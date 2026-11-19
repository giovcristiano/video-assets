"""Scene specs for the Nvidia film.   python3 h1/build.py s 1 2 ...   (s = the first-minute sample)
H1_VOICE=vincent switches every duration and cue to the narrator's own take."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT

COLD = [
 S('same', ['co1'], pre=.9, post=.35, enter='fade', comp='nv_same', cues={'years': 'thirty-three', 'man': 'one man', 'same': 'the same thing'},
   snd=[('paper', -.2), ('roll', ('years', -.1), '@years+1.7'), ('land', ('years', 1.7)), ('paper', ('man', -.6)), ('mark', ('man', .25))]),
 S('line', ['co2'], post=.75, comp='nv_line', cues={'thirty': 'thirty days', 'out': 'going out'}, snd=[('type', ('L_co2', 0), 2.6, 14), ('ui', ('thirty', -.1))]),
 S('y1997', ['co3'], post=.5, comp='nv_1997', cues={'true': 'true in 1997', 'month': 'one month', 'bank': 'in the bank'}, snd=[('paper', -.2), ('paper', ('true', -.4)), ('mark', ('true', .5)), ('mark', ('true', 1.1)), ('power', ('month', -.2)), ('ui', ('month', -.2))]),
 S('five', ['co4'], post=.6, comp='nv_five', cues={'still': 'still saying', 'dec': 'December 2025', 'first': 'the first company', 'five': 'five trillion'}, stretch={'co4': [('weeks after', .25)]},
   snd=[('ui', ('still', -.1)), ('paper', ('first', -.75)), ('ticks', ('first', -.15), 5, .42), ('mark', ('five', -.5)), ('land', ('five', .45))]),
 S('runout', ['co5'], post=.5, comp='nv_runout', cues={'nov': 'November 2026', 'out': 'run out'}, snd=[('ticks', 'nov', 14, .1), ('power', ('out', .3)), ('thud', ('out', .32))]),
 S('him', ['co6'], post=.85, comp='nv_him', cues={'him': 'For him'}, stretch={'co6': [('For him', .3)]}, snd=[('paper', -.2), ('paper', ('him', -.5))]),
 S('resigned', ['co7'], post=.55, comp='nv_resigned', cues={'ann': 'announced', 'res': 'had resigned', 'eff': 'Effective'}, snd=[('paper', -.2), ('mark', ('res', -.6)), ('mark', ('res', -.05)), ('paper', ('eff', -.75)), ('mark', ('eff', .05))]),
 S('nowhy', ['co8'], post=.8, comp='nv_nowhy', cues={'why': 'why', 'stock': 'The stock', 'opened': 'opened', 'pct': 'thirteen percent'}, stretch={'co8': [('The stock', .75)]},
   snd=[('ui', ('why', -.1)), ('whoosh1', ('stock', -.5)), ('thud', ('opened', .25)), ('roll', ('pct', -.05), '@pct+0.7'), ('land', ('pct', .7))]),
 S('quarter', ['co9'], pre=.25, post=1.2, comp='nv_quarter', cues={'strange': 'strange part', 'five': 'Five days', 'rep': 'reported', 'big': 'biggest', 'num': '$115.8', 'three': 'in three months'},
   snd=[('ticks', 'five', 5, .3), ('ui', ('five', 1.5)), ('paper', ('rep', -.65)), ('mark', ('rep', .1)), ('paper', ('rep', .25)), ('mark', ('big', -.05)), ('mark', ('num', -.15)), ('roll', 'num', '@num+1.7'), ('land', ('num', 1.7))]),
 S('title', ['co10'], pre=.9, post=1.7, enter='fade', comp='nv_title', cues={'nv': 'Nvidia'}, snd=[('paper', .0), ('swell', ('nv', -.4))]),
 S('how', ['co11'], post=1.1, comp='nv_how', cues={'dish': 'dishwasher', 'den': "Denny's", 'most': 'most valuable', 'out': 'out of it', 'thirteen': 'thirteen days'}, stretch={'co11': [('and was out', .5)]},
   snd=[('paper', .0), ('paper', ('dish', -.2)), ('paper', ('den', -.4)), ('mark', ('den', .3)), ('roll', ('most', -.3), '@most+1.0'), ('land', ('most', 1.0)), ('whoosh1', ('out', -.5)), ('ticks', 'out', 13, .09), ('thud', ('thirteen', .45))]),
 S('black', hold=.8, enter='fade', post=.2, comp='nv_black'),
 S('part1', hold=9.6, enter='fade', post=.4, comp='nv_chapter', props={'q': 'Where do you start a chip company with no money?', 'n': 1, 'title': 'The Booth'}),
 S('who', ['p1_01'], pre=.15, post=.5, comp='nv_who', cues={'jh': 'Jensen Huang'}, snd=[('pop', ('jh', -.3))]),
 S('born', ['p1_02'], post=.5, enter='fade', comp='nv_journey', props={'step': 0}, cues={'taipei': 'Taipei', 'thai': 'the family moves'}, snd=[('ui', 'taipei'), ('whoosh1', ('thai', -.2)), ('ui', ('thai', .95))]),
 S('usa', ['p1_03'], post=.9, comp='nv_journey', props={'step': 1}, cues={'nine': 'nine', 'us': 'United States', 'uncle': 'uncle'}, snd=[('whoosh', ('nine', .3)), ('ui', ('uncle', -.15))]),
]

from bk import *

P1 = COLD + [
 B('ky', ['p1_04'], cues={'year': 'A year later', 'ky': 'Kentucky', 'oneida': 'Oneida'}, post=.5,
   els=[cap('obi_head', ['oneida', .2], y=840, w=820, x=110, cap="The school's website today: a hall there now carries his name")],
   map={'states': True, 'keys': [[0, 1232, 372, 4.8], [['ky', .7], 1385, 400, 4.2], [60, 1405, 406, 4.6]], 'hl': {US: -1},
        'pins': [{'p': 'tacoma', 'at': -1}, {'p': 'oneida', 'at': 'ky', 'label': 'Oneida Baptist Institute', 'sub': 'rural Kentucky · age 10', 'side': 'left'}], 'routes': [{'a': 'tacoma', 'b': 'oneida', 'at': ['year', .25], 'd': 1.5, 'lift': .08}]}),
 B('toilets', ['p1_05'], cues={'reform': 'reform academy', 'ten': 'ten years old', 'job': 'his job', 'every': 'Every day'}, post=.6, stretch={'p1_05': [('and his job', .35)]},
   els=[m('ONEIDA BAPTIST INSTITUTE · A REFORM ACADEMY', 300, at='reform', x=170, s=28),
        t('Age [[10]]', 370, at='ten', x=160, s=210, wt=850, st=108), t('His job: cleaning the toilets', 660, at='job', x=170, s=50, c='sub'),
        E('cal', x=1090, y=290, w=680, at='job', title='Every day', days=28, first=0, q=True, marks={str(d): ['every', (d - 1) * .05] for d in range(1, 29)})],
   snd=[('ticks', 'every', 14, .1)]),
 B('oregon', ['p1_06'], cues={'parents': 'His parents', 'oregon': 'Oregon'}, post=.5,
   map={'states': True, 'keys': [[0, 1405, 406, 4.6], [['oregon', .5], 1290, 385, 4.4], [60, 1275, 375, 4.9]], 'hl': {US: -1},
        'pins': [{'p': 'oneida', 'at': -1}, {'p': 'beaverton', 'at': 'oregon', 'label': 'Beaverton, Oregon', 'sub': 'the family settles here'}], 'routes': [{'a': 'tacoma', 'b': 'oneida', 'at': -3, 'lift': .08}, {'a': 'oneida', 'b': 'beaverton', 'at': ['parents', .5], 'd': 1.5, 'lift': .1}]}),
 B('dennys', ['p1_07'], cues={'fifteen': 'fifteen', 'dennys': "Denny's", 'dish': 'Dishwasher', 'bus': 'busboy', 'wait': 'waiter'}, post=.7, enter='fade',
   els=[photo('dennys', .1, x=140, y=200, w=720, h=540), t("Age [[15]] · a job at Denny's", 120, at='fifteen', x=930, s=58, wt=750),
        E('tickets', x=900, y=300, w=900, at='dennys', th=300, s=34, tw=260, items=[dict(no='JOB 01', t='DISH-\nWASHER', at='dish'), dict(no='JOB 02', t='BUSBOY', at='bus'), dict(no='JOB 03', t='WAITER', at='wait')])]),
 B('school', ['p1_08'], cues={'skips': 'skips two', 'hs': 'sixteen', 'osu': 'electrical engineering'}, post=.5,
   els=[E('avatar', x=130, w=420, y=340, at=.1, photo='jensen1_av', name='Jensen Huang', size=230, q=True),
        E('path', x=620, y=430, w=1200, s=36, d=104, items=[dict(icon='chevrons-up', text='skips [[two grades]]', at='skips'), dict(icon='graduation-cap', text='finishes high school at [[16]]', at='hs'), dict(icon='cpu', who='OREGON STATE UNIVERSITY', text='electrical engineering', at='osu')]),
        E('logo', name='oregonstate', x=1480, y=250, h=112, at='osu')]),
 B('lori', ['p1_09'], cues={'lab': 'lab partner', 'lori': 'Lori', 'marry': 'marry'}, post=.6,
   els=[E('avatar', x=560, y=300, at=0, photo='jensen1_av', name='Jensen', size=230, q=True), E('avatar', x=1130, y=300, at='lori', name='Lori', size=230, **face('lori', 'L')),
        E('bar', x=800, y=410, w=320, h=6, at='lab', dur=.6), t('Lab partners at Oregon State · married [[1985]]', 760, at='marry', s=46, c='sub')]),
 B('resume', ['p1_10'], cues={'amd': 'A-M-D', 'lsi': 'L-S-I', 'stan': 'Stanford', 'night': 'at night'}, post=.6,
   els=[E('avatar', x=130, w=420, y=280, at=.1, photo='jensen1_av', name='Jensen Huang', size=230, q=True),
        E('rail', x=660, y=210, w=1140, s=50, rh=176, lw=236, mh=86, title='BEFORE NVIDIA', at=0, items=[dict(logo='amd', head='AMD', sub='chip designer', at='amd'), dict(icon='cpu', c='sub', head='LSI Logic', sub='director', at='lsi'), dict(logo='stanford', head="A master's degree", sub='Stanford, taking [[classes at night]]', at='stan')])]),
 B('booth', ['p1_11'], cues={'late': 'late 1992', 'booth': 'booth', 'sun': 'Sun Microsystems', 'cm': 'Chris', 'cp': 'Curtis'}, post=.9, enter='fade',
   els=[cap('blog_dennys_head', ['booth', -.4], y=110, w=1200, marks=[('dennys', ['booth', .2])], cap="Nvidia's own blog, 26 September 2023"),
        E('avatar', x=240, w=480, y=470, at='booth', photo='jensen1_av', name='Jensen Huang', role='LSI Logic', size=210),
        E('avatar', x=720, w=480, y=470, at='cm', name='Chris Malachowsky', role='Sun Microsystems', size=210, **face('malachowsky', 'CM')),
        E('avatar', x=1200, w=480, y=470, at='cp', name='Curtis Priem', role='Sun Microsystems', size=210, **face('priem', 'CP')),
        m("LATE 1992 · DENNY'S, BERRYESSA ROAD, EAST SAN JOSE · ONE BOOTH, THREE FOUNDERS", 900, at='late', s=26)]),
 B('bet', ['p1_12'], cues={'bad': 'bad at', 'gfx': 'graphics'}, post=.5,
   els=[cap('blog_dennys_para', .1, y=120, w=1500, marks=[('gfx', 'gfx')], cap="Nvidia's blog on the Denny's meeting"),
        m('AN ORDINARY CHIP · DRAWING ONE FRAME', 400, at='bad', x=330, s=26), E('grid', x=330, y=450, cols=36, rows=11, cell=35, mode='one', speed=9, at='bad'),
        t('One pixel at a time. Far too slow for [[3D]].', 870, at='gfx', x=330, s=42, c='sub')]),
 B('games', ['p1_13', 'p1_14'], gaps=[.45], cues={'games': ('p1_13', 'Video games'), 'hard': ('p1_14', 'brutally'), 'million': ('p1_14', 'by the million'), 'killer': ('p1_14', 'killer app')}, post=.8,
   els=[cap('nv_tl_1993', .1, x=1290, y=180, w=470), m('THE BET · 1993', 190, at=0, x=140),
        E('cards', x=130, y=250, w=1090, s=38, h=310, items=[dict(icon='gamepad-2', title='[[Video games]]', sub='what forces chips to change', at='games'), dict(icon='cpu', c='amber', title='Brutally hard', sub='to compute', at='hard'), dict(icon='store', c='blue', title='By the million', sub='to sell', at='million')]),
        quote('killer app', "the founders' words", 'killer', x=160, y=670, w=900, s=76)], src="Right: Nvidia's own history page."),
 B('seventy', ['p1_15'], cues={'only': 'only ones', 'seventy': 'seventy'}, post=.6,
   els=[E('wafer', x=200, y=190, size=700, n=70, at='only', dur=2.2), num(70, ['seventy', -.5], y=250, s=300, unit='', pre='~', x=1040, dur=1.0),
        t('startups chasing 3D graphics', 600, at=['seventy', .5], x=1050, s=46, c='sub'),
        photo('voodoo', ['seventy', .9], x=1050, y=690, w=520, h=260, cap='One of them: 3dfx', capS=24)],
   src='Each square is one startup. Source: Nvidia company history.'),
 B('inc', ['p1_16'], cues={'apr': 'April 5th', 'signs': 'signs', 'thirty': 'thirty years old', 'ceo': 'CEO'}, post=.6,
   els=[cap('nv_tl_1993', .1, x=1150, y=140, w=560, marks=[('date', 'apr'), ('founders', 'signs')], cap="Nvidia's own history page"),
        E('cal', x=160, y=200, w=700, at=0, title='April 1993', days=30, first=3, marks={'5': 'apr'}),
        t('He is [[30]]. Chief executive from day one.', 860, at='thirty', x=160, s=44, c='sub')]),
 B('forty', ['p1_17'], cues={'forty': 'forty thousand'}, post=.6,
   els=[m('IN THE BANK', 270, at=.2), num(40, ['forty', -.3], y=330, s=380, unit='K', dur=1.1)]),
 B('primal', ['p1_18'], cues={'primal': 'Primal Graphics', 'pr': 'Preem, Mal', 'mal': 'Malachowsky', 'no': 'no Huang'}, post=.5, stretch={'p1_18': [('and no Huang', .3)]},
   els=[m('FIRST IDEA FOR A NAME', 250, at=.2), t('[[Pri]]·[[mal]] Graphics', 320, at='primal', s=170, wt=850, st=108),
        m('PRI  =  Priem', 620, at='pr', x=420, s=40, c='sub'), m('MAL  =  Malachowsky', 690, at='mal', x=420, s=40, c='sub'), m('Huang  =  ?', 760, at='no', x=420, s=40, c='red')]),
 B('invidia', ['p1_19'], cues={'settle': 'Nvidia', 'inv': 'invidia', 'envy': 'envy'}, post=.6,
   els=[dict(k='shot', src='nv_tl_1993', x=170, y=230, w=760, crop=470, at='settle', hl=[], cap="The company's original logo, from its own history page"),
        t('from [[invidia]]', 380, at='inv', x=1060, s=96, wt=600, it=True), m('LATIN · ENVY', 520, at='envy', x=1066, s=36)]),
 B('twenty', ['p1_20'], cues={'twenty': 'twenty million', 'seq': 'Sequoia'}, post=.6,
   els=[num(20, ['twenty', -.3], y=270, s=380, unit='M', dur=1.1), t('raised from investors including [[Sequoia Capital]]', 730, at='seq', s=46, c='sub')]),
 B('two', ['p1_21', 'p1_22'], gaps=[.6], cues={'those': ('p1_21', 'seventy'), 'two': ('p1_21', 'only two'), 'nobody': ('p1_22', 'nobody'), 'this': ('p1_22', 'this one')}, post=1.6,
   els=[E('wafer', x=200, y=190, size=700, n=70, at=-3, killAt='two', keep=[0, 1]), num(2, ['two', -.1], y=330, s=300, unit='', pre='', x=1040, dur=1.2, **{'from': 70}),
        t('will survive', 660, at=['two', 1.0], x=1050, s=46, c='sub'), t('The green one is [[Nvidia]].', 760, at='this', x=1050, s=46)]),
]
TEST = [
 S('t1', hold=6, comp='t', props={'els': [E('mesh3d', items=[dict(kind='sphere', wire=.2, quads=True, pos=[-7.5, 0, 0], scale=.9), dict(kind='sphere', wire=1.2, pos=[7.5, 0, 0], scale=.9, c='text')])], 'seed': 1}),
 S('t2', hold=6, comp='t', props={'els': [E('chip3d', n=8, cols=4, ats=[.2, .3, .4, .5, .6, .7, .8, .9], box=True, boxAt=1.5, cam=[0, 26, 30], fov=34)], 'seed': 2}),
 S('t3', hold=8, comp='t', props={'els': [E('racks3d', at=.2, full=4)], 'seed': 5}),
 S('t4', hold=6, comp='t', props={'els': [E('smi', x=310, y=200, at=.2, tag='DAY 3 OF 6', rows=[dict(name='GTX 580', job='training · 1.2M images', at=.5, run=1.2), dict(name='GTX 580', job='training · 1.2M images', at=.7, run=1.4, off=4.5)]),
    E('ring', x=200, y=560, at=1, pct=75, d=300, th=34, label='gross margin'), E('hudnum', x=700, y=640, at=1, label='FRAMES PER SECOND', to=60, unit='FPS'), E('phone', x=1250, y=560, at=1, pick=3.5, **{'from': 'Morris Chang'}, to='Nvidia')], 'seed': 3}),
 S('t5', hold=6, comp='t', props={'els': [E('net', x=420, y=200, at=.2, learn=2, outs=['cat', 'ship', 'leopard'], hit=2, hitAt=4, ins={'w': 220}), E('tiles', x=1500, y=260, at=.5, markAt=2, bad=15, d=30, g=6, label='15% wrong')], 'seed': 4}),
 S('t6', hold=7, comp='t', props={'els': [E('limit', x=310, y=260, at=.2, keys=[[.6, .62], [4.5, .4]], chips=[dict(name='A100', v=.8, at=1, sub='2022'), dict(name='A800', v=.56, at=2.4, sub='built for China'), dict(name='H20', v=.34, at=5.4, sub='built for China')])], 'seed': 6}),
 S('t7', hold=6, comp='t', props={'els': [E('letter', x=200, y=120, at=.2, open=1.6, lines=[dict(text='To: Morris Chang', b=True), dict(text='Founder, TSMC'), dict(text='From: Jensen Huang, Nvidia', gap=26)], stamp='1997'),
    E('booth', x=1000, y=300, w=820, at=.3, seats=[dict(ini='JH', name='Jensen Huang', at=1, seat=2), dict(ini='CM', name='Chris Malachowsky', at=2, seat=0), dict(ini='CP', name='Curtis Priem', at=3, seat=1)], cups=[dict(p=[.3, .42]), dict(p=[.7, .42]), dict(p=[.5, .6])], note='A chip for\n3D graphics', noteAt=4)], 'seed': 7}),
 S('t8', hold=6, comp='t', props={'els': [E('flow', at=0, nodes=[dict(id='a', x=250, y=450, label='Nvidia', at=.2), dict(id='b', x=1300, y=450, label='Customer', at=.5)], arrows=[dict(a='a', b='b', at=1, bend=-190, label='investment', pulse=True), dict(a='b', b='a', at=2, bend=-190, label='chip orders', pulse=True)]),
    E('chart', x=360, y=60, w=1200, h=300, at=.5, dur=3, pts=[[0, 10], [1, 30], [2, 25], [3, 80], [4, 60]], head=dict(unit='B'), area=True)], 'seed': 8}),
]
PARTS = {'s': COLD, 1: P1, 't': TEST}
import importlib
for _n in range(2, 12):
    if os.path.exists(f'{ROOT}/h1/p{_n}.py'): PARTS[_n] = importlib.import_module(f'p{_n}').P

def parts_js():
    have = sorted(f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('nv_p') and f.endswith('.json'))
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './nv_p{n}.json';\n" for n in have) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have) + '};\n')

if __name__ == '__main__':
    shots_json()
    import shutil; shutil.copy(f'{ROOT}/h1/photos.json', f'{ROOT}/rm/src/photos.json'); shutil.copy(f'{ROOT}/h1/caps.json', f'{ROOT}/rm/src/caps.json')
    for a in sys.argv[1:]: build(PARTS[a if a in PARTS else int(a)], f'nv_p{a}', quiet='-q' in os.environ.get('NVQ', ''))
    parts_js()
