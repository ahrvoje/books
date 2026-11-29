import fs from 'node:fs';
const d='data/nov_intake_261129/',r=f=>JSON.parse(fs.readFileSync(d+f+'.json')),w=(f,a)=>fs.writeFileSync(d+f+'.json',JSON.stringify(a,null,2)+'\n');
const research=r('changed-research'),comments=r('comments'),prior=r('prior-index'),output=[],info=fs.readFileSync(d+'changed-work.tsv','utf8').trim().split(/\r?\n/);
for(const line of info){const [index,loc,title,author,year,period,t11,t12,gate,raw,focus,density,limits,extra]=line.split('\t'),i=+index,c=comments.filter(x=>x.source===319)[+loc],records=research[i]?.results||[];const ev=[extra,...records.slice(0,2).map(x=>x.url)].filter(Boolean);const item={source:319,title,author,loc:+loc,nomination:c.url,evidence:ev};if(gate.startsWith('H'))Object.assign(item,{status:'excluded',rule:gate,basis:focus});else{const purchase=(ev.join(' ').match(/(?:\/|=)(978[0-9]{10})(?:\b|\/)/)||[])[1]||'';Object.assign(item,{status:gate?'vetoed':'recommended',review:{source:319,loc,title,author,year,period,T11:+t11,T12:+t12,veto:gate,raw,focus,density,limits,evidence:ev.join(' '),purchase}});}output.push(item);}
const repeat=[
[2,'q0196','The commenter invokes behavioral economics. The book moves from judgment experiments to prospect theory. The nomination supplies no new test of the chapter-level replicability concerns.'],
[3,'q0471','The bare endorsement adds no archaeological or historical support for the disputed reconstructions behind the earlier veto.'],
[5,'complete-825-120','The example concerns how context alters impressions. It is an application of the existing behavioral argument rather than independent validation of its examples.'],
[7,'n2555287184','The source names Galef. Its practical distinction between defending an identity and updating a belief remains the main transferable idea.'],
[8,'q0871','Two readers commend Walden, one recalls the prose after 45 years. That supports memorability; it does not independently confirm the economics of the experiment.'],
[10,'g0922','Seneca’s advice is described as accessible. Its recurring ethical exercises are the same ones assessed in the earlier philosophy review.'],
[11,'nb1868727b5','The comment stresses the disturbing tone. It supplies no new prediction, horizon or quantitative correction to the treatment of climate risks.'],
[15,'q1030','The source groups Tisby with Christian resources. The publisher preview documents historical investigation of church institutions alongside an appeal for action. This reading does not establish that the historical account is primarily devotional.'],
[17,'shelf-2f1c631a7c81','The comment accurately identifies the book’s claim about emotion and practical choice. Lesion case histories support a role for emotion; the broad claim that reasoning is useless without it goes beyond that evidence.'],
[18,'h0106','Rand’s named work is a published novel.'],
[19,'n3911e15103','The reader recalls field observations of baboons. These observations remain valuable; the comment’s generalization to human evolution adds no new biological evidence.'],
[23,'q0218','The reader singles out trade as an incentive for cooperation across religions. This is a concrete instance of the book’s linked trade, geography and political institutions.'],
[25,'q0503','The bare nomination gives no further housing-policy example or test of Rothstein’s account of state segregation.'],
[27,'q0452','The nomination identifies Roach’s subject as cadavers. Dissection, crash testing and transplantation supply distinct cases of how donated bodies are used.']];
for(const [loc,id,note] of repeat){const p=prior.find(x=>x[0]===id);output.push({source:319,title:p[1],author:p[2],oldId:id,status:p[3],nomination:comments.filter(v=>v.source===319)[loc].url,note,basis:note,rule:p[3]==='excluded'?'H2 fiction':undefined});}
output.push({source:310,title:'The Library of Babel',author:'Jorge Luis Borges',status:'excluded',nomination:comments.filter(v=>v.source===310)[42].url,rule:'H2 fiction',basis:'The comment invokes Borges’s fictional library. The story was also published as a standalone illustrated book.',evidence:['https://obnb.uk/p10140409-the-library-of-babel']});
w('changed-decisions',output);

