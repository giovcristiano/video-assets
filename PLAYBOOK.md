---
name: "the-ai-shipper-yt-channel-skill"
description: "Use when researching, scripting, voicing, animating, rendering, or making thumbnails or channel art for Gio's faceless AI tutorials YouTube channel TheAIShipper, so it follows his approved rules."
---

# TheAIShipper: AI tutorials channel playbook

Gio's faceless YouTube channel that teaches AI and tech tools (tutorials and "explained" videos). Claude makes everything: research, script, narration, animation, sound, thumbnails. This file is the whole method. The files it names are in the kit (see "The kit").

## Videos already made (don't repeat the topics)

| # | Title | Length | Project folder |
|---|---|---|---|
| 1 | The Ultimate Claude Code Tutorial (Beginner to Pro) | 17:05 | `ccvid` |
| 2 | GPT-6.2 Explained | 13:53 | `gptvid` |
| 3 | How to Build Your First App With AI | 10:41 | `appvid` |
| 4 | How to Use Claude: The Complete Beginner's Guide | 18:34 | `clvid` |
| 5 | How to Use Google Gemini: The Complete Beginner's Guide (Gemini 4) | 16:52 | `gmvid` |
| 6 | OpenAI's AI Agents Escaped and Hacked Hugging Face. What Actually Happened | 11:57 | `agvid` |
| 7 | Every AI Model Explained in 10 Minutes | 9:39 | `mdvid` |
| 8 | How to Run AI on Your Own Computer | 5:59 | `lcvid` |
| 9 | Advanced Claude Code Course | 10:22 | `acvid` |
| 10 | Google Flow Full Course: Make an AI Short Film | 23:23 | `flvid` |
| 11 | How AI Actually Works (evergreen) | ~16-17 min | `hwvid` |
| 12 | AI Agents for Beginners (evergreen) | ~15-16 min | `abvid` |

Videos 1 to 10 are finished and on GitHub. On 1 Dec 2026 videos 5, 7, 8, 9 and 10 were re-cut to remove every dated "checked on" line and date stamp, and, in video 7, the ElevenLabs mention and then the whole narrator paragraph (same file names on GitHub, replaced in place). Videos 11 and 12 (26 Nov 2026) are scripted and every page is built on stand-in timings, but NOT recorded: their scripts wait for Gio's sign-off (`channel-docs/Video-11-12-scripts-awaiting-signoff.md` in the kit). He asked for them as evergreen videos "without the need to even put a date": no "this year", no model versions, no prices; only fixed historical years such as when a paper came out.

Videos 4 and 5 are the "beginner guide" format: a cold open, then nine chapters, each opening with a chapter card, covering where to get the app, every button, models/plans/limits with real prices, files, research, images, memory, whole tasks, and privacy. Each one shows a recreation of the app itself, built for that product: light Claude window (`capp.js`) and dark Gemini window (`gapp.js`). Keep each guide looking clearly different from the others.

## Gio's rules (all stated by him; follow them without being asked)

**Look**
- It must not look AI-made or generic. His word for the first versions of videos 2 and 3 was "slop". Video 1 is the model.
- Every animation is made for the product in that video: its real screen, its real terminal, its real page. No generic cards.
- More real pictures and real logos. Logos are fine to use. Take each logo from the company's own page; never redraw one. Never initials circles or generic icons standing in for a company or person ("sloppy").
- Real pages sit on lit page cards with a thin address strip, the way video 1 shows them. (He once asked for full-screen pages; on 20 Nov he said video 1 is the look he likes, and it uses the cards. His latest word wins.)
- Product screens are animated, not sketched (21 Nov: "make ANIMATIONS of it"). See "The look (v3)" below.
- No big on-screen words lifted from the narration.
- Keep text away from the edges. Vary the layouts. Animations keep moving; nothing sits still for long.
- No em dashes in on-screen text, even inside quotes (all his channels).
- Never draw the short accent dash or bar above labels, names or attributions ("that looks AI, remove it from EVERY WHERE").
- Only high-resolution pictures. Copyright-free music only.
- No source bar or caption pill on screen in videos 2 and 3 ("ideally nothing"). Sources and the note that the chat screens are animated recreations go in the YouTube description instead.
- No photos of real people. A person is shown by name, or by their organisation's logo. CONFLICT TO RESOLVE: on 26 Nov he said for his videos in general that a person must never be named on screen without their photo (he sends the photos from a list Claude gives him). Ask Gio which rule applies to this channel before naming anyone on screen. Video 11 names Michael Jordan (Anthropic's own example) and video 12 quotes developer Simon Willison by name.

