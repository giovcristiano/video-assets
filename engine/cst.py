"""The Economics of Owning a Costco (NomicsTube, film 12, key cst): the scene list on the house library.
Every figure sits on something from a warehouse club (cst_draw.py, cst_draw2.py): the food-court menu board, the
hanging shelf price signs, the till receipt, the membership card, the door scanner, steel racking, the warehouse in
section, a pallet against a calendar and an invoice, the chicken in its bag, the fuel pump, the own-brand shelf, the
staff badge and the pay slip, warehouses on their land, cartons with shipping labels, the dividend cheque.
No squares, no bare number cards, no source credits under figures.
usage: cst.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos | report"""
import sys, json
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
from house import *
Hs.setup('/tmp/nteco/cst/vo/marks.json', accent='#E0393E', accent_text='#FF7B6E', on_accent='#FFF7EE', photo_prefix='co_')
from cst_draw import *
from cst_draw2 import *
import cst_draw as D

DUR = Hs.DUR
TITLE = 'The economics of owning a Costco'
AL = json.load(open('/tmp/nteco/cst/vo/align.json'))
SFX = D.SFX
PHOTOS = []

usd = lambda v: f'${int(round(v)):,}'
usd2 = lambda v: f'${v:,.2f}'
fI = lambda v: f'{int(round(v)):,}'
fB0 = lambda v: f'${v:.0f}B'
fB1 = lambda v: f'${v:.1f}B'
fM = lambda v: f'${v:.0f}M'
fMn = lambda v: f'{v:.0f}M'
pct0 = lambda v: f'{v:.0f}%'
pct1 = lambda v: f'{v:.1f}%'
const = lambda s: (lambda v: s)


def Wd(k, needle, d=0.0):
    """estimated time a phrase starts inside line k (by its place in the sentence)"""
    for i, s in enumerate(AL[k]['sent']):
        j = s['text'].find(needle)
        if j >= 0:
            t0, t1 = Hs.MK[k]['sent'][i], Hs.MK[k]['send'][i]
            return t0 + (t1 - t0) * j / max(1, len(s['text'])) + d
    raise KeyError((k, needle))


def T_(k, d):
    return C(k, d) if isinstance(k, str) else k


SLOT = {}            # slot -> (photo name, place label or None, zoom or None, focus or None): filled in below


def _missing(slot):
    def fn(c, t):
        stage(c, t)
        text(c, 'PHOTO ' + slot, W / 2, 560, F6, 60, CREAM, 'c', 0.4)
    fn.__name__ = 'PH:?' + slot
    return fn


def P_(slot, k0, k1, caps=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, z=None, f0=None, f1=None):
    """a photograph from just before line k0 to just before line k1 (or between two times)"""
    t0, t1 = T_(k0, d0), T_(k1, d1)
    if slot not in SLOT:
        add(t0, _missing(slot), xf)
        return
    name, place, z_, f_ = (tuple(SLOT[slot]) + (None, None, None))[:4]
    z, f0 = z or z_ or (1.03, 1.09), f0 or f_ or (0.5, 0.5)
    assert name not in PHOTOS, ('photo used twice', name)
    PHOTOS.append(name)
    if caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.7)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def CP(k0, k1, pre, key, post='', a=0.2, b=-0.3):
    """one caption between two lines (or times)"""
    return (T_(k0, a), T_(k1, b), pre, key, post)


def A_(k, fn, d=-0.25, xf=0.3):
    """a drawing, starting just before line k (or at a time)"""
    add(T_(k, d), fn, xf)
    return fn


def Q_(k, lines, key_line, key, who, role, t_mark, size=86, t_attr=None, d=-0.25):
    t0 = T_(k, d)
    D.cue('paper', t0 + 0.2); D.cue('marker', t_mark); D.cue('soft', t_attr or t0 + 1.2, 67)
    add(t0, quote_scene(lines, key_line, key, who, role, t0 + 0.2, t_mark, t_attr or t0 + 1.2, size=size), 0.3)


