"""The Economics of Owning a Costco: chapters e to v. Imported by cst.py, which has already set up the house
library and the helpers (P_, A_, Q_, Wd, formats)."""
from house import *
from cst_draw import *
from cst_draw2 import *
import cst_draw as D
import house as Hs
import sys as _sys
G = _sys.modules['__main__'] if hasattr(_sys.modules['__main__'], 'P_') else _sys.modules['cst']
P_, A_, Q_, CP, Wd, PHOTOS, SLOT, _missing = G.P_, G.A_, G.Q_, G.CP, G.Wd, G.PHOTOS, G.SLOT, G._missing
usd, usd2, fI, fB0, fB1, fM, fMn, pct0, pct1, const = G.usd, G.usd2, G.fI, G.fB0, G.fB1, G.fM, G.fMn, G.pct0, G.pct1, G.const

# ================= e: the things it loses on =================
P_('e01', 'e01', 'e02', caps=[CP('e01', 'e02', 'the things Costco sells on purpose for ', 'too little', '', 0.3)])
T41, T245, T370 = Wd('e02', 'for 41 years', -0.1), Wd('e02a', '245 million', -0.2), Wd('e02a', '370 million', -0.2)
A_('e02', menu_scene(C('e02', -0.2), [(0, 1985, 0), (T41, 2026, 1.5)], ylab='the price in',
                     rows=[R('sold a year: about', T245, T245 + 1.0, 0, 245, fMn), R('at $1.50 each: about', T370, T370 + 1.0, 0, 370, fM, True)],
                     lines=[(T41 + 1.2, 'the same price for 41 years'), (C('e02a', 0.0), ''), (S_('e02a', 1, 0.0), 'our arithmetic')], name='menu_years'))
P_('e02b', 'e02b', 'e02c', caps=[(C('e02b', 0.2), Wd('e02b', 'twelve times', -0.3), 'every Major League ballpark, ', 'in a season', ''),
                                 (Wd('e02b', 'twelve times', -0.2), C('e02c', -0.3), 'by one comparison, Costco sells about ', 'twelve times', ' as many')])
P_('e02c', 'e02c', 'e02d', caps=[CP('e02c', 'e02d', '2024: its new finance chief, ', 'to investors', '', 0.3)])
Q_('e02d', ['I also want to confirm', 'the $1.50 hot dog price', 'is safe'], 2, 'is safe', 'Gary Millerchip',
   'Costco’s chief financial officer, 2024 (reported by Fortune)', Wd('e02d', 'is safe', 0.0), size=92, t_attr=C('e02d', 1.2))
T157 = Wd('e03', '157 million', -0.2)
A_('e03', chicken_scene(C('e03', -0.2), [R('the price', S_('e03', 1, 0.0), S_('e03', 1, 0.1), 4.99, 4.99, usd2, True),
                                         R('unchanged since', Wd('e03', 'since 2009', 0.0), Wd('e03', 'since 2009', 0.1), 2009, 2009, lambda v: '%d' % v),
                                         R('sold a year', T157, T157 + 1.0, 0, 157, fMn)]))
P_('e04', 'e04', 'e05', caps=[CP('e04', 'e05', '2015: its finance chief tells analysts ', 'what that price was costing', '', 0.3)])
Q_('e05', ['…we were willing to eat, if you will,', '$30 to $40 million a year', 'in gross margin by keeping it at $4.99'], 1, '$30 to $40 million a year', 'Richard Galanti',
   'then Costco’s chief financial officer, on a call with analysts (reported by Fortune, 29 May 2015)', Wd('e05', '30 to 40', 0.0), size=74, t_attr=C('e05', 1.4))
T450 = Wd('e06', '450 million', -0.2)
A_('e06', plant_scene(C('e06', -0.15), S_('e06', 1, -0.1), (T450, T450 + 0.9, 450, fM), head=('Costco’s own chicken plant', C('e06', 0.1)),
                      lines=[(C('e06', 0.3), 'to keep the price there, Costco went into the chicken business')]), d=-0.15)
T774, T11, T82 = Wd('e07', '774', -0.2), Wd('e07', '11 percent', -0.2), Wd('e07a', '8.2 billion', -0.2)
A_('e07', pump_scene(C('e07', -0.2), [R('Costco gas stations', T774, T774 + 0.9, 0, 774, fI), R('share of all its sales', T11, T11 + 0.7, 0, 11, pct0),
                                      R('gallons a year', T82, T82 + 0.9, 0, 8.2, lambda v: f'{v:.1f}B', True)],
                     lines=[(S_('e07a', 1, 0.0), 'priced to pull members into the car park')]))
