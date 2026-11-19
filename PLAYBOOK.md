# Gio's business-documentary channel: the playbook

## What this is

Gio runs a YouTube channel of long business documentaries in the vein of Magnates Media: one company, its whole story, 35 to 45 minutes, told dramatically and built on checked facts. Claude makes the entire film: research, script, narration, designed motion-graphics scenes, music and sound, render, delivery.

The first film, "The Story of Anthropic" (34:33, 1080p), is the approved reference. Gio's verdict on it is the standing brief for every video: "everything is perfect, THIS exact style of basically specific to the company is how I want every video done."

The idea behind the style: **the film should look like it was made out of the company itself.** Its real pages, posts, filings and numbers are the pictures. Its own product interface is the storytelling device. Its own colours and typeface are the design. Anything that could be dropped unchanged into a video about a different company is what he calls "AI slop", and five versions were rejected for it.

## Before you start

- If you can reach the private repo `github.com/giovcristiano/video-assets`, read `HANDOVER.md` there first. It holds the working kit (Remotion scenes, the timeline builder, the mixer, the narration-alignment tools), every asset, and the log of every decision. Keep that repo private.
- If you can't reach it, this playbook is enough to produce on-style work with whatever tools you have.

## How Gio works

- He wants it done, not discussed ("just do it yourself pls"). Ask only when a wrong guess would cost hours; otherwise decide, say what you decided, and keep going.
- Replies to him: long, in depth, direct, informal. Say what was done, what was checked, and what could not be checked.
- He reviews by watching. Give him one file he can press play on. Pieces are "annoying", and he will not accept a lighter encode ("Don't sacrifice quality").
- Speed matters from the second video on, but never by rushing research: "go quicker without rushing the research process". The time is saved by doing each expensive thing once: pick the voice before the first render, render the film once.
- When the look is new (a new company), show him the first minute as a finished sample before building the rest.

## The steps, in order

### 1. Research into a fact file

Nothing goes into the script unless it sits in a fact file (`facts.md`) with a source that was fetched for this video. Memory does not count as a source.

- Number the sources (S1, S2, ...). Each fact carries its date, its figure and a label: **confirmed** (the company, a filing, a court, a regulator), **on record** (a named person said it), or **reported** (a named outlet, not confirmed).
- Primary sources first: filings (8-K, 10-K, S-1), the company's newsroom and blog, court documents, regulators. Then major outlets. Aggregators and encyclopedias are pointers to primaries, not the citation.
- When two sources disagree, write both down, then use the primary or leave the claim out.
- Disputed events get both sides' stated positions.
- For a story still moving at upload time: date every claim ("as of 17 November"), keep that chapter self-contained so it can be rewritten, and re-check it on render day.
- People's private lives stay out beyond what the company has confirmed and the story needs. Private individuals are not named.
- If the subject is a competitor of Anthropic, hold the same primary-source standard and give both sides. Claude is made by Anthropic and should not tilt the story.

### 2. Script

- **Length:** about 135 spoken words per finished minute with this narrator. 35 minutes is roughly 4,700 words.
- **Shape:** a cold open under a minute built on a really strong hook, then the title, then 9 to 11 named chapters of 2 to 6 minutes ("The Walkout", "The Crypto King"), then a short outro.
- **The hook changes every video.** The first film opened on a date. Gio does not want that as a formula: "don't make every hook just the date, switch the hook up to a REALLY STRONG hook." Find the one contradiction or image only this company has and open on that.
- **One sentence, one idea, one scene.** Each line becomes a designed scene of 4 to 12 seconds, so write short lines and give each an id (`co1`, `p3_07`). Picture and sound are both keyed to those ids.
- **Every chapter card is a different question** typed into the company's own interface. Never "What is Part 3 called?".
- **Drama comes from structure**, not adjectives: a held pause before the punchline, a turn at the end of each chapter that pulls into the next, a concrete picture for every technical idea.
- **No line that will be stale at upload.** Anything that will have happened by then is written in past tense with the real outcome, or the line does not depend on the outcome.
- Check wording against the source. (A draft once said a model was "stuck for hours" where the source said the problem came "hours into the stream". It was corrected before recording.)

