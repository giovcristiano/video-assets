---
name: "the-ai-shipper-yt-channel-skill"
description: "Use when researching, scripting, voicing, animating, rendering, or making thumbnails or channel art for Gio's faceless AI tutorials YouTube channel TheAIShipper, so it follows his approved rules."
---

# TheAIShipper: AI tutorials channel playbook

Gio's faceless YouTube channel that teaches AI and tech tools (tutorials, full courses and "explained" videos). Claude makes everything: research, script, narration, animation, sound, upload kit. This file is the whole method. The files it names are in the kit (branch `ai-tutorials-kit` of `giovcristiano/video-assets`; see "The kit").

## Videos (don't repeat the topics)

| # | Title | Length | Folder | State (26 Nov 2026) |
|---|---|---|---|---|
| 1 | The Ultimate Claude Code Tutorial (Beginner to Pro) | 17:05 | `ccvid` | finished, true 1440p |
| 2 | GPT-6.2 Explained | 13:53 | `gptvid` | finished (v2 look) |
| 3 | How to Build Your First App With AI | 10:41 | `appvid` | finished (v2 look) |
| 4 | How to Use Claude: The Complete Beginner's Guide | 18:34 | `clvid` | finished |
| 5 | How to Use Google Gemini: The Complete Beginner's Guide (Gemini 4) | 16:54 | `gmvid` | finished |
| 6 | OpenAI's AI Agents Escaped and Hacked Hugging Face. What Actually Happened | 11:57 | `agvid` | finished (news explainer from documents) |
| 7 | Every AI Model Explained in 10 Minutes | 9:57 | `mdvid` | finished (first video on the `mkit` engine) |
| 8 | How to Run AI on Your Own Computer | 6:04 | `lcvid` | finished |
| 9 | Advanced Claude Code Course | 10:29 | `acvid` | finished (real Claude Code UI recorded and replayed) |
| 10 | Google Flow Full Course: Make an AI Short Film | 23:29 | `flvid` | finished (long-course format) |
| 11 | How AI Actually Works | ~16-17 min | `hwvid` | evergreen. Script written, every page built on stand-in timings. NOT recorded: waiting for Gio's script sign-off |
| 12 | AI Agents for Beginners | ~15-16 min | `abvid` | evergreen. Same state as 11 |

Formats so far: launch/news explainers (2, 6, 7), full tutorials and courses (1, 3, 9, 10), beginner guides to one app (4, 5), how-to (8), evergreen explainers (11, 12). Gio asked for 11 and 12 on 26 Nov 2026 as evergreen videos "without the need to even put a date": no "this year", no model versions, no prices; only fixed historical years (when a paper came out).

Every video got its own look, made for its subject. Keep each new one clearly different from the others.

## Gio's rules (all stated by him; follow them without being asked)

