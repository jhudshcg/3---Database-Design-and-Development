'use strict';
(()=>{
 const el=id=>document.getElementById(id);
 const sample=new URLSearchParams(location.search).has('example');
 const blank=()=>({version:1,tables:[]});
 const storageKey='hdc-erd-v1-'+(sample?'practice':'project');
 const notify=(msg,error=false)=>{
  el('message').textContent=msg;
  el('message').classList.toggle('problem',error);
  if(error)el('message').scrollIntoView({block:'nearest'});
 };
 const types=Array.from(el('type').options,o=>o.value);
 const pk=t=>t.fields.find(f=>f.key==='PK');
 const validName=s=>typeof s==='string'&&/^[a-zA-Z][a-zA-Z0-9_]{0,39}$/.test(s);
 const check=(condition,msg)=>{if(!condition)throw Error(msg)};
 function validate(data){
  const invalid='Open a JSON diagram saved by this editor.';
  check(data?.version===1&&Array.isArray(data.tables),invalid);
  const tables=data.tables;
  check(tables.length<=24,'This editor fits up to 24 tables.');
  function names(items){
   check(items.every(x=>validName(x?.name)),'Use a name starting with a letter, then letters, numbers or underscores.');
   check(new Set(items.map(x=>x.name.toLowerCase())).size===items.length,'That name is already in use here.');
  }
  names(tables);
  for(const t of tables){
   check([0,1].includes(t.side)&&Array.isArray(t.fields),invalid);
   check(t.fields.length<=50,'Use up to 50 fields per table.');
   names(t.fields);
   check(t.fields.filter(f=>f.key==='PK').length<=1,'This table already has a primary key.');
   for(const f of t.fields){
    check(types.includes(f.type)&&['','PK','FK'].includes(f.key),invalid);
    if(f.key!=='FK'){check(f.to==='',invalid);continue}
    const p=tables.find(p=>p.name===f.to);
    check(p&&p!==t&&Array.isArray(p.fields)&&pk(p),'Check the link from '+t.name+'.'+f.name+'. It needs a primary key in another table.');
    check(pk(p).type===f.type,'Match the data types of '+t.name+'.'+f.name+' and '+p.name+'.'+pk(p).name+'.');
   }
  }
  return data;
 }
 let model=sample?structuredClone(ERD.arcade):blank(),active=0,editing=-1,dirty=false;
 const history=[];
 const current=()=>model.tables[active];
 const snapshot=()=>JSON.stringify(model);
 if(sample){
  el('mode').textContent='Arcade practice · Try editing the example. Your project diagram is kept separately.';
  el('switch').href='erd.html';el('switch').textContent='Return to your project';
  el('clear').textContent='Reset example';
 }else{
  try{
   const last=localStorage.getItem(storageKey);
   if(last){model=validate(JSON.parse(last));notify('Local draft restored. Save a JSON copy to keep it.')}
  }catch{notify('Open your saved JSON file to continue a previous drawing.')}
 }
 function persist(msg){
  dirty=true;
  if(!sample)try{localStorage.setItem(storageKey,snapshot())}catch{msg+=' Browser storage unavailable.'}
  notify(msg+' Save JSON to keep a copy.');
 }
 function update(fn,msg){
  const old=snapshot(),index=active;
  try{fn();validate(model)}
  catch(e){model=JSON.parse(old);active=index;notify(e.message,true);return false}
  history.push({old,index});if(history.length>40)history.shift();
  render();persist(msg);return true;
 }
 function links(){
  const target=el('target');
  el('link').hidden=el('key').value!=='FK';
  target.replaceChildren();
  for(const t of model.tables){
   if(t!==current()&&pk(t))target.add(new Option(t.name+'.'+pk(t).name+' · '+pk(t).type,t.name));
  }
  el('linkHelp').textContent=target.length?'Choose the same type as the target.':'Add a primary key in another table first.';
 }
 function edit(i){
  editing=i;
  const f=current()?.fields[i];
  el('fieldHeading').textContent=el('applyField').textContent=f?'Save field':'Add field';
  el('cancel').hidden=!f;
  el('fieldName').value=f?.name||'';
  el('key').value=f?.key||'';
  el('type').value=f?.type||'INTEGER';
  links();
  if(f?.to)el('target').value=f.to;
 }
 function render(){
  const tables=model.tables,t=current(),drawing=el('drawing');
  el('undo').disabled=!history.length;
  el('png').disabled=el('save').disabled=el('editTable').hidden=el('legend').hidden=!t;
  el('current').replaceChildren(...tables.map((v,i)=>new Option(v.name,i)));
  el('current').selectedIndex=active;
  el('relations').replaceChildren();
  edit(-1);
  if(!t){drawing.textContent='Your tables will appear here. Add the first one to begin.';return}
  const headings=new Map([['players','mint'],['games','blue'],['scores','gold']]);
  const colours=sample?tables.map(t=>headings.get(t.name)):[];
  const diagram=ERD.draw(model,colours);
  drawing.style.setProperty('--diagram-width',diagram.getAttribute('width')+'px');
  drawing.replaceChildren(diagram);
  el('tableName').value=t.name;
  el('up').disabled=!tables.slice(0,active).some(x=>x.side===t.side);
  el('fields').replaceChildren();
  const button=(label,name,fn)=>{
   const b=document.createElement('button');b.textContent=label;
   b.setAttribute('aria-label',label+' '+name);b.onclick=fn;return b;
  };
  t.fields.forEach((f,i)=>{
   const row=document.createElement('div');row.className='row';
   const name=document.createElement('b');name.textContent=f.name;
   row.append(name,button('Edit',f.name,()=>{edit(i);el('fieldName').focus()}),
    button('Remove',f.name,()=>update(()=>current().fields.splice(i,1),'Field removed.')));
   el('fields').append(row);
  });
  for(const table of tables){
   const note=msg=>{const p=document.createElement('p');p.textContent=msg;el('relations').append(p)};
   if(!pk(table))note('Check '+table.name+' — no primary key yet.');
   for(const f of table.fields.filter(f=>f.key==='FK')){
    const parent=tables.find(x=>x.name===f.to);
    note(parent.name+'.'+pk(parent).name+' (1)　↔　'+table.name+'.'+f.name+' (0..*)');
   }
  }
 }
 el('newTable').onsubmit=e=>{
  e.preventDefault();
  if(update(()=>{
   const tables=model.tables;
   const side=Number(tables.filter(t=>!t.side).length>tables.length/2);
   active=tables.push({name:el('newName').value.trim(),side,fields:[]})-1;
  },'Table added.')){el('newName').value='';el('fieldName').focus()}
 };
 el('current').onchange=()=>{active=el('current').selectedIndex;render()};
 el('rename').onsubmit=e=>{
  e.preventDefault();
  update(()=>{
   const name=el('tableName').value.trim();
   for(const t of model.tables)for(const f of t.fields)if(f.to===current().name)f.to=name;
   current().name=name;
  },'Table renamed.');
 };
 el('side').onclick=()=>update(()=>current().side=1-current().side,'Table moved.');
 el('up').onclick=()=>update(()=>{
  const ts=model.tables;
  let i=active-1;while(ts[i].side!==current().side)i--;
  [ts[active],ts[i]]=[ts[i],ts[active]];active=i;
 },'Table moved.');
 el('remove').onclick=()=>{
  if(confirm('Remove '+current().name+' and its fields?'))update(()=>{model.tables.splice(active,1);active=0},'Table removed.');
 };
 el('key').onchange=links;
 el('cancel').onclick=()=>edit(-1);
 el('fieldForm').onsubmit=e=>{
  e.preventDefault();
  const key=el('key').value;
  const f={name:el('fieldName').value.trim(),type:el('type').value,key,to:key==='FK'?el('target').value:''};
  if(update(()=>{
   const fields=current().fields;
   if(editing>=0)fields[editing]=f;else fields.push(f);
  },'Field saved.'))el('fieldName').focus();
 };
 el('undo').onclick=()=>{
  const {old,index}=history.pop();model=JSON.parse(old);active=index;render();persist('Last change undone.');
 };
 el('clear').onclick=()=>{
  if(confirm('Replace this diagram? Save a JSON copy first if you need it.'))update(()=>{
   model=sample?structuredClone(ERD.arcade):blank();active=0;
  },'Diagram reset.');
 };
 const download=(blob,ext)=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=(sample?'arcade':'my-diagram')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 };
 el('save').onclick=()=>{
  download(new Blob([JSON.stringify(model,null,2)],{type:'application/json'}),'json');
  dirty=false;notify('Check your downloads for the JSON file. Keep the latest copy with your project.');
 };
 el('openFile').onclick=()=>el('file').click();
 el('file').onchange=async()=>{
  const file=el('file').files[0];el('file').value='';if(!file)return;
  try{
   check(file.size<500000,'Choose a smaller diagram.');
   const incoming=validate(JSON.parse(await file.text()));
   if(model.tables.length&&!confirm('Replace this diagram with the one from your file?'))return;
   update(()=>{model=incoming;active=0},'File opened.');
  }catch{notify('Could not read that diagram. Choose a JSON file saved by this editor. Your diagram is unchanged.',true)}
 };
 el('png').onclick=async()=>{
  const svg=el('drawing').firstElementChild;
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));
  try{
   const img=new Image();img.src=url;await img.decode();
   const canvas=document.createElement('canvas');
   const scale=Math.min(2,8000/Math.max(img.width,img.height),Math.sqrt(16000000/(img.width*img.height)));
   canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
   canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve));
   download(blob,'png');notify('Insert the PNG in Word. Save JSON separately to edit later.');
  }catch{notify('Image export failed. Take a screenshot of the diagram instead.',true)}
  finally{URL.revokeObjectURL(url)}
 };
 addEventListener('beforeunload',e=>{if(dirty&&model.tables.length){e.preventDefault();e.returnValue=true}});
 render();
})();
