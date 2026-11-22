# Video 4: How to Use Claude: The Complete Beginner's Guide (clvid)

Gio, 22 Nov 17:22: "optimise for the MOST views… CLEAR distinction from the Claude Code video… once done update the kit".

## Status (22 Nov ~18:15)
- Script: `script.md` is **v3** (v1 sent 17:30; v2/v3 = fact fixes found by re-checking every help page on the day: Ultra plan $200 / 10x Pro weekly; Pro "more usage than Free" (no 5x claim); 5-hour limit wording; memory lives in Settings > Your Claude; sharing artifacts by link is paid-only; searching past chats is paid-only). Copies: research/script_v1.md, script_v2.md.
- **Waiting on Gio's "go"** before recording (rule: no ElevenLabs credits before sign-off).
- Clip texts: `audio/txt/{s1,c1..c9}.txt`. Each chapter clip STARTS with its "Chapter N: title." line (moved from the end of the previous clip, same words).
- Timings are FAKE for now (`tools/fake_tl.py`, 155 wpm estimate, `"fake": true` in tl_*.json). After recording: `scripts/align.py <clip>` for each clip, then `scripts/mktl.py` (order s1,c1..c9), rebuild every page with its new offset (from audio/pages.json): `python3 scripts/build.py <page> <offset>` (c9 with extra `"window.END_FADE=1.6;"`).
- Pages all written and error-checked: `scripts/{s1,c1..c9}.body.js`. Old First App bodies parked in scripts/old_appvid/.

