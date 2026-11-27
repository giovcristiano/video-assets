---
name: unexplained-atlas-videos
description: Playbook for Gio's Unexplained Atlas YouTube channel (real-photo mystery documentaries: slow push-ins, dissolves, cold grade, gold numbered labels, Cedric M's British narration). Use for any new video, sample, fix, re-voice, thumbnail or upload kit on Unexplained Atlas.
---

# Unexplained Atlas: the channel playbook (format of 26 Nov 2026)

## What this is

Unexplained Atlas is Gio's faceless channel about real mysteries: places, finds and events that history or science still can't fully explain. Since 26 Nov 2026 every video is in the **"new style"**: real photographs, never drawn or AI-generated, with slow Ken Burns push-ins and dissolves, a cool muted grade with a vignette, gold numbers and labels in spaced capitals, framed "prints" on black, and calm British narration. Claude makes all of it: topic, research, script, narration (ElevenLabs), photo selection, every frame, an original score, the render and the delivery. Gio uploads himself.

The style reference is `~/Desktop/FINALLY/UNEXATLAS FINAL/The Most Mysterious Islands on Earth - 12 islands.mp4` (16:18, 12 entries). The approved sample is `UNEXATLAS FINAL/lost_cities/` ("The Most Mysterious Lost Cities on Earth", first 3:20). Gio's verdict: "This is perfect", with one fix: no grain.

## Gio's rules (these outrank everything)

1. **No grain, noise or "film" particles.** Gio, 26 Nov 2026: "what's going on with the static/particles that are very bad/glitchy. The other videos don't have that". It also doubled the file size. The image is clean; the mood comes from the grade and vignette only.
2. **Switch the music up every video.** Gio, 26 Nov 2026: "for next videos onwards you CAN switch up the music as well don't always make it the same". Each video gets its own score: a different key and mode, tempo, instrument palette and texture (for example: low strings and a pulse; music-box or piano motif; ambient drones with metallic swells; frame drum and drone for desert or ancient places; glassy bell pads for ice or sea). Never reuse the previous video's `audio.py` settings unchanged. Note in the delivery notes what the score is.
3. **Vary the structure between videos** so the channel is not flagged for repetitive content: don't make every video a "7 things science can't explain" list. Rotate formats (see "Formats"). Gio asked for this on 26 Nov 2026.
4. **Facts must be right.** Look every number up (institutional sources first) and write it in `facts.md` with the link as you go. Hedge where sources disagree ("is thought to", "some historians"). Keep a "Not looked up" list and deliver it.
5. **Real photos only**: Wikimedia Commons CC0, public domain, CC BY or CC BY-SA. Credits go in `photo_credits.txt` and the description. No photos with recognisable modern people as the subject, no human remains, and no AI images.
6. **ElevenLabs credits are Gio's money**: one take per part, `generations_count 1`, and never call again to retry a pending generation. Say the credit cost.
7. Work independently. Start the reply by saying what you're about to do, then do it. Send previews early. When Gio asks for one change, change only that.

## The look (render.py)

- 2560×1440, 30 fps. Layout is written in 1080p units × `K = W/1920`.
- One photo per narrated phrase (about 4 to 6 s). A long phrase may be split across two photos. Every shot moves: zoom 1.02 to 1.16 toward a focus point, or a slow pan. Shots dissolve over 0.9 s.
- Grade: desaturate to 0.66, exposure × 0.86, lifted blacks, cool shadows and slightly warm highlights; vignette `1 - 0.72 r^1.8`. **No grain.**
- Number label at each entry: "01" in gold `(201,162,92)` Montserrat **Medium** at 118 px (1080p units), a 3 px gold divider, then the title in spaced capitals (40 px, +9 px tracking), lower left (x 150, baseline 905). It fades in on the spoken "Number one" and holds about 4.6 s over a soft dark patch.
- Place captions: small spaced capitals (21 px) at the bottom left, e.g. "POHNPEI, MICRONESIA". Date captions: a short gold rule above spaced capitals ("1963", "AROUND 1180").
- Prints: portrait, low-resolution or "historical" photos are shown as an aged print (paper border, rough edge, soft shadow) on a dark, blurred copy of themselves.
- Font: `fonts/Montserrat-Medium.ttf`, made from the Google Fonts variable file with `fonttools varLib.instancer Montserrat.ttf wght=500`. Pillow's `set_variation_by_axes` did not take effect and rendered Thin.
- Fade in from black for 1 s at the start and out over the last 2 s.

