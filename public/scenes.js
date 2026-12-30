/* Pictures for the bigger question bank: the same characters, with simple things around them.
   Each one is a 360 x 150 scene, named by `picture:` in questions/station1.js.
   at() = someone who is doing it (they get on the train). ex() = someone or something that is not. */
const ex=(x,inner,w,y)=>at(x,inner,w,y).replace('class="rider"','');
const g=(cls,inner,delay)=>`<g class="${cls}"${delay?` style="animation-delay:${delay}s"`:''}>${inner}</g>`;
const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${st}/>`;
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${st}/>`;
const shape=(d,fill)=>`<path d="${d}" fill="${fill}" ${st}/>`;
const word=(x,y,t,size=16)=>`<text x="${x}" y="${y}" font-size="${size}" font-family="Bungee,Impact,sans-serif" fill="${INK}">${t}</text>`;
const flip=inner=>`<g transform="translate(120 0) scale(-1 1)">${inner}</g>`;

/* people */
const SKIN={boy:['#d89a6c','#e8b48a','#c98a5c'],girl:['#e8b48a','#d89a6c','#c98a5c']};
const LAUGH=shape('M48 55q12 18 24 0z','#8f1f35'),QUIET=line('M52 61h16');
const quietBoy=i=>BOY(i).replace(SMILE,QUIET);
const stand=inner=>line('M50 88V108H40',7)+line('M70 88V108H80',7)+`<g transform="translate(12 -3) scale(.8)">${inner}</g>`;
const armUp=c=>g('hi',line('M34 100L17 66',14)+line('M34 100L17 66',8,c)+dot(16,59,8,c));
const palm=(x,turn,c)=>`<ellipse cx="${x}" cy="88" rx="7" ry="13" fill="${c}" ${st} transform="rotate(${turn} ${x} 88)"/>`;
const clap=c=>line('M38 108L48 94M82 108L72 94',9)+g('clapl',palm(49,24,c))+g('clapr',palm(71,-24,c))+g('notes',line('M30 80l-9-6M90 80l9-6M28 94h-10M92 94h10'));
const openBook=shape('M28 84L60 92L92 84V108L60 114L28 108Z','#fff')+line('M60 92V113');

