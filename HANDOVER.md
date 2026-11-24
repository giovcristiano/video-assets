# NomicsTube: handover (written 24 Nov 2026, updated 25 Nov 2026)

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
| The Economics of Owning a McDonald's | delivered | 19:18 | `The-Economics-of-Owning-a-McDonalds_1080p.mp4` | `d88a1034369984c5133b1e83bb1c970a5b7d908735f7e8f3b9f5c6f4077182e8` |
| The Economics of Owning a Chick-fil-A | delivered | 19:44 | `The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4` | `faee6f94af6ec44e7302c414daae416fbe554a8975c7947005f6beb5f443850d` |
| The Economics of Owning a 7-Eleven | delivered | 20:19 | `The-Economics-of-Owning-a-7-Eleven_1080p.mp4` | `8d48cb4c0702b2d1399b060883084bfda7f04dc1dd492d830122a1e6fb80736a` |
| The Economics of Owning a Hampton Inn | delivered | 19:01 | `The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4` | `1708b9aaa1a755933b26e1a941c5100e3826c4ae89d18fe2b72dba77cf19aec7` |

## The 7-Eleven film: delivered on 24 Nov 2026
Finished the same evening it was paused: 20:19, 36,590 frames, on the masters branch, checked by pulling it back and comparing the checksum. Its tab is in the upload kit. Told to Gio: the 2026 franchise disclosure document was not read directly; the 52% and 50% charge rates in the worked examples are assumptions; nobody has listened to the takes end to end.

Gio has not yet reacted to any of the films. For the channel page he asked for profile picture 6 and banner 3, and the channel description (version A, with the sources line corrected to "listed under the film").

## The Hampton Inn film: delivered on 25 Nov 2026
Gio's brief: "Fully independently create the next in depth video change nothing else." Subject picked from the ideas list (hotel). 19:01, 34,242 frames, on the masters branch, checked by streaming it back from GitHub and comparing the checksum. Its tab is first in the upload kit. Made with no Mac connected: photos through the cloud browser (`docs/tools_cloud/`), voice downloaded straight from ElevenLabs. Told to Gio: the one-go narration failed, so it is six takes; the franchise document was read through summaries; Hilton's own claims (67% of nights from Honors, 95% of EBITDA from fees, a 15% premium) came through a summary of its investor presentation; the worked hotel is our assumption and Hilton's 13% our estimate, both marked on screen; nobody listened to the mix.

## What comes next
Wait for Gio's reaction or his next subject. Ideas already given to him are at the bottom of this page.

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
