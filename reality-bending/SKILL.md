---
name: reality-bending-channel
description: Use for anything on Gio's reality-bending / quantum YouTube channel "The Transurfer": ideas, scripts, Declan Sage voiceover, Cosmic Geometry animation, music, render, thumbnails, profile picture, banner.
---

# The reality-bending channel: how every video is made

This is **The Transurfer**, Gio's faceless long-form YouTube channel about ideas that sound like they bend reality: Reality Transurfing, Many Worlds, the multiverse, simulation theory, the nature of time, and other "wait, is that actually true?" topics. It is not only Transurfing. Quantum physics, cosmology and the philosophy of mind are all fair game.

Four videos exist so far, and all four are the reference standard:

1. **How You Can Bend Reality (No, Seriously).** About Reality Transurfing. 31:40, 15 chapters.
2. **Every Version of You Already Exists (No, Seriously).** About Many Worlds. 31:30, 13 chapters.
3. **You're Hallucinating Reality Right Now (No, Seriously).** About how the brain predicts what you see. 19:03, 13 chapters.
4. **You Might Be Living in a Simulation (No, Seriously).** About the simulation hypothesis. 19:54, 14 chapters, 53 scenes. Made end to end without a script review because Gio said "make it good, just optimise for views and watch time… I trust you" (22 Nov 2026). Script doc: https://claude.ai/artifact/2rbTXaVdQVFPpcLSTgLRyC. Pipeline: `kit/sim/` + `kit/build/sim/` (the newest and cleanest to copy).

Gio approved video 1 with "everything is PERFECT" after the fixes listed under "Feedback already given" below. Match it. Do not reinvent it.

The working engine (the code for the animation, sound, render and thumbnails) travels two ways:

- **reality_bending_kit.zip**, which Gio can attach to any chat;
- the GitHub repo `giovcristiano/video-assets`, branch `reality-bending-channel`, folder `reality-bending/`.

Use it as-is and read its README first. If neither is available, rebuild it from the spec in this file. After every new video or thumbnail set, update the kit and this skill so they stay portable.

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

