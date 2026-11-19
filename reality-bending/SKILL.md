---
name: reality-bending-channel
description: Use for anything on Gio's faceless reality-bending / quantum YouTube channel: ideas, scripts, Declan Sage voiceover, Cosmic Geometry animation, music, render and upload files.
---

# The reality-bending channel: how every video is made

This is Gio's faceless long-form YouTube channel about ideas that sound like they bend reality: Reality Transurfing, Many Worlds, the multiverse, simulation theory, the nature of time, and other "wait, is that actually true?" topics. It is not only Transurfing. Quantum physics, cosmology and the philosophy of mind are all fair game.

Two videos exist so far, and both are the reference standard:

1. **How You Can Bend Reality (No, Seriously).** About Reality Transurfing. 31:40, 15 chapters.
2. **Every Version of You Already Exists (No, Seriously).** About Many Worlds. About 31 min, 13 chapters.

Gio approved video 1 with "everything is PERFECT" after the fixes listed under "Feedback already given" below. Match it. Do not reinvent it.

If Gio attaches **cosmic_longform_kit.zip**, that is the working engine (the code for the animation, sound and render). Use it as-is and follow its README. If he doesn't, rebuild it from the spec in this file.

---

## 0. Non-negotiables (read these first)

- **Style.** Cosmic Geometry: glowing gold and ice-blue line geometry on a deep-space background. Gio keeps two other styles for other channels: #2 Old Engraving and #9 Ink Wash. Never use those two here.
- **Voice.** ElevenLabs "Declan Sage – Wise, Deliberate, Captivating" on model `eleven_v4`.
- **Must not look like AI slop.** No stock-AI imagery, no generated photos or video clips, no clip-art. Everything is drawn in code as clean animated line geometry.
- **No big on-screen words copied from the narration.** No burned-in subtitles and no kinetic typography. On-screen text is limited to:
  - chapter cards;
  - the title card;
  - tiny labels of one to three words, numbers, names or years.
- **Keep text away from the edges.** All text sits inside x 260–1660 and y 180–900 on a 1920×1080 canvas.
- **Every chapter card gets its own line.** That is a short italic subtitle under the chapter title, and no two are the same.
- **Vary the visual devices.** Never show the same device in two scenes in a row. Every chapter gets its own visual motif.
- **Animations always move and stay clean.**
  - Something is always slowly alive: drift, rotation, a breathing glow.
  - Nothing ever jumps, snaps, teleports or flickers.
  - Glyphs are geometrically centred and symmetric.
- **Sound stays in the background.**
  - Sound effects are never loud or weird.
  - Bells sit far behind the voice: quiet, low-passed and drenched in reverb.
  - The voice is clearly on top, about 13 dB over the music bed while he speaks.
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

**Candidate topics in this lane** (not commitments):

- the simulation hypothesis
- the block universe ("time doesn't flow")
- quantum immortality
- the delayed-choice and quantum eraser experiments
- the holographic principle
- Boltzmann brains
- what the "observer effect" really is

Before scripting, check that a topic has a real-physics spine. If it doesn't, frame it explicitly as a model.

---

## 2. Writing the script

**Length targets.** The script needs about **4,000–4,600 words for a 29–32 minute video**.

- Measured on video 1, the finished video (cards and title included) runs at about **142 words per minute**, or **13.3 characters per second**.
- Say the real estimate to Gio. Don't pitch a length the word count can't reach.

**Structure.**

- The structure is: a cold open (no card), then the title card, then 10–15 chapters.
- Every chapter has three parts:
  - a **Roman numeral**;
  - a **2–3 word title** ("The Cat", "The Branches", "Can We Test It?");
  - a **card line**: a 3–7 word lowercase italic hook ("the question physics dodged").
- Chapters run about 250–420 words each.
- **One paragraph is one animated scene.**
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

**Deliver the script as a Doc artifact** with these sections, and paste its URL:

- **Overview:** the true word count, the minutes, the ElevenLabs credit cost and the format.
- **Chapter table:** #, chapter and card line.
- **Script:** the cold open, then `### I. Title` headings, each followed by an italic `Card: …` line and its paragraphs.
- **Sources:** one bullet per claim group, each with a link.

Gio reads and approves the doc before any narration is generated. When he asks for more length, add whole chapters. Don't pad the existing ones.

Keep a machine copy of the script too, for example a `*_script.py` that writes JSON shaped like `{chapters:[{id,title,card,paras:[…]}]}` and one `p_<id>.txt` per chapter, which is the exact TTS text with the IPA.

---

## 3. Voice (ElevenLabs)

