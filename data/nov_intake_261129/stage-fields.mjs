import fs from 'node:fs';
const d='data/nov_intake_261129/',r=n=>JSON.parse(fs.readFileSync(d+n+'.json')),w=(n,x)=>fs.writeFileSync(d+n+'.json',JSON.stringify(x,null,2)+'\n'),optional=n=>fs.existsSync(d+n+'.json')?r(n):[],v=r('decisions').filter(x=>!x.prior&&x.status!=='excluded'),norm=s=>(s||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim(),base=s=>norm(s.split(':')[0]).replace(/^(a|an|the) /,''),authors=(a,b)=>{let v=norm(b).split(' '),x=norm(a).split(' ');return norm(a)===norm(b)||x.some(k=>k.length>2&&v.at(-1)===k)||v.some(k=>k.length>2&&x.at(-1)===k);},id=o=>{let choices=v.filter(x=>base(x.title)===base(o.title)&&authors(o.author,x.author));return choices.length===1?choices[0].id:null;},key=o=>(o.id||id(o)||norm(o.title)+'|'+norm(o.author))+'|'+o.field;
const rejects=optional('metadata-manual-rejects'),bad=o=>rejects.some(z=>z.field===o.field&&z.url===o.url&&z.count===o.count&&(base(z.title)===base(o.title)||(z.id&&z.id===o.id))),accepted=r('accepted-fields').filter(o=>!bad(o));for(let o of accepted)if(!o.id)o.id=id(o);let keys=new Set(accepted.map(key)),candidates=[];
const supplementalRatings=[...optional('direct-reader-ratings'),...optional('live-reader-ratings')].filter(x=>x.service==='Amazon'&&Number.isInteger(x.count)&&/^https?:\/\/(?:www\.)?amazon\.com\//i.test(x.url)&&/(?:global ratings|[0-9,]+ ratings)/i.test(x.excerpt)).map(x=>({...x,field:'amazon',heading:x.title+' — '+x.author,sourceText:x.excerpt,retrieved:'2026-11-29'}));
for(let o of [...optional('final-corrected-fields'),...optional('two-volume-fields'),...optional('live-direct-fields'),...optional('audit-four-pending'),...optional('disaster-direct-fields'),...optional('metadata-manual-fields'),...supplementalRatings,...optional('metadata-suggestions'),...optional('secondary-citation-fields')]){let z={...o,id:o.id||id(o)};if(!z.id||!z.url||!z.sourceText||!Number.isInteger(z.count)||bad(z)||keys.has(key(z)))continue;keys.add(key(z));candidates.push(z);}w('accepted-fields',accepted);w(process.argv[2]||'audit-wave-four',candidates);console.log(accepted.length,'retained;',candidates.length,'new candidate fields');






