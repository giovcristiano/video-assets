# HANDOVER — "The Story of Anthropic" documentary (Magnates Media style)

Read this whole file before doing anything. It is the full context of a long working session, written so a fresh Claude session can pick the job up with nothing else.

## 1. What this is

Gio (owner of this private repo) is making a YouTube documentary about Anthropic in the style of the channel **Magnates Media**. Claude builds everything: script, narration (AI voice for now), designed motion-graphics scenes, music and sound, final render. Gio will replace the AI voice with his own recording at the end ("Voice don't worry - I will use voice").

**Status on 18 Nov 2026**
- v1–v5 were rejected. **v6 is the approved direction**: Gio saw the stills ("that looks good like really good") and then the 2:08 sample (`project/samples/Anthropic_v6_sample.mp4`) and asked for the full video "dramatic like you're doing".
- **New brief (latest message):** the video must now be **about 30 minutes** and cover the **full history of Anthropic, in depth**, in the same dramatic style.
- The 30-minute script lives in `project/script30/` (see section 9). The old 10-minute script is `project/tts/vo.json`.
- The first 17 narration lines (cold open `co1–co11` and `c1a–c1g`) are already built as the v6 sample. Keep those lines word for word so the sample stays valid.

## 2. How to start in a fresh session

```bash
# 1. the repo must sit at this exact path (scripts use absolute paths)
git clone https://github.com/giovcristiano/video-assets /home/claude/video-assets
# 2. rebuild the working tree at /home/claude/anthropic_v2 (copies project/, restores shared assets, npm ci, pip, voice model)
bash /home/claude/video-assets/project/restore.sh
# 3. sanity check: render stills of the v6 sample at a few times (seconds)
cd /home/claude/anthropic_v2/rm && SCALE=0.5 node stills.mjs V6 2 20 53 64 76 123   # -> out/st_<t>.jpeg
```

### On Gio's own computer (local Claude Code, for example after `claude --teleport`)

Nothing needs the `/home/claude/...` paths any more: the scripts find the project from their own location, and the assets from the repo folder above it. Work directly inside the clone's `project/` folder.

```bash
git clone https://github.com/giovcristiano/video-assets      # anywhere
python video-assets/project/setup_local.py                    # restores shared assets, npm ci, pip, voice model
cd video-assets/project/rm && node stills.mjs V6 2 20 53      # check: pictures land in rm/out
```

Needs git, Node 18+, Python 3.10+ and ffmpeg. With no browser at the cloud path, Remotion downloads and uses its own headless browser on first render (or set `CHROME_HS`). Keep `GL=swangle` unless a faster GL backend is confirmed to render the 3D logos correctly. On a normal computer the network is open, so photos and clips can be downloaded directly instead of through GitHub Actions. `rm/src/v6.json` still holds cloud paths for the narration files; `v6/mix.py` remaps them, and `v6/build.py` rewrites them when re-run.

After changing anything in `/home/claude/anthropic_v2`, copy it back into `project/` and push, or it is lost when the container is reclaimed. Do **not** commit `node_modules`, `rm/out`, the voice model, or mix `.wav` stems.

## 3. Gio's feedback — the rules that came out of five rejected versions

Quotes are his. Every one of these must hold for anything new.

- Real photos and footage are essential: "THIS one is the BIGGEST one by far".
- Not a wall of text ("85%+ is just the font on the screen… that's lazy"), but text is not banned either ("the text WASN'T bad now you fully got rid of it").
- Black and white is a one-off effect, never the whole video.
- Fonts must not look like default AI fonts ("everyone can tell it's your font"; "the font of white yellow looks too claudy"). No cream/gold mono labels.
- "a lot of 3d A lot of smooth flow"; transitions "that make sense"; "more like specific videos"; themed like Coca-Cola's Coke world.
- Sound: "there's pauses intense in the magnet", "listen to the sound like there's shit in between there's harmony", "more effects and even between 2 lines".
- No section with "a cut every 2 seconds".
- Money figures: don't spell them out as long text; "$1.4T looks like AI slop" was about a flat text card. Use rolling counters that land with a hit.
- Dates get an animation (the day counter rolling to 27, year typed in).
- "every federal agency" needs a real visual idea (12 agencies wired to one company, cut one by one).
- The chapter card must not look like a plain template (now: typed into a Claude-style prompt box).
- Don't worry about 15 fps previews or the AI voice for now.
- He wants Claude to just do it ("just do it yourself pls"), long in-depth replies, direct informal tone.

