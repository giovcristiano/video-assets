"""The Economics of Owning a Gas Station (NomicsTube, film 6): the first three minutes, scene list on the house library.
Second cut (26 Nov 2026): every figure sits on something from a gas station (gas_draw2.py); no squares, no bare number cards.
usage: gas.py list | stills <t,t,...> <tag> [cols] | mid [a b] | render <a> <b> <out.mp4> | photos"""
import sys, json
sys.path.insert(0, '/home/claude/eco/engine')
import house as Hs
from house import *
Hs.setup('/home/claude/eco/gas/vo/marks.json', accent='#F2711C', accent_text='#FF9A4D', on_accent='#1B1713', photo_prefix='g_')
from gas_draw2 import *
from sub_draw import headline_scene

DUR = Hs.DUR
TITLE = 'The economics of owning a gas station'
AL = json.load(open('/home/claude/eco/gas/vo/align.json'))
usd = lambda v: f'${int(round(v)):,}'
fB1 = lambda v: f'${v:.1f}B'
pct0 = lambda v: f'{v:.0f}%'
pct1 = lambda v: f'{v:.1f}%'
NACS = 'NACS (the convenience store association), 2025 data'
EIA = 'U.S. Energy Information Administration, 2025 average'
PHOTOS = []


def Wd(k, needle, d=0.0):
    """estimated time a phrase starts inside line k (by its place in the sentence)"""
    for i, s in enumerate(AL[k]['sent']):
        j = s['text'].find(needle)
        if j >= 0:
            t0, t1 = Hs.MK[k]['sent'][i], Hs.MK[k]['send'][i]
            return t0 + (t1 - t0) * j / max(1, len(s['text'])) + d
    raise KeyError((k, needle))


def P_(name, k0, k1, place=None, z=(1.03, 1.09), f0=(0.5, 0.5), f1=None, d0=-0.3, d1=-0.25, xf=0.35, shade=0.55, caps=None):
    """a photograph from just before line k0 to just before line k1 (or between two times)"""
    assert name not in PHOTOS, ('photo used twice', name)
    PHOTOS.append(name)
    t0 = (C(k0, d0) if isinstance(k0, str) else k0)
    t1 = (C(k1, d1) if isinstance(k1, str) else k1)
    if caps:
        add(t0, photo_cap(name, t0, t1, z[0], z[1], f0, f1, place, caps, max(shade, 0.7)), xf)
    else:
        add(t0, PH(name, t0, t1, z[0], z[1], f0, f1, place, shade), xf)


def NW(k, needle, v, fmt, line, size=300, foot=None, v0=0, dur=0.9, d=0.0, pre=None, more=()):
    """one counting figure that lands on a phrase of line k. pre: (t, text) a line shown before the figure"""
    t = Wd(k, needle, d)
    lines = ([pre] if pre else []) + [(t + 0.25, line)] + list(more)
    add(max(C(k, -0.25), t - 1.0) if not pre else C(k, -0.25), numscene(t - 0.1, [(t, t + dur, v0, v, fmt)], lines, size, foot), 0.3)


fI = lambda v: f'{int(round(v)):,}'
HEAD_G = 'the average gallon of regular in America, 2025: $3.10'

# ================= a: cold open =================
T_SIGN = Wd('a01', '3 dollars', -0.9)
P_('n08', 0.0, T_SIGN, None, (1.08, 1.02), (0.5, 0.5), xf=0)
SIGN = sign_scene(T_SIGN + 0.05, Wd('a01', '3 dollars', -0.1), sliver=(Wd('a04', 'only a sliver', -0.2), 'what the owner keeps'))
add(T_SIGN, SIGN, 0.3)
P_('n04', 'a02', 'a03', None, (1.02, 1.08), (0.62, 0.42), caps=[(C('a02', 0.3), C('a03', -0.3), 'the ', 'biggest number', ' on the street')])
P_('n59', 'a03', 'a04', 'Wolf Lake, New York', (1.03, 1.1), (0.55, 0.5))
add(C('a04', -0.25), SIGN, 0.3)
T122 = Wd('a05', '122,000', -0.3)
add(C('a05', -0.25), stations_scene(C('a05', -0.1), 123, T122, head=('convenience stores selling fuel in America, end of 2025:', C('a05', 0.1)),
                                    counter=(T122, T122 + 1.1, 122620, fI), legend='each small station stands for 1,000',
                                    foot=(C('a05', 1.8), 'NACS / NIQ TDLinx store count')), 0.3)
P_('n18', 'a06', S_('a06', 1, -0.15), 'Billings, Montana', xf=0.25, caps=[(S_('a06', 0), S_('a06', 1, -0.15), 'on ', 'corners', '')])
P_('n12', S_('a06', 1, -0.15), S_('a06', 2, -0.15), 'Lowndes County, Georgia', (1.25, 1.33), (0.55, 0.6), xf=0.2,
   caps=[(S_('a06', 1), S_('a06', 2, -0.15), 'at ', 'highway exits', '')])
