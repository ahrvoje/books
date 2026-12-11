import fs from 'node:fs';
const path='data/dec_intake_261211/raw/',lines=n=>fs.readFileSync(path+n,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const qs=JSON.parse(fs.readFileSync(path+'new-queue.json')),lookup=new Map(lines('remaining-bibliography.jsonl').map(x=>[x.key,x])),parsed=new Map(lines('bibliographic-extracts.jsonl').map(x=>[x.key,x]));
for(let i=+process.argv[2];i<=+process.argv[3];i++){let b=qs[i],v=parsed.get(b.key),hits=lookup.get(b.key)?.hits||[];
console.log(i,b.title.split(':')[0],(v?.author||b.author||hits[0]?.title||'').slice(0,55),v?.firstYear||'',v?.genre||'',(v?.subject||b.ctx||hits[0]?.text||'').replace(/\s+/g,' ').slice(0,220));}
