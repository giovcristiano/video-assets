"""New soundtracks (Nov 2026) for the four NomicsTube films. The voice stems and the screen events are exactly those of the
approved mixes; only the music and the effects are new (nt_remix). The picture is never touched.
usage: python3 film_remix.py <htl|cfa|sev|mcd|sub> [t1]   -> <tag>/out/<tag>_mix2.wav (or a test window 0..t1)"""
import sys, json, importlib, math
import numpy as np
sys.path.insert(0, '/tmp/nteco/engine')
import nt_remix as R

ROOT = '/tmp/nteco'

# which bed plays under which chapter (each film has its own set; chapters that sit together share a bed and play on)
TRACKS = dict(
    htl=dict(a='H1', b='H1', c='H2', d='H5', q='H2', e='H1', f='H7', g='H3', h='H3', i='H3', j='H4', k='H5', l='H7', m='H4',
             n='H4', o='H5', p='H7', v='H6'),
    cfa=dict(a='C1', b='C1', c='C2', d='C4', e='C3', f='C3', g='C5', h='C6', i='C2', j='C6', k='C4', l='C4', m='C6', v='C7'),
    sev=dict(a='S1', b='S1', c='S2', d='S2', p='S5', e='S4', f='S3', g='S6', h='S6', q='S5', i='S6', j='S4', k='S4', l='S5',
             r='S2', m='S5', v='S7'),
    sub=dict(a='W1', b='W1', c='W1', d='W2', q='W2', e='W3', f='W3', g='W4', h='W5', i='W5', j='W5', k='W2', l='W6', m='W6',
             n='W4', o='W4', v='W7'),
    gas=dict(a='G1', b='G1', c='G2', d='G2', e='G3', f='G3', q='G3', g='G4', h='G4', i='G5', j='G5', k='G6', l='G6', m='G7', n='G7',
             o='G8', p='G8', v='G9'),
    cin=dict(a='T1', b='T1', c='T2', d='T2', e='T3', f='T3', g='T4', h='T4', i='T1', j='T1', k='T6', l='T6', m='T6', n='T2', o='T2', p='T2', q='T7', r='T7', v='T5'),
    cas=dict(a='V1', b='V1', c='V2', d='V2', e='V2', f='V3', g='V3', h='V3', i='V4', j='V4', k='V1', l='V6', m='V6', n='V6', o='V2', p='V2', q='V7', r='V7', v='V5'),
    air=dict(a='A1', b='A1', c='A1', d='A2', e='A2', f='A3', g='A3', h='A4', i='A4', j='A4', k='A1', l='A6', m='A6', n='A6', o='A2', p='A2', q='A2', r='A7', s='A7', v='A5'),
    nfl=dict(a='F1', b='F1', c='F2', d='F2', e='F3', f='F3', g='F4', h='F4', i='F4', j='F1', k='F6', l='F6', m='F6', n='F2', o='F2', p='F2', q='F7', r='F7', v='F5'),
    gym=dict(a='Y1', b='Y1', c='Y2', d='Y3', e='Y3', f='Y3', g='Y4', h='Y4', i='Y4', j='Y1', k='Y6', l='Y6', m='Y6', n='Y2', o='Y2', p='Y2', q='Y7', r='Y7', v='Y5'),
    cst=dict(a='K1', b='K1', c='K2', d='K3', e='K3', f='K4', g='K4', h='K4', i='K1', j='K6', k='K6', l='K6', m='K2', n='K2', o='K2', p='K7', q='K7', v='K5'),
    mcd=dict(A='M1', T='M1', y='M2', z='M3', r='M5', w='M2', a='M4', b='M4', c='M6', e='M5', f='M5', g='M5', h='M2', i='M6',
             j='M3', k='M4', l='M4', m='M5', d='M7'),
)


def chapters_from(ids):
    letters = []
    for k in ids:
        if k[0] not in letters:
            letters.append(k[0])
    return [(L, [k for k in ids if k[0] == L][0], [k for k in ids if k[0] == L][-1]) for L in letters]


