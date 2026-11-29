import fs from 'node:fs';
import assert from 'node:assert/strict';
const data=JSON.parse(fs.readFileSync('data/nov_intake_261129/additions.json'));
const path='output/november-book-additions.html', fragment=fs.readFileSync(path,'utf8'), esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const labels={recommended:'Recommended',vetoed:'Vetoed',excluded:'Hard-excluded'};
let html=[];for(const [key,books] of Object.entries(data)){html.push('<details class="book-part"'+(key==='recommended'?' data-initial open':'')+'><summary>'+labels[key]+' ('+books.length+')</summary>');
for(let start=0;start<books.length;start+=24){const rows=books.slice(start,start+24);const title=x=>esc(x.title.split(':')[0]);html.push('<details class="book-range"'+(key==='recommended'&&start===0?' data-initial open':'')+'><summary>'+title(rows[0])+' – '+title(rows.at(-1))+'</summary><ul>');for(const b of rows)html.push('<li><strong>'+esc(b.title)+'</strong> <span class="book-author">— '+esc(b.author)+'</span></li>');html.push('</ul></details>');}html.push('</details>');}
let result=fragment.replace(/<!-- books start -->[\s\S]*?<!-- books end -->/,()=>['<!-- books start -->',...html,'<!-- books end -->'].join('\n'));assert(result.length<1e6);assert.equal((result.match(/<li>/g)||[]).length,Object.values(data).flat().length);new Function(result.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(path,result);console.log('Books listed',Object.values(data).flat().length);

