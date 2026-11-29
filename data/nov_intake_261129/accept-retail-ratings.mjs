import fs from 'node:fs';
import assert from 'node:assert/strict';
const d='data/nov_intake_261129/',read=n=>JSON.parse(fs.readFileSync(d+n+'.json')),a=read('accepted-fields'),obs=read('retail-rating-fields'),r=read('retail-rating-results');
assert.equal(obs.length,r.length);for(let i=0;i<obs.length;i++){let x=obs[i],result=r.find(v=>v.i===i);
 if(result?.decision!=='accept')continue;assert(new RegExp('\\b'+x.count.toLocaleString('en-US')+'\\s+global ratings','i').test(x.sourceText));let prev=a.find(b=>b.id===x.id&&b.field==='amazon');if(prev){assert.equal(prev.count,x.count);continue;}a.push({...x,audit:{decision:'accept',primaryReview:result.reason}});}
fs.writeFileSync(d+'accepted-fields.json',JSON.stringify(a,null,2)+'\n');console.log('Verified fields',a.length);

