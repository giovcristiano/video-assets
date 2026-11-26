# Gio's business-documentary channel: the playbook

## What this is

Gio runs a YouTube channel, **Tycoon Media**, of long business documentaries in the vein of Magnates Media: one company, its whole story, 35 to 45 minutes, told dramatically and built on checked facts. Claude makes the entire film: research, script, narration, designed motion-graphics scenes, music and sound, render, delivery.

The first film, "The Story of Anthropic" (34:33, 1080p), is the approved reference. Gio's verdict on it is the standing brief for every video: "everything is perfect, THIS exact style of basically specific to the company is how I want every video done."

The idea behind the style: **the film should look like it was made out of the company itself.** Its real pages, posts, filings and numbers are the pictures. Its own product interface is the storytelling device. Its own colours and typeface are the design. Anything that could be dropped unchanged into a video about a different company is what he calls "AI slop", and five versions were rejected for it.

## Before you start

- If you can reach the private repo `github.com/giovcristiano/video-assets`, read `HANDOVER.md` there first. It holds the working kit (Remotion scenes, the timeline builder, the mixer, the narration-alignment tools), every asset, and the log of every decision. Keep that repo private.
- If you can't reach it, this playbook is enough to produce on-style work with whatever tools you have.

## How Gio works

- He wants it done, not discussed ("just do it yourself pls"). Ask only when a wrong guess would cost hours; otherwise decide, say what you decided, and keep going.
- Replies to him: long, in depth, direct, informal. Say what was done, what was checked, and what could not be checked.
- He reviews by watching. Give him one file he can press play on. Pieces are "annoying", and he will not accept a lighter encode ("Don't sacrifice quality").
- Speed matters from the second video on, but never by rushing research: "go quicker without rushing the research process". The time is saved by doing each expensive thing once: pick the voice before the first render, render the film once. Speed never comes from a scene template. The second and third films were built faster by filling one general layout from a kit of parts, and his verdict was "REALLY lazy compared to the Anthropic one" (see step 6).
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
- **Shape:** a cold open under a minute (the single most dramatic moment: a date, a number, the question, the title), then 9 to 11 named chapters of 2 to 6 minutes ("The Walkout", "The Crypto King"), then a short outro. The outro ends on a call to action that names the channel (subscribe to Tycoon Media, and which company next), on screen in the film's own look and in the narration.
- **One sentence, one idea, one scene.** Each line becomes a designed scene of 4 to 12 seconds, so write short lines and give each an id (`co1`, `p3_07`). Picture and sound are both keyed to those ids.
- **Every chapter card is a different question** typed into the company's own interface. Never "What is Part 3 called?".
- **Drama comes from structure**, not adjectives: a held pause before the punchline, a turn at the end of each chapter that pulls into the next, a concrete picture for every technical idea.
- **No line that will be stale at upload.** Anything that will have happened by then is written in past tense with the real outcome, or the line does not depend on the outcome.
- Check wording against the source. (A draft once said a model was "stuck for hours" where the source said the problem came "hours into the stream". It was corrected before recording.)

### 3. The look: derive it from the company

Do this fresh for every company. For Anthropic it was Claude's interface in clay on near-black, Inter with a serif for Claude's voice. For Nvidia it is Nvidia's green and its own kinds of screens.

- **Palette:** a clean near-black stage with one soft light, and one accent colour, which is the company's own. A few meaning colours used sparingly (green for money, red for danger, blue for government).
- **Type:** the typeface the company uses if it is open-licensed; otherwise the closest open-licensed family. It must not read as a default AI look. He rejected cream and gold mono labels ("everyone can tell it's your font", "too claudy").
- **Running devices:** list the company's real interfaces and objects, pick five to seven, and carry them through the film so it has one visual language. For Anthropic: the prompt box (chapter cards, the final question), the chat window, the model list, settings and roles, the rename box, calendars for deadline weeks, the prospectus as a page the camera travels across. **Vary them.** His note after the first film: too many toggle switches. A device carried through the film is not a layout to refill: every use shows something different happening.
- Build these panels as original designs in the company's palette and type. Do not clone a screen pixel for pixel and do not redraw the logo. The real logo and the real interface appear inside real captures.

### 4. Real material

