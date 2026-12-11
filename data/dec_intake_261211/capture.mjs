import fs from 'node:fs/promises';
const dir = new URL('./',import.meta.url);
const sources = JSON.parse(await fs.readFile(new URL('sources.json',dir)));
const archive = 'https://arctic-shift.photon-reddit.com/api/';
await fs.mkdir(new URL('raw/',dir),{recursive:true});
async function get(url) {
  const res = await fetch(url,{signal:AbortSignal.timeout(45000)});
  if (!res.ok) throw Error(res.status+' '+url);
  return res.text();
}
async function capture(s) {
  const file = (suffix,body)=>fs.writeFile(new URL('raw/'+s.short+suffix,dir),body);
  try {
    const id=s.url.match(/\/comments\/([^/]+)/)?.[1];
    if(id) {
      const post=JSON.parse(await get(archive+'posts/ids?ids='+id)).data[0];
      const comments=new Map();
      let after=post.created_utc-1;
      while(true) {
        const page=JSON.parse(await get(archive+'comments/search?link_id='+id+'&limit=100&sort=asc&after='+after)).data;
        for(const c of page)comments.set(c.id,{id:c.id,parent:c.parent_id,body:c.body});
        if(page.length<100)break;
        const next=page.at(-1).created_utc-1;
        if(next<=after)throw Error('Pagination stalled');
        after=next;
      }
      await file('.json',JSON.stringify({title:post.title,post:post.selftext,link:post.url,reported:post.num_comments,comments:[...comments.values()]},null,2));
      console.log(s.short,comments.size,post.num_comments);
    }else if(s.short==='askhn'){
      await file('.json',await get('https://hn.algolia.com/api/v1/items/50589377'));
    }else{
      const body=await get(s.url);
      await file('.html',body);
      console.log(s.short,body.length);
    }
  }catch(e){console.log(s.short,e.message);}
}
for(let i=0;i<sources.length;i+=4)await Promise.all(sources.slice(i,i+4).map(capture));
