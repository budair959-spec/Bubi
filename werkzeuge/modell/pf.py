import pickle,collections,re,sys
D=pickle.load(open('teile.pkl','rb'));M,en=D['M'],D['en'];by={s['id']:s for s in M['structures']}
def pfad(s):
    r=[]
    while s.get('parent') in by:s=by[s['parent']];r.append(s['id'].split('.')[-1])
    return r[::-1]
if __name__=='__main__':
  for sy,a,b in[('muscular',1,4),('joints',1,4),('visceral',1,4),('lymphoid',1,4)]:
    c=collections.defaultdict(set)
    for s in M['structures']:
        if s['system']==sy and s.get('meshes'):c[re.sub(r'_[lr]\b','','/'.join(pfad(s)[a:b]))].add(re.sub(r'_[lr]$','',s['id'].split('.')[-1]))
    print('##',sy)
    for k,v in c.items():print(k,'|',len(v),','.join(sorted(v))[:170 if sy!='visceral' else 330])
  print(next(s for s in M['structures'] if s['id']=='nervous.eyeball_l' or s.get('issues')))
# --- Seitenfehler im Quellmodell beheben (Teil liegt auf der falschen Körperseite) ---
import numpy as _np
KORR={'getauscht':[],'gespiegelt':[]}
def _korr():
    T=D['T'];x={s['id']:float(T[s['meshes'][0]]['standard'][0][:,0].mean()) for s in M['structures'] if s.get('meshes')}
    f=lambda i:(i.endswith('_l') and x[i]<-.002) or (i.endswith('_r') and x[i]>.002)
    for i in x:
        if not f(i) or i=='nervous.vagus_nerve_x_r':continue
        j=i[:-1]+('r' if i[-1]=='l' else 'l')
        if j in x and f(j):
            if i[-1]=='l':a,b=by[i]['meshes'][0],by[j]['meshes'][0];T[a],T[b]=T[b],T[a];KORR['getauscht'].append(i[:-2])
        else:
            a=by[i]['meshes'][0];T[a]={q:(v*_np.array([-1,1,1],'f4'),t[:,::-1].copy(),m) for q,(v,t,m) in T[a].items()};KORR['gespiegelt'].append(i)
_korr()
