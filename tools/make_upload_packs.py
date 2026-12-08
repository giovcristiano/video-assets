#!/usr/bin/env python3
"""Upload pack for the creepy mystery channel: The Tehran UFO Incident (1976). Writes packs.json, the .txt pack and captions.srt."""
import json, os, re, sys, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.dirname(HERE); PROJ = os.path.expanduser('~/creepy_work/tehran')
chapters = open(f'{D}/chapters.txt').read().strip()

# ---- captions from the real word timings (script text, whisper-aligned times)
sys.argv = ['build.py', PROJ, 'x']
spec = importlib.util.spec_from_file_location('b', os.path.expanduser('~/creepy_work/kit/build.py')); b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
parts, toks, marks, _ = b.parse(); A = json.load(open(f'{PROJ}/vo/align.json')); T, Te = A['T'], A['Te']
cues = []; ti = 0
for p in parts:
    for sent in re.split(r'(?<=[.?!])\s+', p.replace('\n', ' ')):
        words = sent.split()
        while words:
            line = []
            while words and len(' '.join(line + [words[0]])) <= 42 * 2: line.append(words.pop(0))
            n = sum(1 for w in line for x in re.split(r'[\s\-–]+', w) if b.norm(x))
            if n == 0: continue
            cues.append((T[ti], Te[ti + n - 1], ' '.join(line))); ti += n
assert ti == len(toks), (ti, len(toks))
def st(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}'
srt = []
for i, (a, e, txt) in enumerate(cues):
    nxt = cues[i + 1][0] if i + 1 < len(cues) else e + 1
    e = min(max(e + 0.25, a + 1.0), nxt - 0.04)
    if len(txt) > 42:  # split into two lines at the space nearest the middle
        mid = len(txt) // 2; k = min((j for j, c in enumerate(txt) if c == ' '), key=lambda j: abs(j - mid)); txt = txt[:k] + '\n' + txt[k + 1:]
    srt.append(f'{i + 1}\n{st(a)} --> {st(e)}\n{txt}\n')
open(f'{D}/captions_en.srt', 'w').write('\n'.join(srt))

import collections
_lines = [l for l in open(f'{D}/photo_credits.txt').read().split('\n')[2:] if '|' in l]
_by = collections.OrderedDict()
_short = []
for l in _lines:
    t, a, lic, _ = [x.strip() for x in l.split('|')]
    t = re.sub(r' - geograph\.org\.uk - \d+', '', t); t = re.sub(r'\.(jpe?g|png|JPE?G|PNG)$', '', t); t = re.sub(r'\s*\(\d+\)$', '', t)
    a = re.sub(r'\s+', ' ', a).split('Creator:')[-1].strip() or 'unknown'
    a = a.replace('Unknown authorUnknown author', 'unknown')
    if a in ('see page', 'unknown', ''): a = 'Wikimedia Commons contributor'
    _by.setdefault(lic, [])
    if a not in _by[lic]: _by[lic].append(a)
    _short.append(f"{t} ({a}, {lic})")
credits = '\n'.join(f"{lic}: {', '.join(names)}" for lic, names in _by.items()) + "\nFull list of photos in the pinned comment."
credits_full = "Photo credits:\n" + '\n'.join(_short)

sources = """Sources:
US Defense Attache Office Tehran, message "Reported UFO Sighting", 23 September 1976, with DIA evaluation sheet (declassified; FOIA release 1996)
Capt. Henry S. Shields, "Now You See It, Now You Don't!", USAF MIJI Quarterly, October 1978
Bob Pratt / National Enquirer interviews with Gen. Azarbarzin and Hossein Pirouzi, 1976-77
Parviz Jafari, National Press Club, 12 November 2007
Philip J. Klass, UFOs: The Public Deceived (1983); Bruce Maccabee, Iranian Jet Case report
Sky positions computed with NASA JPL Horizons"""

desc = f"""In September 1976, two Iranian Air Force F-4 Phantoms were sent up after midnight to chase a bright light over Tehran. As they closed in, their instruments failed. One pilot tried to fire a missile, and his weapons panel went dead.

Using the declassified US intelligence cable, the Defense Intelligence Agency's own evaluation and the pilots' later accounts, we go through the night in the cable's own order, then test the explanations fairly. Tell us in the comments what you think they saw, and subscribe for more real cases.

{chapters}

{sources}

Photo credits (real photographs, Wikimedia Commons, and US government documents):
{credits}

The night scenes are illustrations made for this video with AI image tools, and the narration uses an AI voice. Real photographs and documents are credited above and labelled on screen.

#UFO #Tehran1976 #UnsolvedMysteries"""

tags = ["1976 tehran ufo incident", "tehran ufo", "iranian f4 ufo", "dia ufo report", "declassified ufo", "parviz jafari", "f-4 phantom ufo", "imperial iranian air force", "ufo documentary", "real ufo cases", "military ufo encounter", "unexplained mysteries", "ufo jets weapons failed", "1970s ufo"]
tags_text = ', '.join(tags)

