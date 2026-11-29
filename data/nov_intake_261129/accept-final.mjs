import fs from 'node:fs';
const d='data/nov_intake_261129/',read=n=>JSON.parse(fs.readFileSync(d+n+'.json')),w=(n,v)=>fs.writeFileSync(d+n+'.json',JSON.stringify(v,null,2)+'\n'),rows=read('audit-wave-final'),audit=read('audit-wave-final-results'),accepted=read('accepted-fields'),rejected=read('metadata-manual-rejects'),resolutions=['a','b','c'].flatMap(k=>read('final-audit-resolution-'+k)),key=o=>o.id+'|'+o.field,keys=new Set(accepted.map(key)),notes=[];
if(rows.length!==audit.length||new Set(audit.map(x=>x.i)).size!==rows.length)throw Error('Incomplete field audit');
for(const row of audit){
 const o=rows[row.i],flags=resolutions.filter(x=>x.i===row.i);
 if(row.decision!=='accept'&&flags.length!==1)throw Error('Unresolved '+row.i);
 const r=flags[0],denied=rejected.some(x=>x.url===o.url&&x.field===o.field&&x.count===o.count&&(x.id===o.id||x.title.split(':')[0].toLowerCase()===o.title.split(':')[0].toLowerCase()));
 if(r||denied)notes.push({i:row.i,title:o.title,field:o.field,originalDecision:row.decision,review:r||'Excluded on primary evidence'});
 if(denied||r?.replacement||r?.decision==='reject'||keys.has(key(o)))continue;
 accepted.push({...o,audit:{decision:row.decision,primaryReview:r?.reason||row.reason}});keys.add(key(o));
}
w('accepted-fields',accepted);w('final-audit-notes',notes);console.log('Validated fields',accepted.length,'resolved flags',notes.length);


