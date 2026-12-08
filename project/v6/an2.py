import librosa, numpy as np, sys, warnings; warnings.filterwarnings('ignore')
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # the project folder (works on any machine)
REPO = os.environ.get('VIDEO_ASSETS') or (os.path.dirname(ROOT) if os.path.isdir(os.path.join(os.path.dirname(ROOT), 'assets')) else '/home/claude/video-assets')
M=REPO+'/assets/music/'
for n in sys.argv[1:]:
    y,sr=librosa.load(M+n+'.mp3',sr=11025,mono=True,duration=240)
    h,p=librosa.effects.hpss(y)
    blk=sr*4; k=len(y)//blk
    db=lambda z:[int(round(20*np.log10(np.sqrt(np.mean(z[i*blk:(i+1)*blk]**2))+1e-7))) for i in range(k)]
    cen=librosa.feature.spectral_centroid(y=y,sr=sr,hop_length=512)[0]; cb=[int(cen[int(i*blk/512):int((i+1)*blk/512)].mean()/10) for i in range(k)]
    print(n,'(4s blocks)'); print(' tot ',db(y)); print(' perc',db(p)); print(' cen/10',cb)