def house(tag):
    """the three films built on the house engine: <tag>_audio.voice() and <tag>_events.EV"""
    HA = importlib.import_module(f'{tag}_audio')
    EVm = importlib.import_module(f'{tag}_events')
    M, C, E_ = HA.M, HA.C, HA.E_
    v = HA.voice()
    v = (np.tanh(v * 1.4) / 1.4).astype(np.float32)
    title = [e[1] for e in EVm.EV if e[0] == 'title'][0]
    if tag == 'htl':
        quiet = [(C('a10', -0.42), title), (M['g10']['sent'][1] - 0.45, E_('g10', 0.25)),
                 (M['j05b']['sent'][1] - 0.45, E_('j05b', 0.25)), (C('v09', -0.42), C('v09', 0.0))]
        t_up = E_('v09', 0.4)
    elif tag == 'sub':
        quiet = [(C('a12', -0.42), max(title, C('a12', 0.0))), (M['g05']['sent'][2] - 0.45, E_('g05', 0.25)),
                 (C('j05', -0.45), E_('j05', 0.25)), (C('v09', -0.42), C('v09', 0.0))]
        t_up = E_('v09', 0.4)
    elif tag == 'gas':     # film six
        quiet = [(C('a13', -0.42), max(title, C('a13', 0.0))), (C('c18', -0.42), C('c18', 0.0)), (C('f11', -0.42), C('f11', 0.0)),
                 (C('n07', -0.45), E_('n07', 0.25)), (C('v11', -0.42), C('v11', 0.0))]
        t_up = E_('v11', 0.4)
    elif tag in ('cin', 'cas', 'air', 'nfl', 'gym', 'cst'):     # films seven to ten: the music dips for "Let's open the books." and the last line
        la = [k for k in HA.IDS if k[0] == 'a'][-1]
        lv = [k for k in HA.IDS if k[0] == 'v'][-1]
        quiet = [(C(la, -0.42), max(title, C(la, 0.0))), (C(lv, -0.42), C(lv, 0.0))]
        t_up = E_(lv, 0.4)
    elif tag == 'cfa':
        quiet = [(C('a12', -0.42), C('a12', 0.0)), (C('d11', -0.45), E_('d11', 0.25)), (C('v02', -0.42), C('v02', 0.0))]
        t_up = E_('v09', 0.4)
    else:
        quiet = [(C('a11', -0.42), max(title, C('a11', 0.0))), (C('i05', 1.2), E_('i05', 0.25)),
                 (M['l10']['sent'][1] - 0.45, E_('l10', 0.25)), (C('v09', -0.42), C('v09', 0.0))]
        t_up = E_('v10', 0.4)
    return v, EVm.EV, chapters_from(HA.IDS), M, HA.END, quiet, t_up


# ---------------------------------------------------------------- McDonald's (built in three stages: t2, t3, t4)
def mcd_voice():
    """the narration exactly as in out/t4_mix_trevor.wav: the t3 film to 590 s, the nine new chapters, the t3 ending moved"""
    import audio_t3 as T3            # sets T2.NS to the t3 film length
    import audio_t2 as T2
    import audio_t4 as T4
    SR = R.SR
    v1 = T2.voice([f'{ROOT}/vo3/trevor/trevor_part1.mp3', f'{ROOT}/vo3/trevor/trevor_part2.mp3'])
    nz = v1[np.abs(v1) > 1e-4]
    v1 = v1 * (10 ** (-21 / 20) / np.sqrt(np.mean(nz ** 2)))
    v3 = T3.voice3()
    vt3 = np.tanh((v1 + v3) * 1.4) / 1.4
    vt3 = vt3[:int(T3.DUR * SR)]
    NS4 = int((T4.E_('m07') + 9.0) * SR)
    v4 = np.tanh(T4.voice4(NS4) * 1.4) / 1.4
    n_end = int(round(T4.END * SR))
    out = np.zeros(n_end)
    j1, xf, o = int(590.0 * SR), int(0.3 * SR), int(T4.OFF * SR)
    ramp = np.linspace(0, 1, xf)
    out[:j1] = vt3[:j1]
    out[j1:j1 + xf] = vt3[j1:j1 + xf] * (1 - ramp) + v4[j1 - o:j1 - o + xf] * ramp
    j2 = int(round((T4.M['m07']['cue'] + T4.M['m07']['len'] + 1.3) * SR))
    out[j1 + xf:j2] = v4[j1 + xf - o:j2 - o]
    sh = int(round(T4.SHIFT * SR))
    out[j2:j2 + xf] = v4[j2 - o:j2 - o + xf] * (1 - ramp) + vt3[j2 - sh:j2 - sh + xf] * ramp
    tail = vt3[j2 + xf - sh:]
    k = min(len(tail), n_end - (j2 + xf))
    out[j2 + xf:j2 + xf + k] = tail[:k]
    return out.astype(np.float32), j2 / SR


