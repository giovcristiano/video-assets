"""The Economics of Owning a Movie Theater (NomicsTube, film 7, key cin): the scene list on the house library.
Every figure sits on something from a cinema (cin_draw.py, cin_draw2.py): the ticket, the tub, the marquee, the
box-office window, the counter, the seat map and the screen, the theater front, a strip of film, the projector.
No squares, no bare number cards, no source credits under figures.
usage: cin.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos | report"""
import sys, json
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
from house import *
Hs.setup('/tmp/nteco/cin/vo/marks.json', accent='#E8B23A', accent_text='#F5CB5C', on_accent='#1B1713', photo_prefix='mv_')
from cin_draw import *
from cin_draw2 import *
import cin_draw as D

DUR = Hs.DUR
TITLE = 'The economics of owning a movie theater'
AL = json.load(open('/tmp/nteco/cin/vo/align.json'))
SFX = D.SFX
PHOTOS = []
KIND = {}            # scene start time -> kind, for the report

usd = lambda v: f'${int(round(v)):,}'
usd2 = lambda v: f'${v:,.2f}'
fI = lambda v: f'{int(round(v)):,}'
fB1 = lambda v: f'${v:.1f}B'
fB2 = lambda v: f'{v:.2f}B'
fM = lambda v: f'${v:.0f}M'
pct0 = lambda v: f'{v:.0f}%'
pct1 = lambda v: f'{v:.1f}%'
cent = lambda v: f'{v:.0f}¢'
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


def P_(slot, k0, k1, caps=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, z=None, f0=None, f1=None):
    """a photograph from just before line k0 to just before line k1 (or between two times)"""
    name, place, z_, f_ = (tuple(SLOT.get(slot, ('?' + slot,))) + (None, None, None))[:4]
    z, f0 = z or z_ or (1.03, 1.09), f0 or f_ or (0.5, 0.5)
    assert name not in PHOTOS, ('photo used twice', name)
    PHOTOS.append(name)
    t0, t1 = T_(k0, d0), T_(k1, d1)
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
MAR = (1.19, 1.25)       # Margolies slide scans: stay inside the dark mount
SLOT.update({
    'a_open': ('a02', 'Tampa, Florida', None, (0.5, 0.35)), 'a_counter': ('c06',), 'a_popcorn': ('c08',), 'a_how': ('a06',),
    'title': ('d03', None, None, (0.5, 0.55)),
    'b01': ('b01', 'Manhattan, New York', None, (0.55, 0.6)), 'b02a': ('a07',), 'b03': ('h09',), 'b04': ('h03',), 'b07': ('b09', 'Irvine'),
    'b08': ('b12', None, None, (0.5, 0.4)), 'b10': ('b13', None, None, (0.6, 0.6)), 'b11a': ('b14', 'Harlem, Montana', (1.1, 1.16), (0.45, 0.5)), 'b13': ('b11',),
    'c01': ('c09',), 'c03': ('g08',), 'c05a': ('c07', None, (1.25, 1.33), (0.5, 0.6)), 'c06a': ('c03', None, None, (0.35, 0.5)),
    'c07': ('j07', 'South Haven, Michigan', MAR), 'c11': ('c12', None, None, (0.5, 0.4)), 'c12a': ('c14', 'Illinois'), 'c13': ('c10', 'Mason City, Iowa', MAR),
    'd01': ('d01',), 'd02': ('b02', None, None, (0.5, 0.6)), 'd05': ('d04',), 'd07': ('a05', 'Hiawassee, Georgia'),
    'd08a': ('b04', None, (1.12, 1.18), (0.7, 0.35)), 'd10': ('d07',), 'd10b': ('d08', None, None, (0.4, 0.4)),
    'e01': ('j10', 'McCook, Nebraska', (1.14, 1.2), (0.62, 0.65)), 'e02': ('e08', 'Hollywood, Los Angeles, California'), 'e03': ('e09', None, None, (0.45, 0.5)),
    'e05': ('e03',), 'e06a': ('e01',), 'e08': ('e05', None, None, (0.55, 0.4)), 'e08a': ('e06',), 'e09': ('e07', None, (1.5, 1.58), (0.62, 0.15)),
    'e10': ('e11', 'Austin, Texas', (1.3, 1.42), (0.5, 0.42)), 'e10b': ('e10', 'Brooklyn', None, (0.4, 0.45)), 'e11': ('e12', 'Raleigh'),
    'f01': ('f04',), 'f05': ('f10',), 'f06': ('f09', 'Taunton, Massachusetts'), 'f06b': ('i05', None, (1.22, 1.3), (0.38, 0.4)), 'f07': ('f05', 'Big Spring, Texas', None, (0.6, 0.5)),
    'f08': ('f06', 'Clarksburg, West Virginia'),
    'g01': ('g04', None, None, (0.5, 0.45)), 'g03': ('g03',), 'g05a': ('g11', 'San Francisco'), 'g07': ('g10',),
    'g09': ('g09',), 'g09b': ('g01', None, None, (0.35, 0.55)), 'g11': ('g07', None, None, (0.6, 0.5)), 'g14': ('v04',),
    'h01': ('v07', 'Geneva, Illinois', None, (0.5, 0.6)), 'h02a': ('f03',), 'h02b': ('b10', 'Austin, Texas'), 'h03': ('a01', None, (1.5, 1.58), (0.5, 0.12)), 'h04': ('h01', None, None, (0.6, 0.5)),
    'h07': ('b03', None, (1.3, 1.4), (0.55, 0.85)), 'h08a': ('b06', 'Dallas', None, (0.45, 0.4)), 'h09': ('b07', 'Texas'),
    'i01': ('i04',), 'i02': ('i01', None, None, (0.6, 0.45)), 'i04a': ('i06', None, None, (0.5, 0.35)), 'i04b': ('v05',), 'i05': ('v06', 'Spokane, Washington', None, (0.5, 0.45)),
    'j01': ('j08', 'Council Grove, Kansas', MAR, (0.45, 0.5)), 'j02': ('j11', 'Port Gibson, Mississippi'), 'j04': ('j03', 'Paw Paw, Michigan', MAR),
    'j04a': ('h05', None, (1.1, 1.16), (0.35, 0.5)), 'j05': ('j06', 'Hartford, Michigan', MAR),
    'v01': ('j04', 'Slayton, Minnesota', MAR), 'v02': ('j09', 'Kilgore, Texas', MAR), 'v04': ('v01', 'San Angelo, Texas'), 'v06': ('c05',),
    'v08': ('v02', 'San Luis Obispo, California'), 'final': ('a03', None, None, (0.6, 0.62)),
})
# SLOTS_END

