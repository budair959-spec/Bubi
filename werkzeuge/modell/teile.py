import json,re,numpy as np,glob,pickle,collections
R=__import__('os').environ.get('QUELLE','quelle/releases/1.2.0/')
M=json.load(open(R+'manifest.json'));la={k:v['name'] for k,v in json.load(open(R+'names/la.json'))['entries'].items() if v.get('name')};en={k:v['name'] for k,v in json.load(open(R+'names/en.json'))['entries'].items()}
by={s['id']:s for s in M['structures']};m2s={s['meshes'][0]:s for s in M['structures'] if s.get('meshes')}
kind=[m['kind'] for m in M['materials']]
T={}
for q in('standard','economy'):
    for c in M['chunks']:
        f=f"roh/{q}-{re.sub(r'\W','_',c['id'])}-0";V=np.fromfile(f+'.v','<f4').reshape(-1,3);I=np.fromfile(f+'.i','<u4').reshape(-1,3);D=np.fromfile(f+'.id','<u4').reshape(-1,2)
        o=np.argsort(D[I[:,0],0],kind='stable');I=I[o];k=D[I[:,0],0];u,st=np.unique(k,return_index=True);en_=list(st[1:])+[len(k)]
        for m,a,b in zip(u,st,en_):
            t=I[a:b];vi,inv=np.unique(t,return_inverse=True);T.setdefault(int(m),{})[q]=(V[vi],inv.reshape(-1,3).astype('u4'),D[vi,1].astype('u2'))
pickle.dump(dict(T=T,M=M,la=la,en=en),open('teile.pkl','wb'),4)
print(len(T),sum(len(v)==2 for v in T.values()))
