"""Sixth pass (21 Nov 2026, after Gio watched the editorial cut): "we pushed to the other extreme, it's just quotes and words on a screen. The animations
UNIQUE to [the company] weren't bad ... the BAD was all the other AI slop like having 5 other pics at once on the screen, the AI looking buttons."
So Nvidia's own animations are back, each one alone in the frame, with quiet sentence-case labels: the wafer of dies, the pixel grid, the two name
word-plays, the squares of money, the two meshes, the years rolling behind the motto, the dots that spell CUDA, the two cards, the tray of chips,
the neural network, the eight chips in a box, the wired chips, the shelf of cards. Nothing generic comes back: no stamps, no paper tickets, no tiles,
no HUD, no bubbles, no logo cards, no calendar chips. The specs are last night's (h1/old_anim.json, from git bd3dd49), re-placed so each stands alone.
Entries here replace the chapter files' entries for the same scenes (ed5.apply imports this file last)."""
import json, os, copy
from ed5 import *
O = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'old_anim.json')))
def old(key, k, i=0, **over):
    e = copy.deepcopy([x for x in O[key] if x['k'] == k][i]); e.update(over); return e

# ---- chapter 1
e(1, 'bet', [zc('blog_dennys_para', .2, marks=[('friends', .9)], w=1560, cap="Nvidia's own blog, 26 September 2023", out=['bad', -.6]),
  old('1:bet', 'grid', x=330, y=300, at=['bad', -.15]), t('an ordinary chip: one pixel at a time', 770, at=['gfx', -.3], s=44, c='sub')], flat=False)
e(1, 'seventy', [old('1:seventy', 'wafer', x=190, y=190, at=['only', -.2]),
  Z('znum', cap='startups chasing the same idea: around', to=70, s=300, capAt=['only', -.3], at=['seventy', -.5], dur=.9, dx=430, sub='each square: one startup', subAt=['seventy', .6])], flat=False)
e(1, 'forty', [old('1:forty', 'zbricks', x=400, y=450, size=170, at=['forty', -.5], sfx=[]),
  Z('znum', cap='in the bank, to start: about', pre='$', to=40, unit='K', capAt=.15, at=['forty', -.45], dur=.6, dx=260)], flat=False)
e(1, 'primal', [t("Priem's first idea for a name", 170, at=.3, s=36, c='dim', x=178), old('1:primal', 'zprimal', stamp=False, sfx=[('tick', 'pr'), ('tick', 'mal')]),
  t('and no Huang', 640, at=['no', -.1], s=64, c='sub', x=1240)], flat=False)
e(1, 'invidia', [old('1:invidia', 'zinvidia', x=560, sfx=[('whoosh1', 'inv')])], flat=False)
e(1, 'twenty', [t('one square: the $40,000 they started with', 196, at=['twenty', -.4], s=30, c='dim', x=152), old('1:twenty', 'zbricks', x=150, y=250, tag=None),
  Z('znum', cap='raised from investors', pre='$', to=20, unit='M', capAt=.2, at=['twenty', -.45], dur=.8, sub='including [[Sequoia Capital]]', subAt=['seq', -.3], dx=440)], flat=False)
e(1, 'two', [old('1:two', 'wafer', x=190, y=190),
  Z('znum', cap='of those seventy startups, only', text='2', s=330, capAt=.3, at=['two', -.4], sub='will survive', subAt=['two', .6], dx=430),
  t('the green one is Nvidia', 830, at=['this', -.2], s=38, c='green', x=1090, w=600, align='center')], flat=False)

# ---- chapter 2
e(2, 'quads', [ph('nv1_die', 0, 'The NV1', 'one fatal technical choice', what='The NV1 chip itself', fit='contain', zoom=[1.0, 1.08], b=1.2, sat=1.15, vig=.3, labAt=.3, subAt=['fatal', -.4], out=['four', -.75]),
  old('2:quads', 'mesh3d', items=[dict(kind='sphere', wire='four', quads=True, pos=[-5.2, .5, 0], scale=.8), dict(kind='sphere', wire='tri', pos=[5.2, .5, 0], scale=.8, c='text')]),
  t('four-sided surfaces', 836, at=['four', .3], s=48, x=270, w=560, align='center'), t('the NV1', 900, at=['four', .5], s=34, c='sub', x=270, w=560, align='center'),
  t('triangles', 836, at=['tri', .2], s=48, x=1090, w=560, align='center'), t('everyone else', 900, at=['tri', .4], s=34, c='sub', x=1090, w=560, align='center')])
e(2, 'motto', [old('2:motto', 'zyears', x=415, y=540, s=380),
  Z('zwords', top='the company survives · for the next three decades Huang repeats one line', text='“Our company is [[thirty days]] from going out of business.”', s=84, w=1320, at=['survives', -.2], textAt=['line', -.3], by='Jensen Huang', byAt=['line', 2.6], dy=-170)], flat=False)
e(2, 'ati', [old('2:ati', 'wafer', x=190, y=190), t('of about seventy startups', 300, at=.3, s=38, c='sub', x=1020), t('two are left standing', 356, at=['two', -.3], s=62, x=1020),
  t('Nvidia', 510, at=['nv', -.25], s=104, wt=750, c='green', x=1020), t('ATI', 640, at=['ati', -.25], s=104, wt=750, x=1020)], flat=False)

