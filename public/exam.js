/* Exam practice: 5 questions, 5 marks, one clock, no help until the end. The questions are in questions/exam.js. */
const EXAM_SECONDS=450,EXAM_PASS=4,PASSED=['Simple sentences','A second noun that can trick','New ideas'];
let examTick=0;
const examOpen=k=>k===0||(save.exam.best[k-1]||0)>=EXAM_PASS;

/* 5 questions, the ones not seen yet first; each gets its four choices in a new order */
function examPaper(level){
  const list=EXAM[level],used=new Set((save.exam.used[level]||[]).filter(n=>n<list.length));
  let take=shuffle([...list.keys()].filter(n=>!used.has(n))).slice(0,5);
  if(take.length<5){used.clear();take=take.concat(shuffle([...list.keys()].filter(n=>!take.includes(n))).slice(0,5-take.length))}
  take.forEach(n=>used.add(n));save.exam.used[level]=[...used];keep();
  return shuffle(take).map(n=>{
    const[text,a,b,why]=list[n],A=a.split('|'),B=b.split('|'),fill=(x,y)=>text.replace('{0}',x).replace('{1}',y);
    const order=shuffle([[0,0],[0,1],[1,0],[1,1]]);
    return{options:order.map(([x,y])=>fill(A[x],B[y])),right:order.findIndex(([x,y])=>!x&&!y),shown:fill(`<b>${A[0]}</b>`,`<b>${B[0]}</b>`),why};
  });
}

function examChooser(){
  $('rule').innerHTML=`<h2>Exam practice</h2><p class="label">5 questions · 5 marks · 7 minutes 30 seconds</p>
  <p class="care">Choose the correct sentence. There are no hints. You can change an answer until you finish.</p>
  ${PASSED.map((what,k)=>{const open=examOpen(k),best=save.exam.best[k];
    return `<button type="button" class="way paperlvl" id="ex${k}" ${open?'':'disabled'}><b>Level ${k+1}</b><span>${what}</span><em>${!open?`Locked: get ${EXAM_PASS} marks in Level ${k}`:best==null?'Start':`Best: ${best} of 5`}</em></button>`}).join('')}`;
  PASSED.forEach((x,k)=>$('ex'+k).onclick=()=>startExam(k));
  say('');todo('');duck('The clock starts when you tap.');buttons([]);
}
function startExam(level){
  state={...S0,missed:[],stage:4,level,qs:examPaper(level),picks:Array(5).fill(null),warn:'',deadline:Date.now()+EXAM_SECONDS*1000};
  render();scrollTo({top:0});
}

function examQuestion(){
  const s=state,q=s.qs[s.i],blank=s.picks.filter(p=>p===null).length;
  $('chip').textContent=`Level ${s.level+1}`;$('chip').dataset.level=s.level;
  $('rule').innerHTML=`<div class="qtop"><h2 class="qhead">Q.${s.i+1} Choose the correct sentence.</h2><span class="mark">1 mark</span></div>
  <div class="opts">${q.options.map((o,k)=>`<button type="button" class="opt" id="opt${k}" aria-pressed="${s.picks[s.i]===k}"><i>${'ABCD'[k]}</i><span>${o}</span></button>`).join('')}</div>
  <div class="qnav">${s.qs.map((x,n)=>`<button type="button" id="q${n}" class="${s.picks[n]===null?'':'done'}" aria-current="${n===s.i}" aria-label="Question ${n+1}, ${s.picks[n]===null?'no answer':'answered'}">${n+1}</button>`).join('')}</div>
  <p class="warn" aria-live="polite">${s.warn}</p>`;
  q.options.forEach((o,k)=>$('opt'+k).onclick=()=>{s.picks[s.i]=k;calmPaper();examQuestion();$('opt'+k).focus({preventScroll:true})});
  s.qs.forEach((x,n)=>$('q'+n).onclick=()=>examGo(n));
  say('');todo('');duck();
  buttons([['Back',()=>examGo(s.i-1),{off:!s.i,id:'prev'}],
    ...(s.i<4?[['Next',()=>examGo(s.i+1),{main:1,id:'next'}]]:[]),
    ...(s.i===4||!blank?[['Finish',handIn,{main:s.i===4,id:'finish'}]]:[])]);
}
const calmPaper=()=>{state.warn='';state.sure=state.leaving=false};
function examGo(n){calmPaper();state.i=n;examQuestion()}
/* two taps to hand in with gaps, and two to leave, so that one slip does not lose the paper */
function handIn(){
  const s=state,blank=s.picks.filter(p=>p===null).length;
  if(blank&&!s.sure){calmPaper();s.sure=true;s.warn=`${blank} question${blank>1?'s have':' has'} no answer. Tap Finish again to hand in.`;examQuestion();return}
  finishExam(false);
}
function leavePaper(){
  const s=state;
  if(s.leaving)return leave(4);
  calmPaper();s.leaving=true;s.warn='Tap the arrow again to leave. This paper will be lost.';examQuestion();
}
function examClock(){
  const left=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
  $('clock').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
  $('clock').classList.toggle('low',left<=60);
  if(!left)finishExam(true);
}
/* the clock runs only while a paper is on the screen */
function runClock(on){
  clearInterval(examTick);$('clock').hidden=!on;
  if(on){examTick=setInterval(examClock,250);examClock()}
}

function finishExam(timeUp){
  const s=state;if(s.stage!==4||s.level===null||s.end)return;
  s.end=true;s.timeUp=timeUp;s.marks=s.qs.filter((q,i)=>s.picks[i]===q.right).length;
  s.opened=s.level<2&&!examOpen(s.level+1)&&s.marks>=EXAM_PASS;
  save.exam.best[s.level]=Math.max(save.exam.best[s.level]||0,s.marks);keep();
  render();scrollTo({top:0});
}
function examResults(){
  const s=state,won=s.marks>=EXAM_PASS,higher=s.level<2;
  const items=s.qs.map((q,i)=>{const p=s.picks[i],ok=p===q.right;
    return `<li class="${ok?'yes':'no'}"><p>${ok?'✓':'✗'} Q.${i+1} ${q.shown}</p>${ok?'':`<p class="why">${p===null?'You did not answer.':`You chose ${'ABCD'[p]}: “${q.options[p]}”`}</p>`}<p class="why">${q.why}</p></li>`}).join('');
  const note=won?(higher?`${s.opened?'Well done! ':''}Level ${s.level+2} is open.`:'Excellent! This is the top level.')
    :higher&&!examOpen(s.level+1)?`You need ${EXAM_PASS} marks to open Level ${s.level+2}.`:'Read the rules, then try new questions.';
  $('rule').innerHTML=`<h2>${s.marks} of 5 marks</h2><p class="label">${s.timeUp?'Time is up. ':''}${note}</p><ul class="answers">${items}</ul>${s.marks<5?'<p class="label">To practise again: Station 1 (play / plays).</p>':''}`;
  say('');todo('');duck(won?'Well done!':'',won?'cap':'');
  buttons([...(won&&higher?[[`Try Level ${s.level+2}`,()=>startExam(s.level+1),{main:1,id:'up'}]]:[]),
    ['New questions',()=>startExam(s.level),{main:!(won&&higher),id:'again'}],
    ...(won?[]:[['Practise Station 1',()=>visit(0,2),{id:'toPlay'}]]),
    ['Choose a level',()=>go(4),{id:'choose'}]]);
}
