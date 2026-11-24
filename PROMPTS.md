# earnd: the exact image prompts

Model: ElevenLabs `creative_generate_image`, model `gpt-image-2.5-sunburst`, quality high, aspect 16:9, resolution 1K (1280x720). One image per call (about 190 credits). Reference edits cost about 433 credits.

Every scene prompt = STYLE + scene + COMPOSITION + LIGHT + NEGATIVE.

STYLE (always first, word for word):
> Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game.

COMPOSITION rule (always): the reward sits in the right half of the frame; the left third is dark, quiet and uncluttered (window, alley or wall). That left third is where the chef and his dialogue box slide in, and the top-right corner must stay calm enough for the timer.

LIGHT (always): `Dramatic warm light against cool blue night, cosy and still. Wide 16:9 composition.`

NEGATIVE (always last): `No text, no letters, no logos, no watermark, no people.` Add `no characters or kanji` for Asian settings and `no signs with writing` for streets.

## 1. Burger by the window (ai/burger.jpg)
Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game. Night-time interior of a small empty diner. Close view of a wooden counter beside a large window; rain runs down the glass and blurred city lights glow blue and teal outside. On the right half of the frame, on the counter, sits one big cheeseburger with lettuce, tomato and melted cheese on a white plate, next to a red paper carton of fries, softly steaming, lit from directly above by a single warm amber pendant lamp. The left third of the frame is the dark rainy window, quiet and uncluttered. Dramatic warm light against cool blue night, cosy and still. Wide 16:9 composition. No text, no letters, no logos, no watermark, no people.

## 2. The chef at his cart (ai/cart.jpg)
Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game. A rainy night street corner. A small wooden burger cart with a striped awning and a hanging oil lantern glowing amber. A stout friendly chef in a white double-breasted jacket and tall white chef hat, with a brown moustache, stands behind the flat grill flipping a burger patty; flames and embers light his face and apron. Wet cobblestones reflect the lantern light. Dark blue buildings and trees behind, rain falling. The chef and cart fill the right two-thirds of the frame; the left third is dark, quiet, rainy street with nothing in it. Dramatic warm light against cool blue night, cosy and still. Wide 16:9 composition. No text, no letters, no signs with writing, no logos, no watermark.

## 3. Hot chocolate in the cabin (ai/cocoa.jpg)
Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game. Inside a log cabin at night in winter. Close view of a wooden table beside a frosted window; snow falls outside on dark pine trees under a deep blue moonlit sky. On the right half of the frame, a large ceramic mug of hot chocolate topped with marshmallows, steam rising, beside a lit candle and a folded knitted blanket; a stone fireplace glows orange in the background on the far right. The left third of the frame is the dark snowy window, quiet and uncluttered. Dramatic warm firelight against cool blue night, cosy and still. Wide 16:9 composition. No text, no letters, no logos, no watermark, no people.

## 4. Ramen in the alley (ai/ramen.jpg)
Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game. A tiny street ramen stall at night in the rain. Close view of the worn wooden counter: one large bowl of ramen with noodles, a soft-boiled egg, pork slices and green onions, steam rising, chopsticks resting across the bowl. Plain red paper lanterns with no writing hang overhead glowing warm. Behind the counter, a dark wet alley with blurred teal and purple lights and falling rain. The bowl sits in the right half of the frame; the left third is dark, rainy alley, quiet and uncluttered. Dramatic warm lantern light against cool blue night, cosy and still. Wide 16:9 composition. No text, no letters, no characters or kanji, no logos, no watermark, no people.

## 5. Pizza from the oven (ai/pizza.jpg)
Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game. A dark rustic kitchen at night. A brick wood-fired oven with a glowing orange fire inside fills the right half of the frame; on a wooden peel at the oven's mouth rests a whole margherita pizza with bubbling cheese and basil leaves. A few embers float in the air. On the left third, a dark stone wall with a small window showing a rainy deep-blue night, and a shelf of jars in shadow, quiet and uncluttered. Dramatic warm firelight against cool blue night, cosy and still. Wide 16:9 composition. No text, no letters, no logos, no watermark, no people.

