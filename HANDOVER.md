# NomicsTube: handover (written 24 Nov 2026, updated 25 Nov 2026, film five: Subway)

For a new chat taking over this channel. Read the skill first (`skill/SKILL.md`, saved on Gio's account as `economics-of-x-videos`), then this page, then `NOTES.md`.

## The channel in four lines
- **NomicsTube** (working name "Economics of X"). One business per film, one question: where does the money actually go?
- Real photos (Wikimedia Commons), drawings and numbers made in code, the Tycoon Media look. Narrated by Trevor (ElevenLabs).
- Films run about 20 minutes and go in depth. Every figure has a source in `docs/sources_<film>.md`.
- Gio is in Melbourne and runs about 20 channels; one chat per channel.

## Where everything is
| What | Where |
|---|---|
| Code, fonts, scripts, timing, photos, voice files, kit source | `github.com/giovcristiano/video-assets`, branch `economics-of-x-kit` |
| Finished films (full quality, Git LFS) | same repo, branch `economics-of-x-masters` |
| Upload kit page | https://claude.ai/artifact/1FoZXoRTSTbucDoidu4c5x (artifact "NomicsTube Upload Kit", slug `02111b60-8a2d-46ed-8bc8-e3bdf799ca83`) |
| Upload kit as files | `kit/upload-kit/` on the kit branch (also `upload-kit/` on the masters branch) |
| Channel art (10 profile pictures, 10 banners) | `kit/channel-art/`, drawn by `engine/kit_art_channel.py` |
| Voice | ElevenLabs flow `DAtHtsLVnHHS9s6UCTSY`, voice `wtwH9W069irH5kpBmdwx` (Trevor), model `eleven_v4`, `generations_count: 1` |

Set up: `git clone --depth 1 -b economics-of-x-kit <repo> /home/claude/eco`, run `setup.sh`. The engine expects `/home/claude/eco`.

## Films
| Film | State | Length | File on the masters branch | sha256 |
|---|---|---|---|---|
| The Economics of Owning a McDonald's | delivered, new sound 25 Nov | 19:18 | `The-Economics-of-Owning-a-McDonalds_1080p.mp4` | `b7a9dff514f8cb3f5aff372ff85c0230482098020ae87fb55a5894f9bd46a500` |
| The Economics of Owning a Chick-fil-A | delivered, new sound 25 Nov | 19:44 | `The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4` | `d9f09d2b5c1227ec9d87095626332472cf1fb96de1ef8632ef263231123e6774` |
| The Economics of Owning a 7-Eleven | delivered, new sound 25 Nov | 20:19 | `The-Economics-of-Owning-a-7-Eleven_1080p.mp4` | `e337a98b4a6a4b091913e4cb631bfb67807135b40f91eb865ed6f1ccb4127f49` |
| The Economics of Owning a Hampton Inn | delivered, new sound 25 Nov | 19:01 | `The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4` | `8da7a3bfb0fcee67ad5b3b6b24c4ecfd3d70e4436ee4a88b4eb78fac9e1469a6` |
| The Economics of Owning a Subway | delivered 25 Nov (music 15% louder) | 18:15 | `The-Economics-of-Owning-a-Subway_1080p.mp4` | `80d473581ff7ba03bb6d9a5dc07359933233ab70b7e739b80cda6f9b011064e2` |

## Film six, Gas Station: first three minutes delivered 26 Nov 2026
A style check for a new chat on Gio's Mac: 3:14, on the masters branch as `The-Economics-of-Owning-a-Gas-Station_first-3-minutes_1080p.mp4`. The full film is not made yet; it continues from line d07 of `engine/gas_script.py`. Notes: first section of `NOTES.md`.

## The 7-Eleven film: delivered on 24 Nov 2026
Finished the same evening it was paused: 20:19, 36,590 frames, on the masters branch, checked by pulling it back and comparing the checksum. Its tab is in the upload kit. Told to Gio: the 2026 franchise disclosure document was not read directly; the 52% and 50% charge rates in the worked examples are assumptions; nobody has listened to the takes end to end.

Gio has not yet reacted to any of the films. For the channel page he asked for profile picture 6 and banner 3, and the channel description (version A, with the sources line corrected to "listed under the film").

## The Hampton Inn film: delivered on 25 Nov 2026
Gio's brief: "Fully independently create the next in depth video change nothing else." Subject picked from the ideas list (hotel). 19:01, 34,242 frames, on the masters branch, checked by streaming it back from GitHub and comparing the checksum. Its tab is first in the upload kit. Made with no Mac connected: photos through the cloud browser (`docs/tools_cloud/`), voice downloaded straight from ElevenLabs. Told to Gio: the one-go narration failed, so it is six takes; the franchise document was read through summaries; Hilton's own claims (67% of nights from Honors, 95% of EBITDA from fees, a 15% premium) came through a summary of its investor presentation; the worked hotel is our assumption and Hilton's 13% our estimate, both marked on screen; nobody listened to the mix.

## The Subway film: delivered on 25 Nov 2026 (evening)
Gio's brief: "Alright go fully independently create the next video you choose, exactly the same style as always but even more pics animations etc given copyright free obv". 18:15, 32,866 frames, on the masters branch, checked by downloading it back from GitHub and comparing the checksum. Its tab is first in the upload kit. 81 photos (the most so far), nine new drawings in `engine/sub_draw.py`, nine typeset headline cards, its own seven music tracks at the new level (BED_LU 21). Told to Gio: six takes, not one; one voiced line (d10a) left out because it read wrongly; the franchise document was read through summaries; the worked shop is our assumption, marked on screen; the headlines are typeset quotations, not screenshots; two press-looking photos ("for Getty Images") and two photos with prominent people were replaced; nobody listened to the mix. Notes: first section of `NOTES.md`.

## New sound (25 Nov 2026)
Gio found the old soundtrack (synth piano bed and piano-note effects) "SHOCKING". All four films now have original ElevenLabs music (seven tracks per film, all in the Tycoon Media prompt pattern), soft real-sound effects, the bed 23 LU under the voice ("50% quieter ... almost like a background", after he heard the first new mix and said it sounds good), master -16 LUFS. The picture did not change (video md5 checked). How it works, levels, ids: the first section of `NOTES.md`, code `engine/nt_remix.py` and `engine/film_remix.py`, tracks `music/`.

## What comes next
1. Wait for Gio's reaction or his next subject. Music stays at BED_LU 21 (about 15% louder than the four first films, which stay as they are). He has not answered whether the other channels' shared level should go up 15% too.
2. The reference for sound and picture is his own Tycoon Media channel (skill section 19, `refcheck/`): even more real photos and drawings specific to the business, fewer number-only cards, headlines and pages with the marker. Check each new film on its own; he does not want the earlier films compared every time.
3. Before rendering a new film: run the free Scribe transcript on every take (it caught a misplaced sentence on the Subway film), read the photo credits before choosing photos (drop anything credited to Getty or a company), and keep the turn alive while the render runs (a background job stops a few minutes after a reply ends).
Ideas already given to him are at the bottom of this page.

## Gio's standing rules (his words where quoted)
- Animations made for the business about every 30 seconds, real photos between them, no generic templates (no squares, plain bars, bare number cards). No source credits on screen under statistics. No text across the lines of a drawing. (26 Nov 2026; skill sections 1 and 22.)
- Music 25.5 LU under the voice from film six: "make it 40% quieter" (26 Nov 2026).
- Visuals are made by hand in code. No AI image or video generation unless he asks. ElevenLabs voices are fine.
- Narration: "generate the full narration in one go instead of many separate clips".
- Once a film is approved: "CHANGE NOTHING". Extend only.
- Full quality only: "just upload on git, otherwise we lose quality". No smaller copies.
- No photo credits on screen. Description carries "Photo credits upon request."; full credits go in a reply under the pinned comment.
- Never redraw a logo. No photos of real people from the web. No made-up quotes, documents or screenshots.
- YouTube Studio "Altered content": No, on every channel.
- "make it like 20 minutes like go in depth on everything".
- He wants the finished thing plus a plain account of what was and was not checked. Ask at most one question, only when a wrong guess is expensive.

## Limits of the tools
- This kind of session can push only to `giovcristiano/video-assets`. It cannot create repos or releases.
- sec.gov and mcdonalds.com refuse the cloud browser; do not work around it. WebFetch reads SEC filings.
- Wikimedia refuses the cloud workspace (HTTP 429). Two ways round it: Gio's Mac (`docs/tools_mac/`), or, with no Mac, the cloud browser: open the addresses `docs/tools_cloud/warm.py` writes (they make Wikimedia render each 1920 px thumbnail), then download them in the workspace with `docs/tools_cloud/dl.py`. Read authors and licences from the Commons API in the cloud browser. Used for the whole Hampton Inn film.
- ElevenLabs audio: the workspace can download a finished take straight from its `full_res_url` (worked on 25 Nov 2026). The Mac route still works when that link is refused.
- Never repeat an ElevenLabs generation call to retry. It charges again.
- Deleting on the Mac needs his permission each session. Write only inside a subfolder you made.

## On Gio's Mac (may have moved)
- `Desktop/kit 2/` (with `_nomicstube_7eleven_photos/` inside) was gone again by the evening of 24 Nov. The photos and helper scripts are on git, so nothing was lost.
- `Downloads/skill/` held an earlier copy of the upload kit and voice files; it was gone on 24 Nov. Everything in it is on git.

## Ideas Gio has already been given for later films
Casino, airline, hotel (made: the Hampton Inn film), sandwich chain (made: the Subway film), cargo ship, private jet, NFL team, Costco, gas station, movie theater.

## Films 7 to 10 (27 Nov 2026) and where films 11 to 12 stopped

Made overnight in the gas-station style (business-specific animation about every 30 s, real photos between, no stat credits, music 25.5 LU under the voice): each film has `engine/<key>_script.py`, `<key>_draw.py` (+ `_draw2.py`), `<key>.py` (+ `_b.py`), `<key>_events.py`, `<key>/vo/marks.json`, `<key>/ph/list.tsv` + `notes.tsv` + `meta.json`, `docs/research_<key>.md`, captions in `docs/`.

| Film | key | prefix | Length | Master (sha256) |
|---|---|---|---|---|
| The Economics of Owning a Movie Theater | cin | mv_ | 10:56.07 | 459d17f1a2cbcf89ccc0fb46d79429a302925ad05dba500bb5cf7029322696f7 |
| The Economics of Owning a Casino | cas | cs_ | 10:42.14 | 51579ca3702bec127474d5c7dbc8850f0d1378bc5c1b122773ed70a6e1d5dba0 |
| The Economics of Owning an Airline | air | al_ | 10:36.58 | 515fd33ef088bf78942ec4e3835d9252bf660046c507fa60a965470b09e93ecc |
| The Economics of Owning an NFL Team | nfl | nf_ | 10:04.67 | 6927a787aa85aa1e8eed3d7a9411b3fbccb232eba7199c6da3dea47ad31a4873 |

- **Masters are NOT on the masters branch yet.** GitHub refused the push: "This repository exceeded its LFS budget." They are in Gio's project folder on the Mac (`Desktop/FINALLY/nomicstube FINAL/`). Once the LFS budget is raised: copy them into a clone of `economics-of-x-masters`, `git add`, commit, push, and compare the LFS pointer's oid with the sha256 above.
- **How they were built:** scripts, timelines and review by the lead session; photos sourced by one agent per film (`ph/cs.py`, `ph/dl.py`, `ph/sheet.py`, shared 7 s rate lock); drawings and scene list by one agent per film from `docs/SCENE_BRIEF.md`; the lead reviewed contact sheets and sent fixes. Rendered with `engine/film_render.sh <key>` (30 s pieces), mixed with `film_remix.py <key>`, captions `film_srt.py <key> <key>`.
- **Engine paths are now `/tmp/nteco`**: make that a symlink to the repo on any machine (`ln -sfn <repo> /tmp/nteco`).
- **Do not work inside `~/Desktop` on Gio's Mac.** It is iCloud-managed and the disk is nearly full: files are offloaded ("dataless") and reads time out, and the disk hit 100% twice. Work in `~/nt_work/` (clone there), keep big files off the Mac.
- **Films 11 (Planet Fitness, key `gym`, prefix `gy_`) and 12 (Costco, key `cst`, prefix `co_`)**: research (`docs/research_gym.md`; the Costco research is only in the session transcript and summarised in `cst_script.py`) and scripts are written; the six gym takes are in `gym/trevor/`. Everything else stopped because the ElevenLabs account ran out of credits on 27 Nov 2026 (1,809,830 of 1,810,000 used; resets about 26 Dec 2026): the six Costco takes and all ten music beds failed. Music nodes already exist on flow `0UzxwJfjky8vUWX1VNwq` (ids in `music/gens_4films.txt`): re-run them when credits return, regenerate the Costco takes from `cst/vo/take*.txt`, then photos, scenes, render as for films 7 to 10.
- Not done for films 7 to 10: upload kits and thumbnails, `docs/sources_<key>.md` in the published form (the research files hold every source), `music/tracks.json` entries (prompts are in this session's transcript; ids in `music/nodes_4films.txt` and `gens_4films.txt`), a human listen to the mixes.
