"""The Economics of Owning a Planet Fitness (NomicsTube, film 11, key gym): the scene list on the house library.
Every figure sits on something from a gym (gym_draw.py, gym_draw2.py): the floor seen from above, the key tag, the
black card, the strip-mall storefront, the front-desk turnstile, the alarm on the wall, pizza boxes, the dumbbell
rack, the treadmill on its pallet, the weight stack, treadmill consoles, the barbell, the clubs and their owners,
the lockers, the bank statement, the letter and the phone. No squares, no bare number cards, no source credits.
usage: gym.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos | report [file]"""
import sys, os, json
sys.path.insert(0, '/tmp/nteco/engine')
import house as Hs
from house import *
Hs.setup('/tmp/nteco/gym/vo/marks.json', accent='#8E5BD9', accent_text='#B693F0', on_accent='#FFF7E6', photo_prefix='gy_')
from gym_draw import *
from gym_draw2 import *
import gym_draw as D

DUR = Hs.DUR
TITLE = 'The economics of owning a Planet Fitness'
AL = json.load(open('/tmp/nteco/gym/vo/align.json'))
SFX = D.SFX
PHOTOS = []
RETURNS = set()      # start times of a drawing coming back after a photograph (not a new animation)

usd = lambda v: f'${int(round(v)):,}'
usd2 = lambda v: f'${v:,.2f}'
fI = lambda v: f'{int(round(v)):,}'
fB1 = lambda v: f'${v:.1f}B'
fM = lambda v: f'${v:.0f}M'
fM1 = lambda v: f'${v:.1f}M'
fMm = lambda v: f'{v:.1f}M'
pct0 = lambda v: f'{v:.0f}%'
cent = lambda v: f'{v:.0f}¢'
yr = lambda v: f'{v:.0f}'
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


def _missing(name, caps):
    def fn(c, t):
        stage(c, t)
        text(c, 'PHOTO ' + name, W / 2, 540, F6, 60, CREAM, 'c', 0.4)
        for cp in caps or ():
            cap(c, t, *cp)
    fn.__name__ = 'PH:' + name
    return fn


def HAVE(name):
    return os.path.exists(f'/tmp/nteco/photos/gy_{name}.jpg')


SLOT = {}            # slot -> (photo name, place label or None, zoom or None, focus or None): filled in below


def P_(slot, k0, k1, caps=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, z=None, f0=None, f1=None):
    """a photograph from just before line k0 to just before line k1 (or between two times)"""
    name, place, z_, f_ = (tuple(SLOT.get(slot, ('?' + slot,))) + (None, None, None))[:4]
    z, f0 = z or z_ or (1.03, 1.09), f0 or f_ or (0.5, 0.5)
    assert name not in PHOTOS, ('photo used twice', name)
    PHOTOS.append(name)
    t0, t1 = T_(k0, d0), T_(k1, d1)
    if not HAVE(name):
        add(t0, _missing(name, caps), xf)
    elif caps:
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


def BACK(t, fn, xf=0.3):
    """the same drawing coming back after a photograph"""
    RETURNS.add(round(t, 3))
    add(t, fn, xf)


def Q_(k, lines, key_line, key, who, role, t_mark, size=86, t_attr=None, d=-0.25):
    t0 = T_(k, d)
    D.cue('paper', t0 + 0.2); D.cue('marker', t_mark); D.cue('soft', t_attr or t0 + 1.2, 67)
    add(t0, quote_scene(lines, key_line, key, who, role, t0 + 0.2, t_mark, t_attr or t0 + 1.2, size=size), 0.3)


