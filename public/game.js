const INK='#1d1743',HAIR='#2a1a14',$=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const st=`stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const NUM=['','One','Two','Three'];

/* ---------- drawings, each in a 120 x 112 box ---------- */
function person(style,skin,shirt,extra){
  let back='',hair;
  if(style==='tail')back=`<path d="M76 24q30 0 22 52q-8-20-26-24z" fill="${HAIR}" ${st}/>`;
  if(style==='scarf')back=`<path d="M26 94Q20 10 60 12Q100 10 94 94Z" fill="#ffb200" ${st}/>`;
  if(style==='short')hair=`<path d="M34 43Q32 16 55 19l5-11 6 11Q88 18 86 43Q76 28 60 31Q44 28 34 43Z" fill="${HAIR}" ${st}/>`;
  else if(style==='side')hair=`<path d="M34 45Q30 15 62 17Q90 17 86 43Q80 29 71 27Q54 41 34 45Z" fill="${HAIR}" ${st}/>`;
  else if(style==='scarf')hair=`<path d="M32 48Q32 14 60 15Q88 14 88 48Q82 23 60 23Q38 23 32 48Z" fill="#ffb200" ${st}/>`;
  else hair=`<path d="M34 45Q32 17 60 18Q88 17 86 45Q74 27 62 28Q54 39 34 45Z" fill="${HAIR}" ${st}/>`;
  return `${back}<path d="M30 114Q30 74 60 74Q90 74 90 114Z" fill="${shirt}" ${st}/><rect x="53" y="66" width="14" height="12" fill="${skin}"/>
  <circle cx="60" cy="46" r="26" fill="${skin}" ${st}/>${hair}<g class="eyes" fill="${INK}"><circle cx="51" cy="47" r="3.5"/><circle cx="69" cy="47" r="3.5"/></g>${extra}`;
}
const SMILE=`<path d="M51 57q9 9 18 0" fill="none" ${st}/>`;
const NOTES=`<g class="notes" fill="${INK}"><circle cx="97" cy="30" r="5"/><path d="M101 30V10l10 5" fill="none" ${st}/><circle cx="12" cy="42" r="4"/><path d="M15 42V25" ${st}/></g>`;
const FUR=['#f59a3d','#9aa3b5','#f3e3c8','#4a4560'];
const DRAW={
  boy:i=>person(['short','side','short'][i],['#d89a6c','#e8b48a','#c98a5c'][i],['#2563eb','#23a065','#7c4fd0'][i],SMILE+`<g class="bat"><path d="M92 94V80" ${st} stroke-width="6"/><rect x="85" y="38" width="14" height="44" rx="5" fill="#f0c27a" ${st}/></g>`),
  girl:(i,v)=>person(['tail','scarf','plain'][i],['#e8b48a','#d89a6c','#c98a5c'][i],['#e23b3f','#0f9aa0','#d8478c'][i],v==='read'
    ?SMILE+`<path d="M28 84L60 92L92 84V108L60 114L28 108Z" fill="#fff" ${st}/><path d="M60 92V113" ${st}/>`
    :`<ellipse cx="60" cy="60" rx="6" ry="7" fill="#8f1f35" ${st}/>`+NOTES),
  cat:i=>`<g class="bob"><path d="M88 96q26-6 16-38" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M88 96q26-6 16-38" fill="none" stroke="${FUR[i]}" stroke-width="7" stroke-linecap="round"/>
    <g fill="${FUR[i]}" ${st}><ellipse cx="60" cy="88" rx="31" ry="21"/><path d="M36 40L34 12L54 26H66L86 12L84 40Z"/><circle cx="60" cy="48" r="27"/></g>
    <g class="eyes" fill="${i===3?'#ffd23f':INK}"><circle cx="50" cy="46" r="4"/><circle cx="70" cy="46" r="4"/></g><path d="M56 55h8l-4 5z" fill="#ff4d8d"/><path d="M60 60q-5 7-10 2M60 60q5 7 10 2M30 54l-14-3M30 60l-14 3M90 54l14-3M90 60l14 3" fill="none" stroke="${i===3?'#fff5d6':INK}" stroke-width="2.5" stroke-linecap="round"/></g>`,
  bird:()=>`<path d="M50 96v14M66 96v14" ${st}/><g class="bob"><path d="M26 74L4 90L28 90Z" fill="#167a49" ${st}/><ellipse cx="58" cy="68" rx="36" ry="32" fill="#35c27c" ${st}/><path d="M36 66q18 26 36 4q-14-14-36-4z" fill="#167a49" ${st}/><circle cx="76" cy="54" r="4" fill="${INK}"/><path d="M90 52L112 46L93 63Z" fill="#ffb200" ${st}/><path d="M91 64L108 72L88 72Z" fill="#ffb200" ${st}/></g>`+`<g transform="translate(6 -8)">${NOTES}</g>`,
  goat:()=>`<g fill="#fff" ${st}><path d="M28 84v26M46 88v22M72 88v22M88 84v26" stroke-width="7"/><ellipse cx="54" cy="74" rx="38" ry="22"/></g><g class="bob"><path d="M78 30q-4-20-18-20M92 30q2-20 16-22" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M70 32H102L98 62Q86 74 75 62Z" fill="#fff" ${st}/><path d="M70 36L54 42L70 48M102 36L116 42L102 48" fill="#e9c9a8" ${st}/><circle cx="79" cy="45" r="3.5" fill="${INK}"/><circle cx="93" cy="45" r="3.5" fill="${INK}"/><path d="M82 70l4 13 5-13z" fill="#cfcfd8" ${st}/><path d="M88 60l22 6M90 62l18 12" stroke="#23a065" stroke-width="4" stroke-linecap="round"/></g>`
};
const pic=(noun,i,verb)=>`<svg viewBox="0 0 120 112" aria-hidden="true">${DRAW[noun](i,verb)}</svg>`;
document.querySelectorAll('.gear').forEach(g=>g.innerHTML=`<g fill="#ffb200" ${st}>${[0,45,90,135].map(a=>`<rect x="-6" y="-27" width="12" height="54" rx="2" transform="rotate(${a})"/>`).join('')}<circle r="19"/><circle r="7" fill="${INK}"/></g>`);

const TOYS={boy:{det:'The',noun:'boy',verb:'play',rest:'cricket.'},girl:{det:'The',noun:'girl',verb:'sing',rest:''},cat:{det:'The',noun:'cat',verb:'jump',rest:''}};
/* ---------- state and drawing ---------- */
const S0={station:0,stage:0,toy:'boy',who:'boy',n:1,step:0,q:0,level:null,i:0,missed:[],solved:false,end:false};
let state,busy=false;
const S=document.createElement('span');S.className='s';S.textContent='s';

