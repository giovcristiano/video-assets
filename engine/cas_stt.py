"""Word times for a take without spending credits or context: faster-whisper on the local machine (small.en),
written to cas/stt/t<n>.json in the same shape as an ElevenLabs Scribe words file. usage: gas_stt.py 3 4 5 ...
It writes numbers its own way and can drop a whole sentence (it did once, in take 5): gas_align.py reports any
sentence it cannot match; re-run that stretch on its own and add the words by hand."""
import sys, json, subprocess
import numpy as np
from faster_whisper import WhisperModel
ROOT = '/tmp/nteco'
m = WhisperModel('small.en', device='cpu', compute_type='int8')
for n in sys.argv[1:]:
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{ROOT}/cas/trevor/cas_trevor_part{n}.mp3', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
    segs, info = m.transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True, beam_size=5, vad_filter=False, condition_on_previous_text=True)
    words = [dict(text=w.word.strip(), type='word', start=round(w.start, 3), end=round(w.end, 3)) for s in segs for w in s.words]
    json.dump(dict(words=words, source='faster-whisper small.en'), open(f'{ROOT}/cas/stt/t{n}.json', 'w'))
    print(n, len(words), 'words', flush=True)
