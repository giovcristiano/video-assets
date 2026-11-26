# The Transurfer: reality-bending channel (Neon 2), handover

Gio's faceless long-form YouTube channel, named **The Transurfer** on 20 Nov 2026, about ideas that sound like they bend reality (Reality Transurfing, Many Worlds, the simulation hypothesis, the nature of time). Everything is drawn in code in the **Neon 2** style: glowing neon line art on black, a rigged stick-figure cast acting out every sentence, one visual world per video. It is narrated by ElevenLabs "Declan Sage".

**Read `SKILL.md` first.** It is the full playbook: topic and script rules, voice settings, the Neon 2 look and engine, the effort bar, sound levels, render settings, the QA checklist and every correction Gio has given. Cosmic Geometry, the first style, is retired; the notes about it further down are history.

## The look is Painted Pixel (locked 26 Nov 2026)

Gio locked a new look for the channel on 26 Nov 2026: painted pixel-art scenes, a locked camera, and animated events inside each scene. Everything needed to make a video in it is in `kit/build/pixel/`: start with `kit/build/pixel/PAINTED_PIXEL.md`. Neon 2 is retired for new videos; its engine stays in the kit as history.

## Status (23 Nov 2026)

| Video | Length | Neon 2 code | Neon 2 master |
|---|---|---|---|
| V4 You Might Be Living in a Simulation | 19:54 | `kit/build/neon/v4x_0–4.js`, page `sim2.html` | done 23 Nov: `video4/` on `reality-bending-masters` (1440p in two parts + 1080p) |
| V3 You're Hallucinating Reality Right Now | 19:03 | `v3x_0–3.js`, page `hl2.html` (224 shots, lint clean) | done: `video3/` on `reality-bending-masters` |
| V2 Every Version of You Already Exists | 31:30 | `v2x_0–3.js`, page `mw2.html` (281 shots, lint clean) | done: `video2/` on `reality-bending-masters` |
| V1 How You Can Bend Reality | 31:40 | `v1x_0–3.js`, page `v1x.html` (about 245 shots) | never rendered. The only full Video 1 is the Cosmic `Bend_Reality` parts |
| V5 Time Doesn't Actually Exist | 17:40 | `v5x_0–3.js`, page `v5x.html` (192 shots, lint clean, NEGK/MISSN empty); script, alignment, audio and captions in `kit/v5/`, timeline `kit/build/v5/v5_tl.js` | never rendered. No Video 5 file exists; its final mix is in `audio/` on the masters branch |

V5's script doc: https://claude.ai/artifact/KUKysS6yGoi8W5uvzgqgD7. Narration: ElevenLabs flow `wAGHbyLhHOmUFgxXyIt2`, voice `kqVT88a5QfII1HNAEPTJ`, `eleven_v4`, one take per chapter, 13,914 credits. Final mix `v5/final_v5.wav` (two-pass loudnorm, −14.3 LUFS integrated; voice 12.7 dB over the bed). Captions: `kit/v5/Time_Doesnt_Actually_Exist.srt` (409 captions, at most 42 characters a line). Ten thumbnails: `thumbnails/final/4K/V5_*`, specs in `kit/build/mw/thumb5.js`. Upload pack: `uploads/V5_upload_pack.md` and the V5 tab of the upload kit page.

The narration takes and `final_v5.wav` are not in the repo (size). To rebuild the audio, download the takes from the ElevenLabs flow into `v5/vo/` as `t0.mp3`…`t14.mp3`, then run `alignlib_v5.py`/`build_tl_v5.py`, `audio_v5.py` and `loudnorm_v5.sh`.

### Rebuild and render a Neon 2 video

```bash
bash reality-bending/kit/restore.sh                       # puts build/, neon/, fonts/ and the per-video folders under /home/claude
cd /home/claude/build/neon
python3 /home/claude/neon/negk.py hl2.html                # must print NEGK [] and MISSN []
PAGE=hl2.html TAG=v3 python3 /home/claude/neon/sheet_neon.py 0 1143 .55   # contact sheets in /home/claude/neon/sheets/
python3 /home/claude/neon/lint_neon.py hl2.html           # 0 errors, 0 identical consecutive device sets
cd /home/claude/neon
setsid nohup ./run_master.sh hl2.html /home/claude/hl/layout_hl.json /home/claude/neon/chunks_v3 20 > /dev/null 2>&1 < /dev/null &
mkdir -p /home/claude/out && ./finalize2.sh /home/claude/neon/chunks_v3 /home/claude/hl/final_hl.wav /home/claude/out/Youre_Hallucinating_Reality_Right_Now_No_Seriously_NEON
```

