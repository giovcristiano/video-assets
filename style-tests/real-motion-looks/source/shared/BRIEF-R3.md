# Round 3 addendum: real motion, handmade mediums

Read `BRIEF.md` first (script, timings, harness, facts, QA tools, 720p and local-font rules). This file overrides it where they differ.

## Why rounds 1 and 2 were rejected as "AI slop"
The owner looked at 16 styles and called every one AI slop. The art styles all differed, but **the animation was the same everywhere**: a character cut into rigid parts like a paper puppet, with the computer sliding each part between invented poses using smooth ease-in/ease-out tweens. That floaty, weightless, perfectly interpolated motion is what Vyond, Animaker and every template explainer produce, and viewers read it as fake in a second. Popping props and labels in with an overshoot "boing" adds to it.

## The two rules this round
1. **The character's body motion comes from real recorded humans.** Use the CMU motion-capture clips in `shared/mocap/` (`CATALOG.md` lists all 39 with lengths and descriptions; `mocap.js` is the API; `python3 shared/mocap/peek.py CLIP 0.5` shows a clip as a timestamped stick-figure sheet so you can pick the exact seconds you need). Do not invent body poses or tween limbs between made-up keyframes. You may: pick and trim clip ranges, loop, slow or speed slightly, mirror, crossfade between clips over a few frames, turn the figure with yaw, place it in the scene, and add hand-made extras (face, hair, clothing, props in hands, secondary motion). A clip will not match every line literally; choose motions that act the line (a depressed walk for week two, a fall on the face for the drop, sitting with the face in hands, a happy jump, weight lifting, answering a phone, being pulled while resisting).
2. **The medium has to show a human process on screen.** No clean vector shapes with flat fills and soft gradients. Draw the way the real medium works (e.g. each frame redrawn by hand, material pushed around, beams and phosphor), animate on 2s or 3s where the medium would (12–15 fps feel via `STYLE.fps`), and let the process be visible (smudges, traces, ghosts, peg holes, grain). Imperfection is the point.

Other changes:
- Camera and prop motion should also feel physical (handheld drift, a hand moving things, real timing), not eased tweens and overshoot pops.
- Captions: fewer and more restrained. Only the facts that must be exact (31,000,000+ WORKOUTS, QUITTER'S DAY, MID-JANUARY, 5 DAYS A WEEK, 2:00) and at most a few other key words, made in the medium itself (written in the pencil, drawn in sand, scratched in charcoal...), never a generic font sliding in. Local fonts only if a typeset label is truly needed.
- Sound cues: fewer, more natural (paper, chalk, sand, buzz, tick); no "boing" on every hit.
- All work lives in `/Users/giovanni/TheRewrite-lab/proj/`. **Never write under /private/tmp.** Keep `qa/` small (sheet, thumb, thumb_small, a few strips).

Loading order in `index.html`: `../../shared/timeline.js`, `../../shared/harness.js`, the clip files you use (`../../shared/mocap/clips/ID.js`), `../../shared/mocap/mocap.js`, then your code. QA as before from `proj/shared`: `RES=720 python3 snap.py ../styles/NN-x sheet 2`, strips around your key actions (motion is the whole point this round, so check strips of 8–12 frames over 1–2 s for several actions), and `python3 snap.py ../styles/NN-x thumb`.
