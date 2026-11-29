import fs from 'node:fs';
const dir='data/nov_intake_261129/',read=n=>JSON.parse(fs.readFileSync(dir+n+'.json')),write=(n,o)=>fs.writeFileSync(dir+n+'.json',JSON.stringify(o,null,2)+'\n');
const flags=read('final-preview-flags'),rejected=read('metadata-manual-rejects'),corrected=read('final-corrected-fields'),decisions=read('decisions');
for(let f of flags){let b=decisions.find(v=>v.id===f.id);if(!b)throw Error(f.title);let v=f.replacement,add={...v,title:b.title,author:b.author,id:b.id};if(v.additionalSourceText)add.sourceText+=' '+v.additionalSourceText+' '+(v.additionalEvidence||'');if(!corrected.some(x=>x.id===b.id&&x.field===v.field&&x.url===v.url))corrected.push(add);if(v.url!==f.url||v.count!==f.count)if(!rejected.some(x=>x.url===f.url&&x.field===f.field&&x.count===f.count))rejected.push({title:f.title,url:f.url,field:f.field,count:f.count,reason:f.reason});}
write('final-corrected-fields',corrected);write('metadata-manual-rejects',rejected);