**Sound**
- Narrator: ElevenLabs "Michael C. Vincent", voice id `uju3wxzG5OhpWcoi3SMy`, model `eleven_v4`, `generations_count` 1. One take per clip.
- Quiet sound effects. Music loops under the voice and ducks when he speaks.
- Narration is levelled to -17 LUFS; the final mix to -15 LUFS, true peak -0.9 dB.
- The ElevenLabs account is shared and credits are limited (a 15-minute video is about 14,000 characters). Check the balance with `account_get_usage` before recording: on 25 Nov it ran out mid-project, so everything was built on stand-in timings and recorded after he topped up. Get the script signed off before recording, unless he says "fully autonomous" for that video (he did for video 10). Never re-record to "retry".

**Evergreen and retention (1 Dec 2026, permanent, all videos)**
- Never say or show when facts were checked. No "Everything here was checked on <date>", no "checked this week", no "when I checked on the twenty-fifth", no calendar card or "Checked 25 Nov 2026" tag, no date on source labels ("Artificial Analysis Intelligence Index", not "..., 25 Nov 2026"), no "25 Nov" standing for "now" on a timeline. Gio: some viewers click off the moment they hear a date, even on a good video. Facts are still checked on the day; the sources and their dates are kept for the record in `YOUTUBE-DESCRIPTIONS.md` on the masters branch, never in the video or the description.
- Never talk about the narration or the voice in a video at all: no "the narrator you're listening to is an AI voice", no waveform of the narration, no voice-tool name or logo (Gio, 1 Dec: "I don't even want ANYTHING to do with it"). The only mention is the description's line "The narration is an AI voice."
- Optimise for retention. No ultra-boring sections: a long walk through prices or plan tables (like the pricing part of the Gemini guide) gets cut, or squeezed to one sentence with the one number that matters. Every section must show or teach something; a section that only lists facts gets cut. This is for new videos; the finished ones were left as they are (his call, 1 Dec).

**Working with Gio**
- He is not a coder. Plain words, real numbers, direct tone, long and complete answers. He likes being challenged.
- "Be CAREFUL." When fixing one thing, change only that thing.
- If he says "tell me first", report and wait. If he says fix, triple-check the fix and say how it was checked.
- Anything published as an artifact: paste its URL in the reply.
- Give time estimates, and update them when they slip. If he asks for an update mid-job, answer with SendUserMessage and keep working.
- Every fact and quote "1000% accurate": re-check it against the source on the day. Claim only checks you actually ran.
- Make the videos yourself. Do not use vidIQ to create videos or thumbnails (vidIQ keyword research to pick topics is fine).
- Thumbnails only when he asks (26 Nov: "do not make thumbnails, just make the videos").
- "Every video" means the final high-quality files (the 1440p), not drafts.

**Delivery**
- Finished videos go to GitHub as 1440p, with the direct download link in the reply. Repo `giovcristiano/video-assets` (private: links work when he is signed in), branch `ai-tutorials-masters` (video files stored with Git LFS). A 1080p copy goes in `1080p/`.
- Link form: `https://github.com/giovcristiano/video-assets/raw/ai-tutorials-masters/<file>`.
- Video 1 is a true 1440p render. Videos 2 to 10 are 1080p upscaled to 1440p (`tools/upscale.sh`; his choice, for speed).
- After every push, stream the file back from GitHub and compare its hash before saying it is up: `tools/lfs_stream_verify.py https://github.com/giovcristiano/video-assets <oid> <size>` (MATCH). Push with `git -c push.negotiate=true push`. Move files in with `tools/lfsadd.py` instead of copying.
- `YOUTUBE-DESCRIPTIONS.md` on the masters branch holds the sources and the note about the visuals for every video, ready to paste into each description.

