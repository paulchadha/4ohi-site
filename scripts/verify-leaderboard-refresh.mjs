import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {GAME_ORIGIN,WEB_GAMES,THUMB_BOARDS} from '../assets/game-leaderboards/client.mjs';
import {CHESS_ORIGIN,ELIGIBILITY} from '../assets/chess-leaderboard/client.mjs';
import {board,capability,catalog,row} from './game-leaderboards-fixtures.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const caps=WEB_GAMES.map(g=>capability(g.gameId,g.gameId==='thumb-command'?{board:THUMB_BOARDS.classic,metric:{key:'score',label:'Points',direction:'desc',tieBreak:'earliest'}}:{}));
const version={shared:1,palace:1,chess:1},calls={shared:0,palace:0,chess:0};
let failed=null,twoReady=false,dropRows=false,hold=null;
const content={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const testHost='https://4ohi.com';
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const context=await browser.newContext();const errors=[],paths=[];
await context.route('**/*',async r=>{
 const u=new URL(r.request().url());
 if(u.origin===testHost){
  const f=path.resolve(root,'.'+u.pathname+(u.pathname.endsWith('/')?'index.html':''));
  if(!f.startsWith(path.resolve(root)+path.sep)||!fs.existsSync(f))return r.fulfill({status:404,body:'Not found'});
  return r.fulfill({contentType:content[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});
 }
 if(![GAME_ORIGIN,CHESS_ORIGIN].includes(u.origin))return r.abort();
 for(const name of ['authorization','cookie','referer'])assert.equal(r.request().headers()[name],undefined);
 paths.push(u.href);
 let json,status=200;
 if(u.pathname==='/games/v1/catalog')json=catalog(caps);
 else if(u.pathname==='/games/thumb-command/v1/capabilities')json={schemaVersion:1,gameId:'thumb-command',...(twoReady?{twoThumb:{enabled:true,defaultBoard:THUMB_BOARDS.twoThumb}}:{})};
 else if(u.pathname.includes('/chess/api/')){
  calls.chess++;if(hold?.kind==='chess')await hold.promise;
  const pool=u.searchParams.get('pool'),players=Array.from({length:dropRows?10:25},(_,i)=>({publicId:'chess-'+i,handle:'Chess '+i,rating:1600-i+(i===0?version.chess:0),games:5,rank:i+1,provisional:true,category:'live',pool}));
  json={players,total:players.length,me:null,rankingEligibilityVersion:ELIGIBILITY,lastUpdated:Date.now()+version.chess};
  if(failed==='chess')status=503;
 }else if(u.pathname.includes('/games/palace/')){
  calls.palace++;if(hold?.kind==='palace')await hold.promise;
  const rows=Array.from({length:dropRows?10:25},(_,i)=>({playerId:row(i+1).playerId,avatar:'',name:'Palace '+i,rank:i+1,rating:1600-i+(i===0?version.palace:0),wins:1,matches:1}));
  json={apiVersion:1,game:'palace',mode:'ranked',metric:'rating',metricLabel:'Ranked rating',ordering:'rating-desc,wins-desc,account-id-asc',tiePolicy:'shared-rank-rating-wins',eligibleCount:rows.length,snapshotAt:new Date().toISOString(),activatedAt:'2026-01-01T00:00:00Z',version:version.palace,rulesVersion:'test',policyVersion:'test',rows,topPlayer:rows[0]};
  if(failed==='palace')status=503;
 }else{
  calls.shared++;if(hold?.kind==='shared')await hold.promise;
  const cap=caps.find(x=>x.publicLeaderboardPath===u.pathname);assert(cap);
  const key=u.searchParams.get('board')??cap.leaderboard.defaultBoard,isTwo=key===THUMB_BOARDS.twoThumb;
  if((isTwo&&!twoReady)||failed==='shared')status=503;
  json=status===503?{code:isTwo&&!twoReady?'ranking_policy_unavailable':'service_unavailable'}:{...board(cap,{rows:Array.from({length:dropRows?10:25},(_,i)=>row(i+1,{name:(isTwo?'Two-Thumb':cap.gameId)+' '+i,rank:i+1,value:1600-i+(i===0?version.shared:0)})),version:String(version.shared)}),boardKey:key};
 }
 await r.fulfill({status,headers:{'Content-Type':'application/json','Access-Control-Allow-Origin':testHost},body:JSON.stringify(json)}).catch(()=>{});
});
const families={
 shared:{rows:'[data-suite-rows]',win:'[data-suite-refresh]',frame:'[data-suite-table]',status:'[data-suite-status]',sample:'hearts-leaderboard.html'},
 palace:{rows:'[data-board-rows]',frame:'.palace-board-table-wrap',status:'[data-board-status]',sample:'palace-leaderboard.html'},
 chess:{rows:'[data-chess-rows]',win:'[data-chess-refresh]',frame:'[data-chess-table]',status:'[data-chess-status]',sample:'chess-leaderboard.html'}
};
const noChatter=/eligible players|as of \d|feed timestamp|seconds ago|last check:|version \d|waiting for the [\w ]*service|updating public standings|refreshing\./i;
const checkClean=async p=>{assert.doesNotMatch(await p.locator('#main').innerText(),noChatter);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);};
const open=async(name,size)=>{const p=await context.newPage();await p.clock.install({time:new Date()});p.on('pageerror',e=>errors.push(e.message));await p.setViewportSize(size);await p.goto(testHost+'/'+name,{waitUntil:'domcontentloaded'});const consent=p.locator('[data-continue-without-saving]');if(await consent.isVisible())await consent.click();return p;};
const trigger=(page,selector)=>selector?page.locator(selector).evaluate(x=>x.click()):page.evaluate(()=>window.dispatchEvent(new Event('online')));
const until=async(p,predicate,args)=>p.waitForFunction(predicate,args,{timeout:12000});
try{
 for(const size of [{width:390,height:844},{width:1440,height:1000}]){
  const hub=await open('leaderboards.html',size);await hub.locator('[data-suite-card="thumb-command"]').click();await until(hub,()=>document.querySelector('[data-suite-rows]')?.rows.length===25);
  assert.equal(await hub.locator('[data-thumb-variant]').inputValue(),'classic');await checkClean(hub);
  await hub.getByLabel('Game mode').selectOption('twoThumb');
  await until(hub,()=>document.querySelector('[data-suite-status]').textContent.includes('aren’t live yet'));
  assert.equal(await hub.locator('[data-suite-rows] tr').count(),0);
  twoReady=true;await trigger(hub,'[data-suite-refresh]');await until(hub,()=>document.querySelector('[data-suite-rows]')?.rows.length===25);
  assert.match(await hub.locator('[data-suite-rows] tr').first().innerText(),/Two-Thumb 0/);assert.equal(new URL(hub.url()).searchParams.get('board'),THUMB_BOARDS.twoThumb);
  await checkClean(hub);
  if(process.env.BOARD_QA_OUT){const out=process.env.BOARD_QA_OUT;fs.mkdirSync(out,{recursive:true});await hub.screenshot({path:path.join(out,'thumb-two-'+size.width+'.png'),fullPage:true});}
  await hub.goBack();await until(hub,()=>document.querySelector('[data-suite-rows] tr')?.textContent.includes('thumb-command 0'));
  assert.equal(await hub.locator('[data-thumb-variant]').inputValue(),'classic');twoReady=false;
  await hub.close();
  for(const [kind,f] of Object.entries(families)){
   const p=await open(f.sample,size);await until(p,selector=>document.querySelector(selector)?.rows.length===25,f.rows);
   await p.evaluate(({rows,frame})=>{const b=document.querySelector(rows),w=document.querySelector(frame);w.focus({preventScroll:true});w.scrollTop=110;window.check={a:b.rows[0],b:b.rows[1],w,y:window.scrollY,scroll:w.scrollTop,height:w.clientHeight,text:b.rows[0].textContent,mutations:0};new MutationObserver(m=>window.check.mutations+=m.length).observe(b,{subtree:true,childList:true,characterData:true,attributes:true});},f);
   let release;hold={kind,promise:new Promise(r=>release=r)};let before=calls[kind];await trigger(p,f.win);while(calls[kind]===before)await p.waitForTimeout(20);
   await checkClean(p);assert.equal(await p.evaluate(()=>window.check.mutations),0);release();hold=null;await p.waitForTimeout(80);
   assert.equal(await p.evaluate(()=>window.check.mutations),0,'unchanged payload must not rewrite scores');
   before=calls[kind];await p.clock.fastForward(kind==='chess'?60_001:5_001);await until(p,()=>document.querySelector('[aria-busy=false]')!==null);
   for(let t=0;calls[kind]===before&&t<100;t++)await p.waitForTimeout(20);assert.ok(calls[kind]>before,'automatic interval must refresh');
   await p.waitForTimeout(80);assert.equal(await p.evaluate(()=>window.check.mutations),0,'unchanged automatic refresh must not rewrite scores');
   before=calls[kind];version[kind]++;await trigger(p,f.win);
   await until(p,({rows})=>document.querySelector(rows).rows[0].textContent!==window.check.text,f);
   const detail=await p.evaluate(({rows})=>{const b=document.querySelector(rows),c=window.check;return [b.rows[0]===c.a,b.rows[1]===c.b,[c.w.scrollTop,c.scroll],[window.scrollY,c.y],[c.w.clientHeight,c.height],document.activeElement===c.w,document.activeElement.outerHTML.slice(0,150)]},f);assert(detail[0]&&detail[1]&&detail[2][0]===detail[2][1]&&detail[3][0]===detail[3][1]&&detail[4][0]===detail[4][1]&&detail[5],kind+': focus and layout '+JSON.stringify(detail));
   failed=kind;await trigger(p,f.win);
   await until(p,({status})=>/previously received|last received/.test(document.querySelector(status).textContent),f);await checkClean(p);
   assert.equal(await p.locator(f.rows+' tr').count(),25);failed=null;
   dropRows=true;await trigger(p,f.win);await until(p,r=>document.querySelector(r).rows.length===10,f.rows);
   assert(await p.evaluate(()=>window.check.w.clientHeight===window.check.height));await checkClean(p);dropRows=false;await p.close();
  }
  for(const route of WEB_GAMES.map(g=>g.route).concat('leaderboards.html','palace-play.html')){
   const p=await open(route,size);await checkClean(p);await p.close();
  }
 }
 assert.equal(paths.some(href=>new URL(href).searchParams.get('board')===THUMB_BOARDS.twoThumb),true);
 assert.deepEqual(errors,[]);
 console.log('Browser passed: mobile + desktop, directory + all board families, stable refresh/focus/scroll, no timestamps/counters, exact isolated Thumb modes.');
}finally{await browser.close();}
