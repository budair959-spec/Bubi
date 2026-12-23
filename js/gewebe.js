// Bausteine für Gewebeschnitte: Epithelien, Muskelschichten, Bindegewebe, Drüsen, Fett, Blutgefäße, Schwellgewebe.
// Alles in den 1000er-Einheiten der Szene. Zufall ist fest gesät, jede Szene sieht also immer gleich aus.
import {c,HAEM,BLUT,VENE,rnd,mix,hell,dunkel,kreis,oval,rect,poly,kurve,linie,blob,ery} from './zeichnen.js';
export const LUMEN='#fffaf4',ROSA='#eda3b0',MUSKEL='#dc8c97',KOLL='#f6cfd0',RAND='#a8485c';
export const im=(r,a=-700,b=1700)=>a+r()*(b-a);
// Glatte Kurve durch die Punkte p, gleichmäßig im Abstand d abgetastet
export function bahn(p,d=20,zu=false){const n=p.length,q=[],g=i=>zu?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))],K=zu?n:n-1;
  for(let i=0;i<K;i++){const[a,b,e,f]=[g(i-1),g(i),g(i+1),g(i+2)];for(let k=0;k<14;k++){const t=k/14,T=t*t,U=T*t;q.push([0,1].map(j=>.5*(2*b[j]+(e[j]-a[j])*t+(2*a[j]-5*b[j]+4*e[j]-f[j])*T+(3*b[j]-a[j]-3*e[j]+f[j])*U)))}}
  q.push(zu?q[0]:p[n-1]);let L=0;const s=[0];for(let i=1;i<q.length;i++)s.push(L+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));
  const m=Math.max(2,Math.round(L/d)),o=[];for(let i=0,j=0;i<=m;i++){const z=L*i/m;while(j<q.length-2&&s[j+1]<z)j++;const t=(z-s[j])/((s[j+1]-s[j])||1);o.push([q[j][0]+(q[j+1][0]-q[j][0])*t,q[j][1]+(q[j+1][1]-q[j][1])*t])}return o}
export const ring=(x,y,a,b=a,n=14,wob=0,seed=1)=>{const r=rnd(seed),p=[];for(let i=0;i<n;i++){const t=i/n*6.2832,k=1+(r()-.5)*2*wob;p.push([x+Math.cos(t)*a*k,y+Math.sin(t)*b*k])}return p};
// Buchtiger Umriss, etwa für gefaltete Schleimhaut: innen tief, außen flach
export const stern=(x,y,R,tief,f,n=f*4,seed=1)=>{const r=rnd(seed),h=[];for(let i=0;i<f;i++)h.push(.75+r()*.5);const p=[];for(let i=0;i<n;i++){const t=i/n*6.2832,k=R*(1-tief*(.5-.5*Math.cos(t*f))*h[(i*f/n)|0]);p.push([x+Math.cos(t)*k,y+Math.sin(t)*k])}return p};
// Gelappter Drüsenumriss: runde Buchten nach außen, schmale Falten nach innen
export const lappen=(x,y,R,tief,f,seed=1,n=f*7)=>{const r=rnd(seed),h=[];for(let i=0;i<=f;i++)h.push(.45+r()*.8);h[f]=h[0];const p=[];for(let i=0;i<n;i++){const u=i/n*f,j=Math.floor(u),z=u-j,k=R*(1-tief*Math.pow(1-Math.sin(z*3.1416),1.7)*(z<.5?h[j]:h[j+1])),t=i/n*6.2832;p.push([x+Math.cos(t)*k,y+Math.sin(t)*k])}return p};
const nor=(q,i,zu)=>{const n=q.length,a=q[i?i-1:zu?n-2:0],b=q[i<n-1?i+1:zu?1:n-1],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[-y/l,x/l]};
// Einschichtiges Epithel auf der Linie p. seite 1 zeigt bei Kreisen nach innen, bei Linien von links nach rechts nach unten.
// w Zellbreite, h Höhe, k Kernlage 0..1, a/b Kernhalbmesser, becher Anteil Becherzellen, zil Zilienlänge, saum Bürstensaum, reihen 2 = mehrreihig
export function epi(p,o={}){const{w=24,h=50,f=ROSA,s=RAND,k=.32,zu=false,becher=0,zil=0,saum=0,reihen=1}=o,S=o.seite||1,r=rnd(o.seed||5),q=bahn(p,w,zu),N=q.map((_,i)=>{const v=nor(q,i,zu);return[v[0]*S,v[1]*S]}),kf=o.kf||HAEM,b=o.b||Math.min(w*.32,h*.3),a=o.a||Math.min(h*.24,Math.max(b,h*.2));
  for(let i=0;i<q.length-1;i++){const A=q[i],B=q[i+1],U=N[i],V=N[i+1],H=h*(1+(r()-.5)*(o.wob||.08)),C=[B[0]+V[0]*H,B[1]+V[1]*H],D=[A[0]+U[0]*H,A[1]+U[1]*H],m=[(A[0]+B[0])/2,(A[1]+B[1])/2],n=[(U[0]+V[0])/2,(U[1]+V[1])/2],rot=Math.atan2(n[1],n[0]),bz=r()<becher;
    poly([A,B,C,D],o.f2?(r()<.5?f:o.f2):f,s,o.lw||Math.max(1,w*.06));
    if(zil){const z=[];for(let j=0;j<4;j++){const t=(j+.5)/4,X=D[0]+(C[0]-D[0])*t,Y=D[1]+(C[1]-D[1])*t;linie([[X,Y],[X+n[0]*zil*.6-n[1]*zil*.1,Y+n[1]*zil*.6+n[0]*zil*.1],[X+n[0]*zil-n[1]*zil*.28,Y+n[1]*zil+n[0]*zil*.28]],o.zf||'#b8707e',Math.max(1,w*.06))}}
    if(saum)linie([D,C],o.zf||'#8c2c48',saum,'butt');
    if(bz){oval(m[0]+n[0]*h*.66,m[1]+n[1]*h*.66,h*.3,w*.52,rot,o.bf||'#cfe3f2','#7fa6c4',Math.max(1,w*.05));oval(m[0]+n[0]*h*.2,m[1]+n[1]*h*.2,h*.08,w*.3,rot,kf)}
    else if(o.kern!==false){const K=reihen>1?(i%2?k-.12:k+.2):k+(r()-.5)*.08;oval(m[0]+n[0]*h*K,m[1]+n[1]*h*K,a,b,rot,kf);if(reihen>1&&i%3===0)oval(A[0]+U[0]*h*.09,A[1]+U[1]*h*.09,b*.8,b*.8,0,dunkel(kf,.2))}}
  if(o.basis!==0)linie(q,o.basis||'#c0607a',o.bw||Math.max(1.5,w*.1));return q}
