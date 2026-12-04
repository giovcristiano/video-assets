"""Narration through the ElevenLabs API (not the MCP): one take per chunk, never retried.   python3 h1/el_gen.py k01 [k02 ...]
Voice Michael C. Vincent (uju3wxzG5OhpWcoi3SMy), model eleven_v4, the voice's own saved settings. Uses /with-timestamps so every character's time comes back too.
Writes tts/ev/vincent/src/<k>.mp3 and <k>.align.json; logs request ids and characters used to tts/ev/vincent/gens.json. A chunk that already has its mp3 is skipped."""
import json, os, sys, base64, urllib.request, urllib.error
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = f'{ROOT}/tts/ev/vincent'; SRC = f'{D}/src'; os.makedirs(SRC, exist_ok=True)
VOICE, MODEL = 'uju3wxzG5OhpWcoi3SMy', 'eleven_v4'
GF = f'{D}/gens.json'; G = json.load(open(GF)) if os.path.exists(GF) else {}
for k in sys.argv[1:]:
    if os.path.exists(f'{SRC}/{k}.mp3'): print('have', k); continue
    text = open(f'{D}/{k}.txt').read().strip()
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_192',
        data=json.dumps({'text': text, 'model_id': MODEL}).encode(), headers={'xi-api-key': 'proxy', 'Content-Type': 'application/json'})
    try: r = urllib.request.urlopen(req, timeout=600)
    except urllib.error.HTTPError as e: print('FAILED', k, e.code, e.read()[:300]); sys.exit(1)   # stop: never retry a take on its own
    body = json.loads(r.read()); hdr = dict(r.headers)
    open(f'{SRC}/{k}.mp3', 'wb').write(base64.b64decode(body['audio_base64']))
    json.dump({'text': text, 'alignment': body.get('alignment'), 'normalized_alignment': body.get('normalized_alignment')}, open(f'{SRC}/{k}.align.json', 'w'))
    G[k] = {'request_id': hdr.get('request-id') or hdr.get('Request-Id'), 'chars': len(text), 'cost': hdr.get('x-character-count') or hdr.get('X-Character-Count')}
    json.dump(G, open(GF, 'w'), indent=1); print('ok', k, G[k])
