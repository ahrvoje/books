import fs from 'node:fs';
import path from 'node:path';
const d=path.dirname(new URL(import.meta.url).pathname).replace(/^\/(\w:)/,'$1');
export const read=n=>JSON.parse(fs.readFileSync(path.join(d,n+'.json')));
export const write=(n,x)=>fs.writeFileSync(path.join(d,n+'.json'),JSON.stringify(x,null,2)+'\n');
export const norm=s=>(s||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').trim().replace(/ +/g,' ');
export const cs=read('comments').filter(x=>x.source===317),ms=read('mention-index').filter(x=>x.mentions.some(y=>y.source===317)),ds=read('decisions'),ps=read('prior-index');
export const first=m=>m.mentions.find(y=>y.source===317), file=process.argv[2];
if(file==='unresolved'){
for(const m of ms){const done=ds.find(x=>x.sourceIds.includes(317)&&(x.id===m.key||norm(x.title)===norm(m.title)));
if(!done){let f=first(m);console.log([f.i,f.quote,m.title,m.author, m.prior?.[0],m.library?.title||''].join('|'))}}}
if(file==='read'){let a=Number(process.argv[3]); let b=Number(process.argv[4]); cs.slice(a,b+1).forEach((r,j)=>console.log((a+j)+' '+r.body.replace(/\s+/g,' ').slice(0,420)));}
if(file==='covered'){for(const x of ds.filter(x=>x.sourceIds.includes(317)))console.log(x.title+'|'+x.author+'|'+x.status);}

