# NomicsTube: state of the films (25 Nov 2026)

Five films, all delivered: **Subway** (18:15, 25 Nov, below), **Hampton Inn** (19:01, 25 Nov), **7-Eleven** (20:19, notes at the end), **Chick-fil-A** (19:44) and **McDonald's** (19:18). Masters on `economics-of-x-masters` (Git LFS); one kit with a tab per film in `kit/upload-kit/` and as the artifact "NomicsTube Upload Kit" (https://claude.ai/artifact/1FoZXoRTSTbucDoidu4c5x).

# The Economics of Owning a Gas Station: first three minutes (film 6, key `gas`, photo prefix `g_`, 26 Nov 2026)

Gio's brief (new chat, on his Mac): make videos in the new style; as a check, "create the first 3 minutes of the next video - you independently choose what the topic can be about", and "when you are done all videos go on git". Subject picked from the ideas list: gas station (the fuel makes the sales, the store makes the profit).

## Second cut (26 Nov 2026, late evening): the current one
Gio on the first cut: "it looks too sloppy and there aren't enough animations specific to the company/game/brand", the squares are a generic template, the music "slightly too high, make it 40% quieter"; model: Software Works' Discord sample (skill section 22). Rebuilt with the same narration and timing:
- `The-Economics-of-Owning-a-Gas-Station_first-3-minutes_v2_1080p.mp4` on `economics-of-x-masters` (commit 2b58e1b): 3:14.11, 5,823 frames, 132,078,758 bytes, sha256 `cdcf87326c783b9ce56439d5c0d52b88fd618bf5816cc6bf801315741a8655c7`, pulled back through LFS and matched. Copies on the Mac in `Desktop/FINALLY/nomicstube FINAL/` (plus a 720p phone copy).
- New drawings `engine/gas_draw2.py` (solid panels): `sign_scene`, `meter_scene` (the pump's face counting gallons and dollars), `pump_scene` (now with `margin=`), `stations_scene` (123 small stations instead of squares), `tanker_scene` (80% as four of five compartments), `station_scene` (the forecourt from the road: brand and owner, what the margin pays for, fuel against the store, thirty steps to the door, a figure over the store), `reader_scene` (card fees on the card reader's screen), `shelf_scene`, `cups_scene`. `engine/gas_draw.py` is the first cut's set, kept for reference only.
- `engine/gas.py`: 49 scenes, 29 photos, 20 business-specific animations, no squares, no bare number cards, no words cards. `engine/gas_events.py`: 47 cues.
- Sound: `BED_LU` 25.5 in `nt_remix.py`. Measured: bed 25.5 under the voice while talking, 21.0 in pauses, phone check 25.5; master -16.1 LUFS, peak -1.9 dBFS.
- Checked: stills of every scene before rendering, no empty stretch, 18 frames from the finished file. Not checked: nobody listened.

## Delivered (first cut)
- `The-Economics-of-Owning-a-Gas-Station_first-3-minutes_1080p.mp4` on `economics-of-x-masters` (commit c47a016): 3:14.11, 1920x1080, 30 fps, 5,823 frames, AAC 320k, 150,380,734 bytes, sha256 `0bb4c61da1051f5f029d374c4a491fa74994e1a94fb729e9e5465467fedb1b73`. Pulled back through Git LFS: checksum matches. A copy is in `Desktop/FINALLY/nomicstube FINAL/` on the Mac.
- No upload kit, thumbnails or captions yet: this is a style check, not a release. The film goes on from line d07.

## Files
- Script `engine/gas_script.py` (54 lines, 477 words, chapters a b c d; two takes: abc, then d added to reach three minutes). Sources `docs/sources_gas.md`. Photos `gas/ph/list.tsv` (60 fetched, 31 used), `gas/ph/meta.json`, credits `docs/photo_credits_gas.tsv`.
- Timing: `engine/gas_align.py` is new: it takes sentence starts from the free Scribe transcript (`gas/stt/t1.json`, `t2.json`) and snaps them to the take's energy profile. No kokoro model needed. Then `engine/gas_marks.py` (same spacing rule, TAIL 4 s because the film is not over).
- Drawings `engine/gas_draw.py`: `sign_scene` (the price sign out the front, one price, a sliver bar), `pump_scene` (a fuel pump whose body is one gallon, filled from the bottom by who takes each cent; federal/state split; a list of what the last 55 cents covers; the whole body outlined for the card fee; the top slice for the owner), `share_scene` (fuel against the store as split bars). Squares, bars and headline cards come from `sub_draw.py`.
- Scenes `engine/gas.py` (51 scenes). Accent a pump orange `#F2711C`, accent text `#FF9A4D`, ink on the marker.
- Sound `engine/gas_events.py` (41 cues), `engine/gas_audio.py`, `film_remix.py gas` (beds G1 under a and b, G2 under c and d, BED_LU 21). Measured: voice -22.0 LUFS, bed 21.0 under while talking, 16.5 in pauses, phone check 21.0; master -16.1 LUFS, peak -2.0 dBFS, no silence over 1.5 s.
- Render `engine/gas_render.sh` (ten 20 s pieces, eight at once), join `engine/gas_join.sh`.

## Made on Gio's Mac, not the cloud workspace
- The engine's `/home/claude/eco` cannot exist on macOS. Work on a clone and `sed` that path to the clone's path in `engine/`; sed it back before committing (done here).
- A Python 3.11 venv with skia-python, numpy, scipy, soundfile, pillow, pyloudnorm, fonttools, brotli. The python.org 3.14 on the Mac has no certificates and no skia.
- Ten cores: 5,823 frames rendered in about three minutes. No GPU is used by this engine (skia on the CPU, libx264).
- Wikimedia works straight from the Mac (search with `gas/ph/cs.py`, 7 s between searches or it answers 429; download with `gas/ph/dl.py`).
- `fonts/newsreader-500.ttf` (headline cards) was missing from the branch; added from `@fontsource/newsreader`.
- The old ElevenLabs flows (voice `DAtHtsLVnHHS9s6UCTSY`, music `fSOTasVPcDeEc7GpybM2`) answered "You do not have access to this template" here. This film is on flow `0UzxwJfjky8vUWX1VNwq` (voice, transcripts and music together); ids in `gas/vo/generations.txt`. Credits: voice 2,548, music 3,525.
- The vast.ai machine Gio named (ports 40088 direct, 14117 through ssh2.vast.ai) refused every connection all evening, so nothing ran there.

