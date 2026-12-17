'use strict';
(()=>{
 if(!location.hash)document.getElementById('players').open=true;
 // Replay the short experiment in isolation. The full build below has its own schema.
 const get=id=>document.getElementById(id);
 const simple='CREATE TABLE trial (alias TEXT, credits INTEGER);';
 const limited='CREATE TABLE trial (alias TEXT, credits INTEGER CHECK(credits BETWEEN 0 AND 20));';
 const add=n=>"INSERT INTO trial VALUES ('Jet', "+n+");";
 const read='SELECT * FROM trial;';
 const steps=[
  ['Create the table','CREATE TABLE sets up the fields. SELECT * shows all the columns. How many records will there be at first?',simple+'\n'+read,'An empty table has named fields and zero records.'],
  ['Add Jet','INSERT adds a row. Which value will go under credits?',add(5)+'\n'+read,'Jet has 5 credits. The values follow the field order.'],
  ['Try −5 credits','UPDATE changes a record. The field accepts integers. Will it reject a negative one?', "UPDATE trial SET credits = -5 WHERE alias = 'Jet';\n"+read,'SQLite saved −5. It is an integer, even though it breaks the arcade rule.'],
  ['Add a range check','Start with a fresh copy. Which numbers does this CHECK allow?',limited+'\n'+read,'CHECK sets the allowed range. BETWEEN includes both 0 and 20.'],
  ['Retry −5','Will the same negative balance get through this time?',add(-5),'The rule rejected −5. No row was saved. An expected rejection is a successful test.'],
  ['Try 20 credits','Will SQLite accept the upper limit?',add(20)+'\n'+read,'20 is allowed. The check stops out-of-range numbers while accepting the boundary.']
 ];
 let stage=0;
 const next=get('trialNext'),reset=get('trialReset');
 function prompt(){
  const [action,question,sql]=steps[stage];
  next.textContent=action+' →';
  get('trialQuestion').textContent=question;
  get('trialSQL').textContent=sql;
 }
 prompt();
 next.onclick=async()=>{
  next.disabled=reset.disabled=true;
  const seed=['',simple,simple+add(5),'',limited,limited][stage];
  const r=await createRunner(seed)(steps[stage][2]);
  next.disabled=reset.disabled=false;
  const rejected=stage===4 && /CHECK constraint failed/i.test(r.error||'');
  if(r.error&&!rejected){get('trialOutput').textContent=r.error;return}
  const table=rejected?node('p','Rejected · '+r.error):draw(r.output[0]);
  if(!rejected && !r.output[0].values.length){
   const cell=table.tBodies[0].insertRow().insertCell();cell.colSpan=2;cell.textContent='No records yet';
  }
  get('trialOutput').replaceChildren(table);
  const li=node('li',steps[stage][3]);
  get('trialHistory').append(li);
  reset.hidden=false;
  if(++stage<steps.length)prompt();
  else{next.hidden=get('trialStage').hidden=true;reset.focus({preventScroll:true})}
 };
 reset.onclick=()=>{
  stage=0;prompt();
  get('trialOutput').replaceChildren();get('trialHistory').replaceChildren();
  next.hidden=get('trialStage').hidden=false;reset.hidden=true;next.focus({preventScroll:true});
 };
 // Relate each dictionary entry to the actual editable definition.
 const playerSQL=document.querySelector('[data-player-sql]');
 const fieldLabels={
  id:'PRIMARY KEY identifies one player. Two players cannot have the same ID.',
  alias:'TEXT stores a name. NOT NULL requires a value. UNIQUE prevents a repeat. CHECK tests its length.',
  credits:'INTEGER stores a whole balance. DEFAULT supplies 0 if omitted. CHECK rejects the wrong type or range.'
 };
 const fieldButtons=get('fieldMap').querySelectorAll('button');
 const originalHint=get('fieldHint').innerHTML;
 function clearMap(){
  fieldButtons.forEach(b=>b.setAttribute('aria-pressed','false'));
  get('fieldHint').innerHTML=originalHint;
 }
 for(const btn of fieldButtons)btn.onclick=()=>{
  const key=btn.dataset.field;
  clearMap();
  const sql=playerSQL.value;
  const match=new RegExp('^ +'+key+'\\b.*(?:\\n    CHECK.*(?:\\n          AND.*)?)?','mi').exec(sql);
  if(!match){get('fieldHint').textContent='The field has changed. Reset the example to see the original definition.';return}
  btn.setAttribute('aria-pressed','true');
  get('fieldHint').textContent=fieldLabels[key];
  playerSQL.focus({preventScroll:true});playerSQL.setSelectionRange(match.index,match.index+match[0].length);
  playerSQL.scrollIntoView({block:'nearest'});
 };
 function errorHint(e){
  if(e.includes('FOREIGN KEY'))return 'A linked record is missing. Check that both IDs exist in the earlier tables.';
  if(e.includes('CHECK constraint'))return 'A rule rejected a value. Check its type and the allowed range.';
  if(e.includes('UNIQUE'))return 'A value must be different for every row. Check IDs and names.';
  if(e.includes('NOT NULL'))return 'A required field has no value.';
  if(e.includes('syntax error'))return 'Look just before the word SQLite names. Check commas, quotes and brackets.';
  return 'Check table and field names. Reset example restores the original SQL.';
 }
 let before='PRAGMA foreign_keys = ON;\n';
 for(const panel of document.querySelectorAll('.run')){
  const sql=createRunner(before);
  const input=panel.querySelector('textarea');
  const initial=input.defaultValue;
  before+=initial+'\n';
  input.rows=initial.split('\n').length+1;
  const controls=node('div'),run=node('button','Run SQL'),reset=node('button','Reset example');
  const status=node('p'),results=node('div');
  status.setAttribute('role','status');controls.className='actions';run.className='primary';
  controls.append(run,reset,node('small','Ctrl + Enter'));
  panel.append(controls,status,results);
  let revision=0;
  input.oninput=()=>{if(input===playerSQL)clearMap();revision++;status.textContent='';results.replaceChildren()};
  reset.onclick=()=>{input.value=initial;input.oninput()};
  input.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run.click()}};
  run.onclick=async()=>{
   const version=++revision;
   status.textContent='Running…';results.replaceChildren();
   const {output,error}=await sql(input.value);
   if(version!==revision)return;
   if(error){status.textContent=errorHint(error);results.append(node('pre',error));return}
   status.textContent=output.length?'SQL ran successfully.':'SQL ran. End with a SELECT to check what changed.';
   for(const set of output){
    const box=node('div'),table=draw(set);box.className='scroll';
    if(!set.values.length){
     const td=table.tBodies[0].insertRow().insertCell();td.colSpan=set.columns.length;td.textContent='No matching rows';
    }
    if(panel.closest('#records'))table.createCaption().textContent=set.columns.includes('alias')?'Players':'Games';
    box.append(table);
    results.append(box);
    if(set.clipped)results.append(node('small','First 100 rows'));
   }
  };
 }
})();
