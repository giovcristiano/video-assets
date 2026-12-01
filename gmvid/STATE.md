# Video 5: How to Use Google Gemini: The Complete Beginner's Guide (Gemini 4) (gmvid)

Gio, 22 Nov 23:30: "give me another ai video just optimise for the most possible views". Topic chosen by Claude: Gemini guide (ChatGPT guide rejected: OpenAI's pages are blocked here, so facts couldn't be checked to his 1000% rule; told Gio).

## Status (23 Nov ~00:30)
- Script `script.md` v1 sent 22 Nov ~23:45 for sign-off (2,599 words, ~14:45 voice at 176 wpm, ~16:30 finished, ~14.4k credits; account had ~1.73M left). **Waiting on Gio's "go"**. No credits used.
- Clip texts `audio/txt/{s1,c1..c9}.txt` (each chapter clip starts "Chapter N. title.").
- Timings are FAKE (`tools/fake_tl.py`, 155 wpm, `"fake": true`). After recording: `scripts/align.py <clip>` each, `scripts/mktl.py`, rebuild each page with its offset from audio/pages.json: `python3 scripts/build.py <page> <offset>` (c9 extra `"window.END_FADE=1.6;"`).
- All 10 pages written, built and checked (pagecheck: only the favicon 404; pagesheet sheets in /home/claude/audit/look/ps_gmvid_*.jpg). They follow sentence indices, so real timing just shifts them. Re-check stills after real timing.

## Research (all Google's own pages, read 22 Nov 2026) — research/
- help centre articles h_*.txt / hx_*.txt (hx = collapsed sections opened), limits_full.txt + limits_table*.png (support 16275805), subs.txt (gemini.google/subscriptions, page set to United States), plans.txt, blog posts billion.txt (Aug 11), argon.txt (Oct 13, "more than 40 apps"), b_hydrogen.txt (Nov 12), b_neon.txt (Nov 18), ios_*.txt (iPhone tabs).
- Fact table at the bottom of script.md maps every claim to its page.
- Careful points: prices are US; "remember that…" is US + paid only (script only claims instructions for all users); Tasks free only in US/AU/CA/IN/JP/KR, Pro/Ultra elsewhere, not EEA/UK/CH/Nigeria; schedules Free/Plus = once a day in overnight/daytime/evening window, Pro/Ultra = exact times/hourly + Gmail and topic monitors; image help page still names old models, so no model-to-image mapping in script; Deep Research "visuals" only on Ultra (not used).

