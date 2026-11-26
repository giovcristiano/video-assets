# Tycoon Media: full channel kit, version 2

**Download the kit:** https://github.com/giovcristiano/video-assets/raw/tycoon-channel-kit/TycoonMedia_Channel_Kit_v2.zip (34 MB). `TycoonMedia_Channel_Kit.zip` on this branch is version 1, kept for the record.

Packed 26 Nov 2026, 7:30pm Melbourne. This kit is everything needed to carry the channel on in a new chat, or to hand it to someone else.

**Give a new chat this file first, then `1_skill_and_rules/Tycoon_Media_SKILL.md`.**

It replaces version 1, packed at 6:20pm the same day. Version 1 was made before the 1440p rule, the no-text-cards rule and the GPU rendering method. Those three are now in every document here.

## 1. The films

The full list, with lengths, sizes and every direct download link, is in **`VIDEOS.md`** next to this file. All 10 films are on the `hd-master` branch of the private repo `giovcristiano/video-assets`, and every link was checked on 26 Nov.

- **Ready by every current rule:** Red Bull and Twitter to X.
  - Both are 32 minutes, 1440p, with no text cards.
  - Links: `RedBull_full_1440p.mp4`, `Twitter_full_1440p.mp4`.
- **Done, but made under older rules:**
  - Nvidia, Anthropic and SpaceX are long enough. They are 1080p and still have text cards.
  - Rockstar, Palantir, OpenAI, FTX and WeWork are also under 30 minutes.
- **Never upload `Twitter_full_1080p.mp4`.** It is the first render, with the list cards you rejected.

## 2. What is in this kit

### `1_skill_and_rules/`

- **`Tycoon_Media_SKILL.md`:** the channel skill, updated 26 Nov.
  - It covers the three look rules, no text cards, 1440p, comparing against the Anthropic film before sending, redesigning a scene after the sound is mixed, rendering on GPUs, the banned list and the order of work.
  - Paste it into a new chat, or install it (next item).
- **`tycoon-media-yt-channel-skill_INSTALLABLE.zip`:** the same skill as a plugin.
  - Upload it to your Claude account so it replaces the installed copy, which is still the old text.
  - Claude cannot replace it from the desktop app.
- **`PLAYBOOK.md`:** the same rules without the skill header. This is the copy on the repo's `main` branch.
- **`HANDOVER.md`:** the full log of every film and every decision. The newest section is at the bottom: 1440p, the fourth pass, GPU rendering.
- **`KIT_README.md`:** how the working trees on `main` are laid out.
- **`claude_memory_notes/`:** three short notes Claude saved about how you work: 1440p, no text cards, GPU rendering. Drop them into a new Claude Code memory folder if you want them remembered.

### `2_upload_kit/`

- **`index.html`:** the upload page for all ten films.
  - It holds titles A/B/C plus spares, descriptions with chapters, tags, pinned comments and the reply with sources, plus pronunciation notes, schedule and settings.
  - Open it in a browser. Red Bull and Twitter now point at the 1440p files.
- **`text/`:** every field as a plain text file, ready to paste.
- **`captions/`:** an English .srt for each film. The timings still match, because no scene moved in the redesign.
- **`content.py`, `build_kit.py`, `kit_template.html`, `kit_data.json`:** the source that builds the page.
- **`TycoonMedia_Watermark_300.png`:** the video watermark.
- **Live copy:** https://claude.ai/artifact/3B5mZgagspo3ng6jXtGtPE (private to you).
  - That live copy still shows the 1080p names for Red Bull and Twitter. Use the `index.html` in this folder, or ask a new chat to republish it.

### `3_thumbnails/`

- **Output folders:** ten thumbnails per film for Nvidia, Anthropic, SpaceX and Rockstar, and six for each film after that.
  - `out/`, `out2/`: Nvidia, Anthropic, SpaceX.
  - `out_rs/` Rockstar, `out_pl/` Palantir, `out_oa/` OpenAI, `out_fx/` FTX, `out_ww/` WeWork, `out_rb/` Red Bull, `out_tw/` Twitter.
  - Each folder also has a numbered `sheet_*.jpg`.
