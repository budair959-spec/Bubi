// Szenen: Niere, Leber, Darm, Haut, Knochen, allgemeine Zelle und Zellkern bis DNA.
import {c,INK,EOS,HAEM,MITO,ER,GOLGI,BLUT,VENE,KNO,GALLE,rnd,mix,hell,dunkel,bg,kreis,oval,rect,rund,poly,kurve,linie,blob,blobP,schlauch,kugel,verlauf,kern,mito,er,golgi,bilayer,helix,spirale,tm,ery,reihe} from './zeichnen.js';
const ring=(x,y,R,n,s,rnd0,f='#eda3b0')=>{kreis(x,y,R,f,'#a8485c',4);kreis(x,y,R*.42,'#fff8f4','#c4707e',3);for(let i=0;i<n;i++){const t=i/n*6.283+s;kreis(x+Math.cos(t)*R*.74,y+Math.sin(t)*R*.74,R*.13,HAEM)}};
export const S2={
niere:{um:125000,ziel:[455,215],draw(){bg('#fbf0dc');const r=rnd(1);
  const N=[[420,40],[620,60],[760,170],[790,330],[700,430],[660,520],[700,610],[790,700],[770,860],[640,960],[450,970],[260,880],[170,690],[150,480],[190,270],[290,110]];
  kurve(N,'#a33a48','#6e1c30',16);c.save();kurve(N);c.clip();
  for(let i=0;i<900;i++){const t=r()*6.28,q=.6+r()*.4;kreis(470+Math.cos(t)*330*q,505+Math.sin(t)*460*q,3.2,i%2?'#c8606a':'#7c2036')}
  kurve(blobP(520,505,250,365,.03,4),'#c4606a');
  const Py=[[400,215,.55],[290,350,.25],[250,505,0],[290,660,-.25],[400,800,-.55],[560,195,1.2],[560,820,-1.2]];
  for(const[x,y,a]of Py){c.save();c.translate(x,y);c.rotate(a);kurve([[-62,-78],[-72,0],[-62,78],[40,44],[128,14],[136,0],[128,-14],[40,-44]],'#8c2440','#5e1428',5);for(let k=-6;k<=6;k++)linie([[-62,k*11],[30,k*6],[126,k*1.6]],'rgba(255,190,190,.4)',3);c.restore()}
  const bk=(p,w)=>{linie(p,'#c9973c',w+10);linie(p,'#f7dc94',w)};
  kurve([[560,420],[660,380],[1000,500],[1000,560],[660,640],[560,600],[520,510]],'#f7dc94','#c9973c',7);for(const[x,y,a]of Py){const X=x+Math.cos(a)*150,Y=y+Math.sin(a)*150;bk([[X,Y],[(X+590)/2,(Y+510)/2+10],[600,510]],38)}
  for(let i=0;i<34;i++)kreis(500+r()*170,330+r()*360,20,'#ffe9a0','#e0b95a',2.5);kurve([[560,430],[660,410],[900,500],[900,560],[660,610],[560,590],[530,510]],'#f7dc94');c.restore();
  bk([[700,520],[820,560],[860,720],[850,1000],[860,1700]],58);
  schlauch([[1700,400],[1000,420],[780,440],[620,400],[470,320]],48,BLUT);schlauch([[620,400],[560,300],[480,180]],18,BLUT);schlauch([[1700,320],[1050,335],[800,380],[650,520],[480,690]],58,VENE);
  for(const[x,y,a]of Py.slice(0,5)){linie([[x-60*Math.cos(a)-40*Math.sin(a),y-60*Math.sin(a)-70],[x-86*Math.cos(a),y-86*Math.sin(a)],[x-60*Math.cos(a),y+70]],BLUT,8)}
 },L:[['Nierenkapsel',165,420],['Nierenrinde',215,590],['Nierenpyramide',290,680],['Nierenmark',420,810],['Nierensäule',280,430],['Nierenkelche',470,505],['Nierenbecken',690,530],['Nierenarterie',850,430],['Nierenvene',960,330],['Harnleiter',855,800]]},

nephron:{um:9000,ziel:[250,215],draw(){bg('#fdf3e8');const r=rnd(2);rect(-3000,430,7000,3000,'#f7dcd4');rect(-3000,426,7000,6,'#d8a090');
  for(let i=0;i<34;i++){const x=-650+r()*2300,y=-650+r()*980;if(x>60&&x<980&&y>20)continue;ring(x,y,26,8,r(),r)}for(let i=0;i<40;i++){const x=-650+i*60;if(x>150&&x<950)continue;linie([[x,440],[x+6,1000],[x,1700]],'rgba(190,110,110,.35)',22)}
  const T=(p,w,col)=>{schlauch(p,w,col);linie(p,'rgba(255,255,255,.35)',w*.3)};
  T([[838,-60],[842,300],[836,700],[842,1100],[836,1700]],66,'#d9b25a');
  T([[340,215],[400,150],[470,110],[520,170],[450,220],[400,290],[480,330],[560,280],[610,330],[560,400],[500,430]],50,'#d97a86');
  T([[500,430],[498,600],[500,860]],40,'#d97a86');T([[500,860],[505,1010],[550,1060],[600,1010],[604,900]],20,'#8fa6d8');T([[604,900],[606,600],[604,430]],36,'#6fae9c');
  T([[604,430],[600,330],[420,330],[300,322],[330,370],[660,370],[700,270],[640,200],[700,130],[770,170],[838,210]],38,'#6fae9c');
  schlauch([[-300,330],[60,320],[170,290],[215,268]],38,BLUT);schlauch([[215,160],[150,90],[180,10],[330,0],[420,60]],26,BLUT);
  for(const s of[0,1,2,3])linie([[420+s*8,60],[660-s*20,100+s*30],[560+s*40,300],[440+s*60,480],[570-s*30,700],[430+s*70,900],[560,1080+s*8]],s%2?'rgba(200,40,60,.55)':'rgba(70,104,181,.6)',8);
  kreis(258,215,98,'#fdf6f4','#a8485c',9);for(let i=0;i<14;i++){const t=i*2.4,q=18+i*3.6;linie([[225,215],[250+Math.cos(t)*q,215+Math.sin(t)*q],[250+Math.cos(t+.9)*q*1.1,215+Math.sin(t+.9)*q*1.1]],i%2?BLUT:hell(BLUT,.25),15)}
  for(let i=0;i<7;i++)kreis(300+i*9,300+Math.abs(3-i)*3-2,6,HAEM);
 },L:[['Glomerulus',250,200],['Bowman-Kapsel',300,128],['Zuführende Arteriole',60,320],['Abführende Arteriole',158,70],['Proximaler Tubulus',520,170],['Henle-Schleife',550,1050],['Distaler Tubulus',690,170],['Macula densa',328,302],['Sammelrohr',838,620]]},

glomerulus:{um:255,ziel:[610,330],draw(){bg('#f9dcd6');const r=rnd(6);
  for(const[x,y]of[[-280,100],[-250,520],[-200,930],[180,1200],[620,1230],[1080,1150],[1300,760],[1330,320],[1200,-150],[780,-260],[330,-270],[-120,-250]]){kreis(x,y,170,'#eda3b0','#a8485c',7);kreis(x,y,76,'#fff8f4','#c4707e',5);for(let i=0;i<9;i++){const t=i*.698;kern(x+Math.cos(t)*124,y+Math.sin(t)*124,21,20,{n:4,nuk:false,seed:i+2})}}
  kreis(500,500,420,'#fffaf6','#b8566a',16);for(let i=0;i<22;i++){const t=i/22*6.283;oval(500+Math.cos(t)*412,500+Math.sin(t)*412,24,10,t+1.57,HAEM)}
  kurve([[850,390],[1150,420],[1500,400],[1500,600],[1150,590],[850,610]],'#fffaf6');linie([[850,390],[1150,420],[1500,400]],'#b8566a',16);linie([[850,610],[1150,590],[1500,600]],'#b8566a',16);
  schlauch([[-300,640],[0,610],[140,590],[260,560]],92,BLUT);schlauch([[-300,350],[0,390],[140,420],[260,450]],66,BLUT);
  const K=[];for(let i=0;i<30;i++){const t=i*2.399,q=52*Math.sqrt(i);K.push([500+Math.cos(t)*q,500+Math.sin(t)*q])}
  for(const[x,y]of K)linie([[330,505],[(x+330)/2,(y+505)/2+20],[x,y]],'#cfa8c8',22);
  K.forEach(([x,y],i)=>{blob(x,y,44,40,'#f7c9c4','#a83a56',7,{seed:i+1,wob:.15});ery(x-9,y+4,15,i,.8);if(i%3)ery(x+15,y-9,14,i,.6);if(i%2)oval(x+30,y+20,11,5,.8,HAEM)});
  K.slice(12).forEach(([x,y],i)=>{const a=Math.atan2(y-500,x-500),X=x+Math.cos(a)*48,Y=y+Math.sin(a)*48;blob(X,Y,25,18,'#8fb6d8','#3a6a9c',4,{seed:i,rot:a+1.57});kreis(X,Y,9,HAEM)});
  for(let i=0;i<9;i++)kern(400+r()*160,440+r()*130,14,11,{n:3,nuk:false,seed:i});
 },L:[['Zuführende Arteriole',60,605],['Abführende Arteriole',60,398],['Bowman-Kapsel',360,103],['Bowman-Raum',780,250],['Glomeruläre Kapillaren',620,520],['Podozyten',690,690],['Mesangialzellen',445,480],['Fenestriertes Endothel',385,690]]},

podozyt:{um:26,ziel:[500,640],draw(){bg('#eef3fa');const r=rnd(7),P='#7fa8d0';
  for(const Y of[660,-420,1560]){rect(-800,Y-260,2600,520,verlauf(0,Y-260,0,Y+260,'#d98a90','#f7cfc8','#c8707c'));for(let x=-800;x<1800;x+=27){const o=Math.sin(x*.012)*20;for(const s of[0,1]){rund(x+(s?13:0),Y-250+s*0,11,490,5,s?'#6a94c0':'#94bce0',s?'#2f5a8c':'#3a6a9c',2)}}}
  const arm=(p,w)=>{schlauch(p,w,P)};
  arm([[500,330],[260,420],[60,440],[-250,520]],62);arm([[540,350],[760,440],[980,420],[1300,520]],62);arm([[500,360],[470,520],[500,700],[470,880]],56);arm([[260,420],[230,600],[250,800]],34);arm([[760,440],[790,640],[750,850]],34);arm([[60,440],[20,640],[40,840]],30);arm([[980,420],[1010,640],[980,860]],30);
  for(const[x,y0,y1]of[[475,480,880],[238,560,800],[785,560,840],[25,600,840],[1003,600,850]])for(let y=y0;y<y1;y+=26)for(const s of[-1,1])schlauch([[x,y],[x+s*50,y+6],[x+s*92,y+(s>0?10:2)]],11,s>0?'#94bce0':'#7fa8d0');
  blob(510,280,190,130,verlauf(330,160,700,420,'#c4dcf0',P,'#4f7cac'),'#2f5a8c',7,{seed:5,wob:.07});kern(520,275,76,58,{n:12});golgi(390,250,64,4,10);mito(640,330,60,20,.5);mito(425,340,54,18,-.4);
  for(let i=0;i<8;i++)linie([[460+i*10,400],[455+i*5,560],[462+i*4,840]],'rgba(47,90,140,.4)',2);
 },L:[['Podozytenkörper',400,220],['Zellkern',525,270],['Primärfortsatz',830,440],['Fußfortsätze',560,740],['Filtrationsschlitz',690,770],['Kapillar-Endothel',150,905],['Aktinzytoskelett',478,470]]},

filter:{um:1.25,ziel:null,draw(){bg('#fffaf4');const r=rnd(4);rect(-3000,640,7000,3000,'#fde6e2');
  for(const x of[-560,-180,200,580,960,1340,1720]){kurve([[x-160,-120],[x-150,120],[x-158,250],[x-140,300],[x+100,300],[x+118,250],[x+110,120],[x+130,-120],[x,-260]],verlauf(x-150,0,x+120,0,'#6a94c0','#b4d0ea','#6a94c0'),'#2f5a8c',8);for(let i=0;i<9;i++)linie([[x-110+i*24,280],[x-100+i*22,120],[x-60+i*12,-120]],'rgba(47,90,140,.35)',4);for(let i=0;i<4;i++)linie([[x-100+i*56,296],[x-98+i*56,328]],'#d28a2c',8)}
  for(const x of[-388,-8,372,752,1132,1512]){for(let i=0;i<4;i++){linie([[x-34,262+i*8],[x-10,256+i*8],[x+14,264+i*8],[x+34,260+i*8]],i%2?'#c24a8a':'#8a2a68',5)}kugel(x-42,268,10,'#e5b13a');kugel(x+44,268,10,'#e5b13a')}
  rect(-3000,318,7000,230,verlauf(0,318,0,548,'#e6d4f0','#b49ad0','#e6d4f0'));for(let i=0;i<620;i++){const x=-700+r()*2400,y=326+r()*214,a=r()*3;linie([[x,y],[x+Math.cos(a)*26,y+Math.sin(a)*26]],'rgba(90,58,140,.28)',4)}
  for(let x=-700;x<1700;x+=150)rund(x,560,96,78,34,verlauf(0,560,0,638,'#f0a8b4','#d2687e'),'#8c2a48',6);
  for(let i=0;i<300;i++){const x=-700+r()*2400;linie([[x,640],[x+(r()-.5)*14,660],[x+(r()-.5)*24,682]],'rgba(63,143,120,.6)',3.4)}
  for(let i=0;i<14;i++){const x=-600+r()*2200,y=740+r()*800;blob(x,y,30,20,'#f0c04a','#a8781c',4,{seed:i,rot:r()*3})}ery(180,1120,330,.2,.6);
  for(const x of[-40,110,260,410,560,710,860,1010])for(let i=0;i<14;i++){const y=860-i*76+r()*30;kugel(x-25+(r()-.5)*30,y,6,i%3?'#5aa8d8':'#8fcf6a')}
  linie([[-28,860],[-30,400],[-8,120]],'#2f7fae',8);poly([[-32,130],[14,126],[-6,82]],'#2f7fae');
 },L:[['Podozyt-Fußfortsatz',560,120],['Filtrationsschlitz',372,200],['Schlitzmembran',752,272],['Nephrin',-8,272],['Glomeruläre Basalmembran',470,430],['Fenestriertes Endothel',245,600],['Fensterpore',723,600],['Endothel-Glykokalyx',640,664],['Albumin',480,800]]},

laeppchen:{um:1500,ziel:[610,560],draw(){bg('#f3cdb8');const r=rnd(13);const H=(X,Y,s)=>{const R=430,E=[0,1,2,3,4,5].map(k=>[X+Math.cos(k*1.047+.524)*R,Y+Math.sin(k*1.047+.524)*R]);
    poly(E,'#e9a68c');c.save();poly(E);c.clip();for(let a=0;a<74;a++){const t=a/74*6.283;for(let q=52;q<430;q+=21){const x=X+Math.cos(t+Math.sin(q*.03+a)*.03)*q,y=Y+Math.sin(t+Math.sin(q*.03+a)*.03)*q,g=Math.min(9.5,q*.041);if(q<130&&a%2)continue;if(q>230||a%1===0){const w=q>240?9:g;blob(x,y,10,Math.max(4,w),mix('#c8705a','#a84a58',Math.min(1,(q-50)/370)),null,0,{seed:a+q,n:7,rot:t});if(q%42<21)kreis(x,y,3.4,HAEM)}}}
    for(let a=0;a<74;a+=2){const t=(a+.5)/74*6.283;linie([[X+Math.cos(t)*48,Y+Math.sin(t)*48],[X+Math.cos(t+.03)*220,Y+Math.sin(t+.03)*220],[X+Math.cos(t)*420,Y+Math.sin(t)*420]],'rgba(255,236,230,.85)',5)}
    c.restore();poly(E,null,'#f8e6da',12);kreis(X,Y,46,'#fff6f2','#4a5a9c',9);for(let i=0;i<9;i++)ery(X-26+r()*52,Y-26+r()*52,9,i,.7);
    for(const[x,y]of E){blob(x,y,58,54,'#f8e0d2','#d8a890',4,{seed:x|0});kreis(x-14,y-8,24,'#dfe6f8',VENE,6);kreis(x+24,y+12,11,'#fbd6d6',BLUT,6);kreis(x+10,y-30,10,'#e6efcf',GALLE,6)}};
  const dx=430*1.732;for(const[x,y]of[[500-dx,500],[500+dx,500],[500-dx/2,500-645],[500+dx/2,500-645],[500-dx/2,500+645],[500+dx/2,500+645],[500-dx*1.5,-145],[500+dx*1.5,-145],[500-dx*1.5,1145],[500+dx*1.5,1145]])H(x,y);H(500,500);
 },L:[['Zentralvene',500,500],['Portalfeld',500,72],['Ast der Pfortader',113,277],['Ast der Leberarterie',896,727],['Gallengang',882,255],['Leberzellbalken',330,640],['Sinusoide',640,430],['Periportale Zone (Zone 1)',220,560],['Perizentrale Zone (Zone 3)',440,580]]},

sinusoid:{um:95,ziel:[330,200],draw(){bg('#e9b49c');const r=rnd(17);
  const HZ=(x,y,s)=>{blob(x,y,128,122,verlauf(x-100,y-100,x+100,y+100,'#f3c0a6','#d98a74'),'#a8543c',6,{seed:s,wob:.05,n:8});kern(x,y,42,42,{seed:s,n:8});for(let i=0;i<14;i++){const t=r()*6.28,q=62+r()*48;mito(x+Math.cos(t)*q,y+Math.sin(t)*q,26,10,r()*3,{n:4})}for(let i=0;i<8;i++)kreis(x+(r()-.5)*170,y+(r()-.5)*160,5,'#fff3c8')};
  for(const y of[200,-280,840,1310])for(let x=-650;x<1700;x+=245)HZ(x+(y>500?90:0),y,(x+y+2000)|0);
  for(const y of[200,-280,840,1310])for(let x=-528;x<1700;x+=245){const X=x+(y>500?90:0);kreis(X,y,13,'#d9e8a8',GALLE,6)}
  for(const Y of[520,1075+0,-40]){const h=Y===520?170:60;rect(-800,Y-h,2600,h*2,'#fbeadf');for(let x=-790;x<1800;x+=13){linie([[x,Y-h],[x,Y-h+14]],'#c4705a',4);linie([[x,Y+h],[x,Y+h-14]],'#c4705a',4)}rect(-800,Y-h+28,2600,h*2-56,'#fff7f1');for(const u of[-1,1]){c.setLineDash([26,9]);linie([[-800,Y+u*(h-26)],[1800,Y+u*(h-26)]],'#b0508c',8,'butt');c.setLineDash([])}}
  for(const[x,y]of[[150,388],[850,652],[-350,650]]){oval(x,y,74,20,0,'#dc9cc0','#8c3a70',4);kern(x,y,42,12,{n:5,nuk:false})}
  for(const[x,y,a]of[[-560,520,.3],[-300,480,1],[-60,560,.5],[330,470,1.2],[760,480,.2],[960,560,.9],[1200,500,.4],[1500,540,1.1]])ery(x,y,46,a,.8);
  blob(560,560,96,70,'#c6b4e0','#5a3a8c',6,{seed:6,wob:.32,n:13});kern(556,556,36,27,{n:6});for(let i=0;i<8;i++)kreis(500+r()*120,530+r()*60,8,'#8a5ab0');
  blob(385,674,60,15,'#f3dc8c','#a8842c',4,{seed:3});for(let i=0;i<5;i++)kugel(350+i*18,674,8,'#ffe27a');kern(410,672,14,9,{n:2,nuk:false});
 },L:[['Hepatozyt',330,140],['Gallenkanälchen',697,200],['Sinusoid',760,560],['Kupffer-Zelle',560,590],['Endothelzelle',150,388],['Fenestrationen',955,376],['Disse-Raum',470,364],['Ito-Zelle',385,674]]},

hepatozyt:{um:34,ziel:[735,650],draw(){bg('#f3d3c2');const r=rnd(22);for(const[x,y,s]of[[-420,350,3],[1420,350,5],[500,-480,7],[500,1470,9],[-400,1250,11],[1400,1250,13],[-420,-500,15],[1420,-500,17]])blob(x,y,450,430,'#efb79e','#b86a50',10,{seed:s,wob:.04,n:8});
  const Z=[[110,90],[500,60],[890,90],[950,500],[900,900],[500,945],[100,900],[50,500]];kurve(Z,'#fbe6d6','#a8543c',13);c.save();kurve(Z);c.clip();
  for(let i=0;i<150;i++){const x=640+r()*230,y=160+r()*200;blob(x,y,8,8,'#c9a0c8',null,0,{seed:i,n:7,wob:.3})}
  er(150,560,250,7,{d:25});er(160,250,170,5,{d:24,seed:9});
  for(let i=0;i<16;i++){const x=560+(i%4)*52,y=760+(i/4|0)*36;linie([[x,y],[x+20,y+20],[x+46,y+4],[x+60,y+24]],hell(ER,.15),13);linie([[x,y],[x+20,y+20],[x+46,y+4],[x+60,y+24]],hell(ER,.65),6)}
  golgi(760,440,140,5,17,.3);
  for(const[x,y,l,h,a]of[[735,650,150,56,.3],[180,480,110,42,.5],[300,850,130,46,-.2],[420,190,120,44,.2],[610,230,100,40,-.6],[860,770,110,42,1.2],[250,170,100,38,-.4],[440,800,110,42,.6],[150,780,100,40,1.1],[850,560,90,36,-.7]])mito(x,y,l,h,a);
  for(const[x,y]of[[600,690],[330,770],[830,280],[510,130]]){kreis(x,y,28,'#e6b8d8','#8a3a78',5);for(let i=0;i<6;i++)kreis(x-12+r()*24,y-12+r()*24,4,'#8a3a78')}for(const[x,y]of[[640,640],[210,690],[560,860],[880,400]]){kreis(x,y,22,'#cfe0a8','#6a8a3c',5);rect(x-8,y-6,16,12,'#6a8a3c')}
  c.restore();kern(480,480,150,146,{n:26});c.setLineDash([12,14]);kreis(480,480,150,null,'#fff',4);c.setLineDash([]);
  oval(930,250,30,52,0,'#dcebb0',GALLE,9);for(let i=0;i<9;i++)linie([[904,212+i*9],[918,214+i*9]],GALLE,4);for(let x=120;x<880;x+=17)linie([[x,928+Math.sin(x*.0041)*20],[x,962]],'#a8543c',7);
 },L:[['Zellkern',420,420],['Nukleolus',510,462],['Raues Endoplasmatisches Retikulum',250,640],['Glattes Endoplasmatisches Retikulum',650,830],['Golgi-Apparat',760,470],['Mitochondrien',735,650],['Lysosomen',330,770],['Peroxisomen',880,400],['Glykogenspeicher',740,250],['Gallenkanälchen',930,250]]},

mito:{um:2.1,ziel:null,draw(){bg('#fdf0e2');const r=rnd(3);for(let i=0;i<150;i++)kreis(-700+r()*2400,-700+r()*2400,5+r()*5,'rgba(200,140,80,.25)');er(-600,1010,2200,5,{d:52,seed:4});er(-600,-260,2200,3,{d:52,seed:6});
  c.save();c.translate(500,500);c.rotate(-.12);rund(-520,-255,1040,510,255,'#f0a868','#9c4a1c',15);rund(-492,-227,984,454,227,'#ffe3b8','#b85a24',12);
  for(let i=0;i<11;i++){const x=-400+i*80,u=i%2?1:-1,H=Math.sqrt(1-Math.pow(x/520,2))*222,l=H*1.45;const p=[[x-20,u*H*1.02],[x-17,u*(H-l*.6)],[x-12,u*(H-l)],[x+12,u*(H-l)],[x+17,u*(H-l*.6)],[x+20,u*H*1.02]];kurve(p,'#f0a868','#b85a24',10,false);linie([[x,u*H*1.03],[x,u*(H-l*.9)]],'#f0a868',20);
    for(let k=1;k<7;k++)for(const s of[-1,1]){const y=u*(H-k*l/7.4);linie([[x+s*18,y],[x+s*28,y]],'#3a6a9c',4);kreis(x+s*33,y,7,'#4a8ad0','#274a7c',1.5)}
    for(let k=1;k<4;k++)kreis(x-15,u*(H-k*l/4.4+14),6,'#b04a8a')}
  linie([[-330,20],[-300,50],[-260,10],[-290,-20],[-330,20]],'#5a3a8c',7);linie([[210,40],[250,70],[280,30],[240,0],[210,40]],'#5a3a8c',7);for(let i=0;i<44;i++){const x=-420+r()*840,y=-130+r()*260;kreis(x,y,6,'#7a3a2a')}
  c.restore();
 },L:[['Äußere Membran',500,245],['Intermembranraum',170,745],['Innere Membran',745,700],['Cristae',540,480],['Matrix',620,610],['Nukleoid',205,530],['Mitochondriale Ribosomen',330,470],['ATP-Synthase',392,430]]},

zotten:{um:1500,ziel:[352,240],draw(){bg('#fdf5ee');const r=rnd(19);rect(-3000,700,7000,150,'#f6d3ca');rect(-3000,850,7000,34,'#c9606c');rect(-3000,884,7000,130,'#fbe6da');rect(-3000,1014,7000,140,'#d47a80');rect(-3000,1154,7000,180,'#c8606c');rect(-3000,1334,7000,2000,'#fdf0dc');for(let i=0;i<90;i++){linie([[-700+i*27,1020],[-690+i*27,1148]],'#b04a58',3);oval(-690+i*27,1240,11,6,0,HAEM)}
  for(let i=0;i<14;i++){const x=-650+i*170;kreis(x,945,26,'#fbd0d0',i%2?BLUT:VENE,7)}
  const V=(x,h,w,s)=>{const T=700-h,p=[[x-w-14,740],[x-w,600],[x-w,T+70],[x-w*.6,T],[x+w*.6,T],[x+w,T+70],[x+w,600],[x+w+14,740]];kurve(p,'#f2a9a4','#a8485c',6,false);
    kurve([[x-w+26,740],[x-w+26,T+90],[x-w*.4,T+30],[x+w*.4,T+30],[x+w-26,T+90],[x+w-26,740]],'#fbe0d6','#d88a8c',4,false);
    const n=Math.round((620-T)/15);for(let i=0;i<n;i++)for(const u of[-1,1]){const y=T+76+i*15;linie([[x+u*(w-1),y+7],[x+u*(w-25),y+7]],'#c4606c',2);oval(x+u*(w-18),y,5.5,3.6,0,HAEM);if((i+s)%6===2)oval(x+u*(w-10),y,10,7,0,'#d6e8f8','#4a8ab0',2.5)}
    for(let i=0;i<9;i++){const t=3.14+i/8*3.14;oval(x+Math.cos(t)*(w-18),T+72+Math.sin(t)*48,4,5,0,HAEM)}
    linie([[x,740],[x,T+96]],'#b0964a',26);linie([[x,740],[x,T+96]],'#fff3c8',17);linie([[x-34,740],[x-36,T+110],[x-10,T+58],[x+30,T+60],[x+36,T+120],[x+34,740]],BLUT,7);for(let y=T+130;y<720;y+=44){linie([[x-35,y],[x,y+14],[x+35,y+2]],y%88<44?BLUT:VENE,4)}
    for(let i=0;i<16;i++)kreis(x+(r()-.5)*(w*1.1),T+110+r()*(560-T),3.6,'#8a6ab8')};
  for(let i=-5;i<10;i++){const x=150+i*203;V(x,470+((i*37%5)+5)%5*22,72,i+9);const k=x+101;linie([[k,690],[k-4,790],[k+2,832]],'#a8485c',50);linie([[k,690],[k-4,790],[k+2,832]],'#f2a9a4',42);linie([[k,680],[k-4,790],[k+1,820]],'#fff8f2',13);for(let y=712;y<836;y+=13)for(const u of[-1,1])kreis(k-2+u*15,y,4.4,y>795?'#c23a4a':HAEM)}
 },L:[['Zottenepithel',485,300],['Zentrales Lymphgefäß',353,480],['Kapillarnetz',590,560],['Lamina propria',520,640],['Becherzellen',820,480],['Enterozyten',280,350],['Krypten',455,770],['Muscularis mucosae',640,866]]},

enterozyt:{um:32,ziel:[500,92],draw(){bg('#fdeee6');const r=rnd(23);
  const Z=(x)=>{rund(x-170,120,340,800,26,'#fbd2c4','#a8485c',9);for(let i=0;i<34;i++)rund(x-162+i*9.6,64,7,60,3.5,'#e59a94','#a8485c',1.6);rect(x-164,122,328,18,'rgba(140,40,80,.35)')};
  for(const x of[-560,-190,870+0,1240,1610]){if(x===870)continue;}for(const x of[-540,-185,170,500+0,830,1185,1540]){Z(x)}
  for(const x of[-540,-185,170,830,1185,1540]){kern(x,690,84,112,{n:12,seed:x+700});for(let i=0;i<7;i++)mito(x-100+(i%4)*64,220+(i/4|0)*76,70,24,1.4+r()*.3);er(x-120,360,230,4,{d:20});golgi(x+20,500,110,4,13)}
  kern(500,690,92,118,{n:15});golgi(505,480,150,5,16);er(360,560,110,5,{d:19});er(540,790,120,4,{d:19});for(const[x,y,a]of[[400,230,1.5],[470,260,1.4],[560,220,1.7],[620,280,1.5],[400,380,1.3],[610,410,1.6],[390,830,.3],[620,650,1.4]])mito(x,y,82,28,a);
  for(let i=0;i<14;i++)linie([[350+i*22,142],[360+i*20,190]],'rgba(140,40,80,.35)',3);
  for(const x of[335,665]){rund(x-13,140,26,44,6,'#3a6a9c');for(const y of[230,420,610])rund(x-16,y,32,26,7,'#d28a2c','#7a4a10',3);}
  rect(-3000,922,7000,16,'#8d6fb0');rect(-3000,938,7000,3000,'#fdf3e6');for(const x of[40,560,1100,-420]){oval(x,1030,130,46,0,'#fbd6d6',BLUT,8);ery(x-40,1030,30,.2,.7);ery(x+46,1034,30,1,.7)}
  c.strokeStyle='rgba(111,154,60,.65)';c.lineWidth=2;c.beginPath();for(let i=0;i<360;i++){const x=-700+r()*2400;c.moveTo(x,64);c.lineTo(x+(r()-.5)*14,42)}c.stroke();for(let i=0;i<26;i++)kugel(-600+r()*2200,-500+r()*500,9,r()<.5?'#f0b43a':'#5aa8d8');
 },L:[['Glykokalyx',250,50],['Bürstensaum',560,92],['Tight Junctions',335,160],['Desmosomen',665,430],['Mitochondrien',470,262],['Golgi-Apparat',510,500],['Raues Endoplasmatisches Retikulum',410,610],['Zellkern',470,720],['Laterale Zellmembran',670,840],['Basallamina',230,930]]},

mikrovilli:{um:1.7,ziel:[438,420],draw(){bg('#fdf6ee');const r=rnd(25);rect(-3000,720,7000,3000,'#fbd2c4');
  for(let i=0;i<460;i++){const x=-700+r()*2400;linie([[x,760+r()*70],[x+60*(r()-.5),775+r()*70],[x+110*(r()-.5),770+r()*70]],'rgba(140,40,80,.4)',4)}
  for(let i=0;i<9;i++)mito(-560+i*270,1040+(i%2)*90,190,76,.2+i);
  for(let x=-692;x<1700;x+=82){c.beginPath();c.moveTo(x-29,730);c.lineTo(x-29,170);c.arc(x,170,29,3.1416,0);c.lineTo(x+29,730);c.fillStyle=verlauf(x-29,0,x+29,0,'#e8a49a','#fde3da','#e8a49a');c.fill();c.strokeStyle='#a8485c';c.lineWidth=7;c.stroke();
    for(let k=-2;k<=2;k++)linie([[x+k*8,160],[x+k*8,820]],'#3b8fc0',3.6);for(let y=190;y<740;y+=36){linie([[x-17,y],[x+17,y]],y%72<36?'#d28a2c':'#7a3aa8',4);linie([[x+17,y+16],[x+27,y+20]],'#c4588a',4);linie([[x-17,y+16],[x-27,y+20]],'#c4588a',4)}rund(x-20,146,40,16,8,'#38406a');
    for(let i=0;i<24;i++){const t=3.1416+i/23*3.1416,X=x+Math.cos(t)*32,Y=170+Math.sin(t)*32;linie([[X,Y],[X+Math.cos(t+.3)*30,Y+Math.sin(t+.3)*30]],GALLE,2.6)}
    for(let y=230;y<700;y+=94){kugel(x+36,y,8,'#e5b13a')}linie([[x+29,730],[x+41,742],[x+53,730]],'#a8485c',7)}
 },L:[['Glykokalyx',250,115],['Mikrovillus',540,190],['Aktinfilament-Bündel',620,480],['Villin',372,336],['Fimbrin',782,300],['Myosin I',480,570],['Disaccharidasen',654,418],['Apikale Zellmembran',343,640],['Terminalnetz',560,800]]},

sglt:{um:.018,ziel:null,draw(){bg('#eef6fb');const r=rnd(27);rect(-3000,500,7000,3000,'#fdeadf');
  bilayer(-700,1700,500,{r:25,h:150,frei:x=>Math.abs(x-500)<245});
  c.save();for(let i=0;i<7;i++){tm(305+i*30,505+(i%2)*22,1,50,390,mix('#3f9a7c','#2f6f8c',i/7))}for(let i=0;i<7;i++)tm(695-i*30,505+(i%2)*22,1,50,390,mix('#5ab894','#3f8fa8',i/7));c.restore();
  kurve([[455,260],[545,260],[540,400],[575,500],[560,590],[440,590],[425,500],[460,400]],'#eef6fb','#1f5a48',6);
  const G=(x,y,s=30)=>{poly([0,1,2,3,4,5].map(k=>[x+Math.cos(k*1.047)*s,y+Math.sin(k*1.047)*s*.8]),'#f6c84a','#a8781c',5);kreis(x+s*.5,y-s*.7,s*.24,'#d2453f');for(const k of[0,2,3,4])kreis(x+Math.cos(k*1.047)*s*1.35,y+Math.sin(k*1.047)*s*1.2,s*.2,'#d2453f')};
  const Na=(x,y)=>{kugel(x,y,22,'#8a5ac4');c.fillStyle='#fff';c.font='700 20px Alegreya Sans,sans-serif';c.textAlign='center';c.fillText('Na⁺',x,y+7);c.textAlign='left'};
  G(500,500,34);Na(462,548);Na(540,548);for(let i=0;i<11;i++){const x=-500+r()*2000,y=-500+r()*720;if(i%3)Na(x,y);else G(x,y)}Na(410,170);Na(590,130);G(500,90);G(420,860);Na(610,900);Na(560,800);G(-200,920);G(1200,1000);
  linie([[300,300],[270,220],[300,160]],'#1f5a48',9);for(const[x,y]of[[300,150],[270,110],[330,108],[300,68]])poly([0,1,2,3,4,5].map(k=>[x+Math.cos(k*1.047)*21,y+Math.sin(k*1.047)*21]),'#6aa86a','#2f6a3a',4);
  linie([[690,710],[740,770],[700,830]],'#1f5a48',9);kugel(745,775,17,'#e5721c');kugel(700,834,17,'#e5721c');
  linie([[880,230],[880,760]],'#c8283c',12);poly([[852,750],[908,750],[880,806]],'#c8283c');c.fillStyle='#c8283c';c.font='700 28px Alegreya Sans,sans-serif';c.fillText('Na⁺-Gefälle',812,212);
 },L:[['Extrazellulärraum',120,230],['Glykosylierungsstelle',300,110],['Natriumion',590,130],['Glukosemolekül',500,90],['SGLT1',650,420],['Glukose-Bindungsstelle',500,500],['Lipiddoppelschicht',130,500],['Transmembranhelices',335,600],['Phosphorylierungsstellen',745,775]]},

haut:{um:4200,ziel:[330,150],draw(){bg('#fff6ee');const r=rnd(33);
  const o=x=>140+Math.sin(x*.021)*7,p=x=>206+Math.sin(x*.075)*17;c.beginPath();for(let x=-800;x<=1800;x+=8)c.lineTo(x,o(x));c.lineTo(1800,640);c.lineTo(-800,640);c.fillStyle='#f8d0c0';c.fill();
  for(let i=0;i<620;i++){const x=-700+r()*2400,y=235+r()*390;linie([[x,y],[x+30,y+(r()-.5)*26],[x+70+r()*50,y+(r()-.5)*40]],i%3?'rgba(220,120,120,.42)':'rgba(255,240,230,.7)',6)}
  rect(-3000,620,7000,3000,'#f6d9a0');for(let j=0;j<18;j++)for(let i=0;i<34;i++)blob(-720+i*74+(j%2)*37,664+j*58,39,34,'#ffeeb4','#dcae58',4,{seed:i*50+j,n:8,wob:.09});for(let x=-600;x<1700;x+=420)linie([[x,620],[x+50,800],[x-20,1100],[x+30,1700]],'#f3c4b0',20);
  c.beginPath();for(let x=-800;x<=1800;x+=8)c.lineTo(x,o(x)+18);for(let x=1800;x>=-800;x-=8)c.lineTo(x,p(x));c.fillStyle='#c98ab4';c.fill();for(let i=0;i<2300;i++){const x=-700+r()*2400,y=o(x)+22+r()*(p(x)-o(x)-26);kreis(x,y,2.4,HAEM)}for(let x=-800;x<1800;x+=6)kreis(x,p(x)-4,3,'#3f2a78');
  c.beginPath();for(let x=-800;x<=1800;x+=8)c.lineTo(x,o(x));for(let x=1800;x>=-800;x-=8)c.lineTo(x,o(x)+20);c.fillStyle='#e8a878';c.fill();for(let k=0;k<4;k++)linie(Array.from({length:66},(_,i)=>[-800+i*40,o(-800+i*40)+3+k*5]),'#b8703c',1.6);
  const Ha=(X)=>{linie([[X-60,-300],[X-24,60],[X+30,420],[X+58,700]],'#b86a90',62);linie([[X-24,60],[X+30,420],[X+58,700]],'#f3c8d0',42);blob(X+62,730,56,62,'#b86a90','#7a3a6a',5,{seed:3});blob(X+66,752,20,26,'#f8b0b0',BLUT,4,{seed:4});linie([[X-110,-330],[X-24,60],[X+30,420],[X+58,700]],'#5a3420',19);
    for(let i=0;i<9;i++)kreis(X+74+(i%3)*30,300+(i/3|0)*32,24,'#fff0a8','#c8983c',4);linie([[X+72,300],[X+32,262]],'#f8dc7a',18);linie([[X-20,300],[X-90,450],[X-60,560],[X+20,560]].slice(0,1).concat([[X-110,330],[X-60,480],[X+22,560]]),'#c4505c',20)};Ha(600);Ha(-420);Ha(1420);
  for(const X of[180,1000,-160]){linie([[X,120],[X+8,200],[X-8,300],[X+8,420],[X,540]],'#7aa8c8',14);linie([[X,120],[X+8,200],[X-8,300],[X+8,420],[X,540]],'#dcecf6',6);for(let i=0;i<16;i++){const t=i*2.2,q=14+i*2.6;kreis(X+Math.cos(t)*q,592+Math.sin(t)*q*.8,14,'#dcecf6','#4a86ac',5)}}
  schlauch([[-700,560],[0,540],[420,570],[900,540],[1700,570]],25,BLUT);schlauch([[-700,600],[0,585],[420,612],[900,585],[1700,612]],29,VENE);for(let x=-640;x<1700;x+=84){linie([[x,550],[x+4,380],[x,p(x)+34]],BLUT,5);linie([[x+16,590],[x+16,390],[x+10,p(x)+34]],VENE,5);linie([[x,p(x)+36],[x+4,p(x)+20],[x+10,p(x)+36]],BLUT,5)}
  schlauch([[420,1500],[400,900],[440,650],[380,400],[400,250]],15,'#e8c84a');oval(400,240,15,24,0,'#fff3b8','#a8842c',5);for(let q=52;q>8;q-=11)oval(900,800,q,q*.78,0,null,'#a8842c',4);linie([[900,850],[860,1000],[880,1500]],'#e8c84a',12);
 },L:[['Hornschicht',820,146],['Epidermis (Oberhaut)',330,184],['Dermis (Lederhaut)',480,440],['Subkutis (Unterhaut)',260,860],['Haarfollikel',655,560],['Talgdrüse',705,335],['Schweißdrüse',180,592],['Blutgefäße',940,550],['Meissner-Tastkörperchen',400,240],['Vater-Pacini-Körperchen',900,800]]},

epidermis:{um:130,ziel:[545,470],draw(){bg('#fff8f2');const r=rnd(35);
  const bm=x=>815+Math.sin(x*.0095)*70;rect(-3000,680,7000,3000,'#fbdcd2');for(let i=0;i<260;i++){const x=-700+r()*2400,y=bm(x)+30+r()*800;linie([[x,y],[x+50,y+20*(r()-.5)],[x+110,y+30*(r()-.5)]],'rgba(220,120,120,.4)',8)}
  c.beginPath();for(let x=-800;x<=1800;x+=20)c.lineTo(x,bm(x));c.lineTo(1800,60);c.lineTo(-800,60);c.closePath();c.fillStyle='#f0b8c4';c.fill();
  for(let k=0;k<9;k++){const y=62+k*17;for(let x=-760+(k%2)*80;x<1800;x+=165)kurve([[x,y+6],[x+40,y-5],[x+120,y-5],[x+162,y+6],[x+120,y+13],[x+40,y+13]],k%2?'#f0bd92':'#e6a878','#b8743c',2.5)}for(const[x,y]of[[200,30],[760,14],[1300,24],[-300,20]])kurve([[x-70,y+10],[x,y-14],[x+80,y+2],[x+10,y+16]],'#e6a878','#b8743c',3);
  for(let k=0;k<2;k++)for(let x=-740+k*60;x<1800;x+=122){const y=240+k*46;kurve([[x-60,y],[x-20,y-23],[x+24,y-23],[x+60,y],[x+24,y+22],[x-20,y+22]],'#d998b8','#8c3a78',3);oval(x,y,20,9,0,HAEM);for(let i=0;i<16;i++)kreis(x-42+r()*84,y-13+r()*26,3.6,'#3f1a58')}
  for(let k=0;k<5;k++)for(let x=-740+(k%2)*48;x<1800;x+=97){const y=345+k*80;blob(x,y,45,35+k*1.2,'#f6cbd6','#a84a80',4,{seed:x+k*99+900,n:8,wob:.08});kern(x,y,17,15,{seed:k+4,n:4})}
  for(let x=-800;x<1800;x+=52){const y=bm(x)-50;c.save();c.translate(x,y);c.rotate(Math.atan(Math.cos(x*.0095)*.66));rund(-24,-47,48,96,16,'#d88ab0','#7a2a68',4);kern(0,4,16,27,{n:5,nuk:false,seed:x+900});c.restore()}
  c.beginPath();for(let x=-800;x<=1800;x+=20)c.lineTo(x,bm(x)+3);c.strokeStyle='#5a3a8c';c.lineWidth=9;c.stroke();
  const Me=(x)=>{const y=bm(x)-34;for(const[a,l]of[[-2.4,120],[-1.9,170],[-1.2,175],[-.7,120]])linie([[x,y],[x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5+8],[x+Math.cos(a)*l,y+Math.sin(a)*l]],'#6a4a2c',10);blob(x,y,38,32,'#b8906a','#4a2c14',4,{seed:2});kern(x,y,16,14,{n:3});for(let i=0;i<14;i++){const t=-2.6+r()*2.1,q=40+r()*110;oval(x+Math.cos(t)*q,y+Math.sin(t)*q,6,3.6,t,'#2f1a0c')}};Me(190);Me(1180);Me(-420);
  const La=(x,y)=>{for(let i=0;i<7;i++){const t=i*.9;linie([[x,y],[x+Math.cos(t)*48,y+Math.sin(t)*40+8],[x+Math.cos(t+.15)*105,y+Math.sin(t+.15)*82]],'#4f8a94',9)}blob(x,y,32,28,'#a8d4d8','#2f6a74',4,{seed:5});kern(x,y,16,13,{n:4,nuk:false})};La(800,480);La(-150,520);
  const y=bm(660)-30;oval(660,y,40,30,0,'#f3e0a0','#8a6a1c',5);kern(660,y,18,14,{n:4});linie([[660,y+40],[670,y+140],[640,1500]],'#e0b83a',13);oval(660,y+42,34,9,0,'#e0b83a');
  schlauch([[330,1500],[320,1000],[380,905],[440,1000],[450,1500]],46,'#e88a90');
 },L:[['Hornschicht',620,130],['Körnerschicht',330,264],['Stachelzellschicht',120,440],['Basalschicht',420,770],['Keratinozyten',545,505],['Langerhans-Zellen',800,480],['Melanozyten',190,845],['Merkel-Zellen',660,780],['Basalmembran',890,860]]},

keratinozyt:{um:17,ziel:[480,500],draw(){bg('#fbe3e8');const r=rnd(37);const Zf=(x,y,s,m)=>{const p=blobP(x,y,m,m*.95,.05,s,10);kurve(p,'#fdeef2','#a84a80',10);return p};
  for(const[x,y,s]of[[-420,220,2],[1420,240,4],[60,-470,6],[960,-460,8],[40,1450,10],[980,1450,12],[-430,1080,14],[1430,1090,16]]){Zf(x,y,s,470);kern(x,y,170,160,{seed:s})}
  const p=Zf(500,500,3,445);c.save();kurve(p);c.clip();for(let i=0;i<30;i++){const t=i/30*6.283;const q=[[500+Math.cos(t)*440,500+Math.sin(t)*425],[500+Math.cos(t+.25)*330,500+Math.sin(t+.25)*320],[490+Math.cos(t+.6)*230,500+Math.sin(t+.6)*225],[490+Math.cos(t+1.3)*216,500+Math.sin(t+1.3)*212],[500+Math.cos(t+1.8)*420,500+Math.sin(t+1.8)*410]];linie(q,'#4f8a5c',7);linie(q,'#9ccf9c',3)}c.restore();
  kern(480,500,182,174,{n:28,seed:6});c.setLineDash([14,18]);kreis(480,500,181,null,'#fff',5);c.setLineDash([]);
  for(const[x,y,a]of[[230,360,.8],[300,720,-.6],[760,680,.7],[720,280,-.5],[560,790,.2],[180,560,1.4]])mito(x,y,96,36,a);golgi(745,480,120,5,15,1.2);er(330,240,190,4,{d:22});
  for(const[x,y]of[[610,240],[250,470],[640,740],[400,800],[800,600],[380,190]])blob(x,y,17,15,'#3f1a58',null,0,{seed:x,wob:.25});
  for(let i=0;i<14;i++){const t=i/14*6.283+.1,x=500+Math.cos(t)*446,y=500+Math.sin(t)*430;c.save();c.translate(x,y);c.rotate(t);for(const u of[-1,1])rund(u*17-8,-30,16,60,6,'#d28a2c','#7a4a10',3);for(let k=-2;k<3;k++)linie([[-10,k*11],[10,k*11]],'#7a4a10',3);c.restore()}
 },L:[['Zellmembran',700,108],['Desmosomen',870,725],['Keratinfilamente',300,820],['Zellkern',400,430],['Keratohyalin-Granula',640,740],['Mitochondrien',230,360],['Golgi-Apparat',740,480],['Raues endoplasmatisches Retikulum',420,275]]},

zelle:{um:24,ziel:[430,470],draw(){bg('#eef3f8');const r=rnd(41);for(let i=0;i<180;i++)kreis(-700+r()*2400,-700+r()*2400,4+r()*6,'rgba(120,150,190,.16)');
  const p=blobP(500,500,470,450,.05,7,12);kurve(p,'#fdeef0','#c4607a',18);kurve(p,null,'#f8c4d0',6);c.save();kurve(p);c.clip();for(let i=0;i<26;i++){const a=r()*6.28,b=a+1.4+r()*2;linie([[500+Math.cos(a)*460,500+Math.sin(a)*440],[500+(r()-.5)*400,500+(r()-.5)*400],[500+Math.cos(b)*460,500+Math.sin(b)*440]],i%2?'rgba(63,154,124,.35)':'rgba(210,138,44,.3)',5)}c.restore();
  er(560,560,250,6,{d:26});er(110,640,230,5,{d:26,seed:7});kern(430,470,190,180,{n:26});c.setLineDash([14,16]);kreis(430,470,188,null,'#fff',5);c.setLineDash([]);
  golgi(740,350,190,5,22,.35);for(const[x,y,a,l]of[[300,180,.3,130],[620,820,-.2,140],[160,440,1.3,120],[840,640,.9,120],[560,180,-.5,110],[340,840,.4,130],[850,500,1.4,96]])mito(x,y,l,48,a);
  for(const[x,y]of[[700,750],[230,310],[470,880],[690,190]]){kreis(x,y,30,'#e6b8d8','#8a3a78',5);for(let i=0;i<7;i++)kreis(x-14+r()*28,y-14+r()*28,4.5,'#8a3a78')}
  for(const a of[0,1.57]){c.save();c.translate(660+a*30,250+a*18-20);c.rotate(a+.4);rund(-32,-13,64,26,4,'#8fb0d8','#2f4a7c',3);for(let k=-3;k<4;k++)linie([[-32,k*4],[32,k*4]],'#2f4a7c',1.5);c.restore()}
  for(let i=0;i<150;i++){const t=r()*6.28,q=210+r()*210;kreis(480+Math.cos(t)*q,500+Math.sin(t)*q,3.4,INK)}
 },L:[['Zellmembran',500,955],['Zellkern',360,400],['Nukleolus',468,448],['Raues endoplasmatisches Retikulum',690,630],['Golgi-Apparat',750,390],['Mitochondrien',620,820],['Lysosomen',230,310],['Zentriolen',665,232],['Zytoskelett',880,790],['Ribosomen',290,700]]},

kern:{um:8.5,ziel:[285,400],draw(){bg('#fbe6ea');const r=rnd(43);er(-650,930,2300,6,{d:46,seed:3});er(-650,-240,2300,4,{d:46,seed:8});
  kreis(500,500,425,'#c9b4e4','#5a3a8c',12);kreis(500,500,398,'#efe6f8','#7a5ab0',10);c.save();c.beginPath();c.arc(500,500,392,0,7);c.clip();
  for(let i=0;i<54;i++){let x=500+(r()-.5)*760,y=500+(r()-.5)*760;const q=[[x,y]];for(let k=0;k<9;k++){x+=(r()-.5)*150;y+=(r()-.5)*150;q.push([x,y])}linie(q,['#8a6ac0','#a888d0','#7a9ad0','#c088b8'][i%4],7)}
  for(let i=0;i<34;i++){const t=i/34*6.283;blob(500+Math.cos(t)*366,500+Math.sin(t)*366,46,34,'#4b2e83',null,0,{seed:i,wob:.3,rot:t+1.57})}for(const[x,y]of[[300,650],[700,330],[380,240]])blob(x,y,58,44,'#4b2e83',null,0,{seed:x,wob:.35});c.restore();
  blob(590,570,112,100,'#3a1c62','#2a1740',5,{seed:4,wob:.08});for(let i=0;i<60;i++)kreis(520+r()*140,505+r()*130,5,i%2?'#8a5ac4':'#c49ae0');
  for(let i=0;i<22;i++){const t=i/22*6.283+.07;c.save();c.translate(500+Math.cos(t)*411,500+Math.sin(t)*411);c.rotate(t);rect(-20,-15,40,30,'#fbe6ea');for(const u of[-1,1]){kugel(-15,u*16,9,'#e5a13a');kugel(15,u*16,9,'#e5a13a')}rect(-3,-15,6,30,'#a8741c');c.restore()}
 },L:[['Kernhülle',790,205],['Kernporen',897,389],['Nukleolus (Kernkörperchen)',590,570],['Heterochromatin',700,330],['Euchromatin',285,430],['Kernplasma',450,760],['Raues endoplasmatisches Retikulum',300,1030]]},

chromatin:{um:.062,ziel:[497,300],draw(){bg('#f0ecf9');const r=rnd(45);const cs=['#d2584a','#e5b13a','#3b8fc0','#5aa86a'];
  const K=(x,y,s,rot)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);const D=(yy,vorn)=>{for(let a=0;a<30;a++){const t=(vorn?0:3.1416)+a/29*3.1416,X=Math.cos(t)*118,Y=yy+Math.sin(t)*34;kugel(X,Y,12,a%2?'#6a74c0':'#4a5aa8')}};
    D(-34,false);D(38,false);[[-48,-36,0],[46,-40,1],[-46,38,2],[48,36,3],[0,-52,2],[2,50,1],[-4,-4,0],[6,8,3]].forEach(([a,b,k])=>blob(a,b,52,42,verlauf(a-40,b-40,a+40,b+40,hell(cs[k],.45),cs[k]),dunkel(cs[k],.3),3,{seed:k+3,wob:.08}));D(-34,true);D(38,true);
    for(const[a,b,k]of[[-60,-70,0],[70,-74,1],[-74,76,2],[66,80,3]])linie([[a,b],[a*1.5,b*1.5],[a*1.6+20,b*1.9]],cs[k],7);blob(-128,4,26,30,'#b06a9c','#6a2a58',3,{seed:9});c.restore()};
  const P=[[-620,240],[-340,560],[-60,260],[230,560],[497,150],[770,600],[1050,280],[1330,580],[1600,260]];
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);c.save();c.translate(...a);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])-1.571);helix(0,60,L-60,14,60,['#4a5aa8','#6a74c0'],{w:8});c.restore()}
  c.save();c.translate(497,150);helix(0,0,0,1,10,['#000000','#000000']);c.restore();
  P.forEach((q,i)=>K(q[0],q[1],i===4?1.02:.9,(i%2?.35:-.35)));for(let i=0;i<9;i++)K(-600+i*280,1010+(i%2)*110,.8,i);for(let i=0;i<9;i++)K(-560+i*280,-330-(i%2)*110,.8,i*1.7);
 },L:[['Histon H2A',453,112],['Histon H2B',545,110],['Histon H3',450,190],['Histon H4',548,186],['DNA-Doppelhelix (umwickelt)',500,222],['Histon H1 (Linkerhiston)',108,520],['Linker-DNA',640,390],['Histon-Oktamer (Kern)',770,600]]},