# SLOTS_BEGIN
SLOT.update({
    'a_open': ('d01', 'Melbourne, Florida'), 'a07': ('a03', 'Moline, Illinois', None, (0.5, 0.4)), 'title': ('e04', None, None, (0.5, 0.45)),
    'b01': ('j05', 'Manteca, California'), 'b03': ('h02',), 'b09': ('b03', 'Cincinnati', None, (0.5, 0.55)), 'b12': ('j06', 'Mazatlán, Mexico', None, (0.5, 0.6)),
    'c01': ('c01', 'Olympia, Washington', None, (0.4, 0.45)), 'c03': ('a07', None, None, (0.5, 0.35)), 'c05a': ('h06', 'Arlington, Virginia'), 'c06': ('a01', 'Ypsilanti Township, Michigan', None, (0.45, 0.4)),
    'c07': ('c04', 'Barksdale Air Force Base'), 'c08a': ('e06', 'Dayville, Connecticut', None, (0.45, 0.5)), 'c10': ('c10', None, None, (0.6, 0.5)), 'c10a': ('c12',), 'c10b': ('c11', None, (1.0, 1.05)),
    'c12': ('e03', 'Cranston, Rhode Island'),
    'd01': ('d03', 'Aspen Hill, Maryland'), 'd02': ('e01', 'Hadley, Massachusetts', None, (0.45, 0.5)), 'd03': ('b05', 'Waycross, Georgia', None, (0.45, 0.5)), 'd05': ('e02', 'Rhode Island Mall'),
    'd08a': ('d09',), 'd09': ('d06',), 'd11': ('d08',), 'd14': ('v03', 'Valdosta, Georgia'),
    'e01': ('b06', 'Silver Spring, Maryland'), 'e02': ('g07', 'New York Stock Exchange'), 'e05a': ('b02',), 'e10': ('g06', 'New York Stock Exchange'), 'e11': ('v05', 'Thomasville, Georgia'), 'e12': ('b01', 'Dutch Square Mall'),
    'f01': ('d04', 'Millburn, New Jersey'), 'f06c': ('f04', 'Lower Manhattan'), 'f07': ('f01', 'Financial District, New York'),
    'g01': ('g03', 'Dover, New Hampshire'), 'g02': ('g02', 'Dover, New Hampshire'), 'g03': ('g01', 'Dover, New Hampshire'), 'g03b': ('g04', 'Dover, New Hampshire'), 'g07': ('g08', 'New York Stock Exchange'),
    'h01': ('h09',), 'h04': ('h04', 'Geneva, 2020'), 'h05a': ('v02', 'Griffin, Georgia'), 'h06': ('h05', 'Los Angeles'), 'h06c': ('h10', 'Portland, Oregon'), 'h07': ('h08', 'New York'),
    'i01': ('i06',), 'i03': ('i05', 'Shelburne, Vermont'), 'i06': ('f02', 'Lower Manhattan'),
    'j01': ('j01', 'Knoxville, Tennessee'), 'j02': ('j02', 'Wheaton, Maryland'), 'j03': ('v04', 'Tifton, Georgia'), 'j05': ('b07', 'Boston'), 'j06': ('a08', 'Penn Hills, Pennsylvania', (1.1, 1.17), (0.62, 0.4)),
    'v01': ('e07',), 'v02': ('d05', 'Hillandale, Maryland'), 'v04': ('v01', 'Tallahassee, Florida'), 'v05': ('d02', 'Orlando, Florida'), 'v05a': ('c02',),
    'v06': ('c06', None, None, (0.4, 0.6)), 'v07': ('a06', 'Manitowoc, Wisconsin', None, (0.6, 0.5)), 'final': ('a04', None, None, (0.5, 0.5)),
})
# SLOTS_END

# ================= a: cold open =================
P_('a_open', 0.0, C('a02', -0.3), caps=[(Wd('a01', 'about 20,000', -0.1), C('a02', -0.4), 'about ', '20,000', ' square feet')], xf=0, z=(1.08, 1.02))
T300, T7K = Wd('a02', 'about 300', 0.0), Wd('a03', '7,000', -0.4)
A_('a02', floor_scene(C('a02', -0.2), [R('room for about', T300, T300 + 1.0, 0, 300, fI), R('members: more than', T7K, T7K + 1.2, 0, 7000, fI, True)],
                      t_lit=T300, queue=(C('a04', 0.2), C('a05', -0.1)), dim=(C('a05', 0.1), 36), head=('one club, seen from above', C('a02', 0.0)),
                      lines=[(C('a04', 0.3), 'if they all came on the same evening, most would never get through the door'), (C('a05', 0.0), 'they don’t turn up')]))
T26 = Wd('a06', '26 years', -0.2)
A_('a06', tag_scene(C('a06', -0.2), [(C('a06', -0.2), C('a06', -0.2), 10, 10, usd)], [R('the same price for', T26, T26 + 0.9, 0, 26, lambda v: f'{v:.0f} years', True)],
                    head=('the basic membership', C('a06', 0.0)), lines=[(Wd('a06', 'the price of', -0.1), 'the price of not turning up')]))
P_('a07', 'a07', E_('a09', 0.5), d1=0, z=(1.02, 1.1), caps=[CP('a07', 'a08', 'so how does a 10 dollar gym ', 'make money', '?', 0.1, -0.2), CP('a08', 'a09', 'and who gets ', 'to keep it', '?', 0.0)])
PHOTOS.append(SLOT.get('title', ('?title',))[0])
D.cue('title', E_('a09', 0.75))
add(E_('a09', 0.5), title_scene(PHOTOS[-1], [['The', 'economics', 'of'], ['owning', 'a', 'Planet', 'Fitness']], E_('a09', 0.5), C('b01', -0.3),
                                1.02, 1.07, (SLOT.get('title', (0, 0, 0, None)) + (None,) * 4)[3] or (0.5, 0.5), None, 0.8) if HAVE(PHOTOS[-1]) else _missing('title', None), 0.5)

# ================= b: the price =================
P_('b01', 'b01', 'b02')
T98, T24, T15 = Wd('b02', '1998', -0.2), Wd('b02', '2024', -0.2), Wd('b04', '15', -0.2)
TAG_B = A_(C('b02', 1.3), tag_scene(C('b02', 1.35), [(C('b02', 1.3), C('b02', 1.3), 10, 10, usd), (T15, T15 + 0.6, 10, 15, usd)],
                            [R('from', 0, 0, 1998, 1998, yr),
                             R('until the summer of', T24 - 0.9, T24 + 0.3, 1998, 2024, yr, False, more=[('the same price for', C('b03', 0.0), C('b03', 0.8), 0, 26, lambda v: f'{v:.0f} years'), ('since the summer of', T15, T15 + 0.1, 2024, 2024, yr)])],
                            head=('the basic membership', C('b02', 1.5)), lines=[(C('b04', 0.0), 'for new members, now'), (C('b05', 0.1), 'but that’s not the membership most people have')], name='tag2'))
