'use strict';
// Local, illustrative control maps. Open the topic that belongs to the current task.
(()=>{
 const topics=[
  ['open','Choose the right database','VS Code · Explorer',
   ['Open folder','Select a .db file','Open With…','SQLite3 Editor'],
   ['In Extensions, look for <b>SQLite3 Editor by yy0931</b>. Open your work folder in VS Code.',
    'Choose the database for this task. If it opens as text, right-click it and use <b>Open With…</b>.',
    'For a new database, create a file ending in <b>.db</b>. A new file has no tables yet.'],
   'Check the tab name. Use arcade-practice.db for the six plays, arcade-trial.db for the empty build and import-trial.db for CSV practice. Keep events.db for the client.'],
  ['table','Create a table','Database tab · bottom of the editor',
   ['Statement menu','CREATE TABLE','Fields and types','Commit'],
   ['Try this on your own starter file, <b>data.db</b>. An empty file may already show the table editor.',
    'Name the table. Give each field a name and a type. For example, use TEXT for a title and INTEGER for a whole number.',
    'Check the definition before you commit. At the top, choose <b>Schema</b> to check the saved fields.'],
   'You should see headings even with no records. If you already created a table using SQL, inspect it in Schema. Creating it twice will give an error.'],
  ['query','Run one SQL statement','Database tab · top of the editor',
   ['Query Editor','Check file name','Execute','Result'],
   ['Open <b>Query Editor</b> from the database tab. Keep the first line. It tells the editor which file to use.',
    'On the next line, type <code>SELECT 2 + 3;</code>. Choose <b>Execute</b> above it or press <b>Shift + Enter</b>.',
    'For a longer script, run one complete statement at a time. Keep all its lines up to the semicolon together.'],
   'Look for 5. A successful CREATE or INSERT may show no result grid. Inspect Schema or run a SELECT to check.'],
  ['csv','Import the four practice rows','Database tab · import into an existing table',
   ['raw_plays','Statement menu','Bulk Insert','Check preview'],
   ['In a new <b>import-trial.db</b>, run the first two statements in import-practice.sql. Select <b>raw_plays</b> in the database tab.',
    'Open the statement menu at the bottom and choose <b>Bulk Insert</b>. Paste the four data lines from arcade-plays.csv, without the heading. Keep commas, quotes and spaces.',
    'Check the order is play ID, player ID, alias, points. Confirm once. For a file import, <b>Other Tools…</b> also offers CSV import. Check the destination and header option.'],
   'Run SELECT * FROM raw_plays before continuing. Expect four rows. Five may include headings. Eight suggests a repeated import. Restart with an empty practice file if needed.'],
  ['forms','Add, find, edit and remove a test record','Database tab · players table',
   ['INSERT','Find','UPDATE','DELETE'],
   ['Use the players table in your completed <b>arcade-trial.db</b>. Choose <b>INSERT</b> from the statement menu at the bottom. Enter a spare alias and 4 credits. Commit and note the new ID.',
    'Use <b>Find</b> or <b>Ctrl + F</b>. Check the ID, edit the credits to 6 and confirm the update. Reopen the file to check it saved.',
    'Select only that test record. Check its ID in the proposed DELETE before confirming. Find it again to check it has gone.'],
   'For your own project, label the controls in your evidence. Show what you changed for staff, how to move between tasks and what happens when an entry breaks a rule.'],
  ['view','Reopen a saved report','Query Editor · report check',
   ['Test SELECT','CREATE VIEW','Reopen .db','Read the view'],
   ['Run the SELECT first. Check headings, order and a result you can work out by hand.',
    'Give the query a name using <b>CREATE VIEW</b>. Run the definition once and save the SQL in your queries file.',
    'Reopen the database and read the view by name. For the practice price list, use <code>SELECT * FROM practice_prices ORDER BY price;</code>.'],
   'If the name already exists, run just the SELECT that reads it. To revise the report, keep a copy of the original SQL and edit the view definition in the schema tools.']
 ];
 const dialog=document.createElement('dialog');
 dialog.className='editor-map';
 dialog.setAttribute('aria-label','SQLite3 Editor help');
 dialog.innerHTML=`<div class="map-top"><span class="eyebrow">SQLite3 Editor · VS Code</span><button type="button" autofocus>Close ×</button></div>
 <label>Show me <select></select></label>

 <figure><figcaption></figcaption><ol></ol></figure>
 <ol class="map-steps"></ol><p class="principle"></p>
 <small>Illustrated steps based on SQLite3 Editor 1.0.214. Controls may move in other versions.</small>`;
 document.getElementById('content').append(dialog);
 const get=s=>dialog.querySelector(s),menu=get('select');
 for(const [id,title] of topics)menu.add(new Option(title,id));
 function show(topic){
  const [,,place,route,steps,check]=topics.find(t=>t[0]===topic);
  menu.value=topic;
  get('figcaption').textContent=place;
  for(const [target,parts] of [['figure ol',route],['.map-steps',steps]]){
   get(target).replaceChildren(...parts.map(part=>{
    const li=document.createElement('li');li.innerHTML=part;return li;
   }));
  }
  get('.principle').textContent=check;
  dialog.scrollTop=0;
 }
 menu.onchange=()=>show(menu.value);
 get('button').onclick=()=>dialog.close();
 for(const trigger of document.querySelectorAll('[data-editor]')){
  trigger.type='button';trigger.setAttribute('aria-haspopup','dialog');
  trigger.onclick=()=>{show(trigger.dataset.editor);dialog.showModal()};
 }
})();
