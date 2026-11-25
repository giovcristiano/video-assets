# earnd brand kit

**earnd** (always lower case) is a study and deep-work channel with one rule: **the reward comes after the work.** Every video is a timer. A chef sets it, the reward waits under a warm lamp, and when the time is up the chef tells you it's yours. "You earnd it."

## What's in this folder

| Folder | What | Use |
|---|---|---|
| `profile_pictures/` | 10 profile pictures, 800×800 PNG | **Pick: `profile_01_lamp.png`** (the chef on a warm lamp glow; reads clearly even at 48 px) |
| `banners/` | 10 channel banners, 2560×1440 JPG | Everything important sits in the centre 1546×423 strip that every device shows. `banner_05_pizza.jpg` is Gio's pick: no chef, "Finish your work, then enjoy your meal." dead centre, the oven fire inside the strip |
| `chef/` | the chef: original green-screen portrait, transparent sprite at native size (103×90) and at ×6 and ×10 | Scale only by whole numbers with nearest-neighbour, never smooth: he is pixel art |
| `fonts/VT323.ttf` | the only font on screen (titles, dialogue, timer) | VT323 is free under the SIL Open Font License |
| `scene_paintings/` | the 18 painted scenes used so far (1280×720) | burger, cart, cocoa, ramen, pizza, c1-c3 (the dinner courses), pie, harbour, train, campfire, library, cider, xmas, rooftop, pancakes, teahouse |

## Name and channel text

- Name: `earnd`. Handle: `@earnd`.
- Tagline: **Finish your work. Then it's yours.**
- Other lines in use: "Finish your work. Then eat." / "Finish your work, then enjoy your meal." / "Work first. Pizza after."
- Channel description (640 characters):

```
Finish your work. Then it's yours.

earnd is a study and deep work channel with one rule: the reward comes after the work. Every video is a timer, from one hour to seven. The chef sets it, a burger, a bowl of ramen or a hot chocolate waits under the lamp, and when the time is up, it's yours.

Each video is one pixel art scene with rain, snow or a fire, animated by hand, with original music made for the channel. No talking, no jump cuts, nothing that pulls you out of your work.

1. Start the timer.
2. Finish your work or study.
3. Grab yourself the reward.
4. Like and subscribe to earnd :)

Subscribe and the chef will save you a seat.
```

- Channel keywords: `earnd, study timer, study with me, focus timer, pomodoro timer, 1 hour timer, deep work, study music, rain sounds for studying, pixel art, cosy ambience, work with me`

## Look

- **Style:** detailed 16-bit pixel art, visible chunky pixels, painterly shading, limited palette, like a retro adventure game. One painting per video; only small things move (rain, snow, steam, lamp and fire flicker, embers, fireflies, stars).
- **Light:** warm amber light (lamp, fire, lantern, candle) against a cool blue night (one sunrise scene keeps the same rule: warm sun and lamp against cool blue mist). The reward is the brightest thing in the frame.
- **Layout of every video:** reward big in the right half; left third dark and quiet (that is where the chef and his box appear); top-right corner clear for the timer.
- **Pixels:** paintings are regridded to 640×360 and scaled ×3 with nearest-neighbour to 1920×1080, so every pixel is a clean 3×3 block.

### Colours

| Use | RGB | Hex |
|---|---|---|
| Parchment box fill | 236, 222, 188 | `#ECDEBC` |
| Box dark edge | 54, 36, 28 | `#36241C` |
| Box inner line | 196, 172, 128 | `#C4AC80` |
| Dialogue ink | 52, 36, 28 | `#34241C` |
| "CHEF" tab label | 150, 74, 40 | `#964A28` |
| Timer label amber | 255, 214, 130 | `#FFD682` |
| Timer digits | white with a `#1E120E` border and shadow | |
| Lamp glow | 255, 190, 110 | `#FFBE6E` |
| Fire glow | 255, 150, 60 | `#FF963C` |

### Type sizes (at 1920×1080)

Title "earnd" VT323 180 px white with a black shadow offset 8/8. Dialogue VT323 56 px, line pitch 68. "CHEF" tab VT323 44 px, tracking 4. Timer digits VT323 88 px; label above it 34 px amber.

## The chef

- A warm, slightly gruff diner chef: tall white hat, brown moustache, rosy cheeks, **eyes closed** in a contented smile, white double-breasted jacket, red neckerchief.
- He is the channel's face: **never redraw or regenerate him.** Use the files in `chef/`.
- In videos he slides up in the bottom-left, bobs 6 px in steps (no smooth motion) and types 2 or 3 short lines in the parchment box at the top-left.
- On banners he stands in the scene himself; never inside a frame or "photo".
- On thumbnails he appears only as he does in the video (bottom-left, without his box), and not at all on the cart, where he is already in the painting.

### His voice (titles, descriptions, pinned comments and replies use it too)

- 2 or 3 lines, each under about 44 characters. Plain words, full stops. No exclamation marks, no emoji.
- He says "friend" about once. Never "guys", "everyone" or "students".
- He always names the deal: work first, then this reward is yours.
- Closing lines, always: "Time's up, friend. You earnd it." / "Go on. This {reward} is yours." / "Like and subscribe. I'll save you a seat."
- He talks about food, the weather outside and the seat. Never productivity, grades, motivation or hustle.

## Sound

Original music synthesised in code for each video (no library, no samples, no AI music service), different songs in every video: felt piano, music box, jazz trio, guitar, late-night keys, kalimba, harp, lo-fi, and folk (wooden flute and guitar); the first five videos have a soft pad and a gentle centred bass under bells and a light beat. Rain and fire are soft and far in the background; music is the main focus. No vinyl crackle or hiss, no buzzy held chords, no loud or deep bass, and a dark, clean echo (the highs of the room die fast, so plucked notes never leave a hiss behind). Mixed for headphones first.

## Never

- AI-generated video footage. (Paintings are AI-painted stills; everything that moves is drawn in code.)
- Text, letters, logos or readable signs inside a painting, and text or a timer on a thumbnail.
- Busy left third, anything in the top-right corner, a reward that isn't the brightest thing.
- Exclamation marks in the chef's lines; "earnd" with a capital E.

## Where everything else lives

- Full production kit (engine, prompts, upload kit, playbook): `earnd_channel_kit.zip`, and GitHub `giovcristiano/video-assets`, branch `earnd-kit`.
- Finished videos: GitHub `giovcristiano/video-assets`, branch `earnd-masters`.
- Thumbnails: the upload kit's `thumbnails/` folder (and `thumbnails/` on `earnd-masters`): 47 JPGs, 1920×1080, 1 to 3 per video, real frames from each video with **no text and no timer**: `-2-close` (close-up on the food, first pick), `-1-scene` (the whole frame), `-3-chef` (the chef where he stands in the video).
- Upload kit page (every Studio field per video, Copy buttons): https://claude.ai/artifact/LeXxnpNF6RWgBwtjtFVMtc
- The playbook for Claude: `SKILL.md` (save it as the `earnd-videos` skill).
