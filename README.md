# NomicsTube: channel kit

The channel is named NomicsTube. "Economics of X" was its working name and survives in the branch names and the skill name.

Everything needed to make another film for the NomicsTube channel, or to extend "The Economics of Owning a McDonald's".

Start with `skill/SKILL.md` (the playbook) and `NOTES.md` (the state of the current film).

## Layout

- `skill/SKILL.md`: the channel playbook: what Gio asked for, the look, the scene vocabulary, script rules, voice, photos, sound, render, checks, delivery, upload kit.
- `NOTES.md`: where the McDonald's film stands, its timeline, takes and ids, and what is planned next.
- `docs/sources_mcdonalds.md`: every figure and quote in the film with its source.
- `docs/photo_credits_mcdonalds.txt`: photo credits in order of appearance.
- `engine/`: the film code.
  - `core.py`, `s678.py`: drawing helpers (skia), photo cover-fit and grade, render to ffmpeg.
  - `t1.py`: minute one. `t2.py`: 1:10 to 3:00. `t3.py`: everything after 2:53 and the generic scene builders (start here for a new film).
  - `script3.py`: the part-three script, one entry per spoken line, grouped into takes. `script4.py`: the nine chapters added for the 19:18 cut.
  - `align3.py`: finds each line inside Trevor's takes from the pauses. `marks3.py`: lays lines on the timeline.
  - `align4.py`, `marks4.py`, `t4.py`, `audio_t4.py`: the same four steps for the 19:18 cut (timeline `vo4/marks4.json`); the model for extending any approved film.
  - `audio.py`, `audio_t2.py`, `audio_t3.py`: music, effects and mix.
  - `kit4.py`, `kit4_content.py`, `kit4_template.html`: the upload kit (captions, text files, page).
  - `kit_art.py`: thumbnails, banner, profile picture, watermark.
  - `tools/cs.py`, `tools/dl3.py`: Wikimedia Commons search and download (run on Gio's computer). `tools/photos_to_png.py`: jpg to png after cloning.
- `fonts/`: Figtree (SIL Open Font Licence).
- `vo4/`: the 19:18 cut's timeline (`marks4.json`), alignment, take texts, generation ids and Trevor's takes 8 to 16.
- `engine/tools/recover.py`, `remux.py`: get the finished frames back out of an mp4 that was still being written when the machine restarted, without re-encoding (used once; see the playbook's traps).
- `vo/`, `vo3/`: timing files (`marks.json`, `marks3.json`, `align3.json`) and Trevor's takes (`vo3/trevor/trevor_part1..7.mp3`).
- `photos/`: every photo used, as JPEG.
- `kit/`: thumbnails and channel art; the upload-kit page and its source.

## Set up

```
git clone --depth 1 -b economics-of-x-kit https://github.com/giovcristiano/video-assets /home/claude/eco
bash /home/claude/eco/setup.sh
```

## Render the McDonald's film again (19:18 cut)

```
cd /home/claude/eco
python3 engine/t2.py render 0 173 seg/a.mp4                    # the first 2:53 (t2 draws t1's scenes too)
python3 engine/t4.py render 173 1158.95 seg/b.mp4              # the rest; t4 loads t3's scenes on the 19:18 timeline (about 2.5 hours on one core)
printf "file 'a.mp4'\nfile 'b.mp4'\n" > seg/list.txt
ffmpeg -f concat -safe 0 -i seg/list.txt -c copy seg/full.mp4
python3 engine/audio_t3.py && python3 engine/audio_t4.py       # the approved 10:40 mix, then the 19:18 mix built on it
ffmpeg -i seg/full.mp4 -i out/t4_mix_trevor.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/film.mp4
python3 engine/kit4.py                                         # the upload kit
```

`python3 engine/t3.py render 173 640 seg/b.mp4` still renders the 10:40 cut (it reads `vo3/marks3.json` unless `ECO_MARKS` is set).
