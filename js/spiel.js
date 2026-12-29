// Flutlicht – Spiellogik: Antworterkennung, Modi, Wertung, Bildschirme
{
const nz=s=>s.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').replace(/[^a-z0-9]/g,'');
SV.forEach(s=>s.a=s.a.map(t=>{const [n,w,y,al]=t.split('|'),k=new Set([nz(n),...(al||'').split(';').filter(Boolean).map(nz)]);
  if(s.p){const last=n.split(' ').pop();if(last.length>=3)k.add(nz(last))}return{n,key:nz(n),w:+w,y:y?+y:null,k:[...k]}}));
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=c}return p[b.length]};
const match=(sv,txt)=>{const s=nz(txt);if(!s||sv.x?.some(n=>nz(n)==s))return -1;let bi=-1,bd=99;
  sv.a.forEach((a,i)=>a.k.forEach(k=>{const d=k==s?0:lev(k,s);if(d<bd){bd=d;bi=i}}));
  return bd<=(s.length>=8?2:s.length>=5?1:0)?bi:-1};

KP.forEach(k=>k.a=[{k:[...new Set([nz(k.n),nz(k.n.split(' ').pop()),...(k.al||'').split(';').filter(Boolean).map(nz)])]}]);

// ---------- Häufigkeiten ----------
// Wie oft eine Antwort gegeben wird, ist geschätzt: die Bekanntheit (1–100) aus fragen-umfrage.js.
const vals=(sv,m)=>sv.a.map(a=>m.key=='y'?a.y:a.w);

// ---------- Modi & Grafik ----------
const ball=["..####..",".##..##.","#..##..#","#.####.#","#.####.#","#..##..#",".##..##.","..####.."];
const cup=["########","#.####.#","#.####.#",".######.","..####..","...##...","..####..",".######."];
const star=["...##...","...##...","########",".######.","..####..","..####..",".##..##.",".#....#."];
const net=["########","#.#.#.##","##.#.#.#","#.#.#.##","##.#.#.#","#......#","#......#","#......#"];
const bars=["......##","......##","...##.##","...##.##","##.##.##","##.##.##","##.##.##","########"];
const gem=["...##...","..####..",".######.","########",".######.","..####..","...##...","........"];
const glass=["########",".#....#.",".##..##.","..####..","..#..#..",".#.##.#.",".######.","########"];
const bolt=["....###.","...###..","..###...",".######.","...###..","..###...",".##.....","#......."];
const MODES=[
 {id:'pop',name:'Häufigste',sub:'Sag, was die meisten sagen.',bsp:['z. B. Tor mit dem','Fuß'],rule:'Die bekannteste Antwort gewinnt',key:'w',dir:-1,ic:bars},
 {id:'rare',name:'Seltenste',sub:'Sag, was kaum einer sagt.',bsp:['z. B. Tor mit dem','Knie'],rule:'Die unbekannteste gültige Antwort gewinnt',key:'w',dir:1,ic:gem},
 {id:'old',name:'Älteste',sub:'Nenne etwas ganz Frühes.',bsp:['z. B. eine WM:','1930'],rule:'Die früheste Antwort gewinnt',key:'y',dir:1,ic:glass},
 {id:'new',name:'Neueste',sub:'Nenne etwas ganz Neues.',bsp:['z. B. eine WM:','2026'],rule:'Die jüngste Antwort gewinnt',key:'y',dir:-1,ic:bolt}];
const CATS=[
 {id:'bl',name:'Bundesliga',sub:'Seit 1963',ic:ball},
 {id:'wm',name:'WM & EM',sub:'Turniere & Finals',ic:cup},
 {id:'leg',name:'Legenden',sub:'Die Großen von früher',ic:star},
 {id:'eu',name:'Europa',sub:'Europapokal & Ligen',ic:net}];
const KARRIERE={id:'weg',name:'Karrierepfad',ic:bars};
const MIX={id:'mix',name:'Zufallsmix',ic:ball};
const RATE=[[90,'Perfekt','perfekt'],[75,'Stark','stark'],[60,'Gut','gut'],[1,'Knapp','knapp'],[0,'Daneben','daneben']];
const RATE2=[[100,'Perfekt','perfekt'],[75,'Exzellent','stark'],[50,'Stark','gut'],[25,'Okay','knapp'],[1,'Schwach','schwach'],[0,'Daneben','daneben']];
const RCOL={perfekt:'#ffe27a',stark:'#f4f7ff',gut:'#2c8a4b',knapp:'#5c74d6',schwach:'#4a5488',daneben:'#c4343a'};
const RE={perfekt:'🟨',stark:'⬜',gut:'🟩',knapp:'🟦',schwach:'🟪',daneben:'🟥'};
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const icon=(r,c='currentColor',k='ic')=>`<svg class="${k}" viewBox="0 0 8 8" aria-hidden="true">${r.map((l,y)=>[...l].map((ch,x)=>ch=='#'?`<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`:'').join('')).join('')}</svg>`;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(){try{return JSON.parse(localStorage.getItem('flutlicht-best'))||{}}catch(e){return{}}},set(v){try{localStorage.setItem('flutlicht-best',JSON.stringify(v))}catch(e){}}};
const modeOf=id=>MODES.find(m=>m.id==id);
const catOf=id=>modeOf(id)||CATS.find(c=>c.id==id)||(id=='weg'?KARRIERE:MIX);
const qOf=ref=>{const [c,i]=ref.split(':');return Q[c][+i]};
const mw=p=>{const e=p*250000;return e>=1e6?(e/1e6).toLocaleString('de-DE',{maximumFractionDigits:2})+' Mio. €':e>0?(e/1e3).toLocaleString('de-DE')+' Tsd. €':'0 €'};
const total=S=>S.res.reduce((a,r)=>a+r.p,0);
const maxOf=id=>(modeOf(id)||id=='weg'?5:7)*100;
let S={v:'menu'},raf=0,t0=0,T=20;

