# SpaceX, fourth pass (started 20 Nov 2026, 21:10 AEDT)

Gio, 21:09: "spaceX exact same story as Nvidia it's too AI-ish like it just looks WAY too AI way too much copy/paste lazy templating add way
more unique animations that dont look like AI more real pictures more EVERYTHING like way less templatised. and also turn the music volume
slightly lower". 21:11: "you can get rid of all the sources that arent pictures or quotes like all the "source" in the bottom left look ugly".

Diagnosis: the film is dressed as a mission-control HUD: letter-spaced mono micro-captions (`m`) in 127 of 234 scenes, the mission clock in 62,
flags in 41, thin outline drawings of rockets (`veh`, `profile`), dials. That is the stock AI-dashboard look.

Plan
1. Bottom-left source lines off (bk.B `src`): keep only notes a picture needs (illustration, not to scale, disputed/unconfirmed). Sources stay in DESCRIPTION.
2. Mono micro-captions: remove the ones that repeat the narration; the few that carry information become normal sentence-case text.
3. Clock, flag, outline vehicles: only where the countdown or the vehicle IS the point; otherwise a real photograph or the scene's own animation.
4. More real photographs: NASA library (h1/nasa.py), SpaceX's own pages (h1/sitecap.py). Never a person as subject, never a company-credited NASA record. Look at each.
5. One animation per sentence for the kit-only scenes: new file rm/src/sxz.jsx, kinds start with `z`, full-frame (same method as nvidia/rm/src/nvz.jsx).
6. Places on a map.
7. Music 2 dB lower (h1/mixlib.py MUSIC_TRIM), re-mix all parts.
8. Audit, contact sheets, then render all eleven parts (after the Nvidia render; one render at a time; never clear /tmp/remotion-webpack-bundle-* while a render runs).

Status (update as you go)
- 21:20 DONE, global, in one place (h1/bk.py `_labels`, `_note`, list `KEEP`): caption labels 224 -> 56 (in 53 scenes, was 127), written as ordinary
  sentence-case text (kind `m` now draws with D-DIN, not B612 mono); clock labels dropped unless in KEEP; foot-of-frame source lines 100+ -> 20 notes
  (illustration / not to scale / disputed). Corner brackets off portraits; flags are filled tags in sentence case. Board passes `cues` to every kind and
  draws kinds starting with `z` full-frame. Timelines before this pass are saved in the scratchpad folder sx_before/ (only needed to compare).
- TODO per chapter: real photographs in place of outline drawings (h1/nasa.py to fetch; look at each), bigger captures, one-off animations in a new
  rm/src/sxz.jsx (register in sxt.jsx KIND as ...KINDZ), places on the map (map= on B(...), points via bk.MPT(lon, lat)).
- TODO: music 2 dB lower (mixlib MUSIC_TRIM) and re-mix all parts; audit; contact sheets (h1/zsheet.py <part> <out.jpg> <seconds...>); render all
  eleven parts AFTER the Nvidia render finishes (h1/render_parts.sh in two jobs of <2 h each), h1/final.sh, verify, upload, describe, mirror.
- Nvidia at 21:20: job A2 (chapters 2-6) rendering; then `bash /home/claude/redo_nv2.sh /home/claude/nv_chunks_b.txt` (7-11, NO join yet), then a
  fix-up job for the chunks touched by the source-line removal (parts 1-2 against scratchpad nv_rendered/, parts 3-11 chunks not in the lists but
  changed against the delivered baseline), then `bash h1/final.sh /home/claude/nvidia/Nvidia_full_1080p.new.mp4`, verify 63,847 frames, upload.
- 21:55 Nvidia plan fixed: job A2 (chapters 2-6) running; then `bash /home/claude/redo_nv2.sh /home/claude/nv_chunks_b1.txt` (7, 8, 9), then
  `bash /home/claude/redo_nv2.sh /home/claude/nv_chunks_b2.txt join` (10, 11 and the fix-up chunks of 1, 2, 4, 6 found by comparing timelines: scratchpad nv_fix.json),
  which also joins and checks the master. Each job is under 2 h. NOTE: redo_nv2.sh clears /tmp/remotion-webpack-bundle-* when its parts are done: no SpaceX stills at that moment.
- 21:55 SpaceX, done since 21:20: small labels no longer monospace (sxkit `Mono` = D-DIN), quotes set as quotes (no recording light / level meter), exact dates are
  date chips (sxd2 `Clock`), rockets are solid shaded bodies (sxd1 `Vehicle`), thicker trajectories, chapter cards on real photographs (bk.CHP), photo captions in
  sentence case, 16 new NASA photographs placed (h1/real.py, "fourth pass" block), 19 one-off animations (rm/src/sxz.jsx + h1/z4.py), 8 date stamps removed,
  music -2 dB (mixlib MUSIC_TRIM), scenes fitted to the frame (h1/fit.py -> h1/fit.json, applied by h1/build.py).
  TODO: finish fit for all parts, re-mix all parts, full contact sheets (h1/zall.py <part> <out.jpg>), fix what they show, render, verify, upload.
