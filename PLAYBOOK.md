# AI tutorials channel: playbook

Gio's faceless YouTube channel that teaches AI and tech tools (tutorials and "explained" videos). Claude makes everything: research, script, narration, animation, sound, thumbnails. This file is the whole method. The files it names are in the kit (see "The kit").

## Videos already made (don't repeat the topics)

| # | Title | Length | Project folder |
|---|---|---|---|
| 1 | The Ultimate Claude Code Tutorial (Beginner to Pro) | 17:05 | `ccvid` |
| 2 | GPT-6.2 Explained | 13:53 | `gptvid` |
| 3 | How to Build Your First App With AI | 10:41 | `appvid` |
| 4 | How to Use Claude: The Complete Beginner's Guide | 18:34 | `clvid` (Claude app recreation engine: `scripts/capp.js`) |
| 5 | How to Use Google Gemini: The Complete Beginner's Guide (Gemini 4) | 16:54 | `gmvid` (Gemini app recreation engine, dark: `scripts/gapp.js` + `gkit.js`) |
| 6 | OpenAI's AI Agents Escaped and Hacked Hugging Face. What Actually Happened | 11:57 | `agvid` (news explainer from documents: `scripts/akit.js` + `akit.css`, real PDF pages with phrase highlights via `scripts/pdfcap.py`) |
| 7 | Every AI Model Explained in 10 Minutes | 9:57 | `mdvid` (field-guide look: element tiles per lab, `scripts/mkit.js` + `mkit.css`; real pages via `cap.py`, inner-scroll pages via `capv.py`) |
| 8 | How to Run AI on Your Own Computer | 6:04 | `lcvid` (same engine as 7 plus `scripts/lkit.js`: teal look, memory bars, illustrated terminal; running Ollama itself was blocked, so its terminal is an illustration) |
| 9 | Advanced Claude Code Course | 10:29 | `acvid` (mkit engine plus `scripts/akit.js` + `akit.css`: the real Claude Code UI recorded with `scripts/recA.py` (no network, placeholder key) and replayed with xterm.js inside the page (`tw()`/`TW()`, terminal highlights found in the live screen); demo project in `acvid/demo-project`) |
| 10 | Google Flow complete course: make an AI short film (in progress) | ~23 min | `flvid` (mkit engine plus `scripts/fkit.js` + `fkit.css`: an animated recreation of the Google Flow app built from Google's help center and flow.google.com/about; `scripts/fart.js` draws the original film "The Keeper" (Pip the brass robot); real help-center captures via `cap.py` with a `js` field that opens collapsed sections; about-page captures via `capabout.py`) |

## Gio's rules (all stated by him; follow them without being asked)

**Look**
- It must not look AI-made or generic. His word for the first versions of videos 2 and 3 was "slop". Video 1 is the model.
- Every animation is made for the product in that video: its real screen, its real terminal, its real page. No generic cards.
- More real pictures and real logos. Logos are fine to use. Take each logo from the company's own page; never redraw one.
- Real pages are shown the way video 1 shows them: a lit page card with a thin address strip, on the warm dark stage. (Gio once asked for full-screen pages with no window; on 20 Nov he said video 1 is the look he likes, and video 1 uses the cards. If he says otherwise, his latest word wins.)
- **Product screens are animated, not sketched.** On 21 Nov he asked for "animations of the Claude screens" and "the same for ChatGPT". What that means in practice is in the section "The look (v3)" below.
- No big on-screen words lifted from the narration.
- Keep text away from the edges. Vary the layouts. Animations keep moving; nothing sits still for long.
- No source bar or caption pill on screen in videos 2 and 3 ("ideally nothing"). Sources and the note that the chat screens are animated recreations go in the YouTube description instead.
- No photos of real people. A person is shown by name, or by their organisation's logo.

**Sound**
- Narrator: ElevenLabs "Michael C. Vincent", voice id `uju3wxzG5OhpWcoi3SMy`, model `eleven_v4`. One take per clip.
- Quiet sound effects. Music loops under the voice and ducks when he speaks.
- Narration is levelled to -17 LUFS; the final mix to -15 LUFS, true peak -0.9 dB.
- The ElevenLabs account is shared and credits are limited (a video costs about 10,000). Get the script signed off before recording. Never re-record to "retry".

**Working with Gio**
- He is not a coder. Plain words, real numbers, direct tone, long and complete answers. He likes being challenged.
- "Be CAREFUL." When fixing one thing, change only that thing.
- If he says "tell me first", report and wait. If he says fix, triple-check the fix and say how it was checked.
- Anything published as an artifact: paste its URL in the reply.
- Give time estimates, and update them when they slip.

**Delivery**
- Finished videos go to GitHub as 1440p, with the direct download link in the reply. Repo `giovcristiano/video-assets`, branch `ai-tutorials-masters` (video files stored with Git LFS). A 1080p copy goes in `1080p/`.
- Link form: `https://github.com/giovcristiano/video-assets/raw/ai-tutorials-masters/<file>`.
- Video 1 is a true 1440p render. Videos 2 and 3 are 1080p upscaled to 1440p (his choice, for speed).
- After every push, download the file back and compare its hash before saying it is up: `tools/lfs_verify.py <worktree> <branch> <files>`.
- `YOUTUBE-DESCRIPTIONS.md` on the masters branch holds the sources and the note about the visuals for videos 2 and 3, ready to paste into each description.

## The look (v3, 21 Nov 2026)

Gio's verdict on the second versions of videos 2 and 3 was "unprofessional AI slop", while he likes video 1. Measured over every frame: video 1 is 27% real terminal recordings and 57% real documentation pages; the other two had 0% real product on screen, were darker (15% and 29% average brightness against 39%), and a third to a half of their frames were drawn-only. The cure is not more detail on a drawing. It is this:

- **One stage for all three videos.** Background `#191817`, film grain on, soft vignette, and every scene drifts slowly in 3D (about 1.5 degrees, never still). In `kit.js` the drift lives in `setTime`; `nodrift` on a scene turns it off.
- **Real pages are lit cards** with dots and an address pill showing the real address (`URLS` map in each `kit.js`).
- **Claude screens are an animation of the real Claude app**, built from Anthropic's own pictures of it (academy.claude.com/tutorials/build-custom-artifacts-with-claude, saved in `appvid/real/ac_*.jpg`): light window, your messages in grey bubbles on the right, Claude's replies in serif with the coral spark under the newest one, white "Write a message…" box with the coral send button, the artifact panel on the right with its title, comment button and black Share button. The spark is the real logo file (`real/claude_spark.png`), never redrawn. Text is big: nothing under 22 px at 1080p.
- **Other companies' apps are not cloned.** For GPT-6.2 the chat scenes are a clean light chat in the channel's own style with the real OpenAI logo and the real model names. No pixel copy of the ChatGPT app, and no realistic screen of GPT-6.2 "typing" an answer it never gave. Tester stories stay tied to their real quotes and sources.
- **Light surfaces, dark ink.** Chat windows, stat cards, tables and menus are white or near-white with dark text. Terminals stay dark (warm `#1c1b19`). Phones and laptops showing the real app get a white mount, not a dark bezel.
- **No grey filler bars** standing in for text. If text is not readable, use text-like dashes of mixed lengths, or better, real words.
- **One accent per video** (coral for Claude, green for GPT), plus amber only for a warning.
- The YouTube description must say the screens are animated recreations, not recordings.

## The kit

Branch `ai-tutorials-kit` of the same repo. Run `sh restore.sh` to put everything back where the scripts expect it (`/home/claude/ccvid`, `gptvid`, `appvid`, `tools`, `thumbs`) and reinstall the fonts. Needs Google Chrome at `/usr/bin/google-chrome`, Python with Playwright, Pillow and numpy, ffmpeg, and Node for the fonts.

Each project folder has `STATE.md`: the full build diary, every decision and every fix. Read it before touching that video.

## How a video is made

1. **Research** current facts from primary sources (the company's docs, the benchmark's own page). Save pages in `research/`. Never state a number that wasn't looked up.
2. **Script** in chapters. Send it to Gio. Wait for sign-off.
3. **Narration**: one ElevenLabs clip per chapter, saved as `audio/vo_<clip>.mp3` with its text in `audio/txt/`.
4. **Timings**: `scripts/align.py` finds the pauses in each clip (no transcript needed) and writes `audio/tl_<clip>.json`. Scenes are timed to those.
5. **Real material**: capture the real pages with `scripts/shots3.py` or `cap.py` (saved in `real/`, with the position of every phrase so it can be highlighted). For Claude Code, record the real program with `scripts/rec.py`.
6. **Pages**: each chapter is one web page driven by a clock (`window.ready`, `setTime(t)`). Build it from the kit of the closest existing video:
   - `ccvid/scripts/chN.html`: real terminal recordings played back, real docs pages with highlights.
   - `appvid/scripts/<page>.body.js` + `live.js`: the real app running live inside the page, a chat engine, phone and laptop frames. Build with `build.py <page> <offset>`.
   - `gptvid/scripts/cN.html` + `gx.js`: chat panels, model menus, terminals, price tables, real logo tiles (`logo()`).
7. **Look before filming**: `render.py <page> stills <times>` at the busiest moments. Fix what looks wrong.
8. **Film** in 20-second pieces with 3 workers: `scripts/chunks.py <page> 3`. 1920x1080, 30 fps.
9. **Sound**: `scripts/audio_full.py` builds the whole soundtrack. Run it only when nothing is filming, or the machine kills it.
10. **Join**: concat the pieces with `-c copy`, add sound with `-c:v copy`.
11. **Audit** (next section). Then deliver.

The machine has 2 cores. Filming takes about 2.5 to 4.5 seconds per second of video at 1080p, about 7 at 1440p. An upscale takes 10 to 15 minutes per video. Background jobs are killed a few minutes after a reply ends, so finish inside the turn.

## Audit before every delivery

Each of these was a real bug once.

- **Pause inside a word.** Extra pauses were placed using transcription word times, which run 0.2 to 0.3 seconds late, so "Chap | ter three" got split. Rule: a pause goes only in the middle of a measured silence of at least 150 ms. Check with `tools/cutaudit2.py`.
- **Blank first frame of a piece.** The first screenshot was taken before an image had painted. `render.py` and `tools/render1440.py` now draw the first frame once and wait before filming. Keep that warm-up.
- **Flashes, bad joins, freezes, black frames.** `tools/vscan.py <video> <out.npz>` scans every frame.
- **After a change, prove nothing else moved.** `tools/bardiff.py <new> <old> <out.npz>` shows where and when two versions differ. For sound, compare the uncompressed mixes, not the compressed files.
- **A frame filmed by jumping to it must match the same frame reached by playing.** Pages are filmed in parallel pieces, so every piece starts cold. In the First App video, replayed clicks ran without moving the app's animations forward and the cursor landed 18 px off. `appvid/scripts/live.js` now advances animations before every replayed action (`adv`). Test any page with `tools/dettest.py <outdir> page:t:pre1,pre2,...`.
- **The real app must fit a phone.** The habit app's input box had a minimum width that pushed the page wider than a 390 px phone, cutting off the ring and the Add button in every phone shot for two versions. Look at phone shots at full size.
- **Style-name clashes.** A new class named `.big` collided with an old one and collapsed a menu. Give new classes unique names.
- **Facts go stale mid-build.** A help page changed on the day of the build and three clips had to be re-recorded. Re-check sources on the day.

Tools: `tools/render1440.py`, `chunks1440.py` (true 1440p), `upscale.sh`, `runchunks.py` (re-film a list of pieces), `still4k.py` (one 4K frame of any page).

## Thumbnails

Kit folder `thumbs`. Thirty were made on 20 Nov 2026 (ten per video, numbered A1 to C10). Gio had not picked winners when this was written, and had not confirmed the style, so ask before assuming.

**Style used:** black background; one oversized subject that is the real thing (the terminal, the app, a logo, a real headline); 2 to 4 heavy white capital words (Inter Display Black) with one word in the video's colour (Claude coral `#F28B60`, green `#22E3A0` for OpenAI, gold `#F7D354` for the First App video (its habit app's colour); red or amber only for bad news); a small real logo top-left.

