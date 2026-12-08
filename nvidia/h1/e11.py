"""Chapter 11 and the outro, in the editorial kinds. Confirmed and reported are kept apart on screen, as in the narration."""
from ed5 import *
PR = 'Nvidia press release, 12 November 2026'
e(11, 'sunday', [Z('zdate', top='Sunday', text='November [[8]] 2026', sub="Jensen Huang sends an email to Nvidia's employees", at=['sun', -.5], subAt=['email', -.7])], flat=False)
e(11, 'email', [Z('zline', w=1320, ls=50, ss=28, cap="his email to Nvidia's employees · paraphrased", at=.2, items=[dict(label='He admits it', sub='unfaithful to his wife', at=['admit', -.3]), dict(label='He apologises', sub='to his family, and to them', at=['apol', -.3]), dict(label='Full responsibility', sub='he says he takes it', at=['resp', -.3])], out=['q', -1.3]),
  Z('zwho', photo='jensen2', pos='50% 18%', pw=420, ph=520, top='one line reads', name='Jensen Huang', role='in the email', note='photographed in April 2026', at=['q', -1.1], quote='“There is no excuse for what I did.”', quoteAt=['q', -.2], qs=58, tw=820)], flat=False)
e(11, 'board', [ph('nv_sign', 0, what="The sign at Nvidia's headquarters, Santa Clara", pos='50% 20%', zoom=[1.05, 1.16], b=.45, sat=.7, vig=.8),
  Z('zlist', title='the board · the same day', w=1320, s=48, at=.3, veil=.35, items=[dict(text='Says it has confidence in him', at=['conf', -.3]), dict(text='Opens an independent investigation, with outside lawyers', at=['inv', -.3]), dict(text='Huang says he supports it', at=['supp', -.3]),
  dict(text='No reason to believe national security was compromised', at=['sec', -.5])])], enter='fade')
e(11, 'tuesday', [Z('zdate', top='Tuesday', text='November [[10]] 2026', at=.15, out=['att', -1.2]),
  Z('zlist', title='the independent directors bring in', w=1100, s=54, at=['att', -1.0], items=[dict(text='A former acting U.S. Attorney', note='from New York', at=['att', -.3]), dict(text='Wachtell Lipton', note='the law firm', at=['firm', -.3])])], flat=False)
e(11, 'wed', [Z('zdate', top='Wednesday', text='November [[11]] 2026', at=['wed', -.5], out=['nyt', -.25]),
  Z('zwords', top='The New York Times reports', text='a relationship with a [[senior Nvidia executive]] who reported to him', s=66, w=1300, at=['nyt', -.1], textAt=['nyt', 1.3], out=['reuters', -.5]),
  Z('zwords', top='Reuters reports', text='the board is meeting to consider [[removing him]]', s=72, w=1300, at=['reuters', -.3], textAt=['reuters', 1.0])], flat=False)
e(11, 'resigns', [zs('k8_item', .15, w=1780, crop=160, boxes=[((928, 102, 479, 26), ['accepts', -.2])], cap='Form 8-K, Item 5.02 · filed with the U.S. Securities and Exchange Commission', out=['pres', -.6]),
  Z('zline', w=1240, ls=56, ss=28, cap='Jensen Huang · that night', at=['pres', -.45], items=[dict(label='President', sub='', at=['pres', -.2], badAt=['all', -.1], bad='resigned'), dict(label='Chief Executive', sub='', at=['ceo', -.2], badAt=['all', 0], bad='resigned'), dict(label='Director', sub='', at=['dir', -.2], badAt=['all', .1], bad='resigned')],
    foot='all of it, [[effective immediately]]', footAt=['all', -.1])], flat=False)
e(11, 'kress', [zs('pr_ceo', .15, w=1560, crop=212, boxes=[((106, 127, 1004, 28), ['kress', -.2])], cap=PR, out=['chair', -1.5]),
  Z('zline', w=900, ls=62, ss=28, cap='for the first time in its history, Nvidia names a chairman of the board', at=['chair', -1.3], items=[dict(label='Colette Kress', sub='interim chief executive · finance chief since 2013', at=['chair', -1.1]), dict(label='Harvey Jones', sub='chairman of the board · a director since 1993', at=['jones', -.2])])], flat=False)
e(11, 'stock', [Z('zline', w=900, ls=120, ss=28, cap='the stock', at=.3, items=[dict(label='$173', sub='the close, Wednesday 11 November', at=['closed', -.3]), dict(label='$151', sub='the open, Thursday 12 November', at=['opens', -.3])], foot='the board hires a search firm to find the next chief executive', footAt=['search', -.3])], flat=False)
e(11, 'earnings', [Z('zdate', top='earnings day', text='November [[17]] 2026', at=['tue', -.5], out=['rev', -1.6]),
  zs('q3_table', ['rev', -1.4], w=1560, crop=325, boxes=[((25, 136, 641, 25), ['rev', -.1]), ((1039, 136, 62, 25), ['double', -.1]), ((25, 263, 641, 25), ['profit', -.1])], cap='Nvidia results · published 17 November 2026 (in billions of dollars)')], flat=False)
e(11, 'forecast', [Z('znum', cap='the forecast for the next quarter', pre='$', to=130, unit='B', capAt=.3, at=['next', -.35], dur=1.0, sub="assuming no AI chip sales to China's data centres at all", subAt=['nochina', -.3], out=['vera', -.75]),
  zs('q3_head', ['vera', -.55], w=1560, crop=222, boxes=[((107, 186, 1042, 25), ['vera', -.1])], cap='The same results release', out=['kress', -.3]),
  Z('zwords', text='“From a business perspective, it’s [[business as usual]].”', s=78, w=1300, at=['kress', -.1], textAt=['usual', -2.0], by='Colette Kress, interim chief executive, to analysts', byAt=['kress', 0])], flat=False)
