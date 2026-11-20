"""Scene specs for the Nvidia film.   python3 h1/build.py s 1 2 ...   (s = the first-minute sample)
H1_VOICE=vincent switches every duration and cue to the narrator's own take."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT

from bk import *

# The editorial grammar (fifth pass): one real thing per frame. A real photograph, a real page on a paper card with the marker, a date or a number in type, a map.
COLD = [
 B('same', ['co1'], pre=.9, post=.35, enter='fade', flat=True, cues={'years': 'thirty-three', 'man': 'one man', 'same': 'the same thing'},
   els=[Z('zwho', photo='jensen1', pos='46% 30%', pw=470, ph=600, top='1993 – 2026', name='Jensen Huang', role='chief executive of Nvidia for 33 years', at=.35, nameAt=['years', -.3])]),
 B('line', ['co2'], post=.75, cues={'thirty': 'thirty days', 'out': 'going out'},
   els=[Z('zwords', text='“Our company is [[thirty days]] from going out of business.”', s=92, w=1320, type=2.6, at=['L_co2', 0], by="Jensen Huang, to Nvidia's employees, for three decades", byAt=['out', .7])]),
 B('y1997', ['co3'], post=.5, flat=True, enter='fade', cues={'true': 'true in 1997', 'month': 'one month', 'bank': 'in the bank'},
   els=[ph('riva128', 0, 'One month of payroll left', 'RIVA 128, the chip Nvidia bet on in 1997', year='1997', yearAt=['true', .2], zoom=[1.04, 1.16], labAt=['month', -.3], b=.78, vig=.7)]),
 B('five', ['co4'], post=.6, cues={'still': 'still saying', 'dec': 'December 2025', 'first': 'the first company', 'five': 'five trillion'}, stretch={'co4': [('weeks after', .25)]},
   els=[Z('zdate', text='December [[2025]]', sub='still “thirty days from going out of business”', at=['dec', -.5], subAt=['dec', .5], out=['first', -.7]),
        zc('cnbc_5t', ['first', -.55], marks=[('first', ['five', -.5])], w=1500, cap='CNBC, 29 October 2025')]),
 B('runout', ['co5'], post=.5, cues={'nov': 'November 2026', 'out': 'run out'}, els=[Z('zdate', text='November [[2026]]', s=150, at=['nov', -.3])]),
 B('him', ['co6'], post=.85, flat=True, enter='fade', cues={'him': 'For him'}, stretch={'co6': [('For him', .3)]},
   els=[ph('jensen2', 0, what='Jensen Huang', pos='50% 15%', org='50% 34%', zoom=[1.0, 1.08], fade=.6, vig=.6)]),
 B('resigned', ['co7'], post=.55, cues={'ann': 'announced', 'res': 'had resigned', 'eff': 'Effective'},
   els=[zs('pr_ceo', .05, w=1700, boxes=[((109, 96, 254, 24), ['ann', .15]), ((193, 279, 138, 24), ['res', -.1]), ((1069, 279, 231, 24), ['eff', .05])], cap='Nvidia press release, 12 November 2026')]),
 B('nowhy', ['co8'], post=.8, cues={'why': 'why', 'stock': 'The stock', 'opened': 'opened', 'pct': 'thirteen percent'}, stretch={'co8': [('The stock', .75)]},
   els=[zs('k8_item', .05, w=1760, crop=160, cap='Form 8-K, filed with the US Securities and Exchange Commission', out=['stock', -.35]),
        Z('znum', cap='Nvidia shares at the open, 12 November 2026', pre='−', to=13, unit='%', dur=.8, at=['pct', -.55], sub='$173.73 at the close  →  $151.00 at the open', subAt=['pct', .5])]),
 B('quarter', ['co9'], pre=.25, post=1.2, cues={'strange': 'strange part', 'five': 'Five days', 'rep': 'reported', 'big': 'biggest', 'num': '$115.8', 'three': 'in three months'},
   els=[Z('zline', at=.4, w=820, y=540, items=[dict(label='12 November', sub='the resignation', at=.5), dict(label='17 November', sub='five days later', at=['five', -.1])], out=['rep', -.75]),
        zs('q3_head', ['rep', -.6], w=1660, crop=222, boxes=[((107, 86, 565, 25), ['big', -.2])], cap="Nvidia's results, published 17 November 2026", out=['num', -.5]),
        Z('znum', cap='revenue, in one quarter', pre='$', to=115.8, dec=1, unit='B', at=['num', -.3], dur=1.5, sub='the same quarter a year earlier: $57.0B', subAt=['three', .2])]),
 B('title', ['co10'], pre=.9, post=1.7, enter='fade', flat=True, cues={'nv': 'Nvidia'},
   els=[ph('nv_sign', 0, 'The story of', what="The sign outside Nvidia's headquarters", pos='50% 10%', zoom=[1.02, 1.1], ls=66, labAt=['L_co10', .05], b=.86)], snd=[('swell', ('nv', -.4))]),
 B('how', ['co11'], post=1.1, flat=True, cues={'dish': 'dishwasher', 'den': "Denny's", 'most': 'most valuable', 'out': 'out of it', 'thirteen': 'thirteen days'}, stretch={'co11': [('and was out', .5)]},
   els=[ph('dennys', 0, "Denny's", 'a dishwasher, at fifteen', what="A Denny's sign", pos='50% 50%', zoom=[1.0, 1.08], labAt=.15, out=['out', -.45]),
        ph('nv_hq', ['most', .5], 'Santa Clara, California', "Nvidia's headquarters", pos='50% 62%', zoom=[1.1, 1.03], labAt=['most', .9], out=['out', -.45]),
        Z('znum', text='13 [[days]]', s=300, at=['thirteen', -.4], sub='29 October, the first report  →  11 November, his resignation', subAt=['thirteen', .5])]),
 S('black', hold=.8, enter='fade', post=.2, comp='nv_black'),
 S('part1', hold=9.6, enter='fade', post=.4, comp='nv_chapter', props={'q': 'Where do you start a chip company with no money?', 'n': 1, 'title': 'The Booth', 'qFirst': True}),
 B('who', ['p1_01'], pre=.15, post=.5, cues={'jh': 'Jensen Huang'},
   els=[Z('zwho', photo='jensen2', pos='50% 12%', pw=470, ph=600, name='Jensen Huang', role='co-founder of Nvidia', at=.2, nameAt=['jh', -.3])]),
 B('born', ['p1_02'], post=.5, enter='fade', flat=True, cues={'taipei': 'Taipei', 'thai': 'the family moves'},
   map={'keys': [[0, 600, 540, 4.3], [60, 588, 546, 4.7]], 'hl': {'Thailand': ['thai', .4]}, 'pins': [{'p': 'taipei', 'at': -1}, {'p': 'bangkok', 'at': ['thai', .95], 'label': 'Thailand', 'sub': 'age 5', 'side': 'left'}],
        'routes': [{'a': 'taipei', 'b': 'bangkok', 'at': ['thai', .1], 'd': 1.0, 'lift': .1}]},
   els=[ph('taipei', 0, 'Taipei, Taiwan', 'born 1963', what='Taipei today', pos='50% 42%', zoom=[1.03, 1.12], labAt=['taipei', -.25], out=['thai', -.45])]),
 B('usa', ['p1_03'], post=.9, flat=True, cues={'nine': 'nine', 'us': 'United States', 'uncle': 'uncle'},
   map={'keys': [[0, 594, 545, 4.5], [['us', 1.0], 930, 455, 2.05], [['uncle', .7], 1215, 380, 4.3], [60, 1232, 372, 4.8]], 'hl': {'United States of America': 'us'},
        'pins': [{'p': 'bangkok', 'at': -1}, {'p': 'tacoma', 'at': ['uncle', -.15], 'label': 'Tacoma, Washington', 'sub': 'age 9, sent to live with an uncle'}], 'routes': [{'a': 'bangkok', 'b': 'tacoma', 'at': ['nine', .3], 'd': 2.4, 'lift': .12}]}, els=[]),
]

P1 = COLD + [
 B('ky', ['p1_04'], cues={'year': 'A year later', 'ky': 'Kentucky', 'oneida': 'Oneida'}, post=.5, flat=True,
   els=[],
   map={'states': True, 'keys': [[0, 1232, 372, 4.8], [['ky', .7], 1385, 400, 4.2], [60, 1405, 406, 4.6]], 'hl': {US: {'at': -1, 'o': .5}},
        'pins': [{'p': 'tacoma', 'at': -1}, {'p': 'oneida', 'at': 'ky', 'label': 'Oneida Baptist Institute', 'sub': 'rural Kentucky · age 10', 'side': 'left'}], 'routes': [{'a': 'tacoma', 'b': 'oneida', 'at': ['year', .25], 'd': 1.5, 'lift': .08}]}),
 B('toilets', ['p1_05'], cues={'reform': 'reform academy', 'ten': 'ten years old', 'job': 'his job', 'every': 'Every day'}, post=.6, stretch={'p1_05': [('and his job', .35)]},
   els=[Z('zwords', text='Oneida Baptist Institute', s=92, by='in fact, a reform academy', at=.25, byAt=['reform', -.25], out=['ten', -.55]),
        Z('znum', cap='age', text='10', s=330, at=['ten', -.3], sub='his job at the school: cleaning the toilets, every day', subAt=['job', -.1])]),
 B('oregon', ['p1_06'], cues={'parents': 'His parents', 'oregon': 'Oregon'}, post=.5, flat=True,
   map={'states': True, 'keys': [[0, 1405, 406, 4.6], [['oregon', .5], 1290, 385, 4.4], [60, 1275, 375, 4.9]], 'hl': {US: {'at': -1, 'o': .5}},
        'pins': [{'p': 'oneida', 'at': -1}, {'p': 'beaverton', 'at': 'oregon', 'label': 'Beaverton, Oregon', 'sub': 'the family settles here'}], 'routes': [{'a': 'tacoma', 'b': 'oneida', 'at': -3, 'lift': .08}, {'a': 'oneida', 'b': 'beaverton', 'at': ['parents', .5], 'd': 1.5, 'lift': .1}]}),
 B('dennys', ['p1_07'], cues={'fifteen': 'fifteen', 'dennys': "Denny's", 'dish': 'Dishwasher', 'bus': 'busboy', 'wait': 'waiter'}, post=.7, enter='fade', flat=True,
   els=[ph('dennys', 0, "Denny's", 'his first job, at fifteen', what="A Denny's sign", zoom=[1.1, 1.02], labAt=['fifteen', .2]),
        Z('zlist', title="Denny's", veil=.86, w=760, s=58, at=['dish', -.35], items=[dict(text='Dishwasher', at='dish'), dict(text='Busboy', at='bus'), dict(text='Waiter', at='wait')])]),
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
   els=[cap('blog_dennys_head', ['booth', -.4], x=100, y=90, w=700, marks=[('dennys', ['booth', .2])], cap="Nvidia's own blog, 26 September 2023"),
        t('late [[1992]]', 500, at='late', x=100, s=96, wt=800), t("Denny's, Berryessa Road", 630, at='late', x=104, s=40, c='sub'), t('East San Jose', 684, at='late', x=104, s=40, c='sub'),
        E('booth', x=700, y=330, w=1120, at='late', seats=[dict(name='Jensen Huang', at='booth', seat=2, photo='jensen1_av'), dict(name='Chris Malachowsky', at='cm', seat=0, **face('malachowsky', 'CM')), dict(name='Curtis Priem', at='cp', seat=1, **face('priem', 'CP'))],
          cups=[dict(p=[.3, .42]), dict(p=[.7, .42]), dict(p=[.5, .6])])]),
 B('bet', ['p1_12'], cues={'bad': 'bad at', 'gfx': 'graphics'}, post=.5,
   els=[cap('blog_dennys_para', .1, y=120, w=1500, marks=[('gfx', 'gfx')], cap="Nvidia's blog on the Denny's meeting"),
        m('AN ORDINARY CHIP · DRAWING ONE FRAME', 400, at='bad', x=330, s=26), E('grid', x=330, y=450, cols=36, rows=11, cell=35, mode='one', speed=9, at='bad'),
        t('One pixel at a time. Far too slow for [[3D]].', 870, at='gfx', x=330, s=42, c='sub')]),
 B('games', ['p1_13', 'p1_14'], gaps=[.45], cues={'games': ('p1_13', 'Video games'), 'hard': ('p1_14', 'brutally'), 'million': ('p1_14', 'by the million'), 'killer': ('p1_14', 'killer app')}, post=.8,
   els=[cap('nv_tl_1993', .1, x=1290, y=180, w=470), E('cards', x=130, y=250, w=1090, s=38, h=310, items=[dict(icon='gamepad-2', title='[[Video games]]', sub='what forces chips to change', at='games'), dict(icon='cpu', c='amber', title='Brutally hard', sub='to compute', at='hard'), dict(icon='store', c='blue', title='By the million', sub='to sell', at='million')]),
        quote('killer app', "the founders' words", 'killer', x=160, y=670, w=900, s=76)], src="Right: Nvidia's own history page."),
 B('seventy', ['p1_15'], cues={'only': 'only ones', 'seventy': 'seventy'}, post=.6,
   els=[E('wafer', x=200, y=190, size=700, n=70, at='only', dur=2.2), num(70, ['seventy', -.5], y=250, s=300, unit='', pre='~', x=1040, dur=1.0),
        t('startups chasing 3D graphics', 600, at=['seventy', .5], x=1050, s=46, c='sub')],
   src='Each square is one startup. Source: Nvidia company history.'),
 B('inc', ['p1_16'], cues={'apr': 'April 5th', 'signs': 'signs', 'thirty': 'thirty years old', 'ceo': 'CEO'}, post=.6,
   els=[cap('nv_tl_1993', .1, x=1150, y=140, w=560, marks=[('date', 'apr'), ('founders', 'signs')], cap="Nvidia's own history page"),
        E('cal', x=160, y=200, w=700, at=0, title='April 1993', days=30, first=3, marks={'5': 'apr'}),
        t('He is [[30]]. Chief executive from day one.', 860, at='thirty', x=160, s=44, c='sub')]),
 B('forty', ['p1_17'], cues={'forty': 'forty thousand'}, post=.6,
   els=[E('zbricks', x=470, y=440, at=['forty', -.5], n=1, size=150, sfx=[('pop', ['forty', -.5])]), num(40, ['forty', -.3], y=330, s=380, unit='K', dur=1.1, x=760)]),
 B('primal', ['p1_18'], cues={'primal': 'Primal Graphics', 'pr': 'Preem, Mal', 'mal': 'Malachowsky', 'no': 'no Huang'}, post=.5, stretch={'p1_18': [('and no Huang', .3)]},
   els=[E('zprimal', x=0, sfx=[('whoosh1', 'primal'), ('tick', 'pr'), ('tick', 'mal'), ('thud', 'no')])]),
 B('invidia', ['p1_19'], cues={'settle': 'Nvidia', 'inv': 'invidia', 'envy': 'envy'}, post=.6,
   els=[dict(k='shot', src='nv_tl_1993', x=130, y=250, w=760, crop=470, at='settle', hl=[], cap="The company's original logo, from its own history page"),
        E('zinvidia', x=1000, sfx=[('whoosh1', 'inv'), ('land', 'envy')])]),
 B('twenty', ['p1_20'], cues={'twenty': 'twenty million', 'seq': 'Sequoia'}, post=.6,
   els=[E('zbricks', x=140, y=220, at=['twenty', -.7], n=500, cols=25, size=24, gap=6, d=1.5, tag='one square = the $40,000 they started with', sfx=[('ticks', ['twenty', -.3], 10, .14)]),
        num(20, ['twenty', -.3], y=260, s=320, unit='M', dur=1.3, x=1010), t('from investors including', 650, at='seq', s=46, c='sub', x=1020), t('[[Sequoia Capital]]', 708, at='seq', s=46, x=1020)]),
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
    E('booth', x=1000, y=300, w=820, at=.3, seats=[dict(ini='JH', name='Jensen Huang', at=1, seat=2, photo='jensen1_av'), dict(name='Chris Malachowsky', at=2, seat=0, **face('malachowsky', 'CM')), dict(name='Curtis Priem', at=3, seat=1, **face('priem', 'CP'))], cups=[dict(p=[.3, .42]), dict(p=[.7, .42]), dict(p=[.5, .6])], note='A chip for\n3D graphics', noteAt=4)], 'seed': 7}),
 S('t8', hold=6, comp='t', props={'els': [E('flow', at=0, nodes=[dict(id='a', x=250, y=450, label='Nvidia', at=.2), dict(id='b', x=1300, y=450, label='Customer', at=.5)], arrows=[dict(a='a', b='b', at=1, bend=-190, label='investment', pulse=True), dict(a='b', b='a', at=2, bend=-190, label='chip orders', pulse=True)]),
    E('chart', x=360, y=60, w=1200, h=300, at=.5, dur=3, pts=[[0, 10], [1, 30], [2, 25], [3, 80], [4, 60]], head=dict(unit='B'), area=True)], 'seed': 8}),
]
PARTS = {'s': COLD, 1: P1, 't': TEST}
import importlib
for _n in range(2, 12):
    if os.path.exists(f'{ROOT}/h1/p{_n}.py'): PARTS[_n] = importlib.import_module(f'p{_n}').P

import ed5; ed5.apply({k: v for k, v in PARTS.items() if k not in ('s', 't')})      # fifth pass: the approved look, scene by scene (h1/ed5.py, h1/e<N>.py)

def parts_js():
    have = sorted(f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('nv_p') and f.endswith('.json'))
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './nv_p{n}.json';\n" for n in have) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have) + '};\n')

if __name__ == '__main__':
    shots_json()
    import shutil; shutil.copy(f'{ROOT}/h1/photos.json', f'{ROOT}/rm/src/photos.json'); shutil.copy(f'{ROOT}/h1/caps.json', f'{ROOT}/rm/src/caps.json')
    for a in sys.argv[1:]: build(PARTS[a if a in PARTS else int(a)], f'nv_p{a}', quiet='-q' in os.environ.get('NVQ', ''))
    parts_js()
