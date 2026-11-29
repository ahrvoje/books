import fs from 'node:fs';
const d='data/nov_intake_261129/',r=f=>JSON.parse(fs.readFileSync(d+f+'.json')),w=(f,x)=>fs.writeFileSync(d+f+'.json',JSON.stringify(x,null,2)+'\n'),norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/['’]/gu,'').replace(/[^a-z0-9]+/gu,' ').trim(),base=s=>norm(s.split(/:| \(/)[0]);
let p=r('prior-index'),prev=r('manual-decisions'),lines=r('more-decisions'),comm=r('comments').filter(c=>c.source!==310),m=r('mention-index'),catalog=r('../v3_review_261103/compiled'),past=new Map([...catalog.currentBooks,...catalog.exclusions].map(x=>[x.id,x])),add=r('additional'),observations=[],flag=[];
const optional=fs.existsSync(d+'civil-decisions.json')?r('civil-decisions'):[];for(const v of [...optional,...add])lines.push(v);
const seen=new Set([...add,...prev.flatMap(z=>z.observations)].map(o=>[o.source,norm(o.title),norm(o.author)].join('|'))),uni=new Map(),all=new Map(p.map(v=>[v[0],{title:v[1],author:v[2],status:v[3],oldId:v[0]}]));for(let v of [...lines,...prev])if(!v.oldId&&!v.prior)all.set(norm(v.title)+'|'+norm(v.author),v);
for(let v of all.values()){let t=base(v.title);if(!uni.has(t))uni.set(t,new Set());uni.get(t).add(norm(v.author));}
const prepared=comm.map(c=>({...c,padded:' '+norm(c.body)+' '}));
function matchSource(book,c,title){if(!c.padded.includes(' '+title+' '))return false;const words=title.split(' '),author=norm(book.author).split(' ').filter(v=>v.length>=4&&!['with','translated','edited','unknown'].includes(v));let hasLast=author.slice(-2).some(w=>c.padded.includes(' '+w+' '));let standalone=c.body.split(/\r?\n/).some(v=>norm(v)===title);let linked=(c.body.match(/https?:\/\/[^\s)]+/g)||[]).some(u=>norm(u).includes(title));
return hasLast&&words.length>=2&&title.length>=8||uni.get(title)?.size===1&&(words.length>=4&&title.length>=18||standalone&&title.length>=12&&words.length>=2||linked&&title.length>=14);}
const interesting=new Set(m.flatMap(z=>z.prior?[z.prior[0]]:[]));for(const [k,v] of all){if(v.oldId&&!interesting.has(v.oldId)&&base(v.title).length<16)continue;const t=base(v.title);if(!t||t.length<8)continue;const old=v.oldId?past.get(v.oldId):undefined;for(const c of prepared){if(seen.has([c.source,norm(v.title),norm(v.author)].join('|'))||!matchSource(v,c,t))continue;
if([304,305,307,318,319,321].includes(c.source))continue;
if(v.oldId){const known=m.find(z=>z.prior?.[0]===v.oldId&&z.mentions.some(y=>y.source===c.source&&y.url===c.url));if(!known)continue;}
// An isolated negative claim or a comparison requires separate assessment.
if(/\b(debunk|deceiv|factually|falsif|unreliab|inaccura|fabricat|discredit|propaganda|plagiar|pseudoscien|poorly researched|mislead|disprov|made up|unsupported|criticized|criticised|heavy editing|overrated|incorrect|fictionali[sz]ed)/i.test(c.body)){flag.push([c.source,c.i,v.title,c.url]);continue;}
let obs={source:c.source,nomination:c.url,loc:c.i,title:v.title,author:v.author,status:v.status,oldId:v.oldId};
if(obs.status==='excluded'){obs.rule=v.rule||old?.exclusion||v.observations?.[0]?.rule||'Existing hard exclusion';obs.basis=v.basis||old?.reason||v.observations?.[0]?.basis||'The identified work retains its documented exclusion.';}
else{let focus=v.review?.focus||old?.densityAssessment?.learning||old?.criteria?.find(x=>x.code==='M')?.assessment||old?.reason||v.observations?.[0]?.note;if(!focus)continue;obs.note='The named work and its context were matched against this source. '+focus+' The source adds a citation; it supplies no new check on the claims behind the recorded criterion judgments.';}
seen.add([c.source,norm(v.title),norm(v.author)].join('|'));observations.push(obs);
}}
w('cross-credits',observations);w('cross-credit-flags',flag);w('additional',[...add,...observations]);console.log('Cross-source observations',observations.length,'flagged',flag.length);
