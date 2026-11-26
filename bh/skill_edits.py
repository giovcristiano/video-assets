"""Skill edits after the Black Holes video and the Solar System v2 fix (25 Nov 2026).
Applied to the kit copy of SKILL.md and proposed to Gio's saved skill."""
import json
E = []

# 1) plan the time: add the 2-hour numbers
E.append(("""Background renders are stopped a few minutes after a reply ends, so keep working in the same turn until the file is done.""",
"""The 2-hour Black Holes video (25 Nov 2026) took about 3 hours, most of it machine time: 25 stills and 16 narration parts in parallel, word timings 10 minutes, 25 loops 12 minutes, 49 tails 20 minutes, then the checks (section 9). Background renders are stopped a few minutes after a reply ends, so keep working in the same turn until the file is done. Run at most two heavy jobs at once on this 2-core, 8 GB machine: a third speech-recogniser or render job slows everything and can run out of memory (a killed job prints nothing; check it is still alive)."""))

# 2) narration alignment: word timings, not pauses alone
E.append(("""- Slow it by **lengthening pauses, never stretching his voice**: `solar/narr.py` finds every pause (quieter than the part's speech level minus 26 dB, and never above -42 dB, for 120 ms or more), aligns the text to them (`align2`: commas and sentence ends of the text matched to the pauses in order, sentence ends required, commas optional, a second pass that follows the first pass's matches so drift cannot build up), cuts each sentence out with 70 ms before and 160 ms after, stretches its comma pauses x1.3, and lays the sentences out again: 1.85 s between sentences (+0.012 s per word of the sentence before, +/-0.15 s), 3.4 s between segments, 5.5 s between chapters, narration starting at 4.6 s. That made 120 words a minute and a 2:49:15 narration. About 2 to 4 percent of boundaries may land on a comma instead of the full stop; that only moves a pause, nothing is lost.""",
"""- Slow it by **lengthening pauses, never stretching his voice**, and **find the sentence ends from the words, not from the pauses alone**:
  1. `python3 qc/asr_words.py <video dir>` runs an offline speech recogniser over each narration part and writes every word's start and end to `tts/partNN.words.json` (sherpa-onnx with NVIDIA Parakeet TDT 0.6B v2 int8, from the k2-fsa/sherpa-onnx GitHub release `asr-models`, unpacked to `/home/claude/asr/models/`; about 10 minutes per hour of narration on two cores; `pip install sherpa-onnx num2words`).
  2. `narr.py` (ALIGN=asr, the default) finds every pause (quieter than the part's speech level minus 26 dB, never above -42 dB, 120 ms or more), matches the script's words to the recognised words, and cuts each sentence at the longest pause between the start of its last word and the start of the next sentence's first word (no pause there: the pause the word times point into, else 40 ms before the next word). It keeps up to 70 ms before and 160 ms after (never more than half the pause), stretches comma pauses x1.3, and lays the sentences out again: 1.85 s between sentences (+0.012 s per word of the sentence before, +/-0.15 s), 3.4 s between segments, 5.5 s between chapters, narration from 4.6 s. That makes about 120 words a minute (Solar System v2 2:48:43 of narration, Black Holes 1:49:28).
  - Why: the first Solar System master was cut by pauses alone (`align2`, still there as ALIGN=pauses). The speech-recogniser check found 244 of its 1,204 sentence clips one clause off, in 41 runs (a clause sitting on the wrong side of the pause, so the 3.4 and 5.5 s pauses fell mid-sentence and the captions were a clause out). It was re-cut with word timings and re-delivered as v2. Never go back to pauses alone."""))

