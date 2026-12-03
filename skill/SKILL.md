---
name: "earnd-videos"
description: "Playbook for Gio's earnd YouTube channel (study and deep-work timers: one pixel art scene, a reward under the lamp, a chef who types to the viewer, a corner countdown, original synthesised music). Use for any new earnd video, re-render, music or sound change, thumbnail, channel art or upload kit."
---

# earnd: channel playbook

earnd is Gio's study / deep-work channel. One rule runs through everything: **the reward comes after the work.** Every video is a timer. A chef sets it, the reward (a burger, a bowl of ramen, a hot chocolate) sits in the picture the whole time, and when the timer hits zero the chef tells the viewer it's theirs. The name is "earnd", always lower case, and the chef says "You earnd it."

Videos made so far (all 1920×1080, 30 fps):

| # | File | Length | Scene | Sound bed | Music |
|---|------|--------|-------|-----------|-------|
| 1 | earnd-1-burger-by-the-window-v9.mp4 | 1:00:41 | diner counter, rainy window, burger and fries | rain on glass | chip pool (soft chords) |
| 2 | earnd-2-the-chef-at-his-cart-v9.mp4 | 1:00:42 | street cart, the chef grilling in the rain | rain on awning + low grill fire | chip pool (soft chords) |
| 3 | earnd-3-hot-chocolate-in-the-cabin-v9.mp4 | 1:00:42 | log cabin, snow, mug of cocoa, fireplace | fire only, no rain | chip pool (soft chords) |
| 4 | earnd-4-ramen-in-the-alley-v9.mp4 | 1:00:40 | ramen stall counter, lanterns, wet alley | street rain | chip pool (soft chords) |
| 5 | earnd-5-pizza-from-the-oven-v9.mp4 | 1:00:42 | wood-fired oven, pizza on the peel | fire only, no rain | chip pool (soft chords) |
| 6 | earnd-three-course-dinner-v7.mp4 | 3:00:39 | one restaurant table, the plate changes each hour: tomato soup, steak and fries, blueberry cheesecake and coffee | rain on glass | felt piano, then trio, then music box |
| 7 | earnd-7-apple-pie-on-the-windowsill-v5.mp4 | 1:00:41 | farmhouse kitchen, summer dusk, open window, fireflies, lattice apple pie | none (music only) | guitar 0 |
| 8 | earnd-8-fish-and-chips-on-the-pier-v5.mp4 | 1:00:43 | fish-and-chip shack on a pier, moon on the harbour, drizzle | rain (soft, distant) | night 0 |
| 9 | earnd-9-the-night-train-3-hours-v5.mp4 | 3:00:36 | dining car of a night train, snow streaming past, cinnamon rolls and tea | none | kalimba, harp, lo-fi (one per hour) |
| 10 | earnd-10-campfire-under-the-stars-5-hours-v6.mp4 | 5:00:57 | campsite in the pines, campfire, stars, s'mores and hot chocolate | fire (background) | guitar, kalimba, harp, felt, music box |
| 11 | earnd-11-the-library-at-night-7-hours-v5.mp4 | 7:01:17 | old library, rain on an arched window, green lamp, tea and cookies | rain (soft, distant) | felt, night, harp, lo-fi, music box, trio, felt |
| 12 | earnd-12-cinnamon-donuts-at-the-cider-farm-v5.mp4 | 1:00:42 | orchard farm stand, autumn dusk, harvest moon, falling leaves, cinnamon donuts and hot cider | none | folk 0 (new palette) |
| 13 | earnd-13-christmas-eve-by-the-tree-v5.mp4 | 1:00:42 | living room on Christmas Eve, snow in the window, twinkling tree, gingerbread and hot milk | none | music box 300 |
| 14 | earnd-14-dumplings-on-the-rooftop-2-hours-v4.mp4 | 2:00:27 | rooftop terrace over a city at night, windows going on and off, steamer of dumplings and tea | none | lo-fi, night |
| 15 | earnd-15-pancakes-at-sunrise-3-hours-v4.mp4 | 3:00:36 | lakeside cabin at sunrise (the first morning scene), misty lake, pancakes and coffee | none | felt, harp, guitar |
| 16 | earnd-16-the-tea-house-in-spring-4-hours-v4.mp4 | 4:00:47 | wooden tea house in spring, cherry petals drifting, garden lanterns, matcha and rice dumplings | none | kalimba, folk, trio, music box |

Videos 7-11 were made on 24 Nov 2026 while Gio was away ("create 5 more, you choose the theme, the style, the music... go for a combination of 1 hour, 3 hours, 5 hours & 7 hours, start with the least ones first... NEW music every time"). They keep the approved format exactly; what changed is the place, the reward, the effects and the music. Videos 12-16 were made on 24-25 Nov 2026 the same way ("Make another 5 of your choice, you genuinely choose everything... as long as you're on brand"): one per season plus Christmas, lengths 1, 1, 2, 3 and 4 hours, all music only, settings in `scenes3.py`.

**The production kit** (`earnd_channel_kit.zip`, sent to Gio on 24 Nov 2026; he keeps his channel kits as folders on his Desktop, like `BrandBusters_channel_kit`) holds the engine, the stills, the chef portrait, the fonts, the exact image prompts (`PROMPTS.md`), the upload kit and a copy of this skill. It is also on GitHub: `giovcristiano/video-assets`, branch `earnd-kit` (the finished videos are on `earnd-masters`). A new session's files are empty: **get the kit before doing anything**, by cloning that branch (`git clone --depth 1 -b earnd-kit https://github.com/giovcristiano/video-assets`) once the repo is attached, or by asking Gio to attach the zip, and work inside it. Everything below matches the code in that kit. If the kit can't be had, section 13 gives enough to rebuild it.

Follow every rule here unless Gio says otherwise in the chat. He got to this format through a long run of rejected versions (section 12). Don't "improve" it on your own; when he asks for one fix, change only that.

---




## No timer on screen, warmer colours (since 3 Dec 2026, every video)

Gio: "the timer pressures the viewer" (Quest & Rest has none) and "bump the saturation up". So there is no countdown and no corner label at all, and every frame has `eq=saturation=1.35`.
- **How it's built (`notimer.py <key>`):** outside the chef and the eating, a video is one seamless 24 s loop. Draw it once (15 fps, each frame twice, saturation on), then repeat it by stream copy. Draw only the stretches around the chef boxes, the eating and the dinner's course changes, widened to whole 24 s loops so every copy lines up in phase. About 3 minutes for an hour video; long videos are mostly the sound rebuild. Each output is checked frame for frame and against the old sound, and decoded end to end.
- **The chef never counts minutes now:** "Your burger's on its way. No rush.", "More tea soon.", "Stretch out a little." (restvibe.py). Chapters keep their times; the kit's hour chapters are "The chef says hello", "60 quiet minutes", "The chef checks in", "Dinner's up. It's yours."
- **New videos:** build them this way from the start (no `timer_vf`, saturation in the encode). The old `hourly.py` / `session.py` body renders with a timer are history.
- **GitHub:** the old `video-assets` repo ran out of Git LFS budget on 3 Dec 2026 (every pushed version counts, even after git rm). Gio is setting up a new repo; upload only final versions there.

## The rest vibe (since 3 Dec 2026, every video)

