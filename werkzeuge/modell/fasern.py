# Schweißen, Faserverlauf, Umgebungsverdeckung -> roh2/
import numpy as np,re,pickle,json,sys,collections,time
from scipy import sparse as sp
from scipy.sparse.linalg import splu
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
import gruppen as G
from multiprocessing import Pool
D=G.D;T=D['T'];M=D['M'];kind=[m['kind'] for m in M['materials']]
FAS=np.array([k in('muscle','tendon') for k in kind]);TEN=np.array([k=='tendon' for k in kind])
def weld(v,t,m):
    k=np.round(v*1e6).astype('i8');_,f,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();t2=inv[t];ok=(t2[:,0]!=t2[:,1])&(t2[:,1]!=t2[:,2])&(t2[:,0]!=t2[:,2]);return v[f].astype('f8'),t2[ok],m[f]
STOP=set('origin insertion end muscle muscles l r of the tendon a'.split())
tok=lambda s:{w for w in s.split('_') if w not in STOP and not w.isdigit()}
P=G.machen();INS=[p for p in P if p['s']=='insertions']
ZUS={'common_flexor_tendon':['flexor_carpi_radialis','palmaris_longus','humero_ulnar_head_of_flexor_digitorum','humeral_head_of_flexor_carpi_ulnaris','superficial_head_of_pronator'],'common_extensor_tendon':['extensor_carpi_radialis_brevis','extensor_digitorum','extensor_digiti_minimi','humeral_head_of_extensor_carpi_ulnaris'],'iliopsoas_muscle':['iliacus_muscle','psoas_major'],'quadriceps_femoris_muscle':['rectus_femoris','vastus_'],'triceps_surae_muscle':['calcaneal_tendon','soleus','gastrocnemius'],'erector_spinae':['iliocostalis_lumborum','longissimus_thoracis','spinalis_thoracis']}
# Im Quellmodell vertauschte Bezeichnungen Ursprung/Ansatz, korrigiert nach Gray's Anatomy (1918)
TAUSCH=re.compile(r'(serratus_anterior|pectoralis_minor|sternocostal_head_of_pectoralis_major|(as|des)cending_part_of_trapezius|transverse_part_of_trapezius|scalenus_\w+|thyrohyoid|rectus_abdominis|rectus_(anterior|lateralis|posterior_m\w+)_capitis|obliquus_(superior|inferior)_capitis|longus_capitis|transverse_head_of_adductor_hallucis)_(muscle_)?(origin|insertion)|latissimus_dorsi_muscle_insertion|adductor_pollicis_insertion_[lr]$')
def ist_ursprung(id):q=id.split('.')[1];return('origin' in q)!=bool(TAUSCH.match(q))
def flecken(i):
    n=i.split('.')[1];sd=n[-2:] if n[-2:] in('_l','_r') else '';mt=tok(n);O,E=[],[]
    for p in INS:
        q=p['id'].split('.')[1]
        if sd and q[-2:]!=sd:continue
        pt=tok(q);b=re.sub(r'_(origin|insertion|end).*','',q)
        if not(pt and pt<=mt and not (mt-pt)&{'longus','brevis','profundus','superficialis','hallucis','pollicis','minimus','tertius','anterior','posterior'} or any(x in n for x in ZUS.get(b,[]))):continue
        (O if ist_ursprung(p['id']) else E).append(p)
    return O,E