const move=(el,frames,ms,o)=>calm?Promise.resolve():el.animate(frames,{duration:ms,...o}).finished.catch(()=>{});
function say(t,kind){$('msg').textContent=t;$('msg').className='msg '+(kind||'')}
function sentence(r,where,tappable){
  $('screen').className='screen';
  $('screen').innerHTML=`<span class="w">${r.det}</span><button type="button" class="w noun" id="wN" aria-label="Put the S on ${r.noun}">${r.noun}<span class="slot" id="slN"></span></button><button type="button" class="w verb" id="wV" aria-label="Put the S on ${r.verb}">${r.verb}<span class="slot" id="slV"></span></button>${r.rest?`<span class="w">${r.rest}</span>`:''}<span id="tray"></span>`;
  $(where==='N'?'slN':where==='V'?'slV':'tray').append(S);
  for(const k of['N','V']){const b=$('w'+k);b.disabled=!tappable;b.classList.toggle('ask',tappable&&!where);b.onclick=()=>place(k)}
}
function cast(r){
  $('cast').innerHTML=Array.from({length:r.n},(_,i)=>`<div class="who">${pic(r.noun,i,r.verb)}</div>`).join('');
  $('count').textContent=NUM[r.n];
}
function cover(text){$('cover').textContent=text||'';$('cover').classList.toggle('up',!text);$('count').hidden=!!text}
function buttons(list){
  $('controls').innerHTML='';
  list.forEach(([label,fn,o={}])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=!!o.off;b.className=o.cls||(o.main?'main':'');if(o.id)b.id=o.id;b.onclick=()=>{if(!busy)fn(b)};$('controls').append(b)});
}
async function jumpS(k){
  const a=S.getBoundingClientRect();$(k==='N'?'slN':'slV').append(S);const b=S.getBoundingClientRect();
  if(calm)return;
  const g=S.cloneNode(true);g.classList.add('ghost');g.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;font-size:${getComputedStyle(S).fontSize}`;
  document.body.append(g);S.style.visibility='hidden';
  const x=b.left-a.left,y=b.top-a.top;
  await move(g,[{transform:'none'},{transform:`translate(${x/2}px,${y/2-62}px) scale(1.7) rotate(180deg)`},{transform:`translate(${x}px,${y}px) rotate(360deg)`}],850,{easing:'ease-in-out',fill:'forwards'});
  g.remove();S.style.visibility='';
  move(S.parentElement.parentElement,[{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],260);
}
const drop=el=>move(el,[{transform:'translateY(-170px)'},{transform:'translateY(0)',offset:.6},{transform:'translateY(-16px)',offset:.8},{transform:'none'}],650,{easing:'ease-in'});
async function run(ms){$('machine').classList.add('run');await new Promise(f=>setTimeout(f,calm?0:ms));$('machine').classList.remove('run')}

/* ---------- 1. Watch ---------- */
function watchButtons(){
  const s=state,t=s.toy,add=main=>[`Add a ${t}`,()=>change(1),{main,id:'add'}];
  buttons(s.step===0?[add(1)]
    :s.step===1?[['Take one out',()=>change(-1),{main:1,id:'take'}]]
    :s.step===2?(t==='boy'?[]:[add(1)])
    :[...(s.n<3?[add(0)]:[]),['Find the rule',()=>go(1),{main:1,id:'toRule'}]]);
  if(s.step===2&&t==='boy'){
    const d=document.createElement('div');d.className='pick';
    for(const k of['girl','cat']){const b=document.createElement('button');b.type='button';b.id='toy-'+k;b.className='main';b.textContent=k[0].toUpperCase()+k.slice(1);
      b.onclick=()=>{if(busy)return;state.toy=k;state.n=1;render();drop($('cast').firstElementChild)};d.append(b)}
    $('controls').append(d);
  }
  if(s.step>=3){const b=$('toRule');
    requestAnimationFrame(()=>{if(b.isConnected&&b.getBoundingClientRect().bottom>innerHeight)b.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})})}
}
async function change(d){
  const s=state,old=s.n;if(old+d<1||old+d>3)return;
  busy=true;s.n+=d;
  $('machine').classList.add('run');
  const r={...TOYS[s.toy],n:s.n};
  if(d<0)await move($('cast').lastElementChild,[{transform:'none'},{transform:'translateY(-180px)'}],380,{easing:'ease-in'});
  if(state!==s)return;
  cast(r);if(d>0)await drop($('cast').lastElementChild);
  if(state!==s)return;
  if((old>1)!==(s.n>1))await jumpS(s.n>1?'N':'V');
  if(state!==s)return;
  $('machine').classList.remove('run');
  if(s.step===0&&d>0)s.step=1;else if(s.step===1&&s.n===1)s.step=2;else if(s.step===2&&s.toy!=='boy'&&d>0)s.step=3;
  watchMsg();
  if(old>1&&s.n===3)say(`Three ${s.toy}s, and the S did not move. Two or twenty, it stays on the noun.`);
  watchButtons();busy=false;
}

/* ---------- 2. Find the rule ---------- */
async function placeRule(k){
  const s=state;busy=true;const right=s.q===0?'V':'N';
  await jumpS(k);
  if(state!==s)return;
  if(k!==right){Music.fx('wrong');duck('Oops! One or many?','point');
    move($('machine'),[{transform:'none'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],350);
    say(state.q===0?'“Boys” means more than one boy, but only one is in the window.':'“Plays” is for one boy, but two are in the window.','bad');
    todo('Try again: tap the other word.');busy=false;return;
  }
  Music.fx('right');duck('Good job!','jump');await run(900);if(state!==s)return;s.q++;busy=false;render();
}
function showRule(){
  const p=n=>`<svg viewBox="0 0 ${n*110+10} 112" aria-hidden="true">${Array.from({length:n},(_,i)=>`<g transform="translate(${i*110} 0)">${DRAW.boy(i)}</g>`).join('')}</svg>`;
  $('rule').innerHTML=`<h2>You found the rule</h2>
  <div class="row">${p(1)}<div><p class="eg">The boy play<span class="g">s</span>.</p><p><b>One:</b> the S goes on the <b>verb</b>.</p></div></div>
  <div class="row">${p(2)}<div><p class="eg">The boy<span class="g">s</span> play.</p><p><b>More than one:</b> the S goes on the <b>noun</b>.</p></div></div>
  <details class="more"><summary>Why? And watch out!</summary><p class="care"><b>Why?</b> They are two different S’s. On a noun, S means “more than one”. On a verb, S means “just one is doing it”.</p>
  <p class="care"><b>Watch out:</b> after <b>I</b> and <b>you</b>, the verb has no S: I play, you play. The rule is for the present tense, and a few nouns, such as “children”, are plural without an S.</p></details>`;
  say('');
  buttons([['Try it yourself',()=>go(2),{main:1,id:'toTurn'}]]);
}

/* ---------- Station 2, Watch: the whole verb flips between has and have ---------- */
const ballInHand=`<circle cx="100" cy="92" r="13" fill="#e23b3f" ${st}/>${'<path d="M89 88q11 9 22 0" fill="none" stroke="#fff" stroke-width="2"/>'}`;
const pill=(t,x=112)=>`<rect x="${x-8-t.length*7}" y="20" width="${16+t.length*14}" height="30" rx="15" fill="#fff" ${st}/><text x="${x}" y="41" text-anchor="middle" font-size="16" font-family="Bungee,Impact,sans-serif" fill="${INK}">${t}</text>`;
/* who: 'boy' (n of them), 'I' or 'You' */
function cast2(who,n){
  const one=(body,label)=>`<div class="who"><svg viewBox="0 0 120 112" aria-hidden="true">${body}${ballInHand}${label?pill(label):''}</svg></div>`;
  $('cast').innerHTML=who==='boy'?Array.from({length:n},(_,i)=>one(BOY(i))).join(''):who==='I'?one(BOY(1),'I'):one(GIRL(2),'YOU');
  $('count').textContent=who==='boy'?NUM[n]:'One';
}
const verb2=(who,n)=>who==='boy'&&n===1?'has':'have';
function sentence2(who,n,blank){
  const boys=who==='boy';
  $('screen').className='screen';
  $('screen').innerHTML=(boys?`<span class="w">The</span><span class="w noun" id="n2">boy${n>1?'<span class="s">s</span>':''}</span>`:`<span class="w noun" id="n2">${who}</span>`)
    +(blank?'<span class="blank" id="bl">&nbsp;</span>':`<span class="w verb" id="v2">${verb2(who,n)}</span>`)+'<span class="w">a ball.</span>';
}
async function turnOver(el,html){
  await move(el,[{transform:'perspective(300px) rotateX(0)'},{transform:'perspective(300px) rotateX(90deg)'}],240,{easing:'ease-in'});
  el.innerHTML=html;
  await move(el,[{transform:'perspective(300px) rotateX(-90deg)'},{transform:'perspective(300px) rotateX(0) scale(1.15)',offset:.8},{transform:'none'}],380,{easing:'ease-out'});
}
function watch2(){
  const s=state;cover();cast2(s.who,s.n);sentence2(s.who,s.n);watch2Msg();watch2Buttons();duck('',s.step?'':'flag');
}
function watch2Msg(){
  const s=state;
  say(['','Two boys: “has” flips to “have”.','One boy: it flips back to “has”.','Only one person, but “I” takes “have”.','“You” takes “have” too.'][s.step]);
  todo(['Tap “Add a boy”. Watch the verb.','Now tap “Take one out”.','Now tap “I”. Watch the verb.','Now tap “You”.','Now tap “Find the rule”.'][s.step]);
}
function watch2Buttons(){
  const step=state.step;
  buttons([step===0?['Add a boy',()=>change2('boy',2),{main:1,id:'add'}]
    :step===1?['Take one out',()=>change2('boy',1),{main:1,id:'take'}]
    :step===2?['I',()=>change2('I',1),{main:1,id:'who-I'}]
    :step===3?['You',()=>change2('You',1),{main:1,id:'who-You'}]
    :['Find the rule',()=>go(1),{main:1,id:'toRule'}]]);
}
async function change2(who,n){
  const s=state,before=verb2(s.who,s.n);busy=true;buttons([]);$('machine').classList.add('run');
  if(who==='boy'&&n<s.n)await move($('cast').lastElementChild,[{transform:'none'},{transform:'translateY(-180px)'}],380,{easing:'ease-in'});
  if(state!==s)return;
  s.who=who;s.n=n;cast2(who,n);
  if(n>1||who!=='boy')await drop($('cast').lastElementChild);
  if(state!==s)return;
  const after=verb2(who,n);sentence2(who,n);
  if(after!==before){$('v2').textContent=before;await turnOver($('v2'),after)}
  if(state!==s)return;
  $('machine').classList.remove('run');s.step++;watch2Msg();watch2Buttons();busy=false;
}

/* ---------- Station 2, Find the rule ---------- */
const ASK2=[['boy',1,'ONE boy. Tap the correct verb.'],['boy',2,'TWO boys. Tap the correct verb.'],['I',1,'One person, but it is “I”. Tap.']];
function askRule2(){
  const s=state,[who,n,line_]=ASK2[s.q];cover();cast2(who,n);sentence2(who,n,true);
  say(['','Yes, “The boy has a ball.”','Yes, “The boys have a ball.”'][s.q],s.q?'good':'');todo(line_);
  buttons(['has','have'].map(w=>[w,()=>placeRule2(w),{cls:'word',id:'v-'+w}]));
}
async function placeRule2(w){
  const s=state,[who,n]=ASK2[s.q],right=verb2(who,n);busy=true;
  const b=$('bl');b.className='blank full';b.textContent=w;
  await turnOver(b,w);
  if(state!==s)return;
  if(w!==right){
    b.classList.add('bad');shake();Music.fx('wrong');duck(who==='I'?'Oops! “I” is special.':'Oops! One or many?','point');
    say(who==='I'?'“I” never takes “has”.':n===1?'“Have” is for more than one, but only one boy is here.':'“Has” is for just one, but two boys are here.','bad');
    todo('Try again: tap the other word.');
    await new Promise(f=>setTimeout(f,900));if(state!==s)return;
    b.className='blank';b.innerHTML='&nbsp;';busy=false;return;
  }
  buttons([]);Music.fx('right');duck('Good job!','jump');await run(900);if(state!==s)return;s.q++;busy=false;render();
}
function showRule2(){
  const p=(n,draw)=>`<svg viewBox="0 0 ${n*110+10} 112" aria-hidden="true">${Array.from({length:n},(_,i)=>`<g transform="translate(${i*110} 0)">${draw(i)}</g>`).join('')}</svg>`;
  $('rule').innerHTML=`<h2>You found the rule</h2>
  <div class="row">${p(1,i=>BOY(i)+ballInHand)}<div><p class="eg small">The boy <span class="g">has</span> a ball.</p><p><b>One</b> person or thing: use <b>has</b>.</p></div></div>
  <div class="row">${p(2,i=>BOY(i)+ballInHand)}<div><p class="eg small">The boys <span class="g">have</span> a ball.</p><p><b>More than one:</b> use <b>have</b>.</p></div></div>
  <div class="row">${p(1,()=>BOY(1)+pill('I',102))}<div><p class="eg small">I <span class="g">have</span> a ball.</p><p><b>I</b> and <b>you</b> always take <b>have</b>.</p></div></div>
  <details class="more"><summary>Why? And watch out!</summary><p class="care"><b>Why?</b> “Has” is what “have” becomes when just one person or thing has it. It ends in S, like “plays”.</p>
  <p class="care"><b>Watch out:</b> look for who has it. “The girl with two books <b>has</b> a pen.” The girl has the pen, so “has”.</p></details>`;
  say('');todo('');
  buttons([['Try it yourself',()=>go(2),{main:1,id:'toTurn'}]]);
}

/* ---------- Station 3, Watch: a name tag changes, and am / is / are flips with it ---------- */
/* each step: the word in the sentence, the verb, the people in the window, the button that comes next */
const TAG3={
  I:{verb:'am',people:[[()=>BOY(1),'I']]},
  You:{verb:'are',people:[[()=>GIRL(2),'YOU']]},
  He:{verb:'is',people:[[()=>BOY(0),'HE']]},
  She:{verb:'is',people:[[()=>GIRL(0),'SHE']]},
  We:{verb:'are',people:[[()=>BOY(1),'WE'],[()=>GIRL(0),'']]},
  They:{verb:'are',people:[[()=>BOY(2),'THEY'],[()=>GIRL(1),'']]},
  'Ali and Sara':{verb:'are',people:[[()=>BOY(0),'ALI'],[()=>GIRL(0),'SARA']]}
};
const STEPS3=['I','You','He','She','We','They','Ali and Sara'];
function cast3(people){
  $('cast').innerHTML=people.map(([draw,tag])=>`<div class="who"><svg viewBox="0 0 120 112" aria-hidden="true">${draw()}${tag?pill(tag,100):''}</svg></div>`).join('');
  $('count').textContent=NUM[people.length];
}
function sentence3(subject,verb,rest){
  $('screen').className='screen';
  $('screen').innerHTML=`<span class="w noun">${subject}</span>`+(verb?`<span class="w verb" id="v2">${verb}</span>`:'<span class="blank" id="bl">&nbsp;</span>')+`<span class="w">${rest}</span>`;
}
function watch3(){
  const s=state,who=STEPS3[s.step],x=TAG3[who];cover();cast3(x.people);sentence3(who,x.verb,'happy.');watch3Msg();watch3Buttons();duck('',s.step?'':'flag');
}
function watch3Msg(){
  const step=state.step,next=STEPS3[step+1];
  say(['','“You” takes “are”.','One boy, “he”: it is “is”.','One girl, “she”: “is” stays.','“We” is more than one: “are”.','“They” takes “are” too.','Two people joined by “and”: “are”.'][step]);
  todo(next?`Now tap “${next}”. Watch the verb.`:'Now tap “Find the rule”.');
}
function watch3Buttons(){
  const next=STEPS3[state.step+1];
  buttons([next?[next,()=>change3(next),{main:1,id:'who-'+next.split(' ')[0]}]:['Find the rule',()=>go(1),{main:1,id:'toRule'}]]);
}
async function change3(who){
  const s=state,before=TAG3[STEPS3[s.step]].verb,x=TAG3[who];busy=true;buttons([]);$('machine').classList.add('run');
  cast3(x.people);
  for(const el of [...$('cast').children])drop(el);
  sentence3(who,x.verb,'happy.');
  if(x.verb!==before){$('v2').textContent=before;await turnOver($('v2'),x.verb)}else await new Promise(f=>setTimeout(f,calm?0:600));
  if(state!==s)return;
  $('machine').classList.remove('run');s.step++;watch3Msg();watch3Buttons();busy=false;
}

/* ---------- Station 3, Find the rule ---------- */
const ASK3=[
  {subject:'I',people:[[()=>BOY(1),'I']],right:'am',task:'This is “I”. Tap the correct verb.'},
  {subject:'The boy',people:[[()=>BOY(0),'']],right:'is',task:'ONE boy. Tap the correct verb.'},
  {subject:'The boys',people:[[()=>BOY(0),''],[()=>BOY(1),'']],right:'are',task:'TWO boys. Tap the correct verb.'}
];
function askRule3(){
  const s=state,q=ASK3[s.q];cover();cast3(q.people);sentence3(q.subject,'','happy.');
  say(['','Yes, “I am happy.”','Yes, “The boy is happy.”'][s.q],s.q?'good':'');todo(q.task);
  buttons(['is','am','are'].map(w=>[w,()=>placeRule3(w),{cls:'word',id:'v-'+w}]));
}
async function placeRule3(w){
  const s=state,q=ASK3[s.q];if(busy)return;busy=true;
  const b=$('bl');b.className='blank full';b.textContent=w;
  await turnOver(b,w);
  if(state!==s)return;
  if(w!==q.right){
    b.classList.add('bad');shake();Music.fx('wrong');duck(q.right==='am'?'Oops! “I” is special.':'Oops! One or many?','point');
    say(q.right==='am'?'“I” takes only “am”.':w==='am'?'“Am” is only for “I”.':q.right==='is'?'“Are” is for more than one, but only one boy is here.':'“Is” is for just one, but two boys are here.','bad');
    todo('Try again: tap another word.');
    await new Promise(f=>setTimeout(f,900));if(state!==s)return;
    b.className='blank';b.innerHTML='&nbsp;';busy=false;return;
  }
  buttons([]);Music.fx('right');duck('Good job!','jump');await run(900);if(state!==s)return;s.q++;busy=false;render();
}
function showRule3(){
  const p=(n,draw)=>`<svg viewBox="0 0 ${n*110+10} 112" aria-hidden="true">${Array.from({length:n},(_,i)=>`<g transform="translate(${i*110} 0)">${draw(i)}</g>`).join('')}</svg>`;
  $('rule').innerHTML=`<h2>You found the rule</h2>
  <div class="row">${p(1,()=>BOY(1)+pill('I',102))}<div><p class="eg small">I <span class="g">am</span> happy.</p><p>Only <b>I</b> takes <b>am</b>.</p></div></div>
  <div class="row">${p(1,i=>BOY(i))}<div><p class="eg small">The boy <span class="g">is</span> happy.</p><p><b>One</b> person or thing: use <b>is</b>.</p></div></div>
  <div class="row">${p(2,i=>BOY(i))}<div><p class="eg small">The boys <span class="g">are</span> happy.</p><p><b>More than one</b>, and <b>you</b>: use <b>are</b>.</p></div></div>
  <details class="more"><summary>Why? And watch out!</summary><p class="care"><b>Why?</b> “Am”, “is” and “are” are three forms of one verb, “be”. The subject chooses the form.</p>
  <p class="care"><b>Watch out:</b> “Ali and Sara <b>are</b> friends.” Two joined by “and” are more than one. “The box of apples <b>is</b> heavy.” The box is heavy, so “is”.</p></details>`;
  say('');todo('');
  buttons([['Try it yourself',()=>go(2),{main:1,id:'toTurn'}]]);
}

/* ---------- the stations ----------
   ratio: how many of each kind go into one set of 8, as [one is doing it, more than one].
   A single number means "this many, either way", and 'rest' fills the set up to 4 and 4. */
const who_=q=>q[0].match(/\{([^}]+)\}/)[1];
const special=q=>['I','You'].includes(who_(q))&&`“${who_(q)}” is special. Which word does it take?`;
const STATIONS=[
  {name:'play / plays',mark:'S',bank:BANK,watchTitle:'Watch the S',asks:2,
    watch:()=>{const s=state,r={...TOYS[s.toy],n:s.n};cover();cast(r);sentence(r,s.n>1?'N':'V',false);watchMsg();watchButtons();duck('',s.step?'':'flag')},
    ask:()=>askRule(),card:()=>showRule(),
    ratio:[{plain:[3,3],trick:[1,1]},{plain:[1,2],trick:[2,2],new:[1,0]},{plain:[2,3],new:[2,1]}],
    options:v=>[v,v+'s'],right:q=>q[2]?q[1]:q[1]+'s',
    fill:(w,v)=>w===v?v:v+'<span class="s">s</span>',
    filled:q=>q[2]?q[1]:`<span class="nb">${q[1]}<span class="g">s</span></span>`,
    doer:(w,many)=>many?w.slice(0,-1)+'<span class="s">s</span>':w,
    hint:()=>'Who is doing it? Count only them.',clue:()=>'How many are doing it?',
    noS:'so the verb has no S'},
  {name:'has / have',mark:'has',bank:BANK2,watchTitle:'Watch the verb',asks:3,
    watch:()=>watch2(),ask:()=>askRule2(),card:()=>showRule2(),
    ratio:[{plain:[3,3],trick:[1,1]},{new:1,trick:[2,2],plain:'rest'},{plain:[2,3],new:[2,1]}],
    options:()=>['has','have'],right:q=>q[2]?'have':'has',
    fill:w=>`<span class="got">${w}</span>`,
    filled:q=>`<span class="g">${q[2]?'have':'has'}</span>`,
    doer:w=>w,
    hint:q=>special(q)||'Who has it? Count only them.',clue:q=>special(q)||'How many have it?'},
  {name:'is / am / are',mark:'is',bank:BANK3,watchTitle:'Watch the verb',asks:3,
    watch:()=>watch3(),ask:()=>askRule3(),card:()=>showRule3(),
    ratio:[{plain:[3,3],trick:[1,1]},{new:1,trick:[2,2],plain:'rest'},{plain:[2,3],new:[2,1]}],
    options:()=>['is','am','are'],right:q=>q[1],
    fill:w=>`<span class="got">${w}</span>`,
    filled:q=>`<span class="g">${q[1]}</span>`,
    doer:w=>w,
    hint:q=>special(q)||'Who is it about? Count only them.',clue:q=>special(q)||'How many is it about?'}
];
const ST=()=>STATIONS[state.station||0];

/* ---------- 3. Your turn: the questions are in questions/station1.js to station3.js ---------- */
const KEYS=['easy','medium','hard'];
/* a level of a station as one number: 0 to 2 for Station 1, 3 to 5 for Station 2, 6 to 8 for Station 3 */
const slot=level=>(state.station||0)*3+level;
const sortOf=q=>q.mystery?'new':q.trick?'trick':'plain';
const short=q=>[q.sentence,q.verb,q.many?1:0,q.picture||'',q.why,...(q.mystery?[1]:[])];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* sentences the student has not met come first; old ones return when a kind runs out */
function drawSet(level){
  const key=slot(level),list=ST().bank[KEYS[level]],used=new Set((save.used[key]||[]).filter(n=>n<list.length)),picked=[];
  const take=(sort,many,need)=>{
    const group=[...list.keys()].filter(n=>sortOf(list[n])===sort&&(many===null||!!list[n].many===!!many));
    let got=shuffle(group.filter(n=>!used.has(n))).slice(0,need);
    if(got.length<need){
      group.forEach(n=>used.delete(n));
      got=got.concat(shuffle(group.filter(n=>!got.includes(n))).slice(0,need-got.length));
    }
    got.forEach(n=>used.add(n));picked.push(...got);
  };
  for(const[sort,counts]of Object.entries(ST().ratio[level])){
    if(typeof counts==='number')take(sort,null,counts);
    else if(counts==='rest')[0,1].forEach(many=>take(sort,many,4-picked.filter(n=>!!list[n].many===!!many).length));
    else counts.forEach((need,many)=>take(sort,many,need));
  }
  save.used[key]=[...used];keep();
  let order;  // not a new idea first, and never four of one kind in a row
  do order=shuffle([...picked]);while(list[order[0]].mystery||/0000|1111/.test(order.map(n=>+!!list[n].many).join('')));
  return{set:order.map(n=>short(list[n])),riders:order.map(n=>list[n].riders)};
}
const LEVELS=['Easy','Medium','Hard'],HELP=['Picture and hint','Picture only','Words only'];

/* ---------- pictures, one 360 x 150 scene each ---------- */
const at=(x,inner,w=120,y)=>`<svg class="rider" x="${x}" y="${y??150-w*112/120}" width="${w}" height="${w*112/120}" viewBox="0 0 120 112" overflow="visible">${inner}</svg>`;
const line=(d,w=3,c=INK)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const BOY=(i,x='')=>person(['short','side','short'][i],['#d89a6c','#e8b48a','#c98a5c'][i],['#2563eb','#23a065','#7c4fd0'][i],SMILE+x);
const GIRL=(i,x=SMILE,shirt)=>person(['tail','scarf','plain'][i],['#e8b48a','#d89a6c','#c98a5c'][i],shirt||['#e23b3f','#0f9aa0','#d8478c'][i],x);
const BAT=`<g class="bat"><path d="M92 94V80" ${st}/><rect x="85" y="38" width="14" height="44" rx="5" fill="#f0c27a" ${st}/></g>`;
const walker=(inner,fast='')=>`<g class="leg ${fast}">${line('M50 88V108H40',7)}</g><g class="leg two ${fast}">${line('M70 88V108H80',7)}</g><g transform="translate(12 -3) scale(.8)">${inner}</g>`;
const quietBird=()=>DRAW.bird().split('<g transform="translate(6 -8)">')[0];
const sleeper=i=>DRAW.cat(i).replace(/<g class="eyes"[\s\S]*?<\/g>/,line('M44 47q6 5 12 0M64 47q6 5 12 0',3,i===3?'#ffd23f':INK)).replace('class="bob"','class="breathe"');
const zzz=(x,y)=>`<g class="notes rider" font-family="Bungee,Impact,sans-serif" fill="${INK}"><text x="${x}" y="${y}" font-size="20">Z</text><text x="${x+16}" y="${y-18}" font-size="14">z</text></g>`;
const mat=(x,rx)=>`<ellipse cx="${x}" cy="142" rx="${rx}" ry="9" fill="#e23b3f" ${st}/>`;
const book=(x,c)=>`<rect x="${x}" y="78" width="23" height="29" rx="2" fill="${c}" ${st}/>${line(`M${x+5} 80v25`)}`;
const bag=(x,c)=>line(`M${x+9} 116q9-18 18 0`,4)+`<rect x="${x}" y="114" width="36" height="32" rx="7" fill="${c}" ${st}/><rect x="${x+8}" y="126" width="20" height="10" rx="3" fill="#fff5d6" ${st}/>`;
const sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#ffb200" ${st}/><g class="notes">${line(`M${x} ${y-28}v7M${x} ${y+21}v7M${x-28} ${y}h7M${x+21} ${y}h7M${x-19} ${y-19}l5 5M${x+19} ${y-19}l-5 5`,3,'#ffb200')}</g>`;
const mango=`<g class="bob"><path d="M84 80q20-8 26 10q0 18-20 18q-16-6-6-28z" fill="#ffb200" ${st}/><path d="M92 77q8-12 18-6q-8 10-18 6z" fill="#23a065" ${st}/></g>`;
const cup=`<path d="M80 84h24l-4 24H84Z" fill="#c98548" ${st}/><g class="bob">${line('M88 78q-5-6 0-12M98 78q-5-6 0-12',3,'#fff')}</g>`;
const heart=x=>`<path class="bob" d="M${x} 24c-12-9-10-20 0-13c10-7 12 4 0 13z" fill="#ff4d8d" ${st}/>`;
const balloon=(x,y,c)=>line(`M${x} ${y+16}q8 14-2 30`,2)+`<ellipse class="bob" cx="${x}" cy="${y}" rx="14" ry="17" fill="${c}" ${st}/>`;
const SING=`<ellipse cx="60" cy="60" rx="6" ry="7" fill="#8f1f35" ${st}/>`;
const PICS={
 cat:()=>mat(180,62)+at(120,sleeper(0))+zzz(232,60),
 run:()=>`<g class="notes">${line('M28 80h34M18 100h38M178 80h24M170 100h26')}</g>`+at(65,walker(BOY(0),'fast'))+at(200,walker(BOY(1),'fast')),
 read:()=>at(65,DRAW.girl(0,'read'))+at(180,DRAW.girl(1,'read')),
 goat:()=>at(120,DRAW.goat()),
 tree:()=>`<rect x="166" y="80" width="28" height="70" fill="#8a5a2b" ${st}/><g fill="#23a065" ${st}><circle cx="120" cy="62" r="42"/><circle cx="240" cy="62" r="42"/><circle cx="180" cy="50" r="48"/></g>`+at(96,DRAW.bird(),78,22)+at(188,DRAW.bird(),78,14),
 books:()=>`<g class="hop">${at(120,GIRL(0)+book(4,'#23a065')+book(92,'#ffb200'))}</g>`,
 drink:()=>at(105,`<g class="dip">${quietBird()}</g>`)+`<ellipse cx="240" cy="130" rx="30" ry="9" fill="#7fd4e6" ${st}/><path d="M210 130q4 20 30 20t30-20q-14 9-30 9t-30-9z" fill="#fff" ${st}/>`,
 wool:()=>at(48,DRAW.cat(0))+at(192,DRAW.cat(1))+`<g class="roll"><circle cx="180" cy="132" r="16" fill="#e23b3f" ${st}/>${line('M167 126q14 2 24 14M172 120q14 8 18 26',2,'#fff')}</g>`,
 cricket:()=>at(50,BOY(0,BAT))+at(196,BOY(1,BAT))+`<circle class="bounce" cx="184" cy="120" r="11" fill="#e23b3f" ${st}/>`,
 tea:()=>sun(312,34)+bag(52,'#2563eb')+bag(100,'#7c4fd0')+at(160,GIRL(0,SMILE+cup)),
 cats:()=>mat(180,136)+at(58,sleeper(0))+at(182,sleeper(1))+zzz(300,62),
 walk:()=>`<g ${st}><rect x="12" y="78" width="78" height="72" fill="#fff5d6"/><path d="M4 80L51 40L98 80Z" fill="#e23b3f"/><rect x="38" y="108" width="26" height="42" fill="#8a5a2b"/></g>`+at(125,walker(GIRL(0)),108)+at(232,walker(GIRL(1)),108),
 mango:()=>heart(75)+heart(180)+heart(285)+at(22,BOY(0,mango),106)+at(127,BOY(1,mango),106)+at(232,BOY(2,mango),106),
 wall:()=>`<g class="leap">${at(120,DRAW.goat().replace('M78 30q-4-20-18-20M92 30q2-20 16-22','M78 32q-4-34-42-28M92 32q4-34 34-30'))}</g><g fill="#c9702c" ${st}>${[0,1,2,3].map(i=>`<rect x="${144+i%2*36}" y="${122+(i>1)*14}" width="36" height="14"/>`).join('')}</g>`,
 party:()=>balloon(28,40,'#ffb200')+balloon(62,62,'#2563eb')+balloon(312,52,'#7c4fd0')+balloon(342,32,'#23a065')+at(75,GIRL(0,SING+NOTES,'#e23b3f'))+at(175,GIRL(2,SING+NOTES,'#e23b3f')),
 roof:()=>sun(312,30)+`<g ${st}><path d="M60 150L180 86L300 150Z" fill="#e23b3f"/><path d="M92 150L180 104L268 150Z" fill="#fff5d6"/><rect x="164" y="124" width="32" height="26" fill="#8a5a2b"/></g>`+at(136,quietBird(),86,11)
};

/* ---------- the duck conductor ---------- */
const Y='#ffd23f';
$('duck').innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><g id="d-all">
 ${line('M38 86v9h-8M54 86v9h8',5,'#f59a3d')}
 <g ${st}><path d="M22 64L6 52L22 80Z" fill="${Y}"/><ellipse cx="46" cy="70" rx="28" ry="20" fill="${Y}"/>
 <path id="d-wing" d="M32 64q18-8 30 6q-14 16-30-6z" fill="#ffb200"/>
 <circle cx="62" cy="40" r="19" fill="${Y}"/><path d="M78 40l19 6-19 8z" fill="#f59a3d"/>
 <g id="d-cap"><path d="M43 30Q44 9 63 10Q80 11 80 27Z" fill="#2563eb"/><path d="M42 29H90" fill="none"/><circle cx="62" cy="19" r="4.5" fill="#ffb200"/></g></g>
 <g class="eyes"><circle cx="68" cy="37" r="3.2" fill="${INK}"/></g>
 <g id="d-flag" class="wave">${line('M26 72L14 22')}<path d="M14 22l26 6-21 14z" fill="#ff4d8d" ${st}/></g>
 <g id="d-lantern" class="wave">${line('M28 68L16 36M10 36q6-10 12 0')}<rect x="7" y="36" width="18" height="22" rx="5" fill="#ffb200" ${st}/><circle cx="16" cy="47" r="5" fill="#fff5d6"/></g>
 <g id="d-watch" class="tap"><circle cx="24" cy="62" r="13" fill="#fff" ${st}/>${line('M24 54v8h7',2.5)}</g>
 <path id="d-point" class="tap" d="M48 62Q26 52 8 16Q10 52 34 74Z" fill="#ffb200" ${st}/>
 <g id="d-steam" fill="#fff" ${st}><circle class="puff" cx="34" cy="20" r="6"/><circle class="puff late" cx="22" cy="28" r="5"/></g>
</g><path id="d-feather" d="M10 30q4-16 20-18q0 16-20 18z" fill="#fff" opacity="0" ${st}/></svg>`;
let cur=['',''],tickles=0,lastTickle=0,tickleBack=0;
function show(text,mood){
  $('bubble').textContent=text;$('bubble').hidden=!text;
  for(const p of['flag','lantern','watch','point','steam'])$('d-'+p).style.display=(mood===p||(p==='steam'&&mood==='watch'))?'':'none';
}
function duck(text='',mood=''){
  cur=[text,mood];clearTimeout(tickleBack);show(text,mood);
  if(mood==='jump')move($('d-all'),[{transform:'none'},{transform:'translateY(-18px)'},{transform:'none'},{transform:'translateY(-8px)'},{transform:'none'}],800);
  if(mood==='cap')move($('d-cap'),[{transform:'none'},{transform:'translate(0,-34px) rotate(-200deg)',offset:.5},{transform:'translate(0,0) rotate(-360deg)'}],1100,{iterations:2});
}
$('d-cap').style.cssText='transform-origin:62px 20px;transform-box:view-box';
$('duck').onclick=()=>{
  const now=Date.now();tickles=now-lastTickle<2500?tickles+1:1;lastTickle=now;clearTimeout(tickleBack);
  if(tickles>3)show('Back to work!','');
  else{
    show('Ha ha! That tickles!','');
    move($('d-all'),[0,-12,12,-9,9,0].map(a=>({transform:`rotate(${a}deg)`,transformOrigin:'46px 80px'})),600);
    move($('d-wing'),[0,-35,0,-35,0].map(a=>({transform:`rotate(${a}deg)`,transformOrigin:'34px 66px'})),600);
    move($('d-feather'),[{transform:'translate(0,0)',opacity:1},{transform:'translate(14px,28px) rotate(40deg)',opacity:1},{transform:'translate(-2px,62px) rotate(-30deg)',opacity:0}],1300);
  }
  tickleBack=setTimeout(()=>show(...cur),1800);
};

/* ---------- hint that appears in the centre, then flies into the white box ---------- */
let hintRun=0,idle=0;
function stopExtras(){hintRun++;$('box').classList.remove('waiting');clearTimeout(idle);document.querySelectorAll('.hintfly').forEach(e=>e.remove())}
async function flyHint(text,kind){
  const run=++hintRun,box=$('box');
  say(text,kind);
  if(calm)return;
  box.classList.add('waiting');
  const cs=getComputedStyle(box),h=document.createElement('div'),w=Math.min(330,innerWidth*.86),shade=getComputedStyle(document.documentElement).getPropertyValue('--ink');
  h.className='hintfly '+(kind||'');h.append(document.createElement('span'),document.createElement('b'));
  h.firstChild.textContent=text;h.lastChild.textContent=$('todo').textContent;
  Object.assign(h.style,{fontFamily:cs.fontFamily,fontWeight:cs.fontWeight,color:'var(--ink)',width:w+'px',fontSize:'1.6rem',padding:'18px 16px'});
  document.body.append(h);
  const hh=h.offsetHeight,r=box.getBoundingClientRect();
  const mid={left:`${(innerWidth-w)/2}px`,top:`${(innerHeight-hh)/2}px`,width:`${w}px`,height:`${hh}px`,fontSize:'1.6rem',padding:'18px 16px',borderRadius:'22px',boxShadow:`0 7px 0 ${shade}`};
  const end={left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`,fontSize:cs.fontSize,padding:`${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`,borderRadius:cs.borderTopLeftRadius,boxShadow:`0 0px 0 ${shade}`};
  await move(h,[{...mid,transform:'scale(.4)',opacity:0},{...mid,transform:'scale(1.05)',opacity:1,offset:.12},{...mid,transform:'scale(1)',offset:.2},{...mid,transform:'scale(1)',offset:.62},{...end,transform:'scale(1)',opacity:1}],2400,{easing:'ease-in-out',fill:'forwards'});
  if(run===hintRun)box.classList.remove('waiting');
  h.remove();
}

