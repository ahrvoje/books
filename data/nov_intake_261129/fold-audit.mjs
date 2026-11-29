import fs from 'node:fs';
const d='data/nov_intake_261129/',read=name=>JSON.parse(fs.readFileSync(d+name+'.json')),write=(n,o)=>fs.writeFileSync(d+n+'.json',JSON.stringify(o,null,2)+'\n');
const [input,result,phase='final']=process.argv.slice(2),rows=read(input),audit=read(result),flags=phase==='four'?read('wave-four-manual-flags'):[],rejects=read('metadata-manual-rejects'),key=x=>x.id+'|'+x.field,signature=x=>x.url+'|'+x.count+'|'+x.field;
const denied=new Set(rejects.map(signature)),corrections=new Map(flags.map(x=>[x.i,x])),accepted=read('accepted-fields').filter(x=>!denied.has(signature(x))),keys=new Set(accepted.map(key)),retry=[],notes=[];
for(let [i,book] of rows.entries()){
 const f=corrections.get(i),decision=audit.filter(x=>x.i===i);let item={...book};
 if(f){if(!denied.has(signature(book))){rejects.push({title:book.title,author:book.author,url:book.url,field:book.field,count:book.count,reason:f.reason});denied.add(signature(book));}const corrected={...item,...f.replacement};if(signature(corrected)===signature(book)){rejects.pop();denied.delete(signature(book));}retry.push(corrected);continue;}
 if(keys.has(key(item))||denied.has(signature(item)))continue;
 if(decision.length!==1){retry.push(item);continue;}
 let review=decision[0],reason=review.reason;
 if(review.decision!=='accept'){
 if(phase==='four'&&[152,154,199,202].includes(i)){
  if(i===152){item.id=read('decisions').find(x=>x.title===item.title).id;item.author=read('decisions').find(x=>x.id===item.id).author;reason='The ECU catalog identifies all six contributors, xiii preliminary pages and 248 numbered pages. Retain 248 as the main numbered extent and identify the preliminaries.';item.format+='; xiii preliminary + 248 numbered pages';}
  if(i===154){reason='The Library of Congress records xxxiii, 526 pages plus 16 unnumbered plate pages. Use its explicit 526 numbered pages as the main extent. The preliminary and plate extents are listed separately.';item.format+='; xxxiii preliminary + 526 numbered pages and 16 unnumbered plate pages';}
  if([199,202].includes(i))reason='The saved Amazon product explicitly labels '+item.count+' global ratings, and the publication date precedes the 2026-11-29 review date.';
 }else{notes.push({i,title:item.title,field:item.field,decision:review.decision,reason});continue;}
 }item.audit={decision:review.decision,primaryReview:reason};accepted.push(item);keys.add(key(item));
}
write('accepted-fields',accepted);write('metadata-manual-rejects',rejects);write('audit-'+phase+'-pending',retry);write('audit-'+phase+'-unresolved',notes);console.log({accepted:accepted.length,pending:retry.length,flagged:notes.length});


