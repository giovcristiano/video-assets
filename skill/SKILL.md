---
name: "economics-of-x-videos"
description: "Playbook for Gio's NomicsTube YouTube channel (working name Economics of X): cinematic real-photo business explainers in the Tycoon Media look, Trevor's Australian voice. Use for any new episode, extension, re-edit, thumbnail or upload kit."
---

# NomicsTube: how the films are made

The channel is **NomicsTube** (Gio named it on 24 Nov 2026; "Economics of X" was the working name, which is why the branches are called `economics-of-x-*`). One business per film, one question: where does the money actually go? The first film is "The Economics of Owning a McDonald's". Gio approved its look and voice with "perfect like that, change nothing". Everything below is that approved recipe. Do not restyle it; extend it. The second film, "The Economics of Owning a Chick-fil-A" (19:44), came from a one-word brief ("Chick-A-Fil-A") and uses the same recipe on a clean library: start any new film from it (section 14). The third, "The Economics of Owning a 7-Eleven" (20:19), added three drawings and a few rules of its own (sections 15 and 16). The fourth, "The Economics of Owning a Hampton Inn" (19:01), was made with no Mac connected and added five drawings and a cloud-only way to get photos (sections 17 and 18). On 25 Nov 2026 Gio rejected the original piano soundtrack on all four; every film now gets original ElevenLabs music and soft real-sound effects (section 8).

## 0. Where everything lives

