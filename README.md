# earnd channel kit

Everything needed to make and upload earnd videos (study timers: one pixel art scene, the chef, a countdown, original music).
Made 24 Nov 2026. Eleven videos so far: seven 1-hour timers, the 3-hour three-course dinner, and long sessions of 3, 5 and 7 hours (night train, campfire, library).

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
  - `cleanthumbs.py`: the thumbnails (clean frames from each video: close-up, scene, with the chef; no text, no timer) -> `upload_kit/thumbnails/` and `upload_kit/site/img/`. `thumbs.py`: profile picture, banners (and the retired text thumbnails). `grid.py`: coordinate grid for placing effects.
  - `layers.py`: the layer ladder (silence, then one more part per clip) for finding a bad sound by ear. `softcb.py`: the soft chords and bass test clips (17, 18).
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
./split_for_chat.sh out_full/earnd-three-course-dinner-v4.mp4     # parts under 400 MiB + JOIN.txt
python3 grid.py burger fx              # the still with a coordinate grid and its effects
python3 cleanthumbs.py && python3 upload_kit/source/content.py && python3 upload_kit/source/build.py     # rebuild the whole upload kit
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
6. Add the video to `cleanthumbs.py` (VIDEOS), `upload_kit/source/content.py` and `build.py`, rebuild and republish the kit page, update the skill's table, re-zip this folder and send it.

## Long sessions (3, 5, 7 hours)
```
python3 session.py info library                      # timeline
python3 session.py loop library && python3 session.py test library 120   # size estimate: keep the final file under 2 GB
./make_session.sh train                              # 3 h, about 50 min on 2 cores
./make_session.sh campfire                           # 5 h, about 85 min
EARND_CRF=29 EARND_ABR=128k ./make_session.sh library   # 7 h, about 2 h; these settings keep it under 2 GB
python3 session.py remux train                       # new sound on the finished picture
./push_master.sh earnd-10-campfire-under-the-stars-5-hours.mp4     # to GitHub (earnd-masters), confirmed stored
python3 branding.py                                  # the 10 profile pictures and 10 banners
```

## Handover: picking this up in a new chat
1. Attach the repo `giovcristiano/video-assets` with push access, then `git clone --depth 1 -b earnd-kit https://github.com/giovcristiano/video-assets earn && cd earn` (or unzip `earnd_channel_kit.zip`).
2. Load the skill "earnd-videos" (or read `skill/SKILL.md`). It has the format, the chef's voice, prompts, sound rules, build and delivery steps.
3. Finished videos are on the branch `earnd-masters`; its README lists every current file with a download link.
4. If a long render was cut off: run its `make_session.sh` line again (bodies already done are skipped by their `.done` markers only if the `work/` folder survived; otherwise it renders from the start), then `./push_master.sh <file>`.
5. To add a video: see "A new one-hour video, in order" above; long ones get an entry in `scenes2.SESSIONS` instead of `hourly.EXTRA`.

## Videos 12-16 and the clean echo (25 Nov 2026)
- Scenes, chef lines and music for 12-16 live in `scenes3.py` (new effects: falling leaves/petals, fairy lights, city windows). `./run_batch3.sh` renders all five, shortest first; `./checkframes.sh <file> <out.jpg> t1 t2 ...` makes a contact sheet for the checks.
- New palette `folk` (wooden flute, nylon guitar, upright bass) in `earnd_music.py`.
- The "static" Gio heard in every video was the reverb's bright tail. `music.DARK_ROOM = True` (now the default) fixes it; videos 14-16 were made with it. `./run_static_fix.sh` rebuilds the sound of videos 1-13 (picture untouched), checks each and pushes it as a new version: run it only after Gio says go.
