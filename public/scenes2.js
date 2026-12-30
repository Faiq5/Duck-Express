/* Station 2 (has / have): the pictures for the Easy and Medium sentences, and the new passengers.
   Same characters and style as Station 1. Each scene is 360 x 150, named by `picture:` in questions/station2.js.
   Anything with class "rider" gets on the train when the answer is right. */

/* ---------- more people and animals, each in a 120 x 112 box like the others ---------- */
const MOUSTACHE=line('M47 56q7-6 13 0q6-6 13 0',4);
const GLASSES=`<g fill="none" ${st}><circle cx="50" cy="47" r="8"/><circle cx="70" cy="47" r="8"/><path d="M58 46h4"/></g>`;
const man=(shirt='#2563eb',x='')=>person('short','#c98a5c',shirt,SMILE+MOUSTACHE+x);
const woman=(shirt='#0f9aa0',x='')=>person('scarf','#d89a6c',shirt,SMILE+x);
const oldMan=(shirt='#23a065',x='')=>person('short','#d89a6c',shirt,SMILE+shape('M38 58q22 34 44 0q-10 10-22 6q-12 4-22-6z','#eceef4')+GLASSES+x).replaceAll(HAIR,'#eceef4');
const oldWoman=(shirt='#7c4fd0',x='')=>person('scarf','#d89a6c',shirt,SMILE+GLASSES+x).replaceAll('#ffb200','#cfd3df');
const capOn=c=>shape('M34 33Q34 10 60 10Q86 10 86 33Z',c)+shape('M34 30h60q10 0 10 7H34z',c);
const cop=(i=0)=>BOY(i,capOn('#2f3a75')+dot(60,22,5,'#ffb200'));
const paperHat=c=>shape('M36 27L60-10L84 27Z',c)+dot(60,-11,5,'#fff');
const baby=()=>shape('M32 114Q28 76 60 76Q92 76 88 114Z','#fff5d6')+dot(60,54,25,'#e8b48a')+line('M58 30q2-14 14-8',4,HAIR)
  +`<g fill="${INK}" class="eyes"><circle cx="51" cy="54" r="3.5"/><circle cx="69" cy="54" r="3.5"/></g>`+line('M52 66q8 7 16 0')+dot(42,63,5,'#f6a5a5')+dot(78,63,5,'#f6a5a5');
const duckBird=(x='')=>line('M52 98v12h-9M70 98v12h9',5,'#f59a3d')+`<g class="bob">${shape('M28 78L8 66L24 96Z','#fff')}<ellipse cx="54" cy="82" rx="34" ry="22" fill="#fff" ${st}/>${shape('M40 76q20-8 34 8q-18 18-34-8z','#e6e9f2')}${dot(76,48,21,'#fff')}<circle cx="82" cy="45" r="3.5" fill="${INK}"/>${shape('M94 48l20 6-20 9z','#f59a3d')}${x}</g>`;
const cow=(body='#fff',patch='#8a5a2b',x='')=>line('M30 88v22M46 92v18M72 92v18M88 88v22',8)+line('M18 72q-14 6-10 26',4)
  +`<ellipse cx="56" cy="76" rx="40" ry="24" fill="${body}" ${st}/><ellipse cx="44" cy="70" rx="14" ry="10" fill="${patch}"/><ellipse cx="66" cy="86" rx="9" ry="7" fill="${patch}"/>`
  +`<g class="bob">${line('M76 30q-12-6-10-18M100 30q12-6 10-18',7,'#c9b27a')}${shape('M72 32l-14 4 12 10M104 32l14 4-12 10',body)}${shape('M70 30H106L104 62H72Z',body)}<ellipse cx="88" cy="62" rx="19" ry="12" fill="#f6a5a5" ${st}/><circle cx="81" cy="62" r="2.5" fill="${INK}"/><circle cx="95" cy="62" r="2.5" fill="${INK}"/><circle cx="79" cy="43" r="3.5" fill="${INK}"/><circle cx="97" cy="43" r="3.5" fill="${INK}"/>${x}</g>`;
const camel=()=>line('M30 82v30M48 86v26M74 86v26M90 82v30',7)+shape('M16 82Q14 66 32 62Q50 26 70 62Q84 62 92 66L96 26Q96 14 108 14Q122 16 120 28L108 30V76Q104 90 86 90H32Q18 92 16 82Z','#d9a05b')+`<circle cx="108" cy="21" r="3" fill="${INK}"/>`+line('M100 16l-4-9',4);
const puppy=()=>line('M22 70q-16-6-12-26',9,'#c98548')+line('M40 92v18M54 94v16M72 94v16M86 92v18',9)+`<ellipse cx="60" cy="84" rx="34" ry="20" fill="#c98548" ${st}/><g class="bob">${dot(84,56,23,'#c98548')}${shape('M66 40q-20 4-12 34q14 2 16-20z','#8a5a2b')}${shape('M102 40q20 4 12 34q-14 2-16-20z','#8a5a2b')}<circle cx="77" cy="53" r="3.5" fill="${INK}"/><circle cx="93" cy="53" r="3.5" fill="${INK}"/><ellipse cx="85" cy="63" rx="6" ry="4" fill="${INK}"/>${line('M85 68q-4 8-9 3M85 68q4 8 9 3',2)}</g>`;

