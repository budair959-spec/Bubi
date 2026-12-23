// 3D-Körper: Teile, Auswahl, Kamera, Detailstufen und Bildaufbau.
import * as T from 'three';
import {holen,auspacken,normalen,runden} from './netze.js';
import {Stoffe,ART} from './stoffe.js';
// Darstellungsstufen. dpr = Bildschärfe in Bewegung/Ruhe, ruhe = Bilder, die im Stillstand zu einem gemittelt werden
export const STUFEN={hoch:{name:'Hoch',schatten:2048,msaa:4,dpr:[2,2],ruhe:72,fein:true,netz:'alles',runden:true},standard:{name:'Standard',schatten:1024,msaa:4,dpr:[1.5,2],ruhe:40,fein:true,netz:'fokus',runden:false},schnell:{name:'Schnell',schatten:0,msaa:0,dpr:[1,1.5],ruhe:8,fein:false,netz:'grund',runden:false}};
// Naturnähere Grundfarben als im Quellmodell (Muster auf die englische Kennung)
const TON=[[/ventric|atrium|papillary/,'#8a463f'],[/visceral\.liver|segment_of_liver/,'#6b3328'],[/spleen/,'#6c2f3d'],[/visceral\.stomach/,'#d6a08d'],[/jejunum|duodenum/,'#dba48f'],[/colon/,'#cf9c83'],[/appendix/,'#cf9079'],[/pancreas$/,'#dcb27e'],[/lobe_of_(left|right)_lung/,'#d8a29a'],[/thyroid_gland/,'#a8483f'],[/suprarenal/,'#d9ac62'],[/tongue$/,'#c46f68'],[/oesophagus/,'#cc8a7a'],[/urinary_bladder/,'#d69c86'],[/testis/,'#e4cdbd'],[/prostate|seminal/,'#c98d7a'],[/lobe_of_thymus/,'#dcb49a'],[/bile_duct|gallbladder/,'#6f8d52'],[/renal_pelvis|calyx|calyces|deferens|epididymis|ejaculatory|urethra|ureter/,'#e3c9a4'],[/iris/,'#4f7f8f'],[/lens$|lens_/,'#dfe9ee']];
const KLAR=/cornea|chamber_of_eyeball|vitreous|zonular|segment_of_eyeball/;
const DUNKEL=new T.Color();
export class Koerper{
  constructor(cv,cb){this.cb=cb;const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:true,powerPreference:'high-performance'});r.outputColorSpace=T.SRGBColorSpace;r.autoClear=false;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;r.toneMapping=T.NoToneMapping;
    this.sc=new T.Scene();this.cam=new T.PerspectiveCamera(28,1,.01,30);this.st=new Stoffe();
    this.umgebung();this.himmel=new T.HemisphereLight('#fffaf4','#7a6470',1);this.haupt=new T.DirectionalLight('#fff3e6',2.6);this.gegen=new T.DirectionalLight('#cfd6ff',.8);for(const l of[this.himmel,this.haupt,this.haupt.target,this.gegen,this.gegen.target])this.sc.add(l);
    const bm=new T.ShadowMaterial({opacity:.5,color:'#1a0f26'});bm.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('void main() {','varying vec2 vB;void main() {vB=position.xz;');s.fragmentShader=s.fragmentShader.replace('void main() {','varying vec2 vB;void main() {').replace('( 1.0 - getShadowMask() )','( 1.0 - getShadowMask() ) * smoothstep(.62,.12,length(vB))')};this.boden=new T.Mesh(new T.CircleGeometry(.64,48).rotateX(-Math.PI/2),bm);this.boden.position.y=-.004;this.boden.receiveShadow=true;this.sc.add(this.boden);
    this.gr={};this.sys={};this.teilNr=[];this.an={organs:1,skeleton:1,vessels:1,nerves:1,lymph:0,joints:0,fascia:0,muscles:0,skin:0};this.dazu=true;this.ansatz=false;
    this.soll={yaw:.35,pitch:.04,d:4.1,t:new T.Vector3(0,.87,0)};this.ist={yaw:.9,pitch:.04,d:5.2,t:this.soll.t.clone()};this.fokus=null;this.aktiv=true;this.n=0;this.schaerfe=1;this.ms=0;this.stufe=STUFEN.standard;this.ladend=new Map();this.zuletzt=[];
    this.zs=new Uint8Array(64*64*4);this.zt=new T.DataTexture(this.zs,64,64);this.zt.needsUpdate=true;this.st.u.zustand.value=this.zt;
    this.bauZiele();cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>this.neu())}
  // Studio-Umgebung für Spiegelungen: große weiche Lichtflächen auf dunklerem Grund
  umgebung(){const s=new T.Scene(),k=(c,i,x,y,z,b,h)=>{const m=new T.Mesh(new T.PlaneGeometry(b,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
    s.add(new T.Mesh(new T.SphereGeometry(10,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){gl_FragColor=vec4(mix(vec3(.20,.16,.19),vec3(.62,.62,.66),smoothstep(-.7,.9,p.y)),1.);}'})));
    k('#fff4e8',7,-4,5,5,4,3);k('#e8eeff',4,6,2,3,2,5);k('#ffffff',5,0,7,-1,5,3);k('#dfe4ff',3,-5,1,-5,3,4);
    const g=new T.PMREMGenerator(this.r);this.sc.environment=g.fromScene(s,.02).texture;g.dispose()}
  bauZiele(){const q=(f,u)=>new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:f});
    this.misch=q('uniform sampler2D a;uniform float k;varying vec2 v;void main(){gl_FragColor=texture2D(a,v);gl_FragColor=vec4(min(gl_FragColor.rgb,vec3(12.)),gl_FragColor.a);}',{a:{value:null},k:{value:1}});
    Object.assign(this.misch,{transparent:true,blending:T.CustomBlending,blendSrc:T.ConstantAlphaFactor,blendDst:T.OneMinusConstantAlphaFactor,blendEquation:T.AddEquation,blendSrcAlpha:T.ConstantAlphaFactor,blendDstAlpha:T.OneMinusConstantAlphaFactor});
    // Neutrale Tonwertkurve (Khronos PBR Neutral), damit Gewebefarben stimmen
    this.fertig=q(`uniform sampler2D a;uniform float hell;varying vec2 v;
      vec3 ton(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,n=1.-d*d/(p+d-.76);c*=n/p;return mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}
      void main(){vec4 c=texture2D(a,v);vec3 f=c.a>0.?c.rgb/c.a:vec3(0.);f=ton(max(f*hell,0.));f=mix(12.92*f,1.055*pow(max(f,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,f));gl_FragColor=vec4(f*c.a,c.a);}`,{a:{value:null},hell:{value:1}});this.fertig.blending=T.NoBlending;this.fertig.transparent=true;
    this.qs=new T.Scene();this.qm=new T.Mesh(new T.PlaneGeometry(2,2),this.fertig);this.qm.frustumCulled=false;this.qs.add(this.qm);this.qc=new T.OrthographicCamera(-1,1,1,-1,0,1)}
  ziele(){const W=Math.max(2,Math.round(this.W*this.pr)),H=Math.max(2,Math.round(this.H*this.pr)),s=this.stufe.msaa;if(this.zA&&this.zA.width===W&&this.zA.height===H&&this.zA.samples===s)return;this.zA?.dispose();this.zS?.dispose();const o={type:T.HalfFloatType,colorSpace:T.NoColorSpace,generateMipmaps:false};this.zA=new T.WebGLRenderTarget(W,H,{...o,samples:s});this.zS=new T.WebGLRenderTarget(W,H,{...o,depthBuffer:false})}
  setzeStufe(k){const S=STUFEN[k];if(!S)return;this.stufe=S;this.stufeName=k;this.schaerfe=1;this.r.shadowMap.enabled=!!S.schatten;this.haupt.castShadow=!!S.schatten;if(S.schatten){this.haupt.shadow.mapSize.set(S.schatten,S.schatten);this.haupt.shadow.map?.dispose();this.haupt.shadow.map=null}
    for(const s in this.sys)for(const m of this.sys[s].children)m.material=this.stoffFuer(m);for(const k in this.st.alle)this.st.alle[k].needsUpdate=true;
    if(S.netz==='grund')for(const g in this.gr)this.grob(g);if(this.W)this.groesse(this.W,this.H);this.zeigen();this.cb.stufe?.()}
  hatAnsatz(g){const M=this.gr[g],I=this.gr.insertions;if(!M||!I||M[0].userData.s!=='muscles')return false;const S=new Set(M.flatMap(m=>m.userData.ps).map(p=>p.nr));return I[0].userData.ps.some(p=>(p.z||[]).some(z=>S.has(z)))}
  // Kurzer Leistungstest auf dem Gerät: drei Bilder zeichnen und auf die Grafikkarte warten
  messen(){const gl=this.r.getContext(),p=new Uint8Array(4),lauf=()=>{const t=performance.now();for(let i=0;i<3;i++){this.zeichne(false,0)}gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);return(performance.now()-t)/3};lauf();return lauf()}
  autoStufe(){this.setzeStufe('standard');const ms=this.ms1=this.messen(),klein=matchMedia('(pointer:coarse)').matches,k=ms>34?'schnell':ms<7&&!klein&&(navigator.deviceMemory||8)>=8?'hoch':'standard';if(k!=='standard')this.setzeStufe(k);return k}

  async laden(fort){const A=this.atlas=await(await fetch('daten/atlas.json')).json();let nr=0;const ord=Object.keys(A.systems);this.stoffe=A.stoffe.map(([a,f])=>[a,new T.Color(f).convertLinearToSRGB()]);const summe=5.7e6;let da=0;
    for(const s of ord)for(const p of A.systems[s]){p.nr=nr++;p.s=s;this.teilNr.push(p);if(s==='insertions'){p.g='insertions';this.zs[p.nr*4]=255}}
    // Erst zeigen, was am Anfang sichtbar ist, dann den Rest
    for(const s of['skin','skeleton','organs','vessels','nerves','muscles','joints','fascia','lymph','insertions']){const b=await holen('daten/grund/'+s+'.json',n=>fort(Math.min(1,(da+n)/summe),s));da+=b.length*.75;this.bauen(s,auspacken(b,A.systems[s],false));if(s==='vessels')for(const m of this.gr.heart||[]){const a=m.geometry.attributes;this.fett(a.position.array,a.farbe.array,a.teil.array);a.farbe.needsUpdate=true}if(s!=='skin'&&s!=='insertions')this.cb.bereit(s);this.neu()}
    fort(1,'')}
  bauen(s,d){const gruppe=this.sys[s]=new T.Group();this.sc.add(gruppe);const L=this.atlas.systems[s],B=new Map();L.forEach((p,i)=>{p.lage=d.L[i];const b=p.g+(KLAR.test(p.i||'')?'~':'');(B.get(b)||B.set(b,[]).get(b)).push(p);
      const lo=[9,9,9],hi=[-9,-9,-9],q=d.L[i];for(let j=q.vo*3;j<(q.vo+q.vn)*3;j++){const c=j%3,x=d.pos[j];if(x<lo[c])lo[c]=x;if(x>hi[c])hi[c]=x}p.lo=lo;p.hi=hi;p.mitte=new T.Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2);
      let b2=1e9,bi=q.vo;for(let j=q.vo;j<q.vo+q.vn;j+=Math.max(1,q.vn>>7)){const x=d.pos[j*3]-p.mitte.x,y=d.pos[j*3+1]-p.mitte.y,z=(d.pos[j*3+2]-hi[2])*.6,e=x*x+y*y+z*z;if(e<b2){b2=e;bi=j}}p.anker=new T.Vector3(d.pos[bi*3],d.pos[bi*3+1],d.pos[bi*3+2])});
    for(const[b,ps]of B){const g=b.replace('~',''),m=new T.Mesh(this.netz(ps,d,ps.map(p=>p.lage)));m.userData={g,s,ps,klar:b!==g,faser:ps.some(p=>p.f)};m.material=this.stoffFuer(m);m.customDepthMaterial=this.st.tiefe();m.castShadow=!m.userData.klar&&s!=='insertions';m.receiveShadow=!m.userData.klar;if(s==='skin')m.renderOrder=5;if(m.userData.klar)m.renderOrder=3;m.userData.grob=m.geometry;gruppe.add(m);(this.gr[g]||(this.gr[g]=[])).push(m)}
    this.zeigen()}
  stoffFuer(m){const u=m.userData;return this.st.holen(u.s==='insertions'?'ansatz':u.klar?'klar':u.faser?'faser':'normal',this.stufe.fein)}
  // Eckpunktdaten einer Gruppe zusammenstellen; auf Wunsch gerundet (jedes Dreieck in vier)
  netz(ps,d,L,rund){let nv=0,ni=0;for(const q of L){nv+=q.vn;ni+=q.im}const f=!!d.faser&&ps.some(p=>p.f);let P=new Float32Array(nv*3),F=f?new Float32Array(nv*3):null,I=new Uint32Array(ni),M=new Uint8Array(nv),A=new Uint8Array(nv),C=new Uint8Array(nv*4),N=new Uint8Array(nv*4),v=0,x=0;const c=new T.Color(),lage=[];
    ps.forEach((p,j)=>{const q=L[j];P.set(d.pos.subarray(q.vo*3,(q.vo+q.vn)*3),v*3);if(F)F.set(d.faser.subarray(q.vo*3,(q.vo+q.vn)*3),v*3);M.set(d.stoff.subarray(q.vo,q.vo+q.vn),v);A.set(d.ao.subarray(q.vo,q.vo+q.vn),v);for(let i=0;i<q.im;i++)I[x+i]=d.idx[q.io+i]-q.vo+v;
      // Hauptgewebe des Teils; Knorpel auf Knochen und Sehne am Muskel laufen als Anteil w mit
      const z={};for(let i=0;i<q.vn;i++){const a=this.stoffe[M[v+i]][0];z[a]=(z[a]||0)+1}const art=z[ART.muscle]?ART.muscle:z[ART.bone]?ART.bone:+Object.keys(z).reduce((a,b)=>z[a]>=z[b]?a:b);p.art=art;const ton=TON.find(t=>t[0].test(p.i||''))?.[1];
      const neben=art===ART.muscle?ART.tendon:art===ART.bone?ART.cartilage:-1;
      for(let i=v;i<v+q.vn;i++){const[a,fa]=this.stoffe[M[i]];c.copy(fa);if(ton&&a!==neben)c.set(ton).convertLinearToSRGB();else if(a===ART.muscle){c.r*=.83;c.g*=.98;c.b*=1.02}else if(a===ART.nerve){c.set('#e3cb7c').convertLinearToSRGB()}else if(a===ART.lymph)c.set('#92ab6c').convertLinearToSRGB();else if(a===ART.gland)c.set('#d7a27c').convertLinearToSRGB();else if(a===ART.ligament)c.set('#e2dac4').convertLinearToSRGB();else if(p.s==='joints'&&(a===ART.fluid||a===ART.fascia)&&fa.b>fa.r)c.set('#a3bcc6').convertLinearToSRGB();else if(a===ART.cartilage)c.set('#c6d2d4').convertLinearToSRGB();else if(a===ART.bone){c.r*=1.0;c.g*=.985;c.b*=.95}else if(a===ART.brain){c.r*=.93;c.g*=.93;c.b*=.93}
        C[i*4]=Math.min(255,c.r*255);C[i*4+1]=Math.min(255,c.g*255);C[i*4+2]=Math.min(255,c.b*255);C[i*4+3]=a===neben?255:0;N[i*4]=A[i];N[i*4+1]=p.g==='heart'&&art===ART.muscle?ART.organ:art;N[i*4+2]=p.nr&255;N[i*4+3]=p.nr>>8}
      lage.push({vo:v,vn:q.vn,io:x,im:q.im});v+=q.vn;x+=q.im});
    if(rund){const r=runden({pos:P,idx:I,faser:F,stoff:M,ao:A,L:lage}),n=r.pos.length/3,C2=new Uint8Array(n*4),N2=new Uint8Array(n*4);C2.set(C);N2.set(N);for(let i=0;i<r.paar.length;i+=2){const m=(r.nv+i/2)*4,a=r.paar[i]*4,b=r.paar[i+1]*4;for(let k=0;k<4;k++)C2[m+k]=C[a+k]+C[b+k]>>1;N2[m]=r.ao[m/4];N2[m+1]=N[a+1];N2[m+2]=N[a+2];N2[m+3]=N[a+3]}P=r.pos;I=r.idx;F=r.faser;C=C2;N=N2}
    if(ps[0].g==='heart')this.fett(P,C,N);
    const n=normalen(P,I);if(ps[0].s==='skin')this.naht(P,n);const n8=new Int8Array(P.length/3*4);for(let i=0,j=0;i<n.length;i+=3,j+=4){n8[j]=n[i]*127;n8[j+1]=n[i+1]*127;n8[j+2]=n[i+2]*127}
    const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(n8,4,true));G.setAttribute('farbe',new T.BufferAttribute(C,4,true));G.setAttribute('teil',new T.BufferAttribute(N,4));if(F)G.setAttribute('faser',new T.BufferAttribute(F,3));G.setIndex(new T.BufferAttribute(I,1));G.computeBoundingBox();G.computeBoundingSphere();return G}

  // Fett am Herzen liegt in den Furchen, in denen die Kranzgefäße laufen: Anteil aus dem Abstand zu ihnen
  fett(P,C,N){const K=this.gr.coronary_arteries;if(!K)return;const z=.0115,H=new Map(),key=(x,y,w)=>(x+512)*1048576+(y+512)*1024+w+512,r=v=>Math.floor(v/z);for(const m of K){const p=m.userData.grob.attributes.position.array;for(let i=0;i<p.length;i+=6){const k=key(r(p[i]),r(p[i+1]),r(p[i+2]));(H.get(k)||H.set(k,[]).get(k)).push(p[i],p[i+1],p[i+2])}}
    for(let i=0;i<P.length/3;i++){if(N[i*4+1]!==ART.organ)continue;const x=P[i*3],y=P[i*3+1],w=P[i*3+2],a=r(x),b=r(y),c=r(w);let d=z*z;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(let t=-1;t<2;t++){const L=H.get(key(a+u,b+v,c+t));if(L)for(let j=0;j<L.length;j+=3){const e=(L[j]-x)**2+(L[j+1]-y)**2+(L[j+2]-w)**2;if(e<d)d=e}}C[i*4+3]=255*Math.max(0,1-Math.sqrt(d)/z)}}
  // Hautregionen sind einzelne Netze; an gemeinsamen Rändern die Normalen angleichen, damit keine Nähte zu sehen sind
  naht(P,n){const z=.0012,H=new Map();for(let i=0;i<P.length;i+=3){const k=Math.round(P[i]/z)+','+Math.round(P[i+1]/z)+','+Math.round(P[i+2]/z),q=H.get(k);if(q){q[0]+=n[i];q[1]+=n[i+1];q[2]+=n[i+2];q[3].push(i)}else H.set(k,[n[i],n[i+1],n[i+2],[i]])}
    for(const[x,y,w,L]of H.values())if(L.length>1){const l=Math.hypot(x,y,w)||1;for(const i of L){n[i]=x/l;n[i+1]=y/l;n[i+2]=w/l}}}

  // ---------- Detailstufen ----------
  grob(g){for(const m of this.gr[g]||[]){if(m.geometry!==m.userData.grob){m.geometry.dispose();m.geometry=m.userData.grob;this.neu()}m.userData.hatFein=null}}
  async fein(g,rund){const M=this.gr[g];if(!M||M[0].userData.hatFein===(rund?2:1)||this.ladend.has(g))return;const s=M[0].userData.s;if(s==='insertions')return;const lauf=(async()=>{const ps=this.atlas.systems[s].filter(p=>p.g===g),d=auspacken(await holen('daten/fein/'+g+'.json'),ps,true);if(this.stufe.netz==='grund')return;const viel=ps.reduce((a,p)=>a+p.M/3,0);
      for(const m of M){const L=m.userData.ps.map(p=>d.L[ps.indexOf(p)]),G=this.netz(m.userData.ps,d,L,rund&&viel<9e4);if(m.geometry!==m.userData.grob)m.geometry.dispose();m.geometry=G;m.userData.hatFein=rund?2:1}this.neu()})().catch(e=>console.warn('Feines Netz fehlt:',g,e)).finally(()=>this.ladend.delete(g));this.ladend.set(g,lauf);return lauf}
  // Feine Netze nachladen: für die gewählte Gruppe, in Stufe „Hoch“ nach und nach für alles Sichtbare
  async feinHolen(){const S=this.stufe,lauf=this.feinLauf=(this.feinLauf||0)+1;if(S.netz==='grund')return;const F=this.fokus;
    if(F){this.zuletzt=[F,...this.zuletzt.filter(g=>g!==F)];if(S.netz==='fokus')while(this.zuletzt.length>5)this.grob(this.zuletzt.pop());await this.fein(F,S.runden)}
    if(S.netz!=='alles')return;const L=Object.keys(this.gr).filter(g=>this.gr[g].some(m=>m.visible)&&g!=='insertions'&&!(g===F&&S.runden));for(let i=0;i<L.length;i+=3){if(lauf!==this.feinLauf)return;await Promise.all(L.slice(i,i+3).map(g=>this.fein(g,false)))}}

  // ---------- Zustand der Teile ----------
  setze(p,k,w){const i=p.nr*4+k;if(this.zs[i]!==w){this.zs[i]=w;this.zt.needsUpdate=true;this.neu()}}
  begleiter(){const F=this.fokus,K=this.atlas?.kontext||{};return F&&this.dazu?K[F]||[]:[]}
  zeigen(){const F=this.fokus,b=new Set(this.begleiter()),zA=this.ansatz&&F&&this.gr.insertions;for(const s in this.sys)for(const m of this.sys[s].children){const g=m.userData.g;if(s==='insertions'){m.visible=!!zA;continue}
        if(s==='skin'){m.visible=!F||F==='skin';m.material=F==='skin'||(this.an.skin&&!F)?this.stoffFuer(m):this.st.glas();m.castShadow=m.material!==this.st.glas();continue}
        m.visible=F&&F!=='skin'?g===F||b.has(g):F==='skin'||this.an.skin||g==='liver_segments'?false:!!this.an[s]}
    for(const g in this.gr)for(const m of this.gr[g])for(const p of m.userData.ps)this.setze(p,2,b.has(g)?(m.userData.s==='skeleton'?102:26):zA&&g===F?255:0);
    if(zA){const w=this.gr[F].flatMap(m=>m.userData.ps).filter(p=>!this.t||p===this.t).map(p=>p.nr),S=new Set(w);for(const p of this.gr.insertions[0].userData.ps)this.setze(p,0,(p.z||[]).some(z=>S.has(z))?0:255)}
    this.boden.visible=!F;this.st.glas().uniforms.a.value=.42;this.feinHolen();this.neu()}
  teil(p){if(this.t)this.setze(this.t,1,0);this.t=p;if(p)this.setze(p,1,255);if(this.ansatz)this.zeigen()}
  versteckt(p){p.weg=true;this.setze(p,0,255)}
  alle(){for(const p of this.teilNr)if(p.weg){p.weg=false;this.setze(p,0,0)}}
  kugel(g){const b=new T.Box3();for(const m of this.gr[g]||[])b.union(m.userData.grob.boundingBox);return b.getBoundingSphere(new T.Sphere())}

  // ---------- Kamera ----------
  passt(r){const f=Math.tan(this.cam.fov*Math.PI/360),a=Math.min(1,this.cam.aspect);return r/f/a*1.12}
  waehle(g,punkt){this.teil(null);this.ansatz=false;this.fokus=g;const S=g==='skin'&&punkt?new T.Sphere(punkt.clone(),.16):this.kugel(g);this.fr=S.radius;this.soll.t.copy(S.center);this.soll.d=this.passt(S.radius);const y=this.atlas?.blick?.[g];if(y!==undefined&&!punkt)this.soll.yaw=y;else if(Math.cos(this.soll.yaw)<.2&&!punkt)this.soll.yaw=.35;this.zeigen()}
  zurueck(){this.teil(null);this.ansatz=false;this.fokus=null;this.alle();this.soll.yaw=.35;this.soll.t.copy(this.mitte());this.soll.d=this.ganz();this.soll.pitch=.04;this.zeigen()}
  mitte(){return new T.Vector3(0,this.W<=820?.93:.86,0)}
  ganz(){return Math.max(this.W<=820?4.75:3.95,this.passt(.42))}
  groesse(W,H){this.W=W;this.H=H;const D=devicePixelRatio||1;this.prRuhe=Math.min(D,this.stufe.dpr[1]);this.pr=Math.min(D,this.stufe.dpr[0])*this.schaerfe;this.r.setPixelRatio(this.prRuhe);this.r.setSize(W,H,false);this.cam.aspect=W/H;this.cam.updateProjectionMatrix();if(!this.fokus){this.soll.d=this.ganz();this.soll.t.copy(this.mitte())}else this.soll.d=this.passt(this.fr);this.neu()}
  drehen(dx,dy){this.soll.yaw-=dx*.0075;this.soll.pitch=Math.max(-1.3,Math.min(1.3,this.soll.pitch+dy*.006));this.neu()}
  schieben(dx,dy){const k=this.soll.d*Math.tan(this.cam.fov*Math.PI/360)*2/this.H,r=new T.Vector3(1,0,0).applyQuaternion(this.cam.quaternion),u=new T.Vector3(0,1,0).applyQuaternion(this.cam.quaternion);this.soll.t.addScaledVector(r,-dx*k).addScaledVector(u,dy*k);this.neu()}
  zoom(f,px,py){if(f>1&&!this.fokus){const t=performance.now();if(t-(this.zeit||0)>260){this.zeit=t;this.zp=this.strahl(px,py)?.punkt}if(this.zp)this.soll.t.lerp(this.zp,1-1/Math.pow(f,1.5))}this.soll.d=Math.max(this.fokus?this.passt(this.fr)*.3:.35,Math.min(7,this.soll.d/f));
    if(!this.fokus&&f<1&&this.soll.d>this.ganz()*.8)this.soll.t.lerp(this.mitte(),.25);
    if(this.fokus){const q=this.soll.d/this.passt(this.fr);if(f>1&&q<.42)this.cb.tief();else if(f<1&&q>2.6)this.cb.raus()}this.neu()}

  // ---------- Antippen ----------
  strahl(px,py){const R=new T.Raycaster();R.setFromCamera(new T.Vector2(px/this.W*2-1,1-py/this.H*2),this.cam);const ray=R.ray,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),h=new T.Vector3(),bx=new T.Box3();let best=null,bd=1e9,klar=null,kd=1e9;
    for(const s in this.sys){if(s==='insertions'||s==='skin'&&(this.fokus?this.fokus!=='skin':!this.an.skin))continue;for(const m of this.sys[s].children){if(!m.visible||!ray.intersectsBox(m.userData.grob.boundingBox))continue;const G=m.userData.grob,P=G.attributes.position.array,I=G.index.array;let io=0;
        for(const p of m.userData.ps){const im=p.m,von=io;io+=im;if(p.weg)continue;bx.min.fromArray(p.lo);bx.max.fromArray(p.hi);if(!ray.intersectsBox(bx))continue;
          for(let i=von;i<von+im;i+=3){a.fromArray(P,I[i]*3);b.fromArray(P,I[i+1]*3);c.fromArray(P,I[i+2]*3);if(!ray.intersectTriangle(a,b,c,false,h))continue;const d=h.distanceTo(ray.origin);if(m.userData.klar){if(d<kd){kd=d;klar={g:m.userData.g,p,punkt:h.clone()}}}else if(d<bd){bd=d;best={g:m.userData.g,p,punkt:h.clone()}}}}}}
    return best||klar}

  // ---------- Bild ----------
  neu(){this.n=0;if(!this.raf&&this.aktiv)this.raf=requestAnimationFrame(t=>{this.raf=0;this.bild(t)})}
  weiter(){if(!this.raf&&this.aktiv)this.raf=requestAnimationFrame(t=>{this.raf=0;this.bild(t)})}
  bild(t){if(!this.W)return;const roh=t-(this.t0||t),dt=Math.min(.05,roh/1000||.016);this.t0=t;const q=1-Math.pow(.0012,dt),a=this.ist,b=this.soll;let r=0;for(const k of['yaw','pitch','d']){const D=b[k]-a[k];r+=Math.abs(D);if(Math.abs(D)<1e-4)a[k]=b[k];else a[k]+=D*q}const D=a.t.distanceTo(b.t);r+=D*4;if(D<1e-5)a.t.copy(b.t);else a.t.lerp(b.t,q);
    const bewegt=r>.002;if(bewegt)this.n=0;
    if(bewegt&&roh>0&&roh<400)this.anpassen(roh);
    this.stelle();
    if(this.n===0){this.zeichne(false,0);this.cb.bild();if(bewegt){this.warRuhe=0;this.weiter()}else{if(!this.warRuhe){this.warRuhe=1;this.cb.ruhe()}this.n=1;this.weiter()}}
    else{this.zeichne(true,this.n);if(this.n<this.stufe.ruhe){this.n++;this.weiter()}else this.cb.fertig?.()}}
  stelle(){const a=this.ist;this.cam.position.set(a.t.x+Math.sin(a.yaw)*Math.cos(a.pitch)*a.d,a.t.y+Math.sin(a.pitch)*a.d,a.t.z+Math.cos(a.yaw)*Math.cos(a.pitch)*a.d);this.cam.near=Math.max(.005,a.d*.05);this.cam.far=a.d+4;this.cam.updateProjectionMatrix();this.cam.lookAt(a.t);this.cam.updateMatrixWorld()}
  // Auflösung in Bewegung so regeln, dass es flüssig bleibt
  anpassen(ms){this.ms=this.ms?this.ms*.9+ms*.1:ms;const z=performance.now();if(z-(this.az||0)<500)return;let s=this.schaerfe;if(this.ms>24)s=Math.max(.5,s*.82);else if(this.ms<17.6&&s<1)s=Math.min(1,s*1.12);if(s!==this.schaerfe){this.schaerfe=s;this.az=z;this.pr=Math.min(devicePixelRatio||1,this.stufe.dpr[0])*s;this.ms=0}
    else if(this.auto&&s<=.5&&this.ms>30&&this.stufeName!=='schnell'){this.az=z;this.ms=0;this.setzeStufe(this.stufeName==='hoch'?'standard':'schnell')}}
  licht(ruhe,i){const S=this.fokus?this.fr*1.25:Math.min(1.02,Math.max(.12,this.ist.d*Math.tan(this.cam.fov*Math.PI/360)*Math.max(1,this.cam.aspect)*1.25)),z=this.ist.t,q=this.cam.quaternion,H=this.haupt,v=new T.Vector3(-.62,.95,1.05);let staerke=2.75;this.gegen.position.set(1.6,.5,-1.1).applyQuaternion(q).add(z);this.gegen.target.position.copy(z);
    if(ruhe){const h1=(i*.7548776662)%1,h2=(i*.5698402910)%1;if(i%2){const w=h1*6.283,k=Math.sqrt(h2)*.3;v.add(new T.Vector3(Math.cos(w)*k,Math.sin(w)*k,-Math.sin(w)*k*.5));v.normalize().applyQuaternion(q);staerke=2*2.6}
      else{const w=h1*6.283,k=Math.sqrt(h2);v.set(Math.cos(w)*k,Math.sin(w)*k,Math.sqrt(1-h2));v.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(0,.55,.83).applyQuaternion(q).add(new T.Vector3(0,.35,0)).normalize()));staerke=2*1.75}}
    else v.normalize().applyQuaternion(q);
    this.himmel.intensity=ruhe?.42:1.05;this.sc.environmentIntensity=ruhe?.42:.5;this.gegen.intensity=.75;H.intensity=staerke;H.position.copy(z).addScaledVector(v,3);H.target.position.copy(z);H.target.updateMatrixWorld();
    if(this.stufe.schatten){const c=H.shadow.camera;c.left=c.bottom=-S;c.right=c.top=S;c.near=.4;c.far=5.6;c.updateProjectionMatrix();H.shadow.normalBias=S*2/this.stufe.schatten*1.6;H.shadow.bias=-.00025;H.shadow.radius=ruhe?1:2.2;this.r.shadowMap.needsUpdate=true}}
  zeichne(ruhe,i){const r=this.r;const pr=ruhe||i<0?this.prRuhe:this.pr;if(ruhe&&this.pr!==this.prRuhe&&i===1){this.prMerk=this.pr}
    const alt=this.pr;if(ruhe)this.pr=this.prRuhe;this.ziele();this.pr=alt;
    this.st.u.bild.value=ruhe?i:0;this.licht(ruhe&&!!this.stufe.schatten,i);const W=this.zA.width,H=this.zA.height;
    if(ruhe)this.cam.setViewOffset(W,H,((i*.7548776662)%1)-.5,((i*.5698402910)%1)-.5,W,H);
    r.setRenderTarget(this.zA);r.setClearColor(0,0);r.clear();r.render(this.sc,this.cam);if(ruhe){this.cam.clearViewOffset();this.cam.updateProjectionMatrix()}
    let q=this.zA.texture;if(ruhe){this.qm.material=this.misch;this.misch.uniforms.a.value=q;this.misch.blendAlpha=1/i;r.setRenderTarget(this.zS);r.render(this.qs,this.qc);q=this.zS.texture}
    r.setRenderTarget(null);r.setClearColor(0,0);r.clear();this.qm.material=this.fertig;this.fertig.uniforms.a.value=q;r.render(this.qs,this.qc)}
  // Welche Teile sind gerade wirklich zu sehen? Kleines Bild mit Teilnummern statt Farben rendern.
  sichtbar(max){const n=this.fokus;if(!n||n==='skin')return[];const W=160,H=Math.max(60,Math.round(160*this.H/this.W));this.zN||(this.zN=new T.WebGLRenderTarget(W,H));this.zN.setSize(W,H);const alt=[],r=this.r;
    for(const s in this.sys)for(const m of this.sys[s].children)if(m.visible){alt.push([m,m.material]);if(m.userData.g!==n||m.userData.klar)m.visible=false;else m.material=this.st.nummer()}const b=this.boden.visible;this.boden.visible=false;
    const sa=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=false;const geister=this.ansatz;if(geister)for(const m of this.gr[n])for(const p of m.userData.ps)this.zs[p.nr*4+2]=0;if(geister)this.zt.needsUpdate=true;r.setRenderTarget(this.zN);r.setClearColor(0,0);r.clear();r.render(this.sc,this.cam);const px=new Uint8Array(W*H*4);r.readRenderTargetPixels(this.zN,0,0,W,H,px);r.setRenderTarget(null);r.shadowMap.needsUpdate=sa;for(const[m,q]of alt){m.material=q;m.visible=true}this.boden.visible=b;if(geister){for(const m of this.gr[n])for(const p of m.userData.ps)this.zs[p.nr*4+2]=255;this.zt.needsUpdate=true}
    const S=new Map();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(!px[i+3])continue;const k=px[i]+px[i+1]*256;let q=S.get(k);if(!q)S.set(k,q=[0,0,0,[]]);q[0]++;q[1]+=x;q[2]+=y;q[3].push(x,y)}
    const R=[];for(const[k,q]of S){const p=this.teilNr[k];if(!p||q[0]<7||p.weg)continue;const mx=q[1]/q[0],my=q[2]/q[0];let b=1e9,bx=0,by=0;for(let i=0;i<q[3].length;i+=2){const d=(q[3][i]-mx)**2+(q[3][i+1]-my)**2;if(d<b){b=d;bx=q[3][i];by=q[3][i+1]}}R.push({p,z:q[0],x:(bx+.5)/W*this.W,y:(1-(by+.5)/H)*this.H})}
    R.sort((a,b)=>b.z-a.z);const O=[];for(const q of R.slice(0,max)){const h=this.strahl(q.x,q.y);O.push({p:q.p,v:h&&h.p===q.p?h.punkt.clone():q.p.anker})}return O}
  projiziere(v){const p=v.clone().project(this.cam);return[(p.x+1)/2*this.W,(1-p.y)/2*this.H,p.z]}
  teile(g,auchWeg){return(this.gr[g]||[]).flatMap(m=>m.userData.ps).filter(p=>auchWeg||!p.weg)}
}
