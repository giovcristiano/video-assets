import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
VOICE, SPEED = "bm_george", 0.84
k = Kokoro("/home/claude/sleep/models/kokoro-v1.0.onnx", "/home/claude/sleep/models/voices-v1.0.bin")
SENT = [
 ("Four and a half billion years ago, the Earth was young, and it was not alone.", 1.2),
 ("Another world, about the size of Mars, was travelling on a path that crossed our own.", 1.2),
 ("Scientists call it Theia.", 1.3),
 ("When the two collided, the impact melted the surface of both worlds, and threw a vast ring of molten rock into orbit.", 1.3),
 ("Slowly, that glowing ring came together.", 1.0),
 ("And from it, the Moon was born.", 2.4),
 ("In those early days, the Moon was much closer than it is now.", 1.1),
 ("Seen from the young Earth, it would have filled a huge part of the sky.", 1.1),
 ("The tides it raised were enormous.", 1.0),
 ("And the Earth itself spun much faster, so a whole day lasted only a handful of hours.", 2.4),
 ("Over billions of years, the Earth and the Moon have slowly shaped each other.", 1.1),
 ("The Earth's pull has slowed the Moon's spin, until it turns exactly once for every trip around us.", 1.2),
 ("That's why, no matter where you are, or what night you look up, you always see the same face.", 1.1),
 ("The far side is always turned away, quietly facing the stars.", 2.4),
 ("There is no wind on the Moon, and no rain.", 1.1),
 ("So the footprints left by astronauts more than fifty years ago are still there, just as they were made.", 1.1),
 ("Unless a tiny meteorite happens to land on one, they could last for millions of years.", 1.3),
 ("The astronauts left small mirrors behind as well.", 1.0),
 ("Even now, observatories on Earth fire lasers at them, and time how long the light takes to come back.", 2.2),
 ("And those measurements tell us something gentle, and a little strange.", 1.2),
 ("The Moon is leaving.", 1.5),
 ("Very slowly. About three point eight centimetres every year.", 0.9),
 ("Roughly as fast as your fingernails grow.", 1.2),
 ("In around six hundred million years, it will be too far away to cover the Sun completely, and the last total eclipse will pass across the Earth.", 2.6),
 ("But for now, it's still here.", 1.2),
 ("Lighting the oceans. Pulling the tides in, and letting them go.", 1.2),
 ("Keeping us company, the way it has on every night there has ever been.", 1.6),
 ("So let your breathing slow, and let the Moon keep watch for a while.", 0.0),
]
LEAD = 4.6; sr = 24000
out = [np.zeros(int(LEAD * sr), np.float32)]; t = LEAD; marks = []
for text, pause in SENT:
    a, sr = k.create(text, voice=VOICE, speed=SPEED, lang="en-gb")
    a = a.astype(np.float32)
    thr = 0.01 * np.abs(a).max(); idx = np.where(np.abs(a) > thr)[0]
    a = a[max(0, idx[0] - 600): idx[-1] + 2400]
    marks.append({"text": text, "start": round(t, 3), "end": round(t + len(a) / sr, 3)})
    out.append(a); t += len(a) / sr
    out.append(np.zeros(int(pause * sr), np.float32)); t += pause
y = np.concatenate(out); y = y / np.abs(y).max() * 0.89
sf.write("/home/claude/sleep/audio/vo4.wav", y, sr)
json.dump({"dur": round(len(y) / sr, 3), "marks": marks}, open("/home/claude/sleep/audio/vo4.json", "w"), indent=1)
for i, m in enumerate(marks): print(i, m["start"], m["end"], m["text"][:50])
print(len(y) / sr)