P_('b03', S_('b03', 1, -0.25), 'b04', caps=[(S_('b03', 1, 0.0), C('b04', -0.3), 'through three recessions ', 'and a pandemic', '')], d0=0)
BACK(C('b04', -0.25), TAG_B)
T2OF3, T2499, T49, T349 = C('b06', 0.1), S_('b06', 1, 0.1), Wd('b07', '49 dollars', -0.2), Wd('b08', '349', -0.3)
A_('b06', blackcard_scene(C('b06', -0.2), [(T2499, T2499 + 0.9, 0, 24.99, usd2)], T2OF3,
                          [R('the annual fee, on top', T49, T49 + 0.7, 0, 49, usd), R('a year: about', T349, T349 + 0.9, 0, 349, usd, True)],
                          head=('the Black Card', C('b06', 0.3)), lines=[(S_('b08', 1, -0.2), 'our arithmetic: twelve months, and the annual fee')]))
P_('b09', 'b09', 'b10', z=(1.02, 1.11), caps=[(C('b09', 0.3), S_('b09', 1, -0.2), 'last year: ', '20.8 million', ' members'), (S_('b09', 1, 0.0), C('b10', -0.3), 'in ', '2,896', ' clubs')])
T53, T18, T21 = Wd('b10', '5.3', -0.2), Wd('b11', '1.8', -0.2), Wd('b11', 'about 21', 0.0)
A_('b10', store_scene(C('b10', -0.2), [R('all of the clubs|took in', T53, T53 + 0.9, 0, 5.3, fB1), R('each club:|about', T18, T18 + 0.9, 0, 1.8, fM1),
                                       R('a month, from each|member: about', T21, T21 + 0.8, 0, 21, usd, True)],
                      head=('Planet Fitness clubs, last year', C('b10', 0.0)),
                      lines=[(C('b11a', 0.1), 'less than a phone bill'), (S_('b11a', 1, 0.0), 'less than most people’s streaming')]))
P_('b12', 'b12', 'c01', d1=-0.6, caps=[(C('b12', 0.1), S_('b12', 1, -0.15), 'no single member ', 'matters', ''), (S_('b12', 1, 0.0), C('c01', -0.8), 'the number of them ', 'does', '')])

# ================= c: the members who don't come =================
P_('c01', 'c01', 'c02', d0=-0.6)
T208, T2896, T72 = C('c02', 0.9), S_('c02', 1, 0.1), Wd('c02', 'About 7,200', 0.2)
A_(C('c02', 0.7), turnstile_scene(C('c02', 0.75), [R('members', T208, T208 + 0.8, 0, 20.8, fMm), R('clubs', T2896, T2896 + 0.9, 0, 2896, fI),
                                           R('members for every|club: about', T72, T72 + 1.0, 0, 7200, fI, True)], head=('do the division', C('c02', 0.9))))
P_('c03', 'c03', S_('c03', 1, -0.2), caps=[(C('c03', 0.2), S_('c03', 1, -0.3), 'in 2014, a reporter put ', 'two numbers', ' side by side')])
T65, T300C = Wd('c03', 'About 6,500', 0.2), Wd('c03', 'Room for', 0.3)
A_(S_('c03', 1, -0.2), floor_scene(S_('c03', 1, -0.15), [R('members a gym: about', T65, T65 + 1.0, 0, 6500, fI, True), R('room for about', T300C, T300C + 0.8, 0, 300, fI)],
                                   t_lit=T300C, dim=(C('c05', 0.3), 36), head=('the reporter’s two numbers', S_('c03', 1, 0.0)),
                                   lines=[(C('c04', 0.2), 'more than twenty times as many members as it can hold'), (C('c05', 0.1), 'it only works if most of them stay home')], name='floor2'))
P_('c05a', 'c05a', 'c05b', caps=[CP('c05a', 'c05b', 'most gyms lose about ', 'half their members', ' every year', 0.6)])
T3RD, TLV, TBK = Wd('c05b', 'about a third', -0.1), S_('c05b', 1, 0.0), S_('c05b', 2, 0.0)
A_('c05b', turnstile_scene(C('c05b', -0.2), [R('members before,|of the people who join: about', T3RD, T3RD + 0.1, 0, 0, const('a third'), True)],
                           spins=[(TLV, TLV + 0.7, -2), (TBK, TBK + 0.7, 2)], lamps=[(TLV, 'out'), (TBK, 'in')],
                           head=('Planet Fitness, on the people who join', C('c05b', 0.0)), lines=[(TLV, 'they leave'), (TBK, 'and they come back')], name='turnstile2'))
P_('c06', 'c06', 'c07', caps=[CP('c06', 'c07', 'built for the people ', 'who stay home', '', 0.3)])
P_('c07', 'c07', 'c08', caps=[(S_('c07', 1, 0.0), C('c08', -0.3), 'the ', '80 percent', ' of people who don’t belong to a gym at all')])
Q_('c08', ['…first-time or occasional', 'gym users'], 0, 'first-time or occasional', 'Planet Fitness', 'its annual report for 2020', C('c08', 0.5), size=96, t_attr=S_('c08', 1, 0.0))
P_('c08a', 'c08a', 'c09', z=(1.02, 1.11), caps=[(C('c08a', 0.1), S_('c08a', 1, -0.2), 'almost ', 'nine in ten', ' now join online, or on the app'),
                                               (S_('c08a', 1, 0.0), C('c09', -0.3), 'many have ', 'never seen', ' the inside of the club')])
