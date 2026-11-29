import fs from 'node:fs';import crypto from 'node:crypto';
const d='data/nov_intake_261129',keys=fs.readFileSync('api-key','utf8').match(/sk-or-[A-Za-z0-9_-]+/g)||[];if(new Set(keys).size!==1)throw Error('No unambiguous credential');
const read=f=>JSON.parse(fs.readFileSync(f)),dir=d+'/raw/metadata';fs.mkdirSync(dir,{recursive:true});
const books=read(d+'/metadata-seeds.json'),jobs=[];
for(let i=0;i<books.length;i+=2){let group=books.slice(i,i+2).filter(([t])=>t!=='Among the Thugs');if(!group.length)continue;jobs.push({field:'amazon',books:group,query:'site:amazon.com '+group.map(([t,a])=>'("'+t+'" '+a+' "global ratings")').join(' OR ')});}
for(let [title,author] of books)for(let field of ['pages','references'])jobs.push({field,books:[[title,author]],query:'"'+title+'" '+author+(field==='pages'?' publisher paperback pages':' "bibliographical references"')});
const accepted=fs.existsSync(d+'/accepted-fields.json')?read(d+'/accepted-fields.json').filter(x=>x.field==='amazon').map(x=>x.title):[];
if(process.argv.includes('--individual'))for(const [title,author] of books.filter(b=>!accepted.includes(b[0])))jobs.push({field:'amazon',books:[[title,author]],query:'site:amazon.com '+String.fromCharCode(34)+title+String.fromCharCode(34)+' '+author+' '+String.fromCharCode(34)+'global ratings'+String.fromCharCode(34)});
if(process.argv.includes('--remaining')){
 const current=read(d+'/decisions.json').filter(z=>!z.prior&&z.status!=='excluded'),fields=read(d+'/accepted-fields.json'),norm=s=>String(s||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]/g,''),byKey=new Map(current.map(z=>[norm(z.title.split(':')[0])+'|'+norm(z.author),z])),seen=new Set(fields.filter(v=>v.id).map(v=>v.id+'|'+v.field));for(let v of fields){let z=byKey.get(norm(v.title.split(':')[0])+'|'+norm(v.author));if(z)seen.add(z.id+'|'+v.field);}
 const present=query=>fs.existsSync(dir+'/'+crypto.createHash('sha256').update(query).digest('hex').slice(0,14)+'.json');let remaining=[];
 for(let j of jobs){let pending=j.books.map(([t,a])=>byKey.get(norm(t.split(':')[0])+'|'+norm(a))).filter(z=>z&&!seen.has(z.id+'|'+j.field));if(!pending.length)continue;let z=pending[0];if(j.field==='references'&&z.title!==j.books[0][0]){let full='"'+z.title+'" '+z.author+' "bibliographical references"';remaining.push({...j,books:[[z.title,z.author]],query:full});continue;}if(j.field==='pages'&&!present(j.query)&&/^97[89]\d{10}$/.test(z.review?.purchase||'')){remaining.push({...j,query:j.query+' '+z.review.purchase});continue;}remaining.push(j);}jobs.splice(0,jobs.length,...remaining);
}
if(process.argv.includes('--plan')){let outstanding=jobs.filter(j=>!fs.existsSync(dir+'/'+crypto.createHash('sha256').update(j.query).digest('hex').slice(0,14)+'.json'));console.log(Object.fromEntries(['amazon','pages','references'].map(k=>[k,outstanding.filter(j=>j.field===k).length])));process.exit(0);}let i=0,stop=false,failures=0;
await Promise.all(Array.from({length:2},async()=>{while(!stop&&i<jobs.length){let j=jobs[i++],path=dir+'/'+crypto.createHash('sha256').update(j.query).digest('hex').slice(0,14)+'.json';if(fs.existsSync(path))continue;
try{let r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',redirect:'error',signal:AbortSignal.timeout(120000),headers:{Authorization:'Bearer '+keys[0],'Content-Type':'application/json'},body:JSON.stringify({model:'mistralai/mistral-nemo',temperature:0,max_tokens:1,reasoning:{enabled:false},plugins:[{id:'web',engine:'parallel',mode:'fast',max_results:10}],messages:[{role:'user',content:j.query}]})});if(!r.ok){console.log('Research returned HTTP',r.status);if([400,401,402,403,404,410].includes(r.status)||++failures>=3)stop=true;continue;}
let raw=await r.json(),citations=(raw.choices?.[0]?.message?.annotations||[]).map(a=>a.url_citation).filter(Boolean);
let out=JSON.stringify({...j,at:new Date().toISOString(),cost:raw.usage?.cost,citations});if(out.includes(keys[0]))throw Error('Invalid response');fs.writeFileSync(path,out);console.log(j.field,j.books[0][0],citations.length);if(!citations.length&&++failures>=3)stop=true;
}catch(e){console.log('Research error',e.name);if(++failures>=3)stop=true;}}}));


