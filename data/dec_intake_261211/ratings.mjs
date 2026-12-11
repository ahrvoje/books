import fs from 'node:fs/promises';
const products=['Critical Mass Philip Ball','Kobuk the Destroyer Alex Davies','The Language Puzzle Steven Mithen','When Worlds Quake Hrvoje Tkalčić','Goliath’s Curse Luke Kemp','Rethinking Innovation Josh Lerner Jean Tirole'];
const token=(await fs.readFile('api-key','utf8')).match(/\bsk-or-v1-[a-zA-Z0-9]+\b/)?.[0], results=[];
if(!token)throw Error('Missing OpenRouter token');
for(let i=0;i<products.length;i+=2){
 const responses=await Promise.all(products.slice(i,i+2).map(async work=>{
 const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({model:'mistralai/mistral-nemo',temperature:0,max_tokens:1,reasoning:{enabled:false},plugins:[{id:'web',engine:'parallel',mode:'fast',max_results:10}],messages:[{role:'user',content:'site:amazon.com '+work+' "global ratings"'}]}),signal:AbortSignal.timeout(90000)}).catch(()=>null);
 if(!r)return {work,status:'network error'};
 if(!r.ok)return {work,status:r.status};
 const x=await r.json();return {work,cost:x.usage?.cost,citations:x.choices?.[0]?.message?.annotations?.map(a=>a.url_citation)};
 }));results.push(...responses);
}
await fs.writeFile(new URL('rating-lookups.json',import.meta.url),JSON.stringify(results,null,2));
console.log(results.map(x=>[x.work,x.status||x.citations?.length,x.cost]));
