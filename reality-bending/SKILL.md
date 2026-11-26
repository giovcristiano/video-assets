---
name: "the-transurfer-yt-channel-skill"
description: "Use for anything on Gio's reality-bending / quantum YouTube channel \"The Transurfer\": ideas, scripts, Declan Sage voiceover, Painted Pixel animation (locked 26 Nov 2026), music, render, uploads."
---

# The reality-bending channel: how every video is made

This is **The Transurfer**, Gio's faceless long-form YouTube channel about ideas that sound like they bend reality: Reality Transurfing, Many Worlds, the multiverse, simulation theory, the nature of time, and other "wait, is that actually true?" topics. It is not only Transurfing. Quantum physics, cosmology and the philosophy of mind are all fair game.

Eight videos exist. Videos 1–5 were remade in Painted Pixel on 26–27 Nov 2026 (same narration, music at half level, no on-screen text); videos 6–8 were made new in Painted Pixel on 27 Nov 2026 (listed below). Before that, videos 1–4 were first made in the retired Cosmic Geometry style, then rebuilt shot by shot in **Neon 2** (23 Nov 2026), reusing their narration, music, timing and titles. Video 5 was made in Neon 2 from the start.

1. **How You Can Bend Reality (No, Seriously).** About Reality Transurfing. 31:40, 15 chapters, about 245 Neon 2 shots.
2. **Every Version of You Already Exists (No, Seriously).** About Many Worlds. 31:30, 13 chapters, 281 shots.
3. **You're Hallucinating Reality Right Now (No, Seriously).** About how the brain predicts what you see. 19:03, 13 chapters, 224 shots.
4. **You Might Be Living in a Simulation (No, Seriously).** About the simulation hypothesis. 19:54, 14 chapters. Made end to end without a script review because Gio said "make it good, just optimise for views and watch time… I trust you" (22 Nov 2026). Script doc: https://claude.ai/artifact/2rbTXaVdQVFPpcLSTgLRyC.
5. **Time Doesn't Actually Exist (No, Seriously).** About the block universe and the problem of time. 17:40, 14 chapters, 2,406 words, 192 Neon 2 shots. Gio said "you genuinely choose everything and dont ask me to do anything" (23 Nov 2026), so the topic, script, voice and animation were all done without review. Script doc: https://claude.ai/artifact/KUKysS6yGoi8W5uvzgqgD7. Narration: ElevenLabs flow `wAGHbyLhHOmUFgxXyIt2`, 13,914 credits.

6. **You Can't Die (No, Seriously).** About quantum immortality. 20:23, 12 chapters, 2,862 words, 107 Painted Pixel scenes (a mountain and ancient-forest world). Gio: "independently make video 6,7,8, you choose the length & topic" (27 Nov 2026). Narration flow `rmvEdo2jizpsaqEVqaIC`. The Everett family chapter states Elizabeth Everett's death plainly with no detail of her note, and points to a support line; keep it that way, and put a helpline line in the description.
7. **The Future Can Rewrite the Past (No, Seriously).** About the delayed-choice quantum eraser. 18:27, 12 chapters, 2,586 words, 102 scenes (a night farm-and-workshop world: light through barn slats for the slits). Narration flow `tAC4nfx7zvnFgEVBOur3`.
8. **The Universe Is a Hologram (No, Seriously).** About the holographic principle. 22:14, 14 chapters, 3,092 words, 120 scenes (outer space, black holes, alien archives). Narration flow `sa8fmcuMdQ2a3XpDFlyT`.

Scripts, sources, captions, scene sheets and event specs for 6–8 are in the kit at `kit/build/pixel/newvideo/`.

**The look is Painted Pixel, locked on 26 Nov 2026** (section 5A): painted pixel-art scenes, a locked camera, and animated events inside each scene. All eight videos now exist in it. Every new video and every remake uses Painted Pixel. Neon 2 (section 5) was the look before it. Gio picked it from ten test styles and then asked for "WAY more effort in the animations… it can't just be repetitiveness or mass templates for youtube monetisation". That history matters for one reason: on 26 Nov 2026 he said of the Neon 2 films "its just not good", rejected about fifteen other looks in a day, and then locked Painted Pixel ("that's it, that's the style"). Match the Painted Pixel reference. Don't reinvent it, and don't go back to Neon 2 unless he asks.

The working engine (the code for the animation, sound, render and thumbnails) travels two ways:

- **reality_bending_kit.zip**, which Gio can attach to any chat;
- the GitHub repo `giovcristiano/video-assets`, branch `reality-bending-channel`, folder `reality-bending/`.

Use it as-is and read its README first. If neither is available, rebuild it from the spec in this file. After every new video or thumbnail set, update the kit and this skill so they stay portable.

---

## 0. Non-negotiables (read these first)

- **Style.** Painted Pixel (section 5A): one AI-painted pixel-art still per scene (ElevenLabs `gpt-image-2.5-sunburst`), shown whole at 640x360 scaled x4, the camera locked, with two or three animated events inside each scene timed to the narration (reels turning, a message bubble flying off, lights running down rails, rings from a radio). Events are made of light or of the painting's own pixels; nothing flat and code-drawn is placed on a painting. Where section 5A disagrees with anything below about shots, devices, cards or cameras, section 5A wins. There are no title or chapter cards in Painted Pixel. Neon 2 (section 5) is retired for new videos. Cosmic Geometry is retired. Gio keeps #2 Old Engraving and #9 Ink Wash for other channels; never use them here.
- **Voice.** ElevenLabs "Declan Sage – Wise, Deliberate, Captivating" on model `eleven_v4`.
- **Must not look like AI slop or a template.** No stock-AI imagery, no generated photos, no AI video clips, no clip-art. The one kind of generated picture he approved is the painted pixel-art still of section 5A, made with its fixed prompt formula and animated in code; say in each video's description that the pictures are AI-painted and animated in code. Every shot is composed for its sentence, and no two videos share a visual world (YouTube won't pay on mass-produced, template-looking videos).
- **No text on screen, ever (26 Nov 2026).** No title card, no chapter cards, no labels, no subtitles, no kinetic typography. Gio saw a pixel-type title and chapter card on 26 Nov 2026 and said: "No text/chapters like that they look ugly, just the animations". The title and chapter slots in the timeline are filled with painted scenes and their animations (a short wordless "breath" scene that carries the title or card sound effect). Chapters live only in the YouTube description timestamps.
- **Music 50% quieter, on every video (26 Nov 2026).** Gio: "For every single video, make the music 50% quieter. It's too loud right now." The whole non-voice bed (pads, textures, bells, sound effects) plays at half the amplitude it had in the Neon-era mixes (x0.5, -6 dB), so the voice sits about 19 dB over the bed while he speaks. This applies to the remakes of the five existing videos and to every new video (section 6).
- **Order of work (26 Nov 2026).** Remake the five existing videos in Painted Pixel (V1, then V2 to V5) before making any new video. Before the full remakes, make a 2 to 3 minute test of the start of Video 1 for Gio to check that the right videos and the right look are being used, and wait for his OK.
- **Vary the visual devices.** About one new shot every 5–8 s. Never the same device set in two shots in a row (`lint_neon.py` checks it). Every chapter gets its own motif.
- **Animations always move and stay clean.**
  - Something is always slowly alive: drift, rotation, a breathing glow.
  - Nothing ever jumps, snaps, teleports or flickers.
  - Glyphs are geometrically centred and symmetric.
- **Sound stays in the background.**
  - Sound effects are never loud or weird.
  - Bells sit far behind the voice: quiet, low-passed and drenched in reverb.
  - The voice is clearly on top, about 19 dB over the music bed while he speaks (the bed is at half the old level; see "Music 50% quieter" above).
- **Honest framing.**
  - Woo or self-help material is "a model, not physics", and the video says so.
  - Physics is explained properly, with the real disagreements left in.
  - Every factual claim is checked with a web search before it goes in the script.
- **Cut anything that will go out of date.** No "this year", "recently" or "the latest" unless it has a fixed date. No prices, no rankings, no "currently".
- **How to work with Gio.**
  - Long, in-depth replies in a direct, informal tone.
  - Push back when his logic is off.
  - Use real numbers.
  - Always paste the URL of any artifact or doc you publish.

---

## 1. Picking a topic and the angle

**Title formula:** a bold, slightly unbelievable claim, then **"(No, Seriously)"**. For example, "How You Can Bend Reality (No, Seriously)" and "Every Version of You Already Exists (No, Seriously)".

**Every video follows the same arc:**

1. **Cold open.** Start with the wildest, most personal version of the idea ("Somewhere out there, there's a version of you who never clicked on this video…"). Then promise the real story and end on "Let's get into it."
2. **Explain it properly.** Cover the real experiment, the real history and the real people, with dates and numbers.
3. **The honest twist.** Find the chapter where most YouTube videos get the topic wrong, and correct it. In video 2, that was the claim that every choice splits the universe. This chapter is what earns respect from people who actually know the subject.
4. **The problems.** Say why serious people aren't convinced, with real figures such as surveys, and the open questions.
5. **Close in "this branch".** Bring it back to the viewer's own life, with a grounded takeaway and no mysticism. End on a short line that lands.

