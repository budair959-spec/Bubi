// Stufenloser Zoom durch verschachtelte Szenen. Jede Szene enthält an "ziel" die nächste.
import {setCtx} from './zeichnen.js';import {S1} from './szenen1.js';import {S2} from './szenen2.js';import {S3} from './szenen3.js';import {S4} from './szenen4.js';
export const SZENEN={...S1,...S2,...S3,...S4};
const ruhig=matchMedia('(prefers-reduced-motion: reduce)');
export class Mikro{
  constructor(cv,cb){this.cv=cv;this.g=cv.getContext('2d');this.cb=cb;this.cache={};this.on=false;this.i=0;this.x=this.y=500;this.k=1;this.fahrt=null;this.zuletzt=0}
  start(reise,i=0){this.reise=reise;this.i=i;this.x=this.y=500;this.k=1;this.on=true;this.fahrt=null;this.cache={};this.maler();this.cb.stufe(i)}
  stop(){this.on=false;this.cache={}}
  get s0(){return Math.min(this.W,this.H)/1000}
  sz(i){return SZENEN[this.reise[i]]}
  breite(i){const a=this.sz(i),b=this.sz(i+1);return b&&a.ziel?Math.min(200,Math.max(26,b.um/a.um*1000)):0} // Größe der nächsten Szene in dieser
  groesse(W,H){this.W=W;this.H=H;this.d=Math.min(devicePixelRatio||1,2);this.cv.width=W*this.d;this.cv.height=H*this.d;this.cache={};this.maler()}
  um(){ // Mikrometer pro Bildpunkt, zwischen zwei Stufen logarithmisch überblendet
    const a=this.sz(this.i),w=this.breite(this.i),p=a.um/1000/(this.s0*this.k);if(!w)return p;const n=this.sz(this.i+1).um/w*1000/1000/(this.s0*this.k)/1;const t=Math.max(0,Math.min(1,Math.log(this.k)/Math.log(1000/w)));return Math.exp(Math.log(p)*(1-t)+Math.log(n)*t)}
  zoom(f,px=this.W/2,py=this.H/2,zug=.5){const s=this.s0*this.k,ux=(px-this.W/2)/s+this.x,uy=(py-this.H/2)/s+this.y;
    const max=this.breite(this.i)?1e9:9;this.k=Math.min(max,this.k*f);const t=this.s0*this.k;this.x=ux-(px-this.W/2)/t;this.y=uy-(py-this.H/2)/t;
    const z=this.sz(this.i).ziel;if(f>1&&this.breite(this.i)&&this.k>1.15){const q=1-Math.pow(1/f,zug*2.2);this.x+=(z[0]-this.x)*q;this.y+=(z[1]-this.y)*q}
    if(f<1&&this.k<2.5){const q=1-Math.pow(f,1.3);this.x+=(500-this.x)*q;this.y+=(500-this.y)*q}
    this.wechsel();this.bewegt()}
  schieben(dx,dy){const s=this.s0*this.k;this.x-=dx/s;this.y-=dy/s;this.grenze();this.bewegt()}
  grenze(){for(const[a,L]of[['x',this.W],['y',this.H]]){const h=L/2/(this.s0*this.k),lo=-650+h,hi=1650-h;this[a]=lo>hi?500:Math.max(lo,Math.min(hi,this[a]))}}
  wechsel(){const w=this.breite(this.i);
    if(w&&this.k*w/1000>=.94){const z=this.sz(this.i).ziel;this.x=(this.x-z[0])*1000/w+500;this.y=(this.y-z[1])*1000/w+500;this.k*=w/1000;this.i++;this.cb.stufe(this.i)}
    else if(this.k<.92&&this.i>0){const v=this.breite(this.i-1),z=this.sz(this.i-1).ziel;this.x=(this.x-500)*v/1000+z[0];this.y=(this.y-500)*v/1000+z[1];this.k*=1000/v;this.i--;this.cb.stufe(this.i)}
    else if(this.i===0&&this.k<.6){this.k=.6;if(!this.fahrt)this.cb.raus()}}
  geh(i){if(i===this.i){this.fahrt={i,ende:1};}else this.fahrt={i};if(ruhig.matches){this.start(this.reise,i);return}this.bewegt()}
  bewegt(){this.zuletzt=performance.now();this.maler()}
  maler(){if(!this.raf&&this.on)this.raf=requestAnimationFrame(t=>{this.raf=0;if(this.on)this.bild(t)})}
  bild(t){const dt=Math.min(.05,(t-(this.t0||t))/1000||.016);this.t0=t;const F=this.fahrt;
    if(F){if(F.i>this.i)this.zoom(Math.pow(1000/this.breite(this.i),dt/1.5),undefined,undefined,1.6);else if(F.i<this.i)this.zoom(Math.pow(1000/this.breite(this.i-1),-dt/1.1));
      else{const q=1-Math.pow(.002,dt);this.k*=Math.pow(1/this.k,q);this.x+=(500-this.x)*q;this.y+=(500-this.y)*q;if(Math.abs(this.k-1)<.004&&Math.hypot(this.x-500,this.y-500)<2){this.k=1;this.x=this.y=500;this.fahrt=null}}
      this.zuletzt=t}
    const mov=t-this.zuletzt<140;this.male(mov);this.cb.bild(this);if(mov||this.fahrt)this.maler()}
  szene(n,s,ox,oy,mov){const C=this.cache[n],W=this.W,H=this.H,d=this.d,m=.22;let neu=!C;if(C){const r=s/C.s,ex=ox-C.ox*r,ey=oy-C.oy*r;C.L=[ex-W*m*r,ey-H*m*r,W*(1+2*m)*r,H*(1+2*m)*r];
      const deckt=C.L[0]<=1&&C.L[1]<=1&&C.L[0]+C.L[2]>=W-1&&C.L[1]+C.L[3]>=H-1;neu=mov?(!deckt||r>2.4):(Math.abs(r-1)>.001||Math.abs(ex)>.5||Math.abs(ey)>.5)}
    let c=C;if(neu){const cv=C?.cv||document.createElement('canvas');const w=Math.ceil(W*(1+2*m)*d),h=Math.ceil(H*(1+2*m)*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.setLineDash([]);x.setTransform(d*s,0,0,d*s,(ox+W*m)*d,(oy+H*m)*d);setCtx(x);x.save();SZENEN[n].draw();x.restore();c=this.cache[n]={cv,s,ox,oy,L:[-W*m,-H*m,W*(1+2*m),H*(1+2*m)]}}
    this.g.drawImage(c.cv,...c.L)}
  male(mov){const g=this.g,W=this.W,H=this.H,s=this.s0*this.k,ox=W/2-this.x*s,oy=H/2-this.y*s;g.setTransform(this.d,0,0,this.d,0,0);g.globalAlpha=1;this.szene(this.reise[this.i],s,ox,oy,mov);
    const w=this.breite(this.i),kk=this.k*w/1000;this.naechste=kk;if(w){const z=this.sz(this.i).ziel,X=z[0]*s+ox,Y=z[1]*s+oy;
      if(kk>.2){const a=Math.min(1,(kk-.2)/.14),cs=this.s0*kk,voll=Math.hypot(W,H),q=Math.max(0,(kk-.5)/.38),R=cs*480*(1-q)+voll*Math.min(1,q)*1;g.save();g.beginPath();g.arc(X,Y,Math.max(R,cs*480),0,7);g.clip();g.globalAlpha=a;this.szene(this.reise[this.i+1],cs,X-500*cs,Y-500*cs,mov);g.restore();
        if(q<1){g.globalAlpha=a*(1-q);g.beginPath();g.arc(X,Y,Math.max(R,cs*480),0,7);g.lineWidth=5;g.strokeStyle='#2a1740';g.stroke();g.globalAlpha=1}}
    }
    for(const n in this.cache)if(n!==this.reise[this.i]&&n!==this.reise[this.i+1]&&n!==this.reise[this.i-1])delete this.cache[n]}
  punkt(u){const s=this.s0*this.k;return[(u[0]-this.x)*s+this.W/2,(u[1]-this.y)*s+this.H/2]}
}
