// Zeichen-Helfer für die Mikroskop-Szenen. Jede Szene malt in ein Feld von 1000 × 1000 Einheiten
// und darüber hinaus (etwa -700 bis 1700), damit Hoch- und Querformat gefüllt sind.
export const INK='#2a1740',EOS='#e9899f',HAEM='#5a3a8c',MITO='#e8894a',ER='#3f8fa8',GOLGI='#d3a33a',BLUT='#c8283c',VENE='#4668b5',KNO='#ecd9ae',GALLE='#6f9a3c';
export let c=null;export const setCtx=x=>{c=x};
export const rnd=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
export const hell=(a,t=.4)=>mix(a,'#ffffff',t),dunkel=(a,t=.3)=>mix(a,'#2a1740',t);
export const bg=f=>{c.fillStyle=f;c.fillRect(-3000,-3000,7000,7000)};
export function fs(f,s,w=3){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
export function kreis(x,y,r,f,s,w){c.beginPath();c.arc(x,y,r,0,7);fs(f,s,w)}
export function oval(x,y,a,b,rot,f,s,w){c.beginPath();c.ellipse(x,y,a,b,rot||0,0,7);fs(f,s,w)}
export function rect(x,y,w,h,f,s,l){c.beginPath();c.rect(x,y,w,h);fs(f,s,l)}
export function rund(x,y,w,h,r,f,s,l){c.beginPath();c.roundRect(x,y,w,h,r);fs(f,s,l)}
export function poly(p,f,s,w,zu=true){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(zu)c.closePath();fs(f,s,w)}
export function weich(p,zu){c.beginPath();const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(zu){c.moveTo(...m(p[n-1],p[0]));for(let i=0;i<n;i++)c.quadraticCurveTo(...p[i],...m(p[i],p[(i+1)%n]));c.closePath()}
  else{c.moveTo(...p[0]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(...p[i],...(i===n-2?p[n-1]:m(p[i],p[i+1])));if(n===2)c.lineTo(...p[1])}}
export function kurve(p,f,s,w,zu=true){weich(p,zu);fs(f,s,w)}
export function linie(p,s,w=3,cap='round'){c.lineCap=cap;c.lineJoin='round';weich(p,false);c.strokeStyle=s;c.lineWidth=w;c.stroke()}
export function blobP(x,y,a,b,wob=.12,seed=1,n=11,rot=0){const r=rnd(seed),p=[];for(let i=0;i<n;i++){const t=i/n*6.2832,k=1+(r()-.5)*2*wob,X=Math.cos(t)*a*k,Y=Math.sin(t)*b*k;p.push([x+X*Math.cos(rot)-Y*Math.sin(rot),y+X*Math.sin(rot)+Y*Math.cos(rot)])}return p}
export function blob(x,y,a,b,f,s,w,o={}){kurve(blobP(x,y,a,b,o.wob,o.seed,o.n,o.rot),f,s,w)}
export function schlauch(p,w,col,o={}){linie(p,dunkel(col,.35),w,o.cap);linie(p,col,w*.88,o.cap);if(!o.flach){linie(p,hell(col,.22),w*.55,o.cap);linie(p,hell(col,.42),w*.22,o.cap)}}
export function kugel(x,y,r,col){const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,hell(col,.6));g.addColorStop(.6,col);g.addColorStop(1,dunkel(col,.35));c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=g;c.fill()}
export function verlauf(x0,y0,x1,y1,...st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
export function kern(x,y,a,b=a,o={}){const r=rnd(o.seed||3);blob(x,y,a,b,hell(HAEM,.35),HAEM,Math.max(1.5,a*.07),{wob:.05,seed:o.seed||3,rot:o.rot});
  for(let i=0;i<(o.n??9);i++){const t=r()*6.28,q=Math.sqrt(r())*.72;blob(x+Math.cos(t)*a*q,y+Math.sin(t)*b*q,a*.14*(.6+r()),b*.1*(.6+r()),mix(HAEM,'#9a7cc8',.35),null,0,{seed:i+9,n:7,wob:.3})}
  if(o.nuk!==false)kugel(x+a*.2,y-b*.12,Math.min(a,b)*.24,HAEM)}
export function mito(x,y,l,h,rot=0,o={}){c.save();c.translate(x,y);c.rotate(rot);rund(-l/2,-h/2,l,h,h/2,hell(MITO,.15),dunkel(MITO,.25),Math.max(1,h*.07));
  c.lineCap='round';c.strokeStyle=dunkel(MITO,.35);c.lineWidth=Math.max(.8,h*.06);const n=o.n||Math.max(3,Math.round(l/h*3));c.beginPath();for(let i=1;i<n;i++){const X=-l/2+h*.15+i*(l-h*.3)/n,u=i%2?1:-1;c.moveTo(X,u*h*.38);c.lineTo(X+h*.05,-u*h*.16)}c.stroke();c.restore()}
export function er(x,y,w,n,o={}){const r=rnd(o.seed||5),d=o.d||18;for(let i=0;i<n;i++){const a=i*d,p=[];for(let k=0;k<=6;k++)p.push([x+k*w/6+(o.bogen||0)*Math.sin(k/6*3.14)*0,y+a+Math.sin(k*1.1+i*.4)*d*.35-(o.bogen||0)*Math.sin(k/6*3.14)]);linie(p,ER,d*.5);linie(p,hell(ER,.6),d*.26);
  if(o.rau!==false)for(let k=0;k<w/(d*.75);k++){const t=k/(w/(d*.75))*6,i0=Math.min(5,t|0),f=t-i0;kreis(p[i0][0]+(p[i0+1][0]-p[i0][0])*f,p[i0][1]+(p[i0+1][1]-p[i0][1])*f-d*.32,d*.12,INK)}}}
export function golgi(x,y,w,n=5,d=16,rot=0){c.save();c.translate(x,y);c.rotate(rot);for(let i=0;i<n;i++){const k=w*(1-i*.1);linie([[-k/2,i*d-w*.12],[-k/4,i*d+w*.05],[k/4,i*d+w*.05],[k/2,i*d-w*.12]],dunkel(GOLGI,.2),d*.72);linie([[-k/2,i*d-w*.12],[-k/4,i*d+w*.05],[k/4,i*d+w*.05],[k/2,i*d-w*.12]],hell(GOLGI,.3),d*.45)}
  for(let i=0;i<6;i++)kugel(-w*.6+i*w*.24,n*d+d+(i%2)*d,d*.4,GOLGI);c.restore()}
export function bilayer(x0,x1,y,o={}){const r=o.r||9,h=o.h||52,f=o.f||(()=>0),col=o.col||'#e59ab4';c.strokeStyle=o.fett||'#d9b26a';c.lineWidth=r*.32;c.lineCap='round';c.beginPath();
  for(let x=x0;x<=x1;x+=r*2.05){if(o.frei&&o.frei(x))continue;const q=y+f(x);for(const u of[-1,1])for(const e of[-.4,.4]){c.moveTo(x+e*r,q+u*h*.9);c.quadraticCurveTo(x+e*r*1.9,q+u*h*.45,x+e*r*.7,q+u*h*.06)}}c.stroke();
  for(let x=x0;x<=x1;x+=r*2.05){if(o.frei&&o.frei(x))continue;const q=y+f(x);kugel(x,q-h,r,col);kugel(x,q+h,r,o.col2||col)}}
export function helix(x,y0,y1,b,per,cols,o={}){const n=Math.round((y1-y0)/(per/10.5));const at=(y,ph)=>x+Math.sin((y-y0)/per*6.2832+ph)*b,z=(y,ph)=>-Math.cos((y-y0)/per*6.2832+ph)/* rechtsgängig */;const ph2=2.4,W=o.w||b*.2;
  const strang=(ph,vorn)=>{for(let y=y0;y<y1;y+=per/24){const v=z(y,ph)>0;if(v!==vorn)continue;c.beginPath();c.moveTo(at(y-1,ph),y-1);c.lineTo(at(y+per/22,ph),y+per/22);c.lineCap='round';c.strokeStyle=v?cols[ph?1:0]:dunkel(cols[ph?1:0],.35);c.lineWidth=W*(v?1:.8);c.stroke()}};
  strang(0,false);strang(ph2,false);
  if(o.basen!==false){const r=rnd(8),B=[['#d2453f','#3d8f63'],['#3d8f63','#d2453f'],['#3b6fc4','#e5b13a'],['#e5b13a','#3b6fc4']];for(let i=0;i<n;i++){const y=y0+i*per/10.5,a=at(y,0),e=at(y,ph2),m=(a+e)/2,q=B[r()*4|0];c.lineCap='butt';c.lineWidth=per/10.5*.5;c.strokeStyle=q[0];c.beginPath();c.moveTo(a,y);c.lineTo(m,y);c.stroke();c.strokeStyle=q[1];c.beginPath();c.moveTo(m,y);c.lineTo(e,y);c.stroke()}}
  strang(0,true);strang(ph2,true)}
export function spirale(x,y,r,col,n=4,dreh=0){for(let i=0;i<n;i++){const t=dreh+i*6.28/n;linie([[x+Math.cos(t)*r*.2,y+Math.sin(t)*r*.2],[x+Math.cos(t+.8)*r*.9,y+Math.sin(t+.8)*r*.9],[x+Math.cos(t+1.7)*r*.95,y+Math.sin(t+1.7)*r*.95],[x+Math.cos(t+2.3)*r*.45,y+Math.sin(t+2.3)*r*.45]],col,r*.24)}}
// Membranprotein aus senkrechten Helices
export function tm(x,y,n,w,h,col){for(let i=0;i<n;i++){const X=x-w/2+(i+.5)*w/n,o=(i%2)*h*.05;c.save();c.translate(X,y+o);c.rotate((i%3-1)*.07);rund(-w/n*.42,-h/2,w/n*.84,h,w/n*.4,verlauf(-w/n*.4,0,w/n*.4,0,dunkel(col,.25),hell(col,.35),dunkel(col,.15)));c.strokeStyle=dunkel(col,.35);c.lineWidth=w/n*.08;c.beginPath();for(let k=-h/2+w/n*.5;k<h/2-w/n*.5;k+=w/n*.42){c.moveTo(-w/n*.38,k+w/n*.22);c.lineTo(w/n*.38,k)}c.stroke();c.restore();
  if(i<n-1){const u=i%2?-1:1;linie([[X,y+u*h/2],[X+w/n/2,y+u*(h/2+h*.12)],[X+w/n,y+u*h/2]],dunkel(col,.1),w/n*.18)}}}
export function ery(x,y,r,rot=0,flach=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(1,flach);const g=c.createRadialGradient(0,0,r*.1,0,0,r);g.addColorStop(0,'#e8808a');g.addColorStop(.35,'#d6485a');g.addColorStop(.75,'#c8283c');g.addColorStop(1,'#8c1530');c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=g;c.fill();c.restore()}
export const reihe=(a,b,s,f)=>{for(let i=a;i<=b;i+=s)f(i)};
