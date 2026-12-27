
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {FEED,fetchBoard,parseBoard} from '../assets/witcraft-board.mjs';
const now=Date.parse('2026-12-21T18:00:00Z');
const sample={day:'2026-12-21',serverNow:now,entries:[{rank:1,name:'Sample',score:91,words:3}]};
test('Speed uses the explicit anonymous public endpoint; Original remains unchanged',async()=>{
 for(const mode of ['speed','original']){
  const result=await fetchBoard(async(url,init)=>{
   assert.equal(url,mode==='speed'?FEED+'?mode=speed&boards=1':FEED+'?boards=1');
   assert.equal(init.method,'GET');
   assert.equal(init.credentials,'omit');
   assert.equal(init.cache,'no-store');
   assert.equal(init.redirect,'error');
   assert.equal(init.referrerPolicy,'no-referrer');
   return{ok:true,json:async()=>mode==='speed'?{...sample,mode}:sample};
  },mode);
  assert.deepEqual(result,{day:sample.day,entries:sample.entries});
 }
});
test('Speed refuses an unlabeled legacy response, and Original refuses Speed data',async()=>{
 const response=data=>async()=>({ok:true,json:async()=>data});
 await assert.rejects(fetchBoard(response(sample),'speed'),/Unexpected game mode/);
 await assert.rejects(fetchBoard(response({...sample,mode:'speed'})),/Unexpected game mode/);
 const empty=await fetchBoard(response({...sample,mode:'speed',entries:[]}),'speed');
 assert.equal(empty.entries.length,0);
});
test('both directly linkable boards are discoverable without embedding sample data',()=>{
 const html=readFileSync(new URL('../witcraft-leaderboard.html',import.meta.url),'utf8');
 const hub=readFileSync(new URL('../leaderboards.html',import.meta.url),'utf8');
 for(const file of [html,hub]){
  assert.match(file,/href="witcraft-leaderboard\.html"/);
  assert.match(file,/href="witcraft-leaderboard\.html\?mode=speed"/);
  assert.doesNotMatch(file,/PaperCrane|Sample Scores/);
 }
});

test('public board projection keeps the score together, hides missing/malformed data and ignores extra fields',()=>{
 const cell={row:7,column:7,letter:'W',value:4,blank:false,private:'never'};
 const data={...sample,entries:[{...sample.entries[0],finalBoard:{size:15,cells:[cell]}}]};
 const row=parseBoard(data).entries[0];
 assert.deepEqual(row.finalBoard,{size:15,cells:[{row:7,column:7,letter:'W',value:4,blank:false}]});assert.equal(row.score,91);
 data.entries[0].finalBoard.cells=[cell,cell];assert.equal(parseBoard(data).entries[0].finalBoard,null);
 data.entries[0].finalBoard=null;assert.equal(parseBoard(data).entries[0].finalBoard,null);
});
test('public day agrees with the Chicago 00:01 reset',()=>{
 const instant=Date.parse('2026-12-22T06:00:30Z');assert.equal(parseBoard({...sample,serverNow:instant}).day,'2026-12-21');
 assert.throws(()=>parseBoard({...sample,serverNow:instant,day:'2026-12-22'}));
});
