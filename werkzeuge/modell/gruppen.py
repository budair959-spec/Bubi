# Gruppen + Namen + Seite je Struktur
import json,re,collections
from pf import *
import numpy as np
T,la=D['T'],D['la'];N=json.load(open('de/alle.json'))
UE={ # geprüfte Korrekturen: en -> (de, la)
'Superior lateral brachial cutaneous nerve':('Nervus cutaneus brachii lateralis superior','Nervus cutaneus brachii lateralis superior'),
'?x':('Nicht benannte Arterie (Name im Quellmodell unlesbar)',''),'????????':('Nicht benannte Herzvene (Name im Quellmodell unlesbar)',''),
"Inferior vein of left ventricle (//Posterior '')":('Vermutlich hintere Vene der linken Kammer (Name im Quellmodell beschädigt)','Vena ventriculi sinistri posterior'),
'Ascending branch of left colic artery':('Aufsteigender Ast der linken Kolonarterie',None),'Descending branch of left colic artery':('Absteigender Ast der linken Kolonarterie',None),
'(Opponens digiti minimi muscle of foot)':('Kleinzehengegensteller',None),'Opponens digiti minimi muscle of hand':('Kleinfingergegensteller',None),'Opponens pollicis muscle':('Daumengegensteller',None),
'Left colic artery':('Linke Kolonarterie',None),'Right colic artery':('Rechte Kolonarterie',None),'Right colic vein':('Rechte Kolonvene',None),'Left gastric artery':('Linke Magenarterie',None),
'Anterior papillary muscle of right ventricle':('Vorderer Papillarmuskel der rechten Kammer',None),'Septal papillary muscle of right ventricle':('Septaler Papillarmuskel der rechten Kammer',None),
'Inferior papillary muscle of right ventricle':('Hinterer Papillarmuskel der rechten Kammer',None),'Inferior papillary muscle of left ventricle':('Hinterer Papillarmuskel der linken Kammer',None),
'Left atrium':('Linker Vorhof','Atrium sinistrum'),'Right atrium':('Rechter Vorhof','Atrium dextrum'),'Left ventricle':('Linke Herzkammer','Ventriculus sinister'),'Right ventricle':('Rechte Herzkammer','Ventriculus dexter'),
'Left coronary artery':('Linke Herzkranzarterie','Arteria coronaria sinistra'),'Right coronary artery':('Rechte Herzkranzarterie','Arteria coronaria dextra'),
'Anterior circumflex humeral artery':('Arteria circumflexa humeri anterior',None),'Anterior circumflex humeral vein':('Vena circumflexa humeri anterior',None),'Posterior circumflex humeral artery':('Arteria circumflexa humeri posterior',None),
'Scaphoid bone':('Kahnbein der Hand','Os scaphoideum'),'Navicular bone':('Kahnbein des Fußes','Os naviculare'),
'Navicular tuberosity':(None,None),'Epicranial aponeurosis':('Sehnenhaube (Galea aponeurotica)',None),
'Inferior extensor retinaculum of ankle':('Unteres Streckerhalteband am Fuß','Retinaculum musculorum extensorum pedis inferius'),'Superior extensor retinaculum of ankle':('Oberes Streckerhalteband am Fuß','Retinaculum musculorum extensorum pedis superius'),
'Flexor retinaculum of ankle':('Beugerhalteband am Fuß','Retinaculum musculorum flexorum pedis'),'Flexor retinaculum of wrist':('Karpalband (Retinaculum flexorum)','Retinaculum musculorum flexorum manus'),'Extensor retinaculum of wrist':('Streckerhalteband der Hand','Retinaculum musculorum extensorum manus'),
'Superficial investing cervical fascia':('Oberflächliches Blatt der Halsfaszie','Lamina superficialis fasciae cervicalis'),
'Jejunum':('Leerdarm und Krummdarm','Jejunum et ileum'),'Posterior segment of liver (I)':('Schwanzlappen der Leber (Segment I)',None),
'Musculophrenic artery':('Arteria musculophrenica',None),'Internal pudendal vein':('Vena pudenda interna',None),
'Biceps':(None,None),'Superior mesenteric artery':('Obere Eingeweidearterie',None),'Superior mesenteric vein':('Obere Eingeweidevene',None),
'Central canal\'':('Zentralkanal',None),'Central canal':('Zentralkanal',None),'Perionyx':('Nagelwall (Perionyx)',None),'Perionyx (foot)':('Nagelwall der Zehe',None),
'Brachialis muscle':('Musculus brachialis (Armbeuger)',None),'Scapula':('Schulterblatt',None),'Mammary region':('Brustdrüsenregion',None),'Plantar arch':('Arterieller Fußsohlenbogen',None),'Arcuate artery':('Bogenarterie des Fußes',None)}
def seite(s):
    i=s['id'];e=en[i]
    if i.endswith('_l'):return'l'
    if i.endswith('_r'):return'r'
    m=re.search(r'\b(left|right)\b',e.lower())
    if m:return m[1][0]
    p=' '.join(pfad(s));m=re.search(r'(left|right)_(common_carotid|subclavian)',p)
    if m and s['system']=='cardiovascular':return m[1][0]
    return''