# ================= a: cold open =================
P_('a_open', 0.0, C('a02', -0.3), caps=[(Wd('a01', '12 dollars', -0.1), C('a02', -0.4), 'the ticket: ', '$12', '')], xf=0, z=(1.08, 1.02))
TK_A = A_('a02', ticket_scene(C('a02', -0.25), [(0, 50, 0)], t_tear=Wd('a02', 'keeps', -0.2), llab=(Wd('a02', 'keeps', 0.0), 'the theater keeps'),
                              ltext=[(Wd('a02', 'about half', -0.1), 'about half')], rlab=(C('a03', 0.1), 'back to Hollywood'),
                              rtext=[(C('a03', 0.1), 'the other half')], whole=(C('a02', -0.2), '$12', 'the ticket'), away=C('a03', 0.4)), d=-0.3)
P_('a_counter', 'a04', 'a05', caps=[CP('a04', 'a05', 'then you walk past ', 'the counter', '')])
T90, T8 = Wd('a05', '90 cents', -0.2), Wd('a05', '8 dollars', -0.2)
A_('a05', tub_scene(C('a05', -0.2), 0.9 / 8, cost=(T90, '90¢', 'to make', 'about'), second=(T8, '$8', 'to buy', 'whole'), head=('a tub of popcorn', C('a05', 0.1))))
P_('a_popcorn', 'a06', 'a08', caps=[CP('a06', 'a07', 'that isn’t ', 'a snack', '', 0.0), CP('a07', 'a08', 'that’s ', 'the business', '', 0.0)])
T15, THALF = Wd('a08', 'one and a half', -0.2), Wd('a09', 'half as many', -0.2)
A_('a08', marquee_scene(C('a08', -0.2), [R('movie tickets bought, 2002: more than', T15, T15 + 1.0, 0, 1.5, lambda v: f'{v:.1f}B'),
                                         R('last year: about', THALF, THALF + 0.2, 0, 0, const('half as many'), True)],
                        head=('North America', C('a08', 0.1)), lsize=34))
