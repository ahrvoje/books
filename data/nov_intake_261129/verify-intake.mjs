import fs from 'node:fs';
import assert from 'node:assert/strict';
const dir='data/nov_intake_261129/',read=p=>fs.readFileSync(p,'utf8'),json=f=>JSON.parse(read(dir+f+'.json')),base=JSON.parse(read('data/v3_review_261103/compiled.json')),current=json('compiled'),work=json('decisions'),added=Object.values(json('additions')).flat(),prior=new Map([...base.currentBooks,...base.exclusions].map(b=>[b.id,b])),catalog=new Map([...current.currentBooks,...current.exclusions].map(b=>[b.id,b])),sources=read('SOURCES.md'),files=new Map(),active=new Set(work.map(b=>b.id)),transfers=[];
assert.equal(new Set(added.map(x=>x.id)).size,added.length);assert.equal(catalog.size,current.currentBooks.length+current.exclusions.length);assert.deepEqual(new Set(added.map(v=>v.id)),new Set([...catalog.keys()].filter(id=>!prior.has(id))));
for(const [status,file] of [['recommended','RECOMMENDED_BOOKS.md'],['vetoed','VETOED_BOOKS.md']]){let lines=read(file).split(/\r?\n/).filter(l=>/^\| \d{4}-/.test(l)),items=current.currentBooks.filter(b=>b.status===status);assert.equal(lines.length,items.length,file);let ranks=items.slice().sort((a,b)=>b.total-a.total||a.title.localeCompare(b.title));for(let i=0;i<lines.length;i++)assert(Math.abs(Number(lines[i].split('|')[5].trim())-ranks[i].total)<=.005000001,file+' row '+i);}
assert.equal(read('EXCLUDED_BOOKS.md').split(/\r?\n/).filter(l=>l.startsWith('- ')).length,current.exclusions.length);
const scale=[20,17,15,12,10,9,7,5,3,2];for(const b of catalog.values()){let old=prior.get(b.id);if(old&&old.status!==b.status)transfers.push([b.title,old.status,b.status]);if(!active.has(b.id)||b.status==='excluded')continue;
assert.deepEqual(b.sources,[...new Set(b.sources)].sort((a,b)=>a-b));assert.equal(b.raw.length,10);let p=b.raw.reduce((s,v,i)=>{assert(v>=0&&v<=scale[i]);return s+([0,1,4].includes(i)?v*v/scale[i]:v);},0),rel=2*Math.sqrt(b.sources.length-1),m=b.bonusAssessment,rd=m.pages>0&&m.referencePages!=null?20*m.referencePages/m.pages:0,d=b.deductions,am=b.amazon?.count;assert(Math.abs(b.total-(p+Object.values(d).reduce((s,v)=>s+v,0)+rd+rel))<1e-8,b.title);assert.equal(d.O15,am==null?0:am<10?-20:am<100?-10:am<1000?-5:0);assert.equal(d.H13||0,b.periodEnd==null?0:-Math.min(12,Math.max(0,2026-b.periodEnd)/25)||0);assert.equal(d.P14||0,-Math.min(10,Math.max(0,2026-b.year)/10)||0);}
for(const s of json('inputs')){assert(sources.includes('| '+s.source+' |'));let file='analysis/analysis_'+s.short+'_261129_0643.md',doc=read(file);files.set(file,doc);for(let z of work.filter(b=>b.sourceIds.includes(s.source)))assert(doc.includes('id="'+z.id+'"'),s.source+' '+z.title);let rows=doc.split('## Scored decisions')[0].split(/\r?\n/).filter(l=>l.startsWith('| ')&&!l.startsWith('| Score'));assert.equal(rows.length,work.filter(b=>b.sourceIds.includes(s.source)&&catalog.get(b.id)?.status==='recommended').length);}
for(let b of added){let [file,id]=b.analysis.split('#');assert(files.get(file)?.includes('id="'+id+'"'));}assert.equal(json('identity-conflicts').length,0);

const accepted=json('accepted-fields'),fieldKeys=new Set();
assert.equal(catalog.get('nov-820e79b366c6').author,'Tony Horwitz');
for(let item of accepted){
 const b=catalog.get(item.id);assert(b&&b.status!=='excluded',item.title+' field points to an unscored or missing work');
 const k=item.id+'|'+item.field;assert(!fieldKeys.has(k),k);fieldKeys.add(k);
 const count=item.field==='amazon'?b.amazon?.count:item.field==='pages'?b.bonusAssessment.pages:b.bonusAssessment.referencePages;
 assert.equal(count,item.count,k+' differs between evidence and catalog');assert(item.url&&item.sourceText,k+' has incomplete provenance');
 if(item.field==='references'&&item.ranges?.length){
  const pages=new Set();for(let range of item.ranges){let vol=range.volume||'';for(let i=range.start;i<=range.end;i++)pages.add(vol+'|'+i);}
  assert.equal(pages.size,item.count,k+' inclusive range or distinct volume mismatch');
 }
}
for(const z of work.filter(b=>b.status==='recommended'))assert.match(catalog.get(z.id).purchaseUrl,/^https?:\/\/(?:www\.)?amazon\.(?:de|com)\//,z.title);
for(const [file,body] of files)assert(!/[^\r\n][ \t]+\r?$/m.test(body),file+' trailing whitespace');

if(fs.existsSync(dir+'purchase-complete.json')){
 const targets=json('purchase-complete'),attempts=json('purchase-complete-attempts'),positives=new Map(targets.map(b=>[b.id,b])),workURLs=new Set();
 assert.equal(positives.size,targets.length);assert.equal(attempts.length,json('additions').recommended.length);
 for(const record of attempts){
  const current=catalog.get(record.id),p=positives.get(record.id);assert.equal(current?.status,'recommended');assert.equal(record.resolved,Boolean(p));
  if(p){assert.equal(current.purchaseUrl,p.url);assert.match(p.url,/^https:\/\/www\.amazon\.(?:de|com)\/dp\/[A-Z0-9]{10}$/i);assert(!workURLs.has(p.url),'One retailer target for multiple works: '+p.title);workURLs.add(p.url);assert.equal(current.purchaseEvidence.url,p.evidenceURL);}
  else if(record.bibliographicFallback){assert.equal(current.purchaseEvidence.url,record.bibliographicFallback.evidenceURL);}
 }
 const ratingInputs=[...json('reader-ratings-closeout'),...json('reader-ratings-recheck')];for(let r of ratingInputs)assert(catalog.get(r.id)?.reader?.includes(r.url),r.title+' missing rating source');
}
console.log('New books',added.length,'source analyses',files.size,'reassessed scored',json('changes').changed.length,'transfers',JSON.stringify(transfers));
