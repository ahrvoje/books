import fs from 'node:fs/promises';
const dir=new URL('./',import.meta.url),read=async n=>JSON.parse(await fs.readFile(new URL(n,dir)));
const inv=await read('inventory.json'),works=await read('compiled.json');
const token=(await fs.readFile('api-key','utf8')).match(/\bsk-or-v1-[a-zA-Z0-9]+\b/)?.[0];
if(!token)throw Error('Missing credential');
const norm=s=>s.normalize('NFKD').toLowerCase().split(':')[0].replace(/[^a-z0-9]/g,'');
const known=new Set([...works.currentBooks,...works.exclusions].map(b=>norm(b.title)));
const path=new URL('raw/remaining-bibliography.jsonl',dir);
const cached=new Set((await fs.readFile(path,'utf8').catch(()=> '')).trim().split('\n').filter(Boolean).map(s=>JSON.parse(s).key));
const queue=new Map();
for(const entries of Object.values(inv))for(const b of entries){let key=norm(b.title);if(!known.has(key)&&!cached.has(key)&&!queue.has(key))queue.set(key,b);}
const items=[...queue];let index=0,accepted=0;
async function worker(){while(index<items.length){
 const [key,b]=items[index++];const query='"'+b.title.split(':')[0]+'" '+b.author+' book publisher original publication date hardcover paperback pages summary';
 const body={model:'mistralai/mistral-nemo',temperature:0,max_tokens:1,reasoning:{enabled:false},plugins:[{id:'web',engine:'parallel',mode:'fast',max_results:4}],messages:[{role:'user',content:query}]};
 try{const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(60000)});if(!r.ok){if([401,402,403].includes(r.status))throw Error('stop '+r.status);continue;}
 const x=await r.json();const hits=(x.choices?.[0]?.message?.annotations||[]).map(a=>a.url_citation).filter(Boolean).map(a=>({url:a.url,title:a.title,text:a.content?.slice(0,6000)}));
 await fs.appendFile(path,JSON.stringify({key,...b,hits,cost:x.usage?.cost})+'\n');if(++accepted%50===0)console.log(accepted,'of',items.length);
 }catch(e){if(e.message.startsWith('stop'))throw e;}
}}
console.log('Searching',items.length,'unresolved work identities and editions');await Promise.all([worker(),worker()]);