## New engine: scripts/capp.js + capp.css (the Claude app, illustration)
- `capp(g,{x,y,w,h,side,sw,recents,title,ph,model,plan,fs})` → A: `say(text,a,b,send,{files,filesAt})`, `sent`, `think(t0,t1,label,{steps,count})`, `reply(markup,at,{dur,fs})` (markup: `# head`, `- bullet`, `1. num`, `**bold**`, `{{k:marked words}}`, `[src:domain|#col]`), `mark(el,k,t0,t1,rgba)`, `look(el,t0,t1)` (scroll), `typeIn`, `model(name,at)`, `panel({at,out,title,w})` (artifact panel beside chat; main column shrinks), `at(key,t)` stage coords for cursor (plus/tools/model/wave/send/box/sidebar keys), `file(name,kind,sub)`.
- Helpers: `kgreet`, `kmenu(A,rows,at,out,{right,w,sel})`, `kside`, `kpage` (Settings/Projects/Scheduled/Connectors pages), `kphone`, `kmobile`, `kbrowser`, `kmini` (scaled window inside a frame), `ktype`.
- All new classes start with k… Checked clashes: renamed .cb→.kcb, .lv→.klv, .cin→.kcin, .tb→.ktb, .res→.kres (old styles in common.css/app.css).
- Light scenes use `{light:1}` (vignette .3).
- Logos (from the companies' own pages, SOURCE.txt): assets/logos/{gmail,gcal,gdrive}.svg (gstatic, linked from workspace.google.com), slack_nav.svg (slack.com), claude_light/dark.png, anthropic_white/black.png (thumbs/logo). Own thumbnails for end cards: assets/own/thumb_cc.jpg (A02), thumb_app.jpg (C02).
- Real captures (scripts/cap.py research/jobs.json): pr_top (pricing, keys incl. priceF chat web mem design pro17 monthly more models hand max100 x5 fable fablepro x10 nolimit; Ultra $200 box is manual [1101,292.6,70,30]), cl_web, cl_mem, cl_search, cl_proj, cl_pers (paid), cl_voice, cl_chrome, cl_one, cl_sched, cl_pro, cl_art2, nw_tc (not used: political). Help texts saved research/day_*.txt.
- All examples in the chats are invented (Tokyo, landlord Mark, Sydney Opera House date error = real 1973, bakery, rentals.example.com, Bali, Mira S2 vacuum). Weather example instead of news (no real-world claims).

## Thumbnails D1–D10
- thumbs/th_cl.js (TH.cl1..cl10), sources thumbs/img/cl_*.png rendered from scripts/tsrc.body.js (build with `"TL.tsrc={dur:8,segs:{}};"`).
- Delivered to thumbs/deliver/{4K,1280x720,4K_no_text} as D01_How-to-Use-Claude_*.jpg; names.json D1–D10. Picks for test: D1, D3, D2. D5 "#1 app" = top free iPhone app US 28 Feb 2026.

## Kit (aiskit)
- content.py has v4 block (chapters + card time read from clvid/audio/pages.json + tl_c1.json, so they update after real audio). Backup content.py.bak_v3. Size "TBC" until the file exists.
- template.html counts 36→46, four uploads, v4 "why" (backup template.html.bak_v3). Thumbs copied to site/k (4K) + site/t (640).
- After the video: rerun content.py, build site/index.html, publish_files patch to slug 5f05febd-dc37-4443-826f-0df6627ded39 (base_version from get_artifact), update zip.

## After "go"
1. ElevenLabs Michael C. Vincent (uju3wxzG5OhpWcoi3SMy), eleven_v4, one take per clip (10 clips, ~16.2K chars).
2. align → mktl → rebuild pages → pagecheck + pagesheet → cues.py all pages → film `scripts/chunks.py <page> 3` → audio_full.py → concat → mux → vscan → upscale → push masters branch → lfs_verify → kit.

## Narration (recorded 22 Nov ~21:15, after Gio's "Go, create the full video" at 21:10)
Flow uApjZ4U4hbChLIqYrp30, voice uju3wxzG5OhpWcoi3SMy, eleven_v4, 1 take each. Pricing page re-checked 21:10 (unchanged).
s1 node ErU6VUHZ2B5gsvVDHeiG session YCum0FI8c9BQVME9B6d6 821 | c1 8UXCQ9RMbTGkXXJZ7FKZ lc6JKbW7MUDJE4Eyqumv 1692 | c2 cKObK2VP7SFtTH1zyueu 3LkJx6F0bBqAdw2xeB11 1555
c3 tjBxbm5WEzM3PMTIIhSh SSWUKVPEldbyQfLegu55 2160 | c4 3pGli1SzCOQNM5VyyGtA oPrzT9AYYR8HIbXCu5E3 1264 | c5 SXnZsIsNlmCMUBkl606n R4fubLjU8tvSF15c06tQ 1734
c6 rWcm4fF8W6KbaPpESmD0 qbw0ZGlPpzd4vyzQTUJ0 1715 | c7 hCLGJlTIi7OO5gznw23w L4o3zpiAhEWjtEdxFwQl 1954 | c8 UgWLqzSEPomyRfzO8ykk SlNsyCtmo8IOWlhKqTrj 2021 | c9 zNDKFF6hfdKMRv3sFJ37 iBBbHdDEXn1AdBuCO0pK 1328
Total 16,244 credits.

## RESULT 22 Nov ~22:50
- Final: 18:34 (1114.63 s, 33,439 frames). vscan: no black frames, no one-frame flashes (30 candidates = designed dips at scene cuts). Mix -15.0 LUFS, -0.9 dBTP.
- Fixes on real timing before filming: s1 roadmap tiles visible (dim) from the start; c1 sign-up chip position:relative; c3 B greeting measured after typed text; c6 rounds start at "keep going"; c7 personalisation page view widened; c9 make-things cards sooner. align.py: no pause added inside silences under 150 ms (5 spots).
- GitHub ai-tutorials-masters commit 40ed620: How-to-Use-Claude-Beginners-Guide_1440p_upscaled.mp4 (569,945,839 bytes) + 1080p/How-to-Use-Claude-Beginners-Guide_1080p.mp4 (237,089,190); both downloaded back, hashes match. README + YOUTUBE-DESCRIPTIONS updated.
- Upload kit republished: version 1795347821-2a32 (video 4 tab, 46 thumbnails, launch plan Day 11). Zip out/TheAIShipper_Thumbnails_46_4K.zip.
- Kit branch commit 5ccf4f3 (clvid + aiskit source).