dna:{um:.0078,ziel:null,draw(){bg('#f1eefb');const r=rnd(47);for(let i=0;i<80;i++){const x=-600+r()*2200,y=-600+r()*2200;kugel(x,y,8,'#a8cce8');kugel(x+9,y+6,5,'#e8f2fa');kugel(x-8,y+7,5,'#e8f2fa')}
  helix(500,-700,1700,128,436,['#8a4ab8','#c4588a'],{w:36});
  for(let y=-690;y<1700;y+=41.5)for(const[ph,s]of[[0,1],[2.4,1]]){const a=(y+700)/436*6.2832+ph,z=-Math.cos(a);if(z>-.2){kugel(500+Math.sin(a)*134,y,13,'#f0b43a');kugel(500+Math.sin(a+.14)*118,y+19,9,'#7fb0d8')}}
  linie([[720,64],[760,64],[760,500],[720,500]].slice(1,3),'rgba(42,23,64,.55)',4);c.fillStyle=INK;c.font='600 27px Alegreya Sans,sans-serif';c.fillText('eine Windung',778,276);c.fillText('≈ 3,4 nm',778,308);
 },L:[['Zucker-Phosphat-Rückgrat',628,150],['Phosphatgruppe',372,460],['Desoxyribose',610,240],['Adenin (A)',455,335],['Thymin (T)',545,335],['Guanin (G)',450,740],['Cytosin (C)',545,740],['Große und kleine Furche',500,560],['Wasserstoffbrücken',500,300]]},

