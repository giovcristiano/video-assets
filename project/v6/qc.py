import numpy as np, soundfile as sf, json, sys, librosa, warnings; warnings.filterwarnings('ignore')
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
import os; R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; TL=json.load(open(R+'rm/src/v6.json'))
st={k:sf.read(R+f'v6/v6_mix{"" if k=="mix" else "_"+k}.wav')[0].mean(1) for k in ('mix','vo','music','sfx')}; SR=48000
def d(x,a,b): s=x[int(a*SR):int(b*SR)]; return int(round(20*np.log10(np.sqrt(np.mean(s**2))+1e-7)))
print('  t   vo  mus  sfx  mix')
for t in np.arange(0,TL['total'],1.0):
    sc=[s['name'] for s in TL['scenes'] if s['start']<=t<s['start']+s['dur']]
    print(f"{t:5.0f} {d(st['vo'],t,t+1):4d} {d(st['music'],t,t+1):4d} {d(st['sfx'],t,t+1):4d} {d(st['mix'],t,t+1):4d}  {sc[0] if sc else ''}")
vo=st['vo']; e=np.sqrt(np.convolve(vo**2,np.ones(2400)/2400,'same')); print('no-narration share', round(float((e<10**(-45/20)).mean()),3))
fig,ax=plt.subplots(4,1,figsize=(30,14),sharex=True)
for a,(k,x) in zip(ax,st.items()):
    Sm=librosa.feature.melspectrogram(y=x.astype(np.float32),sr=SR,n_fft=4096,hop_length=1024,n_mels=96,fmax=12000)
    a.imshow(librosa.power_to_db(Sm,ref=1.0),origin='lower',aspect='auto',extent=[0,len(x)/SR,0,96],vmin=-70,vmax=10,cmap='magma'); a.set_ylabel(k)
    for s in TL['scenes']:
        a.axvline(s['start'],color='w',lw=.6,alpha=.6)
        if k=='mix': a.text(s['start']+.1,88,s['name'],color='w',fontsize=8)
        for c,v in s['cues'].items():
            if not c.startswith(('L_','E_')): a.axvline(s['start']+v,color='c',lw=.4,alpha=.6)
ax[-1].set_xticks(np.arange(0,130,5)); plt.tight_layout(); plt.savefig(R+'v6/qc.png',dpi=70)