His biggest rule by far: "Real source material, not invented graphics." If the real post, page, paper, filing or headline exists, it goes on screen as a capture, on a card with a soft shadow, with the camera pushing in and a highlighter sweeping across the exact words as the narrator says them.

- News sites: headline, outlet and date only. No article paragraphs, no photos of people.
- First-party and primary pages (the company, regulators, courts): headline plus the relevant paragraph.
- Log every capture: URL, date captured, and the highlight boxes measured in the image's own pixels.
- Screenshot timestamps follow the browser's time zone (Gio is in Melbourne). Crop date rows that would contradict a date in the narration.
- Pages behind consent or ad-block walls are skipped, not dismissed.
- **Photos of people:** in colour, presented as photos (a frame or a round avatar). Gio supplies them and says who is in each one; Claude does not pull photos of public figures from the web, in a browser or any other way, and does not work out who someone is from their face. Ask for them early, with an exact list: who, and how many photos of each. Someone who appears several times gets a different photo each time, matched to the era, with the photo's year printed when it differs from the scene's. With no photo: a typeset name plate. Never initials in a circle or an empty profile picture ("don't make it weird").
- **Real photographs, and different ones.** He will not review a film without them: "I'm not even checking the video, you NEED real pictures". Hardware, buildings, places and events are shown as real photographs from sources that allow reuse (NASA and other government agencies, Wikimedia Commons under public domain, CC0, CC BY or CC BY-SA), looked at before use and credited in the description. No photograph twice in one film ("also different photos"). A drawing is not a stand-in for something that has a real photograph.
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
- **Every scene is its own animation.** This is what he liked in the first film and missed in the second: "the Anthropic one has SO many more unique animations". The first film had 205 different scene designs for 239 scenes. The second had 16 for 226, because one general layout was filled from a kit: a caption label, a screenshot card, a photo card, a big number, a sentence. Design each scene from its own sentence. Ask what happens in that sentence and animate that: something travels, splits, drains, stacks, gets crossed out, fills up, overtakes. A kit layout is the fallback for at most about one scene in four, and never two in a row.
- **A place gets an animation every time one is named**, not a stock photo with a caption. His example: the first film animated "not Russia, not China"; the second showed places lazily everywhere except the opening. Keep one map language through the film (a route, a border, a distance, a site lighting up) and draw each one to what the sentence says.
- **Labels are not decoration.** A small caption label appears only when it tells the viewer something the narrator does not: a source, a date, a unit. No label twice in a film ("some labels just appear SO many times"). A source that stays on screen across several scenes is credited once.
- **People:** a row of round avatars with name and role is a template too. Once per chapter at most; otherwise the person sits inside the scene's idea.
- **Audit before the full render.** Count the different scene designs, the most repeated layout, and the scenes that carry a label. If one layout appears more than three times, or labels sit in more than about a quarter of the scenes, redesign before rendering. Then look at a contact sheet of each chapter: two neighbouring thumbnails with the same layout means one of them gets redone.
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
- CC BY means free to use WITH credit, not copyright-free. Scott Buckley runs "Smart Content ID": any video whose description does not credit him ("Music by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au" plus the tracks) is claimed automatically; Kevin MacLeod's tracks are pre-registered in Content ID too. So the description goes in during the upload, before the copyright check finishes, and the channel's Upload defaults carry the credit. Existing claims: Buckley's release form (claims-form.glide.page/dl/scottbuckley, about 1 business day; Sentric claims also need a dispute); MacLeod: credit, then dispute (about 72 hours). Gio wants the music to never cause claims (21 Nov 2026).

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
- A film assembled from one layout kit: "REALLY lazy compared to the Anthropic one", "some labels just appear SO many times".
- Drawn stand-ins and empty avatars where a real photo belongs: "you NEED real pictures".
- A fake Premiere Pro timeline to "show the effort". The film was not cut there, so the closing scene shows the film's real timeline data instead.

## Guardrails that stay in force

- No fabricated quotes, posts, documents or screenshots presented as real.
- No AI-generated images of real people.
- Both sides of any disputed event.
- Paid tools (voice credits, image or video generators) are used only within a budget Gio has given.
- The repo and Gio's contact details stay private.
- YouTube's label for altered or synthetic content: with a licensed AI narrator, ticking it is the safe choice. Tell him when delivering.

