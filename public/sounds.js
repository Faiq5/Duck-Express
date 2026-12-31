/* Every sound in the game, made by the browser, so there are no audio files. All tunes are original.
   music.js decides when each one plays. sounds.html lets you listen to them and choose. */
const SOUNDS=(()=>{
  const hz=m=>440*2**((m-69)/12);
  function tone(ctx,out,f,t,{loud=.1,long=.5,type='sine',attack=.01,to,wobble}={}){
    const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
    if(to)o.frequency.exponentialRampToValueAtTime(to,t+long);
    if(wobble){const l=ctx.createOscillator(),d=ctx.createGain();l.frequency.value=5.5;d.gain.value=f*.008;l.connect(d).connect(o.frequency);l.start(t);l.stop(t+long+.02)}
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(loud,t+attack);g.gain.exponentialRampToValueAtTime(.0005,t+long);
    o.connect(g).connect(out);o.start(t);o.stop(t+long+.02);
  }
  const noises=new WeakMap();
  function noise(ctx,out,t,{loud=.1,long=.1,f=2000,q=1,type='bandpass',attack=.004}={}){
    let data=noises.get(ctx);
    if(!data){data=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=data.getChannelData(0);let x=7;for(let i=0;i<d.length;i++){x=(x*16807)%2147483647;d[i]=x/1073741824-1}noises.set(ctx,data)}
    const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=data;b.type=type;b.frequency.value=f;b.Q.value=q;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(loud,t+attack);g.gain.exponentialRampToValueAtTime(.0005,t+long);
    s.connect(b).connect(g).connect(out);s.start(t,Math.random()*.4);s.stop(t+long+.02);
  }

  /* instruments: note number, time, loudness */
  const xylo=(c,o,m,t,v)=>{tone(c,o,hz(m),t,{loud:v,long:.55});tone(c,o,hz(m)*3,t,{loud:v*.12,long:.12})};
  const pluck=(c,o,m,t,v,long=.4)=>tone(c,o,hz(m),t,{loud:v,long,type:'triangle',attack:.004});
  const piano=(c,o,m,t,v,long=1.4)=>{tone(c,o,hz(m),t,{loud:v,long});tone(c,o,hz(m)*2.003,t,{loud:v*.2,long:long*.4})};
  const bell=(c,o,m,t,v,long=.8)=>{tone(c,o,hz(m),t,{loud:v,long});tone(c,o,hz(m)*2.76,t,{loud:v*.22,long:long*.35})};
  const toot=(c,o,t,long,v)=>{[69,73,76].forEach(m=>tone(c,o,hz(m),t,{loud:v,long,attack:.04,wobble:true}));noise(c,o,t,{loud:v*.6,long,f:1500,q:.8,attack:.04})};
  const chug=(c,o,t,v,f=1500)=>noise(c,o,t,{loud:v,long:.09,f,q:1.4});
  const kick=(c,o,t,v)=>tone(c,o,120,t,{loud:v,long:.16,to:48});

  /* a tune is a loop of half-beats. at(ctx,out,i,t) plays half-beat i at time t */
  const happy=[67,0,72,0,76,76,74,72, 69,0,72,0,77,0,76,74, 76,0,79,0,76,72,0,0, 74,74,76,74,71,0,67,0,
               67,0,72,0,76,76,74,72, 69,72,77,81,0,79,77,0, 79,0,77,74,71,0,74,0, 72,0,67,0,72,0,0,0];
  const sunny=[74,0,71,0,74,0,79,0, 76,0,0,0,71,0,0,0, 72,0,76,0,79,0,76,0, 74,0,0,0,69,0,0,0,
               74,0,71,0,74,0,79,0, 83,0,0,79,76,0,0,0, 72,0,76,0,78,0,81,0, 79,0,0,0,0,0,0,0];
  const gentle=[72,0,0,0,69,0,0,0, 67,0,0,0,72,0,0,0, 74,0,0,0,69,0,72,0, 70,0,0,0,65,0,0,0,
                72,0,0,0,77,0,0,0, 76,0,0,0,72,0,0,0, 74,0,0,0,70,0,74,0, 72,0,0,0,0,0,0,0];
  const C=[48,60,64,67],F=[41,57,60,65],G=[43,55,59,62],Am=[45,57,60,64],Em=[40,55,59,64],D=[50,57,62,66];
  const HOME=[
    {name:'Happy train',bpm:112,steps:64,at(c,o,i,t){
      const n=i%8,ch=[C,F,C,G,C,F,G,C][i>>3],m=happy[i];
      chug(c,o,t,n%2?.03:.06);
      if(m)xylo(c,o,m,t,.13);
      if(n===0||n===4)pluck(c,o,ch[0]+(n?7:0),t,.13,.5);
      if(n===2||n===6)ch.slice(1).forEach(x=>pluck(c,o,x,t,.035,.2))}},
    {name:'Sunny whistle',bpm:96,steps:64,at(c,o,i,t){
      const n=i%8,bar=i>>3,ch=bar===6?(n<4?C:D):[G,Em,C,D,G,Em,C,G][bar],m=sunny[i];
      if(m){let len=1;while(len<4&&sunny[i+len]===0)len++;tone(c,o,hz(m),t,{loud:.085,long:len*.34,attack:.05,wobble:true})}
      if([0,3,5,6].includes(n))ch.slice(1).forEach((x,k)=>pluck(c,o,x,t+k*.022,n?.035:.055,.35));
      if(n===0||n===4)pluck(c,o,ch[0]+(n?7:0),t,.11,.6)}},
    {name:'Gentle piano',bpm:72,steps:64,at(c,o,i,t){
      const n=i%8,bar=i>>3,ch=[[41,53,57,60,65],[36,55,60,64,67],[38,53,57,62,65],[34,53,58,62,65],[41,53,57,60,65],[36,55,60,64,67],[34,53,58,62,65],[41,53,57,60,65]][bar];
      if(n===0)piano(c,o,ch[0]+12,t,.1,3);
      piano(c,o,ch[[1,2,3,4,3,2,3,4][n]],t,.045);
      if(gentle[i])piano(c,o,gentle[i],t,.11,2.2)}}];

  const PLAY=[
    {name:'Soft rails',bpm:90,steps:64,at(c,o,i,t){
      const n=i%8,bar=i>>3;
      if([0,1,4,5].includes(n))chug(c,o,t,n%4?.04:.07,n<4?1500:1200);
      if(n===0)tone(c,o,hz([48,48,53,48,45,53,55,48][bar]),t,{loud:.09,long:1.6,type:'triangle'});
      if(bar%2&&(n===2||n===4))bell(c,o,[[79,76],[76,72],[81,77],[79,84]][bar>>1][n===2?0:1],t,.045,1.6)}},
    {name:'Study beat',bpm:76,steps:64,at(c,o,i,t){
      const n=i%8,bar=i>>3,ch=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,64]][bar%4];
      if(n===0)ch.forEach((x,k)=>piano(c,o,x,t+k*.015,.045,2.6));
      if(n===5)ch.slice(1).forEach(x=>piano(c,o,x,t,.022,.8));
      if(n===0||n===5)kick(c,o,t,n?.09:.16);
      if(n===2||n===6)noise(c,o,t,{loud:.05,long:.05,f:6000,type:'highpass'});
      if(bar%4===3&&n>3&&n%2===0)piano(c,o,[74,72,71,67][n/2-2]||74,t,.06,1)}},
    {name:'Marimba steps',bpm:104,steps:64,at(c,o,i,t){
      const n=i%8,ch=[C,G,Am,F,C,G,F,C][i>>3];
      xylo(c,o,ch[1+[0,2,1,2,0,2,1,2][n]]+12,t,n%4?.035:.06);
      if(n===0)pluck(c,o,ch[0]+12,t,.11,1);
      if(n===4)pluck(c,o,ch[0]+19,t,.06,.6)}}];

  /* short sounds. at(ctx,out,t) */
  const CLICK=[
    {name:'Pop',at(c,o,t){tone(c,o,640,t,{loud:.22,long:.08,to:220,attack:.003})}},
    {name:'Wood tap',at(c,o,t){noise(c,o,t,{loud:.5,long:.04,f:2200,q:5,attack:.001});tone(c,o,860,t,{loud:.09,long:.05,type:'triangle',attack:.002})}},
    {name:'Bubble',at(c,o,t){tone(c,o,420,t,{loud:.18,long:.09,to:1000,attack:.008})}}];
  const RIGHT={name:'Right answer',at(c,o,t){bell(c,o,76,t,.16,.35);bell(c,o,83,t+.09,.16,.55)}};
  const WRONG={name:'Wrong answer',at(c,o,t){pluck(c,o,64,t,.16,.2);pluck(c,o,61,t+.14,.16,.32)}};
  const WIN=[
    {name:'Train whistle',at(c,o,t){toot(c,o,t,.24,.07);toot(c,o,t+.3,.65,.07);[72,76,79,84].forEach((m,k)=>bell(c,o,m,t+.95+k*.1,.12,k===3?1.2:.5))}},
    {name:'Fanfare',at(c,o,t){[67,72,76].forEach((m,k)=>tone(c,o,hz(m),t+k*.14,{loud:.09,long:.18,type:'sawtooth'}));[72,76,79].forEach(m=>tone(c,o,hz(m),t+.42,{loud:.06,long:1,type:'sawtooth',attack:.02}));kick(c,o,t+.42,.2)}},
    {name:'Sparkle bells',at(c,o,t){[72,74,76,79,81,84,86,88].forEach((m,k)=>bell(c,o,m,t+k*.07,.09,.5));[84,88,91].forEach(m=>bell(c,o,m,t+.62,.07,1.4))}}];
  const LOSE=[
    {name:'Soft steps down',at(c,o,t){xylo(c,o,67,t,.16);xylo(c,o,64,t+.28,.16);piano(c,o,60,t+.56,.17,1.1)}},
    {name:'Steam sigh',at(c,o,t){noise(c,o,t,{loud:.16,long:1,f:1100,type:'lowpass',attack:.12});tone(c,o,hz(65),t+.1,{loud:.12,long:.9,type:'triangle',to:hz(58),attack:.08})}},
    {name:'Try again',at(c,o,t){pluck(c,o,64,t,.16,.3);pluck(c,o,60,t+.22,.16,.35);bell(c,o,67,t+.6,.13,.9)}}];

  /* the volume knob: sounds go in here */
  function bus(ctx,level=1){
    const g=ctx.createGain(),soft=ctx.createBiquadFilter();
    g.gain.value=level;soft.type='lowpass';soft.frequency.value=4200;g.connect(soft).connect(ctx.destination);
    return g;
  }
  return {HOME,PLAY,CLICK,RIGHT,WRONG,WIN,LOSE,bus};
})();