let ansicht='tag';
function save(){if(S.tag)Tagesquiz.sichern(S,S.pick==null&&S.v!='res'?Date.now()+T*1000-(performance.now()-t0):null);window.claude?.hot?.snapshot?.(()=>({...S,left:S.pick==null&&(S.v=='q'||S.v=='s'||S.v=='k')?Math.max(0,T-(performance.now()-t0)/1000):null}))}

const tafel=document.getElementById('tafel'),wenigBewegung=matchMedia('(prefers-reduced-motion: reduce)');
// Je höher der Marktwert, desto mehr Lampen brennen
const hell=()=>Math.min(1,.09+total(S)/(S.ids.length*100)*1.1);

function runTimer(left,onEnd,jede){
  t0=performance.now()-(T-left)*1000;
  const segs=[...document.querySelectorAll('#tm i')],tm=document.getElementById('tm'),sek=document.getElementById('sek');
  const tick=()=>{const l=Math.max(0,T-(performance.now()-t0)/1000),n=Math.ceil(l/T*20);
    segs.forEach((s,i)=>s.classList.toggle('on',i<n));tm.className='timer'+(l<T/4?' hot':'');sek.textContent=Math.ceil(l);Stadion.fortschritt(1-l/T);jede?.(T-l);
    if(l<=0){onEnd();return}raf=requestAnimationFrame(tick)};
  tick();
}
function tafelSpiel(){
  tafel.innerHTML=`<h1 class="vh">Flutlicht</h1><div class="werte"><div>Marktwert<b id="sc">${mw(total(S))}</b></div><div>Frage<b>${S.i+1}/${S.ids.length}</b></div><div>Zeit<b id="sek">${T}</b></div></div>
  <div class="unten" id="unten"><div class="timer" id="tm" aria-hidden="true">${'<i></i>'.repeat(20)}</div></div>`;
}
// Jede Antwortstufe hat eine eigene Szene im Stadion. Der Ruf kommt erst, wenn der Ball drin (oder weg) ist
const RUF={perfekt:'Traumtor!',stark:'Hammer-Tor!',gut:'Frech gelupft!',knapp:'Abgestaubt!',schwach:'Pfosten!',daneben:'Gehalten!',aus:'Zeit ist um!'};
function tafelRuf(art,p){
  const unten=document.getElementById('unten'),sc=document.getElementById('sc'),bis=total(S),von=bis-p,a=performance.now(),warte=Stadion.wartezeit(art)*1000;
  unten.innerHTML='';sc.textContent=mw(von);
  setTimeout(()=>{unten.innerHTML=`<div class="ruf${art=='daneben'||art=='aus'?' schlecht':''}">${RUF[art]}</div>`},warte);
  if(!p||wenigBewegung.matches){sc.textContent=mw(bis);return}
  const z=()=>{if(!sc.isConnected)return;const u=Math.min(1,Math.max(0,(performance.now()-a-warte)/700));sc.textContent=mw(!u?von:u<1?Math.round((von+(bis-von)*u)/2)*2:bis);if(u<1)requestAnimationFrame(z)};z();
}
function schuss(art,p){Stadion.schuss(art,hell());tafelRuf(art,p);Ton[art]()}
// Erst die Szene zeigen, dann auf kleinen Bildschirmen zum Weiter-Knopf rücken, außer man hat selbst schon gescrollt
function zeigWeiter(){
  const nx=document.getElementById('nx');nx.onclick=next;nx.focus({preventScroll:true});nachOben();
  setTimeout(()=>{if(nx.isConnected&&scrollY<4)nx.scrollIntoView({block:'nearest',behavior:wenigBewegung.matches?'auto':'smooth'})},wenigBewegung.matches?0:2600);
}
const abseits=()=>{Stadion.abseits();Ton.abseits()};
const fuss=()=>`<div class="leiste"><button class="knopf" data-menue>Menü</button><button class="knopf" data-ton></button></div>`;
function fertig(){
  app.querySelectorAll('[data-menue]').forEach(b=>b.onclick=menu);
  app.querySelectorAll('[data-ton]').forEach(b=>{const l=()=>b.textContent='Ton: '+(Ton.an?'an':'aus');l();b.onclick=()=>{Ton.schalte();l()}});
  Stadion.layout();
}

