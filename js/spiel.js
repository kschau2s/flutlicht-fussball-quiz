// Flutlicht – Spiellogik: Antworterkennung, Modi, Wertung, Bildschirme
{
const nz=s=>s.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').replace(/[^a-z0-9]/g,'');
SV.forEach(s=>s.a=s.a.map(t=>{const [n,w,y,al]=t.split('|'),k=new Set([nz(n),...(al||'').split(';').filter(Boolean).map(nz)]);
  if(s.p){const last=n.split(' ').pop();if(last.length>=3)k.add(nz(last))}return{n,key:nz(n),w:+w,y:y?+y:null,k:[...k]}}));
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=c}return p[b.length]};
const match=(sv,txt)=>{const s=nz(txt);if(!s)return -1;let bi=-1,bd=99;
  sv.a.forEach((a,i)=>a.k.forEach(k=>{const d=k==s?0:lev(k,s);if(d<bd){bd=d;bi=i}}));
  return bd<=(s.length>=8?2:s.length>=5?1:0)?bi:-1};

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
 {id:'pop',name:'Häufigste',sub:'Sag, was alle sagen',rule:'Die bekannteste Antwort gewinnt',key:'w',dir:-1,c:'c1',ic:bars,col:'#2a1f14'},
 {id:'rare',name:'Seltenste',sub:'Gültig, aber exotisch',rule:'Die unbekannteste gültige Antwort gewinnt',key:'w',dir:1,c:'c2',ic:gem,col:'#9fd8ea'},
 {id:'old',name:'Älteste',sub:'Je früher, desto besser',rule:'Die früheste Antwort gewinnt',key:'y',dir:1,c:'c3',ic:glass,col:'#fff1d6'},
 {id:'new',name:'Neueste',sub:'Je jünger, desto besser',rule:'Die jüngste Antwort gewinnt',key:'y',dir:-1,c:'c4',ic:bolt,col:'#f2c14e'}];
const CATS=[
 {id:'bl',name:'Bundesliga',c:'c1',ic:ball,col:'#2a1f14'},
 {id:'wm',name:'WM & EM',c:'c2',ic:cup,col:'#f2c14e'},
 {id:'leg',name:'Legenden',c:'c3',ic:star,col:'#fff1d6'},
 {id:'eu',name:'Europa',c:'c4',ic:net,col:'#f0dcae'}];
const MIX={id:'mix',name:'Zufallsmix'};
const RATE=[[90,'Perfekt','perfekt'],[75,'Stark','stark'],[60,'Gut','gut'],[1,'Knapp','knapp'],[0,'Daneben','daneben']];
const RATE2=[[100,'Perfekt','perfekt'],[75,'Exzellent','stark'],[50,'Stark','gut'],[25,'Okay','knapp'],[1,'Schwach','schwach'],[0,'Daneben','daneben']];
const RCOL={perfekt:'#f2c14e',stark:'#7cc48e',gut:'#4f9a64',knapp:'#24506a',schwach:'#7a5f45',daneben:'#c25b4d'};
const RE={perfekt:'🟨',stark:'🟩',gut:'🟩',knapp:'🟦',schwach:'🟫',daneben:'🟥'};
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const icon=(r,c)=>`<svg class="ic" viewBox="0 0 8 8" aria-hidden="true">${r.map((l,y)=>[...l].map((ch,x)=>ch=='#'?`<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`:'').join('')).join('')}</svg>`;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(){try{return JSON.parse(localStorage.getItem('flutlicht-best'))||{}}catch(e){return{}}},set(v){try{localStorage.setItem('flutlicht-best',JSON.stringify(v))}catch(e){}}};
const modeOf=id=>MODES.find(m=>m.id==id);
const catOf=id=>modeOf(id)||CATS.find(c=>c.id==id)||MIX;
const qOf=ref=>{const [c,i]=ref.split(':');return Q[c][+i]};
const mw=p=>{const e=p*250000;return e>=1e6?(e/1e6).toLocaleString('de-DE',{maximumFractionDigits:2})+' Mio. €':e>0?(e/1e3).toLocaleString('de-DE')+' Tsd. €':'0 €'};
const total=S=>S.res.reduce((a,r)=>a+r.p,0);
const maxOf=id=>(modeOf(id)?5:7)*100;
let S={v:'menu'},raf=0,t0=0,T=20;

