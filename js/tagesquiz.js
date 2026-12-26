// Flutlicht – Tagesquiz: jeden Tag dieselben Fragen für alle, jeder Modus einmal pro Tag
const Tagesquiz=(()=>{
  const ANZAHL=5,START='2026-12-26',KEY='flutlicht-taeglich';
  const nr=tag=>Math.round(Date.parse(tag+'T00:00:00Z')/864e5);
  // Der Tag wechselt um Mitternacht deutscher Zeit
  const uhr=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const jetzt=()=>Object.fromEntries(uhr.formatToParts(new Date()).map(t=>[t.type,t.value]));
  const heute=()=>{const j=jetzt();return`${j.year}-${j.month}-${j.day}`};
  const rest=()=>{const j=jetzt(),m=1440-(+j.hour*60+ +j.minute),h=m/60|0;return h?`${h} Std. ${m%60} Min.`:`${m} Min.`};
  const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);return(h^h>>>16)>>>0};

  // ---------- Fragenauswahl ----------
  // Jeder Modus nimmt die Fragen, die bei ihm am längsten nicht dran waren. Innerhalb eines Tages
  // kommt keine Frage in zwei Modi vor, sonst würde ein Modus die Antworten des anderen verraten.
  const jahr=s=>s.a.every(a=>typeof a=='string'?a.split('|')[2]:a.y!=null);
  const umfragen=nurJahr=>SV.map((s,i)=>i).filter(i=>!nurJahr||jahr(SV[i])).map(i=>({ref:i,id:SV[i].id}));
  const wissen=k=>Q[k].map((_,i)=>({ref:k+':'+i,id:k+':'+i}));
  let cache=null;
  function plan(tag){
    if(cache&&cache.tag==tag)return cache.plan;
    const pools={old:umfragen(true),new:umfragen(true),pop:umfragen(),rare:umfragen()};
    for(const k in Q)pools[k]=wissen(k);
    pools.mix=Object.keys(Q).flatMap(wissen);
    // Alle 180 Tage beginnt die Zählung neu, damit die Auswahl auch nach Jahren schnell bleibt
    const zuletzt={},ende=Math.max(0,nr(tag)-nr(START));let p;
    for(let t=ende-ende%180;t<=ende;t++){p={};const weg=new Set();
      for(const m in pools){const z=zuletzt[m]=zuletzt[m]||{};
        p[m]=pools[m].filter(f=>!weg.has(f.id)).map(f=>({...f,z:z[f.id]??-1,h:hash(t+m+f.id)})).sort((a,b)=>a.z-b.z||a.h-b.h).slice(0,ANZAHL);
        p[m].forEach(f=>{z[f.id]=t;weg.add(f.id)});p[m]=p[m].sort((a,b)=>a.h-b.h).map(f=>f.ref)}}
    cache={tag,plan:p};return p;
  }
  const reihenfolge=(tag,ref)=>[0,1,2,3].sort((a,b)=>hash(tag+ref+a)-hash(tag+ref+b));

  // ---------- Spielstand (nur in diesem Browser) ----------
  let speicher=null;
  const lies=()=>{try{speicher=JSON.parse(localStorage.getItem(KEY))||speicher}catch(e){}return speicher||{}};
  const stand=()=>{const s=lies(),h=heute();return s.tag==h&&s.m?s:{tag:h,m:{},serie:s.serie||0,letzter:s.letzter||''}};
  const schreib=s=>{speicher=s;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
  return{ANZAHL,heute,rest,plan,reihenfolge,stand,
    spiel:m=>stand().m[m],
    sichern(S,bis){let s=lies();if(s.tag>S.tag)return;if(s.tag!=S.tag||!s.m)s={tag:S.tag,m:{},serie:s.serie||0,letzter:s.letzter||''};
      s.m[S.cat]={...S,bis};
      if(S.v=='res'&&s.letzter!=S.tag){s.serie=s.letzter&&nr(S.tag)-nr(s.letzter)==1?s.serie+1:1;s.letzter=S.tag}
      schreib(s)},
    serie(){const s=stand();return s.letzter&&nr(s.tag)-nr(s.letzter)<=1?s.serie:0},
    datum:tag=>new Date(tag+'T12:00:00Z').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})};
})();