// ---------- Menü ----------
const pokal=(f)=>{const c=f>=.85?['#ffe27a','#fffdf0']:f>=.65?['#f4f7ff','#8fa4ee']:f>=.35?['#5c74d6','#b4c0f2']:null;
  return `<svg viewBox="0 0 12 12" aria-hidden="true">${c?`<path fill="${c[0]}" d="M3 0h6v1h3v3h-1v1h-2v1h-1v1h-1v2h1v1h1v2H3v-2h1V9h1V7H4V6H3V5H1V4H0V1h3zM1 2v2h2V2zM9 2v2h2V2z"/><path fill="${c[1]}" d="M4 1h1v4H4z"/>`:'<path fill="#2a3576" d="M3 0h6v1h3v3h-1v1h-2v1h-1v1h-1v2h1v1h1v2H3v-2h1V9h1V7H4V6H3V5H1V4H0V1h3zM1 2v2h2V2zM9 2v2h2V2z"/>'}</svg>`};
const stufe=f=>f>=.85?'Gold':f>=.65?'Silber':f>=.35?'Blau':'';
// Kleine Bilder, die den Modus zeigen: viele oder ein einzelner Fan, Ball am Anfang oder Ende der Zeitleiste
const modusBild=id=>{const an='#ffe27a',aus='#4a58a8',R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;let s='';
  if(id=='pop'||id=='rare'){for(let i=0;i<16;i++){const x=2+i%8*8,y=1+(i/8|0)*12,ja=id=='pop'?![0,7,11].includes(i):i==10,f=ja?an:aus;s+=`<g${ja?` class="an" style="animation-delay:${i%4*.12}s"`:''}>${R(x+1,y,3,3,f)+R(x,y+4,5,5,f)}</g>`}}
  else{const alt=id=='old';s=R(2,17,60,2,aus);for(let i=0;i<6;i++)s+=R(2+i*11.6|0,14,2,8,aus);
    const x=alt?2:60;s+=R(x,2,2,20,'#f4f7ff')+(alt?R(4,2,9,3,an)+R(4,5,6,3,an):R(51,2,9,3,an)+R(54,5,6,3,an));
    s+=`<g class="${alt?'rollalt':'rollneu'}">${R(alt?8:50,11,6,4,'#f4f7ff')+R(alt?9:51,10,4,6,'#f4f7ff')+R(alt?10:52,12,2,2,'#0c1133')}</g>`}
  return `<svg class="bild" viewBox="0 0 64 24" aria-hidden="true">${s}</svg>`};
