'use strict';
const workerCode = `
const ready=initSqlJs();
onmessage=async e=>{
 let db;
 try{
  const SQL=await ready;
  db=new SQL.Database();
  db.run(e.data.seed);
  const output=[];
  for(const stmt of db.iterateStatements(e.data.sql)){
   const columns=stmt.getColumnNames(),values=[];
   let clipped=false;
   while(stmt.step()){
    if(values.length===100){clipped=true;break}
    values.push(stmt.get().map(v=>v instanceof Uint8Array?'[binary data]':typeof v==='string'?v.slice(0,400):v));
   }
   if(columns.length)output.push({columns,values,clipped});
   if(output.length>=10)break;
  }
  const actual=e.data.check?db.exec(e.data.check)[0]?.values:output[output.length-1]?.values;
  postMessage({output,actual});
 }catch(e){postMessage({error:e.message})}
 finally{if(db) db.close()}
};`;
const sourceURL=URL.createObjectURL(new Blob([window.engineSource,'\n',workerCode],{type:'text/javascript'}));
function createRunner(seed){
let worker,timeout,seq=0;
function sql(sqlText,check=''){
 const request=++seq;
 clearTimeout(timeout);
 if(worker)worker.terminate();
 return new Promise(resolve=>{
  const finish=msg=>{
   if(request!==seq)return;
   clearTimeout(timeout);worker.terminate();worker=null;resolve(msg);
  };
  try{
   worker=new Worker(sourceURL);
   worker.onmessage=e=>finish(e.data);
   worker.onerror=()=>finish({error:'The browser blocked SQLite. Extract the folder and open the page locally in Chrome or Edge.'});
   timeout=setTimeout(()=>finish({error:'Stopped after 6 seconds. Try a shorter query.'}),6000);
   worker.postMessage({seed,sql:sqlText,check});
  }catch(e){resolve({error:e.message})}
 });
}
return sql;
}
function node(tag,s){
 const el=document.createElement(tag);
 if(s!==undefined)el.textContent=s;
 return el;
}
function draw(set,mark=''){
 const table=node('table'),head=table.createTHead().insertRow(),body=table.createTBody();
 set.columns.forEach((c,i)=>{
  const th=node('th',c);th.scope='col';head.append(th);
  if(mark==='c'+i)th.className='lit';
 });
 set.values.forEach((row,i)=>{
  const tr=body.insertRow();
  row.forEach((v,j)=>{
   const td=tr.insertCell();td.textContent=v===null?'NULL':v;
   if(mark==='r'+i||mark==='c'+j)td.className='lit';
  });
 });
 return table;
}
