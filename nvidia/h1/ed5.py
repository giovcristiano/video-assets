"""Fifth pass: the approved look (20 Nov 2026, 23:34, "you CRACKED it"). Applied last in h1/build.py.
Each entry REPLACES a scene's picture with the editorial kinds of rm/src/ed.jsx: one real thing per frame (a photograph, a real page, a date or a number in type, a map).
The voice lines, cue words and timing stay as written in build.py / p<N>.py; the scene's old hand-written sounds are dropped.
  e(part, scene, els, map=None | KEEP | {...}, cues={more cue words}, note=<tiny honesty note>, flat=True, enter=None | 'fade', snd=[extra sounds])
The entries live in h1/e<N>.py, one file per chapter."""
import os, importlib
from bk import *
ED = {}; KEEP = 'KEEP'
EDK = ('zveil', 'zpair', 'zphoto', 'zdate', 'znum', 'zshot', 'zwho', 'zline', 'zwords', 'zlist')
def e(n, name, els, map=None, cues=None, note=None, flat=True, enter=None, snd=(), fit=None):
    """fit = a scale for the layer of drawn elements (the film's own animations), about the centre of the frame, or [scale, dx, dy]"""
    ED[(n, name)] = dict(els=list(els), map=map, cues=cues or {}, note=note, flat=flat, enter=enter, snd=list(snd), fit=fit)
def apply(PARTS):
    for n in PARTS:
        if os.path.exists(f'{ROOT}/h1/e{n}.py'): importlib.import_module(f'e{n}')
    if os.path.exists(f'{ROOT}/h1/a6.py'): importlib.import_module('a6')   # sixth pass: the company's own animations, back as single beats (these entries replace the chapter files' entries for the same scenes)
    seen = set()
    for n, scs in PARTS.items():
        for sc in scs:
            k = (n, sc['name'])
            if k not in ED: continue
            seen.add(k); x = ED[k]; sc['comp'] = 't'; p = sc['props'] = dict(seed=(sc.get('props') or {}).get('seed', 1), **({'map': sc['props']['map']} if (sc.get('props') or {}).get('map') else {})); p['els'] = list(x['els'])
            if x['map'] is None: p.pop('map', None)
            elif x['map'] != KEEP: p['map'] = x['map']
            if x['note']: p['src'] = x['note']
            if x['flat']: p['flat'] = True
            if x.get('fit'): f = x['fit'] if isinstance(x['fit'], (list, tuple)) else [x['fit'], 0, 0]; p['fit'] = [f[0], f[1], f[2], 960, 540]
            if x['enter']: sc['enter'] = x['enter']
            sc['cues'].update(x['cues']); sc['snd'] = auto_snd(p['els'], p.get('map')) + x['snd']
    miss = set(ED) - seen; assert not miss, f'e<N>.py names scenes that do not exist: {miss}'
def todo(PARTS):
    """scenes still in the old look"""
    return {n: [sc['name'] for sc in scs if sc.get('comp') not in ('nv_black', 'nv_chapter') and (n, sc['name']) not in ED and not any(q['k'] in EDK for q in (sc.get('props') or {}).get('els', [])) and not ((sc.get('props') or {}).get('map') and not (sc.get('props') or {}).get('els'))] for n, scs in PARTS.items() if n not in ('s', 't')}
