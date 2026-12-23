// GLB-Chunks -> rohe Arrays
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptDecoder} from 'meshoptimizer';import fs from 'fs';
await MeshoptDecoder.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const R=(process.env.QUELLE||'quelle/releases/1.2.0/'),M=JSON.parse(fs.readFileSync(R+'manifest.json')),O='roh/';fs.mkdirSync(O,{recursive:true});
const sem={},idr=[];
for(const q of ['standard','economy'])for(const c of M.chunks){const d=await io.read(R+c.files[q].path);const out=[];let k=0;
 for(const n of d.getRoot().listNodes()){if(!n.getMesh())continue;const W=n.getWorldMatrix();for(const p of n.getMesh().listPrimitives()){const s=p.listSemantics().join();sem[s]=(sem[s]||0)+1;const A=p.getAttribute('POSITION'),N=A.getCount(),V=new Float32Array(N*3),t=[];for(let i=0;i<N;i++){A.getElement(i,t);for(let a=0;a<3;a++)V[i*3+a]=W[a]*t[0]+W[4+a]*t[1]+W[8+a]*t[2]+W[12+a]}
  const I=new Uint32Array(p.getIndices().getArray()),D=p.getAttribute('_ID'),ID=new Uint32Array(N*D.getElementSize());ID.set(D.getArray().subarray?Array.from({length:N},(_,i)=>D.getElement(i,[])).flat():[]);if(D.getElementSize()!==1)console.log('IDgröße',D.getElementSize());
  const f=O+q+'-'+c.id.replace(/\W/g,'_')+'-'+(k++);fs.writeFileSync(f+'.v',V);fs.writeFileSync(f+'.i',I);fs.writeFileSync(f+'.id',ID)}}
 }
console.log(sem);
