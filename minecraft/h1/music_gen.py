"""Original music beds through the ElevenLabs API (one take each, never retried):  python3 h1/music_gen.py name ...   -> music/raw/<name>.mp3, music/gens.json"""
import json, os, sys, urllib.request, urllib.error
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/music/raw'; os.makedirs(OUT, exist_ok=True)
P = {'mc_soft': 'Gentle, sparse ambient piano with soft warm pads, slow and contemplative, wistful and nostalgic, lots of space between notes, documentary underscore, instrumental only',
     'mc_bed': 'Warm, curious ambient electronic with soft plucked synths and light felt piano, a steady gentle pulse, hopeful and inventive, documentary underscore, instrumental only',
     'mc_tense': 'Uneasy low ambient drone with a slow pulsing synth bass, muted piano notes and soft ticking, tense but restrained, documentary underscore, instrumental only',
     'mc_rise': 'Uplifting ambient piano and soft strings slowly building with bright synth arpeggios, a sense of wonder and scale, cinematic documentary underscore, instrumental only'}
GF = f'{ROOT}/music/gens.json'; G = json.load(open(GF)) if os.path.exists(GF) else {}
for n in sys.argv[1:]:
    if os.path.exists(f'{OUT}/{n}.mp3'): print('have', n); continue
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192', data=json.dumps({'prompt': P[n], 'music_length_ms': 165000, 'model_id': 'music_v1', 'force_instrumental': True}).encode(),
                                 headers={'xi-api-key': 'proxy', 'Content-Type': 'application/json'})
    try: r = urllib.request.urlopen(req, timeout=900)
    except urllib.error.HTTPError as e: print('FAILED', n, e.code, e.read()[:400]); sys.exit(1)
    open(f'{OUT}/{n}.mp3', 'wb').write(r.read()); G[n] = {'prompt': P[n], 'len_s': 165, 'request_id': r.headers.get('request-id')}; json.dump(G, open(GF, 'w'), indent=1); print('ok', n, G[n]['request_id'])