function menu(){
  cancelAnimationFrame(raf);S={v:'menu'};save();Stadion.menue();tafel.dataset.tag=Tagesquiz.heute();
  const best=store.get(),zeiger=icon(ball,'currentColor','ball'),tag=ansicht=='tag',st=Tagesquiz.stand(),serie=Tagesquiz.serie(),alleModi=MODES;
  const offen=alleModi.filter(c=>st.m[c.id]?.v!='res').length;
  const heuteText=c=>{const d=st.m[c.id];return !d?'':d.v=='res'?'Heute '+mw(total(d)):'Weiterspielen'};
  const wert=c=>tag?`<span class="wert">${heuteText(c)||'Noch offen'}</span>`:best[c.id]?`<span class="wert">Rekord ${mw(best[c.id])}</span>`:'';
  const zu=c=>tag&&st.m[c.id]?.v=='res'?' erledigt':'';
  tafel.innerHTML='<h1>Flutlicht</h1><p class="unter">Das Fußball-Quiz</p>';
  app.innerHTML=`<div class="fenster menue">
  <div class="reiter" role="group" aria-label="Spielart"><button data-ansicht="tag" aria-pressed="${tag}">Tagesquiz</button><button data-ansicht="frei" aria-pressed="${!tag}">Freies Spiel</button></div>
  <p class="taginfo">${tag?`<b>${Tagesquiz.datum(st.tag)}</b><span>${offen?`${4-offen} von 4 gespielt`:'Alles gespielt!'}${serie?` · Serie: ${serie} ${serie==1?'Tag':'Tage'}`:''}</span><span>Neue Fragen in <span id="rest">${Tagesquiz.rest()}</span></span>`:'<span>Zufällige Fragen, so oft du willst</span>'}</p>
  ${tag?'':`<button class="wahl gross sel" data-cat="mix">${zeiger}<span>Anpfiff</span><small>Zufallsmix: 7 Fragen aus allen Themen${best.mix?`<br>Bestwert ${mw(best.mix)}`:''}</small></button>
  <h2 class="gruppe"><span class="feld" aria-hidden="true"><i></i></span>Spieler erraten<small>5 Spieler, je 45 Sekunden</small></h2>
  <div class="kacheln eine"><button class="wahl kachel" data-cat="weg">${zeiger}<span class="name">Karrierepfad</span><small>Welcher Spieler hatte diese Stationen?</small><span class="bsp pfad-bsp"><span>1. FC Köln</span><span>FC Bayern</span><span>FC Arsenal</span><b>Wer?</b></span>${wert(KARRIERE)}</button></div>`}
  <h2 class="gruppe"><span class="feld" aria-hidden="true"><i></i></span>Selbst antworten<small>5 Fragen, je 30 Sekunden</small></h2>
  <div class="kacheln">${MODES.map(m=>`<button class="wahl kachel${zu(m)}${tag&&m==MODES[0]?' sel':''}" data-mode="${m.id}">${zeiger}${modusBild(m.id)}<span class="name">${m.name}</span><small>${m.sub}</small><span class="bsp">${m.bsp[0]}<b>${m.bsp[1]}</b></span>${wert(m)}</button>`).join('')}</div>
  ${tag?'':`<h2 class="gruppe"><span class="vier" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Aus vier wählen<small>7 Fragen, je 20 Sekunden</small></h2>
  <div class="kacheln">${CATS.map(c=>`<button class="wahl kachel thema" data-cat="${c.id}">${zeiger}${icon(c.ic,'#ffe27a','gross-ic')}<span class="name">${c.name}</span><small>${c.sub}</small>${wert(c)}</button>`).join('')}</div>`}</div>
  <div class="leiste"><button class="knopf" id="howb" aria-expanded="false" aria-controls="how">So geht's</button><button class="knopf" id="vitb" aria-expanded="false" aria-controls="vit">Vitrine</button><button class="knopf" data-ton></button></div>
  <div class="fenster text" id="how" hidden><h2>So geht's</h2><ul>
  <li><b>Der Angriff:</b> Jede Frage ist ein Angriff. Triffst du, steigt dein Marktwert und im Stadion gehen mehr Lampen an.</li>
  <li><b>Vom Traumtor bis zur Parade:</b> Je besser die Antwort, desto schöner der Abschluss: Fallrückzieher, Gewaltschuss, Lupfer, Abstauber oder nur der Pfosten. Falsche Antworten hält der Torwart, und wenn die Zeit abläuft, grätscht dir ein Verteidiger den Ball weg. Bei ungültigen Eingaben hebt der Linienrichter die Fahne.</li>
  <li><b>Tagesquiz:</b> Häufigste, Seltenste, Älteste und Neueste haben jeden Tag fünf neue Fragen, für alle dieselben. Du kannst jeden Modus nur einmal am Tag spielen, und die Uhr läuft auch weiter, wenn du die Seite verlässt. Um Mitternacht deutscher Zeit gibt es neue Fragen.</li>
  <li><b>Freies Spiel:</b> Zufällige Fragen, so oft du willst. Die Fragen aus dem heutigen Tagesquiz kommen dort nicht vor.</li>
  <li><b>Selbst antworten:</b> Tippe eine gültige Antwort ein, dafür hast du 30 Sekunden. Ungültige Antworten werden abgelehnt, du darfst es nochmal versuchen, solange die Zeit läuft. Kleine Tippfehler sind okay.</li>
  <li><b>Häufigste / Seltenste:</b> Marktwert danach, wie oft Fußballfans eine Antwort geben würden (unsere Schätzung). Die häufigste bzw. seltenste Antwort steigert deinen Marktwert um 25 Mio. €.</li>
  <li><b>Älteste / Neueste:</b> Marktwert nach Platz in der Zeitleiste, die Frage sagt, welches Jahr zählt.</li>
  <li><b>Karrierepfad:</b> Errate den Spieler an seinen Vereinen. Die Stationen erscheinen nach und nach. Je früher du ihn erkennst, desto mehr steigt dein Marktwert. Falsche Tipps kosten nur Zeit, der Nachname reicht.</li>
  <li><b>Aus vier wählen:</b> 20 Sekunden pro Frage. Richtig bringt 10 Mio. € plus bis zu 15 Mio. € Tempo-Bonus.</li>
  <li><b>Tastatur:</b> Pfeiltasten wählen, Enter bestätigt. Bei vier Antworten gehen auch die Tasten 1 bis 4.</li></ul></div>
  <div class="fenster text" id="vit" hidden><h2>Deine Vitrine</h2>Für jeden Modus steht hier ein Pokal: Blau ab 35 %, Silber ab 65 % und Gold ab 85 % des höchsten Marktwerts.
  <div class="regal">${[MIX,KARRIERE,...MODES,...CATS].map(c=>{const p=best[c.id]||0,f=p/maxOf(c.id);return `<div class="fach${p?' hat':''}">${pokal(f)}<span>${c.name}<b>${p?mw(p):'Noch offen'}</b>${stufe(f)?`<i class="vh">Pokal in ${stufe(f)}</i>`:''}</span></div>`}).join('')}</div></div>`;
  const alle=[...app.querySelectorAll('.wahl')],zeig=b=>alle.forEach(x=>x.classList.toggle('sel',x==b));
  alle.forEach(b=>{b.onfocus=()=>zeig(b);b.onmouseenter=()=>zeig(b);b.onclick=()=>{const id=b.dataset.mode||b.dataset.cat;ansicht=='tag'?startTag(id):b.dataset.mode?startS(id):id=='weg'?startK():start(id)}});
  app.querySelectorAll('[data-ansicht]').forEach(b=>b.onclick=()=>{ansicht=b.dataset.ansicht;menu();app.querySelector(`[data-ansicht="${ansicht}"]`).focus({preventScroll:true})});
  [['howb','how'],['vitb','vit']].forEach(([k,z],n,l)=>document.getElementById(k).onclick=()=>{l.forEach(([k2,z2])=>{const e=document.getElementById(z2);e.hidden=z2!=z||!e.hidden;document.getElementById(k2).setAttribute('aria-expanded',!e.hidden)});
    const e=document.getElementById(z);if(!e.hidden)e.scrollIntoView({block:'nearest',behavior:wenigBewegung.matches?'auto':'smooth'})});
  fertig();
}

