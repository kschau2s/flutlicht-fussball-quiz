// Flutlicht – 8-Bit-Töne, anfangs ausgeschaltet
const Ton=(()=>{
  let an=false,ctx=null;
  try{an=localStorage.getItem('flutlicht-ton')==='an'}catch(e){}
  const bereit=()=>{if(!an)return null;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state=='suspended')ctx.resume();return ctx}catch(e){return null}};
  const note=(f,t,d,v=.05,typ='square',ziel)=>{const c=bereit();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;
    o.type=typ;o.frequency.setValueAtTime(f,s);if(ziel)o.frequency.linearRampToValueAtTime(ziel,s+d);
    g.gain.setValueAtTime(v,s);g.gain.setValueAtTime(v,s+d*.7);g.gain.linearRampToValueAtTime(0,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.02)};
  const rauschen=(t,d,v)=>{const c=bereit();if(!c)return;const n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);let h=0;
    for(let i=0;i<n;i++){if(i%9==0)h=Math.random()*2-1;a[i]=h*Math.sin(Math.PI*i/n)}
    const q=c.createBufferSource(),g=c.createGain();q.buffer=b;g.gain.value=v;q.connect(g).connect(c.destination);q.start(c.currentTime+t)};
  return{
    get an(){return an},
    schalte(){an=!an;try{localStorage.setItem('flutlicht-ton',an?'an':'aus')}catch(e){}if(an)this.pfiff();return an},
    wahl(){note(520,0,.05,.025)},
    pfiff(){for(let i=0;i<9;i++)note(i%2?2100:2350,i*.035,.035,.03)},
    tor(){rauschen(.35,1.6,.09);[523,659,784,1047,784,1047].forEach((f,i)=>note(f,.4+i*.09,.1))},
    halten(){note(300,.4,.16,.05,'square',180);note(180,.58,.3,.05,'square',90)},
    pfosten(){note(1400,.42,.07,.06,'triangle');note(1050,.48,.35,.05,'triangle',980);rauschen(.5,.6,.035)},
    ende(){for(let k=0;k<3;k++)for(let i=0;i<(k==2?12:4);i++)note(i%2?2100:2350,k*.26+i*.035,.035,.03)}
  };
})();