function save(){window.claude?.hot?.snapshot?.(()=>({...S,left:S.pick==null&&(S.v=='q'||S.v=='s')?Math.max(0,T-(performance.now()-t0)/1000):null}))}

function runTimer(left,onEnd){
  t0=performance.now()-(T-left)*1000;
  const segs=[...document.querySelectorAll('#tm i')],tm=document.getElementById('tm');
  const tick=()=>{const l=Math.max(0,T-(performance.now()-t0)/1000),n=Math.ceil(l/T*20);
    segs.forEach((s,i)=>s.classList.toggle('on',i<n));tm.className='timer'+(l<T/4?' hot':l<T/2?' warn':'');
    if(l<=0){onEnd();return}raf=requestAnimationFrame(tick)};
  tick();
}

function menu(){
  cancelAnimationFrame(raf);S={v:'menu'};save();
  const best=store.get();
  app.innerHTML=`<h3 class="sec">Umfrage-Modi <small>Freie Antwort · 5 Fragen · 30 Sekunden</small></h3>
  <div class="tiles">${MODES.map(m=>`<button class="tile ${m.c}" data-mode="${m.id}">${icon(m.ic,m.col)}<h2>${m.name}</h2><span>${m.sub}</span><small>Best ${mw(best[m.id]||0)}</small></button>`).join('')}</div>
  <h3 class="sec">Wissensquiz <small>Multiple Choice · 7 Fragen · 20 Sekunden</small></h3>
  <div class="tiles sm">${CATS.map(c=>`<button class="tile ${c.c}" data-cat="${c.id}">${icon(c.ic,c.col)}<h2>${c.name}</h2><small>Best ${mw(best[c.id]||0)}</small></button>`).join('')}</div>
  <div class="pills"><button class="pill go" data-cat="mix">${icon(ball,'#2a1f14')} Zufallsmix</button><button class="pill" id="howb">So geht's</button></div>
  <div class="how" id="how" hidden><ul>
  <li><b>Umfrage-Modi:</b> Tippe eine gültige Antwort ein. Ungültige Antworten werden abgelehnt, du darfst es nochmal versuchen, solange die Zeit läuft. Kleine Tippfehler sind okay.</li>
  <li><b>Häufigste / Seltenste:</b> Marktwert danach, wie oft Fußballfans eine Antwort geben würden (unsere Schätzung). Die häufigste bzw. seltenste Antwort steigert deinen Marktwert um 25 Mio. €.</li>
  <li><b>Älteste / Neueste:</b> Marktwert nach Platz in der Zeitleiste, die Frage sagt, welches Jahr zählt.</li>
  <li><b>Wissensquiz:</b> Richtig bringt 10 Mio. € plus bis zu 15 Mio. € Tempo-Bonus. Tasten 1–4 gehen auch.</li></ul></div>
  <div class="best"><h3 class="px">Deine Bestwerte</h3>${[...MODES,...CATS,MIX].map((c,i)=>`<div class="row"><span>${c.name}${modeOf(c.id)?' Antwort':''}</span><div class="track"><i style="width:${(best[c.id]||0)/maxOf(c.id)*100}%;background:${c.id=='mix'?'#f2c14e':`var(--${['cream','teal','brick','plum'][i%4]})`}"></i></div><b>${mw(best[c.id]||0)}</b></div>`).join('')}</div>`;
  app.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>start(b.dataset.cat));
  app.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>startS(b.dataset.mode));
  document.getElementById('howb').onclick=()=>{const h=document.getElementById('how');h.hidden=!h.hidden};
}

