'use strict';
const ui=Object.fromEntries([...document.querySelectorAll('[id]')].map(el=>[el.id,el]));
let index=0, frame=0, timer,frames=[];
let sql,loadToken=0;
function stop(){
 clearInterval(timer);timer=null;ui.play.textContent='Play demo';
}
function renderTable(box,data,label,highlight,source=false){
 const wrapper=node('div'),table=draw(data,highlight);
 wrapper.className='scroll';
 table.createCaption().textContent=label;
 if(!data.values.length){
  const cell=table.tBodies[0].insertRow().insertCell();
  cell.colSpan=data.columns.length;cell.textContent='No matching records';
 }
 const id=lessons[index].id;
 if(id==='links' && frame===3){
  for(const row of table.tBodies[0].rows)row.cells[0].classList.add('matched');
 }
 if(id==='links' && frame>0 && frame<3){
  const column=data.columns.indexOf(source?'id':'player_id');
  if(column>=0)for(const row of table.tBodies[0].rows)if(row.cells[column].textContent==='1')row.cells[column].className='matched';
 }
 const gameColumn=data.columns.indexOf('game_id');
 for(const row of table.tBodies[0].rows){
  if(id==='groups' && gameColumn>=0){
   const cell=row.cells[gameColumn];
   cell.className='game-'+cell.textContent;
  }
  if(id==='join' && frame>=2){
   const field=source?data.columns.indexOf('player_id'):data.columns.indexOf('alias');
   if(field>=0 && row.cells[field].textContent===(source?'1':'Nova'))row.cells[field].classList.add('matched');
  }
  if(id==='audience' && frame>=1){
   const game=data.columns.indexOf('Game');
   if(game>=0 && row.cells[game].textContent==='Drift')row.cells[game].classList.add('matched');
   const pid=data.columns.indexOf('player_id');
   if(pid>=0&&row.cells[pid].textContent==='1'&&(game>=0?row.cells[game].textContent==='Drift':row.cells[gameColumn].textContent==='20'))row.cells[pid].classList.add('matched');
  }
  if(id==='import' && data.values.length && frame>0){
   const player=data.columns.indexOf('player_id');
   if(player>=0 && row.cells[player].textContent==='7')row.cells[player].classList.add('matched');
   const alias=data.columns.indexOf('alias');
   if(alias>=0&&row.cells[alias].textContent==='Jet')row.cells[alias].classList.add('matched');
  }
 }
 wrapper.append(table);box.replaceChildren(wrapper);
}
function highlightSQL(query,words){
 ui.frameSQL.replaceChildren();
 const pattern=new RegExp('\\b('+words.join('|')+')\\b','gi');
 let offset=0;
 for(const match of query.matchAll(pattern)){
  ui.frameSQL.append(query.slice(offset,match.index),node('mark',match[0]));
  offset=match.index+match[0].length;
 }
 ui.frameSQL.append(query.slice(offset));
}
function show(i){
 const lesson=lessons[index],steps=lesson.frames;frame=i;
 const [query,caption,highlight,prediction]=steps[i];
 const [,takeaway,...keywords]=coaching[lesson.id];
 let ref=0,sourceLabel='Starting data';
 if(lesson.id==='drop'&&i===3){ref=2;sourceLabel='Tables before DROP'}
 if(lesson.id==='create'&&i>=2){ref=1;sourceLabel='Prize fields'}
 if(lesson.id==='join'&&i>=2){ref=1;sourceLabel='Scores to match'}
 if(lesson.id==='views'&&i===2){ref=1;sourceLabel='Same view · Before price change'}
 if(lesson.id==='links'&&i===3){ref=2;sourceLabel='Nova’s game IDs'}
 if(lesson.id==='groups'&&i===2){ref=1;sourceLabel='Sorted plays'}
 const walk=lesson.walk;
 if(walk&&i>0){
  ref=walk[i][1];
  sourceLabel=walk[ref][0];
 }
 ui.matchTrail.hidden=lesson.id!=='join'||i<2;
 const showSource=!(lesson.id==='drop'&&i===2)&&i>0 && steps[ref][0]!==query;
 ui.original.hidden=!showSource;
 if(showSource)renderTable(ui.original,frames[ref],sourceLabel,'',true);
 renderTable(ui.scene,frames[i],walk?walk[i][0]:i?'Step '+(i+1)+' · Result':'Starting data',lesson.id==='import'&&i>0&&i!==5?'':highlight);
 ui.caption.textContent=caption;
 highlightSQL(query,walk?walk[i].slice(2):keywords);
 ui.demoSQL.open=!prediction && !ui.demoSQL.dataset.collapsed;
 ui.demoSQL.querySelector('summary').textContent=prediction||'SQL for this step';
 ui.frame.textContent=(i+1)+' of '+steps.length;
 ui.rewind.disabled=i===0;
 ui.advance.textContent=i===steps.length-1?'Replay steps ↺':walk?walk[i+1][0]+' →':'Next step →';
 // Keep prior observations when a student goes back to check a result.
 while(ui.discoveries.children.length<=i){
  const step=ui.discoveries.children.length;
  ui.discoveries.append(node('li',findings[lesson.id][step]));
 }
 ui.notesTitle.hidden=ui.discoveries.hidden=i===0&&ui.discoveries.children.length===1;
 if(i===steps.length-1){
  stop();
  ui.principle.textContent=takeaway;ui.principle.hidden=false;
 }
}
ui.demoSQL.querySelector('summary').onclick=()=>{
 stop();
 if(!lessons[index].frames[frame][3]){
  if(ui.demoSQL.open)ui.demoSQL.dataset.collapsed='yes';
  else delete ui.demoSQL.dataset.collapsed;
 }
};
ui.rewind.onclick=()=>{stop();if(frame)show(frame-1)};
ui.advance.onclick=()=>{stop();show((frame+1)%frames.length)};
ui.play.onclick=()=>{
 if(timer){stop();ui.play.textContent='Resume';return}
 if(frame===frames.length-1)show(0);
 ui.play.textContent='Pause';
 timer=setInterval(()=>show(frame+1),7200);
};
function reset(){
 stop();ui.code.value=lessons[index].starter;
 ui.code.rows=Math.max(4,Math.min(14,ui.code.value.split('\n').length+1));
 ui.status.textContent='';ui.status.className='';ui.result.replaceChildren();
 ui.hint.open=false;ui.demoSQL.open=true;delete ui.demoSQL.dataset.collapsed;
 if(frames.length)show(0);
}
function navigate(i){
 if(i>=0&&i<lessons.length)location.hash=lessons[i].id;
}
lessons.forEach((l,i)=>ui.lesson.append(new Option((i+1)+' · '+l.title,i)));
ui.lesson.onchange=()=>navigate(+ui.lesson.value);
ui.prev.onclick=()=>navigate(index-1);
ui.next.onclick=()=>navigate(index+1);
ui.continue.onclick=()=>index<lessons.length-1?navigate(index+1):location.assign('assignment.html#test');
// A link back to a short exercise on the downloaded database.
// Import and ratings use their own data. The browser never opens the local file.
const desktopTasks={
 tables:'assignment.html#arcade-practice',types:'design.html#sql-types',links:'design.html#sql-keys',
 create:'build.html#sql-create',drop:'build.html#sql-create',protect:'build.html#sql-links',
 rules:'design.html#sql-rules',insert:'build.html#sql-records',clean:'assignment.html#sql-clean',
 filter:'assignment.html#sql-filter',join:'build.html#sql-join',groups:'assignment.html#sql-groups',
 views:'assignment.html#sql-views',audience:'assignment.html#sql-groups',
 update:'assignment.html#sql-test',delete:'assignment.html#sql-test'
};
async function loadLesson(){
 const n=lessons.findIndex(l=>l.id===location.hash.slice(1));
 index=n<0?0:n;const l=lessons[index];
 const ticket=++loadToken;
 sql=createRunner(l.setup||seed);
 frame=0;frames=[];reset();
 ui.matchTrail.hidden=ui.original.hidden=ui.principle.hidden=ui.notesTitle.hidden=ui.rewind.disabled=true;
 ui.discoveries.replaceChildren();ui.attemptLog.replaceChildren();
 ui.importHelp.hidden=l.id!=='import';
 ui.importHelp.open=false;
 ui.desktopPractice.hidden=!desktopTasks[l.id];
 ui.desktopPractice.firstElementChild.hidden=l.id==='tables';
 ui.desktopTask.href=desktopTasks[l.id]||'assignment.html#arcade-practice';
 lessonFigures.lesson(l.id);
 ui.question.textContent=coaching[l.id][0];ui.lesson.value=index;ui.prev.disabled=!index;ui.next.disabled=index===lessons.length-1;
 ui.continue.textContent=ui.next.disabled?'Back to testing →':'Next lesson →';
 ui.step.textContent='Lesson '+(index+1)+' of '+lessons.length+'  /  '+l.stage;
 ui.goal.textContent=l.title;
 const terms={tables:'SQL',links:'primary key (PK)',types:'NULL',create:'schema',drop:'DROP TABLE',protect:'REFERENCES',rules:'CHECK',insert:'CRUD',clean:'DISTINCT',filter:'WHERE',join:'JOIN',groups:'GROUP BY',views:'view',audience:'COUNT(DISTINCT player_id)',ratings:'AVG',update:'UPDATE',delete:'DELETE'};
 const term=terms[l.id],pos=term?l.info.indexOf(term):-1;
 if(term&&pos>=0)ui.explain.replaceChildren(l.info.slice(0,pos),node('dfn',term),l.info.slice(pos+term.length));
 else ui.explain.textContent=l.info;
 ui.challenge.textContent=l.challenge;
 ui.clue.textContent=l.hint;ui.back.href='assignment.html#'+(l.id==='import'?'import-files':l.stage);ui.back.textContent=l.id==='import'?'Back to the CSV task →':'Project guide · '+l.stage;
 ui.play.disabled=ui.advance.disabled=ui.run.disabled=ui.reset.disabled=true;
 ui.scene.textContent='Loading practice data…';ui.caption.textContent=ui.frame.textContent=ui.frameSQL.textContent='';
 ui.demoSQL.querySelector('summary').textContent='SQL for this step';
 if(location.hash)ui.lesson.scrollIntoView({block:'start'});
 // A sequence builds on earlier statements in the same temporary database.
 // Alternatives (e.g. with and without WHERE) each see the same starting data.
 const sequential=['create','drop','import','views','audience'].includes(l.id);
 const r=await sql(l.frames.map(([q])=>sequential?q:'SAVEPOINT demo; '+q+' ROLLBACK TO demo; RELEASE demo;').join('\n'));
 if(ticket!==loadToken)return;
 if(r.error){ui.scene.textContent=r.error;return}
 frames=r.output;show(0);
 ui.play.disabled=ui.advance.disabled=ui.run.disabled=ui.reset.disabled=false;ui.code.readOnly=false;
}
function explain(e){
 if(e.includes('UNIQUE'))return 'A value is already in use. Check which field must be unique.';
 if(e.includes('CHECK'))return 'A validation rule rejected the value. Check the allowed range and type.';
 if(e.includes('NOT NULL'))return 'A required value is missing.';
 if(e.includes('FOREIGN KEY'))return 'A link would point to a missing record. Check the IDs and dependent records.';
 if(e.includes('no such column'))return 'Check field names and use single quotes for text.';
 if(e.includes('no such table'))return 'Check the table name. Each run starts fresh.';
 return 'Check spelling, commas, brackets and the semicolon between statements.';
}
async function run(){
 if(ui.run.disabled)return;
 stop();ui.run.disabled=ui.reset.disabled=true;ui.code.readOnly=true;
 ui.result.replaceChildren();ui.status.className='';ui.status.textContent='Running…';
 const l=lessons[index],source=ui.code.value,ticket=loadToken;
 const r=await sql(source,l.check);
 if(ticket!==loadToken)return;
 if(r.error && /constraint failed/i.test(r.error)){
  const note='Earlier attempt · '+explain(r.error);
  if(!Array.from(ui.attemptLog.children).some(li=>li.textContent===note))ui.attemptLog.append(node('li',note));
 }
 ui.run.disabled=ui.reset.disabled=false;ui.code.readOnly=false;
 if(r.error){ui.status.className='notice';ui.status.textContent=/constraint failed/i.test(r.error)?'Entry rejected. Check the rule before you retry.':explain(r.error);ui.result.append(node('pre',r.error));return}
 for(const set of r.output){
  const box=node('div');box.className='scroll';box.append(draw(set));ui.result.append(box,node('small',set.clipped?'First 100 rows':set.values.length+' row'+(set.values.length===1?'':'s')));
 }
 const ok=JSON.stringify(r.actual)===JSON.stringify(l.expected);
 ui.status.className='notice';
 if(l.id==='drop'){
  ui.status.textContent=ok?'✓ The four original tables remain. Which record went with the trial table?':'Look for practice_prizes in the list. Only that table should disappear.';
  return;
 }
 ui.status.textContent=ok?'✓ The values match the challenge. Check your headings and explain what changed.':r.output.length?'Your SQL ran. Compare the rows and their order with the challenge.':'No result table. Try ending with a SELECT to see your changes.';
}
ui.run.onclick=run;ui.reset.onclick=reset;
ui.code.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}});
ui.code.addEventListener('input',()=>{if(!ui.run.disabled){ui.status.textContent='';ui.status.className='';ui.result.replaceChildren()}});
addEventListener('hashchange',loadLesson);
loadLesson();
