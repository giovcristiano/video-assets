"""earnd upload kit: every YouTube Studio field for every video.
Run from the engine folder:   python3 upload_kit/source/content.py   (then build.py)
It reads the real timelines and the chef's lines from the engine, so chapters and captions always match the files.
Writes upload_kit/data.json, upload_kit/site/captions/*.srt and upload_kit/text/*.txt, and stops on any rule it breaks.

TO ADD A VIDEO: add its entry to V and ORDER below. Nothing else in this file changes.
"""
import json, os, re, sys
sys.path.insert(0, os.getcwd())
import hourly as HH
import courses3h as C3

OUT = 'upload_kit'
AS_OF = 'November 2026'

# ---------------------------------------------------------------- shared text (same on every video)
HOW = lambda reward: ("HOW IT WORKS\n"
                      "1. Start the timer.\n"
                      "2. Finish your work or study.\n"
                      f"3. Grab yourself {reward}.\n"
                      "4. Like and subscribe to earnd :)")

USE = ("GOOD FOR\n"
       "Studying, homework, revision, reading, writing, coding, deep work, or one more hour before you eat.")

ABOUT = ("ABOUT EARND:\n"
         "Finish your work. Then it's yours. Every earnd video is a timer with a reward at the end, set by the chef. "
         "No talking, no jump cuts, nothing that pulls you out of your work. Subscribe and he'll save you a seat.")

CREDITS = ("CREDITS AND DISCLAIMER\n"
           "Music: original, composed and synthesised in code for earnd. No music library, no samples, no third-party recordings.\n"
           "Rain, fire and typing sounds: synthesised for earnd.")

BASE_TAGS = ["study timer", "study with me", "focus timer", "countdown timer", "deep work", "study music", "pixel art", "cosy ambience", "work with me", "homework timer", "earnd"]

V = {}

V['burger'] = dict(
    kind='hour', key='burger', n='1', tab='Burger', name='Burger by the window',
    file='earnd-1-burger-by-the-window-v9.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Study With Me 🍔 Deep Work Focus Timer | Rain Sounds, Cozy Music | Earn Your Burger', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Rain and Cosy Music | Pixel Art Diner', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🍔 | Rainy Diner', 'Second keyword title, to test against A.')],
    spares=["POV: the chef won't serve you until your homework is done", '1 hour of work = 1 burger. Deal? 🍔'],
    hook="Sit down, friend. You've got work to do.\nFinish it, and this burger is yours.",
    covers=("One hour, one scene: rain running down the diner window, a cheeseburger and fries under the lamp, and soft original music that stays out of your way. "
            "The chef sets a 60 minute timer, checks in at halfway, and tells you when it's yours."),
    reward='a burger and fries', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #pixelart',
    tags=["1 hour study timer", "1 hour timer", "rain sounds for studying", "rainy diner ambience", "burger", "chill music"],
    question="What are you working on this hour, friend? Tell me below, then come back and tell me you finished. I'll save you a seat.",
    card=('Another hour, friend? →', 'ramen'),
)

V['cart'] = dict(
    kind='hour', key='cart', n='2', tab='Chef at his cart', name='The chef at his cart',
    file='earnd-2-the-chef-at-his-cart-v9.mp4', thumb_pick='timer',
    titles=[('A', '1 Hour Study With Me 🍔 Deep Work Focus Timer | Rain and Crackling Grill | Earn Your Burger', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Rain and a Crackling Grill | Pixel Art Street Cart', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🍔 | Rainy Street Cart', 'Second keyword title, to test against A.')],
    spares=['POV: a street chef cooks your dinner while you study in the rain', '1 hour study timer, but a chef is grilling your burger'],
    hook="Evening, friend. Got work to do?\nGet it done. I'll fire up the grill.",
    covers=("One hour at the chef's cart on a rainy street corner: rain on the awning, the grill crackling under the lantern, and soft original music. "
            "He sets a 60 minute timer, checks in at halfway, and has your burger ready when the time is up."),
    reward='a burger off the grill', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #pixelart',
    tags=["1 hour study timer", "1 hour timer", "rain sounds for studying", "rain on awning", "street food ambience", "burger", "chill music"],
    question="What's on your list tonight, friend? Write it below. I'll have the grill hot when you're done.",
    card=('Too cold out? Come inside →', 'cocoa'),
)

V['cocoa'] = dict(
    kind='hour', key='cocoa', n='3', tab='Hot chocolate', name='Hot chocolate in the cabin',
    file='earnd-3-hot-chocolate-in-the-cabin-v9.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Study With Me ☕ Deep Work Focus Timer | Fireplace, Snow, Cozy Music | Earn Your Cocoa', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Fireplace and Snow | Cosy Pixel Art Cabin', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work ☕ | Snowy Cabin Fireplace', 'Second keyword title, to test against A.')],
    spares=['POV: snowed in at a cabin with one hour of work left', '1 hour of work = 1 hot chocolate ☕'],
    hook="Cold out there. Stay a while.\nDo your work. This cocoa will be waiting.",
    covers=("One hour in a log cabin: snow falling past the window, a fire in the stone hearth, a candle, and a mug of hot chocolate with marshmallows. No rain in this one, just the fire and soft original music. "
            "The chef sets a 60 minute timer, checks in at halfway, and tells you when it's yours."),
    reward='a hot chocolate', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #cosy',
    tags=["1 hour study timer", "1 hour timer", "fireplace sounds for studying", "cosy cabin ambience", "snow ambience", "hot chocolate", "winter study", "chill music"],
    question="What are you finishing by the fire today, friend? Tell me below. The cocoa stays warm until you're done.",
    card=('Hungry now? Pizza is next →', 'pizza'),
)