# 3) engine: new effects, motion map, dim, encoder default, loop dir
E.append(("""  - Effects per scene live in `Scene.__init__` in `pxlong.py` (twinkle on every scene, plus boil, glitter, flicker, waves, particles and glows placed from the grid sheets). `DIM` darkens the brightest stills; `recolour_neptune()` turns the old cobalt Neptune into its true pale greenish blue.""",
"""  - Effects per scene live in `Scene.__init__` in `pxlong.py` (twinkle on every scene, plus boil, glitter, flicker, waves, particles and glows placed from the grid sheets). `DIM` darkens the brightest stills (the blue giant star needed 0.70); `recolour_neptune()` turns the old cobalt Neptune into its true pale greenish blue.
  - Coherent effects for beams and rings (added for Black Holes): `Ripple(mask, cx, cy, strength, wavelength, w)` sends soft bands of light outwards (pulsar beams, quasar jets, the observatory laser; build the beam mask with `cone(cx, cy, angle, w0, spread)`), and `Swirl(mask, cx, cy, strength, arms, w)` turns a pattern slowly round a centre (the photon ring). Never use per-pixel `Flicker` on a smooth beam, ring or bright core: it looks like static. `Glitter(..., maxext=7)` skips painted lines (orbits) so only star-like specks sparkle.
  - Before rendering loops, run `python3 qc/motion_map.py /tmp/mm <names>`: each still beside a map of where it moves. Solid things (radio dishes, domes, towers, trees, furniture, snow on rocks) must not move: keep them out of the twinkle region (`sky`) and the effect masks. The first Black Holes pass had twinkling dish panels, a boiling dish, sparkling cloud bits and a flickering galaxy core; all fixed from the maps.
  - `LOOPDIR=<dir> python3 px/pxlong.py loop <names>` writes loops for a new video into its own folder (library loops can be symlinked from `solar/loops/`). The encoder's default is now CRF 26 for everything; the Black Holes head and tails were made at CRF 21 by mistake (harmless: same parameter sets, slightly larger file), and a CRF 21 Solar System v2 would have been 2.14 GB, right at the GitHub cap."""))

# 4) sound: limiter value now in mix.py, and the measured results
E.append(("""- `solar/mix.py` puts the pad 16 dB under the voice's active level, measures the mix and sets it to -18 LUFS with a limiter at -2.4 dBFS, AAC 192k. The Solar System mix measured -18.0 LUFS integrated, LRA 7.9 LU, true peak -1.8 dBTP (the AAC encode overshoots the -2.4 dBFS limiter a little; use `limit=0.70` to land under -2).""",
"""- `solar/mix.py` puts the pad 16 dB under the voice's active level, measures the mix and sets it to -18 LUFS with a limiter (`limit=0.70`), AAC 192k. Solar System v1 measured true peak -1.8 dBTP with the old `limit=0.76` (the AAC encode overshoots); with 0.70, Solar System v2 measured -18.1 LUFS, -2.3 dBTP, LRA 8.0 and Black Holes -18.1 LUFS, -2.3 dBTP, LRA 9.2 (the quiet music after the narration sits about 9 LU under it)."""))

# 5) checking a finished video
E.append(("""- **Finished videos go on GitHub**""",
"""- **Check every finished video before delivering it** (Gio cannot watch three hours, and Claude cannot watch or listen, so measure). The tools are in `qc/`:
  - `content_check.py <dir>`: every recognised word of each raw narration part against the script. Both videos differed in about 0.6 percent of words, nearly all recogniser spelling (digits, names, disc/disk); Theo made three harmless swaps ("then" read as "and", "has" as "is", "nights" as "night"). Settle a doubtful word with the second recogniser (Moonshine base) before calling it Theo's. Never regenerate narration for a harmless swap.
  - `boundary_check.py <dir>` (HEADS=0 to check each cut once, from the sentence ends): transcribes the last 2.2 s (and with HEADS=1 the first 2.2 s) of every sentence clip in the finished `audio/vo.wav` and checks the clip holds its own last words and not the next sentence's first word. Pad every clip with 0.4 s of silence (without it the recogniser returns nothing for clips that start mid-word) and read the audio from disk, not the whole track into memory. Re-listen to each flag with `recheck_flags.py <dir> <numbers>` (longer windows, both recognisers): in both videos every flag was a spelling ("X1", "2040s", "forever") or a recogniser glitch, and no cut was misplaced.
  - `video_qc.py <dir> <master>`: packets and timestamps (expect exactly 30 x seconds frames, no gaps), seams between the joined files (each judged against the largest step nearby: all effects change together every 2 s and at every loop start), black frames (only the fade in and out), a contact sheet of every scene taken from the master itself, and loudness (integrated, true peak, LRA, loudest moments, the music tail). Known and accepted: each 24 s loop restart shows a faint texture refresh (the new keyframe re-codes the textures: about 1 brightness level on average, 3 to 7 percent of pixels shift by more than 4 levels on calm textured scenes such as Europa; invisible in still frames). x264 `ipratio`, `mbtree=0` and CRF 22 do not remove it; only encoding each scene run in one piece would, at about three times the render time.
  - `kit_check.py <kit folder> <dir>`: captions (valid SRT, in order, no overlaps, at most 2 lines of 42 characters, every narration word present), chapters (0:00 first, 10 s apart), titles under 100 characters, tags under 500, description under 5,000 bytes.
  - Say in the reply what was checked, what was found and fixed, and what still needs an ear (the voice's tone, the music's feel).
- **Finished videos go on GitHub**"""))

