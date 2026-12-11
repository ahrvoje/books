import fs from 'node:fs';
const dir='data/dec_intake_261211/',read=f=>JSON.parse(fs.readFileSync(dir+f)),write=(f,v)=>fs.writeFileSync(dir+f,JSON.stringify(v,null,2)+'\n');
const q=read('raw/prior-evidence.json'), notes=read('reassessments.json'), ex=read('exclusion-decisions.json'), newer=read('new-reviews.json'), grants=fs.existsSync(dir+'verified-source-ids.json')?read('verified-source-ids.json'):{};
const originals=JSON.parse(fs.readFileSync('data/metafinish_261211/compiled.json'));const old=new Map(originals.exclusions.map(b=>[b.id,b]));
for(const line of fs.readFileSync(0,'utf8').trim().split(/\r?\n/)){
 if(!line.trim())continue;const [number,...words]=line.trim().split(' '),[ix,id,title,author,status,ss]=q[+number];const reason=words.join(' ');if(!reason)throw Error(title);
 const union=a=>[...new Set([...a,...ss])].sort((a,b)=>a-b);
 if(status==='excluded'){const b=ex.find(x=>x.old===id||x.title===title&&x.author===author);if(b)b.ids=union(b.ids);else ex.push({old:id,title,author,rule:old.get(id)?.exclusion||'H2',ids:union([]),note:reason});continue;}
 const v=newer.find(x=>x.id===id);if(v){v.ids=union(v.ids);continue;}
 notes[id]=reason;grants[id]=union(grants[id]||[]);
}
write('reassessments.json',notes);write('exclusion-decisions.json',ex);write('new-reviews.json',newer);write('verified-source-ids.json',grants);