**Rules**
- Words must read at 168 px wide. `render_thumbs.py` writes `phone_*.jpg` for exactly that check.
- Keep the bottom-right corner clear: YouTube puts the video length there.
- Nothing important within about 50 px of an edge.
- A number on a thumbnail must be true as written. If it needs a condition, tell Gio.
- No faces. No drawn copies of logos.

**How**
- Each thumbnail is a small function in `th_cc.js`, `th_gp.js` or `th_ap.js`, built from parts in `thumb.js`: `T()` words, `term()` terminal, `pic()` real picture, `logo()`, `chip()`, `key()` keycap.
- `python3 render_thumbs.py --draft` for a quick look, without `--draft` for the real files: 3840x2160 JPG under 2 MB, a 1280x720 copy and a no-text copy.
- Real logos: `logoprobe.py name=url` finds the logo file on the company's own page; `logo/render_logos.py` renders it large.
- Routine: make ten options per video, show them on a Design canvas (`make_canvas.py`), let Gio pick by number, then send the 4K files. YouTube's Test & Compare takes up to three per video.

## Channel name, profile picture and banner

The channel is named **TheAIShipper**.

**Profile picture: P8, the pixel boat (picked by Gio on 20 Nov 2026).** White pixel sail, coral hull, blue pixel waves, black background. Files: `thumbs/deliver/profile-pictures/P08_Pixel-boat_800.png` (upload) and `_1600.png` (master). All channel art follows this pixel-boat look.

