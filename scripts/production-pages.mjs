import { isOmeter, ometerFeature } from "./angry-o-meter-content.mjs";
import { plannedWindows, liveGameStores } from "./game-store-panels.mjs";
import { gameSearchMarkup } from "./game-search-content.mjs";
import { cardFamilyArt } from "./card-family-art.mjs";

import { bobbyHero } from "./bobby-protector-content.mjs";
import { newsCardImage } from "./news-visuals.mjs";
import { productVoice } from "./product-voice.mjs";
import { pressAheadFeature } from "./press-ahead-content.mjs";
import { gildenspireHomeFeature } from "./gildenspire-content.mjs";
import { productShowcase } from "./carousel-content.mjs";
import { cardTableCollection } from "./card-game-pages.mjs";
import { sovintoStory } from "./sovinto-content.mjs";
import { slingFeature, slingTreatment } from "./workbench-content.mjs";
import { privacyCopy } from "./privacy-copy.mjs";
const text=(en,ca)=>`<span data-copy-en="${en.replaceAll('"','&quot;')}" data-copy-ca="${ca.replaceAll('"','&quot;')}">${en}</span>`;
const canadianStatus={"Interactive Preview":"Interactive preview. Pull up a chair.","Internal Alpha":"Internal alpha. Still wearing work boots.","In Development":"In development. We measured twice."};
const canadianCta={gildenspire:"Discover GildenSpire",palace:"Play Palace, bud",hearts:"Meet Hearts",spades:"Meet Spades",euchre:"Meet Euchre",solitaire:"Meet Solitaire",war:"Meet War","thumb-command":"Save Earth, bud",bobby:"See Bobby’s defences","evil-doom":"Meet both heroes",heartstack:"See Unicorn Blast","princess-land":"Visit Princess Land","unicorn-land":"Meet the unicorns",whomly:"Discover Whomly","sleep-amigo":"Meet Sleep Amigo"};
const status=(product)=>`<span class="production-status"><span aria-hidden="true">●</span> ${text(product.status,canadianStatus[product.status]||product.status)}</span>`;
const picture=(product,eager=false)=>product.key === "sling-nouveau" ? slingTreatment(true) : `<img src="${product.artwork}" alt="${product.alt}" width="${cardFamilyArt[product.key]?.size || (['evil-doom','reel-fun','gloze','bobby','angry-dad-o-meter'].includes(product.key)?product.artWidth:1024)}" height="${cardFamilyArt[product.key]?.size || (['evil-doom','reel-fun','gloze','bobby','angry-dad-o-meter'].includes(product.key)?product.artHeight:1024)}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`;

const canadianSummary={
 gildenspire:"Raise your dragon, take to the skies, and politely inform anything hostile that the sky is already occupied.",
 "thumb-command":"Aliens are dropping in uninvited. Very rude. Save Earth, bud.",
 bobby:"A bread dinosaur, a herd to protect, and a suspicious number of defensive towers. Beauty.",
 "evil-doom":"They lost their names. Not their courage.",
 heartstack:"Match the suits, make a ridiculous combo, and free the unicorns. Beauty.",
 "princess-land":"Style the princesses, decorate the castle, make lunch, then rearrange everything.",
 "unicorn-land":"Meet the unicorn, fix the mane, shape the habitat, and add a sensible excess of flowers.",
 palace:"House rules, burns, resets, and at least one person insisting their family plays it correctly.",
 hearts:"Take the tricks, dodge the points, and remain politely competitive.",
 spades:"Bid boldly. Bag carefully. Apologize afterward.",
 euchre:"Five cards, one trump suit, and a suspicious amount of confidence.",
 solitaire:"Just you, the deck, and one more deal before bed.",
 war:"Flip the cards. Highest wins. Diplomacy was attempted.",
 whomly:"Find the right people in public professional sources and turn scattered research into useful context.",
 "sleep-amigo":"Understand the night, find what matters, and make a simple plan before the kettle is involved.",
 "booyang-city":"A whole city of places to explore, improve, and politely get distracted by.",
 "funky-town":"Build the neighbourhood, paint the walls, turn up the music, and make it unmistakably yours."
};

