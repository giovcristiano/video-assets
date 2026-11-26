# The Transurfer: the Painted Pixel look (locked 26 Nov 2026)

This file is everything a new chat needs to make a Transurfer video in the look Gio locked on 26 Nov 2026. It replaces Neon 2 as the channel's look. Read it with the channel skill (`the-transurfer-yt-channel-skill`): the skill still governs topic, script, voice, timing, sound, delivery and the brand; this file governs the pictures.

## 1. What was locked, in Gio's words

- After about fifteen rejected looks in one day (Neon with photos, Cosmic Flat with photos, an Aperture-style cut, six "copy a successful channel" styles, 2-minute versions of four of them, a real-photo cinematic cut, the Tycoon Media grammar), he attached the Sleep Sci-Fi channel's skill and asked: "you reckon you can try one minute of animations like this, pixelated?"
- First pass (painted stills with twinkling stars and breathing glows only): "yeah but can you try as ACTUAL animations not just like that".
- Second pass (things moving inside the picture, plus a slow camera scroll): "its perfect but the moving isnt good i mean ANIMATED effects like the wheel spinning the notifications, those are good, the actual SCREEN/video moving no."
- Third pass (camera locked): "that's it, that's the style", with one warning. He sent a close-up of the cinema screen, where a flat code-drawn figure and house had been placed on the painted screen: "Look here be careful".

So the look is: **painted pixel-art scenes, a locked camera, and real animated events inside each scene, made of light and of the painting's own pixels. Nothing flat and code-drawn is ever placed on a painting.**

The reference file is `two-minute-styles/PaintedPixel_LOCKED_reference_70s_MASTER_1440p.mp4` on the masters branch (70 s, Video 1 from 1:14 to 2:24). It is the third pass with the cinema screen fixed and the walking figures replaced by wisps of light. Match it.

## 2. The rules

1. **One painted still per scene**, made with the formula in `PROMPTS.md`. Deep night palette, one clear subject, a small lone figure seen from behind when a person is needed. No text in any still.
2. **The camera never moves.** No pan, no zoom, no scroll, no push. The frame is the painting, whole, at 640x360 scaled exactly x4 (nearest neighbour) to 2560x1440. A slow scroll was tried and rejected.
3. **Every scene has events, not just atmosphere.** Atmosphere (stars twinkling, lamps breathing) is the floor. On top of it, each scene needs two or three things that happen on the narrator's words. From the reference:
   - books lift off the shelves and drift up; one flies out on "every shelf holds a version of your life";
   - a wisp of gold light leaves the figure and travels the path to the city on "took the job", a blue one to the cottage on "didn't";
   - a message bubble types on the phone and flies out of the window to the moon on "sent that text"; a second one types and fades on "did not", and the phone dims; a cloud crosses the window;
   - pulses of light run along the threads of the web; a bright band sweeps across on "past, present, future";
   - the projector reels turn, and turn faster when the film starts; the screen flickers and shows scratches; dust drifts in the beam;
   - lights run down the rails to the horizon (slow and flickering on the blue rail, a fast train of them on the gold one); sparks fall onto the gold rail on "opportunities";
   - rings go out from the radio; a star answers with a flare and a dotted beam; the town across the lake lights up;
   - a light travels up the rail to the house and the windows flare; birds cross; the mist drifts; the sun glow grows.
4. **What an event may be made of** (this is the "be careful" rule):
   - light: glows, orbs, wisps, sparks, rings, beams, flicker, a sweep of brightness;
   - the painting's own pixels, moved: a round region rotated (the reels), rows shifted (mist), pixels brightened or dimmed along a mask (the rails, the screen);
   - tiny interface-like objects that belong to the scene's own technology and are a few pixels of flat colour by nature: the message bubble with its three dots, a book as a 4x6 block. Gio named the notifications and the spinning wheel as the good ones.
   - **Never:** a figure, a building, a vehicle or any object drawn in flat code shapes on top of the painting. It reads as a cheap sticker next to the painted art. If a scene needs a second figure or object, paint it into the still, or paint it as its own still on a plain dark background and cut it out as a sprite. A person walking away is a wisp of light.