V['ramen'] = dict(
    kind='hour', key='ramen', n='4', tab='Ramen', name='Ramen in the alley',
    file='earnd-4-ramen-in-the-alley-v9.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Study With Me 🍜 Deep Work Focus Timer | Rain Sounds, Calm Music | Earn Your Ramen', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Rain and Chill Music | Pixel Art Ramen Stall', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🍜 | Rainy Ramen Stall', 'Second keyword title, to test against A.')],
    spares=['POV: a rainy ramen stall and one hour of homework left', '1 hour of focus = 1 bowl of ramen 🍜'],
    hook="Long day? Sit. Do your work.\nFinish it, and this bowl is yours.",
    covers=("One hour at a tiny ramen stall: rain in the alley, red lanterns overhead, and a steaming bowl on the counter. Soft original music, nothing else. "
            "The chef sets a 60 minute timer, checks in at halfway, and tells you when it's yours."),
    reward='a bowl of ramen', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #pixelart',
    tags=["1 hour study timer", "1 hour timer", "rain sounds for studying", "ramen", "rainy alley ambience", "night study", "chill music"],
    question="Long day, friend? What's the one thing you're finishing this hour? Tell me below.",
    card=('Still working? Three courses →', 'dinner'),
)

V['pizza'] = dict(
    kind='hour', key='pizza', n='5', tab='Pizza', name='Pizza from the oven',
    file='earnd-5-pizza-from-the-oven-v9.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Study With Me 🍕 Deep Work Focus Timer | Crackling Fire, Cozy Music | Earn Your Pizza', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Crackling Fire | Pixel Art Pizza Oven', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🍕 | Wood Fired Oven', 'Second keyword title, to test against A.')],
    spares=["POV: you can't eat until your work is done", '1 hour of work = 1 whole pizza 🍕'],
    hook="It's nearly done, friend. Are you?\nFinish your work, and it's all yours.",
    covers=("One hour in front of a wood-fired oven: the fire roaring low, embers drifting, and a margherita on the peel. No rain in this one, just the fire and soft original music. "
            "The chef sets a 60 minute timer, checks in at halfway, and pulls the pizza when the time is up."),
    reward='a whole pizza', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #pixelart',
    tags=["1 hour study timer", "1 hour timer", "fireplace sounds for studying", "crackling fire", "pizza oven", "pizza", "chill music"],
    question="What will you have finished when this pizza comes out, friend? Tell me below.",
    card=('Another hour, friend? →', 'burger'),
)

V['dinner'] = dict(
    kind='dinner', key='dinner', n='6', tab='Three-course dinner', name='Three-course dinner',
    file='earnd-three-course-dinner-v7.mp4', thumb_pick='courses',
    titles=[('A', '3 Hour Study With Me 🍽️ Pomodoro 50/10 Deep Work | Rain Sounds | Earn a 3 Course Dinner', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '3 Hour Study Timer with Breaks (50/10 Pomodoro) | Rainy Restaurant, Cosy Music', 'Search title: the words people type.'),
            ('C', '3 Hour Focus Timer for Studying and Deep Work 🍽️ | Rainy Restaurant | Pomodoro 50/10', 'Second keyword title, to test against A.')],
    spares=['Work 50 minutes, eat a course. Three times.', 'POV: a 3 course dinner you have to study for'],
    hook="Three hours, friend. Three courses.\nFinish each hour, and the next plate is yours.",
    covers=("Three hours at one table by a rainy window. Each hour is 50 minutes of work and a 10 minute break, and each break brings a course: tomato soup, then steak and fries, then blueberry cheesecake and coffee. "
            "The music changes with every course: a quiet felt piano for the starter, a soft trio for the main, a music box for dessert."),
    reward='soup, steak and fries, then blueberry cheesecake', chapters=None,
    hashtags='#studywithme #pomodoro #pixelart',
    tags=["3 hour study timer", "3 hour timer", "pomodoro timer", "50 10 pomodoro", "study with breaks", "long study session", "rain sounds for studying", "rainy restaurant ambience", "piano study music"],
    question="Three hours is a long sitting, friend. What are the three things you're finishing, one per course? Tell me below.",
    card=('Just one hour today? →', 'burger'),
)


V['pie'] = dict(
    kind='hour', key='pie', n='7', tab='Apple pie', name='Apple pie on the windowsill',
    file='earnd-7-apple-pie-on-the-windowsill-v5.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Study With Me 🥧 Deep Work Focus Timer | Calm Guitar Music | Earn Your Apple Pie', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Cosy Guitar Music | Summer Evening Farmhouse Pixel Art', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🥧 | Summer Farmhouse', 'Second keyword title, to test against A.')],
    spares=['POV: summer evening, fireflies, and one hour of work left', '1 hour of work = 1 apple pie 🥧'],
    hook="Evening, friend. The pie's still hot.\nDo your work while it cools.",
    covers=("One hour in a farmhouse kitchen on a summer evening: the window open to the fields, fireflies blinking in the dusk, and a lattice apple pie cooling under the oil lamp. No rain in this one, just soft original guitar. "
            "The chef sets a 60 minute timer, checks in at halfway, and tells you when it's yours."),
    reward='a slice of apple pie', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #pixelart',
    tags=["1 hour study timer", "1 hour timer", "guitar study music", "summer evening ambience", "fireflies", "apple pie", "cozy farmhouse", "chill music"],
    question="What are you finishing before the pie cools, friend? Tell me below.",
    card=('Another hour, friend? →', 'harbour'),
)

