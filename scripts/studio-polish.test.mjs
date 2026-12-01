import test from 'node:test';
import assert from 'node:assert/strict';
import {withStudioPolish} from './studio-polish.mjs';
const shell=(url,body='<article><p>Original copy.</p></article>')=>'<html><head><link rel="canonical" href="https://4ohi.com'+url+'"></head><body><main id="main">'+body+'</main></body></html>';
test('styles only the interior shell and leaves authored content and links alone',()=>{
 for(const [url,kind] of [['/games.html','catalog'],['/news-palace-first-release.html','news'],['/palace-leaderboard.html','board'],['/support.html','info'],['/games/evil-doom-boy/','product']]){
  const base=shell(url), result=withStudioPolish(base);assert.ok(result.includes('data-studio-polish="'+kind+'"'));assert.ok(result.includes('assets/studio-polish.css'));assert.equal(result.split('<main')[1],base.split('<main')[1]);assert.equal(withStudioPolish(result),result);
 }
});
test('leaves the homepage, Meet Palace and redirects unchanged',()=>{
 for(const url of ['/','/index.html','/palace.html','/play/'])assert.equal(withStudioPolish(shell(url)),shell(url));
 const alias=shell('/relocated.html','<div data-route-target="games.html">Moved</div>');assert.equal(withStudioPolish(alias),alias);
});