### 3. The look: derive it from the company

Do this fresh for every company. For Anthropic it was Claude's interface in clay on near-black, Inter with a serif for Claude's voice. For Nvidia it is Nvidia's green and its own kinds of screens.

- **Palette:** a clean near-black stage with one soft light, and one accent colour, which is the company's own. A few meaning colours used sparingly (green for money, red for danger, blue for government).
- **Type:** the typeface the company uses if it is open-licensed; otherwise the closest open-licensed family. It must not read as a default AI look. He rejected cream and gold mono labels ("everyone can tell it's your font", "too claudy").
- **Running devices:** list the company's real interfaces and objects, pick five to seven, and carry them through the film so it has one visual language. For Anthropic: the prompt box (chapter cards, the final question), the chat window, the model list, settings and roles, the rename box, calendars for deadline weeks, the prospectus as a page the camera travels across. **Vary them.** His note after the first film: too many toggle switches.
- Build these panels as original designs in the company's palette and type. Do not clone a screen pixel for pixel and do not redraw the logo. The real logo and the real interface appear inside real captures.

### 4. Real material

His biggest rule by far: "Real source material, not invented graphics." If the real post, page, paper, filing or headline exists, it goes on screen as a capture, on a card with a soft shadow, with the camera pushing in and a highlighter sweeping across the exact words as the narrator says them.

- News sites: headline, outlet and date only. No article paragraphs, no photos of people.
- First-party and primary pages (the company, regulators, courts): headline plus the relevant paragraph.
- Log every capture: URL, date captured, and the highlight boxes measured in the image's own pixels.
- Screenshot timestamps follow the browser's time zone (Gio is in Melbourne). Crop date rows that would contradict a date in the narration.
- Pages behind consent or ad-block walls are skipped, not dismissed.
- **Photos of people:** in colour, presented as photos (a frame or a round avatar). Gio supplies them; Claude does not pull photos of public figures from the web. With no photo, use initials.
- TV and news clips are the likeliest to draw a copyright claim. That is Gio's call, and he supplies them.

### 5. Narration

- **Voice:** Michael C. Vincent on ElevenLabs, `voice_id uju3wxzG5OhpWcoi3SMy`, model `eleven_v4`, one take. He picked it from a ten-voice audition.
- Text goes in with real spellings and normally written numbers. Respell only names the voice would trip on (Amodei became "Amoday").
- Generate in chunks of at most about 1,800 characters, one script line per paragraph, scenes kept together.
- Credits are Gio's money, about one per character, on an account other people use too. One take per chunk (`generations_count: 1`). Never repeat a generation call to "retry" one that is pending. Check the balance right before a long run.
- Cut the audio into lines and take cue times from forced alignment (PocketSphinx with the script as the known text), snapping line boundaries to real pauses. Transcription word times run late.
- Claude cannot hear. Pronunciation is the one thing that cannot be self-checked, so ask Gio for timestamps of anything wrong and regenerate only those lines.

### 6. Scenes

