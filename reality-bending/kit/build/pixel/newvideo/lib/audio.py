# audio.py V : music bed (half level), voice, sfx, mix -> new/V/mix.wav
import sys, json, numpy as np, soundfile as sf
V = sys.argv[1]; BD = '/root/transurfer/new/' + V
sys.path.insert(0, '/root/transurfer/new/lib')
from synth import *  # SR=48000, saw, fm, pluck, rhodes, marimba, sweep_noise, thud, click, lp, hp, bp, adsr, expdec, Bus, nf, sine, noise, reverb
R = np.random.RandomState(int(V[1:]) * 7 + 3)
L = json.load(open(f'{BD}/layout.json')); items = L['items']; TOT = L['total']; NS = int((TOT + 1) * SR)
def pad_chord(m, notes, at, dur, g, cut=900, det=.004, att=1.4, rel=1.8):
    if int(at * SR) >= len(m.b) - SR: return
    for n in notes:
        x = lp(saw(nf(n), dur + rel, det, ceil=cut * 2.5), cut) * adsr(int((dur + rel) * SR), att, .3, .85, rel); m.add(x, at, g, R.rand() * .6 - .3)
# --- section boundaries
title = next(i for i in items if i['kind'] == 'title'); cards = [i for i in items if i['kind'] == 'card']
secs = [('intro', 0, title['t0']), ('title', title['t0'], cards[0]['t0'])] + [(c['ch'], c['t0'], (cards[k + 1]['t0'] if k + 1 < len(cards) else TOT)) for k, c in enumerate(cards)]
_ids = [c['ch'] for c in cards]; _pool = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c11', 'c12', 'c13', 'c14', 'c15']; R.shuffle(_pool)
MAP = {cid: _pool[k] for k, cid in enumerate(_ids[:-1])}; MAP[_ids[-1]] = 'c10'; print('MAP', MAP)
secs = [(MAP.get(n, n), s0, s1) for n, s0, s1 in secs]
PROG = {
 'intro': [['D2', 'A2', 'F3', 'C4', 'E4'], ['Bb1', 'F2', 'D3', 'A3', 'C4'], ['G1', 'D2', 'Bb2', 'F3', 'A3'], ['A1', 'E2', 'D3', 'G3', 'C#4']],
 'c1': [['F2', 'C3', 'A3', 'E4'], ['A1', 'E2', 'G3', 'C4'], ['D2', 'A2', 'F3', 'E4'], ['C2', 'G2', 'E3', 'B3']],
 'c2': [['D2', 'A2', 'F3', 'A3'], ['Bb1', 'F2', 'D3', 'F3'], ['G1', 'D2', 'Bb2', 'D3'], ['A1', 'E2', 'C#3', 'E3']],
 'c3': [['E2', 'B2', 'G3', 'F#4'], ['C2', 'G2', 'E3', 'B3'], ['A1', 'E2', 'C3', 'B3'], ['B1', 'F#2', 'E3', 'A3']],
 'c4': [['A1', 'E2', 'C3', 'B3', 'G4'], ['F1', 'C2', 'A2', 'E3', 'G4']],
 'c5': [['D2', 'A2', 'F#3', 'C#4'], ['B1', 'F#2', 'D3', 'C#4'], ['G1', 'D2', 'B2', 'F#3'], ['A1', 'E2', 'C#3', 'F#3']],
 'c6': [['C2', 'G2', 'E3', 'D4'], ['E2', 'B2', 'G3', 'D4'], ['A1', 'E2', 'C3', 'B3'], ['F1', 'C2', 'A2', 'E3']],
 'c7': [['G1', 'D2', 'B2', 'F#3'], ['E2', 'B2', 'G3', 'F#4'], ['C2', 'G2', 'E3', 'B3'], ['D2', 'A2', 'F#3', 'B3']],
 'c8': [['Eb2', 'Bb2', 'G3', 'D4'], ['C2', 'G2', 'Eb3', 'D4'], ['Ab1', 'Eb2', 'C3', 'G3'], ['Bb1', 'F2', 'D3', 'G3']],
 'c9': [['F2', 'C3', 'A3', 'G4'], ['D2', 'A2', 'F3', 'E4'], ['Bb1', 'F2', 'D3', 'C4'], ['C2', 'G2', 'E3', 'A3']],
 'c10': [['D2', 'A2', 'F3', 'E4'], ['Bb1', 'F2', 'D3', 'A3'], ['F2', 'C3', 'A3', 'E4'], ['C2', 'G2', 'E3', 'B3']],
 'c11': [['Bb1', 'F2', 'D3', 'A3'], ['G1', 'D2', 'Bb2', 'F3'], ['Eb2', 'Bb2', 'G3', 'D4'], ['F2', 'C3', 'A3', 'D4']],
 'c12': [['Ab1', 'Eb2', 'C3', 'G3'], ['F1', 'C2', 'Ab2', 'G3'], ['Db2', 'Ab2', 'F3', 'C4'], ['Eb2', 'Bb2', 'G3', 'C4']],
 'c13': [['C2', 'G2', 'Eb3', 'D4'], ['Ab1', 'Eb2', 'C3', 'G3'], ['Eb2', 'Bb2', 'G3', 'D4'], ['Bb1', 'F2', 'D3', 'G3']],
 'c14': [['A1', 'E2', 'C3', 'B3'], ['F1', 'C2', 'A2', 'E3'], ['C2', 'G2', 'E3', 'B3'], ['G1', 'D2', 'B2', 'E3']],
 'c15': [['D2', 'A2', 'F#3', 'C#4'], ['F#1', 'C#2', 'A2', 'E3'], ['G1', 'D2', 'B2', 'F#3'], ['A1', 'E2', 'C#3', 'F#3']],
}
BELLS = {'intro': ['D5', 'E5', 'F5', 'A5', 'C6'], 'c1': ['E5', 'G5', 'A5', 'C6'], 'c2': ['D5', 'F5', 'A5'], 'c3': ['E5', 'G5', 'B5'], 'c4': ['E5', 'A5', 'B5'], 'c5': ['F#5', 'A5', 'C#6'], 'c6': ['E5', 'G5', 'B5', 'D6'], 'c7': ['D5', 'F#5', 'B5'], 'c8': ['D5', 'G5', 'Bb5', 'Eb6'], 'c9': ['F5', 'G5', 'A5', 'C6'], 'c10': ['D5', 'E5', 'A5'], 'c11': ['D5', 'F5', 'A5'], 'c12': ['Eb5', 'G5', 'C6'], 'c13': ['D5', 'G5', 'Bb5'], 'c14': ['E5', 'A5', 'B5'], 'c15': ['E5', 'F#5', 'A5']}
music = np.zeros((NS, 2), np.float32); XF = 2.5; BELLBUS = []
for name, s0, s1 in secs:
    D = s1 - s0 + XF + 1.0; m = Bus(D)
    if name == 'title':
        pad_chord(m, ['D2', 'A2', 'F#3', 'C#4', 'E4'], 0, D - 1.5, .3, 1300, .004, .9, 2.2)
        for k, n in enumerate(['A5', 'D6', 'E6', 'F#6', 'A6']): m.add(fm(nf(n), 3.0, 3.5, 1.4, 1.4, .25), .25 + k * .14, .045, (k - 2) * .25)
        m.add(sweep_noise(2.2, 200, 4000, .5) * adsr(int(2.2 * SR), 1.6, .1, 1, .5), 0, .05)
    else:
        P = PROG[name]; cd = 7.2 if name != 'c4' else 6.0; n = int(np.ceil(D / cd)) + 1
        cut = 1200 if name in ('c8', 'c5', 'c10') else 900
        for i in range(n): pad_chord(m, P[i % len(P)], i * cd, cd + .6, .3, cut)
        B = BELLS[name]; gap = 1.4; bb = Bus(D)
        for i in range(int(D / gap)): bb.add(fm(nf(B[R.randint(len(B))]), 2.8, 3.5, 1.3, 1.3, .25) * adsr(int(2.8 * SR), .025, .05, 1, .3), i * gap + R.rand() * .4, .0225, R.rand() * 1.2 - .6)
        BELLBUS.append(bb)
        if name == 'c2':  # slow low pulse: tension
            for i in range(int(D / 1.6)): m.add(sine(55, .5) * expdec(int(.5 * SR), .14), i * 1.6, .22)
        if name == 'c3':  # soft tick-tock
            for i in range(int(D / 1.3)): m.add(bp(noise(.05), 1800, 5000) * expdec(int(.05 * SR), .012), i * 1.3, .05, -.5 if i % 2 else .5)
        if name == 'c4':  # reversed swells
            for i in range(int(D / 6.0)): x = fm(nf(['A4', 'E5'][i % 2]), 2.4, 2.0, 3.0, .8, .4)[::-1]; m.add(x, i * 6.0 + 3.4, .09, (-1) ** i * .4)
        if name == 'c6':  # soft rhodes broken chords
            for i in range(int(D / .9)): ch = P[int(i * .9 // cd) % len(P)]; m.add(rhodes(nf(ch[1 + i % 3][:-1] + '4'), 1.6), i * .9, .035, (i % 3 - 1) * .4)
        if name == 'c7':  # flowing plucks
            for i in range(int(D / .3)): ch = P[int(i * .3 // cd) % len(P)]; nn = ch[[1, 2, 3, 2][i % 4]]; m.add(pluck(nf(nn[:-1] + str(int(nn[-1]) + 1)), 1.0, .993, .5), i * .3, .045, (i % 4 / 3 - .5) * .7)
        if name == 'c9':  # gentle marimba steps
            pent = ['F4', 'G4', 'A4', 'C5', 'D5', 'F5']; idx = 2
            for i in range(int(D / .5)):
                if i % 8 in (6, 7): continue
                idx = int(np.clip(idx + R.choice([-1, 1, 1, 2, -2]), 0, 5)); m.add(marimba(nf(pent[idx])), i * .5, .05, (i % 4 - 1.5) * .25)
        if name == 'c12':  # dream shimmer: slow high sine swells
            for i in range(int(D / 5)): f0 = nf(['G5', 'C6', 'Eb6'][i % 3]); x = (sine(f0, 4.5) + .5 * sine(f0 * 1.501, 4.5)) * adsr(int(4.5 * SR), 2.0, .1, .9, 2.0); m.add(x, i * 5 + 1, .02, (-1) ** i * .5)
        if name == 'c13':  # faint projector flutter
            n0 = int(D * SR); fl = bp(noise(D), 1500, 4500) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 24 * T(D)))); m.add(fl[:n0] * .5, 0, .012)
        if name == 'c14':  # sober low pulse
            for i in range(int(D / 2.4)): m.add(sine(49, .6) * expdec(int(.6 * SR), .18), i * 2.4, .16)
        if name == 'c15':  # forward steps
            for i in range(int(D / .6)): ch = P[int(i * .6 // cd) % len(P)]; nn = ch[1 + i % 3]; m.add(pluck(nf(nn[:-1] + str(int(nn[-1]) + 1)), 1.2, .992, .4), i * .6, .035, (i % 3 - 1) * .5)
        if name == 'c10':  # resolve to D major when the two versions meet
            tm = TOT - 4.6 - s0; pad_chord(m, ['D2', 'A2', 'F#3', 'A3', 'E4'], tm, 5, .26, 1400, .004, .5, 2)
            for k, nn in enumerate(['D5', 'F#5', 'A5', 'D6', 'E6']): m.add(fm(nf(nn), 4.0, 3.5, 1.3, 1.8, .25), tm + .2 + k * .16, .035, (k - 2) * .3)
    y = m.out(4.5, .5, 5000)[:int(D * SR)]
    if BELLBUS:
        yb = BELLBUS.pop().out(5.5, .72, 3200)[:int(D * SR)]; yb = np.stack([lp(yb[:, 0], 3200), lp(yb[:, 1], 3200)], 1); y[:len(yb)] += yb
    y = y.astype(np.float32)
    y /= (np.sqrt((y ** 2).mean()) + 1e-9)
    i0 = int(s0 * SR); n = min(len(y), NS - i0); fade = np.ones(n, np.float32)
    fi = int(XF * SR); fade[:fi] = np.linspace(0, 1, fi) if name != 'intro' else np.linspace(0, 1, int(1.2 * SR)).tolist() + [1] * (fi - int(1.2 * SR)); fo = int((XF + 1.0) * SR); fade[-fo:] *= np.linspace(1, 0, fo)
    lev = 1.25 if name == 'title' else 1.0
    music[i0:i0 + n] += y[:n] * fade[:, None] * lev
    print('bed', name, round(s0, 1), round(s1, 1), flush=True)
print('music bed done', flush=True)
# --- voice (float32 throughout)
vo = np.zeros(NS, np.float32); NAR = {}
for v in L['vo']:
    fn = v['file']
    if fn not in NAR:
        x = sf.read(fn, dtype='float32')[0]; e = np.sqrt(np.convolve(x * x, np.ones(2400, np.float32) / 2400, 'same')); act = e > .02 * e.max()
        r = float(np.sqrt((x[act] ** 2).mean())); NAR[fn] = x * (.08 / r); print('voice', fn[-10:], 'active rms', round(r, 4), flush=True)
    seg = NAR[fn][int(v['src0'] * SR):int(v['src1'] * SR)]; i0 = int(v['dst'] * SR); vo[i0:i0 + len(seg)] += seg[:NS - i0]
del NAR
vo = signal.sosfilt(sos('high', 70), vo).astype(np.float32); vo *= .7 / (np.abs(vo).max() + 1e-9)
# --- sfx
fxo = np.zeros((NS, 2), np.float32)
def add(x, at, g, p=0.):
    x = x / (np.abs(x).max() + 1e-9); st = pan(x, p); wet = reverb(x, 2.2, 1, 6000); y = np.zeros_like(wet); y[:len(st)] = st; y = y * .7 + wet * .3
    i0 = max(0, int(at * SR)); n = min(len(y), NS - i0); fxo[i0:i0 + n] += (y[:n] * g * .11).astype(np.float32)
for c in cards:
    add(sweep_noise(1.0, 300, 6000, .5) * adsr(int(1.0 * SR), .7, .05, 1, .25), c['t0'] - .75, .55)
    add(thud(52, 1.2, .3), c['t0'] - .05, .5)
    for k, nn in enumerate(['A5', 'D6', 'E6']): add(lp(fm(nf(nn), 2.6, 3.5, 1.3, 1.3, .25), 3500), c['t0'] + .3 + k * .12, .16, (k - 1) * .4)
add(thud(48, 1.4, .35), title['t0'] - .05, .6); add(sweep_noise(1.2, 250, 5000, .5) * adsr(int(1.2 * SR), .9, .05, 1, .25), title['t0'] - .95, .5)
for it in items:
    if it['kind'] == 'scene' and it['para'] > 0: add(sweep_noise(.7, 2400, 700, .5) * adsr(int(.7 * SR), .25, .05, 1, .35), it['t0'] - .1, .12, R.rand() * .8 - .4)
# --- mix: duck music under the voice (block-wise to stay inside memory)
env = signal.sosfilt(sos('low', 6, 1), np.abs(vo)).astype(np.float32); env /= (env.max() + 1e-9)
duck = signal.sosfilt(sos('low', 3, 1), (1 - .45 * np.clip(env * 4, 0, 1))).astype(np.float32)
hs = sos('high', 40, 2)
for ch in range(2): music[:, ch] = signal.sosfilt(hs, music[:, ch]).astype(np.float32)
NT = int(TOT * SR); mix = np.zeros((NT, 2), np.float32); B = SR * 60; vr = br = 0.0; nsp = 0
for i in range(0, NT, B):
    j = min(NT, i + B); bed = (music[i:j] * (.024 * duck[i:j, None]) + fxo[i:j]) * .5  # Gio 26 Nov 2026: whole bed 50% quieter
    mix[i:j] = bed + vo[i:j, None]; spk = env[i:j] > .08
    vr += float((vo[i:j][spk] ** 2).sum()); br += float((bed[spk] ** 2).sum() / 2); nsp += int(spk.sum())
pk = np.abs(mix).max(); mix *= .89 / pk; print('peak scaled by', round(.89 / pk, 3))
print('voice over bed (dB):', round(10 * np.log10(vr / br), 1))
sf.write(f'{BD}/mix.wav', mix, SR, subtype='FLOAT'); print('wrote mix', round(len(mix) / SR, 2), 's')
