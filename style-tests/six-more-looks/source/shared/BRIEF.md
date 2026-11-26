# The Rewrite: 10-style test, builder brief

**The Rewrite** is a faceless self-improvement YouTube channel (BTY-style explainers: research-backed, warm, slightly funny, ~12-minute videos, AI narrator voice). The owner thinks the current look reads as **AI slop** (generic clip-art guy on paper) and wants a new look. You are building ONE of 10 candidate styles, all on the same 65-second clip of the first video, "Why You Always Quit In January". The ONLY two goals: **(1) people click, (2) people keep watching.** It has to look like a skilled human animator made it, with a strong personality, so that someone scrolling on a phone would stop for it.

## Hard rules (from the owner's past rejections)
- **No AI-generated images, no stock photos, no external image files, no 3D.** Everything is drawn procedurally in Canvas 2D by your code (paths, gradients, textures you generate). Google Fonts are OK.
- **A main character must be on screen in almost every shot, fully animated and acting out each line**: walking, reacting, gesturing, with facial expressions that change. A video where props and labels just pop in next to a stiff figure was rejected ("This is shit. it needs to be full animations of the person not just random drawings"). Build a real rig: joints with rotation, smooth interpolation between poses, anticipation, overshoot, follow-through, squash and stretch where the style allows, blinking, breathing/idle motion, and mouth movement only if the character is the one talking.
- **Never fully still.** Something meaningful moves every moment. Use camera moves (push-ins, pans, whip transitions, shakes on impacts), but keep motion purposeful, not jittery noise.
- Already made in the first round (don't copy or drift toward these either): Caveman mascot with boiling marker lines, 1930s rubber hose, premium flat vector, deadpan stick figure, black-and-white manga, 1950s mid-century instructional film, life-as-an-RPG game HUD, constructivist poster kinetic type, paper cut-out stop-motion, linocut print.
- Already rejected, so don't drift toward these: chalkboard, pixel art, shadow puppets, blueprint, watercolour, isotype, VHS/80s, claymation, photo collage, stock footage, plain whiteboard clip-art, static ink drawings.
- On-screen facts must match the script exactly: **31,000,000+ workouts** (narrator says "over thirty-one million"), **Strava**, **QUITTER'S DAY**, **mid-January**, **5 days a week**, phone clock **2:00**. Don't invent extra stats or studies.
- Text must be readable on a phone: key-word captions big (≥ 70 px in the 1920×1080 space), at most ~5 words on screen at once. Don't subtitle the whole narration; punch the key words.

## Tech contract
Your folder: `proj/styles/NN-slug/` with `index.html` (put JS in extra files if you like). The page must load, in order:
```html
<script src="../../shared/timeline.js"></script>
<script src="../../shared/harness.js"></script>
```
then define `window.STYLE` (see the top of `shared/harness.js` for the full API and the helpers in `H`: easing, `H.tw`, `H.pop`, `H.shake`, `H.noise`, `H.rng`, `H.blink`, `H.amp` (narration loudness per frame), `H.VO`, `H.WORDS`, `H.wordAt(line,'word')`, `H.text`, `H.canvas`).
- `draw(ctx,t,H)` must be a **pure function of t**. Frames are rendered out of order in parallel, so keep no state between frames. Deterministic randomness only (`H.rng(seed)`, `H.hash`, `H.noise`). You may precompute offscreen canvases (textures, grain, paper) in `setup`.
- Design space 1920×1080 (the harness scales to 2560×1440). Keep each frame under ~150 ms (snap.py prints the slowest frame).
- `thumb(ctx,H)` draws the **YouTube thumbnail** for "Why You Always Quit In January" in your style: 1–4 huge words max, one clear emotional image of the character, high contrast, readable at 320×180. CTR is half the goal, so make it great.
- `sfx: [[t,'name'],...]` sound-effect cues, synced to your visual hits. Available names: `pop, whoosh, swish, thud, ding, tick, click, boing, impact, riser, scratch, slidedown, chime, buzz, paper, shutter, typekey, cash, heartbeat, glitch`. Use them like a pro editor: on transitions and key hits, typically 1–3 per sentence, never stacked. A quiet music bed is added for you.
- **720p**: the final render is 1280×720 (`index.html?render=1&res=720`, the harness scales the same 1920×1080 design space down). Never assume the backing canvas is 2560×1440: if you use getImageData, offscreen buffers sized to the screen, or `setTransform(1,0,0,1,…)`, base them on `ctx.canvas.width/height`. Check with `RES=720 python3 snap.py … sheet 4` that it looks identical to the 1440 sheet.
- **Fonts must be local files**: download the woff2 files into your folder and declare them with `@font-face` in a local `fonts.css` (no `fonts.googleapis.com` link), because the render box's network is unreliable.
- `fps`: leave at 30 unless the style is stepped (e.g. 12 for stop-motion).

QA locally (uses system Chrome; run from `proj/shared`):
```
python3 snap.py ../styles/NN-slug sheet 2        # frame every 2 s -> qa/sheet.jpg
python3 snap.py ../styles/NN-slug strip 20 26 8  # 8 frames over 20–26 s to judge motion
python3 snap.py ../styles/NN-slug at 14.2 31     # full-size frames
python3 snap.py ../styles/NN-slug thumb          # qa/thumb.jpg + qa/thumb_small.jpg
```
**Look at your own frames (Read the jpgs) and iterate** until it would make a professional animator nod. Check that hands reach what they hold, faces read, text doesn't collide, nothing pops in or out between consecutive frames, and every beat lands on its words.

## The clip: script with exact times (seconds) and the beat to show
Times are when each line is spoken. Cut or move to a new shot on line starts. Land visual hits on the key words (`H.wordAt(i,'word')`). Your shot ideas can differ from these suggestions as long as each beat reads clearly. Make it funnier and more cinematic than the original.

| # | time | line | beat (suggestion) |
|---|---|---|---|
| 0 | 0.42–2.58 | You've probably made this promise before. | HOOK. The first frame must already be interesting. Character, hand raised, swearing an oath (maybe to a giant "JAN 1" calendar). |
| 1 | 3.06–5.42 | This year, it's going to be different. | Determined face, "NEW YEAR NEW ME" energy; a fireworks / midnight moment. |
| 2 | 5.87–8.04 | You're going to hit the gym five days a week. | Plan item 1: dumbbell, **5 DAYS A WEEK**. |
| 3 | 8.37–9.39 | No more junk food. | Item 2: burger rejected / crossed out (fast, 1 s). |
| 4 | 9.67–12.53 | And no more scrolling on your phone until two in the morning. | Item 3: in bed at night, face lit by phone, clock **2:00**; he throws the phone away. |
| 5 | 13.06–15.48 | And for the first week, it actually works. | Week 1 montage start: calendar ticks. |
| 6 | 15.84–19.88 | You're up early, you're eating clean, and you feel unstoppable. | Three quick hits: alarm at dawn, salad, hero pose / running. Peak confidence. |
| 7 | 20.38–25.83 | But then, somewhere around the second week of January, it all quietly falls apart. | The turn. Week 2, things quietly crumble: skipped gym, pizza box, back on the couch with the phone. Comic sadness. |
| 8 | 26.41–27.38 | And you're not alone. | Pull back: many people on many couches. |
| 9 | 27.94–35.90 | When the fitness app Strava looked at over thirty-one million workouts, they found one day in January where activity drops the hardest. | Phone app / data: **31,000,000+ WORKOUTS** counting up; an activity line across January that drops hard on one day. |
| 10 | 36.33–37.95 | They called it Quitter's Day. | Title hit: **QUITTER'S DAY**. Big moment. |
| 11 | 38.39–42.24 | And it lands around the middle of January, year after year. | **MID-JANUARY** circled on a calendar, repeating across years (2019, 2020, 2021...). |
| 12 | 42.84–44.45 | So why does this keep happening? | Character confused, question mark. |
| 13 | 44.91–49.13 | Why do we start so strong, and then quit on such a predictable schedule? | Strong start vs collapse, like a clock or train schedule. |
| 14 | 49.73–51.17 | It's not because you're lazy. | **LAZY** stamped then crossed out / rejected. |
| 15 | 51.53–57.33 | It's because of two forces in your brain. One that makes you start, and one that makes you quit. | Brain reveal; two forces (**START** and **QUIT**) tugging the character. |
| 16 | 57.84–61.45 | And once you understand both, you can use them to your advantage. | Character grabs the controls / harnesses both. |
| 17 | 62.35–64.57 | Let's start with the force that gets you going. | Cliffhanger: push in on the START force, end on a strong frame (65.4 s). |

The clip opens on line 0 at 0.42 s. Use the first 0.4 s to establish the shot already moving.

## Deliverable
When done, reply with: the style name, a 2-sentence pitch of why it gets clicks and watch time, the path to your `qa/sheet.jpg` and `qa/thumb.jpg`, the slowest frame time, and any weaknesses you know of. Do NOT render a video; the lead renders all 10 on a GPU box.