**Picking for views.** Gio's stated goal (22 Nov 2026) is views and watch time, nothing else. So pick topics with proven, evergreen search demand, where the biggest videos on the topic have millions of views (for example Kurzgesagt's simulation video, about 21.6M), and where a 20-minute honest deep dive can still beat what's out there. Lead with a famous person's claim and a number in the cold open (Musk's "one in billions" in video 4), and promise a payoff that only the end delivers ("the one answer nobody on either side can give you").

**Candidate topics in this lane** (not commitments; the simulation hypothesis is done as video 4):

- the block universe ("time doesn't flow"); Kurzgesagt's version has about 14.3M views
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
- **Gio's rule: every fact and quote must be "1000% accurate".** Before generating the voice, re-check each line that presents itself as someone's words ("as he put it", "he said", a quoted phrase, an on-screen quote) against the source's exact text. Either match it word for word or drop the attribution and paraphrase plainly. Video 4 missed one: "literally astronomical, as he put it" stands for Vazza's "(literally) astronomically large". That's close, but it isn't his wording.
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
- **Video 4 devices** (`kit/build/sim/S0.js`, scenes in `S1.js`–`S4.js`; they run on the video 3 engine plus `H0.js` for head, brain, eye, hand and stick figures):
  - `resCurve` / `stairPts`: a line that goes from pixel staircase to smooth, crossfading between resolution levels so nothing pops;
  - `pixRing`, `pix`, `sq`: shapes drawn in pixels;
  - `doorway`: a door seen from the front that swings open with light behind it (the trilemma's three doors);
  - `butterfly`, `planet` (latitude and turning longitude lines), `galaxy`, `proton` (three orbiting quarks), `telescope`, `table`, `cup` (with steam), `virus`;
  - `bubble`: a universe bubble with drifting stars; `nestFrames`: screens inside screens receding forever, continuous with no popping;
  - `lifeGrid`: a real, deterministic Conway's Game of Life (R-pentomino plus two gliders on a torus), with each cell fading between generations;
  - `gridLevels`: a grid that gets finer by crossfading densities (the "grid spacing must be unimaginably fine" beat);
  - `hbar` (labelled bars), `scorecard` (glyph rows with a check, cross, dash or question mark), `lemPts` (a figure-eight loop), `xfade` (crossfaded number labels such as 1 → 1,000 → 1,000,000).

Pick devices so that consecutive scenes look different, and give each chapter its own motif.

**Never open a scene on a blank screen.** Draw the scene's main structure from about 0.2 s, even when its highlights wait for a later word. On video 4, 17 scenes first waited 1.3–5 s for a cue and showed nothing. `empty_check_*.py` caught them; after the fix, no scene was empty for more than 0.8 s, which the crossfade hides.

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
- It renders at about 4.2–4.9 fps per worker when nothing else runs. On video 4 (22 Nov 2026) it fell to 3.2 fps while the audio synth ran beside it, so build the audio before or after the render, never during it. A 20-minute video took about 80 minutes on 2 workers.
- Bitrate depends on how busy the scenes are: video 1 averaged about 13 Mbps (31 min ≈ 2.5 GB, split in two for GitHub). Video 4 averaged 9.2 Mbps (19:54 = 1.38 GB, one file).
- **Disk.** Free space must be at least 3× the master's size: the chunks, the joined video and the muxed file. Git LFS keeps another copy on commit. Check `df` first. Old audio intermediates (`music*.npy`, `mix*.wav`, 0.4–0.7 GB each) and finished chunk folders are safe to delete once their video is final.
- **The 1080p copy comes from the master,** not from a second render: `finalize_master_sim.sh` scales it to 1920×1080 (lanczos, CRF 19 veryfast) in about 11 minutes. Video 4's came out at 103 MB.
- **Fixing a scene after the render:** change it, delete only the chunk files that the scene's time range touches, and render those indexes again. Then re-run the finalize script.

**Gio's rule:** never compress the master to make it smaller. If it is too big to send in the chat, it goes to GitHub (section 9, "Where big files go").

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
9. **Empty and text-only openings.** Run `empty_check_*.py`, then a text-hidden pass that no-ops `label`, `gold` and `serif` before measuring the first 6 s of each scene (`notext_check_sim.py`). On video 4 five scenes opened on just a year or a name for up to 6 s; the fix is to draw the scene's main object from about 0.3 s.
10. **Sync.** Cross-correlate each chapter's voice take with the final mix at the timeline's position. Video 4 measured 0 ms off in all 15 chapters.
11. **Names.** Check the aligned length of every IPA'd name. 0.3–1.2 s is normal; several seconds means the voice spelled the IPA out.

---

## 9. Deliverables

- **The MP4**, sent with SendUserFile. Name it after the title, for example `Every_Version_of_You_Already_Exists_No_Seriously.mp4`.
- **The 1440p upload master**, if asked: uncompressed per the rule above.
- **Every finished video goes on GitHub with a direct download URL** (Gio's standing rule): the 1440p master and the 1080p copy go in `video<N>/` on the `reality-bending-masters` branch, even when the file is small enough for the chat. Give him the direct link, `https://github.com/giovcristiano/video-assets/raw/reality-bending-masters/video<N>/<file>`, and also send the 1080p copy in the chat.
- **Where big files go.** A chat attachment is capped at 500 MB. Anything bigger goes to the GitHub repo, branch `reality-bending-masters` (Git LFS).
  - GitHub refuses a single file over 2 GB. A bigger master is stored as two byte-exact halves made with `split`.
  - Give Gio the join line with the folder step included, because he runs it on a Mac: `cd ~/Desktop/<folder>` and then `cat *part1of2* *part2of2* > Name.mp4`. Tell him the exact byte size to expect.
  - A master under 2 GB goes up as one file. Prefer that when the length allows.
- **Ten thumbnails** per video (section 11).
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
- Thumbnails: he pointed at the Aperture channel and asked for that approach, and he wants 10 options per video to choose from. He said the first 30 "look so good" (section 11 lists them).
- He wants the whole method portable. Keep the kit and this skill current after every video.
- Channel branding: he named the channel "The Transurfer" and asked for 15 profile pictures to choose from (section 12). He locked profile picture #1 (Wave Rider) and banner #2 (Name On A Wave), and has a channel description (section 14).

---

## 11. Thumbnails

Gio picks a winner from **10 thumbnails per video**. The style is based on the Aperture channel's approach. Take the approach only: never copy one of their thumbnails, their logo or a face. Thumbnails are deliberately louder than the videos themselves.

**The grammar.**

- **Ground.** Pure black with a faint starfield. No nebula and no vignette.
- **Subject.** One big, saturated, glowing subject that still reads on a 168 px wide tile. If two things compete, cut one.
- **Scale figure.** Often a small human silhouette, filled and glowing, gold for "you". A dark silhouette against a bright glow also works.
- **Text.** 2–4 words in Inter Black (weight 900), all caps, white, with exactly one word or phrase in gold `#FFC433`.
  - About 150–200 px tall on a 1920×1080 design, usually centred at the top with the baseline near y 235.
  - Use a left-stacked or split layout now and then for variety.
  - The words must add something the title doesn't say. Never repeat the title.
- **Colour.** Saturated accents: cyan 40,210,255; blue 60,110,255; magenta 255,50,170; violet 160,80,255; gold 255,196,70; orange 255,130,40.
- **Lines.** Heavy, 5–10 px with a wide glow, unlike the thin lines in the videos. A soft bloom pass goes over the artwork before the text is drawn.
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
- **The code for each one:** the spec named in the tables below, in `kit/build/mw/thumb2.js` (the first three of videos 1 and 2), `thumb3.js` (the rest of videos 1–3) and `thumb4.js` (video 4). `thumb4.js` adds `pixFig` (any figure rebuilt from pixel squares, via `isPointInPath`), `pixT`, `rectT` and `bubbleT`.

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
| 6 | The Monogram | a gold T in Cinzel (the videos' title font) inside a gold ring |
| 7 | Wave T | a gold disc with a black T whose top bar is a wave |
| 8 | Lane Jump | parallel blue lines, one gold line switching up to a higher lane |
| 9 | Six Around One | six blue spheres around one gold sphere |
| 10 | The Seal | the seven-ring emblem from the chapter cards, drawn heavy, inside a ticked ring |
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
  - The name is set like the thumbnails: Inter Black caps, THE in white and TRANSURFER in gold `#FFC433`. One option uses Cinzel gold, like the video title cards.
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
| 9 | The Title Card | (no, seriously) | the look of the videos: deep space, a thin gold grid bending under a node, the name in Cinzel |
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