**Look**
- It must not look AI-made or generic. His word for the first versions of videos 2 and 3 was "slop". Video 1 is the model.
- Every animation is made for the product in that video: its real screen, its real terminal, its real page. No generic cards.
- More real pictures and real logos. Logos are fine to use. Take each logo from the company's own page; never redraw one. Real logos and photos, never initials circles or generic icons standing in for a company ("sloppy").
- Real pages are shown big and readable (lit page cards with a thin address strip, as in video 1; never a small floating browser with tabs). His latest word on a look wins.
- Product screens are animated, not sketched (21 Nov: "make ANIMATIONS of it").
- No big on-screen words lifted from the narration.
- Keep text away from the edges. Vary the layouts. Animations keep moving; nothing sits still for long.
- No source bar or caption pill on screen ("ideally nothing"). Sources and the note that app scenes are recreations go in the YouTube description.
- No em dashes in on-screen text, even inside quotes (all his channels).
- Never draw the short accent dash or bar above labels, names or attributions ("that looks AI, remove it from EVERY WHERE").
- Only high-resolution pictures. Copyright-free music only.
- People: this channel's own rule (20 Nov) was no photos of real people, a person shown by name or by their organisation's logo, and faces inside captured pages framed out or softened. On 26 Nov he said for his videos in general that a person must never be named on screen without their photo, and that he sends the photos himself from a list. These conflict: ask Gio which applies to this channel before naming any person on screen. Videos 11 and 12 name Michael Jordan (Anthropic's own example) and Simon Willison (his blog post is quoted).

**Sound**
- Narrator: ElevenLabs "Michael C. Vincent", voice id `uju3wxzG5OhpWcoi3SMy`, model `eleven_v4`, `generations_count` 1. One take per clip. Never re-generate to "retry".
- Check the balance first with `account_get_usage` against the script's character count. On 25 Nov the shared account ran out mid-project: build everything on stand-in timings and record once he tops up. The account is shared, so the balance can drop without Claude using it.
- Quiet sound effects. Music loops under the voice and ducks when he speaks.
- Narration levelled to -17 LUFS; final mix -15 LUFS, true peak about -0.9 dB.
- Get the script signed off before recording, unless he says "fully autonomous" for that video (he did for video 10).

**Working with Gio**
- He is not a coder. Plain words, real numbers, direct tone, long and complete answers. He likes being challenged.
- "Be CAREFUL." When fixing one thing, change only that thing.
- If he says "tell me first", report and wait. If he says fix, triple-check the fix and say how it was checked.
- Anything published as an artifact: paste its URL in the reply.
- Give time estimates, and update them when they slip. If he asks for an update mid-job, answer with SendUserMessage and keep working.
- Every fact and quote "1000% accurate": re-check it against the source text on the day. Claim only checks you actually ran.
- Make the videos yourself. Do not use vidIQ to create videos or thumbnails (vidIQ keyword research for picking topics is fine).
- Thumbnails only when he asks (26 Nov: "do not make thumbnails, just make the videos"). The upload kit still shows every thumbnail that exists.

**Delivery**
- Finished videos go to GitHub: repo `giovcristiano/video-assets` (private: links work when he is signed in to GitHub), branch `ai-tutorials-masters`, Git LFS. 1440p at the top level, a 1080p copy in `1080p/`.
- Link form: `https://github.com/giovcristiano/video-assets/raw/ai-tutorials-masters/<file>`. Paste the direct link.
- Video 1 is a true 1440p render. Videos 2 to 10 are 1080p upscaled to 1440p (`tools/upscale.sh`, lanczos; his choice, for speed).
- After every push, prove it is up: `tools/lfs_stream_verify.py https://github.com/giovcristiano/video-assets <oid> <size>` streams the file back from GitHub and compares the hash (MATCH). Push with `git -c push.negotiate=true push`.
- `YOUTUBE-DESCRIPTIONS.md` and `README.md` on the masters branch hold, per video, the sources, the IMPORTANT notes and the "about the visuals" note, plus a "Changes" log with what was checked.

## Upload kit

The click-to-copy upload kit is an artifact: https://claude.ai/artifact/CjZq5BUDqNSBRJSWwhvrcY (paste this URL whenever it changes; slug `5f05febd-dc37-4443-826f-0df6627ded39`). Launch plan, one tab per video (file link and size, titles A/B/C, description with chapters and sources, tags, pinned comment, card, end screen, every thumbnail with three test picks), the channel page. An offline copy is in the kit (`aiskit/site/index.html`).
- Source: `aiskit/content.py` (one block per video; chapter times come from that video's `audio/pages.json`), `aiskit/template.html`. Run `python3 content.py` (checks lengths, chapters, thumbnails), then `site/index.html` = template with `__DATA__` replaced by `data.json`.
- Thumbnails go in `site/k` (4K) and `site/t` (640x360). Publish as a patch with `publish_files`: index.html plus the new images only. Call `get_artifact` and `list_files` first.
- When a video is added, update the counts in the template (thumbnail total, "Ten uploads", the zip name, "Same time of day for all <n>") and back up the old files first. Screenshot the plan tab and the new tab before publishing.
- Upload kits list ALL the thumbnails made for each video, not just the test picks.

## The looks

- Videos 1 to 5 (v3 look, 21 Nov): stage background `#191817`, film grain, soft vignette, slow 3D drift; real pages on lit cards; the Claude app built from Anthropic's own pictures (`appvid/real/ac_*.jpg`); other companies' apps are not cloned; light surfaces with dark ink for chats and tables, dark terminals.
- Video 7 onwards use the `mkit` engine (`mkit.js`, `mkit.css`): field-guide panels, `page()` real pages with highlights, `img()`, `logo()`, wires, labels, `ILL()` "illustration" tag. Each video adds its own kit on top:
  - 8 `lkit.js` (memory bars, illustrated terminal); 9 `akit.js` (real Claude Code UI recorded with `recA.py`, replayed with xterm.js); 10 `fkit.js` + `fart.js` (animated recreation of the Google Flow app built only from Google's help pages; the film "The Keeper" is original drawings, never shown as Flow output; chapter cards typed into the app's prompt box).
  - 11 `hwkit.js`/`hwkit.css` "inside the machine": text as coloured token chips with real token IDs (OpenAI's open-source `tiktoken`, `o200k_base`), next-token probability bars (temperature uses the real maths p^(1/T)), attention arcs, layer stack, context-window bar, weight grid, RLHF ranking cards, quote cards for OpenAI help pages (help.openai.com refuses headless browsers; never try to get round it).
  - 12 `abkit.js`/`abkit.css` "agent run log": steps tagged Think / Act / Check, the loop as a ring with a travelling dot, tools plugged into a model hub, JSON tool calls, a web page with a hidden prompt-injection line, task-card chapter cards. (`IC` and `GRN` clash with `lib.js`, so this kit uses `ICO` and `AGR`.)
- Real pages are framed so that no model version names, "last updated" dates or faces are in shot (for evergreen videos especially). Examples in `hwvid/STATE.md` and `abvid/STATE.md`.

## The kit

Branch `ai-tutorials-kit` of `giovcristiano/video-assets` (a ZIP of the branch works too). Run `sh restore.sh` to put every project back under `/home/claude` (the scripts use those paths), relink shared assets and reinstall fonts. Needs Google Chrome at `/usr/bin/google-chrome`, Python with Playwright, Pillow, numpy (and `tiktoken`, `pymupdf` for videos 11 and 12), ffmpeg, Node.

Each project folder has `STATE.md`: the build diary with every decision and fix. Read it before touching that video. If the kit is not reachable, ask Gio for it before rebuilding anything from scratch.

## How a video is made

1. **Research** current facts from primary sources (the company's own docs, papers on arXiv). Save the text in `research/` (`tools/gettext.py <dir> name=url ...`). Never state a number that wasn't looked up. Pick topics whose official pages can be read from here (OpenAI's help and pricing pages refuse headless browsers; curl sometimes gets the HTML).
2. **Script** in chapters, numbers written as words, spoken spellings for initials ("G P T", "M C P"). Send it with the sources under each chapter. Wait for sign-off.
3. **Narration**: one clip per chapter (`audio/vo_<clip>.mp3`, text in `audio/txt/`), recorded in an ElevenLabs flow.
4. **Timings**: `scripts/align.py` finds the pauses (no transcript needed) and writes `audio/tl_<clip>.json` and `words_<clip>.json`; `scripts/mktl.py` writes `pages.json` (offsets) and `tl.js`. Before recording, `scripts/faketl.py` writes stand-in timings (15.2 letters a second) so every page can be built and checked while the script waits.
5. **Real material**: `scripts/cap.py research/jobs.json [names]` captures pages to `real/` with the position of every phrase to highlight. Job fields: `at` (anchor regex), `above`, `h`, `keys`, `css`, `js` (e.g. click Google's collapsed `.goog-zippy-collapsed` sections), `nofilter` (sites whose body class contains "sidebar", e.g. OWASP). Google text uses non-breaking spaces: write `\s` in patterns. Pages with scroll reveals: `flvid/scripts/capabout.py`. PDFs: render pages with pymupdf and find phrase boxes with `search_for` (see `abvid/STATE.md`). Then `scripts/mkboxes.py`.
6. **Pages**: one web page per chapter driven by a clock. On the mkit engine: `scripts/<page>.body.js`, scenes timed with `S(PAGE,i)` (sentence) and `W(PAGE,i,'word')`, real pages with `RA()`/`RP()`; build with `build.py <page> <offset>`; check with `chk.py <page>` (errors) and `sheet.py <page> <times>` (stills contact sheet). Older engines: `ccvid` (terminal recordings), `appvid` (live app), `gptvid` (`gx.js`), `clvid` (`capp.js`), `gmvid` (`gapp.js`).
7. **Look before filming**: stills at the busiest moments, at full size. Fix what looks wrong.
8. **Film** in 20-second pieces with 3 workers: `scripts/chunks.py <page> 3` (or `filmall.sh`). 1920x1080, 30 fps.
9. **Sound**: `scripts/cues.py`, then `scripts/audio_full.py` (only when nothing is filming).
10. **Join**: concat the pieces with `-c copy` (`concat_all.txt` in page order), mux with `-map 0:v -map 1:a -c copy -movflags +faststart`.
11. **Audit** (next section), upscale, deliver, update the upload kit, back up the kit branch.

The machine has 2 cores. Filming takes about 3 to 4.5 seconds per second of video at 1080p. An upscale takes 10 to 15 minutes per 10 minutes of video when nothing else runs. Background jobs are killed a few minutes after a reply ends, so watch long jobs inside one turn.

## Audit before every delivery

Each of these was a real bug once.

- **Pause inside a word.** A pause goes only in the middle of a measured silence of at least 150 ms. Check with `tools/cutaudit2.py`; a flag under 150 ms can sit inside a longer real gap, so read the waveform before moving it.
- **Narration matches the script.** Transcribe the clips back and compare word for word (done on video 9; not on video 10).
- **Flashes, bad joins, freezes, black frames.** `tools/vscan.py` then `tools/vreport.py`. Match each one-frame flag to the scene cuts in `pages.json` first, then check the rest by eye before re-filming (on video 10 two were lightning drawn into the film).
- **Blank first frame of a piece.** Keep the warm-up in `render.py`.
- **After a change, prove nothing else moved.** `tools/bardiff.py`; for sound compare the uncompressed mixes.
- **Replayed actions must match** (`appvid/scripts/live.js` `adv`, `tools/dettest.py`).
- **Style-name clashes.** Prefix every new class and global with the video's letters (`hw`, `ab`).
- **Facts go stale mid-build.** Re-check sources on the day.
- **The machine can restart.** Resume with `chunks.py <page> 3 <from_s> 999`, delete `.part.mp4`, check pieces with ffprobe, count the joined frames against `pages.json`.
- **Disk is tight.** Move finished files into the masters worktree (`tools/lfsadd.py`) instead of copying. Delete only your own leftovers after GitHub is verified.

## Thumbnails (only when he asks)

Kit folder `thumbs`. 106 finished (4K, 1280x720 and no-text copies in `thumbs/deliver/`, named `J01_Google-Flow-Full-Course_<label>.jpg`): A1-A10 Claude Code, B1-B16 GPT-6.2, C1-C10 First App, D1-D10 Claude guide, E1-E10 Gemini guide, F1-F10 OpenAI agents, G1-G10 every model, H1-H10 local AI, I1-I10 advanced Claude Code, J1-J10 Google Flow. Test picks in the kit: A2/A1/A5, B12/B11/B1, C3/C1/C10, D1/D3/D2, E1/E8/E6, F1/F2/F4, G1/G3/G2, H1/H5/H3, I1/I2/I3, J1/J2/J6. Drafts for videos 11 and 12 (`th_hw.js`, `th_ab.js`, files in `thumbs/deliver/drafts-videos-11-12/`) were made before he said thumbnails only on request; three of them (hw1, hw5, hw8) use flat logos, which his newer rule forbids.

**Style used:** black background; one oversized subject that is the real thing (the app, a real page, the video's own frame); 2 to 4 heavy white capital words (Inter Display Black) with one word in the video's colour; red or amber only for bad news.

**Rules**
- Words must read at 168 px wide (`render_thumbs.py` writes `phone_*.jpg` for that check). Keep the bottom-right corner clear (video length). Nothing important within about 50 px of an edge.
- A number on a thumbnail must be true as written.
- No faces. No drawn copies of logos.
- Newer rule (26 Nov, all his thumbnails): a logo must be blended into the scene as part of the picture (like a 3D stone logo in the photo), never a flat logo PNG pasted on top.

**How:** each thumbnail is a function in `th_*.js` built from `thumb.js` parts (`T()` words, `pic()`, `logo()`, `chip()`, `term()`, `glow()`). `python3 render_thumbs.py --draft <ids>` for a quick look, without `--draft` for the 3840x2160 files (under 2 MB). Pictures come from the video itself: `still4k.py <root> <page> <t> <out.png>` then crop. Real logos: `logoprobe.py name=url`.

## Channel name, profile picture and banner

The channel is **TheAIShipper**.
- **Profile picture: P8, the pixel boat** (picked 20 Nov 2026): `thumbs/deliver/profile-pictures/P08_Pixel-boat_800.png` (upload) and `_1600.png`. Options in `thumbs/avatar/avatars.js`. Judge at 36 px in a circle. Original drawings only, no company logos in channel art.
- **Banner: N1 "Night sea"** (picked 21 Nov 2026): `thumbs/deliver/banners/N01_Night-sea_2560x1440.png`. Keep the name and boat inside the middle 1546x423 (x 507-2053, y 509-931), file 6 MB or less.
- **Channel description** (sent 21 Nov): no brand or product names, no upload schedule.

## Limits of the workspace

- Do not turn off certificate checks or route around the network proxy or a site's bot check. If a site refuses, leave it and say so. X/Twitter is refused; openai.com and help.openai.com refuse headless browsers.
- Git LFS files cap at 2 GB each. Files sent in chat cap at 400 MiB each, which is why finished videos go to GitHub.
