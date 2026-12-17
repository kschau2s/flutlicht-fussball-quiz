// Flutlicht – animiertes Pixel-Stadion im Kopfbereich
{
// ---------- Pixel-Stadion ----------
const cv=document.getElementById('sky'),g=cv.getContext('2d'),W=240,H=100;
const bg=document.createElement('canvas');bg.width=W;bg.height=H;const b=bg.getContext('2d');
const px=(x,y,c,w=1,h=1,ctx=b)=>{ctx.fillStyle=c;ctx.fillRect(x|0,y|0,w,h)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const sky=['#1b1638','#221a45','#2d2152','#3d2a5e','#5a3566','#7a4068'];
for(let y=0;y<44;y++){const t=y/43*(sky.length-1),i=t|0,f=t-i;for(let x=0;x<W;x++)px(x,y,sky[Math.min(sky.length-1,i+(f>.5&&(x+y)%2?1:0))])}
for(let y=0;y<9;y++)for(let x=0;x<9;x++){const d=(x-4)**2+(y-4)**2;if(d<=17)px(196+x,8+y,d>12?'#d8cfae':'#f3e9c6')}
px(198,10,'#d8cfae',2,1);px(201,13,'#d8cfae');
const stars=Array.from({length:40},()=>[rnd()*W|0,rnd()*30|0,rnd()]);
px(0,36,'#120d1d',W,4);px(0,36,'#3a3050',W,1);
for(let y=40;y<60;y++){px(0,y,y%3?'#241b33':'#2d2340',W,1)}
const crowdCol=['#e8d5b0','#c25b4d','#f2c14e','#5b8fb0','#fff6dc','#3e7f5e','#b06aa0'];
const crowd=[];
for(let y=41;y<59;y+=2)for(let x=(y%4?0:1);x<W;x+=2)if(rnd()<.7){const c=crowdCol[rnd()*crowdCol.length|0];px(x,y,c);crowd.push([x,y,c])}
const ads=['#b8564a','#24506a','#f0dcae','#5a3d6b'];for(let x=0;x<W;x+=16)px(x,59,ads[(x/16)%4],16,3);
for(let y=62;y<H;y++)for(let x=0;x<W;x+=1){const s=((x+(y-62)*0.6)/18|0)%2;px(x,y,s?'#2f7a4a':'#296b40')}
const L='#e8f2e0';px(4,63,L,W-8,1);px(4,63,L,1,H-63);px(W-5,63,L,1,H-63);px(120,63,L,1,H-63);
for(let a=0;a<64;a++){const t=a/64*Math.PI*2;px(120+Math.cos(t)*22,81+Math.sin(t)*9,L)}
px(4,72,L,24,1);px(4,92,L,24,1);px(28,72,L,1,21);px(W-28,72,L,24,1);px(W-28,92,L,24,1);px(W-29,72,L,1,21);
for(const gx of[1,W-4]){px(gx,77,'#fff',3,1);px(gx,86,'#fff',3,1);for(let y=78;y<86;y++)for(let x=0;x<3;x++)if((x+y)%2)px(gx+x,y,'#b9c8b4')}
for(const tx of[14,W-24]){px(tx+4,12,'#3a3050',2,52);px(tx+3,20,'#2a2240',4,1);px(tx+3,30,'#2a2240',4,1);
 px(tx-1,4,'#120d1d',12,9);for(let y=0;y<3;y++)for(let x=0;x<4;x++)px(tx+x*3,5+y*3,'#fff6d8',2,2)}
const glow=(x,r,a)=>{const gr=g.createRadialGradient(x,9,0,x,9,r);gr.addColorStop(0,`rgba(255,244,205,${a})`);gr.addColorStop(1,'rgba(255,244,205,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,9);g.lineTo(x+(x<120?110:-110),H);g.lineTo(x+(x<120?20:-20),H);g.closePath();g.fill()};
const player=(x,y,shirt,f)=>{px(x+1,y,'#e8c39e',1,1,g);px(x,y+1,shirt,3,2,g);px(x,y+3,'#1d1828',3,1,g);px(x+(f?0:1),y+4,'#e8c39e',1,1,g);px(x+(f?2:1),y+4,'#e8c39e',1,1,g)};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let fr=0;
function draw(){
  g.drawImage(bg,0,0);
  const t=fr/10;
  for(const[x,y,s]of stars){if(Math.sin(t*1.3+s*40)>-.6)px(x,y,s>.7?'#fff6dc':'#9c8fc4',1,1,g)}
  for(let i=0;i<4;i++){const c=crowd[(fr*37+i*911)%crowd.length];px(c[0],c[1],'#ffffff',1,1,g)}
  glow(19,140,.10);glow(W-19,140,.10);
  const bx=120+88*Math.sin(t*.35),by=81+7*Math.sin(t*.8),bounce=Math.abs(Math.sin(t*2))*2;
  px(bx-1,by+2,'rgba(0,0,0,.35)',3,1,g);
  player(bx-9+Math.sin(t)*2,by-4,'#c25b4d',fr%6<3);
  player(bx+6+Math.cos(t*1.2)*2,by-3,'#5b8fb0',fr%6>=3);
  px(bx,by-bounce,'#ffffff',2,2,g);px(bx+1,by+1-bounce,'#9aa59a',1,1,g);
  fr++;
}
draw();if(!still)setInterval(draw,100);
}