kn=re.compile('x')
def R(*L):return[(re.compile(a),b) for a,b in L]
MUS=R(('calcaneal_tendon','calf'),(r'infrapatellar|prepatellar|patellar_ret|anserine|semimembranosus_bursa|tuberosity_of_tibia|meniscopatellar','joint_knee'),(r'bursa.*(deltoid|acromial|coracobrach|infraspin|teres|trapezius|subdeltoid)|subacromial|subdeltoid|intertubercular','joint_shoulder'),(r'bicipitoradial|triceps_brachii_muscle$|bursa_of_triceps','joint_elbow'),(r'bursa.*(calcan|malleol|tibialis_anterior)|calcaneal_bursa','joint_foot'),(r'bursa','joint_hip'),
 (r'tendon_sheaths_of_upper','fasciae_arm'),(r'tendon_sheaths_of_lower','fasciae_leg'),('fasciae_of_upper','fasciae_arm'),('fasciae_of_lower|iliopectineal_arch','fasciae_leg'),('fasciae/|fasciae_of','fasciae_trunk'),
 ('extra_ocular','eye'),('muscles_of_tongue','tongue'),('masticatory','face_muscles'),('superficial_muscles_of_head','face_muscles'),('soft_palate','pharynx'),('laryngeal_muscles','larynx'),('pharyngeal_muscles','pharynx'),('muscles_of_neck|suboccipital','neck_muscles'),
 ('trapezius_muscle','trapezius'),('spinotransversales','neck_muscles'),('dorsal_part_of_mus','back_muscles'),('muscles_of_abdomen','abdominal_muscles'),('/diaphragm$','diaphragm'),('pectoral|subclavius|serratus_ant','chest_muscles'),('muscles_of_thorax','intercostals'),('pelvic_part','pelvic_floor'),
 ('deltoid','deltoid'),('teres_major','shoulder_muscles'),('scapulohumeral','rotator_cuff'),('compartment_of_arm','upper_arm_muscles'),('compartment_of_forearm','forearm_muscles'),('muscles_of_hand','hand_muscles'),
 ('gluteal_muscles','gluteal'),('iliopsoas_muscle','iliopsoas'),('(lateral|medial)_patellar','joint_knee'),('anterior_compartment_of_thigh','quadriceps'),('medial_compartment_of_thigh','adductors'),('posterior_compartment_of_thigh','hamstrings'),('posterior_compartment_of_leg','calf'),('compartment_of_leg','shin_muscles'),('muscles_of_foot','foot_muscles'),('.','fasciae_trunk'))
SK=R(('teeth','teeth'),('auditory_oss','ear'),('laryngeal_cart','larynx'),('hyoid','larynx'),('mandible','mandible'),('cranium|extracran|nasal_cart','skull'),('cervical_vert|/(atlas|axis)','spine_cervical'),('thoracic_vert','spine_thoracic'),('lumbar_vert','spine_lumbar'),('sacrum|coccyx|hip_bone|pelvic_girdle','pelvis'),('/ribs|costal_cart','ribs'),('sternum','sternum'),('clavicle','clavicle'),('/scapula','scapula'),('/humerus','humerus'),('/(radius|ulna)_','forearm'),('free_part_of_upper','hand'),('bones_of_foot','foot'),('/femur','femur'),('/patella','patella'),('/(tibia|fibula)_','lower_leg'),('.','skull'))
JO=R(('temporomandibular','joint_jaw'),('joints_of_skull','joint_jaw'),('vertebral_col|costovert|iliolumbar','joint_spine'),('laryngeal','larynx'),('thoracic_joints','joint_thorax'),
 ('pelvic_girdle','joint_pelvis'),('pectoral_girdle|glenohum|glenoid|coracohum|transverse_humeral','joint_shoulder'),('hip_joint|acetab|iliofem|ischiofem|pubofem|zona_orb|head_of_femur|frenula','joint_hip'),
 ('elbow|annular_lig|quadrate_lig|ulnar_collateral_ligament_[lr]|radial_collateral_ligament_[lr]|ulnar_collateral_ligament$|radial_collateral_ligament$','joint_elbow'),('interosseous_membrane_of_forearm|oblique_cord','joint_elbow'),('joints_of_upper','joint_hand'),
 ('menisc|knee|cruciate|fibular_collateral|tibial_collateral|popliteal|popliteofib|fibular_head|superior_tibiofib|infrapatellar|patellar','joint_knee'),('joints_of_lower','joint_foot'),('.','joint_spine'))