# SLOTS_BEGIN
SLOT.update({
    'a_open': ('a01', None, None, (0.42, 0.55)), 'a03': ('a05', 'Queens, New York', (1.18, 1.26), (0.8, 0.3)), 'a06': ('d03', 'South San Francisco, California'),
    'a07': ('v05', 'Xizhi, Taiwan', None, (0.5, 0.4)), 'a08': ('c03', None, None, (0.45, 0.45)), 'title': ('b10', None, None, (0.5, 0.5)),
    'b01': ('b04',), 'b02': ('d12', 'New Orleans, Louisiana'), 'b05a': ('b05', 'Neihu, Taipei, Taiwan'), 'b06': ('d01', 'South San Francisco, California'),
    'b07': ('g01', 'Neihu, Taipei, Taiwan'), 'b07b': ('v01', 'Plainfield, Illinois', None, (0.35, 0.5)), 'b11': ('a07',),
    'c01': ('c01',), 'c03': ('c02', 'Neihu, Taipei, Taiwan'), 'c03a': ('i06', 'Perth, Australia'), 'c06a': ('i03', 'Ajax, Ontario, Canada'), 'c07': ('d08',),
    'c07b': ('h06', 'Sangbong, Seoul, Korea', None, (0.6, 0.4)), 'c08': ('c04', 'Neihu, Taipei, Taiwan'), 'c10': ('b06', None, None, (0.5, 0.6)), 'c10a': ('c06', 'Kaohsiung, Taiwan', None, (0.5, 0.55)),
    'c11': ('v06', 'Surrey, British Columbia, Canada'), 'c13': ('h11', 'Minnesota'),
    'd01': ('d02', 'North Taichung, Taiwan'), 'd04': ('d11', 'Kanazawa, Japan', None, (0.65, 0.5)), 'd05': ('d04', 'North Taichung, Taiwan'),
    'd07a': ('d06', 'Sun Prairie, Wisconsin'), 'd08': ('d09', 'North Taichung, Taiwan'), 'd12': ('d05', 'Perth, Australia', (1.25, 1.32), (0.72, 0.4)),
    'e01': ('a03',), 'e02b': ('a02',), 'e02c': ('h02', 'Issaquah, Washington'), 'e04': ('e02', None, None, (0.55, 0.55)), 'e06': ('e11', 'Fremont, Nebraska'),
    'e08': ('e06', 'New Orleans, Louisiana'), 'e09': ('h04', 'Kitakyushu, Japan'),
    'f01': ('f01',), 'f02': ('f02', 'Korea'), 'f05a': ('f04',), 'f06': ('g03', None, None, (0.5, 0.55)),
    'g01': ('h10', 'Thorncliffe Park, Toronto, Canada'), 'g05': ('h05', 'Kadoma, Osaka, Japan'), 'g08': ('a04', None, (1.12, 1.18), (0.6, 0.6)),
    'h01': ('i02', 'Ocean Township, New Jersey'), 'h03': ('h12', 'Naples, Florida'), 'h04': ('h03', 'San Diego, California', None, (0.65, 0.4)),
    'h05': ('h08', 'Hunslet, Leeds, UK'), 'h06': ('c07',), 'h08': ('h01', 'Issaquah, Washington'),
    'i01': ('i04', 'Tallahassee, Florida'), 'i04': ('i05', 'Southall, London, UK'), 'i05': ('i01', 'New York'), 'i07': ('h09', 'Xalapa, Mexico'),
    'i08': ('e04', 'Washington state'), 'i08a': ('c08', 'Onalaska, Wisconsin'), 'i08b': ('c05',), 'i09': ('a06', 'Taichung, Taiwan', None, (0.55, 0.6)),
    'v01': ('v04', 'Spanish Fork, Utah'), 'v03': ('d07', 'Salt Lake City, Utah'), 'v04': ('d10', 'Neihu, Taipei, Taiwan'), 'v04a': ('f06', 'South San Francisco, California'), 'v06': ('h07', 'Ringwood, Victoria, Australia'),
    'v07': ('e07', 'Tallahassee, Florida'), 'final': ('v02', None, None, (0.5, 0.55)),
})
# SLOTS_END