e(11, 'jones', [Z('zwords', top='Harvey Jones, the new chairman, tells analysts · paraphrased', text='Huang [[resigned voluntarily]], after the disclosure of personal behaviour that broke the company’s code of conduct', s=60, w=1320, at=.2, textAt=['vol', -1.0], out=['not', -1.7]),
  zs('yahoo_live', ['not', -1.5], w=1300, boxes=[((28, 253, 1144, 64), ['not', -.2]), ((29, 327, 434, 64), ['not', .5])], cap='Yahoo Finance, 17 November 2026')], flat=False)
e(11, 'open', [Z('zwords', top='Jensen Huang says · paraphrased', text='he would be open to coming back, if the board decided it was in shareholders’ interest', s=62, w=1300, at=['open', -.6], textAt=['open', -.3], out=['asked', -1.0]),
  Z('zwords', top='has anyone asked?', text='[[Nobody]], he says.', s=130, at=['asked', -.8], textAt=['asked', -.2])], flat=False)
e(11, 'petition', [Z('znum', cap='a petition to bring him back · signatures', to=178000, capAt=.2, at=['sig', -.35], dur=1.3, out=['pres', -.45]),
  Z('zwords', top='the President of the United States says', text='he certainly [[wouldn’t mind]]', s=104, at=['pres', -.25], textAt=['mind', -.3], out=['cook', -1.7]),
  Z('zwords', top='and, in a separate post, floats a replacement', text='Tim Cook', s=150, at=['cook', -1.5], textAt=['cook', -.2])], flat=False)
e(11, 'house', [ph('capitol_dusk', 0, 'Three committees of the House', 'Huang agrees to answer their questions behind closed doors', what='The U.S. Capitol', zoom=[1.03, 1.1], labAt=['three', -.3], subAt=['three', 2.4], out=['dec', -2.2]),
  zc('house_head', ['dec', -2.0], marks=[('agree', ['dec', -1.5])], w=1300, cap='House Foreign Affairs Committee, 17 November 2026', out=['dec', -.35]),
  Z('zline', w=900, ls=68, ss=30, cap='behind closed doors', at=['dec', -.2], items=[dict(label='1 December', sub='Jensen Huang', at=['dec', -.1]), dict(label='2 December', sub="Nvidia's top lawyer", at=['law', -.1])], out=['q', -2.2]),
  zc('house_quote', ['q', -2.0], marks=[('breach', ['q', -.1])], w=1560, cap="The committees' statement, 17 November 2026", out=['senate', -.6]),
  ph('capitol', ['senate', -.45], 'The Senate Banking Committee', 'its chairman wants Huang to testify as well', what='The U.S. Capitol', zoom=[1.08, 1.02], labAt=['senate', -.1])])
e(11, 'probes', [Z('zlist', title='reported · not confirmed by the company', w=1400, s=46, at=.15, items=[dict(text='The Wall Street Journal: the SEC is looking into the company', at=.3), dict(text='Fortune: a Justice Department investigation into Megaspeed', at=['fortune', -.2]),
  dict(text='Megaspeed: it has done nothing wrong; the executive left in August 2025', at=['mega', -.2])])], flat=False)
e(11, 'value', [Z('znum', cap='market value gone since the resignation: about', pre='−$', to=410, unit='B', capAt=.3, at=['gone', -.35], dur=1.2)], flat=False)
e(11, 'known', [Z('zlist', title='confirmed · as of 17 November 2026', w=1460, s=50, at=['known', -.3], items=[dict(text='He admitted an affair', note='his own email', at=['aff', -.2]), dict(text='He resigned', note='company filing', at=['res', -.2]),
  dict(text='The board is investigating', note='board statement', at=['inv', -.2]), dict(text='It says it has no reason to believe national security was compromised', at=['inv', 1.9])], out=['rep', -.7]),
  Z('zwords', top='reported, but not confirmed by the company', text='almost [[everything else]]', s=120, at=['rep', -.45], textAt=['rep', 2.3], out=['noev', -.6]),
  Z('zline', w=960, ls=80, ss=30, at=['noev', -.4], items=[dict(label='No evidence', sub='made public that a single secret changed hands', at=['noev', -.2]), dict(label='No charges', sub='no one has been charged', at=['nochg', -.2])])], flat=False)
e(11, 'business', [zs('q3_head', .15, w=1560, crop=222, boxes=[((107, 86, 565, 25), ['best', -.1])], cap='Nvidia results · 17 November 2026')], flat=False)
e(11, 'thirty', [Z('znum', text='30 [[days]]', s=260, cap='for thirty-three years, he told his employees Nvidia was', capAt=.2, at=['thirty', -.35], sub='from the end · he was [[wrong]] about the company', subAt=['wrong', -.3])], flat=False)
e(11, 'thirteen', [Z('znum', cap='from the first report in The New York Times to his resignation', text='13 [[days]]', s=280, capAt=['first', -.2], at=['took', -.35], out=['same', -.6]),
  ph('nv_hq', ['same', -.45], 'Nobody knows yet.', what="Nvidia's headquarters, Santa Clara", b=.72, zoom=[1.02, 1.1], labAt=['nobody', -.2])])
e(11, 'outro', [t('Tycoon Media', 360, at=.4, s=120, wt=750), t('subscribe for the next one', 560, at=['sub', -.2], s=50, c='sub'), t('which company should it be?', 640, at=['next', -1.0], s=50, c='sub')], flat=True)
