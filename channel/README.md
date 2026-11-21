# Tycoon Media: channel art and channel text (21 Nov 2026)

Made for Gio while he set the channel up. **He has not picked yet**: ask which profile picture (P1-P15) and banner (B1-B15) won, then record it here and in PLAYBOOK.md.

- `profile-pictures/upload_800/`: the 15 profile pictures, 800x800 PNG, ready to upload. `TycoonMedia_profile_pictures_P1-P15.jpg`: each as a circle on dark and on white at 98, 48 and 24 px.
- `banners/upload_2560x1440/`: the 15 banners, 2560x1440 JPG (largest 1.5 MB; YouTube allows 6 MB). Sheets: computer and phone crops with the matching profile picture; the TV view (whole image).
- `description.txt` (715 characters; YouTube allows 1,000) and `keywords.txt`: sent to Gio ready to paste.
- `source/`: `art.py` (fonts, page template, renderer, guilloche), `pfp.py`, `banner.py`. They were run from `/home/claude/brand` with the fonts from npm (`npm i` with `package.json`: @fontsource Archivo, Newsreader, Bodoni Moda, Playfair Display, Cormorant Garamond, Anton, Limelight, Poiret One, IBM Plex Mono, Schibsted Grotesk) and the NASA photos from `spacex/rm/public/a/photos` (`nyc_night.jpg`, `night_bosporus.jpg`). `python3 pfp.py [n ...]` and `python3 banner.py [n ...]` re-render; `banner.py` prints FAIL for any word outside the phone area (its box test uses the em box, so a tall face like Anton can trip it while the letters are inside: look at the sheet).

Rules followed: original marks only; no faces and no company logos in the channel's own art (faces would read as endorsement, logos as affiliation); profile pictures carry one or two letters at most; banners keep every word inside the phone area (x 507-2053, y 509-932 on 2560x1440) and fill the full width of the desktop strip; no upload schedule promised; the written lines are Claude's and Gio can swap any of them. Banner N is built to sit with profile picture N.

| # | Profile picture | What it is | Banner tagline |
|---|---|---|---|
| 1 | Highlighter | the films' yellow marker sweeping a black T on paper | The real stories behind the companies that run the world. |
| 2 | Masthead | a newspaper serif T between double rules, on newsprint | Business documentaries · Researched from the record · Est. 2026 |
| 3 | Cursor | a T and the typing cursor from the chapter cards' typed question | "How did they really build it?" typed in a box; Business documentaries. One company per film. |
| 4 | T-account | the accountant's T (Dr / Cr) on ledger paper | How they built it | What it cost |
| 5 | Certificate | a share-certificate engraving (guilloche) round a Bodoni T, green on cream | Business documentaries · Est. 2026 |
| 6 | Deco | a stepped 1920s T over a brass sunburst | The stories of the companies that run the world |
| 7 | Signal | one giant black T on signal orange (thumbnail energy) | The real stories behind the world's biggest companies. |
| 8 | Old money | cream Playfair T on bank green | The companies that run the world, and the people who built them. |
| 9 | Manhattan | white T over New York at night from the ISS (NASA, public domain) | The stories behind the companies that run the world. |
| 10 | Paper card | a white paper card with a black T on the films' dark stage | Business documentaries, one company at a time. |
| 11 | Monogram | TM with the M in yellow, like the unit letter in the films' numbers (reads like the trademark sign when small) | Business documentaries. The real story behind the companies that run the world. |
| 12 | Timeline | four points on one line, the last one open | Every company starts somewhere. 1993 Nvidia, 2002 SpaceX, 2021 Anthropic, Next? |
| 13 | Title card | a cinematic Cormorant italic T | Business documentaries / Which company should be next? |
| 14 | Story arc | one line: the rise, the near miss, the comeback, ending in a yellow dot | The rise. The near miss. The comeback. |
| 15 | Horizon | white T over the night side of the Earth from the ISS (NASA, public domain) | Business documentaries. One company at a time. |

Facts used on the banners: Nvidia founded 5 April 1993, SpaceX incorporated 14 March 2002, Anthropic incorporated 26 January 2021 (each film's fact file). The description's claims (Denny's booth, three failed Falcon 1 launches, the founders leaving OpenAI) are in the films.