P_('a_how', 'a10', E_('a11', 0.5), d1=0, caps=[CP('a10', 'a11', 'so how does a movie theater make ', 'any money at all', '?', 0.3)])
PHOTOS.append(SLOT.get('title', ('?title',))[0])
D.cue('title', E_('a11', 0.75))
add(E_('a11', 0.5), title_scene(PHOTOS[-1], [['The', 'economics', 'of'], ['owning', 'a', 'movie', 'theater']], E_('a11', 0.5), C('b01', -0.3),
                                1.02, 1.07, (SLOT.get('title', (0, 0, 0, None)) + (None,) * 4)[3] or (0.5, 0.5), None, 0.8), 0.5)

# ================= b: the ticket =================
P_('b01', 'b01', 'b02')
T1209, T22 = Wd('b02', '12 dollars', -0.2), Wd('b02a', 'about 22', -0.1)
WIN_B = A_('b02', window_scene(C('b02', -0.15), [R('the average ticket, 2025', T1209, T1209 + 1.0, 0, 12.09, usd2),
                                                R('the average visit: about', T22, T22 + 0.9, 0, 22, usd, True)],
                               head=('AMC, the biggest chain in America', C('b02', 0.1)), lines=[(S_('b02a', 1), 'with the popcorn and the drinks: our arithmetic')]))
P_('b02a', 'b02a', T22 - 0.9, caps=[(C('b02a', 0.1), T22 - 1.0, 'add the popcorn ', 'and the drinks', '')])
add(T22 - 0.9, WIN_B, 0.3)
P_('b03', 'b03', 'b04', caps=[CP('b03', 'b04', 'the theater doesn’t ', 'own the film', '', 0.3)])
P_('b04', 'b04', 'b05', caps=[(S_('b04', 1, 0.1), C('b05', -0.3), 'the rent: a share of ', 'every ticket sold', '')])
T48 = Wd('b05', '48 cents', -0.3)
A_('b05', ticket_scene(C('b05', -0.2), [(0, 48, 0), (Wd('b06', 'almost 57', -0.2), 57, 0.8), (Wd('b06a', 'about 55', -0.4), 55, 0.5)], t_tear=T48,
                       llab=(T48 + 0.5, 'stays with the theater'), rlab=(T48, 'back to the studios'), rfmt=cent,
                       whole=(C('b05', 0.0), None, 'every dollar of ticket sales'), head=('the film is rented', C('b05', 0.0)),
                       lines=[(T48 + 0.3, 'AMC, last year'), (C('b06', 0.2), 'Cinemark: film rental and advertising'), (C('b06a', 0.3), 'an ordinary film: the usual figure reported')]))
P_('b07', 'b07', 'b08', caps=[CP('b07', 'b08', 'the bigger the film, ', 'the bigger the cut', '', 0.3)])
P_('b08', 'b08', 'b09', caps=[CP('b08', 'b09', 'Disney’s terms for a new Star Wars film, ', '2017', '', 0.4)])
T65, T70 = Wd('b09', '65 percent', -0.2), Wd('b11', 'to 70', -0.5)
TK_C = A_('b09', ticket_scene(C('b09', -0.2), [(0, 55, 0), (T65, 65, 0.8), (T70, 70, 0.5)], t_tear=C('b09', -0.1), llab=(C('b09', 0.0), 'the theater'),
                              rlab=(C('b09', 0.0), 'Disney’s share'), rfmt=pct0, whole=(C('b09', 0.0), None, 'the ticket sales of one film'),
                              tag=(S_('b09', 1, -0.1), 'a new record', T70 - 0.2), head=('Disney’s terms for a new Star Wars film, 2017', C('b09', 0.0)),
                              lines=[(C('b11', 0.3), 'a penalty for breaking the rules'), (T70, 'with the penalty')]))
P_('b10', 'b10', 'b11', caps=[CP('b10', 'b11', 'the largest screen, for at least ', 'four weeks', '', 0.1)])
add(C('b11', -0.25), TK_C, 0.3)
P_('b11a', 'b11a', 'b12', d0=0.0, caps=[(C('b11a', 0.2), S_('b11a', 1, -0.2), 'one screen: ', 'one film', ''), (S_('b11a', 1, 0.0), C('b12', -0.3), 'for ', 'a month', '')])
TK3 = Wd('b12', 'about a third', -0.2)
A_('b12', ticket_scene(C('b12', -0.2), [(0, 65, 0)], t_tear=Wd('b12', 'kept', -0.3), llab=(TK3 - 0.2, 'what the theater kept'), ltext=[(TK3, 'about a third')],
                       rlab=(TK3 + 0.5, 'the studio'), whole=(C('b12', 0.0), None, 'a ticket to the biggest film of the year')))
