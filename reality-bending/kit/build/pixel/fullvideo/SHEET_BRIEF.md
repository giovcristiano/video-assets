# Scene sheet brief (Painted Pixel remakes)

Base dir B=/private/tmp/claude-501/-Users-giovanni-Desktop-FINALLY-50--QUIETER-TRANSURFER-FINAL-KIT-/2432ee48-375c-4762-8302-7842662bcac3/scratchpad/kit

Read first: $B/reality-bending/kit/build/pixel/PAINTED_PIXEL.md and $B/reality-bending/kit/build/pixel/PROMPTS.md (formula and examples; never reuse those stills).

Your input file (given in your task) is a JSON list of scenes: idx, ch (chapter), t0, t1 (seconds), text (narration over the scene).

For EVERY scene produce one entry and write a JSON array to the output file given in your task:
{"idx": <same>, "name": "<unique lowercase slug with your prefix>", "reuse": null or a name you defined earlier in YOUR batch, "scene": "<Scene clause>", "composition": "<Composition clause after 'wide 16:9, '>", "light": "<Light clause; never start it with 'dark overall'>", "dawn": false|true, "events": [{"cue": "<exact word/phrase copied from this scene's text>", "what": "<event made only of light / the painting's own pixels / tiny flat interface objects, with rough location>"}], "atmos": "<what twinkles / breathes>"}

Rules:
- Events first: 2-3 per scene, 3 if the scene is over 12 s. Pick a painting where those events can visibly happen on the narrator's words.
- Things that will move must be round (to rotate) or light-emitting (lamps, windows, screens, beams, water, stars, smoke, dials).
- Never plan a code-drawn figure or object; a moving person is a wisp of light. A person in a painting is a small lone figure seen from behind.
- No faces toward the camera, no gore, no famous characters, film scenes, logos, brands, or real recognisable people (historical people only as a small figure seen from behind).
- No text, signs, equations, writing on boards or lettering anywhere. Add "no numbers" with any clock, dial, gauge or phone; "no writing on the board" with any blackboard.
- One moon at most per picture.
- Vary settings strongly; reuse at most ~10%. Stay inside the visual world given in your task (each video has its own; don't use the motifs listed as belonging to other videos).
- Keep clauses concise, like the approved prompts.
- Other agents work in parallel: put any helper script ONLY in your plan folder with a filename starting with your prefix, and never delete or overwrite files you did not create.
- Validate: the JSON parses; every cue is a case-sensitive substring of its scene text; names unique. Fix failures.

Report back only: number of entries, number of reuses, problems.
