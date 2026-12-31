/* Soft background music, made here in the browser, so there is no audio file to load.
   An original 16-bar tune. It starts at the student's first tap (browsers do not allow sound before that),
   is silent during the tests and Exam practice, and the choice to turn it off is remembered. */
const Music=(()=>{
  const BEAT=60/88;
  const CHORDS={C:[48,60,64,67],Am:[45,57,60,64],F:[41,57,60,65],G:[43,55,59,62],Dm:[50,57,62,65]};  // bass, then three notes
  /* one row for each bar: the chord of each half, then eight half-beats of melody (0 is a rest) */
  const TUNE=[
    ['C','C',  76,0,79,0,81,79,76,0],  ['Am','Am',72,0,76,0,69,0,0,0],
    ['F','F',  69,0,72,0,77,76,72,0],  ['G','G',  74,0,0,0,67,0,71,0],
    ['C','C',  76,0,79,0,84,0,81,79],  ['Am','Am',76,0,0,72,69,0,0,0],
    ['F','G',  77,0,81,0,79,0,74,0],   ['C','C',  72,0,0,0,0,0,0,0],
    ['F','F',  81,0,0,79,77,0,72,0],   ['C','C',  76,0,79,0,76,0,0,0],
    ['Dm','Dm',77,0,0,76,74,0,69,0],   ['G','G',  71,0,74,0,79,0,0,0],
    ['F','F',  69,72,77,0,81,0,79,77], ['C','C',  76,0,0,0,67,0,72,0],
    ['Dm','G', 74,0,77,0,76,0,74,0],   ['C','C',  72,0,0,0,0,0,67,0]];
  const STEPS=TUNE.length*8;

  function tone(ctx,out,midi,time,loud,long,type){
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.value=440*2**((midi-69)/12);
    g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(loud,time+.012);g.gain.exponentialRampToValueAtTime(.0005,time+long);
    o.connect(g).connect(out);o.start(time);o.stop(time+long+.02);
  }
  /* everything that sounds at one half-beat of the tune */
  function note(ctx,out,step,time){
    const bar=TUNE[Math.floor(step/8)],n=step%8,chord=CHORDS[bar[n<4?0:1]],m=bar[n+2];
    if(m){tone(ctx,out,m,time,.11,1.1,'sine');tone(ctx,out,m+12,time,.02,.45,'sine')}
    if(n===0||n===4)tone(ctx,out,chord[0]+(n===4&&bar[0]===bar[1]?7:0),time,.1,1.2,'triangle');
    if(n===2||n===6)chord.slice(1).forEach(c=>tone(ctx,out,c,time,.022,.55,'triangle'));
  }
  /* the volume knob: the notes go in here */
  function bus(ctx){
    const g=ctx.createGain(),soft=ctx.createBiquadFilter();
    g.gain.value=1.2;soft.type='lowpass';soft.frequency.value=3200;g.connect(soft).connect(ctx.destination);
    return g;
  }

  const button=document.createElement('button');
  button.type='button';button.id='sound';
  let ctx=null,out=null,timer=0,step=0,next=0,tapped=false,hush=false;

  function tick(){
    if(next<ctx.currentTime)next=ctx.currentTime+.05;
    while(next<ctx.currentTime+.4){note(ctx,out,step,next);step=(step+1)%STEPS;next+=BEAT/2}
  }
  function update(){
    const on=tapped&&!save.quiet&&!hush&&!document.hidden;
    if(on){
      const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
      if(!ctx)ctx=new Audio();
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      if(!timer){out=bus(ctx);next=0;timer=setInterval(tick,100);tick()}
    }else if(timer){
      clearInterval(timer);timer=0;out.gain.setTargetAtTime(0,ctx.currentTime,.05);
    }
  }
  function paint(){
    const off=!!save.quiet;
    button.setAttribute('aria-label','Music');button.setAttribute('aria-pressed',!off);button.title=off?'Turn music on':'Turn music off';
    button.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="${off?'M16 9l6 6M22 9l-6 6':'M16 8.5q3 3.5 0 7M19 6q5 6 0 12'}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  }
  button.onclick=()=>{tapped=true;save.quiet=save.quiet?0:1;keep();paint();update()};
  const wake=e=>{if(e.target.closest?.('#sound'))return;tapped=true;update()};
  document.addEventListener('click',wake,true);
  document.addEventListener('keydown',wake,true);
  document.addEventListener('visibilitychange',update);

  /* each new screen says whether it must be quiet, and where its top row is */
  function screen(quiet,row){
    hush=quiet;button.hidden=quiet;
    const back=row.querySelector('#back');if(back)back.after(button);else row.append(button);
    paint();update();
  }
  return {screen,note,bus,BEAT,STEPS,playing:()=>!!timer};
})();
