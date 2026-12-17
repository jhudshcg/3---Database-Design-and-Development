'use strict';
// Offline teaching illustrations. The same colours identify players, games and plays throughout.
const lessonFigures=(()=>{
 const navy='#172f4b',ink='var(--ink)',line='var(--soft)',paper='var(--paper)',sea='var(--accent)';
 const mint='#a0e8d0',sky='#b5d5ff',gold='#ffda8d',lilac='#d5c9ff',rose='#ffbcaa',white='#fff';
 const box=(x,y,w,h,fill,r=6,stroke='none',sw=1.6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
 const dot=(x,y,r,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
 const path=(d,stroke=line,sw=2,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
 const word=(x,y,t,size=14,c=ink,b=700,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${b}" text-anchor="${a}" fill="${c}">${t}</text>`;
 const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
 const arrow=(x,y,end,c=sea)=>path(`M${x} ${y}H${end}m-6 -6 6 6-6 6`,c,2.5);
 const badge=(x,y,w,t,colour)=>box(x,y,w,27,colour,5)+word(x+w/2,y+18,t,14,navy);
 const tick=(x,y,c=navy)=>path(`M${x} ${y}l4 4 9-10`,c,2.8);
 const cross=(x,y,c=navy)=>path(`M${x} ${y}l10 10m0-10-10 10`,c,2.6);
 const avatar=(x,y,c)=>dot(x,y,16,c)+dot(x,y-4,5,navy)+path(`M${x-9} ${y+9}q1-9 9-9t9 9`,navy,1,navy);
 const coin=(x,y)=>dot(x,y,11,gold,navy)+dot(x,y,7,'none','#cb8522')+path(`M${x} ${y-3}v6`,navy,2.4);
 // Match the top corners to the card, then draw the outline over the fill.
 const card=(x,y,w,h,r,headerHeight,colour)=>group(x,y,
  box(0,0,w,h,paper,r)+
  path(`M0 ${headerHeight}V${r}a${r} ${r} 0 0 1 ${r} ${-r}H${w-r}a${r} ${r} 0 0 1 ${r} ${r}V${headerHeight}Z`,'none',0,colour)+
  box(0,0,w,h,'none',r,line));
 const grid=(x,y,w,label,colour,rows)=>group(x,y,card(0,0,w,27+rows.length*25,6,27,colour)+word(w/2,18,label,14,navy)+rows.map((r,i)=>(i?path('M0 '+(27+i*25)+'h'+w,'var(--line)',1):'')+r.split(/ {2,}/).map((value,j,fields)=>{
   if(fields.length===1 || !j)return word(9,45+i*25,value,14,ink,500,'start');
   return word(fields.length===2?w-9:j===1?w*.43:w-9,45+i*25,value,14,ink,500,j===fields.length-1?'end':'middle');
  }).join('')).join(''));
 const tag=(x,y,label,c)=>group(x,y,path('M0 8L10 0H80V30H10L0 21Z',navy,1.5,c)+dot(11,15,3,navy)+word(47,20,label,15,navy));
 function machine(x,y,game,c){
  return group(x,y,box(5,0,84,113,navy,9,line,1)+box(12,6,70,20,c,4)+word(47,21,game,14,navy)+
   box(14,32,66,40,'#29496d',4,sky,1)+dot(39,49,9,gold)+
   path('M20 66l18-12 12 8 13-17 11 21Z',c,1.5,c)+
   path('M6 78h82l5 14H1Z',navy,2,c)+path('M22 85v-9',navy,3)+dot(22,75,5,rose,navy)+dot(60,85,3,navy)+dot(71,85,3,navy)+box(35,98,24,7,'#6285a4',2)+box(40,100,13,2,navy,1));
 }
 function db(x,y,label){
  return group(x,y,path('M0 12V73C0 90 84 90 84 73V12Z',navy,2,sky)+
   '<ellipse cx="42" cy="12" rx="42" ry="12" fill="'+mint+'" stroke="'+navy+'" stroke-width="2"/>'+
   path('M0 31C0 48 84 48 84 31M0 51C0 68 84 68 84 51',navy,1.5)+
   [29,49,69].map(cy=>dot(12,cy,3,navy)).join('')+word(42,108,label));
 }
 function page(x,y,label,c){
  return group(x,y,path('M0 0H48L68 20V84H0Z',navy,2,c)+path('M48 0V20H68M12 32h44m-44 11h28m-28 11h37',navy,2)+word(34,74,label,15,navy));
 }
 const diagrams={};
 function add(key,description,draw){diagrams[key]={description,draw}}
 add('cabinet','The Orbit machine has a game ID, title and current price.',()=>
  machine(22,21,'Orbit',sky)+path('M118 78h19V32h16M137 78h16M137 78v46h16',sea,2)+
  [[19,'ID','10'],[65,'Title','Orbit'],[111,'Price','£1.50']].map(([y,key,value])=>badge(158,y,66,key,sky)+word(239,y+19,value,16,ink,700,'start')).join(''));
 add('locker','The printed locker number and the ticket both show all three digits, 007.',()=>
  group(28,13,box(0,0,108,132,sky,8,navy,2.5)+box(8,8,92,116,'none',4,navy)+path('M35 18h38M35 24h38M35 30h38',navy,2.5)+
  box(21,42,66,32,navy)+word(54,65,'007',23,white)+box(78,83,10,27,navy,3)+dot(83,90,2,gold))+
  arrow(149,81,182)+group(199,28,path('M0 0H94V102l-9-6-9 6-9-6-10 6-10-6-10 6-10-6-9 6-9-6-9 6Z',navy,2,'#fff6dd')+
  word(47,25,'LOCKER',14,navy)+word(47,54,'007',25,navy)+Array.from({length:17},(_,i)=>box(13+i*4,67,i%3===0?3:1,16,navy,0)).join('')));
 add('purchase','Sam buys the same controller model on Monday and Friday. Look for what changes between the receipts.',()=>
  group(8,30,path('M8 50Q15 2 39 14Q58 23 78 14Q103 2 111 50Q124 100 86 70L77 60H42L31 71Q-4 95 8 50Z',navy,3,sky)+
   path('M26 39h19M35 30v18',navy,6)+dot(80,41,5,navy)+dot(92,32,5,navy)+dot(57,51,4,navy)+word(59,102,'Model J4'))+
  path('M133 80h13V41h18M146 80v39h18',sea,2.5)+
  [0,1].map(i=>group(166,8+i*78,box(0,0,144,65,paper,5,line)+word(72,20,i?'Friday':'Monday',14)+path('M10 28H134','var(--line)')+word(72,49,'Sam    •    J4',15,ink,500))).join(''));
 add('names','Two customers have the name Sam. Only their customer numbers distinguish their records.',()=>
  [11,12].map((id,i)=>group(10+i*158,17,card(0,0,144,116,10,29,mint)+word(72,20,'Customer',14,navy)+avatar(31,58,mint)+word(89,64,'Sam',19)+badge(13,82,118,'ID  '+id,mint))).join(''));
 add('phone','One handset with serial number HF07 returns with a different fault in June.',()=>
  group(17,10,box(0,0,87,136,navy,13,line,1)+box(7,9,73,109,sky,7)+box(29,5,29,7,navy,4)+
  path('M7 32l25 16-6 18 18-5 20 15M32 48l23-23M25 67l-18 9',navy,1.8)+dot(43,127,4,sky)+word(43,105,'HF07',16,navy))+
  path('M112 81h16V40h17M128 81v38h17',sea,2.4)+
  group(152,14,badge(0,0,155,'May',gold)+word(77,48,'Cracked screen'))+
  group(152,88,badge(0,0,155,'June',gold)+word(77,48,'Charging port')));
 add('relation','Each field in a table has a name and a type. A foreign key points to a matching primary key.',()=>
  grid(4,15,130,'players',mint,['PK   id','alias','credits'])+
  grid(185,30,135,'scores',gold,['PK   id','FK   player_id','FK   game_id','points'])+
  path('M133 55h26v40h26',sea,2.4)+dot(133,55,3.5,sea)+dot(185,95,3.5,sea)+word(147,46,'1')+word(171,115,'0..*',13));
 add('references','A play needs an existing player and game. Both ID values go into one score record.',()=>
  badge(4,16,118,'players.id',mint)+badge(4,115,118,'games.id',sky)+
  path('M122 30h24v50h34M122 128h24V105h34',sea,2.5)+dot(181,80,4,sea)+dot(181,105,4,sea)+grid(184,15,133,'scores',gold,['id','player_id','game_id','points']));
 add('credits','A balance can be any whole number from 0 to 20, including both ends.',()=>
  [0,1,2,3,4].map(i=>coin(108+27*i,28)).join('')+
  word(162,63,'Allowed balance')+path('M13 97H311',line,2)+
  path('M59 97H265',sea,8)+[59,162,265].map((x,i)=>dot(x,97,7,mint,navy)+word(x,126,[0,10,20][i])).join('')+
  [18,306].map((x,i)=>dot(x,97,12,rose)+cross(x-5,92)+word(x,126,i?'21':'−1')).join('')+word(162,151,'Whole credits',13,line));
 add('pipCard','Pip’s member card identifies player 2. The Drift machine needs to check the balance before starting a race.',()=>
  box(5,32,142,92,mint,12)+word(76,55,'NEON ARCADE',14,navy)+
  avatar(34,84,white)+word(95,85,'Pip',20,navy)+word(95,107,'ID 2',14,navy)+
  arrow(158,78,201)+machine(219,12,'Drift',sky)+word(266,151,'8 credits',16));
 add('balance','Two arcade machines read the same player balance from one database.',()=>
  machine(1,14,'Orbit',sky)+machine(229,14,'Drift',sky)+
  path('M99 68H120M204 68H225',sea,3)+db(120,24,'')+badge(100,123,124,'Nova · 3 left',mint));
 add('gamePrice','The machine is called Orbit. Its price tag reads £1.50.',()=>
  machine(26,22,'Orbit',sky)+path('M120 64Q151 22 183 73',sea,2)+tag(170,56,'£1.50',gold)+word(218,114,'Cost per play'));
 add('insert','In an INSERT, field names and values match by position. The first value belongs to id, the second to alias, and the third to credits.',()=>
  word(162,19,'Fields in the INSERT')+
  ['id','alias','credits'].map((t,i)=>group(8+i*105,31,badge(0,0,96,t,mint)+path('M48 31v19m-5-6 5 6 5-6',sea,2.4)+badge(0,55,96,['1',"'Nova'",'3'][i],mint))).join('')+word(162,143,'Values in the same order'));
 add('joined','Player 1 and game 20 are looked up by ID to display Nova and Drift alongside the score.',()=>
  word(162,21,'Stored IDs and score')+['1','20','70'].map((t,i)=>group(9+105*i,33,badge(0,0,95,t,[mint,sky,gold][i])+path('M47 32v19m-5-6 5 6 5-6',sea,2.2)+badge(0,57,95,['Nova','Drift','70'][i],[mint,sky,gold][i]))).join('')+word(162,143,'Names in the result'));
 add('files','Run the SQL instructions on a database to get a result. A saved SQL file and a database are different files.',()=>
  page(7,21,'.sql',lilac)+arrow(81,64,107)+db(115,21,'.db')+arrow(209,64,233)+
  card(241,22,78,82,5,22,sky)+path('M242 65h76m-76 19h76m-43-39v58','var(--line)')+
  path('M251 55h15m19 0h23m-57 19h14m20 0h15M251 94h12m22 0h23',line,3)+word(41,129,'Run SQL')+word(280,129,'Result'));
 add('project','A staff request and a few sample rows inform your design sketch. You choose which records to keep.',()=>
  group(9,17,box(0,0,115,55,sky,7)+path('M19 50v17l20-17','none',0,sky)+word(57,23,'Who has',14,navy)+word(57,41,'booked?',14,navy))+
  group(10,93,badge(0,0,114,'Sample CSV',mint)+path('M6 37h29m10 0h23m9 0h32M6 47h21m18 0h23m9 0h19',line,3))+
  path('M132 40h17v75h-17',sea,2)+arrow(149,78,173)+
  group(184,10,box(0,0,130,137,paper,6,line)+box(16,15,61,36,'none',2,sea)+box(56,78,60,36,'none',2,sea)+path('M16 25h61m-21 63h60M77 35h22v43',sea)+word(46,44,'?')+word(85,106,'?')+word(65,131,'Your sketch',13)));
 add('import','The file contains four rows. Player details and play details travel to different tables, linked by a player ID.',()=>
  page(9,34,'CSV',lilac)+path('M81 77h20V34h23M101 77v48h23',sea,2.5)+
  badge(127,10,182,'players',mint)+badge(127,98,182,'plays',gold)+
  word(218,56,'ID   ·   name')+word(218,145,'ID   ·   player ID   ·   points',13)+
  path('M155 61v16h53v16',sea,2)+dot(155,61,3,sea)+dot(208,93,3,sea));
 add('audience','Compare the names for three plays on Orbit and Drift after Nova plays again.',()=>
  word(163,17,'After Nova plays again')+
  [['Orbit','Nova','Echo','Pip'],['Drift','Pip','Nova','Nova']].map((row,i)=>group(1,28+63*i,badge(0,12,74,row[0],sky)+
   row.slice(1).map((name,k)=>group(115+80*k,0,avatar(0,16,name==='Nova'?mint:name==='Echo'?lilac:gold)+word(0,51,name))).join(''))).join(''));
 add('ratings','Three survey replies. One person skipped the rating. The other two chose five and three.',()=>
  [5,null,3].map((n,i)=>group(10,i*50+9,avatar(16,20,lilac)+path('M36 20h16',line,1.5)+
    (n?Array.from({length:5},(_,j)=>group(72+48*j,18,path('M0-16L5-5 17-5 8 3 11 15 0 9-11 15-8 3-17-5-5-5Z',j<n?navy:line,1.5,j<n?gold:paper))).join(''):
     box(57,0,218,39,paper,6,'var(--line)')+word(166,25,'Skipped · NULL',15,line)))).join(''));
 add('test','The expected result and actual result must agree. An expected rejection can pass the test.',()=>
  word(102,20,'Expected')+word(191,20,'Actual')+word(278,20,'Test')+
  [[20,'Save','Save','Pass'],[21,'Reject','Reject','Pass']].map(([n,e,a,t],i)=>group(0,35+60*i,
   dot(28,18,18,gold)+word(28,23,n,15,navy)+badge(62,4,80,e,sky)+badge(151,4,80,a,sky)+
   dot(251,18,12,mint)+tick(244,19)+word(287,23,t,15))).join(''));
 add('review','One tester completed the task. Four more people have not tried it yet. How much can we conclude?',()=>
  group(5,14,box(0,0,314,48,paper,6,'var(--line)')+path('M18 61V43l18 0Z',paper,2,paper)+word(157,30,'“I found the price.”',17))+
  [0,1,2,3,4].map(i=>group(34+64*i,97,avatar(0,0,i?sky:mint)+(i?word(0,44,'?',19,line):tick(-5,39,sea)))).join(''));
 add('submit','Check the database, SQL and write-up together in the submission folder.',()=>
  path('M17 131V17H113L130 33H302V131Z',navy,2,'#eab356')+
  page(42,18,'.db',sky)+page(125,18,'.sql',lilac)+page(208,18,'.docx',mint)+
  path('M17 150L4 104H318L303 150Z',navy,2,gold)+word(162,133,'Submission copy',17,navy));
 add('view','One saved price list reads current data from Games. It can show a new price when opened again.',()=>
  db(10,26,'games')+arrow(100,68,139)+grid(150,19,165,'price_list',sky,['Glitch      £0.75','Orbit       £1.50','Drift        £2.00'])+word(230,147,'Saved query'));
 add('filter','Look for names starting with N, then check their balances.',()=>
  grid(4,17,127,'players',mint,['Nova    3','Pip       8','Echo    5','Neo      0'])+
  arrow(138,78,166)+path('M177 33H310L266 88V125L223 141V88Z',navy,2,sky)+word(244,65,'N%',20,navy)+word(244,109,'?',17,navy));
 add('clean','The same game title with and without surrounding spaces. The markers stand for spaces.',()=>
  word(162,18,'One square per character')+[' Orbit ','Orbit'].map((v,i)=>group(i?58:16,29+i*49,
   [...v].map((ch,k)=>badge(k*42,0,39,ch===' '?'·':ch,ch===' '?gold:sky)).join(''))).join('')+word(162,140,'A dot marks a space',14,line));
 add('edit','Identify the record first, then check the change to its balance.',()=>
  grid(6,12,155,'players',mint,['Nova     3','Pip        8','Echo     5','Neo       0'])+
  tag(204,82,'ID ?',mint)+word(246,56,'Which row?'));
 add('delete','One play has a unique number. Select that record before removing it.',()=>
  grid(8,14,158,'scores',gold,['1    Nova    80','2    Pip       40','3    Nova    70'])+
  box(6,66,162,26,'none',4,sea,2.7)+path('M170 79h22',sea,2)+
  group(236,70,dot(0,0,36,paper,line)+path('M25 25l30 30',line,9)+word(0,6,'ID 2',18))+
  word(86,145,'One play'));
 add('prizes','The prize table has two fields. Adding a badge puts one record under the headings.',()=>
  badge(10,9,112,'CREATE',lilac)+grid(156,9,161,'id          label',gold,[])+
  arrow(126,23,149)+badge(10,86,112,'INSERT',mint)+arrow(126,100,149)+
  grid(156,86,161,'id          label',gold,['1     Badge'])+word(237,59,'No rows yet'));
 add('drop','Deleting one row leaves the table in place. Dropping the table removes the headings and every remaining row.',()=>
  word(78,23,'DELETE',16)+word(246,23,'DROP TABLE',16)+
  grid(5,37,146,'Trial prizes',gold,['1    Badge','2    Sticker'])+
  path('M12 77h132',sea,3)+box(173,37,146,77,'none',6,line)+
  path('M216 51l60 48m0-48-60 48',sea,3)+word(78,144,'One row gone')+word(246,144,'Table gone'));
 add('build','Write a table definition, check the empty structure, then add a row.',()=>
  page(3,23,'SQL',lilac)+arrow(79,64,106)+grid(115,16,202,'players',mint,['id      alias      credits','1       Nova     3'])+
  path('M130 107h169',sea,2)+word(216,134,'First record'));
 add('groups','Rows with the same game ID form a group. Each group can have its own total.',()=>
  [[10,[80,90,100]],[20,[40,70]],[30,[60]]].map(([id,points],i)=>group(3,i*49+17,
   badge(0,0,75,'ID '+id,sky)+points.map((n,k)=>badge(86+k*49,0,45,n,gold)).join('')+
   arrow(237,14,257)+word(289,20,'?',20))).join(''));
 const lab={tables:'balance',types:'cabinet',links:'relation',create:'prizes',drop:'drop',protect:'references',rules:'credits',insert:'insert',clean:'clean',import:'import',filter:'filter',join:'joined',groups:'groups',views:'view',audience:'audience',ratings:'ratings',update:'edit',delete:'delete'};
 function paint(host,key){
  const diagram=diagrams[key];
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 324 164');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',diagram.description);
  svg.setAttribute('stroke-linejoin','round');
  svg.setAttribute('stroke-linecap','round');
  svg.innerHTML=diagram.draw();
  host.replaceChildren(svg);
 }
 document.querySelectorAll('[data-picture]').forEach(el=>paint(el,el.dataset.picture));
 return {lesson:id=>paint(document.getElementById('lessonPicture'),lab[id])};
})();
