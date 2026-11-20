"""Chapter 2, The Island, in the editorial kinds."""
from ed5 import *
NOH = 'NASA oral history, 15 January 2013'
e(2, 'omelek', [], map=KEEP)
e(2, 'boat', [zc('koe_boat', .2, marks=[('boat', ['boat', -.2])], w=1700, cap=NOH)], flat=False)
e(2, 'late', [Z('znum', cap='more than', text='2 [[years]]', s=250, at=['two', -.35], sub="behind Musk's own schedule", subAt=['sched', -.4])], flat=False)
e(2, 'flight1', [Z('zdate', top='Falcon 1, flight one', text='March [[24]] 2006', at=.15, out=['sec', .3]),
  zc('sp_f1b', ['fire', -.6], w=1380, cap='Space.com, 2006', out=['falls', -.5]), zc('sp_f1a', ['falls', -.35], w=1380, cap='Space.com, March 2006')], flat=False)
e(2, 'heart', [zc('koe_heart', .15, marks=[('heart', ['heart', -.25])], w=1700, cap='Hans Koenigsmann, ' + NOH)], flat=False)
e(2, 'flight2', [ph('limb_sunrise', 0, 'Falcon 1, flight two', 'March 2007 · 180 miles up, short of orbit', what='An orbital sunrise from the Space Station, 2020', zoom=[1.02, 1.12], labAt=['climbs', -.3], out=['shut', .7]),
  zc('sp_f2', ['shut', .8], w=1380, cap='Space.com, March 2007')])
e(2, 'sight', [zc('koe_sight', .15, marks=[('sight', ['sight', -.25])], w=1700, cap='Hans Koenigsmann, ' + NOH)], flat=False)
e(2, 'y2008', [Z('zdate', text='2008', s=260, at=['y', -.35])], flat=False)
e(2, 'tesla', [Z('znum', cap='Tesla, his other company, is burning about', pre='$', to=4, unit='M', dur=.8, at=['burn', -.2], sub='a month · with a global financial crisis on its way', subAt=['crisis', -.4])], flat=False)
e(2, 'worst', [zc('cbs_head', .15, marks=[('worst', ['worst', -.2])], w=1400, cap='CBS News, 60 Minutes, 30 March 2014')], flat=False)
e(2, 'flight3', [Z('zdate', top='Falcon 1, flight three', text='August [[2]] 2008', at=.15, out=['job', -.45]),
  Z('zline', at=['job', -.35], w=1280, ss=28, items=[dict(label='1', sub='the first stage does its job', at=['job', -.2]), dict(label='2', sub='engine shutdown', at=['cut', -.2]), dict(label='3', sub='the stages separate', at=['letgo', -.2]),
    dict(label='4', sub='the first stage drifts back up', at=['drift', -.2], badAt=['hits', 0], bad='and hits the second')])], flat=False)
e(2, 'three', [zc('sp_f3', .1, w=1380, cap='Space.com, August 2008')], flat=False)
e(2, 'memo', [zc('ut_never', .2, w=1400, cap='Universe Today, 3 August 2008', out=['never', -.9]), zc('ut_never_q', ['never', -.75], marks=[('never', ['never', -.15])], w=1500, crop=250, cap='Universe Today, 3 August 2008')], flat=False)
e(2, 'money', [Z('zwords', top='from the same message to the company', text='“recently accepted a [[significant investment]]”', s=80, at=.3, textAt=['inv', -.5], by='Elon Musk, statement to SpaceX staff, 2 August 2008', byAt=['inv', .6], out=['luke', -.55]),
  Z('zwho', name='Luke Nosek', role='co-founder of Founders Fund · an old colleague from PayPal', quote='joins the board, [[July 2008]]', qs=44, at=['luke', -.4], quoteAt=['board', -.3])], flat=False)
e(2, 'kaput2', [zc('cbs_kaput', .2, marks=[('three', ['three', -.2]), ('kaput', ['kaput', -.5])], w=1400, cap='CBS News, 60 Minutes, 2014')], flat=False)