P_('e08', 'e08', S_('e09', 1, -0.2), caps=[(C('e08', 0.1), C('e09', -0.2), 'none of it is there for ', 'the profit', ''),
                                           (C('e09', 0.1), S_('e09', 1, -0.3), 'it’s there to make the membership feel like ', 'a bargain', '')])
P_('e09', S_('e09', 1, -0.2), 'f01', d1=-0.6, caps=[(S_('e09', 1, 0.0), C('f01', -0.7), 'every ', 'single visit', '')], xf=0.25)

# ================= f: Kirkland =================
P_('f01', 'f01', 'f02', caps=[CP('f01', 'f02', 'the brand you can’t buy ', 'anywhere else', '', 0.3)])
P_('f02', 'f02', 'f03', caps=[CP('f02', 'f03', 'Kirkland Signature: launched in ', '1995', '', 0.3)])
T56, T90 = Wd('f04', '56 billion', -0.2), Wd('f05', '90 billion', -0.2)
TIT = [Wd('f03', w_, -0.15) for w_ in ('batteries', 'olive oil', 'vodka', 'golf balls')]
A_('f03', shelf_scene(C('f03', -0.2), [(T56, T56 + 1.0, 0, 56, fB0), (T90, T90 + 0.9, 56, 90, fB0)], [(C('f04', 0.0), 'sold a year,|by 2023'), (T90 - 0.35, 'the latest figure:|about')],
                      t_items=TIT, names=['batteries', 'olive oil', 'vodka', 'golf balls'],
                      lines=[(S_('f04', 1, 0.0), 'more than Nike'), (S_('f04', 2, 0.0), 'more than Coca-Cola'), (C('f05', -0.1), ''), (S_('f05', 1, 0.0), 'about a third of everything Costco sells')],
                      head=('Costco’s own brand', C('f03', 0.0))))
P_('f05a', 'f05a', 'f06', shade=0.9, caps=[(C('f05a', 0.2), S_('f05a', 1, -0.2), 'Costco’s own pitch for it ', 'is simple', ''), (S_('f05a', 1, 0.0), S_('f05a', 2, -0.2), 'as good as ', 'the leading brand', ''),
                                 (S_('f05a', 2, 0.0), C('f06', -0.3), 'and about ', '20% cheaper', '')])
P_('f06', 'f06', 'g01', d1=-0.6, caps=[CP('f06', 'g01', 'one store’s own label, bigger than ', 'most of the brands', ' on its shelves', 0.2, -0.7)])

# ================= g: the wages =================
P_('g01', 'g01', 'g03', caps=[(C('g01', 0.2), C('g02', -0.2), 'margins this thin: you’d expect it to ', 'squeeze its workers', ''), (C('g02', 0.0), C('g03', -0.3), 'it does ', 'the opposite', '')])
T355, T20, T33w = Wd('g03', '355,000', -0.2), Wd('g03', '20 dollars', -0.2), Wd('g04', 'about 33', -0.1)
A_('g03', badge_scene(C('g03', -0.2), [(T355, T355 + 1.0, 0, 355000, fI)], 'people employed',
                      [('starting wage per hour,|America, since 2025', T20, T20 + 0.7, 0, 20, usd), ('the average, per hour: about', T33w, T33w + 0.7, 20, 33, usd)],
                      head=('working at Costco', C('g03', 0.0))))
P_('g05', 'g05', 'g06', d0=-0.35, caps=[CP('g05', 'g06', 'its annual report says it in ', 'one line', '', 0.2)])
Q_('g06', ['…our philosophy is not to seek', 'to minimize their wages and benefits.'], 0, 'not to seek', 'Costco',
   'its annual report (Form 10-K) for fiscal 2026', Wd('g06', 'not to seek', 0.0), size=84, t_attr=C('g06', 1.3))
T94 = Wd('g07', 'about 94', -0.1)
A_('g07', badgeboard_scene(C('g07', -0.2), T94 + 0.3, [(T94, T94 + 0.9, 0, 94, pct0)], ['of the staff who’ve been', 'there a year, about'], ['stay'],
                           lines=[(C('g07', 0.0), 'it isn’t charity'), (C('g07a', 0.2), 'staff turnover after the first year: just 9%')]))