A_('c09', alarm_scene(C('c09', -0.2), Wd('c09', 'drops a weight', -0.35), Wd('c09', 'the Lunk', -0.25), head=('an alarm on the wall', C('c09', 0.1)),
                      lines=[(Wd('c09', 'that goes off', 0.0), 'it goes off if somebody grunts, or drops a weight')]))
P_('c10', 'c10', 'c10a', caps=[CP('c10', 'c10a', 'the first Monday of every month: ', 'free pizza', '', 0.3)])
TSORRY = Wd('c10a', 'and the owners', -0.1)
P_('c10a', 'c10a', 'c10b', z=(1.02, 1.11), caps=[(C('c10a', 0.1), TSORRY - 0.1, 'it began in ', '1999', ', when one club lost its hot water for a day'),
                                                  (TSORRY + 0.1, C('c10b', -0.3), 'the owners bought pizza ', 'to say sorry', '')])
P_('c10b', 'c10b', C('c11', 0.3), d1=0, caps=[(C('c10b', 0.1), C('c11', 0.0), 'on the second Tuesday: ', 'bagels', '')])
T9M = Wd('c11', 'nine million', -0.2)
A_(C('c11', 0.3), pizza_scene(C('c11', 0.3), T9M - 0.5, T9M + 0.8, lambda u: f'{9 * u:.0f} million', 'more than', 'slices of pizza a year',
                      head=('free pizza, the first Monday of every month', C('c11', 0.5)), lines=[(S_('c11', 1, 0.0), 'from a gym')]))
P_('c12', 'c12', 'c13', caps=[CP('c12', 'c13', 'the man who ran the company ', 'for a decade', '', 0.1, -0.2)], d1=-0.15)
Q_('c13', ['I compare it to mowing my lawn.', 'I don’t want to do it.', 'I know I have to.'], 0, 'mowing my lawn', 'Chris Rondeau',
   'then chief executive of Planet Fitness, Fortune, 21 November 2013', Wd('c13', 'mowing', 0.1), size=84, t_attr=E_('c13', -0.8), d=-0.15)

# ================= d: one club's books =================
P_('d01', 'd01', 'd02')
P_('d02', 'd02', 'd03', z=(1.02, 1.1), caps=[(C('d02', 0.1), S_('d02', 1, -0.2), 'almost ', 'nine out of ten', ' clubs don’t belong to Planet Fitness'),
                                             (S_('d02', 1, 0.0), C('d03', -0.3), 'they belong to ', 'franchisees', '')])
P_('d03', 'd03', 'd04', caps=[(Wd('d03', 'between', -0.4), C('d04', -0.3), 'to open one: between ', '$1.3 and $5.4 million', '')])
T19, T13, T27 = Wd('d04', '1.9', -0.3), Wd('d04a', 'about 1.3', 0.0), Wd('d04a', 'about 2.7', 0.0)
A_('d04', store_scene(C('d04', -0.2), [R('the bottom third|of clubs: about', T13, T13 + 0.8, 0, 1.3, fM1), R('dues collected|in a year: about', T19, T19 + 0.9, 0, 1.9, fM1, True),
                                       R('the top third:|about', T27, T27 + 0.8, 0, 2.7, fM1)], head=('a typical franchised club', C('d04', 0.0)), name='storefront2'))
P_('d05', 'd05', 'd06', caps=[(C('d05', 0.1), S_('d05', 1, -0.15), 'then ', 'the bills', ' start'), (S_('d05', 1, 0.0), C('d06', -0.3), 'the first ones go to ', 'Planet Fitness', '')])
T7R, T2N, T3N, T7L = Wd('d06', '7 percent', -0.2), Wd('d07', '2 percent', -0.2), Wd('d07', 'going to 3', 0.2), Wd('d08', 'about 7', 0.0)
T130, T170 = Wd('d08a', 'about 130,000', 0.0), Wd('d08a', 'about 170,000', 0.0)
RACK = A_('d06', rack_scene(C('d06', -0.2), [(540, [(0, 7, 0)], pct0, 'the royalty|of every dollar of dues', T7R, 'acc'),
                                             (960, [(0, 2, 0), (T3N, 3, 0.6)], pct0, 'national advertising|the brand’s fund', T2N, 'acc'),
                                             (1380, [(0, 7, 0)], pct0, 'local marketing|the owner has to spend it: about', T7L, 'dim')],
                            amounts=[(380, 700, T130, '$130,000', 'a year: about'), (800, 1540, T170, '$170,000', 'the advertising: about')],
                            head=('what a franchisee owes first', C('d06', 0.0)),
                            lines=[(T130 - 0.3, 'on $1.9 million of dues'), (S_('d08a', 2, 0.0), 'on $1.9 million of dues: our arithmetic')]))
P_('d08a', 'd08a', T130 - 0.35, caps=[(C('d08a', 0.0), T130 - 0.5, 'on ', '$1.9 million', ' of dues')])
BACK(T130 - 0.35, RACK)
P_('d09', 'd09', C('d10', 1.0), d1=0, caps=[(C('d09', 0.0), C('d10', 0.7), 'then ', 'the machines', '')])
A_(C('d10', 1.0), pallet_scene(C('d10', 1.0), [('bought by', 'the franchisee', C('d10', 1.2)), ('sold by', 'Planet Fitness', Wd('d10', 'from Planet', -0.2)),
                                        ('to be replaced every', '5 to 9 years', Wd('d10', 'every five', -0.2)),
                                        ('the equipment for one club: almost', '$1 million', Wd('d10a', 'almost a million', -0.1), True)],
                       head=('the treadmills', C('d10', 1.2))))
