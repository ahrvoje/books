import fs from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';
const dir='data/nov_intake_261129',inputs=JSON.parse(fs.readFileSync(dir+'/inputs.json'));
const save=(p,x)=>fs.writeFileSync(dir+'/raw/'+p,typeof x==='string'?x:JSON.stringify(x));
fs.mkdirSync(dir+'/raw',{recursive:true});
const old=fs.readFileSync('SOURCES.md','utf8').split(/\r?\n/).filter(l=>/^\| \d+ /.test(l)).map(l=>l.split('|')[3]);
const root='https://arctic-shift.photon-reddit.com/api/';
async function get(url,json=true){
 for(let i=0;i<4;i++){const r=await fetch(url,{signal:AbortSignal.timeout(35000)});
 if(r.ok)return json?r.json():r.text();if(r.status!==429&&r.status<500)throw Error(r.status+' '+url);await wait(3000*(i+1));}
 throw Error('Fetch retries exhausted '+url);
}
const red=inputs.filter(s=>s.type==='reddit');const posts=(await get(root+'posts/ids?ids='+red.map(s=>s.key).join(','))).data;
for(const s of inputs){if(old.some(l=>l.includes(s.key)))throw Error('Previously registered '+s.key);}
for(const s of inputs){
 try{
 if(fs.existsSync(dir+'/raw/'+s.short+'.json'))continue;
 if(s.type==='reddit'){
 const p=posts.find(p=>p.id===s.key);if(!p)throw Error('No post '+s.key);
 const u=root+'comments/tree?link_id=t3_'+s.key+'&limit=25000&start_breadth=25000&start_depth=100';
 const tr=await get(u);const all=new Map(),missing=new Set();
 function visit(n){if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(visit);return}if(n.kind==='more'){(n.data?.children||n.children||[]).forEach(i=>missing.add(i));return}
 const obj=n.data||n;if(obj.body&&obj.id)all.set(obj.id,{id:obj.id,parent:obj.parent_id,body:obj.body});for(const k of ['data','children','replies'])if(n[k])visit(n[k]);}
 visit(tr);
 let after=p.created_utc-1;
 for(let i=0;i<200;i++){
 const data=(await get(root+'comments/search?link_id='+s.key+'&limit=100&sort=asc&fields=id,body,parent_id,created_utc&after='+after)).data;
 for(const c of data)all.set(c.id,{id:c.id,parent:c.parent_id,body:c.body});
 if(data.length<100)break;const last=data.at(-1).created_utc-1;if(last<=after)throw Error('Pagination stalled');after=last;
 }
 const children=[...missing].filter(k=>!all.has(k));for(let j=0;j<children.length;j+=100){for(const c of (await get(root+'comments/ids?ids='+children.slice(j,j+100).join(','))).data)all.set(c.id,{id:c.id,parent:c.parent_id,body:c.body});}
 const comments=[...all.values()],liveOnly=comments.filter(c=>!['[removed]','[deleted]'].includes(c.body)&&c.body).length;
 save(s.short+'.json',{url:'https://www.reddit.com'+p.permalink,title:p.title,post:p.selftext,posted:p.created_utc,media:p.url,reported:p.num_comments,archiveCount:comments.length,readable:liveOnly,missing:children.filter(k=>!all.has(k)),retrieved:new Date().toISOString(),comments});console.log(s.short,comments.length,p.num_comments);
 }else if(s.type==='hn'){const story=await get('https://hn.algolia.com/api/v1/items/'+s.key);save(s.short+'.json',story);console.log(s.short,story.children.length);if(s.short==='hnprogram')save('hnprogram-article.html',await get(story.url,false));}
 else if(s.short==='npr'){const a=await get('https://apps.npr.org/best-books/2026.json'),details=await get('https://apps.npr.org/best-books/2026-detail.json');const books=a.filter(b=>b.tags.includes('nonfiction'));save('npr.json',books.map(b=>({...b,review:details[b.id]})));console.log('npr',books.length);}
 else if(s.short==='kirkus'){let u=s.key,pages=0;const books=[];while(u&&pages<25){const html=await get(new URL(u,s.key),false);pages++;for(const part of html.split('class="card feature-review-card ').slice(1)){const cut=part.indexOf('class="kirkus-primary-btn quick-view-book"');if(cut===-1)continue;books.push(part.slice(0,cut));}
 u=html.match(/class="endless_more" href="([^"]+)"/)?.[1];}if(books.length!==100)throw Error('Unexpected Kirkus count '+books.length);save('kirkus.json',books);console.log('kirkus',pages,books.length);}
 }catch(e){console.log('FAILED',s.short,e.message);}
}
for(const [s,url] of [['nytimes','https://www.yearendlists.com/2026/new-york-times-100-notable-books-of-2026'],['economist','https://www.yearendlists.com/2026/economist-the-best-books-of-2026']]){
 try{save(s+'.html',await get(url,false));console.log(s,'mirror saved');}catch(e){console.log(e.message);}}

