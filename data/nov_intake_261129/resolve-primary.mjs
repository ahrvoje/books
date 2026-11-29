import fs from 'node:fs';
const d='data/nov_intake_261129/',get=n=>JSON.parse(fs.readFileSync(d+n+'.json')),opt=n=>fs.existsSync(d+n+'.json')?get(n):[],write=(n,o)=>fs.writeFileSync(d+n+'.json',JSON.stringify(o,null,2)+'\n');
let accepted=get('accepted-fields'),replace=opt('final-corrected-fields'),rejects=get('metadata-manual-rejects'),decisions=get('decisions');
const banned=(x,z)=>x.field===z.field&&x.url===z.url&&x.count===z.count;
let flags=opt('final-primary-flags');for(let z of get('verified-print-totals')){let old=accepted.find(v=>v.title===z.title&&v.field===z.field);if(old&&!banned(old,z))flags.push({...old,reason:'Publisher or full library print extent available in place of main numbered extent.',replacement:z});}
for(let f of flags){let old=accepted.find(v=>banned(v,f));if(!old)continue;let z=f.replacement?{...old,...f.replacement}:null;if(z){let current=decisions.find(o=>o.id===z.id)||decisions.find(o=>o.id===old.id)||decisions.find(o=>o.title===old.title);if(!current)throw Error(old.title);z.id=current.id;z.author=current.author;delete z.audit;if(!replace.some(v=>banned(v,z)))replace.push(z);}if(!z||!banned(old,z)){if(!rejects.some(v=>banned(v,old)))rejects.push({title:old.title,field:old.field,count:old.count,url:old.url,reason:f.reason});}accepted=accepted.filter(v=>!banned(v,old));}
write('final-corrected-fields',replace);write('accepted-fields',accepted);write('metadata-manual-rejects',rejects);console.log('Retained',accepted.length,'primary corrections',replace.length);


