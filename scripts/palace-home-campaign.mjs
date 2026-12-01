// State for the time-boxed Palace homepage announcement.
import { readFileSync } from 'node:fs';
const campaign = JSON.parse(readFileSync(new URL('../content/palace-home-campaign.json', import.meta.url), 'utf8'));
const palaceCampaignPhase = campaign.phase;
if (!["pending","live","off"].includes(palaceCampaignPhase)) throw new Error("Unknown Palace campaign phase");
const storeUrl = 'https://play.google.com/store/apps/details?id=com.chadhausdigital.palacehostelrules';
export const palaceOpening = (dispatchHref) => {
  if (palaceCampaignPhase === 'off') return '';
  const live = palaceCampaignPhase === 'live';
  return '<section class="palace-opening" data-palace-campaign="'+palaceCampaignPhase+'" aria-labelledby="palace-opening-title">'
    + '<div class="opening-shell">'
    + '<div class="opening-mast"><a href="about.html"><span aria-hidden="true">♥</span> FOUR OF HEARTS INTERACTIVE</a><a class="opening-skip" href="#studio-home">Enter site <span aria-hidden="true">&#8595;</span></a></div>'
    + '<div class="opening-grid"><div class="opening-copy">'
    + '<p class="opening-status"><span aria-hidden="true"></span>'+ (live?'AVAILABLE NOW ON GOOGLE PLAY':'ANDROID RELEASE / IN GOOGLE PLAY REVIEW')+'</p>'
    + '<h1 id="palace-opening-title">Palace<span>.</span></h1>'
    + '<p class="opening-headline">'+(live?'The table is open.':'Our first release.')+'</p>'
    + '<p class="opening-detail">'+(live?'Four of Hearts started at the card table. Now you can take Palace with you.': 'Four of Hearts started at a card table. Now that game is headed to Google Play. We’re aiming for December 7, possibly sooner, pending approval.')+'</p>'
    + '<div class="opening-actions"><a class="opening-button" href="'+(live?storeUrl:dispatchHref)+'">'+(live?'Get Palace on Google Play':'Read the announcement')+' <span aria-hidden="true">↗</span></a><a class="opening-text-link" href="palace-leaderboard.html">See the leaderboard <span aria-hidden="true">↗</span></a></div>'
    + '</div><div class="opening-poster"><div class="opening-poster-top"><span>'+(live?'002 / LAUNCH EDITION':'001 / PALACE')+'</span><span aria-hidden="true">♠ ♥ ♣ ♦</span></div>'
    + '<div class="opening-photo-frame"><img src="assets/palace-news/palace-google-play-leaderboard.jpg" width="1920" height="1080" alt="Palace Android screenshot of the Global Top 25 ranked leaderboard" fetchpriority="high"><span class="opening-card-suit" aria-hidden="true">♥</span></div>'
    + '<div class="opening-poster-bottom"><span>GLOBAL TOP 25</span><span>GOOGLE PLAY SCREENSHOT</span></div></div></div>'
    + '<div class="opening-footer"><span>INDEPENDENT STUDIO / SOUTH DAKOTA</span><a href="#studio-home">Enter the website <span aria-hidden="true">↓</span></a></div>'
    + '</div></section>';
};
