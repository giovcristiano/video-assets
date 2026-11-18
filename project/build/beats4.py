"""v4 = v3 footage + v2 graphics back + labels + TV/collage/icons + end sequence. Long footage shots are auto-split by timeline4.py."""
import copy
from beats3 import B as B3, CARDS, ORDER_INSERT, S, T, O, H, CU, P, ph, vd, hd, sc, cut

B = copy.deepcopy(B3)
RED = '#ff3b2f'; CREAM = '#f4ede1'

# ---- cold open: faster, graphics back
B['co2']['shots'] = [T('tv', media=ph('P05_1'), tag='BREAKING'), S(vd('V08_commons_2'), .4), T('agencies', .68)]
B['co3']['shots'] = [S(ph('P10_1'), tag='March 5, 2026', kb='in'), T('pentagon', .5, label='')]
B['co8']['shots'] = [T('months', kicker='Less than three months later', items=['MAR', 'APR', 'MAY']),
                     O(vd('V15_pexels_1'), 'counter', .36, kicker='Valuation · May 2026', value='965,000,000,000', land=1.6)]
B['co8']['punches'] = []
B['co11']['shots'] = [S(ph('P01_5'), kb='in'), T('warn', .28, text='FOUNDED BY PEOPLE _SCARED OF AI_'), S(vd('V14_pexels_1'), .56),
                      T('montage', .78, cards=[{'logo': 'claude', 'color': '#d97757', 'size': 280}, {'text': '*$65B*/yr'}, {'text': '~ANT~', 'size': 230}, {'text': '$1.4T', 'size': 230}])]
B['co11']['punches'] = [('powerful', 'MOST POWERFUL', {})]

# ---- 1
B['c1g']['shots'] = [S(vd('V13_pexels_1'), flash=True), T('warn', .45, text='IT COULD GO _VERY, VERY WRONG_')]
B['c1g']['punches'] = []
B['c1h']['shots'] = [S(ph('P13_3'), kb='out', grade='bw'), S(vd('V01_pexels_2'), .55, grade='bw')]
B['c1l']['shots'] = [S(vd('V14_pexels_1')), T('lines', .42, lines=['AI COULD BE _DANGEROUS_...', '...SO *BUILD IT* ANYWAY?'], size=118)]
B['c1l']['punches'] = [('contradiction', 'A CONTRADICTION', {})]

# ---- 2
B['c2b']['punches'] = []
B['c2b']['labels'] = [('Five', '$500,000,000', {})]
B['c2c']['shots'] = [T('collage', imgs=['H07_1', 'H07_3', 'H07_2']), S(vd('V04_pexels_1'), .5, flash=True)]
B['c2d']['shots'] = [S(vd('V10_pexels_1'), grade='bw'), S(ph('P03_5'), .45, kb='in', grade='bw')]
B['c2e']['shots'] = [S(ph('P03_3'), kb='in', grade='bw')]
B['c2f']['labels'] = [('repaying', '$1.3 BILLION', {})]
B['c2k']['shots'] = [T('tv', media=sc('R08'), tag='NOV 30, 2022')]
B['c2k']['punches'] = []
B['c2l']['shots'] = [T('chat', users=1000000, days=5), CU([P('Sam Altman', 'altman')], .6, kicker='CEO · OPENAI')]
B['c2l']['punches'] = []

# ---- 3
B['c3f']['punches'] = []
B['c3f']['labels'] = [('four', '$4 BILLION', {'pos': 'bl'}), ('another', '+ $4 BILLION', {'pos': 'br'})]

# ---- 4
B['c4i']['labels'] = [('one point five', '$1,500,000,000', {})]

# ---- 5
B['c5a']['punches'] = []
B['c5a']['labels'] = [('two hundred', '$200,000,000 CONTRACT', {})]
B['c5d']['shots'] = [T('icons', media=vd('V11_pexels_2'), kicker="ANTHROPIC'S TWO RED LINES",
                       items=[{'icon': 'eye', 'label': 'MASS SURVEILLANCE', 'ban': True, 'gap': 2.2}, {'icon': 'crosshair', 'label': 'AUTONOMOUS WEAPONS', 'ban': True}]),
                     S(vd('V21_pexels_1'), .76)]
