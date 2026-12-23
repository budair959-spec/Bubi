import numpy as np,pickle,time
from multiprocessing import Pool
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
R=pickle.load(open('netze.pkl','rb'));K=48
import nerven
for _i,_r in R.items():
    if _i.startswith('nervous.') and _i.split('.')[1][:-2] in nerven.ZIEL:_r['v']=nerven.dicker(_i,_r['v'],_r['t']);_r['ve']=nerven.dicker(_i,_r['ve'],_r['te'])
rng=np.random.default_rng(1);u=(np.arange(K)+.5)/K;ph=np.arange(K)*2.399963;ro=np.sqrt(u);H=np.c_[ro*np.cos(ph),ro*np.sin(ph),np.sqrt(1-u)]
def norm(v,t):
    n=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);N=np.zeros_like(v)
    for a in range(3):np.add.at(N,t[:,a],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-20)
def eins(i):
    r=R[i];o={}
    for a,b,c in(('v','t','ao'),('ve','te','aoe')):
        v,t=r[a],r[b];n=norm(v,t);ce=v.mean(0);sc=rs.EmbreeScene();TriangleMesh(sc,(v-ce).astype('f4'),t.astype('i4'))
        h=np.where(np.abs(n[:,:1])>.9,[[0,1.,0]],[[1.,0,0]]);x=np.cross(h,n);x/=np.maximum(np.linalg.norm(x,axis=1,keepdims=True),1e-9);y=np.cross(n,x)
        d=(H[:,0][None,:,None]*x[:,None]+H[:,1][None,:,None]*y[:,None]+H[:,2][None,:,None]*n[:,None]).reshape(-1,3).astype('f4')
        def lauf(sg):
            q=d*sg;og=np.repeat(v-ce+n*2e-4*sg,K,0).astype('f4');w=sc.run(og,q,np.full(len(q),.05,'f4'),query='OCCLUDED');return (np.asarray(w)<0).reshape(-1,K).mean(1)
        p,m=lauf(1.),lauf(-1.);nc,co=connected_components(coo_matrix((np.ones(3*len(t)),(np.r_[t[:,0],t[:,1],t[:,2]],np.r_[t[:,1],t[:,2],t[:,0]])),(len(v),len(v))),False)
        f=np.bincount(co,m,nc)>np.bincount(co,p,nc)*1.02;fv=f[co];w=np.where(fv,m,p);t2=t.copy();ft=fv[t[:,0]];t2[ft]=t2[ft][:,::-1];o[b]=t2;o[c]=(w*255).astype('u1');continue
        og=np.repeat(v-ce+n*2e-4,K,0).astype('f4');w=sc.run(og,d,np.full(len(d),.05,'f4'),query='OCCLUDED');o[c]=((np.asarray(w)<0).reshape(-1,K).mean(1)*255).astype('u1')
    return i,o
if __name__=='__main__':
    t=time.time()
    with Pool(4) as p:
        for i,o in p.imap_unordered(eins,list(R),chunksize=16):R[i].update(o)
    print(round(time.time()-t),'s');a=R['skeletal.sphenoid_bone']['ao'];print(np.percentile(a,[1,10,50,90]),[int(R[x]['ao'].mean()) for x in('skeletal.femur_l','skeletal.femur_r','nervous.precentral_gyrus_l','regions.palm_l') if x in R])
    pickle.dump(R,open('netze2.pkl','wb'),4)