/* ---------- the sentence train: one carriage per finished sentence ---------- */
const COL=['#ff4d8d','#2563eb','#e23b3f'],COLNAME=['pink','blue','red'];
const THING={
 leaf:`<path d="M8 50Q6 14 52 8Q54 46 18 48Z" fill="#7fcf8d" ${st}/>${line('M10 52L40 22')}`,
 chart:`<rect x="10" y="4" width="40" height="52" rx="4" fill="#fff" ${st}/>${line('M22 20L38 40',10)}${line('M22 20L38 40',4,'#fff5d6')}`,
 planet:`<circle cx="30" cy="30" r="22" fill="#f59a3d" ${st}/><circle cx="22" cy="23" r="5" fill="#e23b3f"/><circle cx="38" cy="38" r="4" fill="#e23b3f"/>`,
 computer:`<rect x="3" y="10" width="26" height="26" rx="3" fill="#7fd4e6" ${st}/><rect x="31" y="10" width="26" height="26" rx="3" fill="#7fd4e6" ${st}/>${line('M16 36v12M44 36v12M8 50h44')}`,
 picture:`<rect x="5" y="9" width="50" height="42" rx="3" fill="#bfeaf5" ${st}/><circle cx="20" cy="22" r="6" fill="#ffb200"/><path d="M8 48L26 30L36 40L44 32L52 48Z" fill="#23a065"/>`,
 number:`<rect x="3" y="12" width="54" height="36" rx="7" fill="#ffb200" ${st}/><text x="30" y="38" text-anchor="middle" font-size="21" font-family="Bungee,Impact,sans-serif" fill="${INK}">123</text>`,
 tree:`<rect x="25" y="34" width="10" height="23" fill="#8a5a2b" ${st}/><circle cx="30" cy="23" r="20" fill="#23a065" ${st}/>`,
 heart:`<path d="M30 54C2 36 4 10 19 9q8 0 11 9q3-9 11-9c15 1 17 27-11 45z" fill="#e23b3f" ${st}/>`,
 water:`<path d="M30 4Q50 28 50 39a20 18 0 0 1-40 0Q10 28 30 4Z" fill="#4fb8d6" ${st}/>${line('M20 40q2 8 9 10',3,'#fff')}`,
 list:`<rect x="10" y="4" width="40" height="52" rx="4" fill="#fff" ${st}/>${line('M25 17h17M25 30h17M25 43h17')}${line('M17 17h1M17 30h1M17 43h1',5,'#e23b3f')}`,
 wall:`<rect x="4" y="12" width="52" height="38" fill="#e23b3f" ${st}/>${line('M4 25h52M4 38h52M30 12v13M17 25v13M43 25v13M30 38v12',2)}`,
 moon:`<circle cx="30" cy="30" r="24" fill="#fff5d6" ${st}/><g fill="#c9b27a"><circle cx="22" cy="22" r="6"/><circle cx="39" cy="34" r="8"/><circle cx="24" cy="42" r="4"/></g>`,
 coin:`<circle cx="30" cy="30" r="24" fill="#ffb200" ${st}/><text x="30" y="38" text-anchor="middle" font-size="20" font-family="Bungee,Impact,sans-serif" fill="${INK}">Rs</text>`,
 mountain:`<path d="M3 53L30 7L57 53Z" fill="#9aa3b5" ${st}/><path d="M21 22L30 7L39 22l-6-3-3 5-3-5z" fill="#fff" ${st}/>`,
 tower:`<rect x="21" y="20" width="18" height="36" fill="#f0c27a" ${st}/><path d="M17 20L30 3L43 20Z" fill="#e23b3f" ${st}/>${line('M30 28v5M30 40v5')}`,
 lung:`<path d="M26 20Q8 18 7 46q2 12 19 3zM34 20q18-2 19 26q-2 12-19 3z" fill="#ff9dbc" ${st}/>${line('M30 4v22M30 24l-6 8M30 24l6 8',4)}`,
 book:`<rect x="11" y="6" width="38" height="48" rx="4" fill="#2563eb" ${st}/>${line('M19 8v44')}<rect x="25" y="14" width="18" height="10" rx="2" fill="#fff5d6"/>`,
 key:`<circle cx="18" cy="30" r="13" fill="#ffb200" ${st}/><circle cx="16" cy="30" r="4" fill="#fff5d6" ${st}/>${line('M31 30h24M45 30v10M54 30v8',5)}`,
 plant:`<path d="M24 40V14q6-10 12 0v26M24 30h-9V18M36 34h10V22" fill="none" stroke="#23a065" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 40h30l-5 16H20Z" fill="#c9702c" ${st}/>`,
 map:`<path d="M5 12L22 7L38 13L55 8V48L38 53L22 47L5 52Z" fill="#fff5d6" ${st}/>${line('M22 7v40M38 13v40',2)}${line('M12 40q10-22 20-10t16-10',3,'#e23b3f')}`,
 window:`<rect x="8" y="7" width="44" height="46" rx="3" fill="#bfeaf5" ${st}/>${line('M30 7v46M8 30h44')}`,
 clock:`<circle cx="30" cy="30" r="24" fill="#fff" ${st}/>${line('M30 15v15h12',4)}`,
 tv:`<rect x="4" y="9" width="52" height="36" rx="6" fill="#4a4560" ${st}/><rect x="11" y="15" width="38" height="24" rx="2" fill="#bfeaf5"/>${line('M22 45l-6 10M38 45l6 10')}`
};
const HEADS={boy:['22 6 76 76',i=>BOY(i)],girl:['22 6 76 76',i=>GIRL(i)],cat:['22 6 76 76',i=>DRAW.cat(i)],goat:['48 4 74 74',()=>DRAW.goat()],bird:['24 30 90 74',()=>quietBird()]};
function rider(kind){
  if(THING[kind])return `<svg viewBox="0 0 60 60" aria-hidden="true">${THING[kind]}</svg>`;
  const[,name,i]=kind.match(/([a-z]+)(\d?)/),[box,draw]=HEADS[name];
  return `<svg viewBox="${box}" aria-hidden="true">${draw(+i||0)}</svg>`;
}
const LOCO=`<svg viewBox="0 0 60 52" aria-hidden="true"><g fill="#fff"><circle class="puff" cx="42" cy="8" r="4"/><circle class="puff late" cx="42" cy="8" r="4"/></g><g ${st}><rect x="3" y="12" width="24" height="29" rx="3" fill="#ffb200"/><rect x="1" y="7" width="28" height="7" rx="3" fill="#ff4d8d"/><rect x="27" y="23" width="26" height="18" rx="4" fill="#ffb200"/><rect x="38" y="12" width="9" height="12" fill="#ff4d8d"/><path d="M53 32L59 44H50Z" fill="#ff4d8d"/><rect x="7" y="17" width="16" height="14" rx="3" fill="#bfeaf5"/></g><circle cx="14" cy="25" r="5" fill="#ffd23f"/><path d="M18 24l6 2-6 3z" fill="#f59a3d"/><circle cx="16" cy="23" r="1.2" fill="${INK}"/><path d="M9 21q5-6 11-1Z" fill="#2563eb"/><g fill="${INK}"><circle cx="12" cy="43" r="8"/><circle cx="33" cy="45" r="6"/><circle cx="47" cy="45" r="6"/></g><g fill="#fff5d6"><circle cx="12" cy="43" r="2.5"/><circle cx="33" cy="45" r="2"/><circle cx="47" cy="45" r="2"/></g></svg>`;
function carriage(place,riders,colour){
  const c=document.createElement('div');c.className='car';c.style.setProperty('--p',place);
  c.innerHTML=`<div class="seats" style="background:${colour}"><div class="win">${riders.map(rider).join('')}</div></div>`;return c;
}
function drawTrain(box,level,count){
  box.innerHTML=`<div class="loco" style="--n:${count}">${LOCO}</div>`;
  for(let i=0;i<count;i++)box.append(carriage(count-1-i,state.riders[i],COL[level]));
  box.setAttribute('aria-label',`Train with ${count} carriages`);
}
async function board(){
  const s=state,box=$('train'),riders=s.riders[s.i];
  if(box.getBoundingClientRect().top<0){scrollTo({top:0,behavior:calm?'auto':'smooth'});await wait(450);if(state!==s)return}
  todo('Look! They get on the train.');
  box.querySelectorAll('.car').forEach(c=>c.style.setProperty('--p',+c.style.getPropertyValue('--p')+1));
  const car=carriage(0,[],COL[s.level]);box.append(car);
  box.querySelector('.loco').style.setProperty('--n',s.i+1);box.setAttribute('aria-label',`Train with ${s.i+1} carriages`);
  await move(car,[{transform:'translateY(-40px) scale(.4)',opacity:0},{transform:'none',opacity:1}],600,{easing:'ease-out'});
  if(state!==s)return;
  const inPicture=[...$('cast').querySelectorAll('svg.rider')],from=inPicture.length?inPicture:[$('screen').querySelector('.doer')];
  const boxes=from.map(e=>e.getBoundingClientRect()),to=car.getBoundingClientRect();
  $('cast').querySelectorAll('.rider').forEach(e=>e.style.visibility='hidden');
  if(!calm)await Promise.all(riders.map(async(kind,k)=>{
    const a=boxes[k%boxes.length],g=document.createElement('div'),size=56;g.className='ghost';g.innerHTML=rider(kind);
    const sx=a.left+a.width/2-size/2+(boxes.length<2?(k-(riders.length-1)/2)*34:0),sy=a.top+a.height/2-size/2;
    g.style.cssText=`left:${sx}px;top:${sy}px;width:${size}px;height:${size}px`;document.body.append(g);
    const dx=to.left+to.width/2-size/2-sx,dy=to.top+to.height/2-size/2-sy;
    await move(g,[{transform:'none'},{transform:`translate(${dx/2}px,${dy/2-50}px) scale(1.25)`},{transform:`translate(${dx}px,${dy}px) scale(.45)`}],900,{delay:k*180,fill:'both',easing:'ease-in-out'});
    g.remove();
  }));
  if(state!==s)return;
  car.querySelector('.win').innerHTML=riders.map(rider).join('');
  await move(car,[{transform:'none'},{transform:'translateY(-7px)'},{transform:'none'}],300);
}

