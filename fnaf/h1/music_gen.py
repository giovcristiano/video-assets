"""Original music beds through the ElevenLabs Music API (one take each, never re-generated):  python3 h1/music_gen.py"""
import requests, os, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{ROOT}/music/raw'; os.makedirs(OUT, exist_ok=True)
BEDS = {
 'fn_tense': 'Instrumental documentary underscore, slow dark tension: low synth drone, distant metallic clanks, sparse muted piano notes, ticking clock texture, 70 bpm, no melody hook, no vocals, leaves room for narration',
 'fn_box':   'Instrumental eerie lullaby underscore: a slightly detuned toy music box playing an original simple waltz, soft tape hiss, warm low pad underneath, unsettling but gentle, no vocals, documentary bed',
 'fn_soft':  'Instrumental melancholic documentary underscore: solo felt piano with soft strings, reflective and hopeful, slow, intimate, no percussion, no vocals, leaves room for narration',
 'fn_rise':  'Instrumental documentary underscore, building momentum: pulsing analog synth arpeggio, steady kick, rising strings, optimistic and driving, 100 bpm, no vocals, leaves room for narration',
 'fn_drone': 'Instrumental horror documentary bed: deep sub drone, fluorescent light hum, faint electrical buzz, slow heartbeat-like low pulse, very sparse, no melody, no vocals',
}
for k, prompt in BEDS.items():
    f = f'{OUT}/{k}.mp3'
    if os.path.exists(f): print('exists', k); continue
    r = requests.post('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192', headers={'xi-api-key': 'proxy', 'Content-Type': 'application/json'},
                      json={'prompt': prompt, 'music_length_ms': 120000, 'model_id': 'music_v1', 'force_instrumental': True}, timeout=900)
    print(k, r.status_code, r.headers.get('content-type'), len(r.content), r.text[:300] if r.status_code != 200 else '')
    if r.status_code == 200: open(f, 'wb').write(r.content)