def mcd_events(j2t):
    """the screen events of the approved McDonald's mix, read off its three effect builders (every sound they place is
    recorded with the helper that placed it), on the final film's clock"""
    import audio as A
    import audio_t3 as T3
    import audio_t2 as T2
    import audio_t4 as T4
    rec = []

    def add(self, x, t, g=1.0, pan=0.0):
        f1 = sys._getframe(1)
        c, p = f1.f_code.co_name, f1.f_back.f_code.co_name
        if c == 'land':
            if p != 'roll':
                rec.append(['land', t, None, self.clock])
        elif c == 'roll':
            if f1.f_locals.get('i') == 0:              # the first tick of each roll
                L = f1.f_locals
                t0 = L['t0']; t1 = L['t1'] if 't1' in L else t0 + L['d']
                rec.append(['roll', t0, t1, self.clock])
        elif c == 'paper':
            if abs(t - f1.f_locals['t']) < 1e-9:      # the first of its two sounds
                rec.append(['paper', t, None, self.clock])
        elif c == 'marker':
            rec.append(['marker', t, None, self.clock])
        else:                                   # lift, and the few plucks and clicks placed directly
            rec.append(['lift', t, None, self.clock])
    old_add, old_rev = A.Track.add, A.reverb
    A.Track.add = add
    A.reverb = lambda *a, **k: None
    try:
        A.Track.clock = 't3'
        T2.sfx(); T3.sfx3()
        A.Track.clock = 't4'
        A.NS = T2.NS = int((T4.E_('m07') + 9.0) * R.SR)
        T4.sfx4()
    finally:
        A.Track.add, A.reverb = old_add, old_rev
    EV = []
    for kind, t, x, clock in rec:
        if clock == 't3':
            if t < 590.0:
                tt, xx = t, x
            elif t + T4.SHIFT >= j2t:
                tt, xx = t + T4.SHIFT, (x + T4.SHIFT if x is not None else None)
            else:
                continue
        else:
            tt, xx = t + T4.OFF, (x + T4.OFF if x is not None else None)
            if not (590.0 <= tt < j2t):
                continue
        EV.append((kind, tt, xx))
    # bursts of plucks (a row of icons, a ladder of notes) become one soft run
    EV.sort(key=lambda e: e[1])
    out, i = [], 0
    while i < len(EV):
        if EV[i][0] == 'lift':
            j = i
            while j + 1 < len(EV) and EV[j + 1][0] == 'lift' and EV[j + 1][1] - EV[j][1] < 0.15:
                j += 1
            if j - i + 1 >= 3:
                out.append(('run', EV[i][1], j - i + 1)); i = j + 1; continue
        out.append(EV[i]); i += 1
    out.append(('title', 45.5, None))
    return out


def mcd():
    v, j2t = mcd_voice()
    EV = mcd_events(j2t)
    M4 = json.load(open(f'{ROOT}/vo4/marks4.json'))
    MK = json.load(open(f'{ROOT}/vo3/marks.json'))
    MK = {k: x for k, x in MK.items() if isinstance(x, dict) and 'part' in x}
    MM = {('T2' + k): x for k, x in MK.items()}
    MM.update({k: x for k, x in M4.items() if isinstance(x, dict) and 'len' in x and k not in ('END', '_shift')})
    END = M4['END']['cue']
    C = lambda k, d=0.0: MM[k]['cue'] + d
    E_ = lambda k, d=0.0: MM[k]['cue'] + MM[k]['len'] + d
    t2 = sorted(MM[k]['cue'] for k in MM if k.startswith('T2'))
    t2ids = sorted((k for k in MM if k.startswith('T2')), key=lambda k: MM[k]['cue'])
    open_ids = [k for k in t2ids if MM[k]['cue'] < 47.0]
    rest_ids = [k for k in t2ids if MM[k]['cue'] >= 47.0]
    later = sorted((k for k in MM if not k.startswith('T2')), key=lambda k: MM[k]['cue'])
    ch = [('A', open_ids[0], open_ids[-1]), ('T', rest_ids[0], rest_ids[-1])]
    for L, f, l in chapters_from(later):
        ch.append((L, f, l))
    quiet = [(13.2, 15.0), (45.0, 45.45), (156.25, 156.65),
             (C('y19', -0.45), C('y19', -0.03)), (M4['a13']['sent'][1] - 0.4, M4['a13']['sent'][1] + 0.02),
             (C('b08', -0.4), E_('b08', 0.2)), (C('b11', -0.4), E_('b11', 0.2)),
             (C('k06', -0.4), E_('k06', 0.2)), (C('l02', -0.4), C('l04', -0.3)),
             (C('d11', -0.45), E_('d11', 0.25))]
    return v, EV, ch, MM, END, quiet, E_('d11', 0.4)


def main(tag, t1=None):
    # each film keeps the music level it was delivered with: 23 for the first four, 21 for Subway, 25.5 from film six
    R.BED_LU = dict(mcd=23.0, cfa=23.0, sev=23.0, htl=23.0, sub=21.0).get(tag, 25.5)
    v, EV, ch, MM, END, quiet, t_up = mcd() if tag == 'mcd' else house(tag)
    out = f'{ROOT}/{tag}/out/{tag}_mix2.wav' if t1 is None else f'{ROOT}/{tag}/out/{tag}_test_{int(t1)}.wav'
    if tag == 'mcd':
        out = out.replace(f'{ROOT}/mcd/out', f'{ROOT}/out')
    R.render(tag, v, EV, ch, MM, END, TRACKS[tag], quiet, t_up, out, t1)
    return out


if __name__ == '__main__':
    main(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else None)