export const productTile=(product,{eager=false,compact=false}={})=>`<a class="production-tile ${compact?'compact':''}" href="${product.infoUrl}" aria-label="${product.title}: ${product.type}" style="--tile-accent:${product.theme.accent}">
  <span class="production-tile-art">${picture(product,eager)}${product.key==="evil-doom"?`<span class="production-art-badge">Choose Your Hero</span>`:""}</span>
  <span class="production-tile-copy"><strong>${product.shortTitle}</strong><small>${product.type}</small>${status(product)}</span>
</a>`;

export const productCard=(product)=>`<a class="production-card" href="${product.infoUrl}" style="--card-accent:${product.theme.accent}">
  <span class="production-card-art${product.key === "bobby" ? " bobby-square-tile" : ""}">${picture(product)}${product.key==="evil-doom"?`<span class="production-art-badge">Choose Your Hero</span>`:""}</span>
  <span class="production-card-copy"><span class="production-kicker">${product.genre}</span><strong>${product.title}</strong><span>${text(product.summary,canadianSummary[product.key]||product.summary)}</span><em>${text(`${product.cta} ↗`,`${canadianCta[product.key]||product.cta} ↗`)}</em></span>
</a>`;

const productPanel=(games)=>`<div class="production-product-panel" aria-label="All games and apps from Four of Hearts Interactive">${games.map((p,i)=>productTile(p,{eager:i<2,compact:true})).join("")}<a class="production-app-link" href="lifestyle-apps.html">${text("More about our lifestyle apps ↗","More about our lifestyle apps, bud ↗")}</a></div>`;

export const nameStory=()=>`<section class="production-name-story" aria-labelledby="name-story-title"><div class="name-motif" aria-hidden="true">4OH</div><div class="production-shell production-name-grid"><div><p class="production-eyebrow">${text("THE NAME","THE NAME, EH")}</p><h2 id="name-story-title">${text("4. Ohhh. I get it.","4. Ohhh. Beauty.")}</h2></div><div><h3>${text("Four of Hearts. Somebody said it out loud. The name stuck.","Four of Hearts. Somebody said it out loud. We gave a polite little nod and kept the name.")}</h3><p>${text("That is the whole story: Four of Hearts became 4OH. We began at the card table and kept building—original games, imaginative worlds, and useful apps made independently in South Dakota.","No secret acronym, bud. Just Four of Hearts shortened into a tiny prairie revelation. We started at the card table and kept going—original games, imaginative worlds, and useful apps made with care and a responsible amount of coffee.")}</p><p class="production-name-aside">${text("No secret acronym. No corporate mythology. Just Four of Hearts said out loud.","No corporate mythology. Just the full yarn, told politely.")}</p><a href="about.html#the-name">${text("The unnecessarily complete explanation ↗","The full yarn ↗")}</a></div></div></section>`;
export const privacySection=()=>`<section class="production-privacy" aria-labelledby="privacy-promise-title"><div class="production-shell production-privacy-grid"><div><p class="production-eyebrow">PRIVACY IS PART OF THE PRODUCT</p><h2 id="privacy-promise-title">${text(privacyCopy.headline,privacyCopy.headlineCanadian)}</h2><p>${text(privacyCopy.shortStatement,privacyCopy.shortStatementCanadian)}</p><p class="production-privacy-aside">${text("We do not need to know what kind of toilet paper you buy. We are sure it is fine.","We do not need to know what kind of toilet paper you buy. We trust your judgment, bud.")}</p><a class="text-link" href="privacy.html">${privacyCopy.learnMore}</a></div><ul class="production-trust-list"><li><span aria-hidden="true">↛</span>${privacyCopy.noAds}</li><li><span aria-hidden="true">◇</span>${privacyCopy.noSale}</li><li><span aria-hidden="true">⌂</span>${privacyCopy.localFirst}</li></ul></div></section>`;
const homeStoreStrip=key=>{const store=liveGameStores[key];return store?`<div class="home-store-strip" role="group" aria-label="${store.name} store availability"><a class="home-store-google" href="${store.url}" aria-label="Get ${store.name} on Google Play">Google Play</a><span class="home-store-apple">App Store <small>Coming soon</small></span></div>`:"";};
const collection=(id,eyebrow,title,products)=>`<section class="production-collection" id="${id}"><div class="production-shell"><header><p class="production-eyebrow">${eyebrow}</p><h2>${title}</h2></header><div class="production-card-grid">${products.map(p=>p.key==="gloze"?`<div class="wc-catalog-card">${productCard(p)}${homeStoreStrip(p.key)}<a class="wc-catalog-story" href="news-witcraft-is-out.html">Read the Witcraft launch story <span aria-hidden="true">↗</span></a></div>`:productCard(p)).join("")}</div></div></section>`;