// ---------- Umfrage-Modi ----------
function startS(mode){
  const m=modeOf(mode),pool=SV.map((s,i)=>i).filter(i=>SV[i].a.every(a=>a[m.key]!=null));
  S={v:'s',cat:mode,ids:shuf(pool).slice(0,5),i:0,res:[],pick:null,draft:''};
  askS(30);
}
function askS(left){
  cancelAnimationFrame(raf);T=30;
  const m=modeOf(S.cat),sv=SV[S.ids[S.i]];
  app.innerHTML=`<div class="bar"><span class="chip">${m.name} Antwort</span><span class="chip">Frage <b>${S.i+1}</b> / ${S.ids.length}</span><span class="grow"></span><span class="chip">Marktwert <b id="sc">${mw(total(S))}</b></span></div>
  <div class="timer" id="tm">${'<i></i>'.repeat(20)}</div>
  <div class="q"><div><small>${m.rule}</small>${esc(sv.q)}${m.key=='y'&&sv.h?`<em>${esc(sv.h)}</em>`:''}</div></div>
  <form class="guess" id="f"><input id="g" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Deine Antwort …" aria-label="Deine Antwort" maxlength="60"><button class="pill go">OK</button></form>
  <p class="msg" id="msg" role="status"></p><div id="fb"></div>`;
  const g=document.getElementById('g');g.value=S.draft||'';
  g.oninput=()=>{S.draft=g.value;save()};
  document.getElementById('f').onsubmit=e=>{e.preventDefault();if(S.pick!=null)return;
    const i=match(sv,g.value),msg=document.getElementById('msg');
    if(i<0){msg.textContent=g.value.trim()?`„${g.value.trim()}“ zählt hier nicht – versuch's nochmal.`:'Tippe zuerst eine Antwort ein.';g.classList.remove('shake');void g.offsetWidth;g.classList.add('shake');g.select();return}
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
  g.disabled=true;document.querySelector('#f .pill').disabled=true;document.getElementById('msg').textContent='';
  if(r.ai>=0)g.value=sv.a[r.ai].n;
  document.getElementById('sc').textContent=mw(total(S));
  const vs=vals(sv,m),sorted=sv.a.map((a,i)=>({...a,i,v:vs[i]})).sort((x,y)=>(x.v-y.v)*m.dir),sum=vs.reduce((s,x)=>s+x,0),vmax=Math.max(...vs);
  const rk=a=>vs.filter(x=>(x-a.v)*m.dir<0).length+1;
  const pct=v=>{const x=v/sum*100;return x<1?'<1 %':'≈'+Math.round(x)+' %'};
  const show=sorted.slice(0,5);const mine=sorted.find(a=>a.i===r.ai);
  const row=a=>`<li class="${a.i===r.ai?'me':''}"><span class="n">${rk(a)}.</span><span>${esc(a.n)}</span><span class="t"><i style="width:${m.key=='w'?a.v/vmax*100:100-(rk(a)-1)/sv.a.length*100}%"></i></span><span class="v">${m.key=='w'?pct(a.v):a.y}</span></li>`;
  const last=S.i==S.ids.length-1;
  document.getElementById('fb').innerHTML=`<div class="fb"><div class="rate r-${r.r}">${r.lab}<small>+${mw(r.p)}</small></div>
  <p>${r.ai<0?'Zeit abgelaufen – keine Antwort.':`<b>${esc(sv.a[r.ai].n)}</b>${m.key=='y'?` (${sv.a[r.ai].y})`:''} – Platz ${r.rank+1} von ${sv.a.length} gültigen Antworten.`}</p>
  <ol class="rank">${show.map(row).join('')}${mine&&!show.includes(mine)?'<li class="gap">…</li>'+row(mine):''}</ol>
  ${m.key=='w'?'<p class="small">Anteile: unsere Schätzung, wie oft Fußballfans diese Antwort geben.</p>':''}</div>
  <button class="pill go next" id="nx">${last?'Zum Ergebnis':'Weiter'} ▶</button>`;
  const nx=document.getElementById('nx');nx.onclick=next;nx.focus({preventScroll:true});
}

// ---------- Wissensquiz ----------
function start(cat){
  const pool=cat=='mix'?Object.keys(Q).flatMap(k=>Q[k].map((_,i)=>k+':'+i)):Q[cat].map((_,i)=>cat+':'+i);
  const ids=shuf(pool).slice(0,7);
  S={v:'q',cat,ids,ord:ids.map(()=>shuf([0,1,2,3])),i:0,res:[],pick:null};
  ask(20);
}
function ask(left){
  cancelAnimationFrame(raf);T=20;
  const q=qOf(S.ids[S.i]),ord=S.ord[S.i],c=catOf(S.cat);
  app.innerHTML=`<div class="bar"><span class="chip">${esc(c.name)}</span><span class="chip">Frage <b>${S.i+1}</b> / ${S.ids.length}</span><span class="grow"></span><span class="chip">Marktwert <b id="sc">${mw(total(S))}</b></span></div>
  <div class="timer" id="tm">${'<i></i>'.repeat(20)}</div>
  <div class="q">${esc(q[0])}</div>
  <div class="ans">${ord.map((o,k)=>`<button class="a" data-k="${k}"><span class="k">${k+1}</span><span>${esc(q[1][o])}</span></button>`).join('')}</div>
  <div id="fb"></div>`;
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
  document.getElementById('sc').textContent=mw(total(S));
  const last=S.i==S.ids.length-1;
  document.getElementById('fb').innerHTML=`<div class="fb"><div class="rate r-${r.r}">${r.lab}<small>+${mw(r.p)}</small></div><p>${r.to?'Zeit abgelaufen! ':''}${r.ok?'':'Richtig wäre: <b>'+esc(q[1][0])+'</b>. '}${esc(q[2])}</p></div>
  <button class="pill go next" id="nx">${last?'Zum Ergebnis':'Weiter'} ▶</button>`;
  const nx=document.getElementById('nx');nx.onclick=next;nx.focus({preventScroll:true});
}

function next(){
  if(S.i<S.ids.length-1){S.i++;S.pick=null;S.draft='';S.v=='s'?askS(30):ask(20)}else result()}

function result(){
  cancelAnimationFrame(raf);
  const surv=!!modeOf(S.cat);S.v='res';S.surv=surv;
  const sc=total(S),max=S.ids.length*100,c=catOf(S.cat),best=store.get(),rec=sc>(best[S.cat]||0);
  if(rec&&!S.saved){best[S.cat]=sc;store.set(best)}S.saved=1;save();
  const f=sc/max,name=surv?c.name+' Antwort':c.name;
  const title=f>=.85?'Weltstar – Rekordtransfer!':f>=.65?'Topklub-Kandidat':f>=.35?'Solider Bundesligaprofi':f>0?'Leihspieler – Kopf hoch!':'Ablösefrei';
  const sub=surv?`${S.res.filter(r=>r.p==100).length}× Platz 1`:`${S.res.filter(r=>r.ok).length} von ${S.ids.length} richtig`;
  app.innerHTML=`<div class="res"><span class="chip">${esc(name)} · ${sub}</span>
  <div class="big">${mw(sc)}<small>von max. ${mw(max)}</small></div><h2>${title}</h2>${rec&&sc>0?'<p style="color:var(--gold);margin:6px 0 0">Neuer Bestwert!</p>':''}
  <div class="sq">${S.res.map(r=>`<i style="background:${RCOL[r.r]}" title="${r.lab}"></i>`).join('')}</div>
  <div class="pills"><button class="pill go" id="again">Nochmal</button><button class="pill" id="home">Menü</button></div>
  <div class="pills" style="grid-template-columns:minmax(0,1fr)"><button class="pill" id="cp">Ergebnis kopieren</button></div>
  <ul class="list">${S.res.map(r=>{if(surv){const sv=SV[r.si];return `<li><i style="background:${RCOL[r.r]}"></i><span>${esc(sv.q)}<small>${r.ai<0?'Keine Antwort':`${esc(sv.a[r.ai].n)} · Platz ${r.rank+1} von ${sv.a.length}`}</small></span><b>+${mw(r.p)}</b></li>`}
    const q=qOf(r.ref);return `<li><i style="background:${RCOL[r.r]}"></i><span>${esc(q[0])}<small>${esc(q[1][0])}</small></span><b>+${mw(r.p)}</b></li>`}).join('')}</ul></div>`;
  document.getElementById('again').onclick=()=>surv?startS(S.cat):start(S.cat);
  document.getElementById('home').onclick=menu;
  document.getElementById('cp').onclick=async e=>{const t=`Flutlicht · ${name}: Marktwert ${mw(sc)} (max. ${mw(max)})\n${S.res.map(r=>RE[r.r]).join('')}`;
    try{await navigator.clipboard.writeText(t);e.target.textContent='Kopiert!'}catch(x){e.target.textContent='Kopieren nicht möglich'}};
}

addEventListener('keydown',e=>{
  if(e.target.tagName=='INPUT')return;
  if(S.v=='q'&&S.pick==null&&/^[1-4]$/.test(e.key))pick(+e.key-1);
  else if((S.v=='q'||S.v=='s')&&S.pick!=null&&e.key=='Enter'&&document.activeElement?.id!='nx')next();
});

// ---------- Start / Wiederherstellen ----------
const boot=d=>{
  try{
    if(d&&d.v=='q'&&d.ids){S=d;ask(d.left??20)}
    else if(d&&d.v=='s'&&d.ids&&SV[d.ids[0]]){S=d;askS(d.left??30)}
    else if(d&&d.v=='res'&&d.res){S=d;result()}
    else menu();
  }catch(e){menu()}
};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
