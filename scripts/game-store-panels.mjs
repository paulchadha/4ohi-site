import { isOmeter } from "./angry-o-meter-content.mjs";
import { createHash } from "node:crypto";
export const plannedWindows = Object.freeze({

  "yotayeti-1000":"Summer 2027", "fat-chops-and-friends":"Spring 2027", "reel-fun":"Spring 2027", gildenspire:"2028", "sling-nouveau":"Summer 2027", chess:"Spring 2027", cribbage:"Spring 2027", "princess-land":"Summer 2027", "gin-rummy":"Winter 2026", "thumb-command":"Spring 2027", heartstack:"Spring 2027", hearts:"Spring 2027", spades:"Spring 2027", euchre:"Spring 2027", solitaire:"Spring 2027", war:"Spring 2027", bobby:"Fall 2027", "evil-doom-boy":"Summer 2027", "press-ahead":"Spring 2027", "booyang-city":"Winter 2027", "funky-town":"Winter 2027", "unicorn-land":"Summer 2027",
});
export const playUrl="https://play.google.com/store/apps/details?id=com.chadhausdigital.palacehostelrules";
export const witcraftPlayUrl="https://play.google.com/store/apps/details?id=com.fouroh.gloze";
export const liveGameStores=Object.freeze({palace:{name:"Palace",url:playUrl},gloze:{name:"Witcraft",url:witcraftPlayUrl},"scribble-sketch-doodle":{name:"Scribble Sketch Doodle",url:"https://play.google.com/store/apps/details?id=com.fourofheartsinteractive.scribblesketchdoodle"},"scribble-coloring-book":{name:"Scribble Sketch Doodle – Coloring Book",url:"https://play.google.com/store/apps/details?id=com.fourofheartsinteractive.scribblecoloringbook&amp;hl=en_US&amp;gl=US"},"angry-dad-o-meter":{name:"Angry Dad-O-Meter",url:"https://play.google.com/store/apps/details?id=com.fourofheartsinteractive.angrydad"}});
export const storeCssFile="assets/game-store-panels.css";
export function gameStoreRoutes(catalog) {
  const routes=new Map(catalog.map(g=>[g.infoUrl.endsWith("/")?g.infoUrl+"index.html":g.infoUrl,g.id]));
  routes.set("thumb-command.html","thumb-command");
  const ids=new Set(routes.values());
  for(const id of ids)if(!liveGameStores[id]&&!plannedWindows[id])throw Error("Missing game store window: "+id);
  for(const id of Object.keys(plannedWindows))if(!ids.has(id))throw Error("Unknown game store window: "+id);
  return routes;
}
const playMark='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5 3v18l16-9L5 3z"/></svg>';
const appleMark='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 7h14a2 2 0 0 1 2 2v10H3V9a2 2 0 0 1 2-2Zm4 0V5a3 3 0 0 1 6 0v2m-7 7h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function box(store,platform,icon,detail,url,name){
  const inside='<span class="game-store-mark">'+icon+'</span><span class="game-store-label"><span class="game-store-platform">'+platform+'</span><strong>'+store+'</strong><span class="game-store-detail">'+detail+'</span></span>';
  return url?'<a class="game-store-box game-store-live" aria-label="Get '+name+' on Google Play" href="'+url+'">'+inside+'<span class="game-store-arrow" aria-hidden="true">&#8599;</span></a>':'<div class="game-store-box game-store-planned">'+inside+'</div>';
}
export function renderGameStores(id){
  const palace=id==="palace";
  const scribble=id==="scribble-sketch-doodle"||id==="scribble-coloring-book";
  const live=liveGameStores[id];
  const detail=live?"Coming soon":plannedWindows[id];
  if(!detail)throw Error("Missing release window for "+id);
  return '<section class="game-store-panel'+(palace?' game-store-panel--palace':'')+'" data-game-stores="'+id+'" aria-labelledby="game-store-heading"><h2 id="game-store-heading">'+(live?'Get '+live.name:isOmeter(id)||scribble?'Where to play':'Planned release')+'</h2><div class="game-store-grid">'+box("Google Play","Android",playMark,live?"Available now":detail,live?.url,live?.name)+box("App Store","iOS",appleMark,live||scribble?"Coming soon":isOmeter(id)?"No release announced":detail,null)+'</div>'+(!live&&(isOmeter(id)||scribble)?'<p class="game-store-note">Submitted to Google Play for review. It’ll be published once Google approves it.</p>':!live?'<p class="game-store-note">Target window. Release timing may change.</p>':'')+'</section>';
}
export function addGameStores(html,id,styleBytes){
  if(!id || html.includes('data-game-stores='))return html;
  const fp=createHash("sha256").update(styleBytes).digest("hex").slice(0,12);
  const css='<link rel="stylesheet" href="/'+storeCssFile+'?v='+fp+'">';
  const mainStart=html.indexOf("<main");
  let pos=html.indexOf("</header>", mainStart);
  if(mainStart<0||pos<0)throw Error("No game page hero on "+id);
  const body=renderGameStores(id);
  if(id==="palace"){
    const action='<div class="meet-palace-actions"><a class="button" href="'+playUrl+'">Get Palace on Google Play</a>';
    if(!html.includes(action))throw Error("Palace hero action changed");
    html=html.replace(action,body+'<div class="meet-palace-actions">');
  }else{
    pos+="</header>".length;
    html=html.slice(0,pos)+body+html.slice(pos);
  }
  if(!html.includes("</head>"))throw Error("Missing game page head");
  return html.replace("</head>",css+"\n</head>");
}
