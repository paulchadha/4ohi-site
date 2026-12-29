import { gameCatalog } from "./studio-product-manifest.mjs";

// Additional player-facing variants not already in the canonical manifest.
const aliases = {
  "taxi-island-aruba": ["Aruba taxi", "island taxi", "ride planning", "taxi fare estimate", "travel transport"],
  "scribble-sketch-doodle": ["Scribble Sketch Draw", "drawing app", "drawing pad", "sketch pad", "art pad", "digital art", "doodle", "paint and draw", "offline drawing", "neon brushes", "glitter stamps"],
  "scribble-coloring-book": ["Scribble Sketch Doodle: Color", "Scribble Coloring Book", "coloring book", "colouring book", "coloring pages", "colouring pages", "tap to color", "paint and fill", "offline coloring"],
  "metronome-dome": ["metronome", "tap tempo", "beat timer", "rhythm practice", "BPM", "tempo and subdivision"],
  "backstage-guitar-chord-library": ["guitar chords", "chord library", "chord finder", "guitar chord chart", "fretboard diagrams", "chord voicings", "virtual capo"],
  "backstage-drumpad": ["drum pad", "drum pads", "drum machine", "percussion pads", "beat maker", "drum rhythm", "beat recording"],
  "backstage-guitar-tuner": ["guitar tuner", "instrument tuner", "chromatic tuner", "bass tuner", "violin tuner", "ukulele tuner", "pitch meter", "concert pitch"],
  "angry-dad-o-meter": ["Angry Dad", "Dadometer", "dad comedy", "family humor", "anger meter", "cartoon dad"],
  "gin-rummy": ["Gin", "rummy", "two player card game", "sets and runs"],
  "yotayeti-1000": ["Yota Yeti 1000", "Yeti Yeti 1000", "off road racing", "overland adventure", "cross country racing", "expedition driving"],
  gloze: ["Gloze", "Glaz", "Selcouth", "Witchcraft", "word game", "word puzzle", "word building", "vocabulary", "daily word challenge"],
  "fat-chops-and-friends": ["Fat Chops", "Fat Chops and Friends World Tour", "cat game", "two thumb arcade", "Lunchbox"],
  "reel-fun": ["Real Fun", "fishing game", "cast and reel", "fish discovery"],
  "thumb-command": ["Thumbcmd", "arcade defense", "two ship game", "top down defense", "top down shooter"],
  chess: ["chess game", "chess practice", "computer chess", "board strategy"],
  cribbage: ["cribbage practice", "cribbage card game", "peg scoring", "play to 121"],
  "press-ahead": ["match three", "match 3", "expedition puzzle", "card suit matching"],
  "sling-nouveau": ["Sling Nouveau", "slingshot game", "physics puzzle", "coin creatures", "gold and jewels"],
  sovinto: ["negotiation app", "negotiation practice", "prepare a negotiation", "bargaining practice"],
  palace: ["Palace card game", "card table", "house rules", "ranked card game"],
  hearts: ["Hearts card game", "trick taking", "shoot the moon"],
  spades: ["Spades card game", "trick taking", "partnership cards", "bidding"],
  euchre: ["Euchre card game", "trick taking", "partnership cards", "bowers"],
  solitaire: ["Solitaire card game", "single player cards", "solo card game"],
  war: ["War card game", "high card game", "two player cards"],
  gildenspire: ["Gilded Spire", "dragon game", "dragon flight", "aerial combat", "dragon adventure"],
  "booyang-city": ["Boo Yang City", "city adventure", "city building", "mini adventures"],
  "funky-town": ["Funky Town", "Funkytown", "Funkey Town", "city builder", "town builder", "creative city", "art and music"],
  bobby: ["Bobby the Breadasaurus", "tower defense", "dinosaur adventure", "tower defence"],
  "evil-doom": ["Evil Doom Boy", "tower defense", "tower defence", "village defense"],
  heartstack: ["Unicorn Blast", "match three", "match 3", "unicorn puzzle", "suit matching"],
  "princess-land": ["Princessland", "princess dress up", "castle decorating", "cooking game"],
  "unicorn-land": ["Unicorn Land", "unicorn decorating", "unicorn habitat", "unicorn mini games"],
  whomly: ["people research", "public information", "professional research"],
  "sleep-amigo": ["sleep app", "sleep wellness", "sleep information", "sleep guidance"],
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
      <input id="game-search-query" name="q" type="search" maxlength="100" autocomplete="off" placeholder="${isApps?"Try guitar tuner or Sleep Amigo":"Try drawing app or Gin Rummy"}" aria-controls="game-search-results">
      <button type="button" data-game-search-clear disabled>Clear</button>
    </div>
  </form>
  <p class="game-search-status" role="status" aria-atomic="true"></p>
  <ul id="game-search-results" aria-label="Matching ${kind}" hidden></ul>
  <script type="application/json" data-game-search-index>${data}</script>
</section>
<script src="assets/game-search.js" defer></script>`;
}
