"""Prüfungen am 3D-Modell: Maße, Vollständigkeit, Seiten, Ansätze, Gelenke, Gefäß- und Nervenverläufe.
Ausgabe: pruefung.json (Liste von Prüfungen mit Sollwert, Istwert, Quelle, Ergebnis)."""
import pickle,json,re,nerven,numpy as np
from scipy.spatial import cKDTree,ConvexHull
from scipy.spatial.distance import pdist
R=pickle.load(open('netze2.pkl','rb'));E=[]
V=lambda *n:np.concatenate([R[x]['v'] for x in n])
def L(*n):v=V(*n);return float(pdist(v[ConvexHull(v).vertices]).max()*1000)
def vol(*n):
    s=0
    for x in n:v,t=R[x]['v'],R[x]['t'];v=v-v.mean(0);s+=abs(np.einsum('ij,ij->',v[t[:,0]],np.cross(v[t[:,1]],v[t[:,2]]))/6)
    return s*1e6
def dm(n):return 2e3*np.median(nerven.radius(R[n]['v'],R[n]['t'])[0])   # Durchmesser senkrecht zum Verlauf, Median
def schnitt(n):   # Median der Querschnittsflächen (mm²) in neun waagerechten Schnitten, für flache, senkrecht laufende Nerven
    import trimesh
    v,t=R[n]['v'],R[n]['t'];m=trimesh.Trimesh(v,t,process=False);lo,hi=v[:,1].min(),v[:,1].max();o=[]
    for f in np.linspace(.15,.85,9):
        s=m.section([0,1,0],[0,lo+f*(hi-lo),0])
        if s is None:continue
        q=[]
        for e in s.discrete:a=e[:,[0,2]];w=a-a.mean(0);q.append(abs(np.sum(w[:-1,0]*w[1:,1]-w[1:,0]*w[:-1,1]))/2e-6)
        o.append(max(q))
    return float(np.median(o))
def ab(a,b):return float(cKDTree(V(*b) if isinstance(b,tuple) else V(b)).query(V(*a) if isinstance(a,tuple) else V(a))[0].min()*1000)
def p(art,name,ist,ok,soll,q='',ids=()):E.append(dict(art=art,name=name,ist=ist,ok=ok if ok is None else bool(ok),soll=soll,q=q,ids=list(ids)))
S='skeletal.';C='cardiovascular.';N='nervous.';W='visceral.'
# ---- Maße: (Kennung, Name, von, bis, Quelle); Knochen: Mittel ± 2 SD bzw. veröffentlichte Spanne
JOA='https://onlinelibrary.wiley.com/doi/full/10.1111/joa.12041';FEM='https://pmc.ncbi.nlm.nih.gov/articles/PMC8811676';ST='https://www.ncbi.nlm.nih.gov/books/'
def mass(ids,name,ist,a,b,e,q):p('Maß',name,f'{ist:.4g} {e}',a<=ist<=b,f'{a:g} bis {b:g} {e}',q,ids)
for s,t in(('_r','rechts'),('_l','links')):
    mass([S+'femur'+s],'Oberschenkelknochen, Länge '+t,L(S+'femur'+s),392,490,'mm',FEM)
    for n,d,m,sd in(('humerus','Oberarmknochen',317.1,24.1),('radius','Speiche',229.2,23.8),('ulna','Elle',245.8,22.6),('tibia','Schienbein',354.9,29.3),('fibula','Wadenbein',353.3,28.7)):mass([S+n+s],f'{d}, Länge {t}',L(S+n+s),round(m-2*sd),round(m+2*sd),'mm',JOA)
    mass([W+'renal_cortex'+s],'Niere, Länge '+t,L(W+'renal_cortex'+s),100,120,'mm',ST+'NBK482385')
    mass([W+'ureter'+s],'Harnleiter, Länge '+t,L(W+'ureter'+s),220,300,'mm',ST+'NBK532980')
    v=V(N+'sclera'+s);mass([N+'sclera'+s],'Augapfel, Querdurchmesser '+t,float(np.ptp(v[:,0])*1000),21,27,'mm','https://onlinelibrary.wiley.com/doi/10.1155/2014/503645')
    for n,d,a,b in(('common_iliac_artery','Arteria iliaca communis',8.9,11.8),('external_iliac_artery','Arteria iliaca externa',7.2,10.3),('femoral_artery','Arteria femoralis',5.2,10.2),('popliteal_artery','Arteria poplitea',4.9,6.9),('anterior_tibial_artery','Arteria tibialis anterior',3.1,4.2),('posterior_tibial_artery','Arteria tibialis posterior',3.0,3.8)):mass([C+n+s],f'{d}, Durchmesser {t}',dm(C+n+s),a,b,'mm','https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0197559')
    mass([N+'sciatic_nerve'+s],'Nervus ischiadicus, Querschnitt '+t,schnitt(N+'sciatic_nerve'+s),27,96,'mm²','https://journals.lww.com/md-journal/fulltext/2022/07010/cross_sectional_area_reference_values_for.22.aspx')
    r=dm(N+'median_nerve'+s);mass([N+'median_nerve'+s],'Nervus medianus, Querschnitt '+t,np.pi*r*r/4,4,10.5,'mm²','https://pmc.ncbi.nlm.nih.gov/articles/PMC8596614')
    r=dm(N+'ulnar_nerve'+s);mass([N+'ulnar_nerve'+s],'Nervus ulnaris, Querschnitt '+t,np.pi*r*r/4,2,9,'mm²','https://pmc.ncbi.nlm.nih.gov/articles/PMC8596614')