V['harbour'] = dict(
    kind='hour', key='harbour', n='8', tab='Fish and chips', name='Fish and chips on the pier',
    file='earnd-8-fish-and-chips-on-the-pier-v5.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Study With Me 🐟 Deep Work Focus Timer | Soft Rain, Calm Music | Earn Your Fish and Chips', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Soft Rain and Late Night Keys | Pixel Art Harbour', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🐟 | Rainy Pier at Night', 'Second keyword title, to test against A.')],
    spares=['POV: the last chip shop open on the pier, and you still have work to do', '1 hour of work = fish and chips 🐟'],
    hook="Bit of drizzle, friend. Pull up a stool.\nFinish your work. The fish and chips wait.",
    covers=("One hour at a little fish-and-chip shack on the pier: moonlight on the harbour, a soft drizzle, a lantern over the counter. The music is late-night keys and vibraphone, original and calm. "
            "The chef sets a 60 minute timer, checks in at halfway, and tells you when it's yours."),
    reward='fish and chips', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #pixelart',
    tags=["1 hour study timer", "1 hour timer", "rain sounds for studying", "harbour at night", "late night jazz", "fish and chips", "chill music"],
    question="Long week, friend? What's the one thing you're finishing tonight? Tell me below.",
    card=('Need longer? Take the train →', 'train'),
)

V['train'] = dict(
    kind='session', key='train', n='9', tab='Night train (3h)', name='The night train (3 hours)',
    file='earnd-9-the-night-train-3-hours-v5.mp4', thumb_pick='chef',
    titles=[('A', '3 Hour Study With Me 🚂 Pomodoro 50/10 Deep Work | Night Train, Calm Music | Earn Your Cinnamon Rolls', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '3 Hour Study Timer with Breaks (50/10) | Night Train in the Snow, Cosy Music', 'Search title: the words people type.'),
            ('C', '3 Hour Focus Timer for Studying and Deep Work 🚂 | Snowy Night Train | Pomodoro 50/10', 'Second keyword title, to test against A.')],
    spares=['POV: the night train, the snow and 3 hours of work', '3 hour study with me on a night train (tea breaks, original music)'],
    hook="All aboard, friend. Three hours tonight.\nWork till each stop. Tea at every one.",
    covers=("Three hours in the dining car of a night train, snow streaming past the window. Each hour is 50 minutes of work and a 10 minute tea break at a stop, and the cinnamon rolls are yours when we arrive. "
            "No rain, no talking, and new original music every hour: kalimba, then harp, then lo-fi keys."),
    reward='cinnamon rolls and tea', ch_start='All aboard', ch_work='Stop {k} of {n}: 50 minutes of focus', ch_break='Tea break (10 minutes)', ch_last="We've arrived. It's yours. (10 minutes)",
    hashtags='#studywithme #pomodoro #pixelart',
    tags=["3 hour study timer", "3 hour timer", "pomodoro timer", "50 10 pomodoro", "study with breaks", "night train ambience", "snow", "lofi study music", "kalimba music", "harp music"],
    question="Three stops tonight, friend. What are you finishing at each one? Tell me below.",
    card=('Longer? Camp out for five →', 'campfire'),
)

V['campfire'] = dict(
    kind='session', key='campfire', n='10', tab='Campfire (5h)', name='Campfire under the stars (5 hours)',
    file='earnd-10-campfire-under-the-stars-5-hours-v6.mp4', thumb_pick='chef',
    titles=[('A', "5 Hour Study With Me 🔥 Pomodoro 50/10 Deep Work | Campfire Sounds, Calm Music | Earn Your S'mores", 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '5 Hour Study Timer with Breaks (50/10) | Campfire Under the Stars, Crackling Fire', 'Search title: the words people type.'),
            ('C', '5 Hour Focus Timer for Studying and Deep Work 🔥 | Campfire Under the Stars | Pomodoro 50/10', 'Second keyword title, to test against A.')],
    spares=['POV: camping out with 5 hours of work to finish', '5 hour study with me by a campfire (50/10 pomodoro, original music)'],
    hook="Five hours under the stars, friend.\nWork by the fire. Rest every hour.",
    covers=("Five hours at a campsite in the pines: a crackling fire, stars over the lake, s'mores and a mug of hot chocolate on the rock. Each hour is 50 minutes of work and a 10 minute break, and the chef adds a log as you go. "
            "No rain in this one, just the fire in the background and new original music every hour: guitar, kalimba, harp, piano and music box."),
    reward="s'mores", ch_start='The chef sets the timer', ch_work='Hour {k} of {n}: 50 minutes of focus', ch_break='Break (10 minutes)', ch_last="Time's up. It's yours. (10 minutes)",
    hashtags='#studywithme #pomodoro #pixelart',
    tags=["5 hour study timer", "5 hour timer", "pomodoro timer", "50 10 pomodoro", "study with breaks", "campfire sounds", "crackling fire", "camping ambience", "long study session", "guitar music"],
    question="Five hours is a big sit, friend. What are you getting done by the fire? Tell me below.",
    card=('All night? The library →', 'library'),
)

