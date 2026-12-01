import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8');
test('Palace campaign links to the proper release destination without trapping visitors', () => {
  const home = read('index.html');
  const campaign=JSON.parse(read('content/palace-home-campaign.json'));
  assert.equal((home.match(/<h1\b/g)||[]).length,1);
  assert.match(home,/id="studio-home" tabindex="-1"/);
  if(campaign.phase==='off'){
    assert.doesNotMatch(home,/data-palace-campaign=/);
    assert.match(home,/<section class="home-deal"/);
  }else{
    const hero=home.match(/<section class="palace-opening"[\s\S]+?<\/section>/)?.[0];
    assert.ok(hero);
    assert.match(hero,/href="#studio-home">Enter the website/);
    assert.match(hero,/href="palace-leaderboard.html">See the leaderboard/);
    if(campaign.phase==='pending'){
      assert.match(hero,/IN GOOGLE PLAY REVIEW/);
      assert.match(hero,/December 7/);
      assert.match(hero,/href="news-palace-first-release.html">Read the announcement/);
      assert.doesNotMatch(hero,/play\.google\.com\/store/);
    }else{
      assert.equal(campaign.phase,'live');
      assert.match(hero,/AVAILABLE NOW ON GOOGLE PLAY/);
      assert.match(hero,/href="https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.chadhausdigital\.palacehostelrules">Get Palace on Google Play/);
      assert.doesNotMatch(hero,/December 7|IN GOOGLE PLAY REVIEW/);
    }
  }
  assert.match(home,/href="palace-leaderboard.html">Palace leaderboard/);
  assert.match(home,/href="leaderboards.html">All leaderboards/);
  assert.match(home,/href="games.html">Explore games/);
  assert.match(home,/href="lifestyle-apps.html">Explore apps/);
  assert.match(read('palace-leaderboard.html'),/data-palace-leaderboard/);
  assert.match(read('leaderboards.html'),/data-game-leaderboards/);
});