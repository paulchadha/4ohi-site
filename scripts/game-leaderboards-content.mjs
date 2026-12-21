import {WEB_GAMES,GAME_ORIGIN} from '../assets/game-leaderboards/client.mjs';
export {WEB_GAMES,GAME_ORIGIN};
const tabs=current=>`<nav class="suite-board-tabs" aria-label="Choose a leaderboard"><a href="chess-leaderboard.html">Chess</a>${WEB_GAMES.map(game=>`<a href="${game.route}"${current===game.gameId?' aria-current="page"':''}>${game.shortName}</a>`).join('')}<a href="palace-leaderboard.html">Palace ↗</a></nav>`;
import {THUMB_BOARDS} from '../assets/game-leaderboards/client.mjs';
export const leaderboardEntry=game=>game.gameId==='thumb-command'
 ? `<section class="suite-board-entry shell" aria-label="Thumb Command standings"><div><p class="eyebrow">PUBLIC STANDINGS</p><h2>Thumb Command leaderboard</h2><p>Classic Ranked has its own Top 25. Two-Thumb ranked scores aren’t live yet.</p></div><div class="actions"><a class="button" href="${game.route}">Classic Top 25</a><a class="button secondary" href="${game.route}?board=${THUMB_BOARDS.twoThumb}">Two-Thumb Top 25</a></div></section>`
 : `<section class="suite-board-entry shell" aria-label="${game.name} standings"><div><p class="eyebrow">PUBLIC STANDINGS</p><h2>${game.name} leaderboard</h2><p>Check the Top 25 and the latest ranking availability.</p></div><a class="button" href="${game.route}">View public standings →</a></section>`;