// ---------- Tagesquiz ----------
function startTag(id){
  const d=Tagesquiz.spiel(id);
  if(d){const{bis,...s}=d;S=s;if(S.v=='res')return result();
    const left=bis?Math.max(0,(bis-Date.now())/1000):0;return askS(Math.min(30,left))}
  const tag=Tagesquiz.heute(),ids=Tagesquiz.plan(tag)[id];
  S={v:'s',cat:id,tag,ids,i:0,res:[],pick:null,draft:''};
  Ton.pfiff();askS(30);
}
// Im freien Spiel bleiben die Fragen des heutigen Tagesquiz außen vor
const heutige=()=>new Set(Object.values(Tagesquiz.plan(Tagesquiz.heute())).flat());
setInterval(()=>{const r=document.getElementById('rest');if(!r)return;if(document.getElementById('tafel').dataset.tag!=Tagesquiz.heute())menu();else r.textContent=Tagesquiz.rest()},15000);

// ---------- Umfrage-Modi ----------
const nachOben=()=>scrollTo(0,0);
function startS(mode){
  const m=modeOf(mode),h=heutige(),pool=SV.map((s,i)=>i).filter(i=>!h.has(i)&&SV[i].a.every(a=>a[m.key]!=null));
  S={v:'s',cat:mode,ids:shuf(pool).slice(0,5),i:0,res:[],pick:null,draft:''};
  Ton.pfiff();askS(30);
}
function askS(left){
  cancelAnimationFrame(raf);T=30;nachOben();
  const m=modeOf(S.cat),sv=SV[S.ids[S.i]];
  tafelSpiel();Stadion.frage(hell());
  app.innerHTML=`<div class="q"><div><small>${modusBild(m.id)}<span>${m.name} Antwort: ${m.rule}</span></small>${esc(sv.q)}${m.key=='y'&&sv.h?`<em>${esc(sv.h)}</em>`:''}</div></div>
  <div><form class="guess" id="f"><input id="g" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Deine Antwort …" aria-label="Deine Antwort" maxlength="60"><button class="knopf go">Schuss</button></form>
  <p class="msg" id="msg" role="status"></p><div id="fb"></div></div>${fuss()}`;
  fertig();
  const g=document.getElementById('g');g.value=S.draft||'';
  g.oninput=()=>{S.draft=g.value;save()};
  document.getElementById('f').onsubmit=e=>{e.preventDefault();if(S.pick!=null)return;
    const i=match(sv,g.value),msg=document.getElementById('msg');
    if(i<0){if(g.value.trim())abseits();msg.textContent=g.value.trim()?`„${g.value.trim()}“ zählt hier nicht – versuch's nochmal.`:'Tippe zuerst eine Antwort ein.';g.classList.remove('shake');void g.offsetWidth;g.classList.add('shake');g.select();return}
    pickS(i)};
  if(S.pick!=null){revealS();return}
  g.focus({preventScroll:true});
  runTimer(left,()=>pickS(-1));save();
}
function pickS(ai){
  if(S.pick!=null||S.v!='s')return;
  cancelAnimationFrame(raf);
  const m=modeOf(S.cat),sv=SV[S.ids[S.i]];
  let p=0,rank=null;
  if(ai>=0){
    const vs=vals(sv,m),v=vs[ai];rank=vs.filter(x=>(x-v)*m.dir<0).length;
    p=m.key=='y'?Math.round(100*(sv.a.length-rank)/sv.a.length):Math.round(100*Math.sqrt(m.dir<0?v/Math.max(...vs):Math.min(...vs)/v))}
  const r=RATE2.find(x=>ai>=0?p>=x[0]&&x[0]>0:x[0]==0);
  S.pick=ai;S.res.push({p,r:r[2],lab:r[1],ok:ai>=0,si:S.ids[S.i],ai,rank});
  revealS();save();
}
function revealS(){
  const m=modeOf(S.cat),sv=SV[S.ids[S.i]],r=S.res[S.i],g=document.getElementById('g');
  g.disabled=true;document.getElementById('f').hidden=true;document.getElementById('msg').textContent='';
  schuss(r.ai<0?'aus':r.r,r.p);
  const vs=vals(sv,m),sorted=sv.a.map((a,i)=>({...a,i,v:vs[i]})).sort((x,y)=>(x.v-y.v)*m.dir),sum=vs.reduce((s,x)=>s+x,0),vmax=Math.max(...vs);
  const rk=a=>vs.filter(x=>(x-a.v)*m.dir<0).length+1;
  const pct=v=>{const x=v/sum*100;return x<1?'<1 %':'≈'+Math.round(x)+' %'};
  const show=sorted.slice(0,5);const mine=sorted.find(a=>a.i===r.ai);
  const row=a=>`<li class="${a.i===r.ai?'me':''}"><span class="n">${rk(a)}.</span><span>${esc(a.n)}</span><span class="t"><i style="width:${m.key=='w'?a.v/vmax*100:100-(rk(a)-1)/sv.a.length*100}%"></i></span><span class="v">${m.key=='w'?pct(a.v):a.y}</span></li>`;
  const last=S.i==S.ids.length-1;
  document.getElementById('fb').innerHTML=`<div class="fenster fb"><div class="rate r-${r.r}">${r.lab}<small>+${mw(r.p)}</small></div>
  <p>${r.ai<0?'Zeit abgelaufen – keine Antwort.':`<b>${esc(sv.a[r.ai].n)}</b>${m.key=='y'?` (${sv.a[r.ai].y})`:''} – Platz ${r.rank+1} von ${sv.a.length} gültigen Antworten.`}</p>
  <ol class="rank">${show.map(row).join('')}${mine&&!show.includes(mine)?'<li class="gap">…</li>'+row(mine):''}</ol>
  ${m.key=='w'?'<p class="small">Anteile: unsere Schätzung, wie oft Fußballfans diese Antwort geben.</p>':''}</div>
  <button class="knopf go next" id="nx">${last?'Zum Ergebnis':'Weiter'}</button>`;
  zeigWeiter();
}