**Picking for views.** Gio's stated goal (22 Nov 2026) is views and watch time, nothing else. So pick topics with proven, evergreen search demand, where the biggest videos on the topic have millions of views (for example Kurzgesagt's simulation video, about 21.6M), and where a 20-minute honest deep dive can still beat what's out there. Lead with a famous person's claim and a number in the cold open (Musk's "one in billions" in video 4), and promise a payoff that only the end delivers ("the one answer nobody on either side can give you").

**Candidate topics in this lane** (not commitments; the simulation hypothesis is video 4 and the block universe is video 5):

- Boltzmann brains (pairs well with video 4)
- quantum immortality
- the delayed-choice and quantum eraser experiments
- the holographic principle
- what the "observer effect" really is (video 4 corrects it in one chapter; a whole video could go deeper)

Before scripting, check that a topic has a real-physics spine. If it doesn't, frame it explicitly as a model.

---

## 2. Writing the script

**Length targets.** The script needs about **4,000–4,600 words for a 29–32 minute video**.

- Measured on video 1, the finished video (cards and title included) runs at about **142 words per minute**, or **13.3 characters per second**.
- For a 15–20 minute video, write about 2,300–2,900 words. Video 3 was 2,801 words and came out at 19:03.
- Say the real estimate to Gio. Don't pitch a length the word count can't reach.

**Structure.**

- The structure is: a cold open (no card), then the title card, then 10–15 chapters.
- Every chapter has three parts:
  - a **Roman numeral**;
  - a **2–3 word title** ("The Cat", "The Branches", "Can We Test It?");
  - a **card line**: a 3–7 word lowercase hook ("the question physics dodged").
- Chapters run about 250–420 words each.
- **One paragraph is one timeline scene**, which the animation splits into 2–4 shots.
  - Each paragraph is 2–6 sentences, roughly 25–70 words.
  - Never write a paragraph longer than about 80 words, because the scene would sit too long.

**Voice and tone.**

- Speak in the second person and conversationally: "Here's the thing." "Now — this is where most videos get it wrong." "Think about what that means."
- Mix short punchy sentences with fragments: "Two clumps. Exactly like particles."
- Use British/Australian spelling (maths, metres, sceptical, defence, optimisation), because the scripts already do.
- No hype words, no "mind-blowing", no clickbait inside the script. The confidence comes from specifics.
- Name real people, years and places. Use real numbers ("ten septillion years", "36%", "sixteen micrograms").
- Use a `[pause]` audio tag sparingly, at most about one per chapter, at the start of a paragraph before a big beat.

**Facts.**

- Search the web for every claim and keep a Sources list. Never invent a quote.
- **Gio's rule: every fact and quote must be "1000% accurate".** Before generating the voice, re-check each line that presents itself as someone's words ("as he put it", "he said", a quoted phrase, an on-screen quote) against the source's exact text. Either match it word for word or drop the attribution and paraphrase plainly. Video 4 missed one: "literally astronomical, as he put it" stands for Vazza's "(literally) astronomically large". That's close, but it isn't his wording. For a quote in another language, translate it directly from the original (video 5 translated Einstein's 1955 Besso letter from the German).
- If a famous line is a misquote, say so in the script. That has worked well ("That exact line doesn't appear in Google's post.").
- Paraphrase sources. Never paste their sentences in.
- Cut anything that dates the video (see Non-negotiables).

**Pronunciation.** Some names get misread by the voice model. In the text sent to ElevenLabs, replace each one with IPA in slashes. The doc keeps the normal spelling. Examples already used:

- DeWitt `/dəˈwɪt/`
- Hartmut Neven `/ˈhɑːrtmuːt ˈneɪvən/`
- Deutsch `/dɔɪtʃ/`
- Vadim Zeland's `/vɑˈdim zɛˈlɑndz/`
- Diósi `/ˈdiːoʊʃi/`
- ETH `/ˌiː tiː ˈeɪtʃ/`
- Mariotte `/ˌmæriˈɒt/`
- Bonnet `/bɒˈneɪ/`
- Gödel `/ˈɡɜːrdəl/`, Besso `/ˈbɛsoʊ/`, Minkowski `/mɪŋˈkɒfski/`, Connes `/kɒn/`, Wootters `/ˈwʊtərz/`, Sejnowski `/seɪˈnaʊski/`, JILA `/ˈdʒaɪlə/` (video 5)

**Deliver the script as a Doc artifact** with these sections, and paste its URL:

- **Overview:** the true word count, the minutes, the ElevenLabs credit cost and the format.
- **Chapter table:** #, chapter and card line.
- **Script:** the cold open, then `### I. Title` headings, each followed by an italic `Card: …` line and its paragraphs.
- **Sources:** one bullet per claim group, each with a link.

Gio reads and approves the doc before any narration is generated, unless he has said to go ahead without him (videos 4 and 5). When he asks for more length, add whole chapters. Don't pad the existing ones.

Keep a machine copy of the script too, for example a `*_script.py` that writes JSON shaped like `{chapters:[{id,title,card,paras:[…]}]}` and one `p_<id>.txt` per chapter, which is the exact TTS text with the IPA.

---

## 3. Voice (ElevenLabs)

- **Voice.** Find it with `creative_list_voices` (search "Declan Sage", `languages:["en"]`). The id has been `kqVT88a5QfII1HNAEPTJ`, but always confirm it from the list, because Gio switches between ElevenLabs accounts.
- **Model and takes.** Use `eleven_v4` with `generations_count: 1`. Gio doesn't want takes to choose between.
- **Flow.** Call `creative_create_flow` first, then make **one `creative_generate_speech` call per chapter** on that flow. The calls can be fired in parallel.
- **Never repeat a generation call to retry**, because each call charges again.
- **Cost.** About **1 credit per character** (23,455 characters cost 23,455 credits). Check `account_get_usage` first and tell Gio the cost.
- **Getting the audio (normal route).** `creative_get_generations` takes up to 4 generation ids per call and returns a signed `full_res_url` for each take. Download each chapter with `curl` and keep **one file per chapter**; nothing needs joining.
  - Inside a shell loop, call `ffmpeg -nostdin`, or ffmpeg swallows the loop's input and chapters get skipped.
  - Convert each chapter to 48 kHz mono for the mix and 16 kHz mono for alignment.
- **Match the levels.** Separate takes differ by up to about 1 dB. Scale every chapter to the same speech loudness before mixing.
- **If the shell cannot reach ElevenLabs.** Join the chapters in `creative_execute_sandbox`:
  1. Pass each generation as an input.
  2. Decode it to 48 kHz mono.
  3. Concatenate the chapters in video order with **2.0 s of silence** between them.
  4. Export an MP3 at 320 kbps.
  5. Also write and print a JSON of each chapter's start time and duration. You need it to split the file again later.

  If an input "has no finished file", the generation is still running. Wait, then run the sandbox again. Do not regenerate. Then ask Gio to download the joined MP3 from the flow and drag it into the chat.

---

## 4. Alignment and timeline

- **Prepare the audio.** With one file per chapter, align each file on its own. With one joined file, resample it to 48 kHz and split it into chapters by looking for the 2 s silences near the expected starts from the sandbox JSON.
- **Align the words.** Use pocketsphinx forced alignment per chapter, which gives the start and end of every word.
  - Keep a pronunciation dictionary (`PRON`) for words the aligner doesn't know: names, coinages and the IPA'd names.
  - Map awkward tokens like "2am" or "2000s" in a `SUB` table.
- **Build the timeline.** The timeline is a list of items `{id, kind: scene|card|title, t0, dur, words (times relative to t0), trans: zoom|drift}`. These rules are tuned. Keep them:
  - The cold-open narration starts at 0.5 s.
  - The **title card** follows 0.6 s after the cold open ends and lasts **4.4 s**.
  - Each chapter starts with a **card**: **3.6 s** (the first card is 3.2 s), placed 0.7 s after the previous chapter's last word. The narration starts 0.2 s after the card ends.
  - Each **scene starts 0.3 s before its paragraph's first word.**
  - The video ends 2.4 s after the last word.
- **Word cues.** Neon 2 scenes key every action to the narration through `seq` cue words (section 5, "The sequencer"). `MISSN` (cue words not found) and `NEGK` (cue words that resolve before their shot starts) must both be empty before rendering; `kit/neon/negk.py` prints them.

---

## 5A. Visual style: Painted Pixel (the locked look, 26 Nov 2026)

The full playbook, the prompt formula, the engine and the eight approved stills are in the kit at `kit/build/pixel/` (GitHub `giovcristiano/video-assets`, branch `reality-bending-channel`, folder `reality-bending/kit/build/pixel/`). Read `PAINTED_PIXEL.md` there first and copy the engine; rebuild from this section only if the kit is gone. The reference file is `two-minute-styles/PaintedPixel_LOCKED_reference_70s_MASTER_1440p.mp4` on the `reality-bending-masters` branch (70 s, Video 1 from 1:14 to 2:24).

### How it was locked

- He attached the Sleep Sci-Fi channel's skill and asked for a minute "like this, pixelated".
- Painted stills with only twinkling stars and breathing glows: "can you try as ACTUAL animations not just like that".
- Events inside the picture plus a slow camera scroll: "its perfect but the moving isnt good i mean ANIMATED effects like the wheel spinning the notifications, those are good, the actual SCREEN/video moving no."
- Camera locked: "that's it, that's the style", with a close-up of the cinema screen, where a flat code-drawn figure and house sat on the painting: "Look here be careful".

### The rules

1. **One painted still per scene.** ElevenLabs `gpt-image-2.5-sunburst`, `generations_count: 1`, about 190 credits each, 1280x720, box-resized to 640x360. Fixed prompt: "Painted 16-bit pixel art scene, detailed hand-placed pixels, rich dithered shading, limited deep night palette of indigo, violet and teal with warm amber light, in the style of a classic 1990s adventure game background. Scene: ... Composition: wide 16:9, ... Light: dark overall, ... No text, no letters, no logos, no watermark, no border, no UI, no blur, no photorealism." Only the Scene, Composition and Light clauses change. A person is a small lone figure seen from behind. Ask for things that can be animated with light later (lamps, windows, a screen, a beam, glowing rails, water, stars, smoke, round reels, a radio dial).
2. **The camera never moves.** No pan, zoom, scroll or push. The whole painting fills the frame, scaled exactly x4 with nearest neighbour to 2560x1440.
3. **Every scene has events, not only atmosphere.** Twinkle and breathing glows are the floor. On top, two or three things happen on the narrator's words. From the reference: books lift off shelves and one flies out; a wisp of light travels each path at the fork; a message bubble types and flies out of the window, a second one fades and the phone dims; pulses run along the threads of a cosmic web; projector reels turn and speed up, the screen flickers and scratches, dust drifts in the beam; lights run down railway rails and sparks fall on one; rings go out from a radio and a star answers; a light travels up a rail to a house and its windows flare. Plan the events before painting: a scene with nothing that can happen in it is the wrong scene.
4. **What an event may be made of.** Light (glows, orbs, wisps, sparks, rings, beams, flicker); the painting's own pixels moved (a round region rotated, rows shifted, a colour mask brightened); and tiny interface-like objects that are flat by nature (a message bubble with three dots, a book as a small block). Never a figure, building, vehicle or object drawn in flat code shapes on top of the painting: it reads as a cheap sticker. A second figure or object is painted into the still, or painted separately on a plain dark background and cut out. A person walking away is a wisp of light.
5. **Stepped time.** Effects update 15 times a second inside a 30 fps video.
6. **Scene changes** are an 8x8 Bayer dither dissolve of 1.4 s; the video dithers in from black over 1.2 s and out over 1.6 s.
7. **Pace.** About one scene every 9 s (8 scenes in 70 s); up to about 15 s when a scene has three or more timed events; never under 4 s.
8. **No text on the pictures.** No captions or labels.

### Engine (in `kit/build/pixel/`)

`pixel_ref.html` is one plain-canvas page: `stars` and `twinkle`, `glow`, `orb`, `ripple` (keep its strength at 0.5 to 0.6), `rot` (rotate a round painted region), `rect`, `px`, `shoot`, `walkers` (pulses along bright threads), `lerpP` (a point along a hand-placed path), colour masks, the Bayer dissolve. Each scene has an `FX` function for atmosphere and an `FX2` function for events, keyed to word cues from the narration timeline. `pxshot.py still` draws check frames, `render.sh` renders two halves in parallel and joins them, `prep.py` makes the 640x360 stills. The folder serves its own files, so it runs from wherever it is cloned.

### Cost and time

- The 70 s reference cost 1,523 credits (8 stills); narration and music were reused. It renders in about 2 minutes on two cores.
- A 20-minute video at this pace needs about 137 stills, about 26,100 credits, plus about 16,000 for new narration. A remake of an existing video reuses its narration.

### Not built yet

- Title and chapter cards are banned (26 Nov 2026), so they will never be built.
- Painted character sprites that walk; wisps of light are the approved stand-in.
- Thumbnails, profile picture and banner are still the Neon 2 set. He has said not to make thumbnails unless asked.

---

## 5B. Making a new Painted Pixel video (the pipeline used for videos 6–8)

Everything is in `kit/build/pixel/newvideo/` (tools in `lib/`, helper briefs in `briefs/`, one folder per video as a worked example) and `kit/build/pixel/fullvideo/` (the render engine shared with the remakes). Render on the rented machine, not the Mac.

1. **Script** (section 2) as `vN_script.py`, writing `vN_script.json` and one `p_<id>.txt` per chapter. Three scripts can be written in parallel by helpers, each told to web-check every claim and keep `sources.md`. Read every chapter yourself before paying for voice; soften anything about suicide or self-harm to plain facts with no method or note content.
2. **Voice** (section 3): one flow per video, one `creative_generate_speech` per chapter, Declan Sage, `eleven_v4`, one take. Download each take and keep it.
3. **Align**: `lib/align.py vN` (pocketsphinx; years, decades and possessives are handled automatically; put names in `pron.json` as `{"ipa": {"/.../": "Name"}, "pron": {"word": "ARPABET"}, "num": {"cft": "c f t"}}`). It must print `OOV: []` before `--run`.
4. **Timeline and audio**: `lib/build_tl.py vN` writes `layout.json` and `kit/build/vN/vN_tl.js` (title and card slots stay in the timeline: they become the next painted scene and keep their sound effect). `lib/audio.py vN` synthesises the per-chapter music with the whole bed at x0.5, then `lib/loudnorm.sh vN`. Target: voice about 19 dB over the bed (V6 18.6, V7 19.1, V8 19.0) and -14 LUFS.
5. **Scenes**: `lib/seg2.py vN_tl.js PLANDIR` cuts about 9 s scenes on sentence ends (V6 107, V7 102, V8 120).
6. **Scene sheets** (`briefs/SHEET_BRIEF_NEW.md`): one helper per video. Give each video its own visual world and a list of settings already used by earlier videos. The worlds so far: V6 mountains and ancient forest, V7 a farm countryside at night, V8 outer space. Earlier videos used coasts, canals, lighthouses, clocks, trains, snow globes, arcades, glaciers, observatories and libraries.
7. **Paint**: `fullvideo/prep_paint.py PLANDIR` makes four paint jobs; two helpers per video (`briefs/PAINT_BRIEF_NEW.md`), one call per still, never a retry. Then `fullvideo/grid.py FULLDIR`, contact sheets, and look at every still: lettering, faces toward the camera, extra moons on Earth skies (alien skies may have several), anything off-brief. Swap in another painting from the same video before paying for a repaint.
8. **Event specs**: `fullvideo/prep_inputs.py PLANDIR FULLDIR TOTAL`, then two helpers per video (`briefs/SPEC_BRIEF_NEW.md`). Never `rotate` a black hole (a dark disc shows nothing).
9. **Build and render** on the machine: `tools/build_gen.py vNplan vNfull vN/vN_tl.js TOTAL` (must print `errors 0`; accented cue words such as Schrödinger can fail to match), `crashcheck.py`, then `renderN.sh full FRAMES new/vN/final.wav outVN 64 PAR` in tmux.
10. **Cost** for the three new videos: narration 49,638 credits; 293 paintings at 190 = 55,670 credits.

---

## 5. Visual style: Neon 2 (retired for new videos on 26 Nov 2026; kept as history and for the five existing files)

**Neon 2 replaced Cosmic Geometry on 22–23 Nov 2026.** Gio tested ten styles, picked the neon look ("make all 4 videos like #1"), then asked for "WAY more effort in the animations… it can't just be repetitiveness or mass templates for youtube monetisation". Cosmic Geometry (thin gold and ice-blue lines on a nebula) is retired. Never make a new video in it, and treat old Cosmic files as history only.

The code is in the kit at `kit/build/neon/` (see "Engine files" below). Copy it. Don't rebuild it from this description unless the kit is gone.

### The look

- **Canvas.** The logical canvas is 1920×1080 at 30 fps; draw everything in those coordinates. The master render scales it 1.3333× to 2560×1440. Every frame is a pure function of time, so chunks render in parallel.
- **Ground.** Pure black (`#000`) with a sparse starfield: 260 stars, slow sideways drift, gentle twinkle. No nebula, no grid backgrounds.
- **Lines.** Neon tubes, not hairlines. `nl(c, pts, colour, w, a)` draws a glowing line through the thumbnail engine's `glT`. Typical widths are 3–6 on the 1920 canvas: 5–6 for heroes, 3–4 for structure, 2 for faint detail. Everything draws with additive (`lighter`) blending and round caps and joins.
- **Post.** A bloom pass (a quarter-resolution copy blurred 16 px, added at 0.36), then a vignette darkening the edges to 55%. The first 0.5 s fades in from black; the last 0.6 s fades out.
- **Palette** (`NP` in `neon.js`; RGB strings):

| Name | RGB | Use |
|---|---|---|
| `NP.a` cyan | 40,210,255 | main structure, the world |
| `NP.b` magenta | 255,50,170 | pendulums, emotion, the "other" |
| `NP.c` gold | 255,196,70 | highlights, the right answer, chosen paths |
| `NP.d` violet | 160,80,255 | dreams, the unknown, alternate versions |
| `NP.e` blue | 60,110,255 | dim structure, floors, ghost paths |
| `NP.you` | 255,196,70 | the viewer's figure (always this colour) |
| `NRED` | 255,55,70 | wrong, danger, error; use sparingly |
| `WHT` | 255,255,255 | sparks, cores |

- **Glow dots.** `G(c, x, y, r, col(colour), a)` is a sprite-based radial glow, cheap enough for thousands a frame.
- **Text.** Inter only (bundled in `kit/fonts/Inter-Black.otf`).
  - `call(c, [[TEXT, WT]], x, y, size, a)` draws white Inter Black caps; `[[TEXT, ...AC]]` draws gold `#FFC433` with a warm glow. Use it for titles and chapter cards.
  - `note(c, 'LABEL', x, y, {size, k, u})` types a small label letter by letter (`k`: `'s'` pale, `'g'` gold, `'r'` red, `'w'` white, `'c'` cyan, `'p'` pink). It can draw a leader line from a point. `lab(c, text, x, y, size, a, k)` is the static version.
  - Labels stay 1–3 words: a name, year, number or term the narration just said. Never a sentence. Never burned-in subtitles.
- **Chapter card layout** (shared by every video; the device behind it changes per video): the card device and the gold Roman numeral (84 px) around y 430–440; the chapter title in white Inter Black caps at y 770 (118 px, or 92 px if the title is over 22 characters), fading in at 0.55 s; the card line typed on at y 862 (52 px) from 1.0 s; faint guide lines sweep out to both sides.
- **Title card:** the video title in white and gold Inter Black (about 110 / 180 px) with "(NO, SERIOUSLY)" at 60 px under it, over that video's own title image (section 5 table).

### Characters: the rig

Neon 2's biggest change: scenes are acted out by a rigged stick figure, not just icons.

- `rig(c, x, footY, height, pose, colour, {a, glow, wire, hide})` draws a jointed figure with a glowing body. `wire: 1` draws an outline-only "ghost". `hide: ['aR']` drops a limb (a phantom limb, an arm behind a mirror).
- **Poses** live in `PZ`: `stand`, `standS`, `cheer`, `shock`, `point`, `think`, `sitS`, `pushS`, `reachS`/`reach`, `crouchS`, `lookUpS`, `kneelS`, `writeS`, `slump`, `shrug`, `wave`. Override any joint inline: `{ ...PZ.standS, fac: -1, sr: 2.6, er: .3, tor: .2, hd: .1 }`. `fac` is facing (±1), `sr/er/sl/el` are the right and left shoulder and elbow angles, `tor` is torso lean, `hd` is head tilt.
- **Motion.** `walkP(phase)` and `runP(phase)` give gait cycles (phase is about `t * 3.4` for a walk and `t * 7` for a run). Blend poses with `mixV(poseA, poseB, u)` or keyframe them with `kf(t, [[t0, poseA], [t1, poseB, EZ.back]])`. Never cut from one pose to another.
- "You" is always `NP.you` gold. Other people get magenta, violet or cyan.
- `headT(c, cx, cy, s, col, w, a)` is a profile head outline. Its neck runs downward, so place it so the neck leaves the bottom edge on purpose, or keep the whole head inside 180–900.

### Motion toolkit (`n2.js`)

- Easing `EZ.o / io / i / lin / s / back / el`; `uu(t, t0, d, ease)` gives eased 0→1 progress; `bump(t, t0, d)` gives a 0→1→0 pulse; `kf(t, keys)` gives keyframes for numbers, points or poses.
- **Draw-on.** `don(c, path, u, colour, w, a)` draws a path progressively, with a spark at the head. `comet(c, path, u, len, colour)` draws a moving streak. `morphP(A, B, u)` morphs one outline into another. `ptAt(path, u)` returns `[x, y, angle]`; use `.slice(0, 2)` before spreading it into a position.
- **Particles.** `flowP(c, path, T, n, colour, speed, r)` sends particles along a path (energy flows, rivers). `emit(c, T, {…})` is an emitter with gravity, spread and bursts. `shock(c, t, t0, x, y, colour, r)` is an expanding ring at a beat. `G` dots twinkle with `Math.sin(T * k)`.
- **3D.** `cam3(pos, target, F)` and `orbit(target, yaw, pitch, dist, F)` set up a camera, with fog. Draw with `nl3`, `box3`, `grid3`, `fill3`, `circ3` and `sphere3`. `bb3(C, [x, y, z])` projects a point to the screen with a scale, for billboarding 2D devices into 3D. `sph2(c, x, y, r, T, colour)` is a ready-made rotating wire globe. Use at least one real camera move (orbit, dolly, fly-through) per chapter.

### The sequencer: one paragraph, several shots

Every paragraph (one timeline scene) is a `seq`:

```js
seq('c5_2', [
  [null, (c, t, T, K) => { … }, ['directly', 'push', 'grind'], .03],          // starts with the paragraph
  [['it', 1], (c, t, T, K) => { … }, ['front', 'exhausting', 'back'], .03, { fade: .5 }],  // starts at the 2nd "it"
]);
```

- Each entry is `[cue, fn, cueWords, push, opts]`. `cue` is `null` (the paragraph start), `'word'` (its first occurrence in the paragraph), `['word', n]` (the n-th, from 0) or a number of seconds.
- `fn(c, t, T, K)`: `t` is local time since the shot began, `T` is global time, and `K[i]` is the local time of `cueWords[i]`. Key every action to the words: `uu(t, K[1] - .4, .5)` starts a move 0.4 s before the word lands.
- `push` is the slow push-in over the shot (0.03–0.06). Every cut gets a 5% punch-in that settles within about 0.3 s; `{ fade: s }` replaces it with a crossfade.
- **Word tokens** are lowercased, accents removed, apostrophes kept, hyphens and quotes removed ("cut-off" → `cutoff`, "doom-scroll" → `doomscroll`, "seven-day" → `sevenday`, "else's" stays `else's`).
- `MISSN` collects cue words that weren't found; `NEGK` collects cue words that resolve **before** their shot starts (the word also occurs earlier in the paragraph, so use `['word', 1]`). Both must be empty before any render: run `python3 neon/negk.py PAGE`.
- Chapter cards and the title are pushed straight onto `SH`: `for (const it of LTL.items) if (it.kind === 'card') SH.push({ t0: it.t0, fn: cardVx(it), push: .04, id: it.id })`.

### The effort bar (this is what Gio asked for)

- **Density.** About one new shot every 5–8 seconds. Video 3 has 224 shots in 19 minutes, video 2 has 281 in 31.5 and video 1 has about 245 in 31.7. Split every paragraph into 2–4 shots keyed to its words.
- **Act out the sentence.** Each shot shows what the narrator is saying right then, with a rigged figure or a purpose-built device doing it: pushing the world, sitting on a couch waiting, catching a speech bubble, a train leaving without them. An icon with a label is not a shot.
- **No templates.** Never reuse a composition. The same device may come back in a chapter, but never in two shots in a row, and never with the same layout. `lint_neon.py` must report zero consecutive shots with identical device sets.
- **One world per video.** Each video gets its own visual universe, chapter card and title image, so no two videos look like a template:

| Video | World | Card | Title image |
|---|---|---|---|
| V1 Bend Reality | perspective tracks of the space of variants, a library aisle (`aisle3`), arched mirrors, pendulums, a river of variants | `cardV1`: an arched mirror holding a faint figure and the numeral | tracks bending while "you" crosses to a lit one |
| V2 Every Version | branching world-lines (`wtGen`/`wtDraw`), bubble universes (`bubWorld`), a 3D double slit (`slit3`), a double pendulum | `cardV2`: a world-line splitting at a node | one "you" branching into many |
| V3 Hallucinating | the eye and nerves (`eyeN`, `nerve`, `pulseTrain`), a skull-sealed brain (`brainN`), street scenes | `cardV3`: an eye that opens, then blinks | an eye that paints the room it is looking at |
| V4 Simulation | a voxel render engine: pixels, voxel text, screens inside screens, a render HUD | `cardV4`: voxel numeral | a world being rendered under the words |
| V5 Time | spacetime: light cones, the 3D block with "now" slices and a gold worldline (`tmBlock`), clocks that disagree (`tmClock`), the Andromeda now-lines (`tmAndro`), film reels, a Gödel universe of tipping light cones (`tmGodel`), entropy particles (`tmParts`) | `cardV5`: a light cone with the numeral above it and "now" slices sweeping through | the block orbiting under the words, a gold life threading it |

- **Every chapter gets its own motif** inside that world (V1: a mistakes counter for "Where People Get It Wrong", a seven-tool ribbon for "One Problem", a day strip for "Seven Days").
- **Never open on a blank screen.** Draw a shot's main structure within about 0.3 s, even if its highlights wait for a later word.
- **Always alive.** Something drifts, breathes or orbits in every frame. Nothing pops, snaps or teleports: positions and poses are interpolated, and things draw on or fade in.

### Layout rules learned the hard way

- Text stays inside x 260–1660, y 180–900. Labels never sit on top of a figure or device; move the label, not the art.
- Perspective tracks are **straight lines** to a vanishing point (`trackField`, `trackX`). The first version bowed into domes and looked broken.
- Wide glowing bars look cheap. Use `barR` (a filled bar with a thin outline) for meters and bars.
- Keep figures well inside thought bubbles and frames; a clipped head or hand reads as a mistake.
- Function names are global across script files, and a later file silently replaces an earlier one (`rockN` in a video file broke a shared device). Give new devices names that are unique in the whole page; `grep -l "function NAME("` before adding one.
- To share a device between videos, copy the **whole** multi-line function into `ndev4.js` (never a `const`). Copying only its first line broke the file once.
- `ptAt` returns an angle as a third value. Spreading it into `G(c, ...p, r)` made giant glows; use `.slice(0, 2)`.

### Engine files (`kit/build/neon/`)

- `neon.js`: style table (Neon is `STYLES.neon`), palette, `nl`, `box`, `call`, word lookup (`wg`), background, bloom and vignette post, frame entry `frameNeon(f, q)`.
- `ndev.js`, `ndev2.js`, `ndev3.js`: about 150 drawn devices (doors, pages, gears, atoms, clouds, film strips, locks, flasks, crowds, galaxies, eyes, beds, windows, trees, 3D hallways and more).
- `ndev4.js`: devices shared across videos 1–4 (eye, skull, nerve, brain, thought bubble, phone, coin, book, world-line tree, bubble world, desk scene, crown, hourglass, magnet, battery, bump grid, `barR` and more).
- `n2.js`: Neon 2 engine (easing, keyframes, draw-on, morph, particles, 3D camera, rig and poses, `seq`, crossfades, device lint hooks, `MISSN`/`NEGK`).
- Per video: `v1x_0–3.js` (V1), `v2x_0–3.js` (V2), `v3x_0–3.js` (V3), `v4x_0–4.js` (V4), `v5x_0–3.js` (V5). Each `_0` file holds that video's own devices, card and title (V5's `_1` to `_3` add a few more devices at their tops).
- Pages: `v1x.html`, `mw2.html` (V2), `hl2.html` (V3), `sim2.html` (V4), `v5x.html` (V5). Each loads the shared helpers from `../mw/`, its timeline (`../web/long_tl.js`, `../mw/mw_tl.js`, `../hl/hl_tl.js`, `../sim/sim_tl.js`, `../v5/v5_tl.js`), then the engine, then its own files.
- Tools in `kit/neon/`: `sheet_neon.py` (contact sheets), `still.py` (full-size stills), `lint_neon.py` (devices per shot, repeats, errors), `negk.py` (cue checks), `render_neon.py`, `run_master.sh` and `finalize2.sh` (section 7).

---

## 6. Sound

**Music.** Everything is synthesised in Python with numpy and scipy. There is no stock music.

- **Per-chapter bed.** Each section (the cold open, the title and each chapter) gets its own:
  - a 4-chord progression of soft detuned-saw pad chords;
  - low-passed at 900–1300 Hz;
  - about 7.2 s per chord, with a slow attack;
  - in a different key and mood per chapter.
- **Beds overlap** with 2.5 s crossfades.
- **One signature texture per chapter**, very quiet. Examples: a slow 55 Hz pulse for tension, a soft tick-tock, reversed swells, broken rhodes chords, flowing plucks, marimba steps, a high shimmer, projector flutter.
- **Bells.** FM bells from the chapter's scale, one roughly every 1.4 s, but on a separate bus:
  - gain about 0.0225;
  - low-passed at 3.2 kHz;
  - about 72% reverb, so they sit far behind the voice.

  Gio said they were too loud and too close at the original level. Never raise them.
- **The final chapter** resolves to a major chord with a soft rising chime just before the end.

**Sound effects.** All of them are soft, with 30% reverb.

- **Card:** a rising noise sweep 0.75 s before the card, a low thud (about 50 Hz) at the cut and a three-note chime (A5–D6–E6) at gain 0.16, low-passed at 3.5 kHz.
- **Title:** a thud plus a sweep.
- **New paragraph:** a very soft air whoosh at gain 0.12. No other sound effects.

**Mix.**

- High-pass the voice at 70 Hz.
- Duck the music by about 45% under the voice, with a smoothed envelope.
- High-pass the music at 40 Hz.
- **The bed is at half level (Gio, 26 Nov 2026: "make the music 50% quieter").** Multiply the whole non-voice bus (pads, textures, bells, sound effects) by 0.5 (-6 dB) relative to the gains listed above before the mix. The voice should measure **about 19 dB over the bed while he speaks** (it was 13 dB before). Measure only the frames where he is speaking.
- Process the mix in blocks of about 60 s so it stays within memory.
- Run loudnorm in **two passes to −14 LUFS integrated and −1.5 dBTP.**

**Remixing the five existing videos at half music.** Their music was synthesised and only the finished mixes survive (V1 and V5 as FLAC in `audio/` on the masters branch, V2 to V4 inside their masters). Separate each mix into voice and bed with Demucs (`python3 -m demucs --two-stems=vocals -n htdemucs`, in blocks of a few minutes), then rebuild it as `voice + 0.5 x bed`, high-pass 70 Hz on the voice, and two-pass loudnorm to -14 LUFS / -1.5 dBTP. Check the voice-over-bed figure (about 19 dB) on speaking frames and listen to a minute before rendering. Keep the new mix next to the old one; never overwrite the original.

---

## 7. Rendering

**Pipeline.** Headless Chrome via Playwright opens the video's page. `frameNeon(f, q)` draws frame `f` and returns a JPEG, whose bytes are piped into `ffmpeg -f image2pipe` → libx264.

- **Chunks.** `kit/neon/render_neon.py <chunk indexes>` renders 1,800 frames (60 s) per chunk into `LR_DIR/chunk_XXX.tmp.mp4`, renamed to `chunk_XXX.mp4` only when ffmpeg exits 0. It restarts the browser every 600 frames and allows 8 restarts. Settings come from the environment: `LR_PAGE` (page path relative to `build/neon/`), `LR_LAYOUT` (the video's `layout_*.json`, for the total length), `LR_DIR`, `LR_SCALE`, `LR_Q`, `LR_CRF`, `LR_PRESET`.
- **`kit/neon/run_master.sh PAGE LAYOUT DIR N`** starts two workers (even chunks and odd chunks) with the 1440p master settings. It is resumable: finished chunks are skipped, so relaunching it after a crash just carries on. The chunk count is `ceil(total × 30 / 1800)`: video 3 (19:03) and video 4 (19:54) are 20 chunks; videos 1 and 2 (31:40, 31:30) are 32; video 5 (17:40) is 18.
- **Launch it detached:** `setsid nohup ./run_master.sh … > /dev/null 2>&1 < /dev/null &`. On 23 Nov 2026 a plain `nohup` render died when Gio's message interrupted the turn.
- **Freeze the page before a long render.** Copy the page and every script it loads into its own folder (V4 rendered from `build/neon_v4r/`, V3 from `build/neon_v3r/`), so edits to shared files for the next video can't change frames halfway through this one.
- **The container can reboot** (it did at about 00:26 and again at about 01:10 on 23 Nov 2026, killing the V4 render twice). After any gap, check `uptime`, the chunk files' times and `ps aux | grep render_neon`. If nothing is running, delete only the stale `chunk_XXX.tmp.mp4` files, by name, and relaunch `run_master.sh`.
- **Keep the session working while a render runs.** Background processes are stopped a few minutes after a reply ends, so finish other work (the next video's code, research, the skill) in the same turn and check on the render between steps.

**Upload master (1440p).** At this size, YouTube serves the better VP9 encode.

- `LR_SCALE=1.3333` (2560×1440), `LR_Q=1.0`, **`LR_CRF=10`**, `LR_PRESET=medium`, `-profile:v high -bf 2 -g 15 -flags +cgop`, converted to bt709 with `scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709`.
- **Speed.** About 4.0–4.6 fps per worker with nothing else running, so 2 workers manage about 8–9 fps. A 20-minute video takes about 70–80 minutes, a 31-minute one about 2 hours. Speed drops to about 3.4 fps per worker while contact sheets, alignment or the audio synth run beside it. Keep heavy work for between renders.
- **Size.** Neon frames are busier than Cosmic ones, so masters are bigger: video 4's master came to 2.40 GB (2,395,488,431 bytes), so it went to GitHub in two parts.
- **Disk.** The workspace has about 43 GB. A finalize needs the chunks, the joined master and its split parts at once, so `finalize2.sh` now deletes the chunks (by the names in `files.txt`) as soon as the joined master's length checks out; set `KEEP_CHUNKS=1` to keep them. After a master is pushed, its copies in `.git/lfs/objects` can go too (Gio approved deleting local copies of anything already safe on GitHub). Never `rm` with a glob; name the files.
- **Queue.** `kit/neon/queue.sh` renders and finalizes the remaining masters one after another (V3, V2, V1, then V5 once `build/neon_v5r/READY` exists). Anything left running is stopped a few minutes after a turn ends, so keep the turn alive (or relaunch the queue: every stage is resumable).

**`kit/neon/finalize2.sh CHUNKDIR AUDIO OUTBASE`** (disk-lean, one pass):

1. Concatenates the chunks (`-c copy`) and muxes the final `-14 LUFS` WAV as AAC 384k at 48 kHz, with a 1.5 s audio fade-out, `+faststart` and bt709 tags, straight into `OUTBASE_MASTER_1440p.mp4`.
2. Checks that the master's duration matches the chunks within 0.2 s, and prints its resolution and codec.
3. Makes the 1080p copy from the master (lanczos, CRF 18 veryfast, AAC 192k).
4. Prints and saves the master's sha256.
5. If the master is over 2 GB (GitHub's limit), splits it into ~1.9 GB `.partNofM` pieces, checks that the joined parts hash the same, and removes the joined file.

Delete a video's chunks (by name, after asking Gio once per session) only after its master checks out.

**Disk.** The work disk has a quota of about 43 GB, even though `df` shows a much bigger device; look at the "Avail" column. A master needs about 3× its size free while it's built (chunks, master, parts), plus one more copy for Git LFS on commit. On 23 Nov 2026 it ran down to 2.6 GB. Deleting anything that isn't obviously temporary is blocked by the safety check until Gio approves, so list exactly what you want to delete (already-pushed copies, finished chunks, `music*.npy`, `mix*.wav`) and ask him once.

**Gio's rule:** never compress the master to make it smaller. If it's too big for the chat, it goes to GitHub as parts (section 9).

---

## 8. QA before every delivery

1. **Cues.** `python3 kit/neon/negk.py PAGE` must print `NEGK []` and `MISSN []`.
2. **Contact sheets for every chapter.** `PAGE=v1x.html TAG=v1c python3 kit/neon/sheet_neon.py T0 T1 .55` renders every shot in a time range at a point partway through it (0.55 = 55%), 16 to a sheet, labelled with shot number, time and length. Look at every sheet. Fix overlaps, clipped figures, labels sitting on art, sparse or empty shots, two shots in a row that look alike, and anything that reads as a template. Run the sheet again at another fraction (0.3, 0.8) for shots whose action is late.
3. **Full-size stills** of anything you fixed: `python3 kit/neon/still.py PAGE OUT.jpg t1 t2 …` (the output name must end in `.jpg`).
4. **Variety lint.** `python3 kit/neon/lint_neon.py PAGE` renders each shot once and prints errors, the most-used devices, consecutive shots with identical device sets (must be 0), and shots drawn only from primitives. Every video so far passed with 0 errors and 0 repeats (V3: 224 shots; V2: 281).
5. **Cards and title.** Check every chapter card: unique card line, title fits (titles over 22 characters drop from 118 to 92 px), nothing overlaps the card device.
6. **Text.** Inside x 260–1660, y 180–900. No narration sentence on screen. Every label is a word the narrator says, and every fact on screen is checked against the script's sources.
7. **Audio.** The duration matches the narration. The voice sits about 13 dB over the bed while he speaks. The mix is at −14 LUFS. The bells are inaudible unless you listen for them.
8. **Files.** ffprobe the master: 2560×1440, 30 fps, duration, bt709 tags. The sha256 of the joined parts matches the one printed by `finalize2.sh`.
9. **Sync.** Cross-correlate each chapter's voice take with the final mix at its timeline position (video 4 measured 0 ms off in all 15 chapters).
10. **Names.** Check the aligned length of every IPA'd name. 0.3–1.2 s is normal; several seconds means the voice spelled out the IPA.

---

## 9. Deliverables

- **The MP4**, sent with SendUserFile. Name it after the title, for example `Every_Version_of_You_Already_Exists_No_Seriously.mp4`.
- **The 1440p upload master**, if asked: uncompressed per the rule above.
- **Every finished video goes on GitHub with a direct download URL** (Gio's standing rule): the 1440p master and the 1080p copy go in `video<N>/` on the `reality-bending-masters` branch, even when the file is small enough for the chat. Neon 2 files are named `<Title>_NEON_MASTER_1440p.mp4` (or `.mp4.part1of2` …) and `<Title>_NEON_1080p.mp4`, and replace the Cosmic files in that folder. The repo is private, so the links work only while Gio is signed in to GitHub; GitHub Releases are blocked (403) from this environment. Give him the direct link, `https://github.com/giovcristiano/video-assets/raw/reality-bending-masters/video<N>/<file>`, and also send the 1080p copy in the chat.
- **Where big files go.** A chat attachment is capped at 500 MB. Anything bigger goes to the GitHub repo, branch `reality-bending-masters` (Git LFS).
  - GitHub refuses a single file over 2 GB. A bigger master is stored as byte-exact parts made with `split`.
  - Give Gio the join line with the folder step included, because he runs it on a Mac: `cd ~/Desktop/<folder>` and then `cat *part1of2* *part2of2* > Name.mp4`. Tell him the exact byte size to expect.
  - A master under 2 GB goes up as one file. Prefer that when the length allows.
- **Ten thumbnails** per video (section 11).
- **An `.srt` caption file** built from the word alignment: no more than about 42 characters per line and 2 lines per caption, with captions breaking at sentence edges.
- **The script doc** with sources. Paste its URL.
- **A short note** with the runtime, the credits used and anything that changed.

---

## 10. Feedback Gio has already given (don't repeat these mistakes)

- "Not AI/slop-looking". Until 26 Nov 2026 that meant everything drawn in code; since then the approved exception is the painted pixel-art still of section 5A.
- 26 Nov 2026, the day the look changed. Rejected in order: Neon and Cosmic Flat with real photos added, an Aperture-style cut ("its just not good"), six styles copied from successful channels (maths animation, dark documentary, flat vector, procedural cinematic space, NASA photos, spacetime grid), 2-minute versions of four of them, a cinematic cut made of real photographs, and the Tycoon Media grammar. None was picked. Painted Pixel was.
- In Painted Pixel: a moving camera ("the actual SCREEN/video moving no"), atmosphere-only scenes ("ACTUAL animations"), and flat code-drawn figures or objects on a painting ("Look here be careful") were each sent back.
- No big words on screen taken from the narration. No text near the edges.
- Give every chapter card its own line.
- Keep animations moving, clean and varied. Don't reuse the same device again and again.
- Sound effects must not be loud or weird.
- The bells were too loud and too close to the voice. They are now quiet, low-passed and reverb-heavy.
- Video 1 at 1:00: a node "shifting to the third one" looked glitchy. Fixed with smooth position interpolation.
- Video 1 at 1:50: the play button was uneven. Fixed by centring the triangle in the circle.
- Lines that would go out of date were cut.
- Woo topics get the honest "a model, not physics" framing.
- Upload files must not be compressed.
- When adding length, add whole new chapters (video 1 went from about 20 to 31:40 that way).
- Thumbnails: he pointed at the Aperture channel and asked for that approach, and he wants 10 options per video to choose from. He said the first 30 "look so good" (section 11 lists them).
- He wants the whole method portable. Keep the kit and this skill current after every video.
- 22 Nov 2026: Cosmic Geometry's style was "ehh". From ten test styles he chose neon (#1) for all four videos.
- 22 Nov 2026: "pure MORE effort like WAY more effort in the animations… it can't just be repetitiveness or mass templates". That set the Neon 2 effort bar in section 5.
- 23 Nov 2026: he wants the skill and the kits to describe Neon 2 only, because he is moving the skill elsewhere.
- Channel branding: he named the channel "The Transurfer" and asked for 15 profile pictures to choose from (section 12). He locked profile picture #1 (Wave Rider) and banner #2 (Name On A Wave), and has a channel description (section 14).

---

## 11. Thumbnails

Gio picks a winner from **10 thumbnails per video**. The thumbnail grammar (black ground, heavy glow lines, gold for "you") already matches Neon 2, so it is unchanged. The style is based on the Aperture channel's approach. Take the approach only: never copy one of their thumbnails, their logo or a face. Thumbnails are deliberately louder than the videos themselves.

**The grammar.**

- **Ground.** Pure black with a faint starfield. No nebula and no vignette.
- **Subject.** One big, saturated, glowing subject that still reads on a 168 px wide tile. If two things compete, cut one.
- **Scale figure.** Often a small human silhouette, filled and glowing, gold for "you". A dark silhouette against a bright glow also works.
- **Text.** 2–4 words in Inter Black (weight 900), all caps, white, with exactly one word or phrase in gold `#FFC433`.
  - About 150–200 px tall on a 1920×1080 design, usually centred at the top with the baseline near y 235.
  - Use a left-stacked or split layout now and then for variety.
  - The words must add something the title doesn't say. Never repeat the title.
- **Colour.** Saturated accents: cyan 40,210,255; blue 60,110,255; magenta 255,50,170; violet 160,80,255; gold 255,196,70; orange 255,130,40.
- **Lines.** Heavy, 5–10 px with a wide glow, heavier than the lines in the videos. A soft bloom pass goes over the artwork before the text is drawn.
- **Drawn in code.** No generated images, no photos, no real people, no logos, no copyrighted characters.
- **Honest.** A thumbnail's claim must be true. In "SAME GREY" the two squares really are the same colour: they are painted after the bloom pass so the pixels match. Read the pixels back from the rendered file to confirm (both squares were 111,120,150).
- **Variety across the ten.** A different subject, layout and wording for each. Mix "you" images with physics images. One split comparison at most.

**How to make them.**

- The code is in the kit:
  - `build/mw/thumb.html` and `thumb.js`: the renderer and an earlier gold-serif set;
  - `thumb2.js` and `thumb3.js`: the black-ground sets;
  - `hl_dev.js`: shared outlines (hand, head, brain, dress).
- Each thumbnail is a spec `TH.<name> = { black: true, glows, art(c), post(c), text(c) }` on a 1920×1080 design space, rendered at 2× (3840×2160). `post` is optional and runs after the bloom.
- Scripts in `thumbs/`:
  - `test_thumbs.py` draws every spec and prints any error;
  - `render_thumbs.py <names>` renders each one with and without text;
  - `sheets.py` builds a 10-up sheet per video at phone size;
  - `export_final.py` writes the upload files.
- **Look at the phone-size sheet before sending anything.** If the words or the subject don't read there, fix them.
- **Export** 3840×2160 JPG under 2 MB each (step the quality down from 95 until it fits), plus a text-free copy of each.
- **Show Gio** all ten per video on one Design canvas, as a numbered grid per video, and give him the files. He picks. YouTube Studio's A/B test (the feature first called Test & Compare, desktop only) takes up to three thumbnails per video and names the winner by watch time, not clicks, so suggest he tests his top three.

### The approved reference set (20 Nov 2026)

Gio's reaction to the first 30 was "those look so good". **This set is the standard. Look at it before designing a new thumbnail.** He had not picked winners yet when this was written, so ask him which ones won before assuming.

Where to look:

- **Check sheets** (all ten per video on one image): `thumbnails/final/sheets/` in the repo and in the kit zip.
- **Upload files:** `thumbnails/final/4K/` in the repo, with text-free copies in `thumbnails/final/noText/`. The kit zip carries 1920×1080 copies in `thumbnails/final/web/`.
- **Review canvas:** https://claude.ai/artifact/5vF23snppkGKYR3Z2ne72h
- **The code for each one:** the spec named in the tables below, in `kit/build/mw/thumb2.js` (the first three of videos 1 and 2), `thumb3.js` (the rest of videos 1–3), `thumb4.js` (video 4) and `thumb5.js` (video 5). `thumb4.js` adds `pixFig` (any figure rebuilt from pixel squares, via `isPointInPath`), `pixT`, `rectT` and `bubbleT`.

Files are named `V1_BendReality_01_RealityBends.jpg`, `V2_EveryVersion_04_ThroughBoth.jpg`, `V3_Hallucinating_10_ItsAllInHere.jpg` and so on. In the tables, the gold word is in bold.

**Video 1, How You Can Bend Reality** (specs `ap_bend_1` to `ap_bend_10`)

| # | Text | What is drawn |
|---|---|---|
| 1 | REALITY **BENDS** | a gold figure standing in a well it presses into a cyan grid |
| 2 | CHOOSE YOUR **REALITY** | a dark figure at the base of nine coloured paths, one lit gold |
| 3 | IT FEEDS ON **YOU** (left, two lines) | a magenta pendulum sphere pulling light out of a small figure |
| 4 | WANT IT **LESS** | a balance scale tipped by a heavy orange sphere, a small figure on the other pan |
| 5 | JUMP **TIMELINES** | a figure leaping from a blue line to a gold one among parallel tracks |
| 6 | REALITY IS A **MIRROR** | a gold figure facing a tall mirror with a lagging magenta reflection |
| 7 | STOP **CHASING** | a dark figure looking down a tunnel of rings at a distant gold light |
| 8 | IT ALREADY **EXISTS** | a field of blue spheres with one gold sphere lit, a small figure in front |
| 9 | NO, **SERIOUSLY** (right, two lines) | a glowing spoon bent at a right angle, a small figure beside it |
| 10 | WANTING / **CHOOSING** (split frame) | left: a red figure straining toward a far light; right: a gold figure with the light above it |

**Video 2, Every Version of You Already Exists** (specs `ap_mw_1` to `ap_mw_10`)

| # | Text | What is drawn |
|---|---|---|
| 1 | YOU JUST **SPLIT** | one gold figure whose path forks into sixteen coloured copies |
| 2 | WHICH ONE ARE **YOU?** | a gold figure in front of a receding row of blue and magenta copies |
| 3 | ALIVE **AND** DEAD | a glass box holding a solid gold cat and a fading cyan cat |
| 4 | THROUGH **BOTH** | a particle fired at a wall with two slits, waves spreading to a banded screen |
| 5 | THE ONE THAT **SURVIVES** | a gold line with a figure on it, side branches ending in red crosses |
| 6 | BOTH **HAPPENED** | a spinning coin splitting into a gold heads coin and a blue tails coin |
| 7 | HOW MANY OF **YOU?** | a crowd of coloured figures with one large gold figure in front |
| 8 | DID A CHIP **PROVE IT?** | a gold computer chip with fainter copies fanning out to both sides |
| 9 | THE OTHER **YOU** | a gold figure and a cyan figure facing each other across a line of light |
| 10 | WORLDS **NEXT DOOR** | six stacked planes of light, a figure standing on each |

**Video 3, You're Hallucinating Reality Right Now** (specs `ap_hl_1` to `ap_hl_10`)

| # | Text | What is drawn |
|---|---|---|
| 1 | YOU'RE NOT **SEEING** THIS | an eye projecting a cone of gold light that paints a landscape in a frame |
| 2 | LOCKED IN THE **DARK** | a gold brain sealed inside a cube, rays of light stopping at its wall |
| 3 | SAME **DRESS** | a white-and-gold striped dress and a blue-and-black one with an equals sign between them |
| 4 | SAME **GREY** | two identical grey squares, one on a light panel and one on a dark panel |
| 5 | YOU **MISSED** IT | a large violet gorilla silhouette among players passing a ball |
| 6 | NOT YOUR **HAND** | a cyan hand and a glowing gold hand on either side of a divider |
| 7 | YOU RUN ON **10 BITS** | a funnel crowded with dots narrowing to a thin pipe that feeds three dots to a small figure |
| 8 | A **HOLE** IN YOUR EYE | a large eye with a black hole ringed in red beside the iris |
| 9 | YOU LIVE IN THE **PAST** | a gold figure trailed by fading blue copies, in front of a clock face |
| 10 | IT'S ALL IN **HERE** (left, two lines) | a head in profile with a gold spiral galaxy inside the skull |

**Video 4, You Might Be Living in a Simulation** (specs `ap_sim_1` to `ap_sim_10` in `kit/build/mw/thumb4.js`; made 22 Nov 2026; test picks 1, 2, 7)

| # | Text | What is drawn |
|---|---|---|
| 1 | THIS ISN'T **REAL** | a gold figure on a smooth cyan horizon that turns into magenta pixel blocks on the right, with a pixelated moon |
| 2 | 1 IN **BILLIONS** | one gold-framed world with a figure inside, set in a wall of tiny cyan screens |
| 3 | PICK A **DOOR** | three doors: two cold cyan, the third open and blazing gold, a dark figure in its light |
| 4 | REALITY HAS **PIXELS?** | an eye shining a cone of light into a magnifier full of coloured pixels |
| 5 | COPIES OF **YOU** | a gold figure inside a ring of six universe bubbles, each holding a coloured copy |
| 6 | PROVEN **IMPOSSIBLE?** | a cyan universe sphere with a huge red X over it |
| 7 | WHO'S RUNNING **THIS?** (left, three lines) | a violet hand above, strings running down to a gold figure like a puppet |
| 8 | IT NEVER **ENDS** | a tunnel of nested cyan, magenta and gold frames with a tiny figure at the centre |
| 9 | BASE **REALITY?** | a gold figure on the top layer of four stacked planes, a violet question mark at the bottom |
| 10 | **1 IN 4** CHANCE | three gold figures and a fourth built from magenta pixel squares |

**Video 5, Time Doesn't Actually Exist** (specs `ap_time_1` to `ap_time_10` in `kit/build/mw/thumb5.js`; made 23 Nov 2026; test picks 1, 2, 6). `thumb5.js` adds `clockT` (a clock face at any time), `blockT` (an oblique box with slices) and `wline` (a worldline).

| # | Text | What is drawn |
|---|---|---|
| 1 | THE PAST **NEVER LEFT?** | the sliced spacetime block with a gold worldline, glowing moments on it, a gold figure at its top |
| 2 | CLOCKS **DISAGREE** | a cyan clock and a magenta clock showing different times, a red "not equal" between them |
| 3 | NO SHARED **NOW** | two walkers, a gold and a magenta now-line fanning from them to a distant violet galaxy |
| 4 | A STUBBORN **ILLUSION** | a gold handwritten letter beside a violet clock dissolving into dots |
| 5 | WHERE DID **TIME** GO? | "ĤΨ = 0" in big glowing type, a gold t crossed out in red |
| 6 | YOUR LIFE, **ALL AT ONCE** | a film strip of one life, child to adult, the middle frame gold |
| 7 | MEET YOUR **PAST SELF?** | a violet loop ringed with tipping light cones, a gold figure meeting a pale younger copy |
| 8 | YOUR NOW IS **LATE** | an eye, a trail of light dots, a magenta brain, a bracket marking the delay |
| 9 | WHY ONLY **FORWARD?** | a broken egg with its yolk, a cyan arrow pointing right |
| 10 | A FROZEN **UNIVERSE** | a still bubble universe holding a clock and an entangled partner |

**Lessons from making this set.**

- Outlines of complicated shapes turn to mush at phone size. Fill them as a solid silhouette. The gorilla only worked once it was filled, and it is still the weakest of the 30.
- The bloom pass shifts colours. Anything that has to be an exact colour is painted in `post`, after the bloom.
- In a crowd, clear the space around the gold figure and make it bigger, or it disappears.
- When a filled shape is built from several outlines, wind them all the same way, or the overlaps cancel into holes.
- Inter Black is bundled in `kit/fonts/Inter-Black.otf`, so the wording renders the same on any machine.

---

## 12. Channel name and profile picture

**Name.** The channel is called **The Transurfer**. Gio chose it on 20 Nov 2026.

- Two cautions were given to him at the time. Don't repeat them unless he raises the name again.
  - The name points at Reality Transurfing, and two of the first three videos are about other things (Many Worlds, perception).
  - Vadim Zeland's official site writes the method's name as "Reality Transurfing®". Which countries that registration covers, and whether it matters for a channel name, was not checked.

**Rules for the profile picture.**

- YouTube takes a square file and shows it as a circle, mostly at 24–98 px. It recommends 800×800.
- One bold mark, centred, inside a circle of radius about 430 on a 1080×1080 square.
- No words. The channel name always sits beside the picture. A single letter is fine.
- Same grammar as the thumbnails (black ground, glow lines, gold for "you"), but with lines two to three times heavier: 9–26 px on the design space.
- Judge every design cropped to a circle at 98, 48 and 24 px, on YouTube's dark page colour (`#0F0F0F`) and on white. The big file flatters everything.
- Watch for accidental symbols at small sizes. Three were caught in the first set and redrawn:
  - a standing figure crossed by a straight horizontal line read as a cross (the line became an ellipse);
  - two triangles in the seal make a six-pointed star (the triangles were dropped);
  - a T with curved, forked arms read as anatomy (it became a plain serif T).

**How to make them.**

- The designs are specs `TH.av_01` to `TH.av_15` in `kit/build/mw/avatar.js`, drawn on the thumbnail renderer with the mark centred on (960, 540).
- `thumbs/render_avatars.py <names>` renders each one and keeps the centre 2160×2160 square. It also writes `check_dark.jpg` and `check_light.jpg` with every design as a circle at four sizes.
- `thumbs/export_avatars.py` writes the 800×800 upload PNGs and the 2160×2160 masters.
- Show Gio all the options on one Design canvas as circles, with the small sizes under each, on dark and on white.

**The first 15 (20 Nov 2026).** Gio picked **#1 Wave Rider** the same day ("Number 1 is the profile picture locked in"). The other 14 are kept as alternates.

- Review canvas: https://claude.ai/artifact/CzPRfkDw9Ya3LGJXdaDqpT
- Files: `profile-pictures/` in the repo (`upload_800/`, `master_2160/`, and two sheets showing all 15). The kit zip carries `upload_800/` and the sheets.
- Files are named `TheTransurfer_PFP_01_WaveRider.png` and so on.

| # | Name | What is drawn |
|---|---|---|
| 1 | Wave Rider | a gold figure riding a board on a blue wave of light |
| 2 | The Well | a gold figure standing in a well it presses into a cyan grid (the video 1 image) |
| 3 | The Door | a dark figure standing inside a disc of gold light |
| 4 | The Mirror | a gold figure above a ring of light, its cyan reflection below |
| 5 | Between Worlds | two overlapping rings, cyan and magenta, a figure in the gold overlap |
| 6 | The Monogram | a gold T in Cinzel (the old Cosmic title font) inside a gold ring |
| 7 | Wave T | a gold disc with a black T whose top bar is a wave |
| 8 | Lane Jump | parallel blue lines, one gold line switching up to a higher lane |
| 9 | Six Around One | six blue spheres around one gold sphere |
| 10 | The Seal | the seven-ring emblem from the old Cosmic chapter cards, drawn heavy, inside a ticked ring |
| 11 | The Ring | a black disc with a rim of gold light and one bright flare |
| 12 | The Tunnel | concentric violet and blue rings around a gold light |
| 13 | The Pendulum | a magenta pendulum sphere with two faded earlier positions |
| 14 | The Eye | a cyan eye with a gold spiral galaxy as its iris |
| 15 | The Head | a cyan head in profile with a gold spiral galaxy inside |

- At 24 px, numbers 3, 6, 7, 11 and 14 stay readable. Numbers 2, 8 and 10 turn into texture.
- The banners in section 13 are built to sit beside the Wave Rider. The video watermark has not been made yet; it should reuse the same mark.

---

## 13. Channel banner

**YouTube's layout** (checked 20 Nov 2026). One 2560×1440 image, 6 MB at most. Each device shows a different part of it:

| Device | Part shown (on the 2560×1440 file) | On the 1920×1080 design space |
|---|---|---|
| TV | all of it | all of it |
| Desktop | the centre strip, 2560×423 | y 381–699, full width |
| Tablet | 1855×423 | x 264–1656 of the strip |
| Phone | 1546×423, the **safe area** | x 380–1540 of the strip |

The "1235×338" safe area quoted everywhere is the same rectangle measured on the minimum 2048×1152 upload.

**Rules.**

- The name, the tagline and the main mark all sit inside x 420–1500, y 400–685 on the design space.
- Art runs the full width so the desktop strip is never empty at the sides. Leave room between the mark and the right edge of the phone crop.
- The area above and below the strip only shows on a TV. Fill it quietly; never put anything important there.
- Words are allowed here, unlike the profile picture.
  - The name is set like the thumbnails: Inter Black caps, THE in white and TRANSURFER in gold `#FFC433`. One option uses Cinzel gold, like the old Cosmic title cards.
  - One optional tagline in Cormorant italic, at least 40 px on the design space, or it disappears on a phone.
  - The taglines so far were written by Claude, not Gio. He can swap any of them.
- Never promise an upload schedule or anything else that hasn't been decided.
- Every banner keeps the parts of the locked profile picture: black ground, blue-cyan light, one gold figure or gold line.

**How to make them.**

- The designs are specs `TH.bn_01` to `TH.bn_10` in `kit/build/mw/banner.js`. The design space at 1.3333× is exactly the upload size.
- `thumbs/render_banners.py <names>` renders each one at 2560×1440 with and without the words.
  - It measures where the words landed and prints FAIL if any leave the safe area.
  - It writes `check_crops.jpg` (every banner as desktop and as a phone show it) and `check_tv.jpg` (the whole image with the strip and safe area outlined).
- `thumbs/export_banners.py` writes the upload JPGs and the word-free copies.
- Show Gio the desktop and phone crops, with the profile picture under the desktop one, on a Design canvas.

**The first 10 (20 Nov 2026).** Gio picked **#2 Name On A Wave** on 21 Nov 2026 ("lock in number 2 for banner"). The other 9 are kept as alternates.

- Review canvas: https://claude.ai/artifact/XfpHgd6Ax9hawLmXdwQoKY
- Files: `banners/` in the repo and the kit zip (`upload_2560x1440/`, `no_words/`, and two sheets showing all 10).
- Files are named `TheTransurfer_Banner_01_WaveRider.jpg` and so on.

| # | Name | Tagline | What is drawn |
|---|---|---|---|
| 1 | Wave Rider | Ideas that bend reality. (No, seriously.) | the profile picture opened out: a wave of light the full width, lifting under the gold surfer; name stacked at left |
| 2 | Name On A Wave | none | the name on one line, a thin wave of light under it, a small surfer at the end |
| 3 | Lane Jump | Reality has more than one lane. | blue lanes the full width; one gold line switches from the bottom lane to the top |
| 4 | The Well | Ideas that bend reality. | the video 1 image: a gold figure in a well in a cyan grid, at the right |
| 5 | Every Version | none | the name centred over a gold figure, with blue and violet copies fading to both edges |
| 6 | The Ring | Where reality bends. | a black disc with a rim of gold light and a streak of light through it |
| 7 | Many, Then One | Many possibilities. One reality. | a tangle of coloured waves on the left settling into one gold line on the right |
| 8 | The Fork | Every path already exists. Allegedly. | the line under the name forks four times into sixteen paths; one stays gold |
| 9 | The Title Card | (no, seriously) | the old Cosmic video look: deep space, a thin gold grid bending under a node, the name in Cinzel |
| 10 | The Mirror | none | the name reflected in cyan below a horizon line, a gold figure and its reflection |

---

## 14. The locked brand (21 Nov 2026)

Everything the channel page uses, in one folder: `brand/` in the repo and in the kit zip.

| Piece | File | Notes |
|---|---|---|
| Profile picture | `TheTransurfer_ProfilePicture_800.png` (upload) and `_master_2160.png` | #1 Wave Rider, spec `av_01` |
| Banner | `TheTransurfer_Banner_2560x1440.jpg` | #2 Name On A Wave, spec `bn_02`, no tagline |
| Description | `description.txt` | 898 of 1,000 characters |
| Keywords | `keywords.txt` | 366 of 500 characters; a separate field in YouTube Studio |

**The description** was written by Claude and sent to Gio on 21 Nov 2026. Rules it follows, which any rewrite should keep:

- The first 86 characters are what the channel header shows on desktop, so they say what the channel is.
- It states the honest-framing rule (which parts are physics, which are argued over, which are a model) because that is what sets the channel apart.
- "Start here" lists the three videos by exact title. Update it when a better entry video exists, and drop any title that isn't uploaded.
- It ends with "Independent channel. Not affiliated with Vadim Zeland or the official Reality Transurfing project." Keep that line while the name leans on his trademark.
- No upload schedule, because none has been set.

**Still to make:** the video watermark (from the Wave Rider mark).

---

## 15. Upload packs

Gio wanted the upload metadata as something "easy to click", so it lives in a click-to-copy page, not a doc: the **Transurfer Upload Kit**, https://claude.ai/artifact/SyzmGf51Etqkz4HZXF1KEN (made 21 Nov 2026 for videos 1–3).

- One tab per video, with every YouTube Studio field in the order Studio asks for it, a Copy button on each piece of text and a tick box per field. There are also tabs for the launch plan and the channel page.
- The source is `kit/uploadkit/content.py`: one Python file holding every title, description, tag list, chapter list and pinned comment. Running it checks every field against YouTube's limits; `build_kit.py` then rebuilds the page from `template.html`. Plain-text copies are in `uploads/` in the repo, with the .srt files in `uploads/captions/`.
- To add a video: add its block to `content.py`, run `python3 content.py`, `python3 build_kit.py` and `python3 write_packs.py` (which rewrites every `uploads/V<n>_upload_pack.md`), copy the thumbnails into the page's `t/` (640×360) and `k/` (4K) folders as real copies, not hard links, then republish with `publish_files` in patch mode. The `downloads` capability carries over. The page's slug is `d269b72b-2e01-42e2-ac65-5da21620882f`.
- Tabs appear in launch order: the data is sorted by each video's `slot` week.

**Launch order (changed 22 Nov 2026, because Gio wants views above all):**

| Week | Video | Why |
|---|---|---|
| 1 | Video 4, Simulation | the broadest search demand of the four; a broad first video teaches YouTube to show the channel to a broad audience |
| 2 | Video 3, Hallucinating | the same crowd one step further; video 4's "Render" chapter points to it |
| 3 | Video 2, Every Version | the physics deep dive for viewers the first two have hooked |
| 4 | Video 1, Bend Reality | the namesake, once the channel's honest framing is established |
| 5 | Video 5, Time | added 23 Nov 2026; strong evergreen search ("does time exist", "block universe") and a natural follow-on for the physics viewers. Its "Your Now Is Late" chapter (10:45) links to V3; its end screen uses V2 |

Cards follow that order. V4 links to V3 at 09:17 (add once V3 is live). V3 links to V4 at 17:42. V2 links to V1 at 16:23 (add once V1 is live). V1 links to V2 at 01:11. End screens: V4 uses "Best for viewer" until V3 is live, V3 uses V4, V2 uses V3, V1 uses V2. If Gio has already uploaded a video, keep it and slot the rest in this order. A new video is placed by the same test: the bigger its search audience, the earlier it goes.

**Rules for each pack** (checked 21 Nov 2026):

- **Titles.** Write three test titles, all honest and meaningfully different:
  - A: the channel's "(No, Seriously)" title, which goes in the Title box;
  - B: the search title, using the words people type;
  - C: a curiosity or story title.

  Add two spares. Keep every title under 100 characters, and ideally under about 60 so it isn't cut off.
- **A/B tests.** YouTube Studio tests up to 3 titles, 3 thumbnails or 3 pairs, on desktop only, with Advanced features turned on. A test runs up to two weeks and the winner is picked on watch time. Editing the title or thumbnail mid-test stops it. Plan: thumbnails first with title A, then titles with the winning thumbnail.
- **Chapters.** Use each chapter card's start time from the final timeline, rounded down, as `Title: card line`. The list must start at 00:00 (named "Intro"), have at least three entries, and have no chapter shorter than 10 seconds.
- **Description**, in this order. The first ~150 characters carry the hook and the main keyword.
  1. The hook.
  2. A paragraph listing what the video covers.
  3. BEFORE YOU WATCH: the honest-framing disclaimer.
  4. CHAPTERS.
  5. SOURCES: links from the script doc that viewers can open.
  6. ABOUT THE CHANNEL, ending "Narrated with an AI voice."
  7. For a Transurfing video, the line "Independent channel. Not affiliated with Vadim Zeland or the official Reality Transurfing project."
  8. Three hashtags; YouTube shows up to three by the title.
- **Disclaimers.**
  - Woo topics say "a self-help model, not physics" and "not medical, psychological or financial advice".
  - Physics topics give the real level of acceptance with a number.
  - Anything touching death or quantum suicide says "a thought experiment, never something to test" and links https://findahelpline.com.
  - Anything touching hallucinations or mental health says "for education, not diagnosis" and "talk to a doctor".
- **Tags:** under 500 characters. **Pinned comment:** a question the viewer can actually answer.
- **Studio fields:**
  - Not made for kids; no age restriction; no paid promotion.
  - Category Education; language English; caption certification "never aired on US television".
  - Altered content: No. YouTube asks for it only when something looks real and could be mistaken for it, such as a cloned real person's voice or realistic footage. Drawn animation and a stock AI voice don't meet that bar, and the description discloses the AI voice anyway.
  - Upload the .srt with timing; add an end screen and one card that links another video.
- **Monetisation.** YouTube won't pay on mass-produced, template-looking AI videos, or on AI personas posing as experts. Keep every video's research, script and visuals distinct, and never present the narrator as a real person.