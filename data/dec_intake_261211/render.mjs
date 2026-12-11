import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const dir=new URL('./raw/',import.meta.url), src=JSON.parse(await fs.readFile(new URL('./sources.json',import.meta.url)));
const b=await chromium.launch({channel:'chrome',headless:true});
for(const key of ['santafe','mrbest','mrreading','arttech','decisions','lithubpart2','lithubjuly']){
 const s=src.find(x=>x.short===key), p=await b.newPage();
 try{await p.goto(s.url,{waitUntil:'domcontentloaded',timeout:30000});await p.waitForTimeout(5000);
 const body=await p.locator('body').innerText(); console.log(key,body.length,body.slice(0,100));
 if(body.length>2500)await fs.writeFile(new URL(key+'.rendered.html',dir),await p.content());
 }catch(e){console.log(key,e.message);}await p.close();
}
await b.close();