// ---------- Karrierepfad ----------
// Zwei leichte, zwei mittlere und ein schwerer Spieler, in dieser Reihenfolge
function startK(){
  const aus=(l,n)=>shuf(KP.map((_,i)=>i).filter(i=>KP[i].l==l)).slice(0,n);
  S={v:'k',cat:'weg',ids:[...aus(1,2),...aus(2,2),...aus(3,1)],i:0,res:[],pick:null,draft:''};
  Ton.pfiff();askK(45);
}
// Die erste Station ist sofort zu sehen, die letzte nach 60 % der Zeit
const sichtbar=(n,sek)=>n<2?n:Math.min(n,1+Math.floor(sek/(45*.6/(n-1))));
// Auf schmalen Bildschirmen rückt die Seite zur Frage, damit Eingabe und Stationen zusammen zu sehen sind
const schmal=matchMedia('(max-width:640px)');
function askK(left){
  cancelAnimationFrame(raf);T=45;nachOben();
  const k=KP[S.ids[S.i]];
  tafelSpiel();Stadion.frage(hell());
  app.innerHTML=`<div class="q kq"><div><small>${icon(KARRIERE.ic)}Karrierepfad<span id="ks" aria-hidden="true"></span></small>Welcher Spieler ist das?</div></div>
  <div><form class="guess" id="f"><input id="g" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Name des Spielers …" aria-label="Name des Spielers" maxlength="60"><button class="knopf go">Schuss</button></form>
  <p class="msg" id="msg" role="status"></p><div id="fb"></div></div>
  <ol class="fenster pfad" aria-label="Stationen" aria-live="polite">${k.s.map(x=>{const[j,v]=x.split('|');return `<li class="zu"><span class="jahr">${j.endsWith('–')?'seit '+j.slice(0,-1):j}</span><span class="verein" data-v="${esc(v)}">? ? ?</span></li>`}).join('')}</ol>
  <div class="leiste"><button class="knopf" id="auf">Auflösen</button><button class="knopf" data-menue>Menü</button><button class="knopf" data-ton></button></div>`;
  fertig();
  const g=document.getElementById('g');g.value=S.draft||'';g.oninput=()=>{S.draft=g.value;save()};
  document.getElementById('auf').onclick=()=>pickK(false);
  document.getElementById('f').onsubmit=e=>{e.preventDefault();if(S.pick!=null)return;
    if(match(k,g.value)>=0)return pickK(true);
    if(g.value.trim())abseits();
    document.getElementById('msg').textContent=g.value.trim()?`„${g.value.trim()}“ ist es nicht. Rate weiter!`:'Tippe zuerst einen Namen ein.';g.classList.remove('shake');void g.offsetWidth;g.classList.add('shake');g.select()};
  if(S.pick!=null){revealK();return}
  g.focus({preventScroll:true});
  if(schmal.matches)scrollTo(0,app.getBoundingClientRect().top+scrollY-8);
  const ks=document.getElementById('ks');
  runTimer(left,()=>pickK(false,true),sek=>{aufdecken(sichtbar(k.s.length,sek));ks.textContent=`noch ${Math.ceil(T-sek)} s`});save();
}
function aufdecken(n){app.querySelectorAll('.pfad li.zu').forEach(li=>{if([...li.parentNode.children].indexOf(li)>=n)return;li.classList.remove('zu');const v=li.lastElementChild;v.textContent=v.dataset.v})}
function pickK(ok,zeit){
  if(S.pick!=null||S.v!='k')return;
  cancelAnimationFrame(raf);
  const left=Math.max(0,T-(performance.now()-t0)/1000),p=ok?Math.min(100,40+Math.round(60*left/T)):0;
  const r=RATE.find(x=>ok?p>=x[0]&&x[0]>0:x[0]==0);
  S.pick=ok?1:0;S.res.push({p,r:r[2],lab:r[1],ok,ki:S.ids[S.i],to:!!zeit});
  revealK();save();
}
function revealK(){
  const k=KP[S.ids[S.i]],r=S.res[S.i];
  document.getElementById('g').disabled=true;document.getElementById('f').hidden=true;document.getElementById('msg').textContent='';document.getElementById('auf').hidden=true;document.getElementById('ks').textContent='';
  aufdecken(99);schuss(r.to?'aus':r.r,r.p);
  document.getElementById('fb').innerHTML=`<div class="fenster fb"><div class="rate r-${r.r}">${r.lab}<small>+${mw(r.p)}</small></div><p>${r.to?'Zeit abgelaufen! ':''}${r.ok?'Richtig, das ist':'Gesucht war'} <b>${esc(k.n)}</b>.</p></div>
  <button class="knopf go next" id="nx">${S.i==S.ids.length-1?'Zum Ergebnis':'Weiter'}</button>`;
  zeigWeiter();
}