V['library'] = dict(
    kind='session', key='library', n='11', tab='Library (7h)', name='The library at night (7 hours)',
    file='earnd-11-the-library-at-night-7-hours-v5.mp4', thumb_pick='chef',
    titles=[('A', '7 Hour Study With Me 📚 Pomodoro 50/10 Deep Work | Rain Sounds, Calm Music | Earn Your Tea', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '7 Hour Study Timer with Breaks (50/10) | Rainy Library at Night, Calm Music', 'Search title: the words people type.'),
            ('C', '7 Hour Focus Timer for Studying and Deep Work 📚 | Rainy Library at Night | Pomodoro 50/10', 'Second keyword title, to test against A.')],
    spares=["POV: the library's closed, it's raining, and you have 7 hours of work", 'The longest earnd session: 7 hours, tea and cookies at the end'],
    hook="Seven hours, friend. A long one.\nWork an hour, rest ten. Tea's on me.",
    covers=("Seven hours at a reading desk in an old library: rain on the tall arched window, a green banker's lamp, a pot of tea and a plate of cookies. Each hour is 50 minutes of work and a 10 minute break, with the chef at every break. "
            "Soft, distant rain under new original music every hour: piano, late-night keys, harp, lo-fi, music box and a jazz trio."),
    reward='tea and cookies', ch_start='The chef sets the timer', ch_work='Hour {k} of {n}: 50 minutes of focus', ch_break='Break (10 minutes)', ch_last="Time's up. It's yours. (10 minutes)",
    hashtags='#studywithme #pomodoro #pixelart',
    tags=["7 hour study timer", "7 hour timer", "pomodoro timer", "50 10 pomodoro", "study with breaks", "rainy library", "rain sounds for studying", "dark academia", "long study session", "piano study music"],
    question="Seven hours, friend. What's the big thing you're finishing today? Tell me below, then tell me when it's done.",
    card=('Short one next? Pie →', 'pie'),
)

V['cider'] = dict(
    kind='hour', key='cider', n='12', tab='Cider farm', name='Cinnamon donuts at the cider farm',
    file='earnd-12-cinnamon-donuts-at-the-cider-farm-v5.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Study With Me 🍩 Deep Work Focus Timer | Autumn, Cozy Folk Music | Earn Your Donuts', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Study Timer with Cosy Autumn Folk Music | Harvest Moon Orchard Pixel Art', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🍩 | Autumn Orchard', 'Second keyword title, to test against A.')],
    spares=['POV: an autumn farm stand and one hour of work left', '1 hour of work = cinnamon donuts and hot cider 🍩'],
    hook="Evening, friend. The cider's hot.\nFinish your work, and the donuts are yours.",
    covers=("One hour at an orchard farm stand on an autumn evening: leaves drifting down, a big harvest moon over the apple trees, and a tray of cinnamon donuts with a mug of hot cider under the lantern. "
            "The music is new for the channel: a wooden flute and fingerpicked guitar, original and calm. The chef sets a 60 minute timer, checks in at halfway, and tells you when it's yours."),
    reward='cinnamon donuts and hot cider', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #studytimer #pixelart',
    tags=["1 hour study timer", "1 hour timer", "autumn study music", "fall ambience", "harvest moon", "cinnamon donuts", "apple cider", "folk guitar", "flute music", "cozy autumn"],
    question="What are you finishing before the cider cools, friend? Tell me below.",
    card=("It's Christmas Eve next →", 'xmas'),
)

V['xmas'] = dict(
    kind='hour', key='xmas', n='13', tab='Christmas Eve', name='Christmas Eve by the tree',
    file='earnd-13-christmas-eve-by-the-tree-v5.mp4', thumb_pick='chef',
    titles=[('A', '1 Hour Christmas Study With Me 🎄 Deep Work Focus Timer | Snow, Music Box | Earn Your Cookies', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '1 Hour Christmas Study Timer with Music Box Music | Snowy Christmas Eve Pixel Art', 'Search title: the words people type.'),
            ('C', '1 Hour Focus Timer for Studying and Deep Work 🎄 | Snowy Christmas Eve', 'Second keyword title, to test against A.')],
    spares=['POV: studying on Christmas Eve while the tree lights twinkle', '1 hour of work = gingerbread and hot milk 🎄'],
    hook="Christmas Eve, friend. Snow's falling.\nFinish your work. The cookies will wait.",
    covers=("One hour in a cosy living room on Christmas Eve: snow falling over the village outside, the tree lights twinkling, and a plate of gingerbread with a mug of hot milk under the lamp. "
            "The music is a gentle original music box. The chef sets a 60 minute timer, checks in at halfway, and tells you when it's yours."),
    reward='the gingerbread', chapters=['The chef sets the timer', '60 minutes of focus', 'Halfway there', "Time's up. It's yours."],
    hashtags='#studywithme #christmas #pixelart',
    tags=["1 hour study timer", "christmas study with me", "christmas music", "music box", "snow falling", "christmas eve ambience", "gingerbread", "cozy christmas", "winter study"],
    question="What are you finishing before Christmas, friend? Tell me below.",
    card=('Two hours on the rooftop →', 'rooftop'),
)