## Voice

- **Cedric M – Engaging Documentary Narrator**, `voice_id VvVVKaa2nHZpbZdtSRSX`, model `eleven_v4`. He was the closest match to the reference narrator in a speaker-embedding test (0.823; "Cedric – Suspenseful British Storyteller" `QjB4YEs2DhdhTmZbJqFQ` was 0.819). Check the id with `creative_list_voices` before the first generation in a session.
- Write numbers in words. One phrase per paragraph, joined with `"\n\n[pause] "`. About one credit per character: the 514-word sample cost 3,218 credits for 3:14 of speech (about 160 words a minute).
- Speech recognition heard "Pohnpei" as "Pompeii" and "Saudeleur" as "Saut de l'Eure". Always list hard names for Gio to listen to, because Claude can't hear audio.
- Writing voice (from the reference): short, plain, factual sentences with a fact or a picture in almost every line. A cold-open hook of about 40 s teases the strongest moments and ends "These are the most mysterious ___ on Earth." Each case runs: setting → the discovery → the strange details → the best explanation → what is still unknown, ending on a short, flat line.

## Pipeline (project folder `UNEXATLAS FINAL/<slug>/`, copied to the box)

1. `script.py`: `SH = [(sid, [photo keys], spoken text), ...]` (ids `h` hook, `a`/`b`/`c`… per entry or chapter).
2. `commons.py search queries.json`, which writes contact sheets to `sheets/`. Look at them and write `picks.json`. **Download on the Mac, not the box**: Commons returns 429 for originals. Use the API `iiurlwidth=2560` thumbnail URL (1920 for smaller images) with curl. Then copy to the box from the scratchpad (Desktop files can be iCloud-evicted and scp may time out on them).
3. Narration: `creative_create_flow`, then `creative_generate_speech` (one take per part), then download from `creative_get_generations`, then `vo/p1.wav`.
4. Long films: split the narration into parts of 4,800 characters or fewer, in script order (`PART` computed sequentially in `script.py`), one take each; `join_vo_gpu.py` transcribes each part, offsets the word times and joins them into `vo/p1.wav` + `vo/words.json`. `align.py` times number-only phrases from their neighbours. Cedric runs about 153 words a minute including pauses: 40 minutes needs about 6,000 words, plus 7 s holds before chapter cards. Chapter labels fade in at the start of the hold.
5. Word times: faster-whisper large-v3 on the GPU (`. venv/bin/activate && . ./env.sh` for the CUDA libraries). Ignore zero-length words, which are hallucinations. `align.py` builds `vo/voice.wav` (extra 1.6 s holds before number cards) and `timeline.json`.
5. `render.py`: `PLAN` per shot id; `python render.py sheet sheet.jpg` gives three frames per shot, so look at it; `run.sh` renders 32 chunks in parallel, joins them with the mix, and encodes libx264 `-preset slow -crf 19 -maxrate 16M -bufsize 32M`. The 3:20 sample took about 8 minutes.
6. `audio.py`: original score made in code, ducked under the voice, music about 27 LU under the narration, soft sub hits on the title line and number cards. **New palette every video** (rule 2). Use convolution reverb (`fftconvolve` with a decaying-noise IR); comb filters with `lfilter` take hours. Final encode audio chain: `volume=1.0dB,alimiter=limit=0.70:level=false:attack=3:release=50`, which gives about −14.5 LUFS and true peak about −2.6 dBFS. A 0.89 ceiling overshot to +0.1 to +1.4 dBTP after AAC.
   - Palettes used so far: Lost Cities sample, D-minor saw pad and low piano. Wow! Signal, E-Lydian FM glass bells over a string pad and E/B drone. Strangest Lakes, A-Dorian marimba, cello drone and 84 bpm hand drum. How Does a City Disappear?, D-Phrygian Karplus-Strong plucks, airy drone and 72 bpm frame drum. The Antikythera Mechanism, G-Mixolydian steel tongue drum over a reedy harmonium drone, clockwork ticks at the cards. Stone Monuments, wordless low choir (formant-filtered) in C Aeolian, breathy flute, deep toms at the number cards. The Writing No One Can Read, F-Lydian FM electric piano, faint paper rustle, 80 bpm synth-bass pulse at the date cards. The Tunguska Event, low brass-like swells in D minor (saw stacks with an opening low-pass), distant sub rumble, faint metallic shimmer. Before writing a new score, read this list and avoid any instrument family already used (bells-over-strings was too close to Wow! and had to be redone).