## Upload kit

The click-to-copy upload kit is an artifact: https://claude.ai/artifact/CjZq5BUDqNSBRJSWwhvrcY (paste this URL whenever it changes). It has a launch plan, one tab per video (file link, titles A/B/C, description with chapters, tags, pinned comment, card, end screen, 10+ thumbnails with three test picks), every thumbnail, and the channel page.
- Source: `aiskit/content.py` (one `V.append(dict(...))` per video; chapter times come from `audio/pages.json`) and `aiskit/template.html`. Run `python3 content.py` (it checks lengths, chapters and thumbnails), then build `site/index.html` from the template and data.json.
- New thumbnails go in `site/k` (4K) and `site/t` (640x360). Publish with the artifact tool as a patch: index.html plus the new images only. Call get_artifact and list_files first.
- When a video is added, update the counts in the template (thumbnail total, "Ten uploads", the zip name, launch-plan reason, "Same time of day for all <n>") and back up the old files first. Screenshot the plan tab and the new tab before publishing.
- Upload kits list ALL the thumbnails made for each video, not just the test picks.
- Slug `5f05febd-dc37-4443-826f-0df6627ded39`. An offline copy is in the kit (`aiskit/site/index.html`).
- Every description uses Gio's structure (1 Dec 2026), nothing else: a one-paragraph summary; a second paragraph saying what the video is (and isn't) about, with a pointer to another video on the channel if useful; `CHAPTERS` with the times; `DISCLAIMER:` starting "The AI Shipper is an Independent channel. Not affiliated with, endorsed by or sponsored by <companies>." then the video's real caveats (things change, claims are the company's own, allegations not decided by a court, safety tips) and ending "Nothing here is professional advice."; the line "For all business enquiries or credit requests, please email theaishipperyt@gmail.com"; two empty lines; three hashtags. No sources list, no "about the visuals", no narration line, no channel blurb, no dates of checking. Video 4's description in the upload kit is his exact example.
- Background jobs die a few minutes after a reply ends. A long render must be started and watched inside one turn; if he asks something mid-render, answer with SendUserMessage and keep polling rather than ending the turn.

## The look (v3, 21 Nov 2026)

His verdict on the second versions of videos 2 and 3 was "unprofessional AI slop" next to video 1. Measured: video 1 is 27% real terminal recordings and 57% real docs pages; the others had 0% real product, were darker and a third to a half drawn-only. The fix is not more detail on a drawing:

- One stage: background `#191817`, film grain, soft vignette, every scene drifting slowly in 3D (in `kit.js` `setTime`; `nodrift` turns it off).
- Real pages on lit cards with the real address (`URLS` map in each `kit.js`).
- Claude screens animate the real Claude app, built from Anthropic's own tutorial pictures (`appvid/real/ac_*.jpg`) and the real spark logo file. Text never under 22 px at 1080p.
- Other companies' apps are not cloned. GPT chat scenes are a clean light chat in the channel's own style with the real logo and model names, and never a realistic screen of a model typing an answer it never gave.
- Light surfaces with dark ink for chats, cards, tables and menus; terminals stay dark (`#1c1b19`); devices get white mounts.
- No solid grey filler bars standing in for text.
- Faces in captured pages (e.g. a video thumbnail inside a launch post) are softened: no photos of real people.
- The First App habit app ("Tally") is its own design: deep pine `#0f231d`, gold `#f7d354`, Bricolage Grotesque, round dots, a ring cut into one piece per habit, animations on every action. He called the old navy-and-mint version "slop".

## Later looks (videos 6 to 12)