V['rooftop'] = dict(
    kind='session', key='rooftop', n='14', tab='Rooftop (2h)', name='Dumplings on the rooftop (2 hours)',
    file='earnd-14-dumplings-on-the-rooftop-2-hours-v4.mp4', thumb_pick='chef',
    titles=[('A', '2 Hour Study With Me 🥟 Pomodoro 50/10 Deep Work | City at Night, Lofi Music | Earn Your Dumplings', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '2 Hour Study Timer with Breaks (50/10) | City Rooftop at Night, Lofi Music', 'Search title: the words people type.'),
            ('C', '2 Hour Focus Timer for Studying and Deep Work 🥟 | City Rooftop at Night | Pomodoro 50/10', 'Second keyword title, to test against A.')],
    spares=['POV: a city rooftop at night with 2 hours of work left', '2 hour study with me above the city (lofi, original music)'],
    hook="Evening, friend. Two hours up here.\nWork an hour, rest ten. Dumplings after.",
    covers=("Two hours on a rooftop terrace above a city at night: windows going dark and lighting up across the skyline, the river glinting under the bridge, and a steamer of dumplings with a pot of tea under a paper lantern. "
            "Each hour is 50 minutes of work and a 10 minute break. New original music: lo-fi keys in the first hour, late night rhodes and vibraphone in the second."),
    reward='dumplings and tea', ch_start='The chef sets the timer', ch_work='Hour {k} of {n}: 50 minutes of focus', ch_break='Break (10 minutes)', ch_last="Time's up. It's yours. (10 minutes)",
    hashtags='#studywithme #pomodoro #pixelart',
    tags=["2 hour study timer", "2 hour timer", "pomodoro timer", "50 10 pomodoro", "study with breaks", "lofi study music", "city night ambience", "rooftop", "dumplings", "city lights"],
    question="Two hours, friend. What are you getting done above the city? Tell me below.",
    card=('Morning one? Pancakes →', 'pancakes'),
)

V['pancakes'] = dict(
    kind='session', key='pancakes', n='15', tab='Pancakes (3h)', name='Pancakes at sunrise (3 hours)',
    file='earnd-15-pancakes-at-sunrise-3-hours-v4.mp4', thumb_pick='chef',
    titles=[('A', '3 Hour Morning Study With Me 🥞 Pomodoro 50/10 Deep Work | Sunrise, Calm Music | Earn Your Pancakes', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '3 Hour Morning Study Timer with Breaks (50/10) | Sunrise Lake Cabin, Calm Music', 'Search title: the words people type.'),
            ('C', '3 Hour Focus Timer for Studying and Deep Work 🥞 | Lake Cabin at Sunrise | Pomodoro 50/10', 'Second keyword title, to test against A.')],
    spares=["POV: you're up before the sun with 3 hours of work to do", '3 hour morning study with me at a lake cabin'],
    hook="Morning, friend. Sun's just up.\nThree hours of work, then pancakes.",
    covers=("Three hours in a lakeside cabin at sunrise: mist on the water, the sun glinting off the lake, and a stack of pancakes with blueberries and maple syrup next to a hot coffee. "
            "Each hour is 50 minutes of work and a 10 minute break, with the chef at every break. New original music every hour: felt piano, harp, then guitar."),
    reward='pancakes and coffee', ch_start='The chef sets the timer', ch_work='Hour {k} of {n}: 50 minutes of focus', ch_break='Break (10 minutes)', ch_last="Time's up. It's yours. (10 minutes)",
    hashtags='#studywithme #pomodoro #pixelart',
    tags=["3 hour study timer", "3 hour timer", "morning study with me", "pomodoro timer", "50 10 pomodoro", "study with breaks", "sunrise", "lake cabin", "piano study music", "pancakes"],
    question="Early start, friend? What are you finishing this morning? Tell me below.",
    card=('Four hours in spring →', 'teahouse'),
)

V['teahouse'] = dict(
    kind='session', key='teahouse', n='16', tab='Tea house (4h)', name='The tea house in spring (4 hours)',
    file='earnd-16-the-tea-house-in-spring-4-hours-v4.mp4', thumb_pick='chef',
    titles=[('A', '4 Hour Study With Me 🌸 Pomodoro 50/10 Deep Work | Cherry Blossoms, Calm Music | Earn Your Tea', 'Main title (keywords up front, reward at the end). Goes in the Title box.'),
            ('B', '4 Hour Study Timer with Breaks (50/10) | Cherry Blossom Tea House, Calm Music', 'Search title: the words people type.'),
            ('C', '4 Hour Focus Timer for Studying and Deep Work 🌸 | Cherry Blossom Tea House | Pomodoro 50/10', 'Second keyword title, to test against A.')],
    spares=['POV: spring in a tea house with 4 hours of work to finish', '4 hour study with me under the cherry blossoms 🌸'],
    hook="Evening, friend. The blossoms are out.\nFour hours. Tea at every break.",
    covers=("Four hours in a little wooden tea house in spring: cherry petals drifting past the window, lanterns glowing by the pond, and a bowl of matcha with three skewers of rice dumplings on the table. "
            "Each hour is 50 minutes of work and a 10 minute break. New original music every hour: kalimba, flute and guitar, a jazz trio, then music box."),
    reward='matcha and sweets', ch_start='The chef sets the timer', ch_work='Hour {k} of {n}: 50 minutes of focus', ch_break='Break (10 minutes)', ch_last="Time's up. It's yours. (10 minutes)",
    hashtags='#studywithme #pomodoro #pixelart',
    tags=["4 hour study timer", "4 hour timer", "pomodoro timer", "50 10 pomodoro", "study with breaks", "cherry blossom", "spring ambience", "tea house", "matcha", "calm study music"],
    question="Four hours, friend. What are you finishing in the tea house? Tell me below.",
    card=('Short one next? Cider →', 'cider'),
)