/* ---------- the opening train ---------- */
function intro(){
  const d=document.createElement('div');d.id='intro';d.setAttribute('role','dialog');d.setAttribute('aria-label','Duck Express: Subject-Verb Agreement. The train needs passengers.');
  const cars=[0,1,2,3].map(i=>`<g transform="translate(${i*96} 0)"><g ${st}><rect x="4" y="34" width="84" height="58" rx="10" fill="#ff4d8d"/><rect x="14" y="46" width="28" height="26" rx="5" fill="#fff5d6"/><rect x="50" y="46" width="28" height="26" rx="5" fill="#fff5d6"/></g><text x="28" y="66" text-anchor="middle" font-size="20" font-family="Bungee,Impact,sans-serif" fill="${INK}">?</text><text x="64" y="66" text-anchor="middle" font-size="20" font-family="Bungee,Impact,sans-serif" fill="${INK}">?</text>${line('M88 82h12',6)}<g fill="${INK}"><circle cx="24" cy="96" r="12"/><circle cx="68" cy="96" r="12"/></g><g fill="#fff5d6"><circle cx="24" cy="96" r="4"/><circle cx="68" cy="96" r="4"/></g></g>`).join('');
  d.innerHTML=`<p class="brand"><b>Duck Express</b><span>Subject-Verb Agreement</span></p><p class="sign">This train needs passengers!</p><div class="run"><svg viewBox="0 0 504 110" aria-hidden="true">${cars}<svg x="384" y="4" width="120" height="104" viewBox="0 0 60 52">${LOCO.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></svg></div><p class="sign">Choose the correct verb to fill it.</p><button type="button" id="skip">${calm?'Start':'Skip'}</button>`;
  document.body.append(d);
  const close=()=>d.remove();$('skip').onclick=close;$('skip').focus({preventScroll:true});
  if(!calm)move(d.querySelector('.run'),[{transform:'translateX(-110vw)',easing:'ease-out'},{transform:'none',offset:.25},{transform:'none',offset:.75,easing:'ease-in'},{transform:'translateX(110vw)'}],7500,{fill:'both'}).then(close);
}
const todo=text=>{$('todo').textContent=text;$('todo').hidden=!text};
const wait=ms=>new Promise(f=>setTimeout(f,calm?0:ms));