## Checked
- Both takes against a Scribe transcript: word for word. One still per scene read before rendering; `gas_blank.py`: no empty stretch. After the first render: a label alone on the stage for 2 s before the "40 cents" figure, fixed by holding the photo (two pieces rendered again).
- Master: 5,823 frames, decodes without errors, 14 frames pulled and looked at.

## Not checked, or to know (told to Gio)
- Nobody listened to the mix.
- The cents of the gallon are our arithmetic on EIA's 2025 percentages, marked "rounded"; $7,750 a day is our arithmetic, marked.
- "A little over 40 cents" is the industry's average gross margin (NACS Magazine), not profit. No net profit per gallon is given because no primary source was found.
- The 82% card share is of all industry sales, not fuel alone.

# The Economics of Owning a Subway (film 5, key `sub`, photo prefix `w_`, delivered 25 Nov 2026)

Gio's brief: "Alright go fully independently create the next video you choose, exactly the same style as always but even more pics animations etc given copyright free obv". Subject chosen: Subway, because it has more US restaurants than any other brand (18,773 at the end of 2025) yet a net 729 closed in 2025 while the company's profit went from $15 million (2023) to about $690 million (2025).

## Delivered
- Master `The-Economics-of-Owning-a-Subway_1080p.mp4` on `economics-of-x-masters`: 18:15, 1920x1080, 30 fps, 32,866 frames, AAC 320k 48 kHz, 637,363,462 bytes, sha256 `80d473581ff7ba03bb6d9a5dc07359933233ab70b7e739b80cda6f9b011064e2`. Pushed with Git LFS (commit 3d12378 on the masters branch) and downloaded back from GitHub: the checksum matches.
- Kit: first tab of the kit page (artifact republished as version 1795603863-68f3; 325 caption cues, description 3,249 characters, tags 323, sources reply 9,872 characters (one line per fact, at most two links; the full list stays in `docs/sources_subway.md`), 81 photo credits, three thumbnails S01 to S03. The channel page's release plan now names five films).

## Files
- Script `engine/sub_script.py` (180 lines, 2,692 words, 17 chapters a b c d q e f g h i j k l m n o v; `TAKES` says which chapters went into which of the six takes; "Roark" is written /rɔːrk/ in the take text only). Sources `docs/sources_subway.md` (our own arithmetic at the end). Photo list `sub/ph/list.tsv` (142 candidates, keys u/i/p/x), credits `docs/photo_credits_subway.tsv` (author and licence from the Commons API).
- Timing `engine/sub_align.py` (with one hand fix, below) then `engine/sub_marks.py` (`DROP = {'d10a'}`). Film 1095.53 s.
- Drawings `engine/sub_draw.py` (all new, all reusable): `footlong_scene` (a sub roll split along its length into who gets each cent of a dollar, with a ruler; also in dollars for a $5 footlong, with a 'loss' segment that runs past the end of the bun), `hour_scene` (a row of sandwiches made in an hour; also the Sub Club's 3 + 1 free), `grid_scene` (squares of 100 shops that light, close, get planned or turn green; centred on screen), `territory_scene` (one agent's territory filling with shops, the royalty bar split a third to the agent, a counter of shops paying him, two circled shops "down the road" from each other), `coop_scene` (owners, their co-op, the suppliers, then the rebates arrow up to Subway), `sugar_scene` (100 parts of flour, the 2-part limit, Subway's 10 parts), `remodel_scene` (a shopfront repainted, with bars), `bars_scene`, `headline_scene` (a real headline typeset on paper with outlet and date and the marker on the key words: the "captured headline" look without screenshots or logos).
- Scenes `engine/sub.py` (163 scenes, 81 photos, 9 headline cards, 5 quotation cards). `P_()` refuses a photo used twice; `Wd(line, phrase)` lands a figure on its words; `NW()` one counting figure.
- Sound `engine/sub_events.py` (187 cues), `engine/sub_audio.py`, mix `engine/film_remix.py sub` (BED_LU 21, tracks W1 to W7 in `music/sub/`).
- Render `engine/sub_render.sh 0` and `1` (ten pieces), join `engine/sub_join.sh`, checks `engine/sub_verify.py`, `engine/sub_blank.py`.
- Kit `engine/kit_sub_content.py`, thumbnails `engine/kit_art_sub.py` (S01 a drive-thru at night with the question, S02 the footlong with the owner's inch in yellow, S03 a closed Miami Subway with "Fewer shops. Far more profit."); `kit5.py` builds five tabs.

## Voice
Six takes again (the script is about 15,000 characters; one generation fails on eleven_v4). 14,815 credits. Ids in `sub/vo/generations.txt`. One line, d10a ("That's about 1,370 dollars a day"), was voiced but is left out of the timeline: after d10 it read as Subway's take, while 1,370 is the shop's daily sales.

A free ElevenLabs Scribe transcript of take 3 (`sub/stt/t3.json`, 0 credits) confirmed the take word for word and showed that pause matching had put "And they were paid out of the royalty." into f03 instead of f04. Fixed by hand in `sub_align.py` (`FIX`). Every other line of take 3 matched the transcript within 0.15 s. Transcripts cost nothing: worth running on every take.

## Music
Seven new tracks (W1 to W7, 20,250 credits), the Tycoon pattern, bed at BED_LU 21 (15% louder than the four earlier films, as Gio asked). Measured: voice -22.0 LUFS, bed 21.0 LU under while talking, 17.3 in pauses, phone check 21.2 under; master gain +3.1 dB, limiter peak -1.2 dB.

## Photos
All from Wikimedia Commons through the cloud browser (`docs/tools_cloud/`), 1920 px thumbs. Taken out after reading the credits: two photos credited "Gerardo Moya for Getty Images" (a Beast footlong and a new-style Crystal River interior), which look like company press pictures; replaced with a Spicy Italian sub (Arkke) and a new-style drinks station (Ser Amantio di Nicolao). Taken out for people: a crowded Shanghai street (replaced by Subway food in China) and the soldiers at the Fort Hood food court (the photo is kept, cropped to the Subway sign and counter, with no people). One new photo found for "Then you build the shop": a Subway being fitted out in Mishicot, Wisconsin.

## Checked before it went out
- A still of every drawn scene at its busiest moment and one still per scene (12 sheets) read before rendering. Changes: label overlaps in the co-op diagram (boxes moved apart); grid squares bigger and centred; no divider sticking out of the end of the bun; the two shops "down the road" no longer drawn on top of each other, and no third shop between them; the "20 years" counter landing before the cut; a $6,000 and a $490K figure added where a line sat alone for 3 s; the territory scene (40 s) split around two photos; a too-quick Arby's / Jimmy John's / Dunkin' montage slowed; the Salida crop moved up to show the sign; a food sign on Interstate 55 added for "America's 100 biggest restaurant franchises".
- `sub_blank.py` over the whole film: six empty stretches of 1.5 to 4.5 s (a scene starting before its first words), all fixed by holding the previous picture longer.
- Master: 32,866 frames (exactly the plan), 0 decode errors, regular timestamps, every piece with the same encoder settings (extradata md5 `44c606670cd8`). Fifteen frames, including every piece join, match fresh drawings (worst mean difference 2.52). Twelve frames pulled from the master and looked at. Sound: -16.0 LUFS integrated, LRA 4.8 LU; no silence over 1.5 s. Render: eleven pieces (the last 120 s split in two to use both cores), about 95 minutes on two cores, restarted once after the workspace was stopped.
- Left as they are: five figure scenes where the figure's own label line shows 2 to 4 s before the figure, while the narrator says those same words ("Subway's revenue...", "the ingredients alone...").

## Not checked, or resting on one source (told to Gio)
- Nobody has listened to the mix. Timing is by pause matching, checked against a transcript for take 3 only.
- The 2026 franchise disclosure document was not read directly: the investment range came through VettedBiz and L'Express Franchise, the 20-year term through IFPG, the weekly bank drafts through a StartupNation quotation of the FDD.
- The worked shop (sales $500,000; food 30%, wages 27%, rent 10%, other 10%) is our assumption inside reported ranges, and says so on screen.
- The headlines are typeset quotations of real headlines (outlet and date on each card), not screenshots.

# New sound for all four films (25 Nov 2026)

Gio, after watching all four: "All 4 videos are good except ONE thing - the audio - the audio is SHOCKING ... this one is just some weird annoying piano. i understand about copyright that's why just do copyright free or even better you can make your own just make them good." Then: "make sure it's not TOO loud. the music should be way quieter than the voice but obviously hearable." And: "The actual video animations are FINE, don't change anything else for now." He will send real Tycoon Media videos as the reference for sound and animation (the channel link did not come through).

## What replaced the piano
- **Music:** original tracks made with ElevenLabs Music (`eleven_music_v2_5`, instrumental, one generation each), on flow `fSOTasVPcDeEc7GpybM2` ("NomicsTube music"). Each film has its own set of seven: an opening bed, a business groove, a history bed, a tension bed, an analytic bed, a growth or second groove, and a finale that ends on a held chord. Chapters that sit together share a bed and play on; a bed that comes back carries on where it stopped. Every prompt, node and generation id is in `music/tracks.json`; the files are `music/<film>/<name>.mp3`. No piano in any prompt. Owned and generated for us, so no Content ID claims (CC BY music such as Scott Buckley or Kevin MacLeod can be claimed; do not use it).
- **Effects:** six soft real-sound one-shots from ElevenLabs Sound Effects (`music/sfx/`: tap, roll, thud, paper, marker, a low hit for the title card). Each screen event kind maps to one: count roll -> roll (lands on the number), landing -> thud, card row or drawing step -> tap, word appearing -> quieter tap, burst of steps -> roll, highlighter -> marker, card -> paper, title -> hit. Taps are kept 0.3 s apart, varied +-6% in pitch and +-1.5 dB, panned a little.
- **Code:** `engine/nt_remix.py` (beds, loop finder, ducking, effects, BS.1770 loudness in pieces, look-ahead limiter) and `engine/film_remix.py` (`python3 engine/film_remix.py <htl|cfa|sev|mcd> [seconds]`: the chapter-to-bed map for each film, the music cuts, and the McDonald's voice and events rebuilt from its three stage builders). The voice stems are rebuilt exactly as in the approved mixes (McDonald's checked against `out/t4_mix_trevor.wav`: lag 0 at ten points, the residual is the old music).

## Levels (measured, nobody listened)
- Gio heard the first test and said it "sounds good", then: "the music needs to be like 50% quieter than what it is now, almost like a background not nearly as loud". So the final mixes have the bed **23 LU under the voice while he talks** (was 16), +4 dB in pauses (was +6) and +3 dB more in clear stretches (was +4). Measured on the finished files, the music in Trevor's pauses is about 24 dB under the speech (was 17.5; Tycoon's Anthropic film is 17.6). Above 300 Hz (a phone) the bed is about 24 dB under the voice while he talks.
- Voice as before (-21 dBFS RMS per take, soft-clipped). Hold 300 ms and release 0.8 s on the pause rise, so breaths between sentences barely move it; it comes down 0.8 s before he speaks again.
- Bed EQ: high-pass 35 Hz, -4 dB shelf under 120 Hz, -3 dB at 2.5 kHz. Each track levelled to -14 LUFS before the bed gain.
- Effects 17 to 24 LU under the voice (loudest 400 ms), hit 13 under (unchanged).
- Master: one fixed gain to **-16 LUFS integrated**, then a look-ahead limiter (ceiling -2 dBFS). Finished files: -16.0 to -16.1 LUFS, true peak -0.9 to -1.9 dBFS, no silence over 1.5 s.
- The music still cuts dead before each film's biggest lines (the same places as before) and comes back over 0.35 s.

## State (final, 25 Nov 2026, late afternoon)
After the Tycoon Media reference Gio said to "recreate all 4 with new music": every one of the 28 tracks is now in the Tycoon prompt pattern (the first Hampton and McDonald's sets and C1 C4 C6 S3 S6 S7 were replaced on the same nodes, four at a time; ids in `music/tracks.json`). The picture of each film is bit-for-bit the old one (video stream md5 checked). Pushed to the masters branch (commit 6e4ffdd).
| Film | Bytes | sha256 |
|---|---|---|
| McDonald's (19:18, 34,768 frames) | 992,754,342 | `b7a9dff514f8cb3f5aff372ff85c0230482098020ae87fb55a5894f9bd46a500` |
| Chick-fil-A (19:44, 35,529 frames) | 788,189,129 | `d9f09d2b5c1227ec9d87095626332472cf1fb96de1ef8632ef263231123e6774` |
| 7-Eleven (20:19, 36,590 frames) | 931,608,213 | `e337a98b4a6a4b091913e4cb631bfb67807135b40f91eb865ed6f1ccb4127f49` |
| Hampton Inn (19:01, 34,242 frames) | 691,518,339 | `8da7a3bfb0fcee67ad5b3b6b24c4ecfd3d70e4436ee4a88b4eb78fac9e1469a6` |
- Measured on the finished files: -16.0 LUFS, true peak -1.8 to -1.9 dBFS, no silence over 1.5 s, the music in Trevor's pauses 23.7 to 24.1 dB under the speech.
- After hearing the final four (25 Nov, evening): "can be about 15% louder from next video onwards the music its almost too quiet now but no need to change what you already did". So `BED_LU` is 21 from film five (music about 2 dB louder: about 21 LU under the voice while he talks, about 22 dB under in his pauses); the four delivered films stay as they are at 23.
- Credits for the new sound: 135,525 for 48 music generations (28 tracks in the films) and 102 for the six effects.
- Gio asked to share the quiet level and the music method with the other channels without forcing one style on them ("some channels for example sleepy sci fi have their own themes"): playbook proposals sent for Sleep Sci-Fi, earnd, Unexplained Atlas, Borderlines, Flamy Explains, Real Time AGI and On The Brink. Bookatory, Historomia and Tycoon Media have no saved playbook in this account, so they were not changed.
- Gio asked that each new film be checked on its own: do not re-check or compare the earlier films every time.
- For the next films (his words): "add even more real photos and even more animations specific to [the business] and less just numbers numbers".

## The Tycoon Media reference (25 Nov 2026, afternoon)
Gio sent his Tycoon Media channel (https://www.youtube.com/@TycoonMediaOfficial) and its playbook (Mac `~/Downloads/skill/`). Studied: vidIQ watch analyses of both uploads (Anthropic 34:54, Nvidia 35:29), the Anthropic master from `hd-master` measured directly, the Palantir film's ElevenLabs music prompts (flow `HkFbZYNoKrkEXfoh6Hmo`), contact sheets of the Anthropic and Hampton films (`refcheck/`).
- Level: Tycoon's bed sits 17.6 dB under the speech in the narrator's pauses; ours 17.4 (Hampton) and 17.7 (McDonald's). Above 300 Hz (a phone) Tycoon's bed is 22 dB under, ours was about 20. Gio then asked for the music about half as loud, so the final mixes sit about 24 dB under in pauses: quieter than Tycoon, on purpose.
- Style: Tycoon's music is cinematic underscore (library beds in the uploaded films, ElevenLabs cues with mid-range instruments and light bass in Palantir and Rockstar). The eight NomicsTube tracks still to run (C2 C3 C5 C7 S1 S2 S4 S5) were rewritten in that pattern; Hampton's and McDonald's tracks were written before the reference and include some genre flavour (funk, lo-fi, Americana, city-pop). Gio heard the first two and kept them ("it sounds good", as long as no copyright is involved: the music is generated for us, so none is).
- Picture: Tycoon frames are mostly real material (captured headlines, press releases, filings and product pages with the marker, photographs, the company's own interface); NomicsTube's Hampton has many type-only frames and almost no captured pages. That is the direction for film five (skill section 19).

# The Economics of Owning a Hampton Inn (film 4, key `htl`, photo prefix `h_`, delivered 25 Nov 2026)

Gio's brief: "Fully independently create the next in depth video change nothing else." Subject chosen from the ideas he had been given (hotel): a Hampton Inn, because Hilton owned or leased 46 of its 9,158 hotels at the end of 2025.

## Delivered
- Master `The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4` on `economics-of-x-masters`: 19:01, 1920x1080, 30 fps, 34,242 frames, AAC 320k 48 kHz, 689,299,098 bytes, sha256 `1708b9aaa1a755933b26e1a941c5100e3826c4ae89d18fe2b72dba77cf19aec7`. Pushed with Git LFS (commit b9f3a44 on the masters branch) and streamed back from GitHub: the checksum matches.
- Kit: first tab of the kit page (artifact republished, version 1795562749-2064, then 1795568670-cf5c and later 1795581327-7d28 for the new-sound master facts; 354 caption cues, description 3,033 characters, tags 364, sources reply 9,763 characters, 55 photo credits, three thumbnails H01 to H03). The three older tabs were compared with the published copy: unchanged, except the channel page's release plan, which now names four films.

## Files
- Script `engine/htl_script.py` (216 lines, about 2,780 words, 18 chapters a b c d q e f g h i j k l m n o p v). Sources `docs/sources_hampton.md` (with our own arithmetic at the end). Photo titles `docs/photo_titles_hampton.tsv`, credits `docs/photo_credits_hampton.tsv` (author and licence from the Commons API).
- Timing `engine/htl_align.py` then `engine/htl_marks.py` (no hand fixes were needed: the only outliers were short emphatic lines read slowly). Film 1141.39 s.
- Drawings `engine/htl_draw.py`: `rooms_scene` (a hotel front of 100 windows, lit = sold tonight; figures in the windows for rooms rented in shifts), `key_scene` (a key card split into who gets each cent of a room dollar), `squares_scene` (Hilton's system as 199 squares of 46 hotels), `years_scene` (the 25-year loan against the 22-year franchise), `roles_scene` (one hotel, three parties: brand, owner, manager).
- Scenes `engine/htl.py` (163 scenes, 55 photos). It has a `Wd(line, phrase)` helper that estimates when a phrase is spoken inside a line, so figures land on their words, and `NW()` for one counting figure with an optional lead-in line.
- Sound `engine/htl_events.py` (200 cues), `engine/htl_audio.py` (voice -21.6 dBFS, bed -36, music cut before "Let's open the books", under both quotations and before the last line).
- Render `engine/htl_render.sh 0` and `1` (ten pieces), join `engine/htl_join.sh`, checks `engine/htl_verify.py`, `engine/htl_blank.py`.
- Kit `engine/kit_htl_content.py`, thumbnails `engine/kit_art_htl.py`; `kit5.py` builds four tabs.

## Voice
The rule is one generation for the whole film. The single 15,279-character take failed on eleven_v4, so the film was voiced in six takes of under 2,900 characters (15,317 credits for the six, plus 15,279 for the failed one). Ids in `htl/vo/generations.txt`. The workspace can now download a take straight from its `full_res_url` (no Mac needed).

## Photos without the Mac
Wikimedia still answers the workspace with HTTP 429, but a file the cloud browser has just loaded is served from the cache: open `https://commons.wikimedia.org/wiki/Special:ExpandTemplates?wpInput=<p>[[File:NAME|1920px]]</p>...` in the cloud browser (keep the address under 4,096 characters, about 20 files), then `curl` `upload.wikimedia.org/wikipedia/commons/thumb/{h0}/{h0h1}/{name}/1920px-{name}` from the workspace (`.tif` files: `lossy-page1-1920px-{name}.jpg`). Credits come from the Commons API read in the cloud browser (`prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist|LicenseShortName`, 28 titles a call). Tools in `htl_dl/` were copied to `docs/tools_cloud/`.

## Checked before it went out
- Facts searched again while scenes were built: the CBRE "almost three times" commissions line (CoStar, Andrea Grigg), Gray's motto (Bloomberg, May 2018, word for word), the free-breakfast first (Wikipedia, Promus), the Mobley today (Roadside America, Austin Chronicle), the 1925 Dallas Hilton being today's Hotel Indigo (Texas Historical Commission, Wikipedia).
- A still of every scene read at full size (12 sheets). Changes: an opening crop that cut the sign; a caption and a note that sat on top of each other under the hotel drawings; a figure whose words changed before the figure did (two places); a "First National Bank" clock dropped, because nothing says that was the bank Hilton tried to buy; a photo with a statue of Conrad Hilton and two with small figures of people swapped out; one ledger label shortened so it no longer touched its value.
- `htl_blank.py` over the whole film: one 2-second empty stretch (the 1989 founding of the owners' association), fixed with a lead-in line.
- Master: 34,242 frames (exactly the plan), 0 decode errors, regular timestamps, every piece with the same encoder settings (extradata md5 `44c606670cd8`). Frames at every piece join and seven others match fresh drawings (worst mean difference 3.03, x264 loss). Twelve frames pulled from the master and looked at. Sound: mean -22.3 dB, peak -3.1 dB, voice -21.6 dBFS in every chapter; the only silence over 1.5 s is the last 4.0 s. Render: ten pieces, 85 minutes on two cores.

## Not checked, or resting on one source (told to Gio)
- Nobody has listened to the mix. Timing is by pause matching.
- The 2026 franchise disclosure document was not read directly: the fees come from Franchise Direct, Entrepreneur and FranchiseOverview summaries.
- Hilton's 67% Honors share, its 95% of EBITDA from fees and its 15% premium are Hilton's own claims, read through a Quartr summary of its investor presentation.
- The 100-room hotel, its $18 million cost, the 60% loan at 7% and the 30% margin are assumptions, and Hilton's 13% share is our estimate; the film says so each time.
- The Time quote is shown without a date (the article is from Time's archive and its date was not confirmed).

# The Economics of Owning a Chick-fil-A

Made as a new film on a clean library, not as another layer on the McDonald's modules. Start any third film from this one.

## Delivered
- Master `The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4` on `economics-of-x-masters`: 19:44, 1920x1080, 30 fps, 35,529 frames, AAC 320k 48 kHz, 786,268,903 bytes, sha256 `faee6f94af6ec44e7302c414daae416fbe554a8975c7947005f6beb5f443850d`. Checked after the push by streaming the LFS object back from GitHub and hashing it.
- Every frame of the master compared with the frame it should come from (`python3 engine/cfa_fullcheck.py film <master>`): 35,529 of 35,529 identical, no decoder messages. Splice and piece-boundary frames compared with fresh drawings (`engine/cfa_verify.py`): each matches its own frame. Sound: voice -21.6 dBFS in every chapter, mean -22.4 dB, peak -2.4 dB, the only silence over 1.5 s is the last 4.2 s.
- Kit: first tab of the kit page (titles, six thumbnails C01 to C06, description 2,805 characters, tags 379, 355 caption cues, pinned comment, sources reply 6,756 characters, photo credits reply 62 photos).

## Files
- Script: `engine/cfa_script.py` (224 lines, 2,807 words, 14 chapters a to m and v, 13 takes). Sources: `docs/sources_chickfila.md`. Photo titles on Commons: `docs/photo_titles_chickfila.txt`.
- Library: `engine/house.py` (the approved look as builders: `PH`, `numscene`, `pair_scene`, `date_scene`, `name_scene`, `words_scene`, `quote_scene`, `ledger_scene`, `photo_cap`, `product`, `title_scene`, `final_scene`, `bld`, `lot`, `cap`, `note`, the scene list and `cli`). `Hs.setup(marks, accent, accent_text, on_accent, photo_prefix)` sets the film's colour: Chick-fil-A red `#E51636`, lighter `#FF5468` for small text on the dark stage, cream text on the marker.
- Film: `engine/cfa.py` (171 scenes, helper `P_` for photographs between two line ids) and `engine/cfa_draw.py` (its own drawings: `dots_scene` 1 in 500, `lot_parts`, `two_lots`, `near_scene`, `split_scene` the worked example, `term_scene` the one-year agreement against 20 years, `week_scene`, `chains_scene`, `range_scene`, `three_scene`, `capture_scene`, `growth_scene`, `twenty_scene`).
- Timing: `engine/cfa_align.py` (pause matching, `cfa/vo/align.json`), `engine/cfa_marks.py` (`cfa/vo/marks.json`; gap scale 1.679 as approved, first word at 1.0 s, 7.2 s for the title after the cold open, 3.0 to 3.6 s before each chapter, 9 s tail).
- Sound: `engine/cfa_events.py` wraps the builders so every count, card row, marker and drawing step reports its time (235 cues); `engine/cfa_audio.py` builds chapter by chapter (the whole film at once ran out of memory) and writes `cfa/out/cfa_mix.wav`. Voice -21.6 dBFS in every chapter, bed -36, music cut before "You will never own the restaurant" and "You can't", silent under the one quotation.
- Render: `engine/cfa_render.sh 0` and `engine/cfa_render.sh 1` together (ten pieces of 120 s in `cfa/seg/`, a finished piece is skipped, so after a restart just run both again). About 15 to 20 minutes a piece per core.
- Kit: `engine/kit5.py` (both films, template `engine/kit5_template.html`), words in `engine/kit_cfa_content.py`, thumbnails `engine/kit_art_cfa.py` (C01 to C06).
- Changing a finished piece: `engine/cfa_patch.sh` (renders keyframe-to-keyframe patches), `engine/cfa_assemble.py` (cuts the pieces around them with `-c copy`, checks every frame of every cut, writes `cfa/seg/concat.txt`), `engine/cfa_fullcheck.py` (per-frame md5 of every source, cached in `cfa/seg/md5/`, then the whole film against its plan), `engine/cfa_verify.py <film> <frames>` (frames against fresh drawings of n-1, n, n+1; packets, timestamps, decode errors). Mux: `ffmpeg -i cfa/out/cfa_full_video.mp4 -i cfa/out/cfa_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart <master>`. Do not add `-shortest`: it dropped the last 2 frames.

## Trevor takes (flow DAtHtsLVnHHS9s6UCTSY, voice wtwH9W069irH5kpBmdwx, eleven_v4, one take each, 15,577 credits)
1 a 43.9 s, 2 b 53.9, 3 c 131.1, 4 d 83.6, 5 e 116.8, 6 f 61.7, 7 g 112.6, 8 h 63.5, 9 i 67.9, 10 j 87.2, 11 k 62.2, 12 l 83.9, 13 m+v 86.9 (ids in `cfa/vo/generations.txt`, files in `cfa/trevor/`).
`creative_transcribe_audio` (eleven_scribe_v1) costs nothing and returns word times, but `creative_get_flow_run_status` then prints every word (about 100 characters each): fine for one take, too much for thirteen. Take 1 was read that way: word for word as scripted, and every line start within 0.09 s of the pause alignment.

## Timeline (first words)
a 0:01 cold open, title 0:50, b 0:57 the money going in, c 1:58 the split (worked example 2:58 to 3:40), d 4:24 the agreement, e 5:56 1946, f 8:04 growth, g 9:13 the machine today, h 11:16 the range, i 12:26 Sunday, j 13:42 the company, k 15:17 who gets picked, l 16:26 what can go wrong, m 17:59 two deals, v 18:58 the answer. Last word ends 1175.3 s; film 1184.29 s (35,529 frames).

## Decisions worth keeping
- Red means "kept by the company" in every drawing (land, building, kitchen); cream is the operator's or McDonald's owner's.
- Photos with people as the subject were dropped after the first stills (a counter crew, a food-court queue, a framed portrait); incidental distant people stay.
- A figure's caption must change with the figure: when a `numscene` moves to a new phase, give the new line the same time as the count, or the old words sit under the new number for a second.
- Copies written to Gio's Mac with `device_commit_files` (the kit in `Downloads/skill/nomicstube-upload-kit/`) get a C2PA content-credentials block (APP11, 5,771 bytes) added to every JPEG. The picture is untouched: with that segment removed the file is byte-identical. Compare image hashes only after stripping it.
- Place labels come only from Commons file titles. "Entrance area, original Chick-fil-A, Atlanta" could be Hapeville or Greenbriar, so it was not used for Greenbriar Mall.

## Corrections after the first render (24 Nov 2026)
Every figure was searched again while the pieces rendered. Five things on screen were changed; the narration was not re-voiced.
- c06: the rent range $2,725 to $96,285 is from the 2025 disclosure document (the 2026 one says $3,500 to $100,655). The note now reads "2025", which also matches the narration.
- e07b: "Truett carries on alone" now reads "Truett carries on without him" (he ran the diner with his wife, Jeannette).
- f05: "Truett Cathy and his 8 executives" now reads "the 8-person executive committee, Truett Cathy included" (the 1982 committee was Cathy and seven others).
- g08: "closed on Sundays and at Christmas" now reads "closed on Sundays, Thanksgiving and Christmas" (Chick-fil-A's support pages; 365 less 54 days is 311, "about 310").
- j12: the revenue card showed $4.7B and $1.7B under a $10.3B total. It now has a third row, "Everything else $4.0B" ($10.343B less $4.676B less $1.683B), and its note says that row is our arithmetic. The card is one row taller, so the whole scene was redone. New sound cue for the row (236 cues), soundtrack rebuilt.
- Kept: i04's $12.2B for 2019 is Chick-fil-A's own figure from its disclosure document (QSR, 2023); the $11.3B quoted in May 2020 was Technomic's earlier estimate. $23.9B is 1.96 times $12.2B, so "nearly doubled" holds.
- Confirmed: Andrew Cathy chief executive since 1 Nov 2021 (press room, 16 Sep 2021); the operator employs the crew (chick-fil-a.com/dei).

How the patches were made, so the next film can do the same:
1. For each change, the first frame that can differ (when the changed element appears) and the last (the end of the dissolve into the next scene; `python3 engine/cfa.py list` prints scene starts).
2. The finished piece's keyframe at or before the first frame and at or after the last (`ffprobe -select_streams v -show_entries packet=pts_time,flags`). Render exactly that range: `python3 engine/cfa.py render <a> <b> <out>`.
3. Cut the piece around it with `-c copy`: the head with `-frames:v N`; the tail with `-ss <keyframe time rounded UP to the microsecond> -i piece -frames:v M`. Even 0.001 s past the keyframe makes ffmpeg mark that keyframe discarded in the edit list, and the cut starts one frame late: `cfa_assemble.py` caught it by comparing every frame.
4. Parameter sets must match: PyAV `codec_context.extradata` md5 `44c606670cd8` for every piece and patch. Then concat, mux, `cfa_fullcheck.py film`.
Patches (film seconds): c06 147.1 to 157.2 (in p1), e07b 397.5 to 410.0 (p3), f05 503.033 to 510.5 (p4), g08 586.333 to 597.633 (p4), j12 889.0 to 907.0 (p7). Earlier the same day: the title shade (p0, 46.733 to 59.1) and the c24 caption timing (p1, 230.833 to 237.767).

## Not checked, or resting on one source (told to Gio)
- Nobody has listened to the mix. Twelve of the thirteen takes were timed by pause matching only.
- Contract terms are from the 2024 disclosure document, read directly; 2025 sales are from reviews of the 2026 document.
- What operators earn is not disclosed: the film says so, shows the $200,000 to $300,000 range franchise guides give, and marks its own 20% assumption on screen.
- "$4.7B fees and profit share, $1.7B rent" is one site's reading of the filing; net income $1.05B is from summaries.
- Applicant numbers are one operator's (100,000 and 200, Fox, Sept 2026). Andrew Cathy has told Fortune about 150,000 apply a year. a08 says whose count it is; k03 ("Chick-fil-A takes 1 in 500") and thumbnail C06 do not repeat that.
- Narration nuances that stay unless Gio wants a line re-voiced: "his 8 executives" (f05; Cathy was one of the 8), "carries on alone" (e07b), k03 above. The McDonald's average is $4.06M at the open (disclosure document) and $4.09M at i12 (QSR 50, named on that card).

# The Economics of Owning a McDonald's (state on 24 Nov 2026)

Channel name: **NomicsTube** (set by Gio on 24 Nov 2026; before that the working name was "Economics of X").

## Delivered
- 10:40 cut (640 s), approved by Gio as "good", then: "make it like 20 minutes like go in depth on everything, otherwise it's good".
- 19:18 cut (34,768 frames, 1158.93 s, 1080p30): the 10:40 film with nine new chapters placed before the verdict. Master on branch `economics-of-x-masters` (`The-Economics-of-Owning-a-McDonalds_1080p.mp4`; the 10:40 file is in that branch's history). Sha256 and size are in that branch's README and on the kit page.
- Upload kit: `kit/upload-kit/` (page, captions, text, images), also published as an artifact for Gio.

## Timeline of the 19:18 cut
- 0:00 to 2:53: `t1.py` + `t2.py`, takes 1 and 2, timeline `vo3/marks.json` (57 lines).
- 2:53 to 9:48: `t3.py`, takes 3 to 7 (first half of 7), cues unchanged from the 10:40 cut.
- 9:48 to 18:27: `t4.py`, takes 8 to 16, script `engine/script4.py` (105 lines, 1,289 words), cues in `vo4/marks4.json`.
- 18:27 to 19:18: the verdict (d01 to d11), same scenes and same audio as the 10:40 cut, moved by 518.953 s.
- Chapters by first line id: y01 rules (2:58), z01 machine today (4:24), r01 one restaurant's rent (5:44), w01 why sign up (6:12), a01 getting the keys (6:46), b01 rules change (7:40), c01 top of the ladder (9:00), e01 nobody owns the average (9:50), f01 small print (10:40), g01 the loan (11:40), h01 the crew (12:34), i01 what the owner cannot control (13:33), j01 the opposite deal (14:50), k01 Wall Street (15:40), l01 a bad year (16:50), m01 twenty years added up (17:57), d01 the answer (18:29). Last word ends 1149.95 s.
- Master segments: t2_a1, t2_fix, t2_a3, t2_b1, t3_x, t3_a1, t3_q, t3_a2 (all as before), `t4_keep` (the first 5,488 frames of t3_b, stream copy, film time 405.0 to 587.933), `t4_a` (587.933 to 873.433), `t4_b` (873.433 to 1158.933).
- Sound: `out/t4_mix_trevor.wav` = approved mix to 590.0 s, new chapters (`engine/audio_t4.py`), approved ending moved by the shift. Both joins are 0.3 s crossfades inside a chapter-end chord.

## Trevor takes (ElevenLabs flow DAtHtsLVnHHS9s6UCTSY, voice wtwH9W069irH5kpBmdwx, eleven_v4, one take each)
1: 55.0 s, 2: 91.7 s, 3: 76.7 s, 4: 95.8 s, 5: 75.9 s, 6: 71.4 s, 7: 81.2 s (in `vo3/trevor/`); 8 (e): 43.2 s, 9 (f): 53.7 s, 10 (g): 47.4 s, 11 (h): 52.6 s, 12 (i): 68.0 s, 13 (j): 43.5 s, 14 (k): 62.9 s, 15 (l): 60.0 s, 16 (m): 27.6 s (in `vo4/trevor/`; generation ids in `vo4/generations.txt`). About 7,200 credits for takes 8 to 16.

## New drawings in t4.py (reusable)
`sc_range` (five buildings, slowest to busiest), `sc_bar20` (20 years, 7 of them the loan), `sc_twolots` (two deals side by side), `sc_split20` (20 buildings = 100% of restaurants, gold = company-run), `ledger_scene` (the paper card with rows arriving as spoken), `photo_cap` (photo with gold-key captions), `product` (studio photo on white), `lot_scene`.

## Used photo names (do not reuse in this film)
Minute one to three: needles_hq, drive_hq, barn_hq, fries_hq, mccafe_hq, hu_hq, orl_hq, tuannight_hq, signnight_hq, bigmac_hq, booths_hq, signday_hq, curi2_hq, stools_hq, bemiss_hq, remodel22_hq, annie_hq, flag_hq, h1_hq, arch_hq.
Part three: n_sanb2, n_mazusa1, n_desp1, n_mcompton, n_downey2, n_tsq, n_libertyville, n_msignla, n_ripon, n_tehachapi, n_manteca, n_watertown1, n_wendys, n_bk, n_cfa, n_macclenny, n_pico, n_hu1, n_newbuild, n_salida, n_keystone, n_mspring, n_watertown2, n_rebuild, n_burrridge, n_rotterdam, n_jax, n_paulista, n_haedo, n_nyse, n_mequi, n_downey1, n_welcome, n_pylon.
New chapters: q_commerce, q_indiana, q_brunswick, q_mcdouble, q_madison, q_quitman, q_alexandria, q_pitts, q_cheese, q_adel, q_peru, q_elkoday, q_woodmere, q_wildwood, q_savannah, q_ajay, q_blackshear, n_mdowney, q_capitol, n_sanb1, n_mazusa2, r_wells, q_bfmenu, q_franklin, q_crispy, q_delivery, r_card, r_wauwatosa, q_durham, q_bethsign, r_blue, q_rock, r_jamestown, q_kiosk, r_sign, q_dewitt, q_cfa1, q_cfa2, q_cfa3, q_cfa4, r_prairie, q_wallst, r_oakbrook, q_largo, r_nyse2, q_closing, q_qp, q_washtenaw, q_elko, q_chantilly, r_auburn, q_ephraim, r_ludlow, q_chairs, r_arches.
In `photos/` but unused: n_mazusasign, n_msantafe (Santa Fe, NEW MEXICO), n_winterhaven, n_weber, q_tusayan, n_hu2 (people), n_kiosk (not a kiosk), n_dpla (faces).

## Still open
- Nobody has listened to the mix: timing of every line comes from pause matching, levels from measurement.
- Gio has not yet reacted to thumbnails M01 to M06 or to the NomicsTube channel art (ink N on marker yellow, drawn after he gave the name).
- Altered content in Studio: No (his rule).

## 24 Nov 2026 (evening): transfer pack, 7-Eleven film paused half made
- Gio asked for a break from the 7-Eleven film and a pack to move the channel to a new chat: ten profile pictures, ten banners, the full upload kit, the full skill, anything else.
- `kit/channel-art/`: ten profile pictures and ten banners by `engine/kit_art_channel.py`. Checked on a contact sheet and on a strip of what desktop shows (the centre 2560 x 423). He has not picked yet.
- `HANDOVER.md` written. Skill gained sections 15 and 16 and the one-go narration rule.
- 7-Eleven work committed as it stands: script, 16 takes, timing, drawings, scene list, 101 photos. Nothing rendered. No still has been drawn. See HANDOVER.md for the order of what is left.

## 24 Nov 2026 (night): 7-Eleven film delivered
- Gio: "then you can just get back to work as per usual". Channel description sent (version A; the line that said sources are "on screen" now says "listed under the film", fixed in `kit4_content.py` too).
- Contact sheets of the 101 photos, then 15 photo changes in `sev.py` (list in the skill, section 16). Two more swapped later because their authors could not be confirmed with the Mac folder gone (`fl_canopy`, `jp_osaka`).
- A still of every scene read at full size (12 sheets). Fixes: a cup label ran into its value; empty stage before late figures (new `sev_blank.py`; scenes now start about a second before the figure); a macron letter with no glyph.
- Render: 11 pieces, 85 minutes on two cores. Sound: 209 cues, voice -21.6 dBFS, music -36, only silence is the 4 s tail. Joined with no re-encode: 36,590 frames, 1219.67 s, 929,306,155 bytes, sha256 `8d48cb4c0702b2d1399b060883084bfda7f04dc1dd492d830122a1e6fb80736a`.
- `sev_verify.py` on 11 frames (piece joins, changed photos, last frame): right frame in every case but one, and 0 decode errors, regular timestamps. Frame 3599 (last frame of the first piece, a slow photo push) is 0.3 closer to its neighbour than to itself; the frames either side are right and the count is exact, so it is encoder loss, not a slipped frame.
- Master pushed with LFS (commit 2619b6c on the masters branch) and pulled back: checksum matches.
- Kit: 7-Eleven tab (385 caption cues, description 2,887 characters, tags 363, sources reply 8,391, 58 credits), three thumbnails S01 to S03. Artifact republished (version 1795512447-3929).
- Not done: nobody listened to the film; the kit page with three tabs was not opened in a browser after the rebuild; three thumbnails, not six.

