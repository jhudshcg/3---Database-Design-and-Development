// Shared diagram for the worked example, student editor and image export.
const ERD=(()=>{
 const field=(name,type='INTEGER',key='',to='')=>({name,type,key,to});
 const pk=()=>field('id','INTEGER','PK');
 const arcade={version:1,tables:[
  {name:'players',side:0,fields:[pk(),field('alias','TEXT'),field('credits')]},
  {name:'games',side:0,fields:[pk(),field('title','TEXT'),field('price','REAL')]},
  {name:'scores',side:1,fields:[pk(),field('player_id','INTEGER','FK','players'),field('game_id','INTEGER','FK','games'),field('points')]}
 ]};
 function draw({tables},headingColours=[]){
  const node=(tag,attrs={},value='')=>{
   const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [a,b] of Object.entries(attrs))n.setAttribute(a,b);
   if(value)n.textContent=value;
   return n;
  };
  const svg=node('svg',{xmlns:'http://www.w3.org/2000/svg',role:'img','font-family':'Arial, sans-serif','font-size':16});
  const ink='#142d46',accent='#00695f';
  const add=(tag,attrs,value)=>svg.appendChild(node(tag,attrs,value));
  const box=(x,y,width,height,fill,rx=0)=>add('rect',{x,y,width,height,fill,rx});
  const text=(x,y,value,fill=ink,weight=400,anchor='start')=>add('text',{x,y,fill,'font-weight':weight,'text-anchor':anchor},value);
  const ctx=document.createElement('canvas').getContext('2d');
  ctx.font='bold 16px Arial';
  const measure=name=>Math.ceil(ctx.measureText(name).width);
  const w=Math.max(242,...tables.flatMap(t=>[measure(t.name)+34,...t.fields.map(f=>measure(f.name)+153)]));
  const rows=[0,1].map(side=>tables.filter(t=>t.side===side));
  const height=t=>46+36*Math.max(1,t.fields.length);
  const total=row=>row.reduce((n,t)=>n+height(t)+28,0);
  const H=Math.max(120,...rows.map(total))+8;
  const links=tables.flatMap(t=>t.fields.filter(f=>f.key==='FK').map(f=>({t,f,parent:tables.find(p=>p.name===f.to)})));
  const gap=Math.max(146,112+links.length*14),W=rows.every(r=>r.length)?2*w+gap+36:w+(links.length?gap:0)+36;
  svg.setAttribute('viewBox',[0,0,W,H].join(' '));
  svg.setAttribute('width',W);svg.setAttribute('height',H);
  svg.setAttribute('aria-label',tables.map(t=>t.name+' — '+t.fields.map(f=>[f.name,f.type,f.key,f.to?'to '+f.to:''].join(' ')).join(', ')).join('. '));
  box(0,0,W,H,'#f2f6fa',10);
  const coords=new Map();
  rows.forEach((row,side)=>{
   let y=(H-total(row)+28)/2;
   for(const t of row){
    const x=side?W-w-18:18;
    coords.set(t,{x:side?x:x+w,y:y+63,dir:side?-1:1});
    box(x-1,y-1,w+2,height(t)+2,'#9db4c6',9);
    box(x,y,w,height(t),'white',8);
    const heading=[box(x,y,w,42,ink,8),box(x,y+30,w,12,ink),text(x+14,y+27,t.name,'#fff',700)];
    const colour=headingColours[tables.indexOf(t)];
    if(colour){
     // Use the same heading colours in the example, including exported pictures.
     const [bg,fg]={mint:['#b8f1d9','#074a38'],blue:['#cfe5ff','#173f80'],gold:['#ffe29e','#643b00']}[colour];
     heading.forEach((part,i)=>{
      part.classList.add('entity-heading',colour);
      part.setAttribute('fill',i===2?fg:bg);
     });
    }
    if(!t.fields.length)text(x+14,y+66,'No fields yet');
    t.fields.forEach((f,i)=>{
     const cy=y+63+i*36;
     if(f.key)box(x+1,cy-19,w-2,35,colour?'#f0f4f8':f.key==='PK'?'#d8f5ea':'#e2edff',4);
     text(x+10,cy+5,f.key,accent,700);
     text(x+46,cy+5,f.name,ink,600);
     text(x+w-12,cy+5,f.type,'#39546c',400,'end');
    });
    y+=height(t)+28;
   }
  });
  links.sort((a,b)=>coords.get(a.parent).y-coords.get(b.parent).y);
  links.forEach(({t,f,parent},i)=>{
   const a=coords.get(parent),b=coords.get(t);
   const y1=a.y+36*parent.fields.findIndex(k=>k.key==='PK'),y2=b.y+36*t.fields.indexOf(f);
   const mid=(rows[0].length?18+w:18)+gap/2+14*(i-(links.length-1)/2);
   const stroke=i%2?'#395aa0':accent;
   const d='M'+a.x+' '+y1+' H'+mid+' V'+y2+' H'+b.x;
   add('path',{d,fill:'none',stroke,'stroke-width':2.6,'stroke-linejoin':'round'});
   for(const [p,y,label] of [[a,y1,'1'],[b,y2,'0..*']]){
    add('circle',{cx:p.x,cy:y,r:4,fill:stroke});
    text(p.x+22*p.dir,y-7,label,ink,700,'middle');
   }
  });
  return svg;
 }
 return {draw,arcade,field};
})();