ORDER = ['burger', 'cart', 'cocoa', 'ramen', 'pizza', 'dinner', 'pie', 'harbour', 'train', 'campfire', 'library', 'cider', 'xmas', 'rooftop', 'pancakes', 'teahouse']


# ---------------------------------------------------------------- timelines from the engine
# ---------------------------------------------------------------- REST VIBE (Gio, 2-3 Dec 2026): "it's relax, rest, quiet, chill"
# Applied on top of the entries above: the chef's new lines (restvibe.py), rest titles, no study words.
import restvibe as RV
HOW = lambda reward: ("HOW IT WORKS\n"
                      "1. Press play.\n"
                      "2. Sit back and rest. Nothing to do.\n"
                      f"3. When it's ready, grab yourself {reward}.\n"
                      "4. Like and subscribe to earnd :)")
ABOUT = ("ABOUT EARND:\n"
         "Sit down, friend. You can rest now. Every earnd video is one cosy scene, soft original music and a chef who looks after you. "
         "When it's ready, the food is yours. No talking, no jump cuts, nothing that pulls you out of it. Subscribe and he'll save you a seat.")
BASE_TAGS = ["relaxing ambience", "cozy ambience", "sleep music", "relaxing music", "calm music", "rain sounds", "pixel art", "cozy", "rest", "earnd"]
QR = {   # Quest & Rest style: B title, then two spares
    'burger': ["Sit by the window... the burger is yours now", "Rain on the glass... and dinner's waiting", "Sit by the window... the rain will keep you company"],
    'cart': ['The grill is warm... sit down, friend', "It's raining in the city... the chef is cooking for you", "Pull up a stool... your burger's on the grill"],
    'cocoa': ["It's cold outside... the cocoa is waiting", 'You came in from the cold... stay a while', 'One more hour... the fire will keep you warm'],
    'ramen': ['Long day?... sit down, the ramen is almost ready', "The rain won't stop... but the bowl is warm", 'You made it through the day... eat something warm'],
    'pizza': ['The oven is roaring... and the pizza is almost done', 'Stay by the fire... one more hour', "You made it through the week... the pizza's out of the oven"],
    'dinner': ['Three hours... and a table set just for you', 'One course at a time... no rush', "Rain on the window... and dessert at the end"],
    'pie': ['The pie is cooling... take your time', 'A summer evening... and something sweet waiting', 'Slow down... the evening is warm'],
    'harbour': ['The pier is quiet... supper is waiting', 'A little drizzle... and a warm meal at the end', 'Rest by the harbour... the boats are home'],
    'train': ['Three stops through the snow... tea at every one', 'Sit back... the night train will get you there', 'The snow falls past the window... rest a while'],
    'campfire': ['You walked a long way... rest by the fire', "Five hours under the stars... the s'mores are waiting", 'Stay a while... the night is long and quiet'],
    'library': ['Seven hours... the library is quiet tonight', 'Nobody else is here... just you and the rain', "You've come this far... the tea is still warm"],
    'cider': ['The leaves are falling... the cider is warm', 'An autumn evening... and donuts at the end', "Slow down... autumn won't last forever"],
    'xmas': ["It's Christmas Eve... rest by the tree", 'The snow is falling... the cookies are waiting', 'A quiet Christmas Eve... just you and the snow'],
    'rooftop': ['The city is asleep... the dumplings are still warm', 'The city keeps moving... you can slow down', 'Stay up here a while... the night is quiet'],
    'pancakes': ['The sun is coming up... breakfast is waiting', 'A quiet morning by the lake... start slow', 'The mist is lifting... and so will you'],
    'teahouse': ['The blossoms are falling... the tea is warm', 'Slow down... the petals take their time too', 'A quiet tea house... and nowhere else to be'],
}
SCENE = {'burger': 'Rainy Diner', 'cart': 'Rainy Street Cart', 'cocoa': 'Snowy Cabin by the Fire', 'ramen': 'Rainy Ramen Stall', 'pizza': 'Wood Fired Oven', 'dinner': 'Rainy Restaurant',
         'pie': 'Summer Farmhouse', 'harbour': 'Rainy Pier at Night', 'train': 'Snowy Night Train', 'campfire': 'Campfire Under the Stars', 'library': 'Rainy Library at Night',
         'cider': 'Autumn Orchard', 'xmas': 'Christmas Eve by the Tree', 'rooftop': 'City Rooftop at Night', 'pancakes': 'Lake Cabin at Sunrise', 'teahouse': 'Cherry Blossom Tea House'}
ASK = {'burger': "How was your day, friend? Tell me below. I'll save you a seat by the window.", 'cart': "Rough day, friend? Tell me below. The grill's still hot.",
       'cocoa': 'What are you doing to unwind tonight, friend? Tell me below. The cocoa stays warm.', 'ramen': 'Long day, friend? Tell me about it below.',
       'pizza': "What's the best thing that happened to you this week, friend? Tell me below.", 'dinner': 'Three courses tonight, friend. Which one are you looking forward to? Tell me below.',
       'pie': 'Where are you listening from tonight, friend? Tell me below.', 'harbour': 'Long week, friend? Tell me about it below.',
       'train': "Where would you take the night train, friend? Tell me below.", 'campfire': "Who would you want by the fire tonight, friend? Tell me below.",
       'library': 'What are you reading tonight, friend? Tell me below.', 'cider': "What's your favourite thing about autumn, friend? Tell me below.",
       'xmas': "What are you doing this Christmas, friend? Tell me below.", 'rooftop': 'Which city are you watching from, friend? Tell me below.',
       'pancakes': 'Early morning, friend? How did you sleep? Tell me below.', 'teahouse': 'What helps you slow down, friend? Tell me below.'}