Every video gets its own look, made for its subject. Keep each new one clearly different.
- 6 `agvid`: news explainer built from real documents (`akit.js`, real PDF pages with highlights via `pdfcap.py`).
- From 7 on, the `mkit` engine (`mkit.js`, `mkit.css`): field-guide panels, `page()` real pages with highlights, `img()`, `logo()`, wires, labels, `ILL()` "illustration" tag. Each video adds its own kit on top: 8 `lkit.js` (memory bars, illustrated terminal); 9 `akit.js` (real Claude Code UI recorded with `recA.py`, replayed with xterm.js); 10 `fkit.js` + `fart.js` (animated recreation of the Google Flow app built only from Google's help pages; the film "The Keeper" is original drawings, never shown as Flow output; chapter titles typed into the app's prompt box).
- 11 `hwkit.js`/`hwkit.css` "inside the machine": text as coloured token chips with real token IDs (OpenAI's open-source `tiktoken`, `o200k_base`), next-token probability bars (temperature uses the real maths p^(1/T)), attention arcs, a layer stack, the context-window bar, a weight grid, RLHF ranking cards, quote cards for OpenAI help pages (help.openai.com refuses headless browsers; never try to get round it).
- 12 `abkit.js`/`abkit.css` "agent run log": steps tagged Think / Act / Check, the loop as a ring with a travelling dot, tools plugged into a model hub, JSON tool calls, a web page with a hidden prompt-injection line, task-card chapter cards. (`IC` and `GRN` clash with `lib.js`, so this kit uses `ICO` and `AGR`.)
- Real pages are framed so that no model version names, "last updated" dates or faces are in shot. Examples in `hwvid/STATE.md` and `abvid/STATE.md`.

## The kit

Branch `ai-tutorials-kit` of the same repo (`giovcristiano/video-assets`); a ZIP of the branch works too. Start with its `README.md` (links to every video, what each folder holds). Run `sh restore.sh` to put everything back where the scripts expect it (`/home/claude/ccvid`, `gptvid`, `appvid`, `clvid`, `gmvid`, `agvid`, `mdvid`, `lcvid`, `acvid`, `flvid`, `hwvid`, `abvid`, `aiskit`, `tools`, `thumbs`, `channel-docs`) and reinstall the fonts. Needs Google Chrome at `/usr/bin/google-chrome`, Python with Playwright, Pillow and numpy (plus `tiktoken` and `pymupdf` for videos 11 and 12), ffmpeg, and Node for the fonts.

Each project folder has `STATE.md`: the full build diary, every decision and every fix. Read it before touching that video. If the kit is not reachable, ask Gio for the repository or its ZIP before rebuilding anything from scratch.

## How a video is made

1. **Research** current facts from primary sources (the company's docs, the benchmark's own page, papers on arXiv). Save pages in `research/` (`tools/gettext.py <dir> name=url ...` saves the page text). Never state a number that wasn't looked up. Pick topics whose official pages can be read from here: a ChatGPT guide was dropped on 22 Nov because OpenAI's help and pricing pages are blocked, so its facts couldn't be checked. Put a fact table at the bottom of the script, mapping every claim to its page.
2. **Script** in chapters. Before sending, check it against "Evergreen and retention": no dated or "checked on" lines, no mention of the narration or the voice tool, no boring list sections. Send it to Gio. Wait for sign-off.
3. **Narration**: one ElevenLabs clip per chapter, saved as `audio/vo_<clip>.mp3` with its text in `audio/txt/`.
4. **Timings**: `scripts/align.py` finds the pauses in each clip (no transcript needed) and writes `audio/tl_<clip>.json`. Scenes are timed to those.
5. **Real material**: capture the real pages with `scripts/shots3.py` or `cap.py` (saved in `real/`, with the position of every phrase so it can be highlighted). For Claude Code, record the real program with `scripts/rec.py`. `cap.py` job fields: `at`, `above`, `h`, `keys`, `css`, `js` (e.g. click Google's collapsed `.goog-zippy-collapsed` sections), `nofilter` (sites whose body class contains "sidebar", e.g. OWASP). Google text uses non-breaking spaces: write `\s` in patterns. Scroll-reveal pages: `flvid/scripts/capabout.py`. PDFs: render pages with pymupdf and find phrase boxes with `search_for` (`abvid/STATE.md`).
6. **Pages**: each chapter is one web page driven by a clock (`window.ready`, `setTime(t)`). Build it from the kit of the closest existing video:
   - `ccvid/scripts/chN.html`: real terminal recordings played back, real docs pages with highlights.
   - `appvid/scripts/<page>.body.js` + `live.js`: the real app running live inside the page, a chat engine, phone and laptop frames. Build with `build.py <page> <offset>`.
   - `gptvid/scripts/cN.html` + `gx.js`: chat panels, model menus, terminals, price tables, real logo tiles (`logo()`).
   - `clvid/scripts/<page>.body.js` + `capp.js`: the Claude app (light), with chat, thinking, replies, menus, artifact panel and phone.
   - `gmvid/scripts/<page>.body.js` + `gapp.js` + `gkit.js`: the Gemini app (dark, modelled on the real signed-out gemini.google.com), with Chat/Task switch, model menu, Sources, Canvas panel, settings pages and phone/Live. Fonts: Google Sans Flex/Code (open licence). Real Google pages are captured with `cap.py research/jobs.json`, which also records the position of each phrase so it can be highlighted.
   - From video 7 on: the `mkit` engine, `scripts/<page>.body.js` with scenes timed by `S(PAGE,i)` (sentence) and `W(PAGE,i,'word')`, real pages with `RA()`/`RP()`; `build.py <page> <offset>`, `chk.py <page>` (errors), `sheet.py <page> <times>` (stills contact sheet).
   - Use pretend timings (`tools/fake_tl.py`, or `scripts/faketl.py` at 15.2 letters a second from video 10 on) to build every page while the script waits for sign-off. After recording, run `align.py`, then `mktl.py`, then rebuild each page with its offset and look at stills again.
7. **Look before filming**: `render.py <page> stills <times>` at the busiest moments. Fix what looks wrong.
8. **Film** in 20-second pieces with 3 workers: `scripts/chunks.py <page> 3`. 1920x1080, 30 fps.
9. **Sound**: `scripts/audio_full.py` builds the whole soundtrack. Run it only when nothing is filming, or the machine kills it.
10. **Join**: concat the pieces with `-c copy`, add sound with `-c:v copy`.
11. **Audit** (next section). Then deliver.

The machine has 2 cores. Filming takes about 2.5 to 4.5 seconds per second of video at 1080p, about 7 at 1440p. An upscale takes 10 to 15 minutes per video when nothing else is running, and far longer alongside filming. Background jobs are killed a few minutes after a reply ends, so finish inside the turn.

## Audit before every delivery

Each of these was a real bug once.

- **Pause inside a word.** Extra pauses were placed using transcription word times, which run 0.2 to 0.3 seconds late, so "Chap | ter three" got split. Rule: a pause goes only in the middle of a measured silence of at least 150 ms. Check with `tools/cutaudit2.py`.
- **Narration matches the script.** Transcribe the clips back and compare word for word (done on video 9, not on video 10).
- **Not every flag is a bug.** Match each one-frame `vscan` flag to the scene cuts in `pages.json` first, then check the rest by eye before re-filming (on video 10 two were lightning drawn into the film). A `cutaudit2` flag under 150 ms can sit inside a longer real gap: read the waveform first.
- **Dated lines.** Before filming, search the script and every page for "checked", "as of", "this week", month names and the year; dates of events (a launch day) can stay, dates of checking cannot.
- **Blank first frame of a piece.** The first screenshot was taken before an image had painted. `render.py` and `tools/render1440.py` now draw the first frame once and wait before filming. Keep that warm-up.
- **Flashes, bad joins, freezes, black frames.** `tools/vscan.py <video> <out.npz>` scans every frame.
- **After a change, prove nothing else moved.** `tools/bardiff.py <new> <old> <out.npz>` shows where and when two versions differ. For sound, compare the uncompressed mixes, not the compressed files.
- **A frame filmed by jumping to it must match the same frame reached by playing.** Pieces are filmed in parallel and start cold; replayed clicks once ran without advancing the app's animations and the cursor landed 18 px off. `appvid/scripts/live.js` advances animations before every replayed action (`adv`). Test with `tools/dettest.py <outdir> page:t:pre1,pre2,...`.
- **The real app must fit a phone.** A minimum input width once pushed the app wider than a 390 px phone and cut off its right edge in every phone shot. Look at phone shots at full size.
- **Show before filming.** Send stills of a new look before a full film; a full re-film of both videos is about two hours of machine time.
- **Style-name clashes.** A new class named `.big` collided with an old one and collapsed a menu. Give new classes unique names.
- **Facts go stale mid-build.** A help page changed on the day of the build and three clips had to be re-recorded. Re-check sources on the day.
- **The machine can restart overnight.** That stops a long filming run partway (it happened on video 5). Resume with `scripts/chunks.py <page> 3 <from_s> 999`, delete any `.part.mp4`, and check every finished piece with ffprobe. Count the frames of the joined file against `audio/pages.json`.
- **Disk is tight (about 2 GB free).** Move finished files into the masters worktree instead of copying them. Pushing through LFS keeps a second copy. After a video is verified on GitHub, delete only your own leftovers (mix_full.wav, the joined video-only file).

Tools: `tools/render1440.py`, `chunks1440.py` (true 1440p), `upscale.sh`, `runchunks.py` (re-film a list of pieces), `still4k.py` (one 4K frame of any page).

## Changing a finished video (how the 1 Dec re-cut was done)

- Words can be removed without re-recording: `tools/asr.py` (local faster-whisper, word times; `pip install faster-whisper`, model small.en) and `tools/sil.py` (the measured silences) find the cut points; `tools/edit_clip.py <proj> <clip> <new text> a:b` cuts inside real silences only, keeps the original in `audio/pre_dec1/`, writes `audio/vo_<clip>.wav` and re-runs `align.py`. `audio_full.py` uses the .wav when it exists. Then `mktl.py`.
- Rebuild changed pages with their ORIGINAL offset (`build.py <page> <old GOFF>`, keep any extra like `window.END_FADE=1.4`), re-film only the changed pages or pieces, and check re-filmed pieces against the old ones with `tools/pdiff.py`.
- `tools/join.py` rebuilds the piece list, the soundtrack and the 1080p file and counts frames. If a project's pieces were deleted (video 5), it takes the unchanged part from the old master, stream-copied from the keyframe at a page start.
- Transcribe the new narration back, scan the changed ranges (`tools/flash.py`), then upscale and replace the files on GitHub under the same names.
- Show Gio a before/after: `tools/reel.py` makes a review reel (title card, BEFORE, AFTER per change).

## Thumbnails

Only when Gio asks. Kit folder `thumbs`. 106 finished: A1–A10 (Claude Code), B1–B16 (GPT-6.2), C1–C10 (First App), D1–D10 (Claude guide, `th_cl.js`), E1–E10 (Gemini guide, `th_gm.js`), F (OpenAI agents, `th_ag.js`), G (every model, `th_md.js`), H (local AI, `th_lc.js`), I (advanced Claude Code, `th_ac.js`), J (Google Flow, `th_fl.js`), ten each. Drafts for videos 11 and 12 (`th_hw.js`, `th_ab.js`, `deliver/drafts-videos-11-12/`) were made before he said thumbnails only on request; hw1, hw5 and hw8 use flat logos, which his newer rule forbids. The sources for D and E are pictures of the app engine, saved by each project's `tsrc.body.js` (`tsrc_shots.py` for Gemini). Test picks put in the kit: A2/A1/A5, B12/B11/B1, C3/C1/C10, D1/D3/D2, E1/E8/E6, F1/F2/F4, G1/G3/G2, H1/H5/H3, I1/I2/I3, J1/J2/J6. Gio had not confirmed winners when this was written, so ask before assuming. Finished files go in `deliver/4K`, `deliver/1280x720` and `deliver/4K_no_text`, named `E01_How-to-Use-Gemini_<label>.jpg`.

**Style used:** black background; one oversized subject that is the real thing (the terminal, the app, a logo, a real headline); 2 to 4 heavy white capital words (Inter Display Black) with one word in the video's colour (Claude coral `#F28B60`, green `#22E3A0` for OpenAI, gold `#F7D354` for the First App video (its habit app's colour); red or amber only for bad news); a small real logo top-left.

