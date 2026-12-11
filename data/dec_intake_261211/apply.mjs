import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {bonusValues,format} from '../../site/model.mjs';
const d='data/dec_intake_261211/',tmp='node_modules/.dec-intake-baseline/',date='2026-12-11',stamp='261211_1854';
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''),json=p=>JSON.parse(read(p)),write=(p,x)=>fs.writeFileSync(p,typeof x==='string'?x:JSON.stringify(x,null,2)+'\n');
fs.mkdirSync(tmp,{recursive:true});
for(const f of ['SOURCES.md','RECOMMENDED_BOOKS.md','VETOED_BOOKS.md','site/editions.json','site/reference-pages.json','site/exclusion-categories.json']){
 const dest=tmp+path.basename(f);if(!fs.existsSync(dest))fs.writeFileSync(dest,execFileSync('git',['show','a27eed2a0:'+f],{maxBuffer:64*1024*1024}));
}
const baseline=f=>read(tmp+path.basename(f));
const c=json('data/metafinish_261211/compiled.json'),src=json(d+'sources.json'),inv=json(d+'inventory.json'),matches=json(d+'possible-matches.json');
const notes={...json(d+'reassessments.json'),...json(d+'hn-reviews.json')},hn=Object.keys(json(d+'hn-reviews.json'));
const editions=JSON.parse(baseline('site/editions.json')),refs=JSON.parse(baseline('site/reference-pages.json')),cats=JSON.parse(baseline('site/exclusion-categories.json')),enrich=json('site/enrichment.json').books;
const oldBooks=new Map(c.currentBooks.map(x=>[x.id,x])),oldEx=new Map(c.exclusions.map(x=>[x.id,x]));
const reviewed=[],excluded=[],newRows=json(d+'new-reviews.json'),products=json(d+'amazon-direct.json'),changes=new Map();
const source=id=>src.find(s=>s.id===id),report=id=>'analysis/analysis_'+source(id).short+'_'+stamp+'.md';
const fmt=format,esc=s=>String(s??'').replaceAll('|','&#124;').replace(/\s+/g,' ').trim(),link=(t,u)=>'['+esc(t)+']('+u+')';
const numbers=a=>[...new Set(a)].sort((a,b)=>a-b);
const grid=(head,rows)=>'| '+head.join(' | ')+' |\n|'+head.map(()=>'---').join('|')+'|\n'+rows.map(row=>'| '+row.map(esc).join(' | ')+' |').join('\n')+'\n';
const weights=[20,17,15,12,10,9,7,5,3,2],codes='E S U M D R F A N P'.split(' '),names=['Evidence','Systems integration','Strategic utility','Mechanism','Density','Durability','Domain fit','Authority','Narrative','Precision'];
const extras={witt:[324],"rem-u0845":[324,331],g0435:[324],q0048:[324],g0952:[341],q0611:[331],"shelf-70e42bb1acde":[323],"nov-eab5ccccf8cf":[326,331,332,333],"nov-e9f75698272d":[326,330,332],"nov-c0c0d6c531ca":[327],q0371:[343],q0204:[336],west:[336],g0576:[336],nc6f4977644:[336]};
for(const id of hn)extras[id]=numbers([334,...(matches[id]?.hits||[]).map(h=>h[0])]);
const verifiedIds=json(d+'verified-source-ids.json');
for(const id of Object.keys(notes)){
 const b=oldBooks.get(id);assert(b,id);
 const ids=numbers([...(extras[id]||verifiedIds[id]||matches[id].hits.map(h=>h[0])),...(verifiedIds[id]||[])]);
 reviewed.push({b,ids,reason:notes[id],prior:b.reviewAnchor||b.currentReview,old:b.total,oldSources:[...b.sources]});
}
const productKey=s=>s.normalize('NFKD').toLowerCase().replace(/&amp;/g,'and').replace(/[^a-z0-9]/g,'');
for(const v of newRows){
 const surname=v.author.split(/,|;| with | and /i)[0].split(/\s+/).at(-1);
 const candidates=products.filter(x=>x.id===v.id&&x.title&&x.author&&x.link?.endsWith(x.url.split('/').at(-1))&&productKey(x.title).includes(productKey(v.title.split(':')[0]))&&productKey(x.author).includes(productKey(surname)));
 const a=candidates.find(x=>/^\([\d,]+\)$/.test(x.count))||candidates[0];
 const n=a?.count?.match(/^\(([\d,]+)\)$/)?.[1];
 const am=v.amazonObservation??(n?{count:Number(n.replaceAll(',','')),url:a.url,asin:a.url.split('/').at(-1),marketplace:new URL(a.url).hostname,retrieved:date,confidence:'high',status:'Product aggregate next to the stars. Retrieved '+date+'.'}:{count:null,url:null,status:'Unknown after public product lookup. O15 fallback 0.'});
 const purchase=a?.url||(v.buy?'https://www.amazon.de/dp/'+v.buy:'https://www.amazon.de/s?k='+encodeURIComponent(v.title+' '+v.author));
 const b={id:v.id,title:v.title,author:v.author,year:v.year,firstYear:v.year,entryDate:date,raw:v.raw,periodEnd:v.end??null,yearConfidence:v.confidence==='low'?'low':v.id==='dec-worlds'?'moderate':'high',periodConfidence:v.end?'moderate':'high',periodNote:v.end?'Central period ends in '+v.end+'.':'Cross-period or general account.',status:v.veto?'vetoed':'recommended',veto:v.veto||null,vetoConfidence:v.veto?(v.confidence==='low'?'moderate':'high'):null,vetoReason:v.veto?v.reason:null,T11:v.T11||0,T12:v.T12||0,evidence:v.evidence,reason:v.reason,confidence:v.confidence||'moderate',scoreConfidence:v.confidence||'moderate',densityAssessment:{confidence:['dec-ball','dec-venus','dec-quake'].includes(v.id)?'moderate':'low',learning:v.density,refs:v.evidence},reader:v.reader||(a?.stars&&am.count!=null?'[Amazon '+a.stars.split(' ')[0]+'/5 · '+am.count+']('+a.url+')':'Unknown'),purchaseUrl:purchase,titleCell:link(v.title,purchase),format:a?.author?.split('Format:').at(1)?.trim()||'Edition search or ISBN link, stock unverified',amazon:am,sources:[]};
 if(v.pg)editions[b.id]={id:v.isbn,format:v.format||'hardcover',language:'English',pages:v.pg,year:null,url:v.edurl||v.evidence[0],confidence:'high',retrieved:date};
 refs[b.id]=v.ranges?{pages:v.ranges.reduce((a,[x,y])=>a+y-x+1,0),url:v.refurl,ranges:v.ranges.map(([start,end])=>({start,end,label:'Notes or bibliography'})),edition:{id:v.estimate?v.refurl:v.isbn},confidence:'high',sameEditionAsPG:!v.estimate,limitation:v.estimate?'Edition match unconfirmed.':'Documented inclusive pages.'}:{pages:null,url:null,ranges:[],edition:null,confidence:'unknown',sameEditionAsPG:false,reason:'No verified reference-page range. RD fallback 0.'};
 c.currentBooks.push(b);reviewed.push({b,ids:v.ids,reason:v.reason,oldSources:[]});
}
for(const z of reviewed){
 if(z.b.id==='q0611'){
  z.b.raw[4]=5.5;
  z.b.densityAssessment={confidence:'moderate',learning:z.reason,refs:[source(331).url]};
  if(z.b.notes)z.b.notes[4]=z.reason;
  z.revision='Density changes from 7 to 5.5 linear points. The new reader gives a specific account of which chapters reward reading and which add little. Other criterion estimates remain unchanged.';
 }
 const b=z.b,pg=(enrich[b.id]?.edition||editions[b.id]),rp=refs[b.id],sources=numbers([...b.sources,...z.ids]);
 b.evidence=[...new Set([...(b.evidence||[]),...z.ids.map(id=>source(id).url)])];
 const bonus=bonusValues(sources.length,pg?.pages??null,rp.pages);b.bonuses={REL:bonus.REL??0,RD:bonus.RD??0};b.sources=b.sourceIds=sources;
 b.bonusAssessment={...b.bonusAssessment,sources:sources.length,pages:pg?.pages??null,referencePages:rp.pages,pageEdition:pg?.id??null,referenceEdition:rp.edition?.id??null,ratio:pg?.pages&&rp.pages!==null?rp.pages/pg.pages:null,sameEdition:rp.sameEditionAsPG,confidence:!pg||rp.pages===null?'unknown':rp.sameEditionAsPG?'high':'low',fallback:!pg||rp.pages===null,reason:!pg||rp.pages===null?'Missing documented count. RD fallback 0.':rp.sameEditionAsPG?'Matching print edition.':'Cross-edition or unconfirmed ratio estimate.'};
 const rating=b.amazon?.count,points=b.raw.map((n,i)=>[0,1,4].includes(i)?n*n/weights[i]:n);
 b.deductions={T11:b.T11,T12:b.T12,H13:b.periodEnd==null?0:-Math.min(12,Math.max(0,2026-b.periodEnd)/25),P14:-Math.min(10,Math.max(0,2026-b.year)/10),O15:rating==null?0:rating<10?-20:rating<100?-10:rating<1000?-5:0};
 b.positive=points.reduce((s,n)=>s+n,0);b.total=b.unroundedTotal=b.positive+Object.values(b.deductions).reduce((s,n)=>s+n,0)+b.bonuses.REL+b.bonuses.RD;
 b.displayScore=fmt(b.total);b.verdict=b.status==='vetoed'?'Vetoed':b.total>=80?'Strongly recommend':b.total>=65?'Recommend':b.total>=50?'Consider':'Low priority';
 b.contributions=Object.fromEntries(codes.map((k,i)=>[k,points[i]]));b.linearPoints=Object.fromEntries(codes.map((k,i)=>[k,b.raw[i]]));
 b.criteria=codes.map((code,i)=>({...b.criteria?.find(c=>c.code===code),code,name:names[i],max:weights[i],power:[0,1,4].includes(i)?2:1,linearPoints:b.raw[i],contribution:points[i],assessment:(b.criteria?.find(c=>c.code===code)?.assessment||b.notes?.[i])||(i===4?(b.densityAssessment?.learning||z.reason):z.reason)}));
 b.currentReview=report(z.ids[0]);b.reviewAnchor=b.scoreReview=b.currentReview+'#'+b.id;changes.set(b.id,b);
}
for(const x of json(d+'exclusion-decisions.json')){
 let b=x.old?oldEx.get(x.old):null;if(x.old)assert(b,x.old);
 if(!b){const id='dec-ex-'+crypto.createHash('sha256').update(x.title+'|'+x.author).digest('hex').slice(0,12);b={id,title:x.title,author:x.author,status:'excluded',entryDate:date,line:'- '+x.title+' — '+x.author,sources:[]};c.exclusions.push(b);cats[id]=x.rule==='H2'?'Fiction':x.rule==='H3'?'Mathematics, Physics, Science':'Misc. Non-fiction';}
 b.sources=numbers([...b.sources,...x.ids]);b.reason=x.note;b.exclusion=x.rule;b.confidence='high';b.currentReview=report(x.ids[0]);b.reviewAnchor=b.currentReview+'#'+b.id;b.evidence=[...new Set([...(b.evidence||[]),...x.ids.map(id=>source(id).url)])];excluded.push({b,ids:x.ids});changes.set(b.id,b);
}
const baseIds=new Set(c.sourceBooks.map(b=>b.id));c.sourceBooks=c.sourceBooks.map(b=>changes.get(b.id)||b);for(const b of changes.values())if(!baseIds.has(b.id))c.sourceBooks.push(b);
c.exclusions.sort((a,b)=>a.title.localeCompare(b.title,'en',{sensitivity:'base'})||a.author.localeCompare(b.author));
const complete=new Set(src.map(s=>s.id).filter(id=>![325,331,345].includes(id)));
const labels=['Marginal Revolution non-fiction picks','Marginal Revolution reading notes','Ten more books to understand the world','Nature books in brief','Guardian science, tech and nature','Science News holiday books','Next Big Idea Club December books','Los Angeles Times nonfiction','The New Yorker best books','Favorite nonfiction read in 2026','Favorite nonfiction published in 2026','Financial Times lists discussed on Reddit','Hacker News favorite books','HackerBooks 2026','Santa Fe Institute complexity reading','Anthropology recommendations','Ricardo Pachón’s ten favorites','Art, technology and science','Decisions, bloody decisions','Psychology of human behaviour','UWA experts’ picks','Deeply researched nonfiction','Chicago Nonfiction Book Club','Lit Hub most anticipated, part two','Lit Hub most anticipated, page seven'];
for(let j=0;j<src.length;j++)src[j].label=labels[j];
let registry=baseline('SOURCES.md').trimEnd()+'\n';for(const s of src){assert(!registry.includes(s.url+')'),s.url);registry+='| '+s.id+' | '+date+' | '+link(s.label,s.url)+' | '+link(complete.has(s.id)?'Source analysis':'Partial analysis and title inventory',report(s.id))+' |\n';}
const cell=(v,u)=>v==null?'Unknown':link(v,u);
for(const [status,file] of [['recommended','RECOMMENDED_BOOKS.md'],['vetoed','VETOED_BOOKS.md']]){
 const lines=baseline(file).split(/\r?\n/),rows=new Map();for(const line of lines.filter(l=>/^\| \d{4}-/.test(l))){const cells=line.split('|').slice(1,-1).map(s=>s.trim());rows.set(cells[2]+'|'+(cells[3].match(/^\[([^\]]+)\]/)?.[1]||cells[3]),line);}
 let head=lines.slice(0,lines.findIndex(l=>/^\| \d{4}-/.test(l))).join('\n');
 const bs=c.currentBooks.filter(b=>b.status===status).sort((a,b)=>b.total-a.total||a.title.localeCompare(b.title));
 if(status==='vetoed')head=head.replace(/Updated \*\*[^*]+\*\*\. \d+ unique works\./,'Updated **'+date+', Europe/Warsaw**. '+bs.length+' unique works.');
 const output=bs.map(b=>{if(!changes.has(b.id)){const line=rows.get(b.author+'|'+b.title);assert(line,b.id);return line;}
 const pg=enrich[b.id]?.edition||editions[b.id],rp=refs[b.id],contrib=b.sources.join(', '),am=cell(b.amazon?.count,b.amazon?.url),title=link(b.title,b.purchaseUrl||'https://www.amazon.de/s?k='+encodeURIComponent(b.title+' '+b.author));
 const vals=status==='recommended'?[b.entryDate,b.year,b.author,title,fmt(b.total),fmt(b.bonuses.REL),fmt(b.bonuses.RD),am,cell(pg?.pages,pg?.url),cell(rp.pages,rp.url),contrib]:[b.entryDate,b.year,b.author,link(b.title,b.reviewAnchor),fmt(b.total),b.veto,b.vetoConfidence||b.confidence,contrib,cell(pg?.pages,pg?.url),am,fmt(b.bonuses.REL),fmt(b.bonuses.RD)];
 return '| '+vals.join(' | ')+' |';});
 write(file,head+'\n'+output.join('\n')+'\n');
}
write('SOURCES.md',registry);write('site/reference-pages.json',refs);write('site/editions.json',editions);write('site/exclusion-categories.json',cats);fs.writeFileSync(d+'compiled.json',JSON.stringify(c)+'\n');write('data/catalog.json',{compiled:d+'compiled.json'});