- The fifteen options are drawings in `thumbs/avatar/avatars.js`; `python3 render_avatars.py` writes the files and `check.jpg`.
- YouTube crops to a circle and shows it as small as 36 px. Judge any new option at 36 px on `check.jpg`.
- Original drawings only. No company logos in the channel's own art.

**Banner: N1 "Night sea" (picked by Gio on 21 Nov 2026).** File: `thumbs/deliver/banners/N01_Night-sea_2560x1440.png`. The ten options (N1 to N10) were made from the P8 boat on 20 Nov 2026 and live in `thumbs/banner/`.

- Each is a function in `thumbs/banner/banners.js` (pixel boat, pixel waves, pixel letters for the name). `python3 render_banners.py` writes 2560x1440 PNGs and two preview sheets.
- YouTube shows the whole image on TVs, a wide middle strip on computers, and only the centre of that strip on phones. Keep the name and boat inside the middle 1546x423 (x 507 to 2053, y 509 to 931). File must be 6 MB or smaller.
- The preview sheets show TV, computer and phone views next to the profile picture. Check all three.
- No upload schedule on the banner unless Gio gives one.

## Limits of the workspace

- Do not turn off certificate checks or route around the network proxy. If a site refuses, leave it and say so. X/Twitter is refused. openai.com sits behind a bot check; `community.openai.com` and `deploymentsafety.openai.com` work.
- Git LFS files cap at 2 GB each.
- Files sent in chat cap at 400 MiB each, which is why finished videos go to GitHub.