# ================= a: cold open =================
P_('a_open', 0.0, 'a02', caps=[(Wd('a01', 'a dollar fifty', -0.2), C('a02', -0.4), 'a hot dog and a soda: ', '$1.50', '')], xf=0, z=(1.08, 1.02))
T85 = Wd('a02', 'in 1985', -0.5)
A_('a02', menu_scene(C('a02', -0.25), sub='the price today', t_price=C('a02', -0.1), rows=[R('the price in 1985', T85, T85 + 0.1, 1.5, 1.5, usd2)]))
P_('a03', 'a03', 'a04', caps=[CP('a03', 'a04', 'the man who would one day run the company wanted to ', 'raise it', '', 0.3)])
Q_('a04', ['If you raise the effing hot dog,', 'I will kill you.', 'Figure it out.'], 2, 'Figure it out.', 'Jim Sinegal',
   'Costco’s co-founder, to Craig Jelinek, as Jelinek recounted it in 2018 (reported by Fortune)', S_('a04', 1, 0.0), size=88, t_attr=C('a04', 1.0))
T245 = Wd('a05', '245 million', -0.2)
A_('a05', menu_scene(C('a05', -0.2), [(0, 1985, 0)], ylab='unchanged since', rows=[R('sold a year: about', T245, T245 + 1.0, 0, 245, fMn, True)], name='menu_sold'))
P_('a06', 'a06', 'a07', caps=[CP('a06', 'a07', 'almost ', '$300 billion', ' of everything else', 0.3)])
P_('a07', 'a07', 'a08', caps=[CP('a07', 'a08', 'and it makes ', 'almost nothing', ' on any of it', 0.1)])
P_('a08', 'a08', E_('a09', 0.5), d1=0, caps=[CP('a08', 'a09', 'most of what it earns ', 'isn’t on a shelf', '', 0.4, -0.2)])
PHOTOS.append(SLOT.get('title', ('?title',))[0])
D.cue('title', E_('a09', 0.75))
if 'title' in SLOT:
    add(E_('a09', 0.5), title_scene(PHOTOS[-1], [['The', 'economics', 'of'], ['owning', 'a', 'Costco']], E_('a09', 0.5), C('b01', -0.3),
                                    1.02, 1.07, (SLOT['title'] + (None,) * 4)[3] or (0.5, 0.5), None, 0.8), 0.5)
else:
    add(E_('a09', 0.5), _missing('title'), 0.5)

# ================= b: the margin =================
P_('b01', 'b01', 'b02')
P_('b02', 'b02', 'b03', caps=[(C('b02', 0.1), S_('b02', 1, -0.2), 'it buys something for ', 'one price', ''), (S_('b02', 1, 0.0), C('b03', -0.3), 'and sells it for ', 'a higher one', '')])
A_('b03', tags_scene(C('b03', -0.2), [('KROGER', 23, Wd('b03', 'about 23', -0.1), 'about', False), ('WALMART', 24, Wd('b03', 'about 24', -0.1), 'about', False),
                                      ('TARGET', 28, Wd('b03', 'almost 28', -0.1), 'almost', False), ('COSTCO', 11, Wd('b04', '11', -0.15), '', True)],
                     head=('one dollar of sales: the gap between what the store paid and what it charged', C('b03', 0.1))))
T297, T264 = Wd('b05', '297 billion', -0.2), Wd('b05', '264 billion', -0.2)
ROWS_B = [('goods sold', T297, T297 + 1.0, 0, 297, fB0, ''), ('what the goods cost', T264, T264 + 1.0, 0, 264, lambda v: f'−${v:.0f}B', '')]
A_('b05', receipt_scene(C('b05', -0.2), ROWS_B, head=('Costco, last year', C('b05', 0.1))))
P_('b05a', 'b05a', 'b06', caps=[CP('b05a', Wd('b05a', '89 went', -0.2), 'of every ', '$100', ' at the checkout', 0.2, -0.1),
                                (Wd('b05a', '89 went', -0.1), C('b06', -0.3), '', '$89', ' went straight back to the people who made the goods')])
P_('b06', 'b06', 'b07', caps=[(C('b06', 0.1), S_('b06', 1, -0.1), 'and it’s ', 'deliberate', ''),
                               (Wd('b06', '14 percent', -0.6), S_('b06', 2, -0.2), 'a branded product: marked up by no more than ', '14%', ''),
                               (S_('b06', 2, 0.0), C('b07', -0.3), 'its own brand: no more than ', '15%', '')])