---

## Corrections of 20 November 2026 (night). These override anything above that they contradict.

**The theme is the company's own typeface, colours and screens. It is not a colour.** Gio, after the second and third films: "it needs to be Nvidia based/themed, THEME not just color", "PROPER Nvidia through and through or SpaceX through and through with THEIR font, their colors, NOT AI slop". For SpaceX that means D-DIN in tracked capitals, pure black and white (no accent colour: the unit letter of a number is grey), full-frame photographs, sharp corners, and the launch webcast as the storytelling device: the curved timeline with event dots, the T+ clock, the speed and altitude gauges, mission control's go / no-go poll, the vehicle spec sheet.

**Write the device sheet first.** List the company's real interfaces and objects, and next to each what it carries in the film (comparisons, things that count up, status, decisions, chapter cards, reveals). Every scene is built from that sheet.

**Banned props** (they could sit unchanged in a film about any company): rubber stamps and boxed status tags ("all the stamps are AI slop"), stickers, anything tilted, paper tags and hanging price tags, tick-box tiles, crates, balance scales, hourglasses, envelopes, folders, parcels, rounded cards, a navy stage with a coloured glow. A one-off animation made of generic props is still slop.

**No source lines on screen.** Nothing at the foot or on the left of the frame ("useless and not needed"). A capture or photograph carries its outlet or credit as one tiny line (about 14 px at 1080p) inside its own corner ("keep them really small inside the pic"). The source list goes in the description. Honesty notes (illustration, not to scale, paraphrased, disputed) stay, equally tiny.

**Dates** are shown the way the company shows time, not as a caption in the same corner of every scene and not as a paper calendar page or a tilted date sticker.

**Music** sits about 15 dB under the narration (he asked for it "slightly lower").

**After any complaint about the look:** do not re-render the film. Rebuild the first minute, render it as a real video with sound, send it, and apply the look to the rest (and to the other films where it applies) only once he approves it.

**Thumbnails.** Ten options per film on one numbered sheet; the winner at 1280x720. Magnates Media's style, the channel's model: the founder's face large and cut out, the company's real logo, one number or two to four words, a dark background in the company's colours, each film in its company's type and colours. Faces are only the real photographs Gio supplied, background removed and nothing else changed. Logos are real files. Every word and number is in the fact file and true on upload day. The maker is `thumbnails/make.py` with `thumbnails/cutout.py`.


## THE THREE RULES (20 November 2026, 23:34: approved, "you CRACKED it... PERFECT, exactly like that"). These override everything above about the look.

He could tell the second and third films were AI "INSTANTLY" and could not say why. The approved first film differs in three ways, and the first two minutes of SpaceX and Nvidia rebuilt on them were approved.

1. **Nothing generic is drawn.** (Amended 21 November, 08:14, after he watched both full cuts made under the first wording, "nothing is drawn": "we pushed to the other extreme and its just quotes and words on a screen... the animations UNIQUE to SpaceX weren't bad, for example when the rocket like broke the animation of the snap and the 165k of weight that was good or the animations of the falcon wasn't bad, the BAD was all the other AI slop like having 5 other pics at once on the screen, the AI looking buttons etc.") The film's own animations stay: the company's hardware as a clean line drawing, and the physical events and mechanics of its story (the strut snapping, the stages colliding, the tank crumpling, the 165 kg dummy beside the rocket, the flight arcs that end in an X; the wafer of seventy startups, the pixel grid, quads against triangles, the eight chips in a box, the limit line dropping onto a chip). Each one is alone in the frame with small sentence-case labels. What never comes back: several pictures on screen at once, interface dressing (buttons, stamps, tiles, pills, gauges, HUD frames, corner brackets, logo cards, paper tickets, calendar chips), and any animation that could sit unchanged in a film about another company. The test for every drawn thing: **could this exact animation appear in a film about a different company? If yes, it is slop. If it only makes sense here, it is the film.** Where no such animation exists, the picture is a real photograph, a real page, or type.
2. **One real thing per frame.** Centred, calm, empty space around it. The vocabulary: a photograph full frame with a slow push and a small label at the lower left; a real page on a paper card with the marker; a date alone in type; a number alone with one small line and at most one plain bar; a map with one route or pin; a person's photograph with the name; a short quiet list on one card; a few points on one line. Long sentences are two or three beats that replace each other.
3. **Editorial, not a control room.** Soft near-black stage with one faint light and a vignette, paper cards with rounded corners and soft shadows, a real marker's colour, sentence case, small quiet labels, credits tiny inside the picture. Never pure black with hard white lines, neon accents or big tracked capitals.