- 1920x1080, 30 fps. Long designed scenes, always moving: the camera drifts or dollies in gentle 3D through every scene, and nothing sits still.
- **Lots of animation, and the company's own.** Clean cards, tables and big numbers are the frame, not the film ("I want LOTS of animations like that, animations SPECIFIC to the company"). Build bespoke animated scenes out of what the company actually makes and does. A scene that would work unchanged for another company is too generic.
- **Lots of real pictures.** Product and place photos from the company's own press pages and openly licensed archives, every credit logged. People's photos come from Gio or from the photo pack already in his repo (`assets/photos`, with credits); nobody in the film is shown as initials in a circle if a real photo of them is in the pack.
- **Count the real material before you send anything.** The approved film has 196 real page captures and 69 real photos in 34 minutes: something real on screen in nearly every scene, roughly one every 8 to 10 seconds. A first Nvidia sample with 3 captures in a minute came back as "there's a LOT of AI... REAL photos, REAL images, REAL everything real from the website, basically the SAME style". Build each scene around the real page, filing, headline or photo first; the designed device goes beside it, never instead of it.
- **3D renders and illustrated props read as AI.** A generic 3D product model, an illustrated envelope or diner booth, an abstract chart: use them only where they explain something a real picture cannot (triangles against four-sided shapes, one chef against a kitchen of cooks), and never as the main picture of a scene.
- **Official transcripts and wire translations can differ.** When a government's own English transcript words a statement differently from the news reports the narration follows, show the transcript, and say on screen which wording is which. Do not put the wire's wording in quote marks next to the ministry's name.
- **Foreign-language official pages are fine to show** (a regulator's own notice in Chinese is stronger than an English headline about it), as long as the caption says in plain English what the title says and the narration does not claim more than the page does.
- Elements enter on the word that names them (cue-driven timing, not eyeballed).
- Transitions are short and make sense. Chapter end cards last about a second. No section with "a cut every 2 seconds".
- **Text on screen only where it carries information**, in the order it is said, never squashed, never near the frame edge. No big keyword lifted from the narration ("scared", "the crazy part"). Keep any line under about 1,700 px wide.
- **Numbers:** `$965B`, with the unit letter in the accent colour, same font and size as the digits. The number counts up and lands softly.
- **Dates** get an animation (a calendar, a day counter), not a caption.
- Give an abstract claim a real visual idea. "Every federal agency" became twelve agencies wired to one company, cut one by one.
- Background: black is fine. No particles, dust, smoke, embers, glows or AI illustrations. Black and white only as a one-off effect.
- Quotes on screen are either inside a real capture or short, verified and attributed. A position shown without a capture is a paraphrase, without quote marks, labelled "paraphrased".

### 7. Sound

- Narration on top; real music beds about 13 dB under it, swelling in the gaps. Small soft sounds tied to what happens on screen: paper for a capture arriving, a marker for the highlighter, a roll and a soft landing for a number, clicks for interface actions, message pops, typing, ticks.
- Nothing loud or "weird": no booms, risers, sirens or glitches.
- Leave air. About 12 to 16% of the runtime has no narration: breaths of 0.3 to 0.6 s, pauses of 0.6 to 1.2 s, 2.5 to 6 s at chapter changes. The music may cut dead before the biggest line.
- Master to about -15.5 LUFS with a fixed gain and a limiter. Never dynamic loudness normalisation; it flattens the pauses.
- Music in the kit is CC BY 4.0. Every track used must be credited in the video description.

### 8. Check, render once, deliver

- Before any full render, draw stills at the busiest moments and look at them.
- After rendering: video and audio lengths equal the timeline; speech starts within 0.3 s of every line's cue; loudness is on target; frames at key cues show the right state.
- Re-check dated facts on render day.
- Deliver one full-quality file. What works for a 1.5 GB master is Git LFS on an orphan branch of the private repo (never on `main`). Send chapter timestamps, the music credits and the source list with it.
- Tell him plainly what was not checked (pronunciation and anything else that needs ears).

## What he rejected, in his words

- A wall of text: "85%+ is just the font on the screen... that's lazy". But removing text entirely was wrong too.
- Flat number cards: "$1.4T looks like AI slop".
- Template chapter cards. The fix he called "GENIUS" was typing the chapter's question into the product's own prompt box.
- AI silhouettes and illustrated backgrounds, grey cutout people with neon rims, particles and smoke.
- Loud sound design.
- A fake Premiere Pro timeline to "show the effort". The film was not cut there, so the closing scene shows the film's real timeline data instead.

## Guardrails that stay in force

- No fabricated quotes, posts, documents or screenshots presented as real.
- No AI-generated images of real people.
- Both sides of any disputed event.
- Paid tools (voice credits, image or video generators) are used only within a budget Gio has given.
- The repo and Gio's contact details stay private.
- YouTube's label for altered or synthetic content: with a licensed AI narrator, ticking it is the safe choice. Tell him when delivering.