knochenschnitt:{um:34000,ziel:[238,420],draw(){bg('#fdf3e2');const r=rnd(49);rect(130,-3000,740,7000,'#e9a08c');
  c.save();c.beginPath();c.rect(330,-3000,340,7000);c.clip();rect(330,-3000,340,7000,'#f3c49c');for(let i=0;i<420;i++)kreis(330+r()*340,-700+r()*2400,16,i%3?'#ffe08c':'#e87a70','#d8a04a',2);c.restore();
  for(const[a,b]of[[150,330],[670,850]]){rect(a,-3000,b-a,7000,'#f3e4bd');for(let x=a+14;x<b;x+=25)for(let y=-700;y<1700;y+=25){const X=x+(((y/25)|0)%2)*9;kreis(X,y,11.4,'#ecd59c','#b99a5a',1.8);kreis(X,y,6.5,null,'#cdb070',1.4);kreis(X,y,2.6,'#a8283c')}for(let y=-650;y<1700;y+=170)linie([[a,y],[(a+b)/2,y+16],[b,y+6]],'#c8485a',5)}
  for(let i=0;i<190;i++){const l=r()<.5,x=l?330+r()*90:580+r()*90,y=-700+r()*2400,a=r()*3;linie([[x,y],[x+Math.cos(a)*34,y+Math.sin(a)*34],[x+Math.cos(a+.5)*64,y+Math.sin(a+.5)*64]],'#b99a5a',14);linie([[x,y],[x+Math.cos(a)*34,y+Math.sin(a)*34],[x+Math.cos(a+.5)*64,y+Math.sin(a+.5)*64]],'#f6e8c4',10)}
  rect(326,-3000,5,7000,'#c4705a');rect(669,-3000,5,7000,'#c4705a');rect(132,-3000,18,7000,'#e0907c');rect(850,-3000,18,7000,'#e0907c');for(let y=-700;y<1700;y+=22){oval(141,y,3,7,0,HAEM);oval(859,y+9,3,7,0,HAEM)}
  schlauch([[500,-700],[490,200],[510,700],[495,1700]],22,BLUT);schlauch([[540,-700],[535,300],[548,900],[540,1700]],26,VENE);schlauch([[1300,560],[1000,600],[860,610],[690,650],[520,640]],14,BLUT);
  for(let x=890;x<1700;x+=48)linie([[x,-700],[x+10,500],[x,1700]],'rgba(200,80,92,.35)',40);for(let x=-690;x<120;x+=48)linie([[x,-700],[x+10,500],[x,1700]],'rgba(200,80,92,.35)',40);
 },L:[['Periost (Knochenhaut)',141,300],['Kompakta (Knochenrinde)',240,160],['Osteon (Havers-System)',238,420],['Volkmann-Kanal',760,628],['Endost',328,760],['Spongiosa',385,560],['Trabekel',620,420],['Markhöhle',520,840]]},

