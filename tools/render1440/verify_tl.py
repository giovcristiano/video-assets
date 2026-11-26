# compare rebuilt timelines with the shipped ones: every scene must start and last exactly as before; then keep the shipped sound cues (the mixes were made from them)
import json,sys
W=sys.argv[1]; O=sys.argv[2] if len(sys.argv)>2 else '/dev/shm/tycoon/orig_json'; bad=0; changed=[]
for n in range(1,15):
    a=json.load(open('%s/rs_p%d.json'%(O,n))); p='%s/rm/src/rs_p%d.json'%(W,n); b=json.load(open(p))
    if a['total']!=b['total'] or len(a['scenes'])!=len(b['scenes']): print('PART',n,'TOTAL/SCENE COUNT DIFFERS',a['total'],b['total']); bad+=1; continue
    for x,y in zip(a['scenes'],b['scenes']):
        if (x['name'],x['start'],x['dur'],x['enter'],x['lines'])!=(y['name'],y['start'],y['dur'],y['enter'],y['lines']): print('PART',n,'scene',x['name'],'TIMING DIFFERS',x['start'],x['dur'],'->',y['start'],y['dur']); bad+=1
        for k,v in x['cues'].items():
            if y['cues'].get(k)!=v: print('PART',n,'scene',x['name'],'cue',k,v,'->',y['cues'].get(k)); bad+=1
        if x['props']!=y['props']: changed.append((n,x['name'],round(x['start'],2),round(x['dur'],2)))
        if x['snd']!=y['snd']: y['snd']=x['snd']
    if [l['id'] for l in a['lines']]!=[l['id'] for l in b['lines']] or [l['start'] for l in a['lines']]!=[l['start'] for l in b['lines']]: print('PART',n,'LINES DIFFER'); bad+=1
    json.dump(b,open(p,'w'),indent=1)
print('timing problems:',bad); print('scenes with a changed picture:',len(changed)); json.dump(changed,open(W+'/changed.json','w'))
print(' '.join('p%d:%s'%(n,nm) for n,nm,_,_ in changed))