// Mehrschichtiges Plattenepithel: unten kleine runde, oben flache Zellen. dicke gesamt, n Schichten, horn Hornschicht
export function platten(p,o={}){const{dicke=160,n=8,w=26,zu=false}=o,S=o.seite||1,r=rnd(o.seed||6),q=bahn(p,w,zu),N=q.map((_,i)=>{const v=nor(q,i,zu);return[v[0]*S,v[1]*S]});
  kurve([...q,...q.map((a,i)=>[a[0]+N[i][0]*dicke,a[1]+N[i][1]*dicke]).reverse()],'#f2b4bd');
  for(let j=0;j<n;j++){const t=j/(n-1),H=dicke/n*(1.35-.8*t),off=dicke*(t*.93+.035)*(1-.12*(1-t)*t),ww=w*(1+t*1.5),st=Math.max(1,Math.round(1+t*1.5));for(let i=j%2;i<q.length;i+=st){const v=N[i],X=q[i][0]+v[0]*off,Y=q[i][1]+v[1]*off,rot=Math.atan2(v[1],v[0])+1.571;oval(X,Y,ww*.54,H*.56,rot,mix('#d987a0','#fbdcd8',t),'rgba(168,72,92,.55)',Math.max(.8,w*.05));if(t<.95||!o.horn)oval(X+(r()-.5)*3,Y,w*(.26+t*.06),Math.min(H*.32,w*(.3-t*.18)),rot,HAEM)}}
  if(o.horn){const d=q.map((a,i)=>[a[0]+N[i][0]*(dicke+o.horn*.4),a[1]+N[i][1]*(dicke+o.horn*.4)]);linie(d,'#d9737f',o.horn);linie(d,'#f0a8a8',o.horn*.4)}linie(q,'#b8506c',Math.max(1.5,w*.1))}
// Übergangsepithel mit Deckzellen
export function uro(p,o={}){const{w=26,h=26,n=3,zu=false}=o,S=o.seite||1,q=bahn(p,w,zu),N=q.map((_,i)=>{const v=nor(q,i,zu);return[v[0]*S,v[1]*S]});
  for(let j=0;j<n;j++)for(let i=j%2;i<q.length;i++){const v=N[i],o1=h*(j*.92+.5),X=q[i][0]+v[0]*o1,Y=q[i][1]+v[1]*o1,rot=Math.atan2(v[1],v[0]);oval(X,Y,h*.58,w*.54,rot,j?'#efb0bc':'#e08ea4','#b0566e',Math.max(1,w*.05));oval(X,Y,h*.27,w*.25,rot,HAEM)}
  for(let i=1;i<q.length-1;i+=2){const v=N[i],o1=h*(n*.92+.5),X=q[i][0]+v[0]*o1,Y=q[i][1]+v[1]*o1,rot=Math.atan2(v[1],v[0]);oval(X,Y,h*.78,w*1.12,rot,'#f7ccd0','#a8485c',Math.max(1,w*.07));const e=i%4===1?w*.34:0;oval(X-v[1]*e,Y+v[0]*e,h*.24,w*.24,rot,HAEM);if(e)oval(X+v[1]*e,Y-v[0]*e,h*.24,w*.24,rot,HAEM)}linie(q,'#b8506c',Math.max(1.5,w*.09))}