Gio: "The vibe is no longer study/work then eat, it's relax, rest, quiet, chill." And for retention: no "earnd" title card, the chef starts straight away.
- **The chef's lines** live in `restvibe.py` (HOUR intros and endings, SESS starts and breaks, the dinner courses). He never says work, study, focus or finish strong. He says sit down, rest, stay cosy, no rush, and the food is ready in N minutes. Endings: "There we go, friend. You earnd a rest." Breaks in long videos: tea, a cookie, rest your eyes. Keep "friend", keep lines 44 characters or less.
- **No title card:** `restvibe.patch(obj, key)` removes the blur-in and the "earnd" card and brings the chef in at 0.5 s (not 0: the music duck starts half a second before him). Every other box keeps its exact in and out times, and new lines are typed inside the old window, so the timer, chapters, breaks and eating never move.
- **Into the masters:** `python3 restfin.py <key|dinner>` redraws only the chef stretches and the eating after them (keyframe to keyframe), stream-copies the rest, and rebuilds the sound with the engine (same music; checked: correlation 1.0 outside the chef stretches). Sources: `rest_sources.json`.
- **Two traps found on the long videos (fixed in restfin.py, keep it that way):** (1) cut only on keyframes the file's index marks (`kfc`, packet flag K). Files stitched before have extra decoder keyframes that the index doesn't mark; cutting on one makes the copy jump back to the previous marked keyframe and repeat up to a minute. Every output is checked frame for frame against the old file (`nframes`). (2) Some palettes (kalimba, harp, night, music box) no longer render bit-identical to the old masters, so long videos keep their OLD soundtrack and only the chef stretches take the new sound (`splice.py`, 0.4 s crossfades). Checked: correlation 1.0 with the old sound outside the chef.
- **Corner labels and timer:** gone since the no-timer pass (see above). Gio said: do NOT re-encode every frame without asking; the loop-copy method avoids that.
- **Upload kit:** the REST VIBE block in `content.py` rewrites hooks (the chef's first two lines), HOW IT WORKS (press play, sit back and rest), ABOUT, chapters ("The chef says hello", "60 quiet minutes"), tags (relaxing, sleep, cozy; no study or pomodoro), hashtags `#relaxing #cozy #pixelart`, pinned questions (how was your day), and titles: A = "N Hour Cozy Ambience <emoji> Relax, Rest and Sleep | <sounds> | <food> at the End", B = a Quest & Rest style line ("The pie is cooling... take your time"), C = "<scene> <emoji> N Hours of Calm Music for Sleep, Rest and Reading".
- **Channel:** banners `banner_r1_diner` .. `banner_r4_campfire` (taglines "Sit down. Rest a while.", "Rest now. Dinner's on me.", "Slow down. Stay a while.", "Rest. The food's on me."). Description opens "Sit down, friend. You can rest now."
- Reference channel: Quest & Rest (@questnrest): second-person, ellipsis titles, homepage traffic. earnd is the same idea with food.

## The eating ending (since 2 Dec 2026, every video)

Gio: "make them eat as they finish the work hour or the video. Makes it really rewarding." Every video now ends each work block with a character eating the reward **inside the video's own scene**: same painting, same window, same lamp, the timer still in the corner. His GIF was a style example only. Never paste a GIF or sprite over the scene and never draw bites in code (both were rejected, hard).

- **Who eats:** the boy in the brown hoodie and headphones. A woman (long wavy brown hair, cream jumper, headphones) for the hot chocolate (`cocoa`) and the Christmas gingerbread (`xmas`). Gio may ask for her elsewhere.
- **Where:** hour videos at the very end, after the chef's last line (`tout + .6 + XF`); the video grows by 6-8 s and the music is rebuilt to the new length. Long sessions at **every** break, after the "One hour down" line, then a 3 s hold and a cross-fade back to the empty scene; length and audio unchanged. The dinner at the end of each course (starter, main, dessert), each with its own plate.
- **Frames:** 8 per scene, `ai/eat/<key>_A1..A8.jpg`, painted with vidIQ `vidiq_image_generate` (model `gpt_image_2_6`, 16:9). Frame 1 takes the scene still (uploaded with `vidiq_upload_image`) plus the character reference; **every later frame is drawn from the frame before it**, never all from frame 1, and the prompt says the food is "the same or less, never more". This is what stops food reappearing. Arc: 1 sitting down smiling, 2-6 bites with the food shrinking, 7 nearly empty, 8 empty plate, eyes closed, OK sign. Reference images: style sheet `b5ad2046-d305-414a-a6e9-6e68e1916984`, boy `2c16a44c-bcce-41b0-aff1-ccab03127376.jpeg`, woman `1752e7d4-909a-46d9-8e42-c84cd3521bcd.jpeg`. Each frame costs about 12 credits; about 24 run at once and queued batches sometimes fail silently, so check and re-fire.
- **Check every set on a contact sheet before using it:** the food must only go down (pizza once turned into a burger, chips grew back on the steak, cheesecake and cinnamon rolls regrew, cider grew a second mug). Redraw only the bad frame, from the good frame before it.
- **Playback:** `eatframes.py` loads frames at 640x360 (BOX) and scales x3 NEAREST so the pixels match; rain is drawn over the window's blue pixels only. Holds `[1.4,.6,.6,.6,.6,.6,.9,2.6]`, 0.8 s cross-fades, 1.6 s fade. Samples: `python3 eatframes.py <key> A` (hour) and `python3 eatbreak.py <key>` (sessions and dinner courses c1/c2/c3).
- **Into the master:** `python3 finalize.py <key|dinner>` re-encodes only the stretch around each eat (keyframe to keyframe, keyframes every 20 s) and stream-copies the rest with an MPEG-TS concat, so nothing else changes. Its source list is `eat_sources.json`; point it at the pre-eating master, never at a file that already has the ending. Bumps the -vN. For a new video, render the master as usual, paint the 8 frames, then run finalize.

## 1. What a finished video is

- **One painted pixel art still for the whole video.** The reward is big and warm-lit in the right half; the left third is dark and quiet. Light code animation on top: rain or snow in the window, steam off the food, lamp and fire glow flicker, embers, a candle flame.
- **The chef** slides up in the bottom-left corner and types 2 or 3 short lines to the viewer in a parchment dialogue box at the top-left. He appears at the start, at the halfway point and when time is up, then leaves. Nobody speaks. There is no voice-over on this channel.
- **A small countdown timer** in the top-right corner, with a one- or two-word label above it.
- **Original music and ambience**, all synthesised in code in the kit. No library music, no samples, no AI music generator, no ElevenLabs audio.
- **Lengths so far:** one hour (60:00 on the timer, about 1:00:35 in total, halfway check-in) and long sessions of 3, 5 and 7 hours (N × (50 minutes of work + 10 minute break)). Gio asked for 60 on the timer for one-hour videos, not 50 ("Change them all to 60").
- **Long sessions** (`session.py`, settings in `scenes2.SESSIONS`): one painting for the whole video; the chef at the start of every hour ("Back to the books, friend." / "Next break in 50 minutes.") and at every break ("One hour down. Good start, friend." / "Have a cookie. Back in ten."); timer labels `HOUR k OF n` then `BREAK`, the last ten minutes `ALL YOURS`. Themed labels are fine (the train: `STOP k OF 3`, `TEA BREAK`). Write a different pair of lines for every hour so a 7 hour video never repeats itself. The three-course dinner (`courses3h.py`) is the variant where the painting changes each hour.
- **Nothing else.** No intro sequence beyond the 3.6 s title, no "how it works" card, no receipt, no progress bar, no cooking animation, no scene changes inside an hour. He rejected all of those.

One-hour timeline (burger; the others differ by a second or two because the chef's lines differ in length):

| Time | What happens |
|------|--------------|
| 0:00–0:03.6 | still blurred, "earnd" title in the centre, music fades in |
| 0:03.4 | chef slides in; from 0:04.4 he types the 3 intro lines; box leaves about 2.4 s after the last character |
| 0:16 (TS) | timer fades in at 60:00 with the label READY IN; a three-note chime plays |
| 30:16 (TH) | chef returns: "Halfway there, friend. Keep going." / "30 minutes, and it's yours." Softer chime. |
| 1:00:16 (TE) | timer reads 00:00, label becomes ALL YOURS, a bell rings; 1.4 s later the chef types the 3 closing lines |
| 1:00:33–1:00:35 | fade to black, audio fades over the last 4 s |

Three-hour timeline (exact): DUR 10,839 s (3:00:39), picture cuts (1.3 s cross-fade to the next plate) at 3,617 s and 7,228 s.

| Timer label | From | To |
|-------------|------|----|
| STARTER IN (50:00) | 0:17 | 50:17 |
| BREAK (10:00) | 50:17 | 1:00:17 |
| MAIN IN (50:00) | 1:00:28 | 1:50:28 |
| BREAK (10:00) | 1:50:28 | 2:00:28 |
| DESSERT IN (50:00) | 2:00:39 | 2:50:39 |
| ENJOY (10:00) | 2:50:39 | 3:00:39 |

The plate on the table during a work block is that block's reward. The chef speaks at the start of each block and when each block ends.

## 2. The look (fixed)

- **Canvas:** the still is 1280×720 from the image model. `simple.load()` regrids it to **640×360 with a BOX filter and no colour quantisation** (quantising killed the lettuce greens). Effects are drawn on a transparent 640×360 layer. The result is scaled ×3 with NEAREST to 1920×1080, so every pixel is a clean 3×3 block. The chef, his box and the timer are drawn at 1080p on top.
- **Palette logic:** warm amber light (lamp, fire, lantern, candle) against a cool blue night. Every scene is at night except the pancakes (video 15, sunrise: warm sun and lamp against cool blue mist), which keeps the same warm-against-cool rule. The reward is the brightest thing in the frame.
- **Font:** VT323 (`fonts/VT323.ttf`) for everything on screen.
- **Title:** "earnd", VT323 180 px, white, with a black copy offset +8/+8 at 80% for a shadow, dead centre, fading in 0.2–0.8 s and out 3.0–3.6 s, over the still blurred with a 3 px Gaussian (at 640×360) that clears over 0.6 s.
- **Chef portrait:** `ai/chef.jpg`, a green-screen pixel bust made once and reused in every video (never regenerate him: he is the channel's face). `simple.chef_bust()` regrids it to 160×90, keys the green (`g - max(r, b) > 70` → transparent, 25–70 → dark outline colour (40, 26, 32)), crops to the bounding box and scales ×6 with NEAREST: 618×540 px. He stands at x = 56, his bottom edge on the bottom of the frame, slides up over 0.6 s (ease-out) and bobs 6 px, stepping every 0.77 s (no smooth motion: it is a pixel character). Eyes closed, moustache, red neckerchief, tall white hat.
- **Dialogue box:** parchment panel `v3.panel(w, h)`: fill (236, 222, 188), 4 px dark edge (54, 36, 28), an inner 4 px line (196, 172, 128), square dark corner blocks. Top-left at (44, 36). Width = widest line + 120 px, height = 96 + 68 × lines. A small tab on its top-left reads **CHEF** (VT323 44, colour (150, 74, 40), tracking 4). Text is VT323 56, ink (52, 36, 28), left margin 56, line pitch 68. A block cursor follows the text and blinks (on a third of a second, off a third) once the line is done.
- **Typing:** `v7.schedule(lines, t0, seed, cps=14.5, gap=.75)`: about 14.5 characters a second with ±38% jitter per key, 1.5× pause after `. , : &`, 0.75 s between lines. Each key has a soft "thock" sound and each finished line a small bell note.
- **Timer:** drawn by ffmpeg `drawtext`, not Python. Digits VT323 88 px, white, 3 px border and 6/6 shadow in 0x1E120E, right edge 56 px from the right, y = 80. Label VT323 34 px, amber 0xFFD682, 2 px border, 4/4 shadow, right edge 58 px from the right, y = 46. Format MM:SS, counting down with `ceil`, so it shows 60:00 for the first second and 00:00 exactly at time's up. It fades in over 0.8 s.
- **Keep clear:** the top-right corner (timer) and the whole left third (chef and box). That's why every still is composed with the reward on the right.

## 3. The chef: his voice and his lines

He is a warm, slightly gruff diner chef. He is on the viewer's side, he doesn't nag, and he keeps his word: do the work, get the food.

Rules for writing his lines:
- **2 or 3 lines per appearance, each under about 44 characters** (the box must stay inside the left 60% of the frame). Plain words, short sentences, full stops. No exclamation marks, no emoji, no hashtags, no questions except a short opener ("Got work to do?", "Are you?").
- **He says "friend"** about once per appearance, never "guys", "everyone", "students" or the viewer's task.
- **He always names the deal:** work first, then this specific reward is yours. He names the reward by its everyday word (burger, bowl, cocoa, pizza, soup, the main, dessert).
- **The last intro line states the time**, matching the timer: "Ready in 60 minutes."
- **The closing lines are fixed in shape:** time's up + "You earnd it." (spelled that way, always), then the reward is yours, then "Like and subscribe. I'll save you a seat."
- He never talks about productivity, motivation, grades or hustle. He talks about food, the weather outside and the seat.

Every line used so far (reuse the fixed ones; write new openers per scene):

| Moment | Lines |
|--------|-------|
| Burger intro | "Sit down, friend. You've got work to do." / "Finish it, and this burger is yours." / "Ready in 60 minutes." |
| Cart intro | "Evening, friend. Got work to do?" / "Get it done. I'll fire up the grill." / "Your burger's ready in 60 minutes." |
| Cocoa intro | "Cold out there. Stay a while." / "Do your work. This cocoa will be waiting." / "Ready in 60 minutes." |
| Ramen intro | "Long day? Sit. Do your work." / "Finish it, and this bowl is yours." / "Ready in 60 minutes." |
| Pizza intro | "It's nearly done, friend. Are you?" / "Finish your work, and it's all yours." / "Out of the oven in 60 minutes." |
| Halfway (fixed) | "Halfway there, friend. Keep going." / "30 minutes, and it's yours." |
| Time's up (fixed) | "Time's up, friend. You earnd it." / "Go on. This {reward} is yours." / "Like and subscribe. I'll save you a seat." |
| Dinner, start | "Three hours, friend. Three courses." / "Finish the first hour, and the soup is yours." / "Starter's ready in 50 minutes." |
| Dinner, starter done | "Starter's up. You earnd it." / "Take ten. The main is next." |
| Dinner, hour 2 | "One down, friend. Two to go." / "The main's ready in 50 minutes." |
| Dinner, main done | "Main's up. Enjoy it." / "Take ten. Dessert is last." |
| Dinner, hour 3 | "Last one, friend. Finish strong." / "Dessert's ready in 50 minutes." |
| Dinner, end | "Time's up, friend. You earnd all three." / "Enjoy it. Stay as long as you like." / "Like and subscribe. I'll save you a seat." |
| Pie intro | "Evening, friend. The pie's still hot." / "Do your work while it cools." / "It's yours in 60 minutes." |
| Harbour intro | "Bit of drizzle, friend. Pull up a stool." / "Finish your work. The fish and chips wait." / "Ready in 60 minutes." (end line 2: "Go on. Fish and chips, all yours.") |
| Long session, start | "Seven hours, friend. A long one." / "Work an hour, rest ten. Tea's on me." / "First break in 50 minutes." |
| Long session, each break | "One hour down. Good start, friend." / "Have a cookie. Back in ten." (a different pair every hour) |
| Long session, each new hour | "Back to the books, friend." / "Next break in 50 minutes." |
| Long session, end | "Time's up, friend. You earnd it." / "Seven hours. The tea and cookies are yours." / "Like and subscribe. I'll save you a seat." |
| Cider intro | "Evening, friend. The cider's hot." / "Finish your work, and the donuts are yours." / "Ready in 60 minutes." (end line 2: "Go on. Donuts and cider, all yours.") |
| Christmas intro | "Christmas Eve, friend. Snow's falling." / "Finish your work. The cookies will wait." / "Ready in 60 minutes." (end line 2: "Go on. The gingerbread is yours.") |
| Morning session | "Morning, friend. Sun's just up." / "Three hours of work, then pancakes." / "First break in 50 minutes." |

Every line of videos 7-11 is in `scenes2.py`, and of videos 12-16 in `scenes3.py`.

The same voice writes the titles, the description hook, the pinned comment and replies to comments ("Good work, friend. It's yours.").

Gio's original four steps, used in every description and the channel description:
1. Start the timer. 2. Finish your work/study. 3. Grab yourself a burger & fries. 4. Like and subscribe to earnd :)

## 4. The still: prompts and rules

Gio's standing rule is **no AI-generated video footage**. For earnd he approved **AI-painted stills** ("Okay go give it a try", then "these 5 are good"), because many rounds of hand-coded pixel art all looked wrong to him. So: the still is AI-painted, everything that moves is hand-coded. Never generate video clips, and never use an image model for the timer, the box or text.

- **Tool:** ElevenLabs `creative_generate_image`, model `gpt-image-2.5-sunburst`, quality high, 16:9, 1K (1280×720), one image per call (about 190 credits; a reference edit about 433). Don't re-run a call to retry: it charges again. Tell Gio the credits spent.
- **Every prompt = STYLE + scene + COMPOSITION + LIGHT + NEGATIVE.** Use these word for word:
  - STYLE: `Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game.`
  - COMPOSITION: the reward `sits in the right half of the frame`; `The left third of the frame is the dark rainy window [or alley, wall, snowy window], quiet and uncluttered.`
  - LIGHT: `Dramatic warm light against cool blue night, cosy and still. Wide 16:9 composition.`
  - NEGATIVE: `No text, no letters, no logos, no watermark, no people.` Add `no characters or kanji` for Asian settings and `no signs with writing` for streets. Say lanterns are `plain ... with no writing`.
- **Scene sentence recipe:** place (small empty diner, log cabin, ramen stall, rustic kitchen) + close view of a counter or table + what is outside (rain on glass with blurred blue and teal city lights, snow on pines, wet alley) + the reward described in 3 or 4 concrete parts (`one big cheeseburger with lettuce, tomato and melted cheese on a white plate, next to a red paper carton of fries, softly steaming`) + its warm light source (`a single warm amber pendant lamp`, a candle, a lantern, the oven fire).
- **Full example (burger):** `Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game. Night-time interior of a small empty diner. Close view of a wooden counter beside a large window; rain runs down the glass and blurred city lights glow blue and teal outside. On the right half of the frame, on the counter, sits one big cheeseburger with lettuce, tomato and melted cheese on a white plate, next to a red paper carton of fries, softly steaming, lit from directly above by a single warm amber pendant lamp. The left third of the frame is the dark rainy window, quiet and uncluttered. Dramatic warm light against cool blue night, cosy and still. Wide 16:9 composition. No text, no letters, no logos, no watermark, no people.`
- **The chef portrait prompt** (already made; only if `ai/chef.jpg` is lost): `Pixel art character portrait bust for a retro RPG dialogue box, large chunky pixels, clean dark outline, limited palette. A friendly stout diner chef: tall white chef hat (toque), brown moustache, rosy cheeks, eyes closed in a warm contented smile, white double-breasted chef jacket with a red neckerchief. Head and shoulders only, centred, facing the viewer, filling most of the frame height. Background: one flat solid pure green colour (#00FF00) with no gradient, no shadow and nothing else in it. No text, no letters, no frame, no watermark.`
- All sixteen scene prompts, the three dinner edits and the chef prompt are in `PROMPTS.md` in the kit. Read it before writing a new one.
- **Several plates on one table (the dinner):** generate the first plate normally. Make the others as **reference edits** of it so the table, window and lamp don't move: `creative_add_flow_asset_node(generation_id=<first image>)`, then `creative_generate_image(flow_id, connect_from=[that node], prompt="Change: ... Preserve exactly: ... Constraints: ...")`. List everything to keep under "Preserve exactly" (table, window and city view, lamp, candle, chair, background, framing, lighting, the 16-bit pixel art style with chunky pixels). Give sizes in relative terms ("about half the height of the old cake, clearly smaller than the coffee cup").
- **Look at every still before using it.** Reject: any lettering or pseudo-writing, a person other than the chef at his cart, a reward that is small or off to the left, a bright or busy left third, a busy top-right corner, mushy non-pixel rendering.
- **Variety is a rule, not a nicety** (section 11): each new video is a different place, a different reward and a different weather or light source. Not every scene needs rain ("you CAN do some without rain at all eg. the pizza one").

### Getting the image into the workspace

The shell can't reach `elevenlabsusercontent.com` (the proxy answers 403). Don't route around it in the shell. What works:
1. `creative_get_flow_run_status` once, to get the image's `content_url`.
2. In the built-in browser (`browser_repl`): open the URL in a tab, `page.setViewportSize({width:1280,height:720})`, replace the body with one `<img>` at 1280×720 with `image-rendering:pixelated` and no margin, then `tab.screenshot()`.
3. The screenshot is saved as a JPG whose path the tool prints as "[Image source: …]". `cp` it to `ai/<key>.jpg`.
4. `setViewportSize(null)` and close the tab. Each `browser_repl` call may start a fresh sandbox, so redeclare variables with `var`.

Since the afternoon of 24 Nov 2026 the shell can download `content_url` directly (`curl -o ai_png/<key>.png '<content_url>'`, then save as `ai/<key>.jpg`). Try that first; the browser route above is the fallback. The easiest way to get the URL: `creative_get_generations(flow_id, [generation_id])` (no credits) shows a preview to judge and gives `full_res_url`, signed for 2 hours. The model's defaults are already 16:9, 1K, high, so `creative_generate_image(model_id='gpt-image-2.5-sunburst', generations_count=1, prompt=...)` is all it takes; fire all five calls at once.

## 5. Animating a scene

Effects live in `simple.py` and draw on the 640×360 layer. Coordinates are in those native pixels. Run `python3 grid.py <key>` to get the still with a labelled 40 px grid, look at it, read the coordinates off, then `python3 grid.py <key> fx` to check placement.

| Effect | Call | Use |
|--------|------|-----|
| Rain | `Rain((x0,y0,x1,y1), n=60, seed=1, col=(150,178,226,150))` | 1 px streaks inside a window or open-air rectangle. 60–90 drops for a big window, 20–26 for a small one. Lower the alpha (105) for open street rain. |
| Snow | `Snow((x0,y0,x1,y1), n=46)` | drifting 2–4 px flakes in a window |
| Steam | `Puffs(x, y, height=80, n=7, spread=10, speed=.16, size=7, a=64, col=(236,236,244))` | soft ellipses rising from (x, y) just above the food. One or two per dish; the second smaller and fainter (a=44–50). |
| Lamp or fire glow | `Glow(cx, cy, rx, ry, col=(255,190,110), peak=70, speed=7, seed=0)` | additive flicker over a light source. Lamps: peak 50–64, speed 5–9. Table bounce light: a wide, weak glow (peak 26–30, speed 4–5) under the lamp. Lanterns red-orange (255,110,70), slow (speed 2–2.6). Fires (255,150,60), peak 70–80. |
| Candle | `Flame(x, y)` | a 9 px two-tone flame on a painted candle |
| Embers | `Embers((x0,y0,x1,y1), n=16)` | single orange pixels rising and fading near a fire |
| Grill flames | `Fire(x0, x1, y, hmax=36, n=5)` | only for small, open flames (the cart's grill) |

Rules learned the hard way:
- **Never draw `Fire` over a painted fire.** It looked like "a row of yellow teeth". Painted fires (cabin hearth, pizza oven) get `Glow` + `Embers` only.
- Keep motion slow and small. The picture should feel still. Nothing moves in the left third except rain or snow.
- Each scene is one entry in `simple.SCENES` (`title`, `fx=lambda: [...]`, `glows=lambda: [...]`) plus one in `hourly.EXTRA` (`reward`, `intro` lines, `amb` list, `music=(palette, base)`). The six existing entries are the worked examples.
- **More effects** (in `scenes2.py`, periodic from the start): `Fireflies(rect, n)` (drifting, pulsing yellow-green points, used on the pie), `Twinkle(rect, n, key=...)` (stars placed only on sky pixels of the painting, the campfire), `Drift(rect, n, direction)` (snow streaming sideways past a moving train window), `Shimmer(cx, y0, y1, spread, n)` (moonlight glinting on water, the harbour). Scenes 7-11 and their one-hour and long-session settings live in `scenes2.py`; copy that file's pattern for new scenes. `scenes3.py` (videos 12-16) adds `Fall(rect, n, cols=LEAVES or PETALS, drift)` (leaves or petals tumbling down short slanted paths and fading in and out), `Bulbs(rect, key, n)` (fairy lights found on the painting as bright warm points, each swelling on its own cycle) and `Windows(rect, key, n)` (lit city windows found on the painting that go dark for a while). hourly.py imports scenes3 and merges its `SESSIONS` into `scenes2.SESSIONS`, so `session.py` finds them; a new batch gets its own `scenes4.py` the same way.
- **Everything must loop in 24 seconds.** `hourly.py` swaps in periodic versions of every effect: angular speeds are rounded to whole cycles per 24 s (`om(w)`), and fall speeds to a whole number of rectangle heights per 24 s. `python3 hourly.py check <key>` must print `loop diff 0`. A new effect needs a periodic version there too, and any effect whose phase is `t * speed` should start its draw with `t = t % P` (a float sum can land a hair off a whole number at t = P and flip one pixel; this broke the harbour's loop check until fixed).

## 6. Sound

**Claude can't hear.** Everything here was shaped by measurement, and Gio then judged it by ear. Say so every time you deliver audio, and tell him which moments to listen to (first minute, the halfway chime, the last minute).

**Never rebuild a full video to try a sound idea.** Send a 60 to 90 second mp3 first (`python3 sample.py <key>` builds the real opening of a video: music, bed, typing, chime), get a yes, then rebuild. When he says it sounds bad and can't say why, send the parts separately (`stems.py`: music alone, fire alone, rain alone) and ask which numbers are bad. That is how the rain was found. Two full rebuilds were wasted before this rule ("we are wasting credits").

### Headphones first

Gio listens on headphones, and the first mixes were "TERRIBLE on headphones" while passing on speakers. What was wrong, and the rules that fixed it (all in the kit's code now):
- **One room for both ears.** The old reverb gave each ear its own unrelated noise tail, so every note sat at a different level in each ear (up to 9.5 dB apart) and hopped around the head. `music.reverb` now keeps the bass dry (send high-passed at 180 Hz), uses one shared tail plus a smaller differing one (`width=.45`), an 18 ms pre-delay, and 0.7 of the old wet level.
- **Bass identical in both ears.** Unrelated low end in the two ears feels like pressure on one side. Beds go through `amb2._centre_lows` (everything under 150 Hz is the same left and right) and the rumble or roar is generated once.
- **Nothing hard in one ear.** Every drop and crackle is placed between the ears (`amb2.PANS`, at most about 6 to 10 dB louder on one side), never in one ear only.
- **No saturation on the mix.** The old `tanh` on every song and on the final file added grit to chords. `music.master` only sets level and fades; `music.soft_limit` touches peaks above 0.8 only.
- **Band-limited oscillators.** Naive pulse, triangle and saw waves alias (gritty) and the pulse carried a DC offset. `audio3.soft_tone` and `music.saw` are sums of sines.
- **No vinyl crackle or hiss** in the music. Clean reads better on headphones, and he hears hiss as static.
- **Beds sit far away.** With everything centred, crackles and taps read as glitches in the music ("the fire and the music are too close"). `amb2.far()` makes a bed duller, wider and roomy; `hourly.FIRE_GAIN = RAIN_GAIN = 0.42`. Fire: `far(x)` with fewer crackles and pops (pizza `crackle=.55, pops=.12`). Rain ("rain A, soft and distant", his pick over a steady shower and slow drips): `far(x, 3000, .5, .9)`.
- **Sparse plucked palettes need a narrower room.** The kalimba first measured 3.3 dB between ears (95%) on the night train; `reverb(..., width=.2)` brought it to about 1 dB and the train's sound was rebuilt with `python3 session.py remux train`. The same happened to the felt piano (up to 5 dB on the library's first hour: now `width=.1`, about 1.3 dB) and the music box (about 2.6 dB: now `width=.2`, about 1.3 dB); the library and campfire sound was rebuilt with these. The harp followed on 25 Nov (up to 2.75 dB on the pancakes video: now `width=.25`, under 1.7 dB). Every plucked palette now has a narrow room; `guitar`, `night`, `lofi` and `trio` measure fine at the default. Measure every hour of a long video, not just the first, at several points per hour (it changes from song to song), and when a palette reads over 2 dB, test narrower widths on that palette alone with the music only before rebuilding anything.
- **The echo was the "static" (25 Nov 2026).** Gio: "the music is PERFECT but there's like a static sound in every single one... it's not the fire/rain and it's not the piano... it's literally the WHOLE time... it hurts the headphones". The cause was `music.reverb`: its tail was noise low-passed at 4.5 kHz that kept its highs for the whole t60, so every bright note attack (music box, kalimba, harp, guitar, piano hammers) turned into a 2-3 s hiss, and with notes every half second the hisses overlapped into a constant layer. On the felt piano the echo had more 5-9 kHz energy than the piano itself. It is not in the mix bus: subtracting the clean song from a finished video left nothing but codec noise (-42 dB). Fix, now the default (`music.DARK_ROOM = True`, `DAMP = 1800`): the long tail is low-passed at 1.8 kHz (4th order), a bright part dies 7 times faster (t60 x 0.14), the warm part below 1.8 kHz is scaled to exactly its old level, the part that differs between the ears is high-passed at 300 Hz, and every room's width is halved (without the hiss filling both ears equally, the same width read 2-3.6 dB between ears on the chip pool and the cart; half reads 0.7-1.9). The echo's 2.5-9 kHz energy dropped 14-20 dB; notes, instruments and loudness are unchanged. `DARK_ROOM = False` rebuilds the old sound bit for bit. Gio heard 20 s before/after pairs and the real first minute of the Christmas video (`samples/static/`). Videos 14-16 were made with it; Gio then said "you have my permission to delete and redo all the ones with the bad sound", so videos 1-13 got a sound-only rebuild (`run_static_fix.sh`: posting order, new version names, check, push) and every old-sound file was deleted from `earnd-masters`. **Trap:** videos 1-5 take their music from a cache of 24 rendered songs (`hourly.POOL`: `audio_h/soft_pool_*.npy` while `music_long.SOFT_CB` is True, `audio_h/pool_*.npy` for the old chords), which a remux reuses as is: after any change to the music code, delete those files and rebuild them (`python3 hourly.py songs 0 1 ... 11` and `songs 12 ... 23` side by side, about 6 minutes), or the "new" version comes out bit for bit identical. Always compare a rebuilt file with the old one (a 60 s subtraction) before pushing. When he says something hisses "the whole time", measure the echo first: `/tmp`-style wet/dry band comparison (patch `M.reverb` to return only the wet or only the dry part) shows it in a minute.
- **The chip chords and bass were the last "static" (25 Nov 2026, evening).** After the echo fix Gio still heard it on the first five videos ("nope nope nope. It's TERRIBLE"), and he asked for the method that found it: *"start with DEAD silence and send me one version EACH where you add ONE thing, ill tell you the number where it goes from good to bad."* `layers.py` does exactly that on the pizza song (pool song 20, 30 s where every part plays): 01 silence, 02 + soft chords, 03 + bass, 04 + bells, 05 + melody, 06-08 + kick, snare, hat, 09 + echo, 10-13 + fire roar, hiss, crackles, pops, 14 + the fire room, 15 the real video; every layer at exactly its level in the video. His answer: **"its literally 2 and 3 its the soft chords"** (and the bass). The chords were a narrow band-limited pulse (duty .18, harmonics up to 6 kHz) held for the whole bar, three notes at once, so the buzz never stopped; the bass was a triangle at .16, the loudest thing in the song. Without them it felt "empty", so they came back changed (`music_long.SOFT_CB = True`, his pick "17" of two 90 s clips, then a 10 minute pizza test he approved with "THIS time you've ACTUALLY done it"): chords as a soft triangle pad, low-passed twice at 1.2 kHz, 0.6 s swell in, 0.9 s out, through half the echo (`reverb(pad, 2.2, .15)`), 8 dB under the old chords' RMS (their 2-6 kHz buzz is 26 dB lower); bass as a round sine with 0.25 of the 2nd and 0.08 of the 3rd harmonic, 40-700 Hz, notes under C2 folded up an octave, dry and dead centre, 7 dB under the old bass. Loudness unchanged (-18.0 LUFS vs -18.1), 30-150 Hz correlation 1.00. Videos 1-5 became `-v6` (`run_soft.sh`: sound-only remux onto the v5 pictures). The other palettes were checked and left alone: none has a pulse or a triangle bass, their pads (`music.pad`) are already low-passed at 700-900 Hz and their bass is the round `course_music.bass`; a band-energy comparison of every video against the approved pizza test showed none near the old pizza's shape. **Lesson: when Gio can't name what hurts, stop guessing and send the layer ladder.** It found in one round what four rebuilds missed. A changed bed room (`amb2.FAR_DARK`, a darker fire/rain room) was tried on the way and he called it TERRIBLE: it stays `False`.
- **Measure before sending:** `python3 hpcheck.py <file> <start> <seconds>`. Targets: 30 to 150 Hz correlation at least 0.97; level difference between ears within about 2 dB for 95% of the time (the bad mixes read 0.27 to 0.73 and 5 to 7.5 dB).

### Music: different in every video

Gio, after the first five: *"from now on, the music needs to be different, like they are all the same."* The first five share a 24-song pool (`music_long.py`, the "chip" palette: a soft triangle pad (since 25 Nov 2026; it was buzzy pulse chords), a round centred bass, bell arpeggio, triangle or sine lead, light drums; the vinyl crackle was removed). He approved them in this form, so they stay as they are. **Every video after them gets its own sound.**

`earnd_music.py` holds the system:
- A **palette** is a set of instruments. A song is fully decided by (palette, song number): key, tempo, chord progression and a generated pentatonic tune all come from that seed. Form: intro, A, A, B, A, B, A, outro; 155–250 s per song; each normalised to −21 dB RMS; 2 s of air between songs.
- Palettes: `folk` (fingerpicked nylon guitar, a wooden flute on the tune, a soft upright bass, no drums, 70-84 bpm; added for video 12; the flute is additive sines with a delayed vibrato and no breath noise, so no hiss; measured about 0.9 dB between ears), `felt` (felt piano alone, slow waltz or ballad), `trio` (rhodes, upright bass, brushes, with a nylon guitar, rhodes or vibes lead), `musicbox` (music box over warm pads), `guitar` (one fingerpicked nylon guitar), `night` (rhodes chords and vibes over a pad, no drums), `kalimba` (kalimba ostinato and tune over a pad and sine bass, no drums, 84-98 bpm), `harp` (rising harp arpeggios over a slow string pad and a cello root, 58-70 bpm, every other song a waltz), `lofi` (wobbly rhodes 7ths, round bass, soft kick, rim, very soft swung hats, 68-80 bpm), `chip` (the old pool).
- All palettes pass `hpcheck.py`. `folk` was first used in video 12 without Gio hearing it first (a 90-second test of the cider video went to him as the preview). `guitar`, `night`, `kalimba`, `harp` and `lofi` were first used in videos 7-11 without Gio hearing them first (he was away and said "I trust you"); a 3-minute preview of the five (`samples/earnd-new-music-preview.mp3`) was sent to him. If he dislikes one, swap that palette in `SESSIONS` / `EXTRA` and rebuild only the sound.
- Synthesis cost: about 0.03 to 0.07 CPU-seconds per second of music. The pad's band-limited saw is a one-cycle table read with a phase counter and the harp is additive; the earlier sum-of-sines saw and Karplus-Strong harp were 4 to 5 times slower and made a 7 hour score take hours.
- **`LEDGER`** at the top of that file records which (palette, base) each video used. A new video takes a pair nobody has used: pick a palette the last two uploads didn't use, set `base` to the next free hundred, write it in `hourly.EXTRA[key]['music']`, and add the line to the ledger. The dinner used `felt`, `trio` and `musicbox` from base 0, one per course; videos 7-11 are in the ledger with their bases, and the ledger lists the next free base for every palette.
- A multi-part video uses a different palette for each part.
- A new palette is welcome when Gio wants a new mood. Build it from the instruments in `course_music.py` (`felt`, `bass`, `nylon`, `mbox`, `brush`) and `music.py` (`rhodes`, `pad`, `piano`, `kick`), reuse `course_long.plan / phrase / tune / finish`, then run `python3 earnd_music.py <palette>` and compare its band energies with the existing ones (most energy between 150 Hz and 2 kHz, almost nothing above 6 kHz).

### Ambience: events, never hiss

The first rain and fire beds were filtered noise, and Gio heard them as static ("the rain and the pizza sounds like static"). `amb2.py` builds them from **sparse events** instead:
- `rain(n, seed, kind, level)`: thousands of separate drops. Poisson-timed impulses with clipped log-normal sizes, each convolved with a short band-limited decaying kernel, plus occasional sine-blip drips. `kind='window'` (taps on glass), `'awning'` (duller thuds on canvas), `'street'` (open rain on stone).
- `fire(n, seed, level, roar, crackle, pops)`: a low fluttering roar plus sharp crackles and rare pops.
- The test: `python3 hourly.py ambtest <key>` prints the bed's RMS and **kurtosis**. Gaussian hiss has kurtosis 0. The approved rain beds measure about 1.3–1.7 and RMS about −37 dB; fire 11–27. If a new bed comes out near 0, it is static again.
- Levels in use: rain `level=.016`; fire `.006` under rain (the cart), `.012` (cabin), `.015` with `roar=.85` (pizza oven). The bed is 183 s long, made loopable with a 3 s cross-fade, and repeated.
- **The bed sits well under the music.** Gio: "make the rain slightly quieter, more emphasis on the music, that should be the main focus." After `far()`, beds are scaled by `hourly.RAIN_GAIN` / `FIRE_GAIN` (0.42, about 7.5 dB under the first mixes). The `level=` numbers above are the pre-gain values. The current files are listed in the table at the top. If he asks for more or less rain, change the gain, send a sample, then rebuild only the sound with `remux`; never touch the picture for a sound change.
- **Match the bed to the picture**: rain only where rain is visible, fire only where there is a fire, and it is fine to have no rain at all.

### The rest of the mix (`hourly.Hour.audio`)

- Music ducks to 60% while the chef's box is on screen (0.5 s ramps).
- Typing "thocks" follow the exact character times; a small bell note ends each line (`v7.typing_bus`).
- Three-note chime (E5, A5, E6) when the timer starts and, at 80%, at halfway; a bell (two glass clinks + the chime, `hour.bell(.4)`) at time's up.
- 1.5 s fade in, 4 s fade out. AAC 160 kb/s stereo, 44.1 kHz.
- Measured loudness of the approved `-v4` hours: about **−18.3 LUFS integrated, true peak about −4 dBFS** (the first mixes were −21; the clean mix reads louder at the same RMS and he approved it from samples). Keep new videos within a dB of that and don't make them louder without asking.
- No sudden sounds, ever. Nothing in the hour may be louder than the bell at the end.

## 7. Building

Workspace needs Python 3 with PIL, numpy, scipy, and ffmpeg. Two slow cores are enough.

```
EARND_MIN=1 ./make_hour.sh <key>     # 90-second test of the whole structure -> out_full/test-<key>.mp4
./make_hour.sh <key>                 # the real hour -> out_full/earnd-<title>.mp4   (about 20 min)
EARND_TEST=1 ./make_dinner.sh        # short test of the three-course video
./make_dinner.sh                     # the real three hours (about 50 min, about 1 GB)
python3 hourly.py info <key>         # TS / TH / TE / DUR and the segment list
python3 grid.py <key> [fx]           # the still with a coordinate grid, for placing effects
```

How an hour is built without rendering 108,000 frames in Python (`hourly.py`):
1. **Loop:** 24 s of the animated scene at 15 effect-fps (360 frames) → a **lossless** clip (`libx264 -preset ultrafast -qp 0 -g 15`). It must be lossless: a lossy loop makes every "identical" frame slightly different and the hour comes out 300 MB bigger.
2. **Bodies:** ffmpeg repeats that loop and draws the timer: `loop=loop=-1:size=360:start=0,setpts=N/15/TB,<drawtext timer>,fps=30`, cut to the body's length. A body must **start on a multiple of 24 s** so it lines up with the Python-rendered parts.
3. **Chef moments** (intro, halfway, end): rendered frame by frame in Python at 30 fps (effects still sampled at 15 fps so they match the loop), piped into ffmpeg through the **same** drawtext filter with a time offset, so the timer never jumps at a join.
4. All segments are MPEG-TS with identical settings: `-c:v libx264 -preset veryfast -crf 26 -pix_fmt yuv420p -g 600 -bf 2`. The long GOP matters: the picture barely changes, and keyframes every 2 s were costing 45% of the file.
5. Join with the concat demuxer and `-c:v copy`, add the audio as AAC 160k, `-movflags +faststart`.

Segments of an hour: `intro` (py, 0 → B0), `body1` (loop, B0 → TH−1.5), `half` (py), `body2` (loop → TE−2), `end` (py → DUR). The dinner (`courses3h.py`) is the same idea with three loops, seven Python parts and six bodies; `python3 courses3h.py info` lists them.

Speed and size on the 2-core box: x264 at 1080p30 runs about 4–4.6× real time, so an hour takes about 15 minutes of encoding. Sizes at crf 26: 280–380 MB per hour (rain scenes are the big ones).

Long sessions: `./make_session.sh <key>` (loop, audio hour by hour straight into `work/<key>.pcm`, Python parts, bodies with `.done` markers so a stopped render resumes, mux). The sound is raw 16-bit PCM, not WAV: **a WAV can't pass 4 GB, which is 6 h 45 min of 44.1 kHz stereo**; the 7 hour library broke on it at 6:46. Every hour's sound is built on its own, so `python3 session.py audio <key> <hour>` keeps the hours before `<hour>` in the file and rebuilds from there (hour 7 alone takes about 2.5 minutes). The script runs with `pipefail`, so a failed step stops it. Before the full render run `python3 session.py loop <key> && python3 session.py test <key> 120`: it encodes two minutes of a body and prints the size estimate. **GitHub LFS refuses files over 2 GB**, so a 7 hour video must come in under about 1.9 GB: the library needed `EARND_CRF=29 EARND_ABR=128k` (rain on a big window is the costly motion). Measured: train 3h 0.81 GB at crf 27, campfire 5h 0.83 GB at crf 27, library 7h 1.57 GB at crf 29 / 128k (1.68 GB after its sound was rebuilt at the standard 160k). Videos 12-16 at crf 27 (no bed, gentle effects): 1 h 175-235 MB, rooftop 2 h 304 MB, pancakes 3 h 397 MB, tea house 4 h 629 MB. Render times on the 2-core box: about 15 minutes per hour of video.

Env switches: `EARND_MIN` (timer minutes for an hour video; anything but 60 writes `test-<key>.mp4`), `EARND_CRF` (default 26 for hours, 27 for the dinner), `EARND_TEST` (short dinner), `EARND_MUSIC=palette:base` (overrides a video's music, e.g. `EARND_MIN=1 EARND_MUSIC=guitar:0 ./make_hour.sh pizza`, for sending Gio the same minute in two palettes).

**Changing only the sound:** `python3 hourly.py remux <key> <current mp4> <tag>` rebuilds the audio and copies the video stream of the current file untouched into `earnd-<title>-<tag>.mp4` (about 2 minutes per hour); for the dinner, `python3 courses3h.py remux <current mp4> <new mp4>` (about 10 minutes); for a long session, `python3 session.py remux <key>` (rewrites `out_full/earnd-<title>.mp4` in place; about 4 minutes per hour). **Changing only the picture:** re-render the segments and take the audio from the previous final with `-map 0:v -map 1:a -c copy`.

## 8. Before delivering

- `hourly.py check` printed `loop diff 0`.
- Pull frames with ffmpeg and **look at them**: 0:02 (title), 0:09 (chef typing), 0:20 (timer just started at 59:5x), 30:00 or the halfway second + 3, a random mid-body frame, time's up + 4 s, and the last second (black). For the dinner also both picture cuts ± 2 s and each BREAK start.
- The timer on a mid-body frame equals `TE − t` to the second.
- No effect draws over the chef, the box or the timer; steam rises from the food, not beside it.
- `ffprobe`: video and audio durations match within 0.1 s; 1920×1080, 30 fps, yuv420p.
- Wait for the mux to finish before probing ("moov atom not found" just means it is still writing).
- Loudness: `ffmpeg -t 600 -i file -af ebur128=peak=true -f null -` should land near −18 LUFS, peak under −3 dBFS. Then run `hpcheck.py` on a minute from the middle (section 6, Headphones first).
- Say plainly what you couldn't check: you can't hear it.

## 9. Delivery

- **The chat's file tool takes at most 400 MiB per file.** An hour at crf 26 usually fits (280–380 MB). If one doesn't (cart and ramen came out at 419 and 425 MiB), rebuild its segments with `EARND_CRF=28` (351 and 362 MiB) instead of starving the audio.
- **The three-hour file is 1.16 GB** (1,161,907,570 bytes; sent on 24 Nov 2026 as three parts of 380, 380 and 348 MiB). Either write it to a folder on Gio's Mac through the device bridge if one is connected (parts under 400 MB each, then join them there), or run `./split_for_chat.sh <file>` and send the parts with the one-line `cat` command from `JOIN.txt`. Always give the expected byte size so he can check the join.
- **Masters go on GitHub** (Gio, 24 Nov 2026: "you can just upload to Git"): repo `giovcristiano/video-assets`, branch `earnd-masters`, Git LFS for `*.mp4`, one file per video in the branch root, listed in that branch's README with size, sha256 and a raw download link (`https://github.com/giovcristiano/video-assets/raw/refs/heads/earnd-masters/<file>`); `masters_readme.py` in the kit writes that README. The kit (engine, stills, prompts, skill, upload kit) is the branch `earnd-kit`. Attach the repo with push access, work in a fresh folder (`git init`, add the remote, `git fetch --depth 1 origin <branch>`), add only the named files (never `git add .`), push, then confirm each LFS object with the batch API (`POST …/video-assets.git/info/lfs/objects/batch`, operation download, expect a download action). A 1.2 GB file uploads in under a minute. Send the one-hour files in the chat as well when he says "send it here"; the long files go on GitHub only, with the link in the reply and on the kit page's Upload step. `./push_master.sh <file>` does it all for one finished file: moves it into the light checkout, rewrites the README (`masters_readme.py`, which reads LFS pointers so the old files never need downloading), commits, pushes, confirms the LFS object, and deletes the local LFS copy.
- File names: `earnd-<n>-<kebab-title>.mp4`; a re-delivery gets `-v2`, `-v3`. Keep the previous version until he approves the new one.
- Background renders stop a few minutes after a reply ends, so stay on the task until the file is sent. Give an honest ETA.

## 10. Upload kit

Same house format as Gio's other channel kits: a page with one tab per video, every Studio field in the order Studio asks, Copy buttons, tick boxes; plus a Launch plan tab and a Channel page tab. Source in `upload_kit/source/`:
- `content.py`: every word per video, in a dict `V[key]`. It imports the engine and reads the real timeline and the chef's typed lines, so chapters and captions can't drift from the file. It validates (titles ≤ 100 characters, description ≤ 5,000 bytes and no angle brackets, tags ≤ 500, chapters start at 0:00 and are ≥ 10 s apart, card teaser ≤ 30, no em or en dashes anywhere he copies from) and writes `data.json`, `site/captions/*.srt` and `text/*_description|_titles|_tags|_pinned_comment.txt`.
- `build.py`: channel description, keywords, banners, posting order, where each file is → `site/index.html` from `template.html`.
- `cleanthumbs.py` (in the engine folder): the thumbnails (see below). `thumbs.py`: profile picture and banners, and the old text thumbnails (no longer in the kit).
- Run: `python3 cleanthumbs.py && python3 branding.py && python3 upload_kit/source/content.py && python3 upload_kit/source/build.py`. Publish `site/` as an artifact (index.html plus `img/`), declare the `downloads` capability, and put the same files in the kit zip. To add a video, add one entry to `V` and `ORDER`, one row to `plan` in build.py, one line to `VIDEOS` in cleanthumbs.py (number, key, and the close-up centre on the food in native 640x360 pixels: look at a frame and put it on the food and its steam).

Per video:
- **File** and length.
- **Titles:** A = the chef's own line + ` | 1 Hour Study Timer` ("Finish your work. This burger is yours. | 1 Hour Study Timer"). B = search title in Title Case ("1 Hour Study Timer with Rain and Cosy Music | Pixel Art Diner"). C = curiosity, sentence case ("The chef won't serve this burger until you finish your work"). Two spares.
- **Description:** two-line hook in the chef's voice; one paragraph on what the hour is (place, weather, reward, that he sets the timer, checks in at halfway and tells you when it's yours); HOW IT WORKS (the four steps); CHAPTERS; GOOD FOR; ABOUT EARND; CREDITS AND DISCLAIMER; three hashtags.
- **Chapters:** hour = `0:00 The chef sets the timer`, `TS 60 minutes of focus`, `TH Halfway there`, `TE Time's up. It's yours.` Dinner = seven (start, three work blocks, two breaks, enjoy). Long sessions = start, then for every hour `Hour k of n: 50 minutes of focus` and `Break (10 minutes)`, the last break `Time's up. It's yours. (10 minutes)` (the train says `Stop k of 3` and `Tea break`); `content.py` builds them from the timeline.
- **Credits and disclaimer (same on every video):** music original, composed and synthesised in code for earnd, no library, no samples; rain, fire and typing synthesised; artwork painted with AI image tools and animated by hand in code; the chef is fictional and the food is pixels; independent channel, not affiliated with any restaurant or food brand.
- **Thumbnails (Gio, 25 Nov 2026: "no text, just the visuals from the video itself without the timer"):** `cleanthumbs.py` renders real frames of the scene (the painting plus its glows, flames, rain, snow and steam at t = 7.3 s), no timer, no box, no words, 1920×1080 JPG under 2 MB: `close` (a 2× close-up on the food: a 320×180 window ×6, so the pixels stay square), `scene` (the whole frame ×3) and `withchef` (the whole frame with the chef bust where he stands in the video, bottom-left at x 56, without his box). The cart gets no `withchef` (he is already in the painting); the dinner shows a different course in each (scene = main, close = dessert, chef = starter). First pick is `close`. Files: `upload_kit/thumbnails/<n>-<title>-1-scene|2-close|3-chef.jpg` plus `contact.jpg`, and copies as `site/img/<key>_close|scene|withchef.jpg` for the page. Also on `earnd-masters` under `thumbnails/`. The old text thumbnails (`chef`: still, chef, two-line box, timer; `timer`: WORK FOR / 60:00 / THEN EAT; dinner `courses`) are retired.
- **Tags** under 500 characters: specific ones first ("1 hour study timer", the weather, the food), then the shared base list.
- **Captions (.srt):** one cue per line the chef types, prefixed `[Chef]`, on when he starts typing it.
- **Pinned comment:** the chef asks what they're working on this hour.
- **Card:** one only, 3 s after time's up, to another earnd video. Nothing may pop up during the work.
- **End screen:** last 15 s, elements on the right half (the chef owns the left).
- **Studio answers:** not made for kids (a cartoon chef can make YouTube suggest otherwise); category Education; **altered content: Yes** (see section 11); mid-roll ads off once monetised.

Channel page: name `earnd`, handle `@earnd` (unchecked). `python3 branding.py` makes **10 profile pictures** (800×800 PNG: the chef at 7× on a lamp glow, or on a darkened 200×200 crop of a scene ×4 with a warm glow behind his head; pick = 01 lamp glow) and **10 banners** (2560×1440: a scene darkened, the chef standing straight in it on a warm glow, native sprite ×5, his jacket running past the bottom of the centre 1546×423 strip so phones and desktops cut him there like the video frame does, below the strip a fade to dark for TVs; "earnd" and a short line beside him; lines under about 30 characters). Never put him inside a frame or picture (Gio: "put an actual photo of the chef not him in a photo like that it looks weird"), and never on the cart scene, which already has him in the painting. Banner 05 (pizza) is the exception Gio asked for: no chef, "earnd" and "Finish your work, / then enjoy your meal." dead centre, and the painting shifted 450 px left (`thumbs.banner_centre`, `CENTRE` in branding.py) so the oven fire, which sits at the painting's right edge, is inside the strip phones show; the uncovered far right fades to black. Long lines go on two rows rather than shrinking. Both sets are on the Channel page tab of the kit page with Save buttons.

## 11. YouTube rules that shape the format (checked November 2026; re-check before relying on them)

- **Altered or synthetic content:** YouTube requires disclosure for realistic altered or synthetic content. Clearly unrealistic or animated pictures are exempt, and so is AI help with scripts, titles and thumbnails. But its list of things that do need disclosure includes **AI-generated music that is the main focus of a video**. earnd's music is synthesised by code Claude wrote and it is most of what an hour consists of, so the kit recommends answering **Yes**. The label is a small note in the description and doesn't limit reach or monetisation, and Gio's reference channel carries it. It is his call; if he prefers No, the argument is that a synthesiser program is not a music-generating model.
- **Inauthentic content (monetisation):** YouTube doesn't pay on mass-produced, templated, repetitive content. Using AI is allowed; sameness is the risk, and a timer channel is exactly the kind that can look templated. So every video must differ in scene, reward, weather, the chef's opening lines and music (the ledger). Never re-upload the same hour under another title, never bulk-upload.
- **Music claims:** every note is synthesised in the kit. If a Content ID claim appears, dispute it as original and keep the kit as proof.
- Don't put a real brand, logo or readable sign in a still.

## 12. What Gio rejected on the way here (don't bring these back)

- Hand-coded pixel art scenes, many rounds ("they all look eghhh"). The chef drawn in code looked like he was "floating".
- ElevenLabs-generated video footage: never. ("who told you to use eleven labs, never do that again")
- A "how it works" receipt card typed out at the start, a burger being assembled or grilled as the hour goes, a chef cooking animation, detailed busy booths. His own verdict: "im overcomplicating this".
- The reference that fixed it: Chill Cartoon Vibes (one beautiful still, tiny motion, hours of music). earnd = that, plus the earning idea.
- 50:00 on a one-hour video. He wants 60.
- Rain or fire that sounds like static; rain on a scene that doesn't need it.
- Any mix that hasn't been checked for headphones: different sound in each ear, drops in one ear only, crackles sitting on top of the music, saturation. And a rain that is close and sharp: he picked the soft, distant one.
- The same music across videos.
- A chocolate cake for dessert, and a slice bigger than the cup: he wanted a smaller slice of blueberry cheesecake.
- The chef inside a parchment frame on the banners, like a photo of him: he must stand in the scene himself.
- The chip palette's buzzy pulse chords and loud triangle bass ("its literally 2 and 3"); a darker, drier fire and rain room (`amb2.FAR_DARK`, "TERRIBLE"); text and timers on thumbnails (he wants clean frames).

## 13. If the kit is lost

Rebuild in this order; sections 2, 5, 6 and 7 hold the numbers.
1. `load()`: 1280×720 still → 640×360 BOX. Effects on an RGBA layer. ×3 NEAREST.
2. Chef: regenerate only if `ai/chef.jpg` is truly gone, with the portrait prompt in section 4 (pixel bust on flat #00FF00), key and scale as in section 2.
3. Box and typing as in section 2; the schedule function is 8 lines: for each character add `(1/cps) × uniform(.62, 1.38) × (1.5 after punctuation)`; add `gap` between lines.
4. Timer filter (T0 = segment start, TE = time's up, TS = timer start):
   `drawtext=fontfile=fonts/VT323.ttf:bordercolor=0x1E120E:shadowcolor=0x1E120E:text='%{eif\:floor(R/60)\:d\:2}\:%{eif\:mod(R\,60)\:d\:2}':fontsize=88:fontcolor=white:borderw=3:shadowx=6:shadowy=6:x=w-56-tw:y=80:enable='gte(t+T0\,TS)'` with `R = max(0\,ceil(TE-(t+T0)))`, and a second drawtext for the label (size 34, colour 0xFFD682, x=w-58-tw, y=46).
5. Loop + bodies + Python parts + concat as in section 7.
6. Music and ambience from the descriptions in section 6. Measure, then ask Gio to listen.

## 14. Working with Gio

- He runs about twenty faceless channels and answers in a line, often with typos. Read for intent. Start work in the first reply; ask only when a choice is truly his and expensive to redo.
- When a sound "hurts" and he can't say what it is, send the layer ladder (section 6: silence, then one more part per clip, numbered) and let him name the number. Then fix that part, send one 90 s clip or two levels to pick from, then a 10 minute test of the real video, and only then rebuild everything.
- He judges by looking and listening. Show, don't describe: for a new idea send 2–5 short previews (30–100 s, the `EARND_MIN=1` test is ideal) and let him pick. He approved the format from five 30-second previews and the dinner from a 101-second one.
- He is blunt, and too many options stall the work (his words: "im overcomplicating this"). When he says something is off, simplify; don't add.
- When he approves ("these 5 are good"), that version is frozen. Fix only what he names.
- Be straight about what you can't verify (the sound) and about credits spent.
- When he hands over a batch and leaves ("while I am gone... I trust you"): pick scenes that differ from everything before (season, place, weather, reward, light), keep the approved format, send a short music preview at the start, render shortest first, and deliver each video the moment it passes its checks (chat for one-hour files, GitHub for all). Free disk space first by deleting your own superseded local renders that are already on GitHub.
- Keep this skill, `PROMPTS.md`, the music ledger and the kit zip up to date after every change, and re-send the zip. A new session starts with nothing.

## Music level (shared from NomicsTube, 25 Nov 2026)

- Gio, 25 Nov 2026, for every channel: music "like 50% quieter than what it is now, almost like a background not nearly as loud", and only music with no copyright involved. On the narrated channels that means music about 23 LU under the voice while it speaks (about 24 dB under in the pauses), measured in LUFS.
- **earnd is the exception:** its music is the video itself, with no narration over it, so that level does not change earnd's mix. If a voice is ever laid over earnd's music, use it there. Gio also said not to make every channel's music the same; earnd keeps its own synthesised music, a different soundtrack per video, and its no-AI-music rule.