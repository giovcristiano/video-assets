"""Original music beds through the ElevenLabs Music API (one take each, never re-generated):  python3 h1/music_gen.py"""
import requests, os, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/music/raw'; os.makedirs(OUT, exist_ok=True)
BEDS = {
 'ss_run':   'Instrumental upbeat documentary underscore with an urban street feel: laid-back hip-hop drum groove, warm bass, playful plucked synth and light vinyl texture, 95 bpm, optimistic and energetic, no vocals, no lead melody hook, leaves room for narration',
 'ss_soft':  'Instrumental warm reflective documentary underscore: soft electric piano, gentle lo-fi beat brushed lightly, mellow bass, hopeful and nostalgic, slow, no vocals, leaves room for narration',
 'ss_tense': 'Instrumental documentary underscore with quiet tension: muted pulsing synth bass, ticking hi-hats, low strings, minor key, restrained, building curiosity, no vocals, leaves room for narration',
 'ss_rise':  'Instrumental documentary underscore building momentum: bright funky guitar chops, punchy drums, rising synth pads, celebratory and driving, 105 bpm, no vocals, leaves room for narration',
 'ss_city':  'Instrumental modern city documentary bed: airy synth chords, deep soft kick, shimmering arpeggio, smooth and confident, night-time city mood, 90 bpm, no vocals, leaves room for narration',
}
for k, prompt in BEDS.items():
    f = f'{OUT}/{k}.mp3'
    if os.path.exists(f): print('exists', k); continue
    r = requests.post('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192', headers={'xi-api-key': 'proxy', 'Content-Type': 'application/json'},
                      json={'prompt': prompt, 'music_length_ms': 120000, 'model_id': 'music_v1', 'force_instrumental': True}, timeout=900)
    print(k, r.status_code, r.headers.get('content-type'), len(r.content), r.text[:300] if r.status_code != 200 else '')
    if r.status_code == 200: open(f, 'wb').write(r.content)
