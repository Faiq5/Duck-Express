/* Exam practice: one mark a question, one clock, no help until the end. The questions are in questions/exam.js. */
/* n questions, the time in seconds, and the marks that pass (and open the next level) */
const PAPERS=[
  {name:'Simple sentences',n:5,secs:450,pass:4},
  {name:'A second noun that can trick',n:5,secs:450,pass:4},
  {name:'New ideas',n:5,secs:450,pass:4},
  {name:'Full paper: all the rules, 10 questions',n:10,secs:600,pass:8}
];
let examTick=0;
const examOpen=k=>k===0||(save.exam.best[k-1]||0)>=PAPERS[k-1].pass;

/* which station a tested pair belongs to (0 play / plays, 1 has / have, 2 is / am / are),
   and the kind of question: which two stations it tests */
const stationOf=pair=>/^(has|have)\|/.test(pair)?1:/^(is|am|are)\|/.test(pair)?2:0;
const kindOf=q=>[stationOf(q[1]),stationOf(q[2])].sort().join('');
/* what one paper takes: [level in EXAM, kind of question (null is any), how many] */
const MIX=[['00',2],['11',1],['22',1],['12',1]];
const RECIPE=[0,1,2].map(level=>MIX.map(([kind,n])=>[level,kind,n]))
  .concat([[[0,null,2],[1,null,2],[2,null,3],[3,'01',1],[3,'12',1],[3,'02',1]]]);

/* n questions of one kind from one list, the ones not seen yet first */
function examDraw(level,kind,n){
  const list=EXAM[level],ids=[...list.keys()].filter(i=>kind===null||kindOf(list[i])===kind);
  const used=new Set((save.exam.used[level]||[]).filter(i=>i<list.length));
  let take=shuffle(ids.filter(i=>!used.has(i))).slice(0,n);
  if(take.length<n){ids.forEach(i=>used.delete(i));take=take.concat(shuffle(ids.filter(i=>!take.includes(i))).slice(0,n-take.length))}
  take.forEach(i=>used.add(i));save.exam.used[level]=[...used];
  return take.map(i=>list[i]);
}
/* one question as it goes on the paper: four choices in a new order */
function examItem([text,a,b,why]){
  const A=a.split('|'),B=b.split('|'),fill=(x,y)=>text.replace('{0}',x).replace('{1}',y);
  const order=shuffle([[0,0],[0,1],[1,0],[1,1]]);
  return{options:order.map(([x,y])=>fill(A[x],B[y])),right:order.findIndex(([x,y])=>!x&&!y),shown:fill(`<b>${A[0]}</b>`,`<b>${B[0]}</b>`),why,order,stations:[stationOf(a),stationOf(b)]};
}
function examPaper(level){
  const picked=RECIPE[level].flatMap(part=>examDraw(...part));keep();
  return shuffle(picked).map(examItem);
}

function examChooser(){
  $('rule').innerHTML=`<h2>Exam practice</h2><p class="label">Levels 1 to 3: 5 questions, 7 minutes 30 seconds.<br>Level 4: 10 questions, 10 minutes.</p>
  <p class="care">Choose the correct sentence. There are no hints. You can change an answer until you finish.</p>
  ${PAPERS.map((x,k)=>{const open=examOpen(k),best=save.exam.best[k];
    return `<button type="button" class="way paperlvl" id="ex${k}" ${open?'':'disabled'}><b>Level ${k+1}</b><span>${x.name}</span><em>${!open?`Locked: get ${PAPERS[k-1].pass} marks in Level ${k}`:best==null?'Start':`Best: ${best} of ${x.n}`}</em></button>`}).join('')}`;
  PAPERS.forEach((x,k)=>$('ex'+k).onclick=()=>startExam(k));
  say('');todo('');duck('The clock starts when you tap.');buttons([]);
}
function startExam(level){
  state={...S0,missed:[],stage:4,level,qs:examPaper(level),picks:Array(PAPERS[level].n).fill(null),warn:'',deadline:Date.now()+PAPERS[level].secs*1000};
  render();scrollTo({top:0});
}

