"""Chapter 4, in the editorial kinds."""
from ed5 import *
e(4, 'see', [Z('zwords', top='for decades, computer scientists have been trying to', text='teach machines to [[see]]', s=120, at=.3, textAt=['see', -.9], out=['contest', -.6]),
  Z('zlist', title='the contest: ImageNet', w=1100, s=58, at=['contest', -.3], items=[dict(text='You give a program a photo', at=['photo', -.2]), dict(text='It has to say what is in it', at=['say', -.2])])], flat=False)
e(4, 'team', [Z('zdate', text='2012', s=220, at=.1, out=['tor', -.45]),
  zs('nips_alexnet', ['tor', -.3], w=1640, crop=250, cap='The paper, as published in the NeurIPS proceedings', out=['alex', -.65]),
  Z('zline', w=1240, ls=50, ss=28, at=['alex', -.5], cap='a team from the University of Toronto', items=[dict(label='Alex Krizhevsky', sub='graduate student', at=['alex', -.2]), dict(label='Ilya Sutskever', sub='graduate student', at=['ilya', -.2]), dict(label='Geoffrey Hinton', sub='their professor', at=['hinton', -.2])])], flat=False)
e(4, 'network', [Z('znum', text='a neural network', s=150, cap='their approach', capAt=.3, at=['nn', -.3], sub='software that learns from [[examples]] instead of following rules', subAt=['examples', -.3])], flat=False)
e(4, 'slow', [Z('znum', text='too slow', s=200, cap='training a neural network on a normal processor', capAt=.3, at=['speed', -.3])], flat=False)
e(4, 'gtx', [ph('gtx580_die', 0, 'GeForce GTX 580', 'the chip inside each card · two cards, about $500 each', what='The chip inside a GeForce GTX 580', zoom=[1.04, 1.14], labAt=['gtx', -.3], subAt=['five', -.3])], enter='fade')
e(4, 'bedroom', [zs('chm_bedroom', .1, w=1560, top=84, crop=120, boxes=[((244, 92, 874, 41), ['computer', .3]), ((37, 152, 1138, 41), ['bedroom', -.1])], cap='Computer History Museum, 2025')], flat=False)
e(4, 'train', [Z('znum', cap='images studied', to=1.2, dec=1, unit='M', at=['img', -.3], dur=.8, sub='training time: [[5 to 6 days]]', subAt=['days', -.3], out=['code', -.45]),
  Z('znum', cap='the code is written in', text='[[CUDA]]', s=260, capAt=['code', -.2], at=['cuda', -.2])], flat=False)
e(4, 'result', [Z('zline', w=900, ls=110, ss=30, cap='ImageNet 2012 · images got wrong (lower is better)', at=.2, items=[dict(label='15.3%', sub='the Toronto team', at=['fifteen', -.2]), dict(label='26.2%', sub='the runner-up', at=['runner', -.2])], foot='nearly [[11 points]] ahead', footAt=['eleven', -.2], out=['sport', -1.0]),
  zc('nv_tl_2012', ['sport', -.85], marks=[('alex', ['sport', .1])], w=520, cap="Nvidia's own history page")], flat=False)
e(4, 'after', [Z('zlist', title='leading computer-vision research using neural networks', w=1100, s=60, at=.15, items=[dict(text='Almost none', note='before the paper', at=['none', -.2]), dict(text='Almost all', note='after', at=['all', -.2])])], flat=False)
e(4, 'google', [zc('uoft_head', .1, marks=[('google', ['buys', -.1])], w=1200, cap='University of Toronto, 12 March 2013')], flat=False)
e(4, 'nobel', [zs('chm_bedroom', .1, w=1560, top=500, crop=124, boxes=[((468, 510, 637, 43), ['ilya', 0]), ((37, 572, 240, 41), ['alex', 0]), ((290, 572, 509, 41), ['nobel', 0])], cap='Geoffrey Hinton, quoted by the Computer History Museum')], flat=False)
e(4, 'needs', [Z('zline', w=800, ls=64, ss=30, cap='every lab that wants to copy them needs two things', at=['lab', -.1], items=[dict(label='Nvidia cards', sub='', at=['cards', -.2]), dict(label='CUDA', sub='', at=['cuda', -.2])])], flat=False)
e(4, 'dgx', [ph('sf_night', 0, 'San Francisco, August 2016', 'Huang delivers the first one by hand, to a small office · the skyline, photographed in 2017', what='San Francisco from Treasure Island, April 2017', zoom=[1.03, 1.1], labAt=['aug', -.3], subAt=['aug', 1.6], out=['dgx', -.7]),
  Z('znum', text='DGX-1', s=250, cap='a supercomputer in a box', capAt=['box', -.2], at=['dgx', -.3], sub='[[8]] Nvidia chips inside', subAt=['eight', -.2], out=['price', -.65]),
  Z('znum', cap='list price', pre='$', to=129000, s=250, capAt=['price', -.4], at=['price', -.3], dur=1.0)])
e(4, 'openai', [ph('pioneer', 0, 'OpenAI', 'a young research lab · pictured: the Pioneer Building, its home in its early years (2019)', what='The Pioneer Building, San Francisco, 2019', zoom=[1.02, 1.08], labAt=['openai', -.3], out=['musk', -.85]),
  Z('zwho', photo='p_musk_18', pos='50% 20%', pw=420, ph=520, name='Elon Musk', role='one of its co-founders · there for the photo', note='photographed in 2018', at=['musk', -.65], out=['ilya', -.75]),
  Z('zwho', name='Ilya Sutskever', role='one of the people who will be using it', at=['ilya', -.55], quote='One of the three names on the [[Toronto paper]].', quoteAt=['paper', -.3], qs=52)])
e(4, 'mellanox', [zc('pr_mellanox_head', .15, marks=[('amt', ['bn', -.2])], w=1560, cap='Nvidia newsroom, 11 March 2019', out=['wires', -.75]),
  ph('mellanox', ['wires', -.6], 'Mellanox', 'its networking gear wires thousands of these chips into a single machine', what="Mellanox's building, now Nvidia's", zoom=[1.02, 1.08])])
e(4, 'pieces', [Z('zline', w=1500, ls=46, ss=26, cap='the pieces are in place', at=.15, items=[dict(label='CUDA', sub='2006', at=.5), dict(label='AlexNet', sub='2012', at=.8), dict(label='DGX-1', sub='2016', at=1.1), dict(label='Mellanox', sub='2019', at=1.4), dict(label='the AI boom', sub='still years away', at=['boom', -.2])], foot='first: a very different kind of [[gold rush]]', footAt=['gold', -.5])], flat=False)