osteon:{um:300,ziel:[660,350],draw(){bg('#efdcae');const r=rnd(51);const O=(x,y,R,s)=>{kurve(blobP(x,y,R,R,.03,s,16),'#f4e6c2','#9c7c3c',9);const n=Math.max(4,Math.round(R/62));for(let k=n;k>0;k--){const q=R*(.2+.76*k/n);kurve(blobP(x,y,q,q,.02,s,16),k%2?'#f1dfb2':'#e8d09a','#cdb070',2.5)}
    for(let k=1;k<n+1;k++){const q=R*(.2+.76*(k-.5)/n),m=Math.round(q/21);for(let i=0;i<m;i++){const t=i/m*6.283+k*.7;const X=x+Math.cos(t)*q,Y=y+Math.sin(t)*q;for(let j=0;j<9;j++){const a=t+(j-4)*.33+(j%2?3.14:0);linie([[X,Y],[X+Math.cos(a)*18,Y+Math.sin(a)*18+3],[X+Math.cos(a+.15)*R*.085,Y+Math.sin(a+.15)*R*.085]],'rgba(92,56,28,.5)',1.5)}oval(X,Y,15,6.5,t+1.571,'#5c381c');oval(X,Y,6,3,t+1.571,'#a88ac8')}}
    kreis(x,y,R*.19,'#fbe3dc','#8c5a3c',7);kreis(x-R*.05,y-R*.03,R*.075,BLUT,'#7c1028',4);kreis(x+R*.075,y+R*.03,R*.08,VENE,'#24407c',4);kreis(x,y+R*.12,R*.03,'#f0d060','#a8842c',2)};
  for(let i=0;i<70;i++){const x=-700+r()*2400,y=-700+r()*2400;oval(x,y,15,6,r()*3,'#5c381c');linie([[x-120,y],[x,y-20],[x+120,y]],'#d3b878',4)}
  O(-300,60,340,3);O(1290,130,330,5);O(-180,1080,360,7);O(1180,1140,370,9);O(520,-500,340,11);O(500,1530,330,13);O(500,500,440,1);
 },L:[['Havers-Kanal',540,455],['Blutgefäße im Havers-Kanal',478,487],['Konzentrische Lamellen',300,320],['Osteozyten in Lakunen',610,730],['Kanälchen',760,560],['Zementlinie',500,942],['Interstitielle Lamellen',905,810]]},