P_('g08', 'g08', 'h01', d1=-0.6, caps=[CP('g08', 'h01', 'a worker who stays doesn’t have to be hired, or trained, ', 'again', '', 0.2, -0.7)])

# ================= h: the buildings and the history =================
P_('h01', 'h01', 'h02', caps=[CP('h01', 'h02', 'Costco owns ', 'the ground it stands on', '', 0.4)])
T939, T755 = Wd('h02', '939', -0.2), Wd('h02', '755', -0.2)
A_('h02', fronts_scene(C('h02', -0.2), [R('Costco’s warehouses', T939, T939 + 0.9, 0, 939, fI), R('land and building its own', T755, T755 + 0.9, 0, 755, fI, True)],
                       T755, S_('h02', 1, 0.0)))
P_('h03', 'h03', 'h03a', caps=[(C('h03', 0.1), S_('h03', 1, -0.15), 'and you can’t ', 'buy one', ''), (S_('h03', 1, 0.0), S_('h03', 2, -0.15), 'there are ', 'no franchises', ''),
                               (S_('h03', 2, 0.0), C('h03a', -0.3), 'every Costco belongs to ', 'Costco', '')])
A_('h03a', cartons_scene(C('h03a', -0.2), [('UNITED STATES', Wd('h03a', '647', -0.2), 647, fI), ('CANADA', Wd('h03a', '115', -0.2), 115, fI),
                                           ('MEXICO', Wd('h03a', '43', -0.2), 43, fI), ('JAPAN', Wd('h03a', '37', -0.2), 37, fI)],
                         head=('Costco’s warehouses', C('h03a', 0.0))))
P_('h04', 'h04', 'h05', z=(1.02, 1.12), f1=(0.5, 0.45), caps=[(C('h04', 0.1), S_('h04', 1, -0.2), 'the idea is ', 'older than the company', ''),
                                                             (S_('h04', 1, 0.2), S_('h04', 2, -0.3), '1976: Sol Price opens ', 'Price Club', ', in San Diego'),
                                                             (S_('h04', 2, 0.0), C('h05', -0.3), 'a warehouse you ', 'paid to shop in', '')])
P_('h05', 'h05', 'h06', caps=[CP('h05', 'h06', 'one of the people who worked for him: ', 'Jim Sinegal', '', 0.2)])
P_('h06', 'h06', 'h07', caps=[CP('h06', 'h07', '1983: the first Costco, in ', 'Seattle', '', 0.3)])
T206, T6Y = Wd('h07', '206', -0.2), Wd('h07a', 'under six', -0.2)
A_('h07', warehouse_scene(C('h07', -0.2), [R('1993: the two merge. Warehouses:', T206, T206 + 0.8, 0, 206, fI),
                                           R('from nothing to $3 billion|in sales: in under', T6Y, T6Y + 0.1, 0, 0, const('6 years'), True)],
                          section=False, head=('Price Club and Costco', C('h07', 0.0)), lines=[(Wd('h07a', 'the first company', -0.1), 'Costco says it was the first company ever to do it')], name='merger'))
P_('h08', 'h08', 'h09', d0=-0.2, d1=-0.2, caps=[CP('h08', 'h09', 'the whole plan, in ', 'one sentence', '', 0.2, -0.3)])
Q_('h09', ['We’re just trying to sell stuff', 'for lower prices', 'than everybody else.'], 1, 'lower prices', 'Jim Sinegal',
   'Costco’s co-founder, interview with The Motley Fool, 31 July 2013', Wd('h09', 'lower prices', 0.0), size=88, t_attr=C('h09', 1.2), d=-0.2)

# ================= i: what it adds up to =================
T303, T92 = Wd('i02', '303 billion', -0.2), Wd('i02', '9.2 billion', -0.2)
P_('i01', 'i01', T303 - 0.7, d1=0, caps=[(C('i01', 0.0), T303 - 0.9, 'so ', 'add it all up', '')])
A_(T303 - 0.7, receipt_scene(T303 - 0.65, [('took in', T303, T303 + 0.9, 0, 303, fB0, ''), ('kept', T92, T92 + 0.9, 0, 9.2, fB1, 'accrule')],
                             notes=[(C('i03', 0.1), 1, 1, ['about 3¢', 'of every dollar'], True)], head=('Costco, last year', T303 - 0.5), name='receipt_total'), d=0)
