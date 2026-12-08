import librosa, numpy as np, sys, json, os, warnings;
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # the project folder (works on any machine)
REPO = os.environ.get('VIDEO_ASSETS') or (os.path.dirname(ROOT) if os.path.isdir(os.path.join(os.path.dirname(ROOT), 'assets')) else '/home/claude/video-assets')
import warnings; warnings.filterwarnings('ignore')
idx={x['id']:x for x in json.load(open(ROOT+'/v6/sfx_index.json'))}
for i in sys.argv[1:]:
    x=idx[i]; y,sr=librosa.load(REPO+'/'+x['file'],sr=22050,mono=True)
    h=220; r=librosa.feature.rms(y=y,frame_length=441,hop_length=h)[0]; db=20*np.log10(r+1e-7); pk=db.max()
    on=np.argmax(db>pk-30)*h/sr; pt=np.argmax(db)*h/sr; end=(len(db)-np.argmax(db[::-1]>pk-30))*h/sr
    d=r[3:]-r[:-3]; at=np.argmax(d)*h/sr
    cen=librosa.feature.spectral_centroid(y=y,sr=sr).mean()
    lo=np.sqrt(np.mean(librosa.effects.preemphasis(y)**2)); 
    S=np.abs(librosa.stft(y,n_fft=2048))**2; f=librosa.fft_frequencies(sr=sr,n_fft=2048); sub=10*np.log10(S[f<120].sum()/S.sum()+1e-9)
    n=12; env=[round(float(db[int(k*len(db)/n):int((k+1)*len(db)/n)].max()-pk)) for k in range(n)]
    print(f"{i:>5} {x['title'][:36]:<36} dur {len(y)/sr:5.2f} on {on:5.2f} atk {at:5.2f} peak {pt:5.2f} end {end:5.2f} cen {cen:5.0f} sub {sub:5.1f} env {env}")
