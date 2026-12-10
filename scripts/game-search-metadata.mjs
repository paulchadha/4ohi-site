// Search metadata describes the studio's game page, not ownership of the underlying rules.
const qualifiedCardTitles = new Map([
  ["hearts", "Hearts Card Game"],
  ["spades", "Spades Card Game"],
  ["euchre", "Euchre Card Game"],
  ["solitaire", "Klondike Solitaire"],
  ["war", "War Card Game"],
]);

const cardDescriptions = new Map([
  ["gin-rummy", "Learn Gin Rummy rules from Four of Hearts Interactive: build sets and runs, count deadwood, and know when to knock. See our two-player game in development."],
  ["hearts", "Learn the Hearts card game from Four of Hearts Interactive. Pass cards, follow suit, avoid hearts and the queen of spades, and see the studio's game preview."],
  ["spades", "Learn the Spades card game from Four of Hearts Interactive. Read about bidding, tricks and nil, and see our partnership card game preview."],
  ["euchre", "Learn the Euchre card game from Four of Hearts Interactive. Read about calling trump, the bowers and going alone, and see our game preview."],
  ["solitaire", "Discover Klondike Solitaire from Four of Hearts Interactive. See the game preview and learn how to build the tableau and foundations."],
  ["war", "Discover War, the classic card game, from Four of Hearts Interactive. See our game preview and learn what happens when the cards tie."],
]);

export function gameSearchMetadata({ product, title, description, path, image, previous, siteUrl, company }) {
  const canonical = `${siteUrl}${path}`;
  const publisher = { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: company, url: `${siteUrl}/` };
  // Keep publisher identity and genre, but do not turn test status into a platform.
  const game = {
    "@context": "https://schema.org", "@type": "VideoGame", "@id": `${canonical}#game`,
    name: product.title,
    description: cardDescriptions.get(product.key) ?? description,
    url: canonical,
    mainEntityOfPage: canonical,
    genre: previous?.genre || product.type,
    publisher,
    ...(image ? { image: new URL(image, `${siteUrl}/`).href } : {}),
    ...(product.key === "palace" && title.startsWith("Palace for Android") ? { operatingSystem: "Android", gamePlatform: "Android" } : {}),
  };
  const titleName = qualifiedCardTitles.get(product.key);
  return {
    title: titleName ? `${titleName} | Four of Hearts Interactive` : title.replace(/ \| 4OH Interactive$/, " | Four of Hearts Interactive"),
    description: game.description,
    jsonLd: game,
  };
}