/* ---------- things, each in a 60 x 60 box. They are used in the pictures and as passengers ---------- */
Object.assign(THING,{
 kite:shape('M30 2L48 24L30 46L12 24Z','#e23b3f')+line('M30 2v44M12 24h36',2)+line('M30 46q-10 6 0 8t0 6',2),
 ball:dot(30,34,22,'#e23b3f')+line('M11 28q19 16 38 0',3,'#fff'),
 football:dot(30,32,24,'#fff')+`<path d="M30 22l10 7-4 12H24l-4-12z" fill="${INK}"/>`+line('M30 22V9M40 29l12-5M36 41l8 11M24 41l-8 11M20 29L8 24',2),
 bag:line('M20 18q10-18 20 0',5)+shape('M9 20q0-4 8-4h26q8 0 8 4v32q0 5-6 5H15q-6 0-6-5z','#e23b3f')+shape('M17 34h26v14H17z','#fff5d6'),
 bluebag:line('M20 18q10-18 20 0',5)+shape('M9 20q0-4 8-4h26q8 0 8 4v32q0 5-6 5H15q-6 0-6-5z','#2563eb')+shape('M17 34h26v14H17z','#fff5d6'),
 nest:`<ellipse cx="22" cy="30" rx="8" ry="11" fill="#fff" ${st}/><ellipse cx="38" cy="29" rx="8" ry="11" fill="#fff" ${st}/>`+shape('M3 34h54q-4 22-27 22T3 34z','#a5712f')+line('M9 40q20 10 42 0M13 48q16 6 34-1M8 36l14 8M50 36l-14 9',2,'#5f3d17'),
 pen:shape('M12 48l4-12L42 8q4-4 9 1t1 9L26 46z','#2563eb')+shape('M12 48l4-12l10 10z','#fff5d6')+line('M38 14l10 10',2,'#fff'),
 redpen:shape('M12 48l4-12L42 8q4-4 9 1t1 9L26 46z','#e23b3f')+shape('M12 48l4-12l10 10z','#fff5d6')+line('M38 14l10 10',2,'#fff'),
 drum:shape('M8 20v26q0 10 22 10t22-10V20z','#e23b3f')+`<ellipse cx="30" cy="20" rx="22" ry="8" fill="#fff5d6" ${st}/>`+line('M8 24l11 26 11-22 11 22 11-26',2,'#ffb200')+line('M14 4l14 14M46 4L32 18',5,'#8a5a2b'),
 cap:shape('M8 40Q8 14 30 14Q52 14 52 40Z','#2563eb')+shape('M28 34h28q4 0 4 7H28z','#2563eb')+dot(30,13,4,'#ffb200'),
 redcap:shape('M8 40Q8 14 30 14Q52 14 52 40Z','#e23b3f')+shape('M28 34h28q4 0 4 7H28z','#e23b3f')+dot(30,13,4,'#ffb200'),
 doll:shape('M30 24L48 54H12Z','#ff4d8d')+line('M22 54v5M38 54v5M20 36L8 30M40 36l12-6',4)+dot(30,17,13,'#e8b48a')+shape('M17 17Q16 2 30 3Q44 2 43 17Q36 9 30 10Q22 9 17 17Z',HAIR)+`<circle cx="25" cy="18" r="2" fill="${INK}"/><circle cx="35" cy="18" r="2" fill="${INK}"/>`,
 hat:shape('M16 40V14q14-8 28 0v26z','#7c4fd0')+`<ellipse cx="30" cy="42" rx="27" ry="8" fill="#7c4fd0" ${st}/>`+line('M17 32q13 6 26 0',5,'#ffb200'),
 wool:dot(28,30,22,'#e23b3f')+line('M10 22q20 2 34 24M16 12q20 10 30 30M8 36q14 0 24 14',2,'#fff')+line('M44 46q10 8 14 2',3,'#e23b3f'),
 teddy:dot(17,13,7,'#c98548')+dot(43,13,7,'#c98548')+`<ellipse cx="30" cy="45" rx="16" ry="13" fill="#c98548" ${st}/>`+dot(12,40,6,'#c98548')+dot(48,40,6,'#c98548')+dot(19,55,6,'#c98548')+dot(41,55,6,'#c98548')+dot(30,22,16,'#c98548')+dot(30,28,6,'#f0c27a')+`<circle cx="24" cy="19" r="2.5" fill="${INK}"/><circle cx="36" cy="19" r="2.5" fill="${INK}"/>`,
 umbrella:line('M30 10v42q0 7-8 5',4)+shape('M3 32Q8 6 30 6Q52 6 57 32Q48 26 39 32Q30 26 21 32Q12 26 3 32Z','#e23b3f'),
 flower:line('M30 30v28',5,'#23a065')+shape('M30 48q-14-2-16-12q14 0 16 12z','#23a065')+[0,72,144,216,288].map(a=>`<ellipse cx="30" cy="9" rx="8" ry="11" fill="#ff4d8d" ${st} transform="rotate(${a} 30 21)"/>`).join('')+dot(30,21,7,'#ffb200'),
 balloon:line('M30 42q8 8-2 18',2)+`<ellipse cx="30" cy="22" rx="17" ry="20" fill="#23a065" ${st}/>`+shape('M26 46l4-5 4 5z','#23a065')+line('M21 16q3-8 10-9',3,'#fff'),
 bus:shape('M4 16q0-5 6-5h40q6 0 6 8v26H4z','#ffb200')+[9,23,37].map(x=>rect(x,18,11,12,'#bfeaf5',2)).join('')+line('M4 36h52',3,'#e23b3f')+dot(16,47,7,'#4a4560')+dot(44,47,7,'#4a4560'),
 basket:line('M12 28Q30-4 48 28',5,'#8a5a2b')+shape('M5 28h50l-7 28H12z','#c98548')+line('M8 37h44M10 46h40M20 29l3 27M30 29v27M40 29l-3 27',2),
 bell:line('M30 6v6',5)+shape('M12 44q6-4 6-18q0-14 12-14t12 14q0 14 6 18z','#ffb200')+dot(30,50,6,'#ffb200'),
 flag:line('M12 4v54',5,'#8a5a2b')+shape('M14 7q11-5 21 1t19 2v24q-9 4-19-2t-21 1z','#23a065')+dot(32,20,6,'#fff'),
 pencilbox:shape('M4 26h52v28H4z','#7c4fd0')+line('M4 36h52',3,'#fff5d6')+[[10,'#ffb200'],[24,'#e23b3f'],[38,'#23a065']].map(([x,c])=>shape(`M${x} 26V10l5-7 5 7v16z`,c)).join(''),
 apple:shape('M30 18q14-10 22 4q6 14-8 30q-7 8-14 2q-7 6-14-2Q2 36 8 22q8-14 22-4z','#e23b3f')+line('M30 18q-2-10 6-14',4,'#8a5a2b')+shape('M35 9q10-8 17 0q-9 8-17 0z','#23a065'),
 stick:line('M12 56L46 6M30 30l14-2',7,'#8a5a2b'),
 worm:line('M8 40q8-18 17 0t17 0q4-10 10-6',9,'#ff9dbc')+`<circle cx="52" cy="32" r="2" fill="${INK}"/>`,
 bat:shape('M22 22h16v34q0 3-8 3t-8-3z','#f0c27a')+rect(26,3,8,20,'#8a5a2b',3),
 sweets:shape('M6 26h48v30H6z','#fff5d6')+line('M30 26v30M6 40h48',5,'#e23b3f')+shape('M30 24q-14-16-18-6t18 6q14-16 18-6t-18 6z','#e23b3f')+dot(12,22,4,'#ffb200')+dot(48,22,4,'#23a065'),
 van:shape('M3 20q0-5 6-5h30l16 16v18H3z','#e23b3f')+rect(9,21,13,11,'#bfeaf5',2)+rect(27,21,13,11,'#bfeaf5',2)+dot(15,50,7,'#4a4560')+dot(44,50,7,'#4a4560'),
 motorbike:line('M14 46L24 30H38L48 46M38 30l-4-10h-8M24 30l8 16',4)+shape('M16 30q10-6 22 0l6 10H26z','#fff')+[13,48].map(x=>`<circle cx="${x}" cy="46" r="10" fill="#fff5d6" stroke="${INK}" stroke-width="5"/>`).join(''),
 radio:line('M40 18L54 2',3)+rect(5,18,50,36,'#c9702c',6)+dot(19,36,10,'#fff5d6')+line('M13 33h12M13 39h12',2)+rect(33,25,16,9,'#bfeaf5',2)+dot(37,44,3,'#ffb200')+dot(46,44,3,'#ffb200'),
 watch:rect(22,2,16,56,'#9aa3b5',5)+dot(30,30,18,'#eceef4')+dot(30,30,13,'#fff')+line('M30 22v8h7',3),
 pot:shape('M18 14h24l-3 8q17 8 15 22q-3 14-24 14T6 44q-2-14 15-22z','#c9702c')+rect(16,8,28,8,'#c9702c',3)+line('M10 40q20 8 40 0',3,'#fff5d6'),
 picture:`<rect x="5" y="9" width="50" height="42" rx="3" fill="#bfeaf5" ${st}/><circle cx="20" cy="22" r="6" fill="#ffb200"/><path d="M8 48L26 30L36 40L44 32L52 48Z" fill="#23a065"/>`,
 page:shape('M10 3h30l12 12v42H10z','#fff')+line('M40 3v12h12',2)+dot(24,22,6,'#ffb200')+shape('M16 48l12-14 8 9 6-6 6 11z','#23a065'),
 glasses:`<g fill="#bfeaf5" stroke="${INK}" stroke-width="6"><circle cx="17" cy="32" r="13"/><circle cx="43" cy="32" r="13"/></g>`+line('M28 29q2-4 4 0M4 29l-2-10M56 29l2-10',4),
 jeans:shape('M14 5h32l8 52H37l-7-32-7 32H6z','#2563eb')+line('M14 13h32M30 13v12',2,'#fff5d6')+line('M16 16q1 9 10 9M44 16q-1 9-10 9',3,'#ffb200'),
 chair:line('M16 4v54M46 34v24',7,'#8a5a2b')+rect(14,8,8,20,'#c9702c',2)+rect(12,32,38,10,'#c9702c',3),
 box:rect(8,18,44,38,'#c9702c',3)+line('M8 30h44M30 18v38',2),
 school:rect(5,26,50,32,'#fff5d6')+shape('M2 27L30 8l28 19z','#e23b3f')+line('M30 8V1h10',2)+rect(24,40,12,18,'#8a5a2b')+rect(10,34,9,9,'#bfeaf5')+rect(41,34,9,9,'#bfeaf5'),
 shop:rect(8,22,44,36,'#fff5d6')+shape('M3 24L10 6h40l7 18z','#e23b3f')+line('M18 7l-3 16M30 7v16M42 7l3 16',5,'#fff')+rect(14,32,32,14,'#bfeaf5')+rect(12,46,36,6,'#c9702c'),
 house:rect(9,27,42,31,'#fff5d6')+shape('M3 29L30 6l27 23z','#e23b3f')+rect(24,38,12,20,'#2563eb'),
 room:rect(3,10,54,46,'#f0c27a',3)+[8,24,40].map(x=>rect(x,20,12,16,'#bfeaf5')).join(''),
 sun:dot(30,30,15,'#ffb200')+line('M30 2v7M30 51v7M2 30h7M51 30h7M10 10l5 5M50 50l-5-5M50 10l-5 5M10 50l5-5',4,'#ffb200'),
 scissors:line('M18 42L46 6M42 42L14 6',7,'#9aa3b5')+`<g fill="none" stroke="#e23b3f" stroke-width="6"><circle cx="15" cy="47" r="8"/><circle cx="45" cy="47" r="8"/></g>`+dot(30,27,4,'#ffb200'),
 brain:shape('M30 10q14-8 22 6q10 12-2 22q0 14-20 14T10 38Q-2 28 8 16q8-14 22-6z','#ff9dbc')+line('M30 12v38M14 22q10-2 8 8M46 22q-10-2-8 8M16 38q8-4 12 4M44 38q-8-4-12 4',2),
 shoe:shape('M6 22h18q4 14 24 18q12 4 6 14H6z','#8a5a2b')+line('M26 30l-6 6M33 35l-6 6',2,'#fff5d6')
});
Object.assign(HEADS,{
 man:['22 6 76 76',()=>man()], old:['22 6 76 90',()=>oldMan()], cop:['22 4 80 80',i=>cop(i)],
 baby:['22 14 76 76',()=>baby()], duck:['30 22 90 76',()=>duckBird()], cow:['52 6 72 72',i=>cow('#fff',i?'#4a4560':'#8a5a2b')]
});