5. **Stepped time.** Effects update 15 times a second inside a 30 fps video (`t = floor(g * 15) / 15`). That is what makes it feel like pixel animation and not a filter.
6. **Scene changes** are an 8x8 Bayer dither dissolve, 1.4 s, centred 0.7 s before the cue. The video fades in from black over 1.2 s and out over 1.6 s, also dithered.
7. **Pace.** About one scene every 9 seconds (8 scenes in 70 s). A scene may hold up to about 15 s if it has three or more timed events. Never less than 4 s.
8. **No text at all.** No captions, no labels, no title card, no chapter cards. A pixel-type title and chapter card were tried on 26 Nov 2026 and Gio said: "No text/chapters like that they look ugly, just the animations". The title and chapter slots of the timeline get a wordless painted scene with its own events, timed to the card sound effect.
9. **Everything in the channel skill that is not about the look still applies**: Declan Sage, the script rules, fact checks, the sound mix, 1440p CRF 10 masters on GitHub, no em dashes, nothing that can draw a copyright claim (AI-painted stills from ElevenLabs are ours to use; say in the description that the pictures are AI-painted and animated in code).
10. **Music at half level.** Every video's music bed is 50% quieter than in the Neon-era mixes (x0.5, -6 dB; channel skill section 6).

## 3. How a scene is built

