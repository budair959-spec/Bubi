// Netze laden und auspacken. Eine Datei = Base64 (gzip) in JSON, weil die Artifact-Ansicht keine Binärdateien ausliefert.
const roh=b=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(b);const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u};
export async function holen(url,fort){const res=await fetch(url);if(!res.ok)throw Error(url);let t='';
  if(fort&&res.body){const rd=res.body.getReader(),de=new TextDecoder();for(;;){const{done,value}=await rd.read();if(done)break;t+=de.decode(value,{stream:true});fort(t.length)}}else t=await res.text();
  const s=new Blob([roh(JSON.parse(t))]).stream().pipeThrough(new DecompressionStream('gzip'));return new Uint8Array(await new Response(s).arrayBuffer())}
// Teile hintereinander: Lage (3x lo/hi-Bytes, Differenzen), Stoff, Verdeckung, Faserkoordinate, Dreiecke
export function auspacken(b,T,fein){const n=p=>fein?p.N:p.n,m=p=>fein?p.M:p.m;let nv=0,ni=0,nf=0;for(const p of T){nv+=n(p);ni+=m(p);if(p.f)nf+=n(p)}
  let o=0;const u16=N=>{const lo=b.subarray(o,o+N),hi=b.subarray(o+N,o+2*N);o+=2*N;return i=>lo[i]|hi[i]<<8};
  const X=[u16(nv),u16(nv),u16(nv)],stoff=b.subarray(o,o+=nv),ao=b.subarray(o,o+=nv),S=nf?[u16(nf),u16(nf),u16(nf)]:null,J=u16(ni);
  const pos=new Float32Array(nv*3),faser=nf?new Float32Array(nv*3):null,idx=new Uint32Array(ni);let v=0,f=0,x=0;const L=[];
  for(const p of T){const N=n(p),k=p.q/16383;for(let c=0;c<3;c++){let a=0,l=X[c];for(let i=0;i<N;i++){const z=l(v+i);a+=z>>1^-(z&1);pos[(v+i)*3+c]=p.o[c]+a*k}
      if(p.f){a=0;l=S[c];for(let i=0;i<N;i++){const z=l(f+i);a+=z>>1^-(z&1);faser[(v+i)*3+c]=a*2e-5}}}
    let h=0;const M=m(p);for(let i=0;i<M;i++){const d=J(x+i);idx[x+i]=v+h-d;if(!d)h++}
    L.push({vo:v,vn:N,io:x,im:M});v+=N;x+=M;if(p.f)f+=N}
  return{pos,faser,idx,stoff,ao,L}}
export function normalen(P,I){const N=new Float32Array(P.length);for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,x=P[b]-P[a],y=P[b+1]-P[a+1],z=P[b+2]-P[a+2],u=P[c]-P[a],v=P[c+1]-P[a+1],w=P[c+2]-P[a+2],p=y*w-z*v,q=z*u-x*w,r=x*v-y*u;
    N[a]+=p;N[a+1]+=q;N[a+2]+=r;N[b]+=p;N[b+1]+=q;N[b+2]+=r;N[c]+=p;N[c+1]+=q;N[c+2]+=r}
  for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}return N}
// Jede Kante halbieren und den neuen Punkt auf die durch die Normalen bestimmte Rundung legen (PN-Dreiecke):
// glattere Umrisse ohne neue anatomische Einzelheiten.
export function runden(d){const{pos:P,idx:I,faser:F,stoff:M,ao:A}=d,N=normalen(P,I),nv=P.length/3,E=new Map();let n=nv;const p=Array.from(P),K=[];
  const mitte=(a,b)=>{if(a>b){const t=a;a=b;b=t}const k=a*4194304+b;let m=E.get(k);if(m!==undefined)return m;m=n++;E.set(k,m);K.push(a,b);const i=a*3,j=b*3,x=P[j]-P[i],y=P[j+1]-P[i+1],z=P[j+2]-P[i+2],c=N[i]*N[j]+N[i+1]*N[j+1]+N[i+2]*N[j+2];
    let q=c>.35?(x*N[i]+y*N[i+1]+z*N[i+2])/8:0,r=c>.35?(x*N[j]+y*N[j+1]+z*N[j+2])/8:0;const g=Math.hypot(x,y,z)*.12;q=Math.max(-g,Math.min(g,q));r=Math.max(-g,Math.min(g,r));
    for(let c=0;c<3;c++)p.push((P[i+c]+P[j+c])/2-q*N[i+c]+r*N[j+c]);return m};
  const J=new Uint32Array(I.length*4);let o=0;for(let i=0;i<I.length;i+=3){const a=I[i],b=I[i+1],c=I[i+2],x=mitte(a,b),y=mitte(b,c),z=mitte(c,a);J.set([a,x,z,x,b,y,z,y,c,x,y,z],o);o+=12}
  const pos=new Float32Array(p),stoff=new Uint8Array(n),ao=new Uint8Array(n),faser=F?new Float32Array(n*3):null,von=new Uint32Array(n);stoff.set(M);ao.set(A);if(F)faser.set(F);for(let i=0;i<nv;i++)von[i]=i;
  for(let i=0;i<K.length;i+=2){const m=nv+i/2,a=K[i],b=K[i+1];stoff[m]=M[a];ao[m]=A[a]+A[b]>>1;von[m]=a;if(F)for(let c=0;c<3;c++)faser[m*3+c]=(F[a*3+c]+F[b*3+c])/2}
  return{pos,idx:J,faser,stoff,ao,von,nv,paar:K,L:d.L.map(q=>({...q,io:q.io*4,im:q.im*4}))}}
