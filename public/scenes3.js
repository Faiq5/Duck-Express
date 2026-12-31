/* Station 3 (is / am / are): the pictures for the Easy and Medium sentences.
   Same characters and helpers as Stations 1 and 2. Each scene is 360 x 150, named by `picture:` in questions/station3.js.
   Anything with class "rider" gets on the train when the answer is right. */

/* ---------- new things and passengers ---------- */
Object.assign(THING,{
 mango:shape('M16 16q18-12 32 4q10 20-8 30q-20 12-30-4Q2 30 16 16z','#ffb200')+line('M30 12q-1-6 3-9',4,'#8a5a2b')+shape('M34 8q10-8 18 0q-9 9-18 0z','#23a065'),
 bike:[14,46].map(x=>`<circle cx="${x}" cy="42" r="12" fill="#fff5d6" stroke="${INK}" stroke-width="5"/>`).join('')+line('M14 42L24 24H40L46 42M14 42H30L40 24M24 24l6 18M20 18h9M40 24l-3-9h8',4,'#e23b3f')
});
Object.assign(HEADS,{dog:['44 24 80 80',()=>puppy()],camel:['62 4 66 66',()=>camel()]});

/* ---------- pieces used in the scenes ---------- */
const FROWN=line('M51 63q9-9 18 0');
const sadBoy=i=>BOY(i).replace(SMILE,FROWN)+dot(47,56,3.5,'#4fb8d6');
const strict=woman('#7c4fd0',GLASSES).replace(SMILE,FROWN);
const cloud=(x,y)=>[[0,6,15],[20,-4,19],[42,6,15]].map(([a,b,r])=>dot(x+a,y+b,r,'#eceef4')).join('');
const rainFall=g('rain',line(Array.from({length:14},(_,i)=>`M${18+i*25} ${22+(i*31)%30}l-4 12`).join(''),3,'#2563eb'));
const drops=(x,y)=>g('notes',[[0,0],[-8,14],[56,2]].map(([a,b])=>shape(`M${x+a} ${y+b}q7 10 0 13q-7-3 0-13z`,'#4fb8d6')).join(''));
const glass=(x,y)=>shape(`M${x} ${y}h20l-3 28h-14z`,'#eceef4')+rect(x+3,y+10,14,16,'#4fb8d6');
const stethoscope=line('M45 80q0 26 16 26t15-26',3)+dot(61,108,6,'#9aa3b5');
const plate=x=>`<ellipse cx="${x}" cy="108" rx="30" ry="8" fill="#fff" ${st}/><ellipse cx="${x}" cy="108" rx="16" ry="4" fill="#eceef4"/>`;
const scarfBoard=(x,w,inner)=>rect(x,14,w,70,'#1f6f4a',6)+inner;
const chalk=(x,y,t,size=18)=>`<text x="${x}" y="${y}" font-size="${size}" font-family="Bungee,Impact,sans-serif" fill="#fff">${t}</text>`;
const openBox=`<svg class="rider" x="102" y="36" width="156" height="114" viewBox="0 0 156 114" overflow="visible">${shape('M22 40L2 14L60 24L78 40z','#f0c27a')}${shape('M134 40l20-26l-58 10L78 40z','#f0c27a')}${shape('M22 40h112l-10 14H32z','#5f3d17')}${shape('M22 40l10 14h92l10-14v70H22z','#c9702c')}${line('M32 54h92',3)}</svg>`;
const standing=(name,x,w,h,inner)=>`<svg class="rider" x="${x}" y="${150-h}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible">${inner}</svg>`;
const busShape=(colour,faces)=>standing('bus',38,284,122,rect(0,0,284,100,colour,16)+[16,100,184].map(x=>rect(x,16,68,46,'#bfeaf5',5)).join('')+faces+line('M0 76h284',6,'#e23b3f')+dot(56,102,18,'#4a4560')+dot(228,102,18,'#4a4560'));
const face=(draw,x)=>`<svg x="${x}" y="12" width="56" height="50" viewBox="22 14 76 70">${draw}</svg>`;
const bed=x=>rect(x,56,14,94,'#8a5a2b',3)+rect(x+14,74,190,22,'#2563eb',6)+rect(x+22,62,42,16,'#fff',7)+rect(x+196,70,12,80,'#8a5a2b',3);
const mud=(x,y)=>[[0,0],[9,7],[-7,8]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="4" fill="#5f3d17"/>`).join('');
const thinCow=`<g transform="translate(22 0) scale(.62 1)">${cow('#c98548','#8a5a2b')}</g>`;
const fatCat=`<g transform="translate(-24 0) scale(1.4 1)">${DRAW.cat(1)}</g>`;
const openPages=(x)=>standing('page',x,150,104,shape('M2 8Q38-6 75 10Q112-6 148 8V96Q112 82 75 98Q38 82 2 96z','#ffd23f')+line('M75 10v88',3)+line('M16 28q22-6 44 2M16 46q22-6 44 2M16 64q22-6 44 2M90 30q22-8 44-2M90 48q22-8 44-2M90 66q22-8 44-2',3,'#8a5a2b'));

Object.assign(PICS,{
 /* Easy */
 gHappy:()=>sun(36,34)+at(110,girlWith(0,armUp('#e8b48a')),140)+heart(268)+heart(316),
 bSad:()=>cloud(236,36)+rainFall+at(100,sadBoy(0),140),
 iStudent:()=>at(70,girlWith(2))+bubble(72,48,'I')+big('bluebag',206,70)+big('book',284,70),
 cBlack:()=>mat(180,96)+at(110,DRAW.cat(3),140),
 babySleep:()=>mat(182,110)+at(120,baby().replace(/<g fill="[^"]*" class="eyes">[\s\S]*?<\/g>/,line('M45 54q6 5 12 0M63 54q6 5 12 0')))+zzz(244,62),
 dogSmall:()=>house(196,'#e23b3f',120)+at(84,puppy(),66),
 ballRed:()=>grass(60,110,250,306)+who('ball',180,100,100),
 heBrother:()=>at(110,boyWith(1),140)+bubble(286,44,'HE')+line('M258 54l-24 18M234 72l16 0M234 72l6-15',5),
 sheDoctor:()=>at(92,woman('#fff',stethoscope),140)+bubble(62,42,'SHE')+rect(268,36,56,56,'#fff',10)+line('M296 48v32M280 64h32',11,'#e23b3f'),
 mangoYellow:()=>sparkle(100,60)+sparkle(268,50)+who('mango',180,86,128),
 iHungry:()=>at(46,boyWith(1).replace(SMILE,line('M52 60q8 6 16 0')))+bubble(52,48,'I')+desk(204)+plate(250)+line('M300 118V76M292 76v16M308 76v16',4),
 boxEmpty:()=>openBox,
 sunHot:()=>`<g transform="translate(150 6)">${standing('sun',0,120,120,dot(60,60,34,'#ffb200')+g('notes',line('M60 4v14M60 102v14M4 60h14M102 60h14M20 20l10 10M100 100L90 90M100 20L90 30M20 100l10-10',5,'#ffb200'))).replace('y="30"','y="0"')}</g>`+ex(30,sadBoy(2),112)+drops(54,52),
 iReady:()=>at(62,girlWith(0,armUp('#e8b48a')))+bubble(70,48,'I')+big('bluebag',210,72)+thing('clock',300,52,70),
 treeTall:()=>standing('tree',180,130,146,rect(54,62,22,84,'#8a5a2b')+dot(34,54,30,'#23a065')+dot(96,54,30,'#23a065')+dot(65,30,34,'#23a065'))+ex(74,BOY(0),66),
 bsHappy:()=>sun(36,32)+at(56,BOY(0,armUp('#d89a6c')))+at(184,BOY(2,armUp('#c98a5c')))+heart(180),
 gsFriends:()=>at(84,girlWith(0),110)+at(166,girlWith(1),110)+heart(180)+sparkle(60,60)+sparkle(304,60),
 youFriend:()=>ex(30,girlWith(0),110)+line('M132 104h52M184 104l-14-9M184 104l-14 9',5)+at(212,boyWith(0),110)+bubble(316,40,'YOU'),
 weStudents:()=>at(74,boyWith(0),104)+at(178,girlWith(1),104)+big('bag',42,56)+big('bluebag',318,56)+bubble(180,28,'WE'),
 theyFarmers:()=>ground('#c98548')+grass(24,40,312,330)+at(58,man('#23a065'),104)+at(164,oldMan('#8a5a2b'),104)+line('M284 148L306 60M306 60h28',6,'#8a5a2b')+bubble(166,30,'THEY'),
 ballsBlue:()=>grass(30,330)+[92,180,268].map(x=>`<g>${who('ball',x,106,84).replace(/#e23b3f/g,'#2563eb')}</g>`).join(''),
 cowsBrown:()=>ground('#23a065')+at(40,cow('#8a5a2b','#c98548'),132)+at(196,cow('#8a5a2b','#c98548'),132),
 applesRed:()=>[88,180,272].map(x=>who('apple',x,102,86)).join(''),
 aliSara:()=>at(56,boyWith(0),104)+at(196,girlWith(0),104)+bubble(60,32,'ALI')+bubble(316,32,'SARA')+heart(180),
 birdsGreen:()=>line('M30 138h300',10,'#8a5a2b')+at(46,quietBird(),110,38)+at(206,flip(quietBird()),110,38),
 weReady:()=>at(66,girlWith(2),104)+at(170,boyWith(1),104)+big('bag',34,54)+thing('clock',318,54,62)+bubble(172,26,'WE'),
 goatsWhite:()=>ground('#23a065')+grass(24,184,338)+at(46,DRAW.goat(),124)+at(196,DRAW.goat(),124),
 youTall:()=>ex(50,boyWith(0),76)+`<svg class="rider" x="150" y="4" width="120" height="146" viewBox="0 0 120 146" preserveAspectRatio="xMidYMax meet" overflow="visible">${line('M46 112v32M74 112v32',9)}${boyWith(2)}</svg>`+bubble(308,34,'YOU')+line('M282 44l-22 8',4),
 bagsHeavy:()=>ex(20,sadBoy(1),96)+who('bag',172,100,96)+who('bluebag',288,100,96)+line('M172 26v20M162 36l10 10 10-10M288 26v20M278 36l10 10 10-10',5)+drops(42,66),
 /* Easy: a second noun */
 gTwoCats:()=>ex(20,DRAW.cat(0),90)+at(120,girlWith(1,armUp('#d89a6c')))+ex(250,DRAW.cat(1),90),
 bShoes:()=>at(112,stand(BOY(0))+[36,84].map(x=>`<ellipse cx="${x}" cy="108" rx="11" ry="6" fill="#e23b3f" ${st}/>`).join(''),132)+ex(30,BOY(2),70),
 cChairsSleep:()=>seat(30)+seat(196)+at(236,sleeper(0),84)+zzz(316,48),
 boxApples:()=>standing('box',104,152,100,rect(0,26,152,74,'#c9702c',4)+line('M0 48h152M36 48v52M116 48v52',3)+[[22,24],[48,16],[76,22],[104,16],[130,24]].map(([x,y])=>thing('apple',x,y,36)).join(''))+ex(10,sadBoy(0),90)+drops(32,70),
 brFlowers:()=>flowerRow(36,84,278,326)+line('M122 132h114',10,'#8a5a2b')+at(122,quietBird(),116,30),
 bsBus:()=>busShape('#ffb200',face(BOY(0),22)+face(BOY(1),106)),
 csWallBlack:()=>rect(16,104,328,46,'#c9702c')+line('M16 127h328M70 104v23M150 104v23M230 104v23M300 104v23M110 127v23M190 127v23M270 127v23',2)+at(54,DRAW.cat(3),104,13)+at(202,DRAW.cat(3),104,13),
 gsTreeSisters:()=>rect(14,44,24,106,'#8a5a2b')+[[34,48,32],[88,36,34],[140,46,30]].map(([x,y,r])=>dot(x,y,r,'#23a065')).join('')+at(96,GIRL(2),108)+at(224,GIRL(2),108),
 booksDesk:()=>desk(134)+who('book',158,84,62)+who('book',204,84,62).replace('#2563eb','#e23b3f')+sparkle(112,66)+sparkle(250,60),
 flowersPot:()=>shape('M130 108h100l-14 42h-72z','#c9702c')+rect(122,98,116,16,'#c9702c',4)+[[140,72,44],[180,54,52],[220,72,44]].map(([x,y,s])=>line(`M${x} ${y}L180 100`,5,'#167a49')+who('flower',x,y,s)).join(''),

 /* Medium */
 brotherHungry:()=>at(60,BOY(0).replace(SMILE,FROWN),92)+desk(196)+plate(242),
 iThirsty:()=>sun(318,32)+at(94,sadBoy(1),130)+bubble(64,44,'I')+glass(262,112)+drops(128,46),
 teacherKind:()=>rect(20,18,120,56,'#1f6f4a',5)+line('M34 36h70M34 54h48',4,'#fff')+at(116,woman('#d8478c',GLASSES),124)+ex(236,girlWith(0),88)+heart(268)+thing('sweets',240,112,34),
 farmerBusy:()=>ground('#c98548')+sun(322,30)+at(90,oldMan('#8a5a2b'),124)+line('M220 70L268 146M268 146h-30',8,'#8a5a2b')+grass(28,52,300,324),
 granFlowers:()=>at(66,oldWoman('#d8478c'),128)+shape('M250 112h54l-8 38h-38z','#c9702c')+[[252,82],[278,66],[304,84]].map(([x,y])=>line(`M${x} ${y}L277 114`,4,'#167a49')+thing('flower',x,y,44)).join('')+heart(228),
 newBike:()=>ex(30,man('#23a065'),104)+who('bike',236,90,150)+sparkle(166,62)+sparkle(316,56)+shape('M236 40q-16-18-22-6t22 6q16-18 22-6t-22 6z','#ff4d8d'),
 twoFarmers:()=>ground('#c98548')+grass(22,38,320,338)+at(66,man('#2563eb'),110)+at(184,man('#e23b3f'),110)+line('M46 148L66 60M50 60h32',6,'#8a5a2b')+line('M316 148L298 60M282 60h32',6,'#8a5a2b'),
 youDraw:()=>at(76,girlWith(0),120)+paper(208)+thing('picture',300,56,76)+bubble(52,40,'YOU')+line('M76 54l14 12',4),
 weProud:()=>thing('school',180,76,128)+at(14,boyWith(0,armUp('#d89a6c')),100)+at(246,girlWith(2),100)+bubble(54,28,'WE'),
 mangoesSweet:()=>shape('M84 116h192l-16 34H100z','#c98548')+line('M92 132h176',3)+[[122,100],[180,92],[238,100]].map(([x,y])=>who('mango',x,y,68)).join('')+sparkle(84,66)+sparkle(286,58),
 theyHomework:()=>at(30,girlWith(1),96,30)+at(196,boyWith(2),96,30)+desk(32)+desk(198)+notebook(54)+notebook(220)+bubble(180,28,'THEY'),
 neighbours:()=>house(14,'#2563eb',74)+house(272,'#e23b3f',74)+at(86,man('#8a5a2b',armUp('#c98a5c')),96)+at(176,girlWith(1),96),
 ahmedBilal:()=>ground('#23a065')+at(46,boyWith(0,BAT),110)+at(204,boyWith(2,BAT),110)+g('bounce',ball(180,128,'#e23b3f',13))+bubble(62,26,'AHMED')+bubble(308,26,'BILAL'),
 sistersClever:()=>at(52,GIRL(0,SMILE+openBook),104)+at(204,GIRL(2,SMILE+openBook),104)+thing('brain',180,44,56)+sparkle(148,30)+sparkle(216,30),
 /* Medium: a second noun */
 braidFriend:()=>ex(30,girlWith(0),104)+heart(152)+at(178,girlWith(1,braids),124),
 manThreeGoats:()=>at(2,DRAW.goat(),74)+at(64,DRAW.goat(),74)+at(126,DRAW.goat(),74)+at(212,oldMan('#8a5a2b'),124)+line('M338 148V84q0-12-12-10',6,'#8a5a2b'),
 mangoBasket:()=>who('basket',192,104,104)+[[164,84],[190,76],[218,84]].map(([x,y])=>thing('mango',x,y,38)).join('')+ex(20,sadBoy(2),96)+drops(42,66),
 shopClosed:()=>thing('school',42,114,76)+thing('school',318,114,76)+standing('shop',112,136,118,rect(10,34,116,84,'#fff5d6')+shape('M0 36L16 8h104l16 28z','#e23b3f')+rect(24,48,88,70,'#9aa3b5')+line('M24 62h88M24 76h88M24 90h88M24 104h88',3)+rect(32,68,72,26,'#fff',4)+`<text x="68" y="87" text-anchor="middle" font-size="14" font-family="Bungee,Impact,sans-serif" fill="${INK}">CLOSED</text>`),
 teacherStrict:()=>rect(20,18,110,56,'#1f6f4a',5)+line('M34 36h70M34 54h48',4,'#fff')+at(96,strict,128)+ex(228,quietBoy(0),66)+ex(292,quietBoy(2),66),
 pencilTable:()=>desk(134)+who('pencilbox',180,82,84),
 catFat:()=>at(106,fatCat,132,22)+seat(8)+seat(246),
 busNoisy:()=>busShape('#23a065',face(BOY(0,''),22)+face(GIRL(0,LAUGH),106)+face(BOY(1,LAUGH),190))+g('notes',word(14,40,'♪',26)+word(330,34,'♫',26)+word(326,96,'HA!',16)),
 camelThirsty:()=>sun(34,30)+ground('#f0c27a')+tree(300,30)+tree(344,20)+at(64,camel(),140)+bowl(238,'#eceef4')+drops(128,34),
 windowsSmall:()=>rect(64,48,232,102,'#fff5d6')+shape('M50 50L180 4l130 46z','#c9702c')+rect(160,96,40,54,'#8a5a2b')+[92,242].map(x=>`<g transform="translate(${x-2} 66)">${standing('window',0,30,30,rect(0,0,28,28,'#bfeaf5',3)+line('M14 0v28M0 14h28')).replace('y="120"','y="0"')}</g>`).join(''),
 cousinsVan:()=>standing('van',40,280,118,shape('M0 12q0-12 14-12h178l74 46v50H0z','#e23b3f')+rect(20,14,70,42,'#bfeaf5',5)+rect(108,14,70,42,'#bfeaf5',5)+face(BOY(0),27)+face(BOY(2),115)+dot(56,98,19,'#4a4560')+dot(216,98,19,'#4a4560')),
 gsTreeBooks:()=>rect(14,44,24,106,'#8a5a2b')+[[34,48,32],[88,36,34],[144,44,32],[198,36,34],[246,50,26]].map(([x,y,r])=>dot(x,y,r,'#23a065')).join('')+at(84,GIRL(0,SMILE+openBook),104)+at(210,GIRL(2,SMILE+openBook),104),
 cowsThin:()=>ground('#c98548')+hut(20)+at(104,thinCow,124)+at(218,thinCow,124),
 leavesGreen:()=>rect(168,60,26,90,'#8a5a2b')+line('M180 80L130 52M180 72l56-30M180 60V34',9,'#8a5a2b')+[[112,48],[140,26],[180,22],[222,30],[250,50],[150,62],[214,62]].map(([x,y])=>who('leaf',x,y,52)).join(''),
 studentsReady:()=>rect(122,10,116,44,'#1f6f4a',5)+chalk(146,40,'TEST')+at(28,boyWith(1),100,30)+at(232,girlWith(1),100,30)+desk(30)+desk(236)+notebook(54)+notebook(260),
 shoesBed:()=>bed(74)+who('shoe',150,128,54)+who('shoe',208,128,54)+mud(146,124)+mud(208,124),
 pagesYellow:()=>openPages(105),
 /* Medium: new ideas */
 everyChild:()=>ground('#23a065')+tree(334,24)+at(20,boyWith(0,armUp('#d89a6c')),96)+at(128,girlWith(0,armUp('#e8b48a')),96)+at(236,boyWith(2,armUp('#c98a5c')),96),
 eachStudent:()=>at(18,girlWith(1),90,32)+at(134,boyWith(0),90,32)+at(250,girlWith(2),90,32)+desk(18)+desk(134)+desk(250),
 familyBusy:()=>at(14,man('#2563eb'),104)+notebook(48)+at(128,woman('#e23b3f'),104)+big('pot',180,50)+at(246,boyWith(0,openBook),104),
 nobodyAbsent:()=>rect(122,10,116,44,'#1f6f4a',5)+chalk(152,40,'3/3',20)+at(18,girlWith(0),90,32)+at(134,boyWith(1),90,32)+at(250,girlWith(2),90,32)+desk(18)+desk(134)+desk(250),
 everyoneWet:()=>cloud(36,26)+cloud(276,26)+line('M330 148V62',6)+rect(306,44,48,26,'#ffb200',5)+chalk(312,62,'BUS',12).replace('#fff',INK)+at(14,man('#23a065'),96)+at(108,girlWith(0),96)+at(202,boyWith(2),96)+rainFall,
 newsRadio:()=>desk(134)+who('radio',180,80,86)+ex(16,man('#8a5a2b'),110)+g('notes',word(236,54,'♪',24)+word(262,88,'♫',20))+heart(318),
 mathsBoard:()=>rect(128,14,212,96,'#1f6f4a',8)+chalk(150,50,'2 + 3 = 5')+chalk(150,88,'7 × 4 = 28')+at(8,girlWith(0),112)+who('number',300,128,52),
 eachMango:()=>shape('M84 116h192l-16 34H100z','#c98548')+line('M92 132h176',3)+[[122,100],[180,92],[238,100]].map(([x,y])=>who('mango',x,y,68)).join('')+sparkle(122,56)+sparkle(180,46)+sparkle(238,56)
});
