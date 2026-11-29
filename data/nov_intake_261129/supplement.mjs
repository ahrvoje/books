import fs from 'node:fs';
const d='data/nov_intake_261129',read=p=>JSON.parse(fs.readFileSync(d+'/'+p)),save=(p,x)=>fs.writeFileSync(d+'/'+p,JSON.stringify(x));
async function get(url){let r=await fetch(url,{signal:AbortSignal.timeout(25000),headers:{'User-Agent':'BooksResearch/1.0 (public bibliography)'}});if(!r.ok)throw Error(String(r.status));return r.text();}
const inputs=read('inputs.json'),k=read('raw/kirkus.json');
fs.mkdirSync(d+'/raw/kirkus',{recursive:true});
async function kirkus(){
 let queue=k.map(x=>x.match(/href="(\/book-reviews\/[^"]+)"/)[1]);let i=0,err=[];
 await Promise.all(Array.from({length:3},async()=>{while(i<queue.length){let idx=i++,path=queue[idx],out='raw/kirkus/'+idx+'.json';try{if(fs.existsSync(d+'/'+out))continue;
 let html=await get('https://www.kirkusreviews.com'+path);let meta=[...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m=>{try{return [JSON.parse(m[1])]}catch{return []}});
 let review=html.match(/<(?:div|section)[^>]+class="[^"]*(?:review-detail__content|review-content|review-text|review__body|review-detail-content)[^"]*"[^>]*>([\s\S]*?)<\/(?:div|section)>/i)?.[1];let at=html.indexOf('Page Count:');
 save(out,{url:'https://www.kirkusreviews.com'+path,meta,review:review||null,details:at>0?html.slice(Math.max(0,at-2300),at+1200):null});if(idx===0)fs.writeFileSync(d+'/raw/kirkus-first.html',html);
 }catch(e){err.push([idx,e.message]);}}}));console.log('Kirkus detail pages',queue.length-err.length,'errors',JSON.stringify(err).slice(0,160));}
async function reddit(){const out={};for(const s of inputs.filter(s=>s.type==='reddit')){let raw=read('raw/'+s.short+'.json');let url=raw.url.replace(/\/$/,'')+'.json?raw_json=1&limit=500&depth=20';try{let html=await get(url);let obj=JSON.parse(html);if(!Array.isArray(obj))throw Error('unexpected page');let map=new Map(raw.comments.map(x=>[x.id,x]));const more=new Set();function visit(x){if(Array.isArray(x))return x.forEach(visit);if(!x||typeof x!=='object')return;if(x.kind==='t1')map.set(x.data.id,{id:x.data.id,parent:x.data.parent_id,body:x.data.body});if(x.kind==='more')for(let id of x.data.children)more.add(id);for(let k of ['data','replies','children'])if(x[k])visit(x[k]);}visit(obj[1]);let missed=[...more].filter(x=>!map.has(x));
 for(let j=0;j<missed.length;j+=90){let u='https://www.reddit.com/api/morechildren.json?api_type=json&raw_json=1&link_id=t3_'+s.key+'&children='+missed.slice(j,j+90).join(',');try{let m=JSON.parse(await get(u));visit(m.json.data.things);}catch(e){break;}}
 let comments=[...map.values()];save('raw/'+s.short+'.json',{...raw,comments,liveReported:obj[0].data.children[0].data.num_comments,liveFetched:comments.length,missing:[...more].filter(x=>!map.has(x))});out[s.short]={received:comments.length,liveReported:obj[0].data.children[0].data.num_comments,knownMissing:[...more].filter(x=>!map.has(x)).length};
 }catch(e){out[s.short]={error:e.message};}}save('raw/live-check.json',out);console.log('live',out);}
async function original(){for(let [key,url] of [['economist',inputs.find(x=>x.short==='economist').key],['nytimes',read('raw/hnnotable.json').url]])try{let h=await get(url);fs.writeFileSync(d+'/raw/'+key+'-original.html',h);console.log(key,'original body',h.length);}catch(e){console.log(key,e.message);}}
await Promise.all([kirkus(),reddit(),original()]);