- **No picks yet.** You have not picked any thumbnails. Answer with a number and they get exported at 3840x2160.
- **The makers:** `make2.py` (the saturated Magnates Media style that replaced the rejected dark set), `make_<film>.py`, `cutout.py` (removes a portrait's background) and the `html_*/` layouts.
- **Style:** the thumbnail rules are in the skill, step 9.

### `4_channel_art/`

- **`dark-gold/`:** the approved dark-and-gold set.
  - **You picked banner B33 Laurel** (21 Nov).
  - P33 Laurel is the matching profile picture. It was sent with the banner but you have not confirmed it.
  - Upload sizes are in `upload_2560x1440/` and `upload_800/`.
- **`description.txt`, `description_v2_A.txt`, `description_v2_B.txt`, `keywords.txt`:** the channel page text.
- **`README.md`:** the history of the 40 profile pictures and banners, and what you said about each set.

### `5_how_films_are_built/`

The code, to copy the method for the next company.

- **`shared_kit/`:** the engine every film uses.
  - `rm_src/`: the Remotion scenes and kinds, `ed.jsx` (photo, page capture, date, number, person, words), the stage and camera, the renderer `render_full.mjs`.
  - `h1/`: the timeline builder `tl.py`, the scene helpers `bk.py`, the photo plan, the polish pass, the mixer, the narration-alignment tools, `mux.sh` and `final.sh`.
- **`theme_examples/`:** two `edtheme.js` files, which hold a film's typeface, accent and marker colour. One file per company.
- **Company-only animations:**
  - Red Bull: `rbd.jsx`, `rbd2.jsx`, `rbd3.jsx`.
  - Twitter: `twd.jsx`, `twd2.jsx`, `twd3.jsx`.
  - The `*3.jsx` files are the 26 Nov replacements for every text card.
- **Scene files:** `redbull_build.py`, `twitter_build.py` decide which line gets which scene, cue by cue. The "FOURTH PASS" blocks at the end are the redesign.
- **Scripts and facts:** `*_script_gen.py` are the full scripts, and `*_facts.md` give every fact with its source.
- **`render_tools/`:**
  - `fast_render_1440.sh`: renders at 1440p, one GPU per part.
  - `verify_tl.py`: proves no scene moved after a redesign.
  - `check_film.sh`: the full decode check.
  - `still.mjs`, `reel.mjs`: stills, and a preview reel of chosen scenes.
  - The original `render-kit` files: `setup.sh`, `fast_render.sh` and its README.

### `6_reference_frames/`

What the style looks like, so a new chat can see it rather than guess.

- **`approved_bar_Anthropic_film_every_10s/`:** the approved film, one frame every 10 seconds. This is the bar.
- **`Twitter_after_fourth_pass/`, `RedBull_after_fourth_pass/`:** every rebuilt scene, plus Red Bull one frame every 20 seconds.
- **`banned_examples/`:** the list card you called lazy. Never this again.

## 3. Not in the kit (too big, it's in the repo)

- **The films:** links in `VIDEOS.md`.
- **The full working trees:** narration audio, music, photos and fonts for each film.
  - Sources are mirrored on `main` under each film's folder. Red Bull and Twitter there are the 26 Nov versions.
  - Red Bull and Twitter with all their media are on branch `render-kit` as `redbull.tar` and `twitter.tar`. Those tars hold the scenes before the fourth pass, so copy `main`'s `twitter/` and `redbull/` sources over them before rendering again.
- **The sound-effect and old music library:** `assets/` on `main`.

## 4. To make the next film in this style

It needs a machine with a shell (Claude Code or a cloud session); a plain chat can research and script but cannot render. The order:

1. A facts file with fetched sources. Primary sources first, both sides of anything disputed.
2. A script of 30 minutes or more, one idea per line, with chapter questions typed into the company's own interface.
3. Narration: Michael C. Vincent on ElevenLabs.
   - Voice `uju3wxzG5OhpWcoi3SMy`, model `eleven_v4`, one take per chunk.
   - Then forced alignment for the cue times.
4. Music: original instrumental beds on ElevenLabs Music (`eleven_music_v2_5`), about 15 dB under the voice. No library music: Scott Buckley and Kevin MacLeod caused Content ID claims.
5. The material sheet:
   - 50 or more real photographs (aim far higher; the playbook's standard is 150+).
   - Real pages to capture.
   - People's photos from you only.
   - Logos as real files.
6. 12 to 15 animations that exist only in this company's story, planned before scening.
7. Scenes:
   - One real thing per frame. **No text cards**: no lists, no key/value boxes, no boxed quotes.
   - Then the audit: count the text cards (must be 0), the layouts and the photos. Lay a contact sheet beside the Anthropic one.
8. Show you the first two minutes with sound before building the rest of a new look.
9. Render at 1440p.
   - On a multi-GPU machine use `GL=vulkan` with one card per part (`render_tools/fast_render_1440.sh`). About 87 frames a second, against 18 in software.
   - Then `check_film.sh`: frame count equals the timeline, full decode, audio and video the same length, about -15.5 LUFS.
10. Push to `hd-master` with Git LFS, add a README row, send the direct link, and add the film to the upload kit.

## 5. Open items (parked, nothing is broken)

- **Upload the installable skill zip** (section 2). Until you do, the installed skill is the old text.
- **No real page captures yet.** Red Bull and Twitter are built on photographs and their own animations; the Anthropic film is built on page captures. Parked on your word ("not now").
- **Leftovers from the redesign.** A few beats are still type alone, and a few photographs repeat. In Twitter, the Wilmington court and the Stock Exchange appear three times each.
- **Red Bull's picture is half software, half GPU.** About half of it was drawn on the GPUs; the frames are very close to software but not identical. I checked it against the reviewed stills, scene by scene, and saw no difference.
- **Thumbnails:** no picks yet for any film.
- **Older films:** Palantir, OpenAI, FTX and WeWork need the long cut, the no-text-cards pass and 1440p before upload. Rockstar needs the same, plus about 4 more minutes. Nvidia, Anthropic and SpaceX would need the pass and a 1440p render to match.
- **The Vast.ai machine** (port 40088, 8× RTX 3090) is still running and billing. Nothing of this channel's work needs it any more: both films are on GitHub. Stop or destroy it in the Vast console when your other sessions are done with it. Note: destroying it deletes `/root/sw`, which belongs to the SoftwareWorks session.
- **Pronunciation and the mix** were never checked by ear. Claude can't hear.

## 6. Where everything lives

- **Repo:** https://github.com/giovcristiano/video-assets (private).
  - `hd-master`: the finished films.
  - `main`: `HANDOVER.md`, `PLAYBOOK.md`, each film's sources, `channel/` (art and upload kit), `thumbnails/`, `tools/`.
  - `render-kit`: Red Bull and Twitter with all their media.
  - `tycoon-channel-kit`: this kit as a zip.
- **Upload kit (live page):** https://claude.ai/artifact/3B5mZgagspo3ng6jXtGtPE
- **On this Mac:** `~/Desktop/SoftwareWorks/TycoonMedia_Channel_Kit/` (this folder) and `TycoonMedia_Channel_Kit_v2.zip` next to it.