## 3b. Gio's verdict on the full v6 video (18 Nov 2026, evening): "too AI ... slop". These rules now override anything above that conflicts

He said they apply to every future video on the channel, not just this one.

1. **Real source material, not invented graphics.** The actual post, the actual page, the actual paper, the actual headline, with zooms and marker highlights. If a real thing exists, show it.
2. **No AI silhouette or illustration backgrounds. None.** (`h1kit.Bg` now refuses to draw `a/ill/*`.)
3. **No big keyword text lifted from the narration** ("scared", "the most powerful", "the crazy part"). Text only where it carries information, in the order it is said, never squished, never near the frame edge or crowding another element.
4. **Numbers:** `$965B`, the unit letter in clay, same font and size. A counting sound while it runs, a soft landing, no booms.
5. **Company-specific effects everywhere.** He called the chapter title typed into Claude's prompt box "GENIUS": chat, prompt box, Claude Code, memory, settings and roles. For another company it would be that company's interface. Each chapter card gets its own question, never "What is Part X called?".
6. **Background:** black is fine; no particles, dust, smoke or embers. End cards about 1 s. Transitions short.
7. **Photos of people in colour.** Presented as photos (frames, round avatars), not grey cutouts with neon rims.
8. **3D and continuous motion.** Nothing sits still (`v7kit.Cam3` drifts through every scene).
9. **Sound:** nothing loud or "weird"; booms, risers, sirens and glitches are gone from `mixlib`.
10. **No lines that will be stale at upload** ("this week it's going public" is cut; Part 9 must be rewritten in past tense with the real IPO outcome).
11. Scenes he liked and wants more of: the chapter prompt, the race track with the Claude spark (3:20 in v6), the Golden Gate section (give it more room and better animation).

## 3c. Where real material comes from now

