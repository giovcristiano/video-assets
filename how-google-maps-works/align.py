import json, sys, subprocess, numpy as np
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True)
    return np.frombuffer(r.stdout,np.float32)
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8')
out={}
for k in ['c0','c1','c2','c3','c4','c5','c6','c7']:
    segs,_=m.transcribe(load(f'audio/{k}.mp3'),word_timestamps=True,beam_size=3)
    out[k]=[(w.word.strip(),round(w.start,2),round(w.end,2)) for s in segs for w in s.words]
    print(k,len(out[k]),out[k][-1],flush=True)
json.dump(out,open('audio/words.json','w'))
