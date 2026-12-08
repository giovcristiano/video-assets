"""Chapter 2, in the editorial kinds."""
from ed5 import *
S1 = "Nvidia's IPO prospectus, 1999"
e(2, 'nv1', [ph('nv1_card', 0, 'NV1', "Nvidia's first chip, 1995 · it tries to do everything at once", what='The NV1, on a Diamond Edge 3D card', zoom=[1.03, 1.12], labAt=['nv1', -.4], subAt=['y95', -.3])], enter='fade')
e(2, 'quads', [ph('nv1_die', 0, what='The NV1 chip itself', b=.42, vig=.85, zoom=[1.05, 1.15]),
  Z('zline', w=980, ls=44, ss=30, cap='one fatal technical choice', at=['fatal', -.4], items=[dict(label='four-sided surfaces', sub='the NV1', at=['four', -.3]), dict(label='triangles', sub='everyone else', at=['tri', -.3])])], enter='fade')
e(2, 'd3d', [zc('s1_nv1', .3, marks=[('d3d', ['d3d', -.2]), ('absence', ['only', -.4])], w=1640, cap=S1)], flat=False)
e(2, 'world', [zc('s1_riva', .2, marks=[('stopped', ['chip', .2])], w=1640, cap=S1)], flat=False)
e(2, 'sega', [ph('dreamcast', 0, 'The Sega Dreamcast', 'Nvidia has the contract for its graphics chip · after about a year, Sega picks another supplier', what='The Sega Dreamcast', zoom=[1.02, 1.1], b=.86, labAt=['contract', .6], subAt=['year', -.3])], enter='fade')
e(2, 'irimajiri', [Z('zwho', photo='p_irimajiri', pos='50% 25%', pw=440, ph=520, name='Shoichiro Irimajiri', role='president of Sega', at=['pres', -1.0], out=['five', -.95]),
  Z('znum', cap='Sega invests in Nvidia anyway', pre='$', to=5, unit='M', at=['five', -.5], dur=.8, sub='and would later sell the stake for [[$15M]]', subAt=['later', .5])], flat=False)
e(2, 'layoffs', [Z('zdate', text='1996', s=220, sub='Huang lays off more than half the company', at=['y96', -.4], subAt=['half', -.3], out=['hundred', -.55]),
  Z('zline', w=760, ls=150, ss=32, at=['hundred', -.4], items=[dict(label='100', sub='people', at=['hundred', -.25]), dict(label='40', sub='people', at=['forty', -.25])])], flat=False)
e(2, 'nine', [Z('znum', cap='Nvidia, 1997: cash left for about', text='9 [[months]]', s=240, capAt=.3, at=['nine', -.4], sub='Huang puts roughly a third of it into one last chip', subAt=['third', -.3])], flat=False)
e(2, 'riva', [ph('riva_card', 0, 'RIVA 128', 'ships in August 1997 · by then, one month of payroll is left', what='A RIVA 128 card (Diamond Viper V330)', zoom=[1.02, 1.1], b=.86, labAt=['riva', -.3], subAt=['aug', -.3])], enter='fade')
e(2, 'million', [Z('znum', cap='units sold: about', to=1, unit='M', capAt=.15, at=['mil', -.4], dur=.5, sub='in four months', subAt=['four', -.3])], flat=False)
e(2, 'motto', [Z('zwords', top='the company survives · for the next three decades Huang repeats one line', text='“Our company is [[thirty days]] from going out of business.”', s=84, w=1320, at=['survives', -.2], textAt=['line', -.3], by='Jensen Huang', byAt=['line', 2.6])], flat=False)
e(2, 'ipo', [Z('zdate', text='January [[22]] 1999', sub='Nvidia goes public', at=['jan', -.2], subAt=['public', -.4])], flat=False)
e(2, 'gpu', [ph('gf256', 0, 'GeForce 256', '1999', what='A GeForce 256 card', zoom=[1.02, 1.1], b=.86, labAt=['gf', -.3], out=['term', .5]),
  zc('pr_gf256', ['term', .6], marks=[('gpu', ['gpu', -.2]), ('first', ['unit', -.2])], w=1560, cap='Nvidia press release, 31 August 1999')], enter='fade')
e(2, 'xbox', [ph('xbox', 0, 'The first Xbox', 'Microsoft picks Nvidia for its graphics hardware', what='The first Xbox', zoom=[1.02, 1.1], labAt=['xbox', -.5], subAt=['xbox', -.1], out=['two', -.85]),
  Z('znum', cap='the deal comes with an advance of', pre='$', to=200, unit='M', at=['two', -.45], dur=.9)], enter='fade')
e(2, 'dfx', [ph('voodoo', 0, '3dfx', 'December 2000: Nvidia agrees to buy the assets of its old rival', what='A 3dfx Voodoo 5 card', zoom=[1.02, 1.1], labAt=['dfx', -.7], subAt=['dfx', -.3])], enter='fade')
e(2, 'enron', [Z('zlist', title='the S&P 500, 2001', w=1100, s=68, at=.2, items=[dict(text='Nvidia', note='joins', at=['joins', -.2]), dict(text='Enron', note='is replaced', at=['enron', -.2])])], flat=False)
e(2, 'recap', [ph('ps3', 0, 'PlayStation 3', '2004: Sony brings Nvidia in for the graphics chip', what='PlayStation 3', zoom=[1.02, 1.1], labAt=['ps', -.7], subAt=['ps', -.3])], enter='fade')
e(2, 'ati', [Z('zline', w=820, ls=120, ss=30, cap='of about seventy startups, two are left standing', at=.25, items=[dict(label='Nvidia', sub='', at=['nv', -.25]), dict(label='ATI', sub='', at=['ati', -.25])])], flat=False)
e(2, 'bigger', [Z('zwords', top='the graphics war: won', text='What else can a GPU do?', s=96, at=['won', -.3], textAt=['bigger', -.4])], flat=False)
