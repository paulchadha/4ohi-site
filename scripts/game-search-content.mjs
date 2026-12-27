import { gameCatalog } from "./studio-product-manifest.mjs";

// Additional player-facing variants not already in the canonical manifest.
const aliases = {
  "gin-rummy": ["Gin"],
  "yotayeti-1000": ["Yota Yeti 1000", "Yeti Yeti 1000"],
  gloze: ["Gloze", "Glaz", "Selcouth"],
  "fat-chops-and-friends": ["Fat Chops", "Fat Chops and Friends World Tour"],
  "reel-fun": ["Real Fun"],
  "thumb-command": ["Thumbcmd"],
};

export function gameSearchMarkup(products=gameCatalog,kind="games") {
  const isApps=kind==="apps";
  const records = products.map(game => {
    const url = game.canonicalRoute?.replace(/^\//, "") ?? game.infoUrl;
    if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*(?:\/|\.html)$/.test(url)) throw new Error(`Invalid game search route: ${url}`);
    return {
      name: game.title,
      short: game.shortTitle,
      url,
      type: game.type,
      terms: [...new Set([...(game.aliases ?? []), ...(game.legacyNames ?? []), ...(aliases[game.key] ?? [])])],
    };
  });
  const data = JSON.stringify(records).replaceAll("<", "\\u003c");
  return `<link rel="stylesheet" href="assets/game-search.css">
<section class="production-shell game-search" aria-label="${isApps?"Lifestyle app":"Game"} catalog search" data-search-kind="${kind}" data-game-search hidden>
  <form role="search" aria-label="Find a Four of Hearts ${isApps?"app":"game"}">
    <label for="game-search-query">Find ${isApps?"an app":"a game"}</label>
    <div class="game-search-controls">
      <input id="game-search-query" name="q" type="search" maxlength="100" autocomplete="off" placeholder="${isApps?"Try Taxi Island or Sleep Amigo":"Try Gin Rummy or YotaYeti 1000"}" aria-controls="game-search-results">
      <button type="button" data-game-search-clear disabled>Clear</button>
    </div>
  </form>
  <p class="game-search-status" role="status" aria-atomic="true"></p>
  <ul id="game-search-results" aria-label="Matching ${kind}" hidden></ul>
  <script type="application/json" data-game-search-index>${data}</script>
</section>
<script src="assets/game-search.js" defer></script>`;
}
