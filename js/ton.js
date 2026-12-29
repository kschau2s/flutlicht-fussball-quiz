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
  const schlag=t=>note(170,t,.08,.08,'square',60),jubel=(t,d,v)=>rauschen(t,d,v);
  const pfosten=t=>{note(1400,t,.07,.06,'triangle');note(1050,t+.06,.35,.05,'triangle',980);rauschen(t+.08,.6,.035)};
  return{
    get an(){return an},
    schalte(){an=!an;try{localStorage.setItem('flutlicht-ton',an?'an':'aus')}catch(e){}if(an)this.pfiff();return an},
    wahl(){note(520,0,.05,.025)},
    pfiff(){for(let i=0;i<9;i++)note(i%2?2100:2350,i*.035,.035,.03)},
    abseits(){note(2350,0,.09,.03);note(2100,.09,.05,.03);note(2350,.14,.2,.03)},
    // Ein Klang je Antwortstufe, die Zeiten passen zu den Szenen in stadion.js
    perfekt(){note(330,.05,.45,.03,'triangle',990);schlag(.6);jubel(.95,2.6,.11);[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>note(f,1+i*.09,.1))},
    stark(){schlag(.3);rauschen(.3,.25,.12);note(90,.55,.25,.08,'square',45);jubel(.55,1.8,.1);[523,659,784,1047,784,1047].forEach((f,i)=>note(f,.65+i*.09,.1))},
    gut(){note(400,.25,.4,.035,'triangle',1200);note(1200,.65,.4,.035,'triangle',500);jubel(1.2,1.4,.08);[523,659,784,1047].forEach((f,i)=>note(f,1.25+i*.09,.1))},
    knapp(){schlag(.12);pfosten(.45);schlag(1.15);jubel(1.35,1,.06);[523,784].forEach((f,i)=>note(f,1.4+i*.1,.12))},
    schwach(){schlag(.12);pfosten(.5);note(330,.95,.35,.04,'square',250)},
    daneben(){schlag(.12);note(300,.5,.16,.05,'square',180);note(180,.7,.3,.05,'square',90)},
    aus(){rauschen(0,.45,.1);schlag(.38);for(let i=0;i<14;i++)note(i%2?2100:2350,.7+i*.035,.035,.03)},
    ende(){for(let k=0;k<3;k++)for(let i=0;i<(k==2?12:4);i++)note(i%2?2100:2350,k*.26+i*.035,.035,.03)}
  };
})();