# 6) GitHub: v2 naming and README sections
E.append(("""a longer video near that size needs a higher CRF or two parts. Put the link in the reply and on the upload kit page.""",
"""a longer video near that size needs a higher CRF or two parts. Put the link in the reply and on the upload kit page. A re-delivery keeps the old file in the branch, moves it under "Replaced: do not upload" in the README with the reason, and updates `upload_kit/data/masters.json` (the page's status lines and links come from it). Git LFS copies each file into `.git/lfs/objects` while committing, so a commit needs room for a second copy of every new file: check free disk space first (this machine has about 10 GB free) and remove intermediate files (the `video_only.mp4` joins, old tails) beforehand."""))

# 7) costs
E.append(("""- Spent so far: 2,280 on stills for the two tests (12 stills), 1,890 on voice auditions, about 400 on an early placeholder line; the Solar System video 5,140 (27 stills) + 113,226 (narration), plus one 8,502-character narration call that the connector refused as too long (it may have been billed).""",
"""- Total for a 2-hour video: about 80,000 (Black Holes: 25 stills 4,750 + narration 75,111 for 74,987 characters in 16 parts).
- Spent so far: 2,280 on stills for the two tests (12 stills), 1,890 on voice auditions, about 400 on an early placeholder line; the Solar System video 5,140 (27 stills) + 113,226 (narration), plus one 8,502-character narration call that the connector refused as too long (it may have been billed); the Black Holes video about 79,900. The Solar System v2 fix cost nothing (same narration, re-cut)."""))

# 8) videos table
E.append(("""| A Journey Through the Solar System (`upload_kit/journey-through-the-solar-system/`) | 3:00:00 | The first full video. 101 segments, 20,339 words, Theo Silk, 43 scenes (27 new stills + 12 library), narration 2:49:15 then quiet music. Script in `solar/script_1-4.txt`, timeline in `solar/timeline.json`. |""",
"""| A Journey Through the Solar System (`upload_kit/journey-through-the-solar-system/`) | 3:00:00 | The first full video. 101 segments, 20,339 words, Theo Silk, 43 scenes (27 new stills + 12 library). v2 (25 Nov 2026) re-cut every sentence with word timings: narration 2:48:43 then quiet music; new captions and chapters. v1 is replaced. Script in `solar/script_1-4.txt`, timeline in `solar/timeline.json` (v1's kept as `timeline_v1.json`). |
| A Journey to the Black Holes (`upload_kit/a-journey-to-the-black-holes/`) | 2:00:00 | 72 segments, 13,513 words, 49 scene runs (25 new stills + 5 library), narration 1:49:28 then quiet music. From John Michell's dark stars (1783) to Gaia BH3, Sagittarius A*, the EHT images, LIGO, Hawking radiation and the far future. Script and pipeline in `bh/`. |"""))

# 9) library count
E.append(("""The edge: voyager, oort. Home base: cabin.""",
"""The edge: voyager, oort. Home base: cabin. Black holes (25): bh_disk, bh_ring, bh_horizon, bh_lens, bh_stream, bh_merger, bh_hawking, bh_farfuture, bh_giant_star, bh_supernova, bh_neutron, bh_binary, bh_gaia, bh_globular, bh_milkyway, bh_observatory, bh_s2, bh_core, bh_elliptical, bh_quasar, bh_early, bh_dish, bh_snowdish, bh_ligo, bh_study (a candlelit 18th-century study)."""))
E.append(("""39 approved stills are already in `px/ai/`""", """64 approved stills are already in `px/ai/`"""))
E.append(("""`px/ai/` (39 approved stills)""", """`px/ai/` (64 approved stills)"""))

# 10) files in the kit
E.append(("""- `brand/` (profile picture, banner, watermark, logo 28 source, `brand.md`)""",
"""- `bh/` (the Black Holes video, the newest pipeline: copy this folder for the next video): the same files as `solar/` plus `narr.py` with word-timing alignment, `tts/partNN.words.json`, `skill_edits.py`
- `qc/` (checks): `asr_words.py`, `qc_asr.py`, `content_check.py`, `boundary_check.py`, `video_qc.py`, `kit_check.py`, `motion_map.py` (the speech models are not in the zip: see section 5)
- `brand/` (profile picture, banner, watermark, logo 28 source, `brand.md`)"""))

json.dump([{"old_string": a, "new_string": b} for a, b in E], open("/home/claude/sleep/bh/skill_edits.json", "w"), indent=1)
S = open("/home/claude/sleep/SKILL.md").read()
for a, b in E:
    assert S.count(a) == 1, a[:80]
    S = S.replace(a, b)
open("/home/claude/sleep/SKILL.md", "w").write(S)
print(len(E), "edits applied to the kit copy;", len(S), "chars")