titles = ["The Night Iran's Fighter Jets Chased a UFO | Tehran 1976",
          "He Tried to Fire a Missile. His Weapons Panel Went Dead.",
          "The Declassified Cable: What Happened Over Tehran in 1976"]
spare = ["Tehran 1976: Two Phantoms, One Light, and a US Intelligence Report",
         "The UFO Report the Defense Intelligence Agency Rated 'High Value'"]

pin = """Jupiter, faulty jets, a meteor, or something else? The US analyst rated the report as high value, but it never says what the object was. What do you think the crews saw?

Main sources: the declassified DIA cable and evaluation (1976), the USAF MIJI Quarterly (1978), and the pilots' later accounts.

""" + credits_full

money = ("Low risk in my reading (I'm not a lawyer). Original script and narration, original illustrations, code-made sound bed, freely licensed or public-domain photos with credits, and public-domain US government documents. "
         "No third-party footage, news clips or copyrighted photos of the pilots. Sourced, balanced commentary is the safe side of the reused and inauthentic content rules.")

settings = [["Audience", "No, it's not made for kids"],
            ["Age restriction", "None needed"],
            ["Altered or synthetic content", "Yes. The night illustrations are stylised, so it's not strictly required, but disclosing keeps the label in the expanded description."],
            ["Paid promotion", "No"],
            ["Category", "Education (Entertainment also fits)"],
            ["Video language / title and description language", "English"],
            ["Captions", "Upload captions_en.srt (script text with the real word timings)"],
            ["Licence", "Standard YouTube Licence"],
            ["Comments", "On, hold potentially inappropriate comments; pin the comment above"],
            ["End screen", "Subscribe button plus the Valentich video"],
            ["Playlist", "Add to the \"Real Encounters\" playlist with the other cases"],
            ["Chapters", "Automatic chapters off; the timestamps are in the description"],
            ["Test & Compare", "Computer Studio only: test the 3 titles, or 3 title + thumbnail pairs. Editing the title or thumbnail stops the test."]]

images = [{"path": f"{PROJ}/thumbs/thumb1_weapons_dead.jpg", "label": "1 He fired. His weapons died. + real F-4"},
          {"path": f"{PROJ}/thumbs/thumb2_the_cable.jpg", "label": "2 The UFO report the US classified + the cable"},
          {"path": f"{PROJ}/thumbs/thumb3_two_jets.jpg", "label": "3 2 jets. 1 light. No answer."}]

# ---- limits and chapter rules
for t in titles + spare: assert len(t) <= 100, t
assert len(desc) <= 5000, len(desc); assert len(tags_text) <= 500, len(tags_text); assert len(pin) <= 10000
assert '—' not in desc + pin + ''.join(titles + spare), 'em dash'
ts = [l.split()[0] for l in chapters.splitlines()]
secs = [int(x.split(':')[0]) * 60 + int(x.split(':')[1]) for x in ts]
assert secs[0] == 0 and len(secs) >= 3 and all(b_ - a_ >= 10 for a_, b_ in zip(secs, secs[1:])) and A['D'] - secs[-1] >= 10
for im in images: assert os.path.exists(im['path']), im

video = {"id": "tehran-1976", "name": "The Tehran UFO Incident (1976)", "short": "Tehran 1976",
         "file": f"{D}/tehran_1976_full.mp4 (1080p, 20:11). Also on GitHub: https://github.com/giovcristiano/video-assets/releases/tag/cm-tehran-1976. Captions: {D}/captions_en.srt",
         "titles": titles, "spare": spare, "description": desc, "tags_text": tags_text, "pin": pin, "money": money, "settings": settings, "images": images}
kelly = json.load(open(os.path.expanduser('~/creepy_work/deliver/packs_all.json')))
pack = {"kit_title": "Creepy Mystery Channel Upload Kit", "videos": [video] + [v for v in kelly['videos'] if v['id'] != video['id']]}
json.dump(pack, open(f'{HERE}/packs.json', 'w'), indent=1)
json.dump(pack, open(os.path.expanduser('~/creepy_work/deliver/packs_all.json'), 'w'), indent=1)
txt = [f"UPLOAD PACK: {video['name']}", f"FILE: {video['file']}", "", "TITLES (Test & Compare):"] + [f"{i + 1}. {t} ({len(t)})" for i, t in enumerate(titles)] + ["Spares:"] + [f"- {t}" for t in spare] + \
      ["", f"DESCRIPTION ({len(desc)} chars):", desc, "", f"TAGS ({len(tags_text)} chars):", tags_text, "", "PINNED COMMENT:", pin, "", "SETTINGS:"] + [f"- {k}: {v}" for k, v in settings] + ["", "MONEY:", money]
open(f'{HERE}/Tehran 1976 - upload pack.txt', 'w').write('\n'.join(txt) + '\n')
print('ok', len(desc), 'desc chars;', len(tags_text), 'tag chars;', len(cues), 'caption cues;', len(pack['videos']), 'videos in kit')
