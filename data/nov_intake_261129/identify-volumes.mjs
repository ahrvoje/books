import fs from 'node:fs';
const d='data/nov_intake_261129/';
for(const file of ['two-volume-fields.json','accepted-fields.json']){
 const fields=JSON.parse(fs.readFileSync(d+file));
 for(const record of fields){if(record.field!=='references'||!record.ranges?.length)continue;const volumes=record.ranges.map(r=>r.label?.match(/^Volume (\d+)\b/i)?.[1]);if(!volumes.some(Boolean))continue;if(!volumes.every(Boolean))throw Error(record.title+' incomplete volume identity');record.ranges.forEach((r,i)=>{r.volume=volumes[i];});}
 fs.writeFileSync(d+file,JSON.stringify(fields,null,2)+'\n');
}