def fasern(i,v,t):
    n=len(v);O,E=flecken(i);bc=np.full(n,np.nan);art=0
    def nah(L,r=.004):
        if not L:return np.zeros(n,bool)
        d,_=cKDTree(np.concatenate([p['v'] for p in L])).query(v);return d<r
    o,e=nah(O),nah(E);b=o&e
    if b.any():
        do,_=cKDTree(np.concatenate([p['v'] for p in O])).query(v);de,_=cKDTree(np.concatenate([p['v'] for p in E])).query(v);o&=~(b&(do>de));e&=~(b&(do<=de))
    ed=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]);A=sp.coo_matrix((np.ones(len(ed)),(ed[:,0],ed[:,1])),(n,n));nc,co=connected_components(A,False)
    beide=0
    for c in range(nc):
        w=np.where(co==c)[0];ho,he=o[w].any(),e[w].any()
        if ho and he:beide+=len(w)
        k=max(1,int(len(w)*.04))
        if ho:bc[w[o[w]]]=0
        if he:bc[w[e[w]]]=1
        if not ho or not he:
            if not ho and not he:
                x=v[w]-v[w].mean(0);a=np.linalg.svd(x,full_matrices=False)[2][0];s=x@a;s*=np.sign(a[np.abs(a).argmax()]);q=np.argsort(s);bc[w[q[:k]]]=0;bc[w[q[-k:]]]=1
            else:
                z=v[w[(o if ho else e)[w]]];d,_=cKDTree(z).query(v[w]);q=np.argsort(d);bc[w[q[-k:]]]=1 if ho else 0
    # Kotangens-Laplace
    p0,p1,p2=v[t[:,0]],v[t[:,1]],v[t[:,2]]
    def cot(a,b,c):
        x,y=b-a,c-a;return(x*y).sum(1)/np.maximum(np.linalg.norm(np.cross(x,y),axis=1),1e-12)
    W=np.concatenate([cot(p2,p0,p1),cot(p0,p1,p2),cot(p1,p2,p0)]);W=np.clip(W,.05,20);L=sp.coo_matrix((W,(ed[:,0],ed[:,1])),(n,n)).tocsr();L=L+L.T;L=sp.diags(np.asarray(L.sum(1)).ravel())-L
    fr=np.isnan(bc);u=np.where(fr,0,bc)
    if fr.any():
        S=splu((L[fr][:,fr]+sp.identity(fr.sum())*1e-9).tocsc());u[fr]=S.solve(-L[fr][:,~fr]@bc[~fr])
    # Elternpunkt je Ecke: Gefälle in Richtung u=0.5
    sg=np.where(u>=.5,-1.,1.);pa=np.full((n,2),-1);pw=np.zeros((n,2));best=np.full(n,-1.)
    for a,b,c in((0,1,2),(1,2,0),(2,0,1)):
        i0,i1,i2=t[:,a],t[:,b],t[:,c];e1,e2=v[i1]-v[i0],v[i2]-v[i0];d1,d2=u[i1]-u[i0],u[i2]-u[i0]
        g11,g12,g22=(e1*e1).sum(1),(e1*e2).sum(1),(e2*e2).sum(1);de=np.maximum(g11*g22-g12**2,1e-20);x=(g22*d1-g12*d2)/de;y=(g11*d2-g12*d1)/de
        s=sg[i0];x,y=x*s,y*s;gn=np.sqrt(np.maximum(x*x*g11+2*x*y*g12+y*y*g22,0));ok=(x>=-1e-9)&(y>=-1e-9)&(x+y>1e-9);z=np.maximum(x+y,1e-12);w2=np.clip(y/z,0,1)
        for j in np.where(ok&(gn>best[i0]))[0]:
            k=i0[j]
            if gn[j]>best[k]:best[k]=gn[j];pa[k]=i1[j],i2[j];pw[k]=1-w2[j],w2[j]
    ohne=np.where(pa[:,0]<0)[0]
    if len(ohne):
        B=(A+A.T).tocsr()
        for k in ohne:
            nb=B.indices[B.indptr[k]:B.indptr[k+1]]
            if len(nb):j=nb[np.argmax(u[nb]*sg[k])];pa[k]=j,j;pw[k]=1,0
            else:pa[k]=k,k;pw[k]=1,0
    up=(u[pa]*pw).sum(1);xp=(v[pa]*pw[:,:,None]).sum(1);kreuz=(up-.5)*(u-.5)<=0;f=np.clip((.5-u)/np.where(np.abs(up-u)<1e-9,1,up-u),0,1);B0=v+f[:,None]*(xp-v);kreuz|=np.abs(up-u)<1e-9
    S=np.where(kreuz[:,None],B0,v.copy())
    for _ in range(600):
        S2=np.where(kreuz[:,None],B0,(S[pa]*pw[:,:,None]).sum(1));d=np.abs(S2-S).max();S=S2
        if d<2e-6:break
    return S,beide/n
def bekannt(i,v):
    # Muskeln mit lehrbuchmäßig bekanntem Verlauf, den Ursprung/Ansatz im Datensatz nicht hergeben
    n=i.split('.')[1];x,y,z=v.T;N=np.zeros(len(v))
    if 'intercostal_muscles' in n:
        zc=.0;phi=np.arctan2(np.abs(x),-(z-zc));r=np.hypot(x,z-zc);k=1 if 'external' in n else -1;return np.c_[.12*phi+k*y,N,r*.3]
    if 'orbicularis_oris' in n:return np.c_[np.hypot((x-0)/1.7,y-y.mean()),N,z*.2]
    if 'orbicularis_oculi' in n:
        a=(x.min()+x.max())/2,(y.min()+y.max())/2;return np.c_[np.hypot((x-a[0])/((x.max()-x.min())/(y.max()-y.min())),y-a[1]),N,z*.2]
    if 'external_anal_sphincter' in n:return np.c_[np.hypot(x,z-z.mean()),y,N]
    if 'pharyngeal_constrictor' in n:return np.c_[y,N,N]
def eins(i):
    s=G.by[i];q=T[s['meshes'][0]];v,t,m=weld(*q['standard']);ve,te,me=weld(*q['economy']);r=dict(v=v,t=t,m=m,ve=ve,te=te,me=me)
    if s['system']!='insertions' and FAS[m].any() and s['system']in('muscular','nervous','visceral') and len(v)>8:
        try:
            S=bekannt(i,v);b=-1
            if S is None:
                S,b=fasern(i,v,t);O,E=flecken(i);r['ein']=bool(O or E)
            c=S.mean(0);r['S']=S-c;_,j=cKDTree(v).query(ve);r['Se']=r['S'][j];r['b']=b
        except Exception as e:r['fehler']=repr(e)
    return i,r
if __name__=='__main__':
    t0=time.time();ids=[p['id'] for p in P]
    if len(sys.argv)>1:ids=[x for x in ids if re.search(sys.argv[1],x)]
    with Pool(4) as po:R=dict(po.imap_unordered(eins,ids,chunksize=8))
    print(len(R),round(time.time()-t0),'s','Fehler',[(i,r['fehler']) for i,r in R.items() if 'fehler' in r][:9])
    F=[r['b'] for r in R.values() if 'b' in r];print('mit Fasern',len(F),'beide Ansätze (>50% der Fläche)',sum(b>.5 for b in F),'keine',sum(b==0 for b in F))
    print('Ecken std',sum(len(r['v']) for r in R.values()),'eco',sum(len(r['ve']) for r in R.values()),'Dreiecke',sum(len(r['t']) for r in R.values()),sum(len(r['te']) for r in R.values()))
    if len(sys.argv)<2:pickle.dump(R,open('netze.pkl','wb'),4)