P_('n15', S_('a06', 2, -0.15), 'a07', 'Laramie, Wyoming', (1.03, 1.08), (0.5, 0.6), xf=0.2,
   caps=[(S_('a06', 2), C('a07', -0.3), 'out the front of ', 'the supermarket', '')])
T80 = Wd('a07', '80 percent', -0.5)
add(C('a07', -0.25), tanker_scene(C('a07', -0.2), T80, big=(80, T80), line=(T80 + 0.5, 'of America’s fuel is sold at convenience stores'),
                                  labels=(T80 + 1.3, 'convenience stores', 'everyone else'), foot=(C('a07', 2.0), 'NACS estimate')), 0.3)
THALF = Wd('a08', 'more than half', 0.0)
add(C('a08', -0.25), stations_scene(C('a08', -0.2), 123, C('a08', -9.0), mark=(THALF, 67), head=('owned by someone with exactly one station:', C('a08', 0.2)),
                                    counter=(THALF, THALF + 1.0, 54.8, pct1), legend='each small station stands for 1,000 · in orange: one-store operations',
                                    foot=(C('a08', 1.6), 'NACS / NIQ TDLinx store count')), 0.3)
add(C('a09', -0.25), station_scene(C('a09', -0.2), brand=(C('a09', 0.1), 'not an oil company: the brand is a name on the canopy'),
                                   owner=(S_('a10', 0, -0.1), 'One owner. ', 'One station.', S_('a10', 1))), 0.3)
P_('n10', 'a11', 'a12', 'Elko, Nevada', (1.04, 1.1), (0.7, 0.4), caps=[(C('a11', 0.6), C('a12', -0.3), 'a price they ', 'barely control', '')])
P_('n37', 'a12', 'a13', None, (1.03, 1.09), (0.5, 0.5))
P_('n07', 'a13', E_('a13', 0.5), None, (1.02, 1.06), (0.5, 0.5), d1=0)
PHOTOS.append('n09')
add(E_('a13', 0.5), title_scene('n09', [['The', 'economics', 'of'], ['owning', 'a', 'gas', 'station']], E_('a13', 0.5), C('b01', -0.3),
                                1.02, 1.07, (0.5, 0.5), (0.5, 0.46), 0.8), 0.5)

# ================= b: one gallon =================
P_('n38', 'b01', 'b02', 'Louisiana, 2025', (1.04, 1.1), (0.55, 0.45))
T310 = Wd('b02', '3 dollars', -0.2)
add(C('b02', -0.25), meter_scene(C('b02', -0.15), [('gallons', C('b02', 0.5), C('b02', 1.4), 0, 1, lambda v: f'{v:.3f}'),
                                                  ('this sale', T310, T310 + 0.9, 0, 3.10, lambda v: f'${v:.2f}', True)],
                                 head=('one gallon of regular, the American average for 2025', C('b02', 0.1)),
                                 foot=(C('b02', 2.4), EIA)), 0.3)
SEG = [(160, 'crude oil', '$1.60', Wd('b04', 'dollar 60', -0.15), 'dim'), (44, 'refining', '44¢', Wd('b06', '44 cents', -0.1), 'dim'),
       (51, 'taxes', '51¢', Wd('b07', '51 cents', -0.1), 'dim'), (55, 'everything else', '55¢', Wd('b09', '55 cents', -0.1), 'acc')]
PUMP = pump_scene(C('b03', -0.1), SEG, head=(HEAD_G, C('b03', 0.2)),
                  split=(2, S_('b08', 1, 0.1), 18.4 / 51, 'federal 18¢', 'state'),
                  parts=[(S_('b11', 0), 'the pipeline'), (S_('b11', 1), 'the terminal'), (S_('b11', 2), 'the truck'), (C('b12', 0.2), 'the brand on the canopy'), (Wd('b13', 'the station', -0.1), 'the station')],
                  pulse=[(0, S_('b15', 0)), (1, S_('b15', 1)), (2, S_('b15', 2))],
                  left=(Wd('b16', 'left', -0.3), 'what’s left'),
                  caps=[(C('b03', 0.3), C('b04', -0.3), 'about half was spent before the fuel was ', 'even fuel', ''),
                        (C('b10', 0.2), C('b11', -0.3), '55¢ has to cover ', 'everything else', ''),
                        (C('b14', 0.3), C('b15', -0.3), 'the owner doesn’t set ', 'most of the price', '')],
                  foot=(C('b03', 1.5), EIA + ' · rounded'))