const norm=s=>s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
const special={
322:'The publisher archive contains all 31 comments advertised on the page. Commenters add titles omitted from Cowen’s 14-book list. Cowen says he read only part of Parshall. The comments distinguish reader endorsements from criticism of publishing and reviewing.',
323:'All 15 comments advertised by the site appear in the publisher archive. A reader of Talbot describes how the biographical appendix helped identify Vivaldi’s contemporaries. Several comments on Downing debate privatization and municipal ownership. One critic expressly says they have not read the book.',
324:'The post presents a numbered ten-book list, with additional references in its prose. The [publisher’s comments endpoint](https://samf.substack.com/api/v1/post/227524096/comments) returned 12 top-level comments and six nested replies with text. They add Stuart Russell’s Human Compatible and Lawrence Freedman’s history of the Falklands campaign. A commenter’s “hhh” refers to Laurent Binet’s historical novel HHhH, explicitly identified in Freedman’s earlier list.',
325:'Nature advertises ten selections. Its accessible article ends in the eighth entry. The final two and the remainder of the eighth review are unverified.',
326:'The roundup describes the supply chain of battery minerals, the reliability of forensic inference and the effects of conversational software. Nicolas Niarchos wrote the battery-minerals book. David S. Abraham’s older book has the same main title.',
327:'The publisher’s own article identifies ten staff selections. A reader’s association between animal care and parenthood is insufficient to classify a zoology book as parenting advice. The publisher and reviewer confirm that Nelson’s book teaches foraging and cooking. The closing comparisons to Jurassic Park and King Kong do not identify a particular book edition or distinguish book from film.',
328:'The editorial list groups titles under personal development, science and technology, business, parenting and politics. Section labels alone cannot establish a veto.',
329:'The 21 publisher and title cards include named reviewers, publishers and print lengths. One card’s book, Said the Dead, has a conflicting genre label in The New Yorker. The publisher describes documentary investigation, memoir and imagined dialogue. The assessment retains the documentary work and discounts invented dialogue as historical evidence.',
330:'The saved page contains individually labeled fiction, nonfiction and poetry cards. The essentials recur in the longer list. The publisher’s description of Said the Dead establishes its hybrid form. The assessment distinguishes archival evidence from imagined dialogue.',
331:'One reader lists Arabia Felix without an author, subtitle or expedition date. Both Thorkild Hansen and Bertram Thomas published books of that name. Neither receives a source credit from this mention.',
333:'The thread contains a reader-transcribed table grouped by Financial Times sections. A separate comment proposes The State of This! Verify each work independently. For example, the table calls The Queen of Swords translated fiction while Cowen describes Barrera’s book about Garro as biography.',
334:'The post asks for favorite books. Its sole reply names seventeen in order and mentions A Devil’s Chaplain in the closing sentence. The commenter reports personal rereading and gives no substantive argument about reliability. Harry Potter and the Philosopher’s Stone uses the existing US title record.',
335:'The page’s 25 most-discussed books are only one part of the list. The inventory includes newcomers, gainers and gift suggestions. Discussion counts are not Amazon ratings.',
336:'The fully rendered page contains thirteen distinct named books. The introductory essay also cites Worlds Hidden in Plain Sight. The institute separately identifies the course, interactive resources and individual journal papers. Those items receive no book records. The newer publisher record confirms all four volumes of Foundational Papers in Complexity Science are now published.',
337:'The post and all four archived replies identify five distinct books. Two replies name The Dawn of Everything. The post itself supplies Sapiens. The language book is by Steven Mithen. The reply misspells his surname.',
338:'Pachón identifies ten books from 45 read with varying thoroughness. Both public comments concern the location of his 2024 list. His linked account of Chasing Venus identifies the missing maps as a practical weakness. His renewable-energy selection is Chris Goodall’s The Switch.',
339:'Ottino’s five picks accompany his own book and additional promoted books. Critical Mass also appears in three other submitted sources. Source credit reflects each distinct URL.',
340:'Gerald Ashley frames the selections around decisions under uncertainty. His own Two Speed World is coauthored with Terry Lloyd. Additional promoted titles are recorded separately from his five selections.',
341:'The interview includes Hallsworth’s own books as well as his five choices. Critical Mass illustrates why individual intentions do not always predict collective behavior.',
342:'The UWA contributors name comparison works as well as their selections. Each mention of Kemp on this one page contributes a single source credit.',
343:'The post names four books before soliciting recommendations. The replies add source comparisons, including a distinction between the literary narrative of Tuchman and the diplomatic archives used by Otte. One comment is removed.',
344:'The club lists books it read and supplies a meeting record for each. Meeting frequency has no effect on a work’s source count.',
345:'The fully rendered editorial list covers the second half of 2025. The inventory includes the books in its headings. The inventory also covers identifiable comparisons inside the reviews. Cher: Part Two remains an announced title with conflicting release dates. The [HarperCollins ebook listing](https://play.google.com/store/books/details?id=a2QzEQAAQBAJ) gives November 2027. Its publication was unverified on the review date. An anticipated release date does not establish a work’s original publication date.',
346:'The supplied URL opens page seven, headed July and Beyond. It overlaps the separately requested part-two article. Each URL contributes once to a work it actually contains.'};
const catalogAliases=new Map(Object.entries({
 "Harry Potter and the Philosopher's Stone":"sr-u0546",
 "Billions and Billions: Thoughts on Life and Death at the Brink of the Millennium":"rem-u1513",
 "Compilers, principles, techniques, and tools":"intake-0601",
 "Where Are the Customers' Yachts? Or a Good Hard Look at Wall Street":"g1160",
 "On the Genealogy of Morality":"g0952","Fermat’s Last Theorem":"q0371",
 "1491 (Second Edition)":"q0226","Sapiens [Tenth Anniversary Edition]":"q0471",
 "The Decameron":"shelf-3b9fefadd069",
 "Complexity: The Emerging Science at the Edge of Order and Chaos":"q0204",
 "Complexity: A Guided Tour":"g0576"
}));
const unresolved=new Map([['331|Arabia Felix','Two possible authors. See the source note above.'],['345|Cher: Part Two','Publication unverified. See the dated publisher listing above.'],['343|Very Short Introductions','A series named without an individual volume. Separate named volumes are assessed.']]);
for(const s of src){
 const ranks=reviewed.filter(z=>z.ids.includes(s.id)).sort((a,b)=>b.b.total-a.b.total),ex=excluded.filter(z=>z.ids.includes(s.id));
 const works=[...ranks,...ex].map(z=>z.b);
 const pending=[];
 for(const entry of inv[s.short]){
  const reason=unresolved.get(s.id+'|'+entry.title);
  if(reason){pending.push([entry.title,reason]);continue;}
  const alias=catalogAliases.get(entry.title);
  const exact=works.filter(b=>norm(b.title)===norm(entry.title));
  const candidates=alias?works.filter(b=>b.id===alias):exact.length?exact:works.filter(b=>norm(b.title.split(':')[0])===norm(entry.title.split(':')[0]));
  assert.equal(candidates.length,1,'Unreconciled source '+s.id+' / '+entry.title);
 }
 const rec=ranks.filter(z=>z.b.status==='recommended'),vt=ranks.filter(z=>z.b.status==='vetoed');
 let md='# '+s.label+'\n\n'+link('Source '+s.id,s.url)+' · 11 December 2026 · '+(complete.has(s.id)?'Identified books assessed.':'Partial book assessment.')+'\n\n';
 md+=(special[s.id]||'The archived discussion contains both direct nominations and observations from replies.')+'\n\n';
 if(s.url.includes('reddit.com')){const ar=json(d+'comment-coverage.json')[s.id];md+='Archive coverage: '+ar.count+' unique comment records, '+ar.readable+' readable. The archived post reports '+ar.reported+' comments. '+(ar.reported!==ar.count?'The differing counts come from separate archive records. They do not prove that every comment ever posted survives. ':'')+'[Thread archive](https://arctic-shift.photon-reddit.com/api/comments/tree?link_id=t3_'+s.url.split('/comments/')[1].split('/')[0]+').\n\n';}
 if(s.id===322||s.id===323)md+='[Publisher’s dated archive manifest](https://marginalrevolution.com/ai-archive/manifest.json).\n\n';
 md+=rec.length+' eligible books, '+vt.length+' vetoed and '+ex.length+' hard-excluded. ';
 if(rec.length)md+='The highest score is '+link(rec[0].b.title,'#'+rec[0].b.id)+' ('+fmt(rec[0].b.total)+'). ';
 if(rec.length>1){const last=rec.at(-1).b;md+='The lowest eligible score is '+link(last.title,'#'+last.id)+' ('+fmt(last.total)+', '+last.verdict.toLowerCase()+').';}
 md+='\n\n';
 md+='## Ranked recommendations'+(complete.has(s.id)?'':' assessed so far')+'\n\n'+(rec.length?grid(['Score and verdict','Reader rating','Author','Year','Book'],rec.map(({b})=>[fmt(b.total)+' · '+b.verdict,b.reader||'Unknown',b.author,b.year,link(b.title,b.purchaseUrl||'https://www.amazon.de/s?k='+encodeURIComponent(b.title+' '+b.author))])):'No recommendation has been finalized for this source.')+'\n';
 if(ranks.length){
 md+='## Book assessments\n\nE, S and D use the quadratic profile. The other seven criteria use linear points. T11 and T12 are separate thematic deductions. H13 uses the historical endpoint, P14 the original publication year, and O15 one Amazon product count. REL measures distinct source coverage. RD measures the documented share of reference pages.\n\n';
 for(const z of ranks){
 const b=z.b,pg=enrich[b.id]?.edition||editions[b.id],rp=refs[b.id],a=b.bonusAssessment;
 md+='<a id="'+b.id+'"></a>\n\n### '+b.title+' — '+b.author+'\n\n**'+(b.status==='vetoed'?'Veto '+b.veto+' · counterfactual score':'Score')+' '+fmt(b.total)+' · '+b.verdict+'**. Score confidence '+(b.scoreConfidence||b.confidence||'low')+'. '+(b.veto?'Veto confidence '+(b.vetoConfidence||b.confidence)+'. ':'')+'Sources '+b.sources.join(', ')+'.\n\n'+z.reason+'\n\n';
 if(z.prior){let p=z.prior.startsWith('analysis/')?z.prior.slice(9):z.prior;md+='The '+link('previous assessment',p)+' gives the earlier evidence. Previous score '+fmt(z.old)+' with '+z.oldSources.length+' sources. '+(z.revision||'The new source evidence supports the earlier criterion judgments and thematic classification.')+' The current total uses '+b.sources.length+' sources.\n\n';}
 if(b.densityAssessment)md+='Density confidence '+(b.densityAssessment.confidence||'low')+'. '+(b.densityAssessment.learning||b.densityAssessment.rationale||b.criteria[4].assessment)+'\n\n';
 else md+='Density confidence low. Prior estimate retained after comparison with this source.\n\n';
 md+=grid(['Assessment',...codes],[['Linear points',...b.raw.map(fmt)],['Contribution',...codes.map(k=>fmt(b.contributions[k]))]])+'\n'+grid(['T11','T12','H13','P14','O15','REL','RD','Total'],[[...Object.values(b.deductions).map(fmt),fmt(b.bonuses.REL),fmt(b.bonuses.RD),fmt(b.total)]])+'\n';
 md+='Historical endpoint '+(b.periodEnd??'none')+' ('+(b.periodConfidence||'moderate')+'). Original year '+b.year+' ('+(b.yearConfidence||'moderate')+'). Amazon aggregate '+(b.amazon?.count==null?'unknown, O15 fallback 0':link(b.amazon.count,b.amazon.url)+' on '+(b.amazon.marketplace||'the recorded marketplace')+', '+(b.amazon.retrieved||b.amazon.retrievedAt||b.amazon.verifiedAt||'see prior observation'))+'.\n\n';
 md+='Reference pages '+(rp.pages==null?'unknown':link(rp.pages,rp.url)+' ('+rp.edition.id+', '+(rp.ranges||[]).map(r=>(r.volume?r.volume+' ':'')+r.start+'–'+r.end).join(', ')+')')+'. Print extent '+(pg?link(pg.pages,pg.url)+' ('+pg.id+')':'unknown')+'. '+(a.ratio==null?'RD fallback 0.':(a.sameEdition?'Matching edition':'Estimated ratio')+' '+fmt(100*a.ratio)+'%, '+a.confidence+' confidence.')+'\n\n';
 const e=(b.evidence||[]).filter(v=>typeof v==='string'&&v.startsWith('http')).slice(0,4);if(e.length)md+=e.map((u,j)=>link('Evidence '+(j+1),u)).join(' · ')+'\n\n';
 }}
 if(ex.length)md+='## Hard exclusions\n\n'+grid(['Book','Author','Rule and evidence'],ex.map(({b})=>['<a id="'+b.id+'"></a>'+b.title,b.author,b.exclusion+' · '+b.reason]))+'\n';
 if(pending.length)md+='## Other mentions\n\n'+grid(['Source wording','Disposition'],pending)+'\n';
 write(report(s.id),md);
}
console.log('Scored',reviewed.length,'excluded',excluded.length,'reports',src.length);


