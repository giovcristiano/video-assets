# SpaceX film: working notes (third film on Gio's business-documentary channel)

Brief (Gio, 20 Nov 2026, 06:52): "Make a third one on SpaceX ... same VIDEO STRUCTURE and timelines YES, specific things to the company, lots of research yes, but don't use the same template over and over". At 07:50 he pushed back on people photos; answer given: Claude does not pull photos of people off the web (a line it holds, not a block); he supplies them, initials until then.

## State
- `script/facts.md` (41 sources, S1 = the Form S-1, S26 = Q3 2026 release), `script/make.py` -> script.json (303 lines, 4,728 words, cold open + 11 chapters + outro).
- Narration: Vincent (`uju3wxzG5OhpWcoi3SMy`, eleven_v4), 21 chunks, 27,578 credits, flow `fIejvsAe08hS2LR3fu0B`; ids in `tts/ev/vincent/gens.json`. THIS MACHINE CAN NOW REACH ELEVENLABS' FILE HOST: audio was downloaded directly (`tts/ev/vincent/src/`), no hand-over by Gio. Cut with `h1/vv_build.py vincent ...` (patched: works without the placeholder voice); 303 lines, 29.1 min of speech; ASR check mean 0.98 (`asr.json`). Names to ask Gio's ear about: Omelek, Kwajalein ("Kwajalin"), Ratsat, Maersk, Koenigsmann.
- Always build with `H1_VOICE=vincent python3 h1/build.py <n>`; mix `H1_VOICE=vincent python3 h1/mix.py <n>`; render `cd rm && node render_full.mjs SXP<n> 1 out/sxf/p<n> 600`; mux `bash h1/mux.sh <n> sxf`; join `bash h1/final.sh`.
- Look: D-DIN (SIL OFL, what spacex.com is set in) + B612 Mono; black stage, white, one blue (#45a2f5); chapter card drawn like the launch webcast (timeline of the 11 chapters, T+ clock = the film's real running time). Kit: `rm/src/sxkit.jsx`, devices `sxd1..4.jsx`, board `sxt.jsx`. Scene specs: `h1/build.py` (cold open + ch1), `h1/p<N>.py` (P = list of scenes).
- Captures: `h1/pwcap.py` + `h1/caps_spec.py` (headless Chromium; isolates the chosen block; highlight boxes measured). sec.gov and spaceflightnow.com refuse the headless browser (403): those go through Gio's Chrome (`mcp__claude-in-chrome`, helper JS `CAP(anchor, keys, off)` then a `zoom` with save_to_disk, registered with `h1/chromecap.py`). Do not work around blocks.
- Photos of hardware and places: `h1/commons.py` (Commons API, PD / CC0 / CC BY / CC BY-SA only; never a photo whose subject is a person). The API rate-limits: use `batch`.
- Logos: real files only (Simple Icons; SpaceX's own header wordmark saved from spacex.com as `rm/public/svg/si-spacexword.svg`).
- Rule from his note: no layout on repeat. Count device use per film before rendering (`h1/audit.py`, to write).