/* ---------- pieces used in the scenes ---------- */
const thing=(name,x,y,s=72)=>`<svg x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" viewBox="0 0 60 60" overflow="visible">${THING[name]}</svg>`;
const who=(name,x,y,s=72)=>thing(name,x,y,s).replace('<svg ','<svg class="rider" ');   // a thing that is the subject
const big=(name,x=250,s=80)=>thing(name,x,148-s/2,s);                                  // a thing standing on the ground
const bubble=(x,y,t)=>`<g><ellipse cx="${x}" cy="${y}" rx="${16+t.length*7}" ry="17" fill="#fff" ${st}/>${shape(`M${x-6} ${y+15}l-10 16 20-13z`,'#fff')}<text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-family="Bungee,Impact,sans-serif" fill="${INK}">${t}</text></g>`;
const boyWith=(i,x='')=>BOY(i,x), girlWith=(i,x='')=>GIRL(i,SMILE+x);
const ground=c=>`<rect x="-6" y="138" width="372" height="14" fill="${c}"/>`;
const hut=x=>rect(x,104,50,46,'#c9702c')+shape(`M${x-10} 106L${x+25} 70L${x+60} 106Z`,'#f0c27a')+line(`M${x+25} 70L${x+10} 104M${x+25} 70L${x+40} 104`,2)+rect(x+17,122,16,28,'#8a5a2b');
const seat=x=>line(`M${x+4} 8v58M${x+34} 8v58`,8,'#8a5a2b')+rect(x+4,14,30,11,'#c9702c',3)+rect(x+4,36,30,9,'#c9702c',3)+line(`M${x+6} 70v78M${x+92} 70v78`,8,'#8a5a2b')+rect(x,60,100,13,'#c9702c',3);
const flowerRow=(...xs)=>xs.map(x=>thing('flower',x,126,46)).join('');
const tailCat=(i,d)=>DRAW.cat(i).replace(/M88 96q26-6 16-38/g,d);
const longHair=shape('M34 34Q20 108 42 110H78Q100 108 86 34Z',HAIR);
const braids=[24,96].map(x=>[58,72,86].map(y=>dot(x,y,9,HAIR)).join('')+dot(x,100,6,'#e23b3f')).join('');
const watchArm=line('M38 104L18 78',14)+line('M38 104L18 78',8,'#2563eb')+dot(17,73,8,'#c98a5c')+dot(24,88,9,'#eceef4')+line('M24 84v5h4',2);
const horns=DRAW.goat().replace('M78 30q-4-20-18-20M92 30q2-20 16-22','M0 0')+line('M78 32q-6-34-34-26M92 32q6-34 34-26',9,'#c98548');
const beard=DRAW.goat().replace('M82 70l4 13 5-13z','M80 68q-4 30 8 40q10-14 6-40z');
const redWings=quietBird().replace('fill="#167a49" stroke','fill="#e23b3f" stroke').replace('<path d="M36 66q18 26 36 4q-14-14-36-4z" fill="#167a49"','<path d="M20 52q28 8 50 26q-34 16-50-26z" fill="#e23b3f"');
const greenEyes=DRAW.cat(2).replace(/<g class="eyes"[\s\S]*?<\/g>/,dot(49,46,8,'#23a065')+dot(71,46,8,'#23a065')+`<circle cx="49" cy="46" r="3" fill="${INK}"/><circle cx="71" cy="46" r="3" fill="${INK}"/>`);

