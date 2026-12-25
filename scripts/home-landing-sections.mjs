import { lifestyleArtworkGrid } from "./lifestyle-lineup.mjs";
import { newsMediaInfo } from "./news-visuals.mjs";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const homeRankPassage=()=>`<section class="hf-ranks home-frame" aria-labelledby="hf-ranks-title">
  <div class="hf-rank-main"><div class="hf-podium" aria-hidden="true"><i>2</i><i>1</i><i>3</i></div><div>
    <p class="hf-kicker">THE COMPETITION ROOM</p><h2 id="hf-ranks-title">Who’s on top?</h2><p>Pick your game and see who’s got bragging rights.</p>
  </div></div>
  <nav class="hf-rank-links" aria-label="Game leaderboards">
    <a class="hf-board hf-board-primary" href="leaderboards.html"><span><strong>All leaderboards</strong><small>Find your game</small></span><b aria-hidden="true">↗</b></a>
    <a class="hf-board" href="witcraft-leaderboard.html"><span><strong>Witcraft™</strong><small>Daily Top 25</small></span><b aria-hidden="true">↗</b></a>
    <a class="hf-board" href="palace-leaderboard.html"><span><strong>Palace leaderboard</strong><small>Global Top 25</small></span><b aria-hidden="true">↗</b></a>
  </nav>
</section>`;
export const homeLeadStory=(item,articleFile,formatDate)=>{
 if(!item)return "";
 const m=newsMediaInfo(item), href=articleFile(item.slug);
 return `<section class="hf-story home-frame" aria-labelledby="hf-story-title">
   <a href="${href}" class="hf-story-picture" tabindex="-1" aria-hidden="true"><img src="${esc(m.image)}" alt="" width="${m.width}" height="${m.height}" loading="lazy"></a>
   <div class="hf-story-copy"><p class="hf-kicker">LATEST STORY <span aria-hidden="true">/</span> <time datetime="${esc(item.date)}">${esc(formatDate(item.date))}</time></p>
   <h2 id="hf-story-title">${esc(item.title)}</h2><p>${esc(item.description)}</p><a class="hf-story-action" href="${href}">Read the story <span aria-hidden="true">↗</span></a></div></section>`;
};
export const homeEveryday=(apps,picture)=>`<section class="hf-apps home-frame" aria-labelledby="hf-app-title">
 <header class="home-section-head"><div><p class="hf-kicker">ALSO FROM 4OH</p><h2 id="hf-app-title">Made for real life.</h2></div>
 <a class="home-plain" href="lifestyle-apps.html">All apps <span aria-hidden="true">↗</span></a></header>
 ${lifestyleArtworkGrid(apps)}
</section>`;