P_('i04', 'i04', 'i05', caps=[(C('i04', 0.1), S_('i04', 1, -0.15), 'it doesn’t sound like ', 'much', ''), (S_('i04', 1, 0.0), C('i05', -0.3), 'but it arrives every year, from members who ', 'almost never leave', '')])
P_('i05', 'i05', 'i06', caps=[(Wd('i05', 'about 470', -0.4), C('i06', -0.3), 'the stock market values that at about ', '$470 billion', '')])
T30, T133 = Wd('i06', '30 dollars', -0.2), Wd('i06', '13.3', -0.2)
A_('i06', cheque_scene(C('i06', -0.2), T30, (T133, T133 + 1.0, 13.3, fB1), t_six=Wd('i06a', 'sixth', -0.1), head=('Costco, to its shareholders', C('i06', 0.0)),
                       lines=[(Wd('i06a', 'sixth', 0.2), 'the sixth time it has done it')]))
P_('i07', 'i07', 'i08', shade=0.9, caps=[(C('i07', 0.1), S_('i07', 1, -0.15), 'the risk is the same number as ', 'the prize', ''), (S_('i07', 1, 0.0), C('i08', -0.3), '', 'the renewal rate', '')])
P_('i08', 'i08', 'i08a', caps=[CP('i08', 'i08a', 'if the store stops feeling like a bargain, the card stops feeling ', 'worth it', '', 0.2)])
P_('i08a', 'i08a', S_('i08a', 1, -0.2), caps=[(C('i08a', 0.2), S_('i08a', 1, -0.3), 'Sam’s Club is right behind it, at ', '$60', ' a year')])
P_('i08b', S_('i08a', 1, -0.2), 'i09', caps=[(S_('i08a', 1, 0.2), Wd('i08a', 'where nobody', -0.2), '', '11%', ' of Costco’s own sales now happen online'),
                                              (Wd('i08a', 'where nobody', -0.1), C('i09', -0.3), 'where nobody walks past ', 'the chicken', '')], xf=0.25)
P_('i09', 'i09', 'j01', d1=-0.6, caps=[CP('i09', 'j01', 'which is why nobody is allowed to touch ', 'the hot dog', '', 0.2, -1.2)])

# ================= v: the verdict =================
P_('v01', 'v01', 'v02', d1=-0.2, caps=[(C('v01', 0.1), C('v02', -0.3), 'so, what does it take to ', 'own a Costco', '?')])
A_('v02', fields_scene(C('v02', -0.15), C('v02', 0.1), Wd('v02', 'two and a half', -0.3), ('148,000 square feet', 'the average warehouse'), ('two and a half', 'football fields'),
                       lines=[(S_('v02', 1, 0.0), 'fewer than 4,000 things to sell')]), d=-0.2)
P_('v03', 'v03', 'v04', caps=[CP('v03', 'v04', 'a markup so small that the goods ', 'barely pay for themselves', '', 0.1)])
P_('v04', 'v04', 'v04a', caps=[CP('v04', 'v04a', 'suppliers paid after ', 'the pallet is empty', '', 0.1)])
P_('v04a', 'v04a', 'v05', caps=[CP('v04a', 'v05', 'workers paid well enough ', 'to stay', '', 0.1)])
T84 = Wd('v05', '84 million', -0.2)
A_('v05', gate_scene(C('v05', -0.2), [(C('v05', -0.2), 'MEMBERS ONLY')], t_card=Wd('v05', 'who pay', -0.4), fig=[(T84, T84 + 0.8, 0, 84, fMn)], flab='people who pay to walk in',
                     name='gate_open'))
P_('v06', 'v06', 'v07', caps=[CP('v06', 'v07', 'the store breaks even, ', 'on purpose', '', 0.1)])
P_('v07', 'v07', 'v08', caps=[CP('v07', 'v08', 'Costco doesn’t make its money ', 'selling you things', '', 0.1)])
PHOTOS.append(SLOT.get('final', ('?final',))[0])
if 'final' in SLOT:
    add(C('v08', -0.3), final_scene(PHOTOS[-1], G.TITLE, C('v08', -0.3), E_('v08', 0.9), 1.0, 1.1, (SLOT['final'] + (None,) * 4)[3] or (0.5, 0.5), None, 0.9), 0.5)
else:
    add(C('v08', -0.3), _missing('final'), 0.5)
