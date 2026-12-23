// Szenen: männliche Geschlechtsorgane, Atemwege, Verdauung, Harnwege, Drüsen und Abwehrorgane.
import {c,HAEM,BLUT,VENE,KNO,GALLE,rnd,mix,hell,dunkel,bg,kreis,oval,rect,rund,poly,kurve,linie,blob,blobP,schlauch,kugel,verlauf,kern,mito,er,golgi,ery} from './zeichnen.js';
import {LUMEN,ROSA,MUSKEL,KOLL,RAND,im,bahn,ring,stern,lappen,epi,platten,uro,druese,binde,straff,glattL,glattQ,buendel,ringmuskel,laengsring,fett,lymph,gefaess,nervQ,schwamm} from './gewebe.js';
const spermium=(x,y,s,rot,l=9)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);linie([[4,0],[l,1.6],[l*2,-1.8],[l*3,1.4],[l*4,0]],'#7a5aa8',.9);oval(0,0,3.6,2.2,0,HAEM);c.restore()};
export const S3={
penis:{um:36000,ziel:[318,372],draw(){bg('#fbf6f2');const r=rnd(3);
  kreis(500,500,476,'#d99a86','#a5614e',9);kreis(500,500,456,'#f6ddd0');c.save();c.beginPath();c.arc(500,500,462,0,7);c.clip();binde(r,240,60,60,940,940,{l:70,w:2.5,f:'rgba(206,140,130,.4)',kern:9,a:4,b:1.6});c.restore();
  kreis(500,500,486,null,'#fbf6f2',12);kreis(500,500,474,null,'#c98672',14);
  kurve(ring(500,480,398,372,16,.01),'#f7e6dc','#e0a99a',9);
  const K=[[322,395,-1],[678,395,1]];for(const[x,y,s]of K){const P=ring(x,y,186,196,14,.03,s+4);kurve(P,'#e9a7a7','#f3d9cc',30);kurve(P,null,'#c58a80',3)}
  rect(484,250,32,290,'#f3d9cc');for(let i=0;i<9;i++)rect(484,262+i*31,32,9,'#e2a3a2');
  for(const[x,y]of K)schwamm(r,x-180,y-185,x+180,y+190,21,(X,Y)=>Math.hypot((X-x)/166,(Y-y)/176)<1&&Math.hypot(X-x,Y-y)>26&&Math.abs(X-500)>24);
  for(const[x,y]of K){kreis(x,y,17,'#dc7f8f','#8c2a48',4);kreis(x,y,7,BLUT)}
  const S=ring(500,690,158,128,14,.02,8);kurve(S,'#eeb3b2','#f0cfc4',12);schwamm(r,340,560,660,820,17,(X,Y)=>Math.hypot((X-500)/148,(Y-690)/118)<1&&Math.hypot((X-500)/74,(Y-690)/34)>1);
  kurve(ring(500,690,66,24,12,.05),'#f4c6c8','#a8485c',5);linie([[446,690],[480,694],[520,687],[554,690]],'#fffaf4',9);
  gefaess(500,152,25,{vene:true});gefaess(424,166,13);gefaess(576,166,13);nervQ(382,184,11);nervQ(618,184,11);gefaess(500,74,17,{vene:true});
 },L:[['Haut',116,790],['Tunica albuginea',142,330],['Schwellkörper (Corpus cavernosum)',690,480],['Tiefe Penisarterie',678,393],['Trennwand (Septum)',500,330],['Harnröhrenschwellkörper (Corpus spongiosum)',410,770],['Harnröhre',505,690],['Tiefe Rückenvene',500,152],['Rückenarterie',576,166],['Rückennerv',382,184]]},

schwellkoerper:{um:1500,ziel:[300,330],draw(){bg('#efb0b2');const r=rnd(8);binde(r,420,-700,-700,1700,1700,{l:80,w:5,f:'rgba(246,214,206,.7)',kern:5,a:8,b:3});
  for(const[x,y,l,h,a]of[[80,130,300,86,.5],[520,120,300,80,-.3],[560,560,330,95,1.2],[200,640,300,86,-.6],[860,430,300,90,.4],[820,900,340,96,-.2],[330,960,300,80,.3],[-160,430,280,90,1.3],[1180,140,300,90,.9],[1250,720,300,80,-.8],[-250,900,300,90,.2],[500,-260,320,90,.1],[520,1300,320,90,-.2],[-200,-200,300,80,-.4],[1200,1200,320,80,.6]])buendel(r,x,y,l,h,a,{d:12});
  const R=[[300,330,190,120,.2],[760,250,170,105,-.4],[700,740,150,105,.5],[90,850,170,95,-.2],[420,800,110,80,1],[1030,620,130,100,.1],[-230,180,200,110,.4],[1300,420,190,120,.2],[330,-90,190,90,.1],[900,-180,220,100,-.1],[-300,650,150,110,0],[250,1190,220,110,.1],[820,1200,210,120,-.2],[-300,1250,230,120,.2],[1400,1000,200,130,.3],[1400,-120,180,120,.3],[-350,-330,240,120,.2],[600,1540,260,110,0]];
  R.forEach(([x,y,a,b,w],i)=>{const p=blobP(x,y,a,b,.16,i+3,12,w);kurve(p,'#fbe9e4','#8c3a56',5);const q=bahn(p.map(([X,Y])=>[x+(X-x)*.86,y+(Y-y)*.86]),62,true);q.forEach((z,j)=>{const n=q[(j+1)%q.length];oval(z[0],z[1],12,3.6,Math.atan2(n[1]-z[1],n[0]-z[0]),HAEM)});for(let j=0;j<a*b/900;j++){const t=r()*6.28,k=Math.sqrt(r())*.72;ery(x+Math.cos(t)*a*k,y+Math.sin(t)*b*k,3.9,t,.75)}});
  gefaess(490,480,56,{seed:5,zellen:16,e:4});gefaess(905,560,32,{seed:9});nervQ(620,400,27,{n:18});
 },L:[['Blutraum (Kaverne)',345,300],['Endothel',300,455],['Glatte Muskulatur im Balken',560,600],['Balken (Trabekel)',170,480],['Rankenarterie',490,470],['Nervenfaserbündel',622,400],['Rote Blutkörperchen',760,250]]},

hoden:{um:46000,ziel:[470,430],draw(){bg('#fbf4ee');const r=rnd(4);
  kurve(ring(470,520,420,452,18,.01),'#f7e6dc','#d6b3a4',20);kurve(ring(470,520,398,430,18,.01),'#f3cfbf','#c58a80',5);
  c.save();kurve(ring(470,520,392,424,18,.01));c.clip();const H=[800,560];
  for(let i=0;i<13;i++){const t=1.05+i*.36,x=470+Math.cos(t)*400,y=520+Math.sin(t)*430,p=[];for(let k=0;k<230;k++){const u=.1+(k/230)*.86,b=(1-Math.abs(u*2-1)*.25)*u*62;p.push([H[0]+(x-H[0])*u+Math.sin(k*2.1)*b*-Math.sin(t),H[1]+(y-H[1])*u+Math.sin(k*2.1)*b*Math.cos(t)])}linie(p,'#c98a6c',8.5);linie(p,i%2?'#efc09c':'#e8b08e',5.4);const s=t+.18;linie([H,[470+Math.cos(s)*400,520+Math.sin(s)*430]],'#fbeee4',6)}
  c.restore();blob(800,560,62,130,'#f3d9cc','#c58a80',5,{seed:3});for(let i=0;i<16;i++)linie([[770+r()*50,470+r()*180],[790+r()*40,480+r()*170],[775+r()*50,470+r()*180]],'#b86a5c',6);
  const E=[];for(let k=0;k<170;k++){const u=k/170;E.push([905+Math.sin(u*2.6)*42+Math.sin(k*1.9)*(34-u*16),230+u*640+Math.cos(k*1.9)*8])}linie(E,'#8c5a4c',13);linie(E,'#e6b48c',9);
  for(let i=0;i<7;i++)linie([[815,440+i*7],[850,380-i*8],[880,300-i*6]],'#c98a6c',5);
  linie([[925,870],[985,880],[1000,760],[985,500],[1000,200],[990,-700]],'#a8606a',30);linie([[925,870],[985,880],[1000,760],[985,500],[1000,200],[990,-700]],'#e8a8a8',20);linie([[925,870],[985,880],[1000,760],[985,500],[1000,200],[990,-700]],'#fff4ec',5);
 },L:[['Tunica albuginea',215,175],['Hodenläppchen',240,560],['Samenkanälchen',440,400],['Scheidewand',455,820],['Hodennetz (Rete testis)',795,610],['Ausführende Gänge',850,372],['Nebenhoden',905,560],['Samenleiter',992,300]]},

samenkanal:{um:320,ziel:[540,430],draw(){bg('#fbeee6');const r=rnd(9);binde(r,130,-700,-700,1700,1700,{l:90,w:3,kern:5});
  const T=[[470,480,395],[1240,330,330],[1190,1110,350],[330,1300,340],[-420,900,330],[-420,120,330],[250,-330,330],[960,-370,330]];
  for(const[x,y,R]of T){oval(x,y,R+13,R+13,0,'#f6cdd0','#b8506c',4);for(let i=0;i<16;i++){const t=i/16*6.283+x;oval(x+Math.cos(t)*(R+8),y+Math.sin(t)*(R+8),22,4.5,t+1.57,HAEM)}kreis(x,y,R,'#f4c2cc','#c0607a',4);
    for(let i=0;i<R/8;i++){const t=i/(R/8|0)*6.283;kern(x+Math.cos(t)*R*.915,y+Math.sin(t)*R*.915,14,12,{n:4,nuk:false,seed:i+1})}
    for(let i=0;i<9;i++){const t=i*.698+.3;c.save();c.translate(x+Math.cos(t)*R*.84,y+Math.sin(t)*R*.84);c.rotate(t);poly([[-20,0],[4,-13],[22,0],[4,13]],'#d6c6ea','#7a5aa8',3);kreis(3,0,4.5,HAEM);c.restore();linie([[x+Math.cos(t)*R*.98,y+Math.sin(t)*R*.98],[x+Math.cos(t+.03)*R*.65,y+Math.sin(t+.03)*R*.65],[x+Math.cos(t)*R*.4,y+Math.sin(t)*R*.4]],'rgba(122,90,168,.4)',4)}
    for(let i=0;i<R/9;i++){const t=i/(R/9|0)*6.283+.06,q=.73+(i%2)*.05;kern(x+Math.cos(t)*R*q,y+Math.sin(t)*R*q,17,17,{n:11,nuk:false,seed:i+7})}
    for(let i=0;i<R/6;i++){const t=i/(R/6|0)*6.283,q=.55+(i%3)*.045;kreis(x+Math.cos(t)*R*q,y+Math.sin(t)*R*q,10,'#e9a7bd','#a8587c',2);kreis(x+Math.cos(t)*R*q,y+Math.sin(t)*R*q,5.5,HAEM)}
    kurve(ring(x,y,R*.43,R*.43,18,.14,x|0),LUMEN,'#e0a0ae',3);
    for(let i=0;i<R/7;i++){const t=i/(R/7|0)*6.283+r()*.1;spermium(x+Math.cos(t)*R*.43,y+Math.sin(t)*R*.43,2,t+3.14,15)}for(let i=0;i<9;i++)spermium(x+(r()-.5)*R*.4,y+(r()-.5)*R*.4,2,r()*6.28,12)}
  for(const[x,y]of[[880,640],[905,700],[850,720],[60,890],[20,840],[95,840],[760,850]]){blob(x,y,34,29,'#f3a86c','#a8602c',3,{seed:x});kern(x,y,13,13,{n:4});for(let i=0;i<6;i++)kreis(x+Math.cos(i)*24,y+Math.sin(i)*20,3,'#fff0c8')}
  gefaess(810,780,30,{zellen:5,e:8,seed:4});gefaess(-20,700,28,{vene:true,seed:6});
 },L:[['Spermatogonien',835,480],['Sertoli-Zelle',216,680],['Spermatozyten',470,186],['Spermatiden',668,560],['Reife Spermien',590,440],['Lichtung',450,500],['Leydig-Zellen',890,665],['Muskelartige Hüllzellen',190,190],['Blutkapillare',810,785]]},

spermium:{um:11,ziel:[905,500],draw(){bg('#eef4f6');const r=rnd(2);for(let i=0;i<110;i++)kreis(im(r),im(r),4+r()*8,'rgba(120,160,180,.14)');
  const Y=500;linie([[620,Y],[1000,Y],[1300,Y+14],[1800,Y-60]],'#3a5a88',64);linie([[620,Y],[1000,Y],[1300,Y+14],[1800,Y-60]],'#9cc0e0',54);
  for(let i=0;i<26;i++){const x=640+i*42;for(const s of[-1,1]){oval(x,Y+s*31,19,16,0,hell('#e8894a',.15),dunkel('#e8894a',.3),3);linie([[x-11,Y+s*31-6],[x-3,Y+s*31+6],[x+5,Y+s*31-6],[x+12,Y+s*31+6]],dunkel('#e8894a',.35),2.4)}}
  linie([[610,Y],[1800,Y]],'#d6e6f2',22);for(const s of[-9,-3,3,9])linie([[600,Y+s],[1800,Y+s]],'#2f5a8c',2.4);
  kurve([[60,Y],[110,Y-110],[270,Y-165],[470,Y-150],[585,Y-80],[600,Y],[585,Y+80],[470,Y+150],[270,Y+165],[110,Y+110]],'#cfe0ee','#2f5a8c',9);
  kurve([[82,Y],[125,Y-96],[270,Y-146],[400,Y-140],[400,Y+140],[270,Y+146],[125,Y+96]],'#e5b13a','#a8781c',5);
  kurve([[130,Y],[175,Y-78],[290,Y-118],[470,Y-118],[555,Y-66],[565,Y],[555,Y+66],[470,Y+118],[290,Y+118],[175,Y+78]],verlauf(130,Y-120,560,Y+120,'#7a5aa8','#4a2a7c'),'#2a1740',6);for(let i=0;i<30;i++)kreis(210+r()*300,Y-80+r()*160,5+r()*9,'rgba(255,255,255,.09)');
  rund(580,Y-34,44,68,12,'#8fb0cc','#2f5a8c',5);for(let i=0;i<3;i++)rect(588+i*11,Y-28,5,56,'#2f5a8c');
 },L:[['Akrosom',205,392],['Zellkern (dicht gepackte DNA)',350,520],['Zellmembran',470,348],['Hals mit Zentriol',602,500],['Mitochondrien-Spirale',770,532],['Achsenfaden (Axonem)',700,500],['Mittelstück',960,462]]},

axonem:{um:.42,ziel:null,draw(){bg('#eef4f6');const r=rnd(6);for(let i=0;i<400;i++)kreis(im(r),im(r),3+r()*5,'rgba(90,120,160,.13)');kreis(500,500,440,'#e3eef6','#d9907c',26);kreis(500,500,440,null,'#7a3a4c',5);kreis(500,500,412,null,'#7a3a4c',4);
  const mt=(x,y,R,a0,a1)=>{const n=13;for(let i=0;i<n;i++){const t=i/n*6.283;if(a0!==undefined&&Math.cos(t-a0)>a1)continue;kugel(x+Math.cos(t)*R,y+Math.sin(t)*R,R*.27,i%2?'#4a86bc':'#6fa8d8')}};
  for(let i=0;i<9;i++){const t=i/9*6.283-1.57,u=(i+1)/9*6.283-1.57,C=Math.cos(t),S=Math.sin(t),A=[500+C*296,500+S*296],B=[A[0]-S*58+C*18,A[1]+C*58+S*18],N=[500+Math.cos(u)*296,500+Math.sin(u)*296],V=[N[0]+Math.sin(u)*38,N[1]-Math.cos(u)*38];linie([B,V],'#8a9ab0',5);
    linie([[500+C*92,500+S*92],[500+C*250,500+S*250]],'#7a9a4c',10);kugel(500+C*100,500+S*100,20,'#9aba5c');
    for(const e of[.08,-.12]){const X=A[0]+S*78+C*e*170,Y=A[1]-C*78+S*e*170;linie([A,[X,Y]],'#c85a3c',9);kugel(X,Y,13,'#e8743c')}
    mt(...B,34,Math.atan2(A[1]-B[1],A[0]-B[0]),.72);mt(...A,38)}
  linie([[455,500],[545,500]],'#8a9ab0',14);mt(452,500,36);mt(548,500,36);oval(500,500,104,58,0,null,'#b0a0c8',5);
 },L:[['Äußere Doppelröhre',500,196],['Zentrales Mikrotubuluspaar',500,500],['Dynein-Arme',418,232],['Radialspeiche',356,420],['Verbindung (Nexin)',206,535],['Zellmembran',500,928]]},

nebenhoden:{um:700,ziel:[470,470],draw(){bg('#f9ded8');const r=rnd(12);binde(r,300,-700,-700,1700,1700,{l:80,w:4,kern:4});
  for(const[x,y,a,b,w]of[[470,470,215,190,.1],[960,250,190,230,.4],[930,860,220,180,-.3],[420,990,200,170,.2],[-70,300,190,220,.3],[-60,830,200,190,0],[420,-60,220,190,0],[1440,560,200,220,.2],[960,-280,210,170,0],[-90,-260,220,180,0],[1440,1100,220,200,0],[900,1370,220,170,0],[380,1480,220,180,0],[-120,1360,210,190,0],[1440,-20,190,200,0]]){const P=ring(x,y,a,b,14,.04,(x+y)|0);kurve(P.map(p=>[x+(p[0]-x)*1.13,y+(p[1]-y)*1.13]),MUSKEL,RAND,3);for(let i=0;i<20;i++){const t=i/20*6.283;oval(x+Math.cos(t)*a*1.07,y+Math.sin(t)*b*1.07,16,3.5,t+1.57,HAEM)}kurve(P,LUMEN);epi(P,{zu:true,w:15,h:66,k:.34,reihen:2,zil:26,zf:'#a85a78',f:'#efabb8',f2:'#e79cad'});
    for(let i=0;i<46;i++){const t=r()*6.28,q=Math.sqrt(r())*.5;spermium(x+Math.cos(t)*a*q,y+Math.sin(t)*b*q,1.25,r()*6.28,12)}}
  gefaess(715,560,28,{zellen:4,e:5});gefaess(690,690,32,{vene:true});
 },L:[['Nebenhodengang',300,340],['Hauptzellen',610,340],['Stereozilien',560,600],['Basalzellen',345,625],['Gespeicherte Spermien',470,470],['Glatte Muskulatur',930,640],['Bindegewebe',700,440]]},

samenleiter:{um:3000,ziel:[500,460],draw(){bg('#fdf1e8');const r=rnd(14);binde(r,260,-700,-700,1700,1700,{l:80,w:3,kern:6,a:5,b:2});fett(r,-700,1180,1700,1700,48);
  kreis(500,500,474,'#f6d6cf','#d99a92',4);laengsring(r,500,500,390,462,{d:14});ringmuskel(r,500,500,248,390,{d:11,a:10,b:2.2});laengsring(r,500,500,196,248,{d:12});kreis(500,500,198,'#f8dcd8');binde(r,60,340,340,660,660,{l:30,w:2,kern:5,a:4,b:1.6});
  const S=stern(500,500,150,.62,6,30,4);kurve(S,LUMEN);epi(S,{zu:true,w:8,h:22,k:.35,reihen:2,zil:7,seite:-1,lw:.7,f:'#efa6b6'});for(let i=0;i<14;i++)spermium(500+(r()-.5)*70,500+(r()-.5)*70,.7,r()*6);
  for(const[x,y,R,v]of[[60,40,34,0],[140,-20,24,0],[-40,130,48,1],[960,60,56,1],[1060,190,40,1],[960,950,30,0],[1050,880,46,1]])gefaess(x,y,R,{vene:!!v,seed:x+3});nervQ(20,900,28);nervQ(90,950,20);
 },L:[['Enge Lichtung',520,520],['Mehrreihiges Epithel',420,396],['Innere Längsmuskulatur',500,278],['Ringmuskulatur',210,500],['Äußere Längsmuskulatur',500,925],['Bindegewebshülle',930,740],['Venengeflecht',962,60]]},

samenblase:{um:2600,ziel:[560,420],draw(){bg('#fbe3dc');const r=rnd(15);glattQ(r,-700,860,1700,1010,{d:14});glattL(r,-700,1010,1700,1130,{d:11,a:9,b:2});binde(r,160,-700,1130,1700,1700,{l:70,w:3,kern:5,a:6,b:2});rect(-700,-700,2400,1540,'#fbeef0');rect(-700,790,2400,74,'#f6d0ce');
  for(let i=0;i<130;i++)blob(im(r),im(r,-700,760),8+r()*20,6+r()*12,'rgba(226,170,190,.35)',null,0,{seed:i});
  const F=(x,h,w,s)=>{const q=rnd(s),A=[[x-59,806],[x-w*.55,775],[x-w*.4,700]],B=[];let y=690;while(y>h){A.push([x-w*(.3+q()*.5),y],[x-w*(.9+q()*1.2),y-28],[x-w*.35,y-56]);y-=95}A.push([x-w*.2,h],[x+w*.2,h]);y=h+20;while(y<700){B.push([x+w*.35,y],[x+w*(.9+q()*1.3),y+30],[x+w*(.3+q()*.4),y+60]);y+=95}const P=[...A,...B,[x+w*.4,720],[x+w*.55,775],[x+59,806]];kurve(P,'#f6cfd0');epi(P,{w:9,h:20,seite:-1,k:.35,lw:.8,f:'#ecb0a0',f2:'#e6a294'});for(let i=0;i<7;i++)oval(x+(q()-.5)*w*.4,h+60+i*(760-h)/8,4,2,1.5,HAEM)};
  for(let i=-6;i<15;i++)F(i*118+30,120+((i*i*37)%5)*105,44,i+20);
 },L:[['Schleimhautfalte',620,250],['Drüsenepithel',528,560],['Sekret',420,120],['Bindegewebe',500,835],['Ringmuskulatur',300,930],['Längsmuskulatur',650,1068]]},

prostata:{um:2200,ziel:[330,360],draw(){bg('#eab3b4');const r=rnd(16);for(let i=0;i<70;i++)buendel(r,im(r),im(r),260+r()*160,40+r()*30,r()*3.1,{d:10,a:8,b:2,f:i%3?'#dd949c':'#e8a8aa'});binde(r,260,-700,-700,1700,1700,{l:80,w:3,kern:5,f:'rgba(250,222,214,.65)',a:6,b:2});
  const D=[[330,360,170,.45,8],[760,250,140,.5,7],[660,680,175,.45,9],[190,790,140,.5,7],[1060,560,150,.45,8],[960,960,150,.5,7],[-180,480,170,.45,8],[480,1090,150,.5,8],[80,20,130,.5,6],[470,-120,150,.45,7],[1010,-90,150,.45,7],[1420,230,160,.45,8],[1430,820,160,.45,8],[-240,1020,150,.45,7],[60,1340,160,.45,7],[800,1420,170,.45,8],[-260,-160,150,.45,7],[1360,1340,170,.45,8],[1420,-300,160,.4,7]];
  D.forEach(([x,y,R,t,f],i)=>{const S=lappen(x,y,R,t,f,i+2);kurve(S,LUMEN);epi(S,{zu:true,w:9.5,h:23,k:.3,reihen:2,seite:1,lw:.8,f:'#f2bcc0',f2:'#eeb0b8'});if(i%3===0){for(const q of[1,.7,.4])oval(x,y,R*.24*q,R*.2*q,.4,q===1?'#f0b8a0':q>.5?'#e29a84':'#f0b8a0','#b8684c',2)}});
  gefaess(520,480,26);gefaess(500,560,30,{vene:true});nervQ(880,450,22);
 },L:[['Drüsenschlauch',690,690],['Sekretbildende Zellen',330,196],['Prostatastein (Corpus amylaceum)',330,362],['Fibromuskuläres Stroma',500,860],['Glatte Muskulatur',560,30],['Blutgefäß',512,520]]},

luftroehre:{um:2900,ziel:[420,130],draw(){bg('#fff7f2');const r=rnd(17);rect(-700,130,2400,150,'#f8d8d4');binde(r,130,-700,150,1700,280,{l:60,w:3,kern:3,a:6,b:2});rect(-700,280,2400,170,'#fae3da');binde(r,120,-700,280,1700,450,{l:70,w:3,kern:5,a:6,b:2});
  epi([[-700,130],[500,128],[1700,130]],{w:9,h:26,k:.34,reihen:2,zil:8,seite:-1,lw:.7,becher:.2,f:'#efabb8'});rect(-700,131,2400,7,'#f3a6b2');
  for(let i=0;i<15;i++){const x=-640+i*165,y=355+(i%2)*40;for(let j=0;j<7;j++)druese(x+(j%4)*32-40+(j>3?16:0),y+(j>3?28:0),17,{w:9,h:11,seed:i*7+j,lw:.8,f:j%3?'#dcd8ee':'#e08ea8'});linie([[x,y-14],[x+6,220],[x,120]],'#e6a0ae',9);linie([[x,y-14],[x+6,220],[x,112]],LUMEN,4)}
  rect(-700,450,2400,560,'#d9cfe6');rect(-700,450,2400,34,'#eec3cc');rect(-700,976,2400,34,'#eec3cc');for(const y of[462,474,988,1000])for(let x=-690;x<1700;x+=58)oval(x+y%30,y,14,2.6,0,HAEM);
  for(let i=0;i<380;i++){const x=im(r),y=500+r()*462,z=Math.min(y-484,976-y)/200,a=Math.min(1,z*1.6);oval(x,y,9+3*a,4+7*a,0,'#efe9f6','#9a84ba',2);oval(x,y,3.6,2.4+a,0,HAEM);if(a>.6){oval(x+20,y+2,11,10,0,'#efe9f6','#9a84ba',2);oval(x+20,y+2,3.6,3.2,0,HAEM)}}
  rect(-700,1010,2400,700,'#fae6dc');binde(r,170,-700,1010,1700,1700,{l:90,w:3,kern:6,a:6,b:2});fett(r,-700,1300,1700,1700,56);gefaess(260,1130,42);gefaess(400,1150,50,{vene:true});nervQ(620,1130,26);
 },L:[['Flimmerepithel',560,116],['Lamina propria',190,230],['Seromuköse Drüse',345,370],['Drüsengang',185,190],['Knorpelhaut (Perichondrium)',640,466],['Hyaliner Knorpel',460,700],['Knorpelzellen',800,770],['Adventitia',780,1130]]},

flimmer:{um:72,ziel:[404,160],draw(){bg('#eef6fa');const r=rnd(18);rect(-700,760,2400,1000,'#f8dcd6');binde(r,60,-700,800,1700,1700,{l:260,w:12,kern:3,a:46,b:14});rect(-700,742,2400,26,'#e08ea4');
  rect(-700,-700,2400,760,'rgba(205,224,190,.55)');for(let i=0;i<40;i++)blob(im(r),im(r,-600,50),14+r()*26,8+r()*10,'rgba(150,176,120,.4)',null,0,{seed:i});
  const Z=(x,w,i)=>{const g=c.createLinearGradient(0,250,0,740);g.addColorStop(0,'#f4bcc4');g.addColorStop(1,'#dd8fa2');kurve([[x-w/2,250],[x-w/2+2,500],[x-w*.16,742],[x+w*.16,742],[x+w/2-2,500],[x+w/2,250],[x,246]],g,RAND,5);kern(x,500+(i%2)*46,34,50,{seed:i+2});for(let k=0;k<7;k++)mito(x-w*.3+(k%4)*w*.2,300+(k%3)*36,30,12,.8+k);golgi(x,410,46,3,8);
    for(let k=0;k<9;k++){const X=x-w*.42+k*w*.105;linie([[X,250],[X+6,190],[X+22,120],[X+44,78]],'#6a3a58',8);linie([[X,250],[X+6,190],[X+22,120],[X+44,78]],'#e8b8c8',4);oval(X,256,6,8,0,'#5a3a8c')}};
  const B=(x,w,i)=>{kurve([[x-w*.42,250],[x-w*.62,380],[x-w*.34,560],[x-w*.14,742],[x+w*.14,742],[x+w*.34,560],[x+w*.62,380],[x+w*.42,250],[x,232]],'#d6e8ee','#5a86a0',5);for(let k=0;k<34;k++)kreis(x+(r()-.5)*w*.8,280+r()*210,13,'#f4fbff','#9cc0d4',2.4);blob(x,600,24,40,HAEM,null,0,{seed:i});for(let k=0;k<6;k++)kreis(x+(r()-.5)*70,215-r()*90,12,'#f4fbff','#9cc0d4',2)};
  for(let i=-6,x=-640;x<1700;i++){const b=(i+9)%4===3;const w=b?116:126;b?B(x+w/2,w,i+9):Z(x+w/2,w,i+9);x+=w+2}
  for(let x=-630;x<1700;x+=126){blob(x,704,34,34,'#c97a98','#8c3a5c',4,{seed:x+900});kern(x,706,18,16,{n:4,nuk:false})}
 },L:[['Schleimschicht',180,40],['Zilien',404,150],['Basalkörperchen',300,262],['Flimmerzelle',455,350],['Becherzelle',627,390],['Zellkern',545,520],['Basalzelle',378,704],['Basalmembran',820,756],['Bindegewebe',500,900]]},

stimmlippe:{um:4200,ziel:[250,470],draw(){bg('#fff7f2');const r=rnd(19),P=[[1700,150],[1000,170],[620,230],[330,360],[190,500],[330,640],[620,780],[1000,880],[1700,930]];
  kurve([...P,[2300,930],[2300,150]],'#fbe6e0');c.save();kurve([...P,[2300,930],[2300,150]]);c.clip();binde(r,150,180,200,900,840,{l:60,w:2.5,rot:1.5,streu:.8,f:'rgba(230,170,180,.45)',kern:6,a:5,b:1.8});
  kurve([[330,500],[430,390],[620,330],[720,430],[740,540],[640,660],[440,610]],'#f0b8b2');for(let i=0;i<150;i++){const t=r()*6.28,q=Math.sqrt(r());kreis(540+Math.cos(t)*170*q,500+Math.sin(t)*130*q,3.2,i%3?'#d98a88':'#a8505c')}
  for(let y=230;y<900;y+=36)for(let x=760+((y/36|0)%2)*20;x<1700;x+=40)if(x>720+Math.abs(y-520)*.2){blob(x,y,18,16,'#c8505c','#8a2438',2,{seed:x*3+y|0,n:7,wob:.1});if(r()<.6)kreis(x+15,y+8,3,HAEM)}
  c.restore();platten([[1700,150],[1000,170],[620,230],[330,360],[190,500],[330,640],[620,780],[1000,880],[1700,930]],{dicke:30,n:5,w:9,seite:1});
  for(let i=0;i<8;i++)druese(1000+i*34,232+(i%2)*26,14,{w:8,h:9,seed:i,f:'#dcd8ee',lw:.8});
 },L:[['Mehrschichtiges Plattenepithel',300,362],['Reinke-Raum',300,500],['Stimmband (Ligamentum vocale)',540,500],['Stimmmuskel (Musculus vocalis)',900,560],['Freier Rand',178,502],['Drüsen',1040,248]]},

knorpel:{um:420,ziel:[520,640],draw(){bg('#d4c8e4');const r=rnd(20);for(let i=0;i<70;i++)blob(im(r),im(r,150,1700),120,90,i%2?'rgba(196,182,220,.35)':'rgba(228,218,240,.35)',null,0,{seed:i});
  rect(-700,-700,2400,760,'#fae3da');binde(r,120,-700,-700,1700,-60,{l:120,w:5,kern:4});straff(r,-700,-40,1700,110,{d:15,per:300,amp:5,kern:2,f:'#e8a0aa',f2:'#f3c0c0'});rect(-700,108,2400,60,verlauf(0,108,0,168,'#eab4c0','#d4c8e4'));
  const Z=(x,y,a,b,w)=>{blob(x,y,a+13,b+13,'#b8a4d4',null,0,{seed:x+5|0,rot:w,wob:.05});blob(x,y,a,b,'#f6f2fb','#8a70b0',3,{seed:x|0,rot:w,wob:.06});blob(x,y,a*.72,b*.74,'#d9a8c4','#8a4a7c',2.5,{seed:x+1|0,rot:w,wob:.16});kreis(x,y,Math.min(a,b)*.34,HAEM)};
  for(let x=-690;x<1700;x+=74){Z(x+(r()*30),160+r()*30,24,9,0);Z(x+20+r()*30,240+r()*40,24,14,.1)}
  for(let y=350;y<1700;y+=165)for(let x=-660+((y/165|0)%2)*110;x<1700;x+=215){const X=x+(r()-.5)*70,Y=y+(r()-.5)*50,n=1+(r()*4|0);kreis(X,Y,n>1?74:46,'rgba(168,146,206,.42)');if(n===1)Z(X,Y,29,27,0);else if(n===2){Z(X-26,Y,22,31,.1);Z(X+27,Y+2,22,30,-.1)}else{Z(X-26,Y-25,23,22,0);Z(X+27,Y-23,23,22,0);Z(X-24,Y+27,23,22,0);if(n>3)Z(X+28,Y+28,22,22,0)}}
  Z(494,628,24,32,.1);Z(548,640,24,32,-.1);
 },L:[['Knorpelhaut (Perichondrium)',330,40],['Junge Knorpelzellen',620,240],['Knorpelzelle (Chondrozyt)',548,640],['Isogene Gruppe',520,585],['Knorpelhof',430,670],['Knorpelgrundsubstanz',700,470]]},

chondrozyt:{um:26,ziel:[560,470],draw(){bg('#dcd2ea');const r=rnd(21);for(let i=0;i<620;i++){const x=im(r),y=im(r);if(Math.hypot(x-500,y-500)<400)continue;const a=r()*3.14,l=60+r()*90;linie([[x,y],[x+Math.cos(a)*l*.5+6,y+Math.sin(a)*l*.5],[x+Math.cos(a)*l,y+Math.sin(a)*l]],'rgba(120,90,160,.32)',4)}
  for(let i=0;i<46;i++){const x=im(r),y=im(r);if(Math.hypot(x-500,y-500)<470)continue;c.save();c.translate(x,y);c.rotate(r()*3.1);linie([[-70,0],[70,0]],'#3f8f78',4);for(let k=-6;k<=6;k++)linie([[k*10,-20],[k*10,20]],'#7ac0a8',2.4);c.restore()}
  kreis(500,500,430,'rgba(176,150,212,.5)');for(let i=0;i<150;i++){const t=r()*6.28,R=360+r()*62;c.beginPath();c.arc(500,500,R,t,t+.35);c.strokeStyle='rgba(110,80,160,.4)';c.lineWidth=3;c.stroke()}
  const P=blobP(500,500,340,315,.05,4,22);P.forEach((p,i)=>{if(i%2)P[i]=[500+(p[0]-500)*1.08,500+(p[1]-500)*1.08]});kurve(P,'#f6d6e4','#8a4a7c',8);kern(560,470,124,112,{n:14});er(230,560,230,7,{d:23});er(330,320,170,4,{d:21});golgi(420,430,110,5,15,.4);
  for(const[x,y,w]of[[640,650,.4],[720,590,-.5],[520,690,.1]])mito(x,y,84,32,w);kugel(330,640,34,'#f6d878');kugel(690,350,24,'#f6d878');for(let i=0;i<26;i++)kreis(430+r()*260,610+r()*130,7,'rgba(160,110,60,.35)');for(let i=0;i<9;i++){const t=i*.7;kugel(500+Math.cos(t)*300,500+Math.sin(t)*278,14,'#7ac0a8')}
 },L:[['Zellkern',560,470],['Raues ER',300,650],['Golgi-Apparat',415,425],['Mitochondrium',640,650],['Fetttröpfchen',330,640],['Perizelluläre Matrix',500,110],['Kollagen Typ II',120,170],['Aggrekan (Proteoglykan)',890,880]]},

speiseroehre:{um:4200,ziel:[470,128],draw(){bg('#fff7f2');const r=rnd(22);rect(-700,130,2400,1600,'#f8dcd6');binde(r,130,-700,180,1700,340,{l:50,w:2.5,kern:4,a:5,b:1.8});
  platten([[-700,170],[-560,190],[-400,165],[-240,190],[-80,165],[80,190],[240,166],[400,186],[560,166],[720,190],[880,166],[1040,188],[1200,166],[1700,180]],{dicke:104,n:9,w:9,seite:-1});for(let x=-690;x<1700;x+=62){linie([[x,190],[x+3,128],[x+2,100]],'#f0bcc0',9);kreis(x+2,112,2.2,BLUT)}
  for(let x=-690;x<1700;x+=54)for(let j=0;j<3;j++)oval(x+j*17,324+(j%3)*13,15,6,0,MUSKEL,RAND,1);rect(-700,360,2400,170,'#fae6dc');binde(r,130,-700,360,1700,530,{l:70,w:2.5,kern:6,a:5,b:1.8});
  for(const[x,y]of[[180,440],[250,455],[820,430],[-300,440],[1300,450]])for(let j=0;j<9;j++)druese(x+(j%5)*21-40,y+(j/5|0)*22-10,11.5,{w:6.5,h:8,seed:j,lw:.6,f:'#dfe2f2'});linie([[185,420],[190,300],[184,110],[186,60]],'#e6a0ae',9);linie([[185,420],[190,300],[184,110],[186,60]],LUMEN,4);
  gefaess(480,450,26);gefaess(560,460,30,{vene:true});glattQ(r,-700,530,1700,770,{d:11});rect(-700,770,2400,26,'#f6d6cc');for(let x=-600;x<1700;x+=320){oval(x,783,44,11,0,'#f7e3a6','#b88a3a',1.5);for(let j=0;j<4;j++)kreis(x-27+j*18,783,4,'#8a6ab8')}
  glattL(r,-700,796,1700,980,{d:10,a:8,b:1.8});rect(-700,980,2400,800,'#fae6dc');binde(r,120,-700,985,1700,1700,{l:80,w:3,kern:7,a:5,b:2});fett(r,-700,1250,1700,1700,46);nervQ(720,1050,24);gefaess(330,1050,28);
 },L:[['Unverhorntes Plattenepithel',560,118],['Lamina propria',700,262],['Muscularis mucosae',560,336],['Submukosa',650,410],['Schleimdrüse',215,445],['Drüsengang',185,220],['Ringmuskulatur',420,640],['Nervengeflecht',360,783],['Längsmuskulatur',560,890],['Adventitia',860,1060]]},

plattenepithel:{um:230,ziel:[560,560],draw(){bg('#fbe0dc');const r=rnd(23);binde(r,120,-700,820,1700,1700,{l:120,w:6,kern:3,a:22,b:7});
  const U=x=>830+Math.sin(x/120)*62,P=[];for(let x=-720;x<=1720;x+=30)P.push([x,U(x)]);kurve([...P,[1720,60],[-720,60]],'#f4bcc6');rect(-3000,-3000,7000,3062,'#fff9f4');
  const n=13;for(let j=0;j<n;j++){const t=j/(n-1),w=36+t*96;for(let x=-720+(j%2)*w/2;x<1720;x+=w){const Y=U(x)*(1-t*.96)+(70+t*10)*t*.96-16*(1-t),h=j<2?30:34*(1-t*.72);blob(x,Y+(1-t)*2,w*.55,h,mix('#d9809c','#fbe0da',Math.min(1,t*1.1)),'rgba(150,60,86,.75)',2.4,{seed:x*3+j|0,wob:.05,n:10});if(t<.8){for(let k=0;k<8;k++){const a=k*.785;linie([[x+Math.cos(a)*w*.5,Y+Math.sin(a)*h*.92],[x+Math.cos(a)*w*.6,Y+Math.sin(a)*h*1.08]],'rgba(120,40,70,.5)',2)}}
    if(j<8)kern(x,Y,j<2?11:15,j<2?17:13*(1-t*.5),{n:6,nuk:j>1,seed:x+j|0});else oval(x,Y,13-t*3,4.5-t*1.5,0,HAEM)}}
  linie(P,'#a8486a',6);for(let x=-600;x<1700;x+=377)gefaess(x+190,800,20,{zellen:4,e:7});for(let i=0;i<9;i++)oval(im(r),20+r()*30,70,7,(r()-.5)*.3,'#fbe0da','#c98a94',2);
 },L:[['Abgeschilferte Zelle',300,38],['Oberflächenschicht',620,105],['Mittlere Schicht (Stachelzellen)',430,430],['Zellbrücken (Desmosomen)',610,590],['Basalschicht',700,780],['Basalmembran',90,875],['Bindegewebspapille',535,860],['Kapillare',344,800]]},

magen:{um:2300,ziel:[455,330],draw(){bg('#fff8f0');const r=rnd(24);rect(-700,90,2400,560,'#f8dcd8');lymph(r,300,600,1100,30,90,3,'rgba(90,58,140,.55)');
  for(let x=-690,i=0;x<1700;x+=74,i++){for(const s of[-13,13]){const p=[];for(let y=250;y<=622;y+=62)p.push([x+37+s+Math.sin(y*.05+i)*4,y]);linie(p,'#8c4a6a',21,'butt');linie(p,'#e8a4b0',18,'butt');for(let y=252;y<622;y+=8.6)for(const e of[-5.4,5.4]){const X=x+37+s+Math.sin(y*.05+i)*4+e,t=(y-250)/372,q=r();if(t<.12)kreis(X,y,3.8,'#e4e2f4');else if(q<.62-t*.6)kreis(X+Math.sign(e)*1.5,y,5.4,'#f08a8a','#b84a5c',.8);else kreis(X,y,4,t>.45?'#a08ac8':'#dcb0cc');kreis(X+Math.sign(e)*1.2,y,1.7,HAEM)}linie(p,LUMEN,2.4)}}
  const P=[];for(let x=-700;x<1700;x+=74)P.push([x,92],[x+16,96],[x+26,150],[x+31,240],[x+37,262],[x+43,240],[x+48,150],[x+58,96]);kurve([[-700,-700],...P,[1700,92],[1700,-700]],'#fff8f0');epi(P,{w:6.6,h:19,seite:1,k:.76,lw:.6,f:'#efe0ee',f2:'#e9d4e6',bw:1.4});linie(P.map(p=>[p[0],p[1]-20]).filter((_,i)=>i%8<2||i%8===7),'rgba(150,190,220,.4)',14);
  glattL(r,-700,650,1700,682,{d:8,a:8,b:1.8});rect(-700,682,2400,170,'#fae6dc');binde(r,130,-700,690,1700,850,{l:70,w:3,kern:5,a:6,b:2});gefaess(200,770,34);gefaess(300,775,40,{vene:true});gefaess(860,760,28);
  rect(-700,850,2400,100,'#f3c8c8');buendel(r,-300,905,900,90,-.05);buendel(r,480,900,900,96,.05);buendel(r,1260,905,900,90,-.04);glattQ(r,-700,945,1700,1130,{d:14});rect(-700,1130,2400,22,'#f6d6cc');for(let x=-560;x<1700;x+=280){oval(x,1141,40,10,0,'#f7e3a6','#b88a3a',1.5);for(let j=0;j<3;j++)kreis(x-18+j*18,1141,5,'#8a6ab8')}glattL(r,-700,1152,1700,1290,{d:11});rect(-700,1290,2400,30,'#fae6dc');epi([[-700,1320],[1700,1320]],{w:30,h:7,k:.5,a:8,b:2,f:'#f3c0c0'});rect(-700,1328,2400,900,'#fffaf4');
 },L:[['Magengrübchen',629,150],['Schleimbildendes Oberflächenepithel',500,84],['Magendrüse',455,430],['Belegzellen (rosa)',382,370],['Hauptzellen (violett)',530,590],['Muscularis mucosae',700,666],['Submukosa',560,770],['Schräge Muskulatur',480,900],['Ringmuskulatur',300,1030]]},

magendruese:{um:120,ziel:[262,470],draw(){bg('#f9dcd8');const r=rnd(25);binde(r,60,-700,-700,1700,1700,{l:150,w:7,kern:3,a:34,b:9});
  const D=(x0)=>{linie([[x0,-900],[x0,1900]],'#a8485c',470,'butt');linie([[x0,-900],[x0,1900]],'#f4d0d4',456,'butt');
    for(let i=-7;i<15;i++)for(const s of[-1,1]){const y=i*128+(s>0?50:0)+20,b=((i*7+(s>0?3:0))%5+5)%5,x=x0+s*128;if(b<2){const X=x0+s*138;blob(X,y,96,74,'#f3949a','#a83a50',5,{seed:i*3+s+40,wob:.06});for(let k=0;k<22;k++)mito(X+(r()-.5)*130,y+(r()-.5)*104,25,12,r()*3,{n:3});for(const q of[-1,1])linie([[X-s*92,y+q*6],[X-s*40,y+q*30],[X+s*8,y+q*50]],'#fff4f0',9);kern(X+s*6,y,25,24,{seed:i+30})}
      else{poly([[x0+s*30,y-58],[x0+s*222,y-66],[x0+s*222,y+62],[x0+s*30,y+58]],verlauf(x0+s*30,0,x0+s*222,0,'#e6def4','#a894d0'),'#6a4a9c',4);for(let k=0;k<26;k++)kreis(x0+s*(44+r()*82),y+(r()-.5)*96,8,'#f4eefb','#a08ac8',2);er(x0+s*(s>0?150:212),y-34,62,4,{d:11});kern(x0+s*172,y+18,23,22,{seed:i+60})}}
    linie([[x0,-900],[x0-8,200],[x0+8,700],[x0,1900]],LUMEN,54,'butt');linie([[x0,-900],[x0-8,200],[x0+8,700],[x0,1900]],'rgba(200,120,140,.2)',30,'butt')};
  D(400);D(1010);D(-210);D(1620);gefaess(706,300,44,{zellen:6,e:16});blob(92,690,30,40,'#f6e0a6','#a8781c',4,{seed:5});kern(92,690,15,15,{n:4});
 },L:[['Belegzelle',262,402],['Sekretkanälchen der Belegzelle',318,366],['Mitochondrien',212,585],['Hauptzelle',553,438],['Pepsinogen-Körnchen',464,447],['Drüsenlichtung',402,700],['Blutkapillare',706,300]]},

dickdarm:{um:1900,ziel:[470,330],draw(){bg('#fff8f0');const r=rnd(26);rect(-700,110,2400,480,'#f9ded8');lymph(r,500,350,1200,230,900,3.4,'rgba(90,58,140,.5)');
  const P=[];for(let x=-700;x<1700;x+=108)P.push([x-14,134],[x+12,136],[x+25,190],[x+26,360],[x+27,520],[x+38,562],[x+54,574],[x+70,562],[x+81,520],[x+82,360],[x+83,190]);P.push([1720,134]);kurve([[-720,-700],...P,[1720,-700]],'#fff8f0');epi(P,{w:9.5,h:23,k:.24,lw:.8,seite:-1,becher:.5,f:'#efb0b6',a:4.6,b:2.6});
    rect(-700,590,2400,215,'#fae6dc');glattL(r,-700,592,722,622,{d:8,a:8,b:1.8});glattL(r,918,592,1700,622,{d:8,a:8,b:1.8});binde(r,90,-700,640,680,800,{l:70,w:3,kern:5,a:6,b:2});binde(r,40,960,640,1700,800,{l:70,w:3,kern:5,a:6,b:2});rect(690,730,260,72,'#fae6dc');gefaess(430,715,30);gefaess(520,720,36,{vene:true});
  blob(820,640,130,92,'#e3d6ee',null,0,{seed:3});lymph(r,820,640,128,90,420,4.2);lymph(r,820,650,60,42,60,6,'#a894d0');
  glattQ(r,-700,800,1700,985,{d:14});rect(-700,985,2400,24,'#f6d6cc');for(let x=-560;x<1700;x+=300){oval(x,997,44,12,0,'#f7e3a6','#b88a3a',1.5);for(let j=0;j<4;j++)kreis(x-24+j*16,997,5,'#8a6ab8')}glattL(r,-700,1009,300,1050,{d:10});glattL(r,300,1009,980,1180,{d:10});glattL(r,980,1009,1700,1050,{d:10});fett(r,-700,1060,280,1700,56);fett(r,1000,1060,1700,1700,56);fett(r,280,1190,1000,1700,56);
 },L:[['Glatte Oberfläche ohne Zotten',380,92],['Krypte',478,300],['Becherzellen',574,330],['Lymphfollikel',820,650],['Muscularis mucosae',250,606],['Submukosa',600,760],['Ringmuskulatur',300,890],['Nervengeflecht',640,997],['Längsmuskelband (Taenia)',640,1080]]},

krypte:{um:190,ziel:[760,470],draw(){bg('#f9ded8');const r=rnd(27);binde(r,110,-700,-700,1700,1700,{l:110,w:5,kern:4,a:20,b:6});
  for(const[x,y,R]of[[500,500,330],[1230,250,290],[1180,1010,300],[430,1250,300],[-230,880,290],[-260,130,290],[380,-250,290],[1000,-430,280]]){oval(x,y,R+10,R+6,0,'#f3c0c8','#b8506c',4);epi(ring(x,y,R,R*.97,16,.015),{zu:true,w:50,h:R*.62,k:.17,becher:.55,f:'#efa9b4',f2:'#e99daa',s:'#a8485c',lw:3,bf:'#cde2f1',saum:5});oval(x,y,R*.36,R*.34,0,'#eef5fa','#a85a70',4);for(let i=0;i<9;i++)blob(x+(r()-.5)*R*.4,y+(r()-.5)*R*.35,20,12,'#cde2f1','#9cc0d4',2,{seed:i})}
  for(let i=0;i<26;i++){const x=im(r),y=im(r);if([[500,500,350],[1230,250,310],[1180,1010,320],[430,1250,320],[-230,880,310],[-260,130,310]].some(([a,b,R])=>Math.hypot(x-a,y-b)<R+20))continue;kreis(x,y,15,'#c8b8e0','#5a3a8c',2);kreis(x,y,11,HAEM)}
  for(const[x,y]of[[840,610],[90,470],[800,800]]){blob(x,y,34,25,'#d8b8dc','#7a4a8c',3,{seed:x,rot:.6});kern(x+8,y,13,13,{n:8,nuk:false})}gefaess(850,390,30,{zellen:5,e:15});
 },L:[['Lichtung der Krypte',500,500],['Becherzelle mit Schleim',290,470],['Aufnehmende Zelle (Kolonozyt)',575,250],['Zellkerne',760,470],['Plasmazelle',845,610],['Lymphozyten',880,700],['Blutkapillare',850,390],['Lamina propria',800,120]]},

appendix:{um:7500,ziel:[500,300],draw(){bg('#fdf3e6');const r=rnd(28);fett(r,-700,-700,1700,1700,40);kreis(500,500,470,'#f3c0c0','#a8485c',4);ringmuskel(r,500,500,440,468,{d:9,a:5,b:1.4});for(let i=0;i<3;i++);laengsring(r,500,500,440,464,{d:8});ringmuskel(r,500,500,392,440,{d:8,a:7,b:1.5});kreis(500,500,392,'#fae6dc');binde(r,130,160,160,840,840,{l:36,w:2,kern:6,a:4,b:1.4});
  kreis(500,500,300,'#e6d2e6');lymph(r,500,500,300,300,2600,3.1,'rgba(90,58,140,.6)');for(let i=0;i<11;i++){const t=i/11*6.283,x=500+Math.cos(t)*262,y=500+Math.sin(t)*262;blob(x,y,66,58,'#7a62ac',null,0,{seed:i+3});lymph(r,x,y,64,56,200,3.2);blob(x,y,34,30,'#cbbce4',null,0,{seed:i});lymph(r,x,y,32,28,30,3.4,'#9a84c8')}
  const S=[];for(let i=0;i<20;i++){const t=i/20*6.283;S.push([500+Math.cos(t-.09)*140,500+Math.sin(t-.09)*140],[500+Math.cos(t-.03)*186,500+Math.sin(t-.03)*186],[500+Math.cos(t+.03)*186,500+Math.sin(t+.03)*186],[500+Math.cos(t+.09)*140,500+Math.sin(t+.09)*140])}kurve(S,'#fff8ee');epi(S,{zu:true,w:5,h:9,k:.3,lw:.4,seite:1,becher:.3,basis:'#a85a70',bw:1});blob(500,500,70,46,'#d8c49a','#b89a64',3,{seed:9});
  for(const[x,y,R,v]of[[500,152,20,1],[200,390,16,0],[830,620,18,1],[340,800,15,0]])gefaess(x,y,R,{vene:!!v});gefaess(540,1040,26);gefaess(600,1050,32,{vene:true});
 },L:[['Lichtung',500,500],['Krypten',500,330],['Lymphfollikel',238,500],['Keimzentrum',720,358],['Submukosa',500,830],['Ringmuskulatur',86,500],['Fettgewebe des Gekröses',920,900]]},

gallenblase:{um:1500,ziel:[430,330],draw(){bg('#eef0d0');const r=rnd(29);rect(-700,560,2400,1200,'#f9ded6');
  const P=[[-720,600]];for(let x=-700,i=0;x<1700;x+=i%3?86:120,i++){const h=[330,440,250,400,480,300,420][i%7];P.push([x+14,596],[x+22,h+40],[x+40,h],[x+58,h+40],[x+66,596])}P.push([1720,600]);kurve([...P,[1720,760],[-720,760]],'#f9ded6');epi(P,{w:11,h:31,k:.26,a:7,b:2.8,seite:-1,lw:.9,f:'#f0b6a8',f2:'#ecab9e',saum:1.6});
  binde(r,90,-700,620,1700,740,{l:60,w:3,kern:4,a:7,b:2.4});for(let i=0;i<30;i++)buendel(r,-680+i*82+r()*20,800+(i%3)*42,180,34,(r()-.5)*.9,{d:10,a:9,b:2});
  kurve([[640,600],[652,700],[636,790],[650,860],[676,870],[690,800],[680,700],[690,600]],'#eef0d0');epi([[640,600],[652,700],[636,790],[650,860],[676,870],[690,800],[680,700],[690,600]],{w:11,h:26,k:.26,lw:.9,f:'#f0b6a8',a:6,b:2.6});
  rect(-700,925,2400,180,'#fae6dc');binde(r,130,-700,930,1700,1100,{l:80,w:3,kern:5,a:7,b:2.2});gefaess(260,1010,36);gefaess(360,1015,44,{vene:true});epi([[-700,1105],[1700,1105]],{w:34,h:8,k:.5,a:9,b:2.4,seite:1,f:'#f3c0c0'});rect(-700,1114,2400,900,'#fffaf4');
 },L:[['Galle in der Lichtung',200,150],['Schleimhautfalte',440,420],['Zylinderepithel',356,320],['Lamina propria',500,680],['Rokitansky-Aschoff-Sinus',664,810],['Glatte Muskulatur',250,830],['Bindegewebe und Gefäße',560,1000]]},

pankreas:{um:620,ziel:[770,300],draw(){bg('#fbeae4');const r=rnd(30);binde(r,60,-700,-700,1700,1700,{l:80,w:4,kern:4});
  const I=[380,520,190];for(let y=-680,j=0;y<1700;y+=78,j++)for(let x=-690+(j%2)*46;x<1700;x+=92){const X=x+(r()-.5)*22,Y=y+(r()-.5)*18;if(Math.hypot((X-I[0])/225,(Y-I[1])/205)<1||Math.hypot(X-790,Y-790)<112||Math.hypot(X-930,Y-820)<70)continue;const R=43+r()*7,n=8;for(let i=0;i<n;i++){const t=i/n*6.283+x,u=(i+1)/n*6.283+x;poly([[X+Math.cos(t)*R*1.12,Y+Math.sin(t)*R],[X+Math.cos(u)*R*1.12,Y+Math.sin(u)*R],[X,Y]],'#b49ad2','#7a5aa0',1.4)}kreis(X,Y,R*.6,'#ee8fa0');for(let i=0;i<15;i++)kreis(X+(r()-.5)*R,Y+(r()-.5)*R,2.4,'#d4506c');for(let i=0;i<n;i++){const t=(i+.5)/n*6.283+x;kreis(X+Math.cos(t)*R*.8,Y+Math.sin(t)*R*.72,5.6,HAEM)}kreis(X,Y,4,LUMEN)}
  blob(I[0],I[1],205,186,'#fbeede','#d9b0a4',3,{seed:4});for(let i=0;i<170;i++){const t=i*2.4,q=Math.sqrt(i/170);const X=I[0]+Math.cos(t)*190*q,Y=I[1]+Math.sin(t)*172*q,a=q>.78&&i%3;blob(X,Y,16,14,a?'#e8a07c':i%11===5?'#a8c89a':'#f3d6b4','#c08a6a',1.4,{seed:i});kreis(X,Y,5.4,HAEM)}for(const p of[[[230,440],[330,490],[380,440],[520,470]],[[290,640],[370,570],[470,600],[540,560]],[[350,360],[400,430],[380,520],[420,680]]]){linie(p,'#c8506a',11);linie(p,'#f08090',5)}
  kurve(ring(790,790,86,76,12,.05),LUMEN);epi(ring(790,790,86,76,12,.05),{zu:true,w:16,h:26,k:.4,f:'#f2c2c4'});kreis(790,790,46,'#f8ecf0');gefaess(930,820,46,{zellen:12,e:6});gefaess(690,880,38,{vene:true});
 },L:[['Langerhans-Insel',400,540],['Beta-Zellen (Insulin)',410,498],['Alpha-Zellen (Glukagon)',215,440],['Inselkapillare',370,460],['Azinus',770,300],['Zymogenkörnchen',772,320],['Ausführungsgang',790,790],['Arteriole',930,820]]},

azinus:{um:52,ziel:[318,640],draw(){bg('#fbeae4');const r=rnd(31);binde(r,40,-700,-700,1700,1700,{l:260,w:9,kern:4,a:48,b:13});
  const A=(X,Y,R,s)=>{const n=8;for(let i=0;i<n;i++){const t=i/n*6.283+s,u=(i+1)/n*6.283+s,m=(t+u)/2,q=(k,v)=>[X+Math.cos(k)*R*v,Y+Math.sin(k)*R*v];const g=c.createRadialGradient(X,Y,R*.1,X,Y,R);g.addColorStop(0,'#f6b8bc');g.addColorStop(.5,'#eab0c4');g.addColorStop(.7,'#b8a2d6');g.addColorStop(1,'#9a80c4');poly([q(t,.1),q(t,.97),q(m,1.03),q(u,.97),q(u,.1)],g,'#6a4a8c',6);
    for(let k=0;k<5;k++){const v=.72+k*.055;linie([q(t+.12,v),q(m,v+.03),q(u-.12,v)],'rgba(63,143,168,.75)',7)}const K=q(m,.7);kern(K[0],K[1],R*.115,R*.11,{seed:i+s*9|0,n:10});for(let k=0;k<30;k++){const v=.17+r()*.33,w=t+.1+r()*(u-t-.2);const z=q(w,v);kugel(z[0],z[1],R*.028,'#d4405c')}const G=q(m+.2,.53);golgi(G[0],G[1],R*.16,3,8,m-1.57)}kreis(X,Y,R*.11,LUMEN,'#a85a70',5)};
  A(500,500,430,.2);A(1370,240,400,.6);A(1300,1120,400,.1);A(420,1400,410,.4);A(-420,1010,400,.5);A(-400,160,400,.2);A(460,-420,410,.3);
  oval(530,470,30,22,.5,'#f3dce0','#a8485c',4);kreis(530,470,9,HAEM);gefaess(930,690,52,{zellen:3,e:28});
 },L:[['Azinuszelle',700,300],['Zymogenkörnchen',430,410],['Zellkern',318,640],['Raues ER',150,560],['Zentroazinäre Zelle',532,470],['Lichtung',490,510],['Blutkapillare',930,690]]},

milz:{um:2300,ziel:[770,300],draw(){bg('#d9808c');const r=rnd(32);for(let i=0;i<1500;i++){const x=im(r),y=im(r);kreis(x,y,2.4+r()*1.6,r()<.75?'#b8344c':HAEM)}for(let i=0;i<150;i++){const x=im(r),y=im(r),a=r()*3;linie([[x,y],[x+Math.cos(a)*50+10,y+Math.sin(a)*50],[x+Math.cos(a)*110,y+Math.sin(a)*110]],'#f2b8bc',13);linie([[x,y],[x+Math.cos(a)*50+10,y+Math.sin(a)*50],[x+Math.cos(a)*110,y+Math.sin(a)*110]],'#e06a7a',7)}
  rect(-700,-700,2400,760,'#fffaf4');rect(-700,30,2400,44,'#f3c6c4','#c58a80',3);for(let x=-690;x<1700;x+=44)oval(x,52,12,2.8,0,HAEM);
  for(const p of[[[210,60],[230,200],[190,340],[240,430]],[[880,60],[860,170],[930,260]],[[1400,60],[1420,300],[1380,500]],[[-300,60],[-280,260],[-340,460]],[[560,1120],[620,1010],[590,900]]])linie(p,'#f3c6c4',34),linie(p,'#e4a4a8',12);
  for(const[x,y,R]of[[430,560,170],[1010,790,150],[-120,730,150],[1330,240,130],[110,1240,150],[760,1330,160],[-380,1160,140],[1440,1180,150]]){blob(x,y,R*1.2,R*1.05,'rgba(236,190,206,.8)',null,0,{seed:x+9|0});lymph(r,x,y,R*1.18,R*1.02,150,4,'rgba(90,58,140,.6)');blob(x,y,R,R*.88,'#7a62ac',null,0,{seed:x|0});lymph(r,x,y,R*.98,R*.86,R*5,4.4);blob(x-R*.2,y-R*.1,R*.46,R*.42,'#cbbce4','#a894d0',2,{seed:y|0});lymph(r,x-R*.2,y-R*.1,R*.42,R*.38,70,5,'#9a84c8');gefaess(x+R*.56,y+R*.24,17,{seed:3})}
 },L:[['Kapsel',560,50],['Balken (Trabekel)',212,240],['Weiße Pulpa',330,650],['Keimzentrum',396,543],['Zentralarterie',525,600],['Randzone',430,390],['Rote Pulpa',770,300],['Milzsinus',700,900]]},

pulpa:{um:95,ziel:[330,420],draw(){bg('#eab0b4');const r=rnd(33);for(let i=0;i<150;i++){const x=im(r),y=im(r),p=[0,1,2,3].map(()=>[(r()-.5)*200,(r()-.5)*200]);linie([[x,y],[x+p[0][0],y+p[0][1]]],'rgba(250,224,216,.8)',7)}for(let i=0;i<240;i++)ery(im(r),im(r),36,r()*3,.45+r()*.5);
  for(let i=0;i<30;i++){const x=im(r),y=im(r);kreis(x,y,34,'#d8c8ea','#6a4a9c',3);kern(x,y,27,26,{n:10,nuk:false,seed:i})}
  const S=(p,w)=>{linie(p,'#8c3a56',w+30);linie(p,'#fbe6e2',w+22);const q=bahn(p,54);for(let i=1;i<q.length-1;i++){const a=Math.atan2(q[i+1][1]-q[i-1][1],q[i+1][0]-q[i-1][0]);for(const s of[-1,1]){const X=q[i][0]-Math.sin(a)*s*(w/2+2),Y=q[i][1]+Math.cos(a)*s*(w/2+2);blob(X,Y,23,14,'#f0a0b4','#8c2a50',3,{rot:a,seed:i,wob:.04});oval(X,Y,13,8,a,HAEM)}}for(let i=1;i<q.length-1;i++)for(let k=0;k<2;k++)ery(q[i][0]+(r()-.5)*(w-70),q[i][1]+(r()-.5)*(w-70),35,r()*3,.6+r()*.4)};
  S([[-800,560],[-300,470],[120,430],[420,430],[700,330],[1100,120],[1800,-200]],190);S([[-300,1800],[100,1300],[520,1010],[900,960],[1300,1080],[1800,1010]],170);
  blob(780,640,120,96,'#e8b48c','#8c4a2c',6,{seed:4,wob:.14,n:16});kern(820,610,38,32,{n:9});ery(730,650,32,.4,.8);ery(790,700,28,1,.7);for(let i=0;i<22;i++)kreis(700+r()*150,590+r()*110,6,'#a8602c');blob(170,770,100,84,'#e8b48c','#8c4a2c',6,{seed:8,wob:.14,n:16});kern(150,750,34,30,{n:9});ery(210,800,30,1.2,.8);
 },L:[['Milzsinus',330,420],['Sinusendothel (Stabzellen)',470,300],['Pulpastrang',560,740],['Makrophage',780,640],['Aufgenommener Erythrozyt',730,655],['Rotes Blutkörperchen',230,430],['Lymphozyt',905,820]]},

harnleiter:{um:4600,ziel:[500,408],draw(){bg('#fdf1e6');const r=rnd(34);fett(r,-700,-700,1700,1700,50);kreis(500,500,474,'#fae6dc','#d99a92',3);binde(r,220,40,40,960,960,{l:60,w:2.5,kern:7,a:5,b:1.8});laengsring(r,500,500,362,404,{d:11});ringmuskel(r,500,500,302,362,{d:9,a:8,b:1.7});laengsring(r,500,500,258,302,{d:10});kreis(500,500,260,'#f9ded8');binde(r,120,300,300,700,700,{l:40,w:2,kern:5,a:4,b:1.6});
  const S=stern(500,500,214,.6,6,36,7);kurve(S,LUMEN);uro(S,{zu:true,w:7,h:6.5,n:3,seite:1});
  for(const[x,y,R,v]of[[500,72,22,0],[560,84,28,1],[110,560,24,1],[120,500,16,0],[800,820,22,0],[250,860,24,1]])gefaess(x,y,R,{vene:!!v});nervQ(870,300,15);
 },L:[['Sternförmige Lichtung',500,500],['Übergangsepithel',420,395],['Lamina propria',330,600],['Innere Längsmuskulatur',500,220],['Ringmuskulatur',170,500],['Adventitia',480,930],['Blutgefäße',560,84]]},

harnblase:{um:5200,ziel:[330,206],draw(){bg('#fbf5d8');const r=rnd(35);const P=[];for(let x=-720;x<=1720;x+=80)P.push([x,215+(((x+720)/80)%2?38:-8)+Math.sin(x/210)*18]);kurve([...P,[1720,1700],[-720,1700]],'#f9ded8');uro(P,{w:9,h:9,n:4,seite:-1});binde(r,240,-700,280,1700,440,{l:60,w:2.5,kern:5,a:5,b:1.8});for(const[x,y,R,v]of[[180,350,17,0],[230,356,22,1],[640,370,18,0],[900,346,22,1]])gefaess(x,y,R,{vene:!!v});
  rect(-700,440,2400,560,'#f8dcd4');for(let i=0;i<82;i++){const x=im(r),y=470+r()*500,k=i%3;if(k===0){const w=120+r()*80,h=60+r()*34;c.save();c.beginPath();c.ellipse(x,y,w/2,h/2,r(),0,7);c.clip();glattQ(r,x-w/2,y-w/2,x+w/2,y+w/2,{d:10});c.restore()}else buendel(r,x,y,220+r()*140,56+r()*30,k===1?(r()-.5)*.6:r()*3,{d:9,a:8,b:1.7})}
  rect(-700,1000,2400,700,'#fae6dc');fett(r,-700,1060,1700,1700,46);binde(r,60,-700,1000,1700,1060,{l:60,w:2.5,kern:4,a:5,b:1.8});
 },L:[['Urin in der Lichtung',500,90],['Übergangsepithel',560,196],['Lamina propria',420,380],['Blutgefäß',230,356],['Muskelgeflecht (Detrusor)',480,700],['Adventitia mit Fett',600,1040]]},

urothel:{um:130,ziel:[455,470],draw(){bg('#fbf5d8');const r=rnd(36);rect(-3000,800,7000,2000,'#f9ded8');binde(r,80,-700,840,1700,1700,{l:190,w:8,kern:3,a:36,b:10});gefaess(700,950,52,{zellen:6,e:22});
  rect(-3000,430,7000,370,'#cf7f9c');const R=[[748,66,46,'#d980a0'],[660,76,50,'#e08fa8'],[570,84,52,'#e69cb0'],[478,92,52,'#ebaab8']];R.forEach(([y,w,h,f],j)=>{for(let x=-720+(j%2)*w*.5;x<1720;x+=w){blob(x,y,w*.56,h*(j?1.05:.98),f,'#a04a68',4,{seed:x*2+j|0,n:9,wob:.07});kern(x,y,w*.23,h*.42,{n:8,seed:x+j|0})}});
  for(let i=0,x=-690;x<1720;x+=236,i++){kurve([[x-122,430],[x-116,330],[x-60,288],[x,280],[x+60,288],[x+116,330],[x+122,430],[x+60,428],[x+36,452],[x-20,430],[x-60,450]],'#f6c8cc','#a04a68',5);linie([[x-116,330],[x-60,288],[x,280],[x+60,288],[x+116,330]],'#7a2a50',10);for(let k=0;k<18;k++)oval(x-90+k*10.6,318+r()*36,8,3.4,r()*3,'#fbe6ea','#b86a84',1.6);if(i%2){kern(x-38,380,27,24,{n:9});kern(x+36,382,27,24,{n:9,seed:7})}else kern(x,382,30,25,{n:10});rect(x+111,326,13,20,'#3a1a50')}
  rect(-3000,794,7000,9,'#a0486a');
 },L:[['Deckzelle (Schirmzelle)',490,335],['Zwei Zellkerne',455,382],['Uroplakin-Schicht',500,284],['Tight Junction',610,336],['Intermediärzellen',480,570],['Basalzellen',420,748],['Lamina propria',480,900],['Blutkapillare',700,950]]},

nebenniere:{um:3200,ziel:[330,420],draw(){bg('#fff8f0');const r=rnd(40);rect(-700,60,2400,40,'#f0c4c0','#c58a80',2);for(let x=-690;x<1700;x+=36)oval(x,80,11,2.4,0,HAEM);
  rect(-700,100,2400,110,'#f2c4c4');for(let y=112,j=0;y<212;y+=26,j++)for(let x=-690+(j%2)*18;x<1700;x+=36){oval(x,y+3,16,12,0,'#eaa0ac','#c0707e',1.4);for(let k=0;k<7;k++)kreis(x+Math.cos(k*.9)*9,y+3+Math.sin(k*.9)*6.5,2.4,HAEM)}
  rect(-700,212,2400,400,'#fbeac8');for(let x=-692;x<1700;x+=21){linie([[x,212],[x,612]],x%2?'#e0667a':'#d9808a',2.4);for(let y=220;y<612;y+=11.5){oval(x+10.5,y,8.4,5.4,0,'#fdf3d8','#e2bd8a',1);kreis(x+10.5+(r()-.5)*6,y,1.9,HAEM)}}
  rect(-700,612,2400,120,'#e89a92');for(let i=0;i<620;i++){const x=im(r),y=616+r()*112;oval(x,y,7.5,5,r()*3,i%5?'#e07f7c':'#b8605c','#a84a50',.8);kreis(x,y,1.9,HAEM)}for(let i=0;i<70;i++){const x=im(r),y=620+r()*100;linie([[x,y],[x+16,y+8],[x+34,y-3]],'#c8283c',2.6)}
  rect(-700,732,2400,560,'#d9cbe8');for(let i=0;i<2600;i++){const x=im(r),y=736+r()*552;oval(x,y,10,7.5,r()*3,i%3?'#c4aede':'#b49ad2','#8a6ab8',1);kreis(x,y,2.6,HAEM)}for(const[x,y,a,b]of[[620,950,110,46],[-60,880,90,40],[1160,1010,120,50],[250,1120,80,34]]){blob(x,y,a,b,'#7a5a94','#f0c4d0',7,{seed:x+99|0})}
  rect(-700,1292,2400,600,'#e89a92');for(let i=0;i<500;i++){const x=im(r),y=1296+r()*400;oval(x,y,7.5,5,r()*3,'#e07f7c','#a84a50',.8);kreis(x,y,1.9,HAEM)}
 },L:[['Kapsel',560,78],['Zona glomerulosa',330,160],['Zona fasciculata',330,420],['Zona reticularis',330,672],['Nebennierenmark',330,860],['Mark-Vene',620,950],['Blutkapillare',735,470]]},

thymus:{um:3000,ziel:[300,330],draw(){bg('#fbeee4');const r=rnd(41);fett(r,-700,-700,1700,1700,40);
  const Lp=[[330,340,300,270],[960,300,270,280],[380,980,320,280],[1080,960,300,310],[-320,420,250,320],[-280,1140,260,270],[330,-330,300,260],[960,-370,280,250],[1540,560,220,340],[640,1580,340,260]];
  for(const[x,y,a,b]of Lp){blob(x,y,a+12,b+12,'#f6d9d2','#d99a92',3,{seed:x+3|0,n:9,wob:.06});blob(x,y,a,b,'#6f56a4',null,0,{seed:x+3|0,n:9,wob:.06});lymph(r,x,y,a*.95,b*.95,a*4,4,'#4a3080')}
  for(const[x,y,a,b]of Lp){blob(x,y,a*.55,b*.52,'#dccbe6',null,0,{seed:x+8|0,wob:.16});lymph(r,x,y,a*.54,b*.5,a*.9,4,'#7a62ac');for(let i=0;i<14;i++){const t=r()*6.28,q=r()*.45;oval(x+Math.cos(t)*a*q,y+Math.sin(t)*b*q,8,6,t,'#c8a8cc')}
    for(let i=0;i<3;i++){const t=i*2.1+x,X=x+Math.cos(t)*a*.28,Y=y+Math.sin(t)*b*.27,q=17+i*5;for(const k of[1,.76,.52,.28])kreis(X,Y,q*k,k===.28?'#fbe0d8':'#ee9aa4','#b8506c',2);oval(X+q*.9,Y,3,6,0,HAEM)}}
  for(const[x,y]of[[640,300],[660,660],[40,650]])gefaess(x,y,22,{seed:x});
 },L:[['Kapsel und Septen',648,520],['Rinde (Cortex)',300,130],['Mark (Medulla)',300,390],['Hassall-Körperchen',287,411],['Läppchen',560,470],['Fettgewebe',640,560],['Blutgefäß',640,300]]},

lymphknoten:{um:9000,ziel:[330,300],draw(){bg('#fdf1e2');const r=rnd(42);fett(r,-700,-700,1700,1700,30);const P=[[500,60],[790,120],[950,330],[930,620],[760,820],[640,780],[560,660],[470,650],[400,760],[280,860],[100,720],[50,430],[170,170]];
  kurve(P,'#b8a4d2','#e6b8b4',22);c.save();kurve(P);c.clip();lymph(r,500,460,470,420,3000,3,'#5a3a8c');blob(500,560,235,200,'#e2c4d4',null,0,{seed:4,wob:.16});for(let i=0;i<24;i++){const t=2.2+i*.27,p=[[500+Math.cos(t)*40,650+Math.sin(t)*30]];for(let k=1;k<5;k++)p.push([500+Math.cos(t+(r()-.5)*.4)*60*k,610+Math.sin(t+(r()-.5)*.4)*52*k-20]);linie(p,'#7a62ac',15);linie(p,'#5a3a8c',5)}
  for(const[x,y,R]of[[330,300,66],[190,420,60],[210,600,58],[500,220,66],[660,280,66],[800,400,62],[830,570,58],[160,725,46],[760,710,46],[430,170,40],[740,200,48],[270,190,48]]){blob(x,y,R*1.05,R,'#5a3a8c',null,0,{seed:x|0});blob(x,y,R*.62,R*.56,'#cbbce4','#9a84c8',2,{seed:y|0});lymph(r,x,y,R*.56,R*.5,30,3,'#8a70bc')}c.restore();
  kurve(P,null,'#f6e4ea',20);kurve(P,null,'#e09a9c',8);for(const[a,b]of[[[600,90],[590,190]],[[880,240],[760,320]],[[80,330],[190,350]],[[70,620],[170,560]]])linie([a,b],'#efb8b4',13);
  for(const p of[[[300,-300],[330,-60],[360,120]],[[760,-250],[740,0],[720,110]],[[-300,250],[-80,300],[80,340]],[[1300,250],[1080,320],[940,360]],[[-320,700],[-80,640],[70,600]]]){linie(p,'#c9a24a',26);linie(p,'#f7ecc0',18)}
  linie([[500,680],[510,860],[480,1100],[500,1700]],'#c9a24a',36);linie([[500,680],[510,860],[480,1100],[500,1700]],'#f7ecc0',27);schlauch([[560,690],[590,880],[580,1700]],20,BLUT);schlauch([[620,760],[640,900],[640,1700]],28,VENE);
 },L:[['Zuführendes Lymphgefäß',345,40],['Kapsel',944,440],['Randsinus',905,650],['Lymphfollikel',330,300],['Keimzentrum',500,220],['Parakortex',400,420],['Mark mit Marksträngen',470,570],['Abführendes Lymphgefäß',496,900],['Arterie und Vene',612,900]]},

follikel:{um:620,ziel:[500,330],draw(){bg('#a890cc');const r=rnd(43);for(let i=0;i<3300;i++)kreis(im(r),im(r),7,i%6?'#5a3a8c':'#7a5cae');for(let i=0;i<34;i++)blob(im(r),im(r),18,11,'#f3dce8','#9a70a8',1.5,{seed:i,rot:r()*3});
  for(const[x,y]of[[90,120],[930,860],[90,900]]){kreis(x,y,36,'#e9b4c4','#8c3a5c',3);for(let i=0;i<9;i++){const t=i*.698;oval(x+Math.cos(t)*28,y+Math.sin(t)*28,9,7,t,HAEM)}kreis(x,y,18,'#fbe9e6');ery(x-4,y,6);kreis(x+8,y+4,6,HAEM)}
  blob(500,490,400,385,'#8a70bc',null,0,{seed:2,wob:.04});for(let i=0;i<1500;i++){const t=r()*6.283,q=.7+r()*.3;kreis(500+Math.cos(t)*395*q,490+Math.sin(t)*380*q,7,'#4a2a7c')}
  blob(500,490,285,268,'#e0d0ec','#a088c8',3,{seed:6,wob:.05});for(let i=0;i<620;i++){const t=r()*6.283,q=Math.sqrt(r())*.96,x=500+Math.cos(t)*275*q,y=490+Math.sin(t)*258*q,d=y>520&&r()<.75;kreis(x,y,d?9.5:8,d?'#5a3a8c':'#a890d0','#6a4a9c',1)}
  for(const[x,y]of[[420,560],[590,600],[520,420],[380,420],[640,470]]){blob(x,y,25,22,'#fbf3ec','#b894b8',2,{seed:x});kreis(x-6,y-4,7,'#c8b4dc','#7a5aa8',1.4);for(let i=0;i<4;i++)kreis(x+4+i*4,y+4+(i%2)*5,3,'#4a2a7c')}
  for(let i=0;i<16;i++){const x=340+r()*320,y=340+r()*300;for(let k=0;k<5;k++)linie([[x,y],[x+Math.cos(k*1.25+i)*20,y+Math.sin(k*1.25+i)*20],[x+Math.cos(k*1.25+i+.3)*42,y+Math.sin(k*1.25+i+.3)*42]],'rgba(200,110,60,.5)',2)}
 },L:[['Mantelzone (ruhende B-Zellen)',500,150],['Keimzentrum, helle Zone',500,330],['Keimzentrum, dunkle Zone',500,690],['Fresszelle',420,560],['Follikulär-dendritische Zelle',630,400],['T-Zell-Zone',60,520],['Hochendotheliale Venole',930,860]]},

tonsille:{um:6500,ziel:[655,470],draw(){bg('#fff6f0');const r=rnd(44);rect(-700,140,2400,1600,'#b8a4d2');for(let i=0;i<4200;i++)kreis(im(r),im(r,150,1000),3,'#5a3a8c');rect(-700,960,2400,800,'#f3c6c4');straff(r,-700,968,1700,1040,{d:13,per:260,amp:4,kern:3,a:9,b:2});for(let y=1060;y<1700;y+=34)for(let x=-690+((y/34|0)%2)*20;x<1700;x+=40)blob(x,y,17,15,'#c8505c','#8a2438',2,{seed:x+y,n:7,wob:.1});
  for(const x of[-560,-250,60,360,660+290,1260])for(const s of[-1,1])for(let j=0;j<4;j++){const X=x+s*92+(r()-.5)*16,Y=260+j*165+(s>0?60:0);blob(X,Y,60,62,'#4a2a7c',null,0,{seed:x+j});blob(X,Y,36,38,'#cbbce4','#9a84c8',2,{seed:j});lymph(r,X,Y,32,33,22,3,'#8a70bc')}
  const K=[[-720,-700],[-720,140]];for(const x of[-560,-250,60,360,950,1260])K.push([x-110,138],[x-44,150],[x-32,300],[x-40,520],[x-66,650],[x-14,790],[x+16,800],[x+40,640],[x+64,490],[x+32,320],[x+44,150],[x+110,138]);K.push([1720,140],[1720,-700]);poly([[-720,-700],...bahn(K.slice(1,-1),18),[1720,-700]],'#fff6f0');platten(K.slice(1,-1),{dicke:17,n:4,w:7,seite:-1});
  for(const x of[60,360,950])for(let i=0;i<14;i++)kreis(x+(r()-.5)*16,340+r()*400,3.5,i%2?'#d8c49a':'#8a70bc');for(const x of[210,655]){linie([[x,1000],[x+4,700],[x,420]],'#f3c6c4',20);gefaess(x+3,820,9)}
 },L:[['Unverhorntes Plattenepithel',210,124],['Krypte',362,420],['Lymphfollikel',452,320],['Keimzentrum',268,425],['Abwehrgewebe',655,470],['Bindegewebskapsel',560,1005],['Schlundmuskulatur',360,1070]]},

speichel:{um:420,ziel:[195,385],draw(){bg('#fbeae4');const r=rnd(45);binde(r,60,-700,-700,1700,1700,{l:90,w:4,kern:3,a:13,b:4});
  for(let y=-680,j=0;y<1700;y+=118,j++)for(let x=-680+(j%2)*66;x<1700;x+=134){const X=x+(r()-.5)*20,Y=y+(r()-.5)*18;if(Math.hypot(X-520,Y-560)<170||Math.hypot(X-800,Y-240)<115||Math.hypot(X-960,Y-830)<120)continue;const m=((x*3+y*7|0)%5+5)%5===1,R=56,n=8;for(let i=0;i<n;i++){const t=i/n*6.283+x,u=(i+1)/n*6.283+x;poly([[X+Math.cos(t)*R*1.1,Y+Math.sin(t)*R],[X+Math.cos(u)*R*1.1,Y+Math.sin(u)*R],[X,Y]],m?'#eef0f8':'#b8a0d6',m?'#a8b0cc':'#7a5aa0',2)}if(!m)for(let i=0;i<24;i++)kreis(X+(r()-.5)*R,Y+(r()-.5)*R,3.2,'#8a4a8c');for(let i=0;i<n;i++){const t=(i+.5)/n*6.283+x,q=m?.86:.7;oval(X+Math.cos(t)*R*q*1.05,Y+Math.sin(t)*R*q,m?4:8,8,t,HAEM)}kreis(X,Y,m?9:4,LUMEN);for(let i=0;i<2;i++){const t=i*3+x;oval(X+Math.cos(t)*R*1.16,Y+Math.sin(t)*R*1.06,17,4,t+1.57,'#c86a80')}}
  oval(520,560,152,140,0,'#f6d0d0','#b8506c',3);epi(ring(520,560,148,136,14,.03),{zu:true,w:30,h:78,k:.58,f:'#f29aa2',f2:'#ee929c',s:'#b04a5c',lw:2});for(let i=0;i<60;i++){const t=i/60*6.283;linie([[520+Math.cos(t)*144,560+Math.sin(t)*132],[520+Math.cos(t)*114,560+Math.sin(t)*104]],'rgba(150,40,60,.6)',3)}
  epi(ring(800,240,78,72,12,.03),{zu:true,w:28,h:36,k:.45,f:'#f2c0c6'});kreis(800,240,37,LUMEN);gefaess(960,830,48,{zellen:9,e:9});gefaess(1060,790,42,{vene:true});
 },L:[['Seröser Azinus',195,385],['Muköses Endstück',467,150],['Myoepithelzelle',420,305],['Streifenstück',420,470],['Basale Streifung',400,610],['Ausführungsgang',800,180],['Blutgefäß',960,830]]},

schilddruese:{um:560,ziel:[318,268],draw(){bg('#f8ded8');const r=rnd(46);binde(r,90,-700,-700,1700,1700,{l:70,w:4,kern:3,a:10,b:3});
  const F=[[330,470,205],[720,300,170],[780,720,190],[420,860,140],[90,150,150],[420,130,100],[980,520,80],[30,790,140],[1130,250,150],[1200,850,170],[560,1130,160],[180,1130,130],[930,1080,110],[-240,440,170],[-300,30,150],[-330,900,160],[700,-60,150],[330,-180,160],[1040,-120,150],[-60,-230,170],[1480,480,170],[1500,60,150],[1500,1200,170],[850,1400,170],[-80,1420,170],[380,1450,140],[570,600,52],[545,75,50],[880,130,44]];
  F.forEach(([x,y,R],i)=>{const P=ring(x,y,R,R*.92,13,.05,i+3);kurve(P,'#f3a89c','#a8485c',3);const g=ring(x,y,R-24,(R-24)*.92,13,.05,i+3);epi(P,{zu:true,w:21,h:24,k:.45,f:'#f0b4bc',f2:'#eaa6b2',lw:1.6,basis:'#a8485c'});kurve(g,verlauf(x-R,y-R,x+R,y+R,'#f6b4a4','#ee9486'),'#e0887c',2);for(let k=0;k<R/12;k++){const t=k/(R/12|0)*6.283;if((k*7+i)%4===0)kreis(x+Math.cos(t)*(R-30),y+Math.sin(t)*(R-30)*.92,7,'#fdeee8')}});
  for(const[x,y]of[[555,440],[585,470],[560,500],[590,520],[240,265],[900,890]]){blob(x,y,18,15,'#fbf0dc','#c0a070',2,{seed:x});kreis(x,y,7,HAEM)}for(const[x,y]of[[555,250],[250,690],[620,900],[960,400]])gefaess(x,y,17,{zellen:3,e:7,seed:x});
 },L:[['Follikel',720,300],['Kolloid (Thyreoglobulin)',340,500],['Follikelepithel',330,292],['Resorptionsbläschen',160,540],['C-Zellen (Calcitonin)',572,480],['Blutkapillare',250,690],['Bindegewebe',560,680]]},

nebenschild:{um:330,ziel:[400,330],draw(){bg('#f6dcd8');const r=rnd(47);for(let y=-690,j=0;y<1700;y+=31,j++)for(let x=-690+(j%2)*17;x<1700;x+=34){const o=Math.hypot((x-700)/150,(y-680)/125)<1||Math.hypot((x+150)/120,(y-200)/90)<1;if(((x*.7+Math.sin(y*.013)*90+2000)%260)<16&&!o)continue;if(Math.hypot(x-230,y-760)<92)continue;const X=x+(r()-.5)*7,Y=y+(r()-.5)*7;blob(X,Y,o?21:17,o?19:16,o?'#ee8f94':r()<.7?'#f1cfe0':'#fbf0f0',o?'#a83a50':'#b06a94',1.8,{seed:x*3+y|0});kreis(X,Y,o?6:8.4,HAEM);if(!o)kreis(X-2,Y-2,2,'#a08ac8')}
  for(let k=-3;k<8;k++){const p=[];for(let y=-700;y<1720;y+=60)p.push([k*371+120-Math.sin(y*.013)*128,y]);if(k%2)continue;linie(p,'#c8506a',12);linie(p,'#f4a0ac',6)}
  for(let i=0;i<11;i++){const t=i*.571,q=i%3?62:18;kreis(230+Math.cos(t)*q,760+Math.sin(t)*q,30,'#fffaf0','#d99a92',2.5)}
 },L:[['Hauptzellen (Parathormon)',400,330],['Oxyphile Zellen',700,680],['Fettzellen',230,760],['Blutkapillare',262,480]]},

hypophyse:{um:15000,ziel:[300,560],draw(){bg('#fdf3ea');const r=rnd(48);
  kurve([[-700,800],[60,800],[110,950],[500,1010],[880,960],[930,780],[1700,760],[1700,1700],[-700,1700]],'#ecd9ae','#b8995a',8);for(let i=0;i<120;i++){const x=im(r),y=1050+r()*620;blob(x,y,18,11,'#fbf3dc','#c9ab6a',2,{seed:i})}
  const V=[[450,330],[390,300],[250,330],[130,450],[90,620],[140,790],[300,890],[480,890],[570,800],[575,620],[540,470],[520,360]];kurve(V,'#d99ac0','#8c4a7c',7);c.save();kurve(V);c.clip();for(let i=0;i<2600;i++){const x=80+r()*510,y=290+r()*620,q=r();kreis(x,y,4.4,q<.5?'#ee7f86':q<.68?'#6a56b4':'#f6d6e2')}for(let i=0;i<60;i++){const x=90+r()*480,y=320+r()*560;linie([[x,y],[x+16,y+9],[x+34,y-2]],'#c8283c',3)}c.restore();
  const H=[[600,480],[680,440],[820,480],[900,620],[860,800],[720,880],[610,820],[590,640]];kurve(H,'#f3dde4','#b0849c',7);c.save();kurve(H);c.clip();for(let i=0;i<260;i++){const x=590+r()*300,y=440+r()*440,a=1.2+(r()-.5)*1.2;linie([[x,y],[x+Math.cos(a)*34+6,y+Math.sin(a)*34],[x+Math.cos(a)*70,y+Math.sin(a)*70]],'rgba(190,130,160,.55)',2.6);if(i%4===0)kreis(x,y,3.4,HAEM);if(i%7===0)oval(x+12,y+9,8,6,0,'#8a90c8')}c.restore();
  kurve([[575,470],[598,470],[600,640],[612,820],[580,820],[566,640]],'#c8a4d8','#7a5a9c',4);for(let i=0;i<6;i++)oval(589,530+i*50,8,13,0,'#f6c4b8','#a8687c',2);
  kurve([[470,340],[510,100],[430,-100],[300,-300],[900,-300],[720,-90],[620,110],[640,440],[600,480]],'#f0d4dc','#b0849c',6);for(let i=0;i<34;i++){const x=540+r()*50;linie([[x-60+r()*160,-260],[x,40],[x+10,300],[x+90+r()*80,560]],'rgba(170,110,150,.5)',2.6)}
  schlauch([[330,60],[430,140],[470,260],[440,380],[400,460]],14,BLUT);schlauch([[380,30],[470,120],[492,240],[470,360],[480,470]],11,VENE);
 },L:[['Hypophysenvorderlappen',300,560],['Azidophile Zellen (rosa)',230,480],['Basophile Zellen (violett)',430,760],['Zwischenlappen',589,630],['Hypophysenhinterlappen',760,640],['Hypophysenstiel',560,180],['Pfortadersystem',470,262],['Knochen (Türkensattel)',500,1070]]},
};
