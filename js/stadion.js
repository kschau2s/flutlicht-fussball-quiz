// Flutlicht – Pixel-Stadion über die ganze Seite: Kurve, Masten, Angriff, Licht
const Stadion=(()=>{
  const cv=document.getElementById('stadion'),g=cv.getContext('2d'),box=cv.parentElement;
  const bg=document.createElement('canvas'),b=bg.getContext('2d');
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  const F={n0:'#070a22',n1:'#0c1133',n2:'#131a4a',n3:'#1c2664',gras1:'#2c8a4b',gras2:'#257a41',linie:'#e6f3e4',gelb:'#ffe27a',weiss:'#f4f7ff'};
  const FANS=['#f4f7ff','#ffe27a','#5c74d6','#34479e','#8fa4ee','#34479e'];
  let W=0,H=0,s=4,cx=0,yP=0,gy=0,gx=0,mast=[],fans=[],sterne=[],key='';
  let lage='menue',t0=0,fort=0,xs=0,licht=1,ziel=1,jubel=0,pokal=false,konf=[];

  const KOPF=["...hhh...","..hhhh...","..hsss...","..hsss...","...ss....","..tttt...",".tttttt..",".tttttt..",".sttttss.","..tttt...","..pppp..."];
  const ARME=["s..hhh..s","s.hhhh..s","s.hsss..s","t.hsss..t","tt.ss..tt",".ttttttt.","..ttttt..","..tttt...","..tttt...","..tttt...","..pppp..."];
  const BEINE={steh:["..pppp...","..s..s...","..w..w...","..w..w...","..bb.bb.."],lauf1:["..pppp...",".ss..ss..","ww....ww.","w......w.","bb.....bb"],lauf2:["..pppp...","...ss....","...sw....","...ww....","...bb...."],schuss:["..pppp...","..s.sss..","..w...ww.","..w....bb","..bb....."]};
  const HELD={h:'#3a2418',s:'#e2aa7e',t:F.gelb,p:'#1c2664',w:F.weiss,b:F.n0},WART={h:'#1a1210',s:'#a9713f',t:'#8fa4ee',p:F.n1,w:'#8fa4ee',b:F.n0};
  const px=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)};
  const figur=(x,y,beine,farben,{hoch=false,links=false,liegt=false}={})=>{
    const m=[...(hoch?ARME:KOPF),...BEINE[beine]],n=m.length;
    m.forEach((z,r)=>[...z].forEach((ch,c)=>{if(ch=='.')return;const k=links?8-c:c;
      liegt?px(g,x+r,y-9+k,1,1,farben[ch]):px(g,x+k,y-n+r,1,1,farben[ch])}))};
  const ball=(x,y)=>{px(g,x-1,gy,6,1,'rgba(7,10,34,.35)');px(g,x+1,y-4,2,4,F.weiss);px(g,x,y-3,4,2,F.weiss);px(g,x+2,y-3,1,1,F.n1);px(g,x+1,y-2,1,1,F.n1)};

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
  function tor(beule){
    const o=gy-25;g.fillStyle='rgba(244,247,255,.55)';
    for(let y=o+2;y<gy;y++){const r=gx+7+(y-o)*.3+(beule&&y>o+6&&y<gy-4?3:0);for(let x=gx+2;x<r;x++)if((x+y)%3==0)g.fillRect(x|0,y,1,1)}
    px(g,gx,o,9,2,F.weiss);px(g,gx,o,2,26,F.weiss);for(let y=o;y<gy+1;y++)px(g,gx+8+(y-o)*.3,y,1,1,'#8fa4ee')}

  function male(jetzt){
    if(!W)return;const ruhig=still.matches,t=ruhig?9:(jetzt-t0)/1000,z=ruhig?0:jetzt/1000;
    licht=ruhig?ziel:licht+(ziel-licht)*.09;
    g.drawImage(bg,0,0);
    for(const[x,y,r]of sterne)if(Math.sin(z*1.4+r*40)>-.5)px(g,x,y,1,1,r>.7?F.weiss:'#5c74d6');
    const jub=lage=='tor'&&t>.4&&t<3.6||jubel;
    for(const[x,y,f,r]of fans){const h=jub&&!ruhig?Math.max(0,Math.round(Math.sin(z*11+r)*1.7)):Math.sin(z*1.5+r)>.93?1:0;px(g,x,y-h,2,1,'#d9a57c');px(g,x,y+1-h,3,2,f);if(jub&&r>4)px(g,x-1,y-1-h,1,2,'#d9a57c')}
    g.fillStyle=`rgba(5,7,26,${.7*(1-licht)})`;g.fillRect(0,0,W,H);
    // Lampen und Lichtkegel
    const an=Math.round(licht*24);
    mast.forEach((m,mi)=>{let n=0;for(let i=0;i<12;i++){const nr=i*2+mi,hell=nr<an;if(hell)n++;const x=m-9+(i%4)*5,y=4+(i/4|0)*4;px(g,x,y,4,3,hell?F.gelb:'#232d6b');if(hell)px(g,x+1,y,2,2,'#fffdf0')}
      if(n){const d=mi?-1:1;g.fillStyle=`rgba(255,236,160,${n*.0125})`;g.beginPath();g.moveTo(m-9,16);g.lineTo(m+9,16);g.lineTo(m+d*170,yP+70);g.lineTo(m+d*10,yP+70);g.closePath();g.fill()}});
    if(jub&&!ruhig)for(let i=0;i<3;i++){const f=fans[(Math.random()*fans.length)|0];px(g,f[0]-1,f[1],3,1,'#fff');px(g,f[0],f[1]-1,1,3,'#fff')}
    // Angriff
    const lauf=Math.floor(z*9)%2?'lauf1':'lauf2',wx=gx-12;
    const wart=(x=wx,y=gy,o={})=>figur(x,y,'steh',WART,{links:true,...o});
    if(lage=='menue'||lage=='ende'){
      const sx=x1()-(lage=='ende'?12:20),hop=Math.abs(Math.sin(z*3.4));tor(false);wart(wx,gy);
      if(lage=='ende'){const hoch=pokal,sp=hoch&&!ruhig?Math.round(Math.abs(Math.sin(z*6))*3):0;figur(sx,gy-sp,'steh',HELD,{hoch});
        if(hoch){const y=gy-sp-24;px(g,sx+1,y,7,4,F.gelb);px(g,sx,y,9,1,F.gelb);px(g,sx+2,y+4,5,1,F.gelb);px(g,sx+4,y+5,1,2,F.gelb);px(g,sx+2,y+7,5,1,F.gelb);px(g,sx+2,y+1,1,2,'#fffdf0')}else ball(sx+11,gy)}
      else{figur(sx,gy,hop<.25?'schuss':'steh',HELD);ball(sx+8,gy-1-hop*15)}
    }else if(lage=='frage'){
      xs=x0()+(x1()-x0())*Math.min(1,fort);tor(false);wart(wx+Math.round(Math.sin(z*2.5)*2));figur(xs,gy,ruhig?'steh':lauf,HELD);ball(xs+9+Math.abs(Math.sin(z*7))*3,gy);
    }else{
      const a=[xs+9,gy],u=(t-.12)/.34,kick=t<.35?'schuss':'steh';
      if(lage=='tor'){
        const[fx,fy]=t<.46?flug(u,a,[gx+5,gy-13],7):[gx+5,Math.min(gy,gy-13+(t-.46)*(t-.46)*90)];
        tor(t>.44&&t<.8);wart(t>.25?wx-6:wx,t>.25&&t<.6?gy-6:gy,{liegt:t>.25});
        const sp=t>.6&&!ruhig?Math.round(Math.abs(Math.sin(z*7))*4):0;figur(xs,gy-sp,kick,HELD,{hoch:t>.5});ball(fx,fy);
      }else if(lage=='pfosten'){
        const[fx,fy]=t<.46?flug(u,a,[gx-3,gy-21],5):flug((t-.46)/.7,[gx-3,gy-21],[gx-34,gy],8);
        tor(false);wart();figur(xs,gy,kick,HELD);ball(fx,fy);
      }else{
        const[fx,fy]=flug(u,a,[wx-7,gy-5],6),da=t>.44;
        tor(false);t>.28?wart(wx-4,gy,{liegt:true}):wart();figur(xs,gy,kick,HELD);ball(da?wx-7:fx,da?gy-2:fy);
      }
    }
    if(konf.length&&!ruhig){for(const k of konf){k[1]+=k[3];k[0]+=Math.sin(z*4+k[4])*.5;if(k[1]<gy+4)px(g,k[0],k[1],k[4]>3?2:1,1,k[2])}konf=konf.filter(k=>k[1]<gy+4)}
  }
  let letzt=0;const takt=j=>{if(!still.matches&&j-letzt>45){letzt=j;male(j)}requestAnimationFrame(takt)};
  const neu=l=>{lage=l;t0=performance.now();if(still.matches)male(t0)};
  new ResizeObserver(layout).observe(document.body);addEventListener('resize',layout);
  still.addEventListener('change',()=>male(performance.now()));requestAnimationFrame(takt);
  return{layout,
    menue(){ziel=1;jubel=0;konf=[];neu('menue')},
    frage(l){ziel=l;jubel=0;fort=0;konf=[];neu('frage')},
    fortschritt(f){fort=f},
    schuss(art,l){if(!xs)xs=x0();ziel=l;if(art=='tor')konf=Array.from({length:50},()=>[Math.random()*W,-Math.random()*70,Math.random()<.5?F.gelb:F.weiss,.8+Math.random()*1.1,Math.random()*6]);neu(art)},
    ende(l,mitPokal){ziel=l;pokal=mitPokal;jubel=mitPokal?1:0;neu('ende')}};
})();
