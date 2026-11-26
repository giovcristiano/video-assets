# Building the picture for a NomicsTube film (brief for the scene builder)

You are building the whole picture track of one film: its drawings and its scene list. The narration, the timings
and the photographs already exist. The owner of the channel (Gio) has approved a look and has given hard rules; the
finished gas station film is the model. Your job is to match it, not to invent a style.

Repo root: `/tmp/nteco` (a symlink to `/Users/giovanni/Desktop/FINALLY/nomicstube FINAL/_work/eco`; use `/tmp/nteco`
in commands, it has no space). Python: `/tmp/nteco/../venv/bin/python` does not resolve through the symlink, so use
`"/Users/giovanni/Desktop/FINALLY/nomicstube FINAL/_work/venv/bin/python"` (called PY below). Run engine commands from
`/tmp/nteco/engine`. The machine is shared and slow at times: be patient with long commands, never run more than two
engine processes at once, and never render the whole film (the lead does that on another machine).

## Read first (in this order)
1. `skill/SKILL.md` sections 1, 2, 3, 4 and 22 (the rules and the look). Section 22 is the most important.
2. `engine/gas.py` and `engine/gas_b.py`: the approved scene list. This is the pattern to copy: `Wd`, `P_`, `add`,
   `C/S_/E_`, photo captions, the title scene, quotations, the final scene.
3. `engine/gas_draw2.py` and `engine/gas_draw3.py`: the approved drawings (solid panels with soft shadows, lit glass
   displays with counting figures, labels in clear space). Reuse their helpers (`panel`, `glass`, `tnum`, `head_`,
   `swap_line`, `tail`, `figure_line` ...).
4. `engine/nt_kit.py`: general builders written for these films (`board_scene`, `split_scene`, `icons_scene`,
   `fill_scene`, `figure_scene`, `pair_scene_k`, `bracket`, `leader`, `lit_text`). They take your film's own objects as
   small drawing callbacks. All six builders run (see `engine/_kit_test.py` and its sheet `cin/frames/sheet_kit.jpg`: that test uses plain boxes as
   stand-ins; YOUR callbacks must draw the real object). If you need a change in one, do not edit nt_kit: copy the
   function into your own `<key>_draw.py` and change it there.
5. `engine/house.py` (the look library) and `engine/core.py` (helpers) as reference when you need them.
6. Your film's `engine/<key>_script.py`, `<key>/vo/marks.json` (cue times), `<key>/vo/align.json`, `<key>/ph/notes.tsv`
   and the contact sheets `<key>/ph/sheet_*.jpg` (look at all of them), and `docs/research_<key>.md` (the sourced facts).

Do not edit any shared file: `house.py`, `core.py`, `nt_kit.py`, `gas*.py`, `cfa*.py`, `sub*.py`, `htl*.py`,
`sev*.py`, `nt_remix.py`, `film_remix.py`, or anything belonging to another film key. Write only:
`engine/<key>_draw.py` (drawings; add `_draw2.py` if it grows past ~900 lines), `engine/<key>.py` (scene list; add
`<key>_b.py` if long), `engine/<key>_events.py` (sound cues, see below), and scratch stills under `<key>/frames/`.
Do not use git.

## Gio's rules (all of them are hard)
- **A business-specific animation about every 30 seconds** of the film, real photographs carrying the time between
  them. Never more than about 40 s without one; they do not need to come faster than every 20 s. An animation that
  runs longer than about 15 s gets a photograph cut into the middle of it (see how `gas.py` re-adds `PUMP` after
  photos: `add(t, SAME_SCENE, 0.3)` returns to the running drawing).
- **No generic templates.** No grids of squares, no plain bar charts, no bare number cards (a big number alone on the
  dark stage), no cards that are only words. Every figure sits on something that belongs to THIS business and is
  drawn as that thing: for a cinema a ticket, a marquee, a popcorn tub, a row of seats, a projector; for a casino a
  roulette wheel, a slot machine's glass, chips, a hotel tower; for an airline a boarding pass, a seat map, a
  departures board, a fuel gauge, a credit card; for a football team a scoreboard, a field, a stadium bowl, a cheque,
  a ticket. Test: could this drawing appear unchanged in a film about another business? If yes, redraw it.
- **Solid, not sketchy.** Filled panels with soft shadows and lit displays, as in `gas_draw2.py`. No thin outline
  art. Never redraw a real logo, wordmark or trademarked shape (no mouse ears, no swoosh, no team logos, no airline
  tail logos, no card-network marks). Team/company names appear as plain text only.
