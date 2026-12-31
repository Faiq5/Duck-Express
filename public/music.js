/* When to play what. The sounds themselves are in sounds.js.
   The first page has one tune and the rest of the game another. Sound starts at the student's first tap
   (browsers do not allow it before that), is silent during the tests and Exam practice papers,
   and the speaker button turns everything off. That choice is remembered. */
const Music=(()=>{
  /* which of each kind to use. sounds.html can change these while we are choosing */
  const picks={home:0,play:0,click:0,win:0,lose:2};
  try{Object.assign(picks,JSON.parse(localStorage.getItem('duck-picks')||'{}'))}catch(e){}
  const pick=(list,i)=>list[i]||list[0];
  const TUNES={home:pick(SOUNDS.HOME,picks.home),play:pick(SOUNDS.PLAY,picks.play)};
  const FX={click:pick(SOUNDS.CLICK,picks.click),right:SOUNDS.RIGHT,wrong:SOUNDS.WRONG,win:pick(SOUNDS.WIN,picks.win),lose:pick(SOUNDS.LOSE,picks.lose)};
  const LOUD={home:1,play:.8},heard=[];

  const button=document.createElement('button');
  button.type='button';button.id='sound';
  let ctx=null,fxOut=null,bed=null,track=null,timer=0,step=0,next=0,tapped=false,hush=false,where='home';

  const allowed=()=>tapped&&!save.quiet&&!hush&&!document.hidden;
  function audio(){
    const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;
    if(!ctx){ctx=new Audio();fxOut=SOUNDS.bus(ctx,1.1)}
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    return true;
  }
  function tick(){
    const tune=TUNES[track],half=30/tune.bpm;
    if(next<ctx.currentTime)next=ctx.currentTime+.05;
    while(next<ctx.currentTime+.4){tune.at(ctx,bed,step,next);step=(step+1)%tune.steps;next+=half}
  }
  function update(){
    const want=allowed()?where:null;
    if(want===track){if(want&&ctx.state!=='running')audio();return}
    if(track){clearInterval(timer);bed.gain.cancelScheduledValues(ctx.currentTime);bed.gain.setTargetAtTime(0,ctx.currentTime,.07);track=null}
    if(want&&audio()){track=want;bed=SOUNDS.bus(ctx,LOUD[want]);step=0;next=0;timer=setInterval(tick,100);tick()}
  }
  function fx(name){
    if(!allowed()||!audio())return;
    heard.push(name);if(heard.length>30)heard.shift();
    FX[name].at(ctx,fxOut,ctx.currentTime+.02);
    if((name==='win'||name==='lose')&&bed){  // the tune steps back while the result sound plays
      const t=ctx.currentTime;bed.gain.cancelScheduledValues(t);bed.gain.setTargetAtTime(.12,t,.05);bed.gain.setTargetAtTime(LOUD[track]||0,t+2.2,.5);
    }
  }
  function paint(){
    const off=!!save.quiet;
    button.setAttribute('aria-label','Sound');button.setAttribute('aria-pressed',!off);button.title=off?'Turn sound on':'Turn sound off';
    button.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="${off?'M16 9l6 6M22 9l-6 6':'M16 8.5q3 3.5 0 7M19 6q5 6 0 12'}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  }
  button.onclick=()=>{tapped=true;save.quiet=save.quiet?0:1;keep();paint();update();fx('click')};
  /* every button clicks, except the answers, which have their own right and wrong sounds */
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('button');if(b===button)return;
    tapped=true;update();
    if(b&&!b.disabled&&!b.classList.contains('word'))fx('click');
  },true);
  document.addEventListener('keydown',()=>{tapped=true;update()},true);
  document.addEventListener('visibilitychange',update);

  /* each new screen says whether it must be quiet, where its top row is and which tune it takes */
  function screen(quiet,row,tune){
    hush=quiet;where=tune;button.hidden=quiet;
    const back=row.querySelector('#back');if(back)back.after(button);else row.append(button);
    paint();update();
  }
  return {screen,fx,heard,picks,playing:()=>track};
})();
