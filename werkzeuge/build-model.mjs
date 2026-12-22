// Baut aus BodyParts3D (CC BY 4.0, npm abussola-med-models) ein kleines, teilweise ansprechbares Modell.
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer';import fs from 'fs';
const P=process.env.SRC||'./node_modules/abussola-med-models/';const OUT=process.env.OUT||'./modell/';
fs.mkdirSync(OUT,{recursive:true});await MeshoptDecoder.ready;await MeshoptSimplifier.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const J=f=>JSON.parse(fs.readFileSync(f));
function apply(m,p){return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]}
async function load(file,cat){ // -> [{meta,pos:Float32Array,idx:Uint32Array}]
  const doc=await io.read(P+file),res=[];
  for(const n of doc.getRoot().listNodes()){const mesh=n.getMesh();if(!mesh)continue;const M=n.getWorldMatrix();
    for(const pr of mesh.listPrimitives()){const A=pr.getAttribute('POSITION'),I=pr.getIndices().getArray(),B=pr.getAttribute('_PART');
      const N=A.getCount(),W=new Float32Array(N*3),t=[];for(let i=0;i<N;i++){A.getElement(i,t);W.set(apply(M,t),i*3)}
      const by=new Map();
      if(B){const ex=(n.getExtras().parts||mesh.getExtras().parts||cat.map(c=>c.key));
        for(let k=0;k<I.length;k+=3){const p=B.getElement(I[k],[])[0];(by.get(p)||by.set(p,[]).get(p)).push(I[k],I[k+1],I[k+2])}
        for(const[p,ix]of by){let key=ex[p];if(typeof key==='object')key=key.key||key[0];res.push(mk(cat.find(c=>c.key===key)||{key,label:'?'+key},W,ix))}
      }else{let key=n.getName();res.push(mk(cat?cat.find(c=>c.key===key)||{key,label:'?'+key}:{key,label:key},W,I))}
    }}return res}
function mk(meta,W,ix){const map=new Map(),pos=[],idx=new Uint32Array(ix.length); // nach Position verschweißen
  for(let i=0;i<ix.length;i++){const v=ix[i],k=W[v*3].toFixed(5)+','+W[v*3+1].toFixed(5)+','+W[v*3+2].toFixed(5);let j=map.get(k);if(j===undefined){j=pos.length/3;map.set(k,j);pos.push(W[v*3],W[v*3+1],W[v*3+2])}idx[i]=j}
  return{meta,pos:new Float32Array(pos),idx}}
function simp(o,ratio,min){let target=Math.max(min,Math.floor(o.idx.length/3*ratio))*3;if(target>=o.idx.length)return o;
  const[r]=MeshoptSimplifier.simplify(o.idx,o.pos,3,target,.03,[]);return mk(o.meta,o.pos,r)}
const C={skeleton:.42,muscles:.32,organs:.36,vessels:.27,nerves:1,joints:.6};const atlas={systems:{}};
for(const s of Object.keys(C)){
  let ps=await load(`detail/${s}-male.glb`,J(P+`detail/${s}-catalog.json`));
  if(s==='skeleton')ps.push(...await load('detail/skeleton-extra-male.glb',J(P+'detail/skeleton-extra-catalog.json')));
  const t0=ps.reduce((a,p)=>a+p.idx.length/3,0);ps=ps.map(p=>simp(p,C[s],s==='organs'?260:90));write(s,ps,t0)}
{const all=await load('models/anatomy-male.glb',null);write('skin',all.filter(p=>p.meta.key==='skin'),0)}
function write(s,ps,t0){ps.sort((a,b)=>(a.meta.group||'').localeCompare(b.meta.group||''));const lo=[9,9,9],hi=[-9,-9,-9];
  for(const p of ps)for(let i=0;i<p.pos.length;i++){const c=i%3;lo[c]=Math.min(lo[c],p.pos[i]);hi[c]=Math.max(hi[c],p.pos[i])}
  const nv=ps.reduce((a,p)=>a+p.pos.length/3,0),ni=ps.reduce((a,p)=>a+p.idx.length,0),V=new Uint16Array(nv*3),X=new Uint16Array(ni);let v=0,x=0;const L=[];
  for(const p of ps){const n=p.pos.length/3;if(n>65535)throw p.meta.key;for(let i=0;i<p.pos.length;i++)V[v*3+i]=Math.round((p.pos[i]-lo[i%3])/(hi[i%3]-lo[i%3])*65535);X.set(p.idx,x);
    L.push({k:p.meta.key,en:p.meta.label,g:p.meta.group||s,c:p.meta.color||'#e0b090',n,m:p.idx.length});v+=n;x+=p.idx.length}
  fs.writeFileSync(OUT+s+'.bin',Buffer.concat([Buffer.from(V.buffer),Buffer.from(X.buffer)]));
  atlas.systems[s]={nv,ni,lo:lo.map(q=>+q.toFixed(5)),hi:hi.map(q=>+q.toFixed(5)),parts:L};
  console.log(s,'Teile',L.length,'Dreiecke',t0,'->',ni/3,'KB',(nv*6+ni*2)/1024|0,L.filter(q=>q.en[0]==='?').length,'ohne Namen')}
fs.writeFileSync(OUT+'atlas.json',JSON.stringify(atlas));
