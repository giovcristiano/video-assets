# First-half build (cold open + Parts 1-4), started 18 Nov 2026 16:35 Melbourne
Gio said: build it HERE (not in Claude Code), give him the first ~15 min, he approves, then the second half.
Script approved as written: script30/script30.json (ids co*, c1a-c1g built; new p1_08-p1_23, p2_*, p3_*, p4_*).
Approach: one timeline + scenes file + mix per part; comps H1P1..H1P4 (15fps 720p preview); render chunks to rm/out/h1/pN; concat; send each part then the joined half.
Files: h1/spoken.json (TTS text), tts/lines/<id>.wav, h1/build.py -> rm/src/h1_pN.json, rm/src/h1p1.jsx.. (scenes), h1/mixlib.py + h1/mix_pN.py, rm/src/h1.jsx (root).
Rules: HANDOVER.md sections 3,4,8. No fabricated quotes/posts; real photos graded dark; one scene per idea 4-12 s.
Don't run the Claude Code build in parallel (same repo). Push to repo when parts are done.

## Progress log
- 17:05 Part 1 built, rendered, sent to Gio (rm/out/h1/Part1.mp4). Part 2 scenes (rm/src/h1p2.jsx) + mix done, rendering to rm/out/h1/p2. Part 3 scenes written (h1p3.jsx), timeline built; needs stills check, mix (h1/mix_p3.py), render. Part 4 not started (plan: scenes claude3, contender, sonnet, remember, experiment, blackbox, features, ggb, obsessed, proof, essay, geniuses, squeeze, problem, revenue, burn, weapon).
- To do at the end: re-render Part 1 chunks c09,c10 after enlarging Track in h1kit (logic scene), join all parts (h1/mux.sh n), one loudness for the joined file, send, update doc line Part 3 #16 ("calls" -> "turns to"), push project to repo (copy rm/src, h1/, tts/vo.json+lines, script30).
