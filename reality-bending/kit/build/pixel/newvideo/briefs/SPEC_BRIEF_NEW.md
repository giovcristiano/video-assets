# Event-plan brief (Painted Pixel, new videos)

Base dir B=/private/tmp/claude-501/-Users-giovanni-Desktop-FINALLY-50--QUIETER-TRANSURFER-FINAL-KIT-/1a40a5cd-7750-4a48-bfa3-6e146d17e6bd/scratchpad/new

1. Read $B/ref/EVENT_SPEC.md fully: it is the format and the rules. Events must be clearly visible at full-frame size (orb r 6-9, glow r 25-60 with amp 0.4-0.7, rings amp 0.5-0.6).
2. Your task names the video folder V (e.g. v3) and one or more input files $B/<V>plan/spec_inN.json. Each lists scenes: idx, key, name (the painting), start/end (seconds on screen), text (narration), plan_events/plan_atmos (the original idea; adapt it to what is ACTUALLY painted), scene (what was asked for).
3. For EACH scene, look at the painting with the Read tool: $B/<V>full/grid/<name>.jpg (2x view with a labelled grid in 640x360 coordinates). Use real coordinates of lamps, windows, paths, round parts, water, sky.
4. Write $B/<V>plan/specs/<idx>.json = {"idx":..., "atmos":{...}, "events":[...]}. Cues are words/phrases from that scene's `text`, or "@start" with an optional "delay". 2-3 events per scene, 3 if over 12 s, up to 4 if over 18 s. Avoid cues in the first 0.3 s or the last 1.5 s of a scene. Vary the main event type; never the same main type 3 scenes in a row. Use `rotate` only on regions that are truly round in the painting (not ovals, not overlapped by other objects), with r <= 60.
5. Flag (don't fix) any painting with visible lettering/text, a human face toward the camera, a second moon, a recognisable character/brand/logo, or a clear mismatch with its scene.
6. Validate with python3: each file parses and its "idx" matches the filename; every non-@start cue appears (case-insensitive, ignoring punctuation and hyphens) in the scene text; all coordinates are within 0..640 x 0..360; rotate r <= 60. Fix failures.
7. Other agents write into the same specs folder in parallel: only ever write the files for YOUR idx values. Never delete files, never run `rm` on the folder, never run another agent's script. Put any helper script in $B/<V>plan/ with a filename starting with your prefix (given in your task).

Report back only: number of spec files written, and the flagged paintings (name + reason).