/* ---------- instructions for Watch and Find the rule ---------- */
function watchMsg(){
  const t=state.toy,n=state.n;
  say(['','The S jumped to “boys”!',t==='boy'?'It jumped back to “plays”.':`One ${t}: the S is on the verb.`,`${NUM[n]} ${t}${n>1?'s':''}: the S is on the ${n>1?'noun':'verb'}.`][state.step]);
  todo(['Tap “Add a boy”. Watch the gold S.','Now tap “Take one out”.',t==='boy'?'Does it work again? Tap Girl or Cat.':`Now tap “Add a ${t}”.`,n<3?'Add one more, or tap “Find the rule”.':'Now tap “Find the rule”.'][state.step]);
}
function askRule(){
  const r={...TOYS.boy,n:state.q+1};cover();cast(r);sentence(r,null,true);
  say(state.q===0?'':'Yes, “The boy plays.”',state.q?'good':'');
  todo(state.q===0?'ONE boy. Tap the word that gets S.':'TWO boys. Tap the word that gets S.');
  buttons([]);
}

/* ---------- rewards, kept in this browser ---------- */
let save={stamps:[0,0,0],cars:null,used:[],exam:null,station:0};
try{Object.assign(save,JSON.parse(localStorage.getItem('verbtrain-s1')||'{}'))}catch(e){}
if(!Array.isArray(save.cars))save.cars=[0,1,2].filter(i=>save.stamps[i]);
if(!Array.isArray(save.used))save.used=[];
if(!save.exam)save.exam={best:[],used:[]};
if(!STATIONS[save.station])save.station=0;
/* a station opens after any level of the one before it, or with the skip test.
   save.skipped is the last station opened by a skip test (1 is Station 2) */