Layouts and final audio: V1 `br/layout.json` + `br/final_long.wav` (page timeline `build/web/long_tl.js`), V2 `mw/layout_mw.json` + `mw/final_mw.wav`, V3 `hl/layout_hl.json` + `hl/final_hl.wav`, V4 `sim/layout_sim.json` + `sim/final_sim.wav`, V5 `v5/layout_v5.json` + `v5/final_v5.wav`. Chunk counts: 18 for V5, 20 for V3 and V4, 32 for V1 and V2. `kit/neon/queue.sh` runs every remaining render and finalize in order (freeze each page into `build/neon_v<N>r/` first; V5 waits for `build/neon_v5r/READY`). `finalize2.sh` deletes the chunks once the joined master checks out (`KEEP_CHUNKS=1` keeps them).

---

# History (Cosmic Geometry era, 19–22 Nov 2026)

## Status (22 Nov 2026)

**Video 4, "You Might Be Living in a Simulation (No, Seriously)": finished; upload this one first (see the launch order in SKILL.md section 15).**
- 19:54, cold open + 14 chapters, 53 scenes, 2,840 words. Gio asked for it optimised for views and watch time and said "I trust you", so it was made end to end without a script review.
- Script doc with sources: https://claude.ai/artifact/2rbTXaVdQVFPpcLSTgLRyC. Machine copy: `kit/sim/sim_script.py`.
- Narration: ElevenLabs flow `OfHBP8zgSr4EdLLBL3ka`, voice `kqVT88a5QfII1HNAEPTJ`, `eleven_v4`, one take per chapter (`kit/sim/gen_ids.json`), 16,262 credits. Downloaded straight from the signed links, aligned one file per chapter.
- 1440p upload master and 1080p copy: `reality-bending-masters` branch, folder `video4/`. Captions: `uploads/captions/You_Might_Be_Living_in_a_Simulation.srt`.
- Thumbnails: `thumbnails/final/4K/V4_Simulation_*` (test picks 1, 2, 7). Upload pack: `uploads/V4_upload_pack.md` and the kit page.

```bash
bash reality-bending/kit/restore.sh
cd /home/claude/sim && mkdir -p vo chunks        # vo/sN.mp3 -> sN_48.wav and sN_16.wav with ffmpeg -nostdin
python3 sim_script.py && python3 alignlib_sim.py --run && python3 build_tl_sim.py
python3 test_scenes_sim.py && python3 empty_check_sim.py
python3 audio_sim.py                            # don't run this while rendering: it halves the render speed
LR_SCALE=1.3333 LR_Q=1.0 LR_CRF=10 LR_PRESET=medium LR_DIR=/home/claude/sim/chunks_master python3 render_sim.py 0 2 4 ... & (same) python3 render_sim.py 1 3 5 ...
bash finalize_master_sim.sh && python3 captions_sim.py   # master + 1080p copy; captions write "Gödel" with its umlaut
```

## Status of videos 1–3 (20 Nov 2026)

**Video 1, "How You Can Bend Reality (No, Seriously)": finished.**
- 31:40, 15 chapters. Gio approved it ("everything is PERFECT") after the bell and two animation fixes.
- 1440p upload master (2.55 GB, CRF 10): see "Where the big files are".
- Captions: `kit/br/How_You_Can_Bend_Reality.srt`.