const homeNews = ({news,articleFile,formatDate}) => `<section class="home-journal home-frame" aria-labelledby="home-journal-title">
  <header class="home-section-head"><div><p class="home-kicker">03 / STUDIO JOURNAL</p><h2 id="home-journal-title">Fresh from the workbench.</h2></div><a class="home-plain" href="news.html">All news <span aria-hidden="true">↗</span></a></header>
  <div class="home-dispatches">${news.slice(0,3).map(item=>`<a href="${articleFile(item.slug)}">${newsCardImage(item)}<time datetime="${item.date}">${formatDate(item.date)}</time><strong>${item.title}</strong><span>${item.description}</span><em>Read the dispatch <span aria-hidden="true">↗</span></em></a>`).join("")}</div>
</section>`;

export const homepage=({groups,apps,news,articleFile,formatDate})=>{
  const games=Object.values(groups).flat().filter(product=>product.category==="game");
  const byKey=new Map(games.map(game=>[game.key,game]));
  const featured=["reel-fun","gildenspire","sling-nouveau","chess","cribbage","princess-land","gin-rummy","thumb-command","heartstack"];
  const lineup=[...["gloze","palace","angry-dad-o-meter","yotayeti-1000","fat-chops-and-friends",...featured].map(key=>byKey.get(key)).filter(Boolean),...byKey.values()].filter((game,i,list)=>list.indexOf(game)===i);
  const shelfRelease = game => liveGameStores[game.key] ? "" : `<small class="home-release-window" data-release-window="${plannedWindows[game.key === "evil-doom" ? "evil-doom-boy" : game.key]}" title="Target release window">${plannedWindows[game.key === "evil-doom" ? "evil-doom-boy" : game.key]}</small>`;
  const opening = `<section class="wc-opening" data-witcraft-launch aria-labelledby="wc-title"><div class="home-frame wc-frame">
<div class="wc-mast"><span>FOUR OF HEARTS INTERACTIVE™ / RELEASE NIGHT</span><a href="#studio-home">Explore the studio <span aria-hidden="true">↓</span></a></div>
<div class="wc-grid"><div class="wc-copy"><p class="wc-pill"><span></span> OUT NOW ON ANDROID</p><h1 id="wc-title">Witcraft<sup>™</sup><span>.</span></h1>
<p class="wc-deck">Make words.<br><em>Make believe.</em></p><p class="wc-intro">Earn tiles by answering tricky definitions. Then you have 90 seconds to build a word. Five rounds to make the world’s Daily Top 25.</p>
<div class="wc-actions"><a class="wc-play" href="https://play.google.com/store/apps/details?id=com.fouroh.gloze">Get it on Google Play <span aria-hidden="true">↗</span></a><a class="wc-more" href="witcraft-leaderboard.html">Chase the Daily Top 25 <span aria-hidden="true">↗</span></a></div>
<p class="wc-ios">App Store <strong>Coming soon</strong></p></div>
<div class="wc-stage"><div class="wc-halo"></div><span class="wc-tile wc-tile-a" aria-hidden="true">A<small>1</small></span><span class="wc-tile wc-tile-i" aria-hidden="true">I<small>1</small></span><img src="assets/gloze/witcraft-pachinko-cobalt-20261220.png" width="1024" height="1024" alt="Cobalt and coral Witcraft arcade tile with ivory W and question-mark keys" fetchpriority="high"><span class="wc-spark wc-spark-a" aria-hidden="true">✦</span><span class="wc-spark wc-spark-b" aria-hidden="true">✦</span><span class="wc-stage-caption">408 / FOUR OF HEARTS ORIGINAL</span></div></div>
<div class="wc-foot"><p>FIVE ROUNDS. 25 SPOTS WORLDWIDE.</p><nav aria-label="More about Witcraft"><a href="gloze.html">How to play <span aria-hidden="true">↗</span></a><a href="news-witcraft-is-out.html">Read the launch story <span aria-hidden="true">↗</span></a></nav></div></div></section>`;
  return `${opening}
  <div class="home-lobby" id="studio-home" tabindex="-1">
    ${opening?`<nav class="home-skipbar home-frame" aria-label="Studio shortcuts"><a href="palace.html">Meet Palace</a><a href="palace-leaderboard.html">Palace leaderboard</a><a href="leaderboards.html">All leaderboards</a><a href="lifestyle-apps.html">Lifestyle apps</a></nav>`:''}
    ${ometerFeature(lineup.filter(game => isOmeter(game.key)))}
    <section class="home-shelf home-frame" aria-labelledby="home-shelf-title">
      <header class="home-section-head"><div><p class="home-kicker">02 / THE GAME SHELF</p><h2 id="home-shelf-title">The Four of Hearts lineup.</h2><p>Card tables, big adventures, and a few useful apps. The fish and dragons still have separate departments.</p></div><a class="home-plain" href="games.html">Explore games <span aria-hidden="true">↗</span></a></header>
      <ul class="home-game-lineup" aria-label="Games by Four of Hearts">${lineup.map(game=>`<li${liveGameStores[game.key] ? ' class="home-game-with-stores"' : ""}><a class="home-game-tile" href="${game.infoUrl}"><span class="home-game-art">${picture(game)}</span><span class="home-game-copy"><strong>${game.key==="bobby" ? "Bobby the Breadasaurus" : game.title}</strong><small>${game.featureHeading ? game.status : game.type}</small>${shelfRelease(game)}</span></a>${homeStoreStrip(game.key)}</li>`).join("")}</ul>
      <div class="home-app-shelf" style="margin-top:clamp(2rem,4vw,3.5rem)">
        <header class="home-section-head"><div><p class="home-kicker">ALSO FROM 4OH</p><h3>Made for real life.</h3></div><a class="home-plain" href="lifestyle-apps.html">All apps <span aria-hidden="true">&#8599;</span></a></header>
        <div class="production-card-grid home-picks">${apps.map(productCard).join("")}</div>
      </div>
    </section>
    ${homeNews({news,articleFile,formatDate})}
    <section class="home-studio home-frame" aria-labelledby="home-studio-title"><div><p class="home-kicker">04 / THE STUDIO</p><h2 id="home-studio-title">Games with heart.<br>Apps with purpose.</h2><p>Independent software from South Dakota. Some of it has dragons. The negotiation app does not.</p><a class="home-plain" href="about.html">About Four of Hearts <span aria-hidden="true">↗</span></a></div><div class="home-app-links"><h3>Something useful for a change.</h3><ul>${apps.map(app=>`<li><a href="${app.infoUrl}">${app.title} <span>${app.type}</span></a></li>`).join("")}</ul><a class="home-plain" href="lifestyle-apps.html">Explore apps <span aria-hidden="true">↗</span></a></div></section>
  </div>`;
};