P_('b07', 'b07', S_('b07', 2, -0.2), caps=[(C('b07', 0.1), S_('b07', 1, -0.1), 'then it has to ', 'run the place', ''),
                                           (S_('b07', 1, 0.0), S_('b07', 2, -0.3), 'the wages, the buildings, ', 'the trucks', '')])
P_('b07b', S_('b07', 2, -0.2), 'b08', caps=[(S_('b07', 2, 0.0), C('b08', -0.3), 'a little over ', '9¢', ' of every dollar')], xf=0.25)
T58 = Wd('b09', '5.8 billion', -0.2)
A_('b08', receipt_scene(C('b08', -0.2), ROWS_B + [('running the place', S_('b08', 1, -0.1), S_('b08', 1, 0.7), 0, 27.2, lambda v: f'−${v:.1f}B', ''),
                                                 ('what is left: about', T58, T58 + 0.9, 0, 5.8, fB1, 'accrule')],
                        notes=[(C('b08', 0.0), 0, 1, ['11¢', 'in, on every dollar'], False), (S_('b08', 1, 0.1), 2, 2, ['9¢', 'out'], False),
                               (C('b10', 0.0), 3, 3, ['under 2¢', 'on the dollar'], True)],
                        lines=[(S_('b09', 1, 0.0), 'our arithmetic')], head=('Costco, last year', C('b08', -0.2)), name='receipt_left'))
A_('b10a', tags_scene(C('b10a', -0.2), [('KROGER', 23, C('b10a', -3.0), 'about', False), ('COSTCO', 11, C('b10a', -3.0), '', True)],
                      head=('the same dollar of sales', C('b10a', 0.0)), lines=[(Wd('b10a', 'more than twice', -0.1), 'at Kroger: more than twice the gross profit')], name='tags_two'))
P_('b11', 'b11', 'c01', d1=-0.6, caps=[(C('b11', 0.1), S_('b11', 1, -0.2), 'no ordinary store could ', 'live on that', ''),
                                       (S_('b11', 1, 0.0), C('c01', -0.7), 'Costco isn’t ', 'an ordinary store', '')])

# ================= c: the card =================
P_('c01', 'c01', 'c02', caps=[CP('c01', 'c02', 'before you buy anything, ', 'you’ve already paid', '', 0.3)])
T65, T130 = Wd('c02', '65 dollars', -0.2), Wd('c02', '130', -0.2)
A_('c02', cards_scene(C('c02', -0.2), [dict(cx=490, w=800, title='MEMBERSHIP', phases=[(T65, T65 + 0.7, 0, 65, usd)], lab=[(C('c02', 0.0), 'a year')]),
                                       dict(cx=1430, w=800, title='EXECUTIVE', dark=True, t=S_('c02', 1, 0.0), phases=[(T130, T130 + 0.7, 0, 130, usd)], lab=[(S_('c02', 1, 0.0), 'a year')])],
                      head=('a Costco membership, in America', C('c02', 0.1)), y0=270))
P_('c03', 'c03', 'c03a', caps=[CP('c03', 'c03a', '', '84 million', ' paying members', 0.5)])
P_('c03a', 'c03a', 'c04', caps=[(Wd('c03a', '150 million', -0.3), C('c04', -0.3), 'with their households: ', '150 million', ' people carry a card')])
T59 = Wd('c04', '5.9 billion', -0.2)
A_('c04', receipt_scene(C('c04', -0.2), [('from the goods: about', C('c04', 0.05), C('c04', 0.1), 5.8, 5.8, fB1, ''),
                                         ('membership fees', T59, T59 + 0.9, 0, 5.9, fB1, 'acc')],
                        notes=[(C('c06', 0.1), 1, 1, ['half', 'of its operating profit'], True)],
                        lines=[(S_('c04', 1, 0.0), 'just to be allowed in'), (C('c05', 0.1), 'less than 2% of everything Costco took in'), (C('c06', -0.1), '')],
                        head=('Costco, last year', C('c04', 0.0)), name='receipt_fees'))
