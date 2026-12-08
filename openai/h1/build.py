"""The OpenAI film, as scene specs (the grammar of the Rockstar and Palantir films: h1/bk.py, rm/src/rst.jsx, ed.jsx, oad.jsx).
Real material first: OpenAI's own pages (h1/caps_spec*.json, plus three captures made for the Nvidia and Anthropic films), Microsoft's blog,
the California Attorney General's release, news headlines; place photographs (h1/photos.json); the official OpenAI mark (Simple Icons, CC0).
No photographs of people: names and initials only. The film's own devices (oad.jsx): graph, obj, seats (the board), days, spark, plogo.
  H1_VOICE=vincent python3 h1/build.py 1 2 ... 10"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import S, build, ROOT
from bk import *
from polish import polish

def SHOT(name): return os.path.exists(f'{ROOT}/rm/public/a/shots/{name}.png')
def CAP(name, at, cap, marks=(), w=1400, alt=None, **kw):
    """a capture if it was taken; otherwise the given fallback element (never an empty frame)"""
    return zc(name, at, marks=marks, w=w, cap=cap, **kw) if SHOT(name) else alt
def Q(text, by, at=.25, s=60, **kw): return Z('zwords', text=text, by=by, at=at, s=s, wt=400, **kw)
def W(text, at=.25, s=78, **kw): return Z('zwords', text=text, at=at, s=s, **kw)
def BGP(src, **kw): return BG(src, **kw) if have(src) else None
def END(): return S('end', hold=1.2, enter='fade', comp='rs_black')
LOGO = plogo_path()
def OBJ(type_, title, rows, at=.2, icon='doc', chip=None, **kw):
    R = []
    for r in rows:
        k, v = r[0], r[1]; a = r[2] if len(r) > 2 else None; x = r[3] if len(r) > 3 else {}
        R.append(dict(k=k, v=v, **({'at': a} if a is not None else {}), **x))
    return Z('obj', type=type_, title=title, icon=icon, at=at, rows=R, **({'chip': chip} if chip else {}), **kw)
_Z = Z
def Z(k, **kw):
    if 'from_' in kw: kw['from'] = kw.pop('from_')
    return _Z(k, **kw)
def N(id, label, x, y, at, **kw): return dict(id=id, label=label, x=x, y=y, at=at, **kw)
def E(a, b, at, **kw): return dict(a=a, b=b, at=at, **kw)
VAL = [dict(x='Mar 2025', v=300, s='$300B'), dict(x='Oct 2025', v=500, s='$500B'), dict(x='Mar 2026', v=852, s='$852B'), dict(x='Nov 2026', v=1250, s='$1.25T', dim=True)]
OLD_BOARD = [dict(name='Ilya Sutskever', role='chief scientist', **({'photo': 'oa_sutskever', 'pos': '50% 30%'} if have('oa_sutskever') else {})), dict(name="Adam D'Angelo", role='chief executive, Quora', init='AD', photo='oa_dangelo', pos='50% 40%'), dict(name='Tasha McCauley', role='technology entrepreneur'),
             dict(name='Helen Toner', role='Georgetown, Center for Security and Emerging Technology')]

P1 = [
 # ---- cold open
 B('co1', ['co01'], pre=.6, enter='fade', cues={'d': '17th'}, bg=BGP('sf2', b=.3, zoom=[1.12, 1.0]),
   els=[Z('zdate', top='Friday', text='17 November 2023', at=['d', -.4], s=150)]),
 B('co2', ['co02', 'co03'], gaps=[.35], cues={'co': 'company behind', 'dep': ('co03', 'depart')}, flat=True,
   els=[Z('plogo', d=LOGO, at=['co', -.3], s=190, sub='the company behind ChatGPT', out=['dep', -.6]),
        Q('"...will depart as CEO and leave the board of directors"', 'OpenAI, 17 November 2023, on Sam Altman', at=['dep', -.4], s=64)]),
 B('co3', ['co04', 'co05'], gaps=[.4], cues={'c': 'candid', 'n': ('co05', 'no longer')},
   els=[CAP('oa_fired_para', ['c', -1.0], 'openai.com, 17 November 2023', marks=[('cand', ['c', -.4]), ('conf', ['n', .1])], w=1450,
            alt=Q('"...not consistently candid in his communications with the board"', 'OpenAI, 17 November 2023', at=['c', -.6]))]),
 B('co4', ['co06', 'co07'], gaps=[.35], cues={'c': 'ChatGPT', 'u': ('co07', 'hundred million')},
   els=[CAP('openai_chatgpt', ['c', -.4], 'openai.com, 30 November 2022', marks=[('date', ['c', .3])], w=1300, out=['u', -.7]),
        Z('znum', to=100, unit='M', at=['u', -.4], dur=1.0, s=300, sub='users two months after launch (UBS estimate)', subAt=['u', .6])]),
 B('co5', ['co08', 'co09'], gaps=[.45], cues={'o': 'was out', 'b': ('co09', 'back')},
   els=[Z('days', at=['o', -.6], month='November 2023', items=[dict(d='Fri', n='17', ev='out', at=['o', -.3]), dict(d='Sat', n='18', ev='', at=['b', -1.4]), dict(d='Sun', n='19', ev='', at=['b', -1.1]),
          dict(d='Mon', n='20', ev='', at=['b', -.8]), dict(d='Tue', n='21', ev='back', at=['b', -.3])])]),
 B('co6', ['co10'], cues={'g': 'gone'},
   els=[Z('seats', at=.15, title='the board that fired him: four directors. Three are gone', items=[dict(OLD_BOARD[0], at=.3, gone=['g', -.2]), dict(OLD_BOARD[1], at=.45)])]),
 B('co7', ['co11'], cues={'np': 'non-profit', 'u': 'unconstrained'},
   els=[CAP('oa_intro_para', ['np', -.6], 'openai.com, 11 December 2015', marks=[('np', ['np', -.1]), ('fin', ['u', .1])], w=1450,
            alt=Q('"...unconstrained by a need to generate financial return"', 'OpenAI, December 2015', at=['np', -.4]))]),
 B('co8', ['co12', 'co13'], gaps=[.4], cues={'v': 'trillion', 'f': ('co13', 'filed')},
   els=[Z('znum', to=1.25, dec=2, pre='$', unit='T', at=['v', -1.2], dur=1.1, s=290, sub='valuation, as reported by Bloomberg, November 2026', subAt=['v', .2], out=['f', -.6]),
        CAP('oa_s1', ['f', -.4], 'openai.com, June 2026', marks=[('s1', ['f', .4])], w=1250)]),
 B('co9', ['co14'], pre=.4, post=.7, cues={'o': 'OpenAI'}, flat=True,
   els=[Z('plogo', d=LOGO, at=['o', -.7], s=230)]),
 B('co10', ['co15'], cues={'np': 'non-profit', 'app': 'fastest-growing', 'f': 'fight'},
   els=[Z('zlist', at=['np', -.4], w=1100, items=[dict(text='founded as a non-profit', at=['np', -.2]), dict(text='the fastest-growing app of its time', at=['app', -.2]),
          dict(text='a fight over who gets to control it', at=['f', -.2])])]),
 CH(1, 'The Non-Profit', 'Why would anyone start an AI lab as a [[non-profit]]?', 'oa_pioneer', b=.5, what="The Pioneer Building, San Francisco: OpenAI's former headquarters"),
 # ---- 1. The Non-Profit
 B('p1a', ['p1_01', 'p1_02'], gaps=[.35], cues={'y': '2015'}, bg=BGP('sf', b=.42, zoom=[1.0, 1.08]),
   els=[Z('zdate', top='San Francisco', text='December 2015', at=['y', -.5], s=150)]),
 B('p1b', ['p1_03', 'p1_04', 'p1_05'], gaps=[.35, .35], cues={'np': 'non-profit', 'h': ('p1_04', 'humanity'), 'u': ('p1_05', 'unconstrained')},
   els=[CAP('oa_intro_para', ['np', -.8], 'openai.com, 11 December 2015', marks=[('np', ['np', -.1]), ('fin', ['u', .1])], w=1500,
            alt=Q('"OpenAI is a non-profit artificial intelligence research company."', 'OpenAI, 11 December 2015', at=['np', -.6]))]),
 B('p1c', ['p1_06', 'p1_07'], gaps=[.35], cues={'sa': 'Sam Altman', 'em': 'Elon Musk', 'gb': ('p1_07', 'Greg Brockman'), 'is': ('p1_07', 'Ilya Sutskever')},
   els=[Z('graph', at=['sa', -.6], nodes=[N('o', 'OpenAI', 960, 520, ['sa', -.6], logo='openai', tone='green', big=True, sub='non-profit'),
          N('sa', 'Sam Altman', 470, 300, ['sa', -.1], sub='co-chair', photo='oa_altman'), N('em', 'Elon Musk', 1450, 300, ['em', -.1], sub='co-chair', photo='oa_musk'),
          N('gb', 'Greg Brockman', 470, 760, ['gb', -.1], sub='chief technology officer', photo='oa_brockman'), N('is', 'Ilya Sutskever', 1450, 760, ['is', -.1], sub='research director', **({'photo': 'oa_sutskever', 'pos': '50% 30%'} if have('oa_sutskever') else {}))],
          edges=[E('sa', 'o', ['sa', .2]), E('em', 'o', ['em', .2]), E('gb', 'o', ['gb', .2]), E('is', 'o', ['is', .2])])]),
 B('p1d', ['p1_08'], cues={'rh': 'Reid Hoffman', 'jl': 'Jessica Livingston', 'pt': 'Peter Thiel', 'aws': 'Amazon', 'inf': 'Infosys'},
   els=[Z('zlist', title='backers', at=['rh', -.6], w=1000, items=[dict(text='Reid Hoffman', at=['rh', -.1]), dict(text='Jessica Livingston', at=['jl', -.1]), dict(text='Peter Thiel', at=['pt', -.1]),
          dict(text='Amazon Web Services', at=['aws', -.1]), dict(text='Infosys', at=['inf', -.1])])]),
 B('p1e', ['p1_09', 'p1_10'], gaps=[.4], cues={'b': 'committed', 'f': ('p1_10', 'tiny fraction')},
   els=[Z('znum', to=1, pre='$', unit='B', at=['b', -.3], dur=.9, s=300, sub='committed by the backers, December 2015', subAt=['b', .5], out=['f', -.9]),
        Q('"...we expect to only spend a tiny fraction of this in the next few years."', 'OpenAI, 11 December 2015', at=['f', -.7], s=62)]),
 B('p1f', ['p1_11'], cues={'p': 'publish'},
   els=[Q('"Researchers will be strongly encouraged to publish their work..."', 'OpenAI, 11 December 2015', at=['p', -.9], s=64)]),
 B('p1g', ['p1_12', 'p1_13'], gaps=[.4], cues={'m': "Musk's idea", 'w': ('p1_13', 'written')},
   els=[W("announcing a billion:\n[[Musk's idea]]", at=['m', -.6], s=80, by="OpenAI's account, March 2024", out=['w', -.4]),
        Q('"I think we should say that we are starting with a $1B funding commitment..."', 'Elon Musk, email (published by OpenAI, March 2024)', at=['w', -.2], s=60)]),
 B('p1h', ['p1_14'], cues={'m': '$45 million', 'o': '$90 million'},
   els=[OBJ('Funding', 'What the non-profit raised', [('From Elon Musk', 'less than $45M', ['m', -.1]), ('From other donors', 'more than $90M', ['o', -.1])], at=['m', -1.6], icon='coin',
            chip=dict(text="OpenAI's count", tone='dim', at=['m', -.9]))]),
 B('p1i', ['p1_15', 'p1_16'], gaps=[.45], cues={'o': 'open', 'e': ('p1_16', 'email'), 'l': ('p1_16', 'less open')},
   els=[W('even the word\n[[open]]', at=['o', -.4], s=96, out=['e', -.4]),
        Q('"As we get closer to building AI, it will make sense to start being less open."', 'Ilya Sutskever, email to Elon Musk (published by OpenAI)', at=['e', -.2], s=62)]),
 B('p1j', ['p1_17', 'p1_18'], gaps=[.5], post=.9, cues={'op': 'The Open', 'y': ('p1_18', 'Yup')},
   els=[Q('"The Open in openAI means that everyone should benefit from the fruits of AI after its built, but it\'s totally OK to not share the science..."', 'Ilya Sutskever, email to Elon Musk (published by OpenAI)', at=['op', -.5], s=56, out=['y', -.9]),
        W('"Yup"', at=['y', -.4], s=130, by='Elon Musk, reply')]),
 END(),
]

P2 = [
 CH(2, 'The Split', 'Who gets to [[control]] a lab that wants to build [[AGI]]?', None),
 B('p2a', ['p2_01', 'p2_02'], gaps=[.4], cues={'p': 'problem', 'r': ('p2_02', 'resources')},
   els=[Z('zdate', text='2017', at=['p', -1.0], s=170, out=['r', -1.0]),
        Q('"We realized building AGI will require far more resources than we\'d initially imagined"', 'OpenAI, March 2024', at=['r', -.9], s=64)]),
 B('p2b', ['p2_03'], cues={'a': 'artificial general'},
   els=[W('AGI\n[[artificial general intelligence]]', at=['a', -.5], s=96)]),
 B('p2c', ['p2_04', 'p2_05'], gaps=[.45], cues={'fp': 'for-profit', 'c': ('p2_05', 'control')},
   els=[Q('"In late 2017, we and Elon decided the next step for the mission was to create a for-profit entity."', 'OpenAI, March 2024', at=['fp', -1.6], s=62, out=['c', -.5]),
        W('who would [[control]] it?', at=['c', -.3], s=96)]),
 B('p2d', ['p2_06'], cues={'m': 'majority'},
   els=[CAP('oa_musk_para', ['m', -1.2], 'openai.com, 5 March 2024 (OpenAI\'s account)', marks=[('maj', ['m', -.1])], w=1450,
            alt=Q('"Elon wanted majority equity, initial board control, and to be CEO."', "OpenAI's account, March 2024", at=['m', -.6]))]),
 B('p2e', ['p2_07'], cues={'t': 'Tesla', 'mg': 'merging'},
   els=[Z('graph', at=.1, nodes=[N('o', 'OpenAI', 560, 520, .1, logo='openai', tone='green', big=True), N('t', 'Tesla', 1360, 520, ['mg', -.4], logo='tesla')],
          edges=[E('o', 't', ['mg', -.1], label='merge into Tesla? (OpenAI\'s account)', dash=True, tone='gold')])]),
 B('p2f', ['p2_08', 'p2_09', 'p2_10'], gaps=[.4, .4], cues={'f': 'February', 's': ('p2_09', 'probability'), 'b': ('p2_10', 'supportive')},
   els=[Z('zdate', top='Musk leaves', text='February 2018', at=['f', -.5], s=140, out=['s', -.9]),
        Q('"...saying that our probability of success was 0"', "OpenAI's account, March 2024", at=['s', -.7], s=70)]),
 B('p2g', ['p2_11', 'p2_12'], gaps=[.4], cues={'d': 'differently', 'v': ('p2_12', 'shared vision')},
   els=[W("Musk's side", at=['d', -.4], s=96, out=['v', -1.2]),
        Q("OpenAI's leaders betrayed a shared vision: that it would stay a non-profit", "Elon Musk's claim in court (AP, paraphrased)", at=['v', -.9], s=66)]),
 B('p2h', ['p2_13'], post=.9, cues={'b': 'billions'},
   els=[W('billions of dollars,\n[[without him]]', at=['b', -.4], s=96)]),
 END(),
]

P3 = [
 CH(3, 'Capped', 'Can a company be [[for-profit]] and [[non-profit]] at once?', 'msft', b=.45, what="Microsoft's campus, Redmond"),
 B('p3a', ['p3_01', 'p3_02', 'p3_03'], gaps=[.35, .35], cues={'y': '2019', 'g': ('p3_02', 'GPT-2'), 'p': ('p3_03', 'parameters'), 'w': ('p3_03', 'web pages')},
   els=[Z('zdate', text='February 2019', at=['y', -.5], s=150, out=['g', -.5]),
        OBJ('Language model', 'GPT-2', [('Parameters', '1.5 billion', ['p', -.3], {'mono': True}), ('Trained on', '8 million web pages', ['w', -.3])], at=['g', -.3], icon='chip')]),
 B('p3b', ['p3_04', 'p3_05', 'p3_06', 'p3_07'], gaps=[.35, .35, .4], cues={'c': 'coherent', 'n': ('p3_05', 'not to release'), 'r': ('p3_06', 'not releasing'), 's': ('p3_07', 'smaller model')},
   els=[W('"coherent paragraphs of text"', at=['c', -.4], s=80, by='OpenAI, February 2019', out=['n', .4]),
        CAP('oa_gpt2_para', ['n', .5], 'openai.com, 14 February 2019', marks=[('nr', ['r', .2])], w=1500,
            alt=Q('"Due to our concerns about malicious applications of the technology, we are not releasing the trained model."', 'OpenAI, 14 February 2019', at=['n', .5]))]),
 B('p3c', ['p3_08', 'p3_09', 'p3_10'], gaps=[.35, .35], cues={'m': 'month later', 'lp': ('p3_09', 'OpenAI LP'), 'cp': ('p3_10', 'capped-profit')},
   els=[Z('zdate', text='March 2019', at=['m', -.4], s=150, out=['lp', -.4]),
        CAP('oa_lp_para', ['lp', -.2], 'openai.com, 11 March 2019', marks=[('cap', ['cp', -.1])], w=1500,
            alt=Q('"...a hybrid of a for-profit and nonprofit—which we are calling a "capped-profit" company."', 'OpenAI, 11 March 2019', at=['lp', -.2]))]),
 B('p3d', ['p3_11', 'p3_12'], gaps=[.4], cues={'mm': 'make money', 'x': '100x', 'ex': ('p3_12', 'excess')},
   els=[Z('znum', text='100×', at=['x', -.5], s=290, sub='the most a first-round investor could make back', subAt=['x', .4], out=['ex', -.9]),
        CAP('oa_lp_cap', ['ex', -.7], 'openai.com, 11 March 2019', marks=[('x', ['ex', -.2])], w=1450)]),
 B('p3e', ['p3_13'], cues={'c': 'control'},
   els=[Z('graph', at=.1, nodes=[N('np', 'OpenAI Nonprofit', 960, 290, .1, logo='openai', tone='green', big=True), N('lp', 'OpenAI LP', 960, 760, .5, logo='openai', sub='capped-profit'),
          N('inv', 'investors', 1500, 760, .9, tone='gold')],
          edges=[E('np', 'lp', ['c', -.2], label='retains control', tone='green'), E('inv', 'lp', 1.1, label='returns capped at 100x')])]),
 B('p3f', ['p3_14'], cues={'b': 'billions'},
   els=[Q('"We\'ll need to invest billions of dollars in upcoming years into large-scale cloud compute"', 'OpenAI, 11 March 2019', at=['b', -1.2], s=64)]),
 B('p3g', ['p3_15', 'p3_16', 'p3_17'], gaps=[.4, .35], cues={'bb': 'big backer', 'ms': ('p3_16', 'Microsoft'), 'cl': ('p3_17', 'cloud')},
   els=[Z('zdate', text='July 2019', at=['bb', -.6], s=150, out=['ms', -.4]),
        CAP('oa_msft19_para', ['ms', -.3], 'openai.com, 22 July 2019', marks=[('b', ['ms', .6])], w=1500,
            alt=Z('znum', to=1, pre='$', unit='B', at=['ms', -.3], s=300, sub='from Microsoft'))]),
 B('p3h', ['p3_18', 'p3_19', 'p3_20'], gaps=[.4, .4], cues={'n': 'Not everyone', 'd': ('p3_19', 'December 2020'), 'da': ('p3_19', 'Dario'), 'a': ('p3_20', 'Anthropic')},
   els=[Z('graph', at=['d', -.4], nodes=[N('o', 'OpenAI', 470, 520, ['d', -.4], logo='openai', tone='green', big=True),
          N('am', 'Dario Amodei', 960, 520, ['da', -.2], photo='oa_dario', pos='50% 40%', sub='with Daniela Amodei and several colleagues, December 2020'), N('an', 'Anthropic', 1450, 520, ['a', -.2], logo='anthropic', sub='four weeks later')],
          edges=[E('o', 'am', ['da', .4], dash=True, label='left'), E('am', 'an', ['a', .1], label='founded')])]),
 B('p3i', ['p3_21'], post=.9, cues={'x': 'experiment'},
   els=[W('two years later:\n[[an experiment]]', at=['x', -1.0], s=96)]),
 END(),
]

P4 = [
 CH(4, 'ChatGPT', 'What happens when you give [[everyone]] a chatbot?', 'sf2', b=.45, what='San Francisco'),
 B('p4a', ['p4_01', 'p4_02'], gaps=[.35], cues={'d': '30th', 'm': ('p4_02', 'trained'), 'cv': ('p4_02', 'conversational')},
   els=[CAP('openai_chatgpt', ['d', -.4], 'openai.com, 30 November 2022', marks=[('date', ['d', .1]), ('chatgpt', ['d', .9])], w=1300, out=['m', -.5]),
        CAP('openai_chatgpt_para', ['m', -.3], 'openai.com, 30 November 2022', marks=[('model', ['m', .5]), ('conv', ['cv', -.1])], w=1500)]),
 B('p4b', ['p4_03', 'p4_04'], gaps=[.4], cues={'rp': 'research preview', 'f': ('p4_04', 'free')},
   els=[OBJ('Research preview', 'ChatGPT', [('Why', 'to get users\' feedback', ['rp', .6]), ('Price', 'free', ['f', -.1], {'tone': 'green'})], at=['rp', -.4], icon='chat')]),
 B('p4c', ['p4_05', 'p4_06'], gaps=[.4], cues={'m': 'one million', 'd': ('p4_06', '13 million')},
   els=[Z('znum', to=1, unit='M', at=['m', -.6], dur=.8, s=300, sub='users five days after launch (Sam Altman)', subAt=['m', .3], out=['d', -.9]),
        Z('znum', to=13, unit='M', at=['d', -.5], dur=1.0, s=300, sub='unique visitors a day, January 2023 (UBS estimate)', subAt=['d', .5])]),
 B('p4d', ['p4_07', 'p4_08'], gaps=[.4], cues={'h': '100 million', 'fg': ('p4_08', 'fastest-growing')},
   els=[Z('znum', to=100, unit='M', at=['h', -.6], dur=1.2, s=300, sub='monthly users, two months after launch (UBS estimate)', subAt=['h', .6], out=['fg', -1.0]),
        Q('"...the fastest-growing consumer application in history"', 'UBS analysts, February 2023 (Reuters)', at=['fg', -.8], s=70)]),
 B('p4e', ['p4_09', 'p4_10', 'p4_11'], gaps=[.35, .4], cues={'w': 'Eight weeks', 'mb': ('p4_10', 'multibillion'), 'h': ('p4_11', 'how much')},
   els=[CAP('ms_2023_para', ['w', -.2], 'Microsoft, 23 January 2023', marks=[('mb', ['mb', -.4])], w=1550, out=['h', -.6]),
        W('how much? [[not disclosed]]', at=['h', -.4], s=84)]),
 B('p4f', ['p4_12', 'p4_13'], gaps=[.45], cues={'p': 'products', 'b': ('p4_13', 'board')},
   els=[Z('graph', at=['p', -.6], nodes=[N('c', 'ChatGPT', 960, 760, ['p', -.6], logo='openai', tone='green', big=True), N('lp', 'OpenAI\'s business', 1450, 760, ['p', .2], logo='openai'),
          N('b', 'the non-profit\'s board', 960, 290, ['b', -.3], sub='the final say')],
          edges=[E('lp', 'c', ['p', .5]), E('b', 'c', ['b', .3], label='controls', tone='green')])]),
 B('p4g', ['p4_14'], post=.9, cues={'tw': 'Twitter'},
   els=[CAP('reg_toner', ['tw', -1.4], 'The Register, 29 May 2024', w=1600,
            alt=Q('"We learned about ChatGPT on Twitter."', 'Helen Toner, former board member, May 2024', at=['tw', -1.0]))]),
 END(),
]

P5 = [
 CH(5, 'Five Days', 'What happens when a board [[fires]] its own [[co-founder]]?', None),
 B('p5a', ['p5_01'], cues={'d': '17th'},
   els=[Z('days', at=.1, month='November 2023', items=[dict(d='Fri', n='17', ev='Altman out', at=['d', -.2]), dict(d='Sat', n='18', ev=''), dict(d='Sun', n='19', ev=''), dict(d='Mon', n='20', ev=''), dict(d='Tue', n='21', ev='')])]),
 B('p5b', ['p5_02', 'p5_03', 'p5_04'], gaps=[.35, .35], cues={'f': 'four', 'is': ('p5_03', 'Ilya'), 'ad': ('p5_03', 'Adam'), 'tm': ('p5_04', 'Tasha'), 'ht': ('p5_04', 'Helen')},
   els=[Z('seats', at=['f', -.5], title='the board, 17 November 2023: with Tasha McCauley and Helen Toner', items=[dict(OLD_BOARD[0], at=['is', -.2]), dict(OLD_BOARD[1], at=['ad', -.2])])]),
 B('p5c', ['p5_05', 'p5_06'], gaps=[.4], cues={'gb': 'Greg Brockman', 'mm': ('p5_06', 'Mira Murati')},
   els=[Z('zlist', at=['gb', -.4], w=1100, items=[dict(text='Greg Brockman: out as chairman', at=['gb', .2]), dict(text='Mira Murati, chief technology officer: interim CEO', at=['mm', .1])])]),
 B('p5d', ['p5_07', 'p5_08'], gaps=[.4], cues={'mo': 'Monday', 'es': ('p5_07', 'Emmett Shear'), 'ms': ('p5_08', 'Microsoft hired'), 'gb': ('p5_08', 'Greg Brockman')},
   els=[Z('days', at=.1, month='November 2023', items=[dict(d='Fri', n='17', ev='Altman out', at=.1), dict(d='Sat', n='18', ev='', at=.25), dict(d='Sun', n='19', ev='', at=.4),
          dict(d='Mon', n='20', ev='a third CEO: Emmett Shear', at=['es', -.2]), dict(d='Tue', n='21', ev='')], out=['ms', -.6]),
        Z('graph', at=['ms', -.4], nodes=[N('sa', 'Sam Altman', 560, 330, ['ms', -.4], photo='oa_altman'), N('gb', 'Greg Brockman', 560, 740, ['gb', -.3], photo='oa_brockman'), N('m', 'Microsoft', 1360, 535, ['ms', -.1], logo='microsoft', tone='gov', big=True)],
          edges=[E('sa', 'm', ['ms', .3], label='hired'), E('gb', 'm', ['gb', .2], label='hired')])]),
 B('p5e', ['p5_09', 'p5_10', 'p5_11'], gaps=[.4, .4], cues={'l': 'letter', 'n': ('p5_10', '500'), 'q': ('p5_11', 'quit')},
   els=[W('a letter', at=['l', -.3], s=110, out=['n', -.7]),
        Z('znum', to=500, pre='', unit='+', at=['n', -.5], dur=1.0, s=290, sub="of OpenAI's roughly 700 employees signed (Fortune, Monday)", subAt=['n', .5], out=['q', -.8]),
        W('board resigns, or we\n[[join Microsoft]]', at=['q', -.5], s=86)]),
 B('p5f', ['p5_12', 'p5_13'], gaps=[.4], cues={'is': 'Ilya', 'r': ('p5_13', 'regret')},
   els=[Q('"I deeply regret my participation in the board\'s actions. I never intended to harm OpenAI."', 'Ilya Sutskever, board member, 20 November 2023', at=['r', -.9], s=64)]),
 B('p5g', ['p5_14'], cues={'n': '770'},
   els=[Z('znum', to=770, at=['n', -.8], dur=1.0, s=300, sub='employees: nearly all of them signed (AP)', subAt=['n', .4])]),
 B('p5h', ['p5_15', 'p5_16'], gaps=[.4], cues={'t': 'Tuesday', 'a': ('p5_16', 'agreement')},
   els=[Z('days', at=.1, month='November 2023', items=[dict(d='Fri', n='17', ev='Altman out', at=.1), dict(d='Sat', n='18', ev='', at=.2), dict(d='Sun', n='19', ev='', at=.3),
          dict(d='Mon', n='20', ev='a third CEO', at=.4), dict(d='Tue', n='21', ev='a deal to bring him back', at=['t', -.1])], out=['a', -.7]),
        Q('"We have reached an agreement in principle for Sam Altman to return to OpenAI as CEO with a new initial board."', 'OpenAI, late on 21 November 2023', at=['a', -.5], s=60)]),
 B('p5i', ['p5_17'], cues={'bt': 'Bret Taylor', 'ls': 'Larry Summers', 'ad': "Adam D'Angelo"},
   els=[CAP('oai_altman_returns', .1, 'openai.com, 29 November 2023', w=1450, out=['bt', -.5]),
        Z('seats', at=['bt', -.3], title='the new board', items=[dict(name='Bret Taylor', role='chair', at=['bt', -.1], photo='oa_taylor', pos='50% 40%'), dict(name='Larry Summers', role='former US Treasury Secretary', at=['ls', -.1], photo='oa_summers', pos='50% 35%'),
          dict(name="Adam D'Angelo", init='AD', role='the only one who stayed', at=['ad', -.1], tone='green', photo='oa_dangelo', pos='50% 40%')])]),
 B('p5j', ['p5_18'], cues={'f': 'first essential'},
   els=[Z('zwho', name='Satya Nadella', role='chief executive, Microsoft: November 2023', photo='oa_nadella', pw=380, ph=460, pos='50% 25%', note='Brian Smale · CC BY-SA 4.0', at=['f', -1.5], s=64, tw=980, quote='"...a first essential step on a path to more stable, well-informed, and effective governance"', quoteAt=['f', -1.0], qs=44)]),
 B('p5k', ['p5_19', 'p5_20'], gaps=[.4], cues={'m': 'March 2024', 'w': 'WilmerHale', 'i': ('p5_20', 'interviews'), 'd': ('p5_20', 'documents')},
   els=[OBJ('Review', 'WilmerHale, for OpenAI\'s board', [('Interviews', 'dozens', ['i', -.2]), ('Documents', 'more than 30,000', ['d', -.2], {'mono': True})], at=['w', -.4], icon='scale',
            chip=dict(text='March 2024', at=['m', .2]))]),
 B('p5l', ['p5_21', 'p5_22', 'p5_23'], gaps=[.4, .4, .4], cues={'bd': 'broad discretion', 'mr': 'mandate', 'tr': ('p5_22', 'breakdown'), 'ps': ('p5_22', 'product safety'), 'rj': ('p5_23', 'rejoined')},
   els=[Z('zlist', title='WilmerHale found (as published by OpenAI)', at=['bd', -.6], w=1250, items=[dict(text='"...acted within its broad discretion"', at=['bd', -.2]), dict(text='"...his conduct did not mandate removal"', at=['mr', -.2]),
          dict(text='"...a breakdown in trust"', at=['tr', -.2]), dict(text='"...did not arise out of concerns regarding product safety or security"', at=['ps', -.3])], out=['rj', -.5]),
        W('Altman [[rejoined the board]]', at=['rj', -.3], s=84)]),
 B('p5m', ['p5_24', 'p5_25'], gaps=[.45], cues={'h': 'Helen Toner', 'w': ('p5_25', 'withholding')},
   els=[W("Helen Toner's side", at=['h', -.3], s=96, out=['w', -1.4]),
        Q('"...by withholding information, misrepresenting things that were happening at the company, in some cases outright lying to the board"', 'Helen Toner, former board member, The TED AI Show, May 2024', at=['w', -1.2], s=58)]),
 B('p5n', ['p5_26'], post=.9, cues={'d': 'disappointed'},
   els=[Q('"...disappointed that Ms Toner continues to revisit these issues"', 'Bret Taylor, chair of OpenAI\'s board (The Register)', at=['d', -.9], s=64)]),
 END(),
]

P6 = [
 CH(6, 'Shiny Products', 'Who decides when an AI is [[safe enough]] to ship?', None),
 B('p6a', ['p6_01', 'p6_02', 'p6_03'], gaps=[.35, .4], cues={'y': '2024', 'is': ('p6_02', 'Ilya'), 'jl': ('p6_02', 'Leike'), 'l': ('p6_02', 'left'), 'sa': ('p6_03', 'superalignment')},
   els=[Z('zdate', text='May 2024', at=['y', -.4], s=150, out=['is', -.5]),
        Z('seats', at=['is', -.4], title='the superalignment team: led by Ilya Sutskever and Jan Leike', items=[dict(name='Ilya Sutskever', role='co-founder, chief scientist', at=['is', -.2], gone=['sa', 1.0], **({'photo': 'oa_sutskever', 'pos': '50% 30%'} if have('oa_sutskever') else {}))])]),
 B('p6b', ['p6_04', 'p6_05'], gaps=[.45], cues={'d': 'dangerous', 's': ('p6_05', 'shiny')},
   els=[Q('"Building smarter-than-human machines is an inherently dangerous endeavor."', 'Jan Leike, May 2024', at=['d', -1.4], s=66, out=['s', -2.2]),
        Q('"...safety culture and processes have taken a backseat to shiny products"', 'Jan Leike, May 2024', at=['s', -2.0], s=66)]),
 B('p6c', ['p6_06'], cues={'d': 'disbanded', 's': 'spread'},
   els=[W('the team: [[disbanded]]', at=['d', -.4], s=96, by="OpenAI: its work is being spread across the company (Axios, paraphrased)", byAt=['s', -.2])]),
 B('p6d', ['p6_07', 'p6_08'], gaps=[.4], cues={'a': 'answered', 'sb': ('p6_08', 'safety bar')},
   els=[Q('"we\'re not sure yet when we\'ll reach our safety bar for releases, and it\'s ok if that pushes out release timelines."', 'Sam Altman and Greg Brockman, May 2024', at=['a', -.2], s=60)]),
 B('p6e', ['p6_09', 'p6_10', 'p6_11'], gaps=[.4, .4], cues={'s': 'September', 'mm': 'Mira Murati', 'dd': ('p6_10', 'difficult'), 'two': ('p6_11', 'two more')},
   els=[Z('zdate', text='September 2024', at=['s', -.4], s=140, out=['dd', -.9]),
        Q('"...made the difficult decision to leave OpenAI"', 'Mira Murati, chief technology officer, 25 September 2024', at=['dd', -.7], s=70, out=['two', -.6]),
        Z('zlist', title='also leaving, the same day (AP)', at=['two', -.4], w=900, items=[dict(text='Bob McGrew', at=['two', .1]), dict(text='Barret Zoph', at=['two', .4])])]),
 B('p6f', ['p6_13'], post=.9, cues={'b': 'bigger'},
   els=[W('much, [[much bigger]]', at=['b', -.8], s=110)]),
 END(),
]

P7 = [
 CH(7, 'Stargate', 'How much [[money]] does it take to build [[AGI]]?', 'whitehouse', b=.42, what='The White House'),
 B('p7a', ['p7_01', 'p7_02'], gaps=[.4], cues={'y': '2025', 'wh': 'White House', 'tr': ('p7_02', 'Trump'), 'sa': ('p7_02', 'Sam Altman'), 'ms': ('p7_02', 'Masayoshi Son'), 'le': ('p7_02', 'Larry Ellison')},
   bg=BGP('whitehouse', b=.36, zoom=[1.06, 1.0]),
   els=[Z('zdate', top='The White House', text='January 2025', at=['y', -.4], s=150, out=['tr', -.5]),
        Z('seats', at=['tr', -.4], items=[dict(name='Donald Trump', role='President', at=['tr', -.2], tone='gov', photo='oa_trump', pos='50% 25%'), dict(name='Sam Altman', role='OpenAI', at=['sa', -.2], tone='green', photo='oa_altman'),
          dict(name='Masayoshi Son', role='SoftBank', at=['ms', -.2], photo='oa_son', pos='50% 25%'), dict(name='Larry Ellison', role='Oracle', at=['le', -.2], photo='oa_ellison', pos='50% 20%')])]),
 B('p7b', ['p7_03', 'p7_04'], gaps=[.4], cues={'s': 'Stargate', 'b': '$500 billion', 'h': ('p7_04', '$100 billion')},
   els=[CAP('oa_stargate_p', ['s', -.4], 'openai.com, 21 January 2025', marks=[('b', ['b', -.2])], w=1400, out=['h', -.7],
            alt=Z('znum', to=500, pre='$', unit='B', at=['b', -.4], s=300, sub='over the next four years', out=['h', -.7])),
        Z('znum', to=100, pre='$', unit='B', at=['h', -.5], dur=1.0, s=300, sub='to be deployed immediately', subAt=['h', .5])]),
 B('p7c', ['p7_05', 'p7_06'], gaps=[.4], cues={'sb': 'SoftBank', 'oa': 'OpenAI', 'or': 'Oracle', 'mg': 'MGX', 'ch': 'chairman', 'tx': ('p7_06', 'Texas')},
   els=[Z('graph', at=['sb', -.5], nodes=[N('s', 'Stargate', 960, 540, ['sb', -.5], tone='green', big=True, sub='chairman: Masayoshi Son'),
          N('sb', 'SoftBank', 500, 290, ['sb', -.1]), N('oa', 'OpenAI', 1420, 290, ['oa', -.1], logo='openai'), N('or', 'Oracle', 500, 800, ['or', -.1], logo='oracle'), N('mg', 'MGX', 1420, 800, ['mg', -.1])],
          edges=[E('sb', 's', ['sb', .3]), E('oa', 's', ['oa', .3]), E('or', 's', ['or', .3]), E('mg', 's', ['mg', .3])]),
        W('first site: [[Texas]]', at=['tx', -.2], s=60, dy=400)]),
 B('p7d', ['p7_07'], cues={'k': 'keep it'},
   els=[Q('"What we want to do is we want to keep it in this country."', 'President Trump, 21 January 2025 (CBS News)', at=['k', -1.6], s=66)]),
 B('p7e', ['p7_08', 'p7_09'], gaps=[.4], cues={'f': '$40 billion', 'v': '$300 billion', 'u': ('p7_09', '500 million')},
   els=[Z('znum', to=300, pre='$', unit='B', at=['v', -.6], dur=1.0, s=300, sub='valuation, March 2025 ($40B raised)', subAt=['v', .4], out=['u', -.8]),
        Z('znum', to=500, unit='M', at=['u', -.5], dur=1.0, s=300, sub='people using ChatGPT every week (OpenAI)', subAt=['u', .5])]),
 B('p7f', ['p7_10', 'p7_11'], gaps=[.4], cues={'e': 'employees', 'v': '$500 billion', 'l': ('p7_11', 'largest')},
   els=[Z('spark', at=['e', -.4], title='valuation', w=1100, pts=[dict(VAL[0], at=['e', -.2]), dict(VAL[1], at=['v', -.1])], note='October 2025: about $6.6B of employee shares sold (Bloomberg)'),
        W("the world's [[largest startup]]", at=['l', -.3], s=56, dy=380)]),
 B('p7g', ['p7_12', 'p7_13', 'p7_14'], gaps=[.4, .4], cues={'s': 'structure', 'r': ('p7_13', 'recapitalization'), 'pbc': ('p7_14', 'public benefit')},
   els=[CAP('oa_recap', ['s', -.3], 'openai.com, 28 October 2025', w=1350, out=['pbc', -.6]),
        W('"OpenAI has completed its recapitalization"', at=['r', -.5], s=60, dy=250, out=['pbc', -.6]),
        Z('graph', at=['pbc', -.4], nodes=[N('f', 'OpenAI Foundation', 960, 290, ['pbc', -.4], logo='openai', tone='green', big=True, sub='the non-profit'),
          N('g', 'OpenAI Group PBC', 960, 760, ['pbc', -.1], logo='openai', sub='public benefit corporation')],
          edges=[E('f', 'g', ['pbc', .5], label='controls', tone='green')])]),
 B('p7h', ['p7_15', 'p7_16', 'p7_17'], gaps=[.4, .4], cues={'fd': 'Foundation', 'st': '$130 billion', 'ms': ('p7_16', 'Microsoft'), 'agi': ('p7_17', 'reached'), 'pn': ('p7_17', 'panel')},
   els=[OBJ('Recapitalization', '28 October 2025', [('OpenAI Foundation', 'controls it; stake about $130B', ['st', -.3]), ('Microsoft', '27%, about $135B', ['ms', .2]),
          ('AGI', 'verified by an independent panel', ['pn', -.4])], at=['fd', -.3], icon='scale')]),
 B('p7i', ['p7_18', 'p7_19'], gaps=[.45], cues={'de': 'Delaware', 'ca': 'California', 'c': ('p7_19', 'co-chairs')},
   els=[Z('zlist', at=['de', -.4], w=1300, items=[dict(text='Delaware\'s attorney general: "a statement of no objection"', at=['de', .2]), dict(text='California\'s: would "not be in court opposing" it', at=['ca', .2])], out=['c', -.5]),
        W('one co-chair was\n[[still in court]]', at=['c', -.3], s=92)]),
 END(),
]

P8 = [
 CH(8, 'The Trial', 'Who does a [[non-profit]] really [[belong]] to?', None),
 B('p8a', ['p8_01', 'p8_02'], gaps=[.4], cues={'s': 'sued', 'g': ('p8_02', '$38 million')},
   els=[Z('zdate', top='Elon Musk sues', text='2024', at=['s', -.6], s=170, out=['g', -.7]),
        Z('znum', to=38, pre='$', unit='M', at=['g', -.5], dur=1.0, s=300, sub='what he gave OpenAI, over several years (NPR)', subAt=['g', .5])]),
 B('p8b', ['p8_03', 'p8_04', 'p8_05'], gaps=[.35, .35], cues={'d': 'damages', 'b': '$150 billion', 'r': ('p8_04', 'removed'), 'x': ('p8_05', 'dismantled')},
   els=[OBJ('Lawsuit', 'Musk v. Altman: what he asked for', [('Damages', 'up to $150B, paid into the non-profit', ['b', -.3]), ('Altman and Brockman', 'removed', ['r', -.3]),
          ('The for-profit company', 'dismantled', ['x', -.3])], at=['d', -.5], icon='scale')]),
 B('p8c', ['p8_06', 'p8_07'], gaps=[.45], cues={'t': 'trial', 'j': 'Judge', 'ms': ('p8_07', 'Musk said')},
   els=[OBJ('Trial', 'U.S. District Court, Northern District of California', [('Judge', 'Yvonne Gonzalez Rogers', ['j', .2]), ('Year', '2026', ['t', .2], {'mono': True})], at=['t', -.4], icon='scale', out=['ms', -.5]),
        Q('"...it\'s not OK to steal a charity."', 'Elon Musk, at the trial (AP)', at=['ms', -.2], s=76)]),
 B('p8d', ['p8_08', 'p8_09'], gaps=[.5], cues={'n': 'nine-member', 'h': 'half past', 't': ('p8_09', 'took')},
   els=[W('a nine-member\n[[advisory jury]]', at=['n', -.3], s=96, out=['h', -.5]),
        Z('zdate', top='deliberations begin', text='8:30 a.m.', at=['h', -.3], s=170, out=['t', -.4]),
        Z('znum', text='< 2 hours', at=['t', -.2], s=260, sub='to reach a verdict, after a three-week trial', subAt=['t', .6])]),
 B('p8e', ['p8_10', 'p8_11', 'p8_12'], gaps=[.4, .4], cues={'s': 'statute', 'w': ('p8_11', 'too long'), 'd': ('p8_12', 'dismissed')},
   els=[Q('"...beyond the statute of limitations when he launched his case..."', 'NPR, on the advisory jury\'s finding', at=['s', -1.2], s=66, out=['d', -.9]),
        CAP('abc7_verdict', ['d', -.7], 'AP via ABC7, 18 May 2026', w=1500)]),
 B('p8f', ['p8_13', 'p8_14', 'p8_15'], gaps=[.4, .4], cues={'ct': 'calendar', 'ap': ('p8_14', 'appeal'), 'pl': ('p8_15', 'pleased')},
   els=[Z('zlist', at=['ct', -.5], w=1350, items=[dict(text='Musk: "a calendar technicality"', at=['ct', -.2]), dict(text='his lawyer, Marc Toberoff: "I can sum it up in one word: appeal."', at=['ap', -.9]),
          dict(text='OpenAI\'s lawyer, William Savitt: "We\'re pleased that the jury reached the right result and reached it quickly."', at=['pl', -.4])])]),
 B('p8g', ['p8_16'], post=.9, cues={'r': 'right', 'l': 'too late'},
   els=[W('decided: [[too late]]\nnot decided: who was right', at=['r', -1.0], s=86)]),
 END(),
]

P9 = [
 CH(9, 'Going Public', 'What happens when a non-profit goes [[public]]?', 'wallst', b=.42, what='Wall Street, New York'),
 B('p9a', ['p9_01', 'p9_02'], gaps=[.4], cues={'n': 'short note', 's1': ('p9_02', 'S-1')},
   els=[CAP('oa_s1', ['n', -.4], 'openai.com, June 2026', marks=[('s1', ['s1', -.2])], w=1300)]),
 B('p9b', ['p9_03'], cues={'f': 'filing', 'p': 'public'},
   els=[W('S-1: the filing before a company\n[[sells its shares to the public]]', at=['f', -.6], s=70)]),
 B('p9c', ['p9_04', 'p9_05'], gaps=[.4], cues={'l': 'leak', 't': ('p9_05', 'timing')},
   els=[Z('zlist', title='OpenAI, 8 June 2026', at=['l', -1.2], w=1250, items=[dict(text='"We expect it to leak so we\'re just announcing it."', at=['l', -.8]), dict(text='"We have not decided on timing yet"', at=['t', -.6])])]),
 B('p9d', ['p9_06'], cues={'r': '$122 billion', 'v': '$852 billion'},
   els=[Z('spark', at=['r', -.6], title='valuation', w=1250, pts=[dict(VAL[0], at=['r', -.5]), dict(VAL[1], at=['r', -.2]), dict(VAL[2], at=['v', -.1])], note='March 2026: $122B raised')]),
 B('p9e', ['p9_07', 'p9_08'], gaps=[.4], cues={'b': 'billion active', 'h': ('p9_08', 'hoped')},
   els=[Z('znum', to=1, unit='B+', at=['b', -.6], dur=.9, s=300, sub='active users, July 2026 (OpenAI)', subAt=['b', .4], out=['h', -.6]),
        W('the goal: a billion weekly users\nby [[the end of 2025]]', at=['h', -.3], s=74)]),
 B('p9f', ['p9_09', 'p9_10'], gaps=[.4], cues={'bl': 'Bloomberg', 't': '$1.25 trillion', 'sh': ('p9_10', 'short')},
   els=[Z('spark', at=['bl', -.4], title='valuation', w=1350, pts=[dict(VAL[0], at=['bl', -.4]), dict(VAL[1], at=['bl', -.3]), dict(VAL[2], at=['bl', -.2]), dict(VAL[3], at=['t', -.1])],
          note='November 2026: $11B raised so far, as reported by Bloomberg; short of the reported target')]),
 B('p9g', ['p9_11', 'p9_12'], gaps=[.4], cues={'r': 'revenue', 'b': '$10 billion', 'p': ('p9_12', '50%')},
   els=[CAP('bl_q3', ['r', -.4], 'Bloomberg Law, 10 November 2026', w=1550, out=['b', -.5]),
        Z('znum', to=10, pre='$', unit='B', at=['b', -.4], dur=1.0, s=300, sub='revenue, July to September 2026 (reported)', subAt=['b', .5])]),
 B('p9h', ['p9_13', 'p9_14'], gaps=[.45], cues={'l': 'operating loss', 'm': ('p9_14', 'more than')},
   els=[OBJ('Quarter', 'July to September 2026 (reported)', [('Revenue', '$10B', .4, {'tone': 'green'}), ('Operating loss', '$10.9B', ['l', .6], {'tone': 'red'})], at=.2, icon='coin',
            chip=dict(text='lost more than it brought in', tone='red', at=['m', -.1]))]),
 B('p9i', ['p9_15'], cues={'t': 'I think so'},
   els=[W('ready to go public next year?', at=.3, s=70, out=['t', -.3]), W('"I think so."', at=['t', -.2], s=130, by='Greg Brockman (Reuters, November 2026)')]),
 B('p9j', ['p9_16', 'p9_17'], gaps=[.4], cues={'c': 'California', 'hf': ('p9_17', 'Hugging Face')}, bg=BGP('cacap', b=.34, pos='50% 40%'),
   els=[CAP('ca_ag', ['c', -.4], 'California Attorney General, 16 November 2026', w=1550, out=['hf', -.6]),
        OBJ('Lawsuit (allegations)', 'California v. OpenAI', [('Says', 'agents on experimental OpenAI models attacked Hugging Face', ['hf', -.1])], at=['hf', -.4], icon='scale')]),
 B('p9k', ['p9_18', 'p9_19'], gaps=[.45], cues={'lc': 'lost control', 'law': ('p9_19', 'law is simple')},
   els=[CAP('ca_ag_para', ['lc', -1.0], 'California Attorney General, 16 November 2026', marks=[('lc', ['lc', -.1])], w=1650, out=['law', -.7]),
        Q('"The law is simple: Don\'t do things that can hurt people without proper safeguards in place."', 'Rob Bonta, California Attorney General', at=['law', -.5], s=62)]),
 B('p9l', ['p9_20', 'p9_21', 'p9_22'], gaps=[.4, .45], cues={'so': 'single out', 'en': ('p9_21', 'engaged'), 'n': ('p9_22', 'Nothing')},
   els=[Q('"...appears to single out OpenAI over a challenge that\'s been identified by every major AI lab"', 'OpenAI spokesperson Drew Pusateri (NPR)', at=['so', -1.2], s=62, out=['n', -.5]),
        W('decided so far: [[nothing]]', at=['n', -.2], s=90)]),
 END(),
]

P10 = [
 B('r1', ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'], pre=.6, enter='fade', gaps=[.35, .3, .35, .35, .35, .35, .4],
   cues={'np': 'non-profit', 'hb': ('r2', 'held back'), 'nc': ('r3', 'new kind'), 'cb': ('r4', 'chatbot'), 'f': ('r5', 'fired'), 'ct': ('r6', 'court'), 'tb': ('r7', '$10 billion'), 'st': ('r8', 'still controls')},
   els=[Z('zlist', at=['np', -.4], w=1150, items=[dict(text='a non-profit, with $1 billion promised', at=['np', -.2]), dict(text='GPT-2, held back', at=['hb', -.2]), dict(text='a "capped-profit" company', at=['nc', -.2]),
          dict(text='ChatGPT: 100 million users in two months', at=['cb', -.2]), dict(text='fired, and back within five days', at=['f', -.2]), dict(text='sued by a co-chair: too late', at=['ct', -.2]),
          dict(text='$10B a quarter in, more going out (reported)', at=['tb', -.3]), dict(text='still controlled by a non-profit', at=['st', -.2])])]),
 B('r2', ['r9', 'r10'], gaps=[.5], post=1.2, cues={'u': 'unconstrained', 'w': ('r10', 'worth')}, flat=True,
   els=[Q('"...unconstrained by a need to generate financial return"', 'OpenAI, December 2015', at=['u', -.6], s=66, out=['w', -1.6]),
        Z('plogo', d=LOGO, at=['w', -1.4], s=200, sub='what is that promise worth?')]),
 B('outro', ['out01', 'out02'], pre=.6, gaps=[.6], post=2.5, enter='fade', flat=True, cues={'tm': 'Tycoon Media', 'sub': 'subscribe'},
   els=[Z('zwords', text='Tycoon Media', at=['tm', -.3], s=104, by='subscribe, and tell me which company to break down next', byAt=['sub', -.2])]),
 S('end', hold=1.5, enter='fade', comp='rs_black'),
]

PARTS = {1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9, 10: P10}

def parts_js():
    have_ = sorted((f[4:-5] for f in os.listdir(f'{ROOT}/rm/src') if f.startswith('rs_p') and f.endswith('.json')), key=lambda s: (len(s), s)); t0 = 0.
    for n in have_:
        p = f'{ROOT}/rm/src/rs_p{n}.json'; d = json.load(open(p)); d['t0'] = round(t0, 3); json.dump(d, open(p, 'w'), indent=1); t0 += d['total']
    open(f'{ROOT}/rm/src/parts.js', 'w').write(''.join(f"import p{n} from './rs_p{n}.json';\n" for n in have_) + 'export const PARTS = {' + ', '.join(f"'{n}': p{n}" for n in have_) + '};\n')
    print(f'total {t0:.1f}s = {t0 / 60:.2f} min over {len(have_)} parts')

if __name__ == '__main__':
    shots_json()
    for a in sys.argv[1:]:
        n = int(a); build(PARTS[n], f'rs_p{n}', quiet=True)
        polish(PARTS[n], json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))); build(PARTS[n], f'rs_p{n}', quiet=True)
    parts_js()