/* animals */
const tint=(svg,light,dark)=>svg.replace(/#35c27c/g,light).replace(/#167a49/g,dark);
const oneLeg=(x,y,cls)=>g(cls,line(`M${x} ${y}v21`,7));
const legGoat=(fast='')=>oneLeg(30,89,'leg '+fast)+oneLeg(47,91,'leg two '+fast)+oneLeg(72,91,'leg '+fast)+oneLeg(86,88,'leg two '+fast)
  +DRAW.goat().replace('M28 84v26M46 88v22M72 88v22M88 84v26','M0 0');
const sleepingGoat=()=>DRAW.goat().replace('M28 84v26M46 88v22M72 88v22M88 84v26','M30 96h20M70 98h22')
  .replace(/<circle cx="79" cy="45"[^>]*\/><circle cx="93" cy="45"[^>]*\/>/,line('M75 45q4 4 8 0M89 45q4 4 8 0'))
  .replace(/<path d="M88 60l22 6[^>]*\/>/,'').replace('class="bob"','class="breathe"');

/* things */
const shadow=(x,rx=30)=>`<ellipse cx="${x}" cy="145" rx="${rx}" ry="5" fill="${INK}" opacity=".18"/>`;
const speed=d=>g('notes',line(d));
const water=`<path d="M0 122${'q15-9 30 0t30 0'.repeat(6)}V150H0Z" fill="#4fb8d6" ${st}/>`+line('M40 137q10-6 20 0M170 140q10-6 20 0M292 136q10-6 20 0',3,'#fff');
const bowl=(x,fill)=>`<ellipse cx="${x}" cy="131" rx="28" ry="8" fill="${fill}" ${st}/>`+shape(`M${x-28} 131q4 18 28 18t28-18q-13 8-28 8t-28-8z`,'#fff');
const ball=(x,y,c='#e23b3f',r=11)=>dot(x,y,r,c)+line(`M${x-r+3} ${y-3}q${r-3} 8 ${2*r-6} 0`,2,'#fff');
const kite=(x,y,c,tx,ty)=>line(`M${x} ${y+18}Q${(x+tx)/2} ${(y+ty)/2+16} ${tx} ${ty}`,2)+g('bob',shape(`M${x} ${y-19}L${x+15} ${y}L${x} ${y+19}L${x-15} ${y}Z`,c)+line(`M${x} ${y-19}v38M${x-15} ${y}h30`,2));
const tree=(x,r=26)=>rect(x-7,100,14,50,'#8a5a2b')+dot(x-r*.65,96,r*.65,'#23a065')+dot(x+r*.65,96,r*.65,'#23a065')+dot(x,78,r,'#23a065');
const house=(x,roofColour='#e23b3f',w=68)=>rect(x,88,w,62,'#fff5d6')+shape(`M${x-7} 90L${x+w/2} 54L${x+w+7} 90Z`,roofColour)+rect(x+w/2-11,116,22,34,'#8a5a2b');
const grass=(...xs)=>line(xs.map(x=>`M${x} 148l-6-14M${x} 148v-18M${x} 148l7-13`).join(''),4,'#167a49');
const paper=x=>rect(x,110,50,36,'#fff',3)+line(`M${x+8} 138l12-15 9 10 8-6`,3,'#23a065')+g('tap',shape(`M${x+34} 128l3-12 17-22 9 7-17 22z`,'#ffb200'));
const notebook=x=>rect(x,108,48,38,'#fff',3)+line(`M${x+8} 119h32M${x+8} 128h32M${x+8} 137h18`,2,'#2563eb')+g('tap',shape(`M${x+32} 134l3-12 17-22 9 7-17 22z`,'#ffb200'));
const bike=(x,c='#e23b3f')=>[x,x+66].map(c2=>`<circle cx="${c2}" cy="131" r="16" fill="none" stroke="${INK}" stroke-width="5"/>`).join('')+line(`M${x} 131L${x+24} 110H${x+54}L${x+66} 131M${x+24} 110L${x+34} 131L${x+54} 110M${x+54} 110l-4-14h13M${x+18} 107h14`,4,c);
const shoes=(x,y,c)=>[0,30].map(d=>shape(`M${x+d} ${y}h11q2 7 13 8q4 8-3 8h-21z`,c)).join('');
const sparkle=(x,y)=>g('notes',line(`M${x} ${y-8}v16M${x-8} ${y}h16`,3,'#ffb200'));
const mangoes=(x,y)=>[[0,0],[20,-3],[40,0],[10,-13],[30,-14]].map(([a,b])=>dot(x+a,y+b,11,'#ffb200')).join('')+shape(`M${x-14} ${y}h68l-8 24h-52z`,'#c98548')+line(`M${x-8} ${y+12}h56`,2);
const desk=x=>rect(x,116,92,12,'#c9702c',3)+line(`M${x+10} 128v22M${x+82} 128v22`,6)+rect(x+28,106,36,12,'#fff',2);

Object.assign(PICS,{
 /* Easy: one */
 boyJump:()=>shadow(180)+g('hop',at(120,stand(BOY(0)),120,44)),
 girlDance:()=>shadow(180)+at(120,g('sway',stand(GIRL(0)))+NOTES),
 catDrink:()=>at(95,g('dip',DRAW.cat(0)))+bowl(236,'#fff'),
 goatRun:()=>speed('M40 70h44M24 96h50M56 122h36')+at(120,legGoat('fast')),
 birdHop:()=>shadow(180,26)+line('M70 138q30-48 66-4',3,'#fff')+g('hop',at(130,quietBird(),104)),
 boySwim:()=>g('bob',at(122,BOY(1),116,52))+water,
 girlDraw:()=>at(95,GIRL(1,SMILE))+paper(196),
 catClimb:()=>rect(188,20,30,130,'#8a5a2b')+dot(190,14,30,'#23a065')+dot(234,22,34,'#23a065')+dot(150,8,24,'#23a065')+g('climb',at(122,DRAW.cat(2),96,60)),
 boyWrite:()=>at(95,BOY(2))+notebook(198),
 girlLaugh:()=>at(120,GIRL(2,SMILE+LAUGH))+g('notes',word(78,62,'HA',20)+word(250,48,'HA!',24)),
 goatSleep:()=>mat(182,78)+at(120,sleepingGoat(),120,40)+zzz(244,52),
 birdEat:()=>at(105,g('dip',quietBird()))+[222,234,246,228,240,256].map((x,i)=>dot(x,i<3?145:138,4,'#ffb200')).join(''),
 /* Easy: more than one */
 boysSwim:()=>g('bob',at(62,BOY(0),112,52))+g('bob',at(190,BOY(1),112,52),.5)+water,
 girlsDance:()=>shadow(122)+shadow(248)+at(62,g('sway',stand(GIRL(0)))+NOTES)+at(188,g('sway',stand(GIRL(1)))),
 catsJump:()=>shadow(122,26)+shadow(246,26)+g('hop',at(70,DRAW.cat(0),104))+g('hop',at(194,DRAW.cat(1),104),.4),
 goatsWalk:()=>at(56,legGoat())+at(190,legGoat()),
 birdsDrink:()=>at(50,g('dip',quietBird()),110)+at(200,flip(g('dip',quietBird())),110)+bowl(180,'#7fd4e6'),
 boysClap:()=>at(65,BOY(1,clap(SKIN.boy[1])))+at(190,BOY(2,clap(SKIN.boy[2]))),
 girlsDraw:()=>at(36,GIRL(1,SMILE))+paper(130)+at(188,GIRL(2,SMILE))+paper(282),
 catsEat:()=>at(34,g('dip',DRAW.cat(1)),108)+bowl(150,'#c98548')+at(184,g('dip',DRAW.cat(2)),108)+bowl(300,'#c98548'),
 goatsPlay:()=>at(42,legGoat('fast'),112)+at(206,flip(legGoat('fast')),112)+g('bounce',ball(180,136,'#ffb200',13)),
 birdsHop:()=>shadow(128,24)+shadow(246,24)+g('hop',at(78,quietBird(),100))+g('hop',at(196,quietBird(),100),.45),
 boysWave:()=>at(65,BOY(0,armUp(SKIN.boy[0])))+at(190,BOY(2,armUp(SKIN.boy[2]))),
 girlsSit:()=>rect(40,70,280,11,'#c9702c',4)+rect(40,90,280,11,'#c9702c',4)+line('M52 66v84M308 66v84',8)+at(72,GIRL(0,SMILE),100,22)+at(188,GIRL(2,SMILE),100,22)+line('M108 122v24M136 122v24M224 122v24M252 122v24',10)+line('M108 146h-9M136 146h9M224 146h-9M252 146h9',7)+rect(36,111,288,13,'#c9702c',4)+line('M60 124v26M300 124v26',8),
 /* Easy: a second noun */
 boyBalls:()=>speed('M16 74h34M8 100h40M28 126h28')+at(70,walker(BOY(0),'fast'))+g('bounce',ball(222,136))+g('bounce',ball(262,136,'#2563eb'),.3)+g('bounce',ball(302,136,'#ffb200'),.55),
 girlKites:()=>kite(52,36,'#e23b3f',150,128)+kite(308,34,'#2563eb',210,128)+at(120,GIRL(0,SMILE+LAUGH)),
 goatTrees:()=>tree(54,30)+tree(300,30)+tree(262,20)+at(120,DRAW.goat())+grass(232,252),
 birdBoxes:()=>rect(128,112,52,38,'#c9702c',3)+rect(182,112,52,38,'#c9702c',3)+rect(154,78,54,34,'#f0c27a',3)+line('M181 78v34M154 112v38M208 112v38',2)+at(139,DRAW.bird(),88,-2),
 boysKite:()=>speed('M8 86h30M4 112h36')+kite(318,32,'#e23b3f',252,112)+at(42,walker(BOY(0),'fast'))+at(160,walker(BOY(1),'fast')),
 girlsBall:()=>at(52,GIRL(0,SMILE))+at(188,GIRL(1,SMILE))+g('bounce',ball(180,136,'#e23b3f',14)),
 catsChair:()=>rect(118,28,124,86,'#c9702c',10)+at(104,DRAW.cat(0),90,26)+at(166,DRAW.cat(1),90,26)+rect(106,108,148,13,'#f0c27a',4)+line('M118 121v29M242 121v29',8),
 goatsHouse:()=>house(16)+at(100,DRAW.goat(),112)+at(222,DRAW.goat(),112),

 /* Medium */
 boyBike:()=>speed('M50 78h40M36 104h48M60 130h34')+at(130,BOY(0),96,6)+line('M184 94l-2 36',8)+bike(146),
 sisterDraw:()=>sun(312,34)+at(95,GIRL(2,SMILE))+paper(196),
 blackCat:()=>sun(312,34)+line('M20 142h320',4,'#c9702c')+mat(180,64)+at(120,sleeper(3))+zzz(232,62),
 goatLeaves:()=>sun(40,34)+at(100,DRAW.goat())+dot(236,128,22,'#23a065')+dot(262,108,22,'#23a065')+dot(286,130,24,'#23a065')+line('M214 100q8-10 16-2q-8 10-16 2z',3,'#167a49'),
 sparrow:()=>shape('M196 108q-22 24 2 42h52q24-18 2-42z','#c9702c')+rect(192,102,64,10,'#f59a3d',5)+`<ellipse cx="224" cy="106" rx="24" ry="3" fill="#4fb8d6"/>`+at(98,g('dip',tint(quietBird(),'#c98548','#8a5a2b')),100,50),
 kitchen:()=>line('M40 40h90',5)+rect(52,20,18,18,'#23a065',3)+rect(86,16,16,22,'#e23b3f',3)+rect(226,102,96,48,'#9aa3b5',4)+rect(248,78,54,25,'#7c4fd0',4)+line('M240 86h8M302 86h8',5)+g('puff',dot(264,62,6,'#fff'))+g('puff late',dot(286,66,5,'#fff'))+at(100,BOY(1,line('M90 102l30-22',6)+dot(122,78,7,'#c98548'))),
 brothersSwim:()=>sun(314,30)+g('bob',at(58,BOY(1),112,52))+g('bob',at(192,BOY(2),112,52),.5)+water,
 rotis:()=>at(46,GIRL(0,SMILE),110,28)+at(204,GIRL(2,SMILE),110,28)+rect(26,120,308,14,'#c9702c',4)+line('M50 134v16M310 134v16',7)+`<ellipse cx="180" cy="116" rx="34" ry="8" fill="#4a4560" ${st}/><ellipse cx="180" cy="113" rx="22" ry="5" fill="#f0c27a" ${st}/><ellipse cx="66" cy="120" rx="20" ry="5" fill="#f0c27a" ${st}/>`+g('roll',rect(250,111,56,10,'#f0c27a',5)),
 catsBed:()=>shape('M322 14q-22 6-18 26q6 18 26 14q-24-10-8-40z','#ffd23f')+`<rect x="44" y="88" width="272" height="62" fill="${INK}" opacity=".3"/>`+rect(30,34,18,116,'#8a5a2b',4)+rect(44,48,66,20,'#fff',9)+rect(40,64,292,28,'#2563eb',7)+rect(316,90,14,60,'#8a5a2b',3)+at(96,DRAW.cat(0),66,88)+at(206,DRAW.cat(1),66,88),
 goatsCall:()=>at(36,DRAW.goat())+at(204,flip(DRAW.goat()))+g('notes',word(154,30,'MAA!',20)+line('M160 46q-8 10 0 20M200 46q8 10 0 20')),
 birdsBranch:()=>line('M6 116Q180 98 354 116',10,'#8a5a2b')+dot(30,100,11,'#23a065')+dot(330,100,11,'#23a065')+g('hop',at(36,quietBird(),86,32))+g('hop',at(138,quietBird(),86,27),.4)+g('hop',at(240,quietBird(),86,32),.75),
 boysClean:()=>bike(24,'#2563eb')+bike(268,'#e23b3f')+at(84,BOY(0),100,40)+at(182,BOY(2),100,40)+shape('M162 118h42l-6 32h-30z','#9aa3b5')+line('M162 120q21-28 42 0',3)+[[158,106,7],[176,94,9],[200,104,6],[214,88,5]].map(([x,y,r],i)=>g('bob',dot(x,y,r,'#fff'),i*.2)).join(''),
 /* Medium: a second noun */
 boyRoof:()=>rect(68,116,224,34,'#f0c27a')+rect(56,106,248,12,'#e23b3f',3)+kite(50,32,'#ffb200',146,72)+kite(312,30,'#23a065',214,72)+at(130,stand(BOY(2)),100,16),
 girlShoes:()=>line('M168 118v22M194 118v22',9)+at(130,GIRL(0,SMILE+armUp(SKIN.girl[0])),100,33)+shoes(156,135,'#ff4d8d')+sparkle(140,132)+sparkle(222,128),
 catShoes:()=>mat(142,62)+at(82,sleeper(1))+zzz(194,62)+shoes(244,132,'#2563eb'),
 goatWaits:()=>at(128,DRAW.goat())+tree(132,27)+tree(52,30)+bowl(290,'#c98548')+g('notes',word(284,100,'?',28)),
 boyReads:()=>at(40,BOY(0,openBook))+ex(188,GIRL(1,SMILE),82)+ex(268,GIRL(2,SMILE),82),
 girlBalloons:()=>line('M96 56L162 112M132 40L162 112M70 88L162 112',2)+[[96,40,'#ffb200'],[134,24,'#2563eb'],[64,74,'#23a065']].map(([x,y,c],i)=>g('bob',`<ellipse cx="${x}" cy="${y}" rx="15" ry="18" fill="${c}" ${st}/>`,i*.25)).join('')+at(125,g('sway',stand(GIRL(1)))),
 redBird:()=>line('M70 140q110-14 220 0',9,'#8a5a2b')+dot(84,128,11,'#23a065')+dot(276,128,11,'#23a065')+at(118,tint(DRAW.bird(),'#e23b3f','#a01648'),124,22),
 brotherMango:()=>at(36,BOY(2))+mangoes(78,124)+ex(188,GIRL(0,SMILE),84)+ex(266,GIRL(1,SMILE),84),
 boysGate:()=>rect(228,52,16,98,'#c9702c',3)+rect(330,52,16,98,'#c9702c',3)+line('M244 70h86M244 130h86M260 62v80M280 62v80M300 62v80M318 62v80',5)+rect(258,20,58,26,'#ffb200',6)+word(267,39,'BUS')+at(24,BOY(0))+at(120,BOY(1)),
 umbrella:()=>g('rain',line(Array.from({length:14},(_,i)=>`M${18+i*25} ${8+(i*37)%46}l-4 12`).join(''),3,'#2563eb'))+at(78,walker(GIRL(0)),112)+at(170,walker(GIRL(1)),112)+line('M180 24v104',5)+shape('M76 60Q84 14 180 12Q276 14 284 60Q258 46 232 60Q206 46 180 60Q154 46 128 60Q102 46 76 60Z','#e23b3f'),
 catsBasket:()=>at(96,DRAW.cat(0),92,34)+at(166,DRAW.cat(2),92,34)+shape('M92 100h176l-18 50H110Z','#c98548')+line('M100 116h160M106 132h148M130 100l6 50M180 100v50M230 100l-6 50',3)+bowl(312,'#fff'),
 goatsRiver:()=>`<rect x="-6" y="98" width="372" height="26" fill="#4fb8d6" ${st}/>`+line('M18 110q10-6 20 0M120 114q10-6 20 0M230 108q10-6 20 0M314 114q10-6 20 0',3,'#fff')+at(60,DRAW.goat(),112)+at(206,DRAW.goat(),112)+grass(182,196,330,344),
 birdsRoof:()=>shape('M24 150L104 104H256L336 150Z','#c9702c')+line('M96 150l10-14-6-8 12-10M250 150l-8-16 10-6M160 104l6 14-8 8',2)+at(92,DRAW.bird(),90,22)+at(186,DRAW.bird(),90,22),
 sistersCricket:()=>at(50,GIRL(0,SMILE+BAT))+at(190,GIRL(2,SMILE+BAT))+`<circle class="bounce" cx="182" cy="122" r="11" fill="#e23b3f" ${st}/>`,
 friendsStreet:()=>house(12,'#e23b3f',64)+house(284,'#2563eb',64)+`<rect x="0" y="138" width="360" height="12" fill="#9aa3b5"/>`+line('M20 144h30M90 144h30M160 144h30M230 144h30M300 144h30',3,'#fff')+at(84,stand(BOY(1)),104)+at(176,stand(BOY(2)),104),
 teaShop:()=>rect(246,98,100,52,'#c9702c',4)+line('M252 98V54M340 98V54',6)+shape('M236 58l14-24h92l14 24z','#e23b3f')+line('M266 34l-8 24M296 34v24M326 34l8 24',9,'#fff5d6')+word(274,128,'TEA',18)+`<g transform="translate(200 4)">${cup}</g>`+at(20,BOY(0,LAUGH))+at(124,BOY(2,LAUGH))+g('notes',word(14,44,'HA',18)+word(214,62,'HA!',18)),
 /* Medium: new ideas */
 eachGirl:()=>at(12,DRAW.girl(0,'read'),110)+at(125,DRAW.girl(1,'read'),110)+at(238,DRAW.girl(2,'read'),110),
 familyTea:()=>at(12,GIRL(1,SMILE+cup),110)+at(125,BOY(0,cup),110)+at(238,GIRL(0,SMILE+cup),110),
 testRoom:()=>at(14,quietBoy(0),100,28)+at(130,GIRL(2,QUIET),100,28)+at(246,quietBoy(1),100,28)+desk(18)+desk(134)+desk(250),
 tvNews:()=>`<svg class="rider" x="126" y="28" width="156" height="122" viewBox="126 28 156 122" overflow="visible">${rect(128,30,152,96,'#4a4560',10)+rect(138,40,132,76,'#bfeaf5',4)+word(166,70,'NEWS',22)+line('M160 86h88M160 100h64',5,'#2563eb')+line('M186 126l-14 20M222 126l14 20',6)}</svg>`+dot(322,42,24,'#fff')+line('M322 42h-13M322 42v-17',4)+ex(16,GIRL(0,SMILE),92)
});