add(C('b03', -0.25), PUMP, 0.3)
P_('n21', 'b05', S_('b05', 1, -0.15), 'Permian Basin', (1.04, 1.1), (0.45, 0.5))
P_('n23', S_('b05', 1, -0.15), 'b06', 'Gray County, Texas', (1.03, 1.09), (0.5, 0.55), xf=0.25)
P_('n24', 'b06', S_('b06', 1, -0.15), 'Groves, Texas', (1.03, 1.08), (0.5, 0.5))
P_('n26', S_('b06', 1, -0.15), 'b07', 'Three Rivers, Texas', (1.03, 1.09), (0.5, 0.5), xf=0.25, caps=[(S_('b06', 1, 0.1), C('b07', -0.3), '44¢ to turn crude into ', 'gasoline', '')])
add(C('b07', -0.25), PUMP, 0.3)
P_('n27', 'b08', S_('b08', 1, -0.15), 'Washington, D.C.', (1.03, 1.08), (0.5, 0.45), caps=[(C('b08', 0.2), S_('b08', 1, -0.3), 'about 18¢ a gallon goes to ', 'Washington', '')])
add(S_('b08', 1, -0.15), PUMP, 0.3)
P_('n31', S_('b11', 2, -0.15), 'b12', None, (1.03, 1.09), (0.45, 0.5), caps=[(S_('b11', 2, 0.1), C('b12', -0.3), 'the truck that ', 'brings it in', '')])
P_('n35', 'b12', 'b13', 'Idaho Springs, Colorado', (1.03, 1.09), (0.6, 0.4), xf=0.25, caps=[(C('b12', 0.1), C('b13', -0.3), 'the brand on ', 'the canopy', '')])
P_('n46', 'b13', 'b14', 'New Orleans, Louisiana', (1.03, 1.09), (0.4, 0.55), xf=0.25, caps=[(Wd('b13', 'the station', -0.1), C('b14', -0.3), 'and last of all, ', 'the station', '')])
add(C('b14', -0.25), PUMP, 0.3)

# ================= c: a day at the pump =================
P_('n39', 'c01', 'c02', None, (1.03, 1.1), (0.55, 0.5))
T25 = Wd('c02', '2,500', -0.3)
T8K = Wd('c03', '8,000', -0.3)
add(C('c02', -0.25), meter_scene(C('c02', -0.15), [('gallons', T25, T25 + 1.1, 0, 2500, fI), ('this sale', T8K, T8K + 1.0, 0, 7750, usd, True),
                                                  ('price per gallon', C('c02', -9), C('c02', -9), 3.10, 3.10, lambda v: f'${v:.2f}')],
                                 head=('the average fueling location, one day', C('c02', 0.1)),
                                 lines=[(T8K + 0.4, '2,500 gallons at $3.10: our arithmetic'), (S_('c03', 1), 'every single day')],
                                 foot=(C('c02', 1.8), 'NACS: “about 2,500 gallons of gas per day”')), 0.3)
T40 = Wd('c06', '40 cents', -0.3)
P_('n06', 'c04', T40 - 1.0, None, (1.02, 1.09), (0.5, 0.5), caps=[(C('c05', 0.0), C('c06', -0.3), 'most of it was ', 'never yours', ''),
                                                              (C('c06', 0.1), T40 - 1.1, 'on paper, ', 'the station keeps', '…')])
SEG2 = [(a, b, c_, C('c06', -30.0), e) for (a, b, c_, d, e) in SEG]
add(T40 - 1.0, pump_scene(C('c06', -30.0), SEG2, head=('the average fuel margin, 2025: “over 40 cents per gallon”', T40 + 0.2),
                          margin=(T40, 15 / 55, 'the station: 40¢+'), foot=(T40 + 1.2, 'NACS · a gross margin, before the station’s costs')), 0.3)
add(C('c07', -0.25), station_scene(C('c07', -0.2), head=('what those 40 cents have to pay for', C('c07', 0.0)),
                                   callouts=[(S_('c07', 0, 0.2), 'staff', 'the wages'), (S_('c07', 1, 0.2), 'building', 'the rent'),
                                             (S_('c07', 2, 0.2), 'lights', 'the lights'), (C('c08', 0.25), 'card', 'and the card')]), 0.3)
P_('n41', 'c09', S_('c09', 1, -0.2), None, (1.03, 1.1), (0.5, 0.5), caps=[(C('c09', 0.4), S_('c09', 1, -0.3), '82% of the industry’s sales went ', 'on a card', ', 2025')])
add(S_('c09', 1, -0.2), pump_scene(C('c09', -30.0), SEG2, head=(HEAD_G, C('c09', -30.0)),
                                 whole=(Wd('c09', 'whole price', -0.5), 'the card fee is charged on the whole price'),
                                 caps=[(S_('c09', 2, -0.1), C('c10', -0.3), '', 'tax included', '')]), 0.3)