P_('d11', 'd11', 'd12', z=(1.02, 1.1), caps=[(C('d11', 0.1), S_('d11', 1, -0.2), 'what it doesn’t need is ', 'many people', ''),
                                             (S_('d11', 1, 0.0), C('d12', -0.3), 'machines, a front desk, and ', 'a cleaning crew', '')])
T43, T35 = Wd('d12', 'almost 43', 0.0), Wd('d12', 'about 35', -0.1)
A_('d12', stack_scene(C('d12', -0.2), [(0, 0, 0), (T43 - 0.9, 43, 1.2), (T35 - 1.1, 35, 1.2)], cent,
                      [(T43 - 1.0, 'kept of every dollar,|before head office costs: almost'), (S_('d12', 1, 0.0), 'take out a 7% royalty,|and that’s about')],
                      band=43, head=('the clubs Planet Fitness runs itself', C('d12', 0.0))))
T66 = Wd('d13', '660,000', -0.4)
A_('d13', store_scene(C('d13', -0.2), [R('dues, a year:|about', 0, 0, 1.9, 1.9, fM1), R('kept, of every|dollar: about', 0, 0, 35, 35, cent),
                                       R('left, a year:|about', T66, T66 + 1.0, 0, 660000, usd, True)], head=('a typical franchised club', C('d13', 0.0)),
                      lines=[(S_('d13', 1, -0.2), 'our arithmetic')], name='storefront3'))
TVG = Wd('d14', "it's a very", -0.1)
P_('d14', 'd14', 'e01', d1=-0.6, z=(1.02, 1.11), caps=[(C('d14', 0.1), TVG - 0.1, 'most of the customers ', 'don’t show up', ''), (TVG + 0.1, C('e01', -0.8), 'and it’s ', 'a very good one', '')])

# ================= e: the franchisor =================
P_('e01', 'e01', 'e02', d0=-0.6)
P_('e02', 'e02', 'e03', caps=[(Wd('e02', 'took in', -0.2), C('e03', -0.3), 'Planet Fitness itself took in ', '$1.3 billion', '')])
T468, T546, T310 = C('e03', 0.1), C('e04', 0.1), Wd('e05', '310', -0.2)
A_('e03', treads_scene(C('e03', -0.2), [R('royalties and fees|from franchisees', T468, T468 + 0.9, 0, 468, fM), R('the clubs|it runs itself', T546, T546 + 0.9, 0, 546, fM),
                                        R('selling|equipment', T310, T310 + 0.9, 0, 310, fM, True)], hot=(2, S_('e05', 1, -0.1)),
                       head=('where Planet Fitness’s $1.3 billion came from, last year', C('e03', 0.0)), lines=[(S_('e05', 1, 0.0), 'sold to its own franchisees')]))
P_('e05a', 'e05a', 'e07', z=(1.02, 1.12), caps=[CP('e05a', 'e06', 'almost ', 'a quarter', ' of the company’s revenue', 0.1, -0.2), (C('e06', 0.1), S_('e06', 1, -0.2), 'the treadmill is ', 'a product', ''), (S_('e06', 1, 0.0), S_('e06', 2, -0.1), 'the customer isn’t ', 'the member', ''),
                              (S_('e06', 2, 0.0), C('e07', -0.3), 'it’s ', 'the owner of the gym', '')])
T3P, T67, T7P = Wd('e07', 'a little over 3', 0.5), Wd('e08', '6.7', -0.1), Wd('e08', 'at 7', 0.1)
fPC = lambda v: f'{v:.0f}%' if abs(v - round(v)) < 0.04 else f'{v:.1f}%'
A_('e07', barbell_scene(C('e07', -0.2), [(0, 0, 0), (T3P - 0.5, 3, 0.7), (T67 - 0.7, 6.7, 1.1), (T7P - 0.2, 7, 0.4)], fPC,
                        [(C('e07', 0.1), 'the royalty'), (S_('e07', 1, 0.0), 'the average club paid, 2015:|a little over'), (C('e08', 0.0), 'the average club paid,|last year'),
                         (S_('e08', 1, 0.0), 'every new agreement|is written at')],
                        head=('the royalty, as a share of a club’s dues', C('e07', 0.0)), lines=[(C('e09', 0.1), 'the share has more than doubled in ten years')]))
P_('e10', 'e10', 'e11', z=(1.02, 1.1), caps=[(Wd('e10', '220', -0.3), S_('e10', 1, -0.2), 'Planet Fitness made ', '$220 million', ' last year'),
                                             (S_('e10', 1, 0.0), C('e11', -0.3), 'without lifting ', 'most of the weights', '')])
P_('e11', 'e11', 'e12', z=(1.02, 1.11), caps=[(C('e11', 0.2), S_('e11', 1, -0.2), 'it still owns ', '292', ' clubs of its own'), (S_('e11', 1, 0.3), C('e12', -0.3), 'it is considering ', 'selling those', ' to franchisees too')])
P_('e12', 'e12', 'f01', d1=-0.6, caps=[(C('e12', 0.0), S_('e12', 1, -0.15), 'fewer ', 'gyms', ' to run'), (S_('e12', 1, 0.0), C('f01', -0.8), 'more ', 'royalties', ' to collect')])