// ---------- Wissensquiz ----------
function start(cat){
  const pool=cat=='mix'?Object.keys(Q).flatMap(k=>Q[k].map((_,i)=>k+':'+i)):Q[cat].map((_,i)=>cat+':'+i);
  const ids=shuf(pool).slice(0,7);
  S={v:'q',cat,ids,ord:ids.map(()=>shuf([0,1,2,3])),i:0,res:[],pick:null};
  Ton.pfiff();ask(20);
}
function ask(left){
  cancelAnimationFrame(raf);T=20;nachOben();
  const q=qOf(S.ids[S.i]),ord=S.ord[S.i],c=catOf(S.cat);
  tafelSpiel();Stadion.frage(hell());
  app.innerHTML=`<div class="q"><div><small>${icon(c.ic)}${esc(c.name)}</small>${esc(q[0])}</div></div>
  <div><div class="ans">${ord.map((o,k)=>`<button class="a" data-k="${k}"><span class="k">${k+1}</span><span>${esc(q[1][o])}</span></button>`).join('')}</div>
  <div id="fb"></div></div>${fuss()}`;
  fertig();
  app.querySelectorAll('.a').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  if(S.pick!=null){reveal();return}
  runTimer(left,()=>pick(-1));save();
}
function pick(k){
  if(S.pick!=null||S.v!='q')return;
  cancelAnimationFrame(raf);
  const left=Math.max(0,T-(performance.now()-t0)/1000),ok=k>=0&&S.ord[S.i][k]===0;
  const p=ok?Math.min(100,40+Math.round(60*left/T)):0;
  const r=RATE.find(x=>ok?p>=x[0]&&x[0]>0:x[0]==0);
  S.pick=k;S.res.push({p,r:r[2],lab:r[1],ok,ref:S.ids[S.i],to:k<0});
  reveal();save();
}
function reveal(){
  const q=qOf(S.ids[S.i]),ord=S.ord[S.i],r=S.res[S.i];
  app.querySelectorAll('.a').forEach((b,k)=>{b.disabled=true;b.classList.add(ord[k]===0?'right':k===S.pick?'wrong':'dim')});
  schuss(r.to?'aus':r.r,r.p);
  const last=S.i==S.ids.length-1;
  document.getElementById('fb').innerHTML=`<div class="fenster fb"><div class="rate r-${r.r}">${r.lab}<small>+${mw(r.p)}</small></div><p>${r.to?'Zeit abgelaufen! ':''}${r.ok?'':'Richtig wäre: <b>'+esc(q[1][0])+'</b>. '}${esc(q[2])}</p></div>
  <button class="knopf go next" id="nx">${last?'Zum Ergebnis':'Weiter'}</button>`;
  zeigWeiter();
}

function next(){
  if(S.i<S.ids.length-1){S.i++;S.pick=null;S.draft='';S.v=='s'?askS(30):S.v=='k'?askK(45):ask(20)}else result()}

