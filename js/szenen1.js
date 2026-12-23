// Szenen: Herz, Lunge, Gehirn, Auge, Muskel, Gefäß. um = Bildbreite (1000 Einheiten) in Mikrometern, ziel = Ort der nächsten Stufe.
import {c,INK,EOS,HAEM,MITO,ER,GOLGI,BLUT,VENE,rnd,mix,hell,dunkel,bg,kreis,oval,rect,rund,poly,kurve,linie,blob,blobP,schlauch,kugel,verlauf,kern,mito,er,golgi,bilayer,spirale,tm,ery,reihe} from './zeichnen.js';
const MUS='#c9505c';
function streifen(x0,x1,y,h,d,col){c.fillStyle=col;for(let x=x0;x<x1;x+=d)c.fillRect(x,y,d*.42,h)}
export const S1={
herzwand:{um:16000,ziel:[520,420],draw(){bg('#f7dfe0');
  rect(-3000,-3000,7000,3090,'#fff4e6');rect(-3000,60,7000,26,'#b98a7c');rect(-3000,86,7000,34,'#fdf6df');
  const r=rnd(2);reihe(-700,1700,46,x=>{for(let j=0;j<3;j++)kreis(x+j*15,150+j*36+Math.sin(x*.01)*16,24,'#ffe9a8','#e3bd62',2.5)});
  rect(-3000,120,7000,12,'#c98d82');
  // Myokard in drei Verlaufsrichtungen
  const lag=(y0,y1,a,col)=>{c.save();c.beginPath();c.rect(-3000,y0,7000,y1-y0);c.clip();c.fillStyle=col;c.fillRect(-3000,y0,7000,y1-y0);for(let i=-90;i<150;i++){const y=i*24+r()*6;linie([[-800,y-a*900],[200+r()*90,y+12],[800,y+a*350+r()*14],[1800,y+a*1100]],r()<.5?dunkel(col,.17):hell(col,.22),5+r()*7)}c.restore()};
  lag(265,440,.32,MUS);lag(440,700,.02,mix(MUS,'#b03a4c',.5));lag(700,850,-.35,MUS);
  schlauch([[-700,205],[-100,190],[230,205],[700,185],[1200,212],[1700,195]],58,BLUT);linie([[-700,205],[-100,190],[230,205],[700,185],[1200,212],[1700,195]],'#8f1730',20);
  schlauch([[230,205],[250,300],[215,430],[260,560]],22,BLUT);schlauch([[800,195],[770,330],[820,470]],20,BLUT);
  rect(-3000,850,7000,30,'#f1c4b8');rect(-3000,880,7000,14,'#f7e3c8');for(let x=-700;x<1700;x+=26)oval(x,900,13,5,0,'#c77b9c',HAEM,1.5);
  rect(-3000,908,7000,3000,'#a81f34');for(let i=0;i<260;i++)ery(-700+r()*2400,940+r()*900,9,r()*3,.6);
 },L:[['Herzbeutel (äußeres Blatt)',860,73],['Epikard',90,126],['Fettgewebe unter dem Epikard',610,165],['Herzkranzgefäße',250,200],['Myokard',700,560],['Subendokard',150,865],['Endokard',620,899]]},

herzgewebe:{um:260,ziel:[470,470],draw(){bg('#fbe6e4');const r=rnd(5);
  for(let k=-8;k<17;k++){const y=k*118+20,p=[];for(let x=-800;x<=1800;x+=200)p.push([x,y+Math.sin(x*.004+k)*22]);
    linie(p,dunkel(MUS,.12),92);linie(p,hell(MUS,.16),84);
    // Verzweigungen
    for(let x=-700+(k%3)*170;x<1700;x+=620)linie([[x,y+10],[x+60,y+55],[x+130,y+112]],hell(MUS,.16),46);
    for(let x=-800;x<1800;x+=9)linie([[x,y-38+Math.sin(x*.004+k)*22],[x+2,y+38+Math.sin(x*.004+k)*22]],'rgba(110,20,50,.2)',2.6);
    for(let x=-700+(k%4)*110;x<1700;x+=390){const Y=y+Math.sin(x*.004+k)*22;c.strokeStyle='#5d1230';c.lineWidth=6;c.lineJoin='miter';c.beginPath();[-42,-24,-24,2,2,24,24,42].forEach((d,i)=>c[i?'lineTo':'moveTo'](x+[0,0,12,12,-4,-4,8,8][i],Y+d));c.stroke();kern(x+195,Y,27,14,{seed:k+20,n:5})}}
  for(let k=-4;k<8;k++){const y=k*236+77+20;for(let x=-600+k*37;x<1700;x+=430){oval(x+60,y,30,13,.1,'#fff',EOS,4);ery(x+58,y,11,0,.7);oval(x+92,y+3,10,5,0,HAEM)}}
 },L:[['Kardiomyozyt',330,140],['Glanzstreifen',520,385],['Zellkern',715,372],['Kapillare',345,569],['Feines Bindegewebe',620,322],['Myofibrillen',250,620]]},

kardiomyozyt:{um:110,ziel:[330,640],draw(){bg('#fdeeea');const r=rnd(7);
  const Z=[[-60,300],[120,250],[400,270],[700,240],[1060,290],[1050,420],[1150,560],[1010,600],[870,560],[860,730],[500,760],[200,740],[-50,760],[-40,600],[-70,450]];
  kurve(Z,hell(MUS,.5),dunkel(MUS,.2),12);c.save();kurve(Z);c.clip();
  for(let k=0;k<11;k++){const y=290+k*47;if(k===4||k===5){for(const[a,b]of[[-80,350],[640,1200]]){rect(a,y-16,b-a,32,hell(MUS,.05));streifen(a,b,y-16,32,20,'#8e2442')}continue}
    rect(-80,y-16,1300,32,hell(MUS,.05));streifen(-80,1220,y-16,32,20,'#8e2442');for(let x=-80;x<1200;x+=20)rect(x+14,y-16,1.6,32,INK);
    for(let x=-70+r()*30;x<1180;x+=52)mito(x,y+23,38,12,0,{n:5})}
  for(let x=-60;x<1200;x+=60){linie([[x,220],[x+4,400],[x-3,600],[x,800]],'#fff',7);linie([[x,220],[x+4,400],[x-3,600],[x,800]],ER,3)}
  c.restore();kern(495,500,110,58,{seed:4,n:16});
  linie([[1062,300],[1040,350],[1066,400],[1050,440]],'#5d1230',12);linie([[-62,460],[-78,520],[-50,600],[-60,700]],'#5d1230',12);
  schlauch([[-700,880],[200,850],[800,890],[1700,850]],110,'#e8a0a8');for(let x=-600;x<1700;x+=150)ery(x,868+Math.sin(x)*8,36,.3,.75);
 },L:[['Sarkolemm',420,265],['Zellkern',495,480],['Mitochondrien',700,690],['T-Tubulus',182,380],['Sarkoplasmatisches Retikulum',780,430],['Myofibrille',240,572],['Glanzstreifen',1050,370],['Sarkomer',330,640]]},

sarkomer:{um:2.6,ziel:[330,500],draw(){bg('#fff1ec');rect(-3000,-3000,7000,7000,'#fbe3e0');
  for(const X of[-740,60,860]){rect(X+180,-3000,440,7000,'rgba(140,60,130,.13)');rect(X+332,-3000,136,7000,'rgba(255,240,240,.5)')};
  for(let y=-690;y<1700;y+=70)for(const X of[-740,60,860]){ // Sarkomer X..X+880 breit 800
    const Z=X,E=X+800;for(const s of[0,1]){const z=s?E:Z,d=s?-1:1;for(const o of[-14,14]){c.strokeStyle=d>0?'#2f7fae':'#2f7fae';c.lineWidth=7;c.setLineDash([.1,8]);c.lineCap='round';c.beginPath();c.moveTo(z,y+35+o);c.lineTo(z+d*330,y+35+o);c.stroke();c.setLineDash([])}
      c.strokeStyle='#c99a2c';c.lineWidth=3;c.beginPath();for(let i=0;i<=16;i++)c.lineTo(z+d*i*11,y+35+(i%2?5:-5));c.stroke()}
    rund(X+180,y+28,440,14,7,'#a03a6a');for(let x=X+190;x<X+615;x+=22){if(Math.abs(x-X-400)<55)continue;const d=x<X+400?-1:1;for(const u of[-1,1]){linie([[x,y+35+u*5],[x+d*7,y+35+u*13]],'#a03a6a',3);kreis(x+d*8,y+35+u*14,4.4,'#c4588a')}}
    rect(X+396,y,8,70,'#5a2a6c')}
  for(const X of[-740,60,860,1660]){c.strokeStyle='#4b1030';c.lineWidth=16;c.lineJoin='miter';c.beginPath();for(let y=-740,i=0;y<1760;y+=35,i++)c.lineTo(X+(i%2?9:-9),y);c.stroke()}
 },L:[['Z-Scheibe',60,250],['Dünnes Filament',180,371],['Dickes Filament',560,455],['Titin',130,595],['M-Linie',460,700],['H-Zone',420,810],['A-Band',640,130],['I-Band',890,60]]},

aktinmyosin:{um:.095,ziel:null,draw(){bg('#f4f0fb');const r=rnd(3);for(let i=0;i<140;i++)kreis(-600+r()*2200,-600+r()*2200,4+r()*4,'rgba(80,120,190,.16)');
  const akt=(y)=>{for(let x=-700;x<1700;x+=52){const a=(x+700)/52;kugel(x,y+Math.sin(a*.48)*16+20,33,'#3b8fc0')}for(let x=-700;x<1700;x+=52){const a=(x+700)/52;kugel(x+26,y-Math.sin(a*.48)*16-20,33,'#57a9d6')}
    const p=[];for(let x=-700;x<1700;x+=30)p.push([x,y+Math.sin(x*.0092)*36]);linie(p,'#a8741c',15);linie(p,'#e9b84c',9);
    for(let x=-420;x<1700;x+=400){kugel(x,y-44,27,'#d2584a');kugel(x+34,y-56,22,'#7aa63c');kugel(x+4,y-78,20,'#b06ac0')}};
  akt(200);
  // dickes Filament
  for(let j=0;j<6;j++){const p=[];for(let x=-700;x<=1700;x+=60)p.push([x,840+j*24-60+Math.sin(x*.012+j*1.1)*14]);linie(p,dunkel('#a03a6a',.3),24);linie(p,mix('#a03a6a','#e59ac0',j%2*.4+.1),17)}
  for(const[x,b]of[[60,1],[360,0],[660,1],[960,0],[1260,1],[-260,0],[-560,1]]){const Y=b?325:440,n=x-90;linie([[n-150,790],[n-40,700],[n+20,Y+150]],dunkel('#a03a6a',.2),24);linie([[n-150,790],[n-40,700],[n+20,Y+150]],'#c4588a',15);
    linie([[n+20,Y+150],[n+60,Y+70]],dunkel('#a03a6a',.2),36);for(const[u,v,q]of[[24,122,'#e5a13a'],[52,82,'#7fb0d8']])kugel(n+u,Y+v,24,q);
    for(const s of[0,1]){blob(n+92+s*66,Y+s*16,54,68,'#c4588a',dunkel('#a03a6a',.3),5,{seed:3+s,rot:.5,wob:.12});kugel(n+80+s*66,Y-14+s*16,20,'#e79dc0')}
    if(b)kugel(n+140,Y+34,11,'#ffd84a')}
 },L:[['F-Aktin',470,230],['Tropomyosin',250,223],['Troponin T',380,156],['Troponin C',414,144],['Troponin I',384,122],['Myosinkopf (S1)',680,320],['Leichte Myosinketten',622,440],['Myosinschwanz',500,850]]},

bronchiole:{um:2600,ziel:[690,640],draw(){bg('#fdf0ee');const r=rnd(12);
  const alv=(x,y,s=52)=>{blob(x,y,s,s,'#fffafa','#dc8f98',7,{seed:(x*7+y)|0,wob:.13})};
  for(let i=0;i<700;i++){const x=-700+r()*2400,y=-700+r()*2400;alv(x,y,34+r()*24)}
  const weg=[[ -80,-700],[60,-200],[170,120],[330,300]];schlauch(weg,250,'#c9666f',{flach:1});linie(weg,'#f2b7a8',206);linie(weg,'#fffaf6',168);
  for(let i=0;i<13;i++){const t=i/13,x=-60+t*330,y=-500+t*760;linie([[x-118,y+44],[x-20,y+12],[x+104,y-40]],'rgba(150,30,60,.5)',9)}
  for(const s of[-1,1])for(let i=0;i<34;i++){const t=i/34,x=-20+t*285+s*92,y=-420+t*690-s*34;rund(x-9,y-9,18,18,5,'#f0b0a0','#c97a70',1.5);kreis(x,y,4.5,HAEM);if(i%4)for(let k=-1;k<2;k++)linie([[x-s*9,y+k*4],[x-s*21,y+k*4+5]],'#c97a70',1.8);else kugel(x-s*10,y,9,'#d9b25a')}
  const g=[[330,300],[470,420],[600,520]],g2=[[330,300],[300,520],[250,760]],g3=[[600,520],[790,500],[960,420]];
  for(const p of[g,g2,g3]){linie(p,'#dc8f98',118);linie(p,'#fffaf6',100)}
  const tr=[[690,640],[780,700],[640,760],[560,680],[760,590],[860,630],[720,800],[230,860],[330,820],[160,800],[250,950],[1010,350],[1060,440],[960,320],[1090,360],[400,520],[430,340],[210,560],[340,640],[880,540]];
  for(const[x,y]of tr)blob(x,y,66,66,null,'#c97078',12,{seed:x,wob:.1});for(const[x,y]of tr)blob(x,y,60,60,'#fff8f6',null,0,{seed:x,wob:.1});
  schlauch([[-300,-300],[-150,60],[60,330],[110,620]],64,VENE);schlauch([[-150,60],[60,330],[200,420]],24,VENE);schlauch([[1300,900],[1000,800],[880,720],[820,760]],44,BLUT);
  for(const[x,y]of tr.slice(0,7))for(let i=0;i<5;i++){const t=r()*6;linie([[x+Math.cos(t)*62,y+Math.sin(t)*62],[x+Math.cos(t+.5)*48,y+Math.sin(t+.5)*48],[x+Math.cos(t+1.2)*64,y+Math.sin(t+1.2)*64]],i%2?'rgba(200,40,60,.6)':'rgba(70,104,181,.6)',6)}
 },L:[['Terminale Bronchiole',120,20],['Glatte Muskulatur',30,-40],['Flimmerepithel',275,190],['Clara-Zellen',170,-30],['Respiratorische Bronchiole',420,385],['Alveolargang',800,498],['Alveolarsäckchen',640,760],['Alveolen',250,860]]},

alveole:{um:270,ziel:[815,610],draw(){bg('#f3c9c6');const r=rnd(4);
  const A=(x,y,R,s)=>{const p=blobP(x,y,R,R,.05,s,14);kurve(p,'#fdfbff','#d9808c',16);kurve(p,null,'#f8d9d4',7);return p};
  for(const[x,y,s]of[[-330,180,2],[-180,960,3],[1250,150,5],[1230,980,6],[480,-350,7],[500,1370,8],[-600,-450,9],[1500,-450,10],[-650,1500,11],[1550,1600,12]])A(x,y,390,s);
  // Kapillaren im Septum
  for(let i=0;i<26;i++){const t=i/26*6.283,x=500+Math.cos(t)*430,y=500+Math.sin(t)*430;oval(x,y,46,27,t+1.57,'#f7dcd8',EOS,5);ery(x,y,20,t,.75);if(i%3===0)oval(x+Math.cos(t)*24,y+Math.sin(t)*24,17,6,t+1.57,HAEM)}
  A(500,500,392,1);
  for(const t of[.9,2.6,4.4]){const x=500+Math.cos(t)*362,y=500+Math.sin(t)*362;blob(x,y,44,40,'#f2b48c','#b96a4a',4,{seed:t*10|0});kern(x+Math.cos(t)*8,y+Math.sin(t)*8,17,17,{n:4});for(let i=0;i<6;i++)kugel(x-Math.cos(t)*18+(r()-.5)*42,y-Math.sin(t)*18+(r()-.5)*42,6,'#ffe08a')}
  for(const t of[0,1.8,3.5,5.4]){const x=500+Math.cos(t)*384,y=500+Math.sin(t)*384;oval(x,y,26,9,t+1.57,HAEM)}
  c.setLineDash([14,9]);kreis(500,500,366,null,'#58a6c9',5);c.setLineDash([]);
  blob(420,640,64,52,'#cfd3ec','#6a6aa8',5,{seed:8,wob:.25});kern(410,632,22,18,{n:4});for(let i=0;i<9;i++)kreis(400+r()*70,610+r()*60,5,'#3a3344');
  linie([[40,372],[90,383],[150,398]],'#d9808c',44,'butt');linie([[34,370],[90,383],[156,400]],'#fdfbff',30,'butt');
  for(let i=0;i<5;i++){const t=3.9+i*.13;linie([[500+Math.cos(t)*470,500+Math.sin(t)*470],[500+Math.cos(t+.1)*462,500+Math.sin(t+.1)*462],[500+Math.cos(t+.2)*474,500+Math.sin(t+.2)*474]],'#3f7a5c',5)}
 },L:[['Typ-I-Pneumozyt',884,500],['Typ-II-Pneumozyt',725,784],['Surfactant-Film',590,146],['Kapillare',500,930],['Interalveolarseptum',85,560],['Alveolarmakrophage',420,650],['Alveolenpore',125,390],['Elastische Fasern',170,165]]},

schranke:{um:3.2,ziel:[560,850],draw(){bg('#eef6fb');const r=rnd(9);for(let i=0;i<50;i++){const x=-600+r()*2200,y=-600+r()*820;kugel(x,y,8,'#e0504e');kugel(x+13,y+4,8,'#e0504e')}
  const w=(x)=>Math.sin(x*.006)*16;const band=(y,h,f)=>{c.beginPath();for(let x=-800;x<=1800;x+=20)c.lineTo(x,y+w(x));for(let x=1800;x>=-800;x-=20)c.lineTo(x,y+h+w(x));c.closePath();c.fillStyle=f;c.fill()};
  band(268,22,'#a8d4e6');for(let x=-780;x<1800;x+=16){kreis(x,266+w(x),6,'#3f8fb5');linie([[x-2,272+w(x)],[x-2,286+w(x)]],'#3f8fb5',2)}
  band(300,82,'#f5bfa8');band(298,7,'#b8604a');band(378,7,'#b8604a');for(let i=0;i<60;i++)kreis(-700+r()*2400,320+r()*44,7+r()*5,'#fce3d6','#c98a72',2);
  band(388,54,'#8d6fb0');for(let i=0;i<90;i++){const x=-700+r()*2400;linie([[x,396+w(x)],[x+30,415+w(x)],[x+70,402+w(x)]],'rgba(255,255,255,.35)',3)}
  band(446,80,'#eda3b0');band(444,7,'#a83a56');band(522,7,'#a83a56');for(let i=0;i<60;i++)kreis(-700+r()*2400,468+r()*40,6+r()*5,'#fbe0e4','#c4607a',2);
  blob(-260,480,250,90,'#eda3b0','#a83a56',6,{seed:3,wob:.05});kern(-260,486,170,58,{n:10});
  band(530,3000,'#fff0dc');for(let i=0;i<80;i++)kreis(-700+r()*2400,560+r()*1100,4+r()*5,'#f3d6a0');
  c.beginPath();c.ellipse(560,1010,820,370,0,0,7);c.fillStyle=verlauf(0,640,0,1400,'#b51f36','#d6485a','#a01a32');c.fill();c.strokeStyle='#7c1028';c.lineWidth=12;c.stroke();for(let i=0;i<420;i++){const t=r()*6.28,q=Math.sqrt(r())*.94;kreis(560+Math.cos(t)*800*q,1010+Math.sin(t)*345*q,5,'rgba(255,190,180,.35)')}
  linie([[760,80],[790,300],[770,480],[745,610]],'#d6343a',9);poly([[728,600],[766,600],[742,646]],'#d6343a');linie([[330,640],[300,480],[320,300],[300,90]],VENE,9);poly([[282,104],[320,100],[298,56]],VENE);
  c.fillStyle='#a8202c';c.font='700 40px Alegreya Sans,sans-serif';c.fillText('O₂',800,130);c.fillStyle=VENE;c.fillText('CO₂',205,130);
 },L:[['Alveolarluft',560,60],['Surfactant-Film',470,280],['Typ-I-Zelle',900,340],['Verschmolzene Basallamina',620,410],['Endothelzelle',160,490],['Kapillarlumen',60,620],['Erythrozyt',560,900]]},

ery:{um:10,ziel:[770,470],draw(){bg('#fdf1dd');const r=rnd(6);for(let i=0;i<120;i++)kreis(-600+r()*2200,-600+r()*2200,3+r()*6,'rgba(220,170,90,.25)');
  ery(-250,-60,330,.4,.35);ery(1230,1100,340,-.5,.5);ery(150,1330,340,.2,.8);ery(1200,-250,320,.9,.3);
  const g=c.createRadialGradient(460,440,40,500,500,385);g.addColorStop(0,'#eb8d94');g.addColorStop(.32,'#dd5a69');g.addColorStop(.62,'#c8283c');g.addColorStop(.86,'#d6485a');g.addColorStop(1,'#7c1028');kreis(500,500,380,g,'#7c1028',5);
  c.save();c.beginPath();c.arc(500,500,372,0,7);c.clip();for(let i=0;i<2600;i++){const t=r()*6.28,q=250+r()*125;kreis(500+Math.cos(t)*q,500+Math.sin(t)*q,2.4,'rgba(255,200,190,.28)')}c.restore();
  c.save();c.beginPath();c.moveTo(500,500);c.restore();
 },L:[['Zellmembran',830,680],['Bikonkave Form',380,230],['Zentralblässe',470,450],['Randwulst',190,640],['Hämoglobin',770,470],['Kein Zellkern',560,570]]},

hb:{um:.0085,ziel:null,draw(){bg('#fdf0ee');const r=rnd(3);for(let i=0;i<70;i++){const x=-600+r()*2200,y=-600+r()*2200;kugel(x,y,9,'#bcd8ea')}
  const U=(x,y,col,s)=>{const q=rnd(s);blob(x,y,225,215,hell(col,.55),dunkel(col,.1),5,{seed:s,wob:.07});for(let i=0;i<8;i++){const t=i*.785+q()*.4,R=i%2?88:142,X=x+Math.cos(t)*R,Y=y+Math.sin(t)*R,a=t+1.3+q()*.6;const p=[];for(let k=-5;k<=5;k++)p.push([X+Math.cos(a)*k*13+Math.cos(a+1.57)*(k%2?15:-15),Y+Math.sin(a)*k*13+Math.sin(a+1.57)*(k%2?15:-15)]);linie(p,dunkel(col,.4),27);linie(p,col,20);linie(p,hell(col,.4),7)}};
  U(300,300,'#c8485a',2);U(700,300,'#4a78b8',5);U(300,700,'#4a78b8',7);U(700,700,'#c8485a',9);
  for(const[x,y]of[[230,230],[770,230],[230,770],[770,770]]){c.save();c.translate(x,y);c.rotate(.785);for(let i=0;i<4;i++){const t=i*1.571;poly([0,1,2,3,4].map(k=>{const a=k*1.2566+t;return[Math.cos(t)*36+Math.cos(a)*17,Math.sin(t)*36+Math.sin(a)*17]}),null,'#4a1a10',7)}c.restore();kreis(x,y,46,null,'#8a3a1c',4);kugel(x,y,17,'#f08a28');kugel(x-11,y-34,12,'#e02a2a');kugel(x+11,y-40,12,'#e02a2a')}
  c.setLineDash([18,14]);linie([[500,40],[500,960]],'rgba(42,23,64,.35)',5);c.setLineDash([]);
 },L:[['Alpha-Globinkette',360,350],['Beta-Globinkette',650,360],['Häm',276,770],['Eisenion Fe²⁺',770,230],['Protoporphyrinring',730,800],['αβ-Dimer',500,900]]},

cortex:{um:3600,ziel:[470,560],draw(){bg('#f6eef8');const r=rnd(8);
  const y0=x=>90+Math.pow(Math.max(0,Math.abs(x-470)-420)/200,2)*60;
  rect(-3000,-3000,7000,3100,'#fdf6e8');c.beginPath();for(let x=-800;x<=1800;x+=20)c.lineTo(x,y0(x));c.lineTo(1800,3000);c.lineTo(-800,3000);c.closePath();c.fillStyle='#f3e2ee';c.fill();c.strokeStyle='#b85a78';c.lineWidth=9;c.stroke();
  const S=[[0,70,.05,4],[70,160,1,6],[160,340,.6,10],[340,420,1.5,5.5],[420,580,.42,15],[580,730,.55,9]];
  c.save();c.beginPath();for(let x=-800;x<=1800;x+=20)c.lineTo(x,y0(x));c.lineTo(1800,3000);c.lineTo(-800,3000);c.clip();
  S.forEach(([a,b,d,s],i)=>{c.beginPath();for(let x=-800;x<=1800;x+=20)c.lineTo(x,y0(x)+a);for(let x=1800;x>=-800;x-=20)c.lineTo(x,y0(x)+b);c.fillStyle=['#f8ecf4','#ecd6ec','#f1dfef','#e5cbe8','#f0dcec','#ead3e6'][i];c.fill();
    const n=d*(b-a)*11/(s/6);for(let k=0;k<n;k++){const x=-700+r()*2400,y=y0(x)+a+6+r()*(b-a-12);if(i===1||i===3||i===0)kreis(x,y,s*(.7+r()*.4),HAEM);else{poly([[x-s*.8,y+s],[x+s*.8,y+s],[x,y-s*1.3]],mix(HAEM,'#8f5ab0',r()*.5));linie([[x,y-s],[x,y-s*(3+r()*5)]],'rgba(90,58,140,.45)',s*.18)}}});
  c.beginPath();for(let x=-800;x<=1800;x+=20)c.lineTo(x,y0(x)+730);c.lineTo(1800,3000);c.lineTo(-800,3000);c.fillStyle='#fbf3e0';c.fill();for(let i=0;i<240;i++){const x=-700+r()*2400;linie([[x,y0(x)+732],[x+(500-x)*.05,1100],[x+(500-x)*.2+r()*40,1800]],'rgba(205,165,90,.4)',4)}for(let i=0;i<160;i++)kreis(-700+r()*2400,850+r()*900,4,'#7a5aa0');c.restore();
  for(const X of[200,760])schlauch([[X-10,-60],[X,120],[X+14,500],[X+4,830]],13,BLUT);
 },L:[['Lamina I (Molekularschicht)',120,125],['Lamina II (äußere Körnerschicht)',820,205],['Lamina III (äußere Pyramidenschicht)',90,340],['Lamina IV (innere Körnerschicht)',850,470],['Lamina V (innere Pyramidenschicht)',130,590],['Lamina VI (multiforme Schicht)',840,745],['Marklager',400,950]]},

neuron:{um:320,ziel:[238,352],draw(){bg('#f3f0fa');const r=rnd(11),N='#7a5ab0';
  for(let k=0;k<16;k++){const x=-600+r()*2200,y=-600+r()*2200;linie([[x,y],[x+100*(r()-.5),y+200],[x+240*(r()-.5),y+460]],'rgba(120,100,170,.16)',8)}
  const D=(p,w)=>{linie(p,dunkel(N,.25),w);linie(p,N,w*.75);linie(p,hell(N,.3),w*.3);for(let i=0;i<p.length-1;i++)for(let k=0;k<7;k++){const t=k/7,x=p[i][0]+(p[i+1][0]-p[i][0])*t,y=p[i][1]+(p[i+1][1]-p[i][1])*t,s=k%2?1:-1,a=Math.atan2(p[i+1][1]-p[i][1],p[i+1][0]-p[i][0])+1.57*s,l=w*.5+13;linie([[x,y],[x+Math.cos(a)*l,y+Math.sin(a)*l]],N,3);kreis(x+Math.cos(a)*l,y+Math.sin(a)*l,5,hell(N,.15))}};
  D([[500,560],[496,360],[504,160],[498,-100],[505,-500]],36);D([[498,330],[400,250],[330,120],[300,-40]],15);D([[502,240],[610,160],[680,20]],14);D([[500,420],[380,390],[230,340],[90,350]],14);D([[500,60],[420,-60],[330,-180]],12);D([[505,-40],[600,-160],[700,-240]],12);
  D([[470,650],[330,690],[180,660],[20,720]],20);D([[180,660],[80,600],[-60,590]],11);D([[530,650],[690,700],[830,680],[1000,760]],20);D([[690,700],[790,790],[860,900]],12);D([[480,670],[380,780],[330,920]],16);
  linie([[505,660],[520,800],[512,960],[530,1300],[520,1800]],'#a87a2c',12);for(let y=850;y<1700;y+=120)linie([[516,y],[517,y+96]],'#f0d48a',26);for(let y=850;y<1700;y+=120)linie([[516,y],[517,y+96]],'#a87a2c',6);
  linie([[516,835],[640,890],[780,1010],[900,1000]],'#a87a2c',8);kugel(905,1000,15,'#d8963a');linie([[780,1010],[830,1090]],'#a87a2c',6);kugel(832,1096,13,'#d8963a');
  poly([[418,640],[582,640],[548,560],[518,470],[482,470],[452,560]],N);kurve([[400,655],[500,700],[600,655],[556,560],[522,450],[478,450],[444,560]],verlauf(420,500,600,700,hell(N,.35),N),dunkel(N,.3),5);kern(500,612,44,42,{n:9});
  for(let i=0;i<16;i++)rund(430+r()*130,560+r()*110,14,6,3,'rgba(63,143,168,.55)');
  linie([[-400,500],[-150,420],[100,440],[215,372]],'#a87a2c',10);kugel(228,360,20,'#d8963a');
 },L:[['Zellkörper (Soma)',560,650],['Zellkern',495,615],['Apikaldendrit',500,180],['Basaldendriten',800,690],['Dornfortsätze (Spines)',385,268],['Axonhügel',508,706],['Axon',517,900],['Axonkollaterale',700,935],['Synaptische Endigungen',228,362]]},

synapse:{um:1.7,ziel:[500,592],draw(){bg('#eef0fa');const r=rnd(6);
  for(let i=0;i<26;i++)blob(-700+r()*2400,-700+r()*2400,120+r()*90,100+r()*70,['#e2e4f6','#e9e2f3','#dfeaf4'][i%3],'#b9b6dc',5,{seed:i});
  kurve([[380,-700],[390,-200],[330,40],[130,180],[60,400],[190,560],[380,580],[620,580],[820,560],[950,390],[860,170],[670,40],[610,-200],[620,-700]],'#fbdcae','#b87a2a',11);
  for(const x of[440,500,560])linie([[x,-700],[x+4,-200],[x,60]],'#c79a56',6);
  mito(300,250,230,96,.5);mito(720,210,190,84,-.6);
  for(let i=0;i<64;i++){const x=300+r()*400,y=330+r()*200;kreis(x,y,17,'#fff3f3','#c24a5c',4.5);kreis(x,y,7,'#7fb84a')}
  for(let x=330;x<700;x+=62)poly([[x-15,574],[x+15,574],[x,545]],'#7a3a1a');
  for(const x of[400,560,640]){c.beginPath();c.arc(x,578,19,3.14,0);c.fillStyle='#eaf0fb';c.fill();c.strokeStyle='#c24a5c';c.lineWidth=5;c.stroke()}
  for(let i=0;i<70;i++)kreis(330+r()*350,586+r()*20,3.4,'#7fb84a');
  kurve([[240,620],[380,606],[620,606],[780,622],[830,720],[760,830],[600,890],[590,1100],[620,1700],[380,1700],[410,1100],[400,890],[250,830],[180,720]],'#cfe0f2','#3a6a9c',11);
  rund(330,614,350,34,12,'#38406a');for(let x=345;x<680;x+=28){rund(x-8,592,16,36,6,'#3f9a7c','#1f5a48',2)}
  for(let i=0;i<9;i++)linie([[360+i*36,660],[380+i*28,760],[420+i*18,900]],'rgba(58,106,156,.35)',4);er(420,960,150,3,{rau:false,d:22});
  kurve([[-700,300],[-200,380],[20,520],[110,640],[60,760],[-200,800],[-700,900]],'#d9efd8','#5a9a62',9);kurve([[1700,350],[1250,420],[1010,540],[930,650],[990,770],[1250,820],[1700,860]],'#d9efd8','#5a9a62',9);
 },L:[['Präsynaptische Endigung (Bouton)',180,330],['Mitochondrium',310,250],['Synaptische Vesikel',560,400],['Aktive Zone',455,560],['Synaptischer Spalt',735,600],['Postsynaptische Dichte',620,632],['Postsynaptische Membran',800,665],['Transmitterrezeptoren',345,606],['Astrozyt',20,650]]},

spalt:{um:.13,ziel:null,draw(){bg('#f2f7fd');const r=rnd(10);rect(-3000,-3000,7000,3250,'#fdebd0');rect(-3000,700,7000,3000,'#dbe8f5');
  bilayer(-700,1700,250,{r:10,h:38,frei:x=>Math.abs(x-500)<74||Math.abs(x-130)<34||Math.abs(x-900)<34});
  // verschmelzendes Vesikel
  for(let i=0;i<46;i++){const t=.62*3.14+i/45*(2*3.14-.24*3.14)-.0;const a=1.57+.42+i/45*(6.283-.84);for(const R of[150,206])kugel(500+Math.cos(a)*R,62+Math.sin(a)*R,10,'#e59ab4')}
  for(let i=0;i<90;i++){const t=r()*6.28,q=Math.sqrt(r())*125;kugel(500+Math.cos(t)*q,62+Math.sin(t)*q,8,'#7fb84a')}for(let i=0;i<46;i++)kugel(500+(r()-.5)*(80+i*9),240+i*8.6,8,'#7fb84a');
  for(const[x,y]of[[150,-190],[880,-230],[-300,20],[1320,-20]]){for(let i=0;i<54;i++){const a=i/54*6.283;for(const R of[140,170])kugel(x+Math.cos(a)*R,y+Math.sin(a)*R,8,'#e59ab4')}for(let i=0;i<40;i++){const t=r()*6.28,q=Math.sqrt(r())*110;kugel(x+Math.cos(t)*q,y+Math.sin(t)*q,8,'#7fb84a')}}
  for(const x of[130,900]){tm(x,250,3,62,112,'#4a8ad0');for(let i=0;i<5;i++)kugel(x+(r()-.5)*40,330-i*50,7,'#f2c12e')}
  bilayer(-700,1700,730,{r:10,h:38,col:'#8fb0d8',frei:x=>[-260,200,480,760,1240].some(q=>Math.abs(x-q)<44)});
  for(const x of[-260,200,480,760]){tm(x,730,4,84,112,'#3f9a7c');blob(x-26,610,34,48,'#5ab894','#1f5a48',4,{seed:2});blob(x+28,612,34,48,'#5ab894','#1f5a48',4,{seed:4});blob(x-24,528,30,36,'#8ad4b4','#1f5a48',4,{seed:6});blob(x+26,530,30,36,'#8ad4b4','#1f5a48',4,{seed:7});kugel(x-2,612,9,'#7fb84a')}
  tm(1240,730,4,84,112,'#c08a3a');tm(1130,250,5,100,112,'#b06a9c');
  rect(-3000,800,7000,60,'rgba(56,64,106,.25)');for(let x=-650;x<1700;x+=86)blob(x,850,38,24,'#6a74a8','#38406a',3,{seed:x+800});
 },L:[['Synaptische Vesikel',390,-40],['Präsynaptische Membran',700,250],['Kalziumkanäle',130,250],['Glutamat',540,420],['Spaltraum',330,450],['AMPA-Rezeptor',760,570],['Postsynaptische Membran',620,740],['Glutamat-Transporter',1110,250]]},

retina:{um:340,ziel:[500,760],draw(){bg('#fdf3f0');const r=rnd(14);const B=(a,b,f)=>rect(-3000,a,7000,b-a,f);
  B(-3000,60,'#eef6fc');B(60,68,'#8a5a9c');B(68,130,'#f8dcc8');for(let i=0;i<60;i++){const y=74+r()*50;linie([[-800,y],[200,y+r()*8],[900,y-r()*8],[1800,y]],'rgba(190,120,70,.35)',3)}
  B(130,205,'#f6dde6');for(let x=-690;x<1700;x+=66){const y=165+Math.sin(x)*10;blob(x,y,25,23,'#f0b6c4','#a84a70',3,{seed:x+900});kern(x,y,13,12,{n:3});linie([[x,y+20],[x+r()*10,240]],'#a84a70',4)}
  B(205,310,'#fbe8ec');for(let i=0;i<420;i++){const x=-700+r()*2400,y=210+r()*96;linie([[x,y],[x+20*(r()-.5),y+16],[x+30*(r()-.5),y+26]],'rgba(170,80,120,.35)',2)}
  B(310,420,'#efdcee');for(let j=0;j<5;j++)for(let x=-700+(j%2)*13;x<1700;x+=27)kreis(x+r()*5,324+j*21,10.5,mix(HAEM,'#a86ab8',r()*.5));
  B(420,462,'#fbe8ec');for(let i=0;i<260;i++){const x=-700+r()*2400;linie([[x,424+r()*30],[x+10,430+r()*28]],'rgba(170,80,120,.4)',3)}
  B(462,612,'#ecd8ee');for(let j=0;j<8;j++)for(let x=-700+(j%2)*10;x<1700;x+=20.5)kreis(x+r()*3,472+j*18.6,8.6,mix(HAEM,'#3f2a78',r()*.6));
  B(612,617,'#7a4a8c');B(617,840,'#fff6f0');for(let x=-700,i=0;x<1700;x+=13,i++){if(i%8===0){kurve([[x-9,617],[x+9,617],[x+10,680],[x+4,722],[x+3,770],[x-3,770],[x-4,722],[x-10,680]],'#7fc29a','#3a7a58',2)}else{rund(x-4,617,8,86,3,'#f3b8a6');rund(x-3.6,706,7.2,128,3,'#d2687e')}}
  B(836,896,'#c88a5a');for(let x=-700;x<1700;x+=58){rund(x,838,55,56,8,'#a8683c','#6a3a1e',3);kreis(x+28,874,12,HAEM);for(let i=0;i<20;i++)oval(x+6+r()*44,844+r()*22,4,2.4,r()*3,'#2f1a12');for(let i=0;i<4;i++)linie([[x+8+i*12,840],[x+8+i*12,816]],'#6a3a1e',3)}
  B(896,906,'#e8c8a0');B(906,3000,'#c4485a');for(let i=0;i<150;i++){const x=-700+r()*2400,y=930+r()*800;oval(x,y,40+r()*50,18,r()*.5,'#f0b0a8','#8c1f38',4);ery(x,y,11,0,.7)}
  for(const x of[140,870])schlauch([[x,100],[x+16,220],[x+4,330]],20,BLUT);
  poly([[-20,-90],[20,-90],[0,-40]].map(q=>[q[0]+500,q[1]+40]),'#e5a13a');linie([[500,-260],[500,-50]],'#e5a13a',14);
 },L:[['Einfallendes Licht',575,-20],['Innere Grenzmembran',860,64],['Nervenfaserschicht',110,100],['Ganglienzellschicht',700,165],['Innere plexiforme Schicht',90,260],['Innere Körnerschicht',820,365],['Äußere plexiforme Schicht',120,441],['Äußere Körnerschicht',800,540],['Äußere Grenzmembran',130,615],['Photorezeptorschicht',820,730],['Retinales Pigmentepithel',140,865]]},

photorez:{um:75,ziel:[270,170],draw(){bg('#fdf4f1');const r=rnd(5);rect(-3000,-3000,7000,2960,'#a8683c');for(let i=0;i<260;i++)oval(-700+r()*2400,-660+r()*600,13,7,r()*3,'#2f1a12');for(let x=-700;x<1700;x+=90)kurve([[x,-60],[x+22,30],[x+30,70],[x+44,24],[x+66,-60]],'#a8683c');
  const Z=(x,z)=>{const col=z?'#4f9e78':'#d2687e',w=z?74:44;
    if(z){const p=[[x-34,390],[x-20,120],[x-10,60],[x+10,60],[x+20,120],[x+34,390]];kurve(p,hell(col,.3),dunkel(col,.3),5);for(let y=80;y<385;y+=9){const q=8+(y-60)/330*24;linie([[x-q,y],[x+q,y]],dunkel(col,.1),3)}}
    else{rund(x-w/2,20,w,370,20,hell(col,.35),dunkel(col,.3),5);for(let y=36;y<382;y+=9)linie([[x-w/2+6,y],[x+w/2-6,y]],dunkel(col,.08),4)}
    linie([[x,388],[x,418]],INK,7);
    blob(x,520,w*.62,108,hell('#f0b090',.3),'#a8583c',5,{seed:4,wob:.03});for(let i=0;i<(z?9:6);i++)mito(x+(i%3-1)*w*.33,462+(i/3|0)*40,36,11,1.57);er(x-w*.32,574,w*.64,3,{d:12});
    linie([[x,620],[x,680]],hell('#f0b090',.1),20);kern(x,735,z?46:38,z?56:48,{n:8,nuk:false});linie([[x,785],[x,880]],hell('#f0b090',.1),15);
    if(z)kurve([[x-14,870],[x-52,945],[x-30,962],[x+30,962],[x+52,945],[x+14,870]],'#f3c0a8','#a8583c',5);else kugel(x,910,30,'#f3c0a8');for(let i=0;i<9;i++)kreis(x+(r()-.5)*(z?60:30),(z?935:908)+(r()-.5)*20,4,'#c24a5c')};
  linie([[-800,650],[1800,650]],'#7a4a8c',7);[-530,-430,-330,-230,-30,70,170,270,370,470,770,870,970,1170,1270,1370,1470].forEach(x=>Z(x,0));[-130,610,1070].forEach(x=>Z(x,1));
 },L:[['Stäbchen',170,300],['Zapfen',625,300],['Außensegment',280,90],['Membranscheibchen',470,210],['Verbindungscilium',370,404],['Innensegment',470,500],['Zellkörper',770,735],['Axon und Synapsenendigung',610,945]]},

aussensegment:{um:2.6,ziel:[330,455],draw(){bg('#fff3f1');const r=rnd(3);rect(-3000,-3000,7000,7000,'#fdeaf0');
  for(let i=0;i<5;i++)kurve([[-60+i*260,-700],[-20+i*260,-150],[20+i*260,10+(i%2)*50],[70+i*260,-140],[110+i*260,-700]],'#a8683c','#6a3a1e',6);
  rund(170,60,660,1700,60,'#fbd9dd','#9c3a58',14);rund(180,70,640,1690,52,null,'#e59ab4',5);
  for(let y=110;y<1700;y+=44){const o=0;rund(212,y,576,27,13,'#d2687e','#8c2a48',4);rund(226,y+9,548,8,4,'#fff0f0');for(let x=240;x<780;x+=17){kreis(x,y+3,3.4,'#7a3aa8');kreis(x+8,y+24,3.4,'#7a3aa8')}rect(494,y-3,12,20,'#fbd9dd')}
  for(const X of[-360,1100]){rund(X-140,120,640,1700,60,'#f7d3da','#b86a80',10);for(let y=170;y<1700;y+=44)rund(X-100,y,560,24,12,'#dc8c9c','#a84a64',3)}
 },L:[['Pigmentepithel-Fortsätze',290,-60],['Plasmamembran',176,300],['Membranscheibchen (Disks)',700,258],['Intradiskaler Raum',400,300],['Rhodopsin-Moleküle',630,465],['Einschnürung (Incisur)',500,550],['Lipiddoppelschicht',750,640]]},

rhodopsin:{um:.016,ziel:null,draw(){bg('#f6f0fb');const r=rnd(4);rect(-3000,-3000,7000,3400,'#fdf3e6');for(let i=0;i<90;i++)kreis(-600+r()*2200,-600+r()*2200,8,'rgba(120,160,210,.2)');
  bilayer(-700,1700,500,{r:27,h:165,frei:x=>Math.abs(x-500)<215||Math.abs(x+330)<190||Math.abs(x-1330)<190});for(const x of[90,900,-60,1060])blob(x,410,20,70,'#f2c75a','#a87a1c',4,{seed:9});
  for(const x of[-330,1330])tm(x,500,7,350,400,'#b79ad8');
  const cs=['#7a3aa8','#8f4ab8','#a45ac4','#8f4ab8','#7a3aa8','#a45ac4','#8f4ab8'];for(let i=0;i<7;i++){const X=500-180+i*60;tm(X,500+(i%2)*14,1,64,410,cs[i]);if(i<6){const u=i%2?-1:1;linie([[X,500+u*205],[X+30,500+u*(262+(i%3)*18)],[X+60,500+u*205]],'#5a2a88',13)}}
  linie([[320,300],[280,220],[330,160],[300,90]],'#5a2a88',13);linie([[680,700],[730,770],[690,850],[760,900]],'#5a2a88',13);
  for(const[x,y]of[[300,90],[330,160]])poly([0,1,2,3,4,5].map(k=>[x-34+Math.cos(k*1.047)*24,y+Math.sin(k*1.047)*24]),'#6aa86a','#2f6a3a',4);
  const Q=[[400,470],[432,452],[464,470],[496,452],[528,470],[556,500],[590,496]];Q.forEach((q,i)=>i&&linie([Q[i-1],q],'#e5721c',11));poly([0,1,2,3,4,5].map(k=>[376+Math.cos(k*1.047)*30,470+Math.sin(k*1.047)*30]),'#ffb35a','#c85a10',7);Q.forEach(q=>kugel(...q,10,'#f08a28'));
  c.strokeStyle='#e5a13a';c.lineWidth=9;c.lineJoin='round';c.beginPath();for(let i=0;i<=120;i++){const t=i/120,w=Math.sin(i*.52)*24*(1-t*.4);c.lineTo(800-t*300+w*.78,-60+t*480+w*.6)}c.stroke();poly([[480,408],[520,424],[484,456]],'#e5a13a');
 },L:[['Opsinprotein',610,600],['Retinal (Chromophor)',430,460],['Membran-Doppelschicht',150,480],['Lipide und Cholesterin',900,410],['Photon (Licht)',705,92],['Intradiskale Seite',180,180],['Zytoplasmatische Seite',250,850]]},

faszikel:{um:1100,ziel:[560,430],draw(){bg('#fbe9e2');const r=rnd(21);
  const F=(x,y,R,s)=>{blob(x,y,R,R*.9,'#f6d5c8','#b9685a',14,{seed:s,wob:.06});const st=R/6.4;for(let i=-8;i<9;i++)for(let j=-8;j<9;j++){const X=x+(i+(j&1)*.5)*st*1.02,Y=y+j*st*.88;if(Math.hypot((X-x),(Y-y)/.9)>R*.87)continue;blob(X,Y,st*.49,st*.47,mix(MUS,'#e2858a',r()*.5),'#8e2442',2.5,{seed:i*31+j+s,n:8,wob:.12});for(let k=0;k<2;k++){const t=r()*6.28;oval(X+Math.cos(t)*st*.42,Y+Math.sin(t)*st*.4,5,3,t+1.57,HAEM)}if(r()<.45)kreis(X+st*.5,Y+st*.28,4,BLUT)}};
  F(500,470,370,3);F(-260,260,330,5);F(1260,250,340,7);F(80,1150,330,9);F(930,1180,340,11);F(120,-350,310,13);F(880,-370,320,15);F(-560,900,300,17);F(1650,850,300,19);
  schlauch([[120,840],[122,850]],60,BLUT);kreis(121,846,17,'#7c1028');schlauch([[215,800],[217,806]],72,VENE);kreis(216,804,27,'#24407c');for(let i=0;i<9;i++)kreis(300+(i%3)*16,860+(i/3|0)*16,8,'#f2d274','#a8842c',2.5);
 },L:[['Muskelfaser (Muskelzelle)',420,420],['Endomysium',597,500],['Perimysium',845,560],['Kapillare zwischen den Fasern',340,560],['Zellkern am Faserrand',650,300],['Arterie',121,846],['Vene',216,804],['Nerv',316,876]]},

faser:{um:105,ziel:[430,470],draw(){bg('#fbece6');const r=rnd(8);
  for(const Y of[-520,1240])for(let i=0;i<1;i++){rect(-800,Y,2600,520,hell(MUS,.3));streifen(-800,1800,Y,520,22,'rgba(110,20,60,.35)')}
  rect(-800,120,2600,720,'#f2b0a6');rect(-800,108,2600,14,'#a83a56');rect(-800,838,2600,14,'#a83a56');
  for(let k=0;k<13;k++){const y=140+k*54;rect(-800,y,2600,42,hell(MUS,.12));for(let x=-800;x<1800;x+=22){rect(x,y,10,42,'#8e2442');rect(x+15.5,y,1.8,42,INK)}for(let x=-780+r()*50;x<1800;x+=80)mito(x,y+48,36,9,0,{n:5})}
  for(const[x,y]of[[180,130],[640,122],[-300,826],[980,828],[400,834],[1350,126]]){oval(x,y,66,20,0,'#f2b0a6');kern(x,y,54,15,{n:6,seed:x+900})}
  oval(780,850,52,14,0,'#b9a0d8',HAEM,3);
  schlauch([[-700,960],[100,930],[700,975],[1700,940]],78,'#eca8ac');for(let x=-650;x<1700;x+=120)ery(x,950+Math.sin(x*.01)*12,30,.2,.75);
  linie([[1300,-120],[1050,10],[930,70]],'#d8b04a',28);linie([[930,70],[880,96]],'#d8b04a',16);linie([[930,70],[970,100]],'#d8b04a',16);kugel(876,100,17,'#e8c46a');kugel(974,104,17,'#e8c46a');
 },L:[['Sarkolemm',300,114],['Myofibrillen',250,390],['Zellkern',640,122],['Mitochondrien',720,512],['Querstreifung',560,640],['Satellitenzelle',780,850],['Motorische Endplatte',920,96],['Kapillare',250,945]]},

myofibrille:{um:6,ziel:[466,500],draw(){bg('#fdf0ea');const r=rnd(2);
  for(const Y of[-560,-120,320,760,1200]){rect(-800,Y,2600,300,verlauf(0,Y,0,Y+300,'#e3939a','#f6c9c6','#d2747e'));
    for(let X=-867;X<1800;X+=383){rect(X+90,Y,205,300,'rgba(130,30,80,.42)');rect(X+165,Y,54,300,'rgba(255,220,220,.35)');rect(X+189,Y,5,300,'#5a2a6c');rect(X-5,Y,10,300,INK)}
    for(let y=Y+12;y<Y+300;y+=17)linie([[-800,y],[1800,y]],'rgba(110,20,60,.18)',3)}
  for(const Y of[-600,-160,280,720,1160]){for(let X=-867;X<1800;X+=383){for(const s of[90,293]){const x=X+s;for(let k=0;k<8;k++){}
      schlauch([[x,Y-46],[x+2,Y+30],[x-2,Y+90]],17,'#8a6ac8');for(const d of[-24,24])schlauch([[x+d,Y-50],[x+d*1.1,Y+30],[x+d,Y+94]],23,ER)}
    for(let k=0;k<4;k++)linie([[X+118,Y+k*24-16],[X+190,Y+k*24-4+Math.sin(k*2)*10],[X+266,Y+k*24-16]],ER,8)}}
  for(let X=-700;X<1700;X+=383)for(const Y of[260,700,1140,-180])mito(X+196,Y+40,140,46,.03);
 },L:[['Myofibrille',560,600],['Z-Scheibe',282,440],['A-Band',470,420],['T-Tubulus',372,310],['Terminale Zisterne',600,330],['Longitudinales Retikulum',860,800],['Triade',755,300],['Mitochondrium',575,740]]},

arterie:{um:5200,ziel:[470,500],draw(){bg('#fbf3e4');const r=rnd(31);for(let i=0;i<260;i++){const x=-700+r()*2400,y=-700+r()*2400;kreis(x,y,40+r()*20,'#fff0bd','#e3c678',3)}
  const R=(R,f,s,w,sd=2)=>kurve(blobP(500,500,R,R,.012,sd,22),f,s,w);R(500,'#f3cfae','#c08a62',6);for(let i=0;i<190;i++){const t=r()*6.28,q=425+r()*68;linie([[500+Math.cos(t)*q,500+Math.sin(t)*q],[500+Math.cos(t+.07)*q,500+Math.sin(t+.07)*q],[500+Math.cos(t+.15)*(q+5),500+Math.sin(t+.15)*(q+5)]],i%2?'#d9a06e':'#e8b98c',5)}
  R(412,'#d8707c','#4a3a6c',9);for(let q=296;q<408;q+=11){c.setLineDash([46,10]);kreis(500,500,q,null,q%22<11?'#c4505e':'#e4949a',8);c.setLineDash([])}for(let i=0;i<150;i++){const t=r()*6.28,q=300+r()*100;oval(500+Math.cos(t)*q,500+Math.sin(t)*q,10,3,t+1.57,HAEM)}
  c.beginPath();for(let i=0;i<=360;i++){const t=i/360*6.283,q=286+Math.sin(i*.9)*6;c.lineTo(500+Math.cos(t)*q,500+Math.sin(t)*q)}c.closePath();fs2('#f6c8c0','#33265c',8);
  kreis(500,500,268,'#b5243a','#f3a8a8',8);for(let i=0;i<84;i++){const t=i/84*6.283;oval(500+Math.cos(t)*266,500+Math.sin(t)*266,8,4,t+1.57,HAEM)}
  c.save();c.beginPath();c.arc(500,500,256,0,7);c.clip();for(let i=0;i<620;i++)ery(240+r()*520,240+r()*520,9,r()*3,.4+r()*.6);for(let i=0;i<7;i++)kreis(300+r()*400,300+r()*400,11,'#e8def5',HAEM,3);c.restore();
  for(const t of[.6,2.4,4.6])kreis(500+Math.cos(t)*462,500+Math.sin(t)*462,14,BLUT,'#7c1028',4);
  function fs2(f,s,w){c.fillStyle=f;c.fill();c.strokeStyle=s;c.lineWidth=w;c.stroke()}
 },L:[['Tunica externa (Adventitia)',955,500],['Vasa vasorum',881,761],['Tunica media',500,150],['Elastische Membran',215,470],['Endothel (Tunica intima)',318,690],['Gefäßlumen',560,390],['Erythrozyten',470,560]]}
};
