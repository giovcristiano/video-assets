# Building the picture for a film's NEW chapters (brief for the scene builder)

A finished ~10 minute NomicsTube film has been extended to 20+ minutes: new chapters of narration were inserted
between its last body chapter and its verdict (chapter `v`). The first half's picture exists and is approved. You build
the picture for the new chapters only, in the same look, and make the join seamless.

Read, in this order, and follow all of them: `docs/SCENE_BRIEF.md` (the owner's hard rules and the look),
`docs/SCENE_BRIEF_REMOTE.md` (everything heavy runs on the remote machine `newbox` over ssh; you write code locally in
`/Users/giovanni/nt_work/eco/engine/` and copy your files up; NOTHING is deleted on the remote machine), then this
file. Where they differ, this file wins, then the REMOTE brief.

## What exists (read it all before writing)
- `engine/<key>.py` (+ `<key>_b.py` if present), `<key>_draw.py`, `<key>_draw2.py`, `<key>_events.py`: the film as
  built. Reuse its helpers (`Wd`, `P_`, `Q_`, slots, `SFX`, its drawing functions) exactly as that film uses them, and
  reuse its drawings with new figures wherever a new line is about the same object.
- `engine/<key>_script.py` now includes the new lines (from `engine/<key>_ext.py`); `<key>/vo/marks.json` and
  `align.json` on the remote machine have been rebuilt, so every old line id keeps its place and the verdict lines
  have moved to the end. `docs/research_<key>_2.md` holds the sourced facts for the new lines.
- New photographs: `<key>/ph/list2.tsv`, `<key>/ph/notes2.tsv`, sheets `<key>/ph/sheet2_*.jpg` on the remote machine
  (ready when notes2.tsv exists; if it is not there yet, do the drawings first and check again every few minutes).
  Photos left unused by the first half (in `<key>/ph/list.tsv` but not in the scene list) may also be used. No photo
  twice in the whole film.

## What you write
- `engine/<key>_x.py`: the scenes for the new chapters, added with the film's own `add`/`P_` helpers. Import the film
  module the way `<key>_b.py` does (or `gas_b.py`: `G = sys.modules['__main__'] if hasattr(sys.modules['__main__'], 'P_') else sys.modules['<key>']`).
- `engine/<key>_draw3.py`: new drawings (only if needed; reuse first).
- Two small edits to the existing scene file(s), and nothing else in them:
  1. `import <key>_x` at the point where the other part is imported (before `Hs.cli`), so the new scenes load.
  2. The join: any scene of the old last body chapter that ran "until the verdict" (ended at the first `v` line) must
     now end where the first new line begins, and the verdict's opening scene must start from the last new line.
     Find them by running `PY <key>.py list` on the remote machine after wiring: no scene may be longer than about
     20 s, and there must be no gap.
- Sound cues: append to the film's `SFX` list as that film does (no second `title` cue).
- `<key>/scene_report_ext.txt` (locally and copied up).

## Targets for the new chapters (they run about 10 to 12 minutes)
- A business-specific animation about every 30 seconds: 22 to 26 animation starts across the new chapters, never more
  than about 40 s without one, real photographs between them, about half the new running time on photographs.
- No generic templates; every figure on an object of THIS business. No source credits under figures. No text over the
  lines of a drawing. Labels in clear space. Nothing off-frame.
- Figures exactly as the narration says them, landing on the word; every count finished at least 0.3 s before its
  scene cuts; swapping caption lines never overlapping.
- Quotations (lines of `<key>_ext.py` that are only quoted words; the research file lists them with speaker, outlet
  and date) typeset as the film's other quotations: word for word, lower-case with an ellipsis if mid-sentence, no
  invented full stop, speaker's role, outlet and date. Never a photo or drawing of a person.
- A photo must fit its line: a line naming a company, building or place needs a photo that really shows it.

## Check and finish
`PY <key>.py list` clean on the remote machine (no gap, no photo twice, nothing over ~20 s unless it is a drawing with
photo cut-ins); stills of every new animation at two or three moments and every new photograph once (copy contact
sheets down to a `mktemp -d` folder to look at them); the first-half scenes unchanged (compare `list` output before
the first new line with the film's old `scene_report.txt` times: they must match). Do not render the film.
Final message: counts (animation starts, distinct new drawings, reused drawings, photos used), the longest gap between
animation starts in the new chapters, the two join points and their scene lengths, and your doubts. No questions.