- **Real pages, posts, papers, headlines:** captured through Claude in Chrome (Gio's browser), not through GitHub Actions (a new capture job was blocked by the session on 18 Nov; do not retry that route). Method: `navigate`, then `javascript_tool` to read the bounding boxes of the headline or a phrase and to scroll it into place, `hover` the mouse to a corner, then `computer` action `zoom` with `region` and `save_to_disk: true` at scale 1. The PNG (about 2x) lands in `/tmp/claude-chrome-screenshots-*/` inside the container; copy it to `rm/public/a/shots/`. Highlights are given to `v7kit.Shot` in the image's own pixels.
- **Photos of real people:** Claude does not fetch these from the web. Gio supplies them (he sent Daniela Amodei's, `rm/public/a/photos/daniela.jpg`). The Commons photos already in the repo stay in use.
- **Timestamps on captures follow Gio's time zone (Melbourne).** Crop or avoid date rows that would contradict a US date in the narration (the Trump post screenshot shows 28 Feb; the stats row is cropped off).

## 4. The target style (from studying five full Magnates videos)

Full notes: `project/STUDY_magnates.md`. Frame sheets and spectrograms: `project/study/spec/`. The style to copy is the newer one (his 2025 OpenAI video).

**Picture**
- Long designed scenes, 4–12 s, ONE scene per sentence or idea, always slowly moving (push, drift), elements entering in sync with the words. About 200 hard cuts in 40 minutes, not fast-cut stock.
- Dark stage (`#060403`) with a glow in a meaning colour: clay/orange = Anthropic, teal = OpenAI, blue = US government, red = danger, green = money/markets.
- Type: Montserrat 900 white with ONE accent word (often lowercase, coloured). Fraunces serif for Claude/chapter titles. Permanent Marker for handwritten name annotations with drawn arrows.
- People as dark cutouts with a coloured rim light; silhouettes for crowds.
- True 3D logos (extruded from SVG paths, three.js), orbiting slowly.
- The product UI as a storytelling device (Part cards are typed into a Claude-style prompt box).
- Maps that fly, glowing countries, pins. Paper documents with stamps. Rolling number counters. Split-flap tickers.
- Overlay clips (dust, embers, smoke, fog, light leaks, bokeh) blended with `screen`.
- Real photos/footage graded dark (night grade) as backgrounds, never raw stock montage.

**Sound (measured from his spectrograms)**
- Narration about -12 dB; music 15–20 dB under it, sustained chords, swelling up in the gaps.
- 12–16% of runtime has no narration. Breaths 0.3–0.6 s, pauses 0.6–1.2 s, one longer pause per minute, 2.5–6 s at section changes.
- Hesitation is filled with a ticking pulse; the punchline lands on a low boom with a long tail.
- A section ends with a boom and a ~5 s decaying chord over black.
- Chapter card: soft riser and typing clicks -> hit plus shimmering held chord ~5 s -> 0.6 s of true silence -> narration starts dry.
- Music cuts dead before the biggest lines ("here's the crazy part", "very,").

## 5. Pipeline

```
tts/vo.json            [chapter, id, text] lines (phonetic spellings: "Ah-mo-day", "Mythoss", "I-P-O", "A-N-T", "U-S")
  └ tts/gen.py         Kokoro TTS (voice am_michael, speed 1.06) -> tts/lines/<id>.wav, tts/durs.json
v6/build.py            scene list S(name, vo, pre, post, gaps, hold, cues, enter, stretch)
                       · cue(lid, phrase): word time measured by synthesising the text prefix (cached in v6/cues.json)
                       · stretch_line: inserts silence before a phrase (dramatic pause) -> v6/vo_<id>.wav
  └ rm/src/v6.json     {total, scenes:[{name,start,dur,cues,enter,lines}], lines:[{id,start,dur,file,text}]}
rm/src/v6scenes.jsx    one React component per scene ({t, dur, c}); SCENES map by name
rm/src/v6kit.jsx       kit: Stage, Cam, Tx, P, Person, Annot, GlowMap, Net, Roll, Flap, Overlay, Clip, GIcon, Mask, pop(), rise()
rm/src/three1.jsx      Logo3D (claude | anthropic | openai), paths in rm/src/paths.json
rm/src/v6.jsx          root: sequences scenes, enter transitions (fade/push/fly/burn/slide/cut/morph), vignette, grain
rm/src/index.jsx       compositions: V6 (1920x1080, 30 fps) and V6P (1280x720, 15 fps preview)
rm/stills.mjs          SCALE=1 node stills.mjs <Comp> <t1> <t2> ...   -> out/st_<t>.jpeg   (always check stills before a render)
rm/render_full.mjs     node render_full.mjs <Comp> <scale> <outDir> <chunkFrames>   chunked, resumable, prints ALLDONE
v6/mix.py              narration + real music beds (sidechained, held chords, silences) + Mixkit SFX on the same cues -> v6/v6_mix.wav (+ stems)
v6/qc.py               per-second stem levels and a spectrogram with cue lines -> v6/qc.png   (Claude cannot hear: this is the check)
mux                    concat chunks with -c copy; measure loudness; static gain to about -15.5 LUFS + limiter (never dynamic loudnorm: it would flatten the pauses)
```

Because picture and sound are both driven by `rm/src/v6.json`, they stay in sync. To add a scene: add its `S(...)` in `v6/build.py`, write its component in `v6scenes.jsx`, register it in `SCENES`, add its sounds in `v6/mix.py`.

For 30 minutes, split per part: one build file, one scenes file, one mix section and one render directory per part, then concat the parts. Do not put 250 scenes in one file.

**Render speed here:** about 3–5 fps for the 720p/15 fps preview on 2 cores. 30 minutes of preview is ~27,000 frames, roughly 2–2.5 hours. The 1080p/30 fps final is several times that. Render in the background, in chunks.

## 6. Environment gotchas (each cost time once)

- Headless browser: `/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`. Do not install Playwright/Chromium again.
- three.js needs `chromiumOptions: {gl: 'swangle'}` in openBrowser, selectComposition AND renderMedia/renderStill.
- `ThreeCanvas` must be 1920x1080 (the layout size), not the composition size, or it renders in a corner.
- The preview comp is a 1920x1080 layout scaled 0.6667 inside a 1280x720 composition.
- Fonts are loaded at module level with FontFace in `rm/src/lib.jsx` (a hook with delayRender timed out).
- `{...abs(), transform: ..., ...rise()}` overwrites the transform. Use the `P` component, or put animation styles on an inner wrapper.
- 3D logo geometry: `g.center(); g.rotateX(Math.PI)` (a negative scale turns it inside out).
- librosa 1.0: `librosa.feature.tempo`, not `librosa.beat.tempo`.
- No `rsync` in the container; use `cp -a`.
- **Network:** the container reaches only GitHub, npm and pip. Everything else (photos, stock video, music, SFX, AI illustrations) is fetched by GitHub Actions in this repo: `fetch.py`+`jobs.json` (photos, logos, headlines, screens, stock), `fetch2.py` (music, overlays, silhouettes, DreamShaper illustrations), `fetch3.py` (Mixkit SFX). Matrix jobs commit their own results into `assets/`; then `git pull`. archive.org TV-news captions are access-restricted, so that route is dead.

## 7. Assets in this repo

- `assets/music/` 133 tracks: `km_*` Kevin MacLeod, `sb_*` Scott Buckley, both **CC BY 4.0 — the video description must credit every track used**. Measured features (tempo, key, loudness, brightness) in `project/v6/music_feats.json`. Used in the sample: `km_echoes_of_time_v2` (cold open; its swell at 236.5 s is aligned to the title hit) and `sb_inbound` (Part 1).
- `assets/sfx/` 471 Mixkit effects, index with titles in `project/v6/sfx_index.json`. `project/v6/an.py <ids>` prints where each effect's attack sits, so hits can be aligned to cues.
- `assets/illus/` AI illustrations (from behind / silhouettes only). Not reviewed or used yet.
- `project/rm/public/a/`: photos `P*`, headline screenshots `H*`, video `V*`/`S_*`, overlays `ov/OV_*`, clean cutouts `cutc/` (dario, dario2, trump, trump2, altman, sbf, hegseth), silhouettes `sil/`, logos, lucide icons in `svg/`. Files that are byte-identical to something in `assets/` are not stored twice; `project/public_manifest.json` + `restore.sh` put them back.
- Credits/licences per asset: `assets/credits*.json`.

## 8. Guardrails that stay in force

- No fabricated quotes, posts or documents presented as real. (The "President posted" card shows grey bars, not invented text. The designation paper has a redacted name and no invented wording.)
- AI illustrations never show a real person's face.
- Facts must be checked against current sources before they go in the script; keep the source list with the script. Present disputed events (the Pentagon fight, export controls) fairly, with both sides' positions.
- This repo is private and must stay private unless Gio says otherwise. The Claude GitHub App is installed on this repo only. Gio's email is private.
- TV/news clips are the likeliest to draw a YouTube copyright claim. Gio decides whether to use any; he would download them himself.

## 8b. The first-half build (18 Nov 2026, afternoon)

Gio approved the script and asked for the build in two halves, built in the cloud session: HALF 1 = cold open + Parts 1-4 (about 11.6 min), then his approval, then HALF 2 = Parts 5-9 + outro.

Half 1 is built with a per-part pipeline in `project/h1/` (read `h1/PLAN.md` for the running log):

```
h1/spoken.py        script30.json -> spoken text for the voice (numbers, phonetic names) -> h1/spoken.json, appended to tts/vo.json
h1/tl.py            timeline library: S(name, vo, pre, post, cues, enter, stretch, comp, props, snd) and build()
h1/build.py         the scene specs for each part + sound tags per cue -> rm/src/h1_p<N>.json      python3 h1/build.py 2
rm/src/h1kit.jsx    new blocks: Bg, Tag, Chip, Money, DateCard, Paper, SilRow, Track, Node, Line, Balance, Say, Bars, Calendar, Chat, Brain, Typed
rm/src/h1p<N>.jsx   the scenes of part N (one component per line of script)
rm/src/h1.jsx       part root (mkPart) - compositions H1P<N> (1080p30) and H1P<N>p (720p15 preview) in index.jsx
h1/mixlib.py        mixer library (from v6/mix.py): fx, bed_auto, chord, card, part_end, auto (plays the sound tags), master
h1/mix_p<N>.py      beds and cuts for part N -> h1/out/h1_p<N>.wav
h1/mux.sh <N>       joins rm/out/h1/p<N>/c*.mp4 and adds the mix at a fixed loudness -> rm/out/h1/Part<N>.mp4
```

To build a new part: add its lines' cues and sound tags in `h1/build.py`, write `rm/src/h1p<N>.jsx`, register it in `h1.jsx` and `index.jsx`, write `h1/mix_p<N>.py`, check stills (`node stills.mjs H1P<N> <times>`), render (`node render_full.mjs H1P<N>p 1 out/h1/p<N> 300`), then `h1/mux.sh <N>`.

Painterly illustrations (`rm/public/a/ill/*.jpg`, people only from behind or in silhouette) are used as full-frame backgrounds via `Bg`. One script line changed during the build: Part 3 line 16 now says the board "turns to" Dario Amodei (sources say it approached him; "calls" overstated it).

## 8c. The full build (18 Nov 2026, evening)

Gio changed the plan mid-build: no stop at the halfway point. All nine parts and the outro were built in the cloud session and joined into ONE low-quality preview (720p, 15 fps, AI voice). He then makes one list of changes; only after that comes HD.

- Parts 5-9 follow the same pipeline as 8b: `rm/src/h1p5.jsx` ... `h1p9.jsx`, specs `P5` ... `P9` in `h1/build.py`, mixes `h1/mix_p5.py` ... `mix_p9.py`, compositions `H1P5p` ... `H1P9p`. Part 9 also holds the outro line (`out1`).
- Join everything: `bash h1/join.sh 1 2 3 4 5 6 7 8 9` -> `rm/out/h1/FirstHalf.mp4` (the name is historic; it is the full video). Sound is cut to each part's exact picture length before joining, then one static loudness gain.
- `h1/gapcheck.py 5 6 7` prints narration level, music level under the narration and every stretch without music (the black "dry" beats are meant to be silent; anything else over about 6 s needs a bed or the quiet suspense layer SFX 2510).
- New kit blocks in `h1kit.jsx`: `Term` (terminal window, real text or grey bars), `Dots` (grid of dots or icons, first N lit), `Stamp`; `Bars` items accept `tat` (when the value label appears).
- Disk: every Remotion bundle copies `rm/public` (about 680 MB) into `/tmp/remotion-webpack-bundle-*`. `stills.mjs` and `render_full.mjs` now delete their bundle when they finish; after a crashed render, remove the leftovers by hand or the disk fills (this happened once and truncated a voice line).
- The container has 2 cores: run ONE render at a time, and expect about 5 fps for the 720p15 preview (a 3.5 min part takes about 11 min).
- Text width rules of thumb at 1920 wide: bold lowercase is about 0.55 x size per character; a `Tag` (caps, letter-spaced) about 0.87 x size per character; a `Chip` about size x (0.85 x characters + 3.5). Keep every line under about 1700 px or it runs off the frame.
- Stock clips to avoid: `V02_commons_1/2` (a YouTuber talking to camera), `V02_pexels_1` (a man at trading screens, not a data center). The Nasdaq photos `P12_*` all carry third-party ads, so they are used dimmed and blurred.
- Things shown as paraphrase, never as quotes: the leaked memo (Part 6), Dario's "cannot in good conscience agree" (Part 7), the judge's "classic First Amendment retaliation" (Part 7), the filing's "catastrophic or existential risks to society" (Part 9, this one is the filing's wording). Documents on screen carry true names and grey bars only.

## 8d. The v7 rebuild (started 18 Nov 2026, 19:30)

- Global restyle that changes all nine parts at once: `rm/src/v6kit.jsx`, `lib.jsx`, `h1kit.jsx` (see `h1/PLAN.md`, "V7 REBUILD"). Backups of the v6 files are `*.v6.bak` next to them.
- New kit `rm/src/v7kit.jsx` and new scenes `rm/src/v7p1.jsx` (cold open + Part 1). `V7P1` is spread last into `ALL` in `h1.jsx`, so its names override the v6 scenes.
- Parts 2-9 still run the v6 scenes under the new global style. Each needs its own `v7pN.jsx`: every former illustration background and every `Say`/black keyword beat replaced by a real capture or a Claude-interface scene, plus a custom chapter prompt (`CARD` takes `q`).
- Fonts: Inter (sans), Source Serif 4 (serif, with Greek), JetBrains Mono, loaded in `lib.jsx` from `rm/public/*.woff2`.

## 9. Open items

- **30-minute script: draft 1 is written** (201 lines, about 3,300 words, 31-33 min at the sample's pacing). Files: `project/script30/script30.json` (part, id, text, note), `script30.md` (readable), `facts.md` (every fact with its source), `make.py` (regenerates both). Gio's review copy is a Claude doc: https://claude.ai/artifact/PFwedGxYMnPRgQsijBPBsx (if he edits lines there, read the doc and sync the JSON before building). **Waiting on Gio's approval of the script before building.**
  - The script text is written for reading (digits, "$965 billion", "Amodei"). Before TTS, make a spoken version: spell out numbers and years, and use the phonetic spellings ("Ah-mo-day", "Mythoss", "I-P-O", "A-N-T", "U-S").
  - Lines `co1-co11` and `c1a-c1g` are the built sample; new Part 1 lines start at `p1_08`.
  - Lines with an UPDATE note (co9, p9_01, p9_08, p9_09, p9_22) depend on the IPO, which prices 18 Nov 2026 (US) and trades 19 Nov. Re-check and reword before the final render.
  - The facts listed under "From memory" in `facts.md` were not re-fetched; check them before the final render.
- Then build it part by part in the v6 style and send Gio each part as it is done.
- **Daniela Amodei photo:** none free on Commons. A placeholder card is in the sample; ask Gio for a photo he is happy to use.
- **Real clips with real audio** (Dario interview, SBF news, ChatGPT launch, Claude Code demo, Altman, Pentagon coverage): Gio would need to supply them.
- **Review `assets/illus/`** and use only what is good enough.
- **Gio's sound notes on the sample** are still outstanding. Claude cannot hear; ask for timestamps of anything that sounds wrong. The stock-exchange bell at 0:44 is the least certain choice.
- **Final:** swap in Gio's voice per part (retime the scenes to his recording), then render `V6`-style at 1080p/30 fps.
- The IPO lines are time-sensitive ("this week"). Re-check the status of the IPO right before the final render and adjust the wording.