P_('b13', 'b13', 'c01', caps=[CP('b13', 'c01', 'and it still has to pay for ', 'the building', '', 0.4, -0.5)])

# ================= c: the counter =================
P_('c01', 'c01', 'c02')
T762 = Wd('c02', '7 dollars', -0.2)
A_('c02', counter_scene(C('c02', -0.2), [R('food and drink,|per customer', T762, T762 + 1.0, 0, 7.62, usd2, True)], head=('AMC, last year', C('c02', 0.1))))
P_('c03', 'c03', 'c04', caps=[CP('c03', 'c04', 'nobody in Hollywood gets ', 'a share of that', '', 0.3)])
A_('c04', tub_scene(C('c04', -0.2), 0.2, cost=(Wd('c04', 'less than 20', -0.2), 'under 20¢', 'the food itself'),
                    second=(Wd('c05', '80', -0.3), '80¢', 'stays in the building', 'rest'), kind='cup', s=1.15,
                    head=('every dollar AMC took for food and drink', C('c04', 0.1))))
P_('c05a', 'c05a', 'c06', caps=[(C('c05a', 0.2), S_('c05a', 1, -0.2), 'Cinemark’s numbers ', 'say the same', ''),
                                (S_('c05a', 1, 0.0), C('c06', -0.3), 'under ', '20¢', ' on the dollar too')])
A_('c06', tub_scene(C('c06', -0.2), 0.9 / 7.99, cost=(S_('c06', 1, 0.1), '90¢', 'to make', 'about'), second=(S_('c06', 2, 0.1), '$7.99', 'to buy', 'whole'),
                    head=('a tub of popcorn: one economist’s numbers', C('c06', 0.2))), d=-0.3)
P_('c06a', 'c06a', 'c07', d0=-0.05, z=(1.02, 1.13), f1=(0.45, 0.5),
   caps=[(C('c06a', 0.3), S_('c06a', 1, -0.3), 'a writer who studied the business, ', 'twenty years ago', ''),
         (S_('c06a', 1, 0.0), C('c07', -0.3), 'more than ', '90¢ of profit', ' on every dollar of popcorn')])
P_('c07', 'c07', 'c08', caps=[CP('c07', S_('c07', 1, 0.1), 'put the two ', 'side by side', '')])
T627, T613 = Wd('c08', '6 dollars', -0.2), Wd('c09', '6 dollars', -0.2)
A_('c08', duo_scene(C('c08', -0.2), ('a $12 ticket', T627, T627 + 0.9, 6.27, usd2, 'leaves the theater about'),
                    ('a $7.62 trip to the counter', T613, T613 + 0.9, 6.13, usd2, 'leaves about'), head=('our arithmetic, on AMC’s own numbers', C('c08', 0.0)),
                    lines=[(C('c10', 0.1), 'almost the same money'), (S_('c10', 1, 0.0), 'almost the same money, from a lot less spending')]))
P_('c11', 'c11', 'c12a', caps=[(C('c11', 0.2), C('c12', -0.2), 'food and drink: about ', 'a third', ' of AMC’s revenue'),
                               (C('c12', 0.1), C('c12a', -0.3), 'it earns about as much as ', 'the tickets', '')])
P_('c12a', 'c12a', S_('c12a', 1, -0.2), caps=[(C('c12a', 0.2), S_('c12a', 1, -0.3), 'at Cinemark, it’s ', 'even more lopsided', '')])
T830, T39 = Wd('c12a', '8 dollars', -0.2), Wd('c12b', '39 percent', -0.2)
A_(S_('c12a', 1, -0.2), counter_scene(S_('c12a', 1, -0.15), [R('at the counter, per|customer, in America', T830, T830 + 1.0, 0, 8.30, usd2, True),
                                                            R('concessions: share of|everything it took in', T39, T39 + 0.9, 0, 39, pct0)],
                                      head=('Cinemark, last year', S_('c12a', 1, 0.1))))
