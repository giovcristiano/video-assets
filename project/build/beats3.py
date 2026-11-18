"""v3: footage-first shot list. Per line: shots [(tpl, at, props)] + punches [(word_in_narration, TEXT, opts)]."""
ADV = {'156': 'red', '643': 'red', '364': 'red', '408': 'red'}
ph = lambda c: f'a/photos/{c}.jpg'
vd = lambda c: f'a/video/{c}.mp4'
hd = lambda c: f'a/heads/{c}.jpg'
sc = lambda c: f'a/screens/{c}.mp4'
cut = lambda c: f'a/cut/{c}.png'


def S(media, at=0, **p): return ('shot', at, dict(media=media, **p))
def T(tpl, at=0, **p): return (tpl, at, p)
def O(media, inner_tpl, at=0, kb='in', **inner): return ('over', at, dict(media=media, kb=kb, inner=dict(tpl=inner_tpl, **inner)))
import json as _j, os as _o
_HL = _j.load(open(_o.path.join(_o.path.dirname(__file__), 'hlbox.json')))
def H(code, at=0, **p):
    p.pop('hl', None)
    return ('shotline', at, dict(img=hd(code), hl=_HL.get(code), **p))
def CU(people, at=0, kicker=None): return ('cutout', at, dict(people=people, kicker=kicker))
def P(name, src, side='l'): return dict(name=name, src=cut(src), tagSide=side)


