import fs from 'node:fs';
const dir='data/nov_intake_261129/',read=n=>JSON.parse(fs.readFileSync(dir+n+'.json')),write=(n,a)=>fs.writeFileSync(dir+n+'.json',JSON.stringify(a,null,2)+'\n');
const candidates=read('audit-final-adjustments'),results=read('audit-final-adjustments-results'),fields=new Map(read('accepted-fields').map(v=>[v.id+'|'+v.field,v])),reviews=fs.existsSync(dir+'adjustment-manual-review.json')?read('adjustment-manual-review'):[],notes=[];
if(results.length!==candidates.length||new Set(results.map(b=>b.i)).size!==candidates.length)throw Error('Incomplete adjustment audit');
for(const r of results){let v=candidates[r.i],k=v.id+'|'+v.field,primary=reviews.find(x=>x.i===r.i);
 if(r.decision!=='accept'&&!primary)throw Error('Unresolved adjustment '+r.i);
 if(primary?.decision==='reject'){notes.push({title:v.title,field:v.field,reason:primary.reason});continue;}
 if(primary?.replacement)v={...v,...primary.replacement};
 let c=v.collation;if(c){if(v.count!==c.preliminaries+c.main+c.platePages||!v.sourceText.includes(c.documented))throw Error(v.title);}
 fields.set(k,{...v,audit:{decision:r.decision,primaryReview:primary?.reason||r.reason}});
}
write('accepted-fields',[...fields.values()]);write('adjustment-decisions',{independentChecks:results.length,primaryReview:reviews,unaccepted:notes});console.log('Verified metadata',fields.size,'fields');