osteozyt:{um:27,ziel:[190,790],draw(){bg('#f0dfb4');const r=rnd(53);for(let y=-700;y<1700;y+=17)linie([[-800,y],[100,y-24+Math.sin(y)*4],[900,y-24],[1800,y]],y%34?'#e2c98c':'#f8edcc',7);
  const K=(x,y,A,B,n,s)=>{const q=rnd(s);const L=[];for(let i=0;i<n;i++){const t=i/n*6.283+q()*.1,l=300+q()*330;L.push([[x+Math.cos(t)*A*.8,y+Math.sin(t)*B*.8],[x+Math.cos(t+.08)*(A+l*.4),y+Math.sin(t+.08)*(B+l*.4)],[x+Math.cos(t-.05)*(A+l),y+Math.sin(t-.05)*(B+l)]])}
    for(const p of L)linie(p,'#8c6a34',19);for(const p of L)linie(p,'#fff6dc',14);blob(x,y,A+22,B+22,'#fff6dc','#8c6a34',8,{seed:s,wob:.04});for(const p of L)linie(p,'#c4708c',7);blob(x,y,A,B,verlauf(x-A,y-B,x+A,y+B,'#f6c4d0','#d2809c'),'#8c3a5c',6,{seed:s,wob:.06})};
  K(-560,80,190,90,18,3);K(1560,980,190,90,18,5);K(500,480,260,135,30,2);
  kern(480,470,112,72,{n:15});mito(680,460,76,27,.3);mito(320,480,72,26,-.4);mito(640,545,64,24,-.2);er(300,520,110,3,{d:16});golgi(610,400,84,4,11);
 },L:[['Osteozyt (Zellkörper)',400,560],['Zellkern',470,460],['Lakune (Knochenhöhle)',765,440],['Zytoplasmafortsätze',850,640],['Kanälchen',330,220],['Knochenmatrix (Lamelle)',190,790],['Mitochondrium',680,460]]},

