# GPT-6.2 video — build state (19 Nov 2026)
- Second video for Gio's faceless AI-teaching channel. Target ~15 min. Working title: "GPT-6.2 Explained: Top of the Charts, Bottom of the Reviews".
- Research + sources: research/notes.md (all figures verified against primary pages; page text dumps in research/*.txt).
- Full script v1: audio/script_full.md (~2,250 words, hook + 6 chapters + close). ORIGINAL — not based on the reference video's wording.
- Sample delivered: out/gpt-6-2-explained-sample-first-71s.mp4 (71.1 s: hook, chapter card, first lines of ch1). Page scripts/s1.html, sound scripts/audio_s.py -> out/mix_s.wav.
- Narration: ElevenLabs flow Z4nqr49XMRl3HYApB11K, speech node dz534lxVxElEMtl5VpD8 (2 takes, 982 credits each; take used = session 2rgIJrcuth8KfQvAK1ht). Voice Michael C. Vincent uju3wxzG5OhpWcoi3SMy, eleven_v4. Only the first 62.7 s is recorded; the rest waits for Gio's sign-off.
- Look: neutral near-black background with a faint green glow, green highlight boxes (#19c37d), chapter titles typed into a ChatGPT-style prompt box, 6-segment rail.
- Real material I CAN capture from here: community.openai.com launch post (official), deploymentsafety.openai.com system card (official), artificialanalysis.ai (charts, model pages), arcprize.org results, github.blog changelog, decrypt.co article (embeds Shumer + Altman posts as text; capture with twitter domains aborted so the fallback blockquote stays), bravenewcoin, the-decoder (consent overlay), HN.
- CANNOT capture: openai.com (bot check), x.com and its embed endpoints (denied — do not try), gizmodo/implicator (bot check), venturebeat (unstyled).
- Gio asked for LOTS of real quotes/tweets. For actual tweet screenshots he must supply them (links in research/notes.md) — or keep using articles that embed the posts.


## Sample v2 (19 Nov) - look after Gio's feedback
- Feedback 1: no floating browser window / tab bar - real pages must be proper full screen and sharp.
- Feedback 2: not page after page - balance real pages with own designed scenes.
- out/gpt-6-2-explained-sample-v2.mp4 (71.1 s) = scenes sA sB sN sC sD sE sG sH1 sM (concat_s.txt) + out/mix_s.wav (scripts/audio_s.py).
- Page scripts/s1.html: full-bleed pages (.bw scaled 1.33334, no chrome), small source pill bottom-right (#src), vignette .3 on light pages.
  A OpenAI launch post (0-10.4, 53.4-57.6) | B ARC results page (10.4-14.8) | N own "100%" counter + real ARC sentence (14.8-19.2)
  C Decrypt article with Shumer's embedded post, real/dc_shumer2.jpg (19.2-29.1) | D own split 100% vs quote (29.1-33.2)
  E own 2x2 grid of real-page tiles (33.2-49.9) | G chapter card typed into ChatGPT-style box (49.9-53.4) | M own model cards + OpenAI's sentences (57.6-71.1)
- Framing rules learned: never let sidebar words / timeline be cut by the frame edge (OpenAI page: left edge 280-297, right <=1209 or >=1300, top 52);
  keep the source pill off page text; crop cards must show whole sentences (column 401-1074 on community.openai.com).
- scripts/cap_dc.py <name> <url> <regex> <above> <clip_h> key=regex... captures a post as embedded in an article (requests to the post's host aborted).
- NEXT after Gio's OK: record ch1-6 + close (audio/script_full.md), build the rest in this mixed style.

## FULL BUILD (started 19 Nov 20:45 after Gio said "Make the full video")
- Narration clips, eleven_v4, one take each, flow Z4nqr49XMRl3HYApB11K (9,432 credits total):
  c1b 3yCSGsc4eHGEvlQfS4G8 (session kGJDPpu4PzpBsNs4yrzm) | c2 sPAnPKVsdyXSRC1NR1QV (ITTVFAth9hZAX35nwsV6) | c3 1xpAsRl4cY9cS0HavNNq (EGKPTgXm2dOxPEswCiod)
  c4a QunBQZaKiRW1gPqjIGi2 (EwNCBlU1Po9vtm6sJOE5) | c4b W0a45plu8vPZqDCSyxJa (PimPGCYkT1SjeJw6urjC) | c5 02ApkUDKyvUQyOoS1YU0 (yBhJVX0DYwAif5BvyRWl)
  c6 3MNyK6JZm3z86jY5TYAZ (b9zx3rZbKV9fV7adVC4t) | c7 icHfipBCWSjmTy0G4J04 (v2Nid01rvyudGSF8dJop)
- Script changes vs script_full.md v1 (spoken version): "education plans"; 3D line = head-to-head matchups; Shumer = AI entrepreneur; Theo: gave Astra seven days, no improvements, compiler 56% slower;
  ch4b: Mollick playable space elevator; "another researcher ... exact opposite ... amazing models" (Derya Unutmaz, via BNC);
  ch5: added Codex-instructions fix (not applied via API), "didn't argue with the testers", exec quote "a lot of changes in the last three to four days" (Thibault Sottiaux, via Decrypt);
  ch6: "science, engineering design, anything 3D"; cheaper-model line now "only saves money if the job comes back right".
- Plan: per-chapter pages scripts/c*.html driven by scripts/kit.js + timelines audio/tl_*.js; chunked renders; cues exported from pages for the mix.
- c4x (Theo's examples, inserted between c4a and c4b): node 4nMQFtTTDpE1Q47lxZ0j, session UVOM7ZbsKNjDhUri05AJ, 816 credits. Total narration spend this build 10,248. All clips saved as audio/vo_<clip>.mp3, texts audio/txt/<clip>.txt, timings by scripts/align.py (pause-based; no transcript needed) -> audio/tl_<clip>.json
- Extra clips: c1s safety label (node ACblaAkeuYZK8lyGrZzO, 370cr), c3s Sol 57 (K6K5WoGV6h6lLqEGl6JW, 123cr), c3r "First is Fable 65 / third Gemini 4 Neon" (xANJfu2hEBSp1BohFSdF, 133cr; replaces the stale "Gemini 4 Carbon third at 60" lines), c3v "Vals: launched 7th, two days later 8th" (acMaCEGtv3pzpCFVyYco, 102cr; replaces "comes seventh"). Narration total this build: 10,976 credits.
- Pages (scripts/tl.js, audio/pages.json): c1=[c1b1,c1s,c1b2] c2=[c2] c3=[c3a1,c3r,c3s,c3b1,c3v,c3b2] c4=[c4a,c4x,c4b] c5 c6 c7. Sentence times: S(seg,i) in kit.js.
- Tools: scripts/cap.py (captures + phrase boxes -> real/*.json), mkboxes.py -> boxes.js (BX.<cap>.<key>), kit.js (seq/enter/hl/crop/bars/chapter), chunks.py <page> (20 s chunks), cues.py <page> (sound cues -> audio/cues_<page>.json).
- Facts refreshed 19 Nov: AA index now Fable 65, Astra 62, Gemini 4 Neon 61 (released 18 Nov), Opus 5.5 59, Sol 57; Vals page now says Astra #8 of 42 (was #7 of 41 at launch).
- 19 Nov ~22:30: pages written: scripts/c1..c7.html (kit.js). Filmed: c1 c2 c3 (scenes/<page>_NNN.mp4, concat_<page>.txt). Queue: render_b.log = c4 c5 c6 c7 + s1 sM (end dip); render_c.log = re-film c1 20-80 s and c2 60-106 s after small framing fixes.
- Then: python3 scripts/cues.py c1 c2 c3 c4 c5 c6 c7 ; python3 scripts/audio_full.py (ONLY when no render is running) -> out/mix_full.wav ; concat sample scenes (sA sB sN sC sD sE sG sH1 sM) + concat_c1..c7 -> out/video_full.mp4 ; mux -> out/GPT-6.2-Explained-full.mp4 ; check with scripts/vsheet.py.
- Final script text: audio/script_final.md (copy at /home/claude/gpt-6-2-script-final.md). Runtime 13:53. YouTube chapters: 0:00 intro, 0:50 ch1, 2:33 ch2, 4:19 ch3, 6:29 ch4, 9:50 ch5, 11:59 ch6, 13:18 close.

## DELIVERED 19 Nov ~23:55: out/GPT-6.2-Explained-13-53.mp4 (833.37 s, 1920x1080/30, 227.7 MiB, -15.0 LUFS / -0.9 dBTP). Copy at /home/claude/.
- Build = sample scenes (sA sB sN sC sD sE sG sH1 sM) + pages c1..c7 in 20 s chunks (concat_full.txt) + out/mix_full.wav (scripts/audio_full.py; cues from scripts/cues.py).
- To change something: edit scripts/c<N>.html, `python3 scripts/chunks.py c<N> 3 <from_s> <to_s>` (page-relative seconds), re-run cues.py + audio_full.py (no render running), concat + mux.
- Checked: frame sheets chk2/final_a/b/c.jpg; every sentence audible where the timeline expects; no narration overlaps.
- Known limits told to Gio: posts shown as embedded text in OfficeChai/Decrypt (X unreachable); OpenAI "best model for scientists" line is a typeset quote card (openai.com not capturable); runtime 13:53.

## FIX 20 Nov 16:30 (Gio: "Chapter 1 glitches ... literally when it says Chapter 1")
- Cause: pause point [45.31, 0.9] in audio/words_s1.json sat INSIDE the word "Chapter" (ASR word time was 0.2 s late) -> "Chap" + 0.9 s pause + "ter one". Moved to 44.88 (real silence 44.68-45.08). Nothing else changed.
- Soundtrack: out/mix_fixed.wav = delivered mix with only 48.6-50.4 s replaced (0.89 s of samples differ). Video stream bit-identical (md5 4bdc79ae...). Old files kept as *.before_fix.*
- Audit: all 178 pause points checked; that was the only one inside a word. LESSON: never place pause cuts from transcription word times - always at the quietest point of a measured silence (align.py does this), and audit cut levels before delivery.
- Gio, standing rule from now on: MORE pictures (logos etc.), not just articles with a highlight - "it's dry".

## V2 LOOK REDO (20 Nov, Gio: "these two look like SLOP ... specific animations like the Claude Code video, not generic cards")
- Old pages/kit backed up in scripts_v1/ ; delivered v1 (with the Chapter-one audio fix) kept as out/GPT-6.2-Explained.v1fixed.mp4.
- New kit scripts/gx.js (+ "v2 look" section at the end of gpt.css): logo(g,name,x,y,h) real logo tiles (logos/c/*.png, cropped from each company's own page header by scripts/logos.py: oaic anthropic gemini deepmind github aa arc vals wharton decrypt every t3),
  gchat() ChatGPT-style chat panel (say/sent/think/reply/skel/note/model/item), gmenu() model-picker menu (class .gmi.xl for big rows; NOT .big - that class is the big-number style), gterm() coding-agent terminal (p/o/live/spin; scrolls via POST handlers),
  ptable() pricing table, glow(el,[t0,t1],...), curs() cursor, blogo() logo beside a bars() row, DOT()/SQ() glyph-free bullets, finishX() (wraps setTime for POST handlers + waits for <img> logos).
- Rewritten scenes: s1 N (real ARC console picture + 100%), D (+logos), M (model picker menu); c1 A1 (real logos + picker rows), A6 (tokenizer panel), A8 (pricing table);
  c2 B1 (rate table vs usage panel), B2 (two paper invoices), B3 (chat thinking + token/cost meter), B4 (cost-per-task receipt), B10 (+logos);
  c3 C1/C3/C5/C9/C10/C13 (+logos), C4 (science terminal + bars); c4 D1 (logos + real post thumbnails), D3b (two terminals), D4c (compiler terminal, 7 days), E1 (three requests in chat), E2b (blocked terminal + real question), E3 (two chats: 4 paragraphs vs one line), E4 (two chats, same Bellwether), F4 (four mini terminals), person cards +logos;
  c5 G1, G3 (test terminal), G4 (100-trial grids), G6b (Codex vs API request), G7 (benchmark terminal vs tester chat), G8 (chat panel look); c6 H0 (menu), H1 (chat + picker), H2 (+logos), H3 (prompt typed into composer); c7 K1 (+logos), K2 (three questions as a chat), K3 (+logos).
- All invented UI content is labelled in the source pill ("illustration"); real quotes stay real (r24 question, SSD line, Bellwether).
- Build: render.py s1 scene sN 14.8 19.2 / sD 29.1 33.2 / sM 57.6 71.1 ; chunks.py c1..c7 ; cues.py c1..c7 ; audio_full.py (no render running) ; concat_full.txt ; mux.

## V2 BUILT 20 Nov ~18:00: out/GPT-6.2-Explained-v2-13-53.mp4 (833.37 s, 1920x1080/30, 246.7 MB, -15.0 LUFS). Copy at /home/claude/.
- = sample scenes (new sN sD sM) + c1..c7 v2 chunks (concat_full.txt) + out/mix_full.wav (rebuilt; 44-54 s identical to the delivered fixed mix, corr 1.0, cut [44.88,0.9] kept).
- Checked: 75 frames from the encoded file (3 sheets). Gio then asked: "Please just send the 1440 on Git" -> 1440p masters go to github.com/giovcristiano/video-assets (LFS, orphan branch), as in his other channels.

## DELIVERY 20 Nov ~20:40 (Gio: "send the 1440 on Git"; "claude code do the 1440 like you're doing, the other 2 just do upscale")
- GitHub: giovcristiano/video-assets, orphan branch ai-tutorials-masters (worktree /home/claude/va-ai-masters, LFS for *.mp4). Head 83749b1.
  1080p/Claude-Code-Tutorial_1080p.mp4 (448 MB master), 1080p/First-App-With-AI_v2_1080p.mp4, 1080p/GPT-6.2-Explained_v2_1080p.mp4,
  Claude-Code-Tutorial_MASTER_1440p.mp4 (605 MB, RE-FILMED at 2560x1440), First-App-With-AI_v2_1440p_upscaled.mp4 (273 MB), GPT-6.2-Explained_v2_1440p_upscaled.mp4 (519 MB; lanczos upscales of the 1080p finals).
- Tools: /home/claude/tools/render1440.py + chunks1440.py (device scale 4/3, same 1920x1080 layout; ~6.5-8 s machine time per video second on 2 cores), tools/upscale.sh (x264 fast crf16, ~15 min per 10 min of video).
- Known small flaws, told to Gio: first-app v2 ~8:56 one doc crop shows a sliver of the next line; GPT v2 ~7:07 helper terminal empty for ~2 s; Claude Code 1440p terminal rows a few px taller than the 1080p cut.
- Real 1440p re-film of first-app v2 / GPT v2 was cancelled at his request (would be ~70 / ~95 min each): chunks1440.py <root> <page> 3 per page, then concat + mux with out/mix_full.wav.

## SOURCE BAR REMOVED 20 Nov ~22:05-23:xx (Gio: "too messy ... delete it ... ideally not at all")
- scripts/gpt.css now ends with `#src{display:none!important}` (backup gpt.css.with_srcpill). scripts/render.py got the first-frame warm-up (backup render.py.bak).
- Re-filmed 49 jobs (/home/claude/audit/gpt_jobs.txt; sE and sG never had a bar). New 1080p: out/GPT-6.2-Explained-v2-nobar.mp4 (25,001 frames, 833.367 s, same sound out/mix_full.wav). Old kept as out/GPT-6.2-Explained-v2.withbar.mp4.
- Check: tools/bardiff.py new vs old over all 25,001 frames -> the only pixels that ever differ are rows 164-171 of 180 (the bar's strip); zero difference in the top 78%.
- The sources and "illustration" notes the bar used to show now belong in the YouTube description (c2 B3/B4 token counts invented, prices real; c2 B6 invented models; c6 H4 not real figures).
- RESULT 23:25: pushed to GitHub ai-tutorials-masters (commit 9652a93): GPT-6.2-Explained_v2_1440p_upscaled.mp4 516,497,666 bytes; 1080p/GPT-6.2-Explained_v2_1080p.mp4 245,327,303 bytes; both downloaded back, hashes match. YOUTUBE-DESCRIPTIONS.md added there.


## 21 Nov 2026 (morning): v3 look
Gio: videos 2 and 3 "look like unprofessional AI slop" next to the Claude Code video; then "make ANIMATIONS of it"; then (after seeing the First App draft) "finish both perfect".
- Stage: `#191817`, grain on, vignette, every scene drifts slowly in 3D (`kit.js` `setTime`; `s1.html` has its own copy). Real pages are lit cards with an address pill (`URLS` in `kit.js`, `.bw` in `gpt.css`).
- Chat scenes: a clean light chat in the channel's own style with the real OpenAI logo and real model names. NOT a copy of the ChatGPT app, and no realistic screen of GPT-6.2 answering. Light stat cards, tables and menus; terminals stay dark (`#1c1b19`). All in the "v3" blocks at the end of `gpt.css`, plus small inline fixes in `c2`, `c3`, `c5`, `c6`.
- No solid grey filler bars: `.gsk i` uses text-like dashes; `c5` G8 uses `WORDS(col,k)` for the same reason.
- Faces: the launch post's embedded video thumbnail shows two people. `real/oai_post.jpg` and `real/oa_top.jpg` now have those two faces and the poster's avatar softened (channel rule: no photos of real people). Originals: `/home/claude/backup_v2/gpt_real_before_blur/`.
- Narration and sound unchanged. Previous final kept: `out/GPT-6.2-Explained-v2-nobar.mp4`.
