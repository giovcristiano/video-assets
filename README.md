# Economics of X: channel kit

Everything needed to make another film for the Economics of X channel, or to extend "The Economics of Owning a McDonald's".

Start with `skill/SKILL.md` (the playbook) and `NOTES.md` (the state of the current film).

## Layout

- `skill/SKILL.md`: the channel playbook: what Gio asked for, the look, the scene vocabulary, script rules, voice, photos, sound, render, checks, delivery, upload kit.
- `NOTES.md`: where the McDonald's film stands, its timeline, takes and ids, and what is planned next.
- `docs/sources_mcdonalds.md`: every figure and quote in the film with its source.
- `docs/photo_credits_mcdonalds.txt`: photo credits in order of appearance.
- `engine/`: the film code.
  - `core.py`, `s678.py`: drawing helpers (skia), photo cover-fit and grade, render to ffmpeg.
  - `t1.py`: minute one. `t2.py`: 1:10 to 3:00. `t3.py`: everything after 2:53 and the generic scene builders (start here for a new film).
  - `script3.py`: the part-three script, one entry per spoken line, grouped into takes.
  - `align3.py`: finds each line inside Trevor's takes from the pauses. `marks3.py`: lays lines on the timeline.
  - `audio.py`, `audio_t2.py`, `audio_t3.py`: music, effects and mix.
  - `kit_art.py`: thumbnails, banner, profile picture, watermark.
  - `tools/cs.py`, `tools/dl3.py`: Wikimedia Commons search and download (run on Gio's computer). `tools/photos_to_png.py`: jpg to png after cloning.
- `fonts/`: Figtree (SIL Open Font Licence).
- `vo/`, `vo3/`: timing files (`marks.json`, `marks3.json`, `align3.json`) and Trevor's takes (`vo3/trevor/trevor_part1..7.mp3`).
- `photos/`: every photo used, as JPEG.
- `kit/`: thumbnails and channel art; the upload-kit page and its source.

## Set up

```
git clone --depth 1 -b economics-of-x-kit https://github.com/giovcristiano/video-assets /home/claude/eco
bash /home/claude/eco/setup.sh
```

## Render the McDonald's film again

```
cd /home/claude/eco
python3 engine/t2.py render 0 173 seg/a.mp4          # the first 2:53 (t2 draws t1's scenes too)
python3 engine/t3.py render 173 640 seg/b.mp4        # the rest
printf "file 'a.mp4'\nfile 'b.mp4'\n" > seg/list.txt
ffmpeg -f concat -safe 0 -i seg/list.txt -c copy seg/full.mp4
python3 engine/audio_t3.py                            # writes out/t3_mix_trevor.wav (needs several GB of memory)
ffmpeg -i seg/full.mp4 -i out/t3_mix_trevor.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/film.mp4
```

Rendering runs at about 3.6 frames a second per process: split long ranges across two processes.

## Start a new film

1. Research and write the script as `engine/script_<film>.py` in the shape of `script3.py`.
2. Record Trevor (ids in the skill), fetch the takes, run `align3.py` then `marks3.py` adapted to the new script.
3. Copy the builders from `t3.py` (`P3`, `numscene`, `date_scene`, `name_scene`, `quote_scene`, `card_scene`), write the scene list, design two to four drawings that belong to that business.
4. Stills, render, mix, check, deliver (skill sections 9 to 12).

Finished masters: https://github.com/giovcristiano/video-assets/tree/economics-of-x-masters