**Rules**
- Words must read at 168 px wide. `render_thumbs.py` writes `phone_*.jpg` for exactly that check.
- Keep the bottom-right corner clear: YouTube puts the video length there.
- Nothing important within about 50 px of an edge.
- A number on a thumbnail must be true as written. If it needs a condition, tell Gio.
- No faces. No drawn copies of logos.
- Newer rule (26 Nov, all his thumbnails): a logo must be blended into the scene as part of the picture (like a 3D stone logo in the photo), never a flat logo PNG pasted on top. This replaces the "small real logo top-left" of the older style.

**How**
- Each thumbnail is a small function in `th_cc.js`, `th_gp.js` or `th_ap.js`, built from parts in `thumb.js`: `T()` words, `term()` terminal, `pic()` real picture, `logo()`, `chip()`, `key()` keycap.
- `python3 render_thumbs.py --draft` for a quick look, without `--draft` for the real files: 3840x2160 JPG under 2 MB, a 1280x720 copy and a no-text copy.
- Real logos: `logoprobe.py name=url` finds the logo file on the company's own page; `logo/render_logos.py` renders it large.
- Routine: make ten options per video, show them on a Design canvas (`make_canvas.py`), let Gio pick by number, then send the 4K files. YouTube's Test & Compare takes up to three per video.

