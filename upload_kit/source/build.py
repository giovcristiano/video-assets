"""data.json (from content.py) + template.html -> upload_kit/site/index.html. Run from the engine folder after content.py.
Channel-level text (description, keywords, banners, posting order, where each file is) lives here."""
import json, os, sys
sys.path.insert(0, 'upload_kit/source')
import content as C

d = json.load(open('upload_kit/data.json'))
d['credits'] = C.CREDITS
d['channel_desc'] = ("Sit down, friend. You can rest now.\n\n"
 "earnd is a quiet place to slow down. Every video is one cosy pixel art scene: rain on the window, a fire in the hearth, snow outside, and something warm waiting under the lamp. The chef sets a gentle timer, checks in now and then, and when it runs out, the food is yours.\n\n"
 "No talking, no jump cuts, nothing that pulls you out of it. Just soft original music, quiet sounds and a place to sit for an hour, or seven.\n\n"
 "Good for resting, reading, unwinding after a long day, falling asleep, or just having something calm on.\n\n"
 "All the music is original, composed and made for earnd.\n\n"
 "Pull up a seat. Subscribe, and the chef will save you one.")
d['channel_desc_short'] = ("Sit down, friend. You can rest now. Cosy pixel art scenes, soft original music and something warm waiting at the end.")
d['keywords'] = "earnd, cozy ambience, relaxing ambience, rain sounds, sleep music, calm music, relaxing music, fireplace sounds, pixel art, cozy, rest, unwind, rain sounds for sleeping"
import branding as BR
d["banners"] = [[f"{n}.jpg", f"{n.split('_', 1)[1].title()}: {tag.replace(chr(10), ' ')}"] for n, scene, tag in BR.BANNERS]
d['profiles'] = [[n, (scene or 'lamp glow').title()] for n, scene, box, glow in BR.PROFILES]
d['plan'] = [  # n, video, publish (Melbourne), why
 ["1", "Burger by the window", "Wed 25 Nov, 8:00 am", "The whole idea in one picture: work, then the burger. Strongest thumbnail."],
 ["2", "Ramen in the alley", "Fri 27 Nov, 8:00 am", "Rain again, different food and place. Its card points to the dinner once that is live."],
 ["3", "Hot chocolate in the cabin", "Sun 29 Nov, 8:00 am", "First one without rain: fire and snow. It is winter for most of the audience."],
 ["4", "Three-course dinner", "Tue 1 Dec, 8:00 am", "The 3 hour one. By now three shorter videos can sit next to it in suggestions."],
 ["5", "Pizza from the oven", "Thu 3 Dec, 8:00 am", "Fire only, no rain. Its card points back to the burger."],
 ["6", "The chef at his cart", "Sat 5 Dec, 8:00 am", "The only one where you see the chef cooking. Good one to end the first run on."],
 ["7", "Apple pie on the windowsill", "Mon 7 Dec, 8:00 am", "First summer scene and first one with guitar. A change of season after a run of winter nights."],
 ["8", "The night train (3 hours)", "Wed 9 Dec, 8:00 am", "Second long session, two weeks after the dinner. Tea breaks every hour."],
 ["9", "Christmas Eve by the tree", "Fri 11 Dec, 8:00 am", "Two weeks before Christmas, when people search for Christmas study music. Snow and tree lights, music box."],
 ["10", "Campfire under the stars (5 hours)", "Sun 13 Dec, 8:00 am", "Weekend upload for the longest sitters. Fire, no rain."],
 ["11", "The library at night (7 hours)", "Tue 15 Dec, 8:00 am", "The longest one. Exam season in many countries, when a 7 hour session is most useful."],
 ["12", "Fish and chips on the pier", "Thu 17 Dec, 8:00 am", "A short one after two long ones. Soft rain and late-night keys."],
 ["13", "Dumplings on the rooftop (2 hours)", "Sat 19 Dec, 8:00 am", "The first 2 hour session: the length between the hours and the long ones. City at night, lo-fi."],
 ["14", "Pancakes at sunrise (3 hours)", "Mon 21 Dec, 8:00 am", "The first morning scene, posted at breakfast time. Holiday-week study."],
 ["15", "Cinnamon donuts at the cider farm", "Wed 23 Dec, 8:00 am", "A cosy short one for the holidays, and the first video with the new flute and guitar music."],
 ["16", "The tea house in spring (4 hours)", "Sun 27 Dec, 8:00 am", "A fresh season for the new year push. Weekend upload for a long sit."],
]
# where each finished file is (shown on the Upload step)
GIT = "https://github.com/giovcristiano/video-assets/raw/refs/heads/earnd-masters/"
NOTE = {k: "Download from GitHub (log in first): " + GIT + d['videos'][k]['file'] + " . This is the clean-sound version (25 Nov 2026: the music's echo no longer leaves a hiss). Any copy sent in the chat before 25 Nov 7 am has the old sound: don't upload it." for k in d['order']}
for k in ('rooftop', 'pancakes', 'teahouse'): NOTE[k] = "Download from GitHub (log in first): " + GIT + d['videos'][k]['file'] + " . Made with the clean sound from the start."
for k in ('burger', 'cart', 'cocoa', 'ramen', 'pizza'): NOTE[k] = "Download from GitHub (log in first): " + GIT + d['videos'][k]['file'] + " . This is the final sound (25 Nov 2026, evening): soft chords and a gentle centred bass, as in the 10 minute pizza test. Every earlier copy of this video (v5 or older, or anything sent in the chat before 25 Nov 5 pm) has the harsh chords: don't upload it."
NOTE.update(json.load(open('upload_kit/file_notes.json')) if os.path.exists('upload_kit/file_notes.json') else {})
for k in d['order']: d['videos'][k]['file_note'] = NOTE[k]
assert len(d['channel_desc']) <= 1000 and len(d['keywords']) <= 500, (len(d['channel_desc']), len(d['keywords']))
js = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
html = open('upload_kit/source/template.html').read().replace('__DATA__', js)
open('upload_kit/site/index.html', 'w').write(html)
print('index.html', len(html), 'bytes; channel description', len(d['channel_desc']), 'chars')