RA='https://pubs.rsna.org/doi/full/10.1148/radiol.2021204183'
mass([W+'liver'],'Leber, Volumen',vol(W+'liver'),824.5,1700,'cm³',RA);mass(['lymphoid.spleen'],'Milz, Volumen',vol('lymphoid.spleen'),81.1,322,'cm³',RA)
mass([W+'gallbladder'],'Gallenblase, Länge',L(W+'gallbladder'),70,100,'mm',ST+'NBK459288');mass([W+'trachea'],'Luftröhre, Länge',L(W+'trachea'),100,130,'mm','https://pmc.ncbi.nlm.nih.gov/articles/PMC5900092')
mass([W+'oesophagus'],'Speiseröhre, Länge',L(W+'oesophagus'),230,300,'mm','https://humananatomy.host.dartmouth.edu/BHA/public_html/part_4/chapter_21.html')
A='https://pmc.ncbi.nlm.nih.gov/articles/PMC3644324'
for n,d,m in(('ascending_aorta','Aufsteigende Aorta',34.1),('thoracic_aorta','Absteigende Brustaorta',25.8),('abdominal_aorta','Bauchaorta',19.3)):mass([C+n],d+', Durchmesser',dm(C+n),round(m*.8,1),round(m*1.2,1),'mm (Mittel ± 20 %)',A)
# ---- Vollständigkeit
al=lambda r:[x for x in R if re.search(r,x)]
for name,r,n in(('Halswirbel',r'skeletal\.(atlas_c1|axis_c2|vertebra_c\d)$',7),('Brustwirbel',r'skeletal\.vertebra_t\d+$',12),('Lendenwirbel',r'skeletal\.vertebra_l\d$',5),('Rippen',r'skeletal\.\w+_rib_[lr]$',24),('Handwurzelknochen je Hand',r'skeletal\.(scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate)_bone_r$',8),('Mittelhandknochen je Hand',r'metacarpal_bone_r$',5),('Fingerglieder je Hand',r'skeletal\..*phalanx_of.*hand_r$',14),('Fußwurzelknochen je Fuß',r'skeletal\.(talus|calcaneus|navicular_bone|cuboid_bone|\w+_cuneiform_bone)_r$',7),('Zehenglieder je Fuß',r'skeletal\..*phalanx_of.*foot_r$',14),('Zähne',r'skeletal\.(upper|lower)_.*(incisor|canine|molar)',32)):
    k=[x for x in al(r) if 'costal' not in x];p('Anzahl',name,len(k),len(k)==n,n)