Object.assign(PICS,{
 /* Easy */
 gKite:()=>at(40,girlWith(0,armUp('#e8b48a')))+line('M60 98Q150 130 252 50',2)+g('bob',thing('kite',264,50,84)),
 bBall:()=>at(30,boyWith(0))+at(210,boyWith(2))+g('bounce',ball(180,136,'#e23b3f',15)),
 iBag:()=>at(70,boyWith(1))+bubble(78,48,'I')+big('bag',250,86),
 cTail:()=>at(90,tailCat(0,'M88 96q70 18 66-60q-4-26-24-18'),140)+sun(36,34),
 brNest:()=>line('M20 134h320',10,'#8a5a2b')+at(20,quietBird(),104,36)+at(226,flip(quietBird()),104,36)+thing('nest',180,100,82),
 gBooksPen:()=>big('book',50,54)+big('book',96,54)+at(120,girlWith(2))+big('pen',290,82),
 goHorns:()=>at(110,horns,132),
 bVanDrum:()=>rect(16,50,200,80,'#e23b3f',16)+rect(32,62,76,48,'#bfeaf5',6)+rect(122,62,76,48,'#bfeaf5',6)+at(34,boyWith(0),72,44)+at(124,boyWith(2),72,44)+dot(58,134,16,'#4a4560')+dot(176,134,16,'#4a4560')+big('drum',288,82),
 bCap:()=>at(100,boyWith(1,capOn('#2563eb')),140),
 gDoll:()=>at(56,girlWith(2))+big('doll',246,90),
 dHat:()=>water+at(100,duckBird(`<g transform="translate(58 8) scale(.62)">${THING.hat}</g>`),140,12),
 cWool:()=>at(48,DRAW.cat(1))+g('roll',big('wool',244,76)),
 brWings:()=>line('M70 140h220',10,'#8a5a2b')+at(100,redWings,150,12),
 goBeard:()=>at(110,beard,132,20),
 babyToy:()=>mat(180,150)+at(56,baby())+big('teddy',244,86),
 bUmbrella:()=>g('rain',line(Array.from({length:14},(_,i)=>`M${18+i*25} ${6+(i*31)%30}l-4 12`).join(''),3,'#2563eb'))+at(120,boyWith(0))+line('M214 128L196 64',5)+shape('M108 62Q124 8 196 16Q268 14 270 66Q244 50 220 62Q196 46 172 60Q140 44 108 62Z','#e23b3f'),
 gFlower:()=>at(56,girlWith(1))+big('flower',242,94)+sun(322,30),
 cEyes:()=>at(100,greenEyes,140),
 sheBalloon:()=>at(70,girlWith(0,armUp('#e8b48a')))+line('M84 98q60 20 140-30',2)+g('bob',thing('balloon',240,62,96)),
 heBus:()=>at(56,boyWith(2))+big('bus',250,100),
 gsDolls:()=>at(20,girlWith(0),100)+at(112,girlWith(1),100)+big('doll',256,66)+big('doll',320,66),
 csBasket:()=>at(20,DRAW.cat(0),104)+at(122,DRAW.cat(1),104)+big('basket',290,84),
 gosBells:()=>at(30,DRAW.goat()+thing('bell',80,86,46))+at(200,DRAW.goat()+thing('bell',80,86,46))+grass(176,192),
 bsFlags:()=>at(20,boyWith(0))+big('flag',158,88)+at(184,boyWith(1))+big('flag',316,88),
 gsHats:()=>at(46,girlWith(1,paperHat('#ffb200')))+at(196,girlWith(2,paperHat('#7c4fd0'))),
 brsBeaks:()=>line('M30 138h300',10,'#8a5a2b')+at(46,quietBird(),110,38)+at(206,flip(quietBird()),110,38)+sparkle(168,86)+sparkle(196,94),
 bsBat:()=>at(36,boyWith(1))+at(204,boyWith(2))+thing('bat',182,104,90),
 youPen:()=>at(60,girlWith(2))+bubble(266,42,'YOU')+line('M222 56l-44 18M178 74l18-2M178 74l10-15',5)+big('pen',266,70),
 youCap:()=>at(60,boyWith(2,capOn('#2563eb')))+bubble(266,52,'YOU')+line('M222 66l-44 18M178 84l18-2M178 84l10-15',5),
 iBooks:()=>at(64,girlWith(0))+bubble(72,48,'I')+big('book',230,66)+big('book',290,66),
 weGarden:()=>ground('#23a065')+flowerRow(34,74,292,332)+at(96,girlWith(1),96)+at(176,boyWith(0),96)+bubble(184,28,'WE'),
 theyApples:()=>at(24,boyWith(1))+at(130,girlWith(2))+bubble(290,34,'THEY')+line('M262 50l-24 22',4)+big('apple',272,48)+big('apple',324,48),
 /* Easy: a second noun */
 bBalloonsCap:()=>[[34,'#ffb200'],[74,'#2563eb'],[54,'#23a065']].map(([x,c],i)=>g('bob',line(`M${x} ${i===2?34:56}L128 120`,2)+`<ellipse cx="${x}" cy="${i===2?26:46}" rx="17" ry="20" fill="${c}" ${st}/>`,i*.2)).join('')+at(120,boyWith(0,capOn('#e23b3f')),120),
 cChairsBall:()=>seat(30)+seat(196)+at(40,DRAW.cat(0),84)+g('bounce',ball(166,136,'#e23b3f',15)),
 gGoatsStick:()=>at(4,DRAW.goat(),100)+at(248,flip(DRAW.goat()),100)+at(122,girlWith(1))+line('M226 148L250 62',8,'#8a5a2b'),
 brWorm:()=>flowerRow(36,84,278,326)+line('M128 132h100',10,'#8a5a2b')+at(118,quietBird(),116,30)+thing('worm',236,84,46),
 gsTreeBasket:()=>rect(14,44,24,106,'#8a5a2b')+[[34,38,34],[88,22,36],[144,32,34],[198,22,36],[246,40,28]].map(([x,y,r])=>dot(x,y,r,'#23a065')).join('')+at(62,girlWith(0),96)+at(160,girlWith(2),96)+big('basket',312,72),
 bsBikeFootball:()=>bike(20,'#2563eb')+at(108,boyWith(1),96)+at(190,boyWith(2),96)+big('football',322,58),
 csWall:()=>rect(16,104,328,46,'#c9702c')+line('M16 127h328M70 104v23M150 104v23M230 104v23M300 104v23M110 127v23M190 127v23M270 127v23',2)+at(54,tailCat(1,'M88 96q18 0 16-16'),104,13)+at(202,tailCat(2,'M88 96q18 0 16-16'),104,13),
 gosGrass:()=>house(14)+ground('#7fcf8d')+at(108,DRAW.goat(),104)+at(218,DRAW.goat(),104)+grass(104,212,322,342),

 /* Medium */
 bNewBike:()=>house(276,'#2563eb',64)+at(38,boyWith(2))+bike(176)+sparkle(176,100)+sparkle(262,96),
 gsBags:()=>at(34,girlWith(1))+big('bluebag',156,60)+at(188,girlWith(2))+big('bluebag',318,60),
 manShop:()=>at(0,DRAW.goat(),72)+at(56,DRAW.goat(),72)+at(112,DRAW.goat(),72)+at(178,man(),96)+big('shop',314,92),
 youPencilBox:()=>at(46,boyWith(0))+bubble(256,36,'YOU')+line('M212 50l-46 24M166 74l18-3M166 74l9-16',5)+big('pencilbox',262,90),
 treesLeaves:()=>house(150,'#e23b3f',66)+[46,314].map(x=>`<svg class="rider" x="${x-50}" y="20" width="100" height="130" viewBox="0 0 100 130" overflow="visible">${rect(43,74,14,56,'#8a5a2b')}${[[22,62],[50,30],[78,62],[50,66],[30,36],[70,36]].map(([a,b])=>shape(`M${a-20} ${b}q20-26 40 0q-20 26-40 0z`,'#23a065')+line(`M${a-16} ${b}h32`,2)).join('')}</svg>`).join(''),
 sweetBox:()=>desk(134)+who('sweets',180,76,96),
 sisterHair:()=>at(96,longHair+GIRL(2),140),
 policeVan:()=>at(8,cop(0))+at(106,cop(2))+rect(232,72,116,62,'#fff',14)+rect(248,82,34,24,'#bfeaf5',4)+rect(294,82,40,24,'#bfeaf5',4)+line('M232 114h116',8,'#2563eb')+dot(290,66,8,'#e23b3f')+dot(258,136,13,'#4a4560')+dot(324,136,13,'#4a4560'),
 friendBag:()=>at(56,boyWith(1))+big('bag',254,104),
 teacherPen:()=>rect(196,26,150,82,'#1f6f4a',6)+line('M212 48h76M212 66h104M212 84h58',4,'#fff')+at(56,woman('#d8478c',GLASSES))+big('redpen',214,58),
 farmerOxen:()=>ground('#c98548')+at(4,oldMan('#8a5a2b'),104)+at(112,cow('#c9702c','#8a5a2b'))+at(232,cow('#c9702c','#8a5a2b')),
 uncleBike:()=>ground('#9aa3b5')+at(40,man('#23a065'))+big('motorbike',256,124)+sparkle(206,62)+sparkle(318,58),
 girlDress:()=>at(100,girlWith(0,shape('M36 82Q60 74 84 82L104 114H16Z','#ffd23f')+dot(60,96,4,'#e23b3f')+dot(46,106,4,'#e23b3f')+dot(74,106,4,'#e23b3f')),140)+sun(36,34),
 schoolGround:()=>ground('#23a065')+`<svg class="rider" x="16" y="18" width="150" height="130" viewBox="0 0 60 60" preserveAspectRatio="xMidYMax meet" overflow="visible">${THING.school}</svg>`+line('M214 148v-70M250 78v70M214 78h36M224 78v34M240 78v34M220 112h24',4)+line('M290 148l20-60 20 60M300 118h20',5,'#8a5a2b')+dot(346,134,12,'#e23b3f'),
 heWatch:()=>at(96,oldMan('#2563eb',watchArm),140)+thing('watch',292,88,104),
 weFamily:()=>at(26,man(),104)+at(236,woman(),104)+at(136,boyWith(0),90)+bubble(180,28,'WE')+heart(84)+heart(284),
 theyCows:()=>house(10,'#e23b3f',54)+at(58,man('#8a5a2b'),82)+at(120,woman('#d8478c'),82)+at(178,cow('#c98548','#8a5a2b'),98)+at(262,cow('#c98548','#8a5a2b'),98)+bubble(140,32,'THEY'),
 iRadio:()=>rect(196,20,82,60,'#bfeaf5',4)+line('M237 20v60M196 50h82',3)+at(46,girlWith(0))+bubble(54,48,'I')+desk(196)+thing('radio',244,88,60)+g('notes',word(292,70,'♪',22)),
 grandHouse:()=>tree(330,22)+hut(284)+at(4,oldMan(),110)+at(104,oldWoman(),110)+big('house',240,88),
 childKites:()=>at(44,boyWith(0,armUp('#d89a6c')))+at(196,girlWith(1))+line('M58 98Q40 60 72 34M250 118Q300 90 292 44',2)+g('bob',thing('kite',80,34,62))+g('bob',thing('kite',294,40,62).replace('#e23b3f','#2563eb'),.3)+g('bob',dot(180,30,12,'#ffb200'),.5),
 braidBag:()=>at(70,girlWith(2,braids),130)+big('bluebag',264,92),
 teacherRuler:()=>at(8,woman('#7c4fd0',GLASSES))+rect(116,40,22,108,'#ffb200',4)+line(Array.from({length:10},(_,i)=>`M116 ${50+i*10}h${i%2?8:13}`).join(''),2)+at(160,boyWith(0),96)+at(252,boyWith(2),96),
 toyShop:()=>thing('school',34,122,60)+thing('school',92,122,60)+who('shop',232,84,130)+thing('ball',208,98,24)+thing('teddy',232,94,30)+thing('kite',258,96,28),
 appleBasket:()=>who('basket',180,88,124)+[[150,92],[176,82],[204,92],[164,100],[192,100]].map(([x,y])=>thing('apple',x,y,30)).join(''),
 treeSwing:()=>hut(20)+hut(94)+`<svg class="rider" x="190" y="4" width="160" height="146" viewBox="0 0 160 146" overflow="visible">${rect(96,56,22,90,'#8a5a2b')}${dot(70,44,34,'#23a065')}${dot(130,44,30,'#23a065')}${dot(100,30,38,'#23a065')}${line('M38 62v58M66 62v58',3)}${rect(30,118,44,9,'#c9702c',3)}</svg>`,
 blueDoor:()=>thing('shop',46,118,66)+thing('shop',314,118,66)+`<svg class="rider" x="112" y="20" width="136" height="130" viewBox="0 0 136 130" overflow="visible">${rect(14,48,108,82,'#fff5d6')}${shape('M2 52L68 4l66 48z','#e23b3f')}${rect(46,66,44,64,'#2563eb',4)}${dot(80,100,4,'#ffb200')}</svg>`,
 camelStick:()=>sun(36,30)+ground('#f0c27a')+at(4,man('#c9702c'),104)+line('M96 148L112 56',7,'#8a5a2b')+at(122,camel())+at(236,camel()),
 roomClock:()=>`<svg class="rider" x="20" y="14" width="320" height="136" viewBox="0 0 320 136" overflow="visible">${rect(0,0,320,136,'#f0c27a',8)}${[24,128,232].map(x=>rect(x,62,64,52,'#bfeaf5',4)+line(`M${x+32} 62v52M${x} 88h64`,3)).join('')}${dot(160,31,24,'#fff')}${line('M160 17v14h11',4)}</svg>`,
 riverRods:()=>water+at(30,boyWith(0),104,26)+at(152,boyWith(2),104,26)+line('M112 100L214 40M236 100L338 40',4,'#8a5a2b')+line('M214 40v86M338 40v86',2),
 newDesks:()=>at(20,girlWith(0),96,28)+at(196,boyWith(1),96,28)+desk(22)+desk(198)+sparkle(160,104)+sparkle(176,132)+sparkle(328,100),
 sweetFlowers:()=>ground('#23a065')+[[64,100],[138,84],[222,96],[298,80]].map(([x,y])=>line(`M${x} ${y}v${148-y}`,5,'#167a49')+who('flower',x,y,70)).join('')+g('puff',line('M96 52q8-10 0-20M178 40q8-10 0-20M262 50q8-10 0-20',3,'#fff')),
 busCurtains:()=>`<svg class="rider" x="20" y="24" width="320" height="126" viewBox="0 0 320 126" overflow="visible">${rect(0,0,320,104,'#ffb200',16)}${[18,93,168,243].map(x=>rect(x,18,60,48,'#bfeaf5',4)+shape(`M${x} 18h22q-4 26-22 36zM${x+60} 18h-22q4 26 22 36z`,'#23a065')).join('')}${line('M0 82h320',5,'#e23b3f')}${dot(62,104,19,'#4a4560')}${dot(258,104,19,'#4a4560')}</svg>`,
 womenPots:()=>hut(292)+at(20,woman('#e23b3f'))+big('pot',152,62)+at(166,woman('#23a065'))+big('pot',282,62),
 auntPuppy:()=>at(8,boyWith(2),104)+at(98,girlWith(0),104)+at(220,puppy(),124),
 wallPictures:()=>`<svg class="rider" x="6" y="10" width="170" height="136" viewBox="0 0 170 136" overflow="visible">${rect(0,0,170,136,'#f0c27a',6)}</svg><svg class="rider" x="184" y="10" width="170" height="136" viewBox="0 0 170 136" overflow="visible">${rect(0,0,170,136,'#f0c27a',6)}</svg>`+[[52,52],[128,88],[230,88],[308,52]].map(([x,y])=>thing('picture',x,y,62)).join(''),
 pageDrawings:()=>[30,186].map(x=>`<svg class="rider" x="${x}" y="24" width="144" height="122" viewBox="0 0 144 122" overflow="visible">${rect(0,0,144,122,'#fff',6)}${line('M14 14h116M14 106h116M14 94h86',3,'#9aa3b5')}</svg>`).join('')+thing('sun',72,84,56)+thing('flower',132,84,56)+thing('house',228,84,56)+thing('kite',290,82,56)+line('M180 26v118',5),
 cattleGrass:()=>ground('#c98548')+at(2,cow(),110)+at(100,cow('#c98548','#8a5a2b'),110)+at(200,cow('#fff','#4a4560'),110)+grass(312,330,346),
 glassesFrame:()=>who('glasses',180,82,148)+sparkle(92,52)+sparkle(272,58),
 furniture:()=>rect(20,18,110,50,'#1f6f4a',5)+line('M34 34h60M34 50h40',3,'#fff')+who('chair',176,104,92)+desk(236)+sparkle(232,88)+sparkle(344,96)+sparkle(146,70),
 jeansPockets:()=>line('M70 24h220',5,'#8a5a2b')+line('M160 24v16M200 24v16',3)+who('jeans',180,88,124)
});