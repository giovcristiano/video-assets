---
name: sleep-scifi-videos
description: Playbook for Gio's Sleep Sci-Fi YouTube channel (science to fall asleep to, painted pixel-art scenes animated in code, Theo Silk's calm British voice, 2-3 hour videos). Use for any new video, test, re-voice, thumbnail or upload kit.
---

# Sleep Sci-Fi: channel playbook

Sleep Sci-Fi is Gio's "science to fall asleep to" channel, modelled on the Sleepy Science Channel (@SleepyScienceChannel). Each video is a long, slow, gentle journey through space and science (2 to 3 hours for real uploads), told by one calm British narrator over painted pixel-art scenes that move softly, with an original ambient pad underneath. Viewers put it on to fall asleep.

Claude makes the whole thing: topic, research, script, narration (ElevenLabs), scene stills (ElevenLabs image model), all animation (Python), music (synthesised in code), the render, thumbnails and the upload kit.

One chat runs the channel. This file lets a new chat carry on with nothing else in its head. Follow it exactly unless Gio says otherwise in the chat. When he asks for one change, change only that.

---

## 0. Before you start

1. **Get the kit.** Everything lives in `Sleep_Sci-Fi_channel_kit.zip` (Gio keeps his channel kits on his Mac, Desktop or Downloads, next to `BrandBusters_channel_kit`). If `/home/claude/sleep/px/pxtest.py` does not exist, ask him in one line to attach the zip or connect its folder. Unzip with `unzip Sleep_Sci-Fi_channel_kit.zip -d /home/claude/`: it recreates `/home/claude/sleep/`, and every script uses those absolute paths. Then `pip install --break-system-packages -r /home/claude/sleep/requirements.txt` (ffmpeg must exist).
2. **Check the ElevenLabs connector** (tools named `mcp__ElevenLabs__…`). Without it there is no Theo and no new stills. Say so at once if it is missing; never deliver a final with a stand-in voice.
3. **The stand-in voice** (only for drafts and tests, never for an upload) is Kokoro, offline: `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx GitHub release "model-files-v1.0", into `/home/claude/sleep/models/` (about 350 MB, not in the kit). Voice `bm_george`, speed 0.84, lang `en-gb`. Gio's rule for tests: the placeholder voice must NOT be ElevenLabs ("i said no eleven labs").
4. **Plan the time and say it up front.** The first 3-hour video (25 Nov 2026) took about 3.5 hours end to end on this 2-core machine: script about an hour, 27 stills about 10 minutes (fire every generation first; they run in parallel on ElevenLabs' side), 23 narration parts about 6 minutes each (also in parallel), 39 scene loops 12 minutes, 43 tails 20 minutes, pad 6 minutes, mix 5 minutes, joining 2 minutes, then the kit. The 2-hour Black Holes video (25 Nov 2026) took about 3 hours, most of it machine time: 25 stills and 16 narration parts in parallel, word timings 10 minutes, 25 loops 12 minutes, 49 tails 20 minutes, then the checks (section 9). Background renders are stopped a few minutes after a reply ends, so keep working in the same turn until the file is done. Run at most two heavy jobs at once on this 2-core, 8 GB machine: a third speech-recogniser or render job slows everything and can run out of memory (a killed job prints nothing; check it is still alive).

## 1. What is locked in (with Gio's words)

| Thing | Decision |
|---|---|
| Name | **Sleep Sci-Fi** |
| Scene rate | As many scenes as the budget left after the narration allows (Gio, 26 Nov 2026, after asking about 5x and 10x more). Spend what is left under 70,000 on new stills (190 each), reuse library stills freely and return to earlier scenes, aiming for a new picture every 1 to 2 minutes (the first two videos held each scene about 4 minutes). |
| Look | Painted 16-bit pixel-art stills, like Gio's earnd channel ("not pixel pixels, kind of like the earnd channel"). One still per scene, animated in code. |
| Stills | AI-painted with ElevenLabs `gpt-image-2.5-sunburst` (approved: "Fine keep making them" after comparing them with pixelated NASA photos, which "unfortunately aren't as good"). Never AI video. |
| Voice | **Theo Silk – British Deep Sleep & Calm**, ElevenLabs voice_id `UmQN7jS1Ee8B1czsUtQh`, model `eleven_v4` ("Lock in Theo", chosen from 10 auditions). |
| Length and budget | **Any length from 1 to 3 hours, chosen fresh for each video and not a round 2 or 3 hours every time (e.g. 1:54, 2:12); hard cap 70,000 ElevenLabs credits a video; the scenes adjust to fit the budget** (Gio, 26 Nov 2026: "the time can be any of your choice between 1-3 hours, the only thing is never more than 70,000 credits per video. Everything else, you choose. Keep the time but adjust the scenes for it"). Narration is the big cost (1 credit a character): 70,000 credits buy at most about 63,000 characters (about 11,000 words) once stills are paid for. So a long video gets its length from calmer, longer pauses (down to about 100 to 105 words a minute: `GAP_SENT` about 2.5, `GAP_SEG` about 4.5, `GAP_CHAP` about 7) and a quiet music tail of 10 to 15 minutes, never from more words. Tests are 1 to 3 minutes. The 3-hour Solar System and 2-hour Black Holes videos were made before this rule. |
| Profile picture | Logo 28: the pixel-art sleepy ringed planet with closed eyes and "z z" ("28, pixel art, lock it in"). |
| Banner | The matching pixel banner: night sky, the planet, "SLEEP SCI-FI" and "SCIENCE TO FALL ASLEEP TO" in Press Start 2P inside the 1546x423 safe strip. |
| Music | Original ambient pads synthesised in code. No library music, no samples, no AI music. |

## 2. What Gio rejected on the way (don't bring these back)

- Five hand-coded animated style tests (3D space, cabin window, paperback, star atlas, storybook): "genuinely none of them".
- Real NASA photos and footage cut together, and a study-based copy of a Sleepy Science video with looping clips: "it kind of looks like slop", "it's all slop what we are doing".
- Flat vector logos: "these are terrible". He picked from 30 logos in 30 different styles.
- Pixel art made in code from real NASA photos: accurate but plain next to the painted stills.
- Taking too long on side work: "30 minutes just for thumbnails and banners, are we serious". Deliver quickly, then polish only what he points at.

## 3. What a finished video is

Structure (from studying the reference video, PrAFF_0n-Bo, "Land of the Dinosaurs": 2:44:43, about 20,700 words, about 125 words a minute, about 100 facts; full notes in `ref2/STUDY_NOTES.md`):

- **No title card (Gio, 26 Nov 2026: "Remove the name of the video at the start like the entire square, just start with Welcome To Sleep Sci-Fi").** The first scene fades in from black over 1.2 s and Theo starts at 1.4 s with "Welcome to Sleep Sci-Fi." (`T0` in `narr.py`, `TITLE = ""` in `build.py`). Never bring the title panel back.
- **Intro, about 1 to 2 minutes:** a calm greeting ("Welcome to Sleep Sci-Fi"), the hook (the most wonderful fact of the night), a soft invitation to subscribe if they enjoy falling asleep with us (once, gently; the subscribe animation plays over this one sentence, section 7), a relax cue ("get comfortable, let your breathing slow"), then "Let's begin." Write our own words; never copy the reference channel's catchphrases.
- **The body, about 100 segments of about 200 words:** each segment opens with a plain headline sentence, then 12 to 18 short sentences of explanation, then one quiet reflective line to close. No numbering out loud, no cliffhangers, no "but wait".
- **Outro, about 1 to 2 minutes:** a gentle recap of where we travelled, a relax cue, the soft subscribe line, then "Sleep well, and goodnight."
- **Quiet music tail:** a 3-hour video's narration ends around 2:45 to 2:50 (about 20,000 words at 120 words a minute). The cabin scene and the pad carry on to exactly 3:00:00 and fade out. It is the last chapter ("Quiet music to the end") and the description says so, so the title can honestly say 3 Hours and nobody is woken by sudden silence or autoplay.
- **On screen:** one painted scene at a time, each held for minutes, with slow code animation (section 6), dither dissolves between scenes, no text anywhere except the subscribe animation during the intro's subscribe line, nothing sudden or bright, dark overall.
- **Sound:** Theo's narration over a beatless ambient pad about 16 dB below the voice; nothing sudden.
- **Output:** 2560x1440 (the 640x360 pixel canvas scaled exactly x4 with nearest neighbour), 30 fps, H.264, AAC 192k. Tests may be 1920x1080 (x3).

## 4. Script

- Research first and **fact-check every number** against NASA, ESA, JPL or peer-reviewed sources; list them under SOURCES in the description. If a fact is uncertain, say so in the script ("scientists think") or cut it.
- Calm language: short sentences, present tense, gentle second person ("if you could stand there"). No exclamation marks, no alarming words, no horror. Wonder, not drama.
- Write for the voice: numbers in words ("three point eight centimetres"), no abbreviations or symbols, British spelling.
- Pace target: about 120 words a minute overall including pauses. A 3-hour video is about 21,000 words (about 120,000 characters).
- Pick topics that are vast and slow: the Moon, the planets one by one, the Sun, black holes, the edge of the universe, deep time, the ocean floor, how stars die. Titles in section 9.

## 5. Voice: Theo Silk

- `creative_generate_speech`, `voice_id: UmQN7jS1Ee8B1czsUtQh`, `model_id: eleven_v4`, `generations_count: 1` (the default is 2: always pass 1), all calls on one flow (`creative_create_flow` first, the same flow as the stills). Never call it again to "retry": it charges again. No audio tags: the plain text read is the voice Gio chose.
- **The connector caps eleven_v4 at 5,000 characters per generation** (an 8,503-character call failed with "Prompt must be at most 5000 characters"). Gio's rule is as few, long generations as the model accepts, so pack the script into parts at sentence boundaries: `python3 solar/pack.py` finds the fewest parts under 4,990 characters, then evens them out (23 parts of 4,866 to 4,973 characters for the 113,226-character Solar System script) and writes `partNN.txt` and `parts.json`. Expect that many speech players in the chat and tell Gio why. Print each part and paste it into the call exactly.
- Cost: 1 credit per character. The 20,300-word Solar System script was 113,226 characters = 113,226 credits. Tell Gio the cost before the first big generation of a video.
- Each part takes about 5 to 6 minutes to generate; fire them all, then call `creative_get_flow_run_status` once per batch of 20 sessions (the answer is long: it is saved to a file, parse the `content_url`s out of it) and `curl` them into `solar/tts/`.
- What Theo's long-form reads measure like: about 340 s per 4,900-character part, 154 words a minute with his own pauses, about 194 words a minute while speaking. Sentence-end pauses about 0.6 s, comma pauses about 0.3 s, no breaths, levels within 1 dB from part to part, peaks about -4 dBFS.
- Slow it by **lengthening pauses, never stretching his voice**, and **find the sentence ends from the words, not from the pauses alone**:
  1. `python3 qc/asr_words.py <video dir>` runs an offline speech recogniser over each narration part and writes every word's start and end to `tts/partNN.words.json` (sherpa-onnx with NVIDIA Parakeet TDT 0.6B v2 int8, from the k2-fsa/sherpa-onnx GitHub release `asr-models`, unpacked to `/home/claude/asr/models/`; about 10 minutes per hour of narration on two cores; `pip install sherpa-onnx num2words`).
  2. `narr.py` (ALIGN=asr, the default) finds every pause (quieter than the part's speech level minus 26 dB, never above -42 dB, 120 ms or more), matches the script's words to the recognised words, and cuts each sentence at the longest pause between the start of its last word and the start of the next sentence's first word (no pause there: the pause the word times point into, else 40 ms before the next word). It keeps up to 70 ms before and 160 ms after (never more than half the pause), stretches comma pauses x1.3, and lays the sentences out again: 1.85 s between sentences (+0.012 s per word of the sentence before, +/-0.15 s), 3.4 s between segments, 5.5 s between chapters, narration from 1.4 s (it was 4.6 s while there was a title card). That makes about 120 words a minute (Solar System v2 2:48:43 of narration, Black Holes 1:49:28).
  - Why: the first Solar System master was cut by pauses alone (`align2`, still there as ALIGN=pauses). The speech-recogniser check found 244 of its 1,204 sentence clips one clause off, in 41 runs (a clause sitting on the wrong side of the pause, so the 3.4 and 5.5 s pauses fell mid-sentence and the captions were a clause out). It was re-cut with word timings and re-delivered as v2. Never go back to pauses alone.
- Output: `solar/audio/vo.wav` and `solar/timeline.json` (every sentence's start and end), which drive the scene cuts, the chapters and the captions.

## 6. Pictures: painted stills animated in code

### Stills
- One still per scene, made from the prompt formula in `PROMPTS.md` (STYLE + scene + COMPOSITION + LIGHT + NEGATIVE, fixed parts word for word). About 190 credits each.
- How many: hold each scene for minutes. A 3-hour video needs about 30 new stills (about 6 minutes each), fewer as the library grows. 64 approved stills are already in `px/ai/`: reuse them whenever they fit. Space and Sun: sun, sun_surface, parker (Parker Solar Probe), nebula (the Sun's far future), m_eclipse. Planets and moons: mercury_globe, mercury_surface, venus_space, venus_surface, earth, earth_night, aurora, m_impact, m_ocean_moon, m_fullmoon, m_footprint, m_beach, mars_globe, olympus, mars_sunset, asteroids, ceres, jupiter, redspot, io, europa, saturn, rings, titan, enceladus, uranus, miranda, neptune (recoloured in code), triton, pluto, charon_view. The edge: voyager, oort. Home base: cabin. Black holes (25): bh_disk, bh_ring, bh_horizon, bh_lens, bh_stream, bh_merger, bh_hawking, bh_farfuture, bh_giant_star, bh_supernova, bh_neutron, bh_binary, bh_gaia, bh_globular, bh_milkyway, bh_observatory, bh_s2, bh_core, bh_elliptical, bh_quasar, bh_early, bh_dish, bh_snowdish, bh_ligo, bh_study (a candlelit 18th-century study). The cabin is the channel's home base for intros and outros.
- Look at every still before using it (rules in `PROMPTS.md`).

### The engine (`px/`)
- `pxtest.py` holds the building blocks; `pxmoon.py` is the worked 3-minute example. To make a new piece, copy `pxmoon.py` and change `NAMES` (the stills, in order), `CUTS` (scene start times from the narration), `AUDIO`, `OUT` and the per-scene effects in `Scene.__init__`/`frame`.
- Every still is loaded at 640x360 (`cv2.INTER_AREA` from 1280x720). Effects are drawn at that size, then the frame is scaled with nearest neighbour inside ffmpeg (`scale=...:flags=neighbor`), so pixels stay crisp. Effects step at 15 fps (pixel feel) inside a 30 fps video.
- Effects (all slow, small, and never over a title):
  - `Twinkle`: finds the stars automatically (small bright specks on a dark background) and makes each one breathe at its own pace. On every space scene.
  - `Glitter`: faster, stronger twinkle for moonlight or sunlight on water (pass the water region).
  - Surface boil: two slowly rotating noise fields brighten and dim hot areas (the Sun, lava). Strength 0.28 to 0.55.
  - `glow`: a soft additive light that breathes (lamps, sunrise glints, volcanoes, a planet's halo).
  - `puffs`: steam rising off a mug or a vent.
  - `Particles`: molten debris drifting out of an impact, dust floating over the Moon.
  - Shooting star: one streak, once per scene at most.
  - Corona shimmer: angle-based noise turning slowly around an eclipse.
- Transitions: an 8x8 Bayer **dither dissolve**, 1.2 to 1.6 seconds, centred on each cut. Fade in from black over 1.2 seconds and out over the last 3 seconds, also dithered.
- Speed: `pxmoon.py` renders frame by frame at about 27 frames a second at 1080p (3:09 took 3.5 minutes). That is fine for tests.
- **Long videos use the loop renderer, `px/pxlong.py` + `solar/build.py`** (built for the Solar System video):
  - Every effect is periodic in 24 s (`qw()` rounds speeds to whole cycles per 24 s; particle lifetimes are 3, 4, 6, 8 or 12 s). Check with `python3 px/pxlong.py check <names>`: it draws every effect at t and at t+24 and prints the largest difference (all 39 scenes gave under 0.000001).
  - Each scene is rendered once as a 24 s loop (`python3 px/pxlong.py loop <names>`, 360 steps at 15 fps, x4 nearest to 2560x1440, `fps=30`, x264 veryfast CRF 26, `-tune animation`, keyint 720). The 39 loops took about 12 minutes with two workers.
  - `solar/build.py plan` lists the cuts (a scene changes where the script's `@scene` changes, the cut centred in the pause between segments); `build.py head`, `build.py tails:0:2` and `tails:1:2` render the fade-in with the title card and, for each scene, the remainder after its whole loops plus the 1.6 s dither dissolve into the next (the last one fades to black); `build.py list` writes `concat.txt`.
  - Join: `ffmpeg -f concat -safe 0 -i solar/concat.txt -i solar/audio/mix.m4a -map 0:v -map 1:a -c copy -movflags +faststart out.mp4`. Every piece is a whole number of 1/15 s steps and has identical encoder settings, so the copy join is exact.
  - Effects update at different rates to keep the file small: stars and glitter 7.5 updates a second, waves, corona and flicker 5, boil 3, glows once a second, particles 15 (`DIV` in `pxlong.py`). That gave 1.3 Mbit/s for the whole video (most scenes 0.3 to 2 Mbit/s, the boiling Sun 3.5).
  - Effects per scene live in `Scene.__init__` in `pxlong.py` (twinkle on every scene, plus boil, glitter, flicker, waves, particles and glows placed from the grid sheets). `DIM` darkens the brightest stills (the blue giant star needed 0.70); `recolour_neptune()` turns the old cobalt Neptune into its true pale greenish blue.
  - Coherent effects for beams and rings (added for Black Holes): `Ripple(mask, cx, cy, strength, wavelength, w)` sends soft bands of light outwards (pulsar beams, quasar jets, the observatory laser; build the beam mask with `cone(cx, cy, angle, w0, spread)`), and `Swirl(mask, cx, cy, strength, arms, w)` turns a pattern slowly round a centre (the photon ring). Never use per-pixel `Flicker` on a smooth beam, ring or bright core: it looks like static. `Glitter(..., maxext=7)` skips painted lines (orbits) so only star-like specks sparkle.
  - Before rendering loops, run `python3 qc/motion_map.py /tmp/mm <names>`: each still beside a map of where it moves. Solid things (radio dishes, domes, towers, trees, furniture, snow on rocks) must not move: keep them out of the twinkle region (`sky`) and the effect masks. The first Black Holes pass had twinkling dish panels, a boiling dish, sparkling cloud bits and a flickering galaxy core; all fixed from the maps.
  - `LOOPDIR=<dir> python3 px/pxlong.py loop <names>` writes loops for a new video into its own folder (library loops can be symlinked from `solar/loops/`). The encoder's default is now CRF 26 for everything; the Black Holes head and tails were made at CRF 21 by mistake (harmless: same parameter sets, slightly larger file), and a CRF 21 Solar System v2 would have been 2.14 GB, right at the GitHub cap.

## 7. Brand on screen: no title card, one subscribe animation
- **No title card** (removed 26 Nov 2026). `title_layer()` stays in the engine only for old videos; new videos set `TITLE = ""` in `build.py`.
- **The subscribe animation (the CTA only)** (Gio, 26 Nov 2026: "ONLY ON THE CTA - I'd add a little animation to subscribe that goes with the theme"). `CTA` in `px/pxlong.py`: a small pixel dialog panel in the old title card's style (fill `#1a0f33` at 92%, 2 px `#bfe6ff` border, square corners cut), bottom centre of the 640x360 canvas (x 222 to 418, y 292 to 344). Inside: the logo-28 mascot (bobbing one pixel every 1.5 s, two "z" letters floating up from it), "SLEEP SCI-FI" in Press Start 2P 8 px, and a soft red `#b8404f` SUBSCRIBE button with cream text. A pixel cursor drifts in from the lower right at 1.7 s and presses it at 3.0 s; the button sinks one pixel, turns to SUBSCRIBED (`#3a2d5c`, `#bfe6ff` text) and a little cream bell appears and rocks for 1.6 s; the cursor fades. The panel dithers in over 0.6 s and out over 0.7 s.
  - `build.py` finds the one sentence containing "subscribe" in `timeline.json` and plays the animation from 0.6 s before it starts to 2.4 s after it ends (about 10 s). Loops that overlap that window are rendered frame by frame as `ov` pieces (with the animation) instead of copied; everything else is unchanged, so the cost in render time is about 50 s of frames.
  - It plays once, on the first sentence that contains "subscribe" (the intro's). The outro keeps its soft spoken subscribe line with no animation: people are asleep by then.
  - Check it with a preview sheet before the full render (frames at u = 0.3, 1.2, 2.2, 2.6, 2.95, 3.1, 3.6, 5 and 9 s over the first scene).
- Brand files and the palette are in `brand/` and `brand/brand.md`. Profile picture and banner are final; regenerate them only if Gio asks (`brand/source/`).

## 8. Sound
- `audio4.py` is the test version (too slow for long videos). For long videos: `solar/pad.py <seconds>` renders the pad block by block at 24 kHz (a 3-hour pad in about 6 minutes): ten warm voicings in D major, each chord 17 s with a new one every 13 s, wandering in a seeded order, soft detuned tones, low-passed, through a 7-second convolution reverb, 3 s fade in and 25 s fade out. Use a new seed (`rng` in pad.py) for each video so the music is not the same every time.
- `solar/mix.py` puts the pad 16 dB under the voice's active level, measures the mix and sets it to -18 LUFS with a limiter (`limit=0.70`), AAC 192k. Solar System v1 measured true peak -1.8 dBTP with the old `limit=0.76` (the AAC encode overshoots); with 0.70, Solar System v2 measured -18.1 LUFS, -2.3 dBTP, LRA 8.0 and Black Holes -18.1 LUFS, -2.3 dBTP, LRA 9.2 (the quiet music after the narration sits about 9 LU under it).
- Claude cannot hear. Measure (RMS, peaks, loudness with `ffmpeg -af ebur128=peak=true`), aim for about -18 LUFS integrated with true peaks under -2 dBFS, and tell Gio to judge it by ear (first minute, a mid-point, the last minute).
- No sudden sounds anywhere. Nothing louder than the voice.

## 9. Thumbnails and upload kit
- Thumbnails: `python3 px/thumbs.py <still> "LINE 1" "LINE 2" out.jpg [small line]`: the still kept crisp (x2 nearest), two short lines of pixel text with a thick dark outline on the calm left side, the mascot and "SLEEP SCI-FI" top left, nothing bottom right. Make an A and a B.
- `solar/kit.py` writes a video's text files from the timeline: captions (two lines of at most 42 characters, split at commas, timed from the voice), chapters (from the scene plan, plus "Quiet music to the end"), titles, description, tags and the pinned comment.
- Every video gets an upload kit folder exactly like `upload_kit/the-moon-is-leaving/`: two thumbnails, titles (A main, B search, C curious, 2 spares), description, tags, chapters, captions (.srt), pinned comment. The rules and title formulas are in `upload_kit/video_template.md`; the channel page, upload defaults and Studio answers in `upload_kit/channel.md`.
- Studio answers: made for kids **No**; altered or synthetic content **No** (Gio's rule: an AI voice and animated pictures are new content, not altered real footage); category Education; the description always says "Narrated with an AI voice (ElevenLabs)" and that the pictures are AI-painted and animated in code.
- Titles for long videos carry the length ("3 Hours of ... to Fall Asleep To"): sleepers choose by length.
- Keep the kit up to date after every video (skill, prompts, upload kit, stills library) and re-send the zip. Gio asks for this on every channel: everything needed to carry on outside the original chat.
- **Check every finished video before delivering it** (Gio cannot watch three hours, and Claude cannot watch or listen, so measure). The tools are in `qc/`:
  - `content_check.py <dir>`: every recognised word of each raw narration part against the script. Both videos differed in about 0.6 percent of words, nearly all recogniser spelling (digits, names, disc/disk); Theo made three harmless swaps ("then" read as "and", "has" as "is", "nights" as "night"). Settle a doubtful word with the second recogniser (Moonshine base) before calling it Theo's. Never regenerate narration for a harmless swap.
  - `boundary_check.py <dir>` (HEADS=0 to check each cut once, from the sentence ends): transcribes the last 2.2 s (and with HEADS=1 the first 2.2 s) of every sentence clip in the finished `audio/vo.wav` and checks the clip holds its own last words and not the next sentence's first word. Pad every clip with 0.4 s of silence (without it the recogniser returns nothing for clips that start mid-word) and read the audio from disk, not the whole track into memory. Re-listen to each flag with `recheck_flags.py <dir> <numbers>` (longer windows, both recognisers): in both videos every flag was a spelling ("X1", "2040s", "forever") or a recogniser glitch, and no cut was misplaced.
  - `video_qc.py <dir> <master>`: packets and timestamps (expect exactly 30 x seconds frames, no gaps), seams between the joined files (each judged against the largest step nearby: all effects change together every 2 s and at every loop start), black frames (only the fade in and out), a contact sheet of every scene taken from the master itself, and loudness (integrated, true peak, LRA, loudest moments, the music tail). Known and accepted: each 24 s loop restart shows a faint texture refresh (the new keyframe re-codes the textures: about 1 brightness level on average, 3 to 7 percent of pixels shift by more than 4 levels on calm textured scenes such as Europa; invisible in still frames). x264 `ipratio`, `mbtree=0` and CRF 22 do not remove it; only encoding each scene run in one piece would, at about three times the render time.
  - `kit_check.py <kit folder> <dir>`: captions (valid SRT, in order, no overlaps, at most 2 lines of 42 characters, every narration word present), chapters (0:00 first, 10 s apart), titles under 100 characters, tags under 500, description under 5,000 bytes.
  - Say in the reply what was checked, what was found and fixed, and what still needs an ear (the voice's tone, the music's feel).
- **Finished videos go on GitHub** (Gio, 25 Nov 2026: "I sent you github. Use that to upload the full video here"). A 3-hour file is about 2 GB and the chat takes at most 500 MiB a file. Repo `giovcristiano/video-assets`, branch `sleep-scifi-masters`, Git LFS for `*.mp4`, one file per video in the branch root, named `sleep-scifi-<n>-<kebab-title>.mp4` (a re-delivery gets `-v2`), listed in the branch README with length, size, sha256 and a raw download link (`https://github.com/giovcristiano/video-assets/raw/refs/heads/sleep-scifi-masters/<file>`). Attach the repo with push access, work in a fresh folder (`git init`, add the remote, `git fetch --depth 1 origin sleep-scifi-masters` and check it out), hard-link the file in, add only the named files (never `git add .`), commit, push, then confirm the LFS object with the batch API (`POST https://github.com/giovcristiano/video-assets.git/info/lfs/objects/batch`, operation download, expect a download action). The 2.06 GB Solar System file uploaded in under two minutes. GitHub caps LFS files at 2 GB on Free and Pro plans (the 2,064,063,811-byte file went through, so the cap is 2 GiB); a longer video near that size needs a higher CRF or two parts. Put the link in the reply and on the upload kit page. A re-delivery keeps the old file in the branch, moves it under "Replaced: do not upload" in the README with the reason, and updates `upload_kit/data/masters.json` (the page's status lines and links come from it). Git LFS copies each file into `.git/lfs/objects` while committing, so a commit needs room for a second copy of every new file: check free disk space first (this machine has about 10 GB free) and remove intermediate files (the `video_only.mp4` joins, old tails) beforehand.

## 10. Costs (ElevenLabs credits)
- **Budget check before any spend (the 70,000 cap):** narration costs about 686 credits per minute of finished narration (1 credit per character, about 688 characters a minute after the pauses are added), and scenes at the 5x rate about 206 credits a minute (1.27 scenes a minute, about 85 percent new stills at 190 each). That is about 892 credits a minute: 60 minutes about 53,500, 70 minutes about 62,400, 75 minutes about 66,900, 78 minutes the ceiling. Before generating, count the script's characters plus 190 x the new stills, and tell Gio the total; if it is over 70,000, cut the script or reuse more stills, never go over.
- In money: ElevenLabs prices both voice and stills at about US$0.0166 per 100 credits on this plan (a 190-credit still showed 3.2 cents, the 1,811-character narration 30 cents). A 3-hour video at about 120,000 credits is about US$20; the plan gives 1,810,000 credits a month.
- A painted still: 190. A 3-hour video uses about 30 (about 5,700), fewer as the library grows (39 stills now).
- Narration: 1 credit per character, about 113,000 to 120,000 for 3 hours.
- Total for a 3-hour video: about 120,000 to 126,000. Animation, music and thumbnails cost nothing.
- Total for a 2-hour video: about 80,000 (Black Holes: 25 stills 4,750 + narration 75,111 for 74,987 characters in 16 parts).
- Spent so far: 2,280 on stills for the two tests (12 stills), 1,890 on voice auditions, about 400 on an early placeholder line; the Solar System video 5,140 (27 stills) + 113,226 (narration), plus one 8,502-character narration call that the connector refused as too long (it may have been billed); the Black Holes video about 79,900. The Solar System v2 fix cost nothing (same narration, re-cut).

## 11. Videos and tests so far
| Video | Length | What it is |
|---|---|---|
| A Journey Through the Solar System (`upload_kit/journey-through-the-solar-system/`) | 3:00:00 | The first full video. 101 segments, 20,339 words, Theo Silk, 43 scenes (27 new stills + 12 library). v2 (25 Nov 2026) re-cut every sentence with word timings: narration 2:48:43 then quiet music; new captions and chapters. v1 is replaced. Script in `solar/script_1-4.txt`, timeline in `solar/timeline.json` (v1's kept as `timeline_v1.json`). |
| A Journey to the Black Holes (`upload_kit/a-journey-to-the-black-holes/`) | 2:00:00 | 72 segments, 13,513 words, 49 scene runs (25 new stills + 5 library), narration 1:49:28 then quiet music. From John Michell's dark stars (1783) to Gaia BH3, Sagittarius A*, the EHT images, LIGO, Hawking radiation and the far future. Script and pipeline in `bh/`. |
| A Journey to the Edge of the Universe (`upload_kit/a-journey-to-the-edge-of-the-universe/`) | 1:40:00 | The first video under the new rules (no title card, subscribe animation, 70,000-credit cap). 84 segments, 9,808 words, 79 scene runs (48 new stills + library), a new picture about every 66 seconds, narration to 1:27:32 at 112 words a minute (`GAP_SENT=2.6 GAP_SEG=4.6 GAP_CHAP=7.0`), then quiet music. Spent 63,142 credits (narration 53,832 + stills 9,310). Every check passed (0.62 percent word differences, all spelling; 5 boundary flags, all spelling). Pipeline in `edge/`. |
| A Journey to the Edge of the Universe, first 3 minutes (`edge/`) | 3:03 | Video 3's opening, made 26 Nov 2026 on the rented H200: the welcome over the cabin, then "Light Takes Time" over the new still `edge_hill`. v2 is the first in the new opening (no title card, subscribe animation). Script `edge/script_1.txt`. Masters branch: `sleep-scifi-3-edge-of-the-universe-first-3-min-v2.mp4`. The full video continues from this script. |
| Test | Length | What it shows |
|---|---|---|
| sleep-scifi-pixel-test.mp4 | 1:06 | Sunlight's journey from the Sun past Earth, Jupiter, Saturn and Neptune, then the cabin with the title panel. Kokoro voice. |
| sleep-scifi-pixel-the-moon-3min.mp4 | 3:09 | "The Moon Is Leaving": Theia impact, the close young Moon, the face we always see, Apollo footprints and laser mirrors, the Moon drifting 3.8 cm a year, the last total eclipse in about 600 million years, a moonlit beach. Kokoro voice. Script in `tts4.py`, timings in `audio/vo4.json`, upload kit in `upload_kit/the-moon-is-leaving/`. |

## 12. Working with Gio
- He runs about twenty faceless channels and answers in a line, often with typos. Read for intent. Start in the first reply; ask only when the choice is his and expensive (a large credit spend, a whole video).
- He judges by looking and listening: show, don't describe. Send short tests, contact sheets and numbered options, and let him pick by number ("28, lock it in").
- He is blunt and hates slow side work. Deliver the thing, then fix only what he names. When he says "lock it in", that decision is final.
- Be straight about credits spent, about what you could not check (you cannot hear), and about what is not built yet.

## 13. Files in the kit
- `SKILL.md` (this file), `PROMPTS.md`, `KIT_README.md`, `requirements.txt`
- `px/pxtest.py` (engine pieces), `px/pxmoon.py` (worked example), `px/thumbs.py`, `px/ai/` (64 approved stills)
- `tts4.py` (stand-in voice and the Moon script), `audio4.py` (pad and mix), `audio/vo4.json`
- `px/pxlong.py` (the long-video engine: periodic effects, loops, title card, encoder)
- `solar/` (the first full video's pipeline, reuse it for the next one): `script_1-4.txt` (the script: `## Chapter`, `@scene`, one paragraph per segment), `script.py` (parser), `pack.py` (narration parts), `partNN.txt` and `parts.json`, `tts_sessions.txt`, `narr.py` (alignment and pauses), `pad.py`, `mix.py`, `build.py` (cuts, head, tails, concat list), `kit.py` (upload text), `timeline.json`, `scenes.json`, `sessions.txt` (which generation made each still)
- `bh/` (the Black Holes video, the newest pipeline: copy this folder for the next video): the same files as `solar/` plus `narr.py` with word-timing alignment, `tts/partNN.words.json`, `skill_edits.py`
- `qc/` (checks): `asr_words.py`, `qc_asr.py`, `content_check.py`, `boundary_check.py`, `video_qc.py`, `kit_check.py`, `motion_map.py` (the speech models are not in the zip: see section 5)
- `brand/` (profile picture, banner, watermark, logo 28 source, `brand.md`)
- `upload_kit/` (`channel.md`, `video_template.md`, `index.html` page, `the-moon-is-leaving/`)
- `fonts/` (Press Start 2P, Jost), `ref2/STUDY_NOTES.md` (the reference-video study)

## 14. Rendering on a rented vast.ai GPU box (from 26 Nov 2026)
- Gio rents vast.ai machines for rendering ("use that to render/create videos not my local mac"). He pastes an SSH line each session; the key is `~/.ssh/vast_ed25519` (comment `vast-render`). Put the kit at `/home/claude/sleep` on the box so every path works, `pip install --break-system-packages -r requirements.txt sherpa-onnx num2words`, and fetch both speech models into `/home/claude/asr/models/`. Setup takes about 3 minutes.
- **The box is not ours.** Never put the GitHub token or any other key on it. Download ElevenLabs results to the Mac, copy them up with scp, render there, copy the finished files back, and push to GitHub from the Mac. When the work is done, delete `/home/claude` and the shell history on the box and tell Gio it is wiped.
- Every finished video goes on GitHub (`video-assets`, branch `sleep-scifi-masters`), tests included, under a "Tests and previews" section of the README. In a fresh checkout run `git lfs install --local` before `git add`, or the mp4 goes up as a plain Git file. Copy the file into the checkout rather than hard-linking it from the iCloud Desktop (mmap fails). Verify with the LFS batch API and by downloading the API `download_url` and comparing sha256 (the `raw` web link needs a browser sign-in for this private repo).
- The QC scripts need the video folder on the import path: `cd <dir> && PYTHONPATH=. python3 ../qc/content_check.py $PWD`, and `mkdir <dir>/qc` before `boundary_check.py`.
- Narration pauses: run `GAP_SENT=1.85 GAP_SEG=3.4 GAP_CHAP=5.5 python3 narr.py` (the file's defaults are lower).
- **The rented box may be shared with Gio's other channels' jobs** (26 Nov 2026: another job ran about 15,000 threads, right at the container's 15,616-process limit, and numpy failed to start). Check `cat /sys/fs/cgroup/pids.max /sys/fs/cgroup/pids.current` first, set `OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1` for render workers (x264 already uses one thread), and never touch files outside `/home/claude`. With that, 16 workers rendered 65 loops and 81 tails of the 1:40 video in about 25 minutes, and the 100-minute pad took about 35 minutes single-threaded.
- Never wait with `pgrep -f name` over ssh: the remote shell's own command line matches. Use `pgrep -f "[n]ame"` or poll a log file.
- Scenes on the ground or in rooms need a `sky` mask (only the sky twinkles) and their glitter regions kept off rocks and shores; check every motion map before rendering. The Edge of the Universe settings are the `eu_` block in `Scene.__init__`.
- Download generations with `fetch.py`-style parsing: the session id is in each `content_url`, so a saved `creative_get_flow_run_status` result maps straight to `sessions.txt` names.