kollagen:{um:.42,ziel:null,draw(){bg('#f6ecd2');const r=rnd(55);
  for(const[Y,o]of[[-560,0],[-180,60],[200,0],[640,80],[1080,20],[1460,60]]){const H=Y===200?330:300;rund(-900,Y,2800,H,60,'#e9c79a','#8c5a2c',8);c.save();c.beginPath();c.rect(-900,Y+4,2800,H-8);c.clip();
    for(let x=-900+o;x<1800;x+=160)rect(x,Y,74,H,'rgba(140,80,40,.28)');
    for(let j=0;j<H/22;j++){const y=Y+12+j*22,s=(j%5)*32;for(let x=-900+o-s;x<1800;x+=716+92){linie([[x,y],[x+240,y+5],[x+480,y-4],[x+716,y]],'#a8543c',13);linie([[x,y],[x+240,y+5],[x+480,y-4],[x+716,y]],'#e8a884',7);c.setLineDash([12,10]);linie([[x,y],[x+240,y+5],[x+480,y-4],[x+716,y]],'#8c3a28',3,'butt');c.setLineDash([])}}
    for(let x=-900+o;x<1800;x+=160)for(let k=0;k<6;k++)if(r()<.86){const X=x+6+r()*26,y=Y+20+r()*(H-40);poly([[X,y],[X+52,y-7],[X+62,y+3],[X+9,y+11]],'#d6ecf6','#3a7a9c',3)}c.restore()}
  for(let i=0;i<44;i++){const x=-700+r()*2400,y=[-215,155,560,980,1420][i%5]+r()*36;if(i%3)poly([[x,y],[x+70,y-8],[x+82,y+5],[x+12,y+15]],'#d6ecf6','#3a7a9c',3);else blob(x,y+10,17,13,'#8fbf6a','#3f6a2c',3,{seed:i})}for(let i=0;i<60;i++)kugel(-700+r()*2400,[-215,155,560,980,1420][i%5]+r()*40,6,'#7ab8e0');
 },L:[['Kollagenfibrille',150,225],['Tropokollagen-Molekül',560,300],['Hydroxylapatit-Kristall',440,410],['Lochzone (Gap-Zone)',277,480],['Überlappungszone',680,500],['Nicht-kollagene Proteine',330,585],['Wasser',760,580]]}
};
