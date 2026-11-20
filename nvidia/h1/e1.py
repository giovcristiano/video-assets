"""Chapter 1, The Booth: the scenes after the Denny's job, in the editorial kinds."""
from ed5 import *
e(1, 'school', [Z('zlist', title='Jensen Huang, as a student', w=1100, s=48, at=.15, items=[dict(text='skips two grades', at=['skips', .3]), dict(text='finishes high school at 16', at=['hs', -.2]), dict(text='electrical engineering, Oregon State University', at=['osu', -.2])])], flat=False)
e(1, 'lori', [Z('zwho', photo='p_lori', pos='50% 25%', pw=440, ph=520, name='Lori', role='his lab partner at Oregon State', quote='they marry in [[1985]]', qs=46, at=['lori', -.6], quoteAt=['marry', -.2])], flat=False)
e(1, 'resume', [Z('zlist', title='before Nvidia', w=1000, s=50, at=.3, items=[dict(text='AMD', note='chip designer', at=['amd', -.2]), dict(text='LSI Logic', note='director', at=['lsi', -.2]), dict(text="Stanford: a master's degree", note='classes at night', at=['stan', -.2])])], flat=False)
e(1, 'booth', [Z('zdate', text='late [[1992]]', sub="a booth at a Denny's in East San Jose", at=['late', -.1], subAt=['booth', -.3], out=['sun', -1.9]),
  zc('blog_dennys_head', ['sun', -1.8], marks=[('dennys', ['sun', -1.1])], w=1400, cap="Nvidia's own blog, 26 September 2023", out=['sun', .5]),
  Z('zpair', at=['sun', .7], items=[dict(photo='p_malachowsky', name='Chris Malachowsky', role='engineer, Sun Microsystems', at=['cm', -.4]), dict(photo='p_priem', name='Curtis Priem', role='engineer, Sun Microsystems', at=['cp', -.4])])], flat=False)
e(1, 'bet', [zc('blog_dennys_para', .2, marks=[('friends', .9), ('gfx', ['gfx', -.3])], w=1560, cap="Nvidia's own blog, 26 September 2023")], flat=False)
e(1, 'games', [Z('zwords', top='the thing that will force chips to change', text='Video games', s=140, wt=700, at=['games', -.9], textAt=['games', -.3], out=['hard', -.4]),
  Z('zlist', title='video games', w=1000, s=50, at=['hard', -.25], items=[dict(text='brutally hard to compute', at=['hard', -.1]), dict(text='bought by the million', at=['million', -.3]), dict(text='“a killer app”', note='the founders', at=['killer', -.5])])], flat=False)
e(1, 'seventy', [Z('znum', cap='startups chasing the same idea: around', to=70, s=320, capAt=['only', -.3], at=['seventy', -.5], dur=.9)], flat=False)
e(1, 'inc', [Z('zdate', text='April [[5]] 1993', sub='Huang signs the incorporation papers', at=['apr', -.1], subAt=['signs', -.3], out=['thirty', -.75]),
  zc('nv_tl_1993', ['thirty', -.6], marks=[('date', ['thirty', 0]), ('founders', ['ceo', -.2])], w=700, cap="Nvidia's own history page")], flat=False)
e(1, 'forty', [Z('znum', cap='in the bank, to start: about', pre='$', to=40, unit='K', capAt=.15, at=['forty', -.45], dur=.6)], flat=False)
e(1, 'primal', [Z('zwords', top="Priem's first idea for a name", text='Primal Graphics', s=130, wt=700, at=.3, textAt=['primal', -.5], by='Pri-em + Mal-achowsky · and no Huang', byAt=['pr', -.2])], flat=False)
e(1, 'invidia', [ph('nv_sign', 0, 'Nvidia', 'from invidia, the Latin word for envy', what="The sign at Nvidia's headquarters today, Santa Clara", pos='50% 30%', zoom=[1.1, 1.03], lx=1330, ly=150, labAt=['settle', .2], subAt=['inv', -.3])], enter='fade')
e(1, 'twenty', [Z('znum', cap='raised from investors', pre='$', to=20, unit='M', capAt=.2, at=['twenty', -.45], dur=.8, sub='including [[Sequoia Capital]]', subAt=['seq', -.3])], flat=False)
e(1, 'two', [Z('znum', cap='of those seventy startups, only', text='2', s=330, capAt=.3, at=['two', -.4], sub='will survive', subAt=['two', .6])], flat=False)