- **Voice.** Find it with `creative_list_voices` (search "Declan Sage", `languages:["en"]`). The id has been `kqVT88a5QfII1HNAEPTJ`, but always confirm it from the list, because Gio switches between ElevenLabs accounts.
- **Model and takes.** Use `eleven_v4` with `generations_count: 1`. Gio doesn't want takes to choose between.
- **Flow.** Call `creative_create_flow` first, then make **one `creative_generate_speech` call per chapter** on that flow. The calls can be fired in parallel.
- **Never repeat a generation call to retry**, because each call charges again.
- **Cost.** About **1 credit per character** (23,455 characters cost 23,455 credits). Check `account_get_usage` first and tell Gio the cost.
- **Joining the chapters.** Join them in `creative_execute_sandbox`:
  1. Pass each generation as an input.
  2. Decode it to 48 kHz mono.
  3. Concatenate the chapters in video order with **2.0 s of silence** between them.
  4. Export an MP3 at 320 kbps.
  5. Also write and print a JSON of each chapter's start time and duration. You need it to split the file again later.

  If an input "has no finished file", the generation is still running. Wait, then run the sandbox again. Do not regenerate.
- **Getting the audio here.** Try a direct download first: `creative_get_generations` returns a signed `full_res_url` for each take, and `curl` fetches it when the workspace's network access allows that host. If it is blocked, join the takes in the sandbox and ask Gio to download the joined MP3 from the flow and drag it into the chat.

---

## 4. Alignment and timeline

- **Prepare the audio.** Resample the narration to 48 kHz. Split it into chapters by looking for the 2 s silences near the expected starts from the sandbox JSON.
- **Align the words.** Use pocketsphinx forced alignment per chapter, which gives the start and end of every word.
  - Keep a pronunciation dictionary (`PRON`) for words the aligner doesn't know: names, coinages and the IPA'd names.
  - Map awkward tokens like "2am" or "2000s" in a `SUB` table.
- **Build the timeline.** The timeline is a list of items `{id, kind: scene|card|title, t0, dur, words (times relative to t0), trans: zoom|drift}`. These rules are tuned. Keep them:
  - The cold-open narration starts at 0.5 s.
  - The **title card** follows 0.6 s after the cold open ends and lasts **4.4 s**.
  - Each chapter starts with a **card**: **3.6 s** (the first card is 3.2 s), placed 0.7 s after the previous chapter's last word. The narration starts 0.2 s after the card ends.
  - Each **scene starts 0.3 s before its paragraph's first word.**
  - Transitions alternate zoom and drift. Each is a 0.7 s crossfade.
  - The video ends 2.4 s after the last word.
- **Word cues.** Scenes key their animation to words through `w('word', n)`, which returns the time of the nth occurrence of that word in the scene.
  - Log any cue that is missing (the `MISS` set).
  - That set must be empty before rendering.

---

## 5. Visual style: Cosmic Geometry

**Canvas.**

- The logical canvas is 1920×1080 at 30 fps. Draw everything in those coordinates. The master render scales it up (see section 7).
- Every frame is a pure function of time, so chunks can render in parallel.

**Background.**

- Fill with `#03050c`.
- Add a soft blue-violet nebula image and a parallax starfield with twinkle.
- Slow camera drift: scale 1.05 ± 0.03 and an offset of ±70 px over minutes.
- A vignette sits on top.
- Around card cuts, stars stretch into warp streaks for about ±0.3 s.

**Palette.** All colours are RGB, drawn with additive (`lighter`) compositing.

| Name | RGB | Use |
|---|---|---|
| GOLD | 255,196,120 | main lines, cards, highlights |
| ICE | 185,210,255 | default line colour |
| WARM | 255,215,160 | the "you" node, warm accents |
| DIM | 150,180,255 | background tracks, ghost paths |
| VIO | 190,140,255 | orbs, otherworldly accents |
| RED | 255,105,125 | danger, wrong, error (rarely) |
| WHITE | 240,245,255 | sparks, cores |

**Line grammar.**

- Every line is drawn three times for a soft glow: width ×5 at 6% opacity, ×2 at 16%, ×1 at 80%.
- Base widths are thin, 1.0–2.2 px.
- Lines "draw on" with a 0→1 progress value and never pop in.
- Glow dots are radial gradients.
- **"You"** is always the same warm node: a 90 px glow at 55% opacity plus a 20 px bright core.

**Fonts.**

- **Cinzel 600**, all caps with wide letter-spacing, for titles and tiny labels:
  - titles get a gold fill with a warm glow;
  - labels are 22 px in pale blue with letter-spacing 7.
- **Cormorant Garamond Italic** for card lines and the "(no, seriously)" subtitle.

**Chapter card.** This layout is exact:

- A sacred-geometry mandala at (960, 390), with radius 62. It is built from six rings around a central ring, an outer ring, two triangles, outer ticks and a slow rotation that alternates direction per chapter.
- The Roman numeral is 64 px gold at y 412.
- The chapter title is 58 px Cinzel caps at y 760, letter-spacing 14.
- The card line is 40 px Cormorant italic at y 835.
- The pieces fade in in that order: mandala at 0.05 s, numeral at 0.45 s, title at 0.7 s, line at 1.2 s.

**Title card.**

- The video title is 72 px gold caps at y 300.
- "(no, seriously)" is 46 px italic at y 372.
- Behind them, a perspective "fabric" grid bends under the glowing "you" node.