function examQuestion(){
  const s=state,q=s.qs[s.i],blank=s.picks.filter(p=>p===null).length;
  $('chip').textContent=`Level ${s.level+1}`;$('chip').dataset.level=s.level;
  $('rule').innerHTML=`<div class="qtop"><h2 class="qhead">Q.${s.i+1} Choose the correct sentence.</h2><span class="mark">1 mark</span></div>
  <div class="opts">${q.options.map((o,k)=>`<button type="button" class="opt" id="opt${k}" aria-pressed="${s.picks[s.i]===k}"><i>${'ABCD'[k]}</i><span>${o}</span></button>`).join('')}</div>
  <div class="qnav ${s.qs.length>5?'long':''}">${s.qs.map((x,n)=>`<button type="button" id="q${n}" class="${s.picks[n]===null?'':'done'}" aria-current="${n===s.i}" aria-label="Question ${n+1}, ${s.picks[n]===null?'no answer':'answered'}">${n+1}</button>`).join('')}</div>
  <p class="warn" aria-live="polite">${s.warn}</p>`;
  q.options.forEach((o,k)=>$('opt'+k).onclick=()=>{s.picks[s.i]=k;calmPaper();examQuestion();$('opt'+k).focus({preventScroll:true})});
  s.qs.forEach((x,n)=>$('q'+n).onclick=()=>examGo(n));
  say('');todo('');duck();
  buttons([['Back',()=>examGo(s.i-1),{off:!s.i,id:'prev'}],
    ...(s.i<s.qs.length-1?[['Next',()=>examGo(s.i+1),{main:1,id:'next'}]]:[]),
    ...(s.i===s.qs.length-1||!blank?[['Finish',handIn,{main:s.i===s.qs.length-1,id:'finish'}]]:[])]);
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
  s.opened=s.level<PAPERS.length-1&&!examOpen(s.level+1)&&s.marks>=PAPERS[s.level].pass;
  save.exam.best[s.level]=Math.max(save.exam.best[s.level]||0,s.marks);keep();
  render();scrollTo({top:0});
  Music.fx(s.marks>=PAPERS[s.level].pass?'win':'lose');
}
/* the stations whose verbs were wrong or left blank, the one with most mistakes first */
function toPractise(s){
  const count=[0,0,0];
  s.qs.forEach((q,i)=>{const p=s.picks[i];if(p===q.right)return;
    q.stations.forEach((station,k)=>{if(p===null||q.order[p][k])count[station]++})});
  return [0,1,2].filter(k=>count[k]).sort((x,y)=>count[y]-count[x]);
}
function examResults(){
  const s=state,paper=PAPERS[s.level],n=s.qs.length,won=s.marks>=paper.pass,higher=s.level<PAPERS.length-1;
  const items=s.qs.map((q,i)=>{const p=s.picks[i],ok=p===q.right;
    return `<li class="${ok?'yes':'no'}"><p>${ok?'✓':'✗'} Q.${i+1} ${q.shown}</p>${ok?'':`<p class="why">${p===null?'You did not answer.':`You chose ${'ABCD'[p]}: “${q.options[p]}”`}</p>`}<p class="why">${q.why}</p></li>`}).join('');
  const note=won?(higher?`${s.opened?'Well done! ':''}Level ${s.level+2} is open.`:'Excellent! This is the top level.')
    :higher&&!examOpen(s.level+1)?`You need ${paper.pass} marks to open Level ${s.level+2}.`:'Read the rules, then try new questions.';
  const weak=toPractise(s),list=[...weak].sort().map(k=>`Station ${k+1} (${STATIONS[k].name})`);
  const again=list.length?`<p class="label">To practise again: ${list.length>1?list.slice(0,-1).join(', ')+' and '+list.at(-1):list[0]}.</p>`:'';
  $('rule').innerHTML=`<h2>${s.marks} of ${n} marks</h2><p class="label">${s.timeUp?'Time is up. ':''}${note}</p><ul class="answers">${items}</ul>${again}`;
  say('');todo('');duck(won?'Well done!':'',won?'cap':'');
  /* an open station goes to its levels; a locked one to the first page, which says how to open it */
  const k=weak[0];
  buttons([...(won&&higher?[[`Try Level ${s.level+2}`,()=>startExam(s.level+1),{main:1,id:'up'}]]:[]),
    ['New questions',()=>startExam(s.level),{main:!(won&&higher),id:'again'}],
    ...(won?[]:[[`${stationOpen(k)?'Practise':'See'} Station ${k+1}`,()=>visit(k,stationOpen(k)?2:-1),{id:'toPlay'}]]),
    ['Choose a level',()=>go(4),{id:'choose'}]]);
}