"Made out of the company" means its real pages and photographs, its typeface and its one accent. Not its control room.

SpaceX: D-DIN, white on soft near-black, one steel blue, yellow marker, spacex.com pages and NASA photographs full frame. Nvidia: Archivo, Nvidia green as accent and marker, real chips and pages, the real sign as the title card.

Kit: `rm/src/ed.jsx` (shared, identical in every film) + `rm/src/edtheme.js` (per film). Show the first TWO minutes with sound before any full render.

Thumbnails: look at Magnates Media's channel first. Saturated full-frame colour, one giant centred subject, the name or two block words behind the head, rays, a tilted label, sticker outlines, two or three words. No repainted faces, no invented cash. Maker: `thumbnails/make2.py`.

### The balance he approved the direction of on 21 Nov: editorial look + the film's own animations

- A full film of photographs, pages and type alone reads as "just quotes and words on a screen". A full film of drawn panels reads as AI. The mix: real material and type carry the facts; one company-only animation every 20 to 40 seconds carries the story's mechanics.
- One animation per frame. It may share the frame with ONE number or ONE short caption (the wafer on the left, "70" on the right), never with a second picture, a capture or a badge.
- Labels on a drawing: sentence case, regular weight, the film's typeface, small. No capitals, no tracked mono, no boxes round words, no stamps ("BLOCKED", "SOLD", "CUDA BUILT IN" all went).
- A drawing that simplifies (a tray of chips, bar heights for chip speed) carries a tiny honest note that it is an illustration.
- Mechanism in the kit: `h1/old_anim.json` keeps every one-off animation spec; `h1/a6.py` re-places the chosen ones with `old(scene, kind, **overrides)`; `fit=` on an entry scales the drawn layer so small drawings fill the frame; it is imported last by `h1/ed5.py`, so its entries replace the chapter files' entries.
- Show him a sheet of the restored animations before the long render, so he can veto single ones.

### Changing a finished film: render only what changed (21 Nov)

- Gio asked whether a faster computer would speed things up. It would not: the render runs on the cloud machine of the session (2 cores), whatever device he signs in from. What does help is not rendering what has not changed.
- A part is encoded as independent 600-frame chunks, and `rm/render_full.mjs` skips a chunk whose file already exists. `h1/reuse.py <earlier master> <git rev of its timelines> <parts> [--loose] [--also=part:scene,...]` copies every chunk in which no scene changed out of the earlier master, bit for bit (it checks packet count, packet sizes against the source, start time and duration), and leaves the rest to `h1/render_parts.sh`. On the sixth pass this cut what was still to render from 37 minutes of film to 18.
- A scene whose timeline entry is unchanged can still look different if a kit file changed (on 21 Nov the SpaceX label and accent changes moved five such scenes). So without `--loose` only scenes made purely of the editorial kinds are reused; use `--loose` only when the kit files that draw the unchanged scenes are untouched since the earlier render (check `git diff --stat <rev> -- rm/src`). To clear a doubtful scene, measure it: a frame of the earlier file against a fresh still (same picture: 16x16 block difference under 19 and more than 31 dB; a restyled label gives 22 to 34 on the block measure).
- `h1/splicecheck.py <part>` after the mux: every frame exactly one frame after the last, and two frames inside every copied chunk compared with fresh stills. The audio is always the new mix for the whole part.
- A copied chunk must look exactly like a rendered one to the joiner: first frame at 0 with its negative decode time. Seek 4 ms past the keyframe and shift the output 4 ms back (`-output_ts_offset 0.004 -avoid_negative_ts disabled`); `make_zero` leaves the chunk starting at 0.066 s.

### Converting a finished film to the three rules (what worked on 21 Nov)

