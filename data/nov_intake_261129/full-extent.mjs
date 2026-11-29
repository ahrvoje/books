import fs from 'node:fs';
const d='data/nov_intake_261129/',read=n=>JSON.parse(fs.readFileSync(d+n+'.json')),write=(n,v)=>fs.writeFileSync(d+n+'.json',JSON.stringify(v,null,2)+'\n'),fields=read('accepted-fields'),sources=read('audit-wave-final'),workers=read('audit-wave-final-results'),overrides=['a','b','c'].flatMap(l=>fs.existsSync(d+'final-audit-resolution-'+l+'.json')?read('final-audit-resolution-'+l):[]);
const key=z=>z.id+'|'+z.field,queue=new Map();
for(let r of overrides.filter(z=>z.replacement)){let b=sources[r.i],z={...b,...r.replacement};if(z.additionalSourceText&&!z.sourceText.includes(z.additionalSourceText))z.sourceText+=' '+z.additionalSourceText;queue.set(key(z),z);}
function roman(s){
 const dict={i:1,v:5,x:10,l:50,c:100,d:500,m:1000};
 if(!/^(?=[mdclxvi]+$)m{0,3}(?:cm|cd|d?c{0,3})(?:xc|xl|l?x{0,3})(?:ix|iv|v?i{0,3})$/.test(s))return 0;
 return [...s].reduce((sum,x,i)=>sum+(dict[x]<dict[s[i+1]]?-1:1)*dict[x],0);
}
for(const o of fields.filter(z=>z.field==='pages'&&!queue.has(key(z)))){
 const body=o.sourceText||'',re=/\b([ivxlcdm]{1,10}),\s*(\d{1,4})\s+(?:pages|p\.)(?:,\s*\[?(\d{1,3})\]?\s+(?:unnumbered\s+)?(?:pages|p\.)\s+of\s+plates)?/gi;
 const found=[...body.matchAll(re)].filter(m=>Number(m[2])===o.count&&roman(m[1].toLowerCase())>0);
 if(!found.length)continue;
 const match=found.sort((a,b)=>b[0].length-a[0].length)[0],prelim=roman(match[1].toLowerCase()),plates=Number(match[3]||0),main=o.count;
 let total=main+prelim+plates,description='Library collation '+match[0]+'. The documented numbered sequences'+(plates?' and separate plate pages':'')+' total '+prelim+' + '+main+(plates?' + '+plates:'')+' = '+total+' pages.';
 queue.set(key(o),{...o,count:total,format:o.format+'; full cataloged extent',sourceText:description+'\n'+body,collation:{roman:match[1],preliminaries:prelim,main,platePages:plates,documented:match[0]}});
}
write('audit-final-adjustments',[...queue.values()]);console.log('Final extent and evidence corrections',queue.size);

