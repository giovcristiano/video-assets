# Thumbnails, round 4: Magnates style (21 Nov 2026, 23:00)

Gio rejected all 60 earlier thumbnails and a from-scratch 3D render ("looks like roblox"). He asked for the
Magnates Media look (his reference: "J.P. Morgan: The Man Who Owned America" — one big face, a symbolic
background, light behind the head) built only from real material.

- Logos: the official files Gio sent (`logos_from_gio/original_*`), turned into clean 4x transparent PNGs by
  `src/logos_from_gio.py` (colour unmixing + edge re-sharpening; nothing redrawn).
- People: the real photos already in the repo pack (Jensen at Stanford, Apr 2026, Commons; Dario, TechCrunch,
  Commons; Musk 2014, supplied by the channel), cut out with `cutout.py`, then `src/hdr.py`: detail, local
  contrast and colour only — features, expression and eye colour are never changed.
- Backgrounds: real photos (NASA Earth limb, Mars mosaic, Falcon 1 Flight 4 launch; the Pentagon and the Nasdaq
  MarketSite from Commons) plus generated overlays only (`src/fx.py`: grunge texture, light rays).
- Build: `python3 src/magnates.py [ids]` writes jobs for `src/batch.js` + `src/compose.html` (Playwright, no server;
  files are served from an allowlist), 3840x2160 PNG -> JPG q92 in `out/`.
- Text on them, checked against the films: $5 TRILLION (first company at $5T, 29 Oct 2025); HE'S OUT (resigned,
  12 Nov 2026); ONE LAST ROCKET (Flight 4); 1,000,000 ON MARS (the S-1 award condition); BLACKLISTED (supply chain
  risk designation); $81 BILLION IN ONE NIGHT (980M shares at $83 on 18 Nov 2026).