P_('c13', 'c13', 'c14', caps=[CP('c13', 'c14', 'a man who ran ', 'a theater chain', '', 0.3)])
Q_('c14', ['The more people we move', 'past the popcorn,', 'the more money we make.'], 1, 'past the popcorn', 'Thomas W. Stephenson Jr.',
   'then head of Hollywood Theaters, to Edward Jay Epstein, Slate, 2 January 2006', Wd('c14', 'past the popcorn', 0.1), t_attr=E_('c14', -0.4))

# ================= d: one screen, one day =================
P_('d01', 'd01', 'd02')
P_('d02', 'd02', 'd03', d1=-0.2, z=(1.02, 1.12), caps=[(C('d02', 0.2), S_('d02', 1, -0.3), 'AMC: about ', '9,600', ' screens'),
                                                     (S_('d02', 1, 0.2), C('d03', -0.3), '', '219 million', ' tickets, last year')])
T62, T750, T390, T380, T800 = Wd('d03', '62 tickets', -0.3), Wd('d05', 'about 750', -0.1), Wd('d06', 'about 390', -0.1), Wd('d07', 'about 380', -0.1), Wd('d08', 'less than 800', -0.2)
SEATS = A_('d03', seats_scene(C('d03', -0.15), people=(T62, T62 + 1.8, 62), counter=(T62, T62 + 1.8, 0, 62, fI, 'tickets a day,|for each screen'),
                              head=('one AMC screen, an average day last year (our arithmetic)', C('d03', 0.1)),
                              phases=[(T750, T750 + 0.9, 0, 750, usd), (T390 - 0.45, T390 + 0.15, 750, 390, usd), (T380, T380 + 0.9, 0, 380, lambda v: f'+${v:.0f}'),
                                      (T800, T800 + 0.1, 0, 0, const('under $800'))],
                              flines=[(T750, 'of tickets: about'), (T390 - 0.45, 'the theater keeps about'), (T380, 'left at the counter: about'), (T800, 'one screen, one day')],
                              lines=[(S_('d04', 1, 0.0), 'in a room built for hundreds'), (C('d06', 0.1), 'the studio takes its share'),
                                     (S_('d07', 1, -0.2), 'then the 62 walk past the counter')]), d=-0.2)
P_('d05', 'd05', T750 - 0.6, caps=[(C('d05', 0.0), T750 - 0.7, 'at ', '$12.09', ' a ticket')], xf=0.25)
add(T750 - 0.6, SEATS, 0.3)
P_('d07', 'd07', S_('d07', 1, -0.3), caps=[(C('d07', 0.1), S_('d07', 1, -0.4), 'then those 62 walk past ', 'the counter', '')])
add(S_('d07', 1, -0.3), SEATS, 0.3)
P_('d08a', 'd08a', S_('d08a', 1, -0.2), caps=[(C('d08a', 0.1), S_('d08a', 1, -0.3), 'AMC: ', '855', ' theaters')])
T11, T8700 = Wd('d08a', 'About 11', 0.0), Wd('d08b', 'about 8,700', -0.1)
GY = 850
A_(S_('d08a', 1, -0.2), building_scene(S_('d08a', 1, -0.15), [R('screens in each: about', T11, T11 + 0.6, 0, 11, fI), R('kept in a day: about', T8700, T8700 + 1.0, 0, 8700, usd, True)],
                                       head=('one AMC theater, an average day (our arithmetic)', C('d08b', 0.0)),
                                       tags=[(S_('d09', 0, 0.0), 490, GY - 110, 215, GY - 160, 'before the rent', 'c'), (S_('d09', 1, 0.0), 1330, GY - 90, 1690, GY - 210, 'the staff', 'c'),
                                             (S_('d09', 2, 0.0), 1400, GY - 572, 1690, GY - 650, 'the projector', 'c')]))
P_('d10', 'd10', S_('d10', 1, -0.2), caps=[(C('d10', 0.1), S_('d10', 1, -0.3), 'that’s ', 'our arithmetic', ' again')])
P_('d10b', S_('d10', 1, -0.2), 'e01', d1=-0.6, caps=[(S_('d10', 1, 0.0), C('e01', -0.7), 'it explains ', 'every decision', ' a theater makes')], xf=0.25)