Everything is in `pixel_ref.html` (one page, plain canvas, no libraries). It imports `f5.js` (easings and helpers) and `f2.js` (the sample's word cues).

1. Paint the still (section 5), save it as `px/<name>.png`, run `python3 prep.py <name>` to make `px/<name>_360.png`.
2. Add the name to `NAMES`, a line to `CUTS` (`[start time, name]`), a star region to `ST`, and two functions: `FX.<name>(o, d, t, g)` for atmosphere and `FX2.<name>(o, d, t, g)` for events. `o` is the frame being drawn (RGBA bytes, 640x360), `d` is the untouched painting, `t` is stepped time, `g` is exact time in seconds.
3. Find coordinates by opening the 640x360 still and reading pixel positions. Put a grid on a contact sheet (the first test sheet had ticks every 80 px).
4. Check stills: `python3 pxshot.py still pixel_ref /tmp/out.jpg 4 9.6 14` draws those seconds side by side. Look at every scene at its busiest moment before rendering.
5. Render: `./render.sh pixel_ref <frames> <audio.wav> <outdir>`. Frames are a pure function of time, so the two halves render in parallel and join exactly. The 70 s reference took about 2 minutes on two cores.

### The building blocks

| Function | What it does |
|---|---|
| `stars(name, [x0,y0,x1,y1], max, seed)` | Finds star-like specks in a region (bright pixel, dark surround). Keep solid things (buildings, trees, furniture) out of the region. |
| `twinkle(o, d, list, t, amp)` | Each star breathes at its own speed. Also used faster for light on water (`LAKE`) and town lights. |
| `glow(o, x, y, r, [r,g,b], amp)` | Soft additive light. Multiply `amp` by a slow sine to make it breathe, by a cue to switch it on. |
| `orb(o, x, y, r, col, a)` | A white core with a coloured halo: the "you" light, lights on the rails, wisps. |
| `ripple(o, cx, cy, t, amp, col, rmax, yMax)` | Dithered rings travelling outwards (signal, a pulse through the web). Keep `amp` at 0.5 to 0.6: at 0.9 it covered the painting. |
| `rot(o, d, cx, cy, r, angle)` | Rotates a round region of the painting about its centre (reels, wheels, a dial). Only for things that are round in the painting. |
| `rect(o, x, y, w, h, col, a)` | A small flat block: the message bubble, a book. Not for figures or objects. |
| `px(o, x, y, col, a)` | One additive pixel: dust, sparks, a dotted beam. |
| `shoot(o, t, t0, x, y, dx, dy)` | One shooting star, once per scene at most. |
| `walkers(o, t0, t, n)` | Pulses that run along bright threads of a painting (recomputed from the scene start each frame, so it is deterministic). |
| `lerpP(points, u)` | A position along a hand-placed path (the wisps on the two paths, the light up the rail). |
| masks by colour (`TM.gold`, `TM.blue`) | Pick out a painted element by its colour once at load, then brighten it with a travelling phase. |

Cues come from the narration's word timings (the same forced-alignment timeline the channel already makes, section 4 of the skill). In the reference they are the `Q` and `K` tables in `f2.js` and `f5.js`; for a full video, generate a table per chapter from the timeline and import it the same way.

## 4. Mistakes already made (do not repeat)

- A camera scroll across the painting. Rejected: "the actual SCREEN/video moving no".
- Atmosphere only (twinkle and glows). Rejected: "ACTUAL animations".
- A flat code-drawn figure and house on the cinema screen, and a chunky code-drawn walking figure on the paths and the rails. Flagged: "Look here be careful". Replaced by light on the screen and wisps of light on the paths.
- Cutting a sprite out of a painting by brightness alone: the figure came out as a blob. If a painted element must move, paint it separately on a plain background.
- Rings at full strength hid the painting. Halved.
- The first highlight on the rails was too faint to notice. Dim everything else below the horizon while one rail is lit.

## 5. Stills: cost and quantity

- `gpt-image-2.5-sunburst`, 190.4 credits a still (ElevenLabs reported 3.16 US cents each). `generations_count: 1` always. Never call again to retry.
- Fire every generation first; they run in parallel and finish in about a minute. Then one `creative_get_flow_run_status` call with all the session ids gives the `content_url`s; `curl` them into `px/`.
- At the reference pace a 20-minute video needs about 137 stills: about 26,100 credits. New narration for 20 minutes is about 16,000 more. Remaking an existing video reuses its narration.
- Reuse stills across videos when they fit (the library, the web, the tracks and the dawn are general). Keep every approved still in `px/` and list it in `PROMPTS.md`.

## 6. Making a full video in this look

1. Script, narration and timeline exactly as the skill says (sections 1 to 4). The existing five videos already have narration, music and timelines: a remake changes only the pictures.
2. Split each paragraph into scenes of about 9 s on sentence boundaries. For each scene write one line: what is in the painting, and the two or three events with the words that trigger them. The events come first: a scene with nothing that can happen in it is the wrong scene.
3. Write all the prompts, fire all the stills, look at every one at 640x360, repaint the bad ones.
4. Build the page chapter by chapter (one `FX` and `FX2` pair per scene). Check stills for every scene.
5. Render in two halves per chapter or for the whole film, join, mux with the half-music remix of the existing mix (channel skill section 6). Master: 2560x1440, 30 fps, CRF 10, AAC 384k. Make the 1080p copy with `flags=neighbor`.
6. QA: frames at every cue show the event; no scene without an event; no text; nothing flat drawn on a painting; duration equals the audio. Then GitHub, direct links, and a 1080p copy in the chat.

### 6A. How the five remakes were actually built (26 Nov 2026)

All five existing videos were remade this way; the files are in `kit/build/pixel/fullvideo/` and each video's plans and stills under `painted-pixel/` on the masters branch.

1. **Scenes.** `seg2.py TIMELINE OUTDIR` splits the narration timeline into scenes of about 9 s on sentence ends and merges anything under 4 s. Title and chapter-card slots get no picture of their own: the next scene starts at the card's time (no text, rule 8).
2. **Scene sheet.** Three helpers write `sheet0-2.json` from `SHEET_BRIEF.md`: one painting per scene (Scene / Composition / Light clauses) and 2-3 events on exact cue words. Each video gets its own visual world (V1 libraries, railways, lakes; V2 branching rivers, labs, mirrored rooms; V3 fog, camera obscuras, shadow theatres; V4 server halls, grids, dioramas; V5 clocktowers, glaciers, star trails). No stills are shared between videos.
3. **Paint.** `prep_paint.py` writes the prompts (fixed formula). Four helpers fire one `gpt-image-2.5-sunburst` call per still (`PAINT_BRIEF.md`), never retrying. About 190 credits a still; a 20-30 minute video is 100-180 stills (19-35k credits). Check every still at 640x360 for lettering, faces toward the camera, a second moon, or a recognisable character/logo. Repaint those, or blank a small region with its own background colour (a poster with an arcade alien was blanked in V4).
4. **Event plans.** `grid.py` makes a gridded copy of each still. Helpers look at each one and write `specs/<idx>.json` in the format of `EVENT_SPEC.md`: atmosphere (stars, glints, breathing lamps) plus events of fixed types (glow, orbpath, rings, sweep, rotate, sparks, snow, lights, beam, shoot, flicker, bubble), all light or the painting's own pixels, keyed to cue words.
5. **Build.** `build_gen.py PLAN FULL TIMELINE TOTAL` resolves every cue to its word time and writes `scenes.js` and `full.html` (the reference engine plus `gx.js`, the event interpreter). `crashcheck.py` evaluates a frame after every event and at the end of every scene; it must report 0 bad before rendering.
6. **Audio.** The old mixes are split with Demucs (`htdemucs`, two stems, on the GPU) and rebuilt by `halfmix.py`: voice + 0.5 x bed, loudnorm -14 LUFS. The voice measured 15 dB over the bed before and 21-22 dB after.
7. **Render** on the rented GPU box, inside `tmux` (a plain nohup job dies when the SSH session closes): `renderN.sh full FRAMES AUDIO OUT 96 40`. Keep at most 40 Chrome workers at once and `-threads 4` on each encoder; the container caps threads at about 15,600, and more workers fail with "Resource temporarily unavailable". About 14 minutes for 31 minutes of video.
8. **QA and upload.** Check that the durations equal the audio, run blackdetect, and pull a frame sheet. Then `push_video.sh` splits masters over 2 GB, verifies the parts rejoin to the same sha256, and pushes with a temporary deploy key, retrying until the remote branch shows the commit. Delete the deploy key and wipe the machine afterwards (rented: never log in to anything there).

## 7. Restore

```
git clone -b reality-bending-channel https://github.com/giovcristiano/video-assets   # private repo
cd video-assets/reality-bending/kit/build/pixel
pip install playwright pillow --break-system-packages      # Chrome is expected at /usr/bin/google-chrome
python3 pxshot.py still pixel_ref /tmp/test.jpg 20 34 60   # should draw three frames
```
The folder is self-contained: it serves its own files, so it runs from wherever it is cloned.

## 8. Not built yet (say so, do not pretend)

- (Done 26 Nov 2026) All five existing videos were remade in this look; see section 6A.
- (Settled 26 Nov 2026) There are no title or chapter cards in this look: a pixel-type dialog-panel card was shown and rejected ("they look ugly, just the animations").
- Thumbnails, profile picture and banner are still the Neon 2 set. Gio has said not to make thumbnails unless asked.
- Painted character sprites (a figure that walks). Not tried. Wisps of light are the approved stand-in.
- A per-video cue table generator. The reference uses hand-entered cue tables.

## 9. Files in this folder

- `PAINTED_PIXEL.md` (this file), `PROMPTS.md` (formula and the eight approved prompts)
- `pixel_ref.html` (the engine and the reference's eight scenes), `f5.js`, `f2.js` (helpers and cues)
- `pxshot.py` (stills and render through headless Chrome), `render.sh`, `prep.py`
- `px/` (the eight stills as painted, and at 640x360)
