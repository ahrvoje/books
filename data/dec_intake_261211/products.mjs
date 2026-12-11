import fs from 'node:fs/promises';
const rows=JSON.parse(await fs.readFile(new URL('new-reviews.json',import.meta.url)));
const output=new URL('amazon-direct.json',import.meta.url);
const results=JSON.parse(await fs.readFile(output,'utf8').catch(()=>'[]'));
const attempted=new Set(results.map(r=>r.id));
const pending=rows.filter(b=>/^978\d{10}$/.test(b.isbn)&&!attempted.has(b.id));
async function worker(){
 while(pending.length){
 const b=pending.shift();
 const part=b.isbn.slice(3,12),check=(11-[...part].reduce((s,c,i)=>s+(10-i)*Number(c),0)%11)%11;
 const asin=b.buy||part+(check===10?'X':check);
 for(const market of ['de','co.uk','com']){
  const url='https://www.amazon.'+market+'/dp/'+asin;
  try{
   const r=await fetch(url,{signal:AbortSignal.timeout(9000)}), h=await r.text();
   const title=h.match(/id="productTitle"[^>]*>([\s\S]*?)<\/span>/)?.[1]?.trim();
   const count=h.match(/id="acrCustomerReviewText"[^>]*>([\s\S]*?)<\/span>/)?.[1]?.replace(/<[^>]+>/g,'').trim();
   const author=h.match(/id="bylineInfo"[^>]*>([\s\S]*?)<\/div>/)?.[1]?.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,600);
   const stars=h.match(/id="acrPopover"[^>]*title="([^"]+)"/)?.[1];
   const aggregate=h.match(/([\d,]+) global ratings/i)?.[0];
   const link=h.match(/rel="canonical"[^>]*href="([^"]+)/)?.[1];
   results.push({id:b.id,url,status:r.status,title,count,link,author,stars,aggregate});
   if(title&&count&&link?.includes(asin))break;
  }catch{results.push({id:b.id,url,status:'unavailable'});}
 }
 }
}
await Promise.all([worker(),worker()]);
await fs.writeFile(output,JSON.stringify(results,null,2));
console.log('Product pages identified:',results.filter(x=>x.title).length);
