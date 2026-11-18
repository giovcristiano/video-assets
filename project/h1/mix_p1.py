"""Part 1 mix: cold open + sample (unchanged from v6) + the new Part 1 scenes."""
import os, sys
os.environ.setdefault('H1_TL', 'h1_p1'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mixlib import *

# ================= cold open + sample (v6, unchanged) =================
crazy, val, ipo, ttl, fear, blk, p1 = S['crazy'], S['valuation'], S['ipo'], S['title'], S['fear'], S['black'], S['part1']
hitT = A('title', 'anthropic'); scared, then, powerful = A('fear', 'scared'), A('fear', 'then'), A('fear', 'powerful')
v1, v2 = A('wrong', 'very1'), A('wrong', 'very2')

# A: cold open bed. the track's own lift at ~10 s lands on "stop". hard cut into "the crazy part".
bed(ECH, 0, crazy + .05, 0, -3, [(0, 7), (8.5, 7), (10.6, 1), (27, 1), (29.8, 4), (crazy, 4)], fin=1.2, fout=.06)
# B: comes back on the burn into the valuation scene, grows through both numbers
bed(ECH, val - .05, ttl + .6, 60 - val, -3, [(val, 0), (A('valuation', 'nine'), 0), (A('valuation', 'nine', 1.75), 4), (ipo + 1, 1), (A('ipo', 'one'), 1), (A('ipo', 'one', 1.45), 5), (ttl - .4, 3), (ttl + .6, -20)], fin=.12, fout=.5)
# C: the track's big swell: its entrance (236.5 s) lands on the title hit, plateau under "scared", out for the pause, back for "powerful", dies over black
bed(ECH, ttl - 1.4, blk + 3.7, 236.5 - hitT, -4,
    [(ttl - 1.4, 2), (hitT, 0), (fear - .3, 0), (fear + .5, -6), (scared - .2, -7), (scared + .7, -11), (then - .75, -50), (then - .1, -50), (then + .15, -22), (powerful - .05, -9),
     (powerful + .1, -2), (powerful + 1.6, -5), (blk, -10), (blk + 2.0, -22), (blk + 3.7, -55)], fin=1.0, fout=.3)
# held chord on "powerful" (boom + 5 s decaying chord over black)
ch = freeze(load(MUS + ECH + '.mp3', offset=245.3, duration=.5), dec=5.5, d=7.5, bright=2600)
put(music, ch * db(-11), powerful - .05)

# Part 1 card: rising reverse chord under the typing -> hit + shimmering held chord -> silence -> dry narration
tt0 = p1 + 3.05 + 1.05
pc = freeze(load(MUS + INB + '.mp3', offset=28.9, duration=.6), dec=5.0, d=6.2, bright=4200, shimmer=.45)
e = np.clip((np.arange(len(pc)) / SR) / 4.6, 0, 1); pc = pc * (1 - e ** 2.2)[:, None]
put(music, pc * db(-9), tt0 - .04)
rv = freeze(load(MUS + INB + '.mp3', offset=28.9, duration=.6), dec=2.6, d=3.4, bright=1800)[::-1]
rv = rv[-int(3.3 * SR):]; rv[-int(.02 * SR):] *= np.linspace(1, 0, int(.02 * SR))[:, None]
put(music, rv * db(-17), tt0 - 3.3)
# D: Part 1 bed. the track's quiet intro sits under the first line, lifts when Dario arrives; thins before "very," and cuts dead.
y0 = S['y2020']; care = A('wrong', 'care')
bed(INB, y0 + .35, v1, -(y0 - 1.25), 3, [(y0, 0), (S['dario'] - .5, 0), (S['dario'] + 1.5, -3.5), (S['gpt'], -4), (S['two'], -3.5), (S['one'], -3), (care - .3, -3), (v1 - .15, -9), (v1, -9)], fin=.9, fout=.025)

# ------------------------------------------------------------------ sfx
# room tone under the black beats so they are never digital zero (the 0.6 s before Part 1 narration IS)
tone(0, 5.5, -22, .3, 2.5); tone(crazy - .1, val + .4, -18, .15, .5); tone(then - 1.0, p1 + 9.3, -22, .4, .25)

# 1 date: one tick per day as the counter rolls, thud when it lands on 27, four keys for 2026
b = C['date']['L_co1'] + .95; tt = np.arange(0, 4, 1 / 480); days = np.maximum(1, np.round(1 + 26 * eo(seg(tt, .3, b))))
for k in np.nonzero(np.diff(days))[0]:
    fx(1125, tt[k], -19 + rng.uniform(-2, 1), pitch=rng.uniform(-1, 1), pan=rng.uniform(-.2, .2))
fx(2299, b, -9); fx(559, b, -11, lowp=400)
for k in range(1, 5): fx(2542, b + .55 + k * .1, -15, pitch=-2 + k * .4)

# 2 the order
o = S['order']; c = C['order']
fx(1492, o + .12, -17); fx(2354, o + c['posts'], -11); fx(2357, o + c['posts'] + .04, -17)
for k in range(4): fx(2541, o + c['posts'] + .2 + k * .12, -24)
fx(166, o + c['every'] - .25, -18)
for k in range(12):
    px = np.cos((k * 30 - 90) * np.pi / 180) * .6
    fx(2568, o + c['every'] + k * .085, -23, pitch=k * .5, pan=px)
    fx(2579, o + c['stop'] + k * .15, -12, pitch=-k * .45, pan=px); fx(1487, o + c['stop'] + k * .15, -22, pan=px)
fx(498, o + c['stop'] + 11 * .15 + .12, -9); fx(559, o + c['stop'] + 11 * .15 + .12, -12)

# 3 pentagon
p = S['pentagon']
fx(1471, p + .1, -15); fx(2370, p + .27, -19, align=0, trim=(0, 1.05), fout=.15); fx(2568, p + .92, -22)

# 4 supply chain risk -> adversaries -> not china / russia
r = S['risk']; c = C['risk']
fx(1530, r + .3, -14)
st = r + c['supply']; fx(2182, st, -5, pitch=-4); fx(833, st, -13, pitch=-5); fx(559, st, -6); fx(2782, st, -12, align=0, lowp=900)
adv = r + c['adv']; fx(786, adv, -11); fx(565, adv, -8); fx(2299, adv, -11, pitch=-3)
for k in range(4): fx(900, r + c['usually'] - .1 + .5 + k * .5, -21, pitch=-k * 2.5, pan=(.3, .1, -.2, .5)[k])
for k, nm in enumerate(('cn', 'ru')):
    fx(1476, r + c[nm], -14, pan=.2); fx(2182, r + c[nm] + .02, -10, pitch=-6); fx(2299, r + c[nm] + .02, -13, pitch=-5)

# 5 san francisco: fly in, pin drops
s5 = S['sf']; land = s5 + C['sf']['sf'] + .1
fx(1469, s5 + .45, -19, align=.54); fx(2608, land - .02, -17, align=.5); fx(2573, land, -13); fx(2299, land + .05, -12); fx(1486, land + .05, -17, align=.6, trim=(0, 3.4), fout=1.2)

# 6 the crazy part: music is gone, a clock, then a riser into the number scene
fx(1059, crazy + .08, -13, align=0, trim=(.1, 2.75), fin=.05, fout=.35)
fx(790, val, -12, align=2.5)

# 7 $965 billion
c = C['valuation']; fx(498, val + .02, -8); fx(2182, val + .16, -11, pitch=-3); fx(833, val + .16, -18, pitch=-4)
for x in (.25, .25 + .206 * (c['investors'] - .35), c['investors'] - .1): fx(2568, val + x, -21)
fx(3005, val + c['investors'], -19)
la = val + c['nine'] + 1.75
fx(1053, val + c['nine'], -18, align=0, trim=(.2, 1.9), fin=.25, fout=.04); fx(790, la, -10, align=2.5)
fx(788, la, -4); fx(2908, la, -8); fx(1993, la + .06, -18); fx(1345, la + .05, -14, align=.62)

# 8 going public, $1.4 trillion
c = C['ipo']; fx(1492, ipo + .12, -17); fx(2568, ipo + c['public'] - .15, -22)
for k in range(3): fx(2542, ipo + c['public'] + .35 + k * .22 + .2, -10, pitch=-6 + k); fx(1117, ipo + c['public'] + .35 + k * .22 + .2, -17)
fx(931, ipo + c['public'] + 1.12, -19)
lb = ipo + c['one'] + 1.45
fx(1053, ipo + c['one'], -18, align=0, trim=(.2, 1.6), fin=.2, fout=.04); fx(790, lb, -9, align=2.5, pitch=-2)
fx(2918, lb, -5); fx(788, lb, -3, pitch=-2); fx(1993, lb + .06, -18); fx(1345, lb + .05, -13, align=.62)

# 9 title
fx(790, hitT, -10, align=2.5, pitch=-4); fx(788, hitT, -3); fx(677, hitT, -12); fx(2782, hitT, -10, align=0, lowp=700)

# 10 scared -> (silence) -> the most powerful
fx(559, scared, -8); fx(2594, scared, -19, align=0, trim=(0, .26)); fx(2594, scared + .42, -23, align=0, trim=(0, .2)); fx(490, scared + .85, -14, align=0)
fx(1346, powerful, -11, align=1.06); fx(1348, powerful, -15, align=1.0)
fx(788, powerful, -3); fx(2782, powerful, -9, align=0, lowp=800)
y = load(SFXD + IDX['1330']['file'], offset=2, duration=5.2).copy(); y = hp(y, 500); y = y / (np.abs(y).max() + 1e-9) * db(-27)
k = int(.3 * SR); y[:k] *= np.linspace(0, 1, k)[:, None]; k = int(3 * SR); y[-k:] *= np.linspace(1, 0, k)[:, None]; put(sfx, y, powerful)

# 12 Part 1 card typed into the prompt box
q = 'What is Part 1 called?'
for k, chh in enumerate(q, 1):
    fx(2542 if chh == ' ' else 2541, p1 + .7 + k / len(q) * 1.9, -15 + rng.uniform(-3, 1), pitch=rng.uniform(-1.5, 1.5), pan=rng.uniform(-.15, .15))
send = p1 + 3.05; fx(2568, send, -9); fx(3124, send + .01, -12, align=0)
fx(790, tt0, -15, align=2.5, trim=(1.6, 2.58), fin=.2)
fx(498, tt0, -5); fx(2782, tt0, -9, align=0, lowp=600); fx(677, tt0, -15)
for k in range(1, 12): fx(2541, tt0 + k / 11 * .75, -23)

# 13 rewind to 2020 -> OpenAI
c = C['y2020']; r0, r1 = y0 + c['L_c1a'] + .7, y0 + c['openai'] - .35
fx(1088, r0, -15, align=0, trim=(.2, .2 + (r1 - r0)), fin=.12, fout=.1)
tt = np.arange(0, 3, 1 / 480); yrs = np.round(2026 - 6 * eio(seg(tt, 0, r1 - r0)))
for k in np.nonzero(np.diff(yrs))[0]: fx(1125, r0 + tt[k], -15, pitch=-2)
fx(2299, r1, -12); fx(1492, y0 + c['openai'] - .1, -19); fx(2573, y0 + c['openai'] + .15, -17, pitch=-3)

# 14 dario
d = S['dario']; fx(1471, d + .12, -17); fx(2370, d + .47, -19, align=0, trim=(0, 1.05), fout=.15); fx(3005, d + C['dario']['vp'], -18); fx(2568, d + C['dario']['vp'] + .25, -23)

# 15 gpt-2, gpt-3: bigger, more data, smarter
g = S['gpt']; c = C['gpt']
fx(900, g + c['gpt2'], -18); fx(3184, g + c['gpt3'], -20, align=.15); fx(900, g + c['gpt3'], -18, pitch=-5)
fx(2133, g + c['gpt3'] + 1.2, -24, align=0, trim=(.2, 4.2), fin=.8, fout=1.2); fx(2299, g + c['bigger'], -9, pitch=-3); fx(2299, g + c['data'], -9, pitch=-1); fx(1461, g + c['data'], -22)
fx(2299, g + c['smarter'], -7, pitch=2); fx(559, g + c['smarter'], -10); fx(3108, g + c['smarter'] + .02, -17)

# 16 daniela
dn = S['daniela']; c = C['daniela']
fx(1471, dn + .12, -17); fx(3005, dn + c['daniela'] - .2, -18); fx(2370, dn + c['daniela'] + .02, -19, align=0, trim=(0, 1.1), fout=.15); fx(2998, dn + c['daniela'] + .5, -21, align=0); fx(2568, dn + c['safety'], -21)

# 17-18 two things / one
tw = S['two'] + C['two']['two']; fx(1486, S['two'] + .1, -21, align=.6, trim=(0, 3.0), fout=1.2); fx(790, tw, -15, align=2.5); fx(559, tw, -9); fx(2299, tw, -11); fx(3005, tw + .25, -18)
on = S['one']; fx(1492, on - .02, -21); fx(2299, on + .07, -11, pitch=-2)
for k in range(8): fx(2356, on + C['one']['change'] + k * .07, -19, pitch=-3 + k, pan=np.cos((k * 45 - 90) * np.pi / 180) * .5)
fx(2573, on + C['one']['change'] + .27, -16)

# 19 very ... very wrong
w = S['wrong']; fx(2299, w + C['wrong']['L_c1g'] - .03, -11, pitch=-2)
fx(790, v1, -15, align=2.5, trim=(1.2, 2.58), fin=.3)
fx(1022, v1, -7); fx(565, v1, -7); fx(2594, v1 + .02, -17, align=0, trim=(0, .26))
fx(490, v1 + .40, -5, align=.04, lowp=1800)
fx(565, v2, -2, pitch=-3); fx(788, v2, -3); fx(1343, v2, -7, align=1.51); fx(2951, v2, -11, align=0); fx(678, v2, -11, align=.26, trim=(0, 5.0), fout=1.5)
fx(1022, v2 + 1.3, -13); fx(2594, v2 + 1.32, -20, align=0, trim=(0, .26))

# ================= new Part 1 scenes =================
st = lambda n, cue=None, off=0.: SC[n]['start'] + (SC[n]['cues'][cue] if cue else 0) + off
bio, reason, founders, pbc, hook, end = st('bio'), st('reason'), st('founders'), st('pbc'), st('hook1'), st('end1')
tone(st('wrong') + 5.5, bio + 1.5, -22, .8, 1.2); tone(reason - .2, founders + .5, -19, .2, .5); tone(hook, end + 3.3, -20, .4, 1.0)
# bed 1: the same track as the first lines, picked up later, through the walkout; it stops for the dry "official reason"
bed_auto(INB, bio + .2, reason + .05, 46 - bio, level=-25, auto=[(bio, -6), (bio + 3, 0), (st('walkout', 'walk') - .3, 0), (st('walkout', 'walk') + .4, 3), (reason - .6, 1), (reason, -6)], fin=1.5, fout=.25)
# bed 2: a slow build for the founding, the name and the logic
bed_auto('sb_aurora', founders - .2, pbc + .4, 10 - founders, level=-25, auto=[(founders, -3), (st('name', 'anth') - .2, 0), (st('name', 'anth') + .3, 3), (st('contra') + .5, 0), (pbc, 0)], fin=1.2, fout=.7)
# bed 3: the structure and the first money; out before the hook line
bed_auto('km_spacial_harvest', pbc - .2, hook + .7, 40 - pbc, level=-25.5, auto=[(pbc, 0), (st('overrule', 'over') - .1, 0), (st('overrule', 'over') + .2, -5), (st('seriesA') + .5, 0), (st('seriesA', 'm', 1.9), 3), (hook, 0), (hook + .7, -14)], fin=.7, fout=.5)
auto(first='bio')
fx(2510, hook + .5, -24, align=0, trim=(2, 8.5), fin=1.2, fout=1.5)
part_end(st('hook1', 'E_p1_23', .3), 'km_spacial_harvest', 52)
master(silences=[(p1 + 9.35, y0 + C['y2020']['L_c1a'] - .02)])