- **No text across the lines of a drawing.** Labels sit in clear space and are tied to the thing with a bracket or a
  leader line. Nothing overlaps anything. Nothing runs off the frame (1920x1080; keep text inside x 60..1860,
  y 50..1040) and nothing collides with the heading or the caption line.
- **No source credits on screen for figures.** No "Source: ..." footers and no source names in headings. Allowed:
  place labels on photographs; the outlet and date on a typeset quotation or headline card; "(our arithmetic)" or
  "an illustration" inside a figure's own line where the number is ours.
- **Photographs:** only those in `<key>/ph/list.tsv` (files `photos/<prefix><name>.jpg`). No photo twice (`P_` asserts
  it). A place label only where notes.tsv gives one. A photo must fit the line it sits under: a line that names a
  company, building or place needs a photo that really shows it, otherwise use a drawing. 3 to 9 s per photo, slow
  push (z 1.02..1.10), short two-part captions with the key words in the accent as in the gas film. Aim to use at
  least 60 of the photos; about half of the running time should be photographs.
- **Quotations** are the exact words in the script line (the script marks them; they are listed for your film in your
  task). Typeset them with `quote_scene` / the headline card as the gas film does, with the speaker's role and the
  outlet and date from `docs/research_<key>.md`. Do not change a word; a quotation that starts mid-sentence starts
  lower-case with an ellipsis and gets no invented full stop. Do not name a person the research does not name.
- **Numbers on screen must be the script's numbers** (check each against the script line and the research file; if
  the narration rounds, show the rounded figure the voice says or the exact sourced one, never a third number).
  Figures land on the word that speaks them (`Wd(line_id, 'phrase')`).
- **Structure:** cold open (chapter a) on a strong photo, hook figures on the business's own objects; after the line
  "Let's open the books." the title scene over a photo (the title text is in your task) until chapter b starts;
  each chapter opens on a photograph; the verdict (chapter v) ends on the last short line over a strong photo, then
  `final_scene` with the title, as in `gas_b.py`.
- Accent colour and on-accent colours are given in your task; use `A()`, `AT()` from `cfa_draw` rather than literals.

## How to work
1. Plan on paper first: list every chapter with its lines and cue times and decide where each animation goes (one per
   ~30 s) and what object it is. Aim for 22 to 28 animations in a 10-11 minute film, built from perhaps 10 to 14
   distinct drawings (a drawing can return with new figures), plus 60+ photos.
2. Write the drawings, then the scene list. Keep `PY <key>.py list` working at all times (it prints every scene with
   its start time; fix any gap or overlap it reports).
3. Look at your work. `PY <key>.py stills <t,t,...> <tag>` writes a contact sheet of frames at those times to
   `<key>/frames/` (see `Hs.cli` in house.py for the exact arguments and output path). Check EVERY animation at two
   or three moments (just after it appears, at its fullest, at its end) and every photograph once, by reading the
   images. Fix overlaps, clipped text, labels on top of drawing lines, empty-looking frames, figures that do not match
   the narration, and photos cropped badly (use `f0`/`f1` focus and `z`).
4. Sound cues. Keep a module-level list `SFX = []` in your scene file and append a cue wherever something happens on
   screen, as tuples `(kind, t, extra)`: `('title', t, None)` exactly once, at the moment the title appears;
   `('roll', t0, t1)` for a figure that counts from t0 to t1; `('land', t, None)` for a figure or stamp that appears
   without counting; `('paper', t, None)` when a quotation or headline card comes in; `('marker', t, None)` when a
   highlight sweeps a phrase; `('lift', t, note)` for a small element popping in (note = a MIDI number 62 to 74,
   rising within one scene); `('soft', t, note)` for a gentle chime on a label. About 12 to 20 cues a minute is
   right; none on plain photographs. Then `engine/<key>_events.py` is just: add `/tmp/nteco/engine` to sys.path,
   `import <key>`, `EV = sorted(<key>.SFX, key=lambda e: e[1])`.
5. Write `<key>/scene_report.txt`: one line per scene (start time, kind: photo/animation/quote/title, name), then the
   list of gaps between animation starts, the count of photos used, and anything you were unsure about (a figure you
   could not verify, a photo that only loosely fits).

Finish only when: `list` shows no gap and no photo used twice; no stretch longer than 40 s without an animation; every
still you looked at is clean; the report is written. Your final message: the counts (animations, distinct drawings,
photos used), the longest gap between animations, and the list of doubts. Do not ask questions.