## The chef portrait (ai/chef.jpg), made once, reused in every video
Pixel art character portrait bust for a retro RPG dialogue box, large chunky pixels, clean dark outline, limited palette. A friendly stout diner chef: tall white chef hat (toque), brown moustache, rosy cheeks, eyes closed in a warm contented smile, white double-breasted chef jacket with a red neckerchief. Head and shoulders only, centred, facing the viewer, filling most of the frame height. Background: one flat solid pure green colour (#00FF00) with no gradient, no shadow and nothing else in it. No text, no letters, no frame, no watermark.

## 6. Three-course dinner (ai/c1.jpg, c2.jpg, c3.jpg): one table, three plates
c1 is a normal generation. c2 and c3 are reference edits of c1 so the table, window, lamp and candle stay identical: `creative_add_flow_asset_node(generation_id=<c1 generation>)`, then `creative_generate_image(flow_id=..., connect_from=[asset node], prompt=...)` in the shape `Change: ... Preserve exactly: ... Constraints: ...`.

c1 (starter):
Detailed 16-bit pixel art illustration, visible chunky pixels, painterly shading with a limited palette, like a scene from a retro adventure game. Night-time interior of a small cosy restaurant. Close view of a dark wooden table for one beside a large window; rain runs down the glass and blurred city lights glow blue and teal outside. On the right half of the frame, on the table, sits a wide bowl of tomato soup with a swirl of cream and a basil leaf, softly steaming, on a white plate with two slices of crusty bread beside it; next to it a lit candle in a small glass holder and a folded linen napkin with a spoon. Lit from directly above by a single warm amber pendant lamp. The left third of the frame is the dark rainy window, quiet and uncluttered. Dramatic warm light against cool blue night, cosy and still. Wide 16:9 composition. No text, no letters, no logos, no watermark, no people.

c2 (main, edit of c1):
Change: replace the bowl of tomato soup and the bread with a main course on the same white plate: a grilled steak with a pat of melting herb butter and a pile of golden fries with a sprig of rosemary, softly steaming. Replace the spoon on the napkin with a knife and fork. Preserve exactly: the same table, the same rainy window and city view, the pendant lamp, the candle in its glass, the chair, the background, the framing, the lighting and the 16-bit pixel art style with chunky pixels. Constraints: no extra objects, no text, no letters, no logos, no watermark, no people.

c3 first pass (dessert, edit of c1; Gio rejected the cake as too big and wanted blueberry cheesecake):
Change: replace the bowl of tomato soup and the bread with dessert on a smaller white plate: a tall slice of chocolate layer cake with glossy icing and one raspberry on top, and beside it a white cup of coffee on a saucer, softly steaming. Replace the spoon on the napkin with a small dessert fork. The candle has burned a little lower. Preserve exactly: the same table, the same rainy window and city view, the pendant lamp, the candle glass, the chair, the background, the framing, the lighting and the 16-bit pixel art style with chunky pixels. Constraints: no extra objects, no text, no letters, no logos, no watermark, no people.

c3 final (edit of the first-pass dessert):
Change: replace the tall chocolate cake slice with a noticeably smaller, lower slice of blueberry cheesecake on the same small white plate: a pale cream cheesecake wedge with a thin biscuit base, a glossy deep-purple blueberry topping and a few whole blueberries on top and beside it. The slice is about half the height of the old cake, clearly smaller than the coffee cup. Remove the raspberry. Preserve exactly: the cup of coffee on its saucer with its steam, the napkin and fork, the candle in its glass, the table, the rainy window and city view, the pendant lamp, the chair, the background, the framing, the lighting and the 16-bit pixel art style with chunky pixels. Constraints: no extra objects, no text, no letters, no logos, no watermark, no people.

## Flows on Gio's ElevenLabs account
- "earnd - simple scenes": flow 64A5G9zNeP3GwpDfTOZm (five scenes + chef)
- three-course table: flow 0dUA4CO76YvRqIWdpSK5 (c1 generation FNQJSobe0lwBnHIgOI8o, first dessert NMezsQfFf2gpyJswYXlG)
