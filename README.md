# NomicsTube: channel kit

The channel is named NomicsTube. "Economics of X" was its working name and survives in the branch names and the skill name.

Everything needed to make another film for the NomicsTube channel, or to change one of the four that exist: "The Economics of Owning a McDonald's", "... a Chick-fil-A", "... a 7-Eleven" and "... a Hampton Inn" (masters on the `economics-of-x-masters` branch).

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

## The second film: Chick-fil-A (start here for a new film)

- `engine/house.py`: the approved look as a library. A film is one module of scenes on top of it.
- `engine/cfa_script.py`, `cfa_align.py`, `cfa_marks.py`: script, alignment, timeline (`cfa/vo/`). `engine/cfa.py`, `cfa_draw.py`: scenes and drawings. `engine/cfa_events.py`, `cfa_audio.py`: sound. `engine/cfa_render.sh`: render in restart-safe pieces.
- `engine/kit5.py`, `kit5_template.html`, `kit_cfa_content.py`, `kit_art_cfa.py`: the upload kit for both films and the Chick-fil-A thumbnails.
- `cfa/vo/`, `cfa/trevor/`: timing files, take texts, generation ids and Trevor's 13 takes. `photos/c_*.jpg`: its photographs.
- `docs/sources_chickfila.md`, `docs/photo_titles_chickfila.txt`.
- The delivered master was joined from the ten pieces plus five keyframe-aligned patches made after a last fact check (`engine/cfa_patch.sh`, `cfa_assemble.py`, `cfa_fullcheck.py`; method and times in `NOTES.md`). Rendering all ten pieces again with today's code gives the corrected pictures directly.

```
cd /home/claude/eco && mkdir -p cfa/seg cfa/out cfa/frames
python3 engine/cfa_marks.py                                    # timeline from cfa/vo/align.json
python3 engine/cfa.py mid                                      # one still per scene, sheets in cfa/frames/
bash engine/cfa_render.sh 0 & bash engine/cfa_render.sh 1 &    # ten pieces, about 90 minutes on two cores
python3 engine/cfa_audio.py                                    # cfa/out/cfa_mix.wav
for i in 0 1 2 3 4 5 6 7 8 9; do echo "file 'p$i.mp4'"; done > cfa/seg/list.txt
ffmpeg -f concat -safe 0 -i cfa/seg/list.txt -c copy cfa/seg/full.mp4
ffmpeg -i cfa/seg/full.mp4 -i cfa/out/cfa_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart cfa/out/The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4   # no -shortest: it drops the last 2 frames
python3 engine/cfa_verify.py cfa/out/The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4 3599,3600,7199,7200,35528   # frames against fresh drawings, packets, timestamps, decode errors
python3 engine/kit_art_cfa.py && python3 engine/kit5.py        # thumbnails, then the kit for both films
```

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

## The fourth film: Hampton Inn (key `htl`, photo prefix `h_`, made without Gio's Mac)

- `engine/htl_script.py` (six takes), `htl_align.py`, `htl_marks.py`, `htl_draw.py` (hotel front, key card, squares, years, roles), `htl.py` (scenes; `Wd()` lands a figure on its words), `htl_events.py`, `htl_audio.py`, `htl_render.sh`, `htl_join.sh`, `htl_verify.py`, `htl_blank.py`; kit words `kit_htl_content.py`, thumbnails `kit_art_htl.py`.
- `htl/vo/` (timing, take texts, generation ids), `htl/trevor/` (six takes), `photos/h_*.jpg` (55), `docs/sources_hampton.md`, `docs/photo_titles_hampton.tsv`, `docs/photo_credits_hampton.tsv`.
- `docs/tools_cloud/`: getting Commons photos into the cloud workspace with no Mac (`warm.py` builds addresses for the cloud browser, `dl.py` downloads).
- `docs/master_facts/`: length, size and sha256 of masters that are not on this disk, so `kit5.py` still shows their tabs as ready.

```
cd /home/claude/eco && mkdir -p htl/seg htl/out htl/frames
python3 engine/htl_marks.py && python3 engine/htl.py mid && python3 engine/htl_blank.py 0 1142
setsid nohup bash engine/htl_render.sh 0 & setsid nohup bash engine/htl_render.sh 1 &   # ten pieces, about 85 minutes on two cores
python3 engine/htl_audio.py && bash engine/htl_join.sh
python3 engine/htl_verify.py htl/out/The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4 3599,3600,7199,7200,34241
```
