import fs from 'node:fs';
const dir='data/nov_intake_261129',read=p=>JSON.parse(fs.readFileSync(p)),write=(p,x)=>fs.writeFileSync(dir+'/'+p,JSON.stringify(x,null,2)+'\n');
const inputs=read(dir+'/inputs.json'),raw=s=>read(dir+'/raw/'+s+'.json');
const html=h=>h.replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&amp;/g,'&').replace(/&#x27;|&apos;|&#39;/g,"'").replace(/&#x2F;/gi,'/').replace(/&quot;/g,'"').replace(/&[lr][sd]quo;/g,"'").replace(/&#(\d+);/g,(_,x)=>String.fromCodePoint(+x)).replace(/\s+/g,' ').trim();
const norm=x=>(x||'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/&/g,' and ').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim(),base=x=>norm(x.split(/:| — | \(/)[0]).replace(/^(the|an|a) /,'');
let c=read(read('data/catalog.json').compiled),all=[...c.currentBooks,...c.exclusions];write('prior-index.json',all.map(b=>[b.id,b.title,b.author,b.status]));
let rows=[];
for(const [source,f] of [[311,'nytimes'],[312,'economist']]){
 let txt=fs.readFileSync(dir+'/raw/'+f+'.html','utf8'),parts=txt.split(/  <h3>/).slice(1);
 for(const part of parts){let category=html(part.split('</h3>')[0]);for(const m of part.matchAll(/<div class="book-title">([\s\S]+?)<\/div>\s*<div class="book-author">([\s\S]+?)<\/div>/g)){
 let title=html(m[1].split('<div class="book-subtitle">')[0]),author=html(m[2]),url=source===311?raw('hnnotable').url:inputs.find(s=>s.source===312).key;rows.push({source,category,title,author,url});}}
}
for(const b of raw('npr'))rows.push({source:314,title:b.title,author:b.author,url:'https://apps.npr.org/best-books/#year=2026&book='+b.id,isbn:b.review.isbn13,tags:b.tags,review:html(b.review.text)});
for(const [i,s] of raw('kirkus').entries()){let p=dir+'/raw/kirkus/'+i+'.json',entry=fs.existsSync(p)?read(p):null,meta=entry?.meta?.find(x=>x['@type']==='Book'),authorBlock=s.split('class="by-author">')[1]||'',authors=[...authorBlock.matchAll(/<a href="\/author\/[^"]+">([\s\S]+?)<\/a>/g)].map(m=>html(m[1]));let title=html(s.match(/class="card-text">([\s\S]+?)<\/a>/)[1]);rows.push({source:313,title,author:authors.join(' & '),url:'https://www.kirkusreviews.com'+s.match(/href="(\/book-reviews\/[^"]+)"/)[1],isbn:meta?.isbn,date:meta?.datePublished,review:meta?.review?.reviewBody});}
const idx=new Map();for(const b of all){let k=base(b.title);if(!idx.has(k))idx.set(k,[]);idx.get(k).push(b);}
for(const row of rows){row.possiblePrior=(idx.get(base(row.title))||[]).map(x=>[x.id,x.title,x.author]);}
write('editorial.json',rows);
let samples=[];for(const s of inputs){if(s.type==='reddit'){let r=raw(s.short);samples.push({source:s.source,url:r.url,location:s.key,body:r.post});for(const cm of r.comments)samples.push({source:s.source,url:r.url+cm.id+'/',location:cm.id,body:cm.body});}if(s.short==='hnprogram'){let r=raw(s.short);function visit(q){if(q.text)samples.push({source:s.source,url:'https://news.ycombinator.com/item?id='+q.id,location:''+q.id,body:html(q.text)});q.children?.forEach(visit);}visit(r);let t=fs.readFileSync(dir+'/raw/hnprogram-article.html','utf8');samples.push({source:310,url:r.url,location:'article',body:html(t)});}}
write('comments.json',samples);
for(const s of inputs){let arr=samples.filter(x=>x.source===s.source);if(!arr.length)continue;let text=arr.map((r,i)=>i+' '+r.body.replace(/https?:\/\/\S+/g,'[URL]').replace(/\n+/g,' / ')).join('\n');fs.mkdirSync(dir+'/reading',{recursive:true});fs.writeFileSync(dir+'/reading/'+s.short+'.txt',text);}
console.log(Object.fromEntries([311,312,313,314].map(n=>[n,rows.filter(b=>b.source===n).length])),samples.length,'comment and post bodies');