- Keep the narration, the cue words and the timing. Replace only the picture, scene by scene, in a per-chapter file of overrides (`h1/ed5.py` + `h1/e<N>.py`). Audit at the end that no old kind is left.
- Every GENERIC drawn explanation (panels, cards, tiles, dashboards) becomes one of: the real page with the highlighter, a real photograph, a number or a date in type, a short sentence in type, a plain list, a plain line with two to five points. The company-only animations are kept (see the section above); converting them to type too was the mistake of the first conversion.
- Long sentences become two or three beats that replace each other. Give each beat at least two seconds.
- Count the stretches of type-only scenes. Break any stretch longer than about 25 seconds with a real picture, even a place photograph used a second time with a different crop and grade.
- When the photo source is unreachable, look in the repo first (`assets/photos` holds CC place photographs from the first film with their credits). Look at every picture before it goes in. Caption a picture from another year with its year.
- A plain-text filing captured in a dark-mode browser is shown black on white: a text file has no colours of its own and the film's pages are paper.
- Measure highlight boxes (`h1/words.py`), do not eyeball them.
- Render in jobs under two hours, verify each part as it lands (frames = timeline, decode errors), pull frames from the finished file before calling it done.


## Channel art (21 Nov 2026)

- 15 profile pictures and 15 banners were made in one go while Gio set the channel up (`channel/` in this repo; the review sheets went to him in chat). He has not picked yet. When he does, the other channel art (watermark, end screens) follows the winner.
- What carried over from his other channels: one bold mark per profile picture, one or two letters at most, judged as a circle at 98, 48 and 24 px on YouTube's dark (#0F0F0F) and on white; banners at 2560x1440 under 6 MB, every word inside the phone area, art across the full desktop strip, never an upload schedule. And from The Rewrite: the profile picture should look like the channel's videos, so most options come from the films' own grammar (the marker, the paper card, the typed question, the stage, real NASA photographs, a line with points).
- No faces and no company logos in the channel's own art.
- Watch for marks that turn into symbols when small: "TM" reads as the trademark sign.
- A very high-contrast Didone (Bodoni Moda at opsz 96) loses its hairlines on a phone: set display serifs at a low optical size (opsz 18-28) for banners.


## Real photographs: two to three times more, from the fourth film on (21 Nov 2026, 14:16)

His words, after the SpaceX and Nvidia finals: "from now on i want WAY more real photos like 2 to 3 x what you've been doing from next video onwards". The two finished films stay as they are.

- Baseline, measured with `tools/photostats.py` (run it on any project: `python3 tools/photostats.py /home/claude/<film> <prefix>`):
  - SpaceX: 78 full-frame photo beats in 33.5 min (one every 26 s), 75 different photographs, a photograph on screen 24% of the runtime, 8 different portraits.
  - Nvidia: 42 beats in 35.5 min (one every 51 s), 30 photographs, 11%, 10 portraits.
- **Standard for a 35-minute film:**
  - at least 165 full-frame photo beats, aiming for 200 to 245 (a new photograph every 9 to 13 s; about 15 to 22 per chapter);
  - at least 150 different photographs;
  - a photograph on screen for at least half the runtime.
  - `photostats.py` prints NOT ENOUGH PHOTOS below that.
- **Where they go:**
  - a long sentence becomes two or three different photographs of what it names, each full frame for 3 to 5 s, one at a time;
  - a beat that was only type becomes a photo beat, with the date or number as the photo's small label or as one short beat before it;
  - every named person, product, building, city and event gets its photograph.
  - Page captures and the film's own animations stay. The photographs replace bare type, not real pages.
- **Only photographs of the actual subject, never generic stock.**
- **People:** Gio supplies them. Ask early for two to three times as many: three to five of each main person across the years, one or two of everyone else named.
- **Things and places:** the company's press and media images, NASA and other government agencies, Commons (PD, CC0, CC BY, CC BY-SA).
- **If a route is blocked** (Commons answered 429 for a whole session in November): send Gio a numbered photo list early instead of lowering the count.

## Standing rules, 26 Nov 2026

See the section at the top of `HANDOVER.md`: a company-specific animation every 12 to 15 seconds, no accent dash above labels or names, nobody named without a photo, high-resolution photos only, no thumbnails unless asked.
