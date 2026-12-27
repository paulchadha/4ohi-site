const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const order=["taxi-island-aruba","sovinto","whomly","sleep-amigo","backstage-guitar-tuner","backstage-guitar-chord-library","backstage-drumpad","metronome-dome"];
const topics={"sovinto":"Negotiation","whomly":"People research","sleep-amigo":"Sleep & wellness","backstage-guitar-tuner":"Music utility"};
const statusLabel=app=>app.status==="In Development"?"In development":app.status==="Preparing Android Release"?"Preparing Android release":app.status||"In development";
export const lifestyleArtworkGrid=apps=>{
 const byKey=new Map(apps.map(app=>[app.key,app]));
 const ordered=[...order.map(k=>byKey.get(k)).filter(Boolean),...apps.filter(app=>!order.includes(app.key))];
 return `<ul class="lifestyle-app-lineup" aria-label="Lifestyle apps by Four of Hearts">${ordered.map(app=>`<li><a class="lifestyle-app-tile" href="${esc(app.infoUrl)}"><span class="lifestyle-app-art"><img src="${esc(app.artwork)}" alt="${esc(app.alt||app.title)}" width="${app.artWidth||1024}" height="${app.artHeight||1024}" loading="lazy"${app.storeReview?' style="object-fit:contain"':""}></span><span class="lifestyle-app-copy"><strong>${esc(app.title)}</strong><small>${esc(topics[app.key]||app.type)}</small>${app.key==="taxi-island-aruba"?`<small class="lifestyle-app-status">Google Play · Coming soon</small><small class="lifestyle-app-status">App Store · Coming soon</small>`:app.storeReview?`<small class="lifestyle-app-status">Google Play · In review</small><small class="lifestyle-app-status">App Store · Coming soon</small>`:`<small class="lifestyle-app-status">${esc(statusLabel(app))}</small>`}</span></a></li>`).join("")}</ul>`;
};
