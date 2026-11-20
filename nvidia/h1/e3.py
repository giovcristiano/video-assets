"""Chapter 3, in the editorial kinds. The kitchen analogy is set in type: nothing is drawn."""
from ed5 import *
e(3, 'frame', [ph('nv1_die', 0, 'A graphics chip', 'pictured: the NV1, 1995, under the microscope', what='The NV1 chip itself', fit='contain', zoom=[1.0, 1.09], b=1.2, sat=1.15, vig=.3, labAt=['chip', -.3], out=['frame', .7]),
  Z('znum', cap='one frame of this video, 1920 × 1080', to=2073600, s=230, capAt=['frame', .9], at=['millions', -1.0], dur=1.6, sub='pixels · a graphics chip works them out [[at the same time]]', subAt=['same', -.4])])
e(3, 'chef', [Z('znum', text='CPU', s=280, cap='one brilliant chef', capAt=['chef', -.2], at=['cpu', -.3], sub='[[one dish]] at a time', subAt=['dish', -.3])], flat=False)
e(3, 'cooks', [Z('znum', text='[[GPU]]', s=280, cap='a kitchen with thousands of line cooks', capAt=['cooks', -.3], at=.1, sub='each one flips a burger · [[all at once]]', subAt=['flip', -.3])], flat=False)
e(3, 'science', [ph('summit', 0, 'Many small sums, all at once', 'pictured: Summit, a later supercomputer built on Nvidia chips · Oak Ridge National Laboratory', what='Summit, Oak Ridge National Laboratory', zoom=[1.03, 1.12], labAt=['hard', -.3], subAt=['burgers', -.4])], enter='fade')
e(3, 'impossible', [Z('zwords', top='the trouble', text='Getting a graphics card to do anything except graphics is close to [[impossible]]', s=70, w=1300, at=.25, textAt=['any', -.9])], flat=False)
e(3, 'cuda', [Z('zdate', text='2006', s=220, at=['y06', -.2], out=['soft', -.45]), zc('nv_tl_2006', ['soft', -.3], marks=[('cuda', ['cuda', -.1])], w=640, cap="Nvidia's own history page")], flat=False)
e(3, 'lets', [zc('nv_cuda_page', .2, marks=[('cuda', ['lets', .2]), ('found', ['gp', -.2])], w=1500, cap="developer.nvidia.com: Nvidia's own CUDA page, as it reads today", out=['bn', -.75]),
  Z('znum', cap='Nvidia will spend, developing it, more than', pre='$', to=1, unit='B', capAt=['bn', -.6], at=['bn', -.35], dur=.6)], flat=False)
e(3, 'cards', [Z('znum', text='CUDA [[built in]]', s=180, cap='in every Nvidia gaming card', capAt=['gaming', -.3], at=['builds', -.2], sub='each one now costs more to produce', subAt=['exp', -.3])], flat=False)
e(3, 'nobody', [Z('zwords', top='outside a few computer science departments', text='almost [[nobody]] cares', s=120, at=['few', -.2], textAt=['nobody', -.3])], flat=False)
e(3, 'street', [Z('zlist', title='Wall Street', w=1000, s=62, at=.15, items=[dict(text='Shareholders', note='complain', at=['share', -.2]), dict(text='Analysts', note='scoff', at=['ana', -.2])])], flat=False)
e(3, 'charge', [zc('k8_jul08', ['jul', -.3], marks=[('failing', ['fail', -.1]), ('charge', ['fail', 1.5])], w=1680, cap='Nvidia filing with the SEC, 2 July 2008', out=['two', -.8]),
  Z('znum', cap='a charge of about', pre='$', to=200, unit='M', capAt=['two', -.6], at=['two', -.35], dur=1.0, sub='the top of the range Nvidia gave that day: $150 million to $200 million')], flat=False)
e(3, 'cuts', [zc('k8_sep08', ['lays', -.6], marks=[('wf', ['lays', 0]), ('n360', ['lays', .6]), ('pct', ['lays', 1.0])], w=1680, cap='Nvidia filing with the SEC, 18 September 2008')], flat=False)
e(3, 'flat', [Z('zdate', text='2009 [[–]] 2015', sub="Nvidia's market value barely moves", at=['from', -.1], subAt=['barely', -.4], out=['eight', -.65]),
  Z('znum', cap='it sits between about', text='$8.5[[B]] {{and}} $10[[B]]', s=170, at=['eight', -.4], capAt=['eight', -.5])], flat=False)
e(3, 'rnd', [Z('zwords', text='Huang keeps [[spending]]', s=110, at=['keeps', -.3], out=['twelve', -3.0]),
  Z('znum', cap='research and development, 2006 to 2017: nearly', pre='$', to=12, unit='B', capAt=['twelve', -2.6], at=['twelve', -.4], dur=1.4, sub='annual revenue in most of those years: [[under $10B]]', subAt=['single', -.3])], flat=False)
e(3, 'tenyears', [Z('zwords', text='It took Wall Street about [[ten years]] to believe any of it was worth anything.', s=72, w=1300, at=['exec', -.2], by='Bryan Catanzaro, Nvidia vice president, to Yahoo Finance in 2023 · paraphrased', byAt=['exec', .6])], flat=False)
e(3, 'allin', [Z('zwho', photo='jensen1', pos='40% 20%', pw=420, ph=520, name='Jensen Huang', role='to students at Oregon State University, 2013', note='photographed in 2026', at=['expl', -.25], quote='“When somebody goes [[all-in]], they can do things that you can’t.”', quoteAt=['q', -.2], qs=52, tw=860)], flat=False)
e(3, 'toronto', [], map=KEEP)
