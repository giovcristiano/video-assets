"""earnd, rest vibe (Gio, 2 Dec 2026): "The vibe is no longer study/work then eat, it's relax, rest, quiet, chill."
New words for every line the chef types, no 'earnd' title card, and the chef starts at 0:00.
Every timing is frozen to the original video: each box comes in and leaves exactly when it did, the timer, chapters, breaks
and eating scenes don't move. New lines are typed inside the old window (faster if they are longer).
  python3 restvibe.py sample <key|dinner>    one silent clip of every chef moment -> samples/rest/<key>.mp4
Use patch(obj, key) on an hourly.Hour / session.Session / courses3h.Dinner before rendering."""
import sys, os, subprocess
import hourly as HH, session as SE, courses3h as C3
from simple import W, H, v3, v7

LIKE = "Like and subscribe. I'll save you a seat."
HALF = ['Halfway, friend. No rush at all.', 'Just 30 more minutes. Stay cosy.']
END1 = 'There we go, friend. You earnd a rest.'

HOUR = {   # intro (3 lines), end line 2 (the reward)
    'burger': (['Sit down, friend. Get out of the rain.', 'Nothing to do now. Just rest.', "Burger's ready in 60 minutes."], 'Go on. This burger is yours.'),
    'cart': (['Evening, friend. Pull up a stool.', "Relax. I'll fire up the grill.", "Your burger's ready in 60 minutes."], 'Go on. This burger is yours.'),
    'cocoa': (['Cold out there. Come in, warm up.', 'Sit by the fire. Take it slow.', "Cocoa's ready in 60 minutes."], 'Go on. This hot chocolate is yours.'),
    'ramen': (['Long day? Sit down, friend.', 'Let the rain do the talking.', "Your bowl's ready in 60 minutes."], 'Go on. This bowl is yours.'),
    'pizza': (['Evening, friend. Feel that fire?', 'Sit back. Nothing to rush.', 'Out of the oven in 60 minutes.'], 'Go on. This pizza is yours.'),
    'pie': (["Evening, friend. The pie's still hot.", 'Sit by the window. Watch the fireflies.', "It's yours in 60 minutes."], 'Go on. This pie is yours.'),
    'harbour': (['Bit of drizzle, friend. Pull up a stool.', 'Listen to the water. Take it easy.', "Supper's ready in 60 minutes."], 'Go on. Fish and chips, all yours.'),
    'cider': (["Evening, friend. The cider's hot.", 'Watch the leaves fall for a while.', 'Donuts are ready in 60 minutes.'], 'Go on. Donuts and cider, all yours.'),
    'xmas': (["Christmas Eve, friend. Snow's falling.", 'Put your feet up. You made it.', 'Cookies are ready in 60 minutes.'], 'Go on. The gingerbread is yours.'),
}

