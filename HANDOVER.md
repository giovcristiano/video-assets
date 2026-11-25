# NomicsTube: handover (written 24 Nov 2026, updated 25 Nov 2026, new sound)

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
| The Economics of Owning a McDonald's | delivered, new sound 25 Nov | 19:18 | `The-Economics-of-Owning-a-McDonalds_1080p.mp4` | `95a6a24a53aa480984d8254a6bc96a9503d7fe049fd6400b710ff3434178a462` |
| The Economics of Owning a Chick-fil-A | delivered, old sound (new sound waiting on 4 tracks) | 19:44 | `The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4` | `faee6f94af6ec44e7302c414daae416fbe554a8975c7947005f6beb5f443850d` |
| The Economics of Owning a 7-Eleven | delivered, old sound (new sound waiting on 4 tracks) | 20:19 | `The-Economics-of-Owning-a-7-Eleven_1080p.mp4` | `8d48cb4c0702b2d1399b060883084bfda7f04dc1dd492d830122a1e6fb80736a` |
| The Economics of Owning a Hampton Inn | delivered, new sound 25 Nov | 19:01 | `The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4` | `473506674d666901a70eb5255367cc3d8bd323c6ae6bc1d4e41a519f87490caa` |

## The 7-Eleven film: delivered on 24 Nov 2026
Finished the same evening it was paused: 20:19, 36,590 frames, on the masters branch, checked by pulling it back and comparing the checksum. Its tab is in the upload kit. Told to Gio: the 2026 franchise disclosure document was not read directly; the 52% and 50% charge rates in the worked examples are assumptions; nobody has listened to the takes end to end.

Gio has not yet reacted to any of the films. For the channel page he asked for profile picture 6 and banner 3, and the channel description (version A, with the sources line corrected to "listed under the film").

## The Hampton Inn film: delivered on 25 Nov 2026
Gio's brief: "Fully independently create the next in depth video change nothing else." Subject picked from the ideas list (hotel). 19:01, 34,242 frames, on the masters branch, checked by streaming it back from GitHub and comparing the checksum. Its tab is first in the upload kit. Made with no Mac connected: photos through the cloud browser (`docs/tools_cloud/`), voice downloaded straight from ElevenLabs. Told to Gio: the one-go narration failed, so it is six takes; the franchise document was read through summaries; Hilton's own claims (67% of nights from Honors, 95% of EBITDA from fees, a 15% premium) came through a summary of its investor presentation; the worked hotel is our assumption and Hilton's 13% our estimate, both marked on screen; nobody listened to the mix.

## New sound (25 Nov 2026)
Gio found the old soundtrack (synth piano bed and piano-note effects) "SHOCKING". All four films get original ElevenLabs music (seven tracks per film), soft real-sound effects, the bed 16 LU under the voice, master -16 LUFS. The picture does not change: the new mix goes on with `-c:v copy` and the video stream's md5 must match the old master. How it works, levels, ids and state: the first section of `NOTES.md`, code `engine/nt_remix.py` and `engine/film_remix.py`, tracks `music/`.

## What comes next
1. Chick-fil-A and 7-Eleven: 8 of their tracks failed at ElevenLabs (C2 C3 C5 C7 S1 S2 S4 S5, flow `fSOTasVPcDeEc7GpybM2`). Re-run them only with Gio's OK, four at a time, `generations_count: 1`. Then `film_remix.py cfa` and `sev`, mux, check, push, update `docs/master_facts/`, rebuild the kit (`kit5.py`), republish the artifact.
2. Gio will send real Tycoon Media videos as the reference for sound and animation. Watch both when they arrive.
3. Next films: "add even more real photos and even more animations specific to [the business] and less just numbers numbers". Check each new film on its own; he does not want the earlier films compared every time.
Ideas already given to him are at the bottom of this page.

## Gio's standing rules (his words where quoted)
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
Casino, airline, hotel (made: the Hampton Inn film), cargo ship, private jet, NFL team, Costco, gas station, movie theater.
