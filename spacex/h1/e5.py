"""Chapter 5, The Monopoly, in the editorial kinds."""
from ed5 import *
NOH = 'NASA oral history, 15 January 2013'; SXC = 'spacex.com, November 2026'; S1 = "SpaceX's own prospectus, May 2026"
e(5, 'one', [ph('atlas5', 0, 'Military launches', 'a business with exactly one supplier', what="An Atlas V, United Launch Alliance's workhorse, Cape Canaveral, 2014", zoom=[1.03, 1.12], labAt=['mil', -.6], subAt=['one', -.4])], enter='fade')
e(5, 'ula', [ph('d4h_pad', 0, 'United Launch Alliance', 'a joint venture of Boeing and Lockheed Martin', what="A Delta IV Heavy, the Alliance's biggest rocket, 2014", zoom=[1.1, 1.02], labAt=['ula', -.3], subAt=['jv', -.2])])
e(5, 'cores', [ph('delta_core', 0, '36 rocket cores, one deal', 'nobody else is invited to bid', year='2013', yearAt=.3, what='A Delta IV rocket core, Cape Canaveral, 2017', zoom=[1.03, 1.12], labAt=['n', -.3], subAt=['bid', -.5])])
e(5, 'four', [Z('znum', cap="what those launches cost, by Musk's count", text='4[[×]]', s=300, capAt=.3, at=['four', -.35], sub='what SpaceX says it would charge')], note="The comparison is Musk's.", flat=False)
e(5, 'inhouse', [page('sx_falcon9', 0, SXC, zoom=[1.0, 1.07], vig=.4, out=['again', -.3]), zc('koe_parts', ['again', -.2], marks=[('parts', ['build', -.2])], w=1700, cap='Hans Koenigsmann, ' + NOH)], enter='fade')
e(5, 'cars', [ph('crs1_liftoff', 0, 'Borrowed methods', 'from industries that already build things cheaply', what='A Falcon 9 rolls out at Cape Canaveral, October 2012', zoom=[1.03, 1.12], labAt=['borrow', -.3], subAt=['cheap', -.6]),
  zc('koe_cars', ['cars', -.9], marks=[('cars', ['cars', -.2]), ('cells', ['cell', -.2])], w=1700, veil=.66, cap='Hans Koenigsmann, ' + NOH)])
e(5, 'sues', [Z('zdate', text='April [[2014]]', at=['apr', -.3], out=['sues', -.6]), zc('sp_suit', ['sues', -.45], w=1400, cap='Space.com, April 2014')], flat=False)
e(5, 'settle', [zc('spol_drop', .3, marks=[('drop', ['drops', -.2])], w=1500, cap='SpacePolicyOnline, 23 January 2015', out=['open', -.75]),
  Z('zlist', title='the settlement, January 2015', w=1180, s=44, at=['open', -.6], items=[dict(text='SpaceX drops its claims', at=['open', -.5]), dict(text='more launches are opened to competition', at=['open', 0]),
    dict(text='the Air Force works with SpaceX on certifying its rocket', at=['cert', -1.6])])], flat=False)
e(5, 'google', [ph('dscovr', 0, what='A Falcon 9 climbs out of Cape Canaveral, 11 February 2015', b=.4, vig=.8, zoom=[1.03, 1.1]),
  Z('znum', cap='that same week, a new investment', pre='$', to=1, unit='B', capAt=.3, at=['bn', -.3], dur=.8, sub='from Google and Fidelity, for just under 10% of the company', subAt=['goo', -.3])])
e(5, 'ten', [Z('znum', cap='six years after fighting for survival, worth more than', pre='$', to=10, unit='B', capAt=.3, at=['worth', .5], dur=.9)], flat=False)
e(5, 'eleven', [ph('fh_stp2', 0, '11 of 12 missions', "in the Pentagon's main launch programme", year='2025', yearAt=['y', -.3], what='A Falcon Heavy climbs out on a Defense Department mission, 25 June 2019', pos='96% 50%', zoom=[1.02, 1.1], labAt=['n', -.3], subAt=['pent', -.4])], enter='fade')
e(5, 'nssl', [ph('f9_vandy', 0, 'National-security launches', what='A Falcon 9 at Vandenberg, California, November 2021', pos='50% 35%', zoom=[1.02, 1.1], labAt=.3),
  zc('s1_nssl', ['amt', -.8], marks=[('amt', ['amt', -.2]), ('to', ['to', -.2])], w=1640, veil=.66, cap=S1)])
e(5, 'incumbent', [ph('fh_psyche', 0, '2014 → 2025', 'the newcomer that sued its way in is now the incumbent', what='Falcon Heavy, October 2023', zoom=[1.03, 1.1], labAt=.3, subAt=['inc', -.6])], enter='fade')
e(5, 'after', [Z('zdate', top='back in', text='2015', s=240, at=.2, out=['happens', -.6]), page('sx_f9_d', ['happens', -.5], SXC + ': a Falcon 9 in flight', zoom=[1.0, 1.06], vig=.45)])
