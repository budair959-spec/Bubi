import {Koerper,STUFEN} from './koerper.js';import {Mikro,SZENEN} from './mikro.js';import {REISEN,ORT,gewebe,info,HAUPT,G,stand} from './organe.js';
const $=i=>document.getElementById(i),B=document.body,buehne=$('buehne');
const esc=s=>String(s??'').replace(/[&<>"']/g,q=>'&#'+q.charCodeAt(0)+';');
const T=await(await fetch('daten/inhalt.json')).json(),FOTO=await fetch('daten/fotos.json').then(r=>r.ok?r.json():{}).catch(()=>({}));
let modus='koerper',gruppe=null,teil=null,wort=null,quiz=null,marken=[],haengt=null,finger=null,hinweis='';
const LAGEN=[['skin','Haut','#e0a98c'],['muscles','Muskeln','#c4505c'],['skeleton','Skelett','#c9ab62'],['organs','Organe','#d2687e'],['vessels','Gefäße','#c8283c'],['nerves','Nerven','#d3a33a'],['joints','Bänder','#8fa9b5'],['fascia','Faszien','#b9a48f'],['lymph','Lymphe','#7f9a55']];
let wahl='auto';try{wahl=localStorage.getItem('qualitaet')||'auto'}catch{}if(!STUFEN[wahl])wahl='auto';
const K=new Koerper($('drei'),{bereit(s){if(s==='organs'&&wahl==='auto')K.autoStufe();if(haengt){const h=haengt;if(K.gr[h]){haengt=null;waehle(h)}}},bild(){if(modus!=='mikro')namen()},ruhe(){if(modus==='organ'&&!quiz)marken3()},tief(){if(modus==='organ')hinein()},raus(){if(modus==='organ')zurueck()}});
let ansicht='foto';try{ansicht=localStorage.getItem('ansicht')||'foto'}catch{}
const M=new Mikro($('mik'),{stufe(){wort=null;quiz=null;if(modus==='mikro'){tafel();marken3()}},bild(){if(modus==='mikro'){namen();masstab();fotoAnsicht()}},raus(){raus()}});

K.setzeStufe(wahl==='auto'?'standard':wahl);K.auto=wahl==='auto';

/* ---------- Ansichten ---------- */
function waehle(g,punkt){if(!K.gr[g])return;gruppe=g;teil=null;wort=null;quiz=null;modus='organ';M.stop();$('mik').hidden=$('massstab').hidden=true;B.classList.remove('mik');B.classList.add('fokus');K.aktiv=true;K.waehle(g,punkt);marken3();tafel();adresse('')}
function zurueck(){gruppe=null;teil=null;quiz=null;modus='koerper';M.stop();$('mik').hidden=true;$('massstab').hidden=true;B.classList.remove('mik','fokus');K.aktiv=true;K.zurueck();marken3();tafel();adresse('')}
function reiseVon(){return modus==='mikro'?M.r:gruppe?gewebe(gruppe,teil).reise:'zelle'}
// Beim Hineinzoomen zählt das Teil unter Finger oder Maus, wenn noch keines gewählt ist
function hinein(){if(!teil){const W=buehne.clientWidth/2,H=buehne.clientHeight/2;for(const[x,y]of[finger||[W,H],[W,H]]){const h=K.strahl(x,y);if(h&&h.g===gruppe&&h.p&&!/tarsus/.test(h.p.i)){teil=h.p;K.teil(teil);break}}}rein()}
// Teil zu einer Reise suchen, damit Suche und Links an der richtigen Stelle beginnen
const teilZu=r=>{const[g,x]=ORT[r]||[];return x&&K.gr[g]?K.teile(g).find(p=>x.test(p.i))||null:null};
function rein(i=0,r){const w=gruppe?gewebe(gruppe,teil):{reise:'zelle',hinweis:''};hinweis=!r||r===w.reise?w.hinweis:'';r||=w.reise;const auf=modus!=='mikro';modus='mikro';quiz=null;wort=null;M.r=r;$('mik').hidden=false;$('massstab').hidden=false;B.classList.add('mik','fokus');K.aktiv=false;M.groesse(buehne.clientWidth,buehne.clientHeight);M.start(REISEN[r],i);
  if(auf&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('mik').animate([{clipPath:'circle(4% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],{duration:650,easing:'cubic-bezier(.3,.7,.2,1)'})}
function raus(){if(modus!=='mikro')return;const g=gruppe,p=teil;if(g&&K.gr[g]){const y=K.soll.yaw;waehle(g,g==='skin'?K.soll.t.clone():undefined);if(p&&g!=='skin'){teil=p;K.teil(p);marken3();tafel()}if(g!=='skin')K.soll.yaw=y;$('massstab').hidden=true}else zurueck()}
function adresse(h){const z=h?'#'+h:' ';try{history.replaceState(null,'',h?z:location.pathname+location.search)}catch{}}

/* ---------- Tafel ---------- */
// Echtes Mikroskop-Foto zur Stufe, mit Urheber und Lizenz
const nachweis=f=>`Foto: ${esc(f.autor)}, ${f.lurl?`<a href="${esc(f.lurl)}">${esc(f.liz)}</a>`:esc(f.liz)}, <a href="${esc(f.page)}">${f.quelle||'Wikimedia Commons'}</a>${f.quelle?(f.art?', '+f.art:''):', verkleinert'}`;
const kurz=f=>f.kurz?`<dl class="kurz">${Object.entries(f.kurz).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:'';
const foto=n=>{const f=FOTO[n];return f?`<figure class="foto${f.h>f.w*1.4?' hoch':''}"><button data-tun="foto" aria-label="Foto vergrößern"><img src="daten/fotos/${n}.jpg" alt="${esc(f.text)}" width="${f.w}" height="${f.h}"></button>${kurz(f)}<figcaption><b>So sieht es in echt aus.</b> ${esc(f.text)}<small>${nachweis(f)}</small></figcaption></figure>`:''};
// Steht eine Stufe still und gibt es dazu ein echtes Foto, liegt es über der Zeichnung. Zoomen und Schieben gehen durch und zeigen wieder die Zeichnung.
const imFoto=()=>modus==='mikro'&&!!FOTO[REISEN[M.r][M.i]]&&ansicht==='foto'&&!quiz&&!wort&&!M.fahrt&&Math.abs(M.k-1)<.02&&Math.hypot(M.x-500,M.y-500)<12;
function fotoAnsicht(){const da=modus==='mikro'&&!quiz&&!!FOTO[REISEN[M.r][M.i]],an=da&&imFoto(),F=$('fotobild'),A=$('ansicht');A.hidden=!da;F.hidden=!da;B.classList.toggle('imfoto',an);F.classList.toggle('an',an);if(!da)return;
  for(const b of A.children)b.setAttribute('aria-pressed',(b.dataset.a==='foto')===an);const n=REISEN[M.r][M.i];if(F.dataset.n!==n){F.dataset.n=n;const f=FOTO[n];F.innerHTML=`<img src="daten/fotos/${n}.jpg" alt="${esc(f.text)}" width="${f.w}" height="${f.h}"><small>${nachweis(f)}</small>`}}
$('ansicht').onclick=e=>{const a=e.target.dataset.a;if(!a)return;ansicht=a;try{localStorage.setItem('ansicht',a)}catch{}wort=null;if(a==='foto'){M.fahrt=null;M.k=1;M.x=M.y=500;M.bewegt()}fotoAnsicht();namen();tafel()};
function fotoGross(){const n=REISEN[M.r][M.i],f=FOTO[n];if(!f)return;$('grossbild').innerHTML=`<img src="daten/fotos/${n}.jpg" alt="${esc(f.text)}">${kurz(f)}<p>${esc(f.text)}<small>${nachweis(f)}</small></p><button class="taste haupt" autofocus>Schließen</button>`;$('grossbild').showModal()}
// Tippen auf das Foto vergrößert es auf volle Breite, Tippen daneben schließt
$('grossbild').onclick=e=>{if(e.target.tagName==='IMG')e.target.classList.toggle('voll');else if(e.target===$('grossbild')||e.target.closest('button'))$('grossbild').close()};
function leiter(){const r=reiseVon(),L=[];if(!gruppe&&modus!=='mikro')return[];L.push(['k','Körper','1,7 m',false]);if(gruppe)L.push(['o',info(gruppe).name,'mit bloßem Auge',modus==='organ']);REISEN[r].forEach((n,i)=>L.push([i,T[n].t,T[n].g,modus==='mikro'&&M.i===i]));return L}
function tafel(){fotoAnsicht();document.body.dataset.modus=modus;const L=leiter();$('leiter').innerHTML=L.map(([k,n,g,a])=>`<button data-stufe="${k}" ${a?'aria-current="true"':''}><span>${esc(n)}</span><small>${esc(g)}</small></button>`).join('');
  const ak=$('leiter').querySelector('[aria-current]');if(ak&&innerWidth<=820)$('leiter').scrollTo({left:ak.offsetLeft-innerWidth/2+ak.offsetWidth/2,behavior:'smooth'});
  let h='';
  if(modus==='koerper')h=`<h2>Tippe auf ein Körperteil</h2><p>Es wird groß und du kannst immer weiter hineinzoomen, bis zu einzelnen Molekülen. Mit den Ebenen blendest du Haut, Muskeln, Bänder und mehr ein.</p><div class="wahl">${[['heart','Herz'],['lung_r','Lunge'],['brain','Gehirn'],['eye_r','Auge'],['kidney_r','Niere'],['liver','Leber'],['small_intestine','Dünndarm'],['skin','Haut'],['femur_r','Knochen'],['upper_arm_muscles_r','Muskel']].map(([g,n])=>`<button data-gruppe="${g}">${n}</button>`).join('')}</div>
   <details><summary>Quellen und Lizenzen</summary><p>3D-Modell: <a href="https://www.z-anatomy.com/">Z-Anatomy</a> auf Grundlage von BodyParts3D, © The Database Center for Life Science, zusammengestellt von <a href="https://www.npmjs.com/package/@authorod/svitylo-3d-anatomy-data">Svitylo</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Nieren und Harnleiter: Human Reference Atlas, CC BY 4.0. Ohr: OpenEar, CC BY 4.0. Hirnrinde: Brain for Blender, CC BY-SA. Hier vereinfacht, deutsch benannt, eingefärbt, mit Muskelfasern versehen und an einigen Stellen berichtigt. Das bearbeitete Modell steht ebenfalls unter CC BY-SA 4.0.</p><p><b>Wie genau ist das Modell?</b> Tippe ein Teil an, dann steht dort sein Prüfstand: Maße geprüft, plausible Rekonstruktion oder vereinfacht. Kein Teil wurde von einer Anatomin oder einem Anatomen einzeln abgenommen.</p><p>Die Farben am Körper sind frischem Gewebe nachempfunden. Das Fett am Herzen, die feinen Äderchen auf den Organen und die Maserung sind berechnete Oberfläche und keine benannten Strukturen. Unter Qualität kannst du auf Lehrfarben umstellen.</p><p>Im Mikroskop siehst du bei ${Object.keys(FOTO).length} Stufen zuerst ein echtes Foto aus Wikimedia Commons oder aus frei lizenzierten Fachartikeln. Urheber und Lizenz stehen direkt darunter. Die Zeichnung dazu ist ein vereinfachtes Schema, die übrigen Stufen gibt es nur als Zeichnung. Größen und Fakten sind bei jeder Stufe mit Quellen belegt. Zum Lernen gedacht, nicht für Diagnosen.</p></details>`;
  else if(modus==='organ'){const d=info(gruppe),w=gewebe(gruppe,teil),n=K.teile(gruppe).length;h=`<h2>${esc(d.name)}</h2><p class="la">${esc(d.la)}</p>`;
    if(quiz)h+=quizText();else{if(teil){const q=stand(teil);h+=`<p class="detail"><b>${esc(teil.d)}</b>${teil.l?`<em>${esc(teil.l)}</em>`:''}${q?`<small><span class="stand s${q.k}">${q.name}</span> ${esc(q.text)}</small>`:''}</p>`};h+=`<p>${esc(d.text)}</p><div class="reihe"><button class="taste haupt" data-tun="rein">Unters Mikroskop</button>${K.hatAnsatz(gruppe)?`<button class="taste" data-tun="ansatz" aria-pressed="${K.ansatz}">Ursprung und Ansatz</button>`:''}${K.atlas?.kontext[gruppe]&&!K.ansatz?`<button class="taste" data-tun="dazu" aria-pressed="${K.dazu}">Nachbarn zeigen</button>`:''}${gruppe==='liver'?'<button class="taste" data-gruppe="liver_segments">Lebersegmente</button>':''}${teil&&n>1&&gruppe!=='skin'?'<button class="taste" data-tun="weg">Teil ausblenden</button>':''}${K.teile(gruppe).length>=5&&gruppe!=='skin'?'<button class="taste" data-tun="quiz">Quiz</button>':''}${K.teile(gruppe,1).some(p=>p.weg)?'<button class="taste" data-tun="alle">Alles einblenden</button>':''}<button class="taste" data-tun="zurueck">Ganzer Körper</button></div>${K.ansatz?'<p class="hinweis"><i class="punkt u"></i>Ursprung <i class="punkt a"></i>Ansatz. Tippe einen Muskel an, um nur seine Flächen zu sehen. Nicht für jeden Muskel enthält das Modell beide Flächen.</p>':''}${w.hinweis?`<p class="hinweis"><b>Mikroskop:</b> ${esc(w.hinweis)}</p>`:''}${n>1&&!teil&&gruppe!=='skin'?`<p class="hinweis">${n} Einzelteile. Tippe eines an, um seinen Namen zu sehen. Blende äußere Teile aus, um tiefer hineinzuschauen.</p>`:''}`}}
  else{const n=REISEN[M.r][M.i],d=T[n];adresse(M.r+'-'+n);h=`<h2>${esc(d.t)}</h2><p class="la">${esc(d.la)}</p>`;
    if(quiz)h+=quizText();else{if(wort&&d.i[wort])h+=`<p class="detail"><b>${esc(wort)}</b>${esc(d.i[wort])}</p>`;h+=(hinweis&&M.i<2?`<p class="hinweis"><b>${esc(teil?teil.d:info(gruppe).name)}:</b> ${esc(hinweis)}</p>`:'')+legende(n)+`<p>${esc(d.x)}</p><p class="fakt">${esc(d.f)}</p>${foto(n)}<div class="reihe">${M.i<REISEN[M.r].length-1?`<button class="taste haupt" data-tun="tiefer">Tiefer: ${esc(T[REISEN[M.r][M.i+1]].t)}</button>`:''}<button class="taste" data-tun="quiz">Quiz</button><button class="taste" data-tun="raus">${M.i?'Eine Stufe zurück':'Zurück zum Organ'}</button></div><p class="hinweis">Die Zeichnung ist ein Schema. Größe: ${esc(d.g)}.</p><details><summary>Quellen</summary>${d.q.map(u=>`<a href="${esc(u)}">${esc(u.replace(/^https:\/\/(www\.)?/,''))}</a>`).join('')}</details>`}}
  $('inhalt').innerHTML=h}
$('tafel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{stufe,gruppe:g,tun,wort:w}=b.dataset;
  if(w){wort=wort===w?null:w;const y=$('tafel').scrollTop;tafel();$('tafel').scrollTop=wort?0:y;namen();return}
  if(g)return waehle2(g);
  if(stufe==='k')zurueck();else if(stufe==='o'){if(modus==='mikro')raus()}else if(stufe!==undefined){if(modus==='mikro'){quiz=null;M.geh(+stufe);tafel()}else rein(+stufe)}
  ({foto:fotoGross,rein:()=>rein(),tiefer:()=>M.geh(M.i+1),raus:()=>M.i?M.geh(M.i-1):raus(),zurueck,quiz:quizStart,quizende(){quiz=null;marken3();tafel()},async alle(){await K.alle();marken3();tafel()},ansatz(){K.ansatz=!K.ansatz;K.zeigen();marken3();tafel()},dazu(){K.dazu=!K.dazu;K.zeigen();marken3();tafel()},weg(){K.versteckt(teil);teil=null;K.t=null;marken3();tafel()}})[tun]?.()});
function waehle2(g){if(K.gr[g])waehle(g,g==='skin'?K.sc.position.clone().set(-.04,1.32,.13):undefined);else haengt=g}

/* ---------- Beschriftung ---------- */
// Auf dem Handy stehen im Mikroskop-Bild nur Nummern, die Namen dazu als Liste darunter: so bleibt das Bild frei.
const nummern=()=>modus==='mikro'&&innerWidth<=820&&buehne.clientWidth<=600;
const punkte=n=>SZENEN[n].L.map(l=>({n:l[0],u:[l[1],l[2]]})).sort((a,b)=>a.u[1]-b.u[1]||a.u[0]-b.u[0]);
const legende=n=>nummern()?`<ol class="legende" aria-label="Beschriftung">${punkte(n).map((m,i)=>`<li><button data-wort="${esc(m.n)}" aria-pressed="${wort===m.n}"><i>${i+1}</i><span lang="de">${esc(m.n)}</span></button></li>`).join('')}</ol>`:'';
function marken3(){const o=$('namen');marken=[];const num=nummern()&&!quiz;
  if(modus==='mikro')marken=punkte(REISEN[M.r][M.i])
  else if(modus==='organ'&&gruppe!=='skin'){const S=K.sichtbar(innerWidth<=820?8:14);if(teil&&!S.some(q=>q.p===teil)&&!teil.weg)S.push({p:teil,v:teil.anker});if(S.length>1)marken=S.map(q=>({n:q.p.d,v:q.v,p:q.p}))}
  else if(modus==='koerper'){marken=HAUPT.filter(g=>K.gr[g]?.some(m=>m.visible)).map(g=>({n:info(g).name,v:K.kugel(g).center,g}));if(K.an.skin||K.an.muscles)marken=[]}
  o.innerHTML=marken.map((m,i)=>`<button data-i="${i}" lang="de"></button>`).join('')+(modus==='mikro'&&M.breite(M.i)?'<button class="tor" aria-label="Tiefer hineinzoomen"></button>':'');
  marken.forEach((m,i)=>{m.el=o.children[i];m.el.textContent=quiz?'?':num?i+1:m.n;m.el.className=quiz?'frage':num?'nr':'';if(num){m.el.setAttribute('aria-label',m.n);m.el.dataset.n=m.n}m.w=m.el.offsetWidth;m.h=m.el.offsetHeight});namen()}
// Nummern direkt auf die Stelle setzen; liegt dort schon etwas (Nummer, Lupe, Knopf), daneben mit Linie
function nadeln(W,H){let sv='';const z=SZENEN[REISEN[M.r][M.i]].ziel,t=z&&M.breite(M.i)&&M.k<=3?M.punkt(z):null,S=[];
  for(const m of marken){[m.x,m.y]=M.punkt(m.u);const da=m.x>-50&&m.x<W+50&&m.y>-30&&m.y<H+30;m.el.style.visibility=da?'':'hidden';m.el.classList.toggle('an',m.n===wort);if(da)S.push(Object.assign(m,{px:m.x,py:m.y}))}
  for(let r=0;r<12;r++){for(const a of S)for(const b of S)if(a!==b){const dx=b.px-a.px,dy=b.py-a.py,d=Math.hypot(dx,dy)||.1;if(d<27){const q=(27-d)/2/d;a.px-=dx*q;a.py-=dy*q;b.px+=dx*q;b.py+=dy*q}}
    for(const m of S){if(t){const dx=m.px-t[0],dy=m.py-t[1],d=Math.hypot(dx,dy)||.1;if(d<47){m.px+=dx/d*(47-d);m.py+=dy/d*(47-d)}}
      if(m.px>W-74&&m.py>H-130)m.px=W-74;if(m.px<128&&m.py>H-74)m.py=H-74;if(m.px<72&&m.py<70)m.px=72;if(!$('ansicht').hidden&&m.px>W-215&&m.py<72)m.py=72;m.px=Math.max(15,Math.min(W-15,m.px));m.py=Math.max(15,Math.min(H-15,m.py))}}
  for(const m of S){m.el.style.transform=`translate(${(m.px-12).toFixed(1)}px,${(m.py-12).toFixed(1)}px)`;m.el.classList.toggle('rechts',m.px>W/2);if(Math.hypot(m.px-m.x,m.py-m.y)>9)sv+=`<line x1="${m.px.toFixed(1)}" y1="${m.py.toFixed(1)}" x2="${m.x.toFixed(1)}" y2="${m.y.toFixed(1)}"/><circle cx="${m.x.toFixed(1)}" cy="${m.y.toFixed(1)}" r="4"/>`}
  return sv}
function namen(){const W=buehne.clientWidth,H=buehne.clientHeight,mik=modus==='mikro',rand=mik?8:W<560?6:16,oben=mik&&W<560?62:mik?70:66;let sv='';const seiten={l:[],r:[]};
  const aus=mik?Math.max(0,1-Math.max(0,(M.naechste-.24)/.12)):1;$('namen').style.opacity=aus;$('linien').style.opacity=aus;$('namen').style.visibility=aus<.05||imFoto()?'hidden':'';$('linien').style.visibility=imFoto()?'hidden':'';
  if(mik&&!quiz&&nummern())sv=nadeln(W,H);else{
  for(const m of marken){const p=m.u?M.punkt(m.u):K.projiziere(m.v);m.x=p[0];m.y=p[1];const da=p[0]>4&&p[0]<W-4&&p[1]>oben-30&&p[1]<H-10&&!(p[2]>1);m.el.style.visibility=da?'':'hidden';if(!da)continue;m.el.classList.toggle('an',!quiz&&(m.p?m.p===teil:m.n===wort));
    if(quiz){m.el.style.transform=`translate(${m.x-17}px,${m.y-17}px)`;continue}seiten[p[0]<W/2&&!(modus==='koerper'&&W>820&&p[1]<460)?'l':'r'].push(m)}
  if(!quiz)for(const s in seiten){const L=seiten[s].sort((a,b)=>a.y-b.y),unten=H-(s==='r'?(W<=820?120:130):mik?62:14),start=!mik&&s==='l'&&modus==='koerper'&&W>820?500:!mik&&modus==='koerper'&&W<=820?112:oben;let y=start;const zu=L.reduce((a,m)=>a+m.h+5,0);
    for(const m of L){m.ty=Math.max(y,m.y-m.h/2);y=m.ty+m.h+5}let u=unten;for(let i=L.length-1;i>=0;i--){const m=L[i];if(m.ty+m.h>u)m.ty=u-m.h;u=m.ty-5}
    for(const m of L){const weg=m.ty<start-6&&zu>unten-start;m.el.style.visibility=weg?'hidden':'';if(weg)continue;
      let tx;if(mik||W<560)tx=s==='l'?rand:W-rand-m.w;else{const ab=Math.min(W*.3,330);tx=s==='l'?Math.max(rand,W/2-ab-m.w):Math.min(W-rand-m.w,W/2+ab)}
      m.el.style.transform=`translate(${tx.toFixed(1)}px,${m.ty.toFixed(1)}px)`;const lx=s==='l'?tx+m.w:tx,ly=m.ty+m.h/2;const innen=m.x>tx-3&&m.x<tx+m.w+3;if(!innen||Math.abs(ly-m.y)>m.h)sv+=`<line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${m.x.toFixed(1)}" y2="${m.y.toFixed(1)}"/>`;sv+=`<circle cx="${m.x.toFixed(1)}" cy="${m.y.toFixed(1)}" r="4"/>`}}}
  $('linien').innerHTML=sv;const t=$('namen').querySelector('.tor');if(t&&mik){const z=SZENEN[REISEN[M.r][M.i]].ziel,p=M.punkt(z);t.style.transform=`translate(${p[0]-29}px,${p[1]-29}px)`;t.style.visibility=M.k>3||quiz?'hidden':''}}
$('namen').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('tor'))return M.geh(M.i+1);const m=marken[b.dataset.i];if(quiz)return antwort(m);
  if(m.g)waehle(m.g);else if(m.p){teil=m.p;K.teil(m.p);tafel();namen()}else{wort=wort===m.n?null:m.n;tafel();namen()}});

/* ---------- Quiz ---------- */
function quizStart(){const n=marken.length?marken:[];if(n.length<3)return;if(modus==='mikro'){M.fahrt=null;M.k=1;M.x=M.y=500;M.bewegt()}teil=null;K.teil(null);wort=null;const L=[...marken.keys()].sort(()=>Math.random()-.5).slice(0,Math.min(6,marken.length));quiz={L,j:0,ok:0,f:0};marken3();tafel()}
function quizText(){if(quiz.fertig)return`<p class="detail"><b>${quiz.ok} von ${quiz.L.length} beim ersten Mal richtig</b></p><div class="reihe"><button class="taste haupt" data-tun="quiz">Nochmal</button><button class="taste" data-tun="quizende">Fertig</button></div>`;
  return`<p>Frage ${quiz.j+1} von ${quiz.L.length}</p><p class="detail"><b>Wo ist: ${esc(marken[quiz.L[quiz.j]]?.n)}?</b>${esc(quiz.sag||'Tippe auf den richtigen Punkt im Bild.')}</p><div class="reihe"><button class="taste" data-tun="quizende">Quiz beenden</button></div>`}
function antwort(m){if(quiz.fertig||quiz.warte)return;const soll=marken[quiz.L[quiz.j]];if(m===soll){if(!quiz.f)quiz.ok++;m.el.classList.add('gut');quiz.warte=1;quiz.sag='Richtig.';tafel();const q=quiz;setTimeout(()=>{if(quiz!==q)return;m.el.classList.remove('gut');q.warte=0;q.f=0;q.sag='';if(++q.j>=q.L.length)q.fertig=1;tafel()},900)}
  else{quiz.f++;m.el.classList.add('falsch');setTimeout(()=>m.el.classList.remove('falsch'),900);quiz.sag=`Das ist: ${m.n}. Versuch es noch einmal.`;tafel()}}

/* ---------- Maßstab ---------- */
function masstab(){const p=M.um();let L=p*110,e=Math.pow(10,Math.floor(Math.log10(L))),v=[1,2,5,10].map(q=>q*e).filter(q=>q<=L).pop();const t=v>=1e4?[v/1e4,'cm']:v>=1e3?[v/1e3,'mm']:v>=.9999?[v,'µm']:[v*1e3,'nm'];$('massstab').firstElementChild.style.width=v/p+'px';$('massstab').lastElementChild.textContent=t[0].toLocaleString('de',{maximumSignificantDigits:2})+' '+t[1]}

/* ---------- Schichten, Zoomtasten, Suche ---------- */
$('lagen').innerHTML=LAGEN.map(([s,n,f])=>`<button data-s="${s}" aria-pressed="${!!K.an[s]}" style="--f:${f}"><i></i>${n}</button>`).join('');
$('lagen').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset.s;if(modus!=='koerper')zurueck();K.an[s]=K.an[s]&&!(K.an.skin&&s!=='skin')?0:1;if(K.an[s]&&s!=='skin')K.an.skin=0;for(const q of $('lagen').children)q.setAttribute('aria-pressed',!!K.an[q.dataset.s]&&!(K.an.skin&&q.dataset.s!=='skin'));K.zeigen();marken3()};
/* ---------- Bildqualität ---------- */
const STUFENTEXT={auto:'wählt nach der Leistung deines Geräts',hoch:'feinste Modelle, weiche Schatten',standard:'feine Modelle für das gewählte Teil',schnell:'einfache Modelle, ohne Schatten'};
function qualitaet(){const m=$('qmenue');$('qknopf').textContent='Bild: '+STUFEN[K.stufeName].name+(K.auto?' (auto)':'');m.innerHTML=['auto','hoch','standard','schnell'].map(k=>`<button role="menuitemradio" data-q="${k}" aria-checked="${(K.auto?'auto':K.stufeName)===k}"><b>${k==='auto'?'Automatisch':STUFEN[k].name}</b><small>${STUFENTEXT[k]}</small></button>`).join('')+`<button role="menuitemcheckbox" data-farbe aria-checked="${K.st.u.natur.value<.5}"><b>Lehrfarben</b><small>Arterien rot, Venen blau, Nerven gelb</small></button><p>${K.ms>0?'Zuletzt etwa '+Math.min(240,Math.round(1000/K.ms))+' Bilder pro Sekunde in Bewegung':'Drehe das Modell, dann steht hier die gemessene Bildrate.'}</p>`}
function farbe(lehr){K.st.u.natur.value=lehr?0:1;try{localStorage.setItem('lehrfarben',lehr?1:'')}catch{}K.neu()}
try{if(localStorage.getItem('lehrfarben'))farbe(true)}catch{}
$('qknopf').onclick=()=>{qualitaet();const zu=!$('qmenue').hidden;$('qmenue').hidden=zu;$('qknopf').setAttribute('aria-expanded',!zu)};
$('qmenue').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('farbe' in b.dataset){farbe(K.st.u.natur.value>.5);qualitaet();return}const k=b.dataset.q;try{localStorage.setItem('qualitaet',k)}catch{}K.auto=k==='auto';if(K.auto)K.autoStufe();else K.setzeStufe(k);$('qmenue').hidden=true;$('qknopf').setAttribute('aria-expanded',false);qualitaet()};
addEventListener('pointerdown',e=>{if(!e.target.closest('#qualitaet')){$('qmenue').hidden=true;$('qknopf').setAttribute('aria-expanded',false)}});K.cb.stufe=qualitaet;qualitaet();
const zoomen=(f,x=buehne.clientWidth/2,y=buehne.clientHeight/2)=>{finger=[x,y];if(modus==='mikro'){if(quiz)return;M.fahrt=null;M.zoom(f,x,y)}else K.zoom(f,x,y)};
for(const[id,f]of[['plus',1.035],['minus',1/1.035]]){let h=0;const los=e=>{e.preventDefault();cancelAnimationFrame(h);let n=0;const st=()=>{zoomen(f);n++;if(h||n<14)h=requestAnimationFrame(st)};h=1;st()};$(id).addEventListener('pointerdown',los);for(const v of['pointerup','pointerleave','pointercancel'])$(id).addEventListener(v,()=>{cancelAnimationFrame(h);h=0});$(id).addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')zoomen(Math.pow(f,14))})}
let REG=null;function register(){const R=[];for(const g of Object.keys(K.gr)){if(g==='insertions')continue;const d=info(g);R.push([d.name,d.la,'Körper',()=>waehle2(g)]);for(const p of K.teile(g))if(p.d!==d.name)R.push([p.d,p.l||'',d.name,()=>{waehle2(g);if(gruppe===g){if(g==='skin')K.waehle(g,p.mitte);teil=p;K.teil(p);marken3();tafel()}}])}
  const da=new Set();for(const r in REISEN)REISEN[r].forEach((n,i)=>{if(da.has(n))return;da.add(n);const g=ORT[r][0];const go=w=>()=>{gruppe=g&&K.gr[g]?g:null;teil=null;if(gruppe)K.waehle(g,g==='skin'?K.sc.position.clone().set(-.04,1.32,.13):undefined);teil=gruppe?teilZu(r):null;K.teil(teil);rein(i,r);if(w){wort=w;tafel();namen()}};R.push([T[n].t,T[n].la,'Mikroskop',go()]);for(const w in T[n].i)R.push([w,'','Mikroskop: '+T[n].t,go(w)])});return R}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
$('suche').oninput=()=>{const q=norm($('suche').value.trim()),o=$('treffer');if(q.length<2){o.hidden=true;return}REG||(REG=register());const f=REG.map(r=>{const a=norm(r[0]),b=norm(r[1]);const p=a===q?0:a.startsWith(q)?1:a.includes(' '+q)?2:a.includes(q)?3:b.includes(q)?4:9;return[p+a.length/200,r,p]}).filter(x=>x[2]<9).sort((a,b)=>a[0]-b[0]).slice(0,14).map(x=>x[1]);
  o.hidden=false;o.innerHTML=f.length?f.map((r,i)=>`<button data-i="${i}">${esc(r[0])}<small>${esc(r[2])}</small></button>`).join(''):'<p>Nichts gefunden</p>';o.onclick=e=>{const b=e.target.closest('button');if(!b)return;o.hidden=true;$('suche').value='';$('suche').blur();f[b.dataset.i][3]()}};
$('suche').onkeydown=e=>{if(e.key==='Enter')$('treffer').querySelector('button')?.click();if(e.key==='Escape'){$('treffer').hidden=true}};
addEventListener('pointerdown',e=>{if(!e.target.closest('#suchfeld'))$('treffer').hidden=true});

/* ---------- Eingabe: ziehen, zoomen, tippen ---------- */
const Z=new Map();let weg=0,abst=0,mx=0,my=0;const flaeche=e=>{const r=buehne.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
for(const cv of[$('drei'),$('mik')]){cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);Z.set(e.pointerId,flaeche(e));if(Z.size===1)weg=0;else weg=99;abst=0;M.fahrt=null});
  cv.addEventListener('pointermove',e=>{const a=Z.get(e.pointerId);if(!a)return;const b=flaeche(e),dx=b[0]-a[0],dy=b[1]-a[1];Z.set(e.pointerId,b);
    if(Z.size===1){weg+=Math.abs(dx)+Math.abs(dy);if(weg<7)return;if(modus==='mikro')M.schieben(dx,dy);else if(e.shiftKey||e.buttons===2)K.schieben(dx,dy);else K.drehen(dx,dy)}
    else if(Z.size===2){const[p,q]=[...Z.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]),cx=(p[0]+q[0])/2,cy=(p[1]+q[1])/2;if(abst){zoomen(Math.pow(d/abst,modus==='mikro'?1.5:1.2),cx,cy);if(modus==='mikro')M.schieben(cx-mx,cy-my);else K.schieben(cx-mx,cy-my)}abst=d;mx=cx;my=cy}});
  const ab=e=>{const war=Z.get(e.pointerId);Z.delete(e.pointerId);abst=0;if(e.type==='pointerup'&&war&&weg<7&&!Z.size)tipp(...war)};cv.addEventListener('pointerup',ab);cv.addEventListener('pointercancel',ab);cv.addEventListener('contextmenu',e=>e.preventDefault())}
