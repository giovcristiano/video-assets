# Video 10: Google Flow complete course, make an AI short film (started 25 Nov 2026)

Status (25 Nov 2026, late night): FINISHED. Narration recorded after Gio topped up ElevenLabs (14 clips, one take each, Michael C. Vincent uju3wxzG5OhpWcoi3SMy, eleven_v4).
Final: 23:29.4, 42,282 frames at 30 fps, 1080p out/Google-Flow-Full-Course_1080p.mp4 (420,609,719 bytes), 1440p upscaled with tools/upscale.sh. Both on the masters branch.
Audits: cutaudit2 342 pause points, one flagged (c6 raw 10.36 s, 55 ms) = inside a 340 ms gap (-55 dB from 10.05 to 10.38 s), pause lands 30 ms before the next word, fine;
vscan/vreport: no black, no freezes; 18 of 20 one-frame flags are designed scene cuts (dist 0.0); the two at 1123.1 and 1125.4 s (c10 t 28.97 / 31.27) are the lightning flashes in the Scenebuilder preview art (checked by eye); join flag 957.53 = 0.07 s before the c8 H1 cut (designed). Mix -15.0 LUFS, -0.8 dBTP.
Rebuild a piece: build.py <page> <offset> (offsets in audio/pages.json), chunks.py <page> 3, concat_all.txt (78 pieces in page order), mux with -map 0:v -map 1:a -c copy.
The timeline workflow that saved the night: scripts/faketl.py estimated timings (15.2 letters/s) let every page be built, checked and laid out before any narration existed; when the real clips arrived only align.py + mktl.py + rebuild were needed, plus three layout fixes on real timing (c1 labels, c2 meter, c8 pictures).

## Facts (checked 25 Nov 2026 against support.google.com/flow, flow.google.com/about, blog.google; saved in research/)
- 18+, age verified, supported country (list incl. Australia, US, UK, India, Japan); VPNs won't enable access; Chromium browser on a computer recommended; web has all features (May 19 2026 blog).
- Introduced at I/O 2025 ("last year's I/O stage", May 19 2026 blog); May 2026: agent, Gemini Omni Flash, Tools, mobile apps.
- 50 credits/day for everyone; refresh triggered by first generation (Aug 12 -> Aug 13 example); no rollover. Plus +200/mo $4.99, Pro +1,000 $19.99, Ultra +10,000 $99.99, Ultra $200 plan +25,000 ($199.99); prices vary by market.
- Non-subscribers may be unable to generate video ~2-5 PM UTC (images + agent still work). Failed/blocked generations refunded within 1 hour. Costs are per generation, not per request.
- Images use no credits: free daily limits NB Pro 20, NB 2.1 + 2 Lite 400 combined.
- Omni Flash 1.2: free 3-10 s, subscribers 3-15 s; 360p 1 credit/s, 720p 3 credits/s. Veo 3.1 Lite: 4/6/8 s 720p, 10 credits (Ultra 5); no video-to-video, no extend; ingredients 8 s only.
- Veo 3.1 Fast, Veo 3.1 Quality, Omni Flash 1.1 retire 5 Dec 2026; Veo Extend retired 5 Nov 2026. Extend = paid, Omni 1.2, 3-10 s, up to 3 image refs. Upscaling video = paid.
- Agent: queries cost no credits (daily limit), generated media uses credits and saves to project; Expand side panel; sessions; Agent Instructions (reference image + guidelines); Confirm before generating Always (default) / Never.
- Characters: 1-2 images (at least one), name, voice; custom voice = base voice + performance prompt (Google example "slightly raspy with a New York accent"), 8-second preview. Voices only with ingredients on Omni.
- Frames: Video > Frames, + Add start frame / + Add end frame. Ingredients: Video > Ingredients, drag / Add / @name; lava-lamp example. Best practices: text complements visuals, mention refs, consistent look.
- Video-to-video: upload <= 60 s / 1 GB (.mov .mp4 .avi .wmv), >30 s trimmed to 30; edit up to 10 s (15 s subscribers); 3 conversational turns; same credits per second. History panel; Save to Project; Save frame.
- Scenebuilder: More > Add to Scene, reorder, trim handles, preview, download. GIF = 270p. Download project in top-right More. Publish to YouTube for single clips only; Scenebuilder sequences via YouTube Studio. Share link + Include inputs; anyone with link; delete to stop sharing. Takeout exports media, prompts/settings, characters/scenes, edit stacks.
- SynthID on Veo/Omni/Nano Banana outputs; Visible watermarking toggle in profile menu; automatic in India, South Korea, Vietnam unless Ultra 20x. Terms: Google won't claim ownership. Help improve Google Flow: reviewers, up to 18 months, don't enter confidential info, toggle in More at top. Avatars not in EEA, UK, Switzerland.
- Tools: everyone can use Google's tools (Storyboard Studio, Video Resizer...), building needs Plus/Pro/Ultra, tool media uses credits with a warning banner.

## How it is made
- Engine = acvid/mdvid kit (kit.js seq/on/enter, mkit.js page()/panel...). New: scripts/fart.js (original drawings of the film, art(kind) + artTick(svg,t)), scripts/fkit.js (+fkit.css): fapp() Flow app recreation (rail, search, tiles, prompt box fpb(), model menu fmm(), popovers fpop(), agent panel fag(), edit view fedit(), Scenebuilder fsb(), profile menu, toggles, meter(), chapter card), RA()/RP() real help-page scenes framed on their first highlight.
- Captures: research/jobs.json + scripts/cap.py (new 'js' field clicks every collapsed '.goog-zippy-collapsed' section; NBSPs in Google's text need \s in patterns); about page = scripts/capabout.py (scrolls the inner <main> slowly so reveal animations finish, mouse parked at the top or the pricing cards blur).
- Gotchas: const P is taken by kit.js (helper is RP); inline 'inset:0' div inside a tile measured wrong once, use the .ft/.ftArt classes; .fbtn has no position, add position:absolute when placing one; fpb is anchored by bottom so it grows upward.
- The film shots are original drawings (fart.js), the app is a recreation: the YouTube description must say so.


## 1 Dec 2026: evergreen re-cut (Gio: no "checked as of <date>" lines, no ElevenLabs mention)
Opening: cut "Everything here was checked against Google's own pages on the twenty-fifth of November, twenty twenty-six." and the "Checked 25 Nov 2026" tag (scene E). Video 23:23.7 (42,111 frames).
Method: words were cut out of the original narration inside measured silences (no re-recording): fix/edit_clip.py (in the kit's tools/) keeps the original in audio/pre_dec1/, writes audio/vo_<clip>.wav (lossless) and re-runs align.py; audio_full.py now prefers vo_<clip>.wav when it exists. Pages were rebuilt with their ORIGINAL GOFF so re-filmed pieces match their neighbours; other pages keep their old html. Backups of every edited file: audio/pre_dec1/, scripts/pre_dec1/. Checked: the new narration was transcribed back (local faster-whisper) and reads as intended; re-filmed pieces checked for blank first frames; changed ranges scanned for flashes and black frames (only flags are designed scene cuts).