const stationOpen=k=>k===0||save.skipped>=k||[0,1,2].some(l=>save.stamps[(k-1)*3+l]);
const keep=()=>{try{localStorage.setItem('verbtrain-s1',JSON.stringify(save))}catch(e){}};
const wheels=(x)=>`<circle cx="${x+12}" cy="50" r="7" fill="${INK}"/><circle cx="${x+48}" cy="50" r="7" fill="${INK}"/>`;
/* a carriage is one finished level: station * 3 + level. Three to a row, the second row carrying on */
function myTrain(fresh){
  const last=Math.max(0,...STATIONS.map((x,k)=>stationOpen(k)?k:0),...save.cars.map(c=>Math.floor(c/3)));
  const slots=(last+1)*3,rows=last+1;
  const cars=Array.from({length:slots},(_,k)=>{
    const x=(k<3?156:230)-(k%3)*74,y=Math.floor(k/3)*62,c=save.cars[k];
    if(c===undefined)return `<rect x="${x}" y="${y+14}" width="64" height="32" rx="6" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>`;
    const level=c%3,station=Math.floor(c/3);
    return `<g class="${fresh&&k===save.cars.length-1?'car1':''}" data-level="${level}" data-station="${station}"><g transform="translate(0 ${y})">${line(`M${x+64} 36h10`,5)}<rect x="${x}" y="14" width="64" height="32" rx="6" fill="${COL[level]}" ${st}/><g text-anchor="middle" font-family="Bungee,Impact,sans-serif" fill="#fff"><text x="${x+32}" y="29" font-size="13">${STATIONS[station].mark}</text><text x="${x+32}" y="42" font-size="11">${LEVELS[level]}</text></g>${wheels(x)}</g></g>`;
  }).join('');
  const missing=[0,1,2].find(l=>!save.cars.includes(slot(l)));
  const other=STATIONS.findIndex((x,k)=>stationOpen(k)&&[0,1,2].some(l=>!save.cars.includes(k*3+l)));
  const note=missing!==undefined?`Finish ${LEVELS[missing]} to add a ${COLNAME[missing]} carriage.`
    :other<0?'Your train has all its carriages!':`You have all three carriages for ${ST().name}! Now try ${STATIONS[other].name}.`;
  const names=save.cars.map(c=>`${STATIONS[Math.floor(c/3)].name} ${LEVELS[c%3]}`).join(', ');
  return `<p class="label">My train</p><svg class="mytrain" viewBox="0 0 298 ${rows*62-2}" role="img" aria-label="${names?'An engine with these carriages: '+names:'An engine with no carriages yet'}"><g transform="translate(102 0)"><g ${st}><rect x="134" y="6" width="14" height="14" fill="#ff4d8d"/><path d="M128 18H178Q192 18 192 34V46H128Z" fill="#ffb200"/></g>${wheels(130)}</g>${cars}</svg><p class="care">${fresh?`<b>A new ${COLNAME[save.cars.at(-1)%3]} carriage!</b> `:''}${note}</p>`;
}
const ticket=(fresh)=>`<p class="label">My ticket: ${ST().name}</p><div class="stamps">${LEVELS.map((n,i)=>`<span class="stamp ${save.stamps[slot(i)]?'on':''} ${fresh===i?'thump':''}">${save.stamps[slot(i)]?'✓ ':''}${n}</span>`).join('')}</div>`;

