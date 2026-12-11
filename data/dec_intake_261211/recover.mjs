import fs from 'node:fs/promises';
const root=new URL('raw/',import.meta.url), src=JSON.parse(await fs.readFile(new URL('sources.json',import.meta.url)));
for(const s of src.filter(s=>s.url.includes('reddit.com'))){
 const id=s.url.split('/comments/')[1].split('/')[0],base='https://arctic-shift.photon-reddit.com/api/';
 try{
 const get=async u=>{let r=await fetch(base+u,{signal:AbortSignal.timeout(45000)});if(!r.ok)throw Error(r.status+' '+(await r.text()).slice(0,200));return (await r.json()).data;};
 const post=(await get('posts/ids?ids='+id))[0], tree=await get('comments/tree?link_id=t3_'+id+'&limit=25000&start_breadth=25000&start_depth=100');
 let comments=new Map();function visit(x){if(Array.isArray(x))return x.forEach(visit);if(!x||typeof x!=='object')return;if(x.body&&x.id)comments.set(x.id,{id:x.id,parent:x.parent_id,body:x.body});for(let k of ['data','children','replies'])visit(x[k]);}visit(tree);
 await fs.writeFile(new URL(s.short+'.json',root),JSON.stringify({title:post.title,post:post.selftext,link:post.url,reported:post.num_comments,comments:[...comments.values()]},null,2));console.log(s.short,comments.size,post.num_comments);
 }catch(e){console.log(s.short,e.message);}
}
for(const s of src.slice(0,2)){for(const host of ['www.marginalrevolution.com','marginalrevolution.com']){try{const u=new URL(s.url);u.host=host;u.search='?print=1';const r=await fetch(u,{signal:AbortSignal.timeout(20000)});const h=await r.text();console.log(s.short,r.status,h.length);if(r.ok){await fs.writeFile(new URL(s.short+'.html',root),h);break;}}catch(e){console.log(e.message)}}}