B['c5d']['punches'] = [('reliable', 'NOT RELIABLE ENOUGH', {'size': 130})]
B['c5h']['shots'] = [S(vd('V06_pexels_2')), T('collage', .28, imgs=['H16_3', 'H16_1']), T('collage', .65, imgs=['H20_3', 'H20_1'])]

# ---- 6
B['c6c']['labels'] = []
B['c6m']['shots'] = [T('terminal', lines=[['cmd', 'improve the training pipeline'], ['ai', 'Reading 1,204 files...'], ['ok', 'Opened pull request #48213']])]
B['c6m']['punches'] = []

# ---- 7
B['c7d']['punches'] = []
B['c7d']['labels'] = [('eight', '825,000,000 SHARES', {}), ('seventy', '$70 – $78 EACH', {})]
B['c7e']['shots'] = [H('H01_3'), O(vd('V05_pexels_1'), 'counter', .5, kicker='...and still keeps about', value='18', suffix='B', land=.9, sub='each')]
B['c7e']['labels'] = [('two hundred', '$250M EACH', {})]
B['c7l']['shots'] = [T('timeline', items=[['2021', 'A handful of researchers'], ['2023', 'Claude launches'], ['2025', 'Claude Code'], ['2026', 'A $1.4T IPO?']], focus=0)]
B['c7l']['punches'] = []
B['c7m']['shots'] = [T('timeline', items=[['2021', 'A handful of researchers'], ['2023', 'Claude launches'], ['2025', 'Claude Code'], ['2026', 'A $1.4T IPO?']], focus=3),
                     S(vd('V01_commons_1'), .45)]
B['out1'] = dict(shots=[T('question', q='Which company should I break down next?')])

# b-roll pools used when a long footage shot is split
POOL = {
    'co': ['V08_commons_2', 'P19_2', 'P11_1', 'V01_commons_1', 'P12_2', 'V18_commons_1'],
    'c1': ['V01_commons_2', 'P13_1', 'P18_3', 'V20_pexels_1', 'V02_pexels_2', 'V14_pexels_2', 'P14_1', 'V01_pexels_1'],
    'c2': ['V07_pexels_1', 'V07_pexels_2', 'V05_pexels_1', 'V04_pexels_1', 'P20_2', 'V11_pexels_1', 'P03_2'],
    'c3': ['P21_3', 'V02_pexels_2', 'P22_2', 'P23_2', 'V20_pexels_2', 'V04_pexels_2', 'V12_pexels_2'],
    'c4': ['V03_pexels_1', 'V20_pexels_1', 'V22_pexels_1', 'V12_pexels_1', 'V06_pexels_1', 'P15_3', 'V21_pexels_2'],
    'c5': ['P10_1', 'P19_1', 'P19_3', 'V13_pexels_1', 'V08_pexels_1', 'P15_3', 'V06_pexels_2', 'V08_commons_2'],
    'c6': ['V04_pexels_2', 'V05_pexels_2', 'V21_pexels_1', 'V02_pexels_2', 'P21_4', 'V15_pexels_2', 'V14_pexels_1'],
    'c7': ['P12_1', 'P12_2', 'P12_3', 'V15_pexels_1', 'V04_pexels_1', 'P21_3', 'V05_pexels_1', 'P18_4'],
}
POOL = {k: [vd(m) if m.startswith('V') else ph(m) for m in v] for k, v in POOL.items()}
END_EXTRA = 7.0  # seconds of end screen after the outro line

CARDS = {k: 3.4 for k in CARDS}
B['c1d']['shots'] = [H('H05_2')]
B['c1d']['punches'] = []
B['c1d']['labels'] = [('sister', 'DANIELA AMODEI · HIS SISTER', {'pos': 'bl', 'size': 38})]