# ================= f: who owns them =================
P_('f01', 'f01', 'f03', d0=-0.6, caps=[(C('f01', 0.1), C('f02', -0.2), 'so can you just go and ', 'open one', '?'), (C('f02', 0.0), C('f03', -0.3), '', 'not really', '')])
T2604, T86, T30, T208B = Wd('f03', '2,604', -0.2), Wd('f03', '86', -0.3), Wd('f04', 'about 30', 0.0), Wd('f05', '208', -0.3)
LEG = 'each storefront: about 10 clubs (the sizes of the groups are an illustration)'
A_('f03', cluster_scene(C('f03', -0.2), [(T2604, T2604 + 1.0, 0, 2604, fI), (T86, T86 + 0.8, 0, 86, fI)], [(C('f03', 0.0), 'franchised clubs'), (T86 - 0.4, 'the groups that own them: just')],
                        t_group=T86 - 0.8, big=(T208B, 'the biggest group: 208 clubs'), legend=LEG, lines=[(T30, 'about 30 clubs a group (our arithmetic)')]))
A_('f06', cluster_scene(C('f06', -0.2), [(C('f06', -0.2), C('f06', -0.1), 130, 130, fI), (S_('f06', 1, 0.2), S_('f06', 1, 1.6), 130, 86, fI)],
                        [(C('f06', -0.2), 'groups, five years ago: about'), (S_('f06', 1, 0.0), 'groups now:')], t_group=C('f06', -9), big=(C('f06', -9), 'the biggest group: 208 clubs'),
                        legend=LEG, lines=[(S_('f06', 1, 0.2), 'the big ones have been buying the small ones')], name='cluster2'))
P_('f06c', S_('f06', 2, -0.2), 'f07', d0=0, caps=[(S_('f06', 2, 0.1), C('f07', -0.3), 'and private equity firms have been ', 'buying the big ones', '')])
P_('f07', 'f07', 'g01', d1=-0.6, caps=[CP('f07', 'g01', 'the neighborhood gym is owned by ', 'an investment fund', '', 0.2, -0.9)])

# ================= g: where it came from =================
P_('g01', 'g01', 'g02', d0=-0.6)
P_('g02', 'g02', 'g03', caps=[(Wd('g02', '1992', -0.2), C('g03', -0.3), '', '1992', ': one failing gym in Dover, New Hampshire')])
P_('g03', 'g03', S_('g03', 1, -0.2), caps=[(C('g03', 0.1), S_('g03', 1, -0.3), 'the founders tried ', 'the usual business', ' first')])
P_('g03b', S_('g03', 1, -0.2), 'g04', d0=0, xf=0.25, caps=[(S_('g03', 1, 0.2), C('g04', -0.3), 'then they cut the price to ', 'almost nothing', '')])
T16S, T16P = Wd('g06', '16 dollars', -0.2), Wd('g07', 'almost 16', 0.0)
TWHO = Wd('g07', 'who had been', -0.2)
LOCK = A_('g04', lockers_scene(C('g04', -0.2), [('1992', C('g04', -5), 'one failing|gym in Dover,|New Hampshire', None), ('2003', Wd('g04', '2003', -0.3), 'it starts|franchising', None),
                                                ('2012', C('g05', 0.0), 'a private equity|firm buys|a majority', None), ('2015', C('g06', 0.0), 'it goes public', (T16S, '$16', 'a share')),
                                                ('2023', Wd('g07', 'September', -0.2), 'the board|pushes out the|chief executive', (T16P, '16%', 'off the shares,|in a day', 'almost'))],
                               head=('Planet Fitness', C('g04', 0.0))))
P_('g07', TWHO, T16P - 0.9, d0=0, caps=[(TWHO + 0.2, T16P - 1.0, 'with the company for ', 'thirty years', '')])
BACK(T16P - 0.9, LOCK)

# ================= h: 2020 =================
P_('h01', 'h01', 'h02', d0=-0.6, caps=[CP('h01', 'h02', 'the year a gym is ', 'not supposed to survive', '', 0.3)])
TCL, T41, T407 = S_('h02', 1, 0.3), Wd('h03', '41 percent', -0.2), Wd('h03', '407', -0.2)
A_('h02', store_scene(C('h02', -0.2), [R('March 2020:|every club in the world', TCL, TCL + 0.1, 0, 0, const('closed'), True), R('revenue,|that year', T41, T41 + 0.8, 0, 41, lambda v: f'−{v:.0f}%'),
                                       R('revenue, 2020', T407, T407 + 0.8, 0, 407, fM)], dark=TCL, head=('Planet Fitness, 2020', C('h02', 0.0)), name='storefront_shut'))
P_('h04', 'h04', S_('h04', 1, -0.25), caps=[(C('h04', 0.3), S_('h04', 1, -0.35), 'into the shutdown: about ', '14.4 million', ' members')])
T135 = Wd('h04', '13 and a half', -0.2)
A_(S_('h04', 1, -0.25), turnstile_scene(S_('h04', 1, -0.2), [R('into the shutdown: about', 0, 0, 14.4, 14.4, fMm), R('at the end of the year', T135, T135 + 1.0, 14.4, 13.5, fMm, True)],
                                        head=('Planet Fitness members, 2020', S_('h04', 1, 0.0)),
                                        lines=[(C('h05', 0.1), 'the gyms were shut for months'), (S_('h05', 1, 0.0), 'and it lost about one member in sixteen')], name='turnstile3'))
