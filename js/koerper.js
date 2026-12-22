// 3D-Körper: lädt die Einzelteile, Auswahl, Kamera.
import * as T from 'three';
const AKZ=new T.Color('#ff5c86');
const FARBE={muscles:'#b5494f',skeleton:'#ead9b4',skin:'#e0a98c'};
const OF=[[/^(M\.|Musculus)/,'#b5494f'],[/^Iris/,'#3f8a9c'],[/^Lederhaut/,'#f5f0ea'],[/^Linse/,'#2a1f30'],[/^(Tränen|Tarsus)/,'#e6b8a6']];
// Die Netze liegen als Base64 in JSON, weil die Artifact-Ansicht keine Binärdateien ausliefert.
const bytes=b=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(b).buffer;const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u.buffer};
export class Koerper{
  constructor(cv,cb){this.cb=cb;this.r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});this.r.outputColorSpace=T.SRGBColorSpace;
    this.sc=new T.Scene();this.cam=new T.PerspectiveCamera(28,1,.01,30);this.sc.add(new T.HemisphereLight('#ffffff','#8a6a8c',1.7));const a=new T.DirectionalLight('#fff4ea',2.3);a.position.set(1.2,2,2.4);this.cam.add(a);const b=new T.DirectionalLight('#c9b8ff',.9);b.position.set(-2,.4,-1);this.cam.add(b);this.sc.add(this.cam);
    this.gr={};this.sys={};this.an={organs:1,lungs:1,skeleton:1,vessels:1,nerves:1,joints:0,muscles:0,skin:0};this.soll={yaw:.35,pitch:.04,d:4.1,t:new T.Vector3(0,.87,-.03)};this.ist={yaw:.9,pitch:.04,d:5.2,t:this.soll.t.clone()};this.ray=new T.Raycaster();this.fokus=null;this.aktiv=true}
  async laden(fort){const A=await(await fetch('daten/atlas.json')).json();this.atlas=A;const ord=['skin','organs','lungs','skeleton','vessels','nerves','joints','muscles'];let ges=0,da=0;for(const s of ord)ges+=A.systems[s].nv*6+A.systems[s].ni*2;
    for(const s of ord){const res=await fetch('daten/'+s+'.json');if(!res.ok)throw Error(s);let txt='';const los=da;
      if(res.body){const rd=res.body.getReader(),de=new TextDecoder();for(;;){const{done,value}=await rd.read();if(done)break;txt+=de.decode(value,{stream:true});fort(Math.min(1,(los+txt.length*.75)/ges),s)}}else txt=await res.text();
      const buf=bytes(JSON.parse(txt));da=los+buf.byteLength;fort(Math.min(1,da/ges),s);
      this.bauen(s,A.systems[s],buf);if(s!=='skin')this.cb.bereit(s);this.neu()}}
  bauen(s,S,buf){const V=new Uint16Array(buf,0,S.nv*3),X=new Uint16Array(buf,S.nv*6,S.ni);const B={};let v=0,x=0;for(const p of S.parts){p.v=v;p.x=x;p.s=s;const b=/^(Hornhaut|Vordere Augenkammer)/.test(p.d)?p.g+'~':p.g;(B[b]||(B[b]=[])).push(p);v+=p.n;x+=p.m}
    const gruppe=new T.Group();this.sys[s]=gruppe;this.sc.add(gruppe);
    for(const b in B){const g=b.replace('~',''),klar=b!==g,ps=B[b],nv=ps.reduce((a,p)=>a+p.n,0),ni=ps.reduce((a,p)=>a+p.m,0),P=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;const col=new T.Color();
      for(const p of ps){const lo=[9,9,9],hi=[-9,-9,-9];for(let i=0;i<p.n*3;i++){const c=i%3,q=S.lo[c]+V[p.v*3+i]/65535*(S.hi[c]-S.lo[c]);P[vo*3+i]=q;if(q<lo[c])lo[c]=q;if(q>hi[c])hi[c]=q}
        col.set(FARBE[s]||(s==='organs'?OF.find(q=>q[0].test(p.d))?.[1]:0)||p.c);if(s==='muscles')col.offsetHSL(0,0,((p.x%7)-3)*.012);p.col=col.clone();for(let i=0;i<p.n;i++){C[(vo+i)*3]=col.r;C[(vo+i)*3+1]=col.g;C[(vo+i)*3+2]=col.b}
        for(let i=0;i<p.m;i++)I[io+i]=X[p.x+i]+vo;p.vo=vo;p.io=io;p.lo=lo;p.hi=hi;p.mitte=new T.Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2);
        // Ankerpunkt: Eckpunkt nahe der Mitte
        let best=1e9,bi=0;for(let i=0;i<p.n;i+=Math.max(1,p.n>>7)){const dx=P[(vo+i)*3]-p.mitte.x,dy=P[(vo+i)*3+1]-p.mitte.y,dz=(P[(vo+i)*3+2]-hi[2])*.6,q=dx*dx+dy*dy+dz*dz;if(q<best){best=q;bi=i}}p.anker=new T.Vector3(P[(vo+bi)*3],P[(vo+bi)*3+1],P[(vo+bi)*3+2]);
        vo+=p.n;io+=p.m}
      const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(P,3));ge.setAttribute('color',new T.BufferAttribute(C,3));ge.setIndex(new T.BufferAttribute(I,1));ge.computeVertexNormals();ge.computeBoundingBox();ge.computeBoundingSphere();
      const m=new T.Mesh(ge,this.stoff(klar?'klar':s));m.userData={g,s,ps,klar:klar||s==='lungs'};gruppe.add(m);(this.gr[g]||(this.gr[g]=[])).push(m);if(s==='skin'){m.renderOrder=5;this.haut=m}}
    this.zeigen()}
  stoff(s){this.st||(this.st={});if(this.st[s])return this.st[s];const o={vertexColors:true,roughness:s==='organs'?.42:.6,metalness:0};if(s==='lungs'||s==='klar')Object.assign(o,{transparent:true,opacity:s==='klar'?.2:.42,depthWrite:false,roughness:s==='klar'?.1:.6});if(s==='muscles')o.side=T.DoubleSide;return this.st[s]=new T.MeshStandardMaterial(o)}
  glas(){if(this.gl)return this.gl;this.gl=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{f:{value:new T.Color('#c9506f')},a:{value:.5}},vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 f;uniform float a;varying vec3 n,v;void main(){float k=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);gl_FragColor=vec4(f,k*a+.03);\n#include <colorspace_fragment>\n}'});return this.gl}
  zeigen(){const F=this.fokus;for(const s in this.sys)for(const m of this.sys[s].children){if(s==='skin'){m.visible=!F||F==='skin';m.material=(F==='skin'||(this.an.skin&&!F))?this.stoff('skin'):this.glas();continue}m.visible=F&&F!=='skin'?m.userData.g===F:F==='skin'||this.an.skin?false:!!this.an[s]}
    this.glas().uniforms.a.value=F?.22:.5;this.neu()}
  faerben(p,an){for(const m of this.gr[p.g]||[]){if(!m.userData.ps.includes(p))continue;const c=m.geometry.attributes.color,k=an?p.col.clone().lerp(AKZ,.72):p.col;for(let i=p.vo;i<p.vo+p.n;i++)c.setXYZ(i,k.r,k.g,k.b);c.needsUpdate=true}this.neu()}
  teil(p){if(this.t)this.faerben(this.t,false);this.t=p;if(p)this.faerben(p,true)}
  versteckt(p){for(const m of this.gr[p.g]||[]){if(!m.userData.ps.includes(p))continue;const x=m.geometry.index;if(!p.weg)p.weg=x.array.slice(p.io,p.io+p.m);x.array.fill(0,p.io,p.io+p.m);x.needsUpdate=true}this.neu()}
  alle(){for(const g in this.gr)for(const m of this.gr[g]){const w=m.userData.ps.filter(p=>p.weg),x=m.geometry.index;if(!w.length)continue;for(const p of w){x.array.set(p.weg,p.io);p.weg=null}x.needsUpdate=true;this.neu()}}
  kugel(g){const b=new T.Box3();for(const m of this.gr[g]||[])b.union(m.geometry.boundingBox);return b.getBoundingSphere(new T.Sphere())}
  passt(r){const f=Math.tan(this.cam.fov*Math.PI/360),a=Math.min(1,this.cam.aspect);return r/f/a*1.12}
  waehle(g,punkt){this.teil(null);this.fokus=g;const S=g==='skin'&&punkt?new T.Sphere(punkt.clone(),.16):this.kugel(g);this.fr=S.radius;this.soll.t.copy(S.center);this.soll.d=this.passt(S.radius);if(['brain','skull','eye_l','eye_r'].includes(g))this.soll.yaw=g==='eye_l'?.7:g==='brain'?1.1:-.5;else if(!/back|glute|hamst|calf|trap/.test(g)&&Math.cos(this.soll.yaw)<.2&&!punkt)this.soll.yaw=.35;this.zeigen()}
  zurueck(){this.teil(null);this.fokus=null;this.alle();this.soll.yaw=.35;this.soll.t.copy(this.mitte());this.soll.d=this.ganz();this.soll.pitch=.04;this.zeigen()}
  mitte(){return new T.Vector3(0,this.H<700&&this.W<600?.93:.87,-.03)}
  ganz(){return Math.max(this.H<700&&this.W<600?4.35:3.9,this.passt(.42))}
  groesse(W,H){this.W=W;this.H=H;this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.setSize(W,H,false);this.cam.aspect=W/H;this.cam.updateProjectionMatrix();if(!this.fokus){this.soll.d=this.ganz();this.soll.t.copy(this.mitte())}else this.soll.d=this.passt(this.fr);this.neu()}
  strahl(px,py){this.ray.setFromCamera(new T.Vector2(px/this.W*2-1,1-py/this.H*2),this.cam);const L=[];for(const s in this.sys){if(s==='skin'&&!this.an.skin&&this.fokus!=='skin')continue;if(s==='skin'&&this.fokus&&this.fokus!=='skin')continue;for(const m of this.sys[s].children)if(m.visible)L.push(m)}
    let H=this.ray.intersectObjects(L,false);if(!H.length)return null;let h=H[0];if(this.fokus&&h.object.userData.klar)h=H.find(q=>!q.object.userData.klar)||h;const p=h.object.userData.ps.find(q=>h.faceIndex*3>=q.io&&h.faceIndex*3<q.io+q.m);return{g:h.object.userData.g,p,punkt:h.point}}
  drehen(dx,dy){this.soll.yaw-=dx*.0075;this.soll.pitch=Math.max(-1.3,Math.min(1.3,this.soll.pitch+dy*.006));this.neu()}
  schieben(dx,dy){const k=this.soll.d*Math.tan(this.cam.fov*Math.PI/360)*2/this.H,r=new T.Vector3(1,0,0).applyQuaternion(this.cam.quaternion),u=new T.Vector3(0,1,0).applyQuaternion(this.cam.quaternion);this.soll.t.addScaledVector(r,-dx*k).addScaledVector(u,dy*k);this.neu()}
  zoom(f,px,py){if(f>1&&!this.fokus){const t=performance.now();if(t-(this.zt||0)>260){this.zt=t;this.zp=this.strahl(px,py)?.punkt}if(this.zp)this.soll.t.lerp(this.zp,1-1/Math.pow(f,1.5))}this.soll.d=Math.max(this.fokus?this.passt(this.fr)*.3:.35,Math.min(7,this.soll.d/f));
    if(!this.fokus&&f<1&&this.soll.d>this.ganz()*.8)this.soll.t.lerp(this.mitte(),.25);
    if(this.fokus){const q=this.soll.d/this.passt(this.fr);if(f>1&&q<.42)this.cb.tief();else if(f<1&&q>2.6)this.cb.raus()}this.neu()}
  neu(){if(!this.raf&&this.aktiv)this.raf=requestAnimationFrame(t=>{this.raf=0;this.bild(t)})}
  bild(t){const dt=Math.min(.05,(t-(this.t0||t))/1000||.016);this.t0=t;const q=1-Math.pow(.0012,dt),a=this.ist,b=this.soll;let r=0;for(const k of['yaw','pitch','d']){const D=b[k]-a[k];a[k]+=D*q;r+=Math.abs(D)}r+=a.t.distanceTo(b.t)*4;a.t.lerp(b.t,q);
    this.cam.position.set(a.t.x+Math.sin(a.yaw)*Math.cos(a.pitch)*a.d,a.t.y+Math.sin(a.pitch)*a.d,a.t.z+Math.cos(a.yaw)*Math.cos(a.pitch)*a.d);this.cam.near=Math.max(.005,a.d*.05);this.cam.updateProjectionMatrix();this.cam.lookAt(a.t);this.cam.updateMatrixWorld();this.r.render(this.sc,this.cam);this.cb.bild();if(r>.002)this.neu();else this.cb.ruhe()}
  // Welche Teile sind gerade wirklich zu sehen? Kleines Bild mit Teilnummern statt Farben rendern.
  sichtbar(max){const n=this.fokus;if(!n||n==='skin')return[];const W=160,H=Math.max(60,Math.round(160*this.H/this.W));this.zt2||(this.zt2=new T.WebGLRenderTarget(W,H));this.zt2.setSize(W,H);
    this.idm||(this.idm=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'attribute vec3 pid;varying vec3 c;void main(){c=pid;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}'}));
    const alle=[],alt=[];for(const m of this.gr[n]){if(m.userData.klar){alt.push([m,m.material]);m.visible=false;continue}const G=m.geometry,start=alle.length;alle.push(...m.userData.ps);const A=new Uint8Array(G.attributes.position.count*3);if(!G.attributes.pid||G.pid0!==start){m.userData.ps.forEach((p,j)=>{const k=start+j+1;for(let i=p.vo;i<p.vo+p.n;i++){A[i*3]=k&255;A[i*3+1]=k>>8}});G.setAttribute('pid',new T.BufferAttribute(A,3,true));G.pid0=start}alt.push([m,m.material]);m.material=this.idm}
    const cc=this.r.getClearAlpha();this.r.setRenderTarget(this.zt2);this.r.setClearAlpha(0);this.r.clear();this.r.render(this.sc,this.cam);const px=new Uint8Array(W*H*4);this.r.readRenderTargetPixels(this.zt2,0,0,W,H,px);this.r.setRenderTarget(null);this.r.setClearAlpha(cc);for(const[m,q]of alt){m.material=q;m.visible=true}
    const S=new Map();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,k=px[i]+px[i+1]*256;if(!k||!px[i+3])continue;let q=S.get(k);if(!q)S.set(k,q=[0,0,0,[]]);q[0]++;q[1]+=x;q[2]+=y;q[3].push(x,y)}
    const R=[];for(const[k,q]of S){const p=alle[k-1];if(!p||q[0]<7||p.weg)continue;const mx=q[1]/q[0],my=q[2]/q[0];let b=1e9,bx=0,by=0;for(let i=0;i<q[3].length;i+=2){const d=(q[3][i]-mx)**2+(q[3][i+1]-my)**2;if(d<b){b=d;bx=q[3][i];by=q[3][i+1]}}R.push({p,z:q[0],x:(bx+.5)/W*this.W,y:(1-(by+.5)/H)*this.H})}
    R.sort((a,b)=>b.z-a.z);const O=[];for(const q of R.slice(0,max)){const h=this.strahl(q.x,q.y);O.push({p:q.p,v:h&&h.p===q.p?h.punkt.clone():q.p.anker})}return O}
  projiziere(v){const p=v.clone().project(this.cam);return[(p.x+1)/2*this.W,(1-p.y)/2*this.H,p.z]}
  teile(g,auchWeg){return(this.gr[g]||[]).flatMap(m=>m.userData.ps).filter(p=>auchWeg||!p.weg)}
}