# ---- chapter 3
e(3, 'frame', [ph('nv1_die', 0, 'A graphics chip', 'pictured: the NV1, 1995, under the microscope', what='The NV1 chip itself', fit='contain', zoom=[1.0, 1.09], b=1.2, sat=1.15, vig=.3, labAt=['chip', -.3], out=['frame', .7]),
  old('3:frame', 'grid', x=450, y=130, at=['millions', -.6]), t('one frame of this video: [[2,073,600]] pixels', 760, at=['millions', -.3], s=52), t('a graphics chip works them out at the same time', 846, at=['same', -.3], s=38, c='sub')])
e(3, 'cooks', [t('GPU', 110, at=.1, s=160, wt=800, c='green'), t('a kitchen with thousands of line cooks', 306, at=['cooks', -.3], s=40, c='sub'),
  old('3:cooks', 'grid', 0, x=204, y=430), old('3:cooks', 'grid', 1, x=204, y=430),
  t('each one flips a burger', 810, at=['flip', -.3], s=46), t('all at once', 880, at=['once', -.2], s=46, c='green')], flat=False)
e(3, 'cuda', [Z('zdate', text='2006', s=220, at=['y06', -.2], out=['soft', -.2]),
  old('3:cuda', 'zdots', x=288, y=290, size=44, gap=12, at=['cuda', -.35], sfx=[]), t('a piece of software, released by Nvidia in 2006', 760, at=['cuda', .5], s=40, c='sub')], flat=False)
e(3, 'cards', [old('3:cards', 'card3d', pos=[0, .9, 0], scale=.66), t('CUDA, built into every gaming card', 770, at=['gaming', -.3], s=54), t('each one now costs more to produce', 852, at=['exp', -.3], s=38, c='sub')], flat=False)
e(3, 'charge', [zc('k8_jul08', ['jul', -.3], marks=[('failing', ['fail', -.1]), ('charge', ['fail', 1.5])], w=1680, cap='Nvidia filing with the SEC, 2 July 2008', out=['two', -.8]),
  old('3:charge', 'zchips', x=170, y=440, at=['two', -.6], fail=['two', -.1], sfx=[]),
  Z('znum', cap='a charge of about', pre='$', to=200, unit='M', s=240, capAt=['two', -.6], at=['two', -.35], dur=1.0, sub='from a range of $150 million to $200 million', dx=385)], flat=False, note='The tray of chips is an illustration, not a count.')

# ---- chapter 4
e(4, 'network', [old('4:network', 'net', x=500, y=280, w=680, h=520), t('a neural network', 420, at=['nn', -.3], s=60, wt=700, x=1290), t('learns from examples', 512, at=['examples', -.3], s=46, c='green', x=1290),
  t('instead of following rules', 578, at=['rules', -.3], s=38, c='sub', x=1290)], flat=False)
e(4, 'dgx', [ph('sf_night', 0, 'San Francisco, August 2016', 'Huang delivers the first one by hand, to a small office · the skyline, photographed in 2017', what='San Francisco from Treasure Island, April 2017', zoom=[1.03, 1.1], labAt=['aug', -.3], subAt=['aug', 1.6], out=['dgx', -.7]),
  t('DGX-1', 100, at=['dgx', -.3], s=150, wt=800, out=['price', -.65]), t('a supercomputer in a box', 280, at=['box', -.2], s=42, c='sub', out=['price', -.65]),
  old('4:dgx', 'chip3d', pos=[0, 0, 3], scale=.7, boxAt=['box', -.3], out=['price', -.65]), t('[[8]] Nvidia chips inside', 930, at=['eight', .3], s=44, out=['price', -.65]),
  Z('znum', cap='list price', pre='$', to=129000, s=250, capAt=['price', -.4], at=['price', -.3], dur=1.0)])
e(4, 'mellanox', [zc('pr_mellanox_head', .15, marks=[('amt', ['bn', -.2])], w=1560, cap='Nvidia newsroom, 11 March 2019', out=['wires', -.75]),
  old('4:mellanox', 'zwire', x=519, y=380, at=['wires', -.5], wire=['wires', .1], tab=None, sfx=[('whoosh1', ['wires', .1])]),
  t('thousands of chips, wired into one machine', 716, at=['wires', 1.5], s=28, c='sub')], flat=False, fit=1.5)

# ---- chapter 5
e(5, 'mining', [ph('mining', 0, 'Mining cryptocurrency', 'a home mining rig, built from gaming cards', what='A home crypto-mining rig', zoom=[1.03, 1.1], labAt=['mine', -.2], subAt=['mine', .5], out=['climb', -.7]),
  old('5:mining', 'zshelf', x=605, y=180, at=['climb', -.4], sold=False, sfx=[('ticks', ['buy', .3], 8, .25)]), t("miners buy up Nvidia's gaming cards", 800, at=['buy', -.2], s=44, c='sub')], enter='fade')

# ---- chapter 10: the export limit as a line that drops, and the chips as bars that fit under it or do not
e(10, 'limit', [t('the chips Nvidia may sell to China', 212, at=.25, s=34, c='sub'),
  old('10:limit', 'limit', x=510, y=330, w=900, h=470, chips=[dict(name='top chips', v=.82, at=.5, sub='2022'), dict(name='A800', v=.56, at='a800', sub='slower, built for China'), dict(name='H20', v=.27, at='h20', sub='slower again')])],
  flat=False, fit=[1.25, 0, -20], note='Bar heights illustrate the idea; they are not measured performance.')