P_('c06a', 'c06a', 'c07', d0=-0.2, caps=[CP('c06a', 'c07', 'against what was left after tax: almost ', 'two thirds', '', 0.5)])
P_('c07', 'c07', S_('c07', 2, -0.2), caps=[(C('c07', 0.1), S_('c07', 1, -0.2), 'a fee has ', 'no cost', ''), (S_('c07', 1, 0.0), S_('c07', 2, -0.3), 'no truck, no shelf, ', 'no checkout', '')])
P_('c07b', S_('c07', 2, -0.2), 'c08', caps=[(S_('c07', 2, 0.0), C('c08', -0.3), 'it’s almost ', 'all profit', '')], xf=0.25)
P_('c08', 'c08', 'c09', caps=[(C('c08', 0.2), S_('c08', 1, -0.2), 'the whole business points at ', 'one number', ''), (S_('c08', 1, 0.0), C('c09', -0.3), 'how many members ', 'come back', '')])
T923 = Wd('c09', '92.3', -0.2)
A_('c09', cards_scene(C('c09', -0.2), [dict(cx=960, w=900, title='MEMBERSHIP', phases=[(T923, T923 + 0.9, 0, 92.3, pct1)], lab=[(C('c09', 0.0), 'renew, in America|and Canada')])],
                      stamp_=(T923 + 1.0, 0, 'RENEWED'), y0=250, name='renewal'))
P_('c10', 'c10', 'c10a', shade=0.95, caps=[(C('c10', 0.1), S_('c10', 1, -0.2), 'the ones who pay double are ', 'worth the most', ''),
                               (S_('c10', 1, 0.0), S_('c10', 2, -0.2), 'executive members: about ', 'half', ' the membership'),
                               (S_('c10', 2, 0.0), C('c10a', -0.3), 'and ', 'three quarters', ' of the sales')])
P_('c10a', 'c10a', 'c11', caps=[(C('c10a', 0.3), S_('c10a', 1, -0.3), 'the executive card pays 2% back, up to ', '$1,250', ' a year'),
                                 (S_('c10a', 1, 0.0), C('c11', -0.3), 'so its holders ', 'spend more', ', to earn it')])
P_('c11', 'c11', 'c12', caps=[(C('c11', 0.2), S_('c11', 1, -0.2), '2024: the fee goes up by ', '$5', ''), (S_('c11', 1, 0.0), C('c12', -0.3), 'the first rise in ', 'seven years', '')])
A_('c12', gate_scene(C('c12', -0.2), [(C('c12', -0.2), 'MEMBERS ONLY'), (S_('c12', 1, -0.1), 'NO CARD, NO ENTRY')], t_deny=S_('c12', 1, -0.1),
                     head=('2024: scanners at the doors', C('c12', 0.1))))
P_('c13', 'c13', 'd01', d1=-0.6, caps=[(C('c13', 0.1), S_('c13', 1, -0.15), 'the goods ', 'bring you in', ''), (S_('c13', 1, 0.0), C('d01', -0.7), 'the card is ', 'what you’re buying', '')])

# ================= d: how it runs so cheap =================
P_('d01', 'd01', 'd02', caps=[CP('d01', 'd02', 'to sell that cheaply, everything else has to be ', 'cheap too', '', 0.3)])
T33, T4, T120 = Wd('d02', '33,000', -0.2), Wd('d03', '4,000', -0.3), Wd('d03a', '120,000', -0.2)
A_('d02', racks_scene(C('d02', -0.2), [('an average supermarket', 33, 11, T33, 'about', 33000, fI, False, 'rack'), ('a Costco', 4, 4, T4, 'fewer than', 4000, fI, True, 'pallet'),
                                       ('a Walmart supercenter', 120, 15, T120, 'reported: about', 120000, fI, False, 'rack')],
                      legend='each box: a thousand different items', head=('how many different items a store carries', C('d02', 0.1))))
P_('d04', 'd04', 'd05', caps=[(C('d04', 0.0), S_('d04', 2, -0.15), 'one ketchup, ', 'one size', ''), (S_('d04', 2, 0.0), C('d05', -0.3), 'on the pallet ', 'it arrived on', '')])
P_('d05', 'd05', 'd06', caps=[(C('d05', 0.2), S_('d05', 1, -0.3), 'fewer items: each one sells in ', 'enormous volume', ''),
                               (S_('d05', 1, 0.0), C('d06', -0.3), 'that’s what Costco takes to ', 'its suppliers', '')])
