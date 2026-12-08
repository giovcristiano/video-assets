import librosa, numpy as np, sys, warnings; warnings.filterwarnings('ignore')
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # the project folder (works on any machine)
REPO = os.environ.get('VIDEO_ASSETS') or (os.path.dirname(ROOT) if os.path.isdir(os.path.join(os.path.dirname(ROOT), 'assets')) else '/home/claude/video-assets')
M=REPO+'/assets/music/'
n=sys.argv[1]; dur=float(sys.argv[2]) if len(sys.argv)>2 else None
y,sr=librosa.load(M+n+'.mp3',sr=22050,mono=True,duration=dur)
hop=2048
C=librosa.feature.chroma_cqt(y=librosa.effects.harmonic(y),sr=sr,hop_length=hop)
C=C/(np.linalg.norm(C,axis=0,keepdims=True)+1e-9)
w=int(1.0*sr/hop)  # compare 1s before vs 1s after
nov=np.zeros(C.shape[1])
for i in range(w,C.shape[1]-w):
    a=C[:,i-w:i].mean(1); b=C[:,i:i+w].mean(1); nov[i]=1-np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)+1e-9)
r=librosa.feature.rms(y=y,frame_length=4096,hop_length=hop)[0]; db=20*np.log10(r+1e-7)
pk=librosa.util.peak_pick(nov,pre_max=w,post_max=w,pre_avg=w*2,post_avg=w*2,delta=.02,wait=w*2)
names=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
out=[]
for i in pk:
    b=C[:,i:i+w*2].mean(1); top=np.argsort(b)[::-1][:3]
    out.append((round(i*hop/sr,2),round(float(nov[i]),2),int(round(db[min(i+w,len(db)-1)])),'-'.join(names[t] for t in sorted(top))))
print(n); 
for o in out: print('  ',o)
