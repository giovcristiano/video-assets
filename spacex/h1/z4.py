"""Fourth pass (20 Nov 2026, night), applied after h1/real.py. Gio: "too AI-ish ... copy/paste lazy templating, add way more unique animations".
Each entry replaces a kit-built scene with an animation made for that one sentence (rm/src/sxz.jsx, kinds start with `z`, drawn full-frame),
or takes the date stamp out of a scene that says the date aloud and is already full. Facts and cue words are the ones the scene already had.
  z(part, scene, els=[...], keep=[kinds kept from the old scene], drop=[kinds removed], cues={new cue words}, src=<foot note or None>)"""
from bk import *
Z = {}
def z(n, name, els=None, keep=(), drop=(), cues=None, src=0, add=()): Z[(n, name)] = dict(els=els, keep=tuple(keep), drop=tuple(drop), cues=cues or {}, src=src, add=list(add))

z(1, 'reply', els=[E('zreply', young=['young', -.15], no=['young', .8], walks=['walks', -.1], sfx=[('thud', ['young', -.15]), ('thud', ['young', .8])])])
z(2, 'boat', els=[E('zboat', army=['army', 0], live=['live', 0], boat=['boat', 0], sfx=[('ui', ['boat', -.4])])], keep=['shot', 't'], src='Sketch of the two islands, not to scale.')
z(2, 'late', els=[E('zcal', two=['two', 0], sched=['sched', 0], sfx=[('ticks', ['two', -.7], 14, .14), ('land', ['two', 1.3])])])
z(2, 'y2008', els=[E('zyear', yr=['y', 0], sfx=[('ticks', ['y', -.9], 3, .28), ('land', ['y', 0])])])
z(2, 'three', els=[E('zthree', r=['r', 0], f=['f', 0], sfx=[('pop', ['r', -.15]), ('pop', ['r', .17]), ('pop', ['r', .49]), ('thud', ['f', .35]), ('thud', ['f', .63]), ('thud', ['f', .91])])])
z(3, 'ratsat', els=[E('zratsat', cust=['cust', 0], kg=['kg', 0], rat=['rat', 0], sfx=[('lock', ['cust', -.3]), ('roll', ['kg', -.4], '@kg+0.5'), ('land', ['kg', .5])])])
z(4, 'back', els=[E('zrewind', back=['back', 0], sfx=[('rewind', ['back', -.15]), ('land', ['back', 1.35])])])
z(6, 'strut', els=[E('zstrut', strut=['strut', 0], six=['six', 0], sfx=[('snip', ['strut', -.1]), ('thud', ['strut', .05]), ('ticks', ['six', -.3], 6, .13)])], src='Diagram, not to scale.')
z(8, 'deadline', els=[E('zdeadline', one=['one', 0], mid=['mid', 0], sfx=[('ticks', ['mid', -.5], 12, .1), ('land', ['mid', .8])])])
z(9, 'six', els=[E('zper100', rate=['rate', 0], six=['six', 0], sfx=[('ui', ['rate', -.3]), ('ticks', ['six', -.3], 5, .2)])])
z(9, 'prove', els=[E('zhalves', ship=['ship', 0], diff=['diff', 0], sfx=[('land', .7), ('ui', ['ship', -.3])])])
z(11, 'osov', els=[E('zosov', ask=['ask', 0], no=['no', 0], sfx=[('ui', ['ask', 0]), ('mark', ['no', -.25]), ('thud', ['no', .2])])])
z(11, 'cash', els=[E('zpiles', cash=['cash', 0], debt=['debt', 0], sfx=[('ticks', ['cash', -.6], 14, .085), ('ticks', ['debt', -.6], 12, .1)])])
# second batch (rm/src/sxz2.jsx): the "big number over a capture" scenes each get a picture of what the number is
z(5, 'nssl', els=[E('zthrough', amt=['amt', 0], to=['to', 0], sfx=[('roll', ['amt', -.6], '@amt+0.5'), ('land', ['amt', .5]), ('ticks', ['to', -.5], 8, .15)])], keep=['shot'])
z(6, 'c85', els=[E('zcost', cut=['cut', 0], pct=['pct', 0], sfx=[('whoosh1', ['cut', -.3]), ('roll', ['pct', -.7], '@pct+0.4'), ('land', ['pct', .4])])], keep=['shot'])
z(7, 'y2017', els=[E('zpads', yr=['y', 0], no=['no', 0], sfx=[('land', ['y', -.3]), ('ui', ['no', -.1]), ('ui', ['no', .25])])])
z(8, 'seg', els=[E('zseg', rev=['rev', 0], prof=['prof', 0], sfx=[('roll', ['rev', -.6], '@rev+0.4'), ('land', ['rev', .4]), ('roll', ['prof', -.6], '@prof+0.4'), ('land', ['prof', .4])])], keep=['shot'])
# the date is said aloud and the scene is already full: no stamp in the corner
for _k in [(4, 'cots'), (5, 'sues'), (6, 'ocisly'), (6, 'amos'), (7, 'pick'), (9, 'hls'), (9, 'artemis2'), (10, 'tesla')]: z(*_k, drop=['clock'])

def apply(PARTS):
    seen = set()
    for n, scs in PARTS.items():
        for sc in scs:
            k = (n, sc['name'])
            if k not in Z or k in seen: continue
            seen.add(k); x = Z[k]; p = sc['props']; old = list(p['els']); auto_old = auto_snd(old, p.get('map')); extra = list(sc['snd'])
            for a in auto_old:
                if a in extra: extra.remove(a)                       # what is left is what the scene asked for by hand
            if x['els'] is not None: p['els'] = [e for e in old if e['k'] in x['keep']] + list(x['els'])
            if x['drop']: p['els'] = [e for e in p['els'] if e['k'] not in x['drop']]
            p['els'] = list(p['els']) + x['add']; sc['cues'].update(x['cues'])
            if x['src'] != 0:
                if x['src']: p['src'] = x['src']
                else: p.pop('src', None)
            sc['snd'] = auto_snd(p['els'], p.get('map')) + extra
    miss = set(Z) - seen; assert not miss, f'z4.py names scenes that do not exist: {miss}'