B = {
 # ------------------------------------------------ COLD OPEN
 'co1': dict(shots=[S(ph('P11_3'), tag='February 27, 2026', kb='in')]),
 'co2': dict(shots=[S(ph('P05_1'), kb='in', focus=[50, 35]), S(vd('V08_commons_2'), .42), T('agencies', .7)],
             punches=[('every', 'EVERY AGENCY', {}), ('stop', 'STOP.', {'color': '#ff3b2f', 'size': 230})]),
 'co3': dict(shots=[S(ph('P10_1'), tag='March 5, 2026', kb='in')], punches=[('official', 'OFFICIAL', {})]),
 'co4': dict(shots=[H('H02_2', hl=[80, 140, 2600, 420]), T('map', .55, keys=[[0, 1250, 380, 2.0], [-0.01, 1350, 400, 2.4]], hl=ADV,
              pins=[['beijing', .3, 'red'], ['moscow', .45, 'red'], ['tehran', .6, 'red'], ['pyongyang', .75, 'red']], label="America's adversaries")],
             punches=[('supply', 'SUPPLY CHAIN RISK', {'color': '#ff3b2f', 'size': 140})]),
 'co5': dict(shots=[T('flag', flag='cn', text='NOT CHINESE.'), T('flag', .5, flag='ru', text='NOT RUSSIAN.')]),
 'co6': dict(shots=[S(vd('V01_commons_1'), tag='San Francisco'), S(vd('V01_pexels_1'), .5)], punches=[('lab', 'AN AI LAB', {})]),
 'co7': dict(shots=[T('big', text="HERE'S THE *CRAZY* PART", font='tall', size=168, black=True, glitch=True)]),
 'co8': dict(shots=[S(vd('V04_pexels_1')), O(vd('V15_pexels_1'), 'counter', .38, kicker='Valuation · May 2026', value='965,000,000,000', land=1.6)],
             punches=[('three', '< 3 MONTHS LATER', {'size': 130})]),
 'co9': dict(shots=[S(ph('P12_4'), kb='in'), O(vd('V04_pexels_2'), 'bignum', .55, kicker='Could be worth around', value='$1.4~T~', unit='TRILLION', hitAt=.7)],
             punches=[('public', 'GOING PUBLIC', {'until_shot': True})]),
 'co10': dict(shots=[T('titleg', kicker='THE STORY OF', word='Anthropic')]),
 'co11': dict(shots=[S(ph('P01_5'), kb='in'), S(vd('V14_pexels_1'), .5), S(vd('V21_pexels_1'), .78)],
              punches=[('scared', 'SCARED OF AI', {}), ('powerful', 'MOST POWERFUL', {})]),

 # ------------------------------------------------ 1
 'ch1': dict(shots=[T('chapterg', num='1', title='The Walkout')]),
 'c1a': dict(shots=[S(ph('P13_3'), tag='OpenAI · San Francisco, 2020', kb='left')]),
 'c1b': dict(shots=[CU([P('Dario Amodei', 'dario')], kicker='VP OF RESEARCH · OPENAI')]),
 'c1c': dict(shots=[S(vd('V20_pexels_1')), S(vd('V02_pexels_2'), .45), S(vd('V14_pexels_2'), .8)],
             punches=[('GPT-2', 'GPT-2', {}), ('GPT-3', 'GPT-3', {}), ('bigger', 'BIGGER', {}), ('data', 'MORE DATA', {}), ('smarter', 'SMARTER', {})]),
 'c1d': dict(shots=[S(ph('P13_1'), tag='Daniela Amodei · VP of Safety & Policy', kb='right')], punches=[('sister', 'HIS SISTER', {'pos': 'b', 'size': 120})]),
 'c1e': dict(shots=[S(ph('P01_3'), kb='in', focus=[65, 50])], punches=[('two', 'TWO THINGS', {})]),
 'c1f': dict(shots=[S(vd('V11_pexels_2'))], punches=[('everything', 'CHANGE EVERYTHING', {'size': 140})]),
 'c1g': dict(shots=[S(vd('V13_pexels_1'), flash=True)], punches=[('wrong', 'VERY, VERY WRONG', {'color': '#ff3b2f', 'size': 140})]),
 'c1h': dict(shots=[S(ph('P13_3'), kb='out'), S(vd('V01_pexels_2'), .55)], punches=[('walk', 'THE WALKOUT', {})]),
 'c1i': dict(shots=[S(ph('P13_1'), kb='in', dim=.45)], punches=[('Directional', '“Directional\ndifferences”', {'font': 'serif', 'lower': True, 'size': 120, 'color': '#ffffff'})]),
 'c1j': dict(shots=[S(vd('V01_commons_2'), tag='January 2021'), S(ph('P14_1'), .6, kb='up')], punches=[('pandemic', 'MID-PANDEMIC', {}), ('new', 'A NEW COMPANY', {})]),
 'c1k': dict(shots=[T('screen', media=sc('R01'), url='anthropic.com')], punches=[('human', 'ANTHROPOS = HUMAN', {'size': 120})]),
 'c1l': dict(shots=[S(vd('V14_pexels_1')), S(vd('V21_pexels_2'), .45)],
             punches=[('contradiction', 'A CONTRADICTION', {}), ('dangerous', 'DANGEROUS', {'color': '#ff3b2f'}), ('anyway', 'BUILD IT ANYWAY?', {})]),
 'c1m': dict(shots=[S(vd('V02_pexels_2')), S(ph('P01_4'), .5, kb='in')], punches=[('coming', "IT'S COMING", {}), ('frontier', 'THE FRONTIER', {})]),
 'c1n': dict(shots=[S(vd('V05_pexels_2')), S(vd('V07_pexels_2'), .55, flash=True)], punches=[('loved', 'INVESTORS LOVED IT', {'size': 130}), ('nobody', 'NOBODY EXPECTED', {})]),

 # ------------------------------------------------ 2
 'ch2': dict(shots=[T('chapterg', num='2', title='The Crypto Fortune')]),
 'c2a': dict(shots=[S(vd('V05_pexels_1'), tag='April 2022'), O(vd('V05_pexels_2'), 'counter', .4, kicker='Funding round', value='580,000,000', land=1.2)]),
 'c2b': dict(shots=[S(vd('V07_pexels_1')), CU([P('Sam Bankman-Fried', 'sbf')], .4, kicker='FOUNDER · FTX'), S(ph('P20_1'), .78, tag='FTX Arena, Miami')],
             punches=[('Five', '$500 MILLION', {})]),
 'c2c': dict(shots=[H('H07_1', hl=[60, 160, 1500, 330]), S(vd('V04_pexels_1'), .5, flash=True)],
             punches=[('collapses', 'COLLAPSE', {'color': '#ff3b2f'}), ('frauds', 'FRAUD', {'color': '#ff3b2f', 'size': 230})]),
 'c2d': dict(shots=[S(vd('V10_pexels_1')), S(ph('P03_5'), .45, kb='in')], punches=[('arrested', 'ARRESTED', {}), ('twenty-five', '25 YEARS', {'color': '#ff3b2f', 'size': 230})]),
 'c2e': dict(shots=[S(ph('P03_3'), kb='in')], punches=[('bankrupt', 'BANKRUPT', {'color': '#ff3b2f'})]),
 'c2f': dict(shots=[O(vd('V06_pexels_2'), 'counter', kicker='FTX estate sells the stake · 2024', value='1.3', suffix='B', land=1.2), S(vd('V05_pexels_2'), .6)],
             punches=[('repaying', 'PAID BACK', {})]),
 'c2g': dict(shots=[H('H09_1', hl=[60, 160, 1500, 330])]),
 'c2h': dict(shots=[S(vd('V03_pexels_1'))], punches=[('bigger', 'A BIGGER PROBLEM', {})]),
 'c2i': dict(shots=[S(vd('V02_pexels_2'))], punches=[('Claude', 'CLAUDE', {'size': 230}), ('worked', 'IT WORKED', {})]),
 'c2j': dict(shots=[O(vd('V02_pexels_2'), 'file', org='INTERNAL', date='SUMMER 2022', title='Public release?', fields=[['SAFETY REVIEW:', 'NOT SATISFIED']], stamp='Not released', stampAt=.9)]),
 'c2k': dict(shots=[T('screen', media=sc('R08'), url='openai.com/chatgpt')], punches=[('ChatGPT', 'NOV 30, 2022', {'pos': 'b', 'size': 110, 'color': '#ffffff'})]),
 'c2l': dict(shots=[S(vd('V11_pexels_1')), CU([P('Sam Altman', 'altman')], .6, kicker='CEO · OPENAI')],
             punches=[('million', '1,000,000 USERS', {'size': 130}), ('five', 'IN 5 DAYS', {})]),
 'c2m': dict(shots=[S(ph('P14_1'), kb='out', dim=.3)], punches=[('catch-up', 'PLAYING CATCH-UP', {'size': 140})]),

 # ------------------------------------------------ 3
 'ch3': dict(shots=[T('chapterg', num='3', title='Catching Up')]),
 'c3a': dict(shots=[T('screen', media=sc('R09'), url='anthropic.com/news')], punches=[('Claude', 'CLAUDE · MARCH 2023', {'pos': 'b', 'size': 110})]),
 'c3b': dict(shots=[T('screen', media=sc('R06'), url="anthropic.com/news/claudes-constitution")], punches=[('Constitutional', 'CONSTITUTIONAL AI', {'pos': 'b', 'size': 120})]),
 'c3c': dict(shots=[S(vd('V03_pexels_2')), S(vd('V12_pexels_2'), .5)], punches=[('humans', 'HUMANS GRADING', {}), ('principles', 'PRINCIPLES', {}), ('constitution', 'A CONSTITUTION', {})]),
 'c3d': dict(shots=[CU([P('Sam Altman', 'altman'), P('Satya Nadella', 'nadella', 'r')], kicker='OPENAI + MICROSOFT'), S(ph('P21_4'), .6, kb='in')],
             punches=[('computing', 'COMPUTE', {'size': 230})]),
 'c3e': dict(shots=[S(ph('P22_2'), kb='in'), S(ph('P23_1'), .5, kb='left')], punches=[('giants', 'THE OTHER GIANTS', {})]),
 'c3f': dict(shots=[CU([P('Andy Jassy', 'jassy')], kicker='CEO · AMAZON'), O(ph('P22_1'), 'counter', .55, kicker='Amazon in total', value='8', suffix='B', land=.9)],
             punches=[('four', '$4B', {}), ('another', '+ $4B', {})]),
 'c3g': dict(shots=[CU([P('Sundar Pichai', 'pichai')], kicker='CEO · GOOGLE')], punches=[('three', '+ $3B', {'size': 230})]),
 'c3h': dict(shots=[S(vd('V20_pexels_1'), tag='March 2024'), S(vd('V04_pexels_2'), .55)], punches=[('Claude', 'CLAUDE 3', {}), ('beats', 'BEATS GPT-4', {})]),
 'c3i': dict(shots=[H('H12_3', hl=[60, 160, 1500, 330])]),
 'c3j': dict(shots=[S(vd('V04_pexels_1'))], punches=[('far', 'FAR BEHIND', {'color': '#ff3b2f'})]),
 'c3k': dict(shots=[O(vd('V15_pexels_1'), 'bars', kicker='Annual revenue', items=[['2023', 41, '$41M'], ['2024', 386, '$386M']])]),
 'c3l': dict(shots=[S(vd('V05_pexels_1'))], punches=[('tiny', 'TINY', {'size': 260}), ('spending', 'VS. THE SPENDING', {})]),
 'c3m': dict(shots=[S(vd('V20_pexels_2'), flash=True), S(vd('V22_pexels_1'), .58)], punches=[('weapon', 'A WEAPON', {'size': 230}), ('programmers', 'PROGRAMMERS', {})]),

 # ------------------------------------------------ 4
 'ch4': dict(shots=[T('chapterg', num='4', title='The Coding Bet')]),
 'c4a': dict(shots=[T('screen', media=sc('R07'), url='claude.com/claude-code')], punches=[('Claude', 'CLAUDE CODE', {'pos': 'b'})]),
 'c4b': dict(shots=[T('terminal', lines=[['out', 'Welcome to Claude Code'], ['cmd', 'add dark mode to the settings page']])]),
 'c4c': dict(shots=[T('terminal', lines=[['cmd', 'fix the failing checkout tests'], ['ai', 'Reading 214 files...'], ['ai', 'Found the bug in cart/total.ts'],
                                         ['out', 'Editing 3 files'], ['out', 'Running test suite...'], ['ok', '148 passed']])]),
 'c4d': dict(shots=[S(vd('V22_pexels_1'), tag='May 2025'), S(vd('V03_pexels_1'), .5)], punches=[('crazy', 'DEVELOPERS GO CRAZY', {'size': 130})]),
 'c4e': dict(shots=[S(vd('V20_pexels_1')), S(vd('V05_pexels_2'), .72)], punches=[('valuable', 'VALUABLE', {}), ('measurable', 'MEASURABLE', {}), ('pay', "THEY'LL PAY", {})]),
 'c4f': dict(shots=[O(vd('V04_pexels_2'), 'counter', kicker='Revenue pace · end of 2025', value='9', suffix='B / yr', land=1.1)]),
 'c4g': dict(shots=[S(vd('V06_pexels_1')), S(vd('V12_pexels_1'), .45)], punches=[('bill', 'A BILL', {'size': 230}), ('pirated', 'PIRATED BOOKS', {'color': '#ff3b2f'})]),
 'c4h': dict(shots=[O(vd('V06_pexels_2'), 'versus',
                      left={'kicker': 'Training on books', 'title': 'FAIR USE', 'sub': 'the judge rules', 'color': 'green', 'stamp': 'ALLOWED', 'stampAt': 1.0},
                      right={'kicker': 'Millions of pirated copies', 'title': 'GO TO TRIAL', 'sub': 'not covered', 'color': 'red', 'stamp': 'TRIAL', 'stampAt': 2.2})]),
 'c4i': dict(shots=[H('H14_1', hl=[60, 200, 1500, 420]), S(ph('P15_2'), .6, kb='in')], punches=[('largest', 'ONE OF THE LARGEST EVER', {'size': 110})]),
 'c4j': dict(shots=[S(vd('V04_pexels_1'), flash=True)], punches=[('twenty', '2026', {'size': 260}), ('everything', 'EVERYTHING AT ONCE', {})]),

 # ------------------------------------------------ 5
 'ch5': dict(shots=[T('chapterg', num='5', title='Saying No')]),
 'c5a': dict(shots=[S(ph('P10_1'), tag='July 2025', kb='in')], punches=[('two', '$200M CONTRACT', {})]),
 'c5b': dict(shots=[H('H15_1', hl=[60, 120, 1100, 330])]),
 'c5c': dict(shots=[CU([P('Pete Hegseth', 'hegseth')], kicker='THE PENTAGON')], punches=[('lawful', '“ANY LAWFUL PURPOSE”', {'pos': 't', 'size': 100, 'color': '#111111'})]),
 'c5d': dict(shots=[S(vd('V11_pexels_2')), S(vd('V13_pexels_1'), .45), S(vd('V21_pexels_1'), .78)],
             punches=[('surveillance', 'NO MASS SURVEILLANCE', {'size': 120}), ('autonomous', 'NO AUTONOMOUS WEAPONS', {'size': 120}), ('reliable', 'NOT RELIABLE ENOUGH', {'size': 120})]),
 'c5e': dict(shots=[S(ph('P19_3'), kb='in'), S(vd('V13_pexels_2'), .5)], punches=[('rules', 'WHO MAKES THE RULES?', {'size': 120})]),
 'c5f': dict(shots=[CU([P('Donald Trump', 'trump')], kicker='FEBRUARY 27'), T('agencies', .45)]),
 'c5g': dict(shots=[O(ph('P10_1'), 'file', org='DEPARTMENT OF DEFENSE', date='MAR 05 2026', title='Designation', fields=[['COMPANY:', 'ANTHROPIC']], stamp='Supply chain risk', stampAt=.8),
                    S(ph('P10_3'), .62, kb='in')], punches=[('cut', 'CUT TIES', {'color': '#ff3b2f', 'size': 230})]),
 'c5h': dict(shots=[S(vd('V06_pexels_2')), H('H16_3', .25, hl=[60, 160, 1500, 330]), H('H20_3', .65, hl=[60, 160, 1500, 330])],
             punches=[('sued', 'ANTHROPIC SUES', {'until_shot': True})]),
 'c5i': dict(shots=[H('H20_2', hl=[60, 160, 1600, 420])]),
 'c5j': dict(shots=[S(ph('P19_2'), kb='in')], punches=[('end', 'THE END', {'color': '#ff3b2f', 'size': 260})]),
 'c5k': dict(shots=[S(vd('V04_pexels_2'))], punches=[('start', 'THE BEGINNING', {'size': 200})]),

 # ------------------------------------------------ 6
 'ch6': dict(shots=[T('chapterg', num='6', title='The Explosion')]),
 'c6a': dict(shots=[S(vd('V04_pexels_1'))], punches=[('numbers', 'LOOK AT THESE NUMBERS', {'size': 120})]),
 **{k: dict(shots=[O(vd(m), 'line', kicker='Annual revenue pace', upto=u, points=[['END 2025', 9, '$9B'], ['SPRING 2026', 30, '$30B'], ['MAY 2026', 47, '$47B'], ['JULY 2026', 65, '$65B']])])
    for k, u, m in (('c6b', 0, 'V15_pexels_1'), ('c6c', 1, 'V15_pexels_2'), ('c6d', 2, 'V04_pexels_2'), ('c6e', 3, 'V05_pexels_2'))},
 'c6f': dict(shots=[S(vd('V05_pexels_1'))], punches=[('seven', '7× IN 7 MONTHS', {'size': 180})]),
 'c6g': dict(shots=[O(ph('P12_2'), 'bars', kicker='Valuation', items=[['FEB 2026', 380, '$380B'], ['MAY 2026', 965, '$965B']]), H('H12_3', .62, hl=[60, 160, 1500, 330])]),
 'c6h': dict(shots=[H('H17_1', hl=[60, 160, 1500, 330]), O(vd('V21_pexels_2'), 'file', .45, org='ANTHROPIC', date='APR 2026', title='Mythos: access',
                    fields=[['PUBLIC:', 'NO'], ['ACCESS:', 'TRUSTED ORGS ONLY']], stamp='Restricted', stampColor='gold', stampAt=1.0)]),
 'c6i': dict(shots=[S(vd('V21_pexels_1'), tag='June 2026')], punches=[('Fable', 'FABLE 5', {}), ('Mythoss', 'MYTHOS 5', {})]),
 'c6j': dict(shots=[O(vd('V02_pexels_2'), 'switch', label='FABLE 5 · MYTHOS 5', offAt=.7), O(vd('V02_pexels_2'), 'switch', .62, label='FABLE 5 · MYTHOS 5', offAt=0, onAt=1.0)]),
 'c6k': dict(shots=[S(ph('P14_1'), kb='in', flash=True)], punches=[('strange', 'SOMETHING STRANGE', {})]),
 'c6l': dict(shots=[O(vd('V20_pexels_1'), 'ring', value=90, kicker='September 2026', label="of contributions to Anthropic's codebase")]),
 'c6m': dict(shots=[S(vd('V03_pexels_1'))], punches=[('helping', 'AI BUILDING AI', {'size': 180})]),
 'c6n': dict(shots=[S(vd('V15_pexels_1')), O(vd('V05_pexels_2'), 'counter', .4, kicker='First operating profit · Q2 2026', value='974,000,000', land=1.3, color='green')],
             punches=[('works', 'IT WORKS', {'size': 230, 'until_shot': True})]),

 # ------------------------------------------------ 7
 'ch7': dict(shots=[T('chapterg', num='7', title='The Trillion-Dollar Question')]),
 'c7a': dict(shots=[S(ph('P12_4'), kb='in')], punches=[('week', 'THIS WEEK', {'size': 230})]),
 'c7b': dict(shots=[H('H04_2', hl=[60, 230, 1600, 420], date='October 26, 2026')]),
 'c7c': dict(shots=[O(vd('V04_pexels_1'), 'counter', kicker='Revenue · first nine months of 2026', value='33.2', suffix='B', land=1.3), S(vd('V15_pexels_2'), .6)],
             punches=[('thirteen', '13× THE YEAR BEFORE', {'size': 130})]),
 'c7d': dict(shots=[S(ph('P12_1'), kb='in'), T('flap', .42, big='ANT', small='NASDAQ', kicker='The ticker', tape='ANT  $70-$78  NASDAQ'),
                    O(ph('P12_3'), 'bignum', .75, kicker='Valuation around', value='$1.4~T~', unit='TRILLION', hitAt=.6)],
             punches=[('eight', '825M SHARES', {}), ('seventy', '$70 – $78', {})]),
 'c7e': dict(shots=[H('H01_3', hl=[60, 120, 1500, 300]), O(vd('V05_pexels_1'), 'counter', .5, kicker='...and still keeps about', value='18', suffix='B', land=.9, sub='each')]),
 'c7f': dict(shots=[S(vd('V22_pexels_2'), flash=True)], punches=[('fine', 'THE FINE PRINT', {'size': 200})]),
 'c7g': dict(shots=[H('H18_1', hl=[60, 120, 1500, 330]), S(ph('P21_3'), .55, kb='in')], punches=[('eight', '$895 BILLION', {'color': '#ff3b2f', 'size': 200})]),
 'c7h': dict(shots=[S(ph('P10_1'), kb='out')], punches=[('court', 'STILL IN COURT', {})]),
 'c7i': dict(shots=[H('H11_1', hl=[60, 120, 1500, 330]), CU([P('Andy Jassy', 'jassy'), P('Sundar Pichai', 'pichai', 'r')], .5, kicker='INVESTORS + SUPPLIERS')]),
 'c7j': dict(shots=[O(vd('V14_pexels_1'), 'quote', text='...could pose _catastrophic or existential risks_ to humanity', by="Anthropic's IPO filing · Risk factors")]),
 'c7k': dict(shots=[S(ph('P01_5'), kb='in'), S(ph('P12_4'), .45, kb='in'), S(vd('V22_pexels_2'), .8)],
             punches=[('scared', 'SCARED OF AI', {}), ('buy', 'BUY THE SHARES', {}), ('writing', 'IN WRITING', {}), ('too', 'SCARED TOO', {'color': '#ff3b2f'})]),
 'c7l': dict(shots=[S(ph('P13_3'), tag='2021', kb='left')], punches=[('handful', 'A HANDFUL OF RESEARCHERS', {'size': 110})]),
 'c7m': dict(shots=[S(vd('V01_commons_1'))], punches=[('valuable', 'MOST VALUABLE', {'size': 200})]),
 'c7n': dict(shots=[S(vd('V15_pexels_1')), S(vd('V04_pexels_1'), .45, flash=True), S(ph('P18_4'), .82, kb='in')],
             punches=[('greatest', 'THE GREATEST BET...', {'size': 130}), ('bubble', '...OR THE BIGGEST BUBBLE?', {'size': 120}), ('find', "WE'RE ABOUT TO FIND OUT", {'size': 110})]),
 'out1': dict(shots=[O(ph('P18_3'), 'outro')]),
}
CARDS = {'ch1': 2.6, 'ch2': 2.6, 'ch3': 2.6, 'ch4': 2.6, 'ch5': 2.6, 'ch6': 2.6, 'ch7': 3.0}
ORDER_INSERT = {'c1a': 'ch1', 'c2a': 'ch2', 'c3a': 'ch3', 'c4a': 'ch4', 'c5a': 'ch5', 'c6a': 'ch6', 'c7a': 'ch7'}