- **Kit and engine (code, fonts, scripts, timing files, upload-kit source):** `github.com/giovcristiano/video-assets`, branch `economics-of-x-kit`. Clone that branch only (`git clone --depth 1 -b economics-of-x-kit`), put it at `/home/claude/eco` (the engine has `ROOT = '/home/claude/eco'`), run `setup.sh`, read its `README.md` and `NOTES.md` first.
- **Finished masters:** same repo, branch `economics-of-x-masters`, stored with Git LFS (`*.mp4`). This session type cannot create repos or GitHub releases; a branch with LFS is the way.
- **Music and effects:** ElevenLabs flow `fSOTasVPcDeEc7GpybM2` ("NomicsTube music"); every prompt, node and generation id in `music/tracks.json`, the files in `music/<film>/` and `music/sfx/` (section 8).
- **Voice:** ElevenLabs "Trevor - English Australian", voice_id `wtwH9W069irH5kpBmdwx`, model `eleven_v4`, `generations_count: 1`. All takes sit on flow `DAtHtsLVnHHS9s6UCTSY` (McDonald's 16 takes; Chick-fil-A 13 takes, 15,577 credits; 7-Eleven 16 takes, 16,099 credits; Hampton Inn 6 takes, 15,317 credits, after one failed full-length take of 15,279).
- **Handover file:** `HANDOVER.md` at the top of the kit branch is the one-page map for a new chat: what is finished, what is half done, ids, and the next steps in order. Read it straight after this skill.
- **Channel art:** `kit/channel-art/` has ten profile pictures (1600 x 1600 PNG) and ten banners (2560 x 1440 JPG, words inside the centre 1546 x 423), drawn by `engine/kit_art_channel.py`. The mark is an ink N on marker yellow `#FFD23F`. Gio asked for profile 6 (ink N on a paper card with a yellow rule) and banner 3 (paper, the name with a marker stroke) on their own, so treat those as his picks.
- **Look reference:** Gio's Tycoon Media playbook (three rules, section 2). This channel is that look applied to "the economics of X".
- **State on 25 Nov 2026:** four films delivered on the masters branch. All four have the new sound of 25 Nov (same picture, video stream md5 unchanged); after the Tycoon Media reference Gio said to "recreate all 4 with new music", so all 28 tracks are in the Tycoon prompt pattern (section 8). "The Economics of Owning a Hampton Inn": `The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4`, 19:01, 34,242 frames, 691,518,339 bytes, sha256 `8da7a3bfb0fcee67ad5b3b6b24c4ecfd3d70e4436ee4a88b4eb78fac9e1469a6`. "The Economics of Owning a 7-Eleven": `The-Economics-of-Owning-a-7-Eleven_1080p.mp4`, 20:19, 36,590 frames, 931,608,213 bytes, sha256 `e337a98b4a6a4b091913e4cb631bfb67807135b40f91eb865ed6f1ccb4127f49`. "The Economics of Owning a McDonald's": `The-Economics-of-Owning-a-McDonalds_1080p.mp4`, 19:18, 34,768 frames, 992,754,342 bytes, sha256 `b7a9dff514f8cb3f5aff372ff85c0230482098020ae87fb55a5894f9bd46a500`. "The Economics of Owning a Chick-fil-A": `The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4`, 19:44, 35,529 frames, 788,189,129 bytes, sha256 `d9f09d2b5c1227ec9d87095626332472cf1fb96de1ef8632ef263231123e6774`. One upload kit for all four (a tab per film): `upload-kit/` on the masters branch, `kit/upload-kit/` on the kit branch, and the artifact "NomicsTube Upload Kit" (https://claude.ai/artifact/1FoZXoRTSTbucDoidu4c5x, slug `02111b60-8a2d-46ed-8bc8-e3bdf799ca83`; call `list_files`, then republish only the changed files with `publish_files`; `.srt` files cannot be served there, the captions are inside the page). The copy that was on Gio's Mac (`Downloads/skill/`) was gone on 24 Nov; git is the copy to trust. Release plan in the kit: McDonald's first, then Chick-fil-A, then 7-Eleven, then Hampton Inn, about a week apart, with cards between them. Gio has not yet reacted to any of the cuts or their thumbnails. For the channel page he asked for profile picture 6 and banner 3 from `kit/channel-art/`.

## 1. What Gio asked for, in his words (do not relitigate)

- "This is an ECONOMICS VIDEO so more than animation it needs to be CINEMATIC with REAL photos and REAL quotes or real examples." Five motion-graphics styles and a "Bold Split" style were all rejected. Do not go back to them.
- "The audio/script is perfect": Trevor, short spoken lines, plain words.
- No photo credits on screen: "we can just have a 'photo credits upon request' line". Place names as small labels are fine.
- Length: "over 10 minutes minimum", and for the McDonald's film "like 20 minutes, go in depth on everything".
- Once a cut is approved: "CHANGE NOTHING". New material is added after or between; approved minutes stay frame-for-frame (re-encode at most).
- Full quality only: "no need to make a smaller copy, just upload on git, otherwise we lose quality".
- Visuals are made by hand in code. Never use AI image or video generation for footage. ElevenLabs is for the narration voice only.
- He wants the finished thing, one file he can press play on, plus a plain account of what was and was not checked. Ask at most one question, and only when a wrong guess is expensive.
- Sound (25 Nov 2026): "the audio is SHOCKING ... just some weird annoying piano. i understand about copyright that's why just do copyright free or even better you can make your own just make them good." And: "the music should be way quieter than the voice but obviously hearable." After hearing the first new mix: "it sounds good, just make sure also the music needs to be like 50% quieter than what it is now, almost like a background not nearly as loud", and any music is fine "as long as copyright isn't involved". Section 8 is the answer. He will send real Tycoon Media videos as the reference for sound and animation; study them when they come.
- For the next films: "add even more real photos and even more animations specific to [the business] and less just numbers numbers". So more photos per minute than before, more drawings of the business's own things, and fewer cards that are only a number.
- "there's no need to compare every single video every time": check the new film on its own; do not re-check or compare the earlier films with each delivery.

## 2. The three rules of the look

1. **Nothing generic is drawn.** Real photographs full frame, or real figures and real words in type, carry the film. The only drawings are things that belong to this business: its product or its building as a clean line drawing, showing the physical mechanics of the story. Test: could this drawing appear in a film about a different company? If yes, cut it. Gio now wants more of these, not fewer (section 1): a drawing of this business's own things wherever a bare number card would otherwise sit.
2. **One real thing per frame.** Centred and calm. Never several pictures at once, never a dashboard.
3. **Editorial, not a control room.** Soft warm near-black stage, one faint light, vignette, paper cards with rounded corners and soft shadows, a real marker colour, sentence case, small quiet labels.

Never: pure black with hard white lines, gauges, dials, clocks, timelines, corner brackets, neon, big tracked capitals, stamps, stickers, tilted things, pills, logo cards, a big keyword lifted from the narration ("RICH?"), source lines on screen, generic stock (cash, handshakes, skylines, trading screens).

## 3. Exact look (1920x1080, 30 fps)

- **Stage:** vertical gradient `#15120F` to `#0D0B09`, radial light at (960, 330) radius 1100 from `#3A2F22` at 0.55, vignette 0.55. Film grain overlay 0.07 on every frame.
- **Colours:** cream `#F4EFE6` (type), ink `#1B1713`, paper `#F3EEE4`, accent = the company's own colour (McDonald's gold `#FFBC0D`; Chick-fil-A red `#E51636`, with a lighter `#FF5468` for small accent text on the dark stage and cream, not ink, for words under the red marker; 7-Eleven green `#00875A` with `#3ACB92` for small accent text). The accent is also the marker colour. One accent per film. Thumbnails keep the channel's marker yellow `#FFD23F` for their key words, whatever the film's accent.
- **Type:** Figtree (open licence, the nearest open face to McDonald's Speedee) weights 300 to 800, from `npm pack @fontsource/figtree`, woff2 converted to ttf with fontTools. Pick the nearest open face to each new company's typeface.
- **Photo:** cover-fit full frame, grade (contrast 1.06, saturation 0.92, slightly warm), slow push from zoom 1.02 to about 1.10 over the shot, vignette, bottom shade. Place label lower-left at x=84, baseline H-74, Figtree 500 at 30 px, cream. No credit line. Old slide scans with dark mounts: zoom 1.17 to 1.24 to stay inside the mount.
- **Number alone:** Figtree 700, 280 to 340 px, digits in fixed-width slots, counts up with ease-out and lands with a 1.8% settle; the unit letter or sign (`M`, `B`, `K`, `%`, `¢`, `×`) in the accent. One small line under it at y=722: Figtree 400, 40 px, cream at 68%. The small line may swap once.
- **Date alone:** same type as a number, no accent ("1948", "January 2019").
- **Name alone:** Figtree 700 at 140 to 150 px with one small line (used when a person is named; we do not pull photos of people).
- **Quote:** cream Figtree 600 at 80 to 92 px, two or three centred lines, opening ellipsis when it starts mid-sentence, marker sweeps the key phrase (the words under the marker turn ink), then who and where in two small lines. Only real, verified words. Never end a partial quote with an invented full stop.
- **Paper card:** paper rounded 26 px, soft shadow, small grey title, rows at 46 px, marker sweeps one row, optional rule and total. Used for a short table of real figures (revenue split, an example profit and loss).
- **Caption under a drawing:** one line at baseline y=1036, 40 px, key words in the accent.
- **Transitions:** 0.3 to 0.4 s dissolves, or hard cuts between two photos; fade from black 0.7 s at the start, fade out over the last 1.5 s. Elements enter on the word that names them.
- **Ending:** a strong real photo, slow push, the film title small at the bottom with a short accent rule.

## 4. Scene vocabulary (builders in `engine/t3.py`)

| Beat | Builder | Use for |
| --- | --- | --- |
| Real photo | `P3(name, t0, t1, z0, z1, f0, f1, place)` | 3 to 9 s; one new photo every 9 to 13 s on average; about 45% of runtime |
| Number | `numscene(t_in, phases, lines, size)` | every figure the narrator says; phases let it roll to a second value |
| Date | `date_scene('1955', t)` | a year or month as a chapter turn |
| Name | `name_scene(name, sub, ...)` | a person or company introduced |
| Quote | `quote_scene(lines, key_line, key, who, role, ...)` | real words, short |
| Card | `card_scene(title, rows, mark, ...)` | a small table of real figures |
| Company drawing | `sc_carton`, `sc_keep`, `lot()`, `sc_grid45`, `sc_inside`, `sc_grow` | the film's own mechanics |

McDonald's drawings, as the model for future films: a fries carton of 20 fries where each fry is 5 cents of a dollar (fries leave for costs, two are left for the owner); the plot of land with the restaurant on it (ground turns gold when McDonald's owns it); 45 small restaurants where two are company-run; the building cut open showing the fryer, table and sign the franchisee owns; one restaurant becoming nine. Each new film needs its own two to four drawings of this kind, reused as callbacks.

## 5. Script

- **Voice on the page:** second person, present tense, short lines. One thought per line; each line is its own paragraph in the text sent to ElevenLabs (the line breaks become the pauses). Questions and one-word turns are welcome ("Right?", "Well.", "It can be."). End chapters on a line that lands ("The burgers made McDonald's famous." / "The leases made it rich.").
- **Structure that worked:** cold open on one concrete number; the promise ("Let's open the books."); follow one dollar through the business; the twist (who really gets paid); history of how it got that way; the machine today from the company's side; what it takes to get in; how the rules change; the top of the ladder; a plain verdict that ends on one short line.
- **Pace:** Trevor reads about 2.8 words a second; with air the film runs about 140 to 145 words a minute. 10 minutes is about 1,450 words; 20 minutes about 2,900. The 19:18 McDonald's film is 2,798 words, 266 lines, 16 takes; the 19:44 Chick-fil-A film is 2,807 words, 224 lines, 14 chapters, 13 takes.
- **Going deeper (how the 10:40 film became 19:18):** do not stretch what is there. Add chapters, each answering one question the short film left open, each with its own hard number and its own source: the spread behind the average (busiest, slowest, median); the small print behind the headline figure (what it leaves out); the loan (a worked example, marked as our assumption); wages and one law that moved them; what the owner cannot control (fees, national deals, with one dispute told start to finish); a rival that does the opposite deal; what investors wanted; a bad year and who carried it; the whole thing added up over the life of the contract. One of them should be fair to the company (here: McDonald's deferred a billion dollars of rent in 2020 and US owners' cash flow hit a record).
- **Our own arithmetic** (a daily figure from a yearly one, a loan repayment, a 20-year total) is allowed when every input is sourced: say it is an example in the line, and mark it on screen ("our assumption", "our estimate", "at today's numbers"). List it under "our own arithmetic" in the sources.
- **Numbers for speech:** write "4 million dollars", "1.9 percent", "8 and a half billion dollars", "2,520 restaurants". Avoid names he may mispronounce ("near Chicago", not "Des Plaines"); put the exact name on screen instead.
- **Facts:** search before writing; never from memory. Prefer primary sources (annual report, franchise disclosure document, the company's own pages, court or regulator pages), then trade press. Every number on screen needs a source in the notes. Say "about" when rounding. If a figure is only reported, the line says so. Keep a list of anything that came from a secondary summary and tell Gio.
- **Quotes on screen:** exact words, short, attributed with who and when.
- **People:** no photos of real people pulled from the web. Use a name in type, or a place.
- **Logos:** never redraw a logo. Real signage appears only inside real photographs.
- **No invented documents:** typeset cards of real figures are fine; fake receipts, fake screenshots and fake pages are not.

## 6. Narration and timing

1. **Gio's standing preference since 24 Nov 2026: generate the whole narration in one go, not a clip per chapter** (a clip per chapter floods his chat with players). Try the full script in a single `creative_generate_speech` call first; only if the model refuses the length, use the fewest calls it allows and tell him how many. The three films so far were made the older way, in takes of about 1,000 to 1,500 characters, and the timing tools read `TAKES` either way (one take is just `TAKES = {1: 'abc...'}`). Generate each once (`creative_generate_speech`, the ids above, `generations_count: 1`). Never repeat a call to retry; it charges again. About 1 credit per character.
2. Get each take's URL with `creative_get_generations` (small result; `creative_get_flow_run_status` returns a very large one).
3. Download each take from its `full_res_url` with `curl` in the workspace (worked for all six Hampton Inn takes). If that link is refused, download on Gio's computer instead: `device_bash` with `curl` into a connected folder, then `device_stage_files`. If neither works, ask Gio to attach the files.
4. Timing without a transcript (`engine/align4.py` runs the same method on a second script file): `engine/align3.py` predicts each sentence's length with a local voice (kokoro-onnx), finds the pauses in Trevor's take, and picks the pauses that best match, first per line, then per sentence inside a line. Check its report: line pauses should all be above about 0.3 s and no line should be more than about 35% off its prediction.
5. `engine/marks3.py` lays lines on the film timeline: natural pause times a scale (about 1.1 to 1.7), minimum 0.55 s, a 2.6 to 3.4 s breath before each chapter, and it solves the scale to hit a target length. Scenes read cue times from the marks file, so retiming never needs scene edits.
6. Voice is cut per line at the quiet points and placed so its first sound is on the cue.
7. A free timing check: `creative_transcribe_audio` (eleven_scribe_v1, `connect_from` = the take's speech node) costs 0 credits and returns word times, but `creative_get_flow_run_status` then prints every word (about 100 characters each). Read one take that way, not all of them. On Chick-fil-A take 1 every line started within 0.09 s of the pause alignment.
8. For a new film, copy `engine/cfa_align.py` and `engine/cfa_marks.py` (predictions cached in `cfa/vo/pred.json`; marks: gap scale 1.679 as approved, first word at 1.0 s, 7.2 s for the title after the cold open, 3.0 to 3.6 s of breath before each chapter, 9 s tail).

## 7. Photos

- Only photos of the actual subject. Sources: Wikimedia Commons (public domain, CC0, CC BY, CC BY-SA), Library of Congress (the John Margolies roadside archive is public domain and superb for American chains), Unsplash only when the place is clearly the real one.
- Search with the Commons API from Gio's computer (`engine/tools/cs.py`), `filetype:bitmap`, `intitle:` or `incategory:"... restaurants in <state>"`. Keep landscape images at least 2,000 px wide.
- Download thumbnails only at Wikimedia's standard sizes (1920 or 3840 px wide) with a descriptive User-Agent and 4 s between requests (`engine/tools/dl3.py`). Originals and odd sizes get HTTP 429.
- No photo twice. Label a place only when the file's own description gives it, and check the label against the Commons file title before rendering (a file saved as `msantafe` was Santa Fe, New Mexico, not Santa Fe Springs, California: caught only by re-reading the download list). Avoid shots where strangers' faces are prominent.
- A photo of one restaurant beside a claim about a different one misleads. For "the busiest restaurant", "a restaurant that closed" and the like, use a drawing or a number unless the photo really is that place. Dated photos are gold when the date matters (a restaurant on 25 March 2020 for the pandemic line).
- Budget at least one new photo every 10 seconds of film, more from film five on (Gio: "even more real photos"): the 19:18 cut uses 109. Search by state category to get variety, download 60 or so, look at contact sheets, keep about 50.
- Keep a credits file in order of appearance (title, author, licence). CC BY and BY-SA ask for credit: the description carries Gio's "Photo credits upon request" line and the full list goes in the reply under the pinned comment.
- If the computer is not linked: the cloud browser can capture an image through `i0.wp.com/upload.wikimedia.org/...?crop=x,y,w,h&w=882` with the viewport at 884x992 (captures are 1:1 at that size); two halves make a 1764 px frame. The SEC and mcdonalds.com refuse that browser; do not work around it, typeset the real figures instead (WebFetch can read SEC filings).

## 8. Sound

Since 25 Nov 2026. The first soundtrack (a synth felt-piano figure, `engine/audio_t3.py` and the `<film>_audio.py` builders, piano-note effects) was rejected by Gio as "weird annoying piano"; those builders are kept only to rebuild each film's voice stem.

- **Music: original tracks from ElevenLabs Music** (`eleven_music_v2_5`, `instrumental: true`, `lyrics_type: "instrumental"`, `duration_seconds` 75 to 300). Make the node with `creative_generate_in_flow` and `estimate_only: true` (creates it, charges nothing), set the parameters with `creative_update_node`, start it with `creative_run_flow_nodes` and `generations_count: 1`. About 15 credits a second. Start at most four or five at once: of 21 started together on 25 Nov, 8 failed (no credits taken). Running a failed one again needs Gio's OK. Download from `full_res_url` with curl. Flow `fSOTasVPcDeEc7GpybM2`; prompts and ids in `music/tracks.json`.
- **Each film gets its own set of about seven tracks** fitted to its chapters: an opening bed, a business groove, a history bed for the founding chapters, a tension bed, an analytic bed for worked numbers, a growth or second groove, and a 75 s finale that ends on a held chord. Write each prompt the way Tycoon Media's own ElevenLabs scores were written (Palantir flow `HkFbZYNoKrkEXfoh6Hmo`): the mood and what the chapter is about, a BPM, mid-range instruments (strings, a plucked synth arpeggio, clean or muted guitar, soft drums), then "Steady from start to end, no drops, no silences, no big hits or risers. Instrumental, no vocals. Light bass; the <two instruments> carry the sound." Never make sub bass or a drone the main sound: on a phone or laptop speaker such a bed disappears (Tycoon's Rockstar cold open had about 5% of its sound in that range). No genre pastiche (funk, lo-fi, banjo, city-pop): it is a documentary underscore. No piano lead. Make each track about 10% longer than the chapters it covers. To replace a track, change the prompt on its existing node (`creative_update_node`) and run that node again: the flow keeps one node per track and its history. Chapters that sit together share a bed; a bed that comes back carries on where it stopped; `nt_remix.Bed` finds a loop of at least 20 s if a bed runs out. The finale is placed so its own ending lands on the last frame.
- **Never CC BY library music** (Scott Buckley, Kevin MacLeod): it can be claimed by Content ID. Generated music is the channel's own.
- **Effects:** six soft real-sound one-shots from ElevenLabs Sound Effects (`music/sfx/`): count roll -> roll landing on the number, landing -> thud, card row or drawing step -> tap, word appearing -> a quieter tap, a burst of steps -> roll, highlighter -> marker, card -> paper, title card -> low hit. Taps at least 0.3 s apart, varied a little in pitch, level and pan. No pitched notes. Nothing loud: no risers, booms, whooshes.
- **Levels** (measure in LUFS, not RMS: the beds are bass-heavy): voice as before (-21 dBFS RMS per take, `tanh(v*1.4)/1.4`). Bed **21 LU under the voice while he talks** from film five (16 in the first new mix; 23 in the four films of 25 Nov after Gio asked for it about half as loud; then "can be about 15% louder from next video onwards the music its almost too quiet now but no need to change what you already did"), +4 dB in pauses (300 ms hold, 0.8 s release, so breaths between sentences barely move it), +3 dB more in clear stretches from 0.8 s off speech (title card, chapter breaths, the end), and back down 0.8 s before he speaks. Measured on the four films at 23, the music in Trevor's pauses is about 24 dB under the speech; at 21 expect about 22. Bed EQ: high-pass 35 Hz, -4 dB under 120 Hz, -3 dB at 2.5 kHz. Effects 17 to 24 LU under the voice. Master: one fixed gain to **-16 LUFS** integrated, look-ahead limiter at -2 dBFS. Phone check printed by the build: above 300 Hz the bed sits about 22 dB under the voice at 21 (24 at 23); much lower than that and it is gone on a phone.
- The music still cuts dead about 0.4 s before the biggest line of a chapter and under quotes (the `quiet` list for each film in `engine/film_remix.py`) and comes back over 0.35 s. Crossfades between beds sit in the chapter breaths.
- **Run:** `python3 engine/film_remix.py <tag> 150` for a test of the first 150 s, then without the number for the whole film (about 3 minutes, under 2 GB: loudness, gains and the limiter work in 30 s pieces). Mux onto the finished picture with `-map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart` and check that the video stream's md5 (`ffmpeg -i f -map 0:v -c copy -f md5 -`) equals the old master's.
- **A new film:** add its chapter-to-bed map to `TRACKS` and its quiet lines in `film_remix.py`; its `<tag>_audio.voice()` and `<tag>_events.EV` are built as before. McDonald's voice and events are rebuilt from its three stage builders (`mcd_voice`, `mcd_events`; checked against the approved mix at lag 0).
- Nobody here can hear the mix. Check by measurement (the numbers the build prints, loudness per section, `silencedetect`) and say so.
- Cues come from the scene list itself: `engine/cfa_events.py` wraps the builders so every count, card row, marker sweep and drawing step reports its time and kind (roll, land, marker, paper, lift, soft, run, title). If the film module star-imports builders through its drawings module, set the wrapped functions on that module too, or most cues go missing (98 instead of 235). Any scene change that adds a moment (a new card row) means rebuilding the mix.

## 9. Render and assembly

- Drawing is Python + skia-python; frames are piped raw to ffmpeg (`libx264 -crf 17 -preset veryfast`, yuv420p). About 3.3 to 3.6 frames a second per process on two cores. Render in 120 s pieces with two workers (`engine/cfa_render.sh 0` and `1`: a finished piece is skipped, and each piece is written as `*.part.mp4` and renamed when done), so a restart costs one piece. Twenty minutes of film is about 90 minutes of rendering.
- Before any render: draw stills at the busiest moments (`python3 engine/t3.py stills <times> <tag> <cols>`) and look at the sheets.
- Join with the concat demuxer and `-c copy`; add sound with `-c:v copy`. Segment boundaries must fall on whole frames (t x 30 an integer).
- To change one scene later without re-encoding anything else (done five times on the Chick-fil-A film; scripts `engine/cfa_patch.sh`, `cfa_assemble.py`, `cfa_fullcheck.py`, method in its notes): find the first and last frame that can change (when the element appears; the end of the dissolve into the next scene, from `cfa.py list`). Take the piece's keyframe at or before the first and at or after the last (`ffprobe -select_streams v -show_entries packet=pts_time,flags`) and render exactly that range. Cut the piece's head with `-frames:v N -c copy` and its tail with `-ss <keyframe time rounded UP to the microsecond> -i piece -frames:v M -c copy`. Check every frame of every cut against the piece (`-f framemd5`), check the parameter sets match (PyAV `codec_context.extradata`), join, and compare every frame of the joined film with the frame it should come from.
- To extend an approved film (done for the 19:18 cut, see `engine/marks4.py`, `engine/t4.py`, `engine/audio_t4.py`):
  1. New lines go in their own script file with new id letters. `marks4.py` keeps every approved cue, lays the new chapters after the insertion point with the same gap scale as the approved cut (recovered from its marks), and moves the closing chapter by one fixed shift.
  2. Scenes read cues from the marks file named in `ECO_MARKS`, so the old scene list follows the new timeline by itself. Pin any old scene whose end time was the start of a moved chapter to its old end time, or its camera move changes.
  3. Picture: find a keyframe just after the last approved word (`ffprobe -show_entries packet=pts_time,flags`), keep the old segment up to it with `-frames:v N -c copy` (no re-encode; `-t` with copy can leave two extra frames), and render only from that frame on. Compare one frame each side of the join with the old file.
  4. Sound: do not rebuild the approved mix. Keep its samples up to the join, build only the new chapters in a window of their own, and paste the approved ending back, moved by the same shift. Make both joins 0.3 s crossfades inside the chord that ends a chapter, where old and new audio are the same notes. Check with `np.array_equal` that the kept parts are identical.
- A number scene's small line must change at the moment its number changes, not after the count: otherwise a new figure sits over the old label for a second.
- Memory: the audio build at 48 kHz for 10+ minutes uses several GB; do not run it while two renders are going. Building only the new window (above) keeps a 20-minute film inside the same memory as a 10-minute one.
- A program left running after a reply ends is stopped within minutes. Stay in the turn while a render runs (write the kit, the notes, the captions), and poll.

## 10. Checks before it goes out

- Frames pulled from the finished file at every splice and every scene type.
- Length, frame count, audio length; silences; voice level per section; for an extension, the approved minutes against the previous mix.
- Check the new film on its own. Gio does not want the earlier films re-checked or compared with every delivery.
- Every on-screen number and quote against its source one more time.
- Tell Gio: what was checked, what could not be (listening), which figures are from secondary sources, which place labels are inferred.

## 11. Delivery

- Chat uploads fail above roughly 400 MB. Push the master to `economics-of-x-masters` with Git LFS (fresh `git init`, add the remote, orphan branch or fetch the branch shallow with `GIT_LFS_SKIP_SMUDGE=1`), then verify by pulling it back and comparing sha256.
- To put a big file on Gio's computer: `split -b 88M`, send the pieces, `device_commit_files` them into a connected folder, `cat` them together with `device_bash`, compare sha256.
- Always alongside the film: the upload kit (section 12).

## 12. Upload kit (`kit/upload-kit/`, built by `engine/kit5.py` for every film: McDonald's words in `engine/kit4_content.py`, Chick-fil-A's in `engine/kit_cfa_content.py`, page `engine/kit5_template.html`)

The kit is a folder (`index.html`, `img/`, `captions/`, `text/`) published as an artifact from files, so Gio gets one link; the same folder goes on the kit branch and on his computer. The page has a tab per film (ten numbered Studio steps with Copy buttons, character counts and a Done tick each; ticks kept per film), Thumbnails for every film, and Channel page. A new film adds one content module and one entry in `kit5.py`. Build it last, from the final marks, so chapters and captions match the film; run `kit5.py` again after the film file exists so length, size and SHA-256 are filled in. Films link to each other with cards and end screens.

Per film, in the order YouTube Studio asks:

- **File:** name, length, size, the GitHub link.
- **Titles:** A, B, C with one line on why each is true to the film, plus two spares. No dashes in titles. Under 70 characters.
- **Thumbnails:** six per film at 1920x1080, made in code (`engine/kit_art.py`, `engine/kit_art_cfa.py`): four on real photos with at most five words in Figtree 800 (cream plus one accent word or number), two on the film's own drawings. Words must not sit on the subject of the photo.
- **Description:** two short paragraphs of hook; `CHAPTERS` (from the marks file); `SOURCES` in prose; `PHOTOS` line ("Photo credits upon request."); `ABOUT NOMICSTUBE`; the AI line ("Narrated with an AI voice. Researched, written and produced with Claude, an AI model made by Anthropic."); `DISCLAIMER` (independent channel, not affiliated with or endorsed by the company, names and logos belong to their owners, figures are the latest published at the time of release, information and entertainment, not financial advice); three hashtags.
- **Tags:** comma separated, at most 500 characters.
- **Pinned comment:** one yes-or-no question about the film plus "tell me which business I should break down next". **Replies under it:** first the full source list with links (including a short "our own arithmetic" list), then the full photo credits. Two replies, because one comment holds 10,000 characters.
- **Captions:** `.srt` from the script and marks, two lines of at most 42 characters, numbers as digits. A sentence that cannot fit two lines is cut near its middle, after a comma when one is close, with the time shared by length. Check: no line over 42, no overlap, no cue under half a second.
- **Studio settings:** not made for kids; no age restriction; no paid promotion; altered content: no (Gio's rule for every channel: that box is for making real people or real events appear to do something they did not; an AI narrator reading an original script is new content, not altered content); category Education; language English; caption certification "never aired on television in the U.S."; comments on with review hold; standard licence; allow remixing.
- **End screen:** on the closing photo (the last 10 seconds: one "Best for viewer" video and Subscribe, kept clear of the sign and the title).
- **Channel page:** name, description, keywords, banner 2560x1440 (text inside the centre 1546x423), profile picture 800x800, watermark 300x300, all drawn in code. The channel mark is an ink N on a block of marker yellow `#FFD23F`. Ten more profile pictures and ten more banners to choose from are in `kit/channel-art/`.

## 13. Traps already hit

- The workspace shell reaches only package registries and GitHub. Fonts come from npm (`@fontsource/...`). Photos and narration come through Gio's computer or the cloud browser.
- Heredocs can turn `’` escapes into real characters; match real characters when patching files.
- `pkill -f` patterns can match your own shell; use `setsid nohup bash -c` for renders.
- Sort browser captures by the number in the file name, not by time.
- A first scene in a list never gets its dissolve: keep the previous scene in the list when rendering from a mid-point.
- Do not put a full stop inside a partial quote; do not label a place you have not confirmed.
- When Gio says a cut is perfect, the next request is always "more of exactly that".
- The scripts on Gio's computer (`$HOME/work/dl3.py`) may be older copies with a fixed output folder: check where files landed before staging them.
- Search results age. Anything with a running count (a dividend streak, a store count, a wage) gets searched again on the day: the dividend streak had gone from 49 to 50 years between two sources a year apart.
- The cloud machine can restart in the middle of a long render, and everything running stops. Render in pieces of a few minutes so a restart costs one piece. If it happens anyway, an unfinished mp4 still holds its frames: `engine/tools/recover.py` pulls them out (cut at the last keyframe), `engine/tools/remux.py` gives them their display order and writes an mp4 without re-encoding. Then check four things before trusting it: every frame matches a raw decode in order (`-f framemd5`), a hard cut lands on the expected frame, the joined film has a parameter set at every keyframe (seek to ten places and count decoder errors), and timestamps run 0, 1, 2 ... with no gaps.
- When pulling one frame out of a film to compare, seek to just before its time (`-ss n/30 - 0.004`), not just after, or you get the next frame.
- Keep the parameter sets of all segments identical or in-band: segments encoded in different sessions can differ by one byte, and a joined file then plays from the start but breaks on seeking.
- Search every figure again just before rendering, and check which year's document it came from. On the Chick-fil-A film the rent range was from the 2025 disclosure document while the screen said 2026 (the 2026 range no longer matched the narration); a holiday closure, a committee's size and an "alone" were caught the same way. The screen is fixed with a patch; the narration only with a new take.
- When reported figures disagree (Chick-fil-A's 2019 sales: $11.3B and $12.2B), find which one is the company's own (here the disclosure document, via QSR) and use that.
- Photos with people as their subject (a counter crew, a queue, a framed portrait) come out at the stills stage; distant incidental people can stay.
- `ffmpeg -ss` with `-c copy`: even 0.001 s past the keyframe makes ffmpeg mark that keyframe discarded, and the cut starts one frame late. Round the keyframe time up to the microsecond and prove the cut with `-f framemd5`.
- Do not add `-shortest` when adding the sound: a mix 10 ms shorter than the picture cost the last two frames.
- Images written to Gio's Mac with `device_commit_files` get a C2PA content-credentials block (APP11, about 5.8 KB). The picture is untouched; strip that segment before comparing hashes.
- `rm -rf` of a directory is blocked in the workspace: give scratch folders new names instead of deleting old ones.

## 14. A new film, the Chick-fil-A way (start here)

1. Research first: `docs/sources_<film>.md` with every figure, its link and the script line ids; a list of what is secondary or our own arithmetic.
2. Script module like `engine/cfa_script.py`: `(id, text)` lines, chapter letters, a `TAKES` map; running it writes the take texts to `cfa/vo/`.
3. Voice: the whole narration in one generation if the model takes it (section 6), ids in `<film>/vo/generations.txt`, files downloaded through the Mac. Timing with `cfa_align.py` and `cfa_marks.py`.
4. Photos from Commons through the Mac (`cs.py`, `dl4.py` or `dl5.py`, `meta.py` for titles, authors and licences), with a prefix per film (`c_` for Chick-fil-A, `s_` for 7-Eleven). About 130 fetched, about 65 used.
5. Scenes: `engine/house.py` is the approved look as a library (`Hs.setup(marks, accent, accent_text, on_accent, photo_prefix)`; `PH`, `numscene`, `pair_scene`, `date_scene`, `name_scene`, `words_scene`, `quote_scene`, `ledger_scene`, `photo_cap`, `product`, `title_scene`, `final_scene`, `lot`, `bld`, `cli`). One film module (`engine/cfa.py`, with a `P_` helper for a photo between two line ids) and one drawings module (`engine/cfa_draw.py`). Chick-fil-A's own drawings: 1 in 500 as dots, the plot of land split by who owns what (`lot_parts`, `two_lots`), one restaurant's sales worked through (`split_scene`), the one-year agreement against twenty years (`term_scene`), the week with Sunday shut (`week_scene`), chains side by side, the spread of restaurant sales, and the twenty-year sum.
6. `python3 engine/cfa.py stills <times> <tag> <cols>` and `mid` sheets before any render; then pieces, sound, join, mux, `cfa_verify.py`, push with LFS and stream the object back to check its hash, kit, artifact, Mac copy, notes.

## 15. Film three, "The Economics of Owning a 7-Eleven" (key `sev`, photo prefix `s_`, delivered 24 Nov 2026)

Brief: "7-11 but go in depth same quality same style everything". 226 lines, 2,950 words, 17 chapters (a b c d p e f g h q i j k l r m v), 16 takes (16,099 credits), 159 scenes, 57 photos, 209 sound cues, 20:19.

- **Files:** `engine/sev_script.py`, `sev_align.py` + `sev_align_fix.py` + `sev_marks.py` (run in that order), `sev_draw.py`, `sev.py`, `sev_events.py`, `sev_audio.py`, `sev_render.sh`, `sev_join.sh`, `sev_verify.py`, `sev_blank.py`, `kit_sev_content.py`, `kit_art_sev.py`; `docs/sources_7eleven.md`; voice in `sev/trevor/`.
- **Look:** accent 7-Eleven green `#00875A`, small accent text `#3ACB92`, cream type on the marker. Thumbnails keep the channel's yellow.
- **Its own drawings** (`engine/sev_draw.py`): `hours_scene` (a week as 168 hour cells; a figure above; hours that go dark; dots for people on shift), `cup_scene` (a drink cup split into shares, with a list beside it), `steps_scene` (a staircase of rates). The plot of land comes back from the earlier films.
- **`sev_blank.py <from> <to>`** draws a small frame every half second and lists stretches where the stage is empty for 1.5 s or more. Run it before rendering. The cause was always a figure that is spoken late in its line: start that scene about a second before the figure (the `N()` helper does this) so the picture before it holds. Never leave the stage empty for more than about 1.5 s.
- **`kit5.py` now has one `film(C, SCRIPT, tag, img)` function** for any film made this way; a new film is a content module and one line in `build()`. The credits list is built from the Commons listings kept in `docs/` (title, licence, author), so keep those listings.
- **Told to Gio on delivery:** the 2026 franchise disclosure document was not read directly (page-cited summaries); the 52% and 50% charge rates in the worked examples are assumptions and the film says so; nobody listened to the takes; timing is by pause matching with one hand fix in take 6; the Japanese owner's quote is China Daily's English rendering of an Asahi Shimbun interview.
- **Two quotes on screen**, each with its source: Mitoshi Matsumoto (China Daily, 1 Mar 2019) and Couche-Tard's letter of 16 Jul 2025.

## 16. Things that only bit on film three

- Wikimedia answers the cloud workspace with HTTP 429 (API and thumbnails). On film three photos came through Gio's Mac (`cs.py`, `dl5.py`, `meta.py`; copies in `docs/tools_mac/`); film four found a way with no Mac (section 18). To move many files to the workspace, `tar` them into one file inside the connected folder and stage that one file.
- On the Mac, a process started in the background does not survive the call. Run downloads in the foreground: `timeout 150 python3 -u dl5.py list.tsv`, and call again until nothing is missing.
- Commons search: `intitle:` works, `incategory:` returned nothing.
- A file fetched from ElevenLabs while the take still says "generating" can be cut short. Download again and compare sizes before timing.
- Do not put Gio's GitHub name or any personal detail in a request header; that call is blocked.
- Connected Mac folders can vanish mid-job (Gio moves things). Write only inside a subfolder you made, say which one, and if a folder is gone tell him once.
- Photos first, scenes second. On this film the scene list was written before any photo had been seen, and about one in five choices had to change at the contact-sheet stage: a file called "Big gulp" was a dam, three had people as their subject, a stereo card was too small to zoom, a station photo did not show the sign its caption needed.
- If an author's name is cut short in the saved listing and the Mac is not there to ask Commons again, swap the photo for one with a full credit rather than guess. Web search does not find Commons file pages.
- Figtree has no macron letters: "Ōtsu" drew an empty box. Write "Otsu".
- A long label beside a value in `cup_scene` runs into the value; keep labels under about 24 characters.

## 17. Film four, "The Economics of Owning a Hampton Inn" (key `htl`, photo prefix `h_`, delivered 25 Nov 2026)

Brief: "Fully independently create the next in depth video change nothing else." The subject was picked from the ideas list (hotel). 216 lines, about 2,780 words, 18 chapters (a b c d q e f g h i j k l m n o p v), 6 takes, 163 scenes, 55 photos, 200 sound cues, 19:01.

- **Files:** `engine/htl_script.py`, `htl_align.py` + `htl_marks.py`, `htl_draw.py`, `htl.py`, `htl_events.py`, `htl_audio.py`, `htl_render.sh`, `htl_join.sh`, `htl_verify.py`, `htl_blank.py`, `kit_htl_content.py`, `kit_art_htl.py`; `docs/sources_hampton.md`, `docs/photo_titles_hampton.tsv`, `docs/photo_credits_hampton.tsv`; voice in `htl/trevor/`.
- **Look:** accent a Hilton-like blue `#2E6FD8`, small accent text `#7FB0FF`, cream type on the marker. Thumbnails keep the channel's yellow.
- **Its own drawings** (`engine/htl_draw.py`): `rooms_scene` (a hotel front of 100 windows, lit = sold tonight; a figure above; small figures per window for rooms rented in shifts), `key_scene` (a key card split into who gets each cent, list beside it), `squares_scene` (Hilton's system as 199 squares of 46 hotels: managed outlined, the one owned square filled), `years_scene` (the loan's 25 years against the franchise's 22, the gap outlined), `roles_scene` (one hotel: the sign is the brand, the building the owner, the door the manager).
- **`Wd(line, phrase)`** in `htl.py` estimates when a phrase is spoken inside a line (by its place in the sentence). Use it to land a figure on its words instead of guessing offsets; `NW()` is one counting figure with an optional lead-in line (`pre=`) so a figure spoken late in a long line never leaves the stage empty.
- **Voice:** the single full-length take (15,279 characters) failed on eleven_v4. Six takes of under 2,900 characters worked. Keep the one-go rule, but if one generation fails, split at chapter boundaries into the fewest takes that fit, log it in `generations.txt`, and tell Gio.
- **No Mac this time:** photos through the cloud browser's cache (section 18), voice straight from `full_res_url`.
- **Told to Gio on delivery:** the franchise disclosure document was read through summaries; Hilton's 67%, 95% and 15% are its own claims, read through a Quartr summary; the worked hotel is our assumption and Hilton's 13% our estimate, both marked on screen; nobody listened to the mix; the voice is six takes, not one.

## 18. Things that only bit on film four

- Wikimedia 429 from the workspace is about uncached files. Open `Special:ExpandTemplates` with `[[File:NAME|1920px]]` for 20 files at a time in the cloud browser (address under 4,096 characters), then download the 1920 px thumbnails from the workspace (`docs/tools_cloud/warm.py`, `dl.py`). For `.tif` files the thumbnail is `lossy-page1-1920px-NAME.jpg`. A few files still fail; warm them again or pick another.
- Credits: the Commons API `prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist|LicenseShortName&formatversion=2`, 28 titles a call, read in the cloud browser.
- A photo can carry a claim the film never makes. A "First National Bank" clock under "he'd come to buy a bank" implies that was the bank; nothing says so, so it went. A bronze statue of Conrad Hilton counts as a picture of a real person; swapped.
- Places: only what the file title says, and check a building's history before labelling it (the 1925 Dallas Hilton is today's Hotel Indigo: confirmed with the Texas Historical Commission marker).
- Quotes must be word for word from a named source. Gray's "Our motto for Blackstone real estate is buy it, fix it, sell it" was only confirmed in Bloomberg (May 2018) after a second search; until then it could not go on screen.
- Two sources disagreed on when Hilton sold the Mobley (1925 or 1929). The line was cut before voicing rather than pick one.
- The sources reply must stay under 10,000 characters: keep the long arithmetic in `docs/sources_<film>.md` and put a one-paragraph version in the comment (`kit_htl_content.py` shows how).
- `kit5.py` reads a master's length, size and sha256 from `docs/master_facts/<file name>.json` when the master itself is not on the disk, so an older tab never turns "not ready" after a clean clone or when space runs short. Add a file there for every new master.

## 19. The Tycoon Media reference (studied 25 Nov 2026)

Gio sent his Tycoon Media channel (@TycoonMediaOfficial: "Anthropic: From Goverment Blacklisting To A $1 Trillion IPO", 34:54, and "How Nvidia Grew To $5 Trillion Company", 35:29) and its playbook (`~/Downloads/skill/` on his Mac, "business-doc-channel-playbook") as the reference for sound and animation. The masters are on `hd-master` of the same repo (Anthropic, Nvidia, SpaceX, Rockstar, Palantir).

- **Measured on the Anthropic master** (same method on ours, `refcheck/measure.py` and `bands.py` in the kit): -15.5 LUFS; in the narrator's pauses the bed is 17.6 dB under the speech (ours: Hampton 17.4, McDonald's 17.7); above 300 Hz, what a phone plays, Tycoon's bed is 22 dB under the speech and ours was about 20. Gio then asked for the music about half as loud (about 24 dB under in pauses), then about 15% louder than that from film five (about 22 dB under): still quieter than Tycoon, on purpose. Do not turn it up to "match Tycoon".
- **Its music:** cinematic underscore, never genre music: in the Anthropic and Nvidia films library beds (Scott Buckley, Kevin MacLeod; CC BY, which NomicsTube does not use), in Palantir and Rockstar ElevenLabs scores with one prompt per chapter mood (section 8 copies their prompt pattern). Slow pulses, pads and strings; no melody fighting the voice.
- **Its effects:** a click or typing for text and interface, paper for a page arriving, a soft low thud on a key number, a soft whoosh at a chapter title. Quiet, tied to what appears.
- **Its picture, from a contact sheet of the Anthropic film:** most frames are real material: captured headlines, press releases, filings and the company's own product pages with the yellow marker sweeping the words; real photographs; the company's own interface; a number with its unit letter in the accent. Type alone is rare. The Hampton sheet had far more frames that were only a number or a sentence in type, and almost no captured pages. From film five: captured pages (news headlines, franchise disclosure pages, annual-report lines, press releases, the brand's own site) with the marker are a core device, a new photograph about every 10 s, the business's own drawings, and a type-only card only where nothing real exists for that sentence.
- **Shared with the other channels (25 Nov 2026):** Gio asked for the quiet level and the music method to go to every channel, but not one style for all ("some channels for example sleepy sci fi have their own themes"). Proposals added a section to the playbooks of Sleep Sci-Fi, earnd (level only for music under a voice), Unexplained Atlas, Borderlines, Flamy Explains, Real Time AGI and On The Brink. Bookatory, Historomia and Tycoon Media have no saved playbook in this account.