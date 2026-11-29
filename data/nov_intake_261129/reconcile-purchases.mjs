import fs from 'node:fs';
import assert from 'node:assert/strict';
import {editionAuthor} from './edition-credits.mjs';
const root='data/nov_intake_261129/',read=n=>JSON.parse(fs.readFileSync(root+n+'.json')),optional=n=>fs.existsSync(root+n+'.json')?read(n):[],write=(n,v)=>fs.writeFileSync(root+n+'.json',JSON.stringify(v,null,2)+'\n');
const originals=read('purchase-links-attempts').map(v=>({...v,author:editionAuthor(v.id,v.author)})),byId=new Map(originals.map(x=>[x.id,x])),byName=new Map(originals.map(x=>[x.title+'|'+x.author,x])),confirmed=new Map(),fallbacks=new Map();
const normalize=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]/g,''),proof=(z,name)=>z.verificationMethod||z.verification||z.method||z.evidenceKind||name;
function rank(z){const t=z.format||'';return [/(?:paperback|softback|softcover)/i.test(t)?0:/(?:hardcover|hardback|cloth)/i.test(t)?1:/kindle|ebook|e-book/i.test(t)?2:3,z.url.includes('amazon.de/')?0:1,z.proofSource==='retailer'?0:z.proofSource==='publisher'?1:2];}
function better(z,y){const a=rank(z),b=rank(y);for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]<b[i];return false;}
function add(row,name,tier){const work=byId.get(row.id)||byName.get(row.title+'|'+row.author);assert(work,'Unknown purchase work '+row.title+' '+row.author);
 assert.equal(normalize(work.title),normalize(row.title),'Purchase title mismatch '+work.title);assert.equal(normalize(work.author),normalize(editionAuthor(work.id,row.author)),'Purchase author mismatch '+work.title);
 let zz={...row,id:work.id,title:work.title,author:work.author,verificationMethod:proof(row,name),proofSource:tier};
 assert(/^https?:\/\/(?:www\.)?amazon\.(?:com|de)\//i.test(zz.url)&&row.evidenceURL&&row.sourceText&&row.format,work.title+' incomplete proof');
 if(tier!=='bibliography'){
  const target=new URL(zz.url),product=target.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:\/|$)/i);
  assert(product,work.title+' lacks an edition-specific product target');
  zz.url='https://www.'+target.hostname.replace(/^www\./,'')+'/dp/'+product[1].toUpperCase();
 }
 const out=tier==='bibliography'?fallbacks:confirmed,existing=out.get(work.id);if(!existing||better(zz,existing))out.set(work.id,zz);
}
for(const v of read('purchase-links-verified'))add(v,'retailer record or exact-ISBN retailer and library records','retailer');
for(const v of optional('purchase-credited-editions'))add(v,'retailer and publisher edition identifiers','retailer');
for(const v of optional('purchase-edition-closeout'))add(v,'matching ISBN on a retailer or book-service record',v.proofSource);
for(const v of optional('purchase-post-audit')){const host=new URL(v.evidenceURL).hostname;const tier=/^(?:www\.)?amazon\.(?:com|de)$/i.test(host)?'retailer':/kirkusreviews\.com$|goodreads\.com$/.test(host)?'bibliographic-link':'publisher';add(v,'saved '+tier+' edition evidence',tier);}
for(const n of ['purchase-publisher-community','purchase-publisher-editorial','purchase-publisher-extra'])for(const v of optional(n))add(v,'publisher-confirmed retail link or vendor identifier','publisher');
for(const v of optional('publisher-print-fallbacks').filter(v=>v.retailerURLVerified))add(v,'Goodreads edition contains specific retailer link','bibliographic-link');
for(const v of optional('purchase-edition-fallbacks'))add(v,'bibliographic edition only','bibliography');
const attempts=originals.map(v=>{let z=confirmed.get(v.id),f=fallbacks.get(v.id);if(z){let row={...v,resolved:true,url:z.url,format:z.format,evidenceURL:z.evidenceURL,proofSource:z.proofSource,verificationMethod:z.verificationMethod};if(!v.resolved)delete row.note;return row;}return f?{...v,note:'The bibliographic record identifies a specific edition. Its Amazon storefront listing remains unconfirmed.',bibliographicFallback:{url:f.url,format:f.format,evidenceURL:f.evidenceURL,method:f.verificationMethod}}:v;});
write('purchase-complete',Array.from(confirmed.values()));write('purchase-complete-attempts',attempts);write('purchase-fallback-selection',Array.from(fallbacks.values()).filter(v=>!confirmed.has(v.id)));console.log('Confirmed retail targets',confirmed.size,'by source',Object.entries(Object.groupBy([...confirmed.values()],x=>x.proofSource)).map(([k,v])=>[k,v.length]),'edition-only fallbacks',attempts.filter(z=>z.bibliographicFallback).length);




