"use strict";
const $=id=>document.getElementById(id),key="aruber-demo-v1",channel=("BroadcastChannel"in window)?new BroadcastChannel("aruber-demo-v1"):null;
const places=[
{id:"holiday",name:"Holiday Inn Resort Aruba",short:"Holiday Inn",x:122,y:85,km:1.5},
{id:"palm",name:"Palm Beach",short:"Palm Beach",x:130,y:101,km:2.5},
{id:"eagle",name:"Eagle Beach",short:"Eagle Beach",x:147,y:143,km:5.4},
{id:"oranjestad",name:"Oranjestad / downtown",short:"Oranjestad",x:177,y:176,km:9},
{id:"airport",name:"Queen Beatrix Airport (AUA)",short:"Airport",x:210,y:204,km:12.7},
{id:"depalm",name:"De Palm Island ferry terminal",short:"De Palm",x:254,y:238,km:16.5},
{id:"baby",name:"Baby Beach",short:"Baby Beach",x:359,y:271,km:32},
{id:"lighthouse",name:"California Lighthouse",short:"Lighthouse",x:96,y:48,km:0}
];
const drivers=[{id:"isla",name:"Isla",initial:"I",car:"Ocean-blue sedan",seats:4,eta:4,rating:"4.98",color:"isla",x:144,y:112},{id:"mika",name:"Mika",initial:"M",car:"Sunset-orange van",seats:6,eta:6,rating:"4.94",color:"mika",x:183,y:163},{id:"rio",name:"Rio",initial:"R",car:"Sea-green crossover",seats:4,eta:8,rating:"4.97",color:"rio",x:262,y:230},{id:"sol",name:"Sol",initial:"S",car:"Pearl-white island SUV",seats:6,eta:9,rating:"4.96",color:"sol",x:329,y:259}];
const statuses=["requested","accepted","arrived","riding","completed"], labels=["Request","Matched","At pickup","Riding","Done"];
let role="rider",seats=2,state={pickup:"holiday",dropoff:"airport",seats:2,selected:"isla",trip:null};try{state={...state,...JSON.parse(localStorage.getItem(key)||"{}")}}catch{}seats=state.seats||2;
const byId=id=>places.find(p=>p.id===id)||places[0];
const currency=n=>"Afl. "+Number(n).toFixed(0);
const estimate=(from,to,n)=>{if(from===to)return null;const a=byId(from),b=byId(to),dist=Math.max(2,Math.abs(a.km-b.km)+1.2);return {dist:Math.round(dist*10)/10,fare:Math.ceil(10+dist*2.4+(n>4?7:0)),minutes:Math.ceil(5+dist*1.65)}};
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}if(channel)channel.postMessage(state);render()}
function receive(s){if(!s||!s.pickup||!s.dropoff)return;state=s;seats=state.seats||2;render()}
if(channel)channel.onmessage=e=>receive(e.data);
window.addEventListener("storage",e=>{if(e.key===key&&e.newValue)try{receive(JSON.parse(e.newValue))}catch{}});
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2200)}
function chooseRole(r){role=r;render()}
function displayRoute(){const t=state.trip;let a=byId(t?t.from:state.pickup),b=byId(t?t.to:state.dropoff),q=t?t.quote:estimate(a.id,b.id,seats);const route="M"+a.x+" "+a.y+" C"+(a.x+Math.max(0,b.x-a.x)*.37)+" "+a.y+" "+(b.x-Math.max(0,b.x-a.x)*.3)+" "+b.y+" "+b.x+" "+b.y;["routeLine","routeShadow"].forEach(id=>$(id).setAttribute("d",route));$("mapRouteLabel").textContent=a.short+" → "+b.short;$("mapEstimate").textContent=q?q.dist+" km · DEMO":"DEMO";$("pickupMarker").innerHTML=pin(a,"#087c62","P",a.short);$("dropMarker").innerHTML=pin(b,"#dc775b","D",b.short)}
function pin(p,color,letter,label){let left=p.x>325;return '<circle cx="'+p.x+'" cy="'+p.y+'" r="11" fill="'+color+'" stroke="white" stroke-width="3"/><text x="'+p.x+'" y="'+(p.y+3.2)+'" fill="white" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="900">'+letter+'</text><rect x="'+(left?p.x-90:p.x+13)+'" y="'+(p.y-13)+'" width="75" height="18" rx="6" fill="#fff" opacity=".94"/><text x="'+(left?p.x-52.5:p.x+50.5)+'" y="'+(p.y-.5)+'" text-anchor="middle" font-family="system-ui" font-size="9" font-weight="800" fill="#315b62">'+label+'</text>'}
function driverFor(t){return drivers.find(d=>d.id===t.driver)||drivers[t.seats>4?1:0]}
function routeDetail(t){return '<div class="route-detail"><p class="label-text">PICKUP → DESTINATION</p><b>'+byId(t.from).name+'</b><p>→ '+byId(t.to).name+'</p><p>'+t.seats+' passenger'+(t.seats===1?"":"s")+' · '+t.quote.dist+' km · '+t.quote.minutes+' min · '+currency(t.quote.fare)+' demo</p></div>'}
function profile(t){let d=driverFor(t);return '<div class="driver-profile"><div class="avatar">'+d.initial+'</div><div><b>'+d.name+' · Demo driver</b><p>'+d.car+' · up to '+d.seats+' passengers</p><p>Simulated arrival: '+d.eta+' min</p></div></div>'}
function timeline(t){let n=statuses.indexOf(t.status);return '<ol class="timeline">'+labels.map((label,i)=>'<li class="'+(i<=n?'done':'')+'"><i>'+(i<n?'✓':i+1)+'</i>'+label+'</li>').join("")+'</ol>'}
function action(id,label,cls="primary"){return '<button type="button" id="'+id+'" class="'+cls+'">'+label+(cls==="primary"?' <span>→</span>':'')+'</button>'}
function on(id,cb){const a=$(id);if(a)a.addEventListener("click",cb)}
function move(from,to){if(!state.trip||state.trip.status!==from)return;state.trip.status=to;state.trip.updatedAt=Date.now();save();toast("Demo ride updated")}
function clearTrip(){state.trip=null;save();toast("Ready for a new demo ride")}
function renderMarket(){
const available=drivers.filter(d=>d.seats>=seats);
if(!available.some(d=>d.id===state.selected))state.selected=available[0]?.id;
$("availableCount").textContent=available.length+" DEMO DRIVERS";
$("market").innerHTML=available.map(d=>'<button type="button" class="driver-choice '+(d.id===state.selected?"selected":"")+'" aria-pressed="'+(d.id===state.selected)+'" data-driver="'+d.id+'"><span class="avatar '+d.color+'">'+d.initial+'</span><span class="driver-name"><b>'+d.name+' <small>★ '+d.rating+'</small></b><span>'+d.car+'</span><span>'+d.seats+' seats · '+d.eta+' min away</span></span><span class="choice-check">'+(d.id===state.selected?"✓":"○")+'</span></button>').join("");
for(let b of $("market").querySelectorAll("button"))b.onclick=()=>{state.selected=b.dataset.driver;save()};
$("requestRide").firstChild.textContent="Request "+(drivers.find(d=>d.id===state.selected)?.name||"selected driver")+" ";
}
let frame=0,zoom=1;
function updateMapZoom(){let w=460/zoom,h=335/zoom;const a=byId(state.trip?state.trip.from:state.pickup),b=byId(state.trip?state.trip.to:state.dropoff);const x=zoom===1?0:Math.max(0,Math.min(460-w,(a.x+b.x)/2-w/2)),y=zoom===1?0:Math.max(0,Math.min(335-h,(a.y+b.y)/2-h/2));$("islandMap").setAttribute("viewBox",x+" "+y+" "+w+" "+h)}
function renderDrivers(){let t=state.trip;let active=t?t.driver:state.selected;let a=t?byId(t.from):byId(state.pickup),b=t?byId(t.to):byId(state.dropoff);let focused=document.activeElement?.dataset?.driver;let chosenPath="";
$("driverPins").innerHTML=drivers.map((d,i)=>{let x=d.x+Math.sin(frame/4+i)*5,y=d.y+Math.cos(frame/5+i)*4;if(t&&d.id===active&&["arrived","riding","completed"].includes(t.status)){let p=t.status==="arrived"?0:t.status==="completed"?1:.48+Math.sin(frame/7)*.11;x=a.x+(b.x-a.x)*p;y=a.y+(b.y-a.y)*p}let chosen=d.id===active,eligible=d.seats>=seats;if(chosen&&(!t||["requested","accepted"].includes(t.status)))chosenPath="M"+x+" "+y+" Q"+((x+a.x)/2+2)+" "+((y+a.y)/2-8)+" "+a.x+" "+a.y;return '<g data-driver="'+d.id+'" tabindex="0" role="button" aria-label="Choose demo driver '+d.name+', '+d.seats+' seats" class="driver-marker '+(eligible?'':'unavailable')+'" transform="translate('+x+' '+y+')"><circle r="'+(chosen?12:9)+'" fill="'+(chosen?'#f7ed87':'#fff')+'" stroke="'+(chosen?'#104c43':'#08786d')+'" stroke-width="'+(chosen?3:2)+'"/><path d="M-4 -3H4L5 1H-5ZM-5 1v4h2v-2h6v2h2V1Z" fill="#08786d"/><text x="0" y="-15" text-anchor="middle" font-size="9" font-family="system-ui" font-weight="900" fill="#153f43">'+d.name+(chosen?' •':'')+'</text></g>'}).join("");
$("driverRoute").setAttribute("d",chosenPath);for(let pin of $("driverPins").querySelectorAll("g")){let select=()=>{let d=drivers.find(d=>d.id===pin.dataset.driver);if(t||!d||d.seats<seats){toast(t?"A demo ride is already active":"Choose a driver with enough seats");return}state.selected=d.id;role="rider";save();toast(d.name+" selected")};pin.onclick=select;pin.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select()}};if(focused===pin.dataset.driver&&document.activeElement===document.body)pin.focus({preventScroll:true})}
}
$("zoomIn").onclick=()=>{zoom=Math.min(2,zoom+.25);updateMapZoom()};$("zoomOut").onclick=()=>{zoom=Math.max(1,zoom-.25);updateMapZoom()};$("recenter").onclick=()=>{zoom=1;updateMapZoom()};
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(()=>{frame++;renderDrivers()},1600);
function renderRider(){let t=state.trip;$("riderForm").hidden=!!t;$("riderTrip").hidden=!t;
if(!t){$("pickup").value=state.pickup;$("dropoff").value=state.dropoff;$("seatButtons").innerHTML=[1,2,3,4,5,6].map(n=>'<button type="button" aria-pressed="'+(n===seats)+'" data-n="'+n+'">'+n+'</button>').join("");for(const b of $("seatButtons").querySelectorAll("button"))b.onclick=()=>{seats=Number(b.dataset.n);state.seats=seats;save()};const q=estimate(state.pickup,state.dropoff,seats);renderMarket();$("price").textContent=q?currency(q.fare):"—";$("eta").textContent=q?q.minutes+" min":"—";$("rideType").textContent=seats>4?"Island van · 5–6":"Island ride · 1–4";$("requestRide").disabled=!q||!drivers.find(d=>d.id===state.selected&&d.seats>=seats);$("validation").textContent=q?"":"Choose two different locations.";return}
let text={requested:["Request sent directly to "+driverFor(t).name,"Your chosen demo driver received the request. Switch to Driver to accept or decline."],accepted:["You're matched!","Your demo driver is on the way to the pickup."],arrived:["Your driver has arrived","The demo driver is at the pickup point. Start the ride from the Driver view."],riding:["Enjoy your ride","The simulated trip is underway."],completed:["You've arrived!","Demo trip complete. No payment was collected."],rejected:["Request declined by your driver","This simulated driver rejected the request. Try a new demo ride."],cancelled:["Ride cancelled","Your simulated ride was cancelled."]}[t.status]||["Demo request",""];
$("riderTrip").innerHTML='<div class="trip-status"><p class="eyebrow">RIDE STATUS · DEMO</p><h3>'+text[0]+'</h3><p>'+text[1]+'</p></div>'+routeDetail(t)+((t.status==="rejected"||t.status==="cancelled")?"":timeline(t))+((["accepted","arrived","riding","completed"].includes(t.status))?profile(t):"")+
(["completed","rejected","cancelled"].includes(t.status)?action("newRide","Plan another demo ride"):action("openDriver","Switch to Driver view")+(["requested","accepted","arrived"].includes(t.status)?'<div class="spaced-action">'+action("cancelRide","Cancel demo ride","secondary danger")+'</div>':""));
on("openDriver",()=>chooseRole("driver"));on("newRide",clearTrip);on("cancelRide",()=>{if(state.trip){state.trip.status="cancelled";save();toast("Demo ride cancelled")}});
}
function renderDriver(){let t=state.trip;let c=$("driverContent");if(!t||["completed","rejected","cancelled"].includes(t.status)){c.innerHTML='<div class="driver-empty"><div class="big">⌖</div><h3>'+(!t?"Ready for requests":t.status==="completed"?"Trip complete":"Request closed")+'</h3><p>'+(!t?"Submit a trip in Rider view to see a simulated request here.":"Return to Rider view to plan another demo ride.")+'</p>'+action("backToRider","Go to Rider")+'</div>';on("backToRider",()=>chooseRole("rider"));return}
let text={requested:["New demo request","A rider is requesting a pickup."],accepted:["Drive to pickup","Confirm once you have arrived."],arrived:["Ready to start","Confirm the rider is on board."],riding:["Trip underway","Complete the simulated ride when at the destination."]}[t.status];
c.innerHTML='<div class="trip-status"><p class="eyebrow">DRIVER STATUS · DEMO</p><h3>'+text[0]+'</h3><p>'+text[1]+'</p></div>'+profile(t)+routeDetail(t)+timeline(t)+(t.status==="requested"?'<div class="action-row">'+action("accept","Accept","primary")+action("reject","Reject","secondary danger")+'</div>':t.status==="accepted"?action("arrive","Arrived at pickup"):t.status==="arrived"?action("start","Start demo ride"):action("complete","Complete demo ride"))+'<div class="spaced-action">'+action("backToRider","View rider status","secondary")+'</div>';
on("accept",()=>move("requested","accepted"));on("reject",()=>move("requested","rejected"));on("arrive",()=>move("accepted","arrived"));on("start",()=>move("arrived","riding"));on("complete",()=>move("riding","completed"));on("backToRider",()=>chooseRole("rider"));
}
function render(){role=role==="driver"?"driver":"rider";$("riderRole").setAttribute("aria-pressed",String(role==="rider"));$("driverRole").setAttribute("aria-pressed",String(role==="driver"));$("riderPanel").hidden=role!=="rider";$("driverPanel").hidden=role!=="driver";displayRoute();renderRider();renderDriver();renderDrivers()}
for(const el of [$("pickup"),$("dropoff")])el.innerHTML=places.map(p=>'<option value="'+p.id+'">'+p.name+'</option>').join("");
$("pickup").onchange=e=>{state.pickup=e.target.value;save()};$("dropoff").onchange=e=>{state.dropoff=e.target.value;save()};
$("swap").onclick=()=>{[state.pickup,state.dropoff]=[state.dropoff,state.pickup];save()};
$("requestRide").onclick=()=>{let q=estimate(state.pickup,state.dropoff,seats);if(!q||state.trip||!drivers.find(d=>d.id===state.selected&&d.seats>=seats))return;state.trip={id:"DEMO-"+Date.now().toString(36).slice(-5).toUpperCase(),from:state.pickup,to:state.dropoff,seats,driver:state.selected,quote:q,status:"requested",createdAt:Date.now()};save();toast("Demo request sent to Driver view")};
$("riderRole").onclick=()=>chooseRole("rider");$("driverRole").onclick=()=>chooseRole("driver");$("resetDemo").onclick=()=>{state={pickup:"holiday",dropoff:"airport",seats:2,selected:"isla",trip:null};seats=2;role="rider";save();toast("Demo reset")};
render();
