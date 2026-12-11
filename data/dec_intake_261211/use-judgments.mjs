import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='data/dec_intake_261211/',read=f=>JSON.parse(fs.readFileSync(dir+f)),write=(f,v)=>fs.writeFileSync(dir+f,JSON.stringify(v,null,2)+'\n');
const extracts=f=>fs.readFileSync(dir+'raw/'+f,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const queue=read('raw/new-queue.json'),cit=new Map(extracts('remaining-bibliography.jsonl').map(x=>[x.key,x])),parsed=new Map(extracts('bibliographic-extracts.jsonl').map(x=>[x.key,x]));
const manifest=read('sources.json'),previous=read('new-reviews.json'),excluded=read('exclusion-decisions.json'),accepted=read('verified-source-ids.json'),priorNotes=read('reassessments.json');
const catalog=read('compiled.json'),catalogBooks=new Map([...catalog.currentBooks,...catalog.exclusions].map(b=>[b.id,b])),norm=s=>s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
const cards=fs.readFileSync(dir+'judgments.txt','utf8').trim().split(/\r?\n/);const seen=new Set(),pending=[];
for(const line of cards){
 if(!line.trim()||line.startsWith('#'))continue;
 const fields=line.split('|'),[index,year,flags,points,note,by,customUrl]=fields;const item=queue[Number(index)];if(!item||seen.has(index))throw Error('Missing or duplicated work '+index);seen.add(index);
 const p=parsed.get(item.key)||{}, hits=cit.get(item.key)?.hits||[];
 const author=by||item.author||p.author||'';
 const sources=item.ids.map(n=>manifest.find(s=>s.id===n).url);
 const name=author.split(/,|;| and | with /)[0].trim().split(/\s+/).at(-1)||'';
 const matchesWork=hit=>hit&&norm(hit.title+' '+hit.text).includes(norm(item.title.split(':')[0]))&&name&&norm(hit.title+' '+hit.text).includes(norm(name));
 const workHit=[hits[p.si],...hits].find(matchesWork);
 const evidence=[...new Set([customUrl,workHit?.url,...sources].filter(Boolean))];
 if(flags.startsWith('=')){const id=flags.slice(1),b=catalogBooks.get(id);if(!b)throw Error(id);const union=arr=>[...new Set([...arr,...item.ids])].sort((a,b)=>a-b);
  if(b.status==='excluded'){const x=excluded.find(x=>x.old===id||x.title===b.title&&x.author===b.author);if(x)x.ids=union(x.ids);else excluded.push({old:id,title:b.title,author:b.author,rule:b.exclusion,note,ids:item.ids});}
  else {let row=previous.find(x=>x.id===id);if(row)row.ids=union(row.ids);else{priorNotes[id]=note;accepted[id]=union(accepted[id]||[]);}} continue;}
 if(flags==='skip')continue;
 if(!author||author==='Unknown'||author==='null'){pending.push([index,item.title,'author']);continue;}
 const title=item.title,identity='dec-'+crypto.createHash('sha256').update(title+'|'+author).digest('hex').slice(0,12);
 if(flags.startsWith('H')){let x=excluded.find(v=>v.title===title&&v.author===author);if(!x)excluded.push({title,author,rule:flags,note:note+' '+evidence[0],ids:item.ids});else {x.ids=[...new Set([...x.ids,...item.ids])];x.note=note+' '+evidence[0];}continue;}
 const yr=year==='*'?p.firstYear:Number(year);
 if(!Number.isInteger(yr)||yr<1||yr>2026){pending.push([index,title,'year']);continue;}
 if(!/^[0-9A]{10}$/.test(points))throw Error('Invalid criterion scale '+index);
 const weights=[20,17,15,12,10,9,7,5,3,2];let raw=[...points].map((n,i)=>parseInt(n,16)*weights[i]/10);
 const rule=flags.split(',');let end=rule.find(v=>/^e-?\d+$/.test(v));let veto=rule.find(v=>/^V\d+$/.test(v));
 const record={id:identity,title,author,year:yr,raw,ids:item.ids,reason:note,density:'The assessment uses the named source material and available bibliographic descriptions. '+(raw[4]>=7?'The cases identified above cover distinct constraints or examples.':'The available evidence gives limited grounds for a stronger estimate of sustained learning.')+' Confidence in whole-book density is low.',evidence,T11:rule.includes('a')?-10:0,T12:rule.includes('b')?-10:0,confidence:'low',...(veto?{veto}:{}),...(end?{end:Number(end.slice(1))}:{})};
 const hit=hits[p.pi];const pg=Number(p.pg);const isbn=String(p.isbn??'').replace(/[- ]/g,'');
 const pagesInText=pg>0&&hit&&new RegExp('(?:\\b'+pg+'\\s*(?:pages|pp\\b)|(?:pages|length|extent)\\D{0,14}'+pg+'\\b)','i').test(hit.text||'');
 if(pagesInText&&matchesWork(hit)&&/^97[89]\d{10}$/.test(isbn)&&hit.text.replace(/[- ]/g,'').includes(isbn)&&/hardcover|hardback|paperback/i.test(p.format||'')&&!/amazon\.|goodreads\.com/.test(hit.url)){
 record.pg=pg;record.isbn=isbn;record.edurl=hit.url;record.format=p.format;}
 if(record.isbn?.startsWith('978')){const a=record.isbn.slice(3,12),k=(11-[...a].reduce((s,c,i)=>s+(10-i)*Number(c),0)%11)%11;record.buy=a+(k===10?'X':k);}
 if(customUrl?.includes('amazon.com/dp/'))record.buy=customUrl.split('/').pop();
 const j=previous.findIndex(b=>b.id===identity);if(j<0)previous.push(record);else previous[j]=record;
}
write('new-reviews.json',previous);write('exclusion-decisions.json',excluded);write('verified-source-ids.json',accepted);write('reassessments.json',priorNotes);write('raw/metadata-holds.json',pending);
console.log('Decisions',seen.size,'pending metadata',pending.length);
