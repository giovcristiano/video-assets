# earnd channel kit

Everything needed to make and upload earnd videos (study timers: one pixel art scene, the chef, a countdown, original music).
Made 24 Nov 2026. Videos so far: five 1-hour timers and the 3-hour three-course dinner.

## What's here
- `skill/SKILL.md`: the channel playbook. Read this first. It is also saved as the Claude skill "earnd-videos".
- `PROMPTS.md`: the exact image prompts for every still and for the chef portrait.
- `ai/`: the stills (burger, cart, cocoa, ramen, pizza, c1 c2 c3 for the dinner) and `chef.jpg`. `fonts/`: VT323 and friends.
- Engine (Python 3 with PIL, numpy, scipy; ffmpeg):
  - `simple.py`: loads a still, the effects (rain, snow, steam, glow, embers, flame), the chef and his box, `SCENES`.
  - `hourly.py`: the one-hour builder (24 s lossless loop, ffmpeg-drawn timer, Python-rendered chef moments), `EXTRA` per scene.
  - `courses.py`, `courses3h.py`: the three-course dinner (preview and full three hours).
  - `earnd_music.py`: music palettes and the ledger of which video used which songs. `course_long.py`, `course_music.py`, `music_long.py`, `music.py`: the instruments and song writers.
  - `amb2.py`: rain and fire made of separate drops and crackles (not hiss).
  - `thumbs.py`: thumbnails, profile picture, banners. `grid.py`: coordinate grid for placing effects.
  - `v2.py v3.py v4.py v7.py common.py art.py styles.py scenes7.py hour.py audio2.py audio3.py`: older modules the engine still imports (parchment panel, typing sounds, text sprites).
- `upload_kit/`: `source/content.py` + `build.py` + `template.html` build `site/index.html`; `site/captions/*.srt`; `site/img/` thumbnails, banners, profile picture; `text/` every field as plain text.
  Live page: https://claude.ai/artifact/LeXxnpNF6RWgBwtjtFVMtc
- The finished videos are on GitHub: `giovcristiano/video-assets`, branch `earnd-masters` (Git LFS). This kit is the branch `earnd-kit` of the same repo.
  New video: add the mp4 to `earnd-masters` (never `git add .`; name the files), add its row and sha256 to that branch's README, push, and confirm the LFS object with the batch API. Then commit the updated kit here.

## Commands (run inside this folder)
```
EARND_MIN=1 ./make_hour.sh burger      # 90 s test of the whole one-hour structure -> out_full/test-burger.mp4
./make_hour.sh burger                  # the real hour (about 20 min on 2 cores) -> out_full/earnd-1-burger-by-the-window.mp4
python3 hourly.py songs                # only for the first five videos: builds their shared 24-song pool into audio_h/ (do this before their audio step)
EARND_TEST=1 ./make_dinner.sh          # short test of the three-course video
./make_dinner.sh                       # the real three hours (about 50 min, about 1 GB)
./split_for_chat.sh out_full/earnd-three-course-dinner.mp4     # parts under 400 MiB + JOIN.txt
python3 grid.py burger fx              # the still with a coordinate grid and its effects
python3 thumbs.py && python3 upload_kit/source/content.py && python3 upload_kit/source/build.py     # rebuild the whole upload kit
python3 earnd_music.py guitar night    # measure palettes (Claude can't hear: numbers only)
python3 sample.py burger pizza dinner  # 75 s mp3 of a video's real opening sound: send this BEFORE rebuilding anything
python3 stems.py                       # music alone, fire alone, rain alone, to find which part sounds bad
python3 hpcheck.py out_full/x.mp4 1800 60   # headphone check: bass alike in both ears, no ear-to-ear jumps
python3 hourly.py remux burger out_full/<current>.mp4 v5   # new sound on the same picture (2 min)
EARND_MIN=1 EARND_MUSIC=guitar:0 ./make_hour.sh pizza    # audition a palette on any scene
```

## A new one-hour video, in order
1. Write the prompt from the recipe in the skill (section 4), generate one still, look at it, save it as `ai/<key>.jpg`.
2. `python3 grid.py <key>`, read off coordinates, add `SCENES['<key>']` in `simple.py` (title, fx, glows).
3. Add `EXTRA['<key>']` in `hourly.py`: reward word, the chef's three intro lines, the ambience list, `music=(palette, base)`. Add that pair to `LEDGER` in `earnd_music.py`.
4. `EARND_MIN=1 ./make_hour.sh <key>`, look at frames, send Gio the test.
5. `./make_hour.sh <key>`, check it (skill section 8), send it.
6. Add the video to `thumbs.py`, `upload_kit/source/content.py` and `build.py`, rebuild and republish the kit page, update the skill's table, re-zip this folder and send it.