P_('h05a', 'h05a', 'h06', caps=[(C('h05a', 0.1), S_('h05a', 1, -0.2), 'a year later: ', '15.2 million', ''), (S_('h05a', 1, 0.0), C('h06', -0.3), 'more than ', 'before the shutdown', '')])
P_('h06', 'h06', S_('h06', 2, -0.2), d1=0, caps=[(C('h06', 0.0), S_('h06', 1, -0.2), 'its rivals ', 'did worse', ''), (S_('h06', 1, 0.0), S_('h06', 2, -0.3), 'Gold’s Gym: bankruptcy, ', 'May 2020', '')])
P_('h06c', S_('h06', 2, -0.2), 'h07', d0=0, xf=0.25, caps=[(S_('h06', 2, 0.0), C('h07', -0.3), '24 Hour Fitness: ', 'June 2020', '')])
P_('h07', 'h07', 'h07a', caps=[CP('h07', 'h07a', '2024: ', 'Blink Fitness', ' followed', 0.0)])
T200, T10H = Wd('h07a', 'more than 200', -0.2), Wd('h08', 'A 10 dollar', -0.1)
A_('h07a', tags_scene(C('h07a', -0.2), [('$200+', 'a month', T200 - 0.3, 'the top of the market|a membership can cost more than'), ('$10', 'a month', T10H, 'a 10 dollar gym')],
                      head=('two ways to sell a gym', C('h07a', 0.0)),
                      lines=[(C('h08', 0.1), 'an expensive gym needs its members to feel they’re getting their money’s worth'), (T10H + 0.3, 'a 10 dollar gym just needs them not to cancel')]))

# ================= i: cancelling =================
P_('i01', 'i01', 'i02', d0=-0.6, caps=[CP('i01', 'i02', 'for a long time, ', 'cancelling', ' was the hard part', 0.3)])
T87 = Wd('i02', '87 percent', -0.3)
A_('i02', statement_scene(C('i02', -0.2), C('i02', 0.2), (T87, T87 + 0.9, 87, pct0), 'almost', 'of payments are pulled|straight from a bank account',
                          head=('the dues don’t go on a card', C('i02', 0.0))))
P_('i03', 'i03', 'i04', caps=[(C('i03', 0.0), S_('i03', 1, -0.15), 'a card ', 'expires', ''), (S_('i03', 1, 0.0), C('i04', -0.3), 'a bank account ', 'doesn’t', '')])
A_('i04', cancel_scene(C('i04', -0.2), Wd('i04', 'walk into', -0.3), S_('i04', 1, -0.1), C('i05', 0.1), Wd('i05', 'cancel online', 0.1), head=('how to stop the payments', C('i04', 0.0)),
                       lines=[(S_('i05', 1, 0.2), 'members across the country can now cancel online')]))
P_('i06', 'i06', S_('i06', 1, 0.15), d1=0, caps=[(C('i06', 0.1), S_('i06', 1, 0.0), 'the company told investors ', 'what happened next', '')])
Q_(S_('i06', 1, 0.15), ['…modestly higher attrition'], 0, 'modestly', 'Planet Fitness', 'to investors, on its earnings call, February 2026', C('i07', 0.1), size=104, t_attr=C('i07', 0.6), d=0)

# ================= j: now =================
P_('j01', 'j01', 'j02', d0=-0.6)
P_('j02', 'j02', 'j03', caps=[(C('j02', 0.1), S_('j02', 1, -0.2), '', '81 million', ' Americans belonged to a gym last year'), (S_('j02', 1, 0.0), C('j03', -0.3), 'about ', 'one in four', '')])
P_('j03', 'j03', 'j04', z=(1.02, 1.11), caps=[(Wd('j03', '21 and', -0.3), C('j03a', -0.2), 'Planet Fitness now has ', '21.5 million', ' members'),
                                             (Wd('j03a', 'it added', -0.2), C('j04', -0.3), 'last year alone, it added ', '1.1 million', '')])
T45, T1P = C('j04', 0.7), Wd('j04', 'to about 1', 0.0)
A_('j04', console_scene(C('j04', -0.2), 'growth at its existing clubs:|the forecast for this year', [(T45, '4 to 5%'), (T1P, 'about 1%')],
                        [(C('j04', -0.2), 560), (Wd('j04', 'slowed', 0.0), 70)], head=('this year', C('j04', 0.0)),
                        lines=[(Wd('j04', 'slowed', 0.2), 'growth slowed to almost nothing'), (S_('j04', 1, 0.0), 'the company cut its forecast')]))
P_('j05', 'j05', 'j06', d0=0.15, z=(1.02, 1.1), caps=[(C('j05', 0.45), S_('j05', 1, -0.2), 'the plan: the Black Card at ', '$29.99', ''), (S_('j05', 1, 0.0), C('j06', -0.3), 'in May, ', 'it paused', '')])
P_('j06', 'j06', 'j07', caps=[CP('j06', 'j07', 'nobody thought about ', 'ten dollars', '', 0.6)])
A_('j07', tags_scene(C('j07', -0.2), [('$10', 'a month', C('j07', -0.2), 'for 26 years', 1.0), ('$15', 'a month', Wd('j07', '15', -0.25), 'the basic membership'),
                                      ('$25', 'a month', Wd('j07', '25', -0.25), 'the Black Card'), ('$30', 'a month', Wd('j07', '30', -0.25), 'the Black Card,|as it was planned')],
                     s=0.82, cy=440, lines=[(Wd('j07', 'people start', 0.0), 'people start to notice what they’re paying for')], name='tagrow'))

