// State for the time-boxed Palace homepage announcement.
import { readFileSync } from 'node:fs';
const {phase}=JSON.parse(readFileSync(new URL('../content/palace-home-campaign.json', import.meta.url), 'utf8'));
if (!['pending','live','off'].includes(phase)) throw new Error('Unknown Palace campaign phase');
const storeUrl='https://play.google.com/store/apps/details?id=com.chadhausdigital.palacehostelrules';
const shots=[
  ['At the table','palace-google-play-in-play.jpg','A hand in progress on the royal-blue Palace card table'],
  ['Set your cards','palace-google-play-set-cards.jpg','The Palace Android game showing the cards you can set aside before a hand'],
  ['Leaderboard','palace-google-play-leaderboard.jpg','The Palace Android Global Top 25 ranked leaderboard'],
];
const gallery=()=>'<fieldset class="p4-marquee-gallery"><legend class="sr-only">Choose a Palace screenshot</legend>'
  +shots.map(([label],i)=>'<input class="sr-only p4-marquee-pick" type="radio" name="palace-photo" id="palace-photo-'+i+'" aria-label="'+label+'"'+(i===0?' checked':'')+'>').join('')
  +'<div class="p4-marquee-poster"><div class="p4-marquee-poster-top"><span><b aria-hidden="true">●</b> PALACE / ANDROID</span><span>GOOGLE PLAY SCREENSHOTS</span></div><div class="p4-marquee-photo-frame">'
  + shots.map(([label,src,alt],i)=>'<figure class="p4-marquee-shot p4-marquee-shot-'+i+'"><img src="assets/palace-news/'+src+'" width="1920" height="1080" alt="'+alt+'" '+(i===0?'fetchpriority="high"':'loading="lazy"')+'></figure>').join('')
  +'</div><div class="p4-marquee-controls">'+shots.map(([label],i)=>'<label for="palace-photo-'+i+'"><span aria-hidden="true">0'+(i+1)+'</span>'+label+'</label>').join('')+'</div></div></fieldset>';

export const palaceOpening=(dispatchHref)=>{
  if(phase==='off') return '';
  const live=phase==='live';
  return '<section class="palace-opening" data-palace-campaign="'+phase+'" aria-labelledby="palace-opening-title"><div class="p4-marquee-shell">'
    +'<div class="p4-marquee-mast"><span><b aria-hidden="true">♥</b> FOUR OF HEARTS / '+(live?'LAUNCH EDITION':'FIRST RELEASE')+'</span><a class="p4-marquee-skip" href="#studio-home">Enter the website <span aria-hidden="true">↓</span></a></div>'
    +'<div class="p4-marquee-grid"><div class="p4-marquee-copy">'
    +'<p class="p4-marquee-status"><span aria-hidden="true"></span>'+(live?'AVAILABLE NOW ON GOOGLE PLAY':'ANDROID RELEASE / IN GOOGLE PLAY REVIEW')+'</p>'
    +'<h1 id="palace-opening-title">Palace<span>.</span></h1>'
    +'<p class="p4-marquee-headline">'+(live?'The table is open.':'Our first release.')+'</p>'
    +'<p class="p4-marquee-detail">'+(live?'Palace is out on Android. The first deal is yours. The face-down cards still refuse to comment.':'Our first game is headed to Android. We’re aiming for December 7, possibly sooner, pending Google’s approval. In the meantime, you can size up the competition.')+'</p>'
    +'<div class="p4-marquee-actions"><a class="p4-marquee-button" href="'+(live?storeUrl:dispatchHref)+'">'+(live?'Get Palace on Google Play':'Read the announcement')+' <span aria-hidden="true">↗</span></a><a class="p4-marquee-text-link" href="palace-leaderboard.html">See the leaderboard <span aria-hidden="true">↗</span></a></div>'
    +'</div>'+gallery()+'</div></div></section>';
};
