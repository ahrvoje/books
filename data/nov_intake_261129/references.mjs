import fs from 'node:fs';
const dir='data/nov_intake_261129',r=n=>JSON.parse(fs.readFileSync(dir+'/'+n)),q=r('prior-index.json'),comments=r('comments.json'),norm=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/&/g,' and ').replace(/['’\.]/g,'').replace(/[^a-z0-9]+/g,' ').trim(),bySource=new Map();
const works=q.map(([id,title,author,status])=>{const stems=[...new Set([title,title.split(/:| — | \(/)[0]].map(norm))].filter(x=>x.length>=3);const names=norm(author||'').split(' ').filter(x=>x.length>2);return {id,title,author,status,stems,names};});
for(const cm of comments){let sample=' '+norm(cm.body)+' ',hits=[];for(const w of works){let t=w.stems.find(x=>sample.includes(' '+x+' '));if(!t)continue;let authorHit=w.names.some(n=>sample.includes(' '+n+' '));let confident=authorHit||t.length>=20||t.split(' ').length>=4;
 hits.push({id:w.id,title:w.title,author:w.author,match:t,authorHit,confident});}
 hits=hits.filter(x=>!hits.some(y=>y!==x&&y.match.length>x.match.length&&(' '+y.match+' ').includes(' '+x.match+' ')&&!x.authorHit));
 if(!bySource.has(cm.source))bySource.set(cm.source,[]);bySource.get(cm.source).push({location:cm.location,hits});
}
fs.writeFileSync(dir+'/prior-mentions.json',JSON.stringify(Object.fromEntries(bySource)));
for(const [s,rows] of bySource)console.log(s,rows.length,new Set(rows.flatMap(x=>x.hits.filter(h=>h.confident).map(h=>h.id))).size);