/* ---------- the first page ---------- */
const LOCK=`<svg class="lock" viewBox="0 0 12 14" role="img" aria-label="Locked:"><path d="M3 7V4.5a3 3 0 0 1 6 0V7" fill="none" stroke="currentColor" stroke-width="2"/><rect x="1" y="6.5" width="10" height="7" rx="1.5" fill="currentColor"/></svg>`;
function start_page(){
  const k=save.station,open=stationOpen(k);
  $('rule').innerHTML=`<h2>Where to?</h2>
  <div class="stations" role="group" aria-label="Stations">${STATIONS.map((x,i)=>`<button type="button" class="station" id="st${i}" aria-pressed="${i===k}"><small>${stationOpen(i)?'':LOCK}Station ${i+1}</small><b>${x.name.replace(/ \/ /g,'/')}</b></button>`).join('')}</div>
  ${open?`<button type="button" class="way" id="teach"><b>Teach me</b><span>New here? Start with this.</span></button>
  <button type="button" class="way" id="play"><b>Play</b><span>Easy, Medium or Hard</span></button>`
  :stationOpen(k-1)?`<p class="care">Finish any level of <b>${STATIONS[k-1].name}</b> to open this station.</p>
  <button type="button" class="way" id="skiptest"><b>Skip test</b><span>Know ${STATIONS[k-1].name} already? Get 4 of 5 right.</span></button>`
  :`<p class="care">Open <b>Station ${k} (${STATIONS[k-1].name})</b> first. Then you can open this one.</p>`}`;
  // Exam practice is not part of any station, so it sits outside the stations card
  $('exambox').innerHTML=`<button type="button" class="way ${save.open?'open':''}" id="exam"><b>Exam practice</b><span>With a timer, like the board paper</span><em>${save.open?'Open for you':`Locked: answer 5 Hard questions on ${STATIONS[0].name.replace(/ /g,'&nbsp;')}`}</em></button>`;
  STATIONS.forEach((x,i)=>$('st'+i).onclick=()=>{save.station=i;keep();go(-1)});
  if(open){$('teach').onclick=()=>go(0);$('play').onclick=()=>go(2)}
  else if($('skiptest'))$('skiptest').onclick=()=>startTest(k);
  $('exam').onclick=()=>save.open?go(4):startTest();
  say('');todo('');duck('All aboard!','flag');buttons([]);
}
/* go to a station's lesson or levels from a button on another screen */
function visit(station,stage){save.station=station;keep();go(stage)}

/* ---------- the practice sets ---------- */
function chooser(){
  $('rule').innerHTML=`<h2>Choose your train</h2><p class="label">${ST().name}: tap Easy, Medium or Hard.</p><div class="lvls">${LEVELS.map((n,i)=>`<button type="button" class="lvl" id="lvl${i}"><b>${n}</b><span>${HELP[i]}</span></button>`).join('')}</div>${ticket()}${myTrain()}`;
  LEVELS.forEach((n,i)=>$('lvl'+i).onclick=()=>startLevel(i));
  say('Each train has 8 sentences. Play again to get new ones.');todo('');duck('All aboard!','flag');buttons([]);
}
function startLevel(i){
  if(busy)return;Object.assign(state,{level:i,i:0,missed:[],solved:false,end:false,...drawSet(i)});render();scrollTo({top:0});
}
function drawLine(q,reveal){
  const[text,v,many,,,mystery]=q,x=ST();
  const html=text.split(/(\{[^}]+\}|___)/).map(p=>{
    if(p==='___')return reveal?`<span class="blank full" id="bl">${x.fill(x.right(q),v)}</span>`:'<span class="blank" id="bl">&nbsp;</span>';
    if(p[0]!=='{')return p;
    const w=p.slice(1,-1);return reveal?`<span class="doer">${x.doer(w,many)}</span>`:w;
  }).join('');
  $('screen').className='screen long'+(mystery?' mystery':'');
  $('screen').innerHTML=(mystery?'<span class="tag">Mystery carriage</span>':'')+`<p class="line">${html}</p>`;
}
const nextButton=()=>{todo(state.i===7?'Tap “See my results”.':'Tap “Next sentence”.');buttons([[state.i===7?'See my results':'Next sentence',next,{main:1,id:'next'}]])};
function question(){
  const s=state,q=s.set[s.i],[,v,,pic,why,mystery]=q;
  $('chip').textContent=`${LEVELS[s.level]} · ${s.i+1} of 8`;$('chip').dataset.level=s.level;
  if(s.level<2){cover();$('cast').innerHTML=`<svg class="scene" viewBox="0 0 360 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${PICS[pic]()}</svg>`}
  else{$('cast').innerHTML='';cover('Words only. Read carefully.')}
  $('count').hidden=true;drawLine(q,s.solved);drawTrain($('train'),s.level,s.i+(s.solved?1:0));
  if(s.solved){$('cast').querySelectorAll('.rider').forEach(e=>e.style.visibility='hidden');say(`Correct! ${why}`,'good');duck();nextButton();return}
  todo(mystery?'New idea! Guess the correct verb.':'Choose the correct verb.');
  buttons(ST().options(v).map(w=>[w,b=>answer(w,b),{cls:'word',id:'v-'+w}]));
  if(mystery){
    say('This is a new idea. Make a guess!');duck('Look! A mystery carriage!','lantern');
    move($('screen'),[{transform:'translateX(115%)'},{transform:'none'}],800,{easing:'cubic-bezier(.2,.8,.3,1)'});
    return;
  }
  duck(s.level===0?'Hint!':s.i?'':'All aboard!',s.i?'':'flag');
  if(s.level===0)flyHint(ST().hint(q));
  else{say('');idle=setTimeout(()=>duck('Hurry up! The train is leaving!','watch'),20000)}
}
async function answer(w,button){
  const s=state;if(busy||s.solved)return;busy=true;stopExtras();
  const q=s.set[s.i],[,v,,,why,mystery]=q,x=ST(),right=x.right(q);
  const from=button.getBoundingClientRect();buttons([]);const blank=$('bl');blank.className='blank full';blank.innerHTML=x.fill(w,v);
  if(blank.firstElementChild)await flyS(from,blank.firstElementChild);
  if(state!==s)return;
  if(mystery||w===right){
    if(w!==right){duck('','lantern');await new Promise(f=>setTimeout(f,900));if(state!==s)return}
    s.solved=true;drawLine(q,true);
    if(mystery)say((w===right?'Yes! ':`Good guess! It is “${right}”. `)+why,w===right?'good':'');
    else say('Correct!'+(s.level&&s.missed.includes(s.i)?' '+why:''),'good');
    if(w===right){Music.fx('right');duck(s.i%2?'The train moves!':'Good job!','jump');confetti()}
    await board();
    if(state!==s)return;
    nextButton();
  }else{
    if(!s.missed.includes(s.i))s.missed.push(s.i);
    blank.classList.add('bad');shake();Music.fx('wrong');todo('Try again: choose the correct verb.');duck(s.level===2?'Oops!':'Hint!','point');
    if(s.level===0)say(why,'bad');
    else if(s.level===1)flyHint(x.clue(q),'bad');
    else say('','bad');
    await new Promise(f=>setTimeout(f,1000));
    if(state!==s)return;
    blank.className='blank';blank.innerHTML='&nbsp;';
    buttons(x.options(v).map(o=>[o,b=>answer(o,b),{cls:'word',id:'v-'+o}]));
  }
  busy=false;
}
function next(){
  const s=state;
  if(s.i===7){const k=slot(s.level),after=s.station+1,before=!STATIONS[after]||stationOpen(after);s.end=true;s.newStamp=save.stamps[k]?-1:s.level;s.added=!save.cars.includes(k);if(s.added)save.cars.push(k);save.stamps[k]=1;s.opened=!before&&stationOpen(after)?after:0;keep()}
  else{s.i++;s.solved=false}
  render();
  if(s.end)Music.fx(8-s.missed.length>=5?'win':'lose');
}
function results(){
  const s=state,set=s.set,ok=8-s.missed.length;
  const items=set.map((q,i)=>`<li>${q[0].replace(/[{}]/g,'').replace('___',ST().filled(q))}${s.missed.includes(i)?' <small>tried again</small>':q[5]?' <small>new idea</small>':''}</li>`).join('');
  $('rule').innerHTML=`<h2>${ok} of 8 right first time</h2><p class="label">Your passengers</p><div class="train" id="full" role="img"></div>${ticket(s.newStamp)}<div class="${s.added?'arrive':''}">${myTrain(s.added)}</div><ul class="done">${items}</ul>`;
  const go_=ok>=7&&s.level<2?[s.level+1,'Try a harder train?']:ok<=4&&s.level>0?[s.level-1,'Try an easier train first?']:null;
  say(s.opened?`A new station is open: ${STATIONS[s.opened].name}!`:go_?go_[1]:ok===8?'Every sentence right first time. Well done!':'Well done! Play again, or choose another level.','good');
  duck('We are here! Well done!','cap');todo('Tap a button to play again.');
  drawTrain($('full'),s.level,8);
  buttons([...(s.opened?[[`Try ${STATIONS[s.opened].name}`,()=>visit(s.opened,0),{main:1,id:'newstation'}]]:[]),...(go_?[[`Play ${LEVELS[go_[0]]}`,()=>startLevel(go_[0]),{main:!s.opened,id:'suggest'}]]:[]),['Play again',()=>startLevel(s.level),{main:!go_&&!s.opened,id:'again'}],['Choose a level',()=>go(2),{id:'choose'}]]);
}
async function flyS(from,to){
  if(calm)return;
  const a=from,b=to.getBoundingClientRect(),g=to.cloneNode(true);
  const word=to.classList.contains('got'),left=word?a.left+(a.width-b.width)/2:a.right-b.width,turn=word?'rotateX':'rotate',cs=getComputedStyle(to);
  g.classList.add('ghost');g.style.cssText=`left:${left}px;top:${a.top}px;width:${b.width}px;height:${b.height}px;font-size:${cs.fontSize};font-family:${cs.fontFamily};line-height:${cs.lineHeight}`;
  document.body.append(g);to.style.visibility='hidden';
  const x=b.left-left,y=b.top-a.top;
  await move(g,[{transform:'none'},{transform:`translate(${x/2}px,${y/2-62}px) scale(1.7) ${turn}(180deg)`},{transform:`translate(${x}px,${y}px) ${turn}(360deg)`}],700,{easing:'ease-in-out',fill:'forwards'});
  g.remove();to.style.visibility='';
}
const shake=()=>move($('machine'),[{transform:'none'},{transform:'translateX(-10px) rotate(-1deg)'},{transform:'translateX(10px) rotate(1deg)'},{transform:'translateX(-6px)'},{transform:'none'}],450);
function confetti(){
  if(calm)return;const b=$('screen').getBoundingClientRect();
  for(let i=0;i<26;i++){const d=document.createElement('i');d.className='ghost';d.style.cssText=`left:${b.left+b.width/2}px;top:${b.top}px;width:8px;height:12px;background:${['#ffb200','#fff5d6','#23a065','#2563eb'][i%4]}`;document.body.append(d);
    const x=(Math.random()-.5)*300,y=-50-Math.random()*130;
    move(d,[{transform:'none',opacity:1},{transform:`translate(${x*.7}px,${y}px) rotate(200deg)`,opacity:1,offset:.45},{transform:`translate(${x}px,${y+230}px) rotate(520deg)`,opacity:0}],1200,{easing:'ease-out',fill:'forwards'}).then(()=>d.remove())}
}