# ================= e: how Hollywood lost the theaters =================
P_('e01', 'e01', 'e02')
P_('e02', 'e02', 'e03', caps=[CP('e02', 'e03', 'once, the studios owned ', 'the theaters', '', 0.3)])
P_('e03', 'e03', 'e04', caps=[(C('e03', 0.1), S_('e03', 1, -0.2), 'they made ', 'the films', ''), (S_('e03', 1, 0.0), C('e04', -0.3), 'and they owned ', 'the screens', '')])
FRAMES = ['1948', '', '', '', '', '', '2020']
STRIP_A = A_('e04', strip_scene(C('e04', -0.2), FRAMES, [(0, 0, 0), (C('e06', 0.2), 4.4, 3.4)], head=('the studios and their theaters', C('e04', 0.0)),
                                lines=[(Wd('e04', 'the Supreme Court', -0.1), 'the Supreme Court ends it'),
                                       (S_('e05', 1, 0.0), 'they had to sell their theaters'), (C('e06', 0.2), 'for more than seventy years, the rules kept the two sides apart')]))
P_('e05', 'e05', S_('e05', 1, -0.2), caps=[(C('e05', 0.1), S_('e05', 1, -0.3), 'the studios had ', 'illegally monopolized', ' the business')])
add(S_('e05', 1, -0.2), STRIP_A, 0.3)
P_('e06a', 'e06a', S_('e06a', 1, -0.2), caps=[(C('e06a', 0.1), S_('e06a', 1, -0.3), 'a studio could not ', 'own the screens', '')])
TBB = E_('e06b', -1.0)      # the mark for this line's second sentence is off; it is spoken about a second before the line ends
A_(S_('e06a', 1, -0.2), bundle_scene(S_('e06a', 1, -0.15), Wd('e06a', 'the one it wanted', -0.2), Wd('e06a', 'a bundle of films', -0.3), Wd('e06a', 'a bundle of films', 0.1),
                                     TBB, head=('what the rules also banned', S_('e06a', 1, 0.1))))
A_('e07', strip_scene(C('e07', -0.3), FRAMES, [(0, 4.4, 0), (C('e07', -0.2), 6, 1.6)], lines=[(Wd('e07', 'a federal judge', -0.2), 'a federal judge in Manhattan ends them')], name='strip2'))
P_('e08', 'e08', 'e08a', caps=[CP('e08', 'e08a', 'studios can ', 'own theaters', ' again', 0.1)])
P_('e08a', 'e08a', 'e09', caps=[CP('e08a', 'e09', 'after a two year wind-down, the ban on ', 'bundling films', ' went too', 0.3)])
P_('e09', 'e09', 'e10', caps=[CP('e09', 'e10', 'leased by ', 'Netflix', '', 0.3)])
P_('e10', 'e10', S_('e10', 1, -0.2), caps=[(C('e10', 0.3), S_('e10', 1, -0.3), 'bought by ', 'Sony', ', 2024')])
P_('e10b', S_('e10', 1, -0.2), 'e11', caps=[(S_('e10', 1, 0.0), C('e11', -0.3), 'all ', '35', ' locations')], xf=0.25)
P_('e11', 'e11', 'f01', d1=-0.6, caps=[CP('e11', 'f01', 'the people who make the films are ', 'buying screens', ' again', 0.2, -0.7)])

import cin_b          # noqa: E402  chapters f to v
import cin_x          # noqa: E402  chapters k to r (the extension, between j and the verdict)


def is_anim(name):
    return not (name.startswith('PH') or name in ('quote', 'title', 'final'))


def report():
    SC = sorted(Hs.SC, key=lambda s: s[0])
    out, starts, last = [], [], None
    for i, (s, fn, xf) in enumerate(SC):
        n = fn.__name__
        kind = 'photo' if n.startswith('PH') else 'quote' if n == 'quote' else 'title' if n in ('title', 'final') else 'animation'
        out.append('%7.2f  %-9s %s' % (s, kind, n))
        if kind == 'animation':
            starts.append((s, n))
    gaps = [(b[0] - a[0], a[0], b[0], a[1], b[1]) for a, b in zip(starts, starts[1:])]
    return out, starts, gaps


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'photos':
        print(len(PHOTOS), ' '.join(PHOTOS))
    elif cmd == 'report':
        out, starts, gaps = report()
        print('\n'.join(out))
        print('animation starts', len(starts), 'distinct', len(set(n for _, n in starts)), sorted(set(n for _, n in starts)))
        print('longest gaps', ['%.1f (%.0f>%.0f)' % g[:3] for g in sorted(gaps, reverse=True)[:6]])
        print('photos', len(PHOTOS), 'cues', len(SFX), 'per minute %.1f' % (len(SFX) / DUR * 60))
    else:
        Hs.cli('cin')