7. Check frame counts against the timeline, loudness, and a 100% crop of a frame.

## Lessons from 27 Nov 2026 (second box)
- **Commons downloads:** the API and originals return 429 quickly from both the Mac and the box. Download the standard thumbnail buckets straight from `thumb.wikimedia.org/.../<W>px-<file>` with W = 3840 or 1920 (2560 is refused); no API call needed (`~/ua_work/fastget.py picks.json`, four at a time, 50 photos in under a minute). The search API still works if paced (retry with backoff in `commons.py`).
- **Box disk:** the overlay root can fill up because other agents share it. Work in `/dev/shm/ua/<slug>` (RAM disk, ~188 GB) and wipe it at the end.
- **Parallel contact sheet:** `psheet.py` renders one frame per shot with a 64-process pool in seconds; check it before every full render, and re-read `photo_credits.txt` against the captions (two captions were wrong and had to be re-rendered by deleting just the affected `seg_NNN.mp4` chunks).
- **Repeated photos:** the renderer can give each reuse of a photo a different detail crop (zoom 1.32 to 1.5 toward a list of focus points), and POOL maps a script key to a cycle of photos.
- **concat list paths are relative to the list file**: write `file 'seg_000.mp4'`, not `seg/seg_000.mp4`.
- **Never `pkill -f`/`pgrep -f` with a pattern that appears in your own ssh command line**: put such commands in a script file on the box and run the file.
- **Check photo titles, not thumbnails:** run `credits.py` right after downloading and read every title. A 480px thumbnail hid a Soviet delegation in London, a rocket propellant dump that looked like a comet, and Sayan Mountains taiga that had been captioned as the Tunguska river.
- **Two-pass previews:** pass `-passlogfile` before the output in pass 1, or pass 2 cannot find the stats.

## Machines