# ---- Seiten und Lage (links im Körper = +x, vorne = +z)
f=[x for x in R if x[-2:] in('_l','_r') and (V(x)[:,0].mean()>0)!=(x[-1]=='l')];p('Lage','Alle Teile mit Seitenangabe liegen auf ihrer Seite',f'{len([x for x in R if x[-2:] in("_l","_r")])-len(f)} richtig, {len(f)} falsch',not f,'0 falsch','',f)
m=lambda *n:V(*n).mean(0)
lage=[('Leber liegt überwiegend rechts',m(W+'liver')[0]<0),('Milz liegt links',m('lymphoid.spleen')[0]>0),('Rechte Niere steht tiefer als die linke',m(W+'renal_cortex_r')[1]<m(W+'renal_cortex_l')[1]),('Herz liegt mehrheitlich links der Mitte',m(C+'left_ventricle',C+'right_ventricle')[0]>0),('Rechte Herzkammer liegt vor der linken',m(C+'right_ventricle')[2]>m(C+'left_ventricle')[2]),
('Bauchaorta liegt links der unteren Hohlvene',m(C+'abdominal_aorta')[0]>m(C+'inferior_vena_cava_abdominal_part')[0]),('Speiseröhre liegt hinter der Luftröhre',m(W+'oesophagus')[2]<m(W+'trachea')[2]),('Wurmfortsatz liegt rechts',m(W+'vermiform_appendix')[0]<0),('Linke Vena brachiocephalica ist länger als die rechte',L(C+'left_brachiocephalic_vein')>L(C+'right_brachiocephalic_vein')),('Linke Nierenvene ist länger als die rechte',L(C+'left_renal_vein')>L(C+'right_renal_vein')),('Wirbel C1 bis L5 in richtiger Reihenfolge',(np.diff([m(x)[1] for x in [S+'atlas_c1',S+'axis_c2']+[S+f'vertebra_c{i}' for i in range(3,8)]+[S+f'vertebra_t{i}' for i in range(1,13)]+[S+f'vertebra_l{i}' for i in range(1,6)]])<0).all()),
('Rippe 1 bis 12 in richtiger Reihenfolge',(np.diff([V(S+f'{o}_rib_r')[V(S+f'{o}_rib_r')[:,2].argmin(),1] for o in 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split()])<0).all())]
# Nerven
def bei(n,y,d=.004):v=V(n);w=v[abs(v[:,1]-y)<d];return w.mean(0) if len(w) else None
for s,sg,t in(('_r',-1,'rechts'),('_l',1,'links')):
    h=V(S+'humerus'+s);k=h[h[:,1]<h[:,1].min()+.05];ep=k[(k[:,0]*sg).argmin()];q=bei(N+'ulnar_nerve'+s,ep[1]);lage.append((f'Nervus ulnaris zieht hinter dem Epicondylus medialis vorbei, {t}',q is not None and q[2]<ep[2]))
    y=(h[:,1].min()+h[:,1].max())/2;v=V(N+'radial_nerve'+s);w=v[abs(v[:,1]-y)<.05];ss=[(x[2]<bei(S+'humerus'+s,x[1])[2]) for x in w];lage.append((f'Nervus radialis läuft hinter dem Humerusschaft, {t}',np.mean(ss)>.5))
    r=V('muscular.flexor_retinaculum_of_wrist'+s);c=V(S+'capitate_bone'+s,S+'lunate_bone'+s);v=V(N+'median_nerve'+s,N+'common_palmar_digital_branches_of_median_nerve'+s);w=v[(v[:,1]>r[:,1].min())&(v[:,1]<r[:,1].max())]
    n=r.mean(0)-c.mean(0);n/=np.linalg.norm(n);pr=(w-c.mean(0))@n;lage.append((f'Nervus medianus liegt im Karpaltunnel zwischen Handwurzel und Retinaculum flexorum, {t}',len(w)>0 and 0<np.median(pr)<np.percentile((r-c.mean(0))@n,75)))
    pi='muscular.piriformis_muscle'+s;v=V(N+'sciatic_nerve'+s);b=V(pi);o=v[v[:,1]>v[:,1].max()-.02].mean(0);q=b[abs(b[:,0]-v[v[:,1].argsort()[-len(v)//6:]][:,0].mean())<.012];lage.append((f'Nervus ischiadicus tritt unterhalb des Musculus piriformis aus, {t}',ab(N+'sciatic_nerve'+s,pi)<8 and v[:,1].mean()<b[:,1].min()))
    fb=V(S+'fibula'+s);v=V(N+'common_fibular_nerve'+s);lage.append((f'Nervus fibularis communis liegt am Hals des Wadenbeins, {t}',ab(N+'common_fibular_nerve'+s,S+'fibula'+s)<8 and v[:,1].min()>fb[:,1].max()-.06))
    y=V(S+'femur'+s)[:,1].max()-.01;a=bei(C+'femoral_artery'+s,y,.02);n_=bei(N+'femoral_nerve'+s,y,.02);ve=[x for x in(C+'femoral_vein'+s,) if x in R];vv=bei(ve[0],y,.02) if ve else None
    if a is not None and n_ is not None and vv is not None:lage.append((f'Leiste von außen nach innen: Nerv, Arterie, Vene, {t}',n_[0]*sg>a[0]*sg>vv[0]*sg))
for n,o in lage:p('Lage',n,'ja' if o else 'nein',o,'ja')
# ---- Gelenke: Abstand der Knochenoberflächen
for s,t in(('_r','rechts'),('_l','links')):
    for a,b,d in((S+'femur'+s,S+'hip_bone'+s,'Hüftgelenk'),(S+'femur'+s,S+'tibia'+s,'Kniegelenk'),(S+'femur'+s,S+'patella'+s,'Femoropatellargelenk'),(S+'tibia'+s,S+'talus'+s,'Oberes Sprunggelenk'),(S+'humerus'+s,S+'scapula'+s,'Schultergelenk'),(S+'humerus'+s,S+'ulna'+s,'Ellenbogengelenk'),(S+'radius'+s,S+'scaphoid_bone'+s,'Handgelenk'),(S+'clavicle'+s,S+'manubrium_of_sternum','Sternoklavikulargelenk'),(S+'mandible',S+'temporal_bone'+s,'Kiefergelenk')):
        g=ab(a,b);p('Gelenk',f'{d} {t}, kleinster Knochenabstand',f'{g:.1f} mm',g<8,'unter 8 mm (eigene Schwelle)')
# ---- Gefäße: Anschluss an das vorgeschaltete Gefäß
k=[('ascending_aorta','aortic_arch'),('aortic_arch','thoracic_aorta'),('thoracic_aorta','abdominal_aorta'),('aortic_arch','brachiocephalic_trunk'),('brachiocephalic_trunk','right_common_carotid_artery'),('brachiocephalic_trunk','right_subclavian_artery'),('aortic_arch','left_common_carotid_artery'),('aortic_arch','left_subclavian_artery'),('abdominal_aorta','coeliac_trunk'),('coeliac_trunk','splenic_artery'),('coeliac_trunk','common_hepatic_artery'),('abdominal_aorta','superior_mesenteric_artery'),('abdominal_aorta','inferior_mesenteric_artery'),('abdominal_aorta','left_renal_artery'),('abdominal_aorta','right_renal_artery'),('hepatic_portal_vein_2','splenic_vein'),('hepatic_portal_vein_2','superior_mesenteric_vein'),('superior_vena_cava','left_brachiocephalic_vein'),('superior_vena_cava','right_brachiocephalic_vein'),('inferior_vena_cava_abdominal_part','left_renal_vein'),('inferior_vena_cava_abdominal_part','right_renal_vein')]
for s in('_r','_l'):
    q='right' if s=='_r' else 'left';k+=[(q+'_common_carotid_artery','internal_carotid_artery'+s),(q+'_common_carotid_artery','external_carotid_artery'+s),(q+'_subclavian_artery','axillary_artery'+s),(q+'_subclavian_artery','vertebral_artery'+s),('abdominal_aorta','common_iliac_artery'+s),('vertebral_artery'+s,'basilar_artery')]+[(a+s,b+s) for a,b in(('axillary_artery','brachial_artery'),('brachial_artery','radial_artery'),('brachial_artery','ulnar_artery'),('common_iliac_artery','external_iliac_artery'),('common_iliac_artery','internal_iliac_artery'),('external_iliac_artery','femoral_artery'),('femoral_artery','deep_femoral_artery'),('femoral_artery','popliteal_artery'),('popliteal_artery','anterior_tibial_artery'),('popliteal_artery','posterior_tibial_artery'))]
for a,b in k:
    g=ab(C+a,C+b);p('Gefäß',f'{a} → {b}',f'{g:.1f} mm',g<3,'Lücke unter 3 mm (eigene Schwelle)','',[C+a,C+b])
kn=[]
for s in('_r','_l'):kn+=[(a+s,b+s) for a,b in(('sciatic_nerve','tibial_nerve'),('sciatic_nerve','common_fibular_nerve'),('common_fibular_nerve','deep_fibular_nerve'),('common_fibular_nerve','superficial_fibular_nerve'),('radial_nerve','deep_branch_of_radial_nerve'),('radial_nerve','superficial_branch_of_radial_nerve'),('median_nerve','common_palmar_digital_branches_of_median_nerve'),('ulnar_nerve','superficial_branch_of_ulnar_nerve'),('superficial_branch_of_ulnar_nerve','deep_branch_of_ulnar_nerve'))]
for a,b in kn:g=ab(N+a,N+b);p('Nerv',f'{a} → {b}',f'{g:.1f} mm',g<3,'Lücke unter 3 mm (eigene Schwelle)','',[N+a,N+b])
# ---- Ursprung und Ansatz: berührter Knochen gegen Lehrbuch (Gray 1918 / OpenStax)
import fasern as F
kno=[x for x in R if x.startswith(S)];kv=np.concatenate([R[x]['v'] for x in kno]);ki=np.repeat(np.arange(len(kno)),[len(R[x]['v']) for x in kno]);KT=cKDTree(kv)
def knochen(P):
    z={}
    for q in P:
        d,i=KT.query(q['v'])
        for x,e in zip(ki[i],d):
            if e<.006:n=re.sub('_[lr]$','',kno[x].split('.')[1]);z[n]=z.get(n,0)+1
    s=sum(z.values()) or 1;return{k for k,c in z.items() if c>.08*s}
SOLL={'biceps_brachii':('scapula','radius'),'brachialis':('humerus','ulna'),'brachioradialis':('humerus','radius'),'triceps_brachii':('scapula humerus','ulna'),'coracobrachialis':('scapula','humerus'),'supraspinatus':('scapula','humerus'),'infraspinatus':('scapula','humerus'),'teres_minor':('scapula','humerus'),'teres_major':('scapula','humerus'),'subscapularis':('scapula','humerus'),'pronator_teres':('humerus ulna','radius'),'pronator_quadratus':('ulna','radius'),'supinator':('humerus ulna','radius'),'flexor_carpi_radialis':('humerus','metacarpal'),'flexor_carpi_ulnaris':('humerus ulna','pisiform hamate metacarpal'),'extensor_carpi_ulnaris':('humerus ulna','metacarpal'),'extensor_carpi_radialis_longus':('humerus','metacarpal'),'sartorius':('hip_bone','tibia'),'gracilis':('hip_bone','tibia'),'rectus_femoris':('hip_bone','patella tibia'),'vastus_lateralis':('femur','patella tibia'),'vastus_medialis':('femur','patella tibia'),'semitendinosus':('hip_bone','tibia'),'semimembranosus':('hip_bone','tibia'),'biceps_femoris':('hip_bone femur','fibula tibia'),'gluteus_maximus':('hip_bone sacrum coccyx','femur'),'gluteus_medius':('hip_bone','femur'),'gluteus_minimus':('hip_bone','femur'),'piriformis':('sacrum hip_bone','femur'),'adductor_longus':('hip_bone','femur'),'adductor_brevis':('hip_bone','femur'),'adductor_magnus':('hip_bone','femur'),'pectineus':('hip_bone','femur'),'psoas_major':('vertebra','femur'),'iliacus':('hip_bone sacrum','femur'),'tibialis_anterior':('tibia','cuneiform metatarsal'),'tibialis_posterior':('tibia fibula','navicular cuneiform cuboid metatarsal'),'fibularis_longus':('fibula tibia','cuneiform metatarsal'),'fibularis_brevis':('fibula','metatarsal'),'soleus':('tibia fibula','calcaneus'),'gastrocnemius':('femur','calcaneus'),'plantaris':('femur','calcaneus'),'popliteus':('femur','tibia'),'sternocleidomastoid':('sternum clavicle','temporal occipital'),'pectoralis_minor':('rib','scapula'),'pectoralis_major':('clavicle sternum rib','humerus'),'subclavius':('rib','clavicle'),'serratus_anterior':('rib','scapula'),'masseter':('zygomatic maxilla temporal','mandible'),'temporalis':('temporal parietal frontal sphenoid','mandible'),'levator_scapulae':('atlas axis vertebra','scapula'),'rhomboid_major':('vertebra','scapula'),'deltoid':('clavicle scapula','humerus')}
INS=F.INS;gl=lambda a,s:all(any(w in b for w in s.split()) for b in a)
for mu,(o,e) in SOLL.items():
    w=[q for q in INS if re.search(r'(^|_)'+mu.replace('_',r'_(?:\w+_)?')+r'(_|$)',q['id'].split('.')[1]) and q['id'].endswith('_r') and not re.search('bursa',q['id'])]
    O=knochen([q for q in w if F.ist_ursprung(q['id'])]);I=knochen([q for q in w if not F.ist_ursprung(q['id'])])
    if not O and not I:p('Ansatz',mu,'keine Ansatzflächen im Modell',None,f'{o} → {e}');continue
    ok=(not O or gl(O,o)) and (not I or gl(I,e));p('Ansatz',mu,f"{', '.join(sorted(O)) or '–'} → {', '.join(sorted(I)) or '–'}",ok,f'{o} → {e}','',[q['id'] for q in w])
# Liegen alle Ansatzflächen auf Knochen oder Knorpel?
d=[(q['id'],float(np.median(KT.query(q['v'])[0])*1000)) for q in INS];x=np.array([a[1] for a in d]);p('Ansatz','Alle Ansatzflächen: mittlerer Abstand zum Knochen',f'Median {np.median(x):.2f} mm; {int((x<3).sum())} von {len(x)} unter 3 mm',None,'')
json.dump(E,open('pruefung.json','w'),ensure_ascii=False,indent=1)
for e in E:
    if e['art']=='Maß' and e['ids'][0].startswith(N) and e['ids'][0].split('.')[1][:-2] in nerven.ZIEL:e['angepasst']=True
import collections
z=collections.defaultdict(collections.Counter)
for e in E:z[e['art']][e['ok']]+=1
print({k:dict(v) for k,v in z.items()})
for e in E:
    if not e['ok']:print(e['art'],'|',e['name'],'|',e['ist'],'| soll',e['soll'],e['ids'][:6] if e['art']!='Ansatz' else '')