T148, T292, T800 = Wd('d06', '148,000', -0.2), Wd('d06', '292 million', -0.2), Wd('d07', '800,000', -0.2)
A_('d06', warehouse_scene(C('d06', -0.2), [R('goods sold last year', T292, T292 + 1.0, 0, 292, fM), R('a day: about', T800, T800 + 0.9, 0, 800000, usd, True)],
                          floor=(T148, 'the floor: 148,000 square feet'), head=('the average Costco warehouse', C('d06', 0.0)), lines=[(S_('d07', 1, 0.0), 'from one building')]))
P_('d07a', 'd07a', 'd08', caps=[(Wd('d07a', '1,850', -0.4), C('d08', -0.3), 'about ', '$1,850', ' a year, from every square foot of floor')])
P_('d08', 'd08', 'd08a', caps=[(C('d08', 0.1), S_('d08', 1, -0.2), 'the goods barely ', 'sit still', ''), (S_('d08', 1, 0.2), C('d08a', -0.3), 'the whole inventory: about ', '13 times', ' a year')])
A_('d08a', pallet_cal_scene(C('d08a', -0.2), C('d08a', 0.0), (S_('d08a', 1, 0.0), E_('d08a', 0.1)), C('d09', 0.5), C('d09', 2.7)))
Q_('d10', ['We often sell inventory', 'before we are required to pay for it,', 'even while taking advantage', 'of early payment discounts.'], 1, 'before we are required to pay for it',
   'Costco', 'its annual report (Form 10-K) for fiscal 2026', Wd('d10', 'before we are', 0.0), size=72, t_attr=E_('d10', -1.2))
T193, T226 = Wd('d11', '19.3', -0.2), Wd('d11', '22.6', -0.2)
A_('d11', owed_scene(C('d11', -0.2), (T193, T193 + 1.0, 19.3, fB1, ['of goods on its floors']), (T226, T226 + 1.0, 22.6, fB1, ['owed to its suppliers']),
                     head=('Costco, at the end of last year', C('d11', 0.0))))
P_('d12', 'd12', 'e01', d1=-0.6, caps=[(C('d12', 0.1), S_('d12', 1, -0.15), 'the suppliers are ', 'paying for the stock', ''), (S_('d12', 1, 0.0), C('e01', -0.7), 'and ', 'then some', '')])

import cst_b          # noqa: E402  chapters e to v
import cst_x          # noqa: E402  the extension, chapters j to q


def report():
    SC = sorted(Hs.SC, key=lambda s: s[0])
    out, starts = [], []
    for i, (s, fn, xf) in enumerate(SC):
        n = fn.__name__
        kind = 'photo' if n.startswith('PH') else 'quote' if n == 'quote' else 'title' if n in ('title', 'final') else 'animation'
        out.append('%7.2f  %-9s %s' % (s, kind, n))
        if kind == 'animation':
            starts.append((s, n))
    gaps = [(b[0] - a[0], a[0], b[0], a[1], b[1]) for a, b in zip(starts, starts[1:])]
    return out, starts, gaps, SC


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'photos':
        print(len(PHOTOS), ' '.join(PHOTOS))
    elif cmd == 'report':
        out, starts, gaps, SC = report()
        print('\n'.join(out))
        print('animation starts', len(starts), 'distinct', len(set(n for _, n in starts)), sorted(set(n for _, n in starts)))
        print('gaps between animation starts', ' '.join('%.1f' % g[0] for g in gaps))
        print('longest gaps', ['%.1f (%.0f>%.0f)' % g[:3] for g in sorted(gaps, reverse=True)[:6]])
        tp = sum((SC[i + 1][0] if i + 1 < len(SC) else DUR) - s for i, (s, fn, xf) in enumerate(SC) if fn.__name__.startswith('PH') or fn.__name__ in ('title', 'final'))
        print('photos', len(PHOTOS), 'seconds on photographs %.0f of %.0f' % (tp, DUR), 'cues', len(SFX), 'per minute %.1f' % (len(SFX) / DUR * 60))
    else:
        Hs.cli('cst')
