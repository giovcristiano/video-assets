# Sleep Sci-Fi channel kit

Everything needed to carry the Sleep Sci-Fi channel on in a new chat.

## Restore
1. In the new chat, attach this zip and say: "Use the Sleep Sci-Fi skill and this kit."
2. Claude unzips it with `unzip Sleep_Sci-Fi_channel_kit.zip -d /home/claude/`, which recreates `/home/claude/sleep/` (the scripts use that path).
3. `pip install --break-system-packages -r /home/claude/sleep/requirements.txt` (ffmpeg needed).
4. The ElevenLabs connector must be attached (voice and stills). The free stand-in voice for tests needs the Kokoro model files in `models/` (see SKILL.md, section 0).

## What's inside
| Path | What it is |
|---|---|
| SKILL.md | The full playbook: what's locked in, what was rejected, script, voice, pictures, engine, sound, upload kit, costs, how to work with Gio. Also saved to Gio's skills as `sleep-scifi-videos`. |
| PROMPTS.md | The image prompt formula and all 64 approved prompts (12 from the tests, 27 from the Solar System video, 25 from the Black Holes video). |
| px/pxlong.py | The long-video engine: 24-second seamless scene loops, every effect, the title card, the encoder. |
| px/pxtest.py, px/pxmoon.py | The first engine and the worked 3-minute example (tests only). |
| px/thumbs.py | Thumbnail maker. |
| px/ai/ | The 64 approved painted stills (the library: reuse them). |
| solar/ | The first full video's pipeline, ready to copy for the next one: the script (`script_1-4.txt`), parser, `pack.py` and the narration parts and sessions, `narr.py` (pauses and timings), `pad.py` (music), `mix.py`, `build.py` (cuts, head, tails, join list), `kit.py` (upload text), `timeline.json`, `scenes.json`. |
| bh/ | The Black Holes video's pipeline (the newest: copy this folder for the next video). Same files as solar/, with `narr.py` aligning sentences from speech-recogniser word timings (`tts/partNN.words.json`), and `skill_edits.py`. |
| qc/ | The checks: `asr_words.py` (word timings), `content_check.py` (every word against the script), `boundary_check.py` (every sentence cut), `video_qc.py` (frames, seams, black, contact sheet, loudness), `kit_check.py` (captions, chapters, titles, tags), `motion_map.py` (where each scene moves), `make_kit.sh` (this zip). The speech models are downloaded, not zipped (SKILL.md, section 5). |
| tts4.py, audio4.py, audio/vo4.json | Stand-in narration, pad and timings for the Moon test. |
| brand/ | Profile picture (logo 28), pixel banner, watermark, palette and fonts (brand.md), and the code that drew them. |
| brand/logos2/Sleep Sci-Fi logo 28.png | The logo file the engine and thumbnails read. |
| upload_kit/ | Live page (rebuild with `python3 upload_kit/build_page.py`): channel.md, video_template.md, index.html, journey-through-the-solar-system/ (the first real upload: thumbnails, titles, description, tags, chapters, captions, pinned comment), the-moon-is-leaving/ (test example). |
| fonts/ | Press Start 2P and Jost. |
| ref2/STUDY_NOTES.md | The study of the reference video (structure, pace, sound). |

Not in the zip (too big, rebuilt by the scripts): the scene loops, tails, narration audio and the finished video.

## Status (25 Nov 2026)
- Locked: name, logo 28, pixel banner, painted-pixel style, voice Theo Silk (ElevenLabs `UmQN7jS1Ee8B1czsUtQh`, `eleven_v4`).
- Made: "A Journey Through the Solar System" v2, 3:00:00 (narration to 2:48:43, then quiet music), and "A Journey to the Black Holes", 2:00:00 (narration to 1:49:28), both 2560x1440 with Theo, both checked sentence by sentence. Plus the two short tests.
- Masters: on GitHub, `giovcristiano/video-assets`, branch `sleep-scifi-masters` (Git LFS):
  - `sleep-scifi-1-journey-through-the-solar-system-3-hours-v2.mp4`, 2,062,430,133 bytes, sha256 `ac095c6ce47764c2441040a2d5d09af8f8f62896bcb81f9fbc5f1840bc557a27`
  - `sleep-scifi-2-a-journey-to-the-black-holes-2-hours.mp4`, 1,752,798,649 bytes, sha256 `89257498ad74c29f068458e0f9723833730647af49df4c2d7efb6b56a6ba9666`
  - `sleep-scifi-1-journey-through-the-solar-system-3-hours.mp4` is v1, replaced (244 sentences cut a clause off): do not upload it.
- Next: the third long video. Copy bh/ to a new folder, write the script in the same format, reuse library stills, paint only what's missing, and run every check in qc/ before delivering.

## Status (26 Nov 2026)
- New opening, locked: no title card; a pixel subscribe animation plays over the intro's subscribe line only (`CTA` in px/pxlong.py, wired in edge/build.py). Copy `edge/` (not bh/) for the next video: its build.py and narr.py carry these changes.
- Video 3, "A Journey to the Edge of the Universe": first 3:03 made and checked (edge/), on the masters branch as `sleep-scifi-3-edge-of-the-universe-first-3-min-v2.mp4`. New still: px/ai/edge_hill.png (65 in the library).
- Rendering now happens on a rented vast.ai GPU box (SKILL.md section 14). Never leave keys or files on it.
- The whole kit is also on GitHub: `giovcristiano/video-assets`, branch `sleep-scifi-kit`.
- Video 3 finished: "A Journey to the Edge of the Universe", 1:40:00, on the masters branch as `sleep-scifi-3-a-journey-to-the-edge-of-the-universe-1h40.mp4` (sha256 2717de45...). Upload kit in upload_kit/a-journey-to-the-edge-of-the-universe/. 113 stills in the library now.