VI=R(('stomach|omentum/|lesser_omentum|greater_omentum','stomach'),('meso','colon'),('appendix','appendix'),('large_intestine','colon'),('oesophagus','esophagus'),('small_intestine','small_intestine'),('bile_duct|gallbladder','gallbladder'),('liver','liver'),('pancrea','pancreas'),('salivary|parotid|submandib','salivary_glands'),('gingiva','teeth'),('tongue','tongue'),('mouth|soft_palate|uvula','pharynx'),('pharyn','pharynx'),('hypophysis','pituitary'),('pineal','brain'),('suprarenal','adrenal'),('thyroid','thyroid'),('prostate','prostate'),('genital','reproductive'),('epiglottis','larynx'),('lungs|pleura','lung'),('nose','skull'),('trachea$','trachea'),('main_bronchus','bronchi'),('bronchi','lung'),('kidney|renal|calices','kidney'),('ureter$|ureter_[lr]$','ureter'),('urethra|bladder','bladder'),('.','stomach'))
NE=R(('sense_organs/eye','eye'),('sense_organs/ear|auditory_tube','ear'),('optic_nerve|cranial_nerves','cranial_nerves'),('accessory_nerve_xi','cranial_nerves'),('cerebellum','cerebellum'),('brainstem','brainstem'),('cerebrum|meninges/dura/|falx|tentorium|choroid','brain'),('spinal_cord|spinal_dura|root_of_spinal|roots_of_nerves|spinal_ganglion|ganglia/','spinal_cord'),('brachial_plexus','nerves_arm'),('lumbosacral_plexus|lumbar_nerves','nerves_leg'),('.','nerves_trunk'))
CO='coronary|cardiac_v|arteries_of_heart'
VE=R(('valvular|/heart','heart'),(CO,'coronary_arteries'),('pulmonary','pulmonary_vessels'),('intrarenal','kidney'),('inferior_vena_cava_[a-z]*_part$','vena_cava_inferior'),('superior_vena_cava$','vena_cava_superior'),('/(abdominal_aorta|aortic_arch|ascending_aorta|thoracic_aorta|aorta|descending_aorta)$','aorta'),('(left|right)_common_carotid_artery$|internal_carotid_artery(_[lr])?$|external_carotid_artery(_[lr])?$','carotid'))
AO=json.load(open('alt/atlas.json'));A2=json.load(open('alt/atlas2.json'));AG={}
def nz(x):
    x=x.lower();x=re.sub(r'\b(left|right)\b','',x);x=re.sub(r'\b(muscle|of|the)\b',' ',x);return ' '.join(sorted(re.sub(r'[^a-z0-9 ]',' ',x).split()))
G2={(s,p['k']):p['g'] for s,q in A2['systems'].items() for p in q['parts']}
for p in AO['systems']['vessels']['parts']:AG.setdefault(nz(p['en']),re.sub('_[lr]$','',G2.get(('vessels',p['k']),p['g'])))
def zone(s,v,art):
    y,x=v[:,1].mean(),abs(v[:,0]).mean();p='/'.join(pfad(s))+'/'+s['id'];n='arteries' if art else 'veins'
    if re.search('femoral_(artery|vein)|popliteal|tibial|fibular|plantar|foot|saphen|perforating_v|genicul',p) and not re.search('pudend|epigast',s['id']):return n+'_leg'
    if re.search('carotid|jugular|cranial_veins|cerebral|cerebell|basilar|vertebral_artery|thyro|cervical|facial|temporal|ophthalm|spinal_art|communicating|frontobas|angular|parietal|sulcus|occipital|callos|insular|striate|prefrontal|pontine',p.split('/',2)[-1]) and y>1.38 and x<.12:return n+'_head'
    if re.search('axillary|brachial|radial|ulnar|cephalic|basilic|cubital|antebrach|palmar|digital|interosse|circumflex_(hum|scap)|subscapular|metacarp|hand|collateral|carpal',s['id']) or x>.2 and y>.75:return n+'_arm'
    return n+('_thorax' if y>1.2 else '_abdomen' if y>1.0 else '_pelvis')