TAGFIX = {'study timer': 'relaxing ambience', 'for studying': 'for sleeping', 'study music': 'music', 'winter study': 'winter ambience', 'night study': 'night ambience',
          'christmas study with me': 'christmas ambience', 'morning study with me': 'morning ambience'}
DROP = {'pomodoro timer', '50 10 pomodoro', 'study with breaks', 'long study session'}


def _rest(k, v):
    L = RV.new_lines(k); v['hook'] = '\n'.join(L[0][:2])
    c = v['covers']
    for a, b in [('Each hour is 50 minutes of work and a 10 minute tea break at a stop', 'Every 50 minutes the train pulls into a stop for a 10 minute tea break'),
                 ('Each hour is 50 minutes of work and a 10 minute break', 'Every 50 minutes there is a 10 minute pause'),
                 ('The chef sets a 60 minute timer, checks in at halfway, and tells you when it\'s yours.', 'The chef sets a gentle 60 minute timer, checks in at halfway, and tells you when it\'s yours.'),
                 ('He sets a 60 minute timer', 'He sets a gentle 60 minute timer'), ('The chef sets a 60 minute timer', 'The chef sets a gentle 60 minute timer')]:
        c = c.replace(a, b)
    import re as _re
    c = ' '.join(x if 'timer' not in x else "The chef pops in now and then, and tells you when it's ready." for x in _re.split(r'(?<=[.!?]) ', c))
    assert 'work' not in c.lower().replace('fireworks', '') and 'timer' not in c.lower(), (k, c)
    v['covers'] = c
    if 'chapters' in v: v['chapters'] = ['The chef says hello', '60 quiet minutes', 'The chef checks in', "Dinner's up. It's yours."]
    if 'ch_work' in v:
        v['ch_work'] = v['ch_work'].replace('50 minutes of focus', '50 quiet minutes')
        if v['ch_start'] == 'The chef sets the timer': v['ch_start'] = 'The chef says hello'
    old = v['titles'][0][1]; n = old.split(' Hour')[0]; emo = old.split('Me ')[1].split()[0] if 'Me ' in old else ''
    mid = old.split(' | ')[1]; food = {'library': 'Tea and Cookies', 'teahouse': 'Matcha and Sweets'}.get(k) or old.split(' | ')[2].replace('Earn Your ', '').replace('Earn a ', 'A ')
    a = f"{old.split(' | ')[0].replace('Study With Me', 'Cozy Ambience').replace(' Deep Work Focus Timer', '').replace(' Pomodoro 50/10 Deep Work', '')} Relax, Rest and Sleep | {mid} | {food} at the End"
    if len(a) > 100: a = a.replace(' Relax, Rest and Sleep', ' Relax and Sleep')
    if len(a) > 100: a = a.replace(', Calm Music', '').replace(', Cozy Music', '')
    v['titles'] = [('A', a, 'Main title (keywords up front). Goes in the Title box.'),
                   ('B', QR[k][0], 'Quest and Rest style title, to test against A.'),
                   ('C', f"{SCENE[k]} {emo} {n} Hour{'s' if n != '1' else ''} of Calm Music for Sleep, Rest and Reading", 'Second keyword title.')]
    v['spares'] = QR[k][1:]
    tags = []
    for t in v['tags']:
        if t in DROP: continue
        for x, y in TAGFIX.items(): t = t.replace(x, y)
        if t not in tags: tags.append(t)
    v['tags'] = tags; v['hashtags'] = '#relaxing #cozy #pixelart'; v['question'] = ASK[k]
    v['card'] = (v['card'][0].replace('Still working?', 'Hungry?'), v['card'][1])


for _k in V: _rest(_k, V[_k])


def ts(s):
    s = int(s); h, m, sec = s // 3600, (s % 3600) // 60, s % 60
    return f"{h}:{m:02d}:{sec:02d}" if h else f"{m}:{sec:02d}"


def timeline(v):
    """-> duration in seconds, chapters [(second, label)], dialogues [(lines, per-line typing times, t_in, t_out)], time's-up second."""
    if v['kind'] == 'hour':
        h = RV.patch(HH.Hour(v['key']), v['key']); c = v['chapters']
        return h.DUR, [(0, c[0]), (h.TS, c[1]), (h.TH, c[2]), (h.TE, c[3])], h.dlg, h.TE
    if v['kind'] == 'session':
        import session as SE
        x = RV.patch(SE.Session(v['key']), v['key']); ch = [(0, v['ch_start'])]
        for k in range(x.n):
            ts, e = x.tim[2 * k][0], x.tim[2 * k + 1][0]; ch += [(ts, v['ch_work'].format(k=k + 1, n=x.n)), (e, v['ch_last'] if k == x.n - 1 else v['ch_break'])]
        return x.DUR, ch, x.dlg, x.tim[-1][0]
    d = RV.patch(C3.Dinner(), 'dinner'); t = d.tim   # (start, end, label, fadein) x 6
    ch = [(0, 'The chef says hello'), (t[0][0], 'Starter: 50 quiet minutes'), (t[1][0], 'Break: the soup is yours (10 minutes)'), (t[2][0], 'Main: 50 quiet minutes'),
          (t[3][0], 'Break: steak and fries (10 minutes)'), (t[4][0], 'Dessert: 50 quiet minutes'), (t[5][0], 'Enjoy: blueberry cheesecake and coffee (10 minutes)')]
    return d.DUR, ch, d.dlg, t[5][0]


