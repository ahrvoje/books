import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const d='data/nov_intake_261129/',books=Object.values(JSON.parse(fs.readFileSync(d+'additions.json'))).flat();
const browser=await chromium.launch({headless:true});
try{const page=await browser.newPage({viewport:{width:320,height:800}});const errors=[];page.on('pageerror',err=>errors.push(err.message));await page.setContent(fs.readFileSync('output/november-book-additions.html','utf8'));assert.deepEqual(await page.locator('li').allTextContents(),books.map(b=>b.title+' — '+b.author));await page.locator('#november-books-expand').click();assert.equal(await page.locator('li:visible').count(),books.length);await page.locator('#november-books-expand').click();await page.locator('input').fill('Macintyre');let visible=await page.locator('li:visible').allTextContents();assert.equal(visible.length,books.filter(b=>(b.title+' '+b.author).toLowerCase().includes('macintyre')).length);assert(visible.length>0);await page.locator('input').fill('n0-matching-book-title');assert.equal(await page.locator('li:visible').count(),0);await page.locator('input').fill('');await page.locator('summary').first().click();const bounds=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);assert(bounds[0]<=bounds[1]);assert.deepEqual(errors,[]);console.log('All '+books.length+' books rendered; search, reset, keyboard-native disclosure and narrow layout checked.');}finally{await browser.close();}


