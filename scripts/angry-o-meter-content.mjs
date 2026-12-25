export const ometerStory = "news-we-built-angry-dad-o-meter.html";
export const ometerCover = "assets/angry-o-meters/paint-cans.webp";
export const ometerAlt = "Two brothers look at spilled paint in the living room as Yota1 pulls up outside.";
export const ometerStatus = "Available on Google Play";
export const isOmeter = key => key === "angry-dad-o-meter";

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
    </section>
  </article>`;
};