# ================= v: the verdict =================
P_('v01', 'v01', 'v02', d0=-0.6)
P_('v02', 'v02', 'v03', caps=[(C('v02', 0.0), S_('v02', 1, -0.15), 'a few ', 'million dollars', ''), (S_('v02', 1, 0.0), C('v03', -0.3), 'and usually, about ', '29 other gyms', '')])
T7KV = Wd('v03', '7,000', -0.7)
A_('v03', floor_scene(C('v03', -0.2), [R('a room for', 0, 0, 300, 300, fI), R('sold to', T7KV, T7KV + 0.6, 0, 7000, fI, True)], t_lit=C('v03', -0.1), name='floor3'))
TNINE, TSET = Wd('v04', 'nine more', -0.1), Wd('v04', 'and a new set', -0.1)
P_('v04', 'v04', 'v05', z=(1.02, 1.1), caps=[(C('v04', 0.0), TNINE - 0.1, '', 'seven percent', ' to the brand'), (TNINE, TSET - 0.1, 'nine more for ', 'the advertising', ''),
                                             (TSET + 0.1, C('v05', -0.3), 'and a new set of ', 'treadmills', ' when the brand says so')])
P_('v05', 'v05', 'v05a', d1=-0.1, caps=[(C('v05', 0.1), C('v05a', -0.2), 'about ', '35 cents', ' of every dollar left at the end')])
P_('v05a', 'v05a', 'v06', d0=-0.1, z=(1.02, 1.11), caps=[(C('v05a', 0.2), S_('v05a', 1, -0.2), 'the brand sells you the franchise, ', 'the advertising and the machines', ''),
                                                         (S_('v05a', 1, 0.0), C('v06', -0.3), 'and takes its share ', 'before you count yours', '')])
P_('v06', 'v06', 'v07', z=(1.02, 1.1), caps=[(C('v06', 0.1), S_('v06', 1, -0.2), 'one of the best businesses ', 'in fitness', ''),
                                             (S_('v06', 1, 0.0), C('v07', -0.3), 'as long as most of the members ', 'stay on the couch', '')])
P_('v07', 'v07', 'v08', caps=[CP('v07', 'v08', 'nobody is paying for ', 'the gym', '', 0.0)])
PHOTOS.append(SLOT.get('final', ('?final',))[0])
add(C('v08', -0.3), final_scene(PHOTOS[-1], TITLE, C('v08', -0.3), E_('v08', 0.9), 1.0, 1.1, (SLOT.get('final', (0, 0, 0, None)) + (None,) * 4)[3] or (0.5, 0.5), None, 0.9)
    if HAVE(PHOTOS[-1]) else _missing('final', None), 0.5)

import gym_x          # noqa: E402  chapters k to r (the extension, between j and the verdict)


def report():
    SC = sorted(Hs.SC, key=lambda s: s[0])
    out, starts = [], []
    for i, (s, fn, xf) in enumerate(SC):
        n = fn.__name__
        kind = 'photo' if n.startswith('PH') else 'quote' if n == 'quote' else 'title' if n in ('title', 'final') else 'animation'
        e = SC[i + 1][0] if i + 1 < len(SC) else DUR
        back = kind == 'animation' and round(s, 3) in RETURNS
        out.append('%7.2f %5.2f  %-9s %s%s' % (s, e - s, kind, n, '  (returns)' if back else ''))
        if kind == 'animation' and not back:
            starts.append((s, n))
    gaps = [(b[0] - a[0], a[0], b[0], a[1], b[1]) for a, b in zip(starts, starts[1:])]
    tot = {}
    for i, (s, fn, xf) in enumerate(SC):
        n = fn.__name__
        kind = 'photo' if n.startswith('PH') else 'quote' if n == 'quote' else 'title' if n in ('title', 'final') else 'animation'
        tot[kind] = tot.get(kind, 0) + (SC[i + 1][0] if i + 1 < len(SC) else DUR) - s
    return out, starts, gaps, tot


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'photos':
        print(len(PHOTOS), ' '.join(PHOTOS))
    elif cmd == 'report':
        out, starts, gaps, tot = report()
        txt = ['\n'.join(out), '',
               'animation starts %d, distinct drawings %d' % (len(starts), len(set(n.rstrip('0123456789').split('_')[0] for _, n in starts))),
               'gaps between animation starts (s): ' + ' '.join('%.0f' % g[0] for g in gaps),
               'longest gaps: ' + ', '.join('%.1f (%.0f > %.0f)' % g[:3] for g in sorted(gaps, reverse=True)[:6]),
               'seconds by kind: ' + ', '.join('%s %.0f (%.0f%%)' % (k, v, 100 * v / DUR) for k, v in sorted(tot.items())),
               'photos %d, sound cues %d (%.1f a minute)' % (len(PHOTOS), len(SFX), len(SFX) / DUR * 60)]
        print('\n'.join(txt))
        if len(sys.argv) > 2:
            open(sys.argv[2], 'w').write('\n'.join(txt) + '\n')
    else:
        Hs.cli('gym')
