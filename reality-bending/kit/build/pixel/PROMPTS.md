# Painted Pixel: prompt formula and the approved prompts

Model: ElevenLabs `gpt-image-2.5-sunburst`, `generations_count: 1`, all calls on one flow. Output is 1280x720 PNG, about 190.4 credits a still.

## Formula (fixed parts word for word; only Scene, Composition and Light change)

```
Painted 16-bit pixel art scene, detailed hand-placed pixels, rich dithered shading, limited deep night palette of indigo, violet and teal with warm amber light, in the style of a classic 1990s adventure game background. Scene: <what is there, concrete nouns, one clear subject, a small lone figure seen from behind when a person is needed>. Composition: wide 16:9, <where the subject sits, where the empty space is>. Light: dark overall, <the one or two light sources>. No text, no letters, no logos, no watermark, no border, no UI, no blur, no photorealism.
```

For a daytime or dawn scene, swap the palette clause for: `limited palette of indigo and violet turning to warm amber and rose` and the light clause for `mostly dark with a soft warm sunrise glow, nothing harsh`.

Rules that worked:
- Ask for things that can be animated with light later: lamps, windows, a screen, a beam, rails that glow, water, a starry sky, smoke, reels, a radio dial.
- Ask for round or symmetric machines when they should turn (the projector reels turned cleanly because they are round).
- Add `no numbers` when a clock or a phone is in the scene.
- Look at every still at 640x360 before using it. Throw away any still with lettering, a second moon, or a figure facing the camera.

## The eight approved stills (26 Nov 2026, flow pJ84y5QNRvryXQ3YNu3U)

| File | Scene clause | Composition clause | Light clause |
|---|---|---|---|
| library | an impossibly vast library floating in outer space, endless tall bookshelves receding in perfect perspective toward a glowing vanishing point, thousands of softly glowing book spines in many colours, a starry galaxy visible through the open ceiling, a tiny lone figure in a coat standing in the central aisle seen from behind | symmetrical one-point perspective, calm empty space in the lower left | gentle warm lamps on the shelves, stars above |
| fork | a lone small figure seen from behind standing where a stone path splits in two under a huge starry sky; the left path leads to a tall city of lit office towers, the right path leads to a small quiet cottage with one lit window by a lake; the two paths glow faintly | the fork exactly in the centre, figure small at the bottom centre | deep blue night, warm amber windows, Milky Way above |
| bedroom | a cosy dark bedroom at two in the morning, a person lying in bed under a blanket seen from the side holding a phone whose screen casts a soft cyan glow on their face and the pillow, a large window showing a crescent moon and stars over sleeping rooftops, a small bedside table with a plain analogue clock | bed on the left, window on the right | very dark room, the phone glow and moonlight are the only light (plus `no numbers`) |
| web | deep space filled with an immense glowing web of countless fine luminous threads branching and crossing like a cosmic neural network, small bright nodes where threads meet, a purple and teal nebula behind it, a tiny astronaut silhouette floating in the foreground looking at it | the web fills the frame and recedes into the distance, astronaut small at lower left | threads softly glowing cyan and gold |
| cinema | an old empty cinema at night, a vintage film projector with two large reels in the foreground on the right, a bright cone of dusty light crossing the dark hall to a glowing blank white screen on the left, rows of empty red seats, the roof open to a starry sky | projector lower right, light beam running diagonally to the screen at upper left | the beam and the screen are the brightest things |
| tracks | five parallel railway tracks running straight across a dark flat plain toward a distant horizon under an enormous starry sky with a nebula, each track with softly glowing rails in a different colour (cyan, blue, violet, gold, rose), seen from a low viewpoint between the tracks, no trains | strong one-point perspective, horizon at the upper third, the five tracks fanning out toward the viewer | the rails glow gently, stars above |
| radio | a lone figure sitting on a grassy hilltop at night beside a small old radio with a tall thin antenna, seen from behind, looking up at a vast starry sky with the Milky Way; a tall radio mast with a single small red light stands on a far hill | figure and radio at lower left, huge open sky filling the upper two thirds | soft amber glow from the radio dial, stars above |
| dawn | first light of dawn over a quiet valley, a single golden railway track running from the foreground to a small cosy house with lit windows and a smoking chimney beside a tree, the sun just touching the horizon, the last stars still visible in the upper sky, mist in the valley | track leading from bottom centre to the house at centre right, sun low on the horizon at the left | (dawn variant) |

## Video 1 remake test stills (26 Nov 2026, flow p4gjSxltjTI3ppKbY8UR)

Eleven stills for Video 1 from 0:00 to 3:10, all on the fixed formula. Files `v1lake`, `v1river`, `v1writer`, `v1clock`, `v1wave`, `v1meadow`, `v1orrery`, `v1horizon`, `v1station`, `v1bridge`, `v1pedestal` (in the remake folder's `px/`). Scenes: a figure on a jetty facing a lit island cottage; a lantern rowing boat drifting to a town; a snowy Russian attic study; a brass clockwork hall with three gears and a pendulum; a surfer on a glowing night wave; a firefly meadow with a light out of reach and a railway switch; an observatory orrery; a path of starlight on a night ocean (fills the old title and chapter-card slot, no text); a night station with a footbridge and a waiting train; a bridge of light over a snowy chasm; a marble hall with a pedestal, a mirror and a chandelier (fills the chapter 2 card slot).