export const gamesPage=({groups})=>`<section class="production-hero production-games-hero"><div class="production-shell production-hero-grid"><div class="production-hero-copy"><p class="production-eyebrow">${text("GAMES WITH HEART · BUILT IN SOUTH DAKOTA","GAMES WITH HEART · BUILT ON THE PRAIRIE")}</p><h1>${text("Fun is serious work.","Fun is serious work.")}<em>${text("We brought snacks.","We brought snacks. And a toque.")}</em></h1><p>${text("Dragons, card tables, and a bread dinosaur with a defense budget. We have several excellent explanations. None are particularly brief.","Dragons, card tables, and a bread dinosaur with a defence budget. Several excellent explanations, all delivered politely.")}</p></div></div></section>
${gameSearchMarkup()}
${collection("new-tabletop-games","NEW AT THE TABLE","Chess and Cribbage. Pull up a chair.",groups["card-games"].filter(p=>["chess","cribbage"].includes(p.key)))}
${productShowcase([...groups["arcade-adventure"],...groups["puzzle-creative"],...groups["card-games"]],{id:"catalog-game-showcase"})}
<section class="production-lineup-intro"><div class="production-shell"><p class="production-eyebrow">THE CURRENT 4OH LINEUP</p><h2>Games with a point of view.</h2><p>Some games ask for a plan. Some ask for good aim. The queen of spades asks whether you have considered having a more difficult afternoon.</p></div></section>
${collection("arcade-adventure","ARCADE, DEFENSE & ADVENTURE","Fast reflexes. Specific trouble.",groups["arcade-adventure"])}
${collection("puzzle-creative","PUZZLE & CREATIVE PLAY","Make something worth keeping.",groups["puzzle-creative"])}
${cardTableCollection()}`;
export const lifestylePage=({apps})=>`<section class="production-hero production-lifestyle-hero"><div class="production-shell production-hero-grid"><div class="production-hero-copy"><p class="production-eyebrow">APPS WITH PURPOSE · BUILT BY 4OH</p><h1>Useful software.<em>Less nonsense.</em></h1><p>Thoughtful tools in development for sleep, people research, and preparation. A little structure for the day your plan acquires subfolders.</p></div><div class="lifestyle-product-marks">${apps.map(app=>`<a href="${app.infoUrl}" aria-label="Meet ${app.title}">${picture(app)}</a>`).join("")}</div></div></section><section class="production-apps-page"><div class="production-shell"><header><p class="production-eyebrow">FOR THE REST OF THE DAY</p><h2>Software should earn its place.</h2><p>SOVINTO, Whomly, and Sleep Amigo begin with a useful question, a clear job, and the belief that personal information should remain personal.</p></header><div class="production-app-grid">${apps.map(productCard).join("")}</div><div class="privacy-forward-note"><strong>Privacy considered from the start.</strong><p>These applications are in development. Their public pages make no claim of platform access, medical diagnosis, hidden data collection, or release availability.</p></div><a class="text-link" href="games.html">Back to Games ↗</a></div></section>`;
export const productPage=({product,related,newsHref})=>`<article class="production-detail" style="--product-accent:${product.theme.accent};--product-primary:${product.theme.primary}">${product.key === "bobby" ? bobbyHero(product,status(product),text(product.summary,canadianSummary[product.key]||product.summary)) : `<header class="production-detail-hero"><div class="production-shell production-detail-grid"><div><p class="production-eyebrow">${product.genre}</p><h1>${product.title}</h1><p class="production-detail-summary">${text(product.summary,canadianSummary[product.key]||product.summary)}</p><div class="production-detail-status">${status(product)}<span>${product.availability}</span></div><div class="actions">${product.playUrl?`<a class="button" href="${product.playUrl}">${product.playLabel}</a>`:''}<a class="button secondary" href="${product.category==='game'?'games.html':'lifestyle-apps.html'}">Back to ${product.category==='game'?'Games':'Lifestyle Apps'}</a></div></div><figure><img src="${product.heroArtwork}" alt="${product.alt}" width="1200" height="900" fetchpriority="high"><figcaption>Current product artwork · visual direction may evolve during development</figcaption></figure></div></header>`}<section class="production-detail-body"><div class="production-shell production-detail-columns"><div>${product.key === "sovinto" ? sovintoStory() : `<p class="production-eyebrow">THE CORE IDEA</p><h2>${product.featureHeading||productVoice[product.key]?.heading||"A clear idea.<br>Room to make it yours."}</h2><p>${product.description}</p><h3>Design goals</h3><ul>${(product.features||productVoice[product.key]?.goals||["Readable choices, clear feedback, and room to enjoy the decisions.","A welcoming presentation with development status explained plainly."]).map(goal=>`<li>${goal}</li>`).join("")}</ul><div class="privacy-forward-note"><strong>Product privacy status: ${product.privacyProfile.status}</strong><p>${product.privacyProfile.status==='NOT YET VERIFIED'?'Privacy details for this product are still being reviewed.':product.privacyProfile.notes}</p></div>`}</div><aside><p class="production-eyebrow">CURRENT STATUS</p><h2>${product.status}</h2><p>${product.availability}.</p>${newsHref?`<a class="text-link" href="${newsHref}">Read the related studio dispatch ↗</a>`:''}</aside></div></section><section class="production-related"><div class="production-shell"><p class="production-eyebrow">RELATED PRODUCTS</p><h2>Also on the workbench.</h2><div class="production-card-grid">${related.map(productCard).join("")}</div></div></section></article>`;
