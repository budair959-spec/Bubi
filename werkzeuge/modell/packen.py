import numpy as np,pickle,json,gzip,base64,os,re,collections,shutil
from multiprocessing import Pool
import gruppen as G
R=pickle.load(open('netze2.pkl','rb'));P=G.machen();M=G.M
kinds=['bone','cartilage','muscle','tendon','ligament','fascia','artery','vein','nerve','organ','gland','mucosa','brain','skin','lymph','fluid','eye','tooth','insertion','hair','other']
Z=os.environ.get('ZIEL','../../daten')
def enc(L,fein):
    A=[[] for _ in range(3)];mat,ao,S,I=[],[],[],[]
    zz=lambda d:np.where(d>=0,2*d,-2*d-1).astype('u2')
    dl=lambda q:zz(np.diff(q.astype('i4'),prepend=0))
    for p in L:
        r=R[p['id']];v,t,m,a=(r['v'],r['t'],r['m'],r['ao']) if fein else (r['ve'],r['te'],r['me'],r['aoe']);s=r.get('S' if fein else 'Se')
        t=t.reshape(-1);u,f=np.unique(t,return_index=True);o=u[np.argsort(f)];inv=np.full(len(v),-1);inv[o]=np.arange(len(o));t=inv[t];v=v[o]
        lo,hi=p['lo'],p['hi'];q=np.round((v-lo)/p['gr']*16383).clip(0,16383).astype('i4')
        for c in range(3):A[c].append(dl(q[:,c]))
        mat.append(m[o].astype('u1'));ao.append(a[o])
        if s is not None:
            w=np.round(s[o]/2e-5).clip(-32767,32767).astype('i4');S.append(np.stack([dl(w[:,c]) for c in range(3)]))
        h=np.maximum.accumulate(np.r_[-1,t])[:-1]+1;I.append((h-t).astype('u2'));p['N' if fein else 'n']=len(o);p['M' if fein else 'm']=len(t)
    st=lambda x:x.astype('<u2').view('u1').reshape(-1,2).T.tobytes()
    raw=b''.join(st(np.concatenate(x)) for x in A)+np.concatenate(mat).tobytes()+np.concatenate(ao).tobytes()
    if S:S=np.concatenate(S,1);raw+=b''.join(st(S[c]) for c in range(3))
    raw+=st(np.concatenate(I));return base64.b64encode(gzip.compress(raw,9,mtime=0)).decode()
EXTRA={'visceral.pleura':'pleura','visceral.greater_omentum':'peritoneum','visceral.lesser_omentum':'peritoneum','visceral.mesocolon':'peritoneum','visceral.meso_appendix':'peritoneum','nervous.falx_cerebri':'meninges','nervous.tentorium_cerebelli_l':'meninges','nervous.tentorium_cerebelli_r':'meninges','nervous.spinal_dura':'meninges','cardiovascular.superficial_dorsal_veins_of_penis':'veins_pelvis'}
import nerven
# Bestandene Maß- und Ansatzprüfungen je Teil als kurzer Text
PR={}
for e in json.load(open('pruefung.json')):
    if e['ok'] and not e.get('angepasst') and e['art']=='Maß':
        for i in e['ids']:PR.setdefault(i,[]).append(re.sub(' (rechts|links)$','',e['name']).split(', ')[1]+' '+e['ist'].replace('.',',').split(' (')[0]+', veröffentlicht '+e['soll'].replace('.',','))
