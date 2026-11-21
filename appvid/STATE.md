# Video 3: "How to Build Your First App With AI" (faceless AI/tech teaching channel; ~15 min; narrator Michael C. Vincent uju3wxzG5OhpWcoi3SMy, eleven_v4)
Started 20 Nov 2026 00:05 after Gio said: "How to build your first app with AI go 15 or so minutes". Workflow = script + first-minute sample for sign-off, then full build.
## Decisions (told to Gio in the sample message)
- Tool on screen: Claude (chat + artifacts), zero install; I cannot capture claude.ai itself, so chat moments are my own Claude-coloured prompt box (illustration) + REAL docs pages + REAL app footage.
- Example app: "Tally", a habit tracker (app/tally.html), really built by AI (me) from the 4 messages in the script. Footage = real screenshots of the real app (Playwright, DPR 2), cursor/crossfades editorial.
- Verified product facts (20 Nov, support.claude.com + academy.claude.com/tutorials/build-custom-artifacts-with-claude): artifacts are on the Free plan; describe it in any chat, then "Build this as an artifact."; it opens beside the conversation and is saved on the Artifacts page; change it by asking, or "Comment" on a spot with "Send to Claude" ticked; "Duplicate" from the title menu before a big change; SAVING ENTRIES NEEDS A PAID PLAN; Free can "Publish" an artifact made in a chat -> public link, people can use it without an account; "Unpublish" revokes and cannot be undone; full self-run software = Claude Code.
- Same pipeline as gptvid (scripts copied: kit.js, align.py, chunks.py, cues.py, cap.py...). Theme file scripts/app.css (warm dark, clay accent).
- Script v1: audio/script_v1.md (~1,490 spoken words = ~10.5 min; needs ~40% more for 15 min: demo beats + extra sections, to add after sign-off).
- App: app/tally.html (final version; persists on a real origin, verified on localhost; file:// does not persist = filming artefact). Shots: scripts/appshots.py -> real/app_desk_{a,b,c}.jpg, app_phone_{a,b}.jpg, real/app.json (tick boxes).
- Sample narration: ElevenLabs flow OEPOuNZ09FDWsCy02pyf, node q9f71FOzeBvAIERxT9zg, session 97tBbpl1cWqUsLnsY2LM (940 credits) -> audio/vo_s1.mp3, text audio/txt/s1.txt (hook + start of ch1).
- Captures: real/cl_art.jpg (support.claude.com "What are artifacts"), real/cl_acad.jpg (academy tutorial) with boxes in real/*.json.
- Sample page scripts/s1.html (65.07 s): S1 real app full-bleed + phone card + cursor ticks | S2 "0 lines by hand" + four message bubbles | S3 15 minutes + 5-step path | S4 code fades, prompt box | CH1 chapter card (Claude-coloured box, 8-segment rail) | S5 two things | S6 code-only vs chat + live app | S7 support.claude.com page (free plan highlight).
- Build: python3 scripts/chunks.py s1 3 ; python3 scripts/cues.py s1 ; python3 scripts/audio_full.py (-> out/mix_full.wav) ; concat concat_s1.txt ; mux -> out/first-app-sample.mp4.
- Still to do after sign-off: extend script to ~2,100 words; build app versions v1..v3 honestly from messages 1..3 (v4 = app/tally.html); film each version (serve on localhost so saving persists); chapters 1-8; optionally publish the app as a real artifact for the description.
- SAMPLE DELIVERED 20 Nov ~01:00: out/first-app-with-ai-sample-65s.mp4 (65.07 s) + /home/claude/first-app-with-ai-script-v1.md. Waiting for Gio's sign-off on look, tool (Claude free plan) and example app (habit tracker).

## FULL BUILD started 20 Nov 11:50 (Gio: "Build the whole thing make it as long as needed")
- Narration clips (flow OEPOuNZ09FDWsCy02pyf, one take each, 7,312 credits; texts audio/txt/c1..c8.txt): sessions c1 vhtV5BE9uRvUPtr1BUGA | c2 ebjJvFbp3LGGkaci1Riy | c3 yOIVaJutpOfcj4Am5M4j | c4 lPiCvEJRjN45VBSL63xn | c5 KGSeT06S6T2iYFLt2qOs | c6 cCo42dMLtuxlcbuCkz8a | c7 KYr5z5MKI3JqtpQPFwde | c8 uqc5XwxR4IiXtx22NMOZ
- Pages: s1 (sample, done) then c1 (rest of ch1) c2..c8, one page per clip. App versions via app/tally.html?v=1..4 (v1 brief only; v2 +dots/ring/delete; v3 date fix; v4 saving). Bug in v1-v2 = tick stored under the UTC date ("left in on purpose", narration says so).
- 20 Nov 12:05: support.claude.com "Share artifacts" was UPDATED TODAY: new artifacts use "Share" > Who has access > "Anyone with the link" (Pro/Max/Ultra/Team/Ent, NOT Free); "Publish"/"Unpublish" only for legacy artifacts (made in chat before 16 Sep 2026). Store data = paid. Visitors can't change saved info; not signed in = can't see it. Phone apps can't change sharing. Stop sharing = "Only you". => re-recorded s1 ("ten minutes" + paid-steps line), c6, c7 (sessions s1 5w5uGqwfS7b89D9AOGCJ, c6 GlUZTrlxfKALgx32gYsR, c7 sHk2IXZThDXTRSPQgz8x; +3,038 credits; old takes in audio/old/).
- Captures (scripts/jobs_b.json): cl_art (1700 high, plan table), cl_fix, cl_store, cl_share, cl_share2..5, ac_ask, ac_change, ac_dl, ac_out. App film frames real/f_*.jpg + real/film.json (scripts/film.py).
- scripts/mktl.py builds tl.js + pages.json from tl_<clip>.json.
- 20 Nov ~13:30: all pages written: scripts/<page>.body.js -> build.py <page> <goff> -> <page>.html (s1.html is hand-edited, no body file). lib.js = shared pieces (cursor, appv real-app view, msgCard, pbox, rows/planCards real table rows, phone, mini illustration). film.js = element boxes per app frame (FM.<frame>).
- Page order/offsets (audio/pages.json): s1 0 | c1 70.07 | c2 100.23 | c3 172.27 | c4 282.57 | c5 368.30 | c6 452.53 | c7 520.63 | c8 602.80 | total 641.33 s (10:41). YouTube chapters: 0:00, 0:35, 1:40, 2:52, 4:43, 6:08, 7:33, 8:41, 10:03.
- Renders: chunks.py <page> 3 for each page (scenes/<page>_NNN.mp4, concat_<page>.txt). Then: cues.py s1 c1..c8 ; audio_full.py ; concat all ; mux -> out/first-app-with-ai.mp4. Final script text: out/first-app-with-ai-script-final.md.
- DONE 20 Nov ~14:20: out/first-app-with-ai.mp4 (641.33 s = 10:41, 1920x1080/30, 117 MiB, -15.0 LUFS / -0.9 dBTP), copy /home/claude/How-to-Build-Your-First-App-With-AI-10-41.mp4 ; script /home/claude/first-app-with-ai-script-final.md. Delivered to Gio.
- Narration credits this build: 7,312 (c1-c8) + 3,038 (re-recorded s1, c6, c7 after the Share article changed) = 10,350.
- To change a part: edit scripts/<page>.body.js -> build.py <page> <goff> (c1 70, c2 100, c3 172, c4 282, c5 368, c6 452.5, c7 520.6, c8 602.8 + "window.END_FADE=1.6;") -> chunks.py <page> 3 <from> <to> -> cues.py (all pages) -> audio_full.py -> concat concat_full.txt -> mux.
- Honest caveat told to Gio: the app is real and written by Claude in this session; versions v1-v3 are staged with ?v=N (not four literal chat turns in claude.ai); the timezone bug is planted (narration says so); footage is the app in a browser, not inside claude.ai.

## V2 LOOK REDO (20 Nov 16:45, Gio: videos 2+3 "look like SLOP ... make them both look WAY better with BETTER and MORE SPECIFIC animations", principle = Claude Code video: the product itself in motion, made specifically, not generic cards/icons/wireframes; also MORE pictures/logos)
- Old build kept: scripts_v1/, out/first-app-with-ai.v1.mp4. Narration/timings unchanged; only pictures + sound cues change.
- NEW ENGINE scripts/live.js: liveApp() = the REAL app (app/tally.html, now with small motion + film hooks ?film=1&clock=<ms>&store=<name>&v=N) running LIVE in an iframe, driven by the video clock (ops: seed/add/type/click/tick/del/reload/ver/css/fn/hl/width; cursor + highlights follow real element positions; CSS animations stepped via getAnimations()). chat() = conversation column (say/sent/think/reply/bad). panel(), workspace() (chat left + live app right), keys() keycaps, sticky() hand-drawn sticky notes.
- Pages now load over http://127.0.0.1:8777 (scripts/pgopen.py starts the server; Chrome --no-proxy-server; timezone Australia/Melbourne) so the iframe is same-origin. End pages with finishLive() instead of finish(). build.py includes live.js.
- CSS class names taken by old styles: .cin .chat .key .cap -> mine are .cinn .chatc .kcp .scap.
- Plan: replace mini() wireframes, icon cards and screenshot cross-fades with the live workspace, sticky-note sketches, real code view, keycaps; keep real help-page scenes. Order: video 3 first (send redone first minute early), then video 2 (gptvid) with ChatGPT/Codex-style animations.

## V2 DELIVERED 20 Nov ~17:45: out/first-app-with-ai.mp4 (641.33 s, 126.9 MB, -15.0 LUFS) = all pages in the v2 look (live app + chat engine), same narration.
- Copy at /home/claude/How-to-Build-Your-First-App-With-AI-v2-10-41.mp4. v1 kept as out/first-app-with-ai.v1.mp4 and scripts_v1/.
- c5-c8 v2: c5 A real app broken three ways, B/E live app with device clock 8:00 am (planted date bug, then fixed in v3), C zoomed live app + bug-report card, G real code with the date logic fenced, H chat with three "fix it" then the explain prompt;
  c6 A/B/E live reload tests (v3 forgets, v4 keeps), C three sent messages + search "save" = 0, D message 4 in workspace, H download button added live; c7 A workspace + link, B real toolbar + single-line doc crops + share popover on the live app, D link flies laptop -> phone (both live), E2 sticky notes; c8 A loop made of composer + live app + bug card.
- NEXT: GPT-6.2 video redo (gptvid/scripts/gx.js kit: gchat, gterm, ptable, gmenu, logo tiles from logos/c/*.png captured by scripts/logos.py).

## DELIVERY 20 Nov ~20:40 (Gio: "send the 1440 on Git"; "claude code do the 1440 like you're doing, the other 2 just do upscale")
- GitHub: giovcristiano/video-assets, orphan branch ai-tutorials-masters (worktree /home/claude/va-ai-masters, LFS for *.mp4). Head 83749b1.
  1080p/Claude-Code-Tutorial_1080p.mp4 (448 MB master), 1080p/First-App-With-AI_v2_1080p.mp4, 1080p/GPT-6.2-Explained_v2_1080p.mp4,
  Claude-Code-Tutorial_MASTER_1440p.mp4 (605 MB, RE-FILMED at 2560x1440), First-App-With-AI_v2_1440p_upscaled.mp4 (273 MB), GPT-6.2-Explained_v2_1440p_upscaled.mp4 (519 MB; lanczos upscales of the 1080p finals).
- Tools: /home/claude/tools/render1440.py + chunks1440.py (device scale 4/3, same 1920x1080 layout; ~6.5-8 s machine time per video second on 2 cores), tools/upscale.sh (x264 fast crf16, ~15 min per 10 min of video).
- Known small flaws, told to Gio: first-app v2 ~8:56 one doc crop shows a sliver of the next line; GPT v2 ~7:07 helper terminal empty for ~2 s; Claude Code 1440p terminal rows a few px taller than the 1080p cut.
- Real 1440p re-film of first-app v2 / GPT v2 was cancelled at his request (would be ~70 / ~95 min each): chunks1440.py <root> <page> 3 per page, then concat + mux with out/mix_full.wav.

## SOURCE BAR REMOVED 20 Nov ~22:05-23:xx (Gio: "remove them like it looks REALLY bad ... ideally nothing")
- scripts/app.css now ends with `#src{display:none!important}` (backup app.css.with_srcpill). scripts/render.py got the first-frame warm-up (backup render.py.bak).
- Re-filmed 35 chunks (/home/claude/audit/app_jobs.txt; 2 c2 chunks never had a bar). Old final kept as out/first-app-with-ai.withbar.mp4.
- The notes the bar used to show ("illustration · right: the real app, running live" etc.) now belong in the YouTube description.
- RESULT 23:27: out/first-app-with-ai.nobar.mp4 is the current 1080p final (19,240 frames, 641.33 s). tools/bardiff.py vs the with-bar version: only rows 164-171 of 180 ever differ; zero difference in the top 78%. Upscaled and pushed: GitHub ai-tutorials-masters head 77bb592 (First-App-With-AI_v2_1440p_upscaled.mp4 270,651,496 bytes; 1080p/First-App-With-AI_v2_1080p.mp4 125,814,504 bytes), both downloaded back, hashes match.


## 21 Nov 2026 (morning): v3 look + new habit app

Gio's verdict on v2: "unprofessional AI slop" next to the Claude Code video. Two rounds this morning.

**Round 1, the stage (he called the draft "good enough").** Light Claude window modelled on Anthropic's own pictures of the app (academy.claude.com tutorial, `real/ac_*.jpg`): grey user bubbles, serif replies with the real spark (`real/claude_spark.png`), white "Write a message…" box, artifact panel with title, comment and black Share. Real help pages are lit cards with an address strip (`URLS` in `kit.js`). Warm stage `#191817`, grain on, every scene drifts slowly in 3D (`setTime` in `kit.js`; `nodrift` turns it off). White mounts around the app instead of dark bezels. All in `app.css` ("v3 look" block), `live.js`, `kit.js`.

**Round 2, the app ("the actual to do app... looks so slop").** `app/tally.html` reskinned, same structure and same behaviour:
- Deep pine ground `#0f231d`, capsule rows `#18342b` (done `#21493b`), butter gold `#f7d354` for everything that means "done", chalk text `#f3eee2`. Font: Bricolage Grotesque (`app/fonts/bricolage.woff2`, OFL). Wordmark with a tally-marks glyph.
- Seven round dots per habit (narration says "dots"; they used to be dashes). Ring cut into one segment per habit. Narration still fits: "Dark", "seven dots", "a ring that fills", "delete button".
- Motion on every action (all CSS, so the film clock can drive it): tick pops and the check draws, the row floods from the button outward, today's dot lands, streak number and count roll, ring segment fills, a short burst of rays when everything is done, rows rise in after a reload or a new version (`intro` class, added by `live.js` after `reload`/`ver`). Undone ticks breathe slowly.
- Phone layout bug fixed: the input's minimum width pushed the page 33 px wider than a 390 px phone, so the ring and Add button were cut off in every phone shot. Now `min-width:0` on the input and `minmax(0,1fr)` on the grid.
- Geometry is otherwise unchanged on purpose (checked against the old `real/film.json`: no vertical shift anywhere), so cursor targets, crops and highlights in every scene still line up. `scripts/film.py` was re-run for the static frames and `film.js`.
- Stage files updated to the new colours: `lib.js` (`GRN` is now the gold), `app.css` (`.lv`, `.apanel`, `.phone`, `.dev`, `.mck`), `c2` week row, `c4` streak colour and glow, `c5` drawn dots (now round), `c6` download button, `c7` phone frame, `WORSE` joke theme (cyan instead of amber so it still clashes).

**Filming bug found and fixed (keep this).** A frame filmed by jumping straight to it did not match the same frame reached by playing: replayed actions ran back to back without moving the app's animations forward, so a click right after a reload measured its target mid-animation and the cursor landed 18 px low. `live.js` now has `adv(t)`, called before every replayed action and once per frame; animations first seen outside an action are dated from the last action (or the scene start), never from "now". Test with `tools/dettest.py <outdir> page:t:pre1,pre2,...`.

**0:50 (s1 S6).** The window now starts as narrow as the chat and widens when the app panel slides in, instead of a huge empty window.

Old app and stage files: `/home/claude/backup_v2/app_before_reskin/`. Tools added: `tools/appshot.py` (quick looks at the app), `tools/scenemix.py` (how long the Claude window / real app / real pages are on screen: 31% / 24% / 4%, drawn scenes 41%), `tools/dettest.py`.