// Drüsenendstück oder Tubulus im Querschnitt
export function druese(x,y,R,o={}){const p=ring(x,y,R,R*(o.q||1),o.n||9,o.wob??.08,o.seed||1),w=o.w||R*.42;if(o.licht!==null)kurve(p,o.licht||LUMEN);epi(p,{zu:true,w,h:o.h||R*.72,k:.28,...o,wob:.05});if(o.kolloid)kreis(x,y,R-(o.h||R*.72)-2,o.kolloid)}
// Lockeres Bindegewebe mit Fibroblasten
export function binde(r,n,x0,y0,x1,y1,o={}){const l=o.l||90,f=o.f||'rgba(214,120,136,.45)';for(let i=0;i<n;i++){const x=im(r,x0,x1),y=im(r,y0,y1),a=(o.rot||0)+(r()-.5)*(o.streu??3.1),C=Math.cos(a)*l,S=Math.sin(a)*l,b=(r()-.5)*l*.5;linie([[x,y],[x+C*.33-S*b/l,y+S*.33+C*b/l],[x+C*.66+S*b/l,y+S*.66-C*b/l],[x+C,y+S]],f,o.w||4);if(i%(o.kern||4)===0)oval(x+C*.4,y+S*.4,o.a||9,o.b||3.4,a,HAEM)}}
// Straffe parallele Kollagenbündel, gewellt, mit flachen Sehnenzellkernen
export function straff(r,x0,y0,x1,y1,o={}){const d=o.d||16,A=o.amp??7,P=o.per||150,v=o.rot||0;for(let y=y0,i=0;y<=y1;y+=d,i++){const p=[];for(let x=x0;x<=x1;x+=P/4)p.push([x,y+Math.sin(x/P*6.283+i*.18)*A]);linie(p,i%2?(o.f||'#eda9ad'):(o.f2||'#f7cccb'),d*.92,'butt');if(i%(o.kern||3)===0)for(let x=x0+r()*180;x<x1;x+=130+r()*150)oval(x,y+Math.sin(x/P*6.283+i*.18)*A+d*.5,o.a||20,o.b||3.6,Math.cos(x/P*6.283+i*.18)*A*6.283/P,HAEM)}}
// Glatte Muskulatur als waagerechte Schicht, längs oder quer getroffen
export function glattL(r,x0,y0,x1,y1,o={}){rect(x0,y0,x1-x0,y1-y0,o.f||MUSKEL);const d=o.d||13;for(let y=y0+d/2,i=0;y<y1;y+=d,i++){linie([[x0,y],[(x0+x1)/2,y+(i%2?3:-3)],[x1,y]],i%2?'rgba(168,64,84,.4)':'rgba(255,220,220,.5)',1.6);for(let x=x0+r()*110;x<x1;x+=80+r()*90)oval(x,y,o.a||13,o.b||2.8,0,HAEM)}}
export function glattQ(r,x0,y0,x1,y1,o={}){rect(x0,y0,x1-x0,y1-y0,'#f3c8c8');const d=o.d||17;for(let y=y0+d*.5,j=0;y<y1;y+=d*.88,j++)for(let x=x0+(j%2)*d/2;x<x1;x+=d){blob(x,y,d*.46,d*.42,o.f||MUSKEL,null,0,{seed:(j*31+x)|0,n:6,wob:.14});if(r()<.34)kreis(x,y,d*.15,HAEM)}}
// Glattes Muskelbündel, frei gedreht
export function buendel(r,x,y,l,h,rot,o={}){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.ellipse(0,0,l/2,h/2,0,0,7);c.clip();glattL(r,-l/2,-h/2,l/2,h/2,o);c.restore()}
export function ringmuskel(r,x,y,a,b,o={}){const d=o.d||13,rf=o.q||1;c.save();c.beginPath();c.ellipse(x,y,b,b*rf,0,0,6.2832);c.closePath();c.moveTo(x+a,y);c.ellipse(x,y,a,a*rf,0,0,6.2832);c.clip('evenodd');oval(x,y,b,b*rf,0,o.f||MUSKEL);for(let R=a+d/2,i=0;R<b;R+=d,i++){c.beginPath();c.ellipse(x,y,R,R*rf,0,0,7);c.strokeStyle=i%2?'rgba(168,64,84,.4)':'rgba(255,220,220,.5)';c.lineWidth=1.6;c.stroke();for(let t=r();t<6.28;t+=(90+r()*70)/R)oval(x+Math.cos(t)*R,y+Math.sin(t)*R*rf,o.a||13,o.b||2.8,t+1.57,HAEM)}c.restore()}
export function laengsring(r,x,y,a,b,o={}){const d=o.d||15,rf=o.q||1;c.save();c.beginPath();c.ellipse(x,y,b,b*rf,0,0,6.2832);c.closePath();c.moveTo(x+a,y);c.ellipse(x,y,a,a*rf,0,0,6.2832);c.fillStyle='#f3c8c8';c.fill('evenodd');c.restore();for(let R=a+d*.5;R<b;R+=d*.95)for(let t=0;t<6.27;t+=6.2832/Math.round(6.2832*R/d)){kreis(x+Math.cos(t)*R,y+Math.sin(t)*R*rf,d*.43,o.f||MUSKEL);if(r()<.3)kreis(x+Math.cos(t)*R,y+Math.sin(t)*R*rf,d*.15,HAEM)}}
export function fett(r,x0,y0,x1,y1,d=60,o={}){rect(x0,y0,x1-x0,y1-y0,'#f3c9b8');for(let y=y0+d/2,j=0;y<y1+d*.4;y+=d*.84,j++)for(let x=x0+(j%2)*d/2;x<x1+d*.5;x+=d){const p=[];for(let i=0;i<7;i++){const t=i/7*6.283+.3,k=d*(.5+(r()-.5)*.08);p.push([x+Math.cos(t)*k,y+Math.sin(t)*k])}kurve(p,'#fffaf0','#d99a92',Math.max(1.2,d*.035));if(r()<.5){const t=r()*6.28;oval(x+Math.cos(t)*d*.44,y+Math.sin(t)*d*.44,d*.11,d*.035,t+1.57,HAEM)}}}
// Dicht gepackte Lymphozyten
export function lymph(r,x,y,a,b,n,s=5,f=HAEM){for(let i=0;i<n;i++){const t=r()*6.283,q=Math.sqrt(r());kreis(x+Math.cos(t)*a*q,y+Math.sin(t)*b*q,s*(.8+r()*.4),f)}}
export function gefaess(x,y,R,o={}){const V=o.vene,w=R*(V?.12:.34),p=ring(x,y,R,R*(V?.72:.95),12,V?.12:.04,o.seed||3);kurve(p,V?'#eab4c0':'#dc7f8f',RAND,Math.max(1,R*.05));const q=ring(x,y,R-w,(R-w)*(V?.68:.93),12,V?.12:.05,o.seed||3);kurve(q,o.leer?LUMEN:V?mix(VENE,'#c84a68',.45):BLUT,'#7a2440',Math.max(1,R*.05));for(let i=0;i<(V?6:11);i++){const t=i/(V?6:11)*6.283;oval(x+Math.cos(t)*(R-w*.45),y+Math.sin(t)*(R-w*.45)*(V?.7:.95),R*.13,R*.05,t+1.57,HAEM)}if(o.zellen){const r=rnd(o.seed||3);for(let i=0;i<o.zellen;i++){const t=r()*6.28,k=Math.sqrt(r())*(R-w)*.8;ery(x+Math.cos(t)*k,y+Math.sin(t)*k*(V?.68:.93),o.e||R*.13,t,.8)}}}
export const nervQ=(x,y,R,o={})=>{const r=rnd(o.seed||2);kreis(x,y,R,'#f7e3a6','#b88a3a',R*.09);for(let i=0;i<(o.n||26);i++){const t=i*2.4,k=Math.sqrt(i/(o.n||26))*R*.82;kreis(x+Math.cos(t)*k,y+Math.sin(t)*k,R*.085,'#fffaf0','#6a5a8c',R*.03)}for(let i=0;i<5;i++)oval(x+(r()-.5)*R,y+(r()-.5)*R,R*.09,R*.04,r()*3,HAEM)};
// Schwellgewebe: Bluträume zwischen Balken. drin(x,y) begrenzt die Fläche
export function schwamm(r,x0,y0,x1,y1,d,drin,o={}){for(let y=y0;y<y1;y+=d*.86)for(let x=x0+((y/d|0)%2)*d/2;x<x1;x+=d){const X=x+(r()-.5)*d*.4,Y=y+(r()-.5)*d*.4;if(!drin(X,Y))continue;blob(X,Y,d*(.3+r()*.2),d*(.22+r()*.2),r()<.5?(o.f||'#a02a40'):(o.f2||'#8a2038'),o.s||'#e6a0a6',d*.05,{seed:(x*7+y*13)|0,rot:r()*3,wob:.28,n:9})}}
