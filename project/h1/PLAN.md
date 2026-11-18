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
- 17:20 Parts 2,3,4 scenes + mixes done and stills checked. Background: P3 render -> re-render P1 c09,c10 + P2 c05 (bigger Track) -> P4 render (queued). When all done: python3 h1/mix_p1.py (already current), h1/join.sh  -> rm/out/h1/FirstHalf.mp4; contact-sheet check; send to Gio; push. Doc line P3 #16 already updated. Half 1 = 11.6 min.
- 17:25 NEW DIRECTION from Gio: no halfway stop. Build ALL parts (5-9 + outro) and send the FULL ~30 min video in one file; he then lists changes. Told him 1.5-2 h. TTS for p5-p9 running (tts/gen_h2.log). Part 4 render was running (rm/out/h1/p4). Remaining: scenes h1p5..h1p9.jsx, specs in h1/build.py (P5..P9, outro at end of P9), mixes mix_p5..9.py, renders, h1/join.sh 1 2 3 4 5 6 7 8 9 -> FirstHalf.mp4 (rename Full), re-encode if > 480 MB, send, push.

## 18:00 status (second half build)
- Gio (17:39): "just make a low quality one for now ... let's just get the 30 minute video out". (17:51): asked for whatever is done -> sent Anthropic_Parts1-5_preview.mp4 (14:21, joined with h1/join.sh 1 2 3 4 5).
- Voice for all 201 lines done (tts/lines, tts/durs.json). p8_22 was regenerated after a disk-full truncation.
- DISK: /tmp/remotion-webpack-bundle-* (676 MB each) filled the disk once. stills.mjs and render_full.mjs now delete their bundle at the end; if a render crashes, `rm -rf /tmp/remotion-webpack-bundle-*` (when no render is running).
- Parts: scenes rm/src/h1p5.jsx ... h1p9.jsx; specs P5..P9 in h1/build.py; mixes h1/mix_p5.py ... mix_p9.py; all registered in h1.jsx + index.jsx (H1P5p ... H1P9p).
- P5: rendered, mixed, muxed (Part5.mp4). P6: rendered, mixed, muxed (Part6.mp4). P7: timeline built (216 s), stills checked and fixed, render started 18:00 (rm/out/h1/p7.log). P8: build.py 8 running (rm/src/h1_p8.json is a placeholder until it finishes). P9: spec written, not built (placeholder json).
- Next: when build 8 ends -> python3 h1/build.py 9; stills for P8 and P9 (SCALE=0.4 node stills.mjs H1P8 <times>), fix overflow, render H1P8p then H1P9p (one render at a time, 2 cores); python3 h1/mix_pN.py; bash h1/mux.sh N; bash h1/join.sh 1 2 3 4 5 6 7 8 9 -> rm/out/h1/FirstHalf.mp4 (rename Anthropic_full_preview.mp4), send; push to repo; update HANDOVER.md.
- New music used in P5-P9 (credit, CC BY 4.0): km_tempting_secrets, km_floating_cities, km_thunderbird, km_stay_the_course, sb_electric_dreams, sb_escape_velocity, km_black_vortex, sb_discovery, sb_affirmations, sb_age_of_wonder (plus the earlier ones).

## 18:32 FULL VIDEO DELIVERED
- Anthropic_full_preview.mp4 sent to Gio: 27:35.6, 720p15, 372 MB, AI voice. Built with `bash h1/join.sh 1 2 3 4 5 6 7 8 9` (output rm/out/h1/FirstHalf.mp4, copied).
- Part starts in the joined file: P1 0:00, P2 4:19, P3 6:37, P4 9:08, P5 11:38, P6 14:21, P7 17:08, P8 20:44, P9 24:22, outro 27:23.
- Chapter titles as rendered: 1 The Walkout, 2 The Crypto King, 3 Catch-Up, 4 The Breakthrough, 5 The Weapon, 6 The Bill, 7 The Standoff, 8 The Explosion, 9 The IPO.
- After the first render, chunks were re-rendered for three near-empty openings (P5 bn1, P6 settle, P6 hack) and the P8 defenders scene. All are in the joined file.
- Waiting for: Gio's change list (picture + sound notes with timestamps). Then: IPO lines update, "From memory" fact re-check, Daniela photo, his voice, 1080p30 final.
- Known small things to offer: Part 4 card title is nearly full width; the video is 27.6 min, not 30 (script would need about 250 more words, or slower pacing with his voice).