/* ---------- the unlock test: 5 Hard sentences, no help, all 5 to open Exam practice ---------- */
/* skip: the number of the station to open early (1 is Station 2). Its test uses the station before it,
   and 4 of 5 is enough there. Without it, this is the Station 1 test for Exam practice, which needs all 5 */
function startTest(skip){
  skip=typeof skip==='number'?skip:0;
  const station=skip?skip-1:0,pool=STATIONS[station].bank.hard.filter(q=>!q.mystery).map(short);   // mystery sentences are new ideas, so they are not tested
  const some=(many,n)=>shuffle(pool.filter(q=>q[2]===many)).slice(0,n),one=Math.random()<.5?2:3;
  const list=shuffle([...some(0,one),...some(1,5-one)]);
  state={...S0,station,missed:[],stage:3,list,picks:[],skip};render();scrollTo({top:0});
}
function testQuestion(){
  const s=state,q=s.list[s.i],v=q[1],picked=s.picks[s.i];
  $('chip').textContent=`${s.skip?'Skip test':'Unlock test'} · ${s.i+1} of 5`;$('chip').dataset.level=2;
  $('cast').innerHTML='';cover('Words only. Read carefully.');$('count').hidden=true;drawLine(q,false);
  if(picked){const b=$('bl');b.className='blank full';b.innerHTML=ST().fill(picked,v)}
  say('');todo(picked?(s.i===4?'Tap “See my result”.':'Tap “Next sentence”.'):'Choose the correct verb.');duck(s.i?'':s.skip?'Get four right!':'Get all five right!');
  buttons([...ST().options(v).map(w=>[w,()=>{s.picks[s.i]=w;render()},{cls:'word',id:'v-'+w}]),
    ...(picked?[[s.i===4?'See my result':'Next sentence',testNext,{cls:'main wide',id:'next'}]]:[])]);
  if(picked)$('v-'+picked).setAttribute('aria-pressed','true');
}
function testNext(){
  const s=state;
  if(s.i<4)s.i++;
  else{const ok=s.list.filter((q,i)=>s.picks[i]===ST().right(q)).length;s.end=true;
    s.won=ok>=(s.skip?4:5);if(ok===5&&!s.station)save.open=1;if(s.skip&&ok>=4)save.skipped=Math.max(s.skip,save.skipped||0);keep()}
  render();scrollTo({top:0});
  if(s.end)Music.fx(s.won?'win':'lose');
}
function testResults(){
  const s=state,x=ST(),ok=s.list.filter((q,i)=>s.picks[i]===x.right(q)).length,won=ok>=(s.skip?4:5);
  const items=s.list.map((q,i)=>{const[text,,,,why]=q,right=s.picks[i]===x.right(q);
    return `<li class="${right?'yes':'no'}"><p>${right?'✓':'✗'} ${text.replace(/[{}]/g,'').replace('___',x.filled(q))}</p><p class="why">${right?'':`You chose “${s.picks[i]}”. `}${why}</p></li>`}).join('');
  const target=s.skip&&STATIONS[s.skip].name;
  const label=s.skip?(won?`${target} is open for you.${ok===5&&!s.station?' Exam practice is open too.':''}`:`You need 4 to open ${target} early.`)
    :won?'Exam practice is open for you.':'You need all 5 to open Exam practice.';
  $('rule').innerHTML=`<h2>${ok} of 5 right</h2><p class="label">${label}</p><ul class="answers">${items}</ul>`;
  say(won?'Well done!':'Read why, then try again.',won?'good':'');todo('');duck(won?'You did it!':'',won?'cap':'');
  const home=['Go to the first page',()=>go(-1),{id:'done'}];
  buttons(s.skip?(won?[[`Teach me ${target}`,()=>visit(s.skip,0),{main:1,id:'newstation'}],home]:[[`Teach me ${x.name}`,()=>visit(s.station,0),{main:1,id:'toTeach'}],['Try again',()=>startTest(s.skip),{id:'retry'}],home])
    :won?[['Start Exam practice',()=>go(4),{main:1,id:'toExam'}],home]:[['Try again',()=>startTest(),{main:1,id:'retry'}],['Play first',()=>visit(0,2),{id:'toPlay'}]]);
}

/* ---------- which screen is showing ---------- */
function render(){
  stopExtras();
  const s=state,x=ST(),practice=s.stage===2&&s.level!==null&&!s.end,test=s.stage===3&&!s.end,paper=s.stage===4&&s.level!==null&&!s.end,playing=practice||test||paper;
  const first=s.stage<0,tutorial=s.stage===0||s.stage===1;
  const panel=first||(s.stage===1&&s.q===x.asks)||(s.stage===2&&!practice)||(s.stage===3&&s.end)||s.stage===4;
  $('home').hidden=!first;$('back').hidden=first;$('skiptut').hidden=$('dots').hidden=!tutorial;
  [...$('dots').children].forEach((d,i)=>d.className=i===s.stage?'on':'');$('dots').setAttribute('aria-label',`Step ${s.stage+1} of 3`);
  $('title').textContent=!tutorial?'Duck Express':s.stage?'Find the rule':x.watchTitle;$('subject').textContent=tutorial?'':'Subject-Verb Agreement';$('subject').hidden=tutorial;
  document.querySelector('header').hidden=s.stage===1&&s.q===x.asks;
  document.body.classList.toggle('practice',playing);document.body.classList.toggle('paper',paper);
  $(paper?'rule':playing?'machine':'say').after($('controls'));
  $('levels').hidden=!playing;$('train').hidden=!practice;todo('');
  $('stop').setAttribute('aria-label',test?'Back to the first page':paper?'Leave this paper':'Back to choose a level');
  $('machine').hidden=panel;$('rule').hidden=!panel;$('exambox').hidden=!first;
  Music.screen(test||paper,playing?$('levels'):document.querySelector('.top'),first?'home':'play');
  if(!practice)$('screen').className='screen';
  if(first)start_page();
  else if(s.stage===0)x.watch();
  else if(s.stage===1){if(s.q===x.asks){x.card();duck('Good job!','jump')}else{x.ask();duck()}}
  else if(s.stage===3)s.end?testResults():testQuestion();
  else if(s.stage===4)s.level===null?examChooser():s.end?examResults():examQuestion();
  else if(s.level===null)chooser();
  else if(s.end)results();
  else question();
  runClock(paper&&!state.end);
}
function go(stage){
  if(busy)return;
  state={...S0,station:stationOpen(save.station)?save.station:0,missed:[],stage};render();scrollTo({top:0,behavior:calm?'auto':'smooth'});
}
/* leave at any moment, even while something is still moving */
function leave(stage){
  busy=false;document.querySelectorAll('.ghost').forEach(e=>e.remove());S.style.visibility='';$('machine').classList.remove('run');go(stage);
}
function place(k){if(!busy&&state.stage===1&&!state.station)placeRule(k)}
$('stop').onclick=()=>state.stage===4?leavePaper():leave(state.stage===3?-1:2);
$('back').onclick=()=>leave(state.stage===2&&state.level!==null?2:state.stage===4&&state.level!==null?4:state.stage===1?0:-1);
$('skiptut').onclick=()=>leave(2);
function start(d){const kept=d&&d.missed&&'level'in d;state=kept?d:{...S0,missed:[],stage:-1};render();if(!kept)intro()}
window.claude?.hot?.snapshot?.(()=>state);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
