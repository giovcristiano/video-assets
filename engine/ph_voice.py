"""Stand-in narration laid on Trevor's cues, for previewing the picture before his audio is in the workspace."""
import numpy as np, soundfile as sf, json, subprocess, os
from kokoro_onnx import Kokoro
MK = json.load(open('vo3/marks.json'))
TXT = {
 'a1': "Somewhere near you, there is a restaurant that sells about four million dollars of burgers and fries.", 'a2': "Every single year.",
 'b1': "So owning one should make you rich.", 'b2': "Right?", 'c1': "Well.",
 'k1': "To get the keys, you need between one and a half, and two point eight million dollars.",
 'k2': "And at least half a million of that has to be your own.", 'k2b': "Cash you didn't borrow.",
 'c2': "Then, from the day you open, a slice of every single sale leaves the building.",
 'd1': "Up to five percent, in royalties.", 'd2': "At least four percent, for advertising.", 'd3': "Every month.", 'd3b': "Whether you made a profit or not.",
 'e1': "And then, rent.", 'e2': "Paid to your landlord.", 'e3': "Who happens to be...", 'e4': "McDonald's.",
 'f1': "Because McDonald's doesn't make most of its money selling burgers.", 'f2': "It makes it from the people who do.",
 'f3': "Rent and royalties from franchisees are sixty-one percent of everything McDonald's brings in.",
 'g1': "So where do four million dollars actually go?", 'g2': "And how much is left for you?", 'h1': "Let's open the books.",
 'm1': "Forget the millions for a second.", 'm2': "Take one single dollar, handed over the counter, and follow it.",
 'n1': "About twenty-eight cents is gone before anyone clocks in.", 'n2': "Beef, buns, fries, cups and wrappers.",
 'o1': "Another forty-six cents runs the place.", 'o2': "The crew, the managers, the power bill, repairs, insurance, and that advertising fee.",
 'p1': "By McDonald's own numbers, a typical restaurant has about twenty-five cents left at this point.",
 'p2': "On four million in sales, that's about a million dollars.", 'p3': "Not bad.",
 'q1': "But you haven't paid McDonald's yet.", 'q2': "Rent and royalties take about fourteen cents of every dollar its American franchisees sell.",
 'q3': "That's the deal.", 'q3b': "They own the brand, and the ground you're standing on.", 'q3c': "You do the work.",
 'r1': "Which leaves you around eleven cents.", 'r2': "On four million dollars, that's roughly four hundred and fifty thousand dollars a year.",
 'r3': "Sounds like a lot.", 's1': "Except it isn't your salary.", 's2': "Out of it comes the loan you took to open the doors.",
 's2b': "Often more than a million dollars, plus interest.", 's3': "Then the remodels McDonald's expects you to pay for.", 's4': "Then tax.",
 't1': "And after twenty years, the franchise runs out.", 't1b': "In most cases, the land and the building were never yours.",
 'u1': "So one restaurant can make you comfortable.", 'u1b': "It won't make you rich.",
 'v1': "Which is why the average McDonald's franchisee doesn't own one.", 'v2': "They own nine.",
 'v3': "Nine restaurants, at that rate, is about four million dollars a year.", 'w1': "The same number we started with.",
 'w1b': "Except this time, it's yours.", 'x1': "The real money was never in owning a McDonald's.", 'x2': "It's in owning a lot of them.",
 'x3': "And that is a very different game.",
}
ids = [k for k in MK if k != 'END']
assert set(ids) == set(TXT), set(ids) ^ set(TXT)
k = Kokoro("models/kokoro-v1.0.onnx", "models/voices-v1.0.bin")
SR = 24000
out = np.zeros(int(181 * SR), np.float32)
worst = 1.0
for n, i in enumerate(ids):
    s, sr = k.create(TXT[i], voice="am_michael", speed=1.0, lang="en-us")
    s = s.astype(np.float32)
    idx = np.where(np.abs(s) > 0.01)[0]
    s = s[max(0, idx[0] - int(0.02 * sr)): idx[-1] + int(0.06 * sr)]
    nxt = MK[ids[n + 1]]['cue'] if n + 1 < len(ids) else 180.0
    slot = nxt - MK[i]['cue'] - 0.15
    rate = len(s) / SR / slot
    if rate > 1.0:
        rate = min(rate, 1.35); worst = max(worst, rate)
        sf.write('/tmp/l.wav', s, SR)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/l.wav', '-af', f'atempo={rate:.3f}', '/tmp/l2.wav'], check=True)
        s, _ = sf.read('/tmp/l2.wav'); s = s.astype(np.float32)
    a = int(MK[i]['cue'] * SR)
    out[a:a + len(s)] += s[:len(out) - a]
sf.write('vo3/ph_voice.wav', out[:180 * SR], SR)
print('worst speed-up', round(worst, 2))