export function leaderboardsHub(){return`<div class="rank-room" data-rank-room>
  <div class="rr-shell">
    <header class="rr-hero">
      <div class="rr-hero-copy"><p class="rr-eyebrow"><span aria-hidden="true">♥</span> FOUR OF HEARTS INTERACTIVE™ <span class="rr-slash">/</span> THE COMPETITION ROOM</p>
      <h1>Leaderboards<span>.</span></h1><p class="rr-intro">See who’s on top. Pick your game and chase a spot.</p></div>
      <div class="rr-feature-art" aria-hidden="true"><img src="assets/news/leaderboard-scorebook-960.jpg" alt="" width="960" height="540" fetchpriority="high"><span class="rr-feature-mark"><span>&hearts;&hearts;&hearts;&hearts;</span> 4OH Scoreboard</span></div>
    </header>
    <div class="rr-layout">
      <nav class="rr-selector" aria-label="Game leaderboards">
        <div class="rr-nav-heading"><span>SELECT GAME</span><span>11 BOARDS</span></div>
        <ul class="rr-games" role="list">
          <li><a class="rr-game" data-rank-game="palace" aria-current="true" href="palace-leaderboard.html" data-title="Palace" data-mode="Global Top 25"><img src="assets/icon-palace-4hearts.webp?v=f82b9541bfdb" width="38" height="38" alt=""><span>Palace</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="witcraft" href="witcraft-leaderboard.html" data-title="Witcraft™" data-mode="Daily Top 25"><img src="assets/gloze/witcraft-pachinko-cobalt-20261220.png" width="38" height="38" alt=""><span>Witcraft™</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="witcraft-speed" href="witcraft-leaderboard.html?mode=speed" data-title="Witcraft Speed Play" data-mode="Daily Top 25"><img src="assets/gloze/witcraft-pachinko-cobalt-20261220.png" width="38" height="38" alt=""><span>Witcraft Speed Play</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="chess" href="chess-leaderboard.html" data-title="Chess" data-mode="Rapid, Blitz &amp; Bullet"><img src="assets/chess-cribbage/chess-tile-v2.webp?v=b8461e74d83c" width="38" height="38" alt=""><span>Chess</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="gin-rummy" href="gin-rummy-leaderboard.html" data-title="Gin Rummy" data-mode="Ranked standings" data-suite-id="gin-rummy"><img src="assets/card-apps/gin-rummy.webp?v=e613a42280a9" width="38" height="38" alt=""><span>Gin Rummy</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="hearts" href="hearts-leaderboard.html" data-title="Hearts" data-mode="Ranked standings" data-suite-id="hearts"><img src="assets/icon-hearts-4hearts.webp?v=dafa2aeb00de" width="38" height="38" alt=""><span>Hearts</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="spades" href="spades-leaderboard.html" data-title="Spades" data-mode="Ranked standings" data-suite-id="spades"><img src="assets/icon-spades-4hearts.webp?v=0cd7bb027061" width="38" height="38" alt=""><span>Spades</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="bobby" href="bobby-leaderboard.html" data-title="Bobby the Breadasaurus" data-mode="Ranked standings" data-suite-id="bobby"><img src="assets/bobby/protector-builder/bobby-tile-480.webp?v=811f3820ca9c" width="38" height="38" alt=""><span>Bobby the Breadasaurus</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="evil-doom-boy" href="evil-doom-boy-leaderboard.html" data-title="Evil Doom Boy" data-mode="Ranked standings" data-suite-id="evil-doom-boy"><img src="assets/evil-doom/reference-20261027/boy-portrait-ac14a93083bf.webp?v=ac14a93083bf" width="38" height="38" alt=""><span>Evil Doom Boy</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="sling-bling" href="sling-bling-leaderboard.html" data-title="Sling Bling" data-mode="Ranked standings" data-suite-id="sling"><img src="assets/sling-bling/money-monsters-512-b1b77b7ed32c.webp?v=b1b77b7ed32c" width="38" height="38" alt=""><span>Sling Bling</span><b aria-hidden="true">›</b></a></li>
          <li><a class="rr-game" data-rank-game="thumb-command" href="thumb-command-leaderboard.html" data-title="Thumb Command" data-mode="Ranked standings" data-suite-id="thumb-command"><img src="assets/thumb-command/thumb-command-app-icon-384.webp?v=e35b01d74830" width="38" height="38" alt=""><span>Thumb Command</span><b aria-hidden="true">›</b></a></li>
        </ul>
      </nav>
      <section class="rr-board" aria-labelledby="rr-board-name">
        <header class="rr-board-header">
          <img src="assets/icon-palace-4hearts.webp?v=f82b9541bfdb" alt="" width="64" height="64" data-rank-art>
          <div><p class="rr-eyebrow" data-rank-mode>Global Top 25</p><h2 id="rr-board-name">Palace</h2></div>
          <button class="rr-refresh" type="button" data-rank-refresh hidden>↻ <span>Refresh</span></button>
        </header>
        <div class="rr-controls" data-rank-chess hidden aria-label="Chess time control">
          <button type="button" data-pool="rapid" aria-pressed="true">Rapid</button>
          <button type="button" data-pool="blitz" aria-pressed="false">Blitz</button>
          <button type="button" data-pool="bullet" aria-pressed="false">Bullet</button>
        </div>
        <div class="rr-board-content" data-rank-content>
          <div class="rr-meta"><p data-rank-status role="status" aria-live="polite"></p></div>
          <ol class="rr-podium" data-rank-podium aria-label="Leading players" hidden></ol>
          <div class="rr-empty" data-rank-empty><p data-rank-empty-title>Open a leaderboard</p><span data-rank-empty-copy>Choose any game to see its full public standings.</span></div>
          <table class="rr-table" data-rank-table hidden>
            <caption class="rr-visually-hidden">Public standings</caption><thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col" data-rank-metric>Score</th></tr></thead>
            <tbody></tbody>
          </table>
        </div>
        <footer class="rr-board-footer"><a href="palace-leaderboard.html" data-rank-full>Open full board <span aria-hidden="true">↗</span></a></footer>
      </section>
    </div>
  </div>
</div>`}
export function gameLeaderboardPage(game){return`<section class="game-boards suite-board-detail" style="--board-art:url('../../${game.artwork}')" data-game-leaderboards data-game-id="${game.gameId}"><div class="suite-board-shell"><a class="suite-board-back" href="leaderboards.html">← All leaderboards</a><header class="suite-board-title"><img src="${game.artwork}" alt="" width="84" height="84"><div><p class="suite-board-eyebrow">PUBLIC STANDINGS</p><h1>${game.name}</h1><p>GLOBAL TOP 25</p></div></header>${tabs(game.gameId)}<div class="suite-board-layout"><section class="suite-board-panel suite-board-global" data-suite-panel aria-busy="true" aria-labelledby="suite-board-list-title"><header><h2 id="suite-board-list-title">${game.gameId==="thumb-command"?"Classic Top 25":"Global Top 25"}</h2><span data-suite-metric></span></header>${game.gameId==="thumb-command"?'<div class="suite-board-variant"><label for="thumb-board-variant">Game mode</label><select id="thumb-board-variant" data-thumb-variant><option value="classic">Classic</option><option value="twoThumb">Two-Thumb</option></select></div>':""}<p class="suite-board-status" role="status" aria-live="polite" data-suite-status>Checking standings availability…</p><div class="suite-board-table-wrap" data-suite-table tabindex="0" aria-label="Scroll ranked standings"><table><thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col" data-suite-value-heading>Value</th></tr></thead><tbody data-suite-rows></tbody></table></div><footer><button type="button" data-suite-refresh>Refresh</button></footer></section><aside class="suite-board-side"><section class="suite-board-panel suite-board-champion" data-suite-champion hidden><span class="suite-board-crown" aria-hidden="true">♛</span><h2>Top player</h2><p data-suite-champion-name></p><strong data-suite-champion-value></strong><span data-suite-champion-metric></span></section><section class="suite-board-panel suite-board-private"><p class="suite-board-eyebrow">YOUR STANDING</p><h2>See your rank<br>in the game.</h2><p>Sign in to view your personal standing. This public page never reads your account or private rank.</p><a href="${game.infoUrl}">Explore ${game.shortName} →</a></section><p class="suite-board-policy" data-suite-policy>Each game uses its own ranking rules.</p></aside></div><noscript><p class="suite-board-status">Enable JavaScript to retrieve current standings. No scores are embedded in this page.</p></noscript></div></section>`;}
