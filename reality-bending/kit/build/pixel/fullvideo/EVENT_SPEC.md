# Scene event plan format (Painted Pixel, Video 1 remake)

Each scene is one painted still shown whole at 640x360 (camera never moves). You write a JSON object per scene that says what animates and when. Coordinates are in the 640x360 canvas: x 0..639 left to right, y 0..359 top to bottom. Read them off the gridded image (grid lines every 40 px, labelled).

Hard rules (from the locked look):
- Everything that moves is LIGHT (glows, orbs, wisps, sparks, rings, beams, sweeps of brightness) or the painting's OWN pixels (a round painted thing rotated, lights in the painting switching on). Never place a drawn figure/object on top. A person moving = an orb (wisp) travelling a path.
- Every scene has 2 or 3 timed events on the narrator's words (3 if the scene is over 12 s). Atmosphere alone is not enough.
- Events must be VISIBLE at full-frame size: orbs r 5-9, glows r 20-60 with amp 0.3-0.7. Rings amp 0.5-0.6 max.
- Put events where the painting has something that can plausibly do it (a lamp brightens, a window lights, water ripples, a round wheel turns, a path carries a wisp). Use the coordinates of real painted things.
- `cue` is a word or short phrase copied EXACTLY (case-insensitive is fine) from the scene's narration text; the event starts at the first word of that phrase. Use `"cue": "@start"` for something that starts when the scene starts, and `"delay"` (seconds) to offset.

```json
{
  "idx": 37,
  "atmos": {
    "stars": [[0, 0, 640, 120]],          // boxes with a dark sky / speckles to twinkle (avoid solid objects)
    "glints": [[300, 200, 640, 300]],      // boxes of water / town lights that twinkle fast (optional)
    "lamps": [[220, 140, 14, [255,190,100]]] // painted light sources that softly breathe: x, y, r, colour
  },
  "events": [ {"cue": "...", "type": "...", ...params} ]
}
```

## Event types

| type | params | what it does |
|---|---|---|
| `glow` | x, y, r, col, amp, dur (s, default to scene end), mode: "on" (fade in and stay), "flare" (rise and fall over dur), "pulse" (beats at 2 Hz for dur), "off" (an existing light dims) | a soft light at a painted lamp, window, screen, fire |
| `orbpath` | pts [[x,y],...] (3-7 points along a painted path), col, r, dur (travel time 1.5-4), loop (bool, default false) | a wisp of light travelling a path; loop=true sends a stream of 4 orbs repeatedly |
| `rings` | x, y, col, rmax (100-330), squash (1 = circles, 2.6 = flat on water/floor), amp (0.5-0.6), dur | dithered rings spreading out from a point (signal, ripple, pulse) |
| `sweep` | box [x0,y0,x1,y1], col, dir ("lr","rl","tb","bt"), dur (1-2.5) | a band of brightness passes over the painted pixels in the box |
| `rotate` | x, y, r, speed (rad/s, + or -) | rotates a ROUND painted region (wheel, gear, dial, reel, clock face, orrery) from the cue on. Only if that region is actually round in the painting and r is its true radius |
| `sparks` | box [x0,y0,x1,y1], col, n (10-50), dir ("down","up","drift"), dur | dust, sparks, embers, falling petals, rising motes |
| `snow` | box, n, wind (0-2), dur | falling snow or rain streaks |
| `lights` | box, col, dur (time to light all, 1-4) | the bright specks (windows, candles, town lights) inside the box switch on one by one and glow |
| `beam` | from [x,y], to [x,y], col, width (6-20), amp, dur | a column / shaft of light grows from one point to another |
| `shoot` | x, y, dx, dy (unit direction, e.g. -0.9, 0.45) | one shooting star (sky only) |
| `flicker` | box, dur | bright painted pixels in the box flicker like a screen or fire |
| `bubble` | x, y, x2, y2, col, dur | a tiny message bubble with three dots appears at x,y and flies to x2,y2 (ONLY where a phone/screen is painted) |

Colours: warm amber [255,200,110], gold [255,215,140], white-gold [255,235,190], cyan [140,230,255], teal [140,255,230], violet [190,150,255], cold blue [150,190,255], rose [255,150,170].