def srt(dlg):
    """One caption per line the chef types: on when he starts typing it, off when the next line starts or the box leaves."""
    cues = []
    for lines, times, t_in, t_out in dlg:
        for i, (line, tt) in enumerate(zip(lines, times)):
            cues.append((tt[0], times[i + 1][0] - .05 if i + 1 < len(lines) else t_out, line))
    def fmt(x):
        ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000); return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"
    return "\n".join(f"{i}\n{fmt(a)} --> {fmt(b)}\n[Chef] {txt}\n" for i, (a, b, txt) in enumerate(cues, 1)), len(cues)


def build_desc(v, ch):
    return "\n\n".join([v['hook'], v['covers'], HOW(v['reward']), "CHAPTERS\n" + "\n".join(f"{ts(s)} {lab}" for s, lab in ch), ABOUT, CREDITS, v['hashtags']])


if __name__ == '__main__':
    for d in ('site/captions', 'text', 'site/img'): os.makedirs(f'{OUT}/{d}', exist_ok=True)
    errors = []; data = {'videos': {}, 'order': ORDER, 'as_of': AS_OF}
    for k in ORDER:
        v = V[k]; dur, ch, dlg, te = timeline(v); st = [s for s, _ in ch]
        if st[0] != 0 or len(st) < 3: errors.append(f'{k}: chapters must start at 0:00 and number at least 3')
        for a, b in zip(st, st[1:] + [dur]):
            if b - a < 10: errors.append(f'{k}: chapter shorter than 10 s at {a}')
        desc = build_desc(v, ch); nb = len(desc.encode())
        if nb > 5000 or '<' in desc or '>' in desc: errors.append(f'{k}: description {nb} bytes or angle bracket')
        for t in [t for _, t, _ in v['titles']] + v['spares']:
            if len(t) > 100: errors.append(f'{k}: title over 100: {t}')
        tags = ', '.join(v['tags'] + BASE_TAGS)
        if len(tags) > 500: errors.append(f'{k}: tags {len(tags)}')
        if len(v['card'][0]) > 30: errors.append(f"{k}: card teaser {len(v['card'][0])}")
        # Gio, 25 Nov 2026: thumbnails with no text and no timer, just frames from the video (cleanthumbs.py). The close-up on the food is the first pick.
        thumbs = [(f'{k}_close', 'Close-up on the food'), (f'{k}_scene', 'The whole scene')] + ([] if k == 'cart' else [(f'{k}_withchef', 'With the chef')])
        thumbs = [(n, lab, n.endswith('_close')) for n, lab in thumbs]
        for n, _, _ in thumbs:
            if not os.path.exists(f'{OUT}/site/img/{n}.jpg'): errors.append(f'{k}: thumbnail {n}.jpg missing (run cleanthumbs.py)')
        s_txt, ncues = srt(dlg); fn = 'earnd_' + re.sub(r'[^A-Za-z0-9]+', '_', v['name']).strip('_')
        open(f'{OUT}/site/captions/{fn}.srt', 'w').write(s_txt)
        open(f'{OUT}/text/{k}_description.txt', 'w').write(desc)
        open(f'{OUT}/text/{k}_titles.txt', 'w').write('\n'.join(f'{l}: {t}' for l, t, _ in v['titles']) + '\nSpares: ' + ' | '.join(v['spares']))
        open(f'{OUT}/text/{k}_tags.txt', 'w').write(tags)
        open(f'{OUT}/text/{k}_pinned_comment.txt', 'w').write(v['question'])
        import subprocess; fp = 'out_full/' + v['file']
        if os.path.exists(fp): dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fp]))
        data['videos'][k] = dict(n=v['n'], tab=v['tab'], name=v['name'], kind=v['kind'], file=v['file'], length=ts(dur), titles=v['titles'], spares=v['spares'], desc=desc, desc_bytes=nb,
                                 chapters='\n'.join(f'{ts(s)} {lab}' for s, lab in ch), nch=len(ch), tags=tags, tags_len=len(tags), thumbs=thumbs, pin=v['question'], srt=f'captions/{fn}.srt', srt_text=s_txt, ncues=ncues,
                                 card=dict(at=ts(te + 3), teaser=v['card'][0], to=V[v['card'][1]]['titles'][0][1], to_key=v['card'][1]), end_from=ts(dur - 15), timesup=ts(te))
        print(f"{k}: {ts(dur)}  desc {nb} B  {len(ch)} chapters  tags {len(tags)}  srt cues {ncues}")
    for k, d in data['videos'].items():   # no em or en dashes anywhere Gio copies from
        for f in ('desc', 'chapters', 'pin', 'tags', 'srt_text'):
            if re.search('[—–]', d[f]): errors.append(f'{k}: dash in {f}')
        if re.search('[—–]', json.dumps(d['titles'] + d['spares'], ensure_ascii=False)): errors.append(f'{k}: dash in titles')
    json.dump(data, open(f'{OUT}/data.json', 'w'), ensure_ascii=False, indent=1)
    print('ERRORS:', errors or 'none'); sys.exit(1 if errors else 0)