function result(){
  cancelAnimationFrame(raf);
  const surv=!!modeOf(S.cat);S.v='res';S.surv=surv;
  const sc=total(S),max=S.ids.length*100,c=catOf(S.cat),tag=S.tag?'Tagesquiz vom '+Tagesquiz.datum(S.tag):'',best=store.get(),rec=sc>(best[S.cat]||0);
  const neuesEnde=!S.saved;if(!S.saved){S.rekord=rec&&sc>0;if(rec){best[S.cat]=sc;store.set(best)}}S.saved=1;save();
  const f=sc/max,name=surv?c.name+' Antwort':c.name;
  const title=f>=.85?'Weltstar – Rekordtransfer!':f>=.65?'Topklub-Kandidat':f>=.35?'Solider Bundesligaprofi':f>0?'Leihspieler – Kopf hoch!':'Ablösefrei';
  const sub=surv?`${S.res.filter(r=>r.p==100).length}× Platz 1`:`${S.res.filter(r=>r.ok).length} von ${S.ids.length} ${S.cat=='weg'?'erkannt':'richtig'}`;
  if(neuesEnde)Ton.ende();nachOben();Stadion.ende(hell(),f>=.65);
  tafel.innerHTML=`<h1 class="vh">Flutlicht</h1><div class="werte"><div>Marktwert von höchstens ${mw(max)}<b>${mw(sc)}</b></div></div><div class="unten"><div class="ruf">Abpfiff</div></div>`;
  app.innerHTML=`<div class="fenster res"><h2>${title}</h2>${tag?`<p>${tag}</p>`:''}<p>${esc(name)}: ${sub}</p>${S.rekord?'<p class="rekord">Neuer Bestwert!</p>':''}
  <div class="sq">${S.res.map(r=>`<i style="background:${RCOL[r.r]}" title="${r.lab}"></i>`).join('')}</div>
  <div class="leiste"><button class="knopf${tag?'':' go'}" id="again">${tag?'Frei weiterspielen':'Nochmal'}</button><button class="knopf${tag?' go':''}" id="home">${tag?'Weitere Tagesquiz':'Menü'}</button><button class="knopf" id="cp">Ergebnis kopieren</button></div>
  ${tag?`<p class="taginfo"><span>Neue Fragen in ${Tagesquiz.rest()}</span></p>`:''}<ul class="list">${S.res.map(r=>{if(surv){const sv=SV[r.si];return `<li><i style="background:${RCOL[r.r]}"></i><span>${esc(sv.q)}<small>${r.ai<0?'Keine Antwort':`${esc(sv.a[r.ai].n)} · Platz ${r.rank+1} von ${sv.a.length}`}</small></span><b>+${mw(r.p)}</b></li>`}
    if(r.ki!=null){const k=KP[r.ki];return `<li><i style="background:${RCOL[r.r]}"></i><span>${esc(k.n)}<small>${k.s.length} Stationen${r.ok?'':', nicht erkannt'}</small></span><b>+${mw(r.p)}</b></li>`}
    const q=qOf(r.ref);return `<li><i style="background:${RCOL[r.r]}"></i><span>${esc(q[0])}<small>${esc(q[1][0])}</small></span><b>+${mw(r.p)}</b></li>`}).join('')}</ul></div>`;
  document.getElementById('again').onclick=()=>surv?startS(S.cat):S.cat=='weg'?startK():start(S.cat);
  document.getElementById('home').onclick=menu;fertig();document.getElementById(tag?'home':'again').focus({preventScroll:true});
  document.getElementById('cp').onclick=async e=>{const t=`Flutlicht · ${tag?tag+' · ':''}${name}: Marktwert ${mw(sc)} (max. ${mw(max)})\n${S.res.map(r=>RE[r.r]).join('')}`;
    try{await navigator.clipboard.writeText(t);e.target.textContent='Kopiert!'}catch(x){e.target.textContent='Kopieren nicht möglich'}};
}

// ---------- Tastatur ----------
addEventListener('keydown',e=>{
  if(e.target.tagName=='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;
  if(S.v=='q'&&S.pick==null&&/^[1-4]$/.test(e.key))return pick(+e.key-1);
  if((S.v=='q'||S.v=='s'||S.v=='k')&&S.pick!=null&&e.key=='Enter'&&document.activeElement==document.body)return next();
  const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(!d||S.v=='res'&&d[1])return;
  const alle=[...app.querySelectorAll('button:not(:disabled)')].filter(b=>b.offsetParent);if(!alle.length)return;
  e.preventDefault();
  const jetzt=alle.includes(document.activeElement)?document.activeElement:app.querySelector('.wahl.sel');
  if(!jetzt){alle[0].focus();return}
  const m=b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},[x,y]=m(jetzt);let wer=null,wert=1e9;
  for(const b of alle){if(b==jetzt)continue;const[u,v]=m(b),vor=(u-x)*d[0]+(v-y)*d[1],quer=Math.abs((u-x)*d[1])+Math.abs((v-y)*d[0]);if(vor<8||d[0]&&quer>30)continue;const w=vor+quer*(d[1]?.35:2);if(w<wert){wert=w;wer=b}}
  if(wer){wer.focus();Ton.wahl()}
});

// ---------- Start / Wiederherstellen ----------
const boot=d=>{
  try{
    if(d&&d.v=='q'&&d.ids){S=d;ask(d.left??20)}
    else if(d&&d.v=='s'&&d.ids&&SV[d.ids[0]]){S=d;askS(d.left??30)}
    else if(d&&d.v=='k'&&d.ids&&KP[d.ids[0]]){S=d;askK(d.left??45)}
    else if(d&&d.v=='res'&&d.res){S=d;result()}
    else menu();
  }catch(e){menu()}
};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