SYS={'skeletal':'skeleton','muscular':'muscles','joints':'joints','visceral':'organs','cardiovascular':'vessels','nervous':'nerves','lymphoid':'lymph','regions':'skin','insertions':'insertions'}
def machen():
    P=[]
    for s in M['structures']:
        if not s.get('meshes'):continue
        i,y=s['id'],s['system'];v=T[s['meshes'][0]]['standard'][0];se=seite(s);p='/'.join(pfad(s))+'/'+i.split('.')[-1]
        def r(L,t=p):return next((b for a,b in L if a.search(t)),None)
        if y=='insertions':
            o='origin' in i;m='muscular.'+re.sub(r'_(origin|insertion|end)(_\d+)?(?=_[lr]$|$)','',i.split('.')[1]);P.append(dict(id=i,s=y,g='insertions',m=m,v=v));continue
        if y=='regions':g='skin'
        elif y=='muscular':g=r(MUS)
        elif y=='skeletal':g=r(SK)
        elif y=='joints':g=r(JO)
        elif y=='visceral':g=r(VI)
        elif y=='nervous':g=r(NE)
        elif y=='lymphoid':
            g=r(R(('thymus','thymus'),('spleen$','spleen'),('tonsil','pharynx'),('of_head|of_neck','lymph_head'),('upper_limb','lymph_arm'),('thoracic','lymph_thorax'),('abdom|pelvic','lymph_abdomen'),('lower','lymph_leg')))
        else:
            g=r(VE)
            if not g:g=zone(s,v,'arterial_system' in p)
        s2=SYS[y]
        # Organe des alten Aufbaus, die im neuen Datensatz in anderen Systemen stecken
        if g in('heart','spleen','thymus','brain','cerebellum','brainstem','eye','pituitary','ear'):s2='organs'
        if g=='kidney':s2='organs'
        if g=='larynx' or g in('tongue','pharynx'):s2='organs'
        e=en[i];d,l=N[e],la.get(i,'')
        if e in UE:d,l2=UE[e][0] or d,UE[e][1];l=l if l2 is None else l2
        d=re.sub(r'^M\. ','Musculus ',d);d=re.sub(r'^Lig\. ','Ligamentum ',d);d=re.sub(r'des M\. ','des Musculus ',d)
        d=re.sub(r'^\((.*)\)$',r'\1',d);l=re.sub(r'^\((.*)\)$',r'\1',l).replace('latérales','laterales').replace('trachéales','tracheales').replace('coeiiacus','coeliacus').replace('extemae','externae').replace('internaecus','internae').replace('fontale','frontalis').replace('paritooccipitale','parietooccipitalis').replace('prepericadiaci','prepericardiaci').replace('suprioris','superioris').replace('scundum','secunda').replace('nervi oculomotorius','nervi oculomotorii').replace('metacarpophalnageae','metacarpophalangeae').replace('iugularis','jugularis').replace('hemiazyga','hemiazygos').replace('pudendalis interna','pudenda interna').replace('Nervus pudendalis','Nervus pudendus').replace('pedis pedis','pedis').replace('medialis tractus','medialis').replace('mandibularis' if 'retromandibular' in e else '\0','retromandibularis')
        l=l.replace('retroretro','retro')
        if se and not re.search(r'link|recht|sinist|dext',d.lower()):d+=' links' if se=='l' else ' rechts'
        P.append(dict(id=i,s=s2,y=y,g=g,se=se,d=d,l=l,en=e,v=v,iss=s.get('issues')))
    return P
PAAR=set('eye ear lung kidney adrenal ureter joint_shoulder joint_elbow joint_hand joint_hip joint_knee joint_foot fasciae_arm fasciae_leg nerves_arm nerves_leg arteries_arm arteries_leg veins_arm veins_leg chest_muscles trapezius deltoid rotator_cuff shoulder_muscles upper_arm_muscles forearm_muscles hand_muscles gluteal iliopsoas quadriceps adductors hamstrings calf shin_muscles foot_muscles back_muscles neck_muscles face_muscles intercostals ribs clavicle scapula humerus forearm hand foot femur patella lower_leg carotid'.split())
if __name__=='__main__':
    P=machen();c=collections.defaultdict(lambda:collections.defaultdict(list))
    for p in P:
        if p['s']=='insertions':continue
        g=p['g']
        if g in PAAR:
            x=p['v'][:,0].mean();q='l' if x>0 else 'r'
            if p['se'] and p['se']!=q:print('SEITE?',p['id'],p['se'],round(float(x),4))
            if not p['se']:print('ohne Seite',p['id'],g,round(float(x),4))
            g+='_'+(p['se'] or q)
        c[p['s']][g].append(p['id'].split('.')[1])
    for s in c:
        print('##',s)
        for g in sorted(c[s]):
            if not g.endswith('_r'):print(' ',g,len(c[s][g]),','.join(c[s][g])[:230])
    st={s['id'] for s in M['structures']};mi=[p for p in P if p['s']=='insertions' and p['m'] not in st];print('Ansätze ohne Muskel',len(mi),[p['id'] for p in mi][:40])
