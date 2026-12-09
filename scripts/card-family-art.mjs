// Artwork shared with the Android launchers; gameplay captures remain separate.
export const cardFamilyArt=Object.freeze({
  "palace": {
    "title": "Palace",
    "src": "assets/card-family-2026/palace-unified.webp",
    "alt": "Palace app icon",
    "size": 1024,
    "tone": "#233f79"
  },
  "chess": {
    "title": "Chess",
    "src": "assets/card-family-2026/chess-unified.webp",
    "alt": "Chess app icon",
    "size": 1024,
    "tone": "#344766"
  },
  "cribbage": {
    "title": "Cribbage",
    "src": "assets/card-family-2026/cribbage-unified.webp",
    "alt": "Cribbage app icon",
    "size": 1024,
    "tone": "#6b3929"
  },
  "gin-rummy": {
    "title": "Gin Rummy",
    "src": "assets/card-family-2026/gin-rummy-unified.webp",
    "alt": "Gin Rummy app icon",
    "size": 1024,
    "tone": "#165b59"
  },
  "hearts": {
    "title": "Hearts",
    "src": "assets/card-family-2026/hearts-unified.webp",
    "alt": "Hearts app icon",
    "size": 1024,
    "tone": "#852e46"
  },
  "spades": {
    "title": "Spades",
    "src": "assets/card-family-2026/spades-unified.webp",
    "alt": "Spades app icon",
    "size": 1024,
    "tone": "#4d3f81"
  },
  "euchre": {
    "title": "Euchre",
    "src": "assets/card-family-2026/euchre-unified.webp",
    "alt": "Euchre app icon",
    "size": 1024,
    "tone": "#30593f"
  },
  "solitaire": {
    "title": "Solitaire",
    "src": "assets/card-family-2026/solitaire-unified.webp",
    "alt": "Solitaire app icon",
    "size": 1024,
    "tone": "#385585"
  },
  "war": {
    "title": "War",
    "src": "assets/card-family-2026/war-unified.webp",
    "alt": "War app icon",
    "size": 1024,
    "tone": "#685142"
  }
});
const banner=(a,version='')=>`<span class="card-family-banner" style="--card-family-tone:${a.tone}"><img src="${a.src}${version}" alt="" width="${a.size}" height="${a.size}" loading="lazy" draggable="false"><strong aria-hidden="true">${a.title}</strong></span>`;
export const cardFamilyBanner=key=>cardFamilyArt[key]?banner(cardFamilyArt[key]):"";