SESS = {   # start[k], done[k] for every hour
    'train': (
        [['All aboard, friend. Three hours tonight.', 'Sit back. Tea at every stop.', 'First stop in 50 minutes.'],
         ['Doors are closing. Settle back in.', 'Next stop in 50 minutes.'],
         ['Last stretch, friend. Nearly there.', 'We arrive in 50 minutes.']],
        [['First stop, friend. Tea time.', 'Pour a cup. We leave in ten.'],
         ['Second stop. Stretch your legs.', 'We leave in ten minutes.'],
         ["We've arrived, friend. You earnd a rest.", 'The cinnamon rolls are yours.', LIKE]]),
    'campfire': (
        [['Five hours under the stars, friend.', 'Nothing to do. Just sit by the fire.', 'More wood in 50 minutes.'],
         ['Back by the fire, friend.', 'More wood in 50 minutes.'],
         ['New log on. Get comfy.', 'More wood in 50 minutes.'],
         ['Stars are out. Just watch them.', 'More wood in 50 minutes.'],
         ['Last hour, friend. Stay cosy.', "The s'mores are ready in 50 minutes."]],
        [['One hour by the fire, friend.', "Have a treat. I'll add a log."],
         ["Two hours. The fire's still going.", 'Stretch out. Ten minutes.'],
         ['Three hours, friend. Look at those stars.', 'Have some water. No rush.'],
         ['Four hours. One more to go.', 'Close your eyes. Ten minutes.'],
         ["That's the night, friend. You earnd a rest.", "Five hours. The s'mores are yours.", LIKE]]),
    'library': (
        [['Seven hours, friend. A long, quiet night.', "Nothing to do but rest. Tea's on me.", 'First tea in 50 minutes.'],
         ['Back by the window, friend.', 'Next tea in 50 minutes.'],
         ['Quiet in here. Just listen.', 'Next tea in 50 minutes.'],
         ['Halfway through the night, friend.', 'Next tea in 50 minutes.'],
         ['Fresh pot of tea. Settle in.', 'Next tea in 50 minutes.'],
         ['Nearly morning, friend.', 'Next tea in 50 minutes.'],
         ['Last hour, friend. Stay cosy.', 'Tea and cookies in 50 minutes.']],
        [['One hour in. Comfy, friend?', 'Have a cookie. Take your time.'],
         ["Two hours. The rain's still going.", 'Stretch out. Ten minutes.'],
         ['Three hours, friend. Nice and slow.', 'Refill your tea. No rush.'],
         ['Four hours. Listen to that rain.', 'Rest your eyes. Ten minutes.'],
         ['Five hours, friend. Still with me?', 'Have a cookie. Take a breath.'],
         ['Six hours. One more, friend.', 'Another cookie. You earnd it.'],
         ["That's the night, friend. You earnd a rest.", 'Seven hours. The tea and cookies are yours.', LIKE]]),
    'rooftop': (
        [['Evening, friend. Two quiet hours up here.', 'Watch the city. Dumplings after.', 'First tea in 50 minutes.'],
         ["Still here, friend. City's still awake.", 'Dumplings in 50 minutes.']],
        [['One hour up here, friend.', 'Pour some tea. Take your time.'],
         ["That's it, friend. You earnd a rest.", 'Two hours. The dumplings are yours.', LIKE]]),
    'pancakes': (
        [["Morning, friend. Sun's just up.", 'No rush today. Pancakes later.', 'First coffee in 50 minutes.'],
         ["Mist's lifting, friend. Stay cosy.", 'Next coffee in 50 minutes.'],
         ['Last hour, friend. Slow morning.', 'Pancakes in 50 minutes.']],
        [['One hour in. Good morning, friend.', 'Have some coffee. Take it slow.'],
         ['Two hours, friend. Look at that lake.', 'Stretch out. Ten minutes.'],
         ["That's the morning, friend. You earnd it.", 'Three hours. The pancakes are yours.', LIKE]]),
    'teahouse': (
        [['Evening, friend. The blossoms are out.', 'Four quiet hours. Tea at every break.', 'First pot in 50 minutes.'],
         ['Back in the garden, friend.', 'Next pot in 50 minutes.'],
         ['Petals on the pond. Just watch.', 'Next pot in 50 minutes.'],
         ['Last hour, friend. Stay a while.', 'Matcha and sweets in 50 minutes.']],
        [['One hour in. Peaceful, friend?', 'Pour some tea. No rush.'],
         ['Two hours, friend. Halfway there.', 'Watch the petals. Ten minutes.'],
         ['Three hours. One more to go.', 'Rest your eyes. Ten minutes.'],
         ["That's the evening, friend. You earnd it.", 'Four hours. Matcha and sweets, all yours.', LIKE]]),
    'dinner': (
        [['Three courses tonight, friend.', 'Sit back. Soup comes first.', "Starter's ready in 50 minutes."],
         ['That was lovely, friend. Settle in.', "The main's ready in 50 minutes."],
         ['Last course, friend. No rush.', "Dessert's ready in 50 minutes."]],
        [["Starter's up, friend. Enjoy.", 'Take your time. The main is next.'],
         ["Main's up. Eat slow.", 'Dessert is last. No rush.'],
         ["That's dinner, friend. You earnd it.", 'Enjoy it. Stay as long as you like.', LIKE]]),
}


def new_lines(key):
    if key in HOUR: intro, end2 = HOUR[key]; return [intro, HALF, [END1, end2, LIKE]]
    st, dn = SESS[key]; out = []
    for a, b in zip(st, dn): out += [a, b]
    return out


def _no_card():   # no blur-in, no 'earnd' title: the scene is there from the first frame
    v3.blur_intro = lambda im, t: im; v7.title = lambda fr, t: None


def patch(o, key):
    _no_card(); L = new_lines(key); assert len(L) == len(o.dlg), (key, len(L), len(o.dlg)); out = []
    for i, ((old, times, t_in, t_out), new) in enumerate(zip(o.dlg, L)):
        t0, end = times[0][0], times[-1][-1]
        if i == 0: t_in, t0 = 0.5, 1.2   # the chef is there straight away (0.5 s: the music duck starts at t_in - .5, never before 0)
        nt = v7.schedule(new, t0=t0, seed=31 + i, cps=14.5, gap=.75); ne = nt[-1][-1]
        if ne > end: f = (end - t0) / (ne - t0); nt = [[t0 + (x - t0) * f for x in ln] for ln in nt]
        for ln in new: assert len(ln) <= 44, ln
        out.append((new, nt, t_in, t_out))
    o.dlg = out; return o


def build(key):
    if key == 'dinner': return C3.Dinner()
    if key in HOUR: return HH.Hour(key)
    return SE.Session(key)


def sample(key):
    o = patch(build(key), key); os.makedirs('samples/rest', exist_ok=True); parts = []
    for i, (lines, times, t_in, t_out) in enumerate(o.dlg):
        a, b = max(0.0, t_in - .6), t_out + 1.2; n = int(round((b - a) * 30)); p = f'work/rest_{key}_{i}.ts'
        vf = o.timer_vf(a) if isinstance(o, HH.Hour) else o.timer_vf(a, b)
        cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-vf', vf + ',scale=1280:720:flags=neighbor',
               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p', '-f', 'mpegts', p]
        pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for j in range(n): pr.stdin.write(o.frame(a + j / 30).convert('RGB').tobytes())
        pr.stdin.close(); pr.wait(); parts.append(p)
    out = f'samples/rest/{key}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'concat:' + '|'.join(parts), '-c', 'copy', '-movflags', '+faststart', out], check=True)
    for p in parts: os.remove(p)
    print(out, len(o.dlg), 'moments', flush=True)


if __name__ == '__main__':
    if sys.argv[1] == 'sample': [sample(k) for k in sys.argv[2:]]