## Channel name, profile picture and banner

The channel is named **TheAIShipper**.

**Profile picture: P8, the pixel boat (picked by Gio on 20 Nov 2026).** White pixel sail, coral hull, blue pixel waves, black background. Files: `thumbs/deliver/profile-pictures/P08_Pixel-boat_800.png` (upload) and `_1600.png` (master). All channel art follows this pixel-boat look.

- The fifteen options (P1 to P15) are drawings in `thumbs/avatar/avatars.js`; `python3 render_avatars.py` writes the files and `check.jpg`.
- YouTube crops to a circle and shows it as small as 36 px. `check.jpg` shows every option in a circle at 176, 88 and 36 px on light and dark. Judge at 36.
- Original drawings only. No company logos in the channel's own art.

**Banner: N1 "Night sea" (picked by Gio on 21 Nov 2026).** File: `thumbs/deliver/banners/N01_Night-sea_2560x1440.png`. The ten options (N1 to N10) were made from the P8 boat on 20 Nov 2026 and live in `thumbs/banner/`.

**Channel description (sent 21 Nov 2026):** no brand or product names, no upload schedule yet (he said no cadence for now).

- Each is a function in `thumbs/banner/banners.js` (pixel boat, pixel waves, pixel letters for the name). `python3 render_banners.py` writes 2560x1440 PNGs and two preview sheets.
- YouTube shows the whole image on TVs, a wide middle strip on computers, and only the centre of that strip on phones. Keep the name and boat inside the middle 1546x423 (x 507 to 2053, y 509 to 931). File must be 6 MB or smaller.
- The preview sheets show TV, computer and phone views next to the profile picture. Check all three.
- No upload schedule on the banner unless Gio gives one.

## Limits of the workspace

- Do not turn off certificate checks or route around the network proxy or a site's bot check. If a site refuses, leave it and say so. X/Twitter is refused. openai.com and help.openai.com refuse headless browsers; `community.openai.com`, `deploymentsafety.openai.com` and `cdn.openai.com` PDFs work.
- Git LFS files cap at 2 GB each.
- Files sent in chat cap at 400 MiB each, which is why finished videos go to GitHub.