- GPU box (vast.ai, 1× H200 NVL, 128 cores): `ssh -i ~/.ssh/vast_ed25519 -p 40191 root@162.43.180.181` (the Mac's ssh config calls it `sleepbox`). Work only in `/root/unexatlas` (other agents use `/root/rewrite`, `/root/transurfer`, `/workspace/tg`). Use at most 32 render processes. Addresses change when Gio recreates the instance, so ask him for the current SSH command if it refuses. If the box is too busy, the Mac can render this style too.
- zsh does not word-split `$VAR` commands, so use small wrapper scripts (`box`, `bcp`) in the scratchpad.
- The box is shared and busy (other agents' Remotion and ffmpeg jobs). Use about 40 render processes, re-run any chunk that failed (transient libx264 open errors happen), and check frame totals before joining. Start joins from a script file; never run two joins on the same output. Never `pkill -f` with a pattern that also matches your own ssh command line, because it kills your shell.
- Commons rate-limits (429) originals and sometimes a whole IP. Fetch API thumbnails (`iiurlwidth` 2560/1920, or width−40 for small files). If the Mac is throttled, fetch from the box, and the other way round.

## Delivery

- Master: **GitHub Releases** on `giovcristiano/video-assets`, one release per film, tag `ua-<slug>` (`gh release create ua-<slug> --repo giovcristiano/video-assets --target main <file>.mp4`; assets up to 2 GB). On 27 Nov 2026 the repo's **LFS budget was exhausted**, so the `unexplained-atlas-masters` LFS branch can no longer take films (it still holds the two samples). Link: `https://github.com/giovcristiano/video-assets/releases/tag/ua-<slug>`.
- Code kit: branch `unexplained-atlas-kit` (script, align, render, audio, commons, this skill).
- Local copies go in `UNEXATLAS FINAL/<slug>/deliver/`: the master mp4, `_facts_and_sources.md`, `photo_credits.txt`, and the upload notes (or use the `youtube-upload-kit` skill).
- The chat bridge takes at most 30 MiB per file for phone viewers, so send a 720p preview sized to fit (about 1 Mbps for 3 min, 220 kbps for 12 min, 120 kbps for 21 min) and give the release link for the master.
- Work locally in `~/ua_work/<slug>/` (not the iCloud Desktop, where reads and scp time out on evicted files); deliverables go in `~/ua_work/deliver/<slug>/`.

## Formats (rotate between videos; don't repeat the same one twice in a row)

Gio, 26 Nov 2026: "i kind of want deep dives now if you notice all of our videos are the same". **Deep dives (format 3) are the main format from now on**; use the other three for variety between them.

1. **Countdown list**: the islands reference, with 10 to 12 entries of about 80 s each. Good for 15 to 20 minutes.
2. **Chaptered investigation** (the default for 35 to 45 minutes): one theme split into 5 or 6 chapters by *kind* of mystery (e.g. "found by accident", "the city no one can read", "abandoned overnight", "under the sea", "still not found"). Each chapter has one long case of 5 to 7 minutes plus one or two shorter ones, with a cold open per chapter, chapter cards, and a recurring question that pays off at the end.
3. **Single deep dive**: one mystery for 25 to 40 minutes, told as setting → discovery → evidence → each theory tested → verdict → what's still open.
4. **Journey**: a route (by map or by time, oldest to newest) where each place hands over to the next.

## Videos so far

| # | Title | Length | Format | Notes |
|---|---|---|---|---|
| sample | The Most Mysterious Lost Cities on Earth (first 3:20) | 3:20 | countdown list | approved 26 Nov 2026; Cedric M; D-minor pad + low piano score |
| 1 | The Wow! Signal | 20:51 | deep dive, 8 chapters | 27 Nov 2026; 19,678 credits; code graphics (6EQUJ5 bars, beam curve, two horns); Nançay shown as "same type as Big Ear"; release `ua-wow-signal` |
| 2 | The Strangest Lakes on Earth | 12:34 | countdown, 10 lakes | 27 Nov 2026; 11,581 credits; release `ua-strangest-lakes` |
| 3 | How Does a City Disappear? | 40:06 | chaptered investigation, 8 chapters, 15 places | 27 Nov 2026; 36,839 credits; release `ua-city-disappear` |
| 4 | The Antikythera Mechanism | 16:33 | deep dive, 8 chapters | 27 Nov 2026; 15,048 credits; release `ua-antikythera` |
| 5 | The Most Mysterious Stone Monuments on Earth | 13:59 | countdown, 10 monuments | 27 Nov 2026; 12,760 credits; release `ua-stone-monuments` |
| 6 | The Writing No One Can Read | 11:29 | journey through time, 8 stops (date cards instead of numbers) | 27 Nov 2026; 9,847 credits; release `ua-writing-no-one-can-read` |
| 7 | The Tunguska Event | 12:02 | deep dive, 7 chapters | 27 Nov 2026; 10,845 credits; release `ua-tunguska` |
