export const ometerStory = "news-we-built-angry-dad-o-meter.html";
export const ometerCover = "assets/angry-o-meters/paint-cans.webp";
export const ometerAlt = "Two brothers look at spilled paint in the living room as Yota1 pulls up outside.";
export const ometerStatus = "In Google Play review";
export const ometerRelease = "Both games have been submitted to Google Play for review. They’ll be published once Google approves them.";
export const isOmeter = key => ["angry-dad-o-meter", "angry-mom-o-meter"].includes(key);

export const ometerProducts = [
  {
    id:"angry-dad-o-meter", title:"Angry Dad-O-Meter", aliases:["Angry Dad","Dad-O-Meter","Dad O Meter","Dadometer"],
    summary:"Dad just pulled in. You have thirty seconds.",
    description:"A tongue-in-cheek family comedy game. Tell cartoon Dad what happened, see how he takes it, and cool him down for a hug.",
    alt:"Cartoon dad on blue with a puff of steam and a lightning bolt", primary:"#5b3c80", accent:"#ffd58d",
    sceneTitle:"We can explain. Sort of.",
    scenes:[
      "You and your little brother used paint cans as weights. One hit the living room floor. You’re both very strong now, by the way.",
      "Try a scenario or make up your own. Give cartoon Dad the news and see where the needle lands. Then cool him down and end things with a hug."
    ]
  },
  {
    id:"angry-mom-o-meter", title:"Angry Mom-O-Meter", aliases:["Angry Mom","Mom-O-Meter","Mom O Meter","Momometer"],
    summary:"Mom said, ‘Let me see.’ It wasn’t a request.",
    description:"A family comedy game with its own scenarios and punchlines. Tell cartoon Mom what happened, see how she takes it, and finish with a hug.",
    alt:"Cartoon mom on purple with a puff of steam and a lightning bolt", primary:"#963e56", accent:"#ffd1ba",
    sceneTitle:"It’s fine. We put towels on it.",
    scenes:[
      "You thought telling Mom first would buy you some time. She’s already in the living room, standing exactly where you hoped she wouldn’t stand.",
      "Pick a scenario or make one up. This time it’s cartoon Mom’s turn to hear your side of the story. Her reactions are her own, but the ending’s the same: a hug."
    ]
  }
];

export const ometerFeature = (games) => `<section class="home-frame ometer-feature" aria-labelledby="ometer-feature-title">
  <img src="${ometerCover}" alt="${ometerAlt}" width="1536" height="1024" loading="lazy">
  <div><p class="home-kicker">NEW FROM THE WORKSHOP · ${ometerStatus}</p>
  <h2 id="ometer-feature-title">We Built Angry Dad-O-Meter.<br>We Didn’t Tell Dad.</h2>
  <p>Dad just pulled in. You have thirty seconds.</p>
  <a class="home-plain" href="${ometerStory}">Read the story <span aria-hidden="true">↗</span></a>
  <ul class="ometer-feature-games">${games.map(game => `<li><a href="${game.infoUrl}"><img src="${game.artwork}" alt="" width="64" height="64" loading="lazy"><span>${game.title}</span></a></li>`).join("")}</ul></div>
</section>`;

export const ometerProductPage = product => {
  const other = ometerProducts.find(candidate => candidate.id !== product.id);
  return `<article class="production-detail ometer-product">
    <header class="ometer-product-hero production-shell">
      <div><p class="production-eyebrow">FOUR OF HEARTS INTERACTIVE · FAMILY COMEDY</p>
      <h1>${product.title}</h1><p class="production-detail-summary">${product.summary}</p>
      <div class="actions"><a class="button secondary" href="${ometerStory}">Read the studio story</a><a class="text-link" href="games.html">All games</a></div></div>
      <img class="ometer-product-icon" src="${product.artwork}" alt="${product.alt}" width="512" height="512" fetchpriority="high">
    </header>
    <section class="ometer-product-story production-shell"><p class="production-eyebrow">THE SETUP</p><h2>${product.sceneTitle}</h2>
      ${product.scenes.map(scene => `<p>${scene}</p>`).join("")}
      <p>It’s a comedy game, not a real mood detector.</p>
      <a class="text-link" href="${other.id}.html">Meet ${other.title} <span aria-hidden="true">↗</span></a>
    </section>
  </article>`;
};
