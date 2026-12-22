"""Namen (de/la) einsetzen und eine vereinfachte Lungenoberfläche aus Bronchialbaum + Lungengefäßen modellieren."""
import json,re,os,numpy as np
from scipy import ndimage as nd
from skimage import measure
W=os.path.dirname(os.path.abspath(__file__));M=os.environ.get('OUT','./modell/');A=json.load(open(M+'atlas.json'))
N={}
for i in range(5):N.update(json.load(open(f'{W}/namen/out{i}.json')))
FIX={'Capitate':['Kopfbein','Os capitatum'],'Hamate':['Hakenbein','Os hamatum'],'Lunate':['Mondbein','Os lunatum'],'Skin':['Haut','Cutis'],
'Anterior cusp of aortic valve':['Vordere Taschenklappe der Aortenklappe',''],'Posterior cusp of pulmonary valve':['Hintere Tasche der Pulmonalklappe',''],
'Anterior chamber of eyeball':['Vordere Augenkammer','Camera anterior bulbi'],'Platysma':['Halshautmuskel','Platysma'],'Fibula':['Wadenbein','Fibula']}
N.update(FIX)
G={}
for s,S in A['systems'].items():
  v=i=0
  for p in S['parts']:
    en=p.pop('en');side='l' if re.search(r'\bleft\b',en,re.I) else 'r' if re.search(r'\bright\b',en,re.I) else ''
    t=re.sub(r'\s+',' ',re.sub(r'\b(left|right)\b','',en,flags=re.I)).strip();t=t[0].upper()+t[1:]
    if s=='skin':t='Skin'
    de,la=N.get(t,[t,'']);
    if t.startswith('Intervertebral disk') :la='Discus intervertebralis'
    # Kammer/Vorhof-Seite in den Namen
    if side and re.search(r'(Kammer|Vorhof|Ventrikel)',de) and 'heart' in p['g']:de+=' links' if side=='l' else ' rechts'
    elif side:de+=' links' if side=='l' else ' rechts'
    p['d']=de
    if 'Flügelknorpel' in de:p['g']='skull'
    if la and la!=de:p['l']=la
    p['_v']=v;p['_i']=i;v+=p['n'];i+=p['m']
def pts(s,f,dense=True):
  S=A['systems'][s];b=open(M+s+'.bin','rb').read();V=np.frombuffer(b,'<u2',S['nv']*3).reshape(-1,3)/65535*(np.array(S['hi'])-S['lo'])+S['lo'];X=np.frombuffer(b,'<u2',S['ni'],S['nv']*6)
  out=[]
  for p in S['parts']:
    if f(p):
      P=V[p['_v']:p['_v']+p['n']];T=P[X[p['_i']:p['_i']+p['m']].astype(int).reshape(-1,3)]
      out+= [P]+[ (T*w[None,:,None]).sum(1) for w in np.random.default_rng(1).dirichlet([1,1,1],6)]
  return np.concatenate(out) if out else np.zeros((0,3))
h=.003;lo=np.array([-.19,1.0,-.17]);n=np.array([128,190,110])
def vox(P):
  g=np.zeros(n,bool);q=((P-lo)/h).round().astype(int);q=q[((q>=0)&(q<n)).all(1)];g[tuple(q.T)]=1;return g
heart=vox(pts('organs',lambda p:p['g']=='heart'));heart=nd.binary_fill_holes(nd.binary_closing(heart,iterations=3))
avoid=nd.binary_dilation(heart,iterations=1)
ribs=vox(pts('skeleton',lambda p:p['g'][:4] in('ribs','spin','ster','clav','scap')))
liv=nd.binary_fill_holes(nd.binary_closing(vox(pts('organs',lambda p:p['g'] in('liver','spleen','stomach','esophagus','trachea'))),iterations=3))
dia=vox(pts('muscles',lambda p:p['g']=='diaphragm'))
avoid|=nd.binary_dilation(ribs,iterations=2)|nd.binary_dilation(liv,iterations=2)|nd.binary_dilation(dia,iterations=2)
# Brustraum: unterhalb des Zwerchfells abschneiden
new=[]
for g,side,nm in(('lung_l','l','links'),('lung_r','r','rechts')):
  B=vox(pts('organs',lambda p:p['g']==g))
  d=nd.distance_transform_edt(~B)*h
  L=d<.030
  L=nd.binary_closing(L,iterations=8)&~avoid
  belowdia=np.zeros_like(L)
  top=np.where(dia.any(1),n[1]-1-dia[:,::-1].argmax(1),-1)
  yy=np.arange(n[1])[None,:,None];belowdia=yy<=(top[:,None,:]+1);L&=~belowdia
  lab,k=nd.label(nd.binary_opening(L,iterations=2));sz=nd.sum(L,lab,range(1,k+1));L=lab==1+np.argmax(sz)
  F=nd.gaussian_filter(L.astype(float),1.5);v,f,_,_=measure.marching_cubes(F,.5,step_size=2)
  v=v*h+lo;print(g,len(v),len(f),v.min(0),v.max(0),'Liter',L.sum()*h**3*1000);new.append((g,nm,v,f[:,::-1]))
S={'parts':[],'nv':0,'ni':0};allv=np.concatenate([x[2] for x in new]);lo2,hi2=allv.min(0),allv.max(0)
for g,nm,v,f in new:
  S['parts'].append(dict(k='pulmo_'+g[-1],g=g,c='#e8a7a0',n=len(v),m=f.size,d='Lungenoberfläche '+nm,l='Pulmo'));S['nv']+=len(v);S['ni']+=f.size
S['lo']=lo2.round(5).tolist();S['hi']=hi2.round(5).tolist()
open(M+'lungs.bin','wb').write(((allv-lo2)/(hi2-lo2)*65535).round().astype('<u2').tobytes()+np.concatenate([x[3].ravel() for x in new]).astype('<u2').tobytes())
A['systems']['lungs']=S
for q in A['systems'].values():
  for p in q['parts']:p.pop('_v',0);p.pop('_i',0)
json.dump(A,open(M+'atlas2.json','w'),ensure_ascii=False,separators=(',',':'))
gs={}
for s,q in A['systems'].items():
  for p in q['parts']:gs.setdefault(p['g'],set()).add(s)
print(len(gs),sorted(gs))
