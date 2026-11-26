"""Edits that bring SKILL.md up to date after the first 3-hour video. Applied to the kit copy here,
and sent as the same edits to Gio's saved skill."""
import json, sys

EDITS = [
(
"""4. **Plan the time and say it up front.** A 3-hour video is a long job: research and script 1.5 to 2 hours, stills 30 minutes, narration 30 minutes, building and rendering 2 to 3 hours, checks and kit 30 minutes. Background renders are stopped a few minutes after a reply ends, so keep working in the same turn until the file is done.""",
"""4. **Plan the time and say it up front.** The first 3-hour video (25 Nov 2026) took about 3.5 hours end to end on this 2-core machine: script about an hour, 27 stills about 10 minutes (fire every generation first; they run in parallel on ElevenLabs' side), 23 narration parts about 6 minutes each (also in parallel), 39 scene loops 12 minutes, 43 tails 20 minutes, pad 6 minutes, mix 5 minutes, joining 2 minutes, then the kit. Background renders are stopped a few minutes after a reply ends, so keep working in the same turn until the file is done."""
),
(
"""- **Outro, about 1 to 2 minutes:** a gentle recap of where we travelled, a relax cue, the soft subscribe line, then "Sleep well, and goodnight.\"""",
"""- **Outro, about 1 to 2 minutes:** a gentle recap of where we travelled, a relax cue, the soft subscribe line, then "Sleep well, and goodnight."
- **Quiet music tail:** a 3-hour video's narration ends around 2:45 to 2:50 (about 20,000 words at 120 words a minute). The cabin scene and the pad carry on to exactly 3:00:00 and fade out. It is the last chapter ("Quiet music to the end") and the description says so, so the title can honestly say 3 Hours and nobody is woken by sudden silence or autoplay."""
),
(
"""## 5. Voice: Theo Silk

- `creative_generate_speech`, `voice_id: UmQN7jS1Ee8B1czsUtQh`, `model_id: eleven_v4`, `generations_count: 1`, all calls on one flow (`creative_create_flow` first). Never call it again to "retry": it charges again.
- Gio's rule: generate the narration in as few, long generations as the model accepts (his words: one go, not many clips that flood the chat with players). Do not generate per sentence or per segment. Split only where a request would be too long, at segment boundaries, into the longest parts that work.
- Cost: about 1 credit per character (the 190-character audition cost 189 credits). A 3-hour script is about 120,000 credits. Tell Gio the cost before the first big generation of a video.
- Download each part: `creative_get_flow_run_status` once for the `content_url`s, then `curl` them (the workspace reached elevenlabsusercontent.com on 24 Nov 2026).
- Pace: Theo read the 37-word audition in 13.9 seconds (about 160 words a minute), too quick for sleep. Slow it by **lengthening pauses, not by stretching his voice**: detect the silences between sentences (silence under about -45 dB for over 150 ms) and pad each to 0.9 to 1.4 seconds, longer (2 to 2.5 seconds) between segments, until the whole runs at about 120 words a minute. Inline v4 tags such as `[softly]` may be tried on a short line first; measure before using them across a video.
- Timing: the sentence start times from the silence split drive the scene cuts and the captions.""",
"""## 5. Voice: Theo Silk

- `creative_generate_speech`, `voice_id: UmQN7jS1Ee8B1czsUtQh`, `model_id: eleven_v4`, `generations_count: 1` (the default is 2: always pass 1), all calls on one flow (`creative_create_flow` first, the same flow as the stills). Never call it again to "retry": it charges again. No audio tags: the plain text read is the voice Gio chose.
- **The connector caps eleven_v4 at 5,000 characters per generation** (an 8,503-character call failed with "Prompt must be at most 5000 characters"). Gio's rule is as few, long generations as the model accepts, so pack the script into parts at sentence boundaries: `python3 solar/pack.py` finds the fewest parts under 4,990 characters, then evens them out (23 parts of 4,866 to 4,973 characters for the 113,226-character Solar System script) and writes `partNN.txt` and `parts.json`. Expect that many speech players in the chat and tell Gio why. Print each part and paste it into the call exactly.
- Cost: 1 credit per character. The 20,300-word Solar System script was 113,226 characters = 113,226 credits. Tell Gio the cost before the first big generation of a video.
- Each part takes about 5 to 6 minutes to generate; fire them all, then call `creative_get_flow_run_status` once per batch of 20 sessions (the answer is long: it is saved to a file, parse the `content_url`s out of it) and `curl` them into `solar/tts/`.
- What Theo's long-form reads measure like: about 340 s per 4,900-character part, 154 words a minute with his own pauses, about 194 words a minute while speaking. Sentence-end pauses about 0.6 s, comma pauses about 0.3 s, no breaths, levels within 1 dB from part to part, peaks about -4 dBFS.
- Slow it by **lengthening pauses, never stretching his voice**: `solar/narr.py` finds every pause (quieter than the part's speech level minus 26 dB, and never above -42 dB, for 120 ms or more), aligns the text to them (`align2`: commas and sentence ends of the text matched to the pauses in order, sentence ends required, commas optional, a second pass that follows the first pass's matches so drift cannot build up), cuts each sentence out with 70 ms before and 160 ms after, stretches its comma pauses x1.3, and lays the sentences out again: 1.85 s between sentences (+0.012 s per word of the sentence before, +/-0.15 s), 3.4 s between segments, 5.5 s between chapters, narration starting at 4.6 s. That made 120 words a minute and a 2:49:15 narration. About 2 to 4 percent of boundaries may land on a comma instead of the full stop; that only moves a pause, nothing is lost.
- Output: `solar/audio/vo.wav` and `solar/timeline.json` (every sentence's start and end), which drive the scene cuts, the chapters and the captions."""
),
(
"""- Speed: `pxmoon.py` renders frame by frame at about 27 frames a second at 1080p (3:09 took 3.5 minutes). That is fine for tests.
- **For a 2 to 3 hour video, build the loop renderer first (not built yet):** render each scene once as a seamless 24-second loop (round every effect speed to whole cycles per 24 seconds, as Gio's earnd engine does), make it lossless, then let ffmpeg repeat each loop for its scene length (`-stream_loop`), render only the dissolves and the title card in Python, and join everything with the concat demuxer. Check that frame 0 and frame 720 of each loop are identical.""",
"""- Speed: `pxmoon.py` renders frame by frame at about 27 frames a second at 1080p (3:09 took 3.5 minutes). That is fine for tests.
- **Long videos use the loop renderer, `px/pxlong.py` + `solar/build.py`** (built for the Solar System video):
  - Every effect is periodic in 24 s (`qw()` rounds speeds to whole cycles per 24 s; particle lifetimes are 3, 4, 6, 8 or 12 s). Check with `python3 px/pxlong.py check <names>`: it draws every effect at t and at t+24 and prints the largest difference (all 39 scenes gave under 0.000001).
  - Each scene is rendered once as a 24 s loop (`python3 px/pxlong.py loop <names>`, 360 steps at 15 fps, x4 nearest to 2560x1440, `fps=30`, x264 veryfast CRF 26, `-tune animation`, keyint 720). The 39 loops took about 12 minutes with two workers.
  - `solar/build.py plan` lists the cuts (a scene changes where the script's `@scene` changes, the cut centred in the pause between segments); `build.py head`, `build.py tails:0:2` and `tails:1:2` render the fade-in with the title card and, for each scene, the remainder after its whole loops plus the 1.6 s dither dissolve into the next (the last one fades to black); `build.py list` writes `concat.txt`.
  - Join: `ffmpeg -f concat -safe 0 -i solar/concat.txt -i solar/audio/mix.m4a -map 0:v -map 1:a -c copy -movflags +faststart out.mp4`. Every piece is a whole number of 1/15 s steps and has identical encoder settings, so the copy join is exact.
  - Effects update at different rates to keep the file small: stars and glitter 7.5 updates a second, waves, corona and flicker 5, boil 3, glows once a second, particles 15 (`DIV` in `pxlong.py`). That gave 1.3 Mbit/s for the whole video (most scenes 0.3 to 2 Mbit/s, the boiling Sun 3.5).
  - Effects per scene live in `Scene.__init__` in `pxlong.py` (twinkle on every scene, plus boil, glitter, flicker, waves, particles and glows placed from the grid sheets). `DIM` darkens the brightest stills; `recolour_neptune()` turns the old cobalt Neptune into its true pale greenish blue."""
),
(
"""## 8. Sound
- `audio4.py` builds the pad and the mix: a slow chord cycle (five warm voicings; each chord lasts 17 seconds and the next starts 13 seconds in, so they overlap by 4), soft filtered tones through a block-based comb and all-pass reverb, the voice at about -15 dB RMS and the pad about 16 dB under it. Change `DUR` and the voice file for each video.""",
"""## 8. Sound
- `audio4.py` is the test version (too slow for long videos). For long videos: `solar/pad.py <seconds>` renders the pad block by block at 24 kHz (a 3-hour pad in about 6 minutes): ten warm voicings in D major, each chord 17 s with a new one every 13 s, wandering in a seeded order, soft detuned tones, low-passed, through a 7-second convolution reverb, 3 s fade in and 25 s fade out. Use a new seed (`rng` in pad.py) for each video so the music is not the same every time.
- `solar/mix.py` puts the pad 16 dB under the voice's active level, measures the mix and sets it to -18 LUFS with a limiter at -2.4 dBFS, AAC 192k. The Solar System mix measured -18.0 LUFS integrated, LRA 7.9 LU, true peak -1.8 dBTP (the AAC encode overshoots the -2.4 dBFS limiter a little; use `limit=0.70` to land under -2)."""
),
(
"""- Every video gets an upload kit folder exactly like `upload_kit/the-moon-is-leaving/`:""",
"""- `solar/kit.py` writes a video's text files from the timeline: captions (two lines of at most 42 characters, split at commas, timed from the voice), chapters (from the scene plan, plus "Quiet music to the end"), titles, description, tags and the pinned comment.
- Every video gets an upload kit folder exactly like `upload_kit/the-moon-is-leaving/`:"""
),
(
"""## 10. Costs (ElevenLabs credits)
- A painted still: 190. A 3-hour video uses about 30 (about 5,700), fewer as the library grows.
- Narration: about 1 credit per character, about 120,000 for 3 hours.
- Total for a 3-hour video: about 126,000. Animation, music and thumbnails cost nothing.
- Spent so far: 2,280 on stills for the two tests (12 stills), 1,890 on voice auditions, about 400 on an early ElevenLabs placeholder line.""",
"""## 10. Costs (ElevenLabs credits)
- A painted still: 190. A 3-hour video uses about 30 (about 5,700), fewer as the library grows (39 stills now).
- Narration: 1 credit per character, about 113,000 to 120,000 for 3 hours.
- Total for a 3-hour video: about 120,000 to 126,000. Animation, music and thumbnails cost nothing.
- Spent so far: 2,280 on stills for the two tests (12 stills), 1,890 on voice auditions, about 400 on an early placeholder line; the Solar System video 5,140 (27 stills) + 113,226 (narration), plus one 8,502-character narration call that the connector refused as too long (it may have been billed)."""
),
(
"""## 11. The tests so far
| Test | Length | What it shows |
|---|---|---|""",
"""## 11. Videos and tests so far
| Video | Length | What it is |
|---|---|---|
| A Journey Through the Solar System (`upload_kit/journey-through-the-solar-system/`) | 3:00:00 | The first full video. 101 segments, 20,339 words, Theo Silk, 43 scenes (27 new stills + 12 library), narration 2:49:15 then quiet music. Script in `solar/script_1-4.txt`, timeline in `solar/timeline.json`. |
| Test | Length | What it shows |
|---|---|---|"""
),
(
"""- `brand/` (profile picture, banner, watermark, logo 28 source, `brand.md`)""",
"""- `px/pxlong.py` (the long-video engine: periodic effects, loops, title card, encoder)
- `solar/` (the first full video's pipeline, reuse it for the next one): `script_1-4.txt` (the script: `## Chapter`, `@scene`, one paragraph per segment), `script.py` (parser), `pack.py` (narration parts), `partNN.txt` and `parts.json`, `tts_sessions.txt`, `narr.py` (alignment and pauses), `pad.py`, `mix.py`, `build.py` (cuts, head, tails, concat list), `kit.py` (upload text), `timeline.json`, `scenes.json`, `sessions.txt` (which generation made each still)
- `brand/` (profile picture, banner, watermark, logo 28 source, `brand.md`)"""
),
(
"""12 approved stills are already in `px/ai/` (Sun, Earth, Jupiter, Saturn, Neptune, the cabin, and six Moon scenes): reuse them whenever they fit.""",
"""39 approved stills are already in `px/ai/`: reuse them whenever they fit. Space and Sun: sun, sun_surface, parker (Parker Solar Probe), nebula (the Sun's far future), m_eclipse. Planets and moons: mercury_globe, mercury_surface, venus_space, venus_surface, earth, earth_night, aurora, m_impact, m_ocean_moon, m_fullmoon, m_footprint, m_beach, mars_globe, olympus, mars_sunset, asteroids, ceres, jupiter, redspot, io, europa, saturn, rings, titan, enceladus, uranus, miranda, neptune (recoloured in code), triton, pluto, charon_view. The edge: voyager, oort. Home base: cabin."""
),
(
"""`px/ai/` (12 approved stills)""",
"""`px/ai/` (39 approved stills)"""
),
(
"""- Keep the kit up to date after every video (skill, prompts, upload kit, stills library) and re-send the zip. Gio asks for this on every channel: everything needed to carry on outside the original chat.""",
"""- Keep the kit up to date after every video (skill, prompts, upload kit, stills library) and re-send the zip. Gio asks for this on every channel: everything needed to carry on outside the original chat.
- **Finished videos go on GitHub** (Gio, 25 Nov 2026: "I sent you github. Use that to upload the full video here"). A 3-hour file is about 2 GB and the chat takes at most 500 MiB a file. Repo `giovcristiano/video-assets`, branch `sleep-scifi-masters`, Git LFS for `*.mp4`, one file per video in the branch root, named `sleep-scifi-<n>-<kebab-title>.mp4` (a re-delivery gets `-v2`), listed in the branch README with length, size, sha256 and a raw download link (`https://github.com/giovcristiano/video-assets/raw/refs/heads/sleep-scifi-masters/<file>`). Attach the repo with push access, work in a fresh folder (`git init`, add the remote, `git fetch --depth 1 origin sleep-scifi-masters` and check it out), hard-link the file in, add only the named files (never `git add .`), commit, push, then confirm the LFS object with the batch API (`POST https://github.com/giovcristiano/video-assets.git/info/lfs/objects/batch`, operation download, expect a download action). The 2.06 GB Solar System file uploaded in under two minutes. GitHub caps LFS files at 2 GB on Free and Pro plans (the 2,064,063,811-byte file went through, so the cap is 2 GiB); a longer video near that size needs a higher CRF or two parts. Put the link in the reply and on the upload kit page."""
),
]


def apply(text):
    for old, new in EDITS:
        assert text.count(old) == 1, old[:80]
        text = text.replace(old, new)
    return text


if __name__ == "__main__":
    p = sys.argv[1]
    t = open(p).read()
    open(p, "w").write(apply(t))
    json.dump([{"old_string": o, "new_string": n} for o, n in EDITS], open("/home/claude/sleep/solar/skill_edits.json", "w"), indent=1)
    print("applied", len(EDITS))