T21 = Wd('c10', '21.3', -0.2)
add(C('c10', -0.25), reader_scene(C('c10', -0.2), [(T21, T21 + 0.9, 0, 21.3, fB1), (C('c11', 0.0), C('c11', 1.0), 21.3, 4.6, fB1)], C('c10', 0.1),
                                  lines=[(C('c10', 0.6), 'card fees paid by the US convenience industry, 2025'), (C('c11', 0.0), 'of that: fees on the taxes the stores collected'),
                                         (S_('c11', 1, 0.2), 'money the station only collected for the government')],
                                  tag=(S_('c10', 1, 0.0), 'a record', C('c11', 0.0)), foot=(C('c10', 2.0), 'NACS')), 0.3)
P_('n05', 'c12', 'c13', None, (1.02, 1.07), (0.5, 0.5))
T65, T39 = Wd('c13', '65', -0.2), Wd('c14', '39', -0.2)
add(C('c13', -0.25), station_scene(C('c13', -0.15), zones=[(T65, T65 + 0.8, 'share of sales', 65.0, 35.0), (T39, T39 + 0.8, 'share of gross profit', 38.8, 61.2)],
                                   store_glow=T39 + 0.2, foot=(C('c13', 1.6), NACS)), 0.3)
P_('n42', 'c15', 'c16', 'Luling, Texas', (1.03, 1.08), (0.5, 0.55), caps=[(C('c15', 0.0), C('c16', -0.3), 'the pumps ', 'fill the lot', '')])
P_('n44', 'c16', 'c17', 'Fletcher, North Carolina', (1.02, 1.07), (0.5, 0.45), xf=0.25, caps=[(C('c16', 0.0), C('c17', -0.3), 'something else ', 'pays the bills', '')])
add(C('c17', -0.25), station_scene(C('c17', -0.2), car=(C('c17', -5.0), C('c17', -4.0)), steps=(C('c17', 0.2), C('c18', 0.2)), store_glow=C('c18', 0.1),
                                   caps=[(C('c17', 0.2), C('c18', -0.2), 'about ', 'thirty steps', ' from the pump'), (C('c18', 0.0), C('d01', -0.3), 'through ', 'the door', '')]), 0.3)

# ================= d: through the door =================
P_('n52', 'd01', 'd02', 'Cleveland, Tennessee', (1.03, 1.12), (0.5, 0.5))
T341 = Wd('d02', '341', -0.1)
add(C('d02', -0.25), headline_scene('NACS, press release', '15 April 2026', ['U.S. Convenience In-Store', 'Sales Top $340 Billion'], 1, '$340 Billion', C('d02', -0.15), C('d02', 0.8)), 0.3)
add(T341 - 0.5, station_scene(T341 - 0.45, figure=(T341, T341 + 0.9, 341.2, fB1, 'sold inside America’s convenience stores, 2025'), store_glow=T341,
                              lines=[(Wd('d02', 'everything', -0.1), 'everything that isn’t fuel')], foot=(T341 + 1.5, 'NACS')), 0.3)
add(C('d03', -0.25), shelf_scene(C('d03', -0.2), [(S_('d03', 0), 'coffee', 'coffee'), (S_('d03', 1), 'cold', 'cold drinks'), (S_('d03', 2), 'hot', 'hot food')]), 0.3)
P_('n51', 'd04', 'd05', 'Farragut, Tennessee', (1.03, 1.1), (0.6, 0.45), caps=[(C('d04', 0.3), C('d05', -0.3), 'the food is ', 'the star', '')])
T28, T389 = Wd('d05', '28 and', -0.1), Wd('d05', '39 percent', -0.1)
add(C('d05', -0.25), cups_scene(C('d05', -0.2), [('of what’s sold inside', 28.5, T28, T28 + 0.9), ('of the gross profit made inside', 38.9, T389, T389 + 0.9)],
                                head=('prepared food and drinks at America’s convenience stores, 2025', C('d05', 0.1)), foot=(C('d05', 1.8), NACS)), 0.3)
P_('n45', 'd06', 'd07', 'Knoxville, Tennessee', (1.03, 1.08), (0.5, 0.5), caps=[(C('d06', 0.1), C('d07', -0.3), 'the gallon gets you ', 'onto the lot', '')])
P_('n43', 'd07', DUR, 'Highlands, North Carolina', (1.02, 1.12), (0.5, 0.5), d1=0, caps=[(C('d07', 0.2), DUR, 'the coffee ', 'keeps the lights on', '')])

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'photos':
        print(len(PHOTOS), ' '.join(PHOTOS))
    else:
        Hs.cli('gas')
