// Flutlicht – Pixel-Stadion über die ganze Seite: Kurve, Masten, Angriff, Licht
// Jede Antwortstufe hat ihre eigene Szene, siehe SZENEN
const Stadion=(()=>{
  const cv=document.getElementById('stadion'),g=cv.getContext('2d'),box=cv.parentElement;
  const bg=document.createElement('canvas'),b=bg.getContext('2d');
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  const F={n0:'#070a22',n1:'#0c1133',n2:'#131a4a',n3:'#1c2664',gras1:'#2c8a4b',gras2:'#257a41',linie:'#e6f3e4',gelb:'#ffe27a',weiss:'#f4f7ff'};
  const FANS=['#f4f7ff','#ffe27a','#5c74d6','#34479e','#8fa4ee','#34479e'];
  let W=0,H=0,s=4,cx=0,yP=0,gy=0,gx=0,mast=[],fans=[],sterne=[],key='';
  let lage='menue',t0=0,fort=0,xs=0,licht=1,ziel=1,jubel=0,pokal=false,konf=[],fahne=-1e9;

  const KOPF=["...hhh...","..hhhh...","..hsss...","..hsss...","...ss....","..tttt...",".tttttt..",".tttttt..",".sttttss.","..tttt...","..pppp..."];
  const ARME=["s..hhh..s","s.hhhh..s","s.hsss..s","t.hsss..t","tt.ss..tt",".ttttttt.","..ttttt..","..tttt...","..tttt...","..tttt...","..pppp..."];
  const FAUST=["...hhh..s","..hhhh..s","..hsss..s","..hsss.t.","...ss.tt.","..ttttt..",".ttttt...",".ttttt...",".stttt...","..tttt...","..pppp..."];
  const KUMMER=["..shhs...",".shhhhs..",".thssst..",".thssst..",".ttsstt..","..tttt...","..tttt...","..tttt...","..tttt...","..tttt...","..pppp..."];
  const OBEN={kopf:KOPF,arme:ARME,faust:FAUST,kummer:KUMMER,keiner:[]};
  const BEINE={steh:["..pppp...","..s..s...","..w..w...","..w..w...","..bb.bb.."],lauf1:["..pppp...",".ss..ss..","ww....ww.","w......w.","bb.....bb"],lauf2:["..pppp...","...ss....","...sw....","...ww....","...bb...."],schuss:["..pppp...","..s.sss..","..w...ww.","..w....bb","..bb....."],knie:["...pppp..","...pppp..","bwwssss.."],
    graetsche:["..hhh........",".hhhs........","..sss........",".tttt........","sttttt.......","s.tttpppwwwbb","..tttppp.....","s...wwbb....."]};
  const HELD={h:'#3a2418',s:'#e2aa7e',t:F.gelb,p:'#1c2664',w:F.weiss,b:F.n0},WART={h:'#1a1210',s:'#a9713f',t:'#8fa4ee',p:F.n1,w:'#8fa4ee',b:F.n0};
  const FREUNDE=[{...HELD,h:'#1a1210',s:'#a9713f'},{...HELD,h:'#d9a441'}],GEGNER={h:'#1a1210',s:'#e2aa7e',t:'#c4343a',p:F.weiss,w:'#c4343a',b:F.n0},LINIE={h:'#7a4a22',s:'#e2aa7e',t:F.n0,p:F.n0,w:F.n0,b:F.weiss};
  const px=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)};
  // dreh: Vierteldrehungen im Uhrzeigersinn. x ist der linke, y der untere Rand der gedrehten Figur
  const figur=(x,y,beine,farben,{ober='kopf',links=false,dreh=0}={})=>{
    const m=[...OBEN[ober],...BEINE[beine]],n=m.length,w=m[0].length;
    m.forEach((z,r)=>[...z].forEach((ch,c)=>{if(ch=='.')return;const k=links?w-1-c:c;
      const[u,v]=dreh==1?[n-1-r,k-w]:dreh==2?[w-1-k,-1-r]:dreh==3?[r,-1-k]:[k,r-n];px(g,x+u,y+v,1,1,farben[ch])}))};
  const FLECK=[[2,-3],[2,-2],[1,-2],[1,-3]];
  const ball=(x,y)=>{px(g,x-1,gy,6,1,'rgba(7,10,34,.35)');px(g,x+1,y-4,2,4,F.weiss);px(g,x,y-3,4,2,F.weiss);const d=((Math.floor((x+y)/4)%4)+4)%4;for(const[u,v]of[FLECK[d],FLECK[(d+2)%4]])px(g,x+u,y+v,1,1,F.n1)};

  function hintergrund(){
    bg.width=W;bg.height=H;let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
    const yS=yP-32,band=[F.n0,F.n1,F.n2,F.n3];
    for(let y=0;y<yS+2;y++){const t=y/(yS+2)*3.999,i=t|0;px(b,0,y,W,1,band[i]);if(t-i>.75&&i<3)for(let x=y%2;x<W;x+=2)px(b,x,y,1,1,band[i+1])}
    sterne=Array.from({length:W/7|0},()=>[rnd()*W|0,rnd()*yS*.9|0,rnd()]);
    px(b,0,yS,W,2,'#5c74d6');px(b,0,yS+2,W,30,F.n0);
    for(let y=yS+6;y<yP-5;y+=4)px(b,0,y,W,1,F.n2);
    fans=[];for(let r=0;r<6;r++)for(let x=(r%2)*2;x<W;x+=4)if(rnd()<.86)fans.push([x,yS+4+r*4,FANS[rnd()*6|0],rnd()*6.28]);
    for(let x=0,i=0;x<W;x+=20,i++){px(b,x,yP-5,20,5,i%3==0?F.weiss:i%3==1?F.n3:F.gelb);px(b,x+4,yP-3,12,1,i%3==1?F.weiss:F.n3)}
    for(let y=yP;y<H;y++){const br=24*(1+(y-yP)*.012);px(b,0,y,W,1,F.gras1);
      for(let i=-Math.ceil(cx/br)-1;i*br<W-cx+br;i++)if(((i%2)+2)%2)px(b,Math.round(cx+i*br),y,Math.round(cx+(i+1)*br)-Math.round(cx+i*br),1,F.gras2)}
    px(b,0,yP+3,W,1,F.linie);
    for(let y=yP+4;y<Math.min(H,yP+34);y++)px(b,gx-34-(y-yP)*.5,y,1,1,F.linie);
    for(const m of mast){px(b,m-1,16,3,yP-12,F.n3);px(b,m-1,16,1,yP-12,'#5c74d6');for(let y=24;y<yP-6;y+=9)px(b,m-2,y,5,1,'#5c74d6');px(b,m-4,yP+3,9,3,F.n0);px(b,m-10,2,21,15,F.n0);px(b,m-10,2,21,1,'#5c74d6')}
  }

  function layout(){
    const tafel=document.getElementById('tafel'),main=document.querySelector('main'),bw=box.clientWidth,vh=innerHeight;if(!bw)return;
    s=vh>=860&&bw>=700?4:vh>=520?3:2;
    const halb=Math.min(360,bw/2)/s;W=Math.ceil(bw/s);cx=W/2;
    const eng=cx-halb<25;document.body.classList.toggle('eng',eng);document.body.style.setProperty('--kopf',eng?19*s+'px':'18px');
    mast=eng?[13,W-14]:[Math.round(cx-halb-13),Math.round(cx+halb+13)];
    const unten=tafel.offsetTop+tafel.offsetHeight;
    yP=Math.round(unten/s)+15;gy=yP+22;gx=Math.round(Math.min(W-17,cx+halb-22));
    main.style.marginTop=(yP+30)*s-unten+'px';
    H=Math.ceil(box.clientHeight/s);
    const k=[W,H,s,yP].join();if(k==key)return;key=k;
    cv.width=W;cv.height=H;cv.style.width=W*s+'px';cv.style.height=H*s+'px';hintergrund();male(performance.now());
  }

  const x0=()=>Math.max(3,gx-150),x1=()=>gx-Math.min(52,gx*.5);
    const flug=(t,a,z,h)=>{const u=Math.min(1,Math.max(0,t));return[a[0]+(z[0]-a[0])*u,a[1]+(z[1]-a[1])*u-Math.sin(u*Math.PI)*h]};
  function tor(beule,wackel=0){torBild(beule,gx+wackel)}
  function torBild(beule,gx){
    const o=gy-25;g.fillStyle='rgba(244,247,255,.55)';
    for(let y=o+2;y<gy;y++){const r=gx+7+(y-o)*.3+(beule&&y>o+6&&y<gy-4?beule:0);for(let x=gx+2;x<r;x++)if((x+y)%3==0)g.fillRect(x|0,y,1,1)}
    px(g,gx,o,9,2,F.weiss);px(g,gx,o,2,26,F.weiss);for(let y=o;y<gy+1;y++)px(g,gx+8+(y-o)*.3,y,1,1,'#8fa4ee')}

  // ---------- Szenen ----------
  // an: wann der Schuss entschieden ist (Sekunden). Dann ruft die Anzeigetafel und die Kurve jubelt.
  const teil=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
  const huepf=(z,h,v=7)=>still.matches?0:Math.round(Math.abs(Math.sin(z*v))*h);
  const imNetz=(t,x,y)=>ball(x,Math.min(gy,y+t*t*90));
  const schweif=(pos,t,n,farben)=>{for(let i=n;i>0;i--){const[x,y]=pos(t-i*.012);px(g,x+1,y-3+(i%2),i>n/2?1:2,i>n/2?1:2,farben[i*farben.length/(n+1)|0])}};
  const SZENEN={
    // Fallrückzieher in den Winkel, danach kommen die Mitspieler zum Jubeln
    perfekt:{an:.95,tor:1,konfetti:80,male(t,z,wart){
      const oben=[xs+5,gy-27],winkel=[gx+4,gy-19],pos=u=>flug((u-.6)/.35,oben,winkel,6);
      tor(t>.93&&t<1.4?4:0);
      if(t>1.15)wart(gx-17,gy,{dreh:3});else if(t>.72)wart(gx-17,gy-Math.sin(teil(t,.72,1.15)*Math.PI)*13,{dreh:3,ober:'arme'});else wart();
      const links=xs<20,ziel=links?[xs+13,xs+26]:[xs-13,xs+13];
      if(t>1.1)FREUNDE.forEach((f,i)=>{const u=teil(t,1.1+i*.15,1.9+i*.15),x=-14+(ziel[i]+14)*u;
        u<1?figur(x,gy,Math.floor(z*11+i)%2?'lauf1':'lauf2',f,{ober:'arme'}):figur(x,gy-huepf(z+i*.2,4),'steh',f,{ober:'arme',links:i==1||links})});
      const h=Math.sin(teil(t,.25,.95)*Math.PI)*13;
      if(t<.25)figur(xs,gy,'steh',HELD,{links:true});
      else if(t<.45)figur(xs-3,gy-h,'steh',HELD,{links:true,dreh:1});
      else if(t<.72)figur(xs,gy-h+2,'schuss',HELD,{links:true,dreh:2});
      else if(t<1.25)figur(xs-3,gy-h,'steh',HELD,{links:true,dreh:1});
      else figur(xs,gy-huepf(z,6),'steh',HELD,{ober:'arme'});
      if(t<.6)ball(...flug(t/.6,[xs+9,gy],oben,9));
      else if(t<.95){schweif(pos,t,12,['#fffdf0',F.gelb,'#ffb03a']);ball(...pos(t))}
      else imNetz(t-.95,...winkel)}},
    // Gewaltschuss mit Feuerschweif, danach Kniejubel
    stark:{an:.55,tor:1,konfetti:40,male(t,z,wart){
      const z1=[gx+5,gy-19],pos=u=>flug((u-.3)/.25,[xs+9,gy-1],z1,2),s1=Math.min(x1()+8,xs+30);
      tor(t>.53&&t<1.1?6:0);
      if(t>.62)wart(gx-19,gy,{dreh:3});else if(t>.5)wart(gx-17,gy-5,{dreh:3,ober:'arme'});else wart();
      if(t<.3)figur(xs-2,gy,'lauf1',HELD);
      else if(t<.7)figur(xs,gy,'schuss',HELD);
      else if(t<1)figur(xs+(s1-xs)*teil(t,.7,1)*.4,gy,Math.floor(z*12)%2?'lauf1':'lauf2',HELD,{ober:'arme'});
      else{const u=1-(1-teil(t,1,1.9))**2,x=xs+(s1-xs)*(.4+.6*u);figur(x,gy,'knie',HELD,{ober:'arme'});
        if(u<.95)for(let i=0;i<6;i++)px(g,x-2-(i*5+z*40)%13,gy-1-(i*3+z*30)%5,1,1,i%2?'#7fd08f':F.linie)}
      if(t<.3)ball(xs+9,gy);
      else if(t<.55){schweif(pos,t,18,['#fffdf0',F.gelb,'#ffb03a','#e0562f']);ball(...pos(t))}
      else imNetz(t-.55,...z1)}},
    // Der Torwart kommt heraus und wird überlupft
    gut:{an:1.2,tor:1,konfetti:18,male(t,z,wart){
      tor(t>1.25&&t<1.5?2:0);
      const raus=teil(t,.05,.4),kx=gx-12-14*raus;
      if(t<.4)wart(kx,gy,{beine:Math.floor(z*12)%2?'lauf1':'lauf2'});
      else if(t<.85)wart(kx,gy-Math.sin(teil(t,.4,.85)*Math.PI)*7,{ober:'arme'});
      else if(t<1.2)wart(kx,gy,{links:false});else wart(kx,gy,{links:false,beine:'knie'});
      figur(xs,gy-(t>1.2?huepf(z,3,5):0),t>.2&&t<.55?'schuss':'steh',HELD,{ober:t>1.2?'faust':'kopf'});
      if(t<.25)ball(xs+9,gy);
      else if(t<1.05)ball(...flug((t-.25)/.8,[xs+9,gy],[gx-5,gy],38));
      else ball(...flug((t-1.05)/.3,[gx-5,gy],[gx+6,gy],5))}},
    // An die Latte, der Abpraller wird über die Linie gedrückt
    knapp:{an:1.35,tor:1,konfetti:0,male(t,z,wart){
      const latte=[gx-3,gy-24],ab=[gx-25,gy],hx=gx-36;
      tor(t>1.35&&t<1.55?2:0,t>.45&&t<.75?Math.floor(z*22)%2:0);
      t>.35?wart(gx-19,gy-Math.sin(teil(t,.35,.7)*Math.PI)*9,{dreh:3,ober:t<.7?'arme':'kopf'}):wart();
      const u=teil(t,.35,1.1);
      if(t<.35)figur(xs,gy,'schuss',HELD);
      else if(u<1)figur(xs+(hx-xs)*u,gy,Math.floor(z*13)%2?'lauf1':'lauf2',HELD);
      else figur(hx,gy,t<1.4?'schuss':'steh',HELD,{ober:t>1.4?'faust':'kopf'});
      if(t<.45)ball(...flug((t-.12)/.33,[xs+9,gy],latte,4));
      else if(t<1.15)ball(...flug((t-.45)/.6,latte,ab,5));
      else ball(...flug((t-1.15)/.22,ab,[gx+5,gy],12))}},
    // Pfosten, der Ball springt zurück ins Feld
    schwach:{an:.5,male(t,z,wart){
      const pf=[gx-4,gy-20],x=Math.max(1,xs-22);
      tor(0,t>.5&&t<.85?Math.floor(z*22)%2:0);wart(gx-12,gy,{links:t<.5||t>1});
      figur(xs,gy,t<.4?'schuss':'steh',HELD,{ober:t>.65?'kummer':'kopf'});
      if(t>.5&&t<.68&&!still.matches)for(const[a,b]of[[-4,-5],[-6,0],[-4,5]])px(g,gx+a,gy-22+b,2,1,F.gelb);
      if(t<.5)ball(...flug((t-.12)/.38,[xs+9,gy],pf,5));
      else if(t<1)ball(...flug((t-.5)/.5,pf,[xs+(gx-xs)*.45,gy],8));
      else{const u=1-(1-teil(t,1,2.4))**2,s0=xs+(gx-xs)*.45;ball(s0+(x-s0)*u,gy)}}},
    // Flugparade: Der Torwart fängt den Ball und zeigt ihn her
    daneben:{an:.5,male(t,z,wart){
      const fang=[gx-24,gy-14];tor(0);
      figur(xs,gy,t<.4?'schuss':t<1.1?'steh':'knie',HELD,{ober:t>.7?'kummer':'kopf'});
      if(t<.3)wart();
      else if(t<1.3){const y=t<.5?gy-10*teil(t,.3,.5):gy-10*(1-teil(t,.5,.75)**2);wart(gx-20,y,{dreh:3,ober:'arme'});if(t>=.5)ball(gx-24,y-3)}
      else{wart(gx-20,gy-huepf(z,1,4),{ober:'arme'});ball(gx-18,gy-16-huepf(z,1,4))}
      if(t<.5)ball(...flug((t-.12)/.38,[xs+9,gy],fang,5))}},
    // Zeit um: Ein Verteidiger grätscht den Ball weg
    aus:{an:.4,male(t,z,wart){
      const u=1-(1-teil(t,0,.55))**2,vx=gx-22+(xs+7-gx+22)*u,weit=[Math.min(gx-22,xs+34),gy];tor(0);
      t>1.35?wart(gx-14,gy):wart();
      if(t<.35)figur(xs,gy,Math.floor(z*9)%2?'lauf1':'lauf2',HELD);
      else if(t<.75)figur(xs-2,gy-Math.sin(teil(t,.35,.75)*Math.PI)*8,'steh',HELD,{dreh:1,ober:'arme'});
      else if(t<1.6)figur(xs-7,gy,'steh',HELD,{dreh:1});
      else figur(xs-3,gy,'knie',HELD,{ober:'kummer'});
      if(t<1.2){figur(vx+4,gy,'graetsche',GEGNER,{links:true,ober:'keiner'});if(t<.55)for(let i=0;i<6;i++)px(g,vx+16+(i*5+z*40)%14,gy-1-(i*3+z*30)%5,1,1,i%2?'#7fd08f':F.linie)}
      else figur(xs+15,gy,'steh',GEGNER,{links:t<1.4});
      t<.38?ball(xs+9,gy):ball(...flug((t-.38)/.8,[xs+9,gy],weit,17))}}
  };
  function linienrichter(z){const x=gx-36,y=gy-5,w=Math.floor(z*8)%2;figur(x,y,'steh',LINIE,{ober:'faust',links:true});
    px(g,x,y-22,1,8,F.weiss);px(g,x-6,y-22+w,6,2,F.gelb);px(g,x-6,y-20+w,6,2,'#ff5a3c')}

  function male(jetzt){
    if(!W)return;const ruhig=still.matches,t=ruhig?9:(jetzt-t0)/1000,z=ruhig?0:jetzt/1000;
    licht=ruhig?ziel:licht+(ziel-licht)*.09;
    const sz=SZENEN[lage],bebt=lage=='stark'&&t>.55&&t<.85&&!ruhig;
    g.setTransform(1,0,0,1,0,bebt?Math.floor(z*22)%2?1:-1:0);g.drawImage(bg,0,0);
    for(const[x,y,r]of sterne)if(Math.sin(z*1.4+r*40)>-.5)px(g,x,y,1,1,r>.7?F.weiss:'#5c74d6');
    const jub=sz?.tor&&t>sz.an&&t<sz.an+(lage=='perfekt'?5:lage=='knapp'?1.6:3)||jubel,welle=lage=='perfekt'&&t>sz.an+.8;
    for(const[x,y,f,r]of fans){const h=jub&&!ruhig?welle?Math.max(0,Math.round(Math.sin(z*6-x*.07)*4)):Math.max(0,Math.round(Math.sin(z*11+r)*1.7)):Math.sin(z*1.5+r)>.93?1:0;px(g,x,y-h,2,1,'#d9a57c');px(g,x,y+1-h,3,2,f);if(jub&&r>4)px(g,x-1,y-1-h,1,2,'#d9a57c')}
    g.fillStyle=`rgba(5,7,26,${.7*(1-licht)})`;g.fillRect(0,0,W,H);
    // Lampen und Lichtkegel
    const an=Math.round(licht*24);
    mast.forEach((m,mi)=>{let n=0;for(let i=0;i<12;i++){const nr=i*2+mi,hell=nr<an;if(hell)n++;const x=m-9+(i%4)*5,y=4+(i/4|0)*4;px(g,x,y,4,3,hell?F.gelb:'#232d6b');if(hell)px(g,x+1,y,2,2,'#fffdf0')}
      if(n){const d=mi?-1:1;g.fillStyle=`rgba(255,236,160,${n*.0125})`;g.beginPath();g.moveTo(m-9,16);g.lineTo(m+9,16);g.lineTo(m+d*170,yP+70);g.lineTo(m+d*10,yP+70);g.closePath();g.fill()}});
    if(jub&&!ruhig)for(let i=0;i<3;i++){const f=fans[(Math.random()*fans.length)|0];px(g,f[0]-1,f[1],3,1,'#fff');px(g,f[0],f[1]-1,1,3,'#fff')}
    // Angriff
    const lauf=Math.floor(z*9)%2?'lauf1':'lauf2',wx=gx-12;
    const wart=(x=wx,y=gy,{beine='steh',...o}={})=>figur(x,y,beine,WART,{links:true,...o});
    if(lage=='menue'||lage=='ende'){
      const sx=x1()-(lage=='ende'?12:20),hop=Math.abs(Math.sin(z*3.4));tor(0);wart(wx,gy);
      if(lage=='ende'){const hoch=pokal,sp=hoch&&!ruhig?Math.round(Math.abs(Math.sin(z*6))*3):0;figur(sx,gy-sp,'steh',HELD,{ober:hoch?'arme':'kopf'});
        if(hoch){const y=gy-sp-24;px(g,sx+1,y,7,4,F.gelb);px(g,sx,y,9,1,F.gelb);px(g,sx+2,y+4,5,1,F.gelb);px(g,sx+4,y+5,1,2,F.gelb);px(g,sx+2,y+7,5,1,F.gelb);px(g,sx+2,y+1,1,2,'#fffdf0')}else ball(sx+11,gy)}
      else{figur(sx,gy,hop<.25?'schuss':'steh',HELD);ball(sx+8,gy-1-hop*15)}
    }else if(lage=='frage'){
      xs=x0()+(x1()-x0())*Math.min(1,fort);tor(0);if(jetzt-fahne<1500)linienrichter(z);wart(wx+Math.round(Math.sin(z*2.5)*2));figur(xs,gy,ruhig?'steh':lauf,HELD);ball(xs+9+Math.abs(Math.sin(z*7))*3,gy);
    }else sz.male(t,z,wart);
    if(konf.length&&!ruhig&&t>(sz?.an??0)){for(const k of konf){k[1]+=k[3];k[0]+=Math.sin(z*4+k[4])*.5;if(k[1]<gy+4)px(g,k[0],k[1],k[4]>3?2:1,1,k[2])}konf=konf.filter(k=>k[1]<gy+4)}
  }
  let letzt=0;const takt=j=>{if(!still.matches&&j-letzt>45){letzt=j;male(j)}requestAnimationFrame(takt)};
  const neu=l=>{lage=l;t0=performance.now();if(still.matches)male(t0)};
  new ResizeObserver(layout).observe(document.body);addEventListener('resize',layout);
  still.addEventListener('change',()=>male(performance.now()));requestAnimationFrame(takt);
  return{layout,
    menue(){ziel=1;jubel=0;konf=[];neu('menue')},
    frage(l){ziel=l;jubel=0;fort=0;fahne=-1e9;konf=[];neu('frage')},
    fortschritt(f){fort=f},
    abseits(){fahne=performance.now();if(still.matches){male(fahne);setTimeout(()=>male(performance.now()),1600)}},
    // Sekunden vom Schuss bis zur Entscheidung
    wartezeit:art=>still.matches?0:SZENEN[art].an,
    schuss(art,l){if(!xs)xs=x0();ziel=l;konf=Array.from({length:SZENEN[art].konfetti||0},()=>[Math.random()*W,-Math.random()*70,Math.random()<.5?F.gelb:F.weiss,.8+Math.random()*1.1,Math.random()*6]);neu(art)},
    ende(l,mitPokal){ziel=l;pokal=mitPokal;jubel=mitPokal?1:0;neu('ende')}};
})();
