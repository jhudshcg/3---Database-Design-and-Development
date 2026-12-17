'use strict';
(()=>{
 const el=id=>document.getElementById(id);
 if(!location.hash)el('basics').open=true;
 // First contact with the same four players used in the lab.
 const starterPlayers={columns:['id','alias','credits'],values:[[1,'Nova',3],[2,'Pip',8],[3,'Echo',5],[4,'Neo',0]]};
 const lookup=draw(starterPlayers);
 lookup.createCaption().textContent='Table · players';
 el('lookupGrid').append(lookup);
 const lookupNote=el('lookupNote'),switchLookup=el('switchLookup');
 const pipTask=el('pipTask'),shortTask=el('shortTask');
 const raceTitle=document.querySelector('[data-race-title]');
 const initialTitle=raceTitle.textContent,initialHint=lookupNote.textContent;
 shortTask.querySelector('[data-select-label]').prepend(pipTask.querySelector('svg').cloneNode(true));
 // Show the first answer as context once the learner chooses the follow-up.
 switchLookup.onclick=()=>{
  const followUp=shortTask.hidden;
  pipTask.hidden=followUp;
  shortTask.hidden=!followUp;
  raceTitle.textContent=followUp?'Pip can afford a race':initialTitle;
  el('raceQuestion').hidden=followUp;
  el('raceAnswer').hidden=!followUp;
  for(const button of lookup.querySelectorAll('button')){
   button.classList.remove('balance-correct');
   button.setAttribute('aria-pressed','false');
  }
  for(const part of lookup.querySelectorAll('.sample-row,.sample-field'))part.classList.remove('sample-row','sample-field');
  lookupNote.classList.remove('balance-success');
  lookupNote.textContent=initialHint;
  switchLookup.textContent=followUp?'← Back to Pip':'Try another →';
  switchLookup.hidden=!followUp;
  const task=followUp?shortTask:pipTask;
  task.focus({preventScroll:true});
  task.scrollIntoView({block:'start'});
 };
 for(const row of lookup.tBodies[0].rows){
  const [id,name,credits]=starterPlayers.values[row.sectionRowIndex];
  for(const cell of row.cells){
   const button=node('button',cell.textContent);
   button.type='button';
   button.setAttribute('aria-label',name+', '+starterPlayers.columns[cell.cellIndex]+', '+cell.textContent);
   button.setAttribute('aria-pressed','false');
   button.onclick=()=>{
    const pipQuestion=!pipTask.hidden;
    const correct=cell.cellIndex===2&&(pipQuestion?id===2:credits===8-3);
    for(const other of lookup.querySelectorAll('button')){
     other.setAttribute('aria-pressed',String(other===button));
     other.classList.toggle('balance-correct',correct&&other===button);
    }
    lookupNote.classList.toggle('balance-success',correct);
    for(const other of lookup.rows){
     other.classList.toggle('sample-row',other===row);
     for(const item of other.cells)item.classList.toggle('sample-field',item.cellIndex===cell.cellIndex);
    }
    if(correct){
     switchLookup.hidden=false;
     lookupNote.textContent=pipQuestion
      ?'Correct! Pip has 8 credits, exactly enough for one race. The machine uses the ID on Pip’s card (2) to find the row, then reads the credits field.'
      :'Correct! Echo has 5 credits. Another 3 would bring the balance up to 8.';
    }else{
     const picked=['ID number','screen name','balance'][cell.cellIndex];
     lookupNote.textContent='That’s '+name+'’s '+picked+'. '+(pipQuestion
      ?'Select Pip’s balance in the credits column.'
      :'Look in the credits column for a balance 3 short of 8.');
    }
   };
   cell.replaceChildren(button);
  }
 }
 // Each run rebuilds this isolated demonstration up to the chosen step.
 const starterRows=starterPlayers.values.map(([id,name,n])=>"  ("+id+", '"+name+"', "+n+")");
 const miniSeed=`CREATE TABLE players (
  id INTEGER PRIMARY KEY,
  alias TEXT UNIQUE,
  credits INTEGER
);

INSERT INTO players (id, alias, credits)
VALUES
${starterRows.join(',\n')};`;
 const removeKite=el('resetQuery').textContent;
 const readPlayers='SELECT * FROM players ORDER BY id;';
 const miniSteps=[
  {
   button:'Add Kite →',prompt:'Kite starts with no credits. How many rows will there be after you add the account?',
   meaning:'This SQL adds Kite to the table above with 0 credits.',
   sql:"INSERT INTO players (alias, credits)\nVALUES ('Kite', 0);",
   finding:'Create · INSERT adds a row for Kite. There are now five players.'
  },
  {
   button:'Find Kite →',prompt:'Staff check Kite’s card before the top-up. What balance should they see?',
   meaning:'This SQL looks up Kite’s balance. SELECT picks the field, FROM names the table and WHERE finds Kite’s row.',
   sql:"SELECT credits FROM players\nWHERE alias = 'Kite';",
   finding:'Read · SELECT checks the balance without changing it.'
  },
  {
   button:'Add 4 credits →',prompt:'Kite tops up by 4 credits. Which value should change?',
   meaning:'This SQL adds 4 to the balance in Kite’s row only.',
   sql:"UPDATE players SET credits = credits + 4\nWHERE alias = 'Kite';",
   finding:'Update · UPDATE changes Kite’s balance from 0 to 4. There are still five players.'
  },
  {
   button:'Remove Kite →',prompt:'The test is over. Which rows should stay when staff remove the test account?',
   meaning:'This SQL removes Kite’s record from the table above.',
   sql:removeKite,
   finding:'Delete · DELETE removes only the test account. All four original players remain.'
  }
 ];
 let miniIndex=0;
 const action=el('firstAction'),restart=el('firstReset'),countBox=el('count-rows');
 const miniSQL=n=>miniSteps.slice(0,n).map(step=>step.sql).join('\n');
 // Count the same rows as the demonstration, including any changes made so far.
 const countPlayers=createRunner(miniSeed);
 async function updateCount(){
  if(!countBox.open)return;
  const step=miniIndex;
  el('countResult').textContent='Counting…';
  const result=await countPlayers(miniSQL(step)+'\n'+el('countQuery').textContent);
  if(step!==miniIndex)return;
  el('countResult').textContent=result.error?'Could not count rows.':'Result → '+result.output.at(-1).values[0][0];
 }
 countBox.ontoggle=updateCount;
 function miniRender(data){
  const table=draw(data,data.values.length===5?'r4':'');
  table.createCaption().textContent='players · '+data.values.length+' records';
  el('firstGrid').replaceChildren(table);
  const step=miniSteps[miniIndex];
  action.textContent=step?step.button:'Try again ↺';
  restart.hidden=!step;
  el('firstSQL').hidden=!step;
  el('firstSQL').open=!!step;
  el('resetSQL').hidden=!step;
  el('firstMeaning').textContent=step?step.meaning:'';
  el('firstQuery').textContent=step?step.sql:'';
  el('firstPrompt').textContent=step?step.prompt:'Which two actions changed the number of records?';
  updateCount();
 }
 async function runMiniStep(reset){
  action.disabled=restart.disabled=true;
  try{
   // Replay the current state before running the same DELETE shown under Reset.
   const statements=reset?miniSQL(miniIndex)+'\n'+removeKite:miniSQL(miniIndex+1);
   const result=await createRunner(miniSeed)(statements+'\n'+readPlayers);
   if(result.error)throw new Error(result.error);
   if(reset){
    miniIndex=0;
    el('firstLog').replaceChildren();
    miniRender(result.output.at(-1));
    return;
   }
   const balance=miniIndex===1?' Kite has '+result.output[0].values[0][0]+' credits.':'';
   el('firstLog').append(node('li',miniSteps[miniIndex].finding+balance));
   miniIndex++;
   miniRender(result.output.at(-1));
  }catch(e){el('firstPrompt').textContent='SQLite could not start. Extract the whole folder and open this page in Chrome or Edge.'}
  finally{action.disabled=restart.disabled=false}
 }
 restart.onclick=()=>runMiniStep(true);
 action.onclick=()=>runMiniStep(miniIndex===miniSteps.length);
 miniRender(starterPlayers);

 // Let students retry the entity question before seeing the fields again.
 for(const reveal of document.querySelectorAll('[data-entity-reveal]')){
  reveal.addEventListener('toggle',()=>{
   if(!reveal.open&&!document.body.dataset.printing){
    for(const answer of reveal.querySelectorAll('details'))answer.open=false;
   }
  });
 }
 // Keep feedback attached to the trial that produced it.
 function record(list,text,key){
  const log=el(list);
  if(key && Array.from(log.children).some(item=>item.dataset.key===key))return;
  const item=node('li',text);
  if(key)item.dataset.key=key;
  log.append(item);
 }
 el('compareCode').onclick=async function(){
  this.disabled=true;
  const r=await createRunner('')("CREATE TABLE lockers(number INTEGER, code TEXT); INSERT INTO lockers VALUES ('007','007'); SELECT number AS 'INTEGER', code AS 'TEXT' FROM lockers;");
  if(r.error){el('codeResult').textContent=r.error;this.disabled=false;return}
  el('codeResult').replaceChildren(draw(r.output[0]),node('p','Both fields received 007. INTEGER stored 7. TEXT kept every digit of the code.'));
  this.hidden=true;
 };
 el('sortDates').onclick=()=>{
  const body=el('dates').tBodies[0];
  for(const i of [0,1]){
   const sorted=Array.from(body.rows,r=>r.cells[i].textContent).sort();
   sorted.forEach((date,j)=>body.rows[j].cells[i].textContent=date);
  }
  body.rows[0].cells[0].className='bad-value';
  body.rows[0].cells[1].className='good-value';
  el('sortDates').hidden=true;
  el('dateResult').hidden=false;
 };
 const typeTable=el('typeExample');
 for(const button of el('typeTrace').querySelectorAll('button')){
  button.onclick=()=>{
   const mode=button.getAttribute('aria-pressed')==='true'?'':button.dataset.mark;
   for(const other of el('typeTrace').querySelectorAll('button'))other.setAttribute('aria-pressed',String(other.dataset.mark===mode));
   for(const row of typeTable.rows)for(const cell of row.cells){
    cell.classList.toggle('found',mode==='row'?row.rowIndex===1:mode==='field'&&cell.cellIndex===2);
   }
   el('typeTraceNote').textContent=mode==='row'?'One record is a row. Game 10 is called Orbit and costs £1.50 per play.':mode==='field'?'One field is a column. The price column holds today’s price for each game.':'Look across a row or down a column. What does each tell you?';
  };
 }
 const questions=[
  ['A locker code printed as 004. Which type keeps both zeroes?', 'TEXT','The zeroes are part of the code. A number field could store just 4.'],
  ['A count of plays. Which type fits whole numbers?', 'INTEGER','A count goes up by whole plays.'],
  ['A race time of 12.45 seconds. Which number type keeps the fraction?', 'REAL','REAL can hold part of a second.']
 ];
 let q=0;
 function ask(){
  el('typeQuestion').textContent=questions[q][0];
  el('typeFeedback').textContent='';
  el('typeNext').hidden=true;
 }
 ask();
 for(const b of el('typeChoices').children)b.onclick=()=>{
  const ok=b.textContent===questions[q][1];
  el('typeFeedback').textContent=(ok?'Correct. ':'Try again. ')+questions[q][2];
  if(ok)record('typeRecord', ['004 → TEXT keeps the zeroes.','Play count → INTEGER for whole numbers.','12.45 seconds → REAL keeps the fraction.'][q],String(q));
  el('typeNext').hidden=!ok;
  el('typeNext').textContent=q===questions.length-1?'Try all three again':'Next question →';
 };
 el('typeNext').onclick=()=>{q=(q+1)%questions.length;ask();el('typeChoices').firstElementChild.focus()};
 // A member's balance changes at the reader. The finished play adds a score.
 const tap=el('tap');
 function displayPlay(phase){
  clearTimeout(finishTimer);
  el('playCard').removeAttribute('aria-disabled');
  tap.dataset.phase=phase;
  tap.querySelectorAll('[data-play-step]').forEach((part,i)=>part.hidden=i!==phase);
  el('naLabel').textContent=['BALANCE','BALANCE','SCORE SAVED'][phase];
  el('naValue').textContent=['11 credits','3 credits','70 points'][phase];
  el('naPrice').textContent=['£2 = 8 credits','8 credits used','3 credits left'][phase];
  el('playCard').textContent=['Tap Nova’s card','Finish the race','Replay demo'][phase];
  el('restartCard').hidden=phase!==1;
  el('cardStep').textContent=(phase+1)+' of 3';
 }
 let finishTimer;
 el('playCard').onclick=()=>{
  if(tap.dataset.phase==='celebrate')return;
  if(tap.dataset.phase==='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   tap.dataset.phase='celebrate';
   el('playCard').setAttribute('aria-disabled','true');
   finishTimer=setTimeout(()=>displayPlay(2),1000);
  }else displayPlay((Number(tap.dataset.phase)+1)%3);
 };
 el('restartCard').onclick=()=>{displayPlay(0);el('playCard').focus({preventScroll:true})};
 // Build the linked version from the same three plays, before any edits.
 const rows=Array.from(el('flat').tBodies[0].rows);
 const accounts=Array.from(el('accounts').tBodies[0].rows);
 const games=Array.from(el('gamePrices').tBodies[0].rows);
 function appendRow(body,values){
  const row=el(body).insertRow();
  for(const value of values)row.insertCell().textContent=value;
  return row;
 }
 const plays=rows.map((row,index)=>{
  const [name,,title,,points]=Array.from(row.cells,c=>c.textContent);
  const player=accounts.find(r=>r.cells[1].textContent===name);
  const game=games.find(r=>r.cells[1].textContent===title);
  const play=appendRow('threeTables',[index+1,player.cells[0].textContent,game.cells[0].textContent,points]);
  const result=appendRow('joinedPlays',[name,player.cells[2].textContent,title,game.cells[2].textContent,points]);
  return {player,game,play,result};
 });
 const stages=Array.from(el('flatDemo').querySelectorAll('[data-flat-step]'));
 const findings=el('findings').querySelectorAll('li');
 const nextLabels=['Save Nova’s race','Find Drift’s prices','Update the latest row','Clear Pip’s race history'];
 const captions=['After the card payment','Nova’s race saved','Two copies of Drift’s price','Only the latest price has changed','Pip’s race history cleared'];
 let stage=0,seen=0;
 function showStage(n){
  stage=n;
  // Back replays the table changes without taking away earlier discoveries.
  seen=Math.max(seen,n);
  el('findings').hidden=!seen;
  findings.forEach((item,i)=>item.hidden=i>=seen);
  el('flatDemo').dataset.view=n;
  el('flat').caption.textContent='One row per play · '+captions[n];
  stages.forEach((panel,i)=>panel.hidden=i!==n);
  el('driftScore').hidden=n===0;
  el('pipScore').hidden=n===4;
  for(const row of rows){
   for(const cell of row.cells)cell.classList.remove('copied-player','copied-game','changed','missed');
   if(n===1){
    if(row.cells[0].textContent==='Nova')for(const i of [0,1])row.cells[i].classList.add('copied-player');
    if(row.cells[2].textContent==='Drift')for(const i of [2,3])row.cells[i].classList.add('copied-game');
   }
   if(row.cells[2].textContent==='Drift'){
    const updated=n>=3&&row===el('driftScore');
    row.cells[3].textContent=updated?'£2.25':'£2.00';
    if(n===2)row.cells[3].classList.add('copied-game');
    if(n===3)row.cells[3].classList.add(updated?'changed':'missed');
   }
  }
  el('flatBack').hidden=n===0;
  el('resetPrice').hidden=!seen;
  el('flatNext').hidden=n===4;
  if(n<4)el('flatNext').textContent=nextLabels[n]+' →';
 }
 el('flatNext').onclick=()=>{
  showStage(stage+1);
  if(stage===4)el('flatBack').focus({preventScroll:true});
 };
 el('flatBack').onclick=()=>{
  showStage(stage-1);
  if(!stage)el('flatNext').focus({preventScroll:true});
 };
 el('resetPrice').onclick=()=>{seen=0;showStage(0);el('flatNext').focus({preventScroll:true})};
 const pip=plays.find(p=>p.player===el('pipAccount'));
 function tracePip(on){
  el('tracePip').setAttribute('aria-pressed',String(on));
  el('tracePip').disabled=pip.play.hidden;
  for(const cell of [pip.player.cells[0],pip.play.cells[1]])cell.classList.toggle('mint',on);
  for(const cell of [pip.game.cells[0],pip.play.cells[2]])cell.classList.toggle('blue',on);
  pip.play.cells[3].classList.toggle('gold',on);
  el('linkResult').textContent=pip.play.hidden?'Pip’s account is still here. Restore Pip’s race history to trace the IDs again.':
   on?'Player 2 is Pip. Game 20 is Drift. The row with both IDs shows 40 points.':
   'Find player 2 and game 20 in Plays. Which score connects them?';
 }
 el('tracePip').onclick=()=>tracePip(el('tracePip').getAttribute('aria-pressed')!=='true');
 el('removePlay').onclick=()=>{
  const removed=!pip.play.hidden;
  pip.play.hidden=pip.result.hidden=removed;
  tracePip(false);
  pip.player.cells[2].classList.toggle('changed',removed);
  el('removePlay').setAttribute('aria-pressed',String(removed));
  el('removePlay').textContent=removed?'Restore Pip’s race history':'Clear Pip’s race history';
  el('pipResult').hidden=!removed;
 };
 el('onePrice').onclick=()=>{
  const raised=el('onePrice').getAttribute('aria-pressed')!=='true';
  const price=el('storedPrice');
  price.textContent=raised?'£2.25':'£2.00';
  price.classList.toggle('changed',raised);
  for(const {game,result} of plays)if(game===price.parentElement){
   const cell=result.cells[3];
   cell.style.setProperty('--delay',result.sectionRowIndex*.12+'s');
   cell.textContent=price.textContent;
   cell.classList.toggle('found',raised);
  }
  el('onePrice').setAttribute('aria-pressed',String(raised));
  el('oneResult').hidden=!raised;
  el('onePrice').textContent=raised?'Reset price':'Change Drift to £2.25';
 };
 // The same customer number identifies a customer and links their sales.
 const customers=el('key-customers').querySelectorAll('tbody button');
 const sales=el('key-sales').querySelectorAll('tbody tr');
 for(const button of customers)button.onclick=()=>{
  const number=button.textContent;
  for(const item of customers){
   item.setAttribute('aria-pressed',String(item===button));
   item.closest('tr').classList.toggle('found',item===button);
  }
  const matches=[];
  for(const row of sales){
   const match=row.cells[1].textContent===number;
   row.classList.toggle('found',match);
   if(match)matches.push(row.cells[0].textContent);
  }
  const result=matches.length===0?'No sales yet. The customer record can exist before the first sale.':
   matches.length===1?'One sale matches, sale '+matches[0]+'.':
   'Sales '+matches.join(' and ')+' both belong to this customer. The customer ID repeats in Sales. Each sale ID is unique.';
  el('key-result').textContent='Customer '+number+' · '+result;
 };
 // The SQL runner rebuilds this small practice database on every attempt.
 const checkSale=createRunner(`PRAGMA foreign_keys = ON;
  CREATE TABLE Customers (customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL);
  CREATE TABLE Sales (sale_id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES Customers(customer_id));
  INSERT INTO Customers VALUES (11,'Sam'), (12,'Sam'), (13,'Jo');
  INSERT INTO Sales VALUES (501,11), (502,12), (503,11);`);
 const choice=el('key-case'),outcome=el('key-outcome'),run=el('key-run');
 function showInsert(){
  const [sale,customer]=choice.value.split(',');
  el('key-sql').textContent='INSERT INTO Sales (sale_id, customer_id)\nVALUES ('+sale+', '+customer+');';
  outcome.textContent='';
 }
 choice.onchange=showInsert;
 showInsert();
 run.onclick=async()=>{
  run.disabled=choice.disabled=true;
  outcome.textContent='Checking the sale…';
  const {error}=await checkSale(el('key-sql').textContent);
  if(!error)outcome.textContent='Saved. Sale 504 has a new ID. Customer 11 already exists and can make another purchase.';
  else if(error.includes('FOREIGN KEY'))outcome.textContent='Rejected. Customer 99 is missing from Customers. Try the same sale with customer 11.';
  else if(error.includes('UNIQUE'))outcome.textContent='Rejected. Sale 501 already exists. The primary key must be unique, even when the same person buys again.';
  else outcome.textContent=error;
  record('key-history','Sale '+choice.selectedOptions[0].textContent.replace(/^Sale /,'')+' · '+outcome.textContent,choice.value);
  outcome.textContent='See the results below.';
  run.disabled=choice.disabled=false;
 };
 // Keep the labels in these introductory diagrams the same as the field lists.
 const field=ERD.field;
 const primary=name=>field(name,'INTEGER','PK');
 const reference=(name,table)=>field(name,'INTEGER','FK',table);
 const shop={tables:[
  {name:'Customers',side:0,fields:[primary('Customer ID'),field('Name','TEXT')]},
  {name:'Products',side:0,fields:[primary('Product ID'),field('Product name','TEXT'),field('Current price','REAL')]},
  {name:'Sales',side:1,fields:[primary('Sale ID'),reference('Customer ID','Customers'),reference('Product ID','Products'),field('Date','TEXT'),field('Price paid','REAL')]}
 ]};
 const repairs={tables:[
  {name:'Phones',side:0,fields:[primary('Phone ID'),field('Serial number','TEXT'),field('Model','TEXT')]},
  {name:'Repairs',side:1,fields:[primary('Repair ID'),reference('Phone ID','Phones'),field('Date','TEXT'),field('Fault','TEXT')]}
 ]};
 el('shop-drawing').append(ERD.draw(shop,['mint','blue','gold']));
 el('repair-drawing').append(ERD.draw(repairs,['blue','gold']));
 el('worked').append(ERD.draw(ERD.arcade,['mint','blue','gold']));
 const attempts=el('attempts'),initial=attempts.cloneNode(true);
 el('addAttempt').onclick=()=>{
  const first=el('matchNotes').children.length===1;
  if(first)attempts.replaceChildren();
  const row=appendRow('attempts',first?[4,3,10,90]:[5,3,10,75]);
  row.cells[1].className='found';
  record('matchNotes',first?'One match. Player 3 now has a score. This play belongs to exactly one player.':'Two matches. The player ID repeats. Each attempt has its own ID, so we can add more plays.');
  el('addAttempt').textContent='Add a second play →';
  el('clearAttempts').hidden=false;
  el('addAttempt').hidden=!first;
  if(!first)el('clearAttempts').focus({preventScroll:true});
 };
 el('clearAttempts').onclick=()=>{
  attempts.replaceChildren(...initial.cloneNode(true).children);
  while(el('matchNotes').children.length>1)el('matchNotes').lastElementChild.remove();
  el('addAttempt').hidden=false;
  el('addAttempt').textContent='Add Echo’s first play →';
  el('clearAttempts').hidden=true;
  el('addAttempt').focus({preventScroll:true});
 };
 el('trialForm').onsubmit=e=>{
  e.preventDefault();
  const name=el('trialName').value.trim(),value=el('trialBalance').value;
  const result=name.length<2||name.length>12?'Use a screen name of 2–12 characters.':
   value===''||!Number.isInteger(Number(value))||Number(value)<0||Number(value)>20?
    'Rejected. Enter a whole number from 0 to 20.':'Saved in this trial. Both inputs fit the rules.';
  record('trialNotes',(name||'No name')+' · '+(value||'no value')+' credits — '+result);
 };
 el('trialForm').onreset=()=>el('trialNotes').replaceChildren();
 let step=0;
 el('trace').onclick=()=>{
  step=(step+1)%3;
  [el('nova'),el('play').cells[1]].forEach(x=>x.classList.toggle('found',step>0));
  [el('drift'),el('play').cells[2]].forEach(x=>x.classList.toggle('found',step===2));
  el('trace').textContent=['Follow player_id','Follow game_id','Reset trace'][step];
  el('traceResult').textContent=['','Player 1 is Nova. Now look up game 20.','Game 20 is Drift. Nova scored 70 on Drift.'][step];
 };
})();