def main():
    Q=collections.OrderedDict((s,collections.defaultdict(list)) for s in 'skin organs skeleton vessels nerves lymph joints fascia muscles insertions'.split());nr={}
    P[:]=[p for p in P if 'hairs' not in p['id'] and 'eyelash' not in p['id']]
    for p in P:
        r=R[p['id']];v=r['v'];p['lo'],p['hi']=np.minimum(v.min(0),r['ve'].min(0)),np.maximum(v.max(0),r['ve'].max(0));p['gr']=float(max((p['hi']-p['lo']).max(),1e-4))
        if p['s']!='insertions':
            g=EXTRA.get(p['id'],p['g'])
            if 'dura' in p['id'] or 'falx' in p['id'] or 'tentorium' in p['id']:g='meninges'
            if re.search('segment_of_liver',p['id']):g='liver_segments'
            if g in('pleura','peritoneum','meninges') or g.startswith('fasciae'):p['s']='fascia'
            if g.startswith('joint_'):p['s']='joints'
            if g=='teeth':p['s']='skeleton'
            if g=='skull' and p['s']=='organs':p['s']='skeleton'
            if g=='brachiocephalic':pass
            if p['id']=='cardiovascular.brachiocephalic_trunk':g='arteries_thorax'
            if g=='ear':p['s']='organs'
            if g in G.PAAR:
                g+='_'+(p['se'] or('l' if v[:,0].mean()>0 else 'r'))
            p['g']=g
        Q[p['s']][p['g']].append(p)
    # Gruppen mit Teilen in mehreren Systemen
    sg=collections.defaultdict(set)
    for s in Q:
        for g in Q[s]:sg[g].add(s)
    print({g:s for g,s in sg.items() if len(s)>1})
    idx={}
    for s in Q:
        for g in Q[s]:
            for p in Q[s][g]:idx[p['id']]=len(idx)
    for d in('grund','fein'):shutil.rmtree(f'{Z}/{d}',ignore_errors=True);os.makedirs(f'{Z}/{d}')
    A=dict(stoffe=[[kinds.index(m['kind']),m['color']] for m in M['materials']],arten=kinds,systems={});ges=[0,0]
    for s in Q:
        L=[p for g in Q[s] for p in Q[s][g]];b=enc(L,0);json.dump(b,open(f'{Z}/grund/{s}.json','w'));ges[0]+=len(b);print(s,len(L),'Teile',round(len(b)/1e6,2),'MB')
        for g in Q[s]:
            b=enc(Q[s][g],1);json.dump(b,open(f'{Z}/fein/{g}.json','w'));ges[1]+=len(b)
        T=[]
        for p in L:
            r=R[p['id']];o=dict(g=p['g'],n=p['n'],m=p['m'],N=p['N'],M=p['M'],o=[round(float(x),5) for x in p['lo']],q=round(p['gr'],5))
            if s=='insertions':
                o['e']=0 if F.ist_ursprung(p['id']) else 1;ms=[idx[i] for i in R if i in idx and i.startswith('muscular') and any(p['id']==x['id'] for x in MF.get(i,()))]
                o['z']=ms
            else:
                o['d']=p['d'];o['l']=p['l'];o['i']=p['id']
                w=PR.get(p['id']);
                if w:o['w']=w
                if p['id'].split('.')[1][:-2] in nerven.ZIEL and p['id'].startswith('nervous.'):o['k']=2;o['b']='nerv'
                elif w:o['k']=1
                elif s in('lymph','fascia') or re.search('bursa|sheath|retinacul',p['id']):o['k']=3
                else:o['k']=2
                if p.get('iss') and p['id']!='visceral.liver':o['a']=p['iss'][0]
            if 'S' in r:o['f']=3 if r['b']==-1 else 2 if r['b']>.5 else 1 if r.get('ein') else 0;o['f']+=1
            T.append(o)
        A['systems'][s]=T
    # Knochen, die eine Gruppe beim Betrachten begleiten (Abstand der Netze)
    from scipy.spatial import cKDTree
    gp={g:np.concatenate([R[p['id']]['v'] for p in Q[s][g]]) for s in Q for g in Q[s] if s!='insertions'}
    bn=[g for g in Q['skeleton'] if g!='teeth'];bt={g:cKDTree(gp[g]) for g in bn};an=collections.defaultdict(list)
    for p in P:
        if p['s']=='insertions':
            for i in MF:
                if any(p['id']==x['id'] for x in MF[i]):an[next(q['g'] for q in P if q['id']==i)].append(p['v'])
    A['kontext']={}
    for s in Q:
        if s in('insertions','skeleton','skin','organs'):continue
        for g in Q[s]:
            if g in('meninges','peritoneum','coronary_arteries','pulmonary_vessels'):continue
            v=np.concatenate(an[g]) if an.get(g) else gp[g];r={'muscles':.005,'joints':.004}.get(s,.02);k=[]
            for b in bn:
                d=bt[b].query(v,distance_upper_bound=r)[0];c=np.isfinite(d).sum()
                if c>max(6,len(v)*(.012 if s in('muscles','joints') else .06)):k.append(b)
            if g.startswith('joint_shoulder'):k+=[x for x in('humerus'+g[-2:],) if x not in k]
            m=re.match(r'(nerves|arteries|veins)_(arm|leg)_([lr])$',g)
            if m:k+=[x+m[3] for x in(['humerus_','forearm_','hand_','scapula_','clavicle_'] if m[2]=='arm' else ['femur_','lower_leg_','patella_','foot_']) if x+m[3] not in k]
            if k:A['kontext'][g]=k
    A['kontext']['heart']=['coronary_arteries'];A['kontext']['coronary_arteries']=['heart']
    H=2.85;A['blick']={'brain':1.1,'skull':-.5,'eye_l':.6,'eye_r':-.6,'ear_l':1.2,'ear_r':-1.2,'back_muscles_l':H,'back_muscles_r':-H,'trapezius_l':H,'trapezius_r':-H,'gluteal_l':2.5,'gluteal_r':-2.5,'hamstrings_l':H,'hamstrings_r':-H,'calf_l':H,'calf_r':-H,'rotator_cuff_l':H,'rotator_cuff_r':-H,'shoulder_muscles_l':H,'shoulder_muscles_r':-H,'spinal_cord':H,'cerebellum':H,'scapula_l':H,'scapula_r':-H,'neck_muscles_l':.9,'neck_muscles_r':-.9,'joint_spine':2.5,'kidney_l':.2,'kidney_r':-.2,'face_muscles_l':.6,'face_muscles_r':-.6,'lung_l':.6,'lung_r':-.6,'foot_l':.8,'foot_r':-.8,'joint_foot_l':1.2,'joint_foot_r':-1.2,'foot_muscles_l':1,'foot_muscles_r':-1}
    json.dump(A,open(f'{Z}/atlas.json','w'),ensure_ascii=False,separators=(',',':'))
    print('grund',ges[0]/1e6,'fein',ges[1]/1e6,'atlas',os.path.getsize(f'{Z}/atlas.json')/1e6,'Gruppen',len(sg),max((os.path.getsize(f'{Z}/fein/{f}')/1e6,f) for f in os.listdir(f'{Z}/fein')))
if __name__=='__main__':
    import fasern as F
    MF={i:(lambda x:x[0]+x[1])(F.flecken(i)) for i in R if i.startswith('muscular.') and 'S' in R[i]}
    main()
