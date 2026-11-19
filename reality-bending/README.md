# Reality-bending channel (Cosmic Geometry): handover

Gio's faceless long-form channel about ideas that sound like they bend reality (Reality Transurfing, Many Worlds, the multiverse). Everything is drawn in code: gold and ice-blue line geometry on deep space, narrated by ElevenLabs "Declan Sage".

**Read `SKILL.md` first.** It is the full style guide: script structure, voice settings, palette, fonts, card layout, motion rules, sound levels, render settings, QA checklist and every correction Gio has given.

## Status (19 Nov 2026)

**Video 1, "How You Can Bend Reality (No, Seriously)": finished.**
- 31:40, 15 chapters. Gio approved it ("everything is PERFECT") after the bell and two animation fixes.
- 1440p upload master (2.55 GB, CRF 10): see "Where the big files are".
- Captions: `kit/br/How_You_Can_Bend_Reality.srt`.

**Video 2, "Every Version of You Already Exists (No, Seriously)": built, waiting on one audio file.**
- Script: cold open + 13 chapters, about 4,540 words. Doc with sources: https://claude.ai/artifact/TmLdZNBKDitJDHfBMcSc6H. Machine copy: `kit/mw/mw_script.py` (writes `mw_script.json` and the per-chapter TTS text `p_<id>.txt`).
- Chapter ids in video order: e0 (cold open), e1, e2, e3, e4, e5, e6, e11, e7, e8, e12, e13, e9, e10. The ids are historical; the order list in `mw_script.py` is what counts.
- Narration: ElevenLabs flow `F3nGxOhcqvlejldkyooU`, voice `kqVT88a5QfII1HNAEPTJ`, model `eleven_v4`, one take per chapter (generation ids in `kit/mw/gens_mw.json`). 26,197 credits in total.
- The first 13 sections are one joined file with 2 s gaps (`every_version_of_you_narration_declan.mp3`). They are aligned: `kit/mw/align_mw.json`.
- **Chapter XI "The Immortal" (id e13) was added later** and is a separate file, `quantum_immortality_chapter_declan.mp3` (191.76 s), sitting on the flow. Gio has to download it and drag it into the chat; the workspace cannot reach ElevenLabs. Until it arrives, `build_tl_mw.py` uses estimated timings for e13 and lists it under `prov` in `layout_mw.json`.
- All 102 scenes are written (`kit/build/mw/M0.js` shared devices, cards and title; `M1.js`-`M5.js` one function per paragraph). Every scene runs clean and no word cue is missing.

## How to continue video 2

```bash
bash reality-bending/kit/restore.sh            # copies the kit to /home/claude/{build,fonts,br,mw}
cd /home/claude/mw && mkdir -p vo chunks
# narration: joined file -> vo/mw48.wav (48 kHz mono) and vo/mw16.wav; chapter e13 -> vo/e13_48.wav and vo/e13_16.wav
python3 align_mw_run.py                        # only if align_mw.json is missing
python3 align_e13.py                           # once the e13 audio is here -> align_e13.json
python3 build_tl_mw.py                         # -> layout_mw.json + /home/claude/build/mw/mw_tl.js
python3 test_scenes.py e                       # must print: missing cues: []
python3 empty_check.py                         # scenes that draw nothing for more than ~1.5 s
python3 stills_mw.py /tmp/sheet.jpg e13        # contact sheet; peek_mw.py for full-size frames
python3 audio_mw.py                            # music beds, bells, sound effects, ducked mix -> mix_mw.wav
python3 render_mw.py 0 2 4 ... & python3 render_mw.py 1 3 5 ...   # 60 s chunks, two workers
bash finalize_mw.sh                            # joins chunks, loudness to -14 LUFS, muxes
python3 captions_mw.py                         # -> Every_Version_of_You_Already_Exists.srt
```

Chunks that end before the e13 chapter card do not change when the e13 audio arrives, so they can be rendered first.

1440p master: `LR_SCALE=1.3333333333 LR_Q=1.0 LR_CRF=10 LR_PRESET=medium LR_DIR=<dir> python3 render_mw.py ...` (about 5 fps per worker here).

## Folder map

- `SKILL.md`: the style guide.
- `kit/build/web/`: video 1 engine (`long_core.js`) and scenes (`L1.js`-`L5.js`), page `long.html`.
- `kit/build/mw/`: video 2 copy of the engine (extra glyphs) and scenes, page `mw.html`.
- `kit/build/synth.py`: the instruments for the music and sound effects.
- `kit/br/`: video 1 pipeline (alignment, timeline, audio, render, captions, finalize) and its data.
- `kit/mw/`: video 2 pipeline and data.
- `kit/fonts/`: Cinzel and Cormorant Garamond.

## Where the big files are

Upload masters and narration audio are NOT on this branch, so cloning it stays quick. They are on the `reality-bending-masters` branch, stored with Git LFS.

## Rules that matter most (the rest is in SKILL.md)

- No AI-looking imagery, no big on-screen words taken from the narration, text away from the edges.
- Every chapter card has its own line. Vary the visuals; nothing jumps or flickers.
- Bells and sound effects stay far behind the voice.
- Honest framing: models are called models; physics keeps its real disagreements; every fact is checked.
- Never compress an upload master to make it smaller.
