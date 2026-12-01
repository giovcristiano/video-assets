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

ABOUT = ("ABOUT EARND\n"
         "Finish your work. Then it's yours. Every earnd video is a timer with a reward at the end, set by the chef. "
         "No talking, no jump cuts, nothing that pulls you out of your work. Subscribe and he'll save you a seat.")

CREDITS = ("CREDITS AND DISCLAIMER\n"
           "Music: original, composed and synthesised in code for earnd. No music library, no samples, no third-party recordings.\n"
           "Rain, fire and typing sounds: synthesised for earnd.\n"
           "Artwork: pixel art scenes painted with AI image tools, then animated by hand in code (rain, steam, light, the timer and the chef).\n"
           "The chef is a fictional character, and the food is pixels. The real reward is up to you.\n"
           "earnd is an independent channel. It is not affiliated with, sponsored or endorsed by any restaurant or food brand.")

BASE_TAGS = ["study timer", "study with me", "focus timer", "countdown timer", "deep work", "study music", "pixel art", "cosy ambience", "work with me", "homework timer", "earnd"]

V = {}

V['burger'] = dict(
    kind='hour', key='burger', n='1', tab='Burger', name='Burger by the window',
    file='earnd-1-burger-by-the-window-v7.mp4', thumb_pick='chef',
    titles=[('A', 'Finish your work. This burger is yours. | 1 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Rain and Cosy Music | Pixel Art Diner', 'Search title: the words people type.'),
            ('C', "The chef won't serve this burger until you finish your work", 'Curiosity title.')],
    spares=['60 minutes of work for one burger. Deal?', 'Study with me at a rainy diner (1 hour timer, original music)'],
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
    file='earnd-2-the-chef-at-his-cart-v7.mp4', thumb_pick='timer',
    titles=[('A', "Get it done. I'll fire up the grill. | 1 Hour Study Timer", "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Rain and a Crackling Grill | Pixel Art Street Cart', 'Search title: the words people type.'),
            ('C', 'He starts cooking when you start working', 'Curiosity title.')],
    spares=['Work for an hour. The chef cooks you a burger.', 'Rainy night burger cart: 1 hour focus timer with original music'],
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
    file='earnd-3-hot-chocolate-in-the-cabin-v7.mp4', thumb_pick='chef',
    titles=[('A', 'Do your work. This cocoa will be waiting. | 1 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Fireplace and Snow | Cosy Pixel Art Cabin', 'Search title: the words people type.'),
            ('C', "It's cold out there. Stay and finish your work.", 'Curiosity title.')],
    spares=['One hour of work for one hot chocolate', 'Snowy cabin study session: 1 hour timer, fireplace, original music'],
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
    file='earnd-4-ramen-in-the-alley-v7.mp4', thumb_pick='chef',
    titles=[('A', 'Long day? Finish your work. This ramen is yours. | 1 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Rain and Chill Music | Pixel Art Ramen Stall', 'Search title: the words people type.'),
            ('C', 'Sit down. The bowl is ready when your work is.', 'Curiosity title.')],
    spares=['One hour of work for one bowl of ramen', 'Rainy alley ramen stall: 1 hour focus timer with original music'],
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
    file='earnd-5-pizza-from-the-oven-v7.mp4', thumb_pick='chef',
    titles=[('A', "It's nearly done, friend. Are you? | 1 Hour Study Timer", "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Crackling Fire | Pixel Art Pizza Oven', 'Search title: the words people type.'),
            ('C', 'This pizza comes out of the oven when you finish your work', 'Curiosity title.')],
    spares=['One hour of work for one whole pizza', 'Wood-fired oven study session: 1 hour timer, crackling fire, original music'],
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
    file='earnd-three-course-dinner-v5.mp4', thumb_pick='courses',
    titles=[('A', 'Three hours. Three courses. Earn your dinner. | 3 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '3 Hour Study Timer with Breaks (50/10 Pomodoro) | Rainy Restaurant, Cosy Music', 'Search title: the words people type.'),
            ('C', 'Work 50 minutes, get a course. Three times.', 'Curiosity title.')],
    spares=['A three-course dinner you have to work for (3 hour study with me)', '3 x 50 minute focus sessions with 10 minute breaks: starter, main, dessert'],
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
    file='earnd-7-apple-pie-on-the-windowsill-v3.mp4', thumb_pick='chef',
    titles=[('A', "The pie's still hot. Do your work while it cools. | 1 Hour Study Timer", "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Cosy Guitar Music | Summer Evening Farmhouse Pixel Art', 'Search title: the words people type.'),
            ('C', 'This apple pie is cooling for exactly one hour. So are you.', 'Curiosity title.')],
    spares=['Work for an hour, then the apple pie is yours', 'Summer evening study with me: 1 hour timer, fireflies, original guitar music'],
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
    file='earnd-8-fish-and-chips-on-the-pier-v3.mp4', thumb_pick='chef',
    titles=[('A', 'Finish your work. The fish and chips wait. | 1 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Soft Rain and Late Night Keys | Pixel Art Harbour', 'Search title: the words people type.'),
            ('C', 'A quiet pier, a light drizzle, and one hour to earn your supper', 'Curiosity title.')],
    spares=['One hour of work for fish and chips on the pier', 'Rainy harbour night: 1 hour focus timer with original music'],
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
    file='earnd-9-the-night-train-3-hours-v3.mp4', thumb_pick='chef',
    titles=[('A', 'All aboard, friend. Three hours tonight. | 3 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '3 Hour Study Timer with Breaks (50/10) | Night Train in the Snow, Cosy Music', 'Search title: the words people type.'),
            ('C', 'Three stops, three hours. Tea at every stop.', 'Curiosity title.')],
    spares=['Study on a night train: 3 x 50 minutes with tea breaks', '3 hour pomodoro on a snowy night train (original kalimba, harp and lo-fi)'],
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
    file='earnd-10-campfire-under-the-stars-5-hours-v4.mp4', thumb_pick='chef',
    titles=[('A', 'Five hours under the stars, friend. | 5 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '5 Hour Study Timer with Breaks (50/10) | Campfire Under the Stars, Crackling Fire', 'Search title: the words people type.'),
            ('C', "Work by the fire for five hours. The s'mores are waiting.", 'Curiosity title.')],
    spares=['5 hour study with me by a campfire (50/10 pomodoro, original music)', "Camp out and study: 5 hours, a crackling fire and s'mores at the end"],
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
    file='earnd-11-the-library-at-night-7-hours-v3.mp4', thumb_pick='chef',
    titles=[('A', "Seven hours, friend. Tea's on me. | 7 Hour Study Timer", "The chef's own line. Goes in the Title box."),
            ('B', '7 Hour Study Timer with Breaks (50/10) | Rainy Library at Night, Calm Music', 'Search title: the words people type.'),
            ('C', 'Seven hours in an old library while it rains. Can you finish?', 'Curiosity title.')],
    spares=['7 hour study with me in a rainy library (50/10 pomodoro, original music)', 'The longest earnd session: 7 hours, tea and cookies at the end'],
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
    file='earnd-12-cinnamon-donuts-at-the-cider-farm-v3.mp4', thumb_pick='chef',
    titles=[('A', "The cider's hot. Finish your work, and the donuts are yours. | 1 Hour Study Timer", "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Study Timer with Cosy Autumn Folk Music | Harvest Moon Orchard Pixel Art', 'Search title: the words people type.'),
            ('C', 'Six cinnamon donuts, one hot cider, and one hour of work first', 'Curiosity title.')],
    spares=['Autumn study with me: 1 hour timer, falling leaves and a harvest moon', 'Work for an hour, then the cinnamon donuts are yours'],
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
    file='earnd-13-christmas-eve-by-the-tree-v3.mp4', thumb_pick='chef',
    titles=[('A', "Christmas Eve, friend. Snow's falling. | 1 Hour Study Timer", "The chef's own line. Goes in the Title box."),
            ('B', '1 Hour Christmas Study Timer with Music Box Music | Snowy Christmas Eve Pixel Art', 'Search title: the words people type.'),
            ('C', 'The gingerbread is ready. You have one hour of work first.', 'Curiosity title.')],
    spares=['Christmas study with me: 1 hour timer, snow and twinkling tree lights', 'Study on Christmas Eve, then the gingerbread is yours'],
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
    file='earnd-14-dumplings-on-the-rooftop-2-hours-v2.mp4', thumb_pick='chef',
    titles=[('A', 'Two hours up here, friend. Dumplings after. | 2 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '2 Hour Study Timer with Breaks (50/10) | City Rooftop at Night, Lofi Music', 'Search title: the words people type.'),
            ('C', 'Two hours on a rooftop above the city. The dumplings are steaming.', 'Curiosity title.')],
    spares=['City night study with me: 2 x 50 minutes, lofi and late night keys', '2 hour pomodoro on a rooftop, dumplings at the end'],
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
    file='earnd-15-pancakes-at-sunrise-3-hours-v2.mp4', thumb_pick='chef',
    titles=[('A', 'Morning, friend. Three hours, then pancakes. | 3 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '3 Hour Morning Study Timer with Breaks (50/10) | Sunrise Lake Cabin, Calm Music', 'Search title: the words people type.'),
            ('C', 'Sunrise over the lake, a stack of pancakes, and three hours of work first', 'Curiosity title.')],
    spares=['Early morning study with me: 3 x 50 minutes, piano, harp and guitar', '3 hour pomodoro in a lake cabin at sunrise'],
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
    file='earnd-16-the-tea-house-in-spring-4-hours-v2.mp4', thumb_pick='chef',
    titles=[('A', 'The blossoms are out, friend. Four hours. | 4 Hour Study Timer', "The chef's own line. Goes in the Title box."),
            ('B', '4 Hour Study Timer with Breaks (50/10) | Cherry Blossom Tea House, Calm Music', 'Search title: the words people type.'),
            ('C', 'Cherry petals falling on the pond. Four hours, then matcha and sweets.', 'Curiosity title.')],
    spares=['Spring study with me: 4 x 50 minutes in a cherry blossom tea house', '4 hour pomodoro with falling petals and original music'],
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
def ts(s):
    s = int(s); h, m, sec = s // 3600, (s % 3600) // 60, s % 60
    return f"{h}:{m:02d}:{sec:02d}" if h else f"{m}:{sec:02d}"


def timeline(v):
    """-> duration in seconds, chapters [(second, label)], dialogues [(lines, per-line typing times, t_in, t_out)], time's-up second."""
    if v['kind'] == 'hour':
        h = HH.Hour(v['key']); c = v['chapters']
        return h.DUR, [(0, c[0]), (h.TS, c[1]), (h.TH, c[2]), (h.TE, c[3])], h.dlg, h.TE
    if v['kind'] == 'session':
        import session as SE
        x = SE.Session(v['key']); ch = [(0, v['ch_start'])]
        for k in range(x.n):
            ts, e = x.tim[2 * k][0], x.tim[2 * k + 1][0]; ch += [(ts, v['ch_work'].format(k=k + 1, n=x.n)), (e, v['ch_last'] if k == x.n - 1 else v['ch_break'])]
        return x.DUR, ch, x.dlg, x.tim[-1][0]
    d = C3.Dinner(); t = d.tim   # (start, end, label, fadein) x 6
    ch = [(0, 'Three hours, three courses'), (t[0][0], 'Starter: 50 minutes of focus'), (t[1][0], 'Break: the soup is yours (10 minutes)'), (t[2][0], 'Main: 50 minutes of focus'),
          (t[3][0], 'Break: steak and fries (10 minutes)'), (t[4][0], 'Dessert: 50 minutes of focus'), (t[5][0], 'Enjoy: blueberry cheesecake and coffee (10 minutes)')]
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
    return "\n\n".join([v['hook'], v['covers'], HOW(v['reward']), "CHAPTERS\n" + "\n".join(f"{ts(s)} {lab}" for s, lab in ch), USE, ABOUT, CREDITS, v['hashtags']])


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