## Engine: scripts/gapp.js + gapp.css (Gemini web app, dark theme, illustration)
- Modelled on the real signed-out gemini.google.com (real/gemini_signedout_dark.png): bg #0f0f0f, sidebar #1f1f1f, box #1e1f20, sign-in blue #1f3b9b, navy glow. Classes all start "gm".
- `gapp(g,{x,y,w,h,side,sw,recents,title,ph,model,mode,cw,sideItems})` → A: say/sent/think/reply(markup,at,{dur,fs,acts,src})/mark/look/model/typeIn/panel({at,out,title,w,btns})/item/file(name,KIND,sub)/setMode('Task',t)/at(key,t)/btn(k). Helpers ggreet, gmenu(A,rows,at,out,{left,right,w,sel,pos}), gside, gpage, gtoggle, gphone, gmobile, gbrowser, gtype, gmini. Icons GI / GS(), sparkle GSP().
- gkit.js overrides: drawBg (navy), chapter() (title typed into an "Ask Gemini" pill with the real sparkle, rainbow-ish rail), finish() fonts, URLS for real captures. Highlights recoloured Google blue.
- Fonts: Google Sans Flex + Google Sans Code (OFL, from github.com/google/fonts) in assets/fonts with licences.
- Logos (assets/logos/SOURCE.txt): gemini_sparkle_aurora.svg (gstatic, the one gemini.google.com uses), gmail/gcal/gdrive + g_docs/g_sheets/g_slides/g_keep (gstatic product logos).
- Real captures (scripts/cap.py research/jobs.json → real/*.jpg + boxes.js): bl_billion, bl_hydro, bl_neon, gm_models, gm_subs (cookie bar hidden), gm_limits, gm_web, gm_tasks, gm_hist, gm_import, gm_gems, gm_deep, gm_live, gm_share.
- Drawings are original SVG (watercolour lighthouse, living room, infographic). No real people, no third-party logos except Google's.
- Fixed: send-arrow showed after sending (sin(pi) > 0) → threshold .02. Real page over an app: hide the app (its composer has z-index 2). Crops above gpage need z-index 8.

## Thumbnails E1–E10
- thumbs/th_gm.js (TH.gm1..gm10), sources thumbs/img/gm_*.png from scripts/tsrc.body.js (`build.py tsrc 0 "TL.tsrc={dur:7,segs:{}};"`, then `scripts/tsrc_shots.py`), gm_billion.jpg / gm_subs.jpg cut from real captures. Accent #7AAEFF. thumb.html + render_thumbs.py now include th_gm.js / "gm".
- Drafts rendered (out/gm*.jpg); sheet out/Gemini-Guide_thumbnails_E1-E10.jpg. Final 4K + deliver folders after Gio picks (names E01_…).

## After "go"
1. Re-check prices/models pages on the day. 2. ElevenLabs flow, voice uju3wxzG5OhpWcoi3SMy, eleven_v4, 1 take per clip (10 clips). 3. align → mktl → rebuild → pagesheet stills to Gio → cues.py → film `scripts/chunks.py <page> 3` → audio_full.py → concat → mux → vscan → upscale → masters branch + lfs_verify → kit (video 5 tab, 56 thumbnails) → kit branch.
- Disk: ~2.6 GB free on 23 Nov. If short: clvid/out/clv_video.mp4 + mix_full.wav (520 MB, video 4 is delivered and verified) and the superseded partial renders in ccvid/out (video5–9.mp4, mix6–9.wav, claude-code-tutorial-0-00-to-*.mp4).

## Narration (recorded 23 Nov ~00:25, after Gio's "go keep going make the full video" at 00:18)
Pages re-checked first (subscriptions, models, limits, tasks: all unchanged). Flow c2PMsCKHInBEY53A3R62, voice uju3wxzG5OhpWcoi3SMy, eleven_v4, 1 take each.
s1 node 0Ys1rNPx4pou1oIOQSiM session pYci3qS3U28Mshwyf4mh 919 | c1 PYoseBROxsDujKrz18qb wX5mqQXHQvfXpUsMSc1C 1147 | c2 zyV3kIzEmSPqDHga1uEl tf8yzLk9PprXtV0UkxNY 1849
c3 tn9LmcuxvD81KF0PpRHl s7yp8yvppS7jmWn0jc83 1875 | c4 Zz5bawkr96beRq8fMNKM lhxzRoN6eV5uON85gqyv 1201 | c5 YeOHlyZj4BdmMTrPtJUC 3KbJ4g9tj16ZwCOp6k0q 933
c6 lnCGaE8A4ZFWpbInjg6F clLVpUfjRktBJY9apZv3 924 | c7 V77NdZCJs1WDAgItEtfF 3p9NEiGtdvfpqB3xTIPG 1941 | c8 pfIWcxenMVAQoTgbNybl Ici6Rv6RbtywDGuDSvkc 2084 | c9 Rc4lqMjm9KWLaJDGGfix 1XQwJ1f9kazGLulG6LGB 1698
Total 14,571 credits. Thumbnail picks not given; using E1, E8, E6 (my recommendation) for the kit.

## Build (23 Nov)
- Narration total 926 s; real timeline 16:54 (mktl). All pages rebuilt on real offsets; contact sheets checked; fixes: c2 H chips up, c4 F Create cards moved into chat area, c6 C scene extended so the painting stays ~2 s, c7 C connected-apps card moved.
- Filming: film_all.sh (chunks.py, 3 workers) ~4.5 s per second of video. The container restarted during the night after c7_005; resumed 08:01 with film_rest.sh (c7 from 120 s, c8, c9). Freed 520 MB: clvid/out/clv_video.mp4 + mix_full.wav (video 4 delivered).
- Kit: content.py v5 block added (backups *.bak_v4), template.html counts 56 / five uploads / v5 "why". Description sources part in out/ytdesc_v5.md. Argon "40 apps" post URL: blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/

## RESULT (23 Nov ~08:40)
- Final: 16:54, 30,424 frames. vscan: no black frames, no one-frame flashes, no bad joins at 55 piece boundaries; two near-still 4 s stretches (03:02, 05:53) only. Mix -15 LUFS, -0.9 dBTP.
- GitHub masters commit b76ae13: How-to-Use-Google-Gemini-Beginners-Guide_1440p_upscaled.mp4 (601,977,456 bytes) + 1080p/How-to-Use-Google-Gemini-Beginners-Guide_1080p.mp4 (253,895,015). Both downloaded back, hashes match. README + YOUTUBE-DESCRIPTIONS updated.
- Thumbnails E01–E10 final (deliver folders, names.json), zip out/TheAIShipper_Thumbnails_56_4K.zip.
- Upload kit published: version 1795383048-a269 (video 5 tab, 56 thumbnails, five uploads / Day 14, card 11:56 to video 4).
- Kit branch commit 28d3641 (gmvid project; restore.sh now also restores clvid, gmvid, aiskit). Skill update card shown (skill now named the-ai-shipper-yt-channel-skill).


## 1 Dec 2026: evergreen re-cut (Gio: no "checked as of <date>" lines, no ElevenLabs mention)
Opening: "Every fact in this video comes from Google's own help pages and blog, checked this week." became "...help pages and blog." (raw 55.875-57.145 cut out of the narration). Opening is now 63.8 s (was 65.13); video 16:52.8 (30,384 frames). The filmed pieces of c1-c9 had been deleted earlier, so the new 1080p = new s1 pieces + the old master stream-copied from its keyframe at 65.1333 (frames checked identical).
Method: words were cut out of the original narration inside measured silences (no re-recording): fix/edit_clip.py (in the kit's tools/) keeps the original in audio/pre_dec1/, writes audio/vo_<clip>.wav (lossless) and re-runs align.py; audio_full.py now prefers vo_<clip>.wav when it exists. Pages were rebuilt with their ORIGINAL GOFF so re-filmed pieces match their neighbours; other pages keep their old html. Backups of every edited file: audio/pre_dec1/, scripts/pre_dec1/. Checked: the new narration was transcribed back (local faster-whisper) and reads as intended; re-filmed pieces checked for blank first frames; changed ranges scanned for flashes and black frames (only flags are designed scene cuts).
