import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8');
test('Palace homepage advertises the browser game, not a live Android download', () => {
  const home = read('index.html');
  const hero = home.slice(home.indexOf('<section class="home-deal"'),home.indexOf('</section>',home.indexOf('<section class="home-deal"')));
  assert.match(hero,/IN GOOGLE PLAY REVIEW/);
  assert.match(hero,/href="palace-play.html">Try Palace in your browser/);
  assert.doesNotMatch(hero,/https:\/\/play\.google\.com\/store\/apps/);
  assert.match(hero,/href="palace-leaderboard.html">Palace leaderboard/);
  assert.match(hero,/href="leaderboards.html">All leaderboards/);
  assert.match(home,/href="games.html">Explore games/);
  assert.match(home,/href="lifestyle-apps.html">Explore apps/);
  assert.match(read('palace-leaderboard.html'),/data-palace-leaderboard/);
  assert.match(read('leaderboards.html'),/data-game-leaderboards/);
  assert.match(read('leaderboards.html'),/thumb-command-leaderboard.html/);
});