buehne.addEventListener('wheel',e=>{if(e.target.closest('#treffer'))return;e.preventDefault();const d=Math.max(-90,Math.min(90,e.deltaY*(e.deltaMode?28:1)));zoomen(Math.exp(-d*(e.ctrlKey?.012:.0042)),...flaeche(e))},{passive:false});
function tipp(x,y){if(modus==='mikro'){if(quiz)return;if(imFoto())return fotoGross();let b=null,bd=60;for(const m of marken){const d=Math.hypot(m.x-x,m.y-y);if(d<bd){bd=d;b=m}}wort=b?b.n:null;tafel();namen();return}
  if(quiz)return;const h=K.strahl(x,y);if(modus==='koerper'){if(h){waehle(h.g,h.g==='skin'?h.punkt:undefined);if(h.g==='skin'){teil=h.p;K.teil(teil);tafel()}}return}if(h&&h.p){teil=h.p;K.teil(h.p)}else{teil=null;K.teil(null)}marken3();tafel()}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||$('grossbild').open)return;const k=e.key;if(k==='+'||k==='=')zoomen(1.6);else if(k==='-')zoomen(1/1.6);else if(k==='Escape'){if(quiz){quiz=null;marken3();tafel()}else if(modus==='mikro')raus();else if(modus==='organ')zurueck()}else if(k.startsWith('Arrow')){const dx=k==='ArrowLeft'?40:k==='ArrowRight'?-40:0,dy=k==='ArrowUp'?40:k==='ArrowDown'?-40:0;modus==='mikro'?M.schieben(dx,dy):K.drehen(dx,dy)}});

new ResizeObserver(()=>{const W=buehne.clientWidth,H=buehne.clientHeight;if(!W||!H)return;K.groesse(W,H);if(modus==='mikro')M.groesse(W,H);marken3()}).observe(buehne);
function ausAdresse(){const[r,n]=location.hash.slice(1).split('-');if(REISEN[r]&&n){const i=REISEN[r].indexOf(n);if(i>=0){const g=ORT[r][0];gruppe=g||null;teil=teilZu(r);rein(i,r);return true}}}
addEventListener('hashchange',ausAdresse);if(!ausAdresse())tafel();
document.fonts?.ready.then(()=>marken3());
K.laden((f,s)=>{$('laden').querySelector('i').style.width=f*100+'%';if(!['skin','skeleton','organs'].includes(s))$('laden').className='klein';if(modus==='mikro')$('laden').hidden=true}).then(()=>{$('laden').hidden=true;marken3()}).catch(e=>{console.error(e);$('laden').hidden=false;$('laden').innerHTML='<b>Das 3D-Modell konnte nicht geladen werden. Lade die Seite neu.</b>'});
self.__app={K,M,waehle,rein,zurueck,quizStart};
