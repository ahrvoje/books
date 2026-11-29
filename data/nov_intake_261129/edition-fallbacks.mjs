import fs from 'node:fs';
const dir='data/nov_intake_261129/',load=n=>JSON.parse(fs.readFileSync(dir+n+'.json')),opt=n=>fs.existsSync(dir+n+'.json')?load(n):[],recs=new Map(load('additions').recommended.map(b=>[b.id,b])),known=new Set(load('purchase-links-attempts').filter(v=>v.resolved).map(v=>v.id)),result=new Map(),rank=b=>/paperback|softcover|softback/i.test(b.format)?0:/hardcover|hardback|cloth/i.test(b.format)?1:2;
const norm=s=>String(s||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim(),base=s=>norm(s.split(':')[0]),key=(t,a)=>base(t)+'|'+norm(a),byKey=new Map([...recs].map(([id,b])=>[key(b.title,b.author),b])),validISBN=s=>/^97[89]\d{10}$/.test(s)&&[...s].reduce((n,x,i)=>n+(i%2?3:1)*+x,0)%10===0;
function take(v){if(known.has(v.id)||!recs.has(v.id))return;let last=result.get(v.id);if(!last||rank(v)<rank(last)||(rank(v)===rank(last)&&v.asin&&!last.asin))result.set(v.id,v);}
for(let x of load('accepted-fields').filter(v=>v.field==='pages'&&recs.has(v.id))){
 let tokens=String(x.edition||'').match(/\b(?:978|979)\d{10}\b/g),only=[...new Set(tokens||[])];if(only.length!==1||!validISBN(only[0])||!(/hardback|hardcover|paperback|softcover|print volume|cloth/i.test(x.format)))continue;
 let isbn=only[0],b=recs.get(x.id);if(/spanish edition|german edition|french edition|abridged|audiobook/i.test(x.format))continue;
 take({...b,isbn,format:x.format.split(';')[0],url:'https://www.amazon.de/s?k='+isbn,evidenceURL:x.url,sourceText:x.heading+' | '+x.format+' | ISBN '+isbn,method:'ISBN search for the documented print edition'});
}
function readEditions(b,url,body){
 if(!/goodreads\.com\/work\/editions\//.test(url))return;
 const surname=norm(b.author.replace(/\(editor\)/ig,'').split(/;| and |, /)[0]).split(' ').at(-1),lines=body.split(/\r?\n/).map(v=>v.trim()),intitle=t=>base(t).replace(/\s+(?:hardcover|paperback|kindle edition|ebook)$/,'')===base(b.title);
 for(let i=0;i<lines.length;i++){if(lines[i]!=='ASIN:')continue;let asin=lines[i+1]?.trim();if(!/^[0-9A-Z]{10}$/.test(asin))continue;let block=lines.slice(Math.max(0,i-13),i).join('\n'),aft=lines.slice(i+2,i+7).join('\n');if(!/Edition language:\s*(English|Croatian)\b/i.test(aft))continue;
 let authors=block.split(/Author\(s\):/i).at(-1).split('ISBN:')[0];if(!(' '+norm(authors)+' ').includes(' '+surname+' '))continue;
 let found=block.split('\n').find(t=>/\((Paperback|Hardcover|Mass Market Paperback|Kindle Edition)\)$/i.test(t)&&intitle(t.replace(/\s*\([^)]+\)\s*$/,'')));if(!found||/abridged|study guide|summary of/i.test(block))continue;
 let format=found.match(/\(([^)]+)\)$/)[1],isbn=block.match(/ISBN:\s*(97[89]\d{10})/)?.[1];if(isbn&&!validISBN(isbn))continue;
 take({...b,isbn,asin,format,url:'https://www.amazon.de/dp/'+asin,evidenceURL:url,sourceText:found+' | '+authors.trim().replace(/\s+/g,' ').slice(0,130)+' | ASIN '+asin+' | '+aft.match(/Edition language:\s*(English|Croatian)/i)[1],method:'Goodreads identifies the edition and ASIN; German listing unconfirmed'});
 }
}
for(let f of fs.readdirSync(dir+'raw/metadata')){const d=JSON.parse(fs.readFileSync(dir+'raw/metadata/'+f));for(let [t,a] of d.books||[]){let b=byKey.get(key(t,a));if(b&&!known.has(b.id))for(let c of d.citations||[])readEditions(b,c.url,c.content||'');}}
for(const n of ['publisher-print-fallbacks','library-edition-fallbacks','edition-closeout'])for(let z of opt(n))take(z);
fs.writeFileSync(dir+'purchase-edition-fallbacks.json',JSON.stringify([...result.values()],null,2)+'\n');console.log('Documented edition fallbacks',result.size);