**Scene rules.**

- Show 1–3 focal elements and keep the layout centred.
- Everything stays inside x 200–1720 and y 150–930. Text stays inside x 260–1660 and y 180–900.
- Each scene slowly pushes in by 3.5% over its length.
- Appear with ease-out (`ap`). Move with ease-in-out (`io`).
- **Positions are always interpolated.** If something moves between paths or tracks, blend the two positions smoothly. Never switch it from one to the other in a single frame. That was the glitch Gio flagged at 1:00 in video 1.
- Draw glyphs centred on their own centroid. The play triangle sat off-centre in its circle until it was fixed.
- Labels are optional: a year, a number or a name of one to three words, at about 22 px. Never a sentence.

**Device library.** These already exist in the engine. Build new ones in the same line grammar.

- **Glyphs** (polyline icons that draw on): hex, tri, diamond, square, circle, crystal, book, play, envelope, page, call, door, hourglass, crown, heart, hook, eye, flag, bolt, swirl, check, cross, q, dollar, flask, gauge, scales, atom, train, battery, lens, sun, person, moon, ankh, pyramid, phone, briefcase, mask.
- **Devices:**
  - tracks fanning out from a node (the "space of variants");
  - branching trees;
  - a lattice;
  - a perspective fabric grid with a height function;
  - a pendulum;
  - glowing orbs;
  - mandalas and rings;
  - sine waves;
  - framed rectangles;
  - star clusters.
- **Physics devices for quantum topics:**
  - a double slit with dots building into interference stripes;
  - wave-function curves;
  - a branching river delta for decoherence;
  - an atom in a box;
  - a Bloch-style sphere;
  - nested universe bubbles.

Pick devices so that consecutive scenes look different, and give each chapter its own motif.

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
- The voice should measure **about 13 dB over the bed while he speaks.** Measure only the frames where he is speaking.
- Process the mix in blocks of about 60 s so it stays within memory.
- Run loudnorm in **two passes to −14 LUFS integrated and −1.5 dBTP.**

---

## 7. Rendering

**Pipeline.**

- Run headless Chrome through Playwright.
- The page draws one frame on request. `canvas.toDataURL('image/jpeg', q)` produces the frame, and its bytes are piped into `ffmpeg -f image2pipe` → libx264.
- **Chunks.** Render 1,800 frames (60 s) per chunk.
  - Write each chunk to `chunk_XXX.tmp.mp4` and rename it only when ffmpeg exits 0.
  - Restart the browser every 600 frames.
  - Give each frame a 60 s timeout and allow up to 8 restarts.
  - Run 2 workers on 2 vCPUs.
- **Join** the chunks with the concat demuxer and `-c copy`. Then mux the audio.

**Preview (1080p).**

- Scale 1, JPEG quality 0.92.
- CRF 19 with preset veryfast.
- AAC audio. A 31-minute video comes out at about 270 MB.

**Upload master (1440p).** At this size, YouTube serves the better VP9 encode.

- `SCALE=1.3333` (2560×1440), JPEG quality 1.0.
- **CRF 10**, preset medium, `-profile:v high -bf 2 -g 15 -flags +cgop`.
- Colour conversion: `scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709`, with the output tagged bt709.
- AAC 384 kbps at 48 kHz, `-movflags +faststart`.
- It renders at about 4.7 fps per worker and averages about 13 Mbps, so a 31-minute video is about 3 GB.

**Gio's rule:** never compress the master to make it smaller. If it is too big to send in the chat, store it and ask Gio for a Drive or other place to put it.

---

## 8. QA before every delivery

1. **Look at frames.** Render full-size frames at the busiest moments of each chapter and look at them before any full render. Check every card.
2. **Text.** Is all text inside the safe area? Is there no narration sentence on screen?
3. **Card lines.** Is every card line unique?
4. **Motion.** Is anything teleporting, flickering or snapping? Pay most attention to moves between tracks or branches. Do glyphs look centred?
5. **Variety.** Do consecutive scenes use different devices? Is any scene static for more than about 2 s?
6. **Cues.** Is the `MISS` cue set empty?
7. **Audio.** Does the duration match the narration? Is the voice about 13 dB over the bed? Is the mix at −14 LUFS? Are the bells inaudible unless you listen for them?
8. **Files.** ffprobe the output: frame count, duration, colour tags.

---

## 9. Deliverables

- **The MP4**, sent with SendUserFile. Name it after the title, for example `Every_Version_of_You_Already_Exists_No_Seriously.mp4`.
- **The 1440p upload master**, if asked: uncompressed per the rule above.
- **An `.srt` caption file** built from the word alignment: no more than about 42 characters per line and 2 lines per caption, with captions breaking at sentence edges.
- **The script doc** with sources. Paste its URL.
- **A short note** with the runtime, the credits used and anything that changed.

---

## 10. Feedback Gio has already given (don't repeat these mistakes)

- "Not AI/slop-looking": line-art geometry only.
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
