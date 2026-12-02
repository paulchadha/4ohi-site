import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {THUMB_BOARDS,GAME_ORIGIN} from '../assets/game-leaderboards/client.mjs';
import {catalog,capability,board,row} from './game-leaderboards-fixtures.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),site='https://4ohi.com';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const fixture=capability('thumb-command',{board:THUMB_BOARDS.classic});
const type={'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp'};
const context=await browser.newContext();const errors=[];
await context.route('**/*',route=>{
 const u=new URL(route.request().url());
 if(u.origin===GAME_ORIGIN){
  const payload=u.pathname==='/games/v1/catalog'?catalog([fixture]):u.pathname.endsWith('/capabilities')?{schemaVersion:1,gameId:'thumb-command'}:board(fixture,{rows:[row(1,{name:'Classic fixture'})]});
  return route.fulfill({contentType:'application/json',headers:{'Access-Control-Allow-Origin':site},body:JSON.stringify(payload)});
 }
 if(u.origin!==site)return route.abort();
 const f=path.resolve(root,'.'+u.pathname+(u.pathname.endsWith('/')?'index.html':''));
 if(!f.startsWith(path.resolve(root)+path.sep)||!fs.existsSync(f))return route.fulfill({status:404});
 return route.fulfill({contentType:type[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});
});
async function dismiss(p){const b=p.getByRole('button',{name:'Continue without saving'});if(await b.isVisible())await b.click();}
try{
 for(const [w,h] of [[390,844],[1440,980]]){
  const page=await context.newPage({viewport:{width:w,height:h}});await page.setViewportSize({width:w,height:h});page.on('pageerror',e=>errors.push(e.message));
  await page.goto(site+'/games/thumb-command/',{waitUntil:'domcontentloaded'});
  const main=page.locator('main');
  await page.locator('.production-detail-hero img').first().evaluate(img=>img.decode());
  const words=await main.innerText();
  for(const phrase of [/top-down/i,/wide-screen landscape/i,/in Campaign, fly two ships, one under each thumb/i,/Classic Ranked keeps it to one ship/i,/no public release date/i,/Two-Thumb ranked scores aren’t live yet/i])assert.match(words,phrase);
  assert.doesNotMatch(words,/One very busy spaceship/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  const classic=page.getByRole('link',{name:'Classic Top 25',exact:true}),two=page.getByRole('link',{name:'Two-Thumb Top 25',exact:true});
  const classicUrl=new URL(await classic.getAttribute('href'),site);assert.equal(classicUrl.pathname,'/thumb-command-leaderboard.html');assert.equal(classicUrl.searchParams.has('board'),false);
  const twoUrl=new URL(await two.getAttribute('href'),site);assert.equal(twoUrl.pathname,'/thumb-command-leaderboard.html');assert.equal(twoUrl.searchParams.get('board'),THUMB_BOARDS.twoThumb);
  await dismiss(page);await two.evaluate(a=>a.click());
  await page.waitForURL(url=>url.pathname==='/thumb-command-leaderboard.html'&&url.searchParams.get('board')===THUMB_BOARDS.twoThumb);
  await page.waitForFunction(()=>document.querySelector('[data-suite-status]')?.textContent.includes('aren’t live yet'));
  assert.equal(await page.locator('[data-suite-rows] tr').count(),0);
  await page.goto(site+'/commander-thumb.html',{waitUntil:'domcontentloaded'});await page.waitForURL(url=>url.pathname==='/games/thumb-command/');
  assert.match(await page.locator('main').innerText(),/one under each thumb/i);
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log('Thumb Command canonical marketing, artwork, development status, both board choices, and old alias pass at 390px and 1440px.');
}finally{await browser.close();}