**Video 2, "Every Version of You Already Exists (No, Seriously)": 1080p preview delivered, waiting for Gio's review.**
- Preview: 31:30, 1080p, 219 MB, -14.3 LUFS, sent in the chat on 19 Nov 2026 with `kit/mw/Every_Version_of_You_Already_Exists.srt`. Not yet approved; no 1440p master yet.
- Script: cold open + 13 chapters, about 4,540 words. Doc with sources: https://claude.ai/artifact/TmLdZNBKDitJDHfBMcSc6H. Machine copy: `kit/mw/mw_script.py` (writes `mw_script.json` and the per-chapter TTS text `p_<id>.txt`).
- Chapter ids in video order: e0 (cold open), e1, e2, e3, e4, e5, e6, e11, e7, e8, e12, e13, e9, e10. The ids are historical; the order list in `mw_script.py` is what counts.
- Chapter starts: 1:33 The Experiment, 3:49 The Cat, 5:38 The Idea, 7:38 The Man, 9:56 The Branches, 11:53 The Count, 13:22 The Other Multiverses, 16:23 The Choice, 18:51 The Problems, 21:10 Can We Test It?, 24:06 The Immortal, 27:22 The Chip, 29:12 This Branch.
- Narration: ElevenLabs flow `F3nGxOhcqvlejldkyooU`, voice `kqVT88a5QfII1HNAEPTJ`, model `eleven_v4`, one take per chapter (generation ids in `kit/mw/gens_mw.json`). 26,197 credits in total.
- The first 13 sections are one joined file with 2 s gaps (`every_version_of_you_narration_declan.mp3`, aligned in `kit/mw/align_mw.json`). Chapter XI "The Immortal" (id e13) was added later and is its own file (`quantum_immortality_chapter_declan.mp3`, generation `VeAPfuvb89f36laIxhT4`, aligned in `kit/mw/align_e13.json`). `build_tl_mw.py` reads both.
- **Getting audio out of ElevenLabs:** once Gio opened this cloud environment's network access, a direct download worked: `creative_get_generations` returns a signed `full_res_url`, and `curl` fetches it. Try that first. If the host is blocked, join the takes in the ElevenLabs sandbox and ask Gio to drag the file into the chat.
- All 102 scenes are written (`kit/build/mw/M0.js` shared devices, cards and title; `M1.js`-`M5.js` one function per paragraph). Every scene runs clean and no word cue is missing. Checked on the finished file: all 13 cards, voice starts within 0.13 s of the timeline at every chapter.
- **Open question for Gio (decides the master's encode setting):** GitHub LFS refuses any file over 2 GiB. A 31:30 master at CRF 10 comes out near 2.5 GB, so it is either two exact halves (like video 1) or one file rendered a little lighter (about CRF 12.5, roughly 1.9 GB). He has said both "no pieces" and "don't compress"; ask, do not guess.

## How to continue video 2

```bash
bash reality-bending/kit/restore.sh            # copies the kit to /home/claude/{build,fonts,br,mw}
cd /home/claude/mw && mkdir -p vo chunks
# narration: joined file -> vo/mw48.wav (48 kHz mono) and vo/mw16.wav; chapter e13 -> vo/e13_48.wav and vo/e13_16.wav
python3 align_mw_run.py                        # only if align_mw.json is missing
python3 align_e13.py                           # only if align_e13.json is missing
python3 build_tl_mw.py                         # -> layout_mw.json + /home/claude/build/mw/mw_tl.js
python3 test_scenes.py e                       # must print: missing cues: []
python3 empty_check.py                         # scenes that draw nothing for more than ~1.5 s
python3 stills_mw.py /tmp/sheet.jpg e13        # contact sheet; peek_mw.py for full-size frames
python3 audio_mw.py                            # music beds, bells, sound effects, ducked mix -> mix_mw.wav
python3 render_mw.py 0 2 4 ... & python3 render_mw.py 1 3 5 ...   # 60 s chunks, two workers
bash finalize_mw.sh                            # joins chunks, loudness to -14 LUFS, muxes
python3 captions_mw.py                         # -> Every_Version_of_You_Already_Exists.srt
```

Chunks that end before the e13 chapter card do not change when the e13 audio arrives, so they can be rendered first.

1440p master: `LR_SCALE=1.3333333333 LR_Q=1.0 LR_CRF=10 LR_PRESET=medium LR_DIR=<dir> python3 render_mw.py ...` (about 5 fps per worker here).

## Video 3: "You're Hallucinating Reality Right Now (No, Seriously)"

- Finished at 1080p: 19:03, 13 chapters, 56 scenes, 2,801 words, -14.4 LUFS. The file, captions and the 14 narration takes are on the `reality-bending-masters` branch in `video3/`. No 1440p master yet; at CRF 10 it should come out near 1.9 GB, so it can be one file.
- Script doc with sources: https://claude.ai/artifact/7KdSrpWKY4EwvGCvsAp8CM. Machine copy: `kit/hl/hl_script.py`.
- Narration: one ElevenLabs take per chapter, downloaded straight from the signed links (`kit/hl/gens_hl.json`), aligned one file per chapter (`alignlib_hl.py --run`). 15,535 credits.
- This is the cleanest pipeline to copy for a new video: `kit/hl/` plus `kit/build/hl/` (`H0.js` devices and title, `H1.js`-`H4.js` scenes).

```bash
bash reality-bending/kit/restore.sh
cd /home/claude/hl && mkdir -p vo chunks        # put e0.mp3 ... e13.mp3 in vo/, then make eN_48.wav and eN_16.wav with ffmpeg -nostdin
python3 hl_script.py && python3 alignlib_hl.py --run && python3 build_tl_hl.py
python3 test_scenes_hl.py                       # must print: missing cues: []
python3 audio_hl.py
python3 render_hl.py 0 2 4 ... & python3 render_hl.py 1 3 5 ...
bash finalize_hl.sh && python3 captions_hl.py
```

## Thumbnails

Ten per video, 40 in all, in `thumbnails/final/` (`4K/` to upload, `noText/` for other wording). Rules are in SKILL.md section 11.

```bash
bash reality-bending/kit/restore.sh
cd /home/claude/thumbs
python3 test_thumbs.py                          # draws every thumbnail, prints any error
python3 render_thumbs.py ap_hl_1 ap_hl_2        # named ones, or no names for all
python3 sheets.py                               # sheet_bend.jpg, sheet_mw.jpg, sheet_hl.jpg, sheet_sim.jpg at phone size
python3 export_final.py                         # final/4K, final/noText, final/web
```

It needs Chrome and Playwright. The fonts (Cinzel, Cormorant Garamond, Inter Black) are bundled in `kit/fonts/`.

Gio said the 30 "look so good" on 20 Nov 2026 and had not picked winners yet. Review canvas: https://claude.ai/artifact/5vF23snppkGKYR3Z2ne72h. `thumbnails/final/sheets/` shows all ten per video on one image; SKILL.md section 11 has a table of all 30.

## The locked brand

`brand/` holds everything the channel page uses: the profile picture (#1 Wave Rider, 800 px to upload plus a 2160 px master), the banner (#2 Name On A Wave, 2560×1440), `description.txt` (898 of 1,000 characters) and `keywords.txt` (366 of 500). SKILL.md section 14 has the rules the description follows.

## Profile pictures

Fifteen options for the channel's profile picture are in `profile-pictures/` (`upload_800/` to upload, `master_2160/` masters, two sheets showing all 15). **Gio locked #1, Wave Rider, on 20 Nov 2026.** Review canvas: https://claude.ai/artifact/CzPRfkDw9Ya3LGJXdaDqpT. Rules and a table of all 15 are in SKILL.md section 12.

```bash
bash reality-bending/kit/restore.sh
cd /home/claude/thumbs
python3 render_avatars.py                       # all 15, plus check_dark.jpg and check_light.jpg (circles at 300, 98, 48, 24 px)
python3 export_avatars.py                       # avatars/final/800, avatars/final/2160, avatars/final/web
```

## Banners

Ten options for the channel banner are in `banners/` (`upload_2560x1440/` to upload, `no_words/`, two sheets showing all 10). **Gio locked #2, Name On A Wave, on 21 Nov 2026.** Review canvas: https://claude.ai/artifact/XfpHgd6Ax9hawLmXdwQoKY. YouTube's layout, the rules and a table of all 10 are in SKILL.md section 13.

```bash
bash reality-bending/kit/restore.sh
cd /home/claude/thumbs
python3 render_banners.py                       # all 10 at 2560x1440; prints FAIL if the words leave the phone safe area
python3 export_banners.py                       # banners/final/upload, banners/final/noText, banners/final/web
```

## Folder map

- `SKILL.md`: the style guide.
- `kit/build/web/`: video 1 engine (`long_core.js`) and scenes (`L1.js`-`L5.js`), page `long.html`.
- `kit/build/mw/`: video 2 copy of the engine (extra glyphs) and scenes, page `mw.html`. Also the thumbnail renderer (`thumb.html`, `thumb.js`, `thumb2.js`, `thumb3.js`, `thumb4.js`, `hl_dev.js`) the profile pictures (`avatar.js`) and the banners (`banner.js`).
- `kit/build/hl/`: video 3 engine and scenes, page `hl.html`.
- `kit/build/sim/`: video 4 engine copy, devices (`S0.js`) and scenes (`S1.js`-`S4.js`), page `sim.html`.
- `kit/build/synth.py`: the instruments for the music and sound effects.
- `kit/br/`: video 1 pipeline (alignment, timeline, audio, render, captions, finalize) and its data.
- `kit/mw/`: video 2 pipeline and data.
- `kit/hl/`: video 3 pipeline and data.
- `kit/sim/`: video 4 pipeline and data (the newest; copy this one for a new video).
- `kit/thumbs/`: thumbnail, profile picture and banner scripts.
- `kit/fonts/`: Cinzel, Cormorant Garamond and Inter Black (thumbnails).
- `thumbnails/`: the finished thumbnails.
- `profile-pictures/`: the 15 profile picture options (#1 is the one in use).
- `banners/`: the 10 banner options (#2 is the one in use).
- `brand/`: the locked profile picture, banner, description and keywords.
- `uploads/`: the upload pack for each video (titles, chapters, description, tags, pinned comment) and the .srt captions. Click-to-copy version: https://claude.ai/artifact/SyzmGf51Etqkz4HZXF1KEN
- `kit/uploadkit/`: the source of that page (`content.py`, `template.html`, `build_kit.py`, `write_packs.py`).

## Where the big files are

Upload masters and narration audio are NOT on this branch, so cloning it stays quick. They are on the `reality-bending-masters` branch, stored with Git LFS.

## Rules that matter most (the rest is in SKILL.md)

- No AI-looking imagery, no big on-screen words taken from the narration, text away from the edges.
- Every chapter card has its own line. Vary the visuals; nothing jumps or flickers.
- Bells and sound effects stay far behind the voice.
- Honest framing: models are called models; physics keeps its real disagreements; every fact is checked.
- Never compress an upload master to make it smaller